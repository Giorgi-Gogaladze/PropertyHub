import { ITicketData } from "@/interfaces/interface";
import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function  createTicket(buildingId: string, ticketData: ITicketData) {
    try {
        const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/tickets`, {
            method: 'POST',
            body: JSON.stringify(ticketData),
        });

        const result = await res.json();

        if (!res.ok) {
            throw new Error(result.message || 'failed to submit ticket');
        }

        return result; 
    } catch (error) {
        throw error;
    }
}