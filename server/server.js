import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(cors());
// app.use(cors({ origin: 'https://hitchedup.com' }))
app.get('/', function (req, res, next) {
    res.json({msg: 'This is CORS-enabled for all origins!'})
  })
app.use(express.json());

app.post("/send", async (req, res) => {
  const { name, email, message } = req.body;

  console.log("Received contact form submission:", { name, email, message: message?.substring(0, 50) + "..." });

  try {
    // Check if environment variables are set
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.error("Missing email environment variables");
      return res.status(500).json({ 
        success: false, 
        error: "Email configuration not set. Please check server environment variables." 
      });
    }

    // configure transporter
    let transporter = nodemailer.createTransport({
        service: 'gmail', // Use service instead of host/port
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
        // Add these options
        pool: true,
        maxConnections: 1,
        rateDelta: 20000,
        rateLimit: 5,
      });

    // REMOVED: transporter.verify() - this was causing the connection to close

    // send mail
    const mailOptions = {
      from: `"${name}" <${email}>`,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: `New Contact Form Message from ${name}`,
      text: message,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #007bff; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong></p>
            <div style="background-color: white; padding: 15px; border-radius: 3px; border-left: 4px solid #007bff;">
              ${message.replace(/\n/g, '<br>')}
            </div>
          </div>
          <p style="color: #666; font-size: 12px;">
            This message was sent from your website's contact form.
          </p>
        </div>
      `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info.messageId);
    res.status(200).json({ success: true, message: "Message sent successfully!" });
  } catch (err) {
    console.error("Error sending email:", err.message);
    console.error("Full error:", err);
    
    // Provide more specific error messages
    let errorMessage = "Failed to send email. Please try again.";
    if (err.code === 'EAUTH') {
      errorMessage = "Email authentication failed. Please check your email credentials.";
    } else if (err.code === 'ECONNECTION') {
      errorMessage = "Unable to connect to email server. Please try again later.";
    } else if (err.message.includes('socket close')) {
      errorMessage = "Connection lost while sending email. Please try again.";
    }
    
    res.status(500).json({ success: false, error: errorMessage });
  }
});

app.listen(80, function () {
    console.log('CORS-enabled web server listening on port 80')
})