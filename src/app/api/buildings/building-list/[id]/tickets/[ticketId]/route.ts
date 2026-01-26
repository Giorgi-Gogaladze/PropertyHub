import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
    req: NextRequest,
    {params}: {params: Promise<{ticketId: string}>}
){
    const { ticketId } = await params;
    const cookeiStore = await cookies();
    const accessToken = cookeiStore.get('accessToken')?.value;

    if(!accessToken){
        return NextResponse.json({messgae: 'unauthenticated'}, {status: 401})
    }

    try {
        const res = await fetch(`https://techgazzeta.org/tickets/tickets/${ticketId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`
            }
        });
        const data = await res.json();

        if(!res.ok){
            return NextResponse.json(
                {message: data?.message || 'failed to get specific ticket'},
                {status: res.status}
            )
        }
    return NextResponse.json(data);    
    } catch (error) {
        return NextResponse.json({message: 'server error'}, {status: 500})
    }
}