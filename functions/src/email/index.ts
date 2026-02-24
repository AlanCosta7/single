import { functions } from '../commons-init'
import * as constants from '../constants'

const nodemailer = require("nodemailer");

const EMAIL = constants.EMAIL
const PASSWORD = constants.PASSWORD

const Logger = functions.logger

let transporter = nodemailer.createTransport({
  host: "smtpout.secureserver.net",
  port: 587,
  secure: false, // upgrade later with STARTTLS
  auth: {
    user: EMAIL,
    pass: PASSWORD
  },
})

export const sendContato = functions.https.onCall( async (data:any, context:any) => {
  return sendEmail(data)
})

async function sendEmail(data:any) {

  let email = data.email
  let subject = data.subject
  let html = data.html
  let text = data.text

  const msg = {
    from: `<${EMAIL}>`,
    to: email,
    cc: 'singleboards@usa.com',
    subject: subject,
    text: text,
    html: html,
  }

  await transporter.sendMail(msg)
    .then((response:any) => {
      Logger.log(response)
    })
    .catch((error:any) => {
      Logger.error(error.response.body.errors)
    })

  return 'mensagem enviada com sucesso'
}

