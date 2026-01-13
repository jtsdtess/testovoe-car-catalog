<script setup lang="ts">
import type { Car } from '~/types/car'

interface Props {
  car: Car
}

const props = defineProps<Props>()

const imageUrl = computed(() => {
  const keywords = `${props.car.make} ${props.car.model} car`.replace(/\s+/g, ',')
  return `https://loremflickr.com/400/250/${keywords}?lock=${props.car.id}`
})
</script>

<template>
  <NuxtLink
    :to="`/car/${car.id}`"
    class="group block rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
  >
    <div class="aspect-video w-full overflow-hidden rounded-lg bg-gray-100">
      <img
        :src="imageUrl"
        :alt="`${car.make} ${car.model}`"
        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      >
    </div>

    <div class="mt-4">
      <h3 class="text-lg font-semibold text-gray-900">
        {{ car.make }} {{ car.model }}
      </h3>
      <p class="text-sm text-gray-500">{{ car.year }}</p>
    </div>

    <div class="mt-3 flex flex-wrap gap-2">
      <span
        v-if="car.bodyType"
        class="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-200"
      >
        {{ car.bodyType }}
      </span>
      <span
        v-if="car.fuelType"
        class="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-200"
      >
        {{ car.fuelType }}
      </span>
    </div>
  </NuxtLink>
</template>
