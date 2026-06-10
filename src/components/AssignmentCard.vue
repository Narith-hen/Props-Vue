<template>
  <!-- Assignment Card -->
  <div
    class="w-full bg-white rounded-xl shadow-md p-6 border border-gray-200"
  >
    <h2 class="text-lg font-bold text-gray-800">
      {{ title }}
    </h2>

    <p class="mt-2 text-gray-500">
      Due Date: {{ dueDate }}
    </p>

    <div class="mt-4">
      <span
        class="inline-block px-3 py-1 text-sm font-medium rounded-full"
        :class="
          status === 'Completed'
            ? 'bg-green-100 text-green-700'
            : 'bg-yellow-100 text-yellow-700'
        "
      >
        {{ status }}
      </span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  dueDate: String,
  status: String
})
</script>