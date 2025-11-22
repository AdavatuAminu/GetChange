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
    cardDetails() {
      return {
        cardNumber: this.cardNumber,
        expiryDate: this.expiryDate,
        cvv: this.cvv,
      };
    },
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
  <div class="flex items-center justify-between">
    <h1 class="p-6 text-[26px] text-[#013C61] font-bold">Debit Cards</h1>
    <ButtonComponent 
      label="Add New" 
      @click="openModal('addDebit')"
      class="bg-[#2BDA53] w-[200px] h-[44px] text-white rounded-sm"
    />
  </div>

  <div class="p-6 w-[410px] h-[254px] bg-white rounded-sm align-center">
    <div class="flex align-center justify-between">
      <div class="flex space-x-8 align-center">
        <h1 class="text-[#013C61] text-[18px]">****</h1>
        <h1 class="text-[#013C61] text-[18px]">****</h1>
        <h1 class="text-[#013C61] text-[18px]">****</h1>
        <h1 class="text-[#013C61] text-[18px]">3745</h1>
      </div>
      <img src="/assets/images/trash-2.png" class="w-[16px] h-[18px]" />
    </div>

    <div class="flex mt-35">
      <div>
        <div class="flex space-x-25 w-[310px]">
          <h1 class="text-[12px] text-[#013C61]">Card Holder</h1>
          <h1 class="text-[12px] text-[#013C61]">Exp. Date</h1>
        </div>
        <div class="flex space-x-18 w-[310px]">
          <h1 class="text-[14px] font-bold text-[#013C61]">Joshua Bakare</h1>
          <h1 class="text-[14px] font-bold text-[#013C61]">03/22</h1>
        </div>
      </div>
      <img src="/assets/images/Mastercard-logo.png" class="w-[55px] h-[43.1px]" />
    </div>
  </div>
  <Modal :show="showModal" @close="closeModal">
    <template #header>
      <h1 
        v-if="currentModal === 'addDebit'" 
        class="pr-5 text-[#013C61] text-[28px] font-bold text-center"
      >
        Add a debit card
      </h1>
      <div v-if="currentModal === 'confirmCard'">
        <h2 class="text-center text-[#013C61] text-[22px] font-bold mt-20">
          Card Added Successfully!
        </h2>
      </div>
    </template>

    <template #body>
      <div v-if="currentModal === 'addDebit'">
        <div class="space-y-4 mt-4">
          <input placeholder="Card Number" v-model="cardNumber" class="border-b border-[#E6E7EB] text-[#6A7E8A] w-full p-2" />
          <input placeholder="Expiry Date (MM/YY)" v-model="expiryDate" class="border-b border-[#E6E7EB] text-[#6A7E8A] w-full p-2" />
          <input placeholder="CVV" v-model="cvv" class="border-b border-[#E6E7EB] text-[#6A7E8A] w-full p-2" />
        </div>
      </div>
      <div v-if="currentModal === 'confirmCard'" class="flex items-center justify-center py-4">
          <img src="/assets/images/Verify Icon.png" alt="verify">
      </div>
    </template>

    <template #footer>
      <div v-if="currentModal === 'addDebit'" class="flex justify-start">
        <ButtonComponent 
          label="Add Card"
          class="ml-60 text-white text-[18px] w-[200px] h-[44px] bg-[#2BDA53]"
          @click="handleAddCard"
        />
      </div>

      <div v-if="currentModal === 'confirmCard'"></div>
    </template>
  </Modal>
</template>
