<script>
	import Keyboard from '$lib/Keyboard.svelte';
	let nr = ''; // input value
	let showKeyboard = false;

	function handleFocus() {
		showKeyboard = true;
	}

	/** @param {string} value */
	function handleEnter(value) {
		console.log('Enter premuto:', value);
		// Esegui qui la logica della pagina, ad esempio una chiamata API.
	}
</script>

<div class="flex flex-col gap-12 items-center text-3xl max-w-150">
	<h2 class="font-bold uppercase">Emit Tag</h2>
	<form method="POST" class="space-y-6">
		<div>
			<label class="block font-medium py-3" for="nr">Tag number</label>
			<input
				class="border px-3 rounded w-full"
				name="nr"
				placeholder="1"
				bind:value={nr}
				on:focus={handleFocus}
			/>
		</div>
		<button class="bg-blue-600 text-white py-6 rounded w-full">Confirm tag number</button>
	</form>
	<h1 class="font-bold tracking-tighter uppercase px-3 py-6">Swipe the tag to write</h1>
	<!-- <h1 class="tracking-tighter uppercase px-3 py-6 text-green-500">Tag written!</h1> -->
	<a href="/">Back</a>
</div>
<Keyboard bind:value={nr} bind:showKeyboard onEnter={handleEnter} />
