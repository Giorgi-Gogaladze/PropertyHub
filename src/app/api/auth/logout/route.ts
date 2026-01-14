import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(){
    try {
        const cookieStore = await cookies();
        const refreshToken = cookieStore.get('refreshToken')?.value;

        if(refreshToken){
            await fetch('https://techgazzeta.org/iam/auth/logout', {
            method: 'POST',
            headers: {'Content-Type': 'applicaton/json'},
            body: JSON.stringify({refreshToken})
        });
        }
        
        cookieStore.delete('accessToken');
        cookieStore.delete('refreshToken');

        return NextResponse.json({success: true})
    } catch (error) {
        return NextResponse.json(
            {message: 'logout failed'},
            {status: 500}
        )
    }
}