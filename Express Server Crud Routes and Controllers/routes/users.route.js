import { Router } from "express";
// import users from "../resources/users.db.js";
import {
  allUser,
  soloUser,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/users.controllers.js";

const userRouter = Router();

userRouter.get("/users", allUser);

userRouter.get("/users/:id", soloUser);

userRouter.post("/create-user", createUser);

userRouter.put("/users/:id", updateUser);

userRouter.delete("/users/:id", deleteUser);

export default userRouter;
