import { Router } from "express";
import authRoutes from './authRoutes.js';
import doctorRoutes from './doctorRoutes.js';
import patientRoutes from './patientRoutes.js';
import roomRoutes from './roomRoutes.js';
import receptionistRoutes from './receptionistRoutes.js';
import appointmentRoutes from './appointmentRoutes.js';
import logRoutes from './logRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/doctors', doctorRoutes);
router.use('/patients', patientRoutes);
router.use('/rooms', roomRoutes);
router.use('/receptionists', receptionistRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/logs', logRoutes);

export default router 