function Dashboard() {
  return (
    <div className="container mt-5">
      <h1>Dashboard</h1>

      <div className="row mt-4">

        <div className="col-md-4">
          <div className="card p-3">
            <h5>Nama Muzzakki</h5>
            <h2>0</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <h5>Beras</h5>
            <h2>0 Kg</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3">
            <h5>Jumlah Uang</h5>
            <h2>Rp0</h2>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;