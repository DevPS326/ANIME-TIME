import express from "express";
import cors from "cors";
import animeRoutes from "./routes/anime";
import episodeRoutes from "./routes/episode";
import proxyRoutes from "./routes/proxy";

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use("/api/v2/anime", animeRoutes);
app.use("/api/v2/episode", episodeRoutes);
app.use("/api/v2/proxy", proxyRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
