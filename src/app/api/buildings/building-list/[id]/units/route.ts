import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
    req: NextRequest,
    {params}: {params: Promise<{id: string}>}
    ) {

    const {id} = await params;
    const buildingId = id;
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if(!accessToken){
        return NextResponse.json({message: 'unauthorized'}, {status: 401});
    }

    try {
        const res = await fetch(`https://techgazzeta.org/buildings/${buildingId}/units`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
            }, 
        });

       if (res.status === 403) {
      return NextResponse.json({ message: "forbidden" }, { status: 403 });
    }

    if (res.status === 404) {
      return NextResponse.json({ message: "units not found" }, { status: 404 });
    }

    if (!res.ok) {
      return NextResponse.json(
        { message: "failed to fetch building units" },
        { status: res.status }
      );
    }
    const data = await res.json()
    return NextResponse.json(data)
    } catch (error) {
        return NextResponse.json({ message: 'server error' }, { status: 500 })
    }
}