import projectsJson from './projects.json';

/**
 * Projects in display order: anything with a live link first, then by the
 * hand-set `order` (lower comes first). Projects without an `order` sink to
 * the end of their group, newest period first.
 */
export const projects = [...projectsJson].sort((a, b) => {
	const live = Number(!!b.links?.live) - Number(!!a.links?.live);
	if (live) return live;
	const order = (a.order ?? Infinity) - (b.order ?? Infinity);
	if (order) return order;
	return String(b.period).localeCompare(String(a.period));
});

/** Every category used by at least one project, most common first. */
export const projectCategories = (() => {
	/** @type {Map<string, number>} */
	const counts = new Map();
	for (const p of projects) {
		for (const c of p.categories ?? []) counts.set(c, (counts.get(c) ?? 0) + 1);
	}
	return [...counts.entries()]
		.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
		.map(([c]) => c);
})();
