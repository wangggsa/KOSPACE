<template>
<section class="min-h-screen px-36 py-14">
  <div class="relative w-full h-[582px] rounded-[20px] overflow-hidden">
    <!-- Custom Slide Container -->
    <div class="relative w-full h-full">
      <img
        v-for="(img, i) in images"
        :key="i"
        :src="img"
        alt="Slide image"
        class="w-full h-full object-cover absolute inset-0 transition-transform duration-700 ease-in-out"
        :style="{
          transform: `translateX(${(i - currentIndex) * 100}%)`,
          zIndex: i === currentIndex ? 10 : 5,
        }"
      />
    </div>

    <!-- Dark Overlay -->
    <div class="absolute inset-0 bg-black/40 z-20"></div>

    <!-- Centered Content (Text + Dots) -->
    <div class="absolute inset-0 z-30 flex flex-col items-center justify-center text-white text-center gap-8">
      <!-- Text Block -->
      <div>
        <div class="body-3 tracking-wide">Help Your Life</div>
        <h1 class="display-1 leading-tight pt-3 pb-6">
          Smart Living for Smart <br />
          Students.
        </h1>
        <p class="body-3 mb-12">
          Kospace bantu atur hidupmu di kost — jadwal, uang, dan galeri semua
          ada di sini.
        </p>
      </div>

      <!-- Dot Indicators -->
      <div class="flex gap-2">
        <button
          v-for="(img, i) in images"
          :key="i"
          class="w-3 h-3 rounded-full transition-all duration-300"
          :class="
            currentIndex === i
              ? 'bg-white scale-110'
              : 'bg-white/50 hover:bg-white/80'
          "
          @click="currentIndex = i"
        ></button>
      </div>
    </div>
  </div>
</section>


  <section class="px-36 py-10">
    <h1 class="heading-1 pb-6">Pengeluaran Bulanan</h1>
    <p class="body-3 pb-12">Yuk, cek kamu habis berapa bulan ini.</p>

    <div class="border-cneutral-100">
      <div
        class="bg-white rounded-xl p-6 mb-16 border border-cneutral-100"
      >
        <div class="mb-16">
          <h2 class="heading-4 mb-3">Rincian Pengeluaran</h2>
          <p class="body-3 opacity-50">Jumlah (Rp)</p>
        </div>

        <!-- ChartJS Bar Chart -->
        <BarChart :chartData="chartDataExpense" :chartOptions="options" />
        <div v-if="expenseItems.length === 0">
          <p class="text-gray-400">Tidak ada data pengeluaran.</p>
        </div>
      </div>

      <!-- Summary Cards -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-x-5 gap-y-10">
        <div
          v-for="(item, index) in expenseItems"
          :key="index"
          class="bg-white rounded-xl p-6 border border-cneutral-100"
        >
          <p class="body-3 opacity-50">{{ item.title }}</p>
          <p class="heading-3 my-1">{{ item.amount }}</p>
          <p :class="['body-3', item.percentageClass]">
            {{ item.percentage }}
          </p>
        </div>
      </div>
    </div>
  </section>

  <section class="px-36 py-10">
    <h1 class="heading-1">Momen terbaru kamu</h1>
    <p class="body-3 pt-6">Abadikan momen kamu disini</p>
    <div class="py-12">
      <img
        src="@/assets/image/gallery-1.jpg"
        alt="Recent"
        class="relative w-full h-[292px] rounded-[20px] object-cover"
      />
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <!-- Gallery Snapshot Card -->
      <div class="rounded-xl border border-cneutral-100 p-6">
        <div class="flex items-start gap-4">
          <div class="flex-shrink-0">
            <img
              src="@/assets/image/gallery-2.jpg"
              alt="Gallery snapshot"
              class="w-24 h-24 rounded-lg object-cover"
            />
          </div>
          <div class="flex-1">
            <h3 class="heading-4 mb-2">Gallery Snapshot</h3>
            <p class="body-3 leading-relaxed">
              Recent highlights from our boarders' lives.
            </p>
          </div>
        </div>
      </div>
      <!-- Activity Highlights Card -->
      <div class="rounded-xl border border-cneutral-100 p-6">
        <div class="flex items-start gap-4">
          <div class="flex-shrink-0">
            <img
              src="@/assets/image/gallery-3.jpg"
              alt="Activity highlights"
              class="w-24 h-24 rounded-lg object-cover"
            />
          </div>
          <div class="flex-1">
            <h3 class="heading-4 mb-2">Activity Highlights</h3>
            <p class="body-3 leading-relaxed">
              Catch up on the latest events and activities.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";

import img1 from "@/assets/image/kos-original.jpg";
import img2 from "@/assets/image/kost-ss-1.jpg";
import img3 from "@/assets/image/kost-ss-2.jpg";

import BarChart from "@/components/BarChart.vue";
const saldo = ref(10000000); // 10 million

const images = [img1, img2, img3];
const currentIndex = ref(0);
let interval = null;

onMounted(() => {
  interval = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % images.length;
  }, 5000);
});

onUnmounted(() => {
  clearInterval(interval);
});

//CHART
const chartDataExpense = ref({
  labels: [
    "Sewa",
    "Kebutuhan Harian",
    "Belanja",
    "Transportasi",
    "Hiburan",
    "Makanan",
    "Lainnya",
  ],
  datasets: [
    {
      label: "Pengeluaran",
      data: [1000000, 600000, 300000, 200000, 150000, 250000, 100000],
      backgroundColor: Array(7).fill("#1b3c53"),
      borderRadius: 12,
      borderSkipped: false,
    },
  ],
});

const options = ref({
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    x: {
      grid: {
        display: false,
        drawBorder: false,
      },
      border: {
        display: false,
      },
      ticks: {
        display: true,
        color: "#6B7280", // adjust if needed
        padding: 8,
        font: {
          family: "GeneralSans",
          size: 16,
          weight: "400",
        },
      },
    },
    y: {
      grid: {
        display: false,
        drawBorder: false, // ✅ removes left axis line
      },
      border: {
        display: false, // ✅ additional border removal
      },
      ticks: {
        display: false, // ❌ hides price ticks
      },
    },
  },
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      enabled: true,
      titleFont: {
        family: "GeneralSans",
        size: 16,
        weight: "400",
      },
      bodyFont: {
        family: "GeneralSans",
        size: 16,
        weight: "400",
      },
      callbacks: {
        title: (tooltipItems) => tooltipItems[0].label,
        label: (tooltipItem) => {
          const value = tooltipItem.raw;
          return "Rp " + value.toLocaleString("id-ID");
        },
      },
    },
  },
});

const getPercentageClass = (percent) => {
  if (percent >= 50) return "text-danger";
  if (percent >= 30) return "text-warning";
  return "text-success";
};

const expenseItems = computed(() => {
  const labels = chartDataExpense.value.labels;
  const data = chartDataExpense.value.datasets[0].data;

  const total = data.reduce((sum, val) => sum + val, 0);
  const saldo = 10000000;

  const paired = labels.map((label, idx) => ({
    title: label,
    amount: data[idx],
  }));

  const top3 = [...paired].sort((a, b) => b.amount - a.amount).slice(0, 3);

  const toRupiah = (value) =>
    `Rp ${value.toLocaleString("id-ID", { minimumFractionDigits: 0 })}`;

  const toPercent = (value, base) =>
    ((value / base) * 100).toFixed(0);

  return [
    {
      title: "Total Pengeluaran",
      amount: toRupiah(total),
      percentage: `${toPercent(total, saldo)}% dari keseluruhan saldo`,
      percentageClass: getPercentageClass((total / saldo) * 100),
    },
    ...top3.map((item) => {
      const percent = (item.amount / total) * 100;
      return {
        title: item.title,
        amount: toRupiah(item.amount),
        percentage: `${percent.toFixed(0)}% dari pengeluaran`,
        percentageClass: getPercentageClass(percent),
      };
    }),
  ];
});

</script>
