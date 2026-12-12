/**
 * "Builder" content, drawn from work experience (InnovationWithin backend
 * role). Each area is one card on the Builder station.
 *
 * @typedef {Object} BuildArea
 * @property {string}   id
 * @property {string}   title
 * @property {string}   summary
 * @property {string[]} points
 * @property {string[]} tags
 */

export const headline = 'Builder';

/** Dictionary-style definition shown when hovering the headline. */
export const headlineDefinition = {
	pronunciation: '/ˈbɪl·dər/',
	partOfSpeech: 'noun',
	meaning:
		'A person who designs and constructs things — taking an idea from sketch to something real that works and keeps working.'
};

export const tagline =
	'I design and ship systems end to end — AI agents and pipelines, event-driven backends, and the platform underneath them.';

/** @type {BuildArea[]} */
export const areas = [
	{
		id: 'agents',
		title: 'Agents & AI pipelines',
		summary: 'LLM-powered flows that run unattended and recover on their own.',
		points: [
			'AI processing pipeline built end to end, from event-driven Lambda detection to the APIs that act on it',
			'Opt-in automated AI flows, gated by per-user settings and org-level feature flags',
			'Background AI workers on ECS with retry, backoff, idempotent status writes and crash recovery',
			'Versioned prompt library on PostgreSQL JSONB'
		],
		tags: ['OpenAI', 'Portkey', 'Lambda', 'ECS', 'SQS']
	},
	{
		id: 'system-design',
		title: 'System design',
		summary: 'Breaking big systems into pieces that can change without breaking each other.',
		points: [
			'Split a legacy Express monolith into domain modules without breaking frontend contracts',
			'Designed a standalone webhook service and weighed SQS vs HTTP handoff',
			'Migrated core application state from DynamoDB to relational tables',
			'Set team conventions for layering, query builders and naming'
		],
		tags: ['Node.js', 'PostgreSQL', 'MySQL', 'DynamoDB', 'Event-driven']
	},
	{
		id: 'performance',
		title: 'Performance & platform',
		summary: 'Measuring every layer before changing any of them.',
		points: [
			'~530 ms cut from a core user interaction; server time per request nearly halved',
			'Auth middleware 210 ms → 50 ms by reusing tokens and dropping duplicate lookups',
			'Led the Node 18 → 22 → 24 upgrade across API, Lambda and ECS services',
			'CloudWatch Logs Insights instrumentation for webhook timeouts'
		],
		tags: ['AWS', 'Profiling', 'Express 5', 'AWS SDK v3', 'Docker']
	}
];
