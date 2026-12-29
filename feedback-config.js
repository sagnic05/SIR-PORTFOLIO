/* Visitor feedback configuration: FormSubmit AJAX (https://formsubmit.co/ajax-documentation).
   The endpoint is built from `receivingEmail`; to change who receives the feedback, change ONLY that one value.
   (A new receiving address has to be activated once by FormSubmit; see README.) */
window.FEEDBACK_CONFIG = (function () {
  const receivingEmail = "sagnicbhattacharyya310@gmail.com";
  const endpointBase = "https://formsubmit.co/ajax/";
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(receivingEmail);
  return {
    receivingEmail,
    endpoint: valid ? endpointBase + receivingEmail : "",   // empty only if receivingEmail is missing/invalid
    subject: "New feedback — Bittu Kumar Portfolio",
    timeoutMs: 18000,                                        // a request never hangs longer than this
    nameMax: 80,
    messageMin: 10,
    messageMax: 2000,
    messages: {
      success: "Thank you! Your feedback has been submitted successfully.",
      sending: "Sending your message...",
      failed: "Unable to send your feedback. Your message has been preserved. Please try again.",
      timeout: "The request timed out. Please check your connection before trying again."
    }
  };
})();
