<svelte:head>
    <title>Réseaux</title> 
</svelte:head>
<script>
     import Grid from "#lib/components/Grid.svelte";
     import SoftwareCard from "#lib/components/SoftwareCard.svelte";
     import Info from "#lib/components/Info.svelte";
     import Reseaux from "#lib/data/reseaux.json";
     import { onMount } from "svelte";
     import { shuffled } from "#lib/utils.ts";
     let reseaux = Reseaux;
     onMount(() => {
          reseaux = shuffled(Reseaux);
     });
</script>

# Réseaux

<Info info="Il existe plusieurs collectifs et groupes qui promeuvent la pratique du <i>live coding</i>. Cette page est un recensement des groupes connus. Si vous êtes actifs, faites-le nous savoir ou ajoutez quelque chose ici depuis le dépôt GitHub." />

<Grid>
  {#each reseaux as network}
    <SoftwareCard 
      name={network.name}
      creator={network.place}
      description={network.description}
      image={network.image}
      link={network.link}
    />
  {/each}
</Grid>
