<script>
export default {
  data() {
    return {
      Email: "aliyuaminu3369@gmail.com",
      Password: "abcd1234",
    };
  },
  methods: {
    handleContinue() {
      if (!this.Email || !this.Password) {
        alert("Please fill all fields before continuing.");
        return;
      }
      if (
        this.Email === "aliyuaminu3369@gmail.com" &&
        this.Password === "abcd1234"
      ) {
        localStorage.setItem("authToken", "sample_token");

        this.$router.push({ name: "DashboardHome" });
      } else {
        alert("Invalid email or password. Please try again.");
      }
    },
  },
};
</script>

<template>
  <div class="p-9 bg-white shadow-lg rounded-md w-[490px] h-[410px] mt-5">
    <div class="mt-5">
      <h2 class="text-[#6A7E8A] text-[12px]">Email</h2>
      <div class="flex space-x-2">
        <input
          v-model="Email"
          placeholder="Enter your email..."
          type="email"
          class="text-[#013C61] text-[16px] mt-3 block w-[420px] border-none focus:outline-none"
        />
        <img src="/assets/images/@.png" class="w-[11px] h-[12px] mt-4" />
      </div>
      <div class="border-b w-[420px] text-[#E6E7EB] mt-1"></div>
    </div>

    <div class="mt-10">
      <h2 class="text-[#6A7E8A] text-[12px]">Password</h2>
      <div class="flex space-x-2">
        <input
          v-model="Password"
          placeholder="Enter your password..."
          type="password"
          class="text-[#013C61] text-[16px] mt-3 block w-[420px] border-none focus:outline-none"
        />
        <img src="/assets/images/eye.png" class="w-[13px] h-[10px] mt-4" />
      </div>
      <div class="border-b w-[420px] text-[#E6E7EB] mt-1"></div>
    </div>

    <div class="flex justify-center mt-20 space-x-10">
      <router-link to="/forgotPassword" class="text-[#2BDA53] text-[15px]">
        Forgot Password?
      </router-link>
      <button
        @click="handleContinue"
        class="bg-[#2BDA53] text-white h-[38px] w-[150px] rounded-md text-[18px] font-bold"
      >
        Sign in
      </button>
    </div>
  </div>
</template>
