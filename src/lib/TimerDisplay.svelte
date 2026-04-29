<script lang="ts">
  let { seconds = 0 } = $props();

  function formatTime(s: number) {
    const minutes = Math.floor(s / 60);
    const remainingSeconds = s % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  }
</script>

<div class="text-6xl font-mono font-bold">
  {formatTime(seconds)}
</div>
