const axios = require('axios');
const { sendToQueue } = require("../services/queueProducer");

const API_URL = "http://api-test.bhut.com.br:3000/api";

// Configuração da autenticação que ele te passou
const authConfig = {
    auth: {
        username: 'felipe.moreira',
        password: '9763bb74-7b30-4dd5-972f-16d096425a8e'
    }
};

exports.getCars = async (req, res) => {
    try {
        // Agora passamos o authConfig como segundo parâmetro no GET
        const response = await axios.get(`${API_URL}/v1/carro`, authConfig);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar: " + error.message });
    }
};

exports.createCar = async (req, res) => {
    try {
        // No POST, a autenticação vai como TERCEIRO parâmetro (o segundo é o corpo/req.body)
        const response = await axios.post(`${API_URL}/v1/carro`, req.body, authConfig);

        await sendToQueue({
            car_id: response.data.id,
            data_hora_criacao: new Date()
        });

        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: "Erro ao criar: " + error.message });
    }
};