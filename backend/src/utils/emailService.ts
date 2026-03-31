import nodemailer from "nodemailer";

// Create the transporter using your .env credentials
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
} as any);

/**
 * Sends a status update email to the citizen
 * @param to - User's email address
 * @param issueTitle - The title of the reported issue
 * @param newStatus - The updated status (e.g., "Resolved")
 */
export const sendStatusEmail = async (to: string, issueTitle: string, newStatus: string) => {
  const mailOptions = {
    from: `"Smart City Support" <${process.env.EMAIL_USER}>`,
    to: to,
    subject: `Update on your reported issue: ${issueTitle}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #1976d2;">Smart City Issue Tracker</h2>
        <p>Hello,</p>
        <p>The status of your reported issue <strong>"${issueTitle}"</strong> has been updated.</p>
        <div style="margin: 20px 0; padding: 15px; background-color: #f8fafc; border-radius: 5px; border-left: 4px solid #38bdf8;">
          <p style="margin: 0; font-size: 16px;">New Status: <strong>${newStatus}</strong></p>
        </div>
        <p>Our team is working hard to keep our city smart and clean. You can track further updates on your dashboard.</p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
        <p style="font-size: 12px; color: #64748b;">This is an automated notification. Please do not reply to this email.</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent successfully to ${to}`);
  } catch (error) {
    console.error("❌ Error sending email:", error);
    throw error; // Rethrow to handle it in the controller if needed
  }
};