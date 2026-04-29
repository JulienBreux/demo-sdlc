<script lang="ts">
  import type { Snippet } from 'svelte';

  let { 
    remainingTime = 0, 
    duration = 0, 
    size = 300, 
    stroke = 15,
    color = "text-blue-500",
    children
  }: {
    remainingTime?: number;
    duration?: number;
    size?: number;
    stroke?: number;
    color?: string;
    children?: Snippet;
  } = $props();

  let radius = $derived((size - stroke) / 2);
  let circumference = $derived(radius * 2 * Math.PI);
  
  let progress = $derived(duration > 0 ? remainingTime / duration : 0);
  let strokeDashoffset = $derived(circumference - progress * circumference);
</script>

<div class="relative flex items-center justify-center" style="width: {size}px; height: {size}px;">
  <svg
    width={size}
    height={size}
    class="transform -rotate-90"
  >
    <!-- Background Circle -->
    <circle
      class="text-gray-200"
      stroke="currentColor"
      stroke-width={stroke}
      fill="transparent"
      r={radius}
      cx={size / 2}
      cy={size / 2}
    />
    <!-- Progress Circle -->
    <circle
      class="{color} transition-all duration-300 ease-linear"
      stroke="currentColor"
      stroke-width={stroke}
      stroke-dasharray={circumference}
      stroke-dashoffset={strokeDashoffset}
      stroke-linecap="round"
      fill="transparent"
      r={radius}
      cx={size / 2}
      cy={size / 2}
    />
  </svg>
  <div class="absolute">
    {@render children?.()}
  </div>
</div>
