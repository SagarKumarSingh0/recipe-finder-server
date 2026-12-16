const sendEmail = async (options) => {
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': process.env.BREVO_API_KEY,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      sender: { name: 'Recipe Finder', email: process.env.EMAIL_USER },
      to: [{ email: options.email }],
      subject: options.subject,
      textContent: options.message
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error('Email send failed: ' + errText);
  }
};

module.exports = sendEmail;