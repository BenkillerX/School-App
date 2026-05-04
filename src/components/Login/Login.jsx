import './Login.css';
const Login = () => {
  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Login to Your Account</h2>
        <form>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" laceholder="Enter your email" />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="Enter your password" />
          </div>
         <button type="submit" className="sign-btn">Login</button>
        </form>
        <div className="signIn-links">
          <a href="#" className="forgot-password">Forgot Password?</a>
          <p>Don't have an account? <a href="#" className="sign-up">Sign Up</a></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
