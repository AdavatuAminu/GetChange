<script>
import router from '@/router/router';

export default {
    data() {
        return {
            Email: 'aliyuaminu3369@gmail.com',
            Password: 'abcd1234',
        }
    },
    methods: {
        handleContinue() {
            if (!this.Email || !this.Password) {
                alert('Please fill all fields before continuing.')
                return
            }
            this.$router.push('/signup/stepII')
        },
    },
}
</script>

<template>
    <div class="p-9 bg-white shadow-lg rounded-md w-[490px] h-[410px] mt-5">
        <div class="flex space-x-4">
        </div>
        <div class="mt-15">
            <h2 class="text-[#6A7E8A] text-[12px]">Email</h2>
            <div class="flex space-x-2">
                <input v-model="Email" placeholder="Enter your email..." type="email"
                    class="text-[#013C61] text-[16px] mt-3 block w-[420px] border-none focus:outline-none" />
                <img src="/assets/images/@.png" class="w-[11px] h-[12px] mt-4" />
            </div>
            <div class="border-b w-[420px] text-[#E6E7EB] mt-1"></div>
        </div>
        <div class="flex space-x-30 justify-center mt-20">
            <router-link to="/signin" @click="handleContinue" class="text-[#2BDA53] rounded-md text-[15px]">
                Back to login
            </router-link>
            <button @click="handleContinue"
                class="bg-[#2BDA53] text-white h-[38px] w-[150px] rounded-md text-[18px] font-bold">
                Recover
            </button>
        </div>
    </div>
</template>
