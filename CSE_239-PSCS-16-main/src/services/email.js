import emailjs from 'emailjs-com';

const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

export function sendEmail({ toEmail, subject, message, meta = {} }) {
  if (!PUBLIC_KEY || !SERVICE_ID || !TEMPLATE_ID) {
    return Promise.reject(new Error('EmailJS not configured'));
  }

  try {
    emailjs.init(PUBLIC_KEY);
    const templateParams = {
      to_email: toEmail,
      subject,
      message,
      meta_json: JSON.stringify(meta),
    };

    return emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);
  } catch (error) {
    console.error('Error sending email:', error);
    return Promise.reject(error);
  }
}


