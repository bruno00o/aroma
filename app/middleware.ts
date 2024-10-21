import { NextRequest, NextResponse } from 'next/server';
import PocketBase from 'pocketbase';

export function middleware(request: NextRequest) {
    const pb = new PocketBase(process.env.POCKETBASE_URL);
    const authCookie = request.cookies.get('pb_auth');
    const token = authCookie?.value ? JSON.parse(authCookie.value).token : null;
    pb.authStore.save(token);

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
}
