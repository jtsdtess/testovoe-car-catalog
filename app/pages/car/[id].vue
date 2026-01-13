<script setup lang="ts">
const route = useRoute()
const carsStore = useCarsStore()

const carId = computed(() => Number(route.params.id))

await carsStore.fetchCars()

const car = computed(() => carsStore.getCarById(carId.value))
const apiData = computed(() => carsStore.getCarApiData(carId.value))
const apiError = computed(() => carsStore.getCarApiError(carId.value))
const isApiEmpty = computed(() => carsStore.isApiEmpty(carId.value))

const imageUrl = computed(() => {
  if (!car.value) return ''
  const keywords = `${car.value.make},${car.value.model},car`
  return `https://loremflickr.com/800/500/${keywords}?lock=${carId.value}`
})

// Fetch API data on mount (after potentially restored from persist)
watch(
  () => [carsStore.getCarApiData(carId.value), carsStore.apiLoading, car.value] as const,
  ([apiData, loading, car]) => {
    if (loading) return // Already loading
    if (apiData) return // Already have data
    if (car) {
      carsStore.fetchCarDetails(carId.value)
    }
  },
  { immediate: true }
)

useHead(() => ({
  title: car.value ? `${car.value.make} ${car.value.model} ${car.value.year}` : 'Car Not Found',
}))
</script>

<template>
  <main class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <!-- Car not found -->
    <div
      v-if="!car"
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
          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <h3 class="mt-4 text-lg font-medium text-gray-900">Car not found</h3>
      <p class="mt-2 text-sm text-gray-500">The car you're looking for doesn't exist.</p>
      <NuxtLink
        to="/"
        class="mt-4 inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        Go back to catalog
      </NuxtLink>
    </div>

    <div v-else class="space-y-8">
      <!-- Breadcrumbs -->
      <nav class="flex items-center space-x-2 text-sm text-gray-600">
        <NuxtLink to="/" class="hover:text-gray-900">Catalog</NuxtLink>
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
        <span class="text-gray-900">{{ car.make }} {{ car.model }}</span>
      </nav>

      <!-- Header + Image -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="rounded-xl bg-white p-6 shadow-sm">
          <h1 class="text-3xl font-bold text-gray-900">{{ car.make }} {{ car.model }}</h1>
          <p class="mt-1 text-lg text-gray-600">{{ car.year }}</p>
          <div class="mt-6 space-y-1">
            <span class="text-lg text-gray-600"
              >Brand:
              <span class="mt-1 text-sm font-medium text-gray-900">{{ car.make }}</span></span
            >
            <br />
            <span class="text-lg text-gray-600"
              >Model:
              <span class="mt-1 text-sm font-medium text-gray-900">{{ car.model }}</span></span
            >
            <br />
            <span class="text-lg text-gray-600"
              >Year:
              <span class="mt-1 text-sm font-medium text-gray-900">{{ car.year }}</span></span
            >
          </div>
        </div>
        <div class="rounded-xl bg-white p-6 shadow-sm">
          <img
            :src="imageUrl"
            :alt="`${car.make} ${car.model}`"
            class="h-full w-full object-cover"
          />
        </div>
      </div>

      <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- ==================== LOCAL DATA (JSON) ==================== -->
        <div class="rounded-xl bg-amber-50 border border-amber-200 p-6 shadow-sm">
          <div class="flex items-center gap-2 mb-4">
            <h2 class="text-lg font-semibold text-gray-900">Локальные данные (JSON)</h2>
          </div>
          <dl class="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <dt class="text-sm text-gray-500">Make</dt>
              <dd class="mt-1 text-sm font-medium text-gray-900">{{ car.make }}</dd>
            </div>
            <div>
              <dt class="text-sm text-gray-500">Model</dt>
              <dd class="mt-1 text-sm font-medium text-gray-900">{{ car.model }}</dd>
            </div>
            <div>
              <dt class="text-sm text-gray-500">Year</dt>
              <dd class="mt-1 text-sm font-medium text-gray-900">{{ car.year }}</dd>
            </div>
            <div v-if="car.bodyType">
              <dt class="text-sm text-gray-500">Body Type</dt>
              <dd class="mt-1 text-sm font-medium text-gray-900">{{ car.bodyType }}</dd>
            </div>
            <div v-if="car.fuelType">
              <dt class="text-sm text-gray-500">Fuel Type</dt>
              <dd class="mt-1 text-sm font-medium text-gray-900">{{ car.fuelType }}</dd>
            </div>
          </dl>
        </div>

        <!-- ==================== API DATA (CarQuery) ==================== -->
        <CarApiDetails
          :api-data="apiData ?? {}"
          :api-loading="carsStore.apiLoading"
          :api-error="apiError"
          :is-api-empty="isApiEmpty"
          :car-id="carId"
          @retry="carsStore.fetchCarDetails(carId)"
        />
      </section>
    </div>
  </main>
</template>
