<script>
import ButtonComponent from '@/components/ButtonComponent.vue';

export default {
    name: "Password",
    components: { ButtonComponent },
    data() {
        return {
            OldPassword: "**********",
            NewPassword: "Aminu",
            Email: "aliyuaminu3369@gmail.com",
        }
    }
}
</script>
<template>
    <div>
        <div class="pl-70 mt-10">
            <div>
            <span class="text-[16px] text-[#6A7E8A] mt-3">Old Password</span>
            <input v-model="OldPassword" type="text"
                class="text-[20px] text-[#013C61] mt-3 block w-[480px] border-b focus:outline-none"></input>
        </div>
        <div class="mt-10">
            <span class="text-[16px] text-[#6A7E8A] mt-3">New Password</span>
            <input v-model="NewPassword" type="text"
                class="text-[20px] text-[#013C61] mt-3 block w-[480px] border-b focus:outline-none"></input>
        </div>
        <div class="mt-10">
            <span class="text-[16px] text-[#6A7E8A]">Confirm New Password</span>
            <input v-model="Email" type="text"
                class="text-[20px] text-[#013C61] mt-3 block w-[480px] border-b focus:outline-none mb-10"></input>
        </div>
        </div>
        </div>
        <div class="flex absolute right-60">
        <ButtonComponent label="Save Changes"/>
        </div>
</template>