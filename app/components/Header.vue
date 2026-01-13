<script setup lang="ts">
const route = useRoute()

const isCatalogPage = computed(() => route.path === '/')
</script>

<template>
  <header class="bg-white shadow-sm">
    <div class="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between">
        <NuxtLink
          to="/"
          class="text-xl font-bold tracking-tight text-gray-900 hover:text-gray-700 transition-colors"
        >
          Car Catalog
        </NuxtLink>
      </div>
    </div>
  </header>
</template>
