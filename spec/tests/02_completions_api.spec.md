# Spec: Copilot Completions Proxy (Streaming)

Purpose
- Verify the server proxies completion requests to Copilot and correctly streams responses back to the browser while preserving OpenAI-compatible semantics.

Preconditions
- Server running locally with Copilot feature enabled and a valid GitHub Copilot token stored for the test user.
- Test user signed in with a session cookie or bearer token.

Test steps — streaming
1. Prepare an OpenAI-compatible request body with `stream: true`, for example:

```json
{
  "model": "gpt-5-mini",
  "messages": [{ "role": "user", "content": "Write a short haiku about coffee." }],
  "stream": true
}
```

2. Send a POST to `/api/providers/copilot/completions` with the request body and auth.
3. Expect HTTP 200 and a chunked response (Transfer-Encoding: chunked or SSE) where the server forwards streaming chunks from Copilot.
4. For each chunk received, assert it contains either a partial text delta or an event framing consistent with OpenAI streaming shape (e.g., `{ "choices": [{ "delta": {"content":"..."} }] }`).
5. Confirm that the stream terminates cleanly (final chunk indicates completion) and the connection closes or a sentinel like `[DONE]` is sent depending on your chosen streaming protocol.
6. Verify no Copilot or GitHub tokens are present in any streamed chunk or final payload.

Test steps — non-streaming
1. Repeat the request with `stream: false` or omit `stream`.
2. Expect HTTP 200 with a complete JSON response containing `choices` and final text.
3. Assert the response contains `usage` or `model` metadata if provided by the adapter (optional), and that no tokens are included.

Edge cases
- Timeout handling: interrupt the stream mid-way and ensure the server cancels the upstream request without leaking state.
- Model not enabled: if Copilot returns a model-not-supported error, ensure the server returns a helpful 4xx/5xx with explanatory message.
- Large responses: verify that large responses stream progressively rather than buffering entire output in memory.

Acceptance criteria
- Streaming requests receive chunked/delimited partial outputs that the client can render incrementally.
- Non-streaming requests return a single final JSON result matching OpenAI-compatible shape.
- No secrets (Copilot/GitHub tokens) are exposed to the client or logs.
- Server handles cancellations and errors gracefully and returns explanatory messages for gated/unsupported models.

Notes for implementers
- Choose a streaming protocol for the web client (SSE, chunked JSON, or websockets) and implement a translator in the server to map Copilot stream frames to the chosen protocol.
- Add unit tests that mock Copilot streaming responses to validate chunk translation and cancellation.
- For local dev only: you may test using a developer Copilot token read from `~/.config/github-copilot/apps.json`, but do not commit or expose this token.
