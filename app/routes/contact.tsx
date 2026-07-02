import type { Route } from "./+types/home";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Brett Osburn Music - Contact" },
    { name: "description", content: "Brett Osburn Music - Contact" },
  ];
}

export default function Contact() {
  const handleSubmit = (formData) => {
    alert(`The name you entered was: ${JSON.stringify(formData)}`)
  }
  return (
    <div className='ContactPage Page'>
      <div className='ContactPageDescription ContactPageSection'>
        <h1>Get In Contact</h1>
        <span>Whether you’re looking for private lessons or to book a performance,
          please feel free to reach out and get the conversation started.</span>
      </div>
      <div className='ContactPageSection'>
        <form action={handleSubmit} className='ContactForm'>
          <label>First Name
            <input type="text" name="firstName" />
          </label>
          <label>Last Name
            <input type="text" name="lastName" />
          </label>
          <label>Email
            <input type="text" name="email" />
          </label>
          <label>Message
            <input type="text" name="message" />
          </label>
          <input type="submit" className='ContactMeButton' />
        </form>
      </div>
    </div>
  )
}