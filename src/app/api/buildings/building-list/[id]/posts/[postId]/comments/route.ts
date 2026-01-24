import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
    req: NextRequest,
    {params}: {params: Promise<{id: string, postId: string}>}
){
    const {postId} = await params;
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;
    const body = await req.json();

    if(!accessToken){
        return NextResponse.json(
            {message: 'unaithenticated'},
            {status: 401}
        )
    };

    try {
        const res = await fetch(`https://techgazzeta.org/community/posts/${postId}/comments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`
            },
            body: JSON.stringify(body),
        });

        const data = await res.json();

        if(!res.ok){
            return NextResponse.json(
                {message: data?.message || 'faield to create comment'},
                {status: res.status}
            )
        }
    return NextResponse.json(data, {status: 201})
    } catch (error) {
        return NextResponse.json(
            {message: 'server error'},
            {status: 500}
        )
    }

}


export async function GET(
    req: NextRequest,
    {params}: {params: Promise<{id: string, postId: string}>}
) {
    try {
        const { postId } = await params;
        const { searchParams } = new URL(req.url);
        const limit = searchParams.get('limit') || '50';
        const offset = searchParams.get('offset') || '0';

        const cookieStore = await cookies();
        const accessToken = cookieStore.get('accessToken')?.value;

        if (!accessToken) {
            return NextResponse.json({ message: 'unauthenticated' }, { status: 401 });
        }

        const res = await fetch(
            `https://techgazzeta.org/community/posts/${postId}/comments?limit=${limit}&offset=${offset}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessToken}`,
                },
                cache: 'no-store'
            }
        );

        const data = await res.json();

        if (!res.ok) {
            return NextResponse.json(
                { message: data?.message || 'failed to fetch comments' },
                { status: res.status }
            );
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ message: 'server error' }, { status: 500 });
    }
}