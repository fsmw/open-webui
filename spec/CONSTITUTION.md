Project Constitution: GitHub Copilot integration for open-webui

Goal
- Add server-side support for GitHub Copilot models so the local open-webui fork can list Copilot models and stream completions via a secure backend proxy.

Scope
- Server token exchange, token keeper/refresh, model-list endpoint, completions proxy (streaming), and client wiring in open-webui to list and select models.
- Excludes deep editor parity (tool-calls) and automated provisioning of Copilot subscriptions.

Stakeholders
- You (owner, Copilot Pro+ account holder)
- Backend developer (adapter & token handling)
- Frontend developer (open-webui wiring)
- QA / tester

Acceptance criteria
- `GET /api/providers/copilot/models` returns sanitized model list with capability fields.
- open-webui lists Copilot models in the model picker and allows selecting one for a chat session.
- `POST /api/providers/copilot/completions` proxies requests and streams responses to the browser; no Copilot or GitHub tokens are exposed to the browser or logs.
- Tests mock token exchange and model responses; manual E2E passes with your Copilot Pro+ account.

Security & Constraints
- GitHub OAuth and Copilot tokens must be stored server-side and encrypted at rest; never returned to clients.
- Strict CORS: only allow requests from your open-webui origin(s).
- Feature-flag the Copilot integration so deployments without credentials remain unaffected.
- Dev shortcut (dev only): reading `~/.config/github-copilot/apps.json` is allowed for local testing but must not be committed.

Minimal API contracts
1) GET /api/providers/copilot/models
- Auth: server session (cookie or bearer)
- Response: JSON array of objects: { id, name, max_output_tokens, max_context_tokens, model_picker_enabled }

2) POST /api/providers/copilot/completions
- Body: OpenAI-compatible request (model, prompt/messages, max_tokens, stream flag)
- Behavior: server translates to Copilot API, attaches Copilot headers, proxies stream back to client
- Response: streamed chunks or final JSON depending on `stream` flag

3) POST /api/providers/copilot/auth (optional)
- Server completes OAuth flow with GitHub and stores user-scoped GitHub token for Copilot exchange

Phased plan
- Spec & tests (spec-kit): add this constitution and define acceptance tests.
- Server prototype: implement `GET /models` using token-exchange and Copilot `/models` call.
- Token keeper/auth: caching and refreshing Copilot tokens per user.
- Completions proxy: implement `POST /completions` with streaming support and error handling.
- Client wiring: add `github-copilot` provider to `open-webui/src/lib/stores`, fetch models and call proxy.
- Tests & rollout: unit tests, E2E with real account, feature-flagged release.

Spec-kit usage
- Install specify CLI: `uv tool install specify-cli --from git+https://github.com/github/spec-kit.git`
- Init spec scaffold using the copilot template: `uvx --from git+https://github.com/github/spec-kit.git specify init . --ai copilot`
- Add acceptance tests under `spec/` and iterate using specify CLI.

Branching & workflow (suggested)
- `feature/spec/copilot-openwebui` — add constitution & spec-kit tests
- `feature/server/copilot-proxy` — server prototype: models endpoint
- `feature/server/copilot-auth` — token keeper + auth
- `feature/server/copilot-completions` — completions proxy + streaming
- `feature/client/openwebui-copilot` — front-end wiring and model picker
- Small, frequent PRs; test each piece independently.

Dev notes
- Reuse existing code in this repo: `crush/internal/oauth/copilot/oauth.go` and `.../keeper.go` for headers and token logic, and `opencode`'s openai-compat shim for request mapping.
- Local testing: you can use your Copilot Pro+ account; prefer completing an OAuth flow to issue tokens rather than pasting tokens into code.

Next actions
- I can scaffold spec-kit test stubs and a basic `spec/` test file, or implement the `GET /models` server prototype next. Which would you like me to do?