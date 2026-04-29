<script lang="ts">
  import svelteLogo from './assets/svelte.svg'
  import viteLogo from '/vite.svg'
  import Counter from './lib/Counter.svelte'
  import { timer } from './lib/timer'
</script>

<main>
  <div>
    <a href="https://vite.dev" target="_blank" rel="noreferrer">
      <img src={viteLogo} class="logo" alt="Vite Logo" />
    </a>
    <a href="https://svelte.dev" target="_blank" rel="noreferrer">
      <img src={svelteLogo} class="logo svelte" alt="Svelte Logo" />
    </a>
  </div>
  <h1 class="text-3xl font-bold underline">Vite + Svelte</h1>

  <div class="p-4 bg-gray-100 rounded my-4">
    <p>Timer Status: {$timer.status}</p>
    <p>Remaining: {$timer.remainingTime}s</p>
    <button class="bg-blue-500 text-white px-2 py-1 rounded" on:click={() => timer.setTime(5)}>Set 5s</button>
    <button class="bg-green-500 text-white px-2 py-1 rounded" on:click={() => timer.start()}>Start</button>
    <button class="bg-red-500 text-white px-2 py-1 rounded" on:click={() => timer.stop()}>Stop</button>
    <button class="bg-gray-500 text-white px-2 py-1 rounded" on:click={() => timer.reset()}>Reset</button>
  </div>

  <div class="card">
    <Counter />
  </div>

  <p>
    Check out <a href="https://github.com/sveltejs/kit#readme" target="_blank" rel="noreferrer">SvelteKit</a>, the official Svelte app framework powered by Vite!
  </p>

  <p class="read-the-docs">
    Click on the Vite and Svelte logos to learn more
  </p>
</main>

<style>
  .logo {
    height: 6em;
    padding: 1.5em;
    will-change: filter;
    transition: filter 300ms;
  }
  .logo:hover {
    filter: drop-shadow(0 0 2em #646cffaa);
  }
  .logo.svelte:hover {
    filter: drop-shadow(0 0 2em #ff3e00aa);
  }
  .read-the-docs {
    color: #888;
  }
</style>
