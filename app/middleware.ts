import { NextRequest, NextResponse } from 'next/server';
import PocketBase from 'pocketbase';

export function middleware(request: NextRequest) {
    const pb = new PocketBase(process.env.POCKETBASE_URL);

    if (request.nextUrl.pathname.startsWith('/dashboard')) {
        const authCookie = request.cookies.get('pb_auth');
        const token = authCookie?.value ? JSON.parse(authCookie.value).token : null;
        pb.authStore.save(token);

        if (!token || !pb.authStore.isValid) {
            const url = request.nextUrl.clone();
            url.pathname = '/login';
            return NextResponse.redirect(url);
        }
    }

    if (request.nextUrl.pathname.startsWith('/login') || request.nextUrl.pathname.startsWith('/signup') || request.nextUrl.pathname.startsWith('/forgot') || request.nextUrl.pathname === '/') {
        const authCookie = request.cookies.get('pb_auth');
        const token = authCookie?.value ? JSON.parse(authCookie.value).token : null;
        pb.authStore.save(token);

        if (!token || pb.authStore.isValid) {
            const url = request.nextUrl.clone();
            url.pathname = '/dashboard';
            return NextResponse.redirect(url);
        }
    }
}
