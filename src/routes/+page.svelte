<script lang="ts">
    import ProjectCard from "./components/ProjectPreview.svelte";
    import { projects } from "$lib/projects";
</script>

<svelte:head>
    <title>Moritz Dünkel</title>
</svelte:head>

<main class="justify-center py-16 sm:py-32">
    <div class="max-w-xl w-full flex flex-col">
        <section class="flex flex-col gap-4">
            <h1 class="font-serif text-xl font-semibold">Moritz Dünkel</h1>

            <p>Im an electrical engineering Student from Germany.</p>
        </section>

        <section class="mt-12 flex flex-col gap-6">
            <h1 class="text-xl font-serif font-semibold">Projects</h1>
            <div class="flex flex-col gap-10">
                {#each projects as project}
                    <div>
                        <ProjectCard {...project} />
                    </div>
                {/each}
            </div>
        </section>
    </div>
</main>
