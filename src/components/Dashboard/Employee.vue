<script>
import Modal from "@/components/Modal.vue";
import ButtonComponent from "@/components/ButtonComponent.vue"
export default {
  name: "Employee",
  components: { Modal, ButtonComponent },
  data() {
    return {
      showModal: false,
      currentModal: "",
    };
  },
  methods: {
    openModal(type) {
      this.currentModal = type;
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
      this.currentModal = "";
    },
  },
}
</script>
<template>
  <div class="flex justify-between items-center">
    <h1 class="text-2xl font-bold text-[#013C61] text-[26px]">Employees</h1>
    <ButtonComponent label="Add New" @click="openModal('addNew')" />
  </div>
  <div class="flex bg-white items-center w-[1240px] h-[114px] justify-between p-5 mt-10">
    <h1 class="text-[#013C61] text-[36px] font-bold">Josh Bakery Ventures</h1>
    <h1 class="text-[#013C61] text-[22px]">62, Bode Thomas, Surulere, Lagos</h1>
  </div>
  <div class="flex justify-between">
    <div class="flex space-x-4 items-center mt-10">
      <div
        class="flex items-center justify-between p-2 border border-gray-300 rounded-sm bg-white cursor-pointer w-[146px] h-[34px]">
        <span class="text-[#6A7E8A] text-[14px] font-medium">Change Status</span>
        <div class="flex flex-col items-center text-gray-500">
          <span class="-mb-1 text-[10px]">▲</span>
          <span class="text-[10px]">▼</span>
        </div>
      </div>
      <button
        class="bg-[#2BDA53] text-white rounded-sm w-[118px] text-[14px] w-[118px] h-[34px] items-center">Change</button>
      <div class="flex relative">
        <input placeholder="Enter staff name here…"
          class="border border-[#6A7E8A66] rounded-sm w-[332px] h-[34px] p-2 bg-white"></input>
        <img src="/assets/images/search.svg" alt="search"
          class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 cursor-pointer"></img>
      </div>
    </div>
    <div class="flex space-x-3 items-center">
      <h1 class="text-[#013C61] text-[14px] border border-[#013C611A] w-[21px] h-[21px] text-center font-bold">1</h1>
      <h1 class="text-[#013C61] text-[14px] font-bold">of</h1>
      <h1 class="text-[#013C61] text-[14px] font-bold">2</h1>
      <img src="/assets/images/Group 16.png" alt="nav" class="w-[42px] h-[18px]"></img>
    </div>
  </div>
  <table class="w-[1240px] text-left border-separate border-spacing-y-4">
    <thead>
      <tr class="text-[#013C61] text-[14px]">
        <th class="pl-6">
          <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
        </th>
        <th>FIRST NAME</th>
        <th>LAST NAME</th>
        <th>EMAIL</th>
        <th>PHONE</th>
        <th>ROLE</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <tr class="text-[#6A7E8A] text-[16px] bg-white h-[54px] shadow-sm">
        <td class="pl-6">
          <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
        </td>
        <td>Joshua</td>
        <td>Bakare</td>
        <td>josh.bakery@gmail.com</td>
        <td>+2348012345678</td>
        <td>Admin</td>
        <td class="pl-4">
          <img @click="openModal('delete')" src="/assets/images/trash-2.png" alt="delete"></img>
        </td>
      </tr>
      <tr class="text-[#6A7E8A] text-[16px] bg-white h-[54px] shadow-sm">
        <td class="pl-6">
          <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
        </td>
        <td>Jane</td>
        <td>Clement</td>
        <td>josh.bakery@gmail.com</td>
        <td>+2348012345678</td>
        <td>Staff</td>
        <td class="pl-4">
          <img src="/assets/images/trash-2.png" alt="delete"></img>
        </td>
      </tr>
      <tr class="text-[#6A7E8A] text-[16px] bg-white h-[54px] shadow-sm">
        <td class="pl-6">
          <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
        </td>
        <td>Hannah</td>
        <td>Johnson</td>
        <td>josh.bakery@gmail.com</td>
        <td>+2348012345678</td>
        <td>Staff</td>
        <td class="pl-4">
          <img src="/assets/images/trash-2.png" alt="delete"></img>
        </td>
      </tr>
      <tr class="text-[#6A7E8A] text-[16px] bg-white h-[54px] shadow-sm">
        <td class="pl-6">
          <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
        </td>
        <td>John</td>
        <td>Ngoka</td>
        <td>josh.bakery@gmail.com</td>
        <td>+2348012345678</td>
        <td>Staff</td>
        <td class="pl-4">
          <img src="/assets/images/trash-2.png" alt="delete"></img>
        </td>
      </tr>
      <tr class="text-[#6A7E8A] text-[16px] bg-white h-[54px] shadow-sm">
        <td class="pl-6">
          <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
        </td>
        <td>Omotayo</td>
        <td>Adeleke</td>
        <td>josh.bakery@gmail.com</td>
        <td>+2348012345678</td>
        <td>Staff</td>
        <td class="pl-4">
          <img src="/assets/images/trash-2.png" alt="delete"></img>
        </td>
      </tr>
      <tr class="text-[#6A7E8A] text-[16px] bg-white h-[54px] shadow-sm">
        <td class="pl-6">
          <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
        </td>
        <td>Gloria</td>
        <td>Amadi</td>
        <td>josh.bakery@gmail.com</td>
        <td>+2348012345678</td>
        <td>Staff</td>
        <td class="pl-4">
          <img src="/assets/images/trash-2.png" alt="delete"></img>
        </td>
      </tr>
    </tbody>
  </table>

  <Modal :show="showModal" @close="closeModal">
    <template #header>
      <h1 v-if="currentModal === 'addNew'" class="pr-5 text-[#013C61] text-[28px] font-bold">
        Add a new member of your team
      </h1>
      <h1 v-else-if="currentModal === 'delete'" class="pl-25 text-[#013C61] text-[28px] font-bold">Delete Employee</h1>
    </template>

    <template #body>
      <div v-if="currentModal === 'addNew'">
        <div class="space-y-4 mt-4">
          <input placeholder="Email" class="border-b  border-[#E6E7EB] text-[#6A7E8A] w-full p-2" />
          <input placeholder="Phone Number" class="border-b  border-[#E6E7EB] text-[#6A7E8A] w-full p-2" />
          <input placeholder="Assign Role" class="border-b  border-[#E6E7EB] text-[#6A7E8A] w-full p-2" />
          <select class="border-b border-[#E6E7EB] text-gray-400 w-full p-2">
            <option>Admin</option>
            <option>Staff</option>
          </select>
        </div>
      </div>
      <h1 v-else-if="currentModal === 'delete'" class="text-center text-[#6A7E8A] text-[18px]">Are you sure you want to
        delete <br>Jane Clement?</h1>
    </template>

    <template #footer>
      <div v-if="currentModal === 'addNew'" class="flex justify-start pb-20">
        <button class="ml-60 mb-50 text-white text-[18px] w-[200px] h-[44px] bg-[#2BDA53]">Send Invite</button>
      </div>
      <div v-else-if="currentModal === 'delete'" class="flex justify-between space-x-8">
        <ButtonComponent label="No, Cancel" bgColor="white" textColor="#013C61" border="1px solid #013C61" />
        <ButtonComponent label="Yes, Delete" />
      </div>
    </template>
  </Modal>
</template>