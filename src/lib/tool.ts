const TOOL_KEY = "aaa_tool";

export type AITool = "claude" | "chatgpt" | "gemini" | "copilot" | "andere";

export const AI_TOOLS: { id: AITool; label: string; vendor: string }[] = [
  { id: "claude", label: "Claude", vendor: "Anthropic" },
  { id: "chatgpt", label: "ChatGPT", vendor: "OpenAI" },
  { id: "gemini", label: "Gemini", vendor: "Google" },
  { id: "copilot", label: "Copilot", vendor: "Microsoft" },
  { id: "andere", label: "Anderes Tool", vendor: "" },
];

export function getSelectedTool(): AITool | null {
  if (typeof window === "undefined") return null;
  const val = localStorage.getItem(TOOL_KEY);
  return val as AITool | null;
}

export function setSelectedTool(tool: AITool): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOOL_KEY, tool);
}
