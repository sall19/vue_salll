import { createRouter, createWebHistory } from "vue-router";
import Home from "../view/home.vue";
import About from "../view/about.vue";
import Student from "../view/student.vue";

const routes = [
  {
    path: "/",
    name: "home",
    component: Home,
  },
  {
    path: "/student",
    name: "student",
    component: Student,
  },
  {
    path: "/about",
    name: "About",
    component: About,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes : routes,
});

export default router;
