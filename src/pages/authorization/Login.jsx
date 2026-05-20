import { Link } from 'react-router-dom'
import Button from '../../components/Button.jsx'
import InputField from '../../components/InputField.jsx'

function Login() {
  return (
    <section className="auth-page">
      <div className="auth-grid">
        <aside className="auth-aside">
          <p className="eyebrow">Welcome back</p>
          <h2>Sign in to keep shopping simple.</h2>
          <p>
            This is a UI-only login screen with no authentication logic or form
            validation.
          </p>
        </aside>

        <form className="auth-card">
          <h1>Login</h1>
          <div className="form-grid single">
            <InputField label="Email" type="email" placeholder="you@example.com" />
            <InputField label="Password" type="password" placeholder="Enter password" />
          </div>
          <Link className="text-link" to="/login">
            Forgot password?
          </Link>
          <Button type="submit" className="button full">
            Login
          </Button>
          <p className="auth-switch">
            New here? <Link to="/signup">Create an account</Link>
          </p>
        </form>
      </div>
    </section>
  )
}

export default Login
