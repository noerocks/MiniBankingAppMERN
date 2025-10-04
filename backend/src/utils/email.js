const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_SENDER,
    pass: process.env.APP_PASSWORD,
  },
});

const sendWelcome = async (user) => {
  const info = await transporter.sendMail({
    from: '"BankSecure" <maddison53@ethereal.email>',
    to: user.email,
    subject: "Welcome to BankSecure Online Banking",
    html: `
    <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
      <div style="max-width: 600px; margin: auto; background: white; padding: 20px; border-radius: 8px;">
        <h2 style="color: #003366;">Welcome to <span style="color: #0066cc;">BankSecure</span>!</h2>
        <p>Dear Customer,</p>
        <p>Thank you for registering with BankSecure. Your online banking experience just got easier and more secure.</p>
        
        <div style="background-color: #e6f7ff; padding: 15px; border-left: 4px solid #0099ff; margin: 20px 0;">
          <p style="margin: 0;"><strong>Account Holder:</strong> ${user.displayName}</p>
        </div>

        <p>To access your dashboard, click below:</p>
        <a href="http://localhost:5173"
           style="display: inline-block; padding: 10px 20px; background-color: #0066cc; color: white; text-decoration: none; border-radius: 5px;">
           Go to Dashboard
        </a>

        <p style="margin-top: 30px;">If you have any questions, contact our support team 24/7.</p>

        <p>Regards,<br/>BankSecure Team</p>
        <hr style="margin-top: 40px;"/>
        <p style="font-size: 12px; color: #777;">This is an automated message. Please do not reply.</p>
      </div>
    </div>
  `,
  });

  console.log("Message sent:", info.messageId);
};

const sendOTP = async (user, otp) => {
  const info = await transporter.sendMail({
    from: '"BankSecure" <maddison53@ethereal.email>',
    to: user.email,
    subject: "Your BankSecure OTP Code",
    html: `
    <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
      <div style="max-width: 600px; margin: auto; background: white; padding: 20px; border-radius: 8px;">
        <h2 style="color: #003366;">One-Time Password (OTP) from <span style="color: #0066cc;">BankSecure</span></h2>
        <p>Dear ${user.displayName || "Customer"},</p>
        <p>Use the following OTP to complete your authentication:</p>

        <div style="background-color: #e6f7ff; padding: 20px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 4px; border-left: 4px solid #0099ff; margin: 20px 0;">
          ${otp}
        </div>

        <p>This OTP is valid for 5 minutes. Please do not share this code with anyone.</p>

        <p style="margin-top: 30px;">If you did not request this, please contact our support team immediately.</p>

        <p>Regards,<br/>BankSecure Team</p>
        <hr style="margin-top: 40px;" />
        <p style="font-size: 12px; color: #777;">This is an automated message. Please do not reply.</p>
      </div>
    </div>
  `,
  });

  console.log("Message sent:", info.messageId);

  return otp;
};

module.exports = { sendWelcome, sendOTP };
