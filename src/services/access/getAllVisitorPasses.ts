import { IAccessStatus } from "@/interfaces/interface";
import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function getAllVisitorPasses(buildingId: string, limit=50, offset=0, status?: IAccessStatus){
    try {
        let query = `limit=${limit}&offset=${offset}`;
        if(status) query += `&status=${status}`
        const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/visitor-passes?${query}`, {
            method: 'GET'
        });
        const data = await res.json();
        if(!res.ok){
            throw new Error(data?.message || 'failed to get visitor passes')
        }
    return data;    
    } catch (error) {
        throw error;
    }
}