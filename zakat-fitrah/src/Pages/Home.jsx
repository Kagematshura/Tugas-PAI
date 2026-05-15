import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  collection,
  addDoc
} from 'firebase/firestore';

import { db } from '../services/firebase';

function Home() {
  const navigate = useNavigate();

  const [name, setName] = useState('');

  const [wealth, setWealth] = useState('');

  const zakat =
    wealth
      ? Number(wealth) * 0.025
      : 0;

  // const saveData = async () => {

  //   try {

  //     await addDoc(
  //       collection(db, 'muzakki'),
  //       {

  //         name,

  //         wealth: Number(wealth),

  //         zakatAmount: zakat,

  //         createdAt: new Date()

  //       }
  //     );

  //     alert('Zakat Payment Saved');

  //     setName('');

  //     setWealth('');

  //   } catch (error) {

  //     console.error(error);

  //     alert('Failed to Save Data');

  //   }

  // };

  const proceedPayment = () => {

  navigate('/payment', {

    state: {

      name,

      wealth,

      zakatAmount: zakat

    }

  });

};

  return (

    <div className="container mt-5">

      <div
        className="card shadow p-5 mx-auto"
        style={{
          maxWidth: '600px',
          borderRadius: '20px'
        }}
      >

        <h1 className="text-center mb-3">

          Zakat Maal Calculator

        </h1>

        <p className="text-center text-muted mb-4">

          Calculate and pay your zakat maal easily.

        </p>

        <input
          type="text"
          placeholder="Your Name"
          className="form-control mb-3"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Total Wealth (Rp)"
          className="form-control mb-4"
          value={wealth}
          onChange={(e) =>
            setWealth(e.target.value)
          }
        />

        <div
          className="alert alert-success text-center"
        >

          <h5>
            Calculated Zakat (2.5%)
          </h5>

          <h2>
            Rp {zakat.toLocaleString()}
          </h2>

        </div>

        <button
          className="btn btn-success w-100 py-2"
          onClick={proceedPayment}
        >

          Pay Zakat

        </button>

      </div>

    </div>

  );

}

export default Home;