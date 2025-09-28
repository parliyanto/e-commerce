<template>
  <div>
    <!-- Navbar hanya muncul kalau bukan di halaman login -->
    <Navbar v-if="showNavbar" />

    <main class="pt-20">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import Navbar from "./components/Navbar.vue";

const route = useRoute();

// Cek apakah bukan di halaman login
const showNavbar = computed(() => route.path !== "/login");
</script>
