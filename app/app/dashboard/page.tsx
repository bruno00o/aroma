import { cookies } from 'next/headers';

export default function dashboard() {

    const cookie = cookies().get('pb_auth');

    if (!cookie) throw new Error('Not logged in');

    // const { model } = JSON.parse(cookie.value);
    return (
        <div className="flex items-center justify-center h-screen p-4">
            <h1 className="text-4xl">Dashboard</h1>
        </div>
    );
}