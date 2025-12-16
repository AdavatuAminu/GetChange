
<script>
export default {
  data() {
    return {
      showModal: false,
      currentModal: '',
      employees: [
        { firstName: 'Joshua', lastName: 'Bakare', email: 'josh.bakery@gmail.com', phone: '+2348012345678', role: 'Admin' },
        { firstName: 'Jane', lastName: 'Clement', email: 'josh.bakery@gmail.com', phone: '+2348012345678', role: 'Staff' },
        { firstName: 'Hannah', lastName: 'Johnson', email: 'josh.bakery@gmail.com', phone: '+2348012345678', role: 'Staff' },
        { firstName: 'John', lastName: 'Ngoka', email: 'josh.bakery@gmail.com', phone: '+2348012345678', role: 'Staff' },
        { firstName: 'Omotayo', lastName: 'Adeleke', email: 'josh.bakery@gmail.com', phone: '+2348012345678', role: 'Staff' },
        { firstName: 'Gloria', lastName: 'Amadi', email: 'josh.bakery@gmail.com', phone: '+2348012345678', role: 'Staff' },
      ],
    };
  },
  methods: {
    openModal(type) {
      this.currentModal = type;
      this.showModal = true;
    },
    closeModal() {
      this.showModal = false;
      this.currentModal = '';
    },
  },
};
</script>
<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <h1 class="text-[26px] font-bold text-[#013C61]">
        Employees
      </h1>
      <ButtonComponent label="Add New" @click="openModal('addNew')" />
    </div>

    <div class="flex flex-col md:flex-row md:items-center md:justify-between bg-white w-full p-5 rounded-lg shadow-sm gap-2">
      <h1 class="text-[#013C61] text-lg sm:text-xl md:text-2xl lg:text-4xl font-bold">
        Josh Bakery Ventures
      </h1>
      <p class="text-[#013C61] text-sm sm:text-base md:text-lg">
        62, Bode Thomas, Surulere, Lagos
      </p>
    </div>

    <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mt-6 mb-8">
      <!-- Controls -->
      <div class="flex flex-col md:flex-row gap-3 w-full lg:w-auto">
        <!-- Status -->
        <div class="flex items-center justify-between px-3 border border-gray-300 rounded-sm bg-white cursor-pointer h-[34px] w-full md:w-[160px]">
          <span class="text-[#6A7E8A] text-sm font-medium">Change Status</span>
          <div class="flex flex-col text-[10px] text-gray-500">
            <span>-</span>
            <span>+</span>
          </div>
        </div>

        <!-- Button -->
        <button class="bg-[#2BDA53] text-white rounded-sm h-[34px] px-4 text-sm w-full md:w-auto">
          Change
        </button>

        <!-- Search -->
        <div class="relative flex-1 md:w-[280px]">
          <input placeholder="Enter staff name here…" class="w-full h-[34px] p-2 border border-[#6A7E8A66] rounded-sm bg-white" />
          <img src="/assets/images/search.svg" class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4" />
        </div>
      </div>

      <!-- Pagination -->
      <div class="flex items-center justify-center lg:justify-start gap-2 self-center lg:self-auto w-auto">
        <span class="text-[#013C61] text-sm font-bold border w-[21px] h-[21px] text-center">1</span>
        <span class="text-[#013C61] text-sm font-bold">of</span>
        <span class="text-[#013C61] text-sm font-bold">2</span>
        <img src="/assets/images/Group 16.png" class="w-[42px] h-[18px]" />
      </div>
    </div>

    <!-- Responsive Employee List: Cards on mobile, Table on larger screens -->
    <div class="rounded-lg overflow-hidden lg:block hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full text-left border-separate border-spacing-y-4">
          <thead>
            <tr class="text-[#013C61] text-xs sm:text-sm">
              <th class="pl-6">
                <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
              </th>
              <th class="px-2 sm:px-4">FIRST NAME</th>
              <th class="px-2 sm:px-4">LAST NAME</th>
              <th class="px-2 sm:px-4">EMAIL</th>
              <th class="px-2 sm:px-4">PHONE</th>
              <th class="px-2 sm:px-4">ROLE</th>
              <th class="px-2 sm:px-4"></th>
            </tr>
          </thead>
          <tbody>
            <tr class="text-[#6A7E8A] text-xs sm:text-sm bg-white h-[54px] shadow-sm">
              <td class="pl-6">
                <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
              </td>
              <td class="px-2 sm:px-4">Joshua</td>
              <td class="px-2 sm:px-4">Bakare</td>
              <td class="px-2 sm:px-4 break-all">josh.bakery@gmail.com</td>
              <td class="px-2 sm:px-4">+2348012345678</td>
              <td class="px-2 sm:px-4">Admin</td>
              <td class="pl-4">
                <img @click="openModal('delete')" src="/assets/images/trash-2.png" alt="delete" class="w-4 h-4 cursor-pointer" />
              </td>
            </tr>
            <tr class="text-[#6A7E8A] text-xs sm:text-sm bg-white h-[54px] shadow-sm">
              <td class="pl-6">
                <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
              </td>
              <td class="px-2 sm:px-4">Jane</td>
              <td class="px-2 sm:px-4">Clement</td>
              <td class="px-2 sm:px-4 break-all">josh.bakery@gmail.com</td>
              <td class="px-2 sm:px-4">+2348012345678</td>
              <td class="px-2 sm:px-4">Staff</td>
              <td class="pl-4">
                <img src="/assets/images/trash-2.png" alt="delete" class="w-4 h-4 cursor-pointer" />
              </td>
            </tr>
            <tr class="text-[#6A7E8A] text-xs sm:text-sm bg-white h-[54px] shadow-sm">
              <td class="pl-6">
                <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
              </td>
              <td class="px-2 sm:px-4">Hannah</td>
              <td class="px-2 sm:px-4">Johnson</td>
              <td class="px-2 sm:px-4 break-all">josh.bakery@gmail.com</td>
              <td class="px-2 sm:px-4">+2348012345678</td>
              <td class="px-2 sm:px-4">Staff</td>
              <td class="pl-4">
                <img src="/assets/images/trash-2.png" alt="delete" class="w-4 h-4 cursor-pointer" />
              </td>
            </tr>
            <tr class="text-[#6A7E8A] text-xs sm:text-sm bg-white h-[54px] shadow-sm">
              <td class="pl-6">
                <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
              </td>
              <td class="px-2 sm:px-4">John</td>
              <td class="px-2 sm:px-4">Ngoka</td>
              <td class="px-2 sm:px-4 break-all">josh.bakery@gmail.com</td>
              <td class="px-2 sm:px-4">+2348012345678</td>
              <td class="px-2 sm:px-4">Staff</td>
              <td class="pl-4">
                <img src="/assets/images/trash-2.png" alt="delete" class="w-4 h-4 cursor-pointer" />
              </td>
            </tr>
            <tr class="text-[#6A7E8A] text-xs sm:text-sm bg-white h-[54px] shadow-sm">
              <td class="pl-6">
                <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
              </td>
              <td class="px-2 sm:px-4">Omotayo</td>
              <td class="px-2 sm:px-4">Adeleke</td>
              <td class="px-2 sm:px-4 break-all">josh.bakery@gmail.com</td>
              <td class="px-2 sm:px-4">+2348012345678</td>
              <td class="px-2 sm:px-4">Staff</td>
              <td class="pl-4">
                <img src="/assets/images/trash-2.png" alt="delete" class="w-4 h-4 cursor-pointer" />
              </td>
            </tr>
            <tr class="text-[#6A7E8A] text-xs sm:text-sm bg-white h-[54px] shadow-sm">
              <td class="pl-6">
                <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
              </td>
              <td class="px-2 sm:px-4">Gloria</td>
              <td class="px-2 sm:px-4">Amadi</td>
              <td class="px-2 sm:px-4 break-all">josh.bakery@gmail.com</td>
              <td class="px-2 sm:px-4">+2348012345678</td>
              <td class="px-2 sm:px-4">Staff</td>
              <td class="pl-4">
                <img src="/assets/images/trash-2.png" alt="delete" class="w-4 h-4 cursor-pointer" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Mobile Card Layout (hidden on lg+) -->
    <div class="lg:hidden space-y-4">
      <div v-for="(employee, index) in employees" :key="index" class="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div class="flex items-center justify-between mb-2">
          <div class="flex items-center gap-3">
            <div class="border border-[#6A7E8A66] w-[13px] h-[13px]"></div>
            <span class="text-[#6A7E8A] text-sm font-medium">{{ employee.firstName }} {{ employee.lastName }}</span>
          </div>
          <img @click="openModal('delete')" src="/assets/images/trash-2.png" alt="delete" class="w-4 h-4 cursor-pointer" />
        </div>
        <div class="space-y-1 text-xs text-[#6A7E8A]">
          <div class="flex justify-between">
            <span>Email:</span>
            <span class="break-all">{{ employee.email }}</span>
          </div>
          <div class="flex justify-between">
            <span>Phone:</span>
            <span>{{ employee.phone }}</span>
          </div>
          <div class="flex justify-between">
            <span>Role:</span>
            <span class="font-medium">{{ employee.role }}</span>
          </div>
        </div>
      </div>
    </div>

    <Modal :show="showModal" @close="closeModal">
      <template #header>
        <h1 v-if="currentModal === 'addNew'" class="pr-5 text-[#013C61] text-[28px] font-bold">
          Add a new member of your team
        </h1>
        <h1 v-else-if="currentModal === 'delete'" class="pr-5 text-[#013C61] text-[28px] font-bold">Delete Employee
        </h1>
      </template>

      <template #body>
        <div v-if="currentModal === 'addNew'">
          <div class="space-y-4 mt-4">
            <input placeholder="Email" class="border-b border-[#E6E7EB] text-[#6A7E8A] w-full p-2" />
            <input placeholder="Phone Number" class="border-b border-[#E6E7EB] text-[#6A7E8A] w-full p-2" />
            <input placeholder="Assign Role" class="border-b border-[#E6E7EB] text-[#6A7E8A] w-full p-2" />
            <select class="border-b border-[#E6E7EB] text-gray-400 w-full p-2">
              <option>Admin</option>
              <option>Staff</option>
            </select>
          </div>
        </div>
        <h1 v-else-if="currentModal === 'delete'" class="text-center text-[#6A7E8A] text-[18px]">Are you sure you want
          to
          delete <br>Jane Clement?</h1>
      </template>

      <template #footer>
        <div v-if="currentModal === 'addNew'" class="flex justify-center pb-4">
          <button class="text-white text-[18px] w-full sm:w-[200px] h-[44px] bg-[#2BDA53]">Send Invite</button>
        </div>
        <div v-else-if="currentModal === 'delete'" class="flex flex-col sm:flex-row sm:justify-between sm:space-x-8 gap-2 sm:gap-0">
          <ButtonComponent label="No, Cancel" bgColor="white" textColor="#013C61" border="1px solid #013C61" />
          <ButtonComponent label="Yes, Delete" />
        </div>
      </template>
    </Modal>
  </div>
</template>
