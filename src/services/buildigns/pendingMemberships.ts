import { IPendingMembership, IPendingMembershipsResponse } from "@/interfaces/interface";
import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function pendingMemberships(buildingId: string): Promise<IPendingMembershipsResponse> {
    try {
        const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/memberships/pending`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        if(!res.ok){
            const errorData = await res.json();
            throw new Error(errorData?.message || 'couldnt load pending requests')
        };
        const data: IPendingMembershipsResponse = await res.json();
        return data;
    } catch (error) {
        throw error;
    }
}