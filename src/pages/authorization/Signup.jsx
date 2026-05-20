import { Link } from 'react-router-dom'
import Button from '../../components/Button.jsx'
import InputField from '../../components/InputField.jsx'

function Signup() {
  return (
    <section className="auth-page">
      <div className="auth-grid">
        <aside className="auth-aside">
          <p className="eyebrow">Create account</p>
          <h2>Join Everly and start your sample storefront flow.</h2>
          <p>
            This signup page is visual only, with static inputs and clear form
            spacing.
          </p>
        </aside>

        <form className="auth-card">
          <h1>Signup</h1>
          <div className="form-grid single">
            <InputField label="Full name" placeholder="Jane Smith" />
            <InputField label="Email" type="email" placeholder="you@example.com" />
            <InputField label="Password" type="password" placeholder="Create password" />
            <InputField
              label="Confirm password"
              type="password"
              placeholder="Confirm password"
            />
          </div>
          <Button type="submit" className="button full">
            Signup
          </Button>
          <p className="auth-switch">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </section>
  )
}

export default Signup
