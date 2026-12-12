export const careerPulseApi = process.env.NEXT_PUBLIC_API_PROMPT_URL?.trim().replace(/\/+$/, "");
export const careerPulseEnabled =
  Boolean(careerPulseApi) && process.env.NEXT_PUBLIC_CAREER_PULSE_ENABLED !== "false";
export const geoAiEnabled = process.env.NEXT_PUBLIC_GEO_AI_ENABLED !== "false";
