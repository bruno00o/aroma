import { generateDemoIcal } from '@/app/lib/demo-ical';

export async function GET(
    _request: Request,
    { params }: { params: Promise<{ type: string }> },
) {
    const { type } = await params;
    const ical = generateDemoIcal(type);

    if (!ical) {
        return new Response('Unknown demo calendar', { status: 404 });
    }

    return new Response(ical, {
        headers: {
            'Content-Type': 'text/calendar; charset=utf-8',
            'Cache-Control': 'no-store',
        },
    });
}
