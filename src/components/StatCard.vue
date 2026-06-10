<template>
  <div
     class="w-full bg-white rounded-xl shadow-md p-6 border border-gray-200"
  >
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-sm font-medium text-gray-500">
          {{ title }}
        </h2>

        <p class="mt-2 text-3xl font-bold text-blue-900">
          {{ value }}
        </p>
      </div>

      <img
        :src="icon"
        alt="icon"
        class="w-12 h-12 object-contain"
      />
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  value: [Number, String],
  icon: String
})
</script>