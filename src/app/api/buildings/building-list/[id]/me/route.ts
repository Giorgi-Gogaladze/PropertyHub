import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
    req: NextRequest,
    {params}: {params: Promise<{id: string}>}
){
    const {id} = await params;
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if (!accessToken) {
      return NextResponse.json({ message: 'unauthorized' }, { status: 401 });
    }

    try {
        const res = await fetch(`https://techgazzeta.org/buildings/${id}/me`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`
            }
        });

        if(res.status === 404){
            return NextResponse.json({message: 'none'}, {status: 200})
        }
        
        const data = await res.json();

        if (!res.ok) {
      return NextResponse.json(
        { message: data?.message || 'failed to fetch membership status' },
        { status: res.status }
      );
    }
    return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ message: 'server error' }, { status: 500 });
    }
}