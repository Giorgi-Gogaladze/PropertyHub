import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function markPassAsUsed(passId: string, buildingId: string) {
    try {
        const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/visitor-passes/${passId}/mark-used`, {
            method: 'PATCH'
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data?.message || 'failed to mark pass as used');
        }

        return data;
    } catch (error: any) {
        throw error;
    }
}