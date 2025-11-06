export type TaskV1 = {
  runId: string;
  tool: "cypress" | "playwright" | "k6" | "zap" | "lighthouse" | "selenium" | "postman" | "sql" |"percy"
  payload: Record<string, unknown>;
};
export const topics = {
  runReq: "qa.run.request",
  runRes: "qa.run.response"
} as const;
