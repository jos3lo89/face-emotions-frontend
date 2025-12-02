import { useState } from "react";
import type { EmotionPredictResponse } from "../types/emotion";
import { API_URL } from "../config/constants";

const PhotoEmotion = () => {
  const [response, setResponse] = useState<EmotionPredictResponse | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const emotionTranslations: Record<string, string> = {
    angry: "enojado",
    disgust: "disgustado",
    fear: "asustado",
    happy: "feliz",
    sad: "triste",
    surprise: "sorprendido",
    neutral: "neutral",
  };

  const emotionEmojis: Record<string, string> = {
    angry: "😡",
    disgust: "🤢",
    fear: "😨",
    happy: "😀",
    sad: "😢",
    surprise: "😮",
    neutral: "😐",
  };

  const translate = (e: string) => emotionTranslations[e] ?? e;
  const emoji = (e: string) => emotionEmojis[e] ?? "🙂";

  const handleUpload = async (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    const form = new FormData();
    form.append("file", file);

    const res = await fetch(`${API_URL}/predict`, {
      method: "POST",
      body: form,
    });

    const data = await res.json();
    setResponse(data);
  };

  return (
    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 mt-6">
      <h2 className="text-xl font-bold text-teal-400 mb-3">
        Subir imagen para análisis
      </h2>

      <label className="flex flex-col items-center justify-center w-full max-w-xs mx-auto p-6 bg-gray-900 border-2 border-gray-700 border-dashed rounded-xl cursor-pointer hover:border-teal-500 hover:bg-gray-800 transition">
        <svg
          className="w-10 h-10 text-teal-400 mb-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5V18a2.25 2.25 0 002.25 2.25h13.5A2.25 2.25 0 0021 18v-1.5m-9-12v12m0 0L8.25 12.75M12 16.5l3.75-3.75"
          />
        </svg>

        <span className="text-gray-300 font-semibold text-md">
          Haz clic para subir una imagen
        </span>
        <span className="text-xs text-gray-500 mt-1">PNG, JPG o JPEG</span>

        <input
          type="file"
          accept="image/*"
          onChange={handleUpload}
          className="hidden"
        />
      </label>

      {preview && (
        <div className="my-5">
          <img
            src={preview}
            alt="Preview"
            className="max-w-xs mx-auto rounded-lg border border-gray-700 shadow-md"
          />
        </div>
      )}

      {response && (
        <div className="bg-gray-900 p-4 rounded-lg border border-gray-700">
          <div className="flex items-center gap-4 mb-3">
            <span className="text-5xl">{emoji(response.emotion)}</span>
            <p className="text-3xl font-bold capitalize text-teal-400">
              {translate(response.emotion)}
            </p>
          </div>

          <div className="mt-3 space-y-2 text-gray-300">
            {Object.entries(response.probabilities).map(([label, prob]) => (
              <div
                key={label}
                className="flex justify-between items-center bg-gray-800 p-2 rounded-md border border-gray-700"
              >
                <span className="capitalize text-lg">
                  {emoji(label)} {translate(label)}
                </span>
                <span className="font-semibold">
                  {(prob * 100).toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoEmotion;
