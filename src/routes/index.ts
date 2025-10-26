import { Router } from "express";
import authRoutes from "./auth.routes";
import childrenRoutes from "./children.routes";
import gestantesRoutes from "./gestantes.routes";
import gestanteMeasurementsRoutes from "./gestante-measurements.routes";
import growthRoutes from "./growth.routes";
import vaccinesRoutes from "./vaccines.routes";
import prescriptionsRoutes from "./prescriptions.routes";
import recommendationsRoutes from "./recommendations.routes";
import remindersRoutes from "./reminders.routes";
import healthUnitsRoutes from "./health-units.routes";
import aiRoutes from "./ai.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/children", childrenRoutes);
router.use("/gestantes", gestantesRoutes);
router.use("/gestante-measurements", gestanteMeasurementsRoutes);
router.use("/growth", growthRoutes);
router.use("/vaccines", vaccinesRoutes);
router.use("/prescriptions", prescriptionsRoutes);
router.use("/recommendations", recommendationsRoutes);
router.use("/reminders", remindersRoutes);
router.use("/health-units", healthUnitsRoutes);
router.use("/ai", aiRoutes);

export default router;
