import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
    req: NextRequest,
    {params}: {params: Promise<{postId: string, buildingId: string}>}
) {
    const {postId, buildingId} = await params;
    const cookieStore = await cookies();
    const accessToken =cookieStore.get('accessToken')?.value;

    if (!accessToken) {
            return NextResponse.json({ message: 'unauthenticated' }, { status: 401 });
    }

    try {
        const res = await fetch(`https://techgazzeta.org/community/posts/${postId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
            cache: 'no-store'
        });

        const data = await res.json();
        if (!res.ok) {
            return NextResponse.json(
                { message: data?.message || 'failed to fetch certian post' },
                { status: res.status }
            );
        };
    return NextResponse.json(data)    
    } catch (error: any) {
        return NextResponse.json({ message: 'server error' }, { status: 500 });
    }
}