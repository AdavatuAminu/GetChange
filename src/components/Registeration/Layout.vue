<script>
export default {
  computed: {
    isCompletePage() {
      return this.$route.name === 'Complete'
    },
    isSignInPage() {
      return this.$route.name === 'SignIn'
    },
    isForgotPassword() {
      return this.$route.name === 'ForgotPassword'
    }
  }
}
</script>

<template>
  <div class="flex space-x-5">
    <div class="relative">
      <img src="/assets/images/Model.png" alt="Model" class="w-[543px] h-[650px] object-cover" />
      <div class="absolute inset-0 flex flex-col pt-70 items-center justify-center">
        <h2 class="text-white text-[24px] font-bold">No Hazzles</h2>
        <h2 class="text-white text-[24px] text-center font-light">
          Lorem ipsum dolor sit amet, consectetur <br />adipiscing elit, sed do eiusmod.
        </h2>
        <img src="/assets/images/Slider Dots.png" class="mt-5" />
      </div>
    </div>

    <div class="flex flex-col">
      <div class="flex flex-col pt-10 pl-35">
        <template v-if="!isCompletePage">
          <template v-if="isForgotPassword">
            <h1 class="text-[#013C61] text-[34px] font-bold">Reset Password</h1>
            <div class="flex space-x-2">
              <h2 class="text-[#013C61] text-[18px]">Don’t have an account?</h2>
              <router-link to="/signup" class="text-[#2BDA53] text-[18px]">Sign Up</router-link>
            </div>
          </template>

          <template v-else-if="isSignInPage">
            <h1 class="text-[#013C61] text-[34px] font-bold">Welcome</h1>
            <div class="flex space-x-2">
              <h2 class="text-[#013C61] text-[18px]">Don’t have an account?</h2>
              <router-link to="/signup" class="text-[#2BDA53] text-[18px]">Sign Up</router-link>
            </div>
          </template>

          <template v-else>
            <h1 class="text-[#013C61] text-[34px] font-bold">Create a free account</h1>
            <div class="flex space-x-2">
              <h2 class="text-[#013C61] text-[18px]">Already Registered?</h2>
              <router-link to="/signin" class="text-[#2BDA53] text-[18px]">Sign In</router-link>
            </div>
          </template>
        </template>

        <router-view />
      </div>

      <div class="flex space-x-50 mt-15 justify-center">
        <div class="flex space-x-1">
          <h3 class="text-[#6A7E8A] text-[13px]">By signing up, you agree to our</h3>
          <router-link to="#" class="text-[#2BDA53] text-[13px]">Terms</router-link>
          <h3 class="text-[#6A7E8A] text-[13px]">and</h3>
          <router-link to="#" class="text-[#2BDA53] text-[13px]">Privacy Policy</router-link>
        </div>
        <h3 class="text-[#6A7E8A] text-[13px]">@ 2019 Tinylabs. All rights reserved.</h3>
      </div>
    </div>
  </div>
</template>
