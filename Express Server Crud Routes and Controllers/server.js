import express from "express";
import userRouter from "./routes/users.route.js";

const app = express();
app.use(express.json());
const port = 3000;

app.use(userRouter);

app.listen(port, () => {
  console.log(`Server is up on Port : ${port}`);
});
