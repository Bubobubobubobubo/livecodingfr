<script lang="ts">
  type Props = {
    title: string;
    description: string;
    link: string;
    platform?: 'discord' | 'telegram' | 'email' | 'web';
    members?: string;
  };
  let { title, description, link, platform = 'web', members = '' }: Props = $props();
  
  const getIcon = () => {
    switch(platform) {
      case 'discord':
        return `<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
        </svg>`;
      case 'telegram':
        return `<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
        </svg>`;
      case 'email':
        return `<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
        </svg>`;
      default:
        return `<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
        </svg>`;
    }
  };
</script>

<a
  href={link}
  target="_blank"
  rel="noopener noreferrer"
  class="group flex flex-col bg-theme-bg-secondary border border-theme-border-secondary hover:border-theme-accent-primary transition-all duration-300 hover:scale-[1.005] overflow-hidden"
>
  <div class="p-5">
    <div class="flex items-start justify-between mb-3">
      <div class="grow">
        <h3 class="text-xl font-bold text-theme-text-primary group-hover:text-theme-accent-primary transition-colors mb-1">
          {title}
        </h3>
        {#if members}
          <p class="text-xs uppercase tracking-wider text-theme-accent-primary font-medium">{members}</p>
        {/if}
      </div>
      <div class="text-theme-text-muted group-hover:text-theme-accent-primary transition-colors ml-3">
        {@html getIcon()}
      </div>
    </div>
    <p class="text-sm text-theme-text-secondary leading-relaxed">
      {description}
    </p>
  </div>
  <div class="px-5 py-3 bg-theme-bg-tertiary border-t border-theme-border-primary group-hover:bg-theme-bg-secondary transition-colors">
    <span class="text-xs uppercase tracking-wider text-theme-text-muted group-hover:text-theme-accent-primary font-semibold transition-colors flex items-center gap-2">
      {#if platform === 'discord'}
        Rejoindre le Discord
      {:else if platform === 'telegram'}
        Rejoindre sur Telegram
      {:else if platform === 'email'}
        Envoyer un email
      {:else}
        Visiter le site
      {/if}
      <svg class="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </span>
  </div>
</a>