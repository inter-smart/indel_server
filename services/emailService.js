const nodemailer = require("nodemailer");

const careerTransporter = nodemailer.createTransport({
  host: "smtp.office365.com", // your actual mail server
  port: 587, // try 587 for TLS, or 465 for SSL
  secure: false,
  auth: {
    user: process.env.EMAIL_USER, // careers@indelmoney.net
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    ciphers: "SSLv3", // as per client team (but STARTTLS handles most cases)
  },
});

careerTransporter.verify((error, success) => {
  if (error) {
    console.error("SMTP Connection Error (career):", error);
  } else {
    console.log("SMTP server is ready (career)");
  }
});

const generalTransporter = nodemailer.createTransport({
  host: "smtp.office365.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.GENERAL_EMAIL_USER, // hello@indelmoney.com
    pass: process.env.GENERAL_EMAIL_PASS,
  },
  tls: {
    ciphers: "SSLv3",
  },
});

generalTransporter.verify((error, success) => {
  if (error) {
    console.error("SMTP Connection Error (general):", error);
  } else {
    console.log("SMTP server is ready (general)");
  }
});

const sendOtpEmail = async (email, otp) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Your OTP for Career Form",
    text: `Your OTP is ${otp}. It is valid for 10 minutes.`,
  };

  // await careerTransporter.sendMail(mailOptions);
  try {
    await careerTransporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (err) {
    console.error("Send failed:", err);
  }
};

const newsLetterConfirmation = async (email) => {
  const mailOptions = {
    from: process.env.GENERAL_EMAIL_USER,
    to: email,
    subject: "Thank You for Subscribing to Indel Money’s Newsletter!",
    html: `<!DOCTYPE html>
<html>

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>emailer</title>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<style type="text/css">
body,
html {
-webkit-text-size-adjust: 100%;
-ms-text-size-adjust: 100%;
}
</style>

</head>

<body bgcolor="#fff" leftmargin="0" topmargin="0" marginwidth="0" marginheight="0">
<div style="margin:auto;padding: 45px; width:600px;background: #fff;box-shadow: 0 0 52.7px 0 rgba(0, 0, 0, 0.10);">
<table id="Table_01" width="600px" border="0" cellpadding="0" cellspacing="0" align="center"
style="background: #fff;margin:auto;">
<tbody>
<tr width="100%">
<td width="100%">
<table width="100%" style="margin: auto;">
<tbody>
<tr>
<table width="100%" style="padding: 0px;">
<tbody>
<tr>
<td style="padding: 0px 60px 15px;">
<div
style="width: 95px;height:auto;display: block; margin: 0 auto;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/logomilr1.png"
width="95" height="50" loading="lazy" alt="logo">
</div>
</td>
</tr>
<tr>
<td style="width: 100%;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/line.png"
width="100%" height="1">
</td>
</tr>
</tbody>
</table>
</tr>

<tr>
<td style="padding: 25px 0 0;">
<p style="color: #17479E;
margin-bottom: 15px;
margin-top: 0px;
font-size: 18px;
font-style: normal;
font-weight: 500;
text-align: center;
line-height: 26px;">
Hi,
</p>
</td>
</tr>
<tr>
<td style="padding: 0 73px 0;">
<p style="color: #001A32;
font-size: 14px;
margin-top: 0px;
text-align: center;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 22px;">
Thank you for your interest in Indel Money. We’ve received your
enquiry and our team will get in touch with you shortly to
assist further. <br>
At Indel Money, we are committed to offering tailored financial
solutions to meet your unique needs — whether it's gold loans,
personal finance, business funding, or investment opportunities.
</p>
<p style="color: #001A32;
font-size: 14px;
text-align: center;
margin-top: 0px;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 26px;">
We look forward to helping you achieve your financial goals.
</br>
Warm regards,
</br>
Team Indel Money
</p>
</td>
</tr>
<tr>
<td style="width: 100%;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/line.png"
width="100%" height="1">
</td>
</tr>
<tr>
<td style="margin-top: 30px;">
<table align="center" width="600" border="0" cellpadding="0" cellspacing="0">
<tbody>
<tr>
<td
style="width: auto; text-align: left; margin-right: auto; margin-left: 0;margin-bottom: 40px;">
<p style="color: #17479E;
font-size: 18px;
font-style: normal;
text-align: center;
font-weight: 500;
line-height: 26px;">Registered Office</p>
</td>
</tr>
<tr>
<td style="padding: 0 73px 0;">
<p style="color: #001A32;
font-size: 14px;
margin-top: 0px;
text-align: center;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 26px;">
Indel Money Limited Office No. 301, Floor No. 3,
Sai Arcade,N S Road, Mulund, West Mumbai – 400
080
</p>
</td>
</tr>

</tbody>
</table>
</td>
</tr>
<tr>

<td style="margin: 0px; text-align: right; width:100%; padding: 0;">
<table style="width: 55%;margin: auto;">
<tbody>
<tr>
<td style="width: 35%;">
<table>
<tbody>
<tr>
<td
style="width: 13px; text-align: right; padding: 0px;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/mail2.png"
width="13" height="13"
style="object-fit: contain; margin-top: 3px;">
</td>
<td
style="padding-left: 15px; padding-right: 0px; font-size: 13px; color: #2f2f2f; font-weight: 400; margin: 0px; text-align: left;">

<a href="mailto:support@ dubaiflowerdelivery.com"
style="display: block;font-family: 'Open Sans', sans-serif; text-decoration: none; font-size: 14px; color: #444444; font-weight: 400; margin: 0px; text-align: right;">
care@indelmoney.com
</a>
</td>
</tr>
</tbody>
</table>
</td>
<td style="width: 35%;">
<table>
<tbody>
<tr>
<td style="width: 13px; padding: 0px;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/call2.png"
width="13" height="13"
style="object-fit: contain; margin-top: 3px;">
</td>
<td
style="padding-left: 15px; padding-right: 0px; font-size: 13px; color: #2f2f2f; font-weight: 400; margin: 0px; text-align: right;">
<a href="tel:+1800 4253 990"
style="display: block;font-family: 'Open Sans', sans-serif; text-decoration: none; font-size: 14px; color: #444444; font-weight: 400; margin: 0px; text-align: left;">
1800 4253 990
</a>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td style="text-align: center;">
<p
style="font-size: 14px; line-height: 1.5; font-weight: 400; text-align: center; font-family: Arial, Helvetica, sans-serif; color: #827C7C; margin: 20px 0 15px;">
Follow Us on
</p>
</td>
</tr>
<tr>
<td style="text-align: center;">
<table border="0" cellpadding="0" cellspacing="0"
style="padding: 0; width: 30%;margin: 0 auto; display: table">
<tbody>
<tr>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 10px;text-decoration: none; display: inline-block;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/facebook.png "
alt="" width="5" height="10">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 15px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/youTube.png"
alt="" width="15" height="10">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 18px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/instagram. png"
alt="" width="12" height="12">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 18px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/linkedIn.png "
alt="" width="11" height="11">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 21px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/x.png"
alt="" width="11" height="11">
</a>
</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>
</td>
</tr>

</tbody>
</table>
</div>
</body>

</html>
`,
  };
  // await generalTransporter.sendMail(mailOptions);
  try {
    await generalTransporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (err) {
    console.error("Send failed:", err);
  }
};

const ENQUIRY_FORM_LABELS = {
  general: "General Enquiry",
  gold_loan_calculator: "Gold Loan Calculator Enquiry",
  emi_calculator: "EMI Calculator Enquiry",
  contact: "Contact Us Enquiry",
};

const enquiryMail = async (email, name, enquiryType) => {
  const formName = ENQUIRY_FORM_LABELS[enquiryType] || "Enquiry";
  const mailOptions = {
    from: process.env.GENERAL_EMAIL_USER,
    to: email,
    subject: `Thank You for Your ${formName} – Indel Money`,
    html: `
<!DOCTYPE html>
<html>

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>emailer</title>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<style type="text/css">
body,
html {
-webkit-text-size-adjust: 100%;
-ms-text-size-adjust: 100%;
}
</style>

</head>

<body bgcolor="#fff" leftmargin="0" topmargin="0" marginwidth="0" marginheight="0">
<div style="margin:auto;padding: 45px; width:600px;background: #fff;box-shadow: 0 0 52.7px 0 rgba(0, 0, 0, 0.10);">
<table id="Table_01" width="600px" border="0" cellpadding="0" cellspacing="0" align="center"
style="background: #fff;margin:auto;">
<tbody>
<tr width="100%">
<td width="100%">
<table width="100%" style="margin: auto;">
<tbody>
<tr>
<table width="100%" style="padding: 0px;">
<tbody>
<tr>
<td style="padding: 0px 60px 15px;">
<div
style="width: 95px;height:auto;display: block; margin: 0 auto;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/logomilr1.png"
width="95" height="50" loading="lazy" alt="logo">
</div>
</td>
</tr>
<tr>
<td style="width: 100%;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/line.png"
width="100%" height="1">
</td>
</tr>
</tbody>
</table>
</tr>

<tr>
<td style="padding: 25px 0 0;">
<p style="color: #17479E;
margin-bottom: 15px;
margin-top: 0px;
font-size: 18px;
font-style: normal;
font-weight: 500;
text-align: center;
line-height: 26px;">
Hi ${name},
</p>
</td>
</tr>
<tr>
<td style="padding: 0 73px 20px;">
<table width="100%" border="0" cellpadding="0" cellspacing="0" style="background: #F2F6FC; border-left: 3px solid #17479E;">
<tbody>
<tr>
<td style="padding: 12px 16px; text-align: center;">
<p style="color: #001A32; font-size: 14px; font-weight: 400; margin: 0; line-height: 22px;">
We've received your <strong style="color: #17479E;">${formName}</strong>.
</p>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td style="padding: 0 73px 0;">
<p style="color: #001A32;
font-size: 14px;
margin-top: 0px;
text-align: center;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 22px;">
Thank you for your interest in Indel Money. We’ve received your
enquiry and our team will get in touch with you shortly to
assist further. <br>
At Indel Money, we are committed to offering tailored financial
solutions to meet your unique needs — whether it's gold loans,
personal finance, business funding, or investment opportunities.
</p>
<p style="color: #001A32;
font-size: 14px;
text-align: center;
margin-top: 0px;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 26px;">
We look forward to helping you achieve your financial goals.
</br>
Warm regards,
</br>
Team Indel Money
</p>
</td>
</tr>
<tr>
<td style="width: 100%;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/line.png"
width="100%" height="1">
</td>
</tr>
<tr>
<td style="margin-top: 30px;">
<table align="center" width="600" border="0" cellpadding="0" cellspacing="0">
<tbody>
<tr>
<td
style="width: auto; text-align: left; margin-right: auto; margin-left: 0;margin-bottom: 40px;">
<p style="color: #17479E;
font-size: 18px;
font-style: normal;
text-align: center;
font-weight: 500;
line-height: 26px;">Registered Office</p>
</td>
</tr>
<tr>
<td style="padding: 0 73px 0;">
<p style="color: #001A32;
font-size: 14px;
margin-top: 0px;
text-align: center;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 26px;">
Indel Money Limited Office No. 301, Floor No. 3,
Sai Arcade,N S Road, Mulund, West Mumbai – 400
080
</p>
</td>
</tr>

</tbody>
</table>
</td>
</tr>
<tr>

<td style="margin: 0px; text-align: right; width:100%; padding: 0;">
<table style="width: 55%;margin: auto;">
<tbody>
<tr>
<td style="width: 35%;">
<table>
<tbody>
<tr>
<td
style="width: 13px; text-align: right; padding: 0px;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/mail2.png"
width="13" height="13"
style="object-fit: contain; margin-top: 3px;">
</td>
<td
style="padding-left: 15px; padding-right: 0px; font-size: 13px; color: #2f2f2f; font-weight: 400; margin: 0px; text-align: left;">

<a href="mailto:support@ dubaiflowerdelivery.com"
style="display: block;font-family: 'Open Sans', sans-serif; text-decoration: none; font-size: 14px; color: #444444; font-weight: 400; margin: 0px; text-align: right;">
care@indelmoney.com
</a>
</td>
</tr>
</tbody>
</table>
</td>
<td style="width: 35%;">
<table>
<tbody>
<tr>
<td style="width: 13px; padding: 0px;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/call2.png"
width="13" height="13"
style="object-fit: contain; margin-top: 3px;">
</td>
<td
style="padding-left: 15px; padding-right: 0px; font-size: 13px; color: #2f2f2f; font-weight: 400; margin: 0px; text-align: right;">
<a href="tel:+1800 4253 990"
style="display: block;font-family: 'Open Sans', sans-serif; text-decoration: none; font-size: 14px; color: #444444; font-weight: 400; margin: 0px; text-align: left;">
1800 4253 990
</a>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td style="text-align: center;">
<p
style="font-size: 14px; line-height: 1.5; font-weight: 400; text-align: center; font-family: Arial, Helvetica, sans-serif; color: #827C7C; margin: 20px 0 15px;">
Follow Us on
</p>
</td>
</tr>
<tr>
<td style="text-align: center;">
<table border="0" cellpadding="0" cellspacing="0"
style="padding: 0; width: 30%;margin: 0 auto; display: table">
<tbody>
<tr>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 10px;text-decoration: none; display: inline-block;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/facebook.png "
alt="" width="5" height="10">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 15px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/youTube.png"
alt="" width="15" height="10">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 18px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/instagram. png"
alt="" width="12" height="12">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 18px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/linkedIn.png "
alt="" width="11" height="11">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 21px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/x.png"
alt="" width="11" height="11">
</a>
</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>
</td>
</tr>

</tbody>
</table>
</div>
</body>

</html>
    `,
  };

  try {
    await generalTransporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (err) {
    console.error("Send failed:", err);
  }
};

const careerMail = async (email, name) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Thank You for Applying to Indel Money!",
    html: `<!DOCTYPE html>
<html>

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>emailer</title>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<style type="text/css">
body,
html {
-webkit-text-size-adjust: 100%;
-ms-text-size-adjust: 100%;
}
</style>

</head>

<body bgcolor="#fff" leftmargin="0" topmargin="0" marginwidth="0" marginheight="0">
<div style="margin:auto;padding: 45px; width:600px;background: #fff;box-shadow: 0 0 52.7px 0 rgba(0, 0, 0, 0.10);">
<table id="Table_01" width="600px" border="0" cellpadding="0" cellspacing="0" align="center"
style="background: #fff;margin:auto;">
<tbody>
<tr width="100%">
<td width="100%">
<table width="100%" style="margin: auto;">
<tbody>
<tr>
<table width="100%" style="padding: 0px;">
<tbody>
<tr>
<td style="padding: 0px 60px 15px;">
<div
style="width: 95px;height:auto;display: block; margin: 0 auto;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/logomilr1.png"
width="95" height="50" loading="lazy" alt="logo">
</div>
</td>
</tr>
<tr>
<td style="width: 100%;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/line.png"
width="100%" height="1">
</td>
</tr>
</tbody>
</table>
</tr>

<tr>
<td style="padding: 25px 0 0;">
<p style="color: #17479E;
margin-bottom: 15px;
margin-top: 0px;
font-size: 18px;
font-style: normal;
font-weight: 500;
text-align: center;
line-height: 26px;">
Dear ${name},
</p>
</td>
</tr>
<tr>
<td style="padding: 0 73px 0;">
<p style="color: #001A32;
font-size: 14px;
margin-top: 0px;
text-align: center;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 22px;">

Thank you for expressing your interest in joining Indel Money and for taking the time to submit your resume through our career page.

Your application has been successfully received and will be reviewed by our recruitment team. If your profile matches our current or upcoming requirements, we will get in touch with you to discuss the next steps in the selection process.

We appreciate your interest in building a career with us and wish you the very best in your professional journey.
</p>
<p style="color: #001A32;
font-size: 14px;
text-align: center;
margin-top: 0px;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 26px;">
We look forward to helping you achieve your financial goals.
</br>
Warm regards,
</br>
Team HR
</br>
Indel Money
</p>
</td>
</tr>
<tr>
<td style="width: 100%;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/line.png"
width="100%" height="1">
</td>
</tr>
<tr>
<td style="margin-top: 30px;">
<table align="center" width="600" border="0" cellpadding="0" cellspacing="0">
<tbody>
<tr>
<td
style="width: auto; text-align: left; margin-right: auto; margin-left: 0;margin-bottom: 40px;">
<p style="color: #17479E;
font-size: 18px;
font-style: normal;
text-align: center;
font-weight: 500;
line-height: 26px;">Registered Office</p>
</td>
</tr>
<tr>
<td style="padding: 0 73px 0;">
<p style="color: #001A32;
font-size: 14px;
margin-top: 0px;
text-align: center;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 26px;">
Indel Money Limited Office No. 301, Floor No. 3,
Sai Arcade,N S Road, Mulund, West Mumbai – 400
080
</p>
</td>
</tr>

</tbody>
</table>
</td>
</tr>
<tr>

<td style="margin: 0px; text-align: right; width:100%; padding: 0;">
<table style="width: 55%;margin: auto;">
<tbody>
<tr>
<td style="width: 35%;">
<table>
<tbody>
<tr>
<td
style="width: 13px; text-align: right; padding: 0px;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/mail2.png"
width="13" height="13"
style="object-fit: contain; margin-top: 3px;">
</td>
<td
style="padding-left: 15px; padding-right: 0px; font-size: 13px; color: #2f2f2f; font-weight: 400; margin: 0px; text-align: left;">

<a href="mailto:support@ dubaiflowerdelivery.com"
style="display: block;font-family: 'Open Sans', sans-serif; text-decoration: none; font-size: 14px; color: #444444; font-weight: 400; margin: 0px; text-align: right;">
care@indelmoney.com
</a>
</td>
</tr>
</tbody>
</table>
</td>
<td style="width: 35%;">
<table>
<tbody>
<tr>
<td style="width: 13px; padding: 0px;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/call2.png"
width="13" height="13"
style="object-fit: contain; margin-top: 3px;">
</td>
<td
style="padding-left: 15px; padding-right: 0px; font-size: 13px; color: #2f2f2f; font-weight: 400; margin: 0px; text-align: right;">
<a href="tel:+1800 4253 990"
style="display: block;font-family: 'Open Sans', sans-serif; text-decoration: none; font-size: 14px; color: #444444; font-weight: 400; margin: 0px; text-align: left;">
1800 4253 990
</a>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td style="text-align: center;">
<p
style="font-size: 14px; line-height: 1.5; font-weight: 400; text-align: center; font-family: Arial, Helvetica, sans-serif; color: #827C7C; margin: 20px 0 15px;">
Follow Us on
</p>
</td>
</tr>
<tr>
<td style="text-align: center;">
<table border="0" cellpadding="0" cellspacing="0"
style="padding: 0; width: 30%;margin: 0 auto; display: table">
<tbody>
<tr>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 10px;text-decoration: none; display: inline-block;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/facebook.png "
alt="" width="5" height="10">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 15px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/youTube.png"
alt="" width="15" height="10">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 18px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/instagram. png"
alt="" width="12" height="12">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 18px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/linkedIn.png "
alt="" width="11" height="11">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 21px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/x.png"
alt="" width="11" height="11">
</a>
</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>
</td>
</tr>

</tbody>
</table>
</div>
</body>

</html>
`,
  };

  // await careerTransporter.sendMail(mailOptions);
  try {
    await careerTransporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (err) {
    console.error("Send failed:", err);
  }
};

const sendMailToHRs = async (emails, jobTitle) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: emails, // can be array of addresses
    subject: "New Job Created - Pending Approval",
    html: `<!DOCTYPE html>
<html>

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Job Approval Required</title>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<style type="text/css">
body,
html {
-webkit-text-size-adjust: 100%;
-ms-text-size-adjust: 100%;
}
</style>

</head>

<body bgcolor="#fff" leftmargin="0" topmargin="0" marginwidth="0" marginheight="0">
<div style="margin:auto;padding: 45px; width:600px;background: #fff;box-shadow: 0 0 52.7px 0 rgba(0, 0, 0, 0.10);">
<table id="Table_01" width="600px" border="0" cellpadding="0" cellspacing="0" align="center"
style="background: #fff;margin:auto;">
<tbody>
<tr width="100%">
<td width="100%">
<table width="100%" style="margin: auto;">
<tbody>
<tr>
<table width="100%" style="padding: 0px;">
<tbody>
<tr>
<td style="padding: 0px 60px 15px;">
<div
style="width: 95px;height:auto;display: block; margin: 0 auto;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/logomilr1.png"
width="95" height="50" loading="lazy" alt="logo">
</div>
</td>
</tr>
<tr>
<td style="width: 100%;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/line.png"
width="100%" height="1">
</td>
</tr>
</tbody>
</table>
</tr>

<tr>
<td style="padding: 25px 0 0;">
<p style="color: #17479E;
margin-bottom: 15px;
margin-top: 0px;
font-size: 18px;
font-style: normal;
font-weight: 500;
text-align: center;
line-height: 26px;">
Dear HR Team,
</p>
</td>
</tr>
<tr>
<td style="padding: 0 73px 0;">
<p style="color: #001A32;
font-size: 14px;
margin-top: 0px;
text-align: center;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 22px;">
A new job posting has been created and requires your approval
before it goes live on the platform.
</p>
<div style="background: #f8f9fa;
border: 1px solid #e9ecef;
border-radius: 8px;
padding: 20px;
margin: 20px 0;
text-align: center;">
<p style="color: #17479E;
font-size: 16px;
font-weight: 500;
margin: 0 0 10px 0;">
Job Title:
</p>
<p style="color: #001A32;
font-size: 18px;
font-weight: 700;
margin: 0;
line-height: 24px;">
${jobTitle}
</p>
</div>
<p style="color: #001A32;
font-size: 14px;
text-align: center;
margin-top: 20px;
margin-bottom: 30px;
font-style: normal;
font-weight: 400;
line-height: 22px;">
Please log in to the admin panel to review the job details
and approve the posting at your earliest convenience.
</p>
<div style="text-align: center; margin: 30px 0;">
<a href="#" style="background-color: #17479E;
color: white;
padding: 12px 30px;
text-decoration: none;
border-radius: 6px;
font-size: 14px;
font-weight: 500;
display: inline-block;">
Review & Approve Job
</a>
</div>
<p style="color: #001A32;
font-size: 14px;
text-align: center;
margin-top: 30px;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 26px;">
Thank you for your prompt attention to this matter.
<br>
Best regards,<br>
Your Team
</p>
</td>
</tr>
<tr>
<td style="width: 100%;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/line.png"
width="100%" height="1">
</td>
</tr>
<tr>
<td style="margin-top: 30px;">
<table align="center" width="600" border="0" cellpadding="0" cellspacing="0">
<tbody>
<tr>
<td
style="width: auto; text-align: left; margin-right: auto; margin-left: 0;margin-bottom: 40px;">
<p style="color: #17479E;
font-size: 18px;
font-style: normal;
text-align: center;
font-weight: 500;
line-height: 26px;">Registered Office</p>
</td>
</tr>
<tr>
<td style="padding: 0 73px 0;">
<p style="color: #001A32;
font-size: 14px;
margin-top: 0px;
text-align: center;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 26px;">
Indel Money Limited Office No. 301, Floor No. 3,
Sai Arcade,N S Road, Mulund, West Mumbai – 400
080
</p>
</td>
</tr>

</tbody>
</table>
</td>
</tr>
<tr>

<td style="margin: 0px; text-align: right; width:100%; padding: 0;">
<table style="width: 55%;margin: auto;">
<tbody>
<tr>
<td style="width: 35%;">
<table>
<tbody>
<tr>
<td
style="width: 13px; text-align: right; padding: 0px;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/mail2.png"
width="13" height="13"
style="object-fit: contain; margin-top: 3px;">
</td>
<td
style="padding-left: 15px; padding-right: 0px; font-size: 13px; color: #2f2f2f; font-weight: 400; margin: 0px; text-align: left;">

<a href="mailto:care@indelmoney.com"
style="display: block;font-family: 'Open Sans', sans-serif; text-decoration: none; font-size: 14px; color: #444444; font-weight: 400; margin: 0px; text-align: right;">
care@indelmoney.com
</a>
</td>
</tr>
</tbody>
</table>
</td>
<td style="width: 35%;">
<table>
<tbody>
<tr>
<td style="width: 13px; padding: 0px;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/call2.png"
width="13" height="13"
style="object-fit: contain; margin-top: 3px;">
</td>
<td
style="padding-left: 15px; padding-right: 0px; font-size: 13px; color: #2f2f2f; font-weight: 400; margin: 0px; text-align: right;">
<a href="tel:+1800 4253 990"
style="display: block;font-family: 'Open Sans', sans-serif; text-decoration: none; font-size: 14px; color: #444444; font-weight: 400; margin: 0px; text-align: left;">
1800 4253 990
</a>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td style="text-align: center;">
<p
style="font-size: 14px; line-height: 1.5; font-weight: 400; text-align: center; font-family: Arial, Helvetica, sans-serif; color: #827C7C; margin: 20px 0 15px;">
Follow Us on
</p>
</td>
</tr>
<tr>
<td style="text-align: center;">
<table border="0" cellpadding="0" cellspacing="0"
style="padding: 0; width: 30%;margin: 0 auto; display: table">
<tbody>
<tr>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 10px;text-decoration: none; display: inline-block;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/facebook.png "
alt="" width="5" height="10">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 15px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/youTube.png"
alt="" width="15" height="10">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 18px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/instagram. png"
alt="" width="12" height="12">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 18px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/linkedIn.png "
alt="" width="11" height="11">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 21px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/x.png"
alt="" width="11" height="11">
</a>
</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>
</td>
</tr>

</tbody>
</table>
</div>
</body>

</html>
`,
  };

  // await careerTransporter.sendMail(mailOptions);
  try {
    await careerTransporter.sendMail(mailOptions);
    console.log("Email sent successfully");
  } catch (err) {
    console.error("Send failed:", err);
  }
};

const sendPasswordResetEmail = async (email, otp, firstName, intro = "We received a request to reset your password for your Indel Money account.") => {
  const mailOptions = {
    from: process.env.GENERAL_EMAIL_USER,
    to: email,
    subject: "Password Reset - Indel Money",
    html: `<!DOCTYPE html>
<html>

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Password Reset</title>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<style type="text/css">
body,
html {
-webkit-text-size-adjust: 100%;
-ms-text-size-adjust: 100%;
}
</style>

</head>

<body bgcolor="#fff" leftmargin="0" topmargin="0" marginwidth="0" marginheight="0">
<div style="margin:auto;padding: 45px; width:600px;background: #fff;box-shadow: 0 0 52.7px 0 rgba(0, 0, 0, 0.10);">
<table id="Table_01" width="600px" border="0" cellpadding="0" cellspacing="0" align="center"
style="background: #fff;margin:auto;">
<tbody>
<tr width="100%">
<td width="100%">
<table width="100%" style="margin: auto;">
<tbody>
<tr>
<table width="100%" style="padding: 0px;">
<tbody>
<tr>
<td style="padding: 0px 60px 15px;">
<div
style="width: 95px;height:auto;display: block; margin: 0 auto;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/logomilr1.png"
width="95" height="50" loading="lazy" alt="logo">
</div>
</td>
</tr>
<tr>
<td style="width: 100%;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/line.png"
width="100%" height="1">
</td>
</tr>
</tbody>
</table>
</tr>

<tr>
<td style="padding: 25px 0 0;">
<p style="color: #17479E;
margin-bottom: 15px;
margin-top: 0px;
font-size: 18px;
font-style: normal;
font-weight: 500;
text-align: center;
line-height: 26px;">
Hi ${firstName},
</p>
</td>
</tr>
<tr>
<td style="padding: 0 73px 0;">
<p style="color: #001A32;
font-size: 14px;
margin-top: 0px;
text-align: center;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 22px;">
${intro}
</p>
<p style="color: #001A32;
font-size: 14px;
text-align: center;
margin-top: 0px;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 22px;">
Use the following OTP to reset your password:
</p>
<div style="background: #f8f9fa;
border: 2px solid #17479E;
border-radius: 8px;
padding: 20px;
margin: 20px 0;
text-align: center;">
<p style="color: #17479E;
font-size: 16px;
font-weight: 500;
margin: 0 0 10px 0;">
Your OTP Code:
</p>
<p style="color: #001A32;
font-size: 32px;
font-weight: 700;
margin: 0;
line-height: 40px;
letter-spacing: 4px;">
${otp}
</p>
</div>
<p style="color: #001A32;
font-size: 14px;
text-align: center;
margin-top: 20px;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 22px;">
This OTP is valid for 10 minutes. If you didn't request this password reset, please ignore this email.
</p>
<p style="color: #001A32;
font-size: 14px;
text-align: center;
margin-top: 0px;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 26px;">
If you have any questions, please contact our support team.
<br>
Warm regards,
<br>
Team Indel Money
</p>
</td>
</tr>
<tr>
<td style="width: 100%;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/line.png"
width="100%" height="1">
</td>
</tr>
<tr>
<td style="margin-top: 30px;">
<table align="center" width="600" border="0" cellpadding="0" cellspacing="0">
<tbody>
<tr>
<td
style="width: auto; text-align: left; margin-right: auto; margin-left: 0;margin-bottom: 40px;">
<p style="color: #17479E;
font-size: 18px;
font-style: normal;
text-align: center;
font-weight: 500;
line-height: 26px;">Registered Office</p>
</td>
</tr>
<tr>
<td style="padding: 0 73px 0;">
<p style="color: #001A32;
font-size: 14px;
margin-top: 0px;
text-align: center;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 26px;">
Indel Money Limited Office No. 301, Floor No. 3,
Sai Arcade,N S Road, Mulund, West Mumbai – 400
080
</p>
</td>
</tr>

</tbody>
</table>
</td>
</tr>
<tr>

<td style="margin: 0px; text-align: right; width:100%; padding: 0;">
<table style="width: 55%;margin: auto;">
<tbody>
<tr>
<td style="width: 35%;">
<table>
<tbody>
<tr>
<td
style="width: 13px; text-align: right; padding: 0px;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/mail2.png"
width="13" height="13"
style="object-fit: contain; margin-top: 3px;">
</td>
<td
style="padding-left: 15px; padding-right: 0px; font-size: 13px; color: #2f2f2f; font-weight: 400; margin: 0px; text-align: left;">

<a href="mailto:care@indelmoney.com"
style="display: block;font-family: 'Open Sans', sans-serif; text-decoration: none; font-size: 14px; color: #444444; font-weight: 400; margin: 0px; text-align: right;">
care@indelmoney.com
</a>
</td>
</tr>
</tbody>
</table>
</td>
<td style="width: 35%;">
<table>
<tbody>
<tr>
<td style="width: 13px; padding: 0px;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/call2.png"
width="13" height="13"
style="object-fit: contain; margin-top: 3px;">
</td>
<td
style="padding-left: 15px; padding-right: 0px; font-size: 13px; color: #2f2f2f; font-weight: 400; margin: 0px; text-align: right;">
<a href="tel:+1800 4253 990"
style="display: block;font-family: 'Open Sans', sans-serif; text-decoration: none; font-size: 14px; color: #444444; font-weight: 400; margin: 0px; text-align: left;">
1800 4253 990
</a>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td style="text-align: center;">
<p
style="font-size: 14px; line-height: 1.5; font-weight: 400; text-align: center; font-family: Arial, Helvetica, sans-serif; color: #827C7C; margin: 20px 0 15px;">
Follow Us on
</p>
</td>
</tr>
<tr>
<td style="text-align: center;">
<table border="0" cellpadding="0" cellspacing="0"
style="padding: 0; width: 30%;margin: 0 auto; display: table">
<tbody>
<tr>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 10px;text-decoration: none; display: inline-block;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/facebook.png "
alt="" width="5" height="10">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 15px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/youTube.png"
alt="" width="15" height="10">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 18px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/instagram. png"
alt="" width="12" height="12">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 18px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/linkedIn.png "
alt="" width="11" height="11">
</a>
</td>
<td>
<a href="" target="_blank"
style="padding: 0 10px;width: 21px;text-decoration: none; display: inline-block">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/x.png"
alt="" width="11" height="11">
</a>
</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>
</td>
</tr>

</tbody>
</table>
</div>
</body>

</html>
`,
  };

  try {
    await generalTransporter.sendMail(mailOptions);
    console.log("Password reset email sent successfully");
    return true;
  } catch (err) {
    console.error("Password reset email send failed:", err);
    return false;
  }
};

// Shared wrapper reused by the resume-expiry emails below, matching the
// header/footer look of careerMail/sendMailToHRs without re-copying it 3x.
const buildCareerEmailHtml = (heading, bodyHtml) => `<!DOCTYPE html>
<html>

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>emailer</title>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<style type="text/css">
body,
html {
-webkit-text-size-adjust: 100%;
-ms-text-size-adjust: 100%;
}
</style>

</head>

<body bgcolor="#fff" leftmargin="0" topmargin="0" marginwidth="0" marginheight="0">
<div style="margin:auto;padding: 45px; width:600px;background: #fff;box-shadow: 0 0 52.7px 0 rgba(0, 0, 0, 0.10);">
<table id="Table_01" width="600px" border="0" cellpadding="0" cellspacing="0" align="center"
style="background: #fff;margin:auto;">
<tbody>
<tr width="100%">
<td width="100%">
<table width="100%" style="margin: auto;">
<tbody>
<tr>
<table width="100%" style="padding: 0px;">
<tbody>
<tr>
<td style="padding: 0px 60px 15px;">
<div
style="width: 95px;height:auto;display: block; margin: 0 auto;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/logomilr1.png"
width="95" height="50" loading="lazy" alt="logo">
</div>
</td>
</tr>
<tr>
<td style="width: 100%;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/line.png"
width="100%" height="1">
</td>
</tr>
</tbody>
</table>
</tr>

<tr>
<td style="padding: 25px 0 0;">
<p style="color: #17479E;
margin-bottom: 15px;
margin-top: 0px;
font-size: 18px;
font-style: normal;
font-weight: 500;
text-align: center;
line-height: 26px;">
${heading}
</p>
</td>
</tr>
<tr>
<td style="padding: 0 73px 0;">
${bodyHtml}
</td>
</tr>
<tr>
<td style="width: 100%;">
<img src="https://ux.intersmarthosting.in/Mailers/indelmoney/images/line.png"
width="100%" height="1">
</td>
</tr>
</tbody>
</table>
</td>
</tr>

</tbody>
</table>
</div>
</body>

</html>
`;

const resumeExpiryWarningMail = async (email, name, daysLeft = 15) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Your Resume on File is Expiring Soon",
    html: buildCareerEmailHtml(
      `Dear ${name || "Applicant"},`,
      `<p style="color: #001A32;
font-size: 14px;
margin-top: 0px;
text-align: center;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 22px;">
The resume you uploaded to Indel Money Careers will expire in ${daysLeft} days. Once it expires, your application will no longer be considered for future openings.
<br><br>
To keep your application active, please submit a fresh application with an updated resume before it expires.
<br><br>
Warm regards,<br>
Team HR<br>
Indel Money
</p>`,
    ),
  };

  try {
    await careerTransporter.sendMail(mailOptions);
    console.log("Resume expiry warning email sent successfully");
  } catch (err) {
    console.error("Resume expiry warning email send failed:", err);
  }
};

const resumeExpiredMail = async (email, name) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Your Resume Has Expired",
    html: buildCareerEmailHtml(
      `Dear ${name || "Applicant"},`,
      `<p style="color: #001A32;
font-size: 14px;
margin-top: 0px;
text-align: center;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 22px;">
The resume you uploaded to Indel Money Careers has now expired and your application will no longer be considered for current or upcoming openings.
<br><br>
If you are still interested, please submit a fresh application with an updated resume on our careers page.
<br><br>
Warm regards,<br>
Team HR<br>
Indel Money
</p>`,
    ),
  };

  try {
    await careerTransporter.sendMail(mailOptions);
    console.log("Resume expired email sent successfully");
  } catch (err) {
    console.error("Resume expired email send failed:", err);
  }
};

const resumeExpiryHRDigestMail = async (hrEmails, expiredApplicants) => {
  const rows = expiredApplicants
    .map(
      (a) => `<tr>
<td style="padding: 6px 10px; border-bottom: 1px solid #e9ecef; font-size: 13px; color: #001A32;">${a.name || "-"}</td>
<td style="padding: 6px 10px; border-bottom: 1px solid #e9ecef; font-size: 13px; color: #001A32;">${a.email}</td>
<td style="padding: 6px 10px; border-bottom: 1px solid #e9ecef; font-size: 13px; color: #001A32;">${new Date(a.fileUploadedAt).toDateString()}</td>
</tr>`,
    )
    .join("");

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: hrEmails,
    subject: `${expiredApplicants.length} Resume(s) Expired This Week`,
    html: buildCareerEmailHtml(
      "Dear HR Team,",
      `<p style="color: #001A32;
font-size: 14px;
margin-top: 0px;
text-align: center;
margin-bottom: 20px;
font-style: normal;
font-weight: 400;
line-height: 22px;">
The following applicants' resumes have passed the 6-month retention period and their applications have been marked "Resume Expired".
</p>
<table width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #e9ecef; border-radius: 8px; text-align: left; margin-bottom: 20px;">
<thead>
<tr>
<th style="padding: 6px 10px; font-size: 13px; color: #17479E;">Name</th>
<th style="padding: 6px 10px; font-size: 13px; color: #17479E;">Email</th>
<th style="padding: 6px 10px; font-size: 13px; color: #17479E;">Resume Uploaded</th>
</tr>
</thead>
<tbody>
${rows}
</tbody>
</table>`,
    ),
  };

  try {
    await careerTransporter.sendMail(mailOptions);
    console.log("Resume expiry HR digest email sent successfully");
  } catch (err) {
    console.error("Resume expiry HR digest email send failed:", err);
  }
};

// ---------------------------------------------------------------------------
// Admin notification mails: sent to the same mailbox that sends the user mail
// ---------------------------------------------------------------------------

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const toLabel = (key) =>
  String(key)
    .replace(/[_-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (c) => c.toUpperCase());

const isEmptyValue = (value) =>
  value === undefined || value === null || (typeof value === "string" && value.trim() === "");

const formatValue = (value) => {
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
};

const MAILER_IMG = "https://ux.intersmarthosting.in/Mailers/indelmoney/images";

const isLinkValue = (value) => value && typeof value === "object" && typeof value.href === "string";

const renderCellValue = (value) =>
  isLinkValue(value)
    ? `<a href="${escapeHtml(value.href)}" target="_blank" style="color: #17479E; text-decoration: underline; font-weight: 600;">${escapeHtml(value.text || value.href)}</a>`
    : escapeHtml(formatValue(value));

const renderRows = (rows) =>
  rows
    .filter(([, value]) => !isEmptyValue(value))
    .map(
      ([label, value]) => `
<tr>
<td style="padding: 10px 14px; border: 1px solid #DCE4F2; background: #F2F6FC; color: #17479E; font-size: 14px; font-weight: 600; width: 38%; vertical-align: top; line-height: 22px;">${escapeHtml(label)}</td>
<td style="padding: 10px 14px; border: 1px solid #DCE4F2; background: #ffffff; color: #001A32; font-size: 14px; font-weight: 400; white-space: pre-wrap; word-break: break-word; line-height: 22px;">${renderCellValue(value)}</td>
</tr>`
    )
    .join("");

const renderDetailsTable = (rows) => `
<table width="100%" border="0" cellpadding="0" cellspacing="0" style="border-collapse: collapse; font-family: Arial, Helvetica, sans-serif;">
<tbody>
${renderRows(rows)}
</tbody>
</table>`;

/**
 * Builds the admin notification HTML (same look as the client enquiryMail).
 * @param {string} title - heading shown in the mail
 * @param {Array<[string, any]>} rows - main detail rows (empty values are skipped)
 * @param {Array<{title: string, rows: Array<[string, any]>}>} sections - optional extra sections
 */
const buildAdminDetailsHtml = (title, rows, sections = []) => {
  // e.g. "4 December 2026, 10:47 AM"
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
      .formatToParts(new Date())
      .map(({ type, value }) => [type, value])
  );
  const submittedAt = `${parts.day} ${parts.month} ${parts.year}, ${parts.hour}:${parts.minute} ${String(parts.dayPeriod).toUpperCase()}`;
  const allRows = [...rows, ["Submitted At (IST)", submittedAt]];

  const sectionsHtml = sections
    .filter((section) => section.rows.some(([, value]) => !isEmptyValue(value)))
    .map(
      (section) => `
<tr>
<td style="padding: 25px 40px 10px;">
<p style="color: #17479E; margin: 0; font-size: 16px; font-weight: 500; text-align: left; line-height: 24px;">${escapeHtml(section.title)}</p>
</td>
</tr>
<tr>
<td style="padding: 0 40px;">
${renderDetailsTable(section.rows)}
</td>
</tr>`
    )
    .join("");

  return `
<!DOCTYPE html>
<html>

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(title)}</title>
<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
<style type="text/css">
body,
html {
-webkit-text-size-adjust: 100%;
-ms-text-size-adjust: 100%;
}
</style>
</head>

<body bgcolor="#fff" leftmargin="0" topmargin="0" marginwidth="0" marginheight="0" style="font-family: Arial, Helvetica, sans-serif;">
<div style="margin:auto;padding: 45px; width:600px;background: #fff;box-shadow: 0 0 52.7px 0 rgba(0, 0, 0, 0.10);">
<table width="600px" border="0" cellpadding="0" cellspacing="0" align="center" style="background: #fff;margin:auto;">
<tbody>

<tr>
<td style="padding: 0px 60px 15px;">
<div style="width: 95px;height:auto;display: block; margin: 0 auto;">
<img src="${MAILER_IMG}/logomilr1.png" width="95" height="50" alt="Indel Money">
</div>
</td>
</tr>
<tr>
<td style="width: 100%;">
<img src="${MAILER_IMG}/line.png" width="100%" height="1" alt="">
</td>
</tr>

<tr>
<td style="padding: 25px 0 0;">
<p style="color: #17479E; margin-bottom: 15px; margin-top: 0px; font-size: 18px; font-style: normal; font-weight: 500; text-align: center; line-height: 26px;">
${escapeHtml(title)}
</p>
</td>
</tr>
<tr>
<td style="padding: 0 73px 20px;">
<table width="100%" border="0" cellpadding="0" cellspacing="0" style="background: #F2F6FC; border-left: 3px solid #17479E;">
<tbody>
<tr>
<td style="padding: 12px 16px; text-align: center;">
<p style="color: #001A32; font-size: 14px; font-weight: 400; margin: 0; line-height: 22px;">
A new submission has been received from the website.<br>Details entered by the user are below.
</p>
</td>
</tr>
</tbody>
</table>
</td>
</tr>

<tr>
<td style="padding: 0 40px;">
${renderDetailsTable(allRows)}
</td>
</tr>
${sectionsHtml}

<tr>
<td style="padding: 30px 0 0; width: 100%;">
<img src="${MAILER_IMG}/line.png" width="100%" height="1" alt="">
</td>
</tr>
<tr>
<td>
<table align="center" width="600" border="0" cellpadding="0" cellspacing="0">
<tbody>
<tr>
<td>
<p style="color: #17479E; font-size: 18px; font-style: normal; text-align: center; font-weight: 500; line-height: 26px;">Registered Office</p>
</td>
</tr>
<tr>
<td style="padding: 0 73px 0;">
<p style="color: #001A32; font-size: 14px; margin-top: 0px; text-align: center; margin-bottom: 20px; font-style: normal; font-weight: 400; line-height: 26px;">
Indel Money Limited Office No. 301, Floor No. 3,
Sai Arcade,N S Road, Mulund, West Mumbai – 400
080
</p>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td style="margin: 0px; width:100%; padding: 0;">
<table style="width: 55%;margin: auto;">
<tbody>
<tr>
<td style="width: 35%;">
<table>
<tbody>
<tr>
<td style="width: 13px; text-align: right; padding: 0px;">
<img src="${MAILER_IMG}/mail2.png" width="13" height="13" style="object-fit: contain; margin-top: 3px;" alt="">
</td>
<td style="padding-left: 15px; padding-right: 0px;">
<a href="mailto:care@indelmoney.com" style="display: block;font-family: 'Open Sans', sans-serif; text-decoration: none; font-size: 14px; color: #444444; font-weight: 400; margin: 0px;">
care@indelmoney.com
</a>
</td>
</tr>
</tbody>
</table>
</td>
<td style="width: 35%;">
<table>
<tbody>
<tr>
<td style="width: 13px; padding: 0px;">
<img src="${MAILER_IMG}/call2.png" width="13" height="13" style="object-fit: contain; margin-top: 3px;" alt="">
</td>
<td style="padding-left: 15px; padding-right: 0px;">
<a href="tel:18004253990" style="display: block;font-family: 'Open Sans', sans-serif; text-decoration: none; font-size: 14px; color: #444444; font-weight: 400; margin: 0px;">
1800 4253 990
</a>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td style="text-align: center;">
<p style="font-size: 14px; line-height: 1.5; font-weight: 400; text-align: center; color: #827C7C; margin: 20px 0 15px;">
Follow Us on
</p>
</td>
</tr>
<tr>
<td style="text-align: center;">
<table border="0" cellpadding="0" cellspacing="0" style="padding: 0; width: 30%;margin: 0 auto; display: table">
<tbody>
<tr>
<td><a href="" target="_blank" style="padding: 0 10px;width: 10px;text-decoration: none; display: inline-block;"><img src="${MAILER_IMG}/facebook.png" alt="" width="5" height="10"></a></td>
<td><a href="" target="_blank" style="padding: 0 10px;width: 15px;text-decoration: none; display: inline-block"><img src="${MAILER_IMG}/youTube.png" alt="" width="15" height="10"></a></td>
<td><a href="" target="_blank" style="padding: 0 10px;width: 18px;text-decoration: none; display: inline-block"><img src="${MAILER_IMG}/instagram.png" alt="" width="12" height="12"></a></td>
<td><a href="" target="_blank" style="padding: 0 10px;width: 18px;text-decoration: none; display: inline-block"><img src="${MAILER_IMG}/linkedIn.png" alt="" width="11" height="11"></a></td>
<td><a href="" target="_blank" style="padding: 0 10px;width: 21px;text-decoration: none; display: inline-block"><img src="${MAILER_IMG}/x.png" alt="" width="11" height="11"></a></td>
</tr>
</tbody>
</table>
</td>
</tr>
<tr>
<td style="text-align: center; padding-top: 15px;">
<p style="font-size: 12px; color: #827C7C; margin: 0;">This is an automated admin notification from the Indel Money website.</p>
</td>
</tr>

</tbody>
</table>
</div>
</body>

</html>`;
};


// Admin copy of enquiryMail (General Enquiry, Gold Loan Calculator, EMI Calculator, Contact Us)
const adminEnquiryMail = async (enquiry, serviceTypeName) => {
  const formName = ENQUIRY_FORM_LABELS[enquiry.enquiry_type] || "Enquiry";
  const details =
    enquiry.enquiry_type_details && typeof enquiry.enquiry_type_details === "object"
      ? Object.entries(enquiry.enquiry_type_details).map(([key, value]) => [toLabel(key), value])
      : [];

  const mailOptions = {
    from: process.env.GENERAL_EMAIL_USER,
    to: process.env.GENERAL_EMAIL_USER,
    ...(enquiry.email ? { replyTo: enquiry.email } : {}),
    subject: `New ${formName} – ${enquiry.name || ""} (${enquiry.phone || ""})`,
    html: buildAdminDetailsHtml(
      `New ${formName}`,
      [
        ["Enquiry Type", formName],
        ["Name", enquiry.name],
        ["Phone", enquiry.phone],
        ["Email", enquiry.email],
        ["City", enquiry.city],
        ["Subject", enquiry.subject],
        ["Service Type", serviceTypeName],
        ["Message", enquiry.message],
        ["Enquiry ID", enquiry.id],
      ],
      [{ title: "Calculator Details", rows: details }]
    ),
  };

  try {
    await generalTransporter.sendMail(mailOptions);
    console.log("Admin enquiry email sent successfully");
  } catch (err) {
    console.error("Admin enquiry email send failed:", err);
  }
};

// Admin notification for the home banner enquiry form
const adminBannerEnquiryMail = async (enquiry, stateName) => {
  const mailOptions = {
    from: process.env.GENERAL_EMAIL_USER,
    to: process.env.GENERAL_EMAIL_USER,
    subject: `New Home Banner Enquiry – ${enquiry.name || ""} (${enquiry.phone || ""})`,
    html: buildAdminDetailsHtml("New Home Banner Enquiry", [
      ["Name", enquiry.name],
      ["Phone", enquiry.phone],
      ["State", stateName],
      ["Pincode", enquiry.pincode],
      ["Enquiry ID", enquiry.id],
    ]),
  };

  try {
    await generalTransporter.sendMail(mailOptions);
    console.log("Admin banner enquiry email sent successfully");
  } catch (err) {
    console.error("Admin banner enquiry email send failed:", err);
  }
};

// Admin copy of newsLetterConfirmation
const adminNewsletterMail = async (email) => {
  const mailOptions = {
    from: process.env.GENERAL_EMAIL_USER,
    to: process.env.GENERAL_EMAIL_USER,
    replyTo: email,
    subject: `New Newsletter Subscription – ${email}`,
    html: buildAdminDetailsHtml("New Newsletter Subscription", [["Email", email]]),
  };

  try {
    await generalTransporter.sendMail(mailOptions);
    console.log("Admin newsletter email sent successfully");
  } catch (err) {
    console.error("Admin newsletter email send failed:", err);
  }
};

// Admin copy of careerMail (job application / general application)
// Preferred locations/states/district live in join tables, so they are not on
// the applicant row passed in — load them by applicant id.
const loadApplicantPreferences = async (applicantId) => {
  if (!applicantId) return {};
  try {
    const { models } = require("../models"); // lazy require avoids a circular import
    const record = await models.Applicants.findByPk(applicantId, {
      attributes: ["id"],
      include: [
        { model: models.CareerLocations, as: "preferredLocations", attributes: ["location_name"], through: { attributes: [] } },
        { model: models.CareerStates, as: "preferredStates", attributes: ["state_name"], through: { attributes: [] } },
        {
          model: models.ApplicantDistricts,
          as: "preferredDistricts",
          include: [{ model: models.Districts, as: "district", attributes: ["district_name"] }],
        },
      ],
    });
    const join = (items, key) => (items || []).map((i) => i?.[key]).filter(Boolean).join(", ") || null;
    return {
      locations: join(record?.preferredLocations, "location_name"),
      states: join(record?.preferredStates, "state_name"),
      district: record?.preferredDistricts?.district?.district_name || null,
    };
  } catch (err) {
    console.error("Failed to load applicant preferences for admin mail:", err);
    return {};
  }
};

const adminCareerMail = async (applicant, { applicationType = "Application", jobTitle, roleName } = {}) => {
  const prefs = await loadApplicantPreferences(applicant?.id);
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_USER,
    ...(applicant?.email ? { replyTo: applicant.email } : {}),
    subject: `New ${applicationType} – ${applicant?.name || ""}${jobTitle ? ` (${jobTitle})` : ""}`,
    html: buildAdminDetailsHtml(`New ${applicationType}`, [
      ["Application Type", applicationType],
      ["Job Title", jobTitle],
      ["Preferred Role", roleName],
      ["Name", applicant?.name],
      ["Email", applicant?.email],
      ["Phone", applicant?.phone],
      ["Age", applicant?.age],
      ["Current Location", applicant?.current_location],
      ["Preferred Location(s)", prefs.locations],
      ["Preferred State(s)", prefs.states],
      ["Preferred District", prefs.district],
      ["Notice Period", applicant?.notice_period],
      ["Current Salary", applicant?.current_salary],
      ["Expected Salary", applicant?.expected_salary],
      ["Referred Employee Name", applicant?.referred_employee_name],
      ["Employee Referral Code", applicant?.employee_referral_code],
      // No direct link: resume files require a staff login.
      ["Resume", applicant?.file ? "Uploaded – view in admin panel" : null],
      ["Applicant ID", applicant?.id],
    ]),
  };

  try {
    await careerTransporter.sendMail(mailOptions);
    console.log("Admin career email sent successfully");
  } catch (err) {
    console.error("Admin career email send failed:", err);
  }
};

module.exports = {
  adminEnquiryMail,
  adminBannerEnquiryMail,
  adminNewsletterMail,
  adminCareerMail,
  sendOtpEmail,
  newsLetterConfirmation,
  enquiryMail,
  careerMail,
  sendMailToHRs,
  sendPasswordResetEmail,
  resumeExpiryWarningMail,
  resumeExpiredMail,
  resumeExpiryHRDigestMail,
};
