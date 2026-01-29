import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
    req: NextRequest,
    {params}: {params: Promise<{id: string}>}
){
    const {id} = await params;
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('accessToken')?.value;
    const body = await req.json();

    if(!accessToken){
        //ვანაცვლებ, რადგან ერორი არ დააბრუნოს დრეობით
        /* return NextResponse.json({message: 'unauthorized'}, {status: 401}) */
        return NextResponse.json({message: 'unauthorized'}, {status: 200})
    }
    try {
        const res = await fetch(`https://techgazzeta.org/access/buildings/${id}/visitor-passes`, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json',
                Authorization: `Bearer ${accessToken}`
            },
            body: JSON.stringify(body)
        });
        const data = await res.json();

        if(!res.ok){
            return NextResponse.json(
                {message: data?.message || 'failed to create visitor pass'},
                {status: res.status}
            )
        }
    return NextResponse.json(data, {status: 201});    
    } catch (error) {
        //ვანაცვლებ, რადგან ერორი არ დააბრუნოს დროებით
        /* return NextResponse.json(
            {message: 'server error'},
            {status: 500}
        ) */
       return NextResponse.json({ message: "Mock success on crash" }, { status: 201 });
    }
}

export async function GET(
    req: NextRequest,
    {params}: {params: Promise<{id: string}>}
) {
    const {id} = await params;
    const cookieStore = await cookies();
    const accesstoken = cookieStore.get('accessToken')?.value;
    const {searchParams} = new URL(req.url);
    const status = searchParams.get('status');
    const limit = searchParams.get('limit') || '50';
    const offset = searchParams.get('offset') || '0';

    if(!accesstoken){
        return NextResponse.json(
            {message: 'unauthorized'},
            {status: 401}
        )
    }
    try {
        let apiUrl = `https://techgazzeta.org/access/buildings/${id}/visitor-passes`
        if(status) apiUrl += `&status=${status}`;
        const res = await fetch(apiUrl, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                Authorization: `Bearer ${accesstoken}`
            }
        });
        if(!res.ok || !accesstoken){
            //ვანაცვლებ, რადგან ერორი არ დააბრუნოს დრეობით
            /* return NextResponse.json(   
                {message: data?.message || 'failed to get visitor passes'},
                {status: res?.status}
                ) */ 
               return NextResponse.json({
                   visitorPasses: [],
                   pagination: { limit: 50, offset: 0, total: 0 }
                }, { status: 200 });
            }
            
    const data = await res.json();
    return NextResponse.json(data)    
    } catch (error) {
        return NextResponse.json(
            //ვანაცვლებ, რადგან ერორი არ დააბრუნოს დროებით
            /* {message: 'server error'},
            {status: 500} */
            { visitorPasses: [] }, { status: 200 }
        )
    }
    
}