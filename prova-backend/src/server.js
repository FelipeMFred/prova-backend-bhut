const express = require("express");
const mongoose = require("mongoose");
const routes = require("./routes/routes");

const app = express();

app.use(express.json());

mongoose.connect("mongodb://localhost:27017/carlogs")
  .then(() => console.log("Mongo conectado"))
  .catch((err) => console.log(err));

app.use("/api", routes);

app.listen(3001, () => {
  console.log("Servidor rodando na porta 3001");
});