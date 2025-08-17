import express from "express";
import {check , login , register, logout} from "../controllers/auth.controllers.js"

const authRoutes = express.Router();

authRoutes.post("/register", register);

authRoutes.post("/login", login);

authRoutes.post("/logout", logout);


authRoutes.get("/check",check);

export default authRoutes;
