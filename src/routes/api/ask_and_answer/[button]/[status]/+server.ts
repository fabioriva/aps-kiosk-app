import { forwardKioskRequest } from '$lib/server/kiosk-api';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ params: { button, status } }) => {
	if ((button !== 'cancel' && button !== 'confirm') || (status !== '0' && status !== '1')) {
		return json({ message: 'Invalid answer command' }, { status: 400 });
	}
	return forwardKioskRequest(`/${button}/${status}`);
};
