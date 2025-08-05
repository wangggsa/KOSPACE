<template>
  <div class="min-h-screen px-36 py-14">
    <h1 class="heading-1 mb-6">Kalender & Aktivitas</h1>

    <div class="flex items-center justify-between">
      <p class="body-3">Kelola catatan keuanganmu dengan mudah.</p>
      <div class="flex items-center gap-2 pr-12 mb-6 text-primary-500">
        <button
          @click="goToPreviousMonth"
          class="h-8 w-8 flex items-center justify-center"
        >
          <ChevronLeftCircle class="h-6 w-6" />
        </button>
        <span class="button-text capitalize">{{
          format(currentDate, "MMMM yyyy", { locale: localeID })
        }}</span>
        <button
          @click="goToNextMonth"
          class="h-8 w-8 flex items-center justify-center"
        >
          <ChevronRightCircle class="h-6 w-6" />
        </button>
      </div>
    </div>

    <div class="border border-cneutral-100 p-14 rounded-2xl">
      <div class="flex flex-col gap-y-8">
        <div
          v-for="(week, wIdx) in groupedWeeks"
          :key="wIdx"
          class="grid grid-cols-7 overflow-hidden rounded-xl border border-cneutral-100"
        >
          <div
            v-for="(day, dIdx) in week"
            :key="day.toISOString()"
            :class="[
              'flex flex-col items-center h-[320px] border border-cneutral-100',
              !isSameMonth(day, currentDate)
                ? 'text-gray-400 bg-gray-50'
                : 'text-gray-800 bg-white',
              isSameDay(day, today) ? 'border-emerald-500 bg-emerald-50' : '',
              dIdx === 0 ? 'rounded-l-xl' : '',
              dIdx === 6 ? 'rounded-r-xl' : '',
            ]"
          >
            <!-- Day Name -->
            <div
              :class="[
                'heading-5 mt-6 mb-3',
                isSameMonth(day, currentDate)
                  ? 'text-gray-500'
                  : 'text-gray-400',
              ]"
            >
              {{ format(day, "EEE", { locale: localeID }).toUpperCase() }}
            </div>

            <!-- Date -->
            <div
              :class="[
                'heading-1 mb-12 flex items-center justify-center w-16 h-16 rounded-full',
                isSameDay(day, today) ? 'bg-primary-500 text-white' : '',
              ]"
            >
              {{ getDate(day) }}
            </div>

            <!-- Activities -->
            <div class="flex flex-col gap-2 w-full px-4">
              <button
                v-for="(time, index) in getActivitiesForDate(day)"
                :key="index"
                @click="openModal(day, time)"
                class="h-12 body-3 text-primary-500 rounded-xl border border-primary-500 px-6 py-3"
              >
                {{ time }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <ActivityModal
  :isVisible="isModalVisible"
  :date="selectedTimeSlot.date"
  :activityName="selectedTimeSlot.activityName"
  :notes="selectedTimeSlot.notes"
  :priority="selectedTimeSlot.priority"
  :expense="selectedTimeSlot.expense"
  @close="closeModal"
/>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  startOfWeek,
  endOfWeek,
  isSameMonth,
  isSameDay,
  getDate,
} from "date-fns";
import { id as localeID } from "date-fns/locale";
import { ChevronLeftCircle, ChevronRightCircle } from "lucide-vue-next";

import ActivityModal from "@/components/ActivityModal.vue";
const isModalVisible = ref(false);
const selectedTimeSlot = ref({
  date: "",
  activityName: "",
  notes: "",
  priority: "",
  expense: "",
});

const openModal = (date, time) => {
  const formattedDate = format(date, "EEEE, dd MMMM yyyy", { locale: localeID });

  selectedTimeSlot.value = {
    date: formattedDate,
    activityName: `Kegiatan pada ${time}`,
    notes: "",
    priority: "Sedang",
    expense: "",
  };

  isModalVisible.value = true;
};

const closeModal = () => {
  isModalVisible.value = false;
};

// Refs
const currentDate = ref(new Date());
const today = ref(new Date());

// Auto-update today every 24h
onMounted(() => {
  const updateToday = () => {
    today.value = new Date();
  };

  updateToday();

  const interval = setInterval(updateToday, 1000 * 60 * 60 * 24); // 24 hours

  onUnmounted(() => {
    clearInterval(interval);
  });
});

const activities = ref([
  { date: "2025-07-09", times: ["2:30 PM", "2:30 PM"] },
  { date: "2025-07-13", times: ["2:30 PM", "2:30 PM"] },
  { date: "2025-07-15", times: ["2:30 PM", "2:30 PM"] },
  { date: "2025-07-18", times: ["2:30 PM", "2:30 PM"] },
  { date: "2025-07-21", times: ["2:30 PM", "2:30 PM"] },
  { date: "2025-07-22", times: ["2:30 PM", "2:30 PM"] },
  { date: "2025-07-25", times: ["2:30 PM", "2:30 PM"] },
]);

const displayedDays = computed(() => {
  const start = startOfWeek(startOfMonth(currentDate.value), {
    weekStartsOn: 1,
  });
  const end = endOfWeek(endOfMonth(currentDate.value), {
    weekStartsOn: 1,
  });
  return eachDayOfInterval({ start, end });
});

const groupedWeeks = computed(() => {
  const days = displayedDays.value;
  const weeks = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }
  return weeks;
});

const getActivitiesForDate = (date) => {
  const formatted = format(date, "yyyy-MM-dd");
  const activity = activities.value.find((a) => a.date === formatted);
  return activity ? activity.times : [];
};

const goToPreviousMonth = () => {
  currentDate.value = subMonths(currentDate.value, 1);
};

const goToNextMonth = () => {
  currentDate.value = addMonths(currentDate.value, 1);
};
</script>
