import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Payment from './pages/Payment';
import Invoice from './pages/Invoice';

function App() {

  return (

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/invoice" element={<Invoice />} />
    </Routes>

  );

}

export default App;