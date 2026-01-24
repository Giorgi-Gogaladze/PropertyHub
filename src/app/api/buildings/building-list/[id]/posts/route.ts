import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
    req: NextRequest,
    {params}: {params: Promise<{id: string}>}
){
    const {id} = await params;
    const buildingId = id;

    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

     if(!accessToken){
        return NextResponse.json(
            {message: 'unauthenticated'},
            {status: 401}
        )
     };
     const body = await req.json()
     try {
        const res = await fetch(`https://techgazzeta.org/community/buildings/${buildingId}/posts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`
            },
            body: JSON.stringify(body),
        });


        const data = await  res.json();

        if(!res.ok){
            return NextResponse.json(
                { message:  data?.message || 'failed to create post'}
            )
        };

    return NextResponse.json(data);
     } catch (error) {
        return NextResponse.json(
            {messgae: 'server error'},
            {status: 500}
        )
     }
}


export async function  GET(
    req: NextRequest,
    {params}: {params: Promise<{id: string}>}
) {
    try {
        const {id} = await params;
        const builldingId = id;
        const { searchParams } = new URL(req.url);
        const limit = searchParams.get('limit') || '50';
        const offset = searchParams.get('offset') || '0';

        const cookieStore = await cookies();
        const accessToken = cookieStore.get('accessToken')?.value;

        if (!accessToken) {
            return NextResponse.json({ message: 'unauthenticated' }, { status: 401 });
        }

        const res = await fetch(`https://techgazzeta.org/community/buildings/${builldingId}/posts?limit=${limit}&offset=${offset}`, {
            method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessToken.trim()}`,
                },
        });
        const data = await res.json();

        if (!res.ok) {
            return NextResponse.json(
                { message: data?.message || 'failed to fetch posts' },
                { status: res.status }
            );
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json(
            {messgae: 'server error'},
            {status: 500}
        )
    }
    
}