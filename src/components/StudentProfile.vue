<template>
  <div
     class="w-full bg-white rounded-xl shadow-md p-6 border border-gray-200"
  >
    <div class="flex flex-col items-center text-center">
      <img
        :src="avatar"
        alt="Profile"
        class="w-24 h-24 rounded-full object-cover border-2 border-blue-500"
      />

      <h1 class="mt-4 text-xl font-bold text-gray-800">
        {{ fullName }}
      </h1>

      <p class="text-gray-500 text-sm">
        {{ email }}
      </p>

      <div class="mt-4 w-full space-y-2">
        <div class="bg-gray-100 rounded-lg p-2">
          <span class="font-semibold">Batch:</span> {{ batch }}
        </div>

        <div class="bg-gray-100 rounded-lg p-2">
          <span class="font-semibold">Track:</span> {{ track }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  avatar: String,
  fullName: String,
  email: String,
  batch: String,
  track: String,
})
</script>