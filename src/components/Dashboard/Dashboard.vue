<script>
import Header from "@/components/Header.vue";
import Sidebar from "@/components/Sidebar.vue";

export default {
  name: "Dashboard",
  components: {
    Header,
    Sidebar,
  },
};
</script>

<template>
  <div>
    <Header />
    <div class="flex h-screen bg-gray-100">
      <Sidebar />
      <div class="flex-1 p-6">
        <router-view />
      </div>
    </div>
  </div>
</template>
