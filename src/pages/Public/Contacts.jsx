import Button from '../../components/Button.jsx'
import InputField from '../../components/InputField.jsx'
import PageHeader from '../../components/PageHeader.jsx'

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault()
    // Add your form submission logic here.
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="How can we help?"
        text="Send a message, ask about an order, or get product support from the Everly team."
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-stack">
            <article className="contact-card">
              <h3>Email</h3>
              <p>support@example.com</p>
            </article>
            <article className="contact-card">
              <h3>Phone</h3>
              <p>+1 555 0140</p>
            </article>
            <article className="contact-card">
              <h3>Hours</h3>
              <p>Monday-Friday, 9am-6pm</p>
            </article>
          </div>

          <form className="checkout-panel" onSubmit={handleSubmit}>
            <div className="form-grid">
              <InputField id="contact-name" name="name" label="Full name" placeholder="Jane Smith" />
              <InputField id="contact-email" name="email" type="email" placeholder="jane@example.com" />
              <label className="field full" htmlFor="contact-message">
                <span>Message</span>
                <textarea id="contact-message" name="message" placeholder="Tell us what you need help with"></textarea>
              </label>
            </div>
            <Button type="submit">Send Message</Button>
          </form>
        </div>
      </section>
    </>
  )
}

export default Contact
