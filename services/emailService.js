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
  general: "Quick Enquiry",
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

const sendPasswordResetEmail = async (email, otp, firstName) => {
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
We received a request to reset your password for your Indel Money account.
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
  } catch (err) {
    console.error("Password reset email send failed:", err);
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

module.exports = {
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
