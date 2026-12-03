import {
  judge0BaseUrl,
  judge0LanguageIds,
  type SupportedLanguage,
} from "../config/judge0.js";

type CreateSubmissionInput = {
  code: string;
  language: SupportedLanguage;
  stdin?: string;
};

export async function createSubmission({
  code,
  language,
  stdin = "",
}: CreateSubmissionInput): Promise<string> {
  const response = await fetch(
    `${judge0BaseUrl}/submissions/?base64_encoded=false&wait=false`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        source_code: code,
        language_id: judge0LanguageIds[language],
        stdin: stdin,
      }),
    },
  );
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  const data = await response.json();
  return data.token;
}

type Judge0SubmissionResult = {
  stdout: string | null;
  stderr: string | null;
  compile_output: string | null;
  message: string | null;
  time: string | null;
  memory: number | null;
  status: {
    id: number;
    description: string;
  };
};
type getSubmissionInput = {
  token: string;
};

const pollingInterval = 2000;
const maxPollingDuration = 120000;

async function pollApi(
  apiEndpoint,
  successResponse,
  pollingInterval,
  maxPollingDuration,
) {
  const startTime = Date.now();
  const makeRequest = async () => {
    try {
      const submissionResult = await getSubmission();
      if (submissionResult.status.id <= 2) {
        const elapsedTime = Date.now() - startTime;
        if (elapsedTime < maxPollingDuration) {
          setTimeout(makeRequest, pollingInterval); // Schedule next request
        } else {
          console.log("Maximum polling duration reached. Stopping polling.");
        }
      } else {
        return data;
      }
    } catch (error) {}
  };
}

export async function getSubmission({
  token,
}: getSubmissionInput): Promise<Judge0SubmissionResult> {
  const response = await fetch(
    `${judge0BaseUrl}/submissions/${encodeURIComponent(token)}?base64_encoded=false&fields=stdout,stderr,status,time,memory,compile_output,message`,
    { method: "GET" },
  );
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  const data = await response.json();
  return data;
}
