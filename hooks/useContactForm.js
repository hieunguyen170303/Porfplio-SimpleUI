import { useState } from 'react';
import { sendMessage } from '../services/contactService';

const initialValues = { name: '', email: '', message: '' };

/**
 * Encapsulates contact form field state plus submit status
 * ('idle' | 'submitting' | 'success' | 'error') so ContactForm
 * stays a thin presentational component.
 */
export function useContactForm() {
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  function handleChange(field) {
    return (event) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      await sendMessage(values);
      setStatus('success');
      setValues(initialValues);
    } catch (err) {
      setStatus('error');
      setErrorMessage(err.message ?? 'Something went wrong.');
    }
  }

  return { values, status, errorMessage, handleChange, handleSubmit };
}
