<script lang="ts">
  import TimerDisplay from './lib/TimerDisplay.svelte'
  import ProgressRing from './lib/ProgressRing.svelte'
  import TimerControls from './lib/TimerControls.svelte'
  import TimeInput from './lib/TimeInput.svelte'
  import { timer } from './lib/timer'
  import { playBeep } from './lib/audio'

  $effect(() => {
    if ($timer.status === 'finished') {
      playBeep();
    }
  });
</script>

<main class="min-h-screen flex items-center justify-center bg-gray-50 p-4 font-sans">
  <div class="bg-white p-10 rounded-[2.5rem] shadow-2xl flex flex-col items-center gap-10 max-w-sm w-full border border-gray-100">
    <header class="text-center">
      <h1 class="text-3xl font-black text-gray-900 tracking-tight">Timer</h1>
      <p class="text-gray-500 text-sm mt-1">Simple. Fast. Reliable.</p>
    </header>

    <div class="relative group">
      <ProgressRing 
        remainingTime={$timer.remainingTime} 
        duration={$timer.duration}
        size={280}
        stroke={12}
        color={$timer.status === 'finished' ? 'text-red-500' : 'text-indigo-600'}
      >
        <div class="flex flex-col items-center">
          <TimerDisplay seconds={$timer.remainingTime} />
          <span class="text-xs font-bold uppercase tracking-widest text-gray-400 mt-2">{$timer.status}</span>
        </div>
      </ProgressRing>
    </div>

    <div class="w-full space-y-6">
      <TimeInput />
      <div class="flex justify-center pt-2">
        <TimerControls />
      </div>
    </div>

    <footer class="text-[10px] text-gray-300 uppercase tracking-[0.2em] mt-2">
      Svelte 5 &bull; TypeScript &bull; Tailwind
    </footer>
  </div>
</main>

<style>
  :global(body) {
    @apply bg-gray-50;
  }
</style>
