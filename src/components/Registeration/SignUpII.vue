<script>
export default {
    data() {
        return {
            BusinessName: 'Wachukhwu Nig. Ltd',
            BusinessAddress: 'Lagos, Nigeria',
            PhoneNumber: '+23458685995906'
        }
    },
    methods: {
        handleComplete() {
            if (!this.BusinessName || !this.BusinessAddress || !this.PhoneNumber) {
                alert('Please fill all fields before continuing.')
                return
            }
            this.$router.push('/signup/stepIII')
        }
    }
}
</script>

<template>
    <div class="p-9 bg-white shadow-lg rounded-md w-[490px] h-[410px] mt-5">
        <div>
            <h2 class="text-[#6A7E8A] text-[12px]">Business Name</h2>
            <div class="flex space-x-2">
                <input v-model="BusinessName" placeholder="Enter your email..." type="text"
                    class="text-[#013C61] text-[16px] mt-3 block w-[400px] border-none focus:outline-none"></input>
                <img src="/assets/images/office.png" class="w-[10px] h-[11px] mt-4"></img>
            </div>
            <div class="border-b w-[420px] text-[#E6E7EB] mt-1"></div>
        </div>
        <div class="mt-5">
            <h2 class="text-[#6A7E8A] text-[12px]">Business Address</h2>
            <div class="flex space-x-2">
                <input v-model="BusinessAddress" placeholder="Enter your email..." type="text"
                    class="text-[#013C61] text-[16px] mt-3 block w-[400px] border-none focus:outline-none"></input>
                <img src="/assets/images/map-pin.png" class="w-[10px] h-[11px] mt-4"></img>
            </div>
            <div class="border-b w-[420px] text-[#E6E7EB] mt-1"></div>
        </div>
        <div class="mt-5">
            <h2 class="text-[#6A7E8A] text-[12px]">Phone Number</h2>
            <div class="flex space-x-2">
                <input v-model="PhoneNumber" placeholder="Enter your email..." type="text"
                    class="text-[#013C61] text-[16px] mt-3 block w-[400px] border-none focus:outline-none"></input>
                <img src="/assets/images/phone.png" class="w-[11px] h-[12px] mt-4"></img>
            </div>
            <div class="border-b w-[420px] text-[#E6E7EB] mt-1"></div>
        </div>
        <button @click="handleComplete"
            class="bg-[#2BDA53] text-white h-[38px] w-[150px] mt-10 ml-68 rounded-md text-[18px] font-bold">Finish</button>
    </div>
</template>