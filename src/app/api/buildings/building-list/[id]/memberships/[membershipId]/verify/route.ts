import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function  PATCH(
    request: NextRequest,
    {params}: {params: Promise<{id: string, membershipId: string}>},
) {
    const {id, membershipId} = await params;
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if(!accessToken){
        return NextResponse.json(
            {message: 'unauthorized'},
            {status: 401}
        )
    }
    try {
        const res = await fetch(`https://techgazzeta.org/buildings/${id}/memberships/${membershipId}/verify`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
            }
        });
        const data = await res.json();

        if (!res.ok) {
        return NextResponse.json(
        { message: data?.message || 'verification failed' },
        { status: res.status }
      );
    }
    return NextResponse.json(data)
    } catch (error: any) {
        return NextResponse.json({ message: 'server rrror' }, { status: 500 });
    }
    
}