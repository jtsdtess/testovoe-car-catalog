<script setup lang="ts">
import type { CarDetails } from '~/types/car'

interface Props {
  apiData: Omit<CarDetails, 'id' | 'make' | 'model' | 'year'>
  apiLoading: boolean
  apiError: string | undefined
  isApiEmpty: boolean
  carId: number
}

defineProps<Props>()

interface Emits {
  (e: 'retry'): void
}

const emit = defineEmits<Emits>()

function onRetry() {
  emit('retry')
}
</script>

<template>
  <div class="rounded-xl bg-blue-50 border border-blue-200 p-6 shadow-sm">
    <div class="flex items-center gap-2 mb-4">
      <h2 class="text-lg font-semibold text-gray-900">Данные из CarQuery API</h2>
    </div>

    <!-- API Loading -->
    <div v-if="apiLoading" class="flex items-center justify-center py-8">
      <LoadingSpinner size="md" />
      <span class="ml-3 text-sm text-gray-600">Loading from CarQuery API...</span>
    </div>

    <!-- API Error -->
    <div v-else-if="apiError" class="rounded-lg bg-red-50 border border-red-200 p-4">
      <div class="flex items-start">
        <svg
          class="h-5 w-5 text-red-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <div class="ml-3">
          <h3 class="text-sm font-medium text-red-800">API Error</h3>
          <p class="mt-1 text-sm text-red-700">{{ apiError }}</p>
          <button
            class="mt-2 text-sm font-medium text-red-800 underline hover:text-red-900"
            @click="onRetry"
          >
            Retry
          </button>
        </div>
      </div>
    </div>

    <!-- API Data -->
    <div v-else-if="apiData" class="space-y-6">
      <!-- Specifications -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div v-if="apiData.engine">
          <dt class="text-sm text-gray-500">Engine</dt>
          <dd class="mt-1 text-sm font-medium text-gray-900">{{ apiData.engine }}</dd>
        </div>
        <div v-if="apiData.transmission">
          <dt class="text-sm text-gray-500">Transmission</dt>
          <dd class="mt-1 text-sm font-medium text-gray-900">{{ apiData.transmission }}</dd>
        </div>
        <div v-if="apiData.drive">
          <dt class="text-sm text-gray-500">Drive Type</dt>
          <dd class="mt-1 text-sm font-medium text-gray-900">{{ apiData.drive }}</dd>
        </div>
        <div v-if="apiData.doors">
          <dt class="text-sm text-gray-500">Doors</dt>
          <dd class="mt-1 text-sm font-medium text-gray-900">{{ apiData.doors }}</dd>
        </div>
        <div v-if="apiData.seats">
          <dt class="text-sm text-gray-500">Seats</dt>
          <dd class="mt-1 text-sm font-medium text-gray-900">{{ apiData.seats }}</dd>
        </div>
      </div>

      <!-- Fuel Economy -->
      <div v-if="apiData.fuelEconomy" class="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div v-if="apiData.fuelEconomy.city">
          <dt class="text-sm text-gray-500">City MPG</dt>
          <dd class="mt-1 text-sm font-medium text-gray-900">
            {{ apiData.fuelEconomy.city }}
          </dd>
        </div>
        <div v-if="apiData.fuelEconomy.highway">
          <dt class="text-sm text-gray-500">Highway MPG</dt>
          <dd class="mt-1 text-sm font-medium text-gray-900">
            {{ apiData.fuelEconomy.highway }}
          </dd>
        </div>
        <div v-if="apiData.fuelEconomy.combined">
          <dt class="text-sm text-gray-500">Combined MPG</dt>
          <dd class="mt-1 text-sm font-medium text-gray-900">
            {{ apiData.fuelEconomy.combined }}
          </dd>
        </div>
      </div>

      <!-- Pricing -->
      <div v-if="apiData.price" class="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div v-if="apiData.price.msrp">
          <dt class="text-sm text-gray-500">MSRP</dt>
          <dd class="mt-1 text-sm font-medium text-gray-900">
            ${{ apiData.price.msrp.toLocaleString() }}
          </dd>
        </div>
        <div v-if="apiData.price.invoice">
          <dt class="text-sm text-gray-500">Invoice Price</dt>
          <dd class="mt-1 text-sm font-medium text-gray-900">
            ${{ apiData.price.invoice.toLocaleString() }}
          </dd>
        </div>
      </div>

      <!-- Trims -->
      <div v-if="apiData.trims && apiData.trims.length > 0" class="overflow-x-auto">
        <h3 class="text-sm font-medium text-gray-700 mb-2">
          Available Trims ({{ apiData.trims.length }})
        </h3>
        <table class="min-w-full divide-y divide-gray-200">
          <thead>
            <tr>
              <th class="px-3 py-2 text-left text-xs font-medium uppercase text-gray-500">
                Trim
              </th>
              <th class="px-3 py-2 text-left text-xs font-medium uppercase text-gray-500">
                Body
              </th>
              <th class="px-3 py-2 text-left text-xs font-medium uppercase text-gray-500">
                Engine
              </th>
              <th class="px-3 py-2 text-right text-xs font-medium uppercase text-gray-500">
                MSRP
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="trim in apiData.trims" :key="trim.id" class="hover:bg-blue-100">
              <td class="whitespace-nowrap px-3 py-2 text-sm font-medium text-gray-900">
                {{ trim.trimName }}
              </td>
              <td class="whitespace-nowrap px-3 py-2 text-sm text-gray-600">
                {{ trim.bodyTypeName }}
              </td>
              <td class="px-3 py-2 text-sm text-gray-600">{{ trim.engineName }}</td>
              <td
                class="whitespace-nowrap px-3 py-2 text-right text-sm font-medium text-gray-900"
              >
                {{ trim.msrp ? `$${trim.msrp.toLocaleString()}` : 'N/A' }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- No API data yet -->
    <div v-else-if="isApiEmpty" class="rounded-lg bg-gray-50 border border-gray-200 p-4">
      <div class="flex items-start">
        <svg
          class="h-5 w-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414A1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
          />
        </svg>
        <div class="ml-3">
          <h3 class="text-sm font-medium text-gray-800">No Data Available</h3>
          <p class="mt-1 text-sm text-gray-600">
            CarQuery API has no information for this vehicle.
          </p>
        </div>
      </div>
    </div>

    <!-- Not loaded yet -->
    <div v-else class="rounded-lg bg-gray-50 border border-gray-200 p-4">
      <p class="text-sm text-gray-500 italic">Loading data from CarQuery API...</p>
    </div>
  </div>
</template>
