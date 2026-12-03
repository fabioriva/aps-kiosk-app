<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import type { SimpleKeyboard } from 'simple-keyboard/build/index.js';
	import 'simple-keyboard/build/css/index.css';

	export let value = '';
	export let showKeyboard = false;
	export let onEnter: (value: string) => void = () => {};
	export let onChange: (value: string) => void = () => {};

	let container: HTMLDivElement | undefined;
	let keyboard: SimpleKeyboard | undefined;

	onMount(async () => {
		const { SimpleKeyboard: Keyboard } = await import('simple-keyboard/build/index.js');
		if (!container) return;

		keyboard = new Keyboard(container, {
			layout: {
				default: ['7 8 9', '4 5 6', '1 2 3', '0 . {enter} {bksp}']
			},
			display: {
				'{bksp}': '⌫',
				'{enter}': '↵'
			},
			theme: 'hg-theme-default hg-layout-default',
			onChange: (input) => {
				value = input;
				onChange(input);
			},
			onKeyPress: (button) => {
				if (button === '{enter}') {
					onEnter(value);
					setTimeout(() => {
						showKeyboard = false;
					}, 150);
				}
			}
		});
	});

	$: if (keyboard && keyboard.getInput() !== value) {
		keyboard.setInput(value);
	}

	onDestroy(() => {
		keyboard?.destroy();
	});
</script>

<div
	bind:this={container}
	class="simple-keyboard fixed bottom-10 left-1/2 -translate-x-1/2 bg-white shadow-xl rounded-lg p-2 z-50"
	style="display: {showKeyboard ? 'block' : 'none'}"
></div>

<style>
	:global(.hg-button) {
		color: black !important;
		font-size: 20px !important;
		padding: 10px !important;
		display: inline-block !important;
	}

	:global(.simple-keyboard) {
		max-width: 240px;
	}
</style>
