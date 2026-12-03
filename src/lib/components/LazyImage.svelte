<script lang="ts">
  import { onMount } from 'svelte';

  type Props = { src: string; alt: string; className?: string; loading?: 'lazy' | 'eager' };
  let { src, alt, className = '', loading = 'lazy' }: Props = $props();

  let loaded = $state(false);
  let imageElement = $state<HTMLImageElement>();
  
  // Generate WebP source if original is JPG/PNG
  const webpSrc = $derived(src.replace(/\.(jpe?g|png)$/i, '.webp'));
  const shouldUseWebp = $derived(/\.(jpe?g|png)$/i.test(src));
  
  function handleLoad() {
    loaded = true;
  }

  // The image can load before hydration. In that case the load event does not occur again.
  onMount(() => {
    if (imageElement && imageElement.naturalWidth > 0) loaded = true;
  });
</script>

{#if shouldUseWebp}
  <picture>
    <source srcset={webpSrc} type="image/webp">
    <img 
      {src} 
      {alt} 
      {loading}
      class="{className} {loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300"
      bind:this={imageElement}
      onload={handleLoad}
    >
  </picture>
{:else}
  <img 
    {src} 
    {alt} 
    {loading}
    class="{className} {loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300"
    bind:this={imageElement}
    onload={handleLoad}
  >
{/if}