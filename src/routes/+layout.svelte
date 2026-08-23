<script lang="ts">
	import "@fontsource/inter/400.css";

	import "../app.css";

	import favicon from "$lib/assets/favicon.svg";
	import { page } from "$app/state";

	let { children } = $props();
</script>

<svelte:head>
	<title>Moritz Dünkel — Designer & Developer</title>
	<meta
		name="description"
		content="Designer and developer building digital products and experiments."
	/>
	<link rel="icon" href={favicon} />
</svelte:head>

<nav class="flex justify-center py-6 text-gray-400 text-sm">
	<div class=" w-full flex flex-row justify-between gap-8">
		<div class="flex gap-4">
			<a href="/" class={page.url.pathname === "/" ? "text-black" : ""}
				>Home</a
			>
			<a data-goatcounter-click="https://mrtz1503.github.io/md-wiki" href="https://mrtz1503.github.io/md-wiki">Wiki</a>
		</div>

		<div class="">
			<a data-goatcounter-click="https://github.com/mrtz1503" href="https://github.com/mrtz1503" class="underline">GitHub</a>
		</div>
	</div>
</nav>

<div class="flex-grow">
{@render children()}

</div>

<footer class="flex flex-col text-sm">
	<p class="self-center text-xl">🤔</p>
	<div class="flex flex-row justify-between gap-8 py-8 text-gray-400 ">
		<a href="/imprint">Imprint</a>
		<p>Build with ❤️ and SvelteKit</p>
		<p>© 2026</p>
	</div>
</footer>
