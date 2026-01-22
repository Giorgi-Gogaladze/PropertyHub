import { NextRequest, NextResponse} from 'next/server'

export function proxy(req: NextRequest){
    const { pathname } = req.nextUrl

    const accessToken = req.cookies.get('accessToken');
    const refreshToken = req.cookies.get('refreshToken');

    const isAuthRoute = pathname === '/auth';

    if (!accessToken && !refreshToken && !isAuthRoute) {
        return NextResponse.redirect(new URL('/auth', req.url));
    }

    
    return NextResponse.next();

}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico).*)']
}