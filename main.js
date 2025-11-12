import app from "./src/server.js";
import { connectDB } from "./src/config/db.js";
import cookieParser from "cookie-parser";

app.use(cookieParser())
const bootstrap = async () => {
  try {
    await connectDB();

    app.listen(8080, () => {
      console.log("Server is listening on port 8080");
    });
  } catch (e) {
    console.error(e);
    throw new Error(e);
  }
};

bootstrap();
