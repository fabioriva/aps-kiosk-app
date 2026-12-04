import { PUBLIC_API } from '$env/static/public';
import { json } from '@sveltejs/kit';

export async function forwardKioskRequest(path: string, init?: RequestInit): Promise<Response> {
	try {
		const upstream = await fetch(`${PUBLIC_API}${path}`, init);
		const headers = new Headers({ 'Cache-Control': 'no-store' });
		const contentType = upstream.headers.get('content-type');
		if (contentType) headers.set('Content-Type', contentType);
		return new Response(upstream.body, { status: upstream.status, headers });
	} catch {
		return json(
			{ message: 'Kiosk API unavailable' },
			{ status: 502, headers: { 'Cache-Control': 'no-store' } }
		);
	}
}
