<template>
  <!-- Course Info -->
  <div
     class="w-full bg-white rounded-xl shadow-md p-6 border border-gray-200"
  >
    <h2 class="text-lg font-bold text-gray-800">
      {{ courseName }}
    </h2>

    <p class="mt-2 text-gray-600">
      Instructor: {{ instructor }}
    </p>

    <div class="mt-4">
      <div class="flex justify-between text-sm mb-1">
        <span class="text-gray-500">Progress</span>
        <span class="font-semibold">{{ progress }}%</span>
      </div>

      <div class="w-full bg-gray-200 rounded-full h-3">
        <div
          class="bg-blue-600 h-3 rounded-full transition-all duration-300"
          :style="{ width: progress + '%' }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  courseName: String,
  instructor: String,
  progress: Number,
})
</script>