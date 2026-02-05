<script>
	import { createEventDispatcher } from 'svelte';
	const dispatch = createEventDispatcher();

	// Props
	let { actionLabel = 'Confirm', sequenceLength = 4 } = $props();

	// State
	let keys = ['A', 'B', 'C', 'D'];
	let generatedSequence = $state([]);
	let userSequence = $state([]);
	let isPlaying = $state(false);
	let activeKey = $state(null);
	let status = $state('idle'); // 'idle', 'playing', 'input', 'success', 'error'

	async function startChallenge() {
		console.log('Challenge Started!');
		status = 'playing';
		userSequence = [];

		// Generate sequence
		generatedSequence = Array.from({ length: sequenceLength }, () =>
			Math.floor(Math.random() * keys.length)
		);

		await playSequence();
	}

	async function playSequence() {
		isPlaying = true;
		for (let index of generatedSequence) {
			activeKey = index;
			console.log('Playing key:', keys[index]);
			await new Promise((r) => setTimeout(r, 600));
			activeKey = null;
			await new Promise((r) => setTimeout(r, 200));
		}
		isPlaying = false;
		status = 'input';
		console.log('Waiting for user input...');
	}

	function handleInput(index) {
		console.log('User pressed:', keys[index], 'Status:', status);
		if (status !== 'input' || isPlaying) return;

		userSequence.push(index);
		const step = userSequence.length - 1;

		if (userSequence[step] !== generatedSequence[step]) {
			console.log('Wrong key! Resetting...');
			status = 'error';
			setTimeout(startChallenge, 1000);
			return;
		}

		if (userSequence.length === generatedSequence.length) {
			console.log('Success! Dispatching event...');
			status = 'success';
			dispatch('success');
		}
	}
</script>

<div class="p-6 bg-slate-900 border border-slate-700 rounded-xl text-center shadow-xl">
	<div class="grid grid-cols-2 gap-4 mb-6">
		{#each keys as key, i}
			<button
				type="button"
				onclick={() => handleInput(i)}
				class="h-20 w-20 rounded-lg font-bold text-2xl transition-all
        {activeKey === i
					? 'bg-blue-500 scale-95 shadow-[0_0_20px_rgba(59,130,246,0.6)]'
					: 'bg-slate-800 text-slate-400'}
        {status === 'error' ? 'border-red-500' : 'border-transparent'}
        border-2"
			>
				{key}
			</button>
		{/each}
	</div>

	<div class="h-10">
		{#if status === 'idle'}
			<button
				onclick={startChallenge}
				class="bg-blue-600 hover:bg-blue-500 px-6 py-2 rounded-full font-bold text-white transition-transform active:scale-95"
			>
				Begin Challenge
			</button>
		{:else if status === 'playing'}
			<p class="text-blue-400 animate-pulse">Watch the sequence...</p>
		{:else if status === 'input'}
			<p class="text-slate-300">Repeat: {userSequence.length} / {sequenceLength}</p>
		{:else if status === 'error'}
			<p class="text-red-500 font-bold">Incorrect! Try again...</p>
		{:else if status === 'success'}
			<p class="text-green-500 font-bold">Success! Unlocking...</p>
		{/if}
	</div>
</div>
