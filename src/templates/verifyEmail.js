const verifyEmailTemplate = (name, otp) => {
  return `
    <div style="font-family: Arial, sans-serif;">
      <h2>Email Verification</h2>

      <p>Hello ${name},</p>

      <p>Your verification OTP is:</p>

      <h1 style="letter-spacing: 5px;">${otp}</h1>

      <p>This OTP will expire in 10 minutes.</p>

      <p>If you did not request this, please ignore this email.</p>
    </div>
  `;
};

module.exports = verifyEmailTemplate;