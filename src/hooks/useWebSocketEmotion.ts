import { useRef, useState } from "react";
import { API_WS_URL } from "../config/constants";
import type { EmotionRealtimeResponse } from "../types/emotion";

export const useWebSocketEmotion = () => {
  const wsRef = useRef<WebSocket | null>(null);
  const [emotion, setEmotion] = useState<string | null>(null);
  const [probabilities, setProbabilities] = useState<Record<
    string,
    number
  > | null>(null);
  const [error, setError] = useState<string | null>(null);

  const connectWS = () => {
    wsRef.current = new WebSocket(API_WS_URL);

    wsRef.current.onmessage = (event) => {
      const data: EmotionRealtimeResponse = JSON.parse(event.data);

      if (data.error) {
        setError(data.error);
        return;
      }

      setEmotion(data.emotion ?? null);
      setProbabilities(data.probabilities ?? null);
    };

    wsRef.current.onerror = () => {
      setError("Error en WebSocket");
    };

    return wsRef.current;
  };

  const disconnectWS = () => {
    wsRef.current?.close();
  };

  return { connectWS, disconnectWS, emotion, probabilities, error, wsRef };
};
