import { cookies } from "next/headers";
import {  NextResponse } from "next/server";

export async function POST() {
    try {
        const cookieStore = await cookies();
        const refreshToken = cookieStore.get('refreshToken')?.value;

        if(!refreshToken){
            return NextResponse.json(
            {message: 'no refresh token'},
            {status: 401}
            );
        };

        const response = await fetch('https://techgazzeta.org/iam/auth/refresh', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({refreshToken})
        });

        if(!response.ok){
            console.log('refresh response status:', response.status);
            cookieStore.delete('accessToken');
            cookieStore.delete('refreshToken');
            return NextResponse.json(
            {message: 'refreshtoken is invalid'},
            {status: 401}
            )
        }

        const { accessToken } = await response.json();

        cookieStore.set('accessToken', accessToken, {
            httpOnly: true,
            sameSite: 'lax',
            path: '/',
            secure: process.env.NODE_ENV === 'production'
        });
        
        return NextResponse.json({ success: true})
    } catch (error) {
        return NextResponse.json(
            {massage: 'refresh  token failed'},
            {status: 500}
        )
    }
}