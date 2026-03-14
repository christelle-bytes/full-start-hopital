import AdminLayout from "@/layouts/AdminLayout.vue";
import DoctorLayout from "@/layouts/DoctorLayout.vue";
import ReceptionLayout from "@/layouts/ReceptionLayout.vue";
import AdminDoctor from "@/views/admin/AdminDoctor.vue";
import AdminLog from "@/views/admin/AdminLog.vue";
import AppointmentsAdmin from "@/views/admin/AppointmentsAdmin.vue";
import DashboardAdmin from "@/views/admin/DashboardAdmin.vue";
import PatientsAdmin from "@/views/admin/PatientsAdmin.vue";
import ReceptionnistAdmin from "@/views/admin/ReceptionnistAdmin.vue";
import RoomsAdmin from "@/views/admin/RoomsAdmin.vue";
import Users from "@/views/admin/Users.vue";
import AppointmentsDoctor from "@/views/doctor/AppointmentsDoctor.vue";
import DashboardDoctor from "@/views/doctor/DashboardDoctor.vue";
import DoctorDetails from "@/views/doctor/DoctorDetails.vue";
import MyPatients from "@/views/doctor/MyPatients.vue";
import LoginView from "@/views/LoginView.vue";
import ApointmentsReception from "@/views/reception/ApointmentsReception.vue";
import DashboardReception from "@/views/reception/DashboardReception.vue";
import Patients from "@/views/reception/Patients.vue";
import RoomsReception from "@/views/reception/RoomsReception.vue";
import { createRouter, createWebHistory } from "vue-router";
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      redirect: "/login", // Redirige automatiquement l'utilisateur à l'ouverture
    },
    {
      path: "/login",
      name: "Login",
      component: LoginView,
      meta: { requiresAuth: false },
    },
    {
      path: "/admin",
      component: AdminLayout,
      meta: { requiresAuth: true, role: "admin" },
      children: [
        {
          path: "dashboard",
          name: "AdminDashboard",
          component: DashboardAdmin,
        },
        {
          path: "patients",
          name: "AdminPatients",
          component: PatientsAdmin,
        },
        {
          path: "doctors",
          name: "AdminDoctors",
          component: AdminDoctor,
        },
        {
          path: "rooms",
          name: "AdminRooms",
          component: RoomsAdmin,
        },
        {
          path: "appointments",
          name: "Adminappointments",
          component: AppointmentsAdmin,
        },
        {
          path: "users",
          name: "AdminUsers",
          component: Users,
        },
        {
          path: "receptionists",
          name: "AdminReception",
          component: ReceptionnistAdmin,
        },
        {
          path: "logs",
          name: "AdminLogs",
          component: AdminLog,
        },
      ],
    },

    {
      path: "/doctor",
      component: DoctorLayout,
      meta: { requiresAuth: true, role: "doctor" },
      children: [
        {
          path: "dashboard",
          name: "DoctorDashboard",
          component: DashboardDoctor,
        },
        {
          path: "my-patients",
          name: "MyPatients",
          component: MyPatients,
        },
        {
          path: "appointments",
          name: "MyAppointments",
          component: AppointmentsDoctor,
        },
        {
          path: "details-doctor",
          name: "DetailsDoctor",
          component: DoctorDetails,
        },
      ],
    },

    {
      path: "/reception",
      component: ReceptionLayout,
      meta: { requiresAuth: true, role: "receptionist" },
      children: [
        {
          path: "dashboard",
          name: "ReceptionDashboard",
          component: DashboardReception,
        },
        {
          path: "patients",
          name: "ReceptionPatients",
          component: Patients,
        },
        {
          path: "rooms",
          name: "ReceptionRooms",
          component: RoomsReception,
        },
        {
          path: "appointments",
          name: "ReceptionAppointments",
          component: ApointmentsReception,
        },
      ],
    },
  ],
});

router.beforeEach((to, from) => {
  const currentUser = JSON.parse(localStorage.getItem("hospital_user"));
  const isAuthenticated = !!currentUser;
  
  if (to.meta.requiresAuth && !isAuthenticated) {
    return { name: "Login" };
  }
  
  if (to.meta.role) {
    if (currentUser.role !== "admin" && currentUser.role !== to.meta.role) {
      return "/unauthorized";
    }
  }
  
  if (to.name === "Login" && isAuthenticated) {
    const roleRoutes = {
      admin: "AdminDashboard",
      doctor: "DoctorDashboard",
      receptionist: "ReceptionDashboard",
    };
    return { name: roleRoutes[currentUser.role] };
  }
});
export default router;
