import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function getBuildings() {
  try {
    const res = await fetchWithAuth("/api/buildings/building-list", { credentials: "include" });
    if (!res.ok) return null;

    const data = await res.json();
    return data.buildings;
  } catch {
    return null;
  }
}