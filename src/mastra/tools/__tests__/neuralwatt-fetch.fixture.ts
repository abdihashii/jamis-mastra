import { expect, spyOn } from 'bun:test';
import process from 'node:process';

/** Serves neuralwatt chat completions from a scripted handler through the real model router path. */
export function neuralwattFetch(reply: (body: Record<string, any>) => Response): () => void {
	const previousKey = process.env.NEURALWATT_API_KEY;
	process.env.NEURALWATT_API_KEY = 'fixture';
	const spy = spyOn(globalThis, 'fetch').mockImplementation((async (url: RequestInfo | URL, init?: RequestInit) => {
		expect(String(url)).toBe('https://api.neuralwatt.com/v1/chat/completions');
		return reply(JSON.parse(init!.body as string));
	}) as typeof fetch);
	return () => {
		spy.mockRestore();
		if (previousKey === undefined)
			delete process.env.NEURALWATT_API_KEY;
		else process.env.NEURALWATT_API_KEY = previousKey;
	};
}

export function chatCompletion(model: string, message: Record<string, unknown>, finishReason = 'stop'): Response {
	return Response.json({
		id: 'chatcmpl_fixture',
		object: 'chat.completion',
		created: 1800000000,
		model,
		choices: [{ index: 0, message: { role: 'assistant', ...message }, finish_reason: finishReason }],
		usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
	});
}
