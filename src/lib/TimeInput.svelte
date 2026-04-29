<script lang="ts">
  import { timer } from './timer';

  let customValue = $state('');

  const presets = [
    { label: 'Select preset...', value: 0 },
    { label: '5 Seconds', value: 5 },
    { label: '30 Seconds', value: 30 },
    { label: '1 Minute', value: 60 }
  ];

  function handlePresetChange(e: Event) {
    const value = parseInt((e.target as HTMLSelectElement).value);
    if (value > 0) {
      timer.setTime(value);
      customValue = '';
    }
  }

  function handleCustomInput(e: Event) {
    const value = (e.target as HTMLInputElement).value;
    customValue = value;
    const numericValue = parseInt(value);
    if (!isNaN(numericValue) && numericValue > 0) {
      timer.setTime(numericValue);
    }
  }
</script>

<div class="flex flex-col gap-4 items-center">
  <select 
    class="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
    onchange={handlePresetChange}
  >
    {#each presets as preset}
      <option value={preset.value}>{preset.label}</option>
    {/each}
  </select>

  <div class="relative w-full">
    <input 
      type="number" 
      bind:value={customValue}
      oninput={handleCustomInput}
      placeholder="Custom seconds"
      class="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
      min="1"
    />
  </div>
</div>
