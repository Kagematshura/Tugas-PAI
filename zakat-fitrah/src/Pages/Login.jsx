function Login() {
  return (
    <div className="container mt-5">
      <div className="card p-4 mx-auto" style={{maxWidth: '400px'}}>
        <h2 className="mb-4 text-center">
          Login
        </h2>

        <form>
          <input
            type="email"
            placeholder="Email"
            className="form-control mb-3"
          />

          <input
            type="password"
            placeholder="Password"
            className="form-control mb-3"
          />

          <button className="btn btn-success w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;