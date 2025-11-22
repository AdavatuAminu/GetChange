import { createRouter, createWebHistory } from "vue-router";
import Layout from "@/components/Registeration/Layout.vue";
import SignUp from "@/components/Registeration/SignUp.vue";
import SignUpII from "@/components/Registeration/SignUpII.vue";
import Complete from "@/components/Registeration/Complete.vue";
import SignIn from "@/components/Authentication/SignIn.vue";
import ForgotPassword from "@/components/Authentication/ForgotPassword.vue";
import Dashboard from "@/components/Dashboard/Dashboard.vue";
import Employee from "@/components/Dashboard/Employee.vue";
import Cards from "@/components/Dashboard/Cards.vue";
import DashboardHome from "@/components/Dashboard/DashboardHome.vue";
import Wallet from "@/components/Dashboard/Wallet.vue"
import Settings from "@/components/Dashboard/Settings.vue"

import Profile from "@/components/Dashboard/Settings/Profile.vue";
import Password from "@/components/Dashboard/Settings/Password.vue";
import StoreInfo from "@/components/Dashboard/Settings/StoreInfo.vue";
import Billing from "@/components/Dashboard/Settings/Billing.vue";
import InvoiceHistory from "@/components/Dashboard/Settings/InvoiceHistory.vue";


const routes = [
  {
    path: "/",
    redirect: "/signup",
  },

  {
    path: "/",
    component: Layout,
    meta: { requiresAuth: false },
    children: [
      { path: "signup", name: "SignUp", component: SignUp },
      { path: "signup/stepII", name: "SignUpII", component: SignUpII },
      { path: "signup/stepIII", name: "Complete", component: Complete },
      { path: "signin", name: "SignIn", component: SignIn },
      { path: "forgotPassword", name: "ForgotPassword", component: ForgotPassword },
    ],
  },
  {
    path: "/dashboard",
    component: Dashboard,
    meta: { requiresAuth: true },
    children: [
      { path: "", name: "DashboardHome", component: DashboardHome },
      { path: "employee", name: "Employee", component: Employee },
      { path: "cards", name: "Cards", component: Cards },
      { path: "wallet", name: "Wallet", component: Wallet },

      {
        path: "settings",
        component: Settings,
        name: "Settings",
        children: [
          { path: "profile", name: "Profile", component: Profile },
          { path: "password", name: "Password", component: Password },
          { path: "store-info", name: "StoreInfo", component: StoreInfo },
          { path: "billing", name: "Billing", component: Billing },
          { path: "invoice-history", name: "InvoiceHistory", component: InvoiceHistory },
        ],
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/signup",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const isAuthenticated = localStorage.getItem("authToken");

  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: "SignIn" });
  } else if (!to.meta.requiresAuth && isAuthenticated && to.name !== "DashboardHome") {
    next({ name: "DashboardHome" });
  } else {
    next();
  }
});

export default router;
