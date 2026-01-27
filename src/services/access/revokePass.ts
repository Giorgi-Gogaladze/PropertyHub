import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function revokeVisitorPass(passId: string, buildingId: string) {
    try {
        const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/visitor-passes/${passId}/revoke`, {
            method: 'PATCH'
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data?.message || 'failed to revoke pass');
        }

        return data; 
    } catch (error: any) {
        throw error;
    }
}