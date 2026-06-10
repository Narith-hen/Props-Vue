<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="w-full">
      <!-- Top Stat -->
      <div class="mb-6">
        <StatCard :title="statcard.title" :value="statcard.value" :icon="statcard.icon" />
      </div>

      <!-- Dashboard -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Left Side -->
        <div class="lg:col-span-2 space-y-6">
          <StudentProfile
            :avatar="stuProfile.avatar"
            :fullName="stuProfile.fullName"
            :email="stuProfile.email"
            :batch="stuProfile.batch"
            :track="stuProfile.track"
          />

          <CourseInfo
            :courseName="courseInfo.courseName"
            :instructor="courseInfo.instructor"
            :progress="courseInfo.progress"
          />
        </div>

        <!-- Right Side -->
        <div class="space-y-6">
          <AssignmentCard
            :title="assCard.title"
            :dueDate="assCard.dueDate"
            :status="assCard.status"
          />

          <ActivityItem
            :activityName="actItem.activityName"
            :date="actItem.date"
            :type="actItem.type"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import StatCard from './components/StatCard.vue'
import AssignmentCard from './components/AssignmentCard.vue'
import ActivityItem from './components/ActivityItem.vue'
import StudentProfile from './components/StudentProfile.vue'
import CourseInfo from './components/CourseInfo.vue'
import { ref } from 'vue'

//StatCard
const statcard = ref({
  title: 'Lessons Completed',
  value: 12,
  icon: 'https://cdn-icons-png.flaticon.com/512/14441/14441011.png',
})

//AssignmentCard
const assCard = {
  title: 'Composition API Quiz',
  dueDate: 'June 15',
  status: 'Pending | Completed',
}

// ActivityItem
const actItem = {
  activityName: 'Submitted Exercise',
  date: '2 min age',
  type: 'Submit | Quiz | Unlock',
}

//StudentProfile
const stuProfile = {
  avatar: 'https://portfolio.rioth.site/assets/images/profilehead.png',
  fullName: 'Alex Morgan',
  email: 'alex@gmail.com',
  batch: '2026-B',
  track: 'Frontend Development',
}

//CourseInfo
const courseInfo = {
  courseName: 'Frontend Framework (Vue.js)',
  instructor: 'Prof. Evans',
  progress: 60,
}
</script>

<style lang="scss" scoped></style>
