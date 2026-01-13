<script setup lang="ts">
interface Props {
  makes: string[]
  selectedMake: string
  yearFrom: number | null
  yearTo: number | null
}

interface Emits {
  (e: 'update:selectedMake', value: string): void
  (e: 'update:yearFrom', value: number | null): void
  (e: 'update:yearTo', value: number | null): void
  (e: 'reset'): void
}

defineProps<Props>()
const emit = defineEmits<Emits>()

const minYear = 2000
const maxYear = new Date().getFullYear() + 1
</script>

<template>
  <div class="space-y-4 rounded-xl bg-white p-4 shadow-sm">
    <div class="flex items-center justify-between">
      <h3 class="font-semibold text-gray-900">Filters</h3>
      <button
        v-if="selectedMake || yearFrom || yearTo"
        class="text-sm text-blue-600 hover:text-blue-700"
        @click="emit('reset')"
      >
        Reset
      </button>
    </div>

    <div class="space-y-3">
      <div>
        <label for="make" class="block text-sm font-medium text-gray-700">Make</label>
        <select
          id="make"
          :value="selectedMake"
          class="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          @change="emit('update:selectedMake', ($event.target as HTMLSelectElement).value)"
        >
          <option value="">All makes</option>
          <option v-for="make in makes" :key="make" :value="make">
            {{ make }}
          </option>
        </select>
      </div>

      <div class="grid grid-cols-2 gap-3">
        <div>
          <label for="yearFrom" class="block text-sm font-medium text-gray-700">Year from</label>
          <input
            id="yearFrom"
            type="number"
            :min="minYear"
            :max="maxYear"
            :value="yearFrom ?? ''"
            placeholder="From"
            class="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            @input="
              emit(
                'update:yearFrom',
                ($event.target as HTMLInputElement).value
                  ? Number(($event.target as HTMLInputElement).value)
                  : null,
              )
            "
          >
        </div>
        <div>
          <label for="yearTo" class="block text-sm font-medium text-gray-700">Year to</label>
          <input
            id="yearTo"
            type="number"
            :min="minYear"
            :max="maxYear"
            :value="yearTo ?? ''"
            placeholder="To"
            class="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            @input="
              emit(
                'update:yearTo',
                ($event.target as HTMLInputElement).value
                  ? Number(($event.target as HTMLInputElement).value)
                  : null,
              )
            "
          >
        </div>
      </div>
    </div>
  </div>
</template>
