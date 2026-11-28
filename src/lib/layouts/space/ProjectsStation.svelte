<script>
	import { projects, projectCategories } from '$lib/data/projects';

	/** @type {string | null} */
	let category = $state(null);

	let visible = $derived(
		category ? projects.filter((p) => p.categories?.includes(category)) : projects
	);

	/** @param {string | null} c */
	const select = (c) => (category = category === c ? null : c);
</script>

<div class="flex max-w-6xl flex-col gap-8">
	<header class="flex flex-col gap-2">
		<p data-reveal style:--i={0} class="text-xs tracking-[0.35em] text-white/50 uppercase">
			Things I've built
		</p>
		<h2 data-reveal style:--i={1} class="text-3xl font-light sm:text-5xl">Projects</h2>
	</header>

	<div data-reveal style:--i={2}>
		<div role="group" aria-label="Filter projects by tag" class="flex flex-wrap gap-2">
			{#each [null, ...projectCategories] as c (c)}
				<button
					type="button"
					aria-pressed={category === c}
					onclick={() => select(c)}
					class="rounded-full border px-3 py-1 text-xs transition {category === c
						? 'border-white/60 bg-white/15 text-white'
						: 'border-white/10 text-white/55 hover:border-white/30 hover:text-white/80'}"
				>
					{c ?? 'All'}
				</button>
			{/each}
		</div>
	</div>

	<div
		data-scrollable
		class="grid gap-4 pr-2 sm:max-h-[56vh] sm:grid-cols-2 sm:overflow-y-auto lg:grid-cols-3"
	>
		{#each visible as p, i (p.id)}
			<!-- Cards past the first two rows share one delay so the lock stays short. -->
			<div data-reveal style:--i={3 + Math.min(i, 6)}>
				<a
					href="/projects/{p.id}"
					class="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md transition hover:border-white/30"
				>
					{#if p.image}
						<img
							src={p.image}
							alt=""
							loading="lazy"
							class="aspect-video w-full object-cover object-top opacity-80 transition group-hover:opacity-100"
						/>
					{/if}
					<div class="flex flex-col gap-2 p-5">
						<div class="flex items-baseline justify-between gap-2">
							<h3 class="text-lg font-medium">{p.name}</h3>
							<span class="flex shrink-0 items-center gap-2 text-xs text-white/40">
								{#if p.links?.live}
									<span class="flex items-center gap-1 text-emerald-300/80">
										<span class="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
										Live
									</span>
								{/if}
								{p.period}
							</span>
						</div>
						<p class="line-clamp-3 text-sm text-white/65">{p.description}</p>
						<ul class="flex flex-wrap gap-1.5 pt-1">
							{#each p.tags.slice(0, 4) as tag (tag)}
								<li
									class="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-white/55"
								>
									{tag}
								</li>
							{/each}
						</ul>
					</div>
				</a>
			</div>
		{/each}
	</div>
</div>
