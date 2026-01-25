import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function getTickets(buildingId: string, status?: string) {
    try {
        let url = `/api/buildings/building-list/${buildingId}/tickets`;
        if (status) url += `?status=${status}`;

        const res = await fetchWithAuth(url);
        const result = await res.json();

        if (!res.ok) {
            throw new Error(result.message || 'failed to load tickets');
        }

        return result.tickets || [];
    } catch (error) {
        console.error(error);
        return [];
    }
}