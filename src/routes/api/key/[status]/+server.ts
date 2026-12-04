import { forwardKioskRequest } from '$lib/server/kiosk-api';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ params: { status } }) => {
	if (!/^[01][a-fA-F0-9]$/.test(status)) {
		return json({ message: 'Invalid key status' }, { status: 400 });
	}
	return forwardKioskRequest(`/key/${status}`);
};
