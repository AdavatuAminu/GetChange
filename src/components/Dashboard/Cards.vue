<script>
import Modal from "@/components/Modal.vue";
import ButtonComponent from "@/components/ButtonComponent.vue";

export default {
  name: "Cards",
  components: { Modal, ButtonComponent },

  data() {
    return {
      showModal: false,
      currentModal: "",
      cardNumber: "5678324556678765",
      expiryDate: "12/25",
      cvv: "234",
    };
  },

  computed: {
    isCardComplete() {
      return (
        this.cardNumber &&
        this.expiryDate &&
        this.cvv &&
        this.cardNumber.length >= 16 &&
        this.cvv.length >= 3
      );
    },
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
    handleAddCard() {
      if (this.isCardComplete) {
        this.openModal("confirmCard");
      } else {
        alert("Please fill in all card details correctly.");
      }
    },
  },
};
</script>

<template>
  <!-- PAGE WRAPPER -->
  <div class="max-w-5xl mx-auto px-4 sm:px-6 py-6">

    <!-- HEADER -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <h1 class="text-[26px] text-[#013C61] font-bold">
        Debit Cards
      </h1>
      <ButtonComponent
        label="Add New"
        @click="openModal('addDebit')"
        class="w-full sm:w-[200px] h-[44px] text-white rounded-sm bg-[#2BDA53]"
      />
    </div>

    <!-- CARD -->
    <div class="w-full max-w-sm mx-auto bg-white rounded-sm shadow-sm p-5">

      <!-- CARD NUMBER + DELETE -->
      <div class="flex items-center justify-between mb-6">
        <div class="flex gap-3 text-[#013C61] text-[16px]">
          <span>****</span>
          <span>****</span>
          <span>****</span>
          <span>3745</span>
        </div>

        <img
          src="/assets/images/trash-2.png"
          class="w-4 h-4 cursor-pointer"
          @click="openModal('delete')"
        />
      </div>

      <!-- CARD DETAILS -->
      <div class="flex items-center justify-between">
        <div>
          <div class="flex gap-6 text-[12px] text-[#013C61] mb-1">
            <span>Card Holder</span>
            <span>Exp. Date</span>
          </div>

          <div class="flex gap-6 text-[14px] font-bold text-[#013C61]">
            <span>Joshua Bakare</span>
            <span>03/22</span>
          </div>
        </div>

        <img
          src="/assets/images/Mastercard-logo.png"
          class="w-[55px] h-[43px]"
        />
      </div>
    </div>

    <!-- MODAL -->
    <Modal :show="showModal" @close="closeModal">

      <!-- MODAL HEADER -->
      <template #header>
        <h1
          v-if="currentModal === 'addDebit'"
          class="text-[#013C61] text-[26px] font-bold text-center"
        >
          Add a debit card
        </h1>

        <h2
          v-else-if="currentModal === 'confirmCard'"
          class="text-[#013C61] text-[22px] font-bold text-center mt-10"
        >
          Card Added Successfully!
        </h2>
      </template>

      <!-- MODAL BODY -->
      <template #body>
        <div v-if="currentModal === 'addDebit'" class="space-y-4 mt-4">
          <input
            v-model="cardNumber"
            placeholder="Card Number"
            class="w-full border-b border-[#E6E7EB] p-2 text-[#6A7E8A]"
          />
          <input
            v-model="expiryDate"
            placeholder="Expiry Date (MM/YY)"
            class="w-full border-b border-[#E6E7EB] p-2 text-[#6A7E8A]"
          />
          <input
            v-model="cvv"
            placeholder="CVV"
            class="w-full border-b border-[#E6E7EB] p-2 text-[#6A7E8A]"
          />
        </div>

        <div
          v-else-if="currentModal === 'confirmCard'"
          class="flex justify-center py-6"
        >
          <img src="/assets/images/Verify Icon.png" alt="verify" />
        </div>
      </template>

      <!-- MODAL FOOTER -->
      <template #footer>
        <div v-if="currentModal === 'addDebit'" class="flex justify-center">
          <ButtonComponent
            label="Add Card"
            class="w-[200px] h-[44px] bg-[#2BDA53] text-white text-[16px]"
            @click="handleAddCard"
          />
        </div>
      </template>

    </Modal>
  </div>
</template>
