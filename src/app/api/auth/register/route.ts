import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const response = await fetch('https://techgazzeta.org/iam/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }, 
            body: JSON.stringify(body),
        })

        const data = await response.json();

        if(!response.ok){
            return NextResponse.json(
                {message: data?.error?.message || 'registration failed'},
                {status: response.status}
            );
        }

        const {accessToken, refreshToken, user} = data;

        const cookieStore = await cookies();

        cookieStore.set('accessToken', accessToken, {
            httpOnly: true,
            sameSite: 'lax',
            path: '/',
            secure: process.env.NODE_ENV === 'production'
        })
        
        cookieStore.set('refreshToken', refreshToken, {
            httpOnly:  true,
            sameSite: 'lax',
            path: '/',
            secure: process.env.NODE_ENV === 'production'
        })
        
        return NextResponse.json({user})
    } catch (error) {
        return NextResponse.json(
            { message: 'Unexpected registration error' },
      { status: 500 }
        )
    }
}