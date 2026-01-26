import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function getNotificationById(id: string) {
    try {
        const res = await fetchWithAuth(`/api/notifications/${id}`);
        const result = await res.json();

        if (!res.ok) {
            throw new Error(result?.message || 'failed to get notification');
        }

        return result;
    } catch (error: any) {
        throw new Error(error.message);
    }
}