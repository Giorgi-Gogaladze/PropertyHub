import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const passId = id;
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;

    if (!accessToken) {
        return NextResponse.json({ message: 'unauthorized' }, { status: 401 });
    }

    try {
        const res = await fetch(`https://techgazzeta.org/access/visitor-passes/${passId}/mark-used`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`
            }
        });

        const data = await res.json();

        if (!res.ok) {
            return NextResponse.json(
                { 
                    message: data?.error?.message || 'failed to mark pass as used',
                    code: data?.error?.code 
                },
                { status: res.status }
            );
        }

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ message: 'server error' }, { status: 500 });
    }
}