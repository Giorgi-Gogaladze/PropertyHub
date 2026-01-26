import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function updateTicketStatus(ticketId: string, buildingId: string, status: string) {
    try {
        const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/tickets/${ticketId}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status }),
        });

        const result = await res.json();

        if (!res.ok) {
            throw new Error(result?.message || 'failed to update status');
        }

        return result; 
    } catch (error: any) {
        throw new Error(error.message);
    }
}