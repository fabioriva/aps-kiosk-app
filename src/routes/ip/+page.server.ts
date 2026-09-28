import type { Actions } from './$types';
import { redirect } from '@sveltejs/kit';
import { exec } from 'child_process';

export const actions = {
	default: async ({ request }) => {
		// console.log(request);
		const data = await request.formData();
		const ip = data.get('ip') as string;
		const mask = data.get('mask') as string;
		const gateway = data.get('gateway') as string;
		const dns = data.get('dns') as string;
		const cmd = `
        sudo nmcli connection modify "Wired connection 1" ipv4.addresses "${ip}/${mask}";
        sudo nmcli connection modify "Wired connection 1" ipv4.gateway "${gateway}";
        sudo nmcli connection modify "Wired connection 1" ipv4.dns "${dns.split(' ').join(', ')}";
        sudo nmcli connection modify "Wired connection 1" ipv4.method manual;
        sudo nmcli device down eth0;
        sudo nmcli device up eth0;
      `;
		console.log(cmd);
		// Avvia la riconfigurazione dopo aver lasciato partire la risposta HTTP.
		// nmcli interrompe temporaneamente la rete e non deve tenere aperto il POST.
		setTimeout(() => {
			exec(cmd, (err, stdout, stderr) => {
				if (err) {
					console.error(stderr || err);
					return;
				}
				console.log(stdout);
			});
		}, 100);

		// throw redirect(303, '/');
	}
} satisfies Actions;
