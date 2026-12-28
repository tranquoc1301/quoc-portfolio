import { useSearchParams } from "next/navigation";

export function useSkillFilter(ids: readonly string[]) {
  const skill = useSearchParams().get("skill");
  return skill && ids.includes(skill) ? skill : "all";
}

export function selectSkill(id: string) {
  const url = new URL(window.location.href);
  if (id === "all") url.searchParams.delete("skill");
  else url.searchParams.set("skill", id);
  if (url.href === window.location.href) return;
  window.history.pushState(null, "", url);
}
