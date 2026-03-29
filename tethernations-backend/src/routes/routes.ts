import { Router } from "express";
import { authenticate } from "../middleware/aunthenticate";
import { ServerController } from "../controllers/controller";
const router = Router();

router.get("/servercheck", ServerController.servercheck);
router.post("/signUp", ServerController.signup);
router.post("/logIn", ServerController.logIn);
router.post("/authenticate", authenticate, ServerController.authenticateUser);
router.post("/userProfile", authenticate, ServerController.authenticateUser);

export default router;
