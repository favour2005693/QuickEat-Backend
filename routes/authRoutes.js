import { CreateUser } from "../controllers/User.controller.js";

import express, { Router } from "express";


const route = express.Router();

route.post("/", CreateUser);


export default route