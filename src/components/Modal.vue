<script>
export default {
    name: "Modal",
    props: {
        show: Boolean,
    },
    emits: ["close"],
};
</script>
<template>
    <div v-if="show" class="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
        <div class="bg-white rounded-lg shadow-lg w-[555px] max-h-[466px] relative p-6">
            <img src="/assets/images/Exit.png" @click="$emit('close')"
                class="absolute top-3 right-3 text-gray-500 hover:text-gray-700">
            </img>

            <div class="mb-2 pl-10">
                <slot name="header">
                    <h1 class="text-[#013C61] text-[24px] font-bold">
                        Default Header
                    </h1>
                </slot>
            </div>

            <div class="mb-4 p-5">
                <slot name="body">
                    <p class="text-[#6A7E8A]">Default modal content goes here.</p>
                </slot>
            </div>
            <div class="flex items-center p-10">
                <slot name="footer">
                    <button @click="$emit('close')"
                        class="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300">
                        Close
                    </button>
                </slot>
            </div>
        </div>
    </div>
</template>
