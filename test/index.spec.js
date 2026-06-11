import {
	env,
	createExecutionContext,
	waitOnExecutionContext,
	SELF,
} from "cloudflare:test";
import { describe, it, expect } from "vitest";
import worker from "../src";

describe("m-mail worker", () => {
	it("responds with health check", async () => {
		const request = new Request("http://example.com/");
		const ctx = createExecutionContext();
		const response = await worker.fetch(request, env, ctx);
		await waitOnExecutionContext(ctx);
		const body = await response.json();
		expect(body.message).toBe("m-mail API is running");
	});

	it("returns 404 for unknown routes", async () => {
		const response = await SELF.fetch("http://example.com/unknown");
		expect(response.status).toBe(404);
	});
});
