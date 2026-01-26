import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if(!accessToken){
        return NextResponse.json({message: 'unaithenticated'}, {status: 401})
    }

    const {searchParams } = new URL(req.url);
    const limit = searchParams.get('limit') || '50';
    const offset = searchParams.get('offset') || '0';

    try {
        const res = await fetch(`https://techgazzeta.org/notifications/?limit=${limit}&offset=${offset}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessToken}`
                }
            }
        );

        const data = await res.json();

        if (!res.ok) {
            return NextResponse.json(
                { message: data?.message || 'failed to fetch notifications' },
                { status: res.status }
            );
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ message: 'server error' }, { status: 500 });
    }

}