import { useState } from 'preact/hooks'
import './app.css'

export function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    response: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.currentTarget
    setFormData((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <main class="form-page">
      <form class="form-card" onSubmit={handleSubmit}>
        <h1>Send a Response</h1>

        <label>
          Name
          <input
            type="text"
            name="name"
            value={formData.name}
            onInput={handleChange}
            placeholder="Enter your name"
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onInput={handleChange}
            placeholder="Enter your email"
            required
          />
        </label>

        <label>
          Response
          <input
            type="text"
            name="response"
            value={formData.response}
            onInput={handleChange}
            placeholder="Type your response"
            required
          />
        </label>

        <button type="submit">Send</button>

        {submitted && (
          <div class="form-result" aria-live="polite">
            <p>Response sent.</p>
          </div>
        )}
      </form>
    </main>
  )
}