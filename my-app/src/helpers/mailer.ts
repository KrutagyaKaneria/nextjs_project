import nodemailer from 'nodemailer'
import User from "@/models/useModel";
import bcrypt from 'bcryptjs';
import { verify } from 'crypto';

export const sendEmail = async ({email, emailType,userId}:any) => {
    try {
        // create hash token
        const hashedToken = await bcrypt.hash(userId.toString(),10)

        if(emailType === "VERIFY") {
            await User.findByIdAndUpdate(userId,
            {verifyToken: hashedToken, verifyTokenExpiry:Date.now() + 3600000}, {new: true, runValidators: true}
        )} else if(emailType === "RESET"){
            await User.findByIdAndUpdate(userId,
            {forgotPasswordToken: hashedToken, forgotPasswordTokenExpiry:Date.now() + 3600000}, {new: true, runValidators: true}
        )
        }

       // Looking to send emails in production? Check out our Email API/SMTP product!
            var transport = nodemailer.createTransport({
                host: "sandbox.smtp.mailtrap.io",
                port: 2525,
            auth: {
                user: "32ced3911cdae7",
                pass: "0bd64500d876b9"
            }
          });

          const mailOptions = {
            from: 'krutagya.kaneria.cg@gmail.com',
            to: email,
            subject: emailType === "VERIFY" ? "verify your email" : "Reset your password",
            html: `<p> Click <a href="${process.env.DOMAIN}/verifyemail?token=${hashedToken}">here</a> to ${emailType === "VERIFY"  ? "verify your email" : "reset your password"}
            or copy and paste the link below in your browser. <br> ${process.env.DOMAIN}/verifyemail?token${hashedToken}</p>`

          }
          const mailresponse = await transport.sendMail(mailOptions);
          return mailresponse
    } catch (error : any) {
        throw new Error(error.message)
    }
} 