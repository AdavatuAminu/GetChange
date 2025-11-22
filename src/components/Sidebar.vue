<script>
import HomeIcon from '@/components/icons/HomeIcon.vue';
import PeopleIcon from '@/components/icons/PeopleIcon.vue';
import CardIcon from '@/components/icons/CardIcon.vue';
export default {
  name: "Sidebar",
  computed: {
    currentRoute() {
      return this.$route.name;
    },
  },
  components: { HomeIcon, PeopleIcon, CardIcon }
};
</script>

<template>
  <div class="flex flex-col items-center space-y-15 w-[60px] h-[796px] shadow-sm bg-white py-6">
    <!-- Dashboard -->
    <router-link
      to="/dashboard"
      :class="[
        'p-3 transition-all duration-200 flex items-center justify-center border-l-4',
        currentRoute === 'DashboardHome'
          ? 'border-[#2BDA53]'
          : 'border-transparent'
      ]"
      
    >
      <HomeIcon :class="currentRoute === 'DashboardHome' ? 'text-[#2BDA53]' : 'text-[#013C61]'" />
    </router-link>

    <!-- Employee -->
    <router-link
      to="/dashboard/employee"
      :class="[
        'p-3 transition-all duration-200 flex items-center justify-center border-l-4',
        currentRoute === 'Employee'
          ? 'border-[#2BDA53]'
          : 'border-transparent'
      ]"
    >
      <PeopleIcon :class="currentRoute === 'Employee' ? 'text-[#2BDA53]' : 'text-[#013C61]'" />
    </router-link>

    <!-- Cards -->
    <router-link
      to="/dashboard/cards"
      :class="[
        'p-3 transition-all duration-200 flex items-center justify-center border-l-4',
        currentRoute === 'Cards'
          ? 'border-[#2BDA53]'
          : 'border-transparent'
      ]"
    >
      <CardIcon :class="currentRoute === 'Cards' ? 'text-[#2BDA53]' : 'text-[#013C61]'" />
    </router-link>
  </div>
</template>
