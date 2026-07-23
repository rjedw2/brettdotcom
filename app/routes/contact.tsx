import type { Route } from "./+types/home";
import ContactForm from '../components/ContactForm'

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Brett Osburn Music - Contact" },
    { name: "description", content: "Brett Osburn Music - Contact" },
  ];
}

export default function Contact() {
  const handleSubmit = (formData: any) => {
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
        <ContactForm />
      </div>
    </div>
  )
}