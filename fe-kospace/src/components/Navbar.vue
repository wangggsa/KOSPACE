<template>
  <nav class="flex items-center justify-between px-36 py-8 bg-white shadow">
    <!-- Logo -->
    <div class="text-4xl font-bold text-primary-500">KOSPACE</div>

    <!-- Navigation Menu -->
    <div class="relative">
      <!-- Bottom Line (background) -->
      <div
        class="absolute bottom-[-2px] left-[-12px] right-[-12px] h-[1px] bg-cneutral-100"
      ></div>

      <!-- Animated Underline -->
      <div
        class="absolute bottom-[-2px] h-[1px] bg-primary-500 transition-all duration-300"
        :style="{
          width: `${underline.width}px`,
          transform: `translateX(${underline.left}px)`,
        }"
      ></div>

      <!-- Menu Items -->
      <ul class="flex space-x-8 relative z-10">
        <li v-for="(item, index) in menu" :key="item.path" ref="menuRefs">
          <button
            @click="setActive(item, index)"
            class="relative pb-1 button-text"
            :class="
              active === item.name ? 'text-primary-500' : 'text-cneutral-500'
            "
          >
            {{ item.name }}
          </button>
        </li>
      </ul>
    </div>

    <!-- Right Side: Avatar or Auth Buttons -->
    <div class="flex items-center space-x-4">
      <template v-if="isLoggedIn">
        <img
          :src="user.avatar"
          alt="User Avatar"
          class="w-10 h-10 rounded-xl object-cover"
        />
      </template>
      <template v-else>
        <button
          class="px-4 py-1 button-text font-medium text-primary-500 border border-primary-500 rounded-xl hover:bg-primary-50 transition"
        >
          Daftar
        </button>
        <button
          class="px-4 py-1 button-text font-medium text-white bg-primary-500 rounded-xl hover:bg-primary-600 transition"
        >
          Masuk
        </button>
      </template>
    </div>
  </nav>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick, watch } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const menu = [
  { name: "Beranda", path: "/" },
  { name: "Aktivitas", path: "/activity" },
  { name: "Kalender", path: "/calendar" },
  { name: "Keuangan", path: "/financial" },
  { name: "Galeri", path: "/gallery" },
];
const active = ref("");
onMounted(() => {
  active.value = getMenuNameByPath(route.path);
  nextTick(() => {
    const index = menu.findIndex((item) => item.path === route.path);
    updateUnderline(index);
  });
});

watch(
  () => route.path,
  (newPath) => {
    active.value = getMenuNameByPath(newPath);
    const index = menu.findIndex((item) => item.path === newPath);
    updateUnderline(index);
  }
);

function getMenuNameByPath(path) {
  const found = menu.find((item) => item.path === path);
  return found ? found.name : "";
}

const menuRefs = ref([]);
const underline = reactive({ left: 0, width: 0 });

const updateUnderline = (index) => {
  const el = menuRefs.value[index]?.$el || menuRefs.value[index];
  if (el) {
    const rect = el.getBoundingClientRect();
    const parentRect = el.offsetParent?.getBoundingClientRect();
    if (rect && parentRect) {
      underline.left = rect.left - parentRect.left - 12;
      underline.width = rect.width + 24;
    }
  } else {
    underline.left = 0;
    underline.width = 0;
  }
};

const setActive = async (item, index) => {
  active.value = item.name;
  await router.push(item.path);
  await nextTick();
  updateUnderline(index);
};

onMounted(() => {
  // wait for DOM to fully render
  nextTick(() => {
    requestAnimationFrame(() => {
      const index = menu.findIndex((item) => item === active.value);
      updateUnderline(index);
    });
  });
});

const isLoggedIn = ref(false); // default to false

// Dummy user data (if logged in)
const user = ref({
  avatar: "https://i.pravatar.cc/100?img=3", // Replace with actual avatar URL
});
</script>
