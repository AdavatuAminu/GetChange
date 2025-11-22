<script>
import ButtonComponent from '@/components/ButtonComponent.vue';

export default {
    name: "Billing",
    components: { ButtonComponent }
}
</script>
<template>
    <div class="pl-70 mt-10">
        <h1 class="text-[#6A7E8A] text-[16px]">Payment Method</h1>
        <div class="flex justify-between w-[480px] mt-10">
            <h1 class="text-[#013C61] text-[16px]">MASTERCARD</h1>
            <h1 class="text-[#013C61] text-[16px]">**** 3745</h1>
            <div class="flex space-x-3 items-center">
            <h1 class="text-[#6A7E8A] text-[12px]">Make Primary</h1>
            <div
                class="relative flex items-center justify-center border border-gray-200 w-[13px] h-[13px] rounded-full">
                <div class="bg-[#2BDA53] rounded-full w-[8px] h-[8px]"></div>
            </div>
            </div>
        </div>
        <div class="flex justify-between w-[480px] mt-5">
            <h1 class="text-[#013C61] text-[16px]">VISA CARD</h1>
            <h1 class="text-[#013C61] text-[16px]">**** 4254</h1>
            <div class="flex space-x-3 items-center">
            <h1 class="text-[#6A7E8A] text-[12px]">Make Primary</h1>
            <div class="relative flex items-center justify-center border border-gray-200 w-[13px] h-[13px] rounded-full"></div>
            </div>
        </div>
        <div class="flex justify-between w-[480px] mt-20">
            <h1 class="text-[#6A7E8A] text-[16px]">Recurring Billing</h1>
            <div class="flex space-x-3 items-center">
            <h1 class="text-[#6A7E8A] text-[12px]">Enable</h1>
            <div
                class="relative flex items-center justify-center border border-gray-200 w-[13px] h-[13px] rounded-full">
                <div class="bg-[#2BDA53] rounded-full w-[8px] h-[8px]"></div>
            </div>
            </div>
            <div class="flex space-x-3 items-center">
            <h1 class="text-[#6A7E8A] text-[12px]">Disable</h1>
            <div class="relative flex items-center justify-center border border-gray-200 w-[13px] h-[13px] rounded-full"></div>
            </div>
        </div>
        <div class="flex absolute right-60 mt-10">
            <ButtonComponent label="Save Changes" />
        </div>
    </div>
</template>