import { createRouter, createWebHistory } from "vue-router";
import Layout from "@/layout/Layout.vue";
import SignIn from "@pages/Sign-in.vue";
import SignUp from "@pages/Sign-up.vue";
import Home from "@pages/Home.vue";
import Activity from "@pages/Activity.vue";
import Calendar from "@pages/Calendar.vue";
import Financial from "@pages/Financial.vue";
import Gallery from "@pages/Gallery.vue";

const routes = [
  {
    path: "/",
    component: Layout,
    children: [
      {
        path: "",
        name: "Home",
        component: Home,
      },
      {
        path: "activity",
        name: "Activity",
        component: Activity,
      },
      {
        path: "calendar",
        name: "Calendar",
        component: Calendar,
      },
      {
        path: "financial",
        name: "Financial",
        component: Financial,
      },
      {
        path: "gallery",
        name: "Gallery",
        component: Gallery,
      },
    ],
  },
  {
    path: "/sign-in",
    name: "SignIn",
    component: SignIn,
  },
  {
    path: "/sign-up",
    name: "SignUp",
    component: SignUp,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
