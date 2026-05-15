import { useLocation }
from 'react-router-dom';

function Invoice() {

  const location = useLocation();

  const {

    invoiceId,

    name,

    wealth,

    zakatAmount,

    paymentMethod

  } = location.state || {};

  const downloadInvoice = () => {

  window.print();

};

  return (

    <div className="container mt-5">

      <div
        className="card shadow p-5 mx-auto"
        style={{
          maxWidth: '700px',
          borderRadius: '20px'
        }}
      >

        <div className="text-center mb-4">

          <h1>
            Zakat Payment Invoice
          </h1>

          <p className="text-muted">

            Payment Successfully Processed

          </p>

        </div>

        <hr />

        <div className="mb-3">

          <strong>Invoice ID</strong>

          <br />

          {invoiceId}

        </div>

        <div className="mb-3">

          <strong>Name</strong>

          <br />

          {name}

        </div>

        <div className="mb-3">

          <strong>Total Wealth</strong>

          <br />

          Rp {Number(wealth).toLocaleString()}

        </div>

        <div className="mb-3">

          <strong>Zakat Paid (2.5%)</strong>

          <br />

          Rp {Math.round(zakatAmount).toLocaleString()}

        </div>

        <div className="mb-3">

          <strong>Payment Method</strong>

          <br />

          {paymentMethod}

        </div>

        <div className="mb-3">

          <strong>Status</strong>

          <br />

          <span className="badge bg-success">

            PAID

          </span>

        </div>

        <div className="mb-4">

          <strong>Date</strong>

          <br />

          {new Date().toLocaleDateString()}

        </div>

        <hr />

        <div className="text-center">

          <p className="text-muted">

            Thank you for paying your zakat.
          </p>

        </div>
        <div className="download-btn text-center">
            <button 
            className="btn btn-success mt-3" 
            onClick={downloadInvoice}> 
            Download Invoice
            </button>
        </div>

      </div>

    </div>

  );

}

export default Invoice;