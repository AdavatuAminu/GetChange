<script>
export default {
  methods: {
    goToDashboard() {
      this.$router.push('/dashboard') 
    }
  }
}
</script>

<template>
  <div class="p-9 bg-white shadow-lg rounded-md w-[490px] h-[410px] mt-25 text-center justify-center items-center">
    <h1 class="text-[#013C61] text-[30px] font-bold mt-5">Great to have you onboard</h1>
    <h2 class="text-[#6A7E8A] text-[15px] mt-5">
      We just mailed you a confirmation link to <br>josh.bakery@gmail.com.
      Complete registration <br>by following the link.
    </h2>

    <button
      @click="goToDashboard"
      class="bg-[#2BDA53] text-white h-[38px] w-[150px] mt-10 rounded-md text-[18px] font-bold"
    >
      Dashboard
    </button>
  </div>
</template>
