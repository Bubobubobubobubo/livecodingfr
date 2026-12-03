<script lang="ts">
  import { theme, type Theme } from '#lib/stores/theme.ts';
  import { onMount } from 'svelte';

  const themes: { value: Theme; label: string }[] = [
    { value: 'dark', label: 'Sombre' },
    { value: 'light', label: 'Clair' },
    { value: 'catppuccin-mocha', label: 'Mocha' },
    { value: 'catppuccin-frappe', label: 'Frappé' }
  ];

  onMount(() => {
    theme.init();
  });

  const currentThemeData = $derived(themes.find(t => t.value === $theme) || themes[0]);

  function cycleTheme() {
    theme.toggle();
  }
</script>

<button
  onclick={cycleTheme}
  class="text-sm font-medium text-theme-text-muted hover:text-theme-accent-primary transition-colors duration-200 flex items-center gap-2"
  aria-label="Changer le thème: {currentThemeData.label}"
  title="Thème: {currentThemeData.label}"
>
  <span class="text-base">◐</span>
  <span class="hidden sm:inline">{currentThemeData.label}</span>
</button>