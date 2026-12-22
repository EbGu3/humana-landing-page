<script setup lang="ts">
import { radiosurgery } from '~/data/tumors'
</script>

<template>
  <SpecialtyStatement id="radiocirugia" :content="radiosurgery" bold-last prev="#endoscopia" next="#radiocirugia-estereotactica" />
</template>
