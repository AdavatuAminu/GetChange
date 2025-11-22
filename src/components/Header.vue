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
    <div class="flex justify-between spacex-x-10 mt-3 h-[60px] shadow-sm items-center">
        <img src="/assets/images/Bitmap.png" alt="Logo" class="h-[44px] w-[152px]" />
        <div class="flex space-x-2 mr-5">
            <img src="/assets/images/Rectangle.png" alt="Avatar" class="h-[25px] w-[25px]" />
            <h2 class="text-[#013C61]">Hi, Aliyu</h2>
            <div>
                <img src="/assets/images/Icon.png" alt="Dropdown" @click="toggleDropdown"
                    class="h-[5.56px] w-[10px] mt-3 cursor-pointer" />
                <div v-if="showDropdown"
                    class="absolute right-0 top-10 w-52 bg-white shadow-lg border border-gray-200 rounded-md py-2 z-50">
                    <ul class="text-[#013C61] text-sm">

                        <li @click="wallet"
                            class="flex items-center px-4 py-2 space-x-2 hover:bg-gray-100 cursor-pointer">
                            <img src="/assets/images/clock.png" class="w-4 h-4" />
                            <span class="text-[16px]">Wallet History</span>
                        </li>
                        <li @click="settings" class="flex items-center px-4 py-2 space-x-2 hover:bg-gray-100 cursor-pointer">
                            <img src="/assets/images/settings copy.png" class="w-4 h-4" />
                            <span class="text-[16px]">Settings</span>
                        </li>
                        <li @click="logout"
                            class="flex items-center px-4 py-2 space-x-2 hover:bg-gray-100 cursor-pointer">
                            <img src="/assets/images/log-out.png" class="w-4 h-4" />
                            <span class="text-[16px]">Logout</span>
                        </li>

                    </ul>
                </div>
            </div>
        </div>
    </div>
</template>