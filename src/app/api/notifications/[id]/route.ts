import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
    req: NextRequest,
    {params}: {params: Promise<{id: string}>}
){
    const {id} = await params;
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if(!accessToken){
        return NextResponse.json({message: 'unauthenticated'}, {status: 401})
    }

    try {
        const res = await fetch(`https://techgazzeta.org/notifications/${id}`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                Authorization: `Bearer ${accessToken}`
            },
        });
        const data = await res.json();

        if(!res.ok){
            return NextResponse.json(
                {message: data?.message || 'failed to  get  specific  notification'},
                {status: res.status}
            )
        }

    return NextResponse.json(data)    
    } catch (error) {
        return NextResponse.json(
            {messsage: 'server error'}, 
            {status: 500}
        )
    }
}