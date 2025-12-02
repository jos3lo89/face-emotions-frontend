export type EmotionRealtimeResponse = {
  emotion?: string;
  probabilities?: Record<string, number>;
  error?: string;
};

export type EmotionPredictResponse = {
  emotion: string;
  probabilities: Record<string, number>;
};
