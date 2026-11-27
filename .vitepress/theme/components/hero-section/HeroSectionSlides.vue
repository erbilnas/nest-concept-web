<script setup lang="ts">
defineProps<{
  images: string[];
  current: number;
}>();
</script>

<template>
  <div class="slider-images">
    <h1 class="visually-hidden">Nest Concept</h1>
    <img
      v-for="(img, idx) in images"
      :key="img"
      :src="img"
      :alt="`Nest Concept - Hero banner ${idx + 1}`"
      class="image"
      :class="{ active: idx === current }"
      :loading="idx === 0 ? 'eager' : 'lazy'"
      :fetchpriority="idx === 0 ? 'high' : 'auto'"
    />
  </div>
</template>

<style lang="css" scoped>
.slider-images {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 0.3s;
    z-index: 1;
  }

  .image.active {
    opacity: 1;
    z-index: 2;
  }
}

@media (prefers-reduced-motion: reduce) {
  .image {
    transition: none;
  }
}
</style>
