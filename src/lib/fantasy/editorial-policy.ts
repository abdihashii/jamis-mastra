export const FANTASY_WRITER_MODEL = 'neuralwatt/glm-5.3';
export const FANTASY_EDITOR_MODEL = 'neuralwatt/kimi-k3.1-pro';
/** Writer and reviewer of reports saved before the neuralwatt switch. */
export const LEGACY_FANTASY_EDITORIAL_MODEL = 'openai-codex/gpt-6-astra';
export const FANTASY_EDITORIAL_WORKFLOW_ID = 'prepare_fantasy_recap';
export const FANTASY_EDITORIAL_LIMITS = Object.freeze({
	revisions: 2,
	callMs: 600_000,
	totalMs: 1_800_000,
	assignmentChars: 1_000_000,
});

export function fantasyEditorialDefaults() {
	return {
		maxSteps: 1,
		toolCallConcurrency: 1,
		modelSettings: {
			maxRetries: 0,
			timeout: { totalMs: FANTASY_EDITORIAL_LIMITS.callMs, stepMs: FANTASY_EDITORIAL_LIMITS.callMs },
		},
		providerOptions: { openaiCompatible: { reasoningEffort: 'xhigh' } },
		tracingOptions: { hideInput: true, hideOutput: true },
	};
}
