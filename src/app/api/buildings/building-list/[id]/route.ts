import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
    req: NextRequest,
    {params}: {params: {id: string}}
) {
    const buildingId = params.id;
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

     if(!accessToken){
            return NextResponse.json({messgae: 'unauthorized'}, {status: 401})
        }
    
    try {
        const res = await fetch(`https://techgazzeta.org/buildings/${buildingId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
            }
        })
        if (!res.ok) {
            if (res.status === 403) {
                return NextResponse.json({ message: 'forbidden' }, { status: 403 });
             }

         if (res.status === 404) {
            return NextResponse.json({ message: 'building not found' }, { status: 404 });
        }

      return NextResponse.json(
        { message: 'failed to fetch building' },
        { status: res.status }
      );
    }
    const data = await res.json()
    return NextResponse.json({building: data})
    } catch (error) {
        return NextResponse.json({ message: 'server error' }, { status: 500 })
    }
}