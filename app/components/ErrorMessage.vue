<script setup lang="ts">
interface Props {
  message: string
  onRetry?: () => void
}

defineProps<Props>()
</script>

<template>
  <div class="rounded-lg border border-red-200 bg-red-50 p-6 text-center">
    <svg
      class="mx-auto h-12 w-12 text-red-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
      />
    </svg>
    <h3 class="mt-4 text-lg font-medium text-gray-900">Something went wrong</h3>
    <p class="mt-2 text-sm text-gray-600">{{ message }}</p>
    <button
      v-if="onRetry"
      class="mt-4 inline-flex items-center rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
      @click="onRetry"
    >
      Try again
    </button>
  </div>
</template>
