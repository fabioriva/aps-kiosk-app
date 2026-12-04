<script lang="ts">
	import { onMount } from 'svelte';
	import { setWSContext, type WSState } from '$lib/ws-context';
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { PUBLIC_NAME, PUBLIC_WS } from '$env/static/public';

	let wsState = $state<WSState>({
		connected: false,
		message: undefined
	});
	// $inspect(wsState);

	const stateTimeoutMs = 3000;

	onMount(() => {
		const socket = new WebSocket(PUBLIC_WS);
		let expiry: ReturnType<typeof setTimeout> | undefined;
		const clearState = () => {
			clearTimeout(expiry);
			wsState.message = undefined;
		};

		socket.onopen = () => {
			wsState.connected = true;
		};
		socket.onmessage = (event) => {
			try {
				const message = JSON.parse(event.data);
				if (typeof message?.comm !== 'boolean') return;
				wsState.message = message;
			} catch {
				return;
			}
			clearTimeout(expiry);
			expiry = setTimeout(clearState, stateTimeoutMs);
		};
		socket.onclose = () => {
			wsState.connected = false;
			clearState();
		};
		return () => {
			clearTimeout(expiry);
			socket.close();
		};
	});
	setWSContext(wsState);

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<div
	class="flex flex-col items-center justify-center gap-6 h-screen bg-black cursor-none text-white"
>
	<div
		class="absolute top-0 w-full h-[70px] flex items-center justify-center font-bold text-3xl tracking-tighter uppercase px-3"
	>
		<h1 class="grow">
			Sotefin SA <span class="bg-red-600 px-3">Aps Kiosk {PUBLIC_NAME}</span>
		</h1>
		<div class={`${wsState.message?.comm ? 'text-green-700' : 'text-red-600'}`}>
			<!-- {wsState.message?.page !== undefined
        ? "P" + wsState.message?.page
        : undefined} -->
			<a href="/ip">{wsState.message?.comm ? 'ONLINE' : 'OFFLINE'}</a>
		</div>
	</div>
	{@render children()}
	<div
		class="absolute bottom-0 w-full h-[70px] flex items-center justify-center font-bold text-3xl"
	>
		{#if wsState.message && wsState.message.card !== 0}
			<h1>Tag # {wsState.message.card} UID {wsState.message.uid?.substring(0, 8)}</h1>
		{/if}
	</div>
</div>
