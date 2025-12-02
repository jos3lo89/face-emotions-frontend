import { useState, useRef, useEffect, useCallback } from "react";
import { useMediaStream } from "../hooks/useMediaStream";
import type { EmotionRealtimeResponse } from "../types/emotion";
import { API_WS_URL } from "../config/constants";

const FaceEmotions = () => {
  const {
    stream,
    error: streamError,
    startStream,
    stopStream,
  } = useMediaStream();

  const [emotion, setEmotion] = useState<string | null>(null);
  const [probabilities, setProbabilities] = useState<Record<
    string,
    number
  > | null>(null);
  const [wsError, setWsError] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const webSocketRef = useRef<WebSocket | null>(null);
  const intervalRef = useRef<number | null>(null);

  const translations: Record<string, string> = {
    angry: "enojado",
    disgust: "disgustado",
    fear: "asustado",
    happy: "feliz",
    sad: "triste",
    surprise: "sorprendido",
    neutral: "neutral",
  };

  const emojis: Record<string, string> = {
    angry: "😡",
    disgust: "🤢",
    fear: "😨",
    happy: "😀",
    sad: "😢",
    surprise: "😮",
    neutral: "😐",
  };

  const translate = (e: string) => translations[e] ?? e;
  const emoji = (e: string) => emojis[e] ?? "🙂";

  useEffect(() => {
    if (stream && videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  const sendFrame = useCallback(() => {
    if (
      !videoRef.current ||
      !canvasRef.current ||
      !webSocketRef.current ||
      webSocketRef.current.readyState !== WebSocket.OPEN ||
      videoRef.current.videoHeight === 0
    ) {
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = video.videoWidth;
    const h = video.videoHeight;

    canvas.width = w / 2;
    canvas.height = h / 2;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (blob && webSocketRef.current?.readyState === WebSocket.OPEN) {
          webSocketRef.current.send(blob);
        }
      },
      "image/jpeg",
      0.5
    );
  }, []);

  // Iniciar WS + Cámara
  const handleStart = async () => {
    setIsLoading(true);
    setWsError(null);
    setEmotion(null);
    setProbabilities(null);

    await startStream();

    webSocketRef.current = new WebSocket(API_WS_URL);

    webSocketRef.current.onopen = () => {
      console.log("WebSocket conectado");
      setIsLoading(false);
      setIsStreaming(true);

      intervalRef.current = window.setInterval(sendFrame, 400);
    };

    webSocketRef.current.onmessage = (event) => {
      const data: EmotionRealtimeResponse = JSON.parse(event.data);

      if (data.error) {
        console.warn("Error WS:", data.error);
        return;
      }

      if (data.emotion) setEmotion(data.emotion);
      if (data.probabilities) setProbabilities(data.probabilities);
    };

    webSocketRef.current.onerror = () => {
      setWsError("Error en WebSocket");
      setIsLoading(false);
      setIsStreaming(false);
    };

    webSocketRef.current.onclose = () => {
      console.log("WS desconectado");
      setIsStreaming(false);
      setIsLoading(false);

      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  };

  const handleStop = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (webSocketRef.current) webSocketRef.current.close();

    stopStream();
    setIsStreaming(false);
    setIsLoading(false);

    setEmotion(null);
    setProbabilities(null);
  };

  useEffect(() => {
    return () => handleStop();
  }, []);

  return (
    <section className=" p-6 text-gray-100">
      <div className="flex gap-4 mb-6">
        <button
          onClick={handleStart}
          disabled={isStreaming || isLoading}
          className="cursor-pointer w-full py-2.5 px-4 rounded-md bg-teal-600 hover:bg-teal-700 disabled:bg-gray-600 text-white font-semibold"
        >
          {isLoading ? "Conectando..." : "Iniciar Cámara"}
        </button>

        <button
          onClick={handleStop}
          disabled={!isStreaming && !isLoading}
          className="cursor-pointer w-full py-2.5 px-4 rounded-md bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white font-semibold"
        >
          Detener Cámara
        </button>
      </div>

      {(streamError || wsError) && (
        <div className="bg-red-900 bg-opacity-30 border border-red-700 text-red-300 p-3 rounded-md mb-4 text-sm">
          <strong>Error:</strong> {streamError || wsError}
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />

      <div className="mt-8 border-t border-gray-700 pt-4">
        <p className="text-sm text-gray-400 mb-3">
          {isStreaming ? "Analizando tu rostro..." : "La cámara está apagada."}
        </p>

        <div className="relative w-full max-w-2xl mx-auto aspect-video bg-black rounded-lg overflow-hidden border border-gray-700">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {isStreaming && emotion && (
        <div className="mt-6 p-4 bg-gray-900 rounded-lg border border-gray-700">
          <h3 className="text-lg font-semibold text-teal-400 mb-2">
            Emoción detectada:
          </h3>

          <div className="flex items-center gap-4 mb-3">
            <span className="text-5xl">{emoji(emotion)}</span>
            <p className="text-3xl font-bold capitalize">
              {translate(emotion)}
            </p>
          </div>

          {probabilities && (
            <div className="space-y-2 text-sm text-gray-300">
              {Object.entries(probabilities).map(([label, prob]) => (
                <div
                  key={label}
                  className="flex justify-between items-center bg-gray-800 p-2 rounded-md border border-gray-700"
                >
                  <span className="capitalize text-lg">
                    {emoji(label)} {translate(label)}
                  </span>
                  <span>{(prob * 100).toFixed(1)}%</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default FaceEmotions;
