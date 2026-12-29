import express from "express";
const routerAdmin = express.Router();
import restaurantController from "./controllers/restaurant.controller";

routerAdmin.get("/", restaurantController.goHome);
routerAdmin
  .get("/login", restaurantController.getLogin)
  .post("/login/process", restaurantController.processLogin);

routerAdmin.get("/signup", restaurantController.getSignUp)
            .post("/signup/process", restaurantController.processSignup)

export default routerAdmin;
