export type DemoSubmissionKind =
  | "consultation"
  | "contact"
  | "careers"
  | "equipment-quotation";

export type DemoSubmission = {
  kind: DemoSubmissionKind;
  reference: string;
  createdAt: string;
  payload: Record<string, string | boolean>;
};

const KEY = "inmotion-demo-submissions-v1";

export function saveDemoSubmission(
  kind: DemoSubmissionKind,
  reference: string,
  payload: Record<string, string | boolean>,
) {
  const submission: DemoSubmission = {
    kind,
    reference,
    createdAt: new Date().toISOString(),
    payload,
  };

  try {
    const raw = window.localStorage.getItem(KEY);
    const existing: DemoSubmission[] = raw ? JSON.parse(raw) : [];
    const next = [submission, ...(Array.isArray(existing) ? existing : [])].slice(0, 25);
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage may be unavailable; the confirmation state still reflects the demo.
  }

  return submission;
}
