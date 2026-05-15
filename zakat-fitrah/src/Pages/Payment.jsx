import {
  useLocation,
  useNavigate
} from 'react-router-dom';

import { useState } from 'react';

import {
  collection,
  addDoc
} from 'firebase/firestore';

import { db } from '../services/firebase';

function Payment() {

  const location = useLocation();

  const navigate = useNavigate();

  const {
    name,
    wealth,
    zakatAmount
  } = location.state || {};

  const [paymentMethod]
    = useState('Midtrans');

  const handlePayment = async () => {

    try {

      const response = await fetch(
        'http://localhost:5000/create-transaction',
        {

          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({

            name,

            wealth,

            zakatAmount

          })

        }
      );

      const data = await response.json();

      window.snap.pay(data.token, {

        onSuccess: async function(result) {

          const docRef = await addDoc(
            collection(db, 'muzakki'),
            {

              name,

              wealth: Number(wealth),

              zakatAmount,

              paymentMethod,

              status: 'Paid',

              transactionResult: result,

              createdAt: new Date()

            }
          );

          navigate('/invoice', {

            state: {

              invoiceId: docRef.id,

              name,

              wealth,

              zakatAmount,

              paymentMethod

            }

          });

        },

        onPending: function(result) {

          console.log(result);

          alert('Payment Pending');

        },

        onError: function(result) {

          console.log(result);

          alert('Payment Failed');

        },

        onClose: function() {

          alert(
            'Payment popup closed'
          );

        }

      });

    } catch (error) {

      console.error(error);

      alert('Something went wrong');

    }

  };

  return (

    <div className="container mt-5">

      <div
        className="card p-5 shadow mx-auto"
        style={{ maxWidth: '600px' }}
      >

        <h1 className="mb-4 text-center">

          Payment

        </h1>

        <p>

          <strong>Name:</strong>

          {name}

        </p>

        <p>

          <strong>Total Wealth:</strong>

          Rp {Number(wealth).toLocaleString()}

        </p>

        <p>

          <strong>Zakat Amount:</strong>

          Rp {zakatAmount?.toLocaleString()}

        </p>

        <button
          className="btn btn-success w-100"
          onClick={handlePayment}
        >

          Pay with Midtrans

        </button>

      </div>

    </div>

  );

}

export default Payment;