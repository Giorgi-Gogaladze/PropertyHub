import { IAccessData } from "@/interfaces/interface";
import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function createAccsss(buildingId: string, accessData: IAccessData) {
    try {
        const resp = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/visitor-passes`, {
            method: 'POST',
            body: JSON.stringify(accessData)
        });
        const result = await resp.json();

        if(!resp.ok){
            throw new Error(result?.message || 'failed to create visitor pass')
        }
    return result; 
    } catch (error: any) {
        throw error
    }
}