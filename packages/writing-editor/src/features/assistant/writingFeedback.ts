import { sendFeedback } from "../../lib/api";

export async function sendFeedbackIfOnline(
  payload: Parameters<typeof sendFeedback>[0],
) {
  try {
    await sendFeedback(payload);
  } catch {
    console.warn("Rukh Editor feedback request failed");
  }
}
