import expres from "express"
import { createOrder, verifyPayment } from "../controller/payment.controller.js";
import { isAuth } from "../middleware/isAuth.js";

const route=expres.Router();
route.post("/createOrder",isAuth,createOrder);
route.post("/verify",isAuth,verifyPayment);

export default route