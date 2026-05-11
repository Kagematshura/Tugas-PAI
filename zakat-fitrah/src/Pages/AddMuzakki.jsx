import { useState } from 'react';

import { db } from '../services/firebase';

import {
  collection,
  addDoc
} from 'firebase/firestore';

function AddMuzakki() {

  const [name, setName] = useState('');
  const [familyCount, setFamilyCount] = useState('');
  const [paymentType, setPaymentType] = useState('money');
  const [amount, setAmount] = useState('');
  const [paymentDate, setPaymentDate] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await addDoc(collection(db, 'muzakki'), {
        name,
        familyCount: Number(familyCount),
        paymentType,
        amount: Number(amount),
        paymentDate,
        createdAt: new Date()
      });

      alert('Data added successfully!');

      setName('');
      setFamilyCount('');
      setPaymentType('money');
      setAmount('');
      setPaymentDate('');

    } catch (error) {

      console.error(error);

      alert('Failed to add data');
    }
  };

  return (
    <div className="container mt-5">

      <div className="card p-4 shadow">

        <h2 className="mb-4">
          Add Muzakki
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Name"
            className="form-control mb-3"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Family Count"
            className="form-control mb-3"
            value={familyCount}
            onChange={(e) => setFamilyCount(e.target.value)}
            required
          />

          <select
            className="form-control mb-3"
            value={paymentType}
            onChange={(e) => setPaymentType(e.target.value)}
          >
            <option value="money">
              Money
            </option>

            <option value="rice">
              Rice
            </option>
          </select>

          <input
            type="number"
            placeholder="Amount"
            className="form-control mb-3"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          <input
            type="date"
            className="form-control mb-3"
            value={paymentDate}
            onChange={(e) => setPaymentDate(e.target.value)}
            required
          />

          <button className="btn btn-success w-100">
            Save Data
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddMuzakki;