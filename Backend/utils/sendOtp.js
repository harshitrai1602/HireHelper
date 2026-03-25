const nodemailer = require("nodemailer");

const sendOtp = async (email, code) => {
  try {
    const testAccount = await nodemailer.createTestAccount();

    const transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });

    const info = await transporter.sendMail({
      from: '"HireHelper" <test@ethereal.email>',
      to: email,
      subject: "OTP Verification",
      text: `Your OTP is ${code}`,
    });

    console.log("📧 OTP Preview URL:", nodemailer.getTestMessageUrl(info));
  } catch (err) {
    console.error("EMAIL ERROR:", err);
    throw err;
  }
};

module.exports = sendOtp;