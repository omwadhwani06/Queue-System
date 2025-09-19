const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const tokenRoutes = require("./routes/tokenRoutes");
app.use("/api/tokens", tokenRoutes);

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
