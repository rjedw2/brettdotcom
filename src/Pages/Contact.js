import React from 'react'


const Contact = () => {
  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`The name you entered was: ${firstName}`)
  }
  return (
    <div className='ContactPage Page'>
      <div className='ContactPageDescription ContactPageSection'>
        <h1>Get In Contact</h1>
        <span>Whether you’re looking for private lessons or to book a performance,
          please feel free to reach out and get the conversation started.</span>
      </div>
      <div className='ContactPageSection'>
        <form onSubmit={handleSubmit} className='ContactForm'>
          <label>First Name
            <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          </label>
          <label>Last Name
            <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} />
          </label>
          <label>Email
            <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>Message
            <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <input type="submit" className='ContactMeButton' />
        </form>
      </div>
    </div>
  )
}

export default Contact