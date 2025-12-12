# Spec: Copilot Models API

Purpose
- Verify the server returns a sanitized list of Copilot models for an authenticated user.

Preconditions
- Server running locally (dev server) with Copilot feature enabled.
- Test user signed in and has a stored GitHub Copilot token (or use local dev token read only).

Test steps
1. Send GET request to `/api/providers/copilot/models` with a valid session cookie or bearer token.
2. Expect HTTP 200 response.
3. Response body should be a JSON array of objects; for each object assert:
   - `id` (string) exists and is non-empty
   - `name` (string) exists
   - `max_output_tokens` (number) exists
   - `max_context_tokens` (number) exists
   - `model_picker_enabled` (boolean) exists
4. Assert at least one model has `model_picker_enabled: true`.

Acceptance criteria
- API returns 200 and a well-formed array meeting the field contract above.
- No Copilot or GitHub token values are present in the response.

Notes
- If running locally without OAuth, you can stub the token exchange or use the local `~/.config/github-copilot/apps.json` for dev testing only.