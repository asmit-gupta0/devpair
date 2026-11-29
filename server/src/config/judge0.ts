import "dotenv/config";

const baseUrl = process.env.JUDGE0_BASE_URL;

if (!baseUrl) {
  throw new Error("JUDGE0_BASE_URL is not defined");
}

export const judge0BaseUrl = baseUrl.replace(/\/+$/, "");

export const judge0LanguageIds = {
  javascript: 102,
  python: 113,
  cpp: 105,
  java: 91,
} as const;

export type SupportedLanguage = keyof typeof judge0LanguageIds;
