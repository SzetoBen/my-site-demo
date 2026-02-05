<script>
	import {
		Hero,
		Stats,
		Categories,
		LatestContent,
		BuiltBy,
		CodeMatcher,
	} from "statue-ssg";
	const { data } = $props();

	let isLocked = $state(true);

	function handleUnlock() {
		isLocked = false;
	}
</script>

<svelte:head>
	<title>Statue</title>
	<meta
		name="description"
		content="Statue SSG powered by Svelte, generates static sites from markdown content."
	/>
</svelte:head>

<div
	class="min-h-screen bg-linear-to-b from-(--color-hero-from) via-(--color-hero-via) to-(--color-hero-to)"
>
	<div class="flex flex-col items-center justify-center min-h-screen gap-8">
		<h1 class="text-3xl font-bold">Human Verification</h1>

		<CodeMatcher
			actionLabel="Confirm Deletion"
			sequenceLength={4}
			on:success={handleUnlock}
		/>
	</div>

	<Hero />

	<section class="typewriter-showcase">
		<BuiltBy />
	</section>

	<div class="stats-wrapper">
		<Stats />
	</div>

	<div class="container mx-auto px-4 py-10">
		<Categories directories={data.directories} />

		<LatestContent rootContent={data.rootContent} />
	</div>
</div>

<style>
	/* Add smooth scroll behavior */
	:global(html) {
		scroll-behavior: smooth;
	}

	/* Reduce padding of Stats component on this page to sit closer to BuiltBy */
	.stats-wrapper :global(.container) {
		padding-top: 1rem !important;
	}

	/* Typewriter Showcase Section */
	.typewriter-showcase {
		max-width: 1200px;
		margin: 0 auto;
		padding: 1rem 2rem 0;
		text-align: center;
		position: relative;
		z-index: 10;
	}
</style>
