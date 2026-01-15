import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function getBuilding(id: string) {
  try {
    const res = await fetchWithAuth(`/api/buildings/building-list/${id}`, {
      credentials: "include",
    });

    if (!res.ok){
        throw new Error('failed to fetch certain building')
    };

    const data = await res.json();
    return data.building;
  } catch(err: any) {
    throw new Error('error:', err) ;
  }
}