import { useState } from "react";
import emailjs from "@emailjs/browser";

export const useMailSender = (template) => {
  const [success, setSuccess] = useState(false);

  const send = (data) => {
    emailjs.send(import.meta.env.VITE_EMAIL_SENDER_SERVICE_ID, template, data, import.meta.env.VITE_EMAIL_SENDER_API_KEY).then(
      (response) => {
        const { status } = response;
        if (status === 200) {
          setSuccess(true);
        }
      },
      (error) => {
        console.warn(error);
      }
    );
  };

  const reset = () => {
    setSuccess(false);
  };

  return { success, send, reset };
};
