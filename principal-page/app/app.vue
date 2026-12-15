<script setup lang="ts">
import '~/assets/css/colors.css'
</script>

<template>
  <div class="app">
    <NuxtRouteAnnouncer />
    <LayoutHeader />
    <NuxtPage />
    <LayoutFooter />
  </div>
</template>

<style scoped>
.app {
  display:        flex;
  flex-direction: column;
  min-height:     100dvh;
}
</style>
