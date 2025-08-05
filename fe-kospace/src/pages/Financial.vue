<template>
  <div class="min-h-screen py-14 px-36">
    <h1 class="heading-1 mb-4">Akun</h1>
    <div class="flex items-center justify-between pb-16">
      <p class="body-3">Kelola catatan keuanganmu dengan mudah.</p>
      <button
        @click="showAccountModal = true"
        class="bg-primary-500 rounded-xl text-white button-text pr-4 pl-5 py-3 flex items-center gap-2 transition-colors"
      >
        Tambah Akun
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <g clip-path="url(#clip0_4418_9819)">
            <path
              d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z"
              stroke="#fff"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M8 12H16"
              stroke="#fff"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M12 16V8"
              stroke="#fff"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </g>
          <defs>
            <clipPath id="clip0_4418_9819">
              <rect width="24" height="24" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </button>
    </div>

    <div class="border border-cneutral-100 rounded-xl mb-10">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
        <div class="">
          <p class="heading-5 mb-8">Keseluruhan Saldo</p>
          <p class="heading-1">Rp 500.000.000</p>
        </div>

        <div class="flex justify-end">
          <button class="flex items-center gap-2 text-primary-500">
            Detail Saldo
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                stroke="#1b3c53"
                stroke-width="1.5"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M8.47021 10.7402L12.0002 14.2602L15.5302 10.7402"
                stroke="#1b3c53"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div class="rounded-xl border border-cneutral-100 m-6 p-5">
        <div class="mb-4">
          <h3 class="heading-5 pb-6">Detail Saldo</h3>
          <p class="body-3 opacity-50">Percentage</p>
        </div>
        <div class="flex items-center justify-center my-6">
          <div class="relative w-70 h-70">
            <PieChart :chartData="chartDataSaldo" />
          </div>
        </div>
        <div class="flex flex-col gap-3">
          <div
            v-for="(label, index) in chartDataSaldo.labels"
            :key="index"
            class="flex items-center gap-2"
          >
            <div
              class="w-3 h-3 rounded-full"
              :style="{
                backgroundColor:
                  chartDataSaldo.datasets[0].backgroundColor[index],
              }"
            ></div>
            <span class="text-sm text-gray-600">
              {{ label }} ({{ chartDataSaldo.datasets[0].data[index] }}%)
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- TRANSAKSI LIST -->
    <div class="grid lg:flex lg:items-center gap-8 py-16">
      <!-- Left Column - Title and Description -->
      <div class="lg:w-1/2">
        <h1 class="heading-1 pb-6">Histori Transaksi</h1>
        <p class="body-3">Kelola catatan keuanganmu dengan mudah.</p>
      </div>

      <!-- Right Column - Transaction List -->
      <div class="space-y-4 lg:w-1/2">
        <div
          v-for="transaction in transactions"
          :key="transaction.id"
          class="flex items-center justify-between py-3"
        >
          <div class="flex items-center space-x-3">
            <div class="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
              <img
                :src="transaction.image"
                :alt="transaction.name"
                class="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 class="body-2">{{ transaction.name }}</h3>
              <p class="body-3 opacity-50">{{ transaction.date }}</p>
            </div>
          </div>
          <div class="text-right">
            <span class="heading-4">{{ transaction.amount }}</span>
          </div>
        </div>
      </div>
    </div>

    <!--PENGELUARAN SECTION-->
    <div class="pt-16">
      <h1 class="heading-1">Transaksi</h1>
      <div class="flex items-center justify-between mt-4">
        <p class="body-3">Kelola catatan keuanganmu dengan mudah.</p>

        <!-- Buttons -->
        <div class="flex gap-4">
          <button
            @click="selectedType = 'pemasukan'"
            :class="[
              selectedType === 'pemasukan'
                ? 'border border-primary-500 text-primary-500'
                : 'bg-primary-500 text-white',
              'rounded-xl button-text pr-4 pl-4 py-3 flex items-center gap-2',
            ]"
          >
            Pemasukan
            <PlusCircle class="w-6 h-6" />
          </button>
          <button
            @click="selectedType = 'pengeluaran'"
            :class="[
              selectedType === 'pengeluaran'
                ? 'border border-primary-500 text-primary-500'
                : 'bg-primary-500 text-white',
              'rounded-xl button-text pr-4 pl-4 py-3 flex items-center gap-2',
            ]"
          >
            Pengeluaran
            <MinusCircle class="w-6 h-6" />
          </button>
          <button
            @click="selectedType = 'transfer'"
            :class="[
              selectedType === 'transfer'
                ? 'border border-primary-500 text-primary-500'
                : 'bg-primary-500 text-white',
              'rounded-xl button-text pr-4 pl-4 py-3 flex items-center gap-2',
            ]"
          >
            Transfer
            <MoneySend class="w-6 h-6" />
          </button>
        </div>
      </div>

      <!-- Conditional Detail Section -->
      <div class="rounded-xl border border-cneutral-100 my-16 p-5">
        <!-- For Pemasukan & Pengeluaran -->
        <div v-if="selectedType !== 'transfer'">
          <div class="flex justify-between mb-4">
            <h1 class="heading-5">{{ currentData.title }}</h1>
            <button
              class="button-text text-primary-500 cursor-pointer flex items-center gap-2"
              @click="
                selectedType === 'pemasukan'
                  ? (showModalPemasukan = true)
                  : selectedType === 'pengeluaran'
                  ? (showModalPengeluaran = true)
                  : null
              "
            >
              {{ currentData.modal }}
              <component :is="currentData.icon" class="w-6 h-6" />
            </button>
          </div>
          <p class="body-3 opacity-50 mb-4">Percentage</p>

          <div class="flex items-center justify-center my-6">
            <div class="relative w-70 h-70">
              <PieChart :chartData="currentData.chartData" />
            </div>
          </div>

          <div class="flex flex-col gap-3">
            <div
              v-for="(label, index) in currentData.chartData.labels"
              :key="index"
              class="flex items-center gap-2"
            >
              <div
                class="w-3 h-3 rounded-full"
                :style="{
                  backgroundColor:
                    currentData.chartData.datasets[0].backgroundColor[index],
                }"
              ></div>
              <span class="body-3 opacity-50">
                {{ label }} ({{
                  currentData.chartData.datasets[0].data[index]
                }}%)
              </span>
            </div>
          </div>
        </div>

        <!-- For Transfer -->
        <div v-else>
          <div class="flex justify-between mb-4">
            <h1 class="heading-5">Histori Transfer</h1>
            <button
              @click="showModalTransfer = true"
              class="button-text text-primary-500 cursor-pointer flex items-center gap-2"
            >
              {{ currentData.modal }}
              <component :is="currentData.icon" class="w-6 h-6" />
            </button>
          </div>
          <div class="space-y-4">
            <div
              v-for="transaction in transferHistory"
              :key="transaction.id"
              class="flex items-center justify-between py-3 border-b border-cneutral-100"
            >
              <div>
                <h3 class="body-2">{{ transaction.to }}</h3>
                <p class="body-3 opacity-50">{{ transaction.date }}</p>
              </div>
              <span class="heading-4 text-primary-500">{{
                transaction.amount
              }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <AddAccountModal :show="showAccountModal" @close="showAccountModal = false" />
  <AddIncomeModal
    :show="showModalPemasukan"
    @close="showModalPemasukan = false"
  />
  <AddExpenseModal
    :show="showModalPengeluaran"
    @close="showModalPengeluaran = false"
  />
  <TransferAccountModal
    :show="showModalTransfer"
    @close="showModalTransfer = false"
  />
</template>

<script setup>
import { ref, computed } from "vue";
import PieChart from "@components/PieChart.vue";

import AddAccountModal from "@/components/modals/AddAccountModal.vue";
import AddIncomeModal from "@/components/modals/AddIncomeModal.vue";
import AddExpenseModal from "@/components/modals/AddExpenseModal.vue";
import TransferAccountModal from "@/components/modals/TransferAccountModal.vue";

const showAccountModal = ref(false);
const showModalPemasukan = ref(false);
const showModalPengeluaran = ref(false);
const showModalTransfer = ref(false);

const chartDataSaldo = {
  labels: ["ATM", "E-Money", "Cash", "Other"],
  datasets: [
    {
      data: [60, 25, 10, 5],
      backgroundColor: ["#0f172a", "#475569", "#94a3b8", "#e2e8f0"],
      borderWidth: 0,
    },
  ],
};

import karina1 from "@/assets/image/gallery-1.jpg";
import karina2 from "@/assets/image/gallery-2.jpg";
import karina3 from "@/assets/image/gallery-3.jpg";
const transactions = ref([
  {
    id: 1,
    name: "Belanja Bulanan",
    date: "2023-10-01",
    amount: "Rp 50.000",
    image: karina1,
  },
  {
    id: 2,
    name: "Tagihan Listrik",
    date: "2023-09-15",
    amount: "Rp 50.000",
    image: karina2,
  },
  {
    id: 3,
    name: "Tagihan Listrik",
    date: "2023-09-15",
    amount: "Rp 50.000",
    image: karina3,
  },
]);

// Current selected transaction type
const selectedType = ref("pemasukan");

import PlusCircle from "@/components/icons/PlusCircle.vue";
import MinusCircle from "@/components/icons/MinusCircle.vue";
import MoneySend from "@/components/icons/MoneySend.vue";
const chartDataByType = {
  pemasukan: {
    title: "Detail Pemasukan",
    modal: "Tambah Pemasukan",
    icon: PlusCircle,
    chartData: {
      labels: ["Gaji", "Freelance", "Lainnya"],
      datasets: [
        {
          data: [60, 30, 10],
          backgroundColor: ["#4CAF50", "#2196F3", "#FFC107"],
        },
      ],
    },
  },
  pengeluaran: {
    title: "Detail Pengeluaran",
    modal: "Tambah Pengeluaran",
    icon: MinusCircle,
    chartData: {
      labels: ["Makanan", "Transportasi", "Hiburan"],
      datasets: [
        {
          data: [40, 35, 25],
          backgroundColor: ["#F44336", "#9C27B0", "#00BCD4"],
        },
      ],
    },
  },
  transfer: {
    title: "Detail Transfer",
    modal: "Transfer",
    icon: MoneySend,
  },
};
const transferHistory = ref([
  { id: 1, to: "ATM ke GoPay", date: "2023-10-01", amount: "Rp 200.000" },
  { id: 2, to: "CASH ke ATM ", date: "2023-10-03", amount: "Rp 100.000" },
]);

// Compute current chart data based on selection
const currentData = computed(() => chartDataByType[selectedType.value]);

const chartDataExpense = {
  labels: ["Food", "Drink", "Snack", "Clothing"],
  datasets: [
    {
      data: [60, 25, 10, 5],
      backgroundColor: ["#0f172a", "#475569", "#94a3b8", "#e2e8f0"],
      borderWidth: 0,
    },
  ],
};
</script>
