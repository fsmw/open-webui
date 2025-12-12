<script lang="ts">
  import { onMount } from 'svelte';
  import { writable } from 'svelte/store';

  const credential = writable('');
  const status = writable('unknown');

  async function validate() {
    status.set('validating');
    // POST to a validation endpoint (stub)
    const res = await fetch('/admin/integrations/copilot/validate', { method: 'POST', body: JSON.stringify({ credential: $credential }) });
    if (res.ok) {
      const j = await res.json();
      status.set(j.ok ? 'ok' : 'error');
    } else {
      status.set('error');
    }
  }
</script>

<main>
  <h1>GitHub Copilot integration (stub)</h1>
  <label>
    Admin credential
    <input bind:value={$credential} placeholder="Enter admin credential" />
  </label>
  <button on:click={validate}>Validate</button>
  <p>Status: {$status}</p>
</main>
