import nodemailer from "nodemailer";


export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "tnksss2014@gmail.com",      // your Gmail
    pass: "ttvk dwjh fulm zxcb",         // your Gmail App Password
  },
});


