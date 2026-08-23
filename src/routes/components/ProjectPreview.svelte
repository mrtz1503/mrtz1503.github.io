<script lang="ts">
	import type { Project } from "$lib/projects";
	

	let { title, description, image, url }: Project = $props();
</script>

<div class="flex flex-col gap-3">
	<img src={image} alt={title} class="aspect-video bg-gray-200 opacity-100" />

	<a data-goatcounter-click="{url}"
		href={url}
		class="flex flex-row justify-between gap-6 duration-300 hover:scale-101 hover:text-blue-400"
	>
		<p class="underline">{title}</p>

		<svg
			xmlns="http://www.w3.org/2000/svg"
			height="20px"
			viewBox="0 -960 960 960"
			width="20px"
			fill="currentColor"
			><path
				d="m256-240-56-56 384-384H240v-80h480v480h-80v-344L256-240Z"
			/></svg
		>
	</a>
	<p>{description}</p>
</div>

