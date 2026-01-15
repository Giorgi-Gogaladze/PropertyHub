import { fetchWithAuth } from "@/lib/fetchWithAuth";

export async function createBuilding(name: string, address: string) {
    try {
        const res = await fetchWithAuth('/api/buildings/create-building', {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, address }),
         });

          if (!res.ok) {
            throw new Error("Failed to create building");
        }
    const data = await res.json();
    return data
    } catch (error) {
        console.log('error:', error);
        return null;
    }
}