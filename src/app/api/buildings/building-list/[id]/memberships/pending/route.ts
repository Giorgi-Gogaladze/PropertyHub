import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
    req: NextRequest,
    {params}: {params: Promise<{id: string}>}
){
    try {
        const {id} = await params;

        const cookieStore =  await cookies()
        const accessToken = cookieStore.get('accessToken')?.value;

        if(!accessToken){
            return NextResponse.json({message: 'unauthorized: missing token'}, {status: 401});
        }

        const res = await fetch(`https://techgazzeta.org/buildings/${id}/memberships/pending`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization : `Bearer ${accessToken}`,
            },
            cache: 'no-store',
        });

        const data = await res.json();

        if(!res.ok){
            console.error(`[PENDING_MEMBERSHIPS] Backend Error:`, data);
            return NextResponse.json(
                {message: data?.message || 'external api failed to fetch pending memberships',
                debug_info: process.env.NODE_ENV === 'development' ? data : undefined},
                {status: res.status}    
            );
        }
    return NextResponse.json(data);
    } catch (error: any) {
        return NextResponse.json(
            {message: 'server error', error: error.message},
            {status: 500}
        )
    }
}