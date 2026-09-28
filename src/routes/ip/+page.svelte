<script lang="ts">
	import Keyboard from '$lib/Keyboard.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	let ip = $state('');
	let mask = $state('');
	let gateway = $state('');
	let dns = $state('');
	let keyboardValue = $state('');
	let activeInput = $state('ip');
	let showKeyboard = $state(false);

	function handleFocus(input: string, value: string) {
		activeInput = input;
		keyboardValue = value;
		showKeyboard = true;
	}

	function handleKeyboardChange(value: string) {
		if (activeInput === 'ip') ip = value;
		if (activeInput === 'mask') mask = value;
		if (activeInput === 'gateway') gateway = value;
		if (activeInput === 'dns') dns = value;
	}

	function handleEnter(value: string) {
		console.log('Enter premuto:', value);
		// Esegui qui la logica della pagina, ad esempio una chiamata API.
	}
</script>

<div class="flex flex-col gap-10 items-center text-3xl">
	<h2 class="font-bold">Configure Network Interface</h2>

	<form method="POST" class="space-y-6 min-w-lg">
		<!-- <div>
    <label class="block font-medium">Interface</label>
    <select name="iface" class="border p-2 rounded w-full">
      <option value="eth0">eth0</option>
      <option value="wlan0">wlan0</option>
    </select>
  </div>

  <div>
    <label class="block font-medium">Mode</label>
    <select name="mode" class="border p-2 rounded w-full">
      <option value="dhcp">DHCP</option>
      <option value="static">Static</option>
    </select>
  </div> -->

		<div>
			<label class="block font-medium py-1.5" for="ip">IP Address</label>
			<input
				name="ip"
				class="border p-2 rounded w-full"
				placeholder="192.168.0.201"
				bind:value={ip}
				on:focus={() => handleFocus('ip', ip)}
			/>
		</div>

		<div>
			<label class="block font-medium py-1.5" for="mask">Netmask (CIDR)</label>
			<input
				name="mask"
				class="border p-2 rounded w-full"
				placeholder="24"
				bind:value={mask}
				on:focus={() => handleFocus('mask', mask)}
			/>
		</div>

		<div>
			<label class="block font-medium py-1.5" for="gateway">Gateway</label>
			<input
				name="gateway"
				class="border p-2 rounded w-full"
				placeholder="192.168.1.1"
				bind:value={gateway}
				on:focus={() => handleFocus('gateway', gateway)}
			/>
		</div>

		<div>
			<label class="block font-medium py-1.5" for="dns">DNS (space separated)</label>
			<input
				name="dns"
				class="border p-2 rounded w-full"
				placeholder="1.1.1.1 8.8.8.8"
				bind:value={dns}
				on:focus={() => handleFocus('dns', dns)}
			/>
		</div>

		<button class="bg-blue-600 text-white px-4 py-2 rounded w-full"> Apply </button>
		{#if form?.error}
			<!-- this message is ephemeral; it exists because the page was rendered in
	       response to a form submission. it will vanish if the user reloads -->
			<p class="text-center">Error, something went wrong!</p>
		{/if}
	</form>

	<a href="/">Back</a>
	<!-- <a href="/picamera">Picamera</a> -->
</div>
<Keyboard
	bind:value={keyboardValue}
	bind:showKeyboard
	onChange={handleKeyboardChange}
	onEnter={handleEnter}
/>
