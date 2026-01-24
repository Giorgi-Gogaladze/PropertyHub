import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function getComments(buildingId: string, postId: string, limit: number = 50, offset: number = 0){
    try {
        const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/posts/${postId}/comments?limit=${limit}&offset=${offset}`, {
            method: 'GET'
        });
        const result = await res.json();

        if (!res.ok) {
            throw new Error(result.message || 'failed to load comments');
        }
    return result.data || []    
    } catch (error) {
        throw error;
    }
}