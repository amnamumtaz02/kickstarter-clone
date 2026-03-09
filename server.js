const express = require("express");
const app = express();

const visitorRoutes = require("./routes/visitor");
const creatorRoutes = require("./routes/creator");
const investorRoutes = require("./routes/investor");

app.use(express.json());

app.use("/visitor", visitorRoutes);
app.use("/creator", creatorRoutes);
app.use("/investor", investorRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});