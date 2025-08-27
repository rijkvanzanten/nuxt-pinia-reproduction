<script setup lang="ts">
const exampleStore = useExampleStore();
const layerStore = useLayerStore();
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtWelcome />
    {{ exampleStore.val }}
    {{ layerStore.val }}
  </div>
</template>
