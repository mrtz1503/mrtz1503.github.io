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
                
                    {#each projects.filter((project) => project.category !== "Experiment") as project}
                <div>

                    <ProjectCard {...project} />

                </div>
                    {/each}
            </div>
        </section>
    </div>
</main>

<!-- <style lang="postcss">
    @reference "tailwindcss";

    .page {
        max-width: 40rem;
        margin: 0 auto;
        padding: 1.5rem;
    }

    header {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .logo {
        font-weight: 600;
    }

    nav {
        display: flex;
        gap: 1.5rem;
        font-size: 0.9rem;
    }

    .hero {
        min-height: 80vh;
        display: flex;
        flex-direction: column;
        justify-content: center;
        max-width: 800px;
    }

    .hero h1 {
        font-size: clamp(3rem, 8vw, 7rem);
        line-height: 0.95;
        letter-spacing: -0.06em;
        margin: 0;
        font-weight: 500;
    }

    .hero p {
        max-width: 500px;
        font-size: 1.25rem;
        line-height: 1.5;
        color: #666;
        margin-top: 2rem;
    }

    section {
        margin-bottom: 10rem;
    }

    .section-header {
        display: grid;
        grid-template-columns: 3rem 1fr;
        border-top: 1px solid #ddd;
        padding-top: 1rem;
        margin-bottom: 3rem;
    }

    .section-header span {
        color: #888;
        font-size: 0.8rem;
    }

    .section-header h2 {
        font-size: 1rem;
        font-weight: 500;
        margin: 0;
    }

    .projects {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1.5rem;
    }

    .experiment {
        display: flex;
        justify-content: space-between;
        padding: 1rem 0;
        border-bottom: 1px solid #ddd;
    }

    .about {
        max-width: 700px;
    }

    .about p {
        font-size: clamp(2rem, 4vw, 4rem);
        line-height: 1.05;
        letter-spacing: -0.04em;
    }

    @media (max-width: 700px) {
        .page {
            padding: 1rem;
        }

        nav {
            display: none;
        }

        .projects {
            grid-template-columns: 1fr;
        }

        .hero {
            min-height: 70vh;
        }
    }
</style> -->
