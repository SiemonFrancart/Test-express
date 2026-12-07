const express = require("express");
const app = express();
const port = 3000;
const cors = require("cors");
const DEMO_VAR = process.env.DEMO_VAR;

app.use(cors());

app.get("/", (req, res) => {
  res.send([{ Fruit: "appel" }, { Fruit: "mango" }]);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
