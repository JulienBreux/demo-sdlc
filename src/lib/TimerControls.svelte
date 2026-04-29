<script lang="ts">
  import { timer } from './timer';
</script>

<div class="flex gap-4">
  {#if $timer.status === 'running'}
    <button 
      class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-full transition-colors shadow-lg"
      on:click={() => timer.stop()}
    >
      Stop
    </button>
  {:else}
    <button 
      class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-full transition-colors shadow-lg disabled:opacity-50"
      on:click={() => timer.start()}
      disabled={$timer.remainingTime <= 0}
    >
      Start
    </button>
  {/if}

  <button 
    class="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-6 rounded-full transition-colors"
    on:click={() => timer.reset()}
  >
    Reset
  </button>
</div>
