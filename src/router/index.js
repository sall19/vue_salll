import { createRouter, createWebHistory } from "vue-router";
import Home from '../views/Home.vue';
import About from '../views/About.vue';
import student from '../views/Student.vue';

const routes = [{
    path : "/",
    name : "Home",
    component: Home,
},
{
    path : "/student",
    name : "student",
    component: student,
},
{
    path : "/about",
    name : "About",
    component: About,
},
];

const router = createRouter({
    history: createWebHistory(),
    routes: routes,
});

export default router; 
    