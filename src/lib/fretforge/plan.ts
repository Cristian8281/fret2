const KEY = "fretforge.plan";

export type PlanId = "free" | "premium";

export const FREE_FACES = ["dial", "digital", "classical"] as const;

export function loadPlan(): PlanId {
  if (typeof window === "undefined") return "free";
  return window.localStorage.getItem(KEY) === "premium" ? "premium" : "free";
}

export function savePlan(plan: PlanId) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, plan);
}

export function isFaceFree(id: string) {
  return (FREE_FACES as readonly string[]).includes(id);
}
