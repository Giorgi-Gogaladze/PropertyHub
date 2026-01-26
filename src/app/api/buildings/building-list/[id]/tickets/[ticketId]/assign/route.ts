import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
    req: NextRequest,
    {params}: {params: Promise<{ticketId: string}>}
){
    const {ticketId} = await params;
    const body = await req.json();
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if (!accessToken) {
        return NextResponse.json({ message: 'unauthenticated' }, { status: 401 });
    }

    try {
        const res = await fetch(`https://techgazzeta.org/tickets/tickets/${ticketId}/assign`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`
            },
            body: JSON.stringify(body)
        });

        const data = await res.json();

        if (!res.ok) {
            return NextResponse.json(
                { message: data?.message || 'failed to assign ticket' },
                { status: res.status }
            );
        }

        return NextResponse.json(data); 
    } catch (error) {
        return NextResponse.json({ message: 'server error' }, { status: 500 });
    }

}