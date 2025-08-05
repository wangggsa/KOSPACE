<template>
  <div
    v-if="isVisible"
    class="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
  >
    <div class="bg-white rounded-xl p-8 w-full max-w-6xl mx-4 overflow-y-auto">
      <h1 class="heading-1">{{ date }}</h1>

      <div class="flex flex-row gap-8 my-14">
        <!-- Left Section: Image Placeholder and Edit Button -->
        <div class="flex flex-col items-center gap-8 w-1/4">
          <div
            class="w-full h-[292px] bg-cneutral-100 rounded-3xl flex items-center justify-center text-gray-400"
          >
            <!-- Placeholder for image or icon -->
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-image"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
          </div>
          <button
            class="w-full py-2 border border-primary-500 rounded-xl text-primary-500"
          >
            Edit
          </button>
        </div>

        <!-- Right Section: Activity Details -->
        <div class="flex-1 grid gap-12">
          <div>
            <h3 class="heading-4 mb-4">Nama Kegiatan</h3>
            <p class="body-3 opacity-50">{{ activityName }}</p>
          </div>
          <div>
            <h3 class="heading-4 mb-4">Catatan Tambahan</h3>
            <p class="body-3 opacity-50">
              {{ notes && notes !== "-" ? notes : "Tidak ada catatan." }}
            </p>
          </div>
          <div>
            <h3 class="heading-4 mb-4">Tingkat Prioritas</h3>
            <span
              class="inline-block bg-warning text-white button-text px-6 py-2 rounded-lg"
            >
              {{ priority }}
            </span>
          </div>
          <div>
            <h3 class="heading-4 mb-4">Pengeluaran</h3>
            <p class="body-3 opacity-50">
              {{
                expense && expense !== "-" ? expense : "Tidak ada pengeluaran."
              }}
            </p>
          </div>
        </div>
      </div>

      <!-- Close Button -->
      <button
        @click="$emit('close')"
        class="w-full py-3 border border-primary-500 text-primary-500 rounded-xl button-text"
      >
        Close
      </button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from "vue";

const props = defineProps({
  isVisible: {
    type: Boolean,
    default: false,
  },
  date: {
    type: String,
    default: "Rabu, 30 Juli 2025",
  },
  activityName: {
    type: String,
    default: "Berak Pagi",
  },
  notes: {
    type: String,
    default: "Keras",
  },
  priority: {
    type: String,
    default: "Sedang",
  },
  expense: {
    type: String,
    default: "Rp 5000 (toilet umum)",
  },
});

const emit = defineEmits(["close"]);
</script>

<style scoped>
/* No specific scoped styles needed, Tailwind handles most of it */
</style>
