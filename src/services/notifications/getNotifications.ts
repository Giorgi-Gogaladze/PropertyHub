import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function  getNotifications(limit = 50, offset = 0 ) {
    try {
        const res = await fetchWithAuth(`/api/notifications?limit=${limit}&offset=${offset}`, {
            method: 'GET',
        });

        const result = await res.json();

        if (!res.ok) {
            throw new Error(result?.message || 'Failed to load notifications');
        }

        return result;
    } catch (error: any) {
        throw new Error(error?.message)
    }
}