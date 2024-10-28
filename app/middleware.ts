import { NextRequest, NextResponse } from 'next/server';
import PocketBase from 'pocketbase';

export async function middleware(request: NextRequest) {
    try {
        const pb = new PocketBase(process.env.POCKETBASE_URL);
        const authCookie = request.cookies.get('pb_auth');

        if (!authCookie?.value) {
            return request.nextUrl.pathname.startsWith('/dashboard')
                ? NextResponse.redirect(new URL('/login', request.url))
                : NextResponse.next();
        }

        const parsedAuth = JSON.parse(authCookie.value);
        pb.authStore.save(parsedAuth.token);

        if (request.nextUrl.pathname.startsWith('/dashboard')) {
            if (!pb.authStore.isValid) {
                return NextResponse.redirect(new URL('/login', request.url));
            }
        }

        if (request.nextUrl.pathname.startsWith('/login') || request.nextUrl.pathname.startsWith('/signup') || request.nextUrl.pathname.startsWith('/forgot') || request.nextUrl.pathname === '/') {
            if (pb.authStore.isValid) {
                return NextResponse.redirect(new URL('/dashboard', request.url));
            }
        }
    } catch (error) {
        console.error('Middleware error:', error);
        return NextResponse.redirect(new URL('/', request.url));
    }
}
