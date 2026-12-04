<script setup lang="ts">
import ItemCard from './ItemCard.vue'
import type { Item } from '@/types'

defineProps<{ items: Item[] }>()
defineEmits<{ open: [item: Item] }>()
</script>

<template>
  <ul class="grid list-reset">
    <li v-for="(item, i) in items" :key="item.id">
      <ItemCard :item="item" :eager="i < 4" @open="$emit('open', item)" />
    </li>
  </ul>
</template>

<style lang="scss" scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 60px 30px;

  @include mobile {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 14px;
  }
}
</style>
