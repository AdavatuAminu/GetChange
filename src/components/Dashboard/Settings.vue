<script>
import ButtonComponent from "@/components/ButtonComponent.vue"

export default {
  name: "Settings",
  components: { ButtonComponent },

  data() {
    return {
      FirstName: "Aliyu",
      LastName: "Aminu",
      Email: "aliyuaminu3369@gmail.com",
    }
  },

  computed: {
    currentRoute() {
      return this.$route.name;
    }
  }
}
</script>

<template>
  <div class="relative left-20 p-5 w-[1068px] h-full bg-white">
    <ul class="flex justify-between items-center border-b border-gray-200">
      <router-link
        to="/dashboard/settings/profile"
        :class="[
          'p-3 text-[18px] text-[#013C61] transition-all duration-200 border-b-4',
          currentRoute === 'Profile'
            ? 'border-[#2BDA53]'
            : 'border-transparent'
        ]"
      >
        Profile
      </router-link>
      <router-link
        to="/dashboard/settings/password"
        :class="[
          'p-3 text-[18px] text-[#013C61] transition-all duration-200 border-b-4',
          currentRoute === 'Password'
            ? 'border-[#2BDA53]'
            : 'border-transparent'
        ]"
      >
        Password
      </router-link>
      <router-link
        to="/dashboard/settings/store-info"
        :class="[
          'p-3 text-[18px] text-[#013C61] transition-all duration-200 border-b-4',
          currentRoute === 'StoreInfo'
            ? 'border-[#2BDA53]'
            : 'border-transparent'
        ]"
      >
        Store Information
      </router-link>
      <router-link
        to="/dashboard/settings/billing"
        :class="[
          'p-3 text-[18px] text-[#013C61] transition-all duration-200 border-b-4',
          currentRoute === 'Billing'
            ? 'border-[#2BDA53]'
            : 'border-transparent'
        ]"
      >
        Billing Information
      </router-link>
      <router-link
        to="/dashboard/settings/invoice-history"
        :class="[
          'p-3 text-[18px] text-[#013C61] transition-all duration-200 border-b-4',
          currentRoute === 'InvoiceHistory'
            ? 'border-[#2BDA53]'
            : 'border-transparent'
        ]"
      >
        Invoice History
      </router-link>

    </ul>
    <div class="mt-5">
      <router-view />
    </div>

  </div>
</template>
