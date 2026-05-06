backend-test/
│
├── src/
│   ├── config/
│   │   ├── db.js
│   │   └── rabbitmq.js
│   │
│   ├── controllers/
│   │   ├── carController.js
│   │   └── logController.js
│   │
│   ├── models/
│   │   └── Log.js
│   │
│   ├── routes/
│   │   └── routes.js
│   │
│   ├── services/
│   │   ├── externalApiService.js
│   │   ├── queueProducer.js
│   │   ├── queueConsumer.js
│   │   └── webhookService.js
│   │
│   ├── app.js
│   └── server.js
│
├── package.json
├── docker-compose.yml
└── README.md