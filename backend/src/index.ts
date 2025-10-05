import express from "express";
import { AppDataSource } from "./config/data-source";
import todoRoutes from "./routes/todoRoutes";
import cors from "cors";


const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());


// ✅ Register routes
app.use("/api/todos", todoRoutes);

AppDataSource.initialize()
  .then(() => {
    console.log("✅ Database connected successfully");

    app.listen(PORT, () => {
      console.log(`✅ Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => console.error("❌ Database connection error:", error));
