import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

export const sendRecoveryEmail = async (to, link) => {
  try {
    await transporter.sendMail({
      from: `SZ Consultores <${process.env.MAIL_USER}>`,
      to,
      subject: "Recuperación de contraseña",
      html: `
        <h2>Solicitud de recuperación de contraseña</h2>
        <p>Hacé clic en el siguiente enlace para restablecer tu contraseña (válido por 1 hora):</p>
        <a href="${link}" 
           style="padding:10px 15px;background:#0069d9;color:white;text-decoration:none;border-radius:5px;">
          Restablecer contraseña
        </a>
        <p>Si no pediste este cambio, ignorá este correo.</p>
      `,
    });
  } catch (error) {
    console.error("Error al enviar correo:", error.message);
  }
};
