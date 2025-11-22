<script>
import ButtonComponent from '@/components/ButtonComponent.vue';

export default {
    name: "StoreInfo",
    components: { ButtonComponent },
    data() {
        return {
            BusinessName: "Josh Bakery Ventures",
            BusinessAddress: "62, Bode Thomas, Surulere, Lagos",
            PhoneNumber: "+2348012345678",
        }
    }
}
</script>
<template>
    <div>
        <div class="pl-70 mt-10">
            <div>
            <span class="text-[16px] text-[#6A7E8A] mt-3">Business Name</span>
            <input v-model="BusinessName" type="text"
                class="text-[20px] text-[#013C61] mt-3 block w-[480px] border-b focus:outline-none"></input>
        </div>
        <div class="mt-10">
            <span class="text-[16px] text-[#6A7E8A] mt-3">Business Address</span>
            <input v-model="BusinessAddress" type="text"
                class="text-[20px] text-[#013C61] mt-3 block w-[480px] border-b focus:outline-none"></input>
        </div>
        <div class="mt-10">
            <span class="text-[16px] text-[#6A7E8A]">Phone Number</span>
            <input v-model="PhoneNumber" type="text"
                class="text-[20px] text-[#013C61] mt-3 block w-[480px] border-b focus:outline-none mb-10"></input>
        </div>
        </div>
        </div>
        <div class="flex absolute right-60">
        <ButtonComponent label="Save Changes"/>
        </div>
</template>