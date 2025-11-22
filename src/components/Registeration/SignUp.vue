<script>
export default {
  data() {
    return {
      FirstName: 'Aliyu',
      LastName: 'Aminu',
      Email: 'aliyuaminu3369@gmail.com',
      Password: 'abcd1234',
    }
  },
  methods: {
    handleContinue() {
      if (!this.FirstName || !this.LastName || !this.Email || !this.Password) {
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
      <div>
        <h2 class="text-[#6A7E8A] text-[12px]">First Name</h2>
        <div class="flex space-x-2">
          <input
            v-model="FirstName"
            placeholder="Enter your first name..."
            type="text"
            class="text-[#013C61] text-[16px] mt-3 block w-[180px] border-none focus:outline-none"
          />
          <img src="/assets/images/user.png" class="w-[10px] h-[11px] mt-4" />
        </div>
        <div class="border-b w-[200px] text-[#E6E7EB] mt-1"></div>
      </div>

      <div>
        <h2 class="text-[#6A7E8A] text-[12px]">Last Name</h2>
        <div class="flex space-x-2">
          <input
            v-model="LastName"
            placeholder="Enter your last name..."
            type="text"
            class="text-[#013C61] text-[16px] mt-3 block w-[180px] border-none focus:outline-none"
          />
          <img src="/assets/images/user.png" class="w-[10px] h-[11px] mt-4" />
        </div>
        <div class="border-b w-[200px] text-[#E6E7EB] mt-1"></div>
      </div>
    </div>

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

    <div class="mt-5">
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

    <button
      @click="handleContinue"
      class="bg-[#2BDA53] text-white h-[38px] w-[150px] mt-10 ml-68 rounded-md text-[18px] font-bold"
    >
      Continue
    </button>
  </div>
</template>
