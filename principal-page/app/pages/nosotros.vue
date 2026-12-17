<script setup lang="ts">
import { whoWeAre, whatWeDo } from '~/data/about'

useSeoMeta({
  title:       'Quiénes somos | Humana',
  description: whoWeAre.subtitle
})
</script>

<template>
  <main>
    <AboutSection :content="whoWeAre" />
    <AboutSection id="que-hacemos" :content="whatWeDo" reverse senary />
  </main>
</template>

<style scoped>
main {
  display:        flex;
  flex:           1;
  flex-direction: column;
}
</style>
