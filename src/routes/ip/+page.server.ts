import type { Actions } from './$types';
import { fail } from '@sveltejs/kit';
import { exec } from 'node:child_process';
import { isIPv4 } from 'node:net';

export const actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		const ip = data.get('ip');
		const mask = data.get('mask');
		const gateway = data.get('gateway');
		const dns = data.get('dns');

		if (typeof ip !== 'string' || !isIPv4(ip.trim())) {
			return fail(400, { error: 'Enter a valid IPv4 address.' });
		}
		if (typeof mask !== 'string' || !/^\d{1,2}$/.test(mask.trim()) || Number(mask) > 32) {
			return fail(400, { error: 'Enter a CIDR prefix from 0 to 32.' });
		}
		if (typeof gateway !== 'string' || (gateway.trim() !== '' && !isIPv4(gateway.trim()))) {
			return fail(400, { error: 'Enter a valid IPv4 gateway or leave it blank.' });
		}
		const dnsServers = typeof dns === 'string' ? dns.trim().split(/\s+/).filter(Boolean) : undefined;
		if (!dnsServers?.every(isIPv4)) {
			return fail(400, { error: 'Enter IPv4 DNS addresses separated by spaces or leave it blank.' });
		}

		const cmd = `
        sudo nmcli connection modify "Wired connection 1" ipv4.addresses "${ip.trim()}/${Number(mask)}";
        sudo nmcli connection modify "Wired connection 1" ipv4.gateway "${gateway.trim()}";
        sudo nmcli connection modify "Wired connection 1" ipv4.dns "${dnsServers.join(', ')}";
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
	}
} satisfies Actions;
