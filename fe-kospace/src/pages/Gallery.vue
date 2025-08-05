<template>
  <div class="min-h-screen px-36 py-14">
    <h1 class="heading-1 mb-6">Galeri</h1>
    <p class="body-3 mb-11">
      Foto dan video diunggah dari halaman Kalender & Aktivitas.
    </p>

    <div class="mb-10">
      <div
        class="relative w-full h-[294px] overflow-hidden mb-10 grid grid-cols-3 gap-10"
      >
        <div
          v-for="(img, i) in images"
          :key="i"
          class="w-full h-full rounded-3xl overflow-hidden"
        >
          <img
            :src="img"
            alt="Gallery image"
            class="object-cover w-full h-full"
          />
        </div>
      </div>

      <!-- Thumbnail Grid Section -->
      <div
        class="flex justify-end"
        v-if="gallery.length > visibleGallery.length"
      >
        <div
          class="flex items-center gap-2 mb-4 cursor-pointer"
          @click="loadMore"
        >
          <p class="button-text">Lihat lebih banyak</p>
          <BottomArrowCircle class="w-6 h-6" />
        </div>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-1 lg:grid-cols-3 gap-10">
        <div
          v-for="(image, index) in visibleGallery"
          :key="index"
          class="flex items-center gap-4 group rounded-xl overflow-hidden border border-cneutral-100 p-6 w-full"
        >
          <img
            :src="image.src"
            :alt="image.alt"
            class="w-[100px] h-[100px] object-cover rounded-lg"
          />
          <div class="flex flex-col gap-y-3 w-full">
            <p class="heading-4">{{ image.name }}</p>
            <p class="body-3 opacity-50">{{ image.date }}</p>
            <div class="flex justify-between items-center w-full">
              <p class="body-3">{{ image.category }}</p>
              <HeartCircle class="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

import HeartCircle from "@/components/icons/HeartCircle.vue";
import BottomArrowCircle from "@/components/icons/BottomArrowCircle.vue";

import idol1 from "@/assets/image/idol-1.jpg";
import idol2 from "@/assets/image/idol-2.jpg";
import idol3 from "@/assets/image/idol-3.jpg";
import idol4 from "@/assets/image/idol-4.jpg";
const images = [idol1, idol2, idol3];

import karina1 from "@/assets/image/gallery-1.jpg";
import karina2 from "@/assets/image/gallery-2.jpg";
import karina3 from "@/assets/image/gallery-3.jpg";

const gallery = ref([
  { src: karina1, name: "Photo", date: "Date : 2025-03-08", category: "Sports Day", alt: "Thumbnail 1" },
  { src: karina2, name: "Photo", date: "Date : 2025-03-08", category: "Group Study", alt: "Thumbnail 2" },
  { src: karina3, name: "Photo", date: "Date : 2025-03-08", category: "Group Study", alt: "Thumbnail 3" },
  { src: karina1, name: "Photo", date: "Date : 2025-03-08", category: "Sports Day", alt: "Thumbnail 4" },
  { src: karina2, name: "Photo", date: "Date : 2025-03-08", category: "Group Study", alt: "Thumbnail 5" },
  { src: karina3, name: "Photo", date: "Date : 2025-03-08", category: "Art Exhibiton", alt: "Thumbnail 6" },
  { src: idol4, name: "Photo", date: "Date : 2025-03-08", category: "Art Exhibiton", alt: "Thumbnail 6" },
  { src: idol4, name: "Photo", date: "Date : 2025-03-08", category: "Sports Day", alt: "Thumbnail 6" },
  // Add more here for testing
]);

const visibleCount = ref(6);
const visibleGallery = computed(() => gallery.value.slice(0, visibleCount.value));
const loadMore = () => {
  visibleCount.value += 6;
};
</script>