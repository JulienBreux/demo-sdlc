<script lang="ts">
  import TimerDisplay from './lib/TimerDisplay.svelte'
  import ProgressRing from './lib/ProgressRing.svelte'
  import TimerControls from './lib/TimerControls.svelte'
  import TimeInput from './lib/TimeInput.svelte'
  import { timer } from './lib/timer'
</script>

<main class="min-h-screen flex items-center justify-center bg-gray-50 p-4">
  <div class="bg-white p-8 rounded-3xl shadow-xl flex flex-col items-center gap-8 max-w-sm w-full">
    <h1 class="text-2xl font-bold text-gray-800">Timer</h1>

    <ProgressRing 
      remainingTime={$timer.remainingTime} 
      duration={$timer.duration}
      size={250}
      color={$timer.status === 'finished' ? 'text-red-500' : 'text-blue-500'}
    >
      <TimerDisplay seconds={$timer.remainingTime} />
    </ProgressRing>

    <TimeInput />

    <TimerControls />
  </div>
</main>
