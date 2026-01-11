import { NextRequest, NextResponse } from "next/server";

export default function MiddlewareNotFoundError(req: NextRequest){
    const accessToken = req.cookies.get('access_token');
    const refreshToken = req.cookies.get('refresh_token');

    const isAuthRoute = req.nextUrl.pathname.startsWith('/auth');

    if(!accessToken && !refreshToken && !isAuthRoute){
        return NextResponse.redirect(
            new URL('/auth', req.url)
        )
    }

    if((accessToken || refreshToken) && isAuthRoute){
        return NextResponse.redirect(
            new URL('/dashboard', req.url)
        )
    }

    return NextResponse.next()
}

export const config = {
    match: ['/((?!_next/static|_next/image|auth).*)']
}