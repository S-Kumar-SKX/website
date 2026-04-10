import { useState } from "react";
import { submitContact } from "../services/contact";

const initialValues = {
  name: "",
  email: "",
  message: "",
};

function validate(values) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter at least 2 characters.";
  }

  const emailPattern = /\S+@\S+\.\S+/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please enter at least 10 characters.";
  }

  return errors;
}

function useContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));

    setSubmitError("");
    setSubmitSuccess("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitSuccess("");
      return;
    }

    try {
      setSubmitting(true);
      setSubmitError("");
      const response = await submitContact({
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      });

      setSubmitSuccess(response.message || "Message sent successfully.");
      setValues(initialValues);
      setErrors({});
    } catch (error) {
      setSubmitError(error.message || "Unable to send your message right now.");
      setSubmitSuccess("");
    } finally {
      setSubmitting(false);
    }
  }

  return {
    values,
    errors,
    submitting,
    submitError,
    submitSuccess,
    handleChange,
    handleSubmit,
  };
}

export default useContactForm;
