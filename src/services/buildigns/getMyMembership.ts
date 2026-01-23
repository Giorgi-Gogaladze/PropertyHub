import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function getMyMembership(id: string) {
  const res = await fetchWithAuth(`/api/buildings/building-list/${id}/me`);

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || 'Error checking membership');
  }
  return res.json();
}