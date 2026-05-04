import { Router, type IRouter } from "express";
import healthRouter from "./health";
import dashboardRouter from "./dashboard";
import coursesRouter from "./courses";
import lessonsRouter from "./lessons";
import studentsRouter from "./students";
import paymentsRouter from "./payments";
import settingsRouter from "./settings";
import instructorsRouter from "./instructors";
import authRouter from "./auth";
import adminRouter from "./admin";
import quizzesRouter from "./quizzes";
import enrollmentsRouter from "./enrollments";
import categoriesRouter from "./categories";
import academyProfileRouter from "./academy-profile";
import certificatesRouter from "./certificates";
import couponsRouter from "./coupons";
import adminAuthRouter from "./admin-auth";
import instructorAuthRouter from "./instructor-auth";


const router: IRouter = Router();

router.use(healthRouter);
router.use("/instructor-auth", instructorAuthRouter);
router.use("/auth", authRouter);
router.use("/admin-auth", adminAuthRouter);
router.use("/admin", adminRouter);
router.use("/dashboard", dashboardRouter);
router.use("/instructors", instructorsRouter);
router.use("/courses", coursesRouter);
router.use("/modules", lessonsRouter);
router.use("/lessons", lessonsRouter);
router.use("/students", studentsRouter);
router.use("/payments", paymentsRouter);
router.use("/settings", settingsRouter);
router.use("/quizzes", quizzesRouter);
router.use("/enrollments", enrollmentsRouter);
router.use("/categories", categoriesRouter);
router.use("/academy-profile", academyProfileRouter);
router.use("/certificates", certificatesRouter);
router.use("/coupons", couponsRouter);

export default router;
