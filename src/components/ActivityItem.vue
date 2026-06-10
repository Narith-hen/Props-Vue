<template>
  <!-- Activity Item -->
  <div
     class="w-full bg-white rounded-xl shadow-md p-6 border border-gray-200"
  >
    <h2 class="text-lg font-bold text-gray-800">
      {{ activityName }}
    </h2>

    <p class="mt-2 text-sm text-gray-500">
      {{ date }}
    </p>

    <div class="mt-4">
      <span
        class="inline-block px-3 py-1 text-sm font-medium bg-blue-100 text-blue-700 rounded-full"
      >
        {{ type }}
      </span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  activityName: String,
  date: String,
  type: String
})
</script>