import { IBuildingUnit } from "@/interfaces/interface";

export async function getBuildingUnits(buildingId: string): Promise<IBuildingUnit[]>{
    try {
       const res = await fetch(`/api/buildings/building-list/${buildingId}/units`, 
        {
        credentials: 'include',
        }
    );

    if (!res.ok) {
        console.error(`Fetch error: ${res.status}`);
    throw new Error("failed to fetch building units");
    }

    const data = await res.json();
    return data.units; 
    } catch (error:any) {
       throw new Error(error?.message || "error fetching building units"); 
    }

}