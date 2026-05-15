require('dotenv').config();

const express = require('express');
const cors = require('cors');
const midtransClient = require('midtrans-client');

const app = express();

app.use(cors());

app.use(express.json());

const snap = new midtransClient.Snap({

  isProduction: false,

  serverKey: process.env.MIDTRANS_SERVER_KEY,

  clientKey: process.env.MIDTRANS_CLIENT_KEY

});

app.get('/', (req, res) => {

  res.send('Backend Running');

});

app.post('/create-transaction', async (req, res) => {

  try {

const {
      name,
      wealth,
      zakatAmount
    } = req.body;

const parameter = {

    transaction_details: {

        order_id:
        'ZAKAT-' + Date.now(),

        gross_amount:
        Math.round(zakatAmount)

        },

    customer_details: {

        first_name: name

        }   
};

    const transaction =
      await snap.createTransaction(parameter);

    res.json({
      token: transaction.token
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: 'Failed to create transaction'
    });

  }

});

app.listen(5000, () => {

  console.log(
    'Server running on port 5000'
  );

});