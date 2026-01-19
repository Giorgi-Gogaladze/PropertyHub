import { Status, RoleInBuilding } from '@/enums/role.enum';
import { fetchWithAuth } from '@/lib/fetchWithAuth';

type assaignUnitType = {
  unitId: string;
  userId: string;
  status: Status;
  roleInBuilding: RoleInBuilding;
};

export async function assignUserToUnit(
  buildingId: string,
  data: assaignUnitType,
) {
  const res = await fetchWithAuth(`/api/buildings/building-list/${buildingId}/memberships`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    }
  );

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error?.message || 'failed to assign user to unit');
  }

  return res.json();
}
