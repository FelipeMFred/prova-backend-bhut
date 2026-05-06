const mongoose = require("mongoose");

const LogSchema = new mongoose.Schema({
  car_id: Number,
  data_hora_criacao: Date,
  data_hora_processamento: Date
});

module.exports = mongoose.model("Log", LogSchema);