<script>
export default {
    name: "Header",

    data() {
        return {
            showDropdown: false,
        };
    },

    mounted() {
        document.addEventListener("click", this.handleClickOutside);
    },

    beforeUnmount() {
        document.removeEventListener("click", this.handleClickOutside);
    },

    methods: {
        toggleDropdown() {
            this.showDropdown = !this.showDropdown;
        },

        closeDropdown() {
            this.showDropdown = false;
        },

        handleClickOutside(e) {
            if (!this.$el.contains(e.target)) {
                this.showDropdown = false;
            }
        },

        logout() {
            localStorage.removeItem("authToken");
            this.$router.push({ name: "SignIn" });
        },
        wallet() {
            this.$router.push({ name: "Wallet" });
        },
        settings() {
            this.$router.push({ name: "Profile" })
        }
    }
};
</script>

<template>
  <div
    class="flex justify-between items-center mt-3 h-[60px] shadow-sm 
           px-4 md:px-10"
  >
    <!-- Logo -->
    <img 
      src="/assets/images/Bitmap.png" 
      alt="Logo" 
      class="h-[32px] w-[110px] md:h-[44px] md:w-[152px]"
    />

    <!-- Right Section -->
    <div class="flex items-center space-x-2">

      <!-- Avatar (hide on very small screens) -->
      <img 
        src="/assets/images/Rectangle.png" 
        alt="Avatar" 
        class="h-[25px] w-[25px] hidden sm:block"
      />

      <!-- Greeting (hide on small screens) -->
      <h2 class="text-[#013C61] text-sm md:text-md hidden sm:block">
        Hi, Aliyu
      </h2>

      <!-- Dropdown Trigger -->
      <div class="relative">
        <img 
          src="/assets/images/Icon.png" 
          alt="Dropdown" 
          @click="toggleDropdown"
          class="h-[6px] w-[10px] mt-2 cursor-pointer"
        />

        <!-- Dropdown menu -->
        <div
          v-if="showDropdown"
          class="absolute right-0 top-8 w-48 bg-white shadow-lg border 
                 border-gray-200 rounded-md py-2 z-50"
        >
          <ul class="text-[#013C61] text-sm">

            <li 
              @click="wallet"
              class="flex items-center px-4 py-2 space-x-2 hover:bg-gray-100 cursor-pointer"
            >
              <img src="/assets/images/clock.png" class="w-4 h-4" />
              <span class="text-[15px]">Wallet History</span>
            </li>

            <li 
              @click="settings"
              class="flex items-center px-4 py-2 space-x-2 hover:bg-gray-100 cursor-pointer"
            >
              <img src="/assets/images/settings copy.png" class="w-4 h-4" />
              <span class="text-[15px]">Settings</span>
            </li>

            <li 
              @click="logout"
              class="flex items-center px-4 py-2 space-x-2 hover:bg-gray-100 cursor-pointer"
            >
              <img src="/assets/images/log-out.png" class="w-4 h-4" />
              <span class="text-[15px]">Logout</span>
            </li>

          </ul>
        </div>
      </div>

    </div>
  </div>
</template>
