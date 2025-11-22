<script>
import ButtonComponent from "@/components/ButtonComponent.vue"
export default {
    name: "Profile",
    components: { ButtonComponent },
    data() {
        return {
            FirstName: "Aliyu",
            LastName: "Aminu",
            Email: "aliyuaminu3369@gmail.com",
        }
    }
}
</script>
<template>
    <div>
        <div class="pl-50">
        <div class="flex mt-10 space-x-10">
            <div class="flex relative">
            <h1 class="absolute text-[#FFFFFF80] text-[10px] top-5 left-6 text-center">Click to <br>upload <br>profile</h1>
            <img src="/assets/images/Rectangle.png" class="w-[81px] h-[81px]"></img>
            </div>
            <div>
            <span class="text-[16px] text-[#6A7E8A] mt-3">First Name</span>
            <input v-model="FirstName" type="text"
                class="text-[20px] text-[#013C61] mt-3 block w-[480px] border-b focus:outline-none"></input>
        </div>
        </div>
        <div class="pl-30">
        <div class="mt-10">
            <span class="text-[16px] text-[#6A7E8A] mt-3">Last Name</span>
            <input v-model="LastName" type="text"
                class="text-[20px] text-[#013C61] mt-3 block w-[480px] border-b focus:outline-none"></input>
        </div>
        <div class="mt-10">
            <span class="text-[16px] text-[#6A7E8A]">Email</span>
            <input v-model="Email" type="text"
                class="text-[20px] text-[#013C61] mt-3 block w-[480px] border-b focus:outline-none mb-10"></input>
        </div>
        </div>
        </div>
        <div class="flex absolute right-60">
        <ButtonComponent label="Save Changes"/>
        </div>
    </div>
</template>