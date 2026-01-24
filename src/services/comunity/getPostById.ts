import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function getPostById(postId: string, id: string){
    try {
        const res = await fetchWithAuth(`/api/buildings/building-list/${id}/posts/${postId}`,{
            method: 'GET',
        });
        const result = await res.json();

        if(!res.ok){
            throw new Error(result?.message || 'failed to fetch certian post'); 
        }
    return result.data
    } catch (error) {
        throw error;
    }
}