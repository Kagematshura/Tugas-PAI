import { Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AddMuzakki from './pages/AddMuzakki';
// import Reports from './pages/Reports';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route path="/add" element={<AddMuzakki />} />

      {/* <Route path="/reports" element={<Reports />} /> */}
    </Routes>
  );
}

export default App;