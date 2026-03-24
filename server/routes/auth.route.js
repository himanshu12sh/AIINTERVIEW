import expres from "express"
import { googleAuth, logOut } from "../controller/auth.controller.js";

const route=expres.Router();
route.post("/googleAuth",googleAuth)
route.get("/logout",logOut)

export default route