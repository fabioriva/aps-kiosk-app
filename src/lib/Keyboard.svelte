<script>
	import { onDestroy, onMount } from 'svelte';
	import 'simple-keyboard/build/css/index.css';

	export let value = '';
	export let showKeyboard = false;
	export let onEnter = () => {};
	export let onChange = () => {};

	let container;
	let keyboard;

	onMount(async () => {
		const module = await import('simple-keyboard/build/index.js');
		const Keyboard = module.SimpleKeyboard;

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
