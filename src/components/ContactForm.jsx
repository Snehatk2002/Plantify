import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function ContactForm() {
  const formRef = useRef();

  const [statusMsg, setStatusMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();

    const form = formRef.current;

    const name = form.user_name.value.trim();
    const email = form.user_email.value.trim();
    const message = form.message.value.trim();

    // ✅ VALIDATION
    if (!name || !email || !message) {
      setStatusMsg("❌ Please fill all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatusMsg("❌ Invalid email");
      return;
    }

    if (message.length < 15) {
      setStatusMsg(
        `❌ Message must be at least 15 characters (${message.length}/15)`
      );
      return;
    }

    setLoading(true);
    setStatusMsg("");

    const now = new Date();
    const formattedTime = now.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      hour12: true
    });

    const templateParams = {
      user_name: name,
      user_email: email,
      message: message,
      time: formattedTime
    };

    try {
      // 📩 Admin mail
      await emailjs.sendForm(
        "service_lrxxgwh",
        "template_0y3vxe8",
        form,
        "2z8PEsCptpzf29RdC"
      );

      // 📩 Auto reply
      await emailjs.send(
        "service_lrxxgwh",
        "template_1ovvgfj",
        templateParams,
        "2z8PEsCptpzf29RdC"
      );

      setStatusMsg("✅ Message sent successfully!");
      form.reset();

    } catch (error) {
      console.error(error);
      setStatusMsg("❌ Failed to send message");
    }

    setLoading(false);
  };

  return (
    <div className="col-md-7">
      <div className="contact-form-card">

        <h3 className="form-title">Send us a Message</h3>

        <form ref={formRef} onSubmit={sendEmail}>

          <input
            type="text"
            name="user_name"
            className="form-control mb-3"
            placeholder="Enter your name"
            required
          />

          <input
            type="email"
            name="user_email"
            className="form-control mb-3"
            placeholder="Enter your email"
            required
          />

          <textarea
            name="message"
            className="form-control mb-3"
            rows="4"
            placeholder="Type your message..."
            required
          />

          <button
            type="submit"
            className="btn btn-success w-100"
            disabled={loading}
          >
            {loading ? "⏳ Sending..." : "📤 Send Message"}
          </button>

          {statusMsg && (
            <p className="mt-3 text-center">{statusMsg}</p>
          )}

        </form>

      </div>
    </div>
  );
}

export default ContactForm;