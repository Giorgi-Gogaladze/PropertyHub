export async function requestBuildingAccess(buildingId: string, unitId: string) {
    try {
        const res = await fetch(`/api/buildings/building-list/${buildingId}/request-access`, {
            method: 'POST',
            body: JSON.stringify({ unitId})
        });
        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.message || 'failed to send access request');
        };
        return data;
    } catch (error: any) {
        throw new Error(error?.message)
    }
}