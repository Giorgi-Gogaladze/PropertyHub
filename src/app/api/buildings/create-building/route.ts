import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest){
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if(!accessToken){
        return NextResponse.json({messgae: 'unaithenticated'}, {status: 401});
    }

    try {
        const body = await req.json();
        const {name, address} = body;
        const res = await fetch('https://techgazzeta.org/buildings/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`
            },
            body: JSON.stringify({name, address}),
        });

        if (!res.ok) {
            return NextResponse.json(
            { message: 'filed to create building' },
            { status: res.status });
        }

     const data = await res.json();
     return NextResponse.json(data, {status: res.ok ? 201 : res.status }) 

    } catch (error) {
        return NextResponse.json({ message: 'server error' }, { status: 500 });
    }
}