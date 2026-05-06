async function sendToQueue(data) {
  console.log("Mensagem enviada para fila:", data);
}

module.exports = { sendToQueue };