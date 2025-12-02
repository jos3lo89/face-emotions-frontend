const EmotionDisplay = ({
  emotion,
  probabilities,
}: {
  emotion: string | null;
  probabilities: Record<string, number> | null;
}) => {
  if (!emotion) return null;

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

  return (
    <div className="mt-6 bg-gray-800 p-4 rounded-lg border border-gray-700 shadow-lg">
      <h2 className="text-xl font-bold mb-2 text-teal-400">
        Emoción detectada:
      </h2>

      <div className="flex items-center gap-4 mb-4">
        <span className="text-6xl">{emoji(emotion)}</span>
        <p className="text-4xl font-bold capitalize">{translate(emotion)}</p>
      </div>

      {probabilities && (
        <div className="mt-3 space-y-2 text-gray-300">
          {Object.entries(probabilities).map(([label, prob]) => (
            <div
              key={label}
              className="flex justify-between items-center bg-gray-900 p-2 rounded-md border border-gray-700"
            >
              <span className="capitalize text-lg">
                {emoji(label)} {translate(label)}
              </span>
              <span className="font-semibold">{(prob * 100).toFixed(1)}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmotionDisplay;
