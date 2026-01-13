<script setup lang="ts">
import { useCarsStore } from '../stores/cars'
import { useCarFilters } from '../composables/useCarFilters'

useHead({
  title: 'Car Catalog',
})

const carsStore = useCarsStore()
const { search, make, yearFrom, yearTo, reset: resetFilters } = useCarFilters()

await carsStore.fetchCars()

const makes = computed(() => {
  const uniqueMakes = new Set(carsStore.cars.map(car => car.make))
  return Array.from(uniqueMakes).sort()
})

const filteredCars = computed(() => {
  let result = [...carsStore.cars]

  const searchValue = search.value.toLowerCase().trim()
  if (searchValue) {
    result = result.filter(car =>
      car.make.toLowerCase().includes(searchValue) ||
      car.model.toLowerCase().includes(searchValue),
    )
  }

  if (make.value) {
    result = result.filter(car => car.make === make.value)
  }

  if (yearFrom.value) {
    result = result.filter(car => car.year >= yearFrom.value!)
  }

  if (yearTo.value) {
    result = result.filter(car => car.year <= yearTo.value!)
  }

  return result
})
</script>

<template>
  <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-4">
        <aside class="lg:col-span-1">
          <div class="space-y-4">
            <SearchBar v-model="search" />
            <FilterPanel
              :makes="makes"
              :selected-make="make"
              :year-from="yearFrom"
              :year-to="yearTo"
              @update:selected-make="make = $event"
              @update:year-from="yearFrom = $event"
              @update:year-to="yearTo = $event"
              @reset="resetFilters"
            />
            <div class="rounded-lg bg-white p-4 shadow-sm">
              <p class="text-sm text-gray-600">
                Showing <span class="font-semibold text-gray-900">{{ filteredCars.length }}</span> of
                <span class="font-semibold text-gray-900">{{ carsStore.cars.length }}</span> cars
              </p>
            </div>
          </div>
        </aside>

        <section class="lg:col-span-3">
          <LoadingSpinner v-if="carsStore.loading" size="lg" />

          <ErrorMessage
            v-else-if="carsStore.error"
            :message="carsStore.error"
            @on-retry="carsStore.fetchCars"
          />

          <div
            v-else-if="filteredCars.length === 0"
            class="rounded-lg border-2 border-dashed border-gray-200 bg-white p-12 text-center"
          >
            <svg
              class="mx-auto h-12 w-12 text-gray-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
            <h3 class="mt-4 text-lg font-medium text-gray-900">No cars found</h3>
            <p class="mt-2 text-sm text-gray-500">
              Try adjusting your filters or search query.
            </p>
          </div>

          <div v-else class="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <CarCard
              v-for="car in filteredCars"
              :key="car.id"
              :car="car"
            />
          </div>
        </section>
      </div>
    </main>
</template>
