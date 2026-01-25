import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
    req: NextRequest,
    {params}: {params: Promise<{id: string}>}
) {
    const {id} = await params;
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;
    const body = await req.json();

    if(!accessToken){
        return NextResponse.json({messgae: 'unauthorized'}, {status: 401})
    };

    try {
        const res = await fetch(`https://techgazzeta.org/tickets/buildings/${id}/tickets`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify(body),
        });

        const data = await res.json();

        if (!res.ok) {
            return NextResponse.json(
                { message: data?.message || 'failed to create ticket' },
                { status: res.status }
            );
        }
    return NextResponse.json(data, {status: 201})    
    } catch (error) {
        return NextResponse.json({ message: 'server error' }, { status: 500 });
    }
    
}