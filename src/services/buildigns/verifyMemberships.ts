import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function verifyMemberships(buildingId: string, membershipId: string) {
    try {
        const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/memberships/${membershipId}/verify`, {
            method: 'PATCH',
        });
        const data = await res.json();

        if(!res.ok){
            const error = await res.json();
            throw new Error(error.message || 'failed to verify member')
        }
        return data;
    } catch (error) {
      console.log('verification error:', error)   
    }
}