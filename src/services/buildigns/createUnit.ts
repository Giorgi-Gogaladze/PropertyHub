import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function createUnits(unitNumber:string, floor: number, buildingId:string ){
    try {
        const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/units`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({units: [{ unitNumber, floor }]}),
        });
         if (!res.ok) {
            throw new Error("Failed to create unit");
         }
        const data = await res.json();
        return data
    } catch (error) {
        console.log('error:', error);
        return null;
    }
}