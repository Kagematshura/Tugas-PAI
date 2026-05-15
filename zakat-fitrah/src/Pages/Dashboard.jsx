import { useEffect, useState } from 'react';

import {
  collection,
 getDocs
} from 'firebase/firestore';

import { db } from '../services/firebase';

function Dashboard() {

  const [data, setData] = useState([]);

  const [totalZakat, setTotalZakat]
    = useState(0);

  const [totalWealth, setTotalWealth]
    = useState(0);

  useEffect(() => {

    fetchData();

  }, []);

  const fetchData = async () => {

    try {

      const querySnapshot =
        await getDocs(
          collection(db, 'muzakki')
        );

      const result = [];

      let zakat = 0;

      let wealth = 0;

      querySnapshot.forEach((doc) => {

        const item = {

          id: doc.id,

          ...doc.data()

        };

        result.push(item);

        zakat += item.zakatAmount || 0;

        wealth += item.wealth || 0;

      });

      setData(result);

      setTotalZakat(zakat);

      setTotalWealth(wealth);

    } catch (error) {

      console.error(error);

    }

  };

  return (

    <div className="container mt-5">

      <h1 className="mb-4">
        Zakat Maal Dashboard
      </h1>

      <div className="row mb-4">

        <div className="col-md-4">

          <div className="card p-4 shadow">

            <h5>
              Total Muzakki
            </h5>

            <h2>
              {data.length}
            </h2>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card p-4 shadow">

            <h5>
              Total Wealth
            </h5>

            <h2>
              Rp {totalWealth.toLocaleString()}
            </h2>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card p-4 shadow">

            <h5>
              Total Zakat
            </h5>

            <h2>
              Rp {totalZakat.toLocaleString()}
            </h2>

          </div>

        </div>

      </div>

      <div className="card p-4 shadow">

        <h3 className="mb-4">
          Payment Data
        </h3>

        <table className="table">

          <thead>

            <tr>

              <th>Name</th>

              <th>Wealth</th>

              <th>Zakat (2.5%)</th>

            </tr>

          </thead>

          <tbody>

            {data.map((item) => (

              <tr key={item.id}>

                <td>
                  {item.name}
                </td>

                <td>
                  Rp {item.wealth?.toLocaleString()}
                </td>

                <td>
                  Rp {item.zakatAmount?.toLocaleString()}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Dashboard;