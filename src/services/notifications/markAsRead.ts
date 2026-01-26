import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function markAsRead(id: string) {
    try {
        const res = await fetchWithAuth(`/api/notifications/${id}/read`, {
            method: 'PATCH',
        });

        const result = await res.json();

        if (!res.ok) {
            throw new Error(result?.message || 'couldn`t mark as read');
        }

        return result;
    } catch (error: any) {
        throw new Error(error.message);
    }
}