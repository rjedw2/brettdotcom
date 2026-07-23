import { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
const RECAPTCHA_SITE_KEY = "6Leq_UItAAAAAK9ODT40ykziCOkcOm9coM9ZpU5S";
const formSubmitURL = "https://app-ywpur2mrlq-uc.a.run.app/api/contact";

export default function ContactForm() {
  const [captchaValue, setCaptchaValue] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  //TODO: formatting on input fields (div -> flexbox)
  //TODO: validators on other form fields
  //TODO: try invisible captcha

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!captchaValue) {
      console.error("Please complete the reCAPTCHA");
      return;
    }

    try {
      const res = await fetch(formSubmitURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          captchaValue,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        console.log("Form submitted successfully!");
        setCaptchaValue(null);
      } else {
        console.error(data.message || "Submission failed");
      }
    } catch (err) {
      console.error("Server error: " + err.message);
    }
  };

  return (
    <>
      <form onSubmit={onSubmit} className="ContactForm">
        <label>First Name</label>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={(e) =>
            setFormData({ ...formData, firstName: e.target.value })
          }
          required
        />
        <label>Last Name</label>
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={(e) =>
            setFormData({ ...formData, lastName: e.target.value })
          }
          required
        />
        <label>Email</label>
        <input
          type="text"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <label>Message</label>
        <textarea
          name="message"
          placeholder="Hi, I'd like to inquire about [instrument] lessons for my child..."
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          required
        />
        <ReCAPTCHA sitekey={RECAPTCHA_SITE_KEY} onChange={setCaptchaValue} />
        <button type="submit" className="ContactMeButton" />
      </form>
    </>
  );
}
