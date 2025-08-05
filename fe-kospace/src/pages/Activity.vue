<template>
  <div class="min-h-screen py-14 px-36">
    <!-- Header Section -->
    <div class="mb-6">
      <h1 class="heading-1 mb-6">Kalender & Aktivitas</h1>
      <p class="body-3">
        Atur jadwal penting dan simpan aktivitas keseharianmu di satu tempat
      </p>
    </div>

    <!-- Calendar Section -->
    <div class="mb-6">
      <div class="flex justify-between items-center mb-6 mx-4">
        <h1 class="heading-4">{{ currentMonthYear }}</h1>
        <button
          class="bg-primary-500 text-white button-text px-6 py-3 rounded-xl"
        >
          View All
        </button>
      </div>

      <!-- Calendar Navigation -->
      <div class="border border-cneutral-100 p-14 rounded-2xl mb-10">
        <div
          class="flex items-center justify-between mb-8 text-primary-500 px-3"
        >
          <div class="flex items-center gap-2">
            <button
              @click="goToPrevious"
              class="h-8 w-8 flex items-center justify-center"
            >
              <ChevronLeftCircle class="h-6 w-6" />
            </button>
            <span class="button-text">Hari Ini</span>
            <button
              @click="goToNext"
              class="h-8 w-8 flex items-center justify-center"
            >
              <ChevronRightCircle class="h-6 w-6" />
            </button>
          </div>

          <button class="flex items-center gap-2">
            <span class="button-text">Tambah Kegiatan</span>
            <PlusCircle class="h-6 w-6" />
          </button>
        </div>

        <!-- Calendar Grid -->
        <div class="grid grid-cols-5 gap-0">
          <div
            v-for="(dayInfo, index) in days"
            :key="index"
            :class="[
              'flex flex-col items-center border border-cneutral-100 p-6 min-h-[300px]',
              index === 0 ? 'rounded-l-2xl' : '',
              index === 4 ? 'rounded-r-2xl' : '',
            ]"
          >
            <div class="heading-5 text-[#919095] mb-3">{{ dayInfo.day }}</div>

            <div
              :class="[
                'w-16 h-16 rounded-full flex items-center justify-center heading-1 mb-12',
                dayInfo.isSelected ? 'bg-primary-500 text-white' : 'text-black',
              ]"
            >
              {{ dayInfo.date }}
            </div>

            <div class="flex flex-col gap-2">
              <button
                v-for="(time, timeIndex) in dayInfo.timeSlots"
                :key="timeIndex"
                @click="openModal(dayInfo, time)"
                :class="[
                  'h-12 body-3 rounded-xl border px-6 py-3',
                  dayInfo.isSelected
                    ? 'bg-primary-500 text-white border-primary-500'
                    : 'text-primary-500 border-primary-500',
                ]"
              >
                {{ time }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ACTIVITY LIST -->
    <div class="grid lg:flex lg:items-center gap-8 py-16">
      <!-- Left Column - Title and Description -->
      <div class="lg:w-1/2">
        <h1 class="heading-1 pb-6">Kegiatan Selanjutnya</h1>
        <p class="body-3">Cek kegiatan yang akan datang.</p>
      </div>

      <!-- Right Column - Transaction List -->
      <div class="space-y-4 lg:w-1/2">
        <div
          v-for="activities in upcomingActivities"
          :key="activities.id"
          class="flex items-center justify-between py-3"
        >
          <div class="flex items-center space-x-3">
            <div class="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
              <img
                :src="activities.image"
                :alt="activities.name"
                class="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 class="body-2">{{ activities.name }}</h3>
              <p class="body-3 opacity-50">{{ activities.date }}</p>
            </div>
          </div>
          <div class="text-right">
            <span class="heading-4">{{ activities.priority }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Add New Activity Section -->
    <div class="py-16">
      <h1 class="heading-1 mb-16">Tambah Kegiatan Baru</h1>

      <form @submit.prevent="handleSubmit" class="space-y-6">
        <div class="grid grid-cols-[1fr_2fr] gap-24">
          <!-- Photo Upload -->
          <div>
            <label class="block heading-4 mb-10">Tambah Foto</label>

            <div v-if="!photo" class="relative">
              <input
                ref="fileInput"
                type="file"
                accept="image/*"
                class="hidden"
                @change="handlePhotoUpload"
              />
              <div
                class="w-full h-72 bg-gray-100 border-2 border-dashed border-gray-300 rounded-2xl flex items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors"
                @click="triggerFileInput"
              >
                <div class="text-center">
                  <ImageIcon class="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p class="text-sm text-gray-500">Click to upload photo</p>
                </div>
              </div>
            </div>

            <!-- Show image if uploaded and height condition met -->
            <div v-else class="relative">
              <img
                :src="photo"
                alt="Uploaded"
                class="rounded-3xl w-full h-[620px] object-cover"
              />
            </div>

            <div class="flex flex-col gap-4 mt-4">
              <button
                v-if="photo"
                type="button"
                @click="resetPhoto"
                class="flex-1 px-6 py-4 border-2 border-primary-500 button-text rounded-xl"
              >
                Batal
              </button>
              <button
                v-if="photo"
                type="button"
                @click="triggerFileInput"
                class="flex-1 px-6 py-4 bg-primary-500 button-text text-white rounded-xl"
              >
                Edit
              </button>
            </div>
          </div>

          <!-- Form Fields -->
          <div class="space-y-12">
            <!-- Activity Name -->
            <div>
              <label for="activity-name" class="block heading-4 mb-2"
                >Nama Kegiatan</label
              >
              <input
                id="activity-name"
                v-model="newActivity.name"
                type="text"
                placeholder="Nama Kegiatan"
                class="w-full px-4 py-3 border border-cneutral-100 rounded-xl focus:ring-1 focus:ring-[#1b3c53] focus:border-primary-500 outline-none"
              />
            </div>

            <!-- Date -->
            <div>
              <label for="activity-date" class="block heading-4 mb-2"
                >Tanggal</label
              >
              <input
                id="activity-date"
                v-model="newActivity.date"
                type="date"
                placeholder="Pilih Tanggal"
                class="w-full px-4 py-3 border border-cneutral-100 rounded-xl focus:ring-1 focus:ring-[#1b3c53] focus:border-primary-500 outline-none"
              />
            </div>

            <!-- Additional Notes -->
            <div>
              <label for="activity-notes" class="block heading-4 mb-2"
                >Catatan Tambahan</label
              >
              <textarea
                id="activity-notes"
                v-model="newActivity.notes"
                placeholder="Tambah Catatan (opsional)"
                rows="3"
                class="w-full px-4 py-3 border border-cneutral-100 rounded-xl focus:ring-1 focus:ring-[#1b3c53] focus:border-primary-500 outline-none resize-none"
              ></textarea>
            </div>

            <!-- Priority Level -->
            <div>
              <label class="block heading-4 mb-2">Tingkat Prioritas</label>
              <div class="flex gap-3">
                <button
                  v-for="priority in priorities"
                  :key="priority"
                  type="button"
                  @click="newActivity.priority = priority"
                  :class="[
                    'p-3 rounded-lg body-3',
                    newActivity.priority === priority
                      ? getPriorityActiveClass(priority)
                      : 'bg-black/5 text-black',
                  ]"
                >
                  {{ priority }}
                </button>
              </div>
              <p class="body-3 opacity-50 mt-2">
                Pilih Tingkat Prioritas Kegiatan
              </p>
            </div>

            <!-- Expense -->
            <div>
              <label for="activity-expense" class="block heading-4 mb-2"
                >Pengeluaran</label
              >
              <input
                id="activity-expense"
                v-model="newActivity.expense"
                type="text"
                placeholder="Jumlah Pengeluaran (opsional)"
                class="w-full px-4 py-3 border border-cneutral-100 rounded-xl focus:ring-1 focus:ring-[#1b3c53] focus:border-primary-500 outline-none"
              />
              <p class="body-3 opacity-50 mt-2">
                Jika ada pengeluaran yang terkait
              </p>
            </div>

            <!-- Action Buttons -->
            <div class="flex">
              <button
                type="submit"
                class="flex-1 px-6 py-4 bg-primary-500 button-text text-white rounded-xl"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      </form>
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
import { ref, computed } from "vue";
import { format, addDays, startOfDay } from "date-fns";
import {
  ImageIcon,
  ChevronLeftCircle,
  ChevronRightCircle,
  PlusCircle,
} from "lucide-vue-next";

import ActivityModal from "@/components/ActivityModal.vue";
const isModalVisible = ref(false);
const selectedTimeSlot = ref({
  date: "",
  activityName: "",
  notes: "",
  priority: "",
  expense: "",
});

const openModal = (dayInfo, time) => {
  const fullDate = format(
    addDays(currentStartDate.value, days.value.indexOf(dayInfo)),
    "EEEE, dd MMMM yyyy",
    { locale: localeID }
  );

  selectedTimeSlot.value = {
    date: fullDate,
    activityName: `Kegiatan pada ${time}`,
    notes: "", // <- change this
    priority: "Sedang",
    expense: "", // <- and this
  };

  isModalVisible.value = true;
};

const closeModal = () => {
  isModalVisible.value = false;
};

import { id as localeID } from "date-fns/locale";

const currentMonthYear = computed(() =>
  format(currentStartDate.value, "MMMM yyyy", { locale: localeID })
);

const today = startOfDay(new Date());
const selectedIndex = ref(0); // Initially highlight today

const currentStartDate = ref(today); // Start of the 5-day view

const days = computed(() =>
  Array.from({ length: 5 }, (_, i) => {
    const dateObj = addDays(currentStartDate.value, i);

    let slots = [];
    if (i === 0) {
      slots = ["2:30 PM", "4:00 PM"];
    } else if (i === 1) {
      slots = ["9:00 AM"];
    } else if (i === 3) {
      slots = ["11:00 AM", "1:00 PM"];
    }

    return {
      day: format(dateObj, "EEE", { locale: localeID }).toUpperCase(),
      date: format(dateObj, "d"),
      isSelected: i === selectedIndex.value,
      timeSlots: slots,
    };
  })
);

// Navigation logic
const goToPrevious = () => {
  if (selectedIndex.value > 0) {
    selectedIndex.value--;
  } else {
    currentStartDate.value = addDays(currentStartDate.value, -1);
  }
};

const goToNext = () => {
  if (selectedIndex.value < 4) {
    selectedIndex.value++;
  } else {
    currentStartDate.value = addDays(currentStartDate.value, 1);
  }
};

// Upcoming activities data
import karina1 from "@/assets/image/gallery-1.jpg";
import karina2 from "@/assets/image/gallery-2.jpg";
import karina3 from "@/assets/image/gallery-3.jpg";
const upcomingActivities = ref([
  {
    id: 1,
    name: "Group Study",
    date: "2023-10-15",
    priority: "Tinggi",
    image: karina1,
  },
  {
    id: 2,
    name: "Birthday Party",
    date: "2023-10-22",
    priority: "Sedang",
    image: karina2,
  },
  {
    id: 3,
    name: "Field Trip",
    date: "2023-10-22",
    priority: "Sedang",
    image: karina3,
  },
]);

// Form data
// Form data
const newActivity = ref({
  name: "",
  date: "",
  notes: "",
  priority: "",
  expense: "",
});

const priorities = ["Rendah", "Sedang", "Tinggi"];

// Helper functions for priority button styling
const getPriorityActiveClass = (priority) => {
  switch (priority) {
    case "Tinggi":
      return "bg-danger body-3 text-white";
    case "Sedang":
      return "bg-warning body-3 text-white";
    case "Rendah":
      return "bg-success body-3 text-white";
    default:
      return "bg-black opacity-50 body-3";
  }
};

const photo = ref(null);
const photoHeight = ref(null);

const fileInput = ref(null);

const triggerFileInput = () => {
  fileInput.value.click();
};

const handlePhotoUpload = (event) => {
  const file = event.target.files[0];
  if (file && file.type.startsWith("image/")) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // You can add height condition here, like minimum 200px
        photoHeight.value = img.height;
        if (img.height > 150) {
          photo.value = e.target.result;
        } else {
          alert("Tinggi gambar terlalu kecil.");
        }
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }
};

const resetPhoto = () => {
  photo.value = null;
  photoHeight.value = null;
  if (fileInput.value) fileInput.value.value = null;
};

// Form submission handler
const handleSubmit = () => {
  console.log("Form submitted:", newActivity.value);
  // Anda bisa menambahkan logika untuk mengirim data ke backend di sini
  alert("Form submitted! Check console for data.");
  resetForm();
};

// Reset form fields
const resetForm = () => {
  newActivity.value = {
    name: "",
    date: "",
    notes: "",
    priority: "",
    expense: "",
  };
  console.log("Form reset.");
};
</script>

<style scoped>
/* Additional custom styles if needed */
</style>
