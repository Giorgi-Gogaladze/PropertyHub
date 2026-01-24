import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function createPost(title: string, content: string, buildingId: string) {
    const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/posts`, {
        method: 'POST',
        body: JSON.stringify({title, content})
    });

    if(!res.ok){
        throw new Error('failed to create post(client-side)');
    }
    return res.json();
}