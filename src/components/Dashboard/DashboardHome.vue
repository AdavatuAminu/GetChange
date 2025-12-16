<script>
import Modal from "@/components/Modal.vue";
import ButtonComponent from "@/components/ButtonComponent.vue";

export default {
    name: "DashboardHome",
    components: { Modal, ButtonComponent },

    data() {
        return {
            showModal: false,
            currentModal: "",
            inputOne: "3",
            inputTwo: "4",
            inputThree: "5",
            inputFour: "6",
            inputFive: "",
        };
    },

    computed: {
        inputIsAdded() {
            return (
                this.inputOne.trim() !== "" &&
                this.inputTwo.trim() !== "" &&
                this.inputThree.trim() !== "" &&
                this.inputFour.trim() !== "" &&
                this.inputFive.trim() !== ""
            );
        },
    },

    watch: {
        inputIsAdded(newVal) {
            if (newVal) {
                this.goNext();
            }
        }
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

        goNext() {
            this.currentModal = "complete";
            this.showModal = true;
        }
    }

};
</script>

<template>
    <div class="flex flex-col lg:flex-row min-h-screen">

        <!-- LEFT SECTION -->
        <div class="flex-1 w-[240px] p-1 lg:p-8 space-y-6 overflow-x-auto">
            <!-- Store Wallet -->
            <div
                class="flex flex-col sm:flex-row sm:items-center justify-between bg-white rounded-sm p-4 h-auto sm:h-[66px] w-full">
                <h1 class="font-bold text-[#013C61] text-[16px] sm:text-[18px]">Store Wallet</h1>

                <div class="flex space-x-1 mt-2 sm:mt-0">
                    <p class="text-[20px] text-[#013C61] font-normal">₦</p>
                    <p class="text-[#013C61] text-[28px] sm:text-[34px] font-normal">2,500</p>
                </div>

                <ButtonComponent label="Top up wallet" @click="openModal('topup')" class="mt-3 sm:mt-0" />
            </div>

            <!-- Total Disbursed -->
            <div
                class="flex flex-col sm:flex-row sm:items-center justify-between bg-white rounded-sm p-4 h-auto sm:h-[66px] w-full">
                <h1 class="font-bold text-[#013C61] text-[16px] sm:text-[18px]">Total Disbursed</h1>

                <div class="flex space-x-1 mt-2 sm:mt-0">
                    <p class="text-[20px] text-[#013C61] font-normal">₦</p>
                    <p class="text-[#013C61] text-[28px] sm:text-[34px] font-normal">12,000</p>
                </div>

                <ButtonComponent label="View History" bgColor="white" textColor="#013C61" border="1px solid #013C61"
                    class="mt-3 sm:mt-0" />
            </div>

            <!-- Recent Activities -->
            <div class="w-full">
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                    <h2 class="text-[#013C61] text-[18px] font-bold mb-2">Recent Activities</h2>

                    <div class="flex space-x-3 items-center">
                        <h1
                            class="text-[#013C61] text-[14px] border border-[#013C611A] w-[21px] h-[21px] text-center font-bold">
                            1
                        </h1>
                        <h1 class="text-[#013C61] text-[14px] font-bold">of</h1>
                        <h1 class="text-[#013C61] text-[14px] font-bold">2</h1>
                        <img src="/assets/images/Group 16.png" alt="nav" class="w-[42px] h-[18px]" />
                    </div>
                </div>

                <!-- TABLE (SCROLLABLE ON MOBILE) -->
                <div class="overflow-x-auto w-full">
                    <table class="min-w-[700px] sm:w-full text-left border-separate border-spacing-y-4">
                        <thead>
                            <tr class="text-[#013C61] text-[14px]">
                                <th>#</th>
                                <th>Description</th>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Staff</th>
                                <th>Amount</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr class="text-[#6A7E8A] text-[16px] bg-white h-[54px] shadow-sm">
                                <td class="pl-6">1</td>
                                <td>Wallet top up</td>
                                <td>06 Aug, 2019</td>
                                <td>12:24PM</td>
                                <td>Admin</td>
                                <td>NGN2000.00</td>
                            </tr>

                            <tr class="text-[#6A7E8A] text-[16px] bg-white h-[54px] shadow-sm">
                                <td class="pl-6">2</td>
                                <td>Top for 081359491**</td>
                                <td>06 Aug, 2019</td>
                                <td>10:44AM</td>
                                <td>Jane</td>
                                <td>NGN55.00</td>
                            </tr>

                            <tr class="text-[#6A7E8A] text-[16px] bg-white h-[54px] shadow-sm">
                                <td class="pl-6">3</td>
                                <td>Top for 080234578**</td>
                                <td>06 Aug, 2019</td>
                                <td>09:14AM</td>
                                <td>Hannah</td>
                                <td>NGN400.00</td>
                            </tr>

                            <tr class="text-[#6A7E8A] text-[16px] bg-white h-[54px] shadow-sm">
                                <td class="pl-6">4</td>
                                <td>IOU for 081478491**</td>
                                <td>05 Aug, 2019</td>
                                <td>01:30PM</td>
                                <td>John</td>
                                <td>BRM***K</td>
                            </tr>

                            <tr class="text-[#6A7E8A] text-[16px] bg-white h-[54px] shadow-sm">
                                <td class="pl-6">5</td>
                                <td>IOU for 081359491**</td>
                                <td>05 Aug, 2019</td>
                                <td>11:24AM</td>
                                <td>Admin</td>
                                <td>SAM***G</td>
                            </tr>

                            <tr class="text-[#6A7E8A] text-[16px] bg-white h-[54px] shadow-sm">
                                <td class="pl-6">6</td>
                                <td>Top for 081359491**</td>
                                <td>04 Aug, 2019</td>
                                <td>12:45PM</td>
                                <td>Jane</td>
                                <td>NGN105.00</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- RIGHT SIDEBAR -->
        <div class="bg-white w-full lg:w-[295px] h-auto lg:h-screen mt-6 lg:mt-0">
            <div class="bg-[#013C61] w-full h-[320px] rounded-md p-7 space-y-10">
                <h1 class="text-white text-[14px]">GETCHANGE WIDGET</h1>

                <div class="flex space-x-3">
                    <h1 class="text-white text-[16px]">Amount</h1>
                    <div class="border-b text-white flex-grow"></div>
                </div>

                <div class="flex justify-center gap-8 text-sm">
                    <div class="flex items-center gap-2">
                        <div class="relative">
                            <div class="w-3 h-3 rounded-full border border-white/50"></div>
                            <div class="absolute inset-1 bg-[#2BDA53] rounded-full"></div>
                        </div>
                        <span class="text-white">Airtime</span>
                    </div>

                    <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full border border-white/50"></div>
                        <span class="text-white">IOU Voucher</span>
                    </div>
                </div>

                <h1 class="text-white text-[32px] sm:text-[40px]">08012345678</h1>
            </div>

            <!-- Keypad -->
            <div>
                <div class="flex justify-between bg-[#2BDA5333] h-[77px]">
                    <button class="text-[#013C61] text-[26px] pl-9">c</button>
                    <button class="text-[#013C61] text-[26px]"></button>
                    <button class="text-[#013C61] text-[26px]">></button>
                    <button class="pr-9">
                        <img src="/assets/images/delete.png" class="w-[19px] h-[14px]" />
                    </button>
                </div>

                <div class="flex justify-between">
                    <button class="text-[#013C61] text-[32px] pl-9">1</button>
                    <button class="text-[#013C61] text-[32px]">2</button>
                    <button class="text-[#013C61] text-[32px]">3</button>
                    <button class="text-[#013C61] text-[32px] bg-[#2BDA5333] w-[78px] h-[77px]">*</button>
                </div>

                <div class="flex justify-between">
                    <button class="text-[#013C61] text-[32px] pl-9">4</button>
                    <button class="text-[#013C61] text-[32px]">5</button>
                    <button class="text-[#013C61] text-[32px]">6</button>
                    <button class="text-[#013C61] text-[32px] bg-[#2BDA5333] w-[78px] h-[77px]">#</button>
                </div>

                <div class="flex justify-between">
                    <button class="text-[#013C61] text-[32px] pl-9">7</button>
                    <button class="text-[#013C61] text-[32px]">8</button>
                    <button class="text-[#013C61] text-[32px]">9</button>
                    <button class="text-[#013C61] text-[32px] bg-[#2BDA5333] w-[78px] h-[77px]">0</button>
                </div>
            </div>

            <div class="border-b mt-4"></div>

            <div class="flex flex-col items-center justify-center mb-6">
                <button @click="openModal('query')"
                    class="flex items-center justify-center border border-[#013C611A] rounded-md mt-5 text-[#013C61] text-[18px] font-bold w-[190px] h-[34px]">
                    Query
                </button>

                <button @click="openModal('generate')"
                    class="flex items-center justify-center bg-[#2BDA53] rounded-md mt-5 text-white text-[18px] font-bold w-[190px] h-[34px]">
                    Generate
                </button>
            </div>
        </div>

        <!-- MODAL (unchanged) -->
        <Modal :show="showModal" @close="closeModal">
            <template #header>
                <h1 v-if="currentModal === 'topup'" class="text-[#013C61] text-[30px] font-bold">
                    Top up your store wallet
                </h1>

                <h1 v-else-if="currentModal === 'query'"
                    class="shadow-lg text-white text-[40px] bg-[#2BDA53] w-full sm:w-[433px] h-[104px] rounded-sm flex mt-5 items-center justify-center">
                    08012345678
                </h1>

                <div v-else-if="currentModal === 'generate'">
                    <div class="flex space-x-3 items-center mb-10 sm:mb-20">
                        <img src="/assets/images/chevron-left.png" class="w-[8px] h-[16px]" />
                        <h1 class="text-[#2BDA53]">Back</h1>
                    </div>

                    <h1 class="text-[#013C61] text-[20px] sm:text-[25px] font-bold text-center">
                        Kindly enter customer unique IOU <br />
                        code to validate their voucher
                    </h1>
                </div>

                <div v-if="currentModal === 'complete'">
                    <h2 class="text-center text-[#013C61] text-[22px] font-bold mt-20">
                        IOU Voucher redeemed <br />successfully
                    </h2>
                </div>
            </template>

            <template #body>
                <!-- Topup content -->
                <div v-if="currentModal === 'topup'">
                    <h2 class="text-[16px] text-[#6A7E8A]">Enter Amount</h2>
                    <div class="border-b text-gray-300 w-full sm:w-[420px] mt-3"></div>

                    <h2 class="text-[16px] text-[#6A7E8A] mt-5">Card Number</h2>
                    <div class="border-b text-gray-300 w-full sm:w-[420px] mt-3"></div>

                    <div class="flex flex-col sm:flex-row sm:space-x-5 mt-5">
                        <div class="w-full sm:w-auto">
                            <h2 class="text-[16px] text-[#6A7E8A]">Expiry Date (MM/YY)</h2>
                            <div class="border-b text-gray-300 w-full sm:w-[200px] mt-3"></div>
                        </div>

                        <div class="w-full sm:w-auto mt-5 sm:mt-0">
                            <h2 class="text-[16px] text-[#6A7E8A]">CVV</h2>
                            <div class="border-b text-gray-300 w-full sm:w-[200px] mt-3"></div>
                        </div>
                    </div>
                </div>

                <!-- Query Table -->
                <div v-else-if="currentModal === 'query'" class="overflow-x-auto">
                    <table class="w-full min-w-[450px] text-left border-separate border-spacing-y-2">
                        <thead>
                            <tr class="text-[#013C61] text-[14px] font-semibold">
                                <th class="py-2 px-4">DESCRIPTION</th>
                                <th class="py-2 px-4">DATE</th>
                                <th class="py-2 px-4">STATUS</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr class="text-[#6A7E8A] text-[14px]">
                                <td class="py-2 px-4">NGN55 Airtime</td>
                                <td class="py-2 px-4">06 Aug, 2019</td>
                                <td class="p-1 text-center text-[#FC001F] bg-[#FC001F1A] rounded-sm">
                                    Redeemed as airtime
                                </td>
                            </tr>

                            <tr class="text-[#6A7E8A] text-[14px]">
                                <td class="py-2 px-4">SAM***G (NGN500)</td>
                                <td class="py-2 px-4">06 Aug, 2019</td>
                                <td class="p-1">
                                    <div
                                        class="flex items-center justify-between p-1 border border-gray-300 rounded-sm bg-white cursor-pointer">
                                        <span class="text-[#013C61] text-[14px] font-medium">Change Status</span>
                                        <div class="flex flex-col items-center text-gray-500">
                                            <span class="-mb-1 text-[10px]">▲</span>
                                            <span class="text-[10px]">▼</span>
                                        </div>
                                    </div>
                                </td>
                            </tr>

                            <tr class="text-[#6A7E8A] text-[14px]">
                                <td class="py-2 px-4">BRM***K (NGN100)</td>
                                <td class="py-2 px-4">06 Aug, 2019</td>
                                <td class="p-1 text-center text-[#FC001F] bg-[#FC001F1A] rounded-sm">
                                    Redeemed as voucher
                                </td>
                            </tr>

                            <tr class="text-[#6A7E8A] text-[14px]">
                                <td class="py-2 px-4">NGN70 Airtime</td>
                                <td class="py-2 px-4">06 Aug, 2019</td>
                                <td class="p-1 text-center text-[#FC001F] bg-[#FC001F1A] rounded-sm">
                                    Redeemed as airtime
                                </td>
                            </tr>

                            <tr class="text-[#6A7E8A] text-[14px]">
                                <td class="py-2 px-4">NGN30 Airtime</td>
                                <td class="py-2 px-4">06 Aug, 2019</td>
                                <td class="p-1 text-center text-[#FC001F] bg-[#FC001F1A] rounded-sm">
                                    Redeemed as airtime
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Generate Code -->
                <div v-else-if="currentModal === 'generate'">
                    <div class="flex flex-wrap gap-3 justify-center mt-5">
                        <input v-model="inputOne"
                            class="border border-[#6A7E8A80] w-[58px] h-[55px] rounded-sm text-center" />
                        <input v-model="inputTwo"
                            class="border border-[#6A7E8A80] w-[58px] h-[55px] rounded-sm text-center" />
                        <input v-model="inputThree"
                            class="border border-[#6A7E8A80] w-[58px] h-[55px] rounded-sm text-center" />
                        <input v-model="inputFour"
                            class="border border-[#6A7E8A80] w-[58px] h-[55px] rounded-sm text-center" />
                        <input v-model="inputFive"
                            class="border border-[#6A7E8A80] w-[58px] h-[55px] rounded-sm text-center" />
                    </div>
                </div>
            </template>

            <template #footer>
                <div v-if="currentModal === 'topup'" class="flex flex-col sm:flex-row justify-between w-full">
                    <div class="flex items-center space-x-3 mb-4 sm:mb-0">
                        <div class="relative flex items-center justify-center border border-gray-200 w-[13px] h-[13px]">
                            <div class="bg-[#2BDA53] w-[8px] h-[8px]"></div>
                        </div>
                        <h2 class="text-[16px] text-[#6A7E8A]">Use saved debit card</h2>
                    </div>

                    <button
                        class="bg-[#2BDA53] text-white rounded-md text-[18px] font-bold w-full sm:w-[190px] h-[34px]">
                        Credit Wallet
                    </button>
                </div>

                <div v-else-if="currentModal === 'generate'">
                    <h1 class="text-[14px] text-[#FC001F] text-center mt-3 sm:pl-9 sm:text-left">
                        Error: code not associated with customer’s phone number
                    </h1>
                </div>

                <div v-if="currentModal === 'complete'" class="flex items-center justify-center mt-10">
                    <img src="/assets/images/Verify Icon.png" alt="verify" />
                </div>
            </template>
        </Modal>
    </div>
</template>
