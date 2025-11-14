import { Router } from "express";
import { createUser ,getUsers ,getUserById ,deleteUser ,updateUser , statusUpdate } from "../controller/user.controller";

const router = Router();

router.post("/", createUser);
router.get("/all",  getUsers);
router.get("/:id", getUserById );
router.delete("/:id", deleteUser );
router.put("/:id", updateUser );
router.patch("/status/:id", statusUpdate );

export default router;
