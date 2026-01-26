import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async  function getTicket(ticketId: string, buildingId: string ){
    try {
        const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/tickets/${ticketId}`, {
            credentials: 'include'
        });
        const result = await res.json();

        if(!res.ok){
            throw new Error(result?.message || 'failed to get specific ticket')
        }
    return result;    
    } catch (error: any) {
        throw new Error('error:', error)
    }
}