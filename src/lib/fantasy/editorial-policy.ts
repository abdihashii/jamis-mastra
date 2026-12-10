export const FANTASY_WRITER_MODEL = 'neuralwatt/kimi-k3.1-pro';
export const FANTASY_EDITOR_MODEL = 'neuralwatt/kimi-k3.1-pro';
/** xhigh writing exceeds the per-call limit on a full week's evidence; grounding issues go back through revisions. */
export const FANTASY_WRITER_EFFORT = 'high';
export const FANTASY_EDITOR_EFFORT = 'xhigh';
export type FantasyEditorialEffort = typeof FANTASY_WRITER_EFFORT | typeof FANTASY_EDITOR_EFFORT;
/** Writer and reviewer of reports saved before the neuralwatt switch. */
export const LEGACY_FANTASY_EDITORIAL_MODEL = 'openai-codex/gpt-6-astra';
export const FANTASY_EDITORIAL_WORKFLOW_ID = 'prepare_fantasy_recap';
export const FANTASY_EDITORIAL_LIMITS = Object.freeze({
	revisions: 2,
	callMs: 600_000,
	totalMs: 1_800_000,
	assignmentChars: 1_000_000,
});

export function fantasyEditorialDefaults(effort: FantasyEditorialEffort) {
	return {
		maxSteps: 1,
		toolCallConcurrency: 1,
		modelSettings: {
			maxRetries: 0,
			timeout: { totalMs: FANTASY_EDITORIAL_LIMITS.callMs, stepMs: FANTASY_EDITORIAL_LIMITS.callMs },
		},
		providerOptions: { openaiCompatible: { reasoningEffort: effort } },
		tracingOptions: { hideInput: true, hideOutput: true },
	};
}
