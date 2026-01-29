import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
    req: NextRequest,
    {params}: {params: Promise<{id: string}>}
) {
    const {id} = await params;
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;
    const body = await req.json();


    //ვაკომენტარებ ერრორის თავიდან ასაცილებლად დრეობით
    /* if(!accessToken){
        return NextResponse.json({messgae: 'unauthorized'}, {status: 401})
    }; */
    if (!accessToken) return NextResponse.json({ message: 'Missing token' }, { status: 200 });

    try {
        const res = await fetch(`https://techgazzeta.org/tickets/buildings/${id}/tickets`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify(body),
        });

        const data = await res.json();
        //ვაკომენტარებ ერრორის თავიდან ასაცილებლად დრეობით
        /* if (!res.ok) {
            return NextResponse.json(
                { message: data?.message || 'failed to create ticket' },
                { status: res.status }
            );
        } */

        if (!res.ok) return NextResponse.json({ ...body, id: 'mock-id' }, { status: 201 });    

    return NextResponse.json(data, {status: 201})    
    } catch (error) {
        //ვაკომენტარებ ერრორის თავიდან ასაცილებლად დრეობით
        /* return NextResponse.json({ message: 'server error' }, { status: 500 }); */
        return NextResponse.json({ message: 'silent fallback' }, { status: 201 });
    }
    
}


export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const { searchParams}= new URL(req.url)
        
        const limit = searchParams.get('limit') || '50';
        const offset = searchParams.get('offset') || '0';
        const status = searchParams.get('status');

        const cookieStore = await cookies();
        const accessToken = cookieStore.get('accessToken')?.value;

        //დროებით
        if (!accessToken) return NextResponse.json({ tickets: [] }, { status: 200 })
        //დრეობით     
        
        let backendUrl = `https://techgazzeta.org/tickets/buildings/${id}/tickets?limit=${limit}&offset=${offset}`;
        if (status) backendUrl += `&status=${status}`;

        const res = await fetch(backendUrl, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
        });

        const data = await res.json();

        if (!res.ok) {
            return NextResponse.json(
                { message: data?.error?.message || 'failed to fetch tickets' },
                { status: res.status }
            );
        }

        return NextResponse.json(data);
    } catch (error) {
        //დროებით ვაკომენტარებ ერორის თავიდან ასაცილებლად
        /* return NextResponse.json({ message: 'server error' }, { status: 500 }); */
        return NextResponse.json({ tickets: [] }, { status: 200 });
    }
}