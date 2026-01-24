import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function getBuildingPosts(buildingId: string, limit: number = 50, offset: number = 0) {
 try {
    const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/posts?limit=${limit}&offset=${offset}`, {
      method: 'GET',
    });
    const result = await res.json();

    if (!res.ok) {
        throw new Error(result.message || 'failed to load posts');
    }
 return result?.data   
 } catch (error) {
    throw error;
 }   
}