import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function assignTicket(ticketId: string, buildingId: string, userId: string) {
    try {
        const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/tickets/${ticketId}/assign`, {
            method: 'PATCH',
            body: JSON.stringify({ assignedToUserId: userId }),
        });

        const result = await res.json();

        if (!res.ok) {
            throw new Error(result?.message || 'couldn`t assign the ticket');
        }

        return result; 
    } catch (error: any) {
        throw new Error(error.message);
    }
}