import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function createComment(buildingId: string, postId: string, content: string){
    try {
        const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/posts/${postId}/comments`, {
            method: 'POST',
            body: JSON.stringify({ content }),
        });
        const result  = await res.json();
        if(!res.ok){
            throw new Error(result?.message || 'failed to create comment')
        }
    return result.data;    
    } catch (error) {
        throw error;
    }
}