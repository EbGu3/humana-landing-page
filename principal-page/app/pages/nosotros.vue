<script setup lang="ts">
import { whoWeAre, whatWeDo } from '~/data/about'

useSeoMeta({
  title:       'Quiénes somos | Humana',
  description: whoWeAre.subtitle
})
</script>

<template>
  <main>
    <AboutSection id="quienes-somos" :content="whoWeAre" next="#que-hacemos" />
    <AboutSection id="que-hacemos" :content="whatWeDo" reverse senary prev="#quienes-somos" />
  </main>
</template>

<style scoped>
main {
  display:        flex;
  flex:           1;
  flex-direction: column;
}
</style>
