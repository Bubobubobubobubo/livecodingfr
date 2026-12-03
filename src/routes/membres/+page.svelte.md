<script>
     import Grid from "#lib/components/Grid.svelte";
     import Portrait from "#lib/components/Portrait.svelte";
     import Membres from "#lib/data/membres.json";
     import { onMount } from "svelte";
     import { shuffled } from "#lib/utils.ts";
     let members = Membres;
     onMount(() => {
          members = shuffled(Membres);
     });
</script>
<svelte:head>
    <title>Membres</title> 
</svelte:head>



# Membres

<Grid columns={3} gap={1}>
     {#each members as member (member)}
          <Portrait 
               name={member.name} 
               description={member.description} 
               image={member.image} 
               site={member.site} 
          />
     {/each}
</Grid>