import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } =  await params;
    const buildingId = id;
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if (!accessToken) {
      return NextResponse.json(
        { message: 'unauthorized' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { unitId, userId, status, roleInBuilding } = body;

    if (!unitId || !userId || !status || !roleInBuilding) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `https://techgazzeta.org/buildings/${buildingId}/memberships`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          unitId,
          userId,
          status,
          roleInBuilding,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { message: data?.message ?? 'failed to assign user to unit' },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: 'server error' },
      { status: 500 }
    );
  }
}
