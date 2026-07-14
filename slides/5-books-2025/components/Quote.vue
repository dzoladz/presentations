<script setup>
defineProps(['quote', 'author', 'title'])

</script>

<template>
  <div class="flex justify-center h-full items-center flex-col">
    <div class="text-6xl w-full flex-row">{{ quote }}</div>
    <div class="text-3xl w-full flex-row justify-items-end">&mdash;{{ author }}, <span class="italic">{{ title }}</span></div>
  </div>
</template>
