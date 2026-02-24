import { functions, firestore } from '../commons-init'
import * as constants from '../constants'
import { Payment, MercadoPagoConfig } from 'mercadopago';

const nodemailer = require("nodemailer");

const ACCESS_TOKEN:any = constants.MERCADO_PAGO_ACCESS_TOKEN
const client = new MercadoPagoConfig({ accessToken: ACCESS_TOKEN });
const payments:any = new Payment(client);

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

const express = require('express');
const cors = require('cors');

const app = express();

// Automatically allow cross-origin requests
app.use(cors({ origin: true }));

app.post('/', async(req:any, res:any) => {
  Logger.log('webhookPay:', req.body)
  let event_type = req.body.event_type
  const date = new Date();

  if(event_type == 'CHECKOUT.ORDER.APPROVED') {
    const purchase_units = req.body.resource.purchase_units[0]

    const orderID = req.body.resource.id
    const status = req.body.resource.status

    const name = purchase_units.shipping.name.full_name
    const email = req.body.resource.payer.email_address
    let valor:any = 0
    const address = `${purchase_units.shipping.address.address_line_1}, ${purchase_units.shipping.address.admin_area_1}, ${purchase_units.shipping.address.admin_area_2}, ${purchase_units.shipping.address.country_code}, ${purchase_units.shipping.address.postal_code} `

    let purchaseArray:any = []

    for (let i = 0; i < req.body.resource.purchase_units.length; i++) {
      const amount = req.body.resource.purchase_units[i].description.split(' # ')[0]
      const id = req.body.resource.purchase_units[i].description.split(' # ')[1]
      const description = req.body.resource.purchase_units[i].description.split(' # ')[2]

      let dataProduct:any = await getDoc({
        collection: 'produtos',
        id: id
      })

      valor = Number(valor) + Number(req.body.resource.purchase_units[i].amount.value)
      dataProduct.data.amount = amount
      dataProduct.data.description = description

      purchaseArray.push({
        id: dataProduct.id,
        title: dataProduct.data.title,
        quantity: Number(dataProduct.data.amount),
        img: dataProduct.data.img,
        unit_price: `$${req.body.resource.purchase_units[i].amount.value}`
      })

    }

    let val = {
      _createdAt: date,
      _updatedAt: null,
      address: address,
      email: email,
      name: name,
      tel: null,
      orderID: orderID,
      status: status,
      items: purchaseArray,
      valor: valor
    }

    Logger.log('webhookPay val:', val)

    await setPedido(val, 'pedido')

    let subject = `Order Confirmation - Thank You for Your Purchase!`
    let html = `
      <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Order Confirmation</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background-color: #f9f9f9;
                    margin: 0;
                    padding: 0;
                }
                .container {
                    width: 100%;
                    max-width: 600px;
                    margin: 0 auto;
                    background-color: #ffffff;
                    padding: 20px;
                    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                }
                .header {
                    text-align: center;
                }
                .header img {
                    max-width: 150px;
                }
                .content {
                    margin: 20px 0;
                }
                .order-details {
                    width: 100%;
                    border-collapse: collapse;
                    margin-bottom: 20px;
                }
                .order-details th, .order-details td {
                    border: 1px solid #dddddd;
                    padding: 8px;
                    text-align: left;
                }
                .order-details th {
                    background-color: #f2f2f2;
                }
                .footer {
                    text-align: center;
                    font-size: 12px;
                    color: #777777;
                }
                .footer a {
                    color: #007BFF;
                    text-decoration: none;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <img src="https://firebasestorage.googleapis.com/v0/b/quality-upholstery.appspot.com/o/single%2Flogo.single_400x400.webp?alt=media&token=c16baeeb-26f6-4f5b-aeb9-cdef0e24f3eb" alt="Company Logo">
                </div>
                <div class="content">
                    <h2>Order Confirmation - Thank You for Your Purchase!</h2>
                    <p>Dear ${name},</p>
                    <p>Thank you for shopping with Single! We are delighted to confirm your purchase. Below are the details of your order:</p>
                    <h3>Order ID: ${orderID}</h3>
                    <table class="order-details">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Amount</th>
                                <th>Price</th>
                                <th>Image</th>
                            </tr>
                        </thead>
                        ${generateOrderTable(purchaseArray)}
                    </table>
                    <h6>Total amount paid:$${valor}</h6>
                    <p>Your order is being processed and you will receive a notification once it has been shipped.</p>
                    <h3>Shipping Information:</h3>
                    <p>${address}</p>
                    <p>If you have any questions or need further assistance, please feel free to contact our customer support team at <a href="mailto:support@singleboards.co">support@singleboards.co</a> or call us at <a href="tel:+19414486093">+1 941 448-6093</a>.</p>
                    <p>Thank you for choosing Single. We hope you enjoy your purchase!</p>
                </div>
                <div class="footer">
                    <p>1950 Whitfield Park Drive, A-2, Sarasota, FL 34243, United States</p>
                    <p><a href="https://singleboards.co">singleboards.co</a></p>
                </div>
            </div>
        </body>
        </html>
    `

    await sendEmail({
      email: email,
      subject: subject,
      html: html,
    })

  } else {
    let id = req.body.data.id

    await payments.get({
      id: id,
    }).then(async(result:any) => {

      Logger.log("webhookPay Result", result)
      let payer = result.additional_info.payer
      let name:any = `${payer.first_name} ${payer.last_name}`
      let email:any = result.metadata.email
      let valor:any = result.transaction_amount
      let installment_amount:any = result.transaction_details.installment_amount
      let installments:any = result.installments
      let status:any = result.status

      let address:any = result.metadata.address
      let purchaseArray:any = result.metadata.items
      let tel:any = result.metadata.tel

      let val = {
        _createdAt: date,
        address: address,
        _updatedAt: null,
        email: email,
        name: name,
        tel: tel,
        orderID: id,
        status: status,
        items: purchaseArray,
        valor: valor
      }

      Logger.log('webhookPay val:', val)

      await setPedido(val, 'pedido')

      let subject = `Order Confirmation - Thank You for Your Purchase!`
      let html = `
        <!DOCTYPE html>
          <html lang="en">
          <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <title>Order Confirmation</title>
              <style>
                  body {
                      font-family: Arial, sans-serif;
                      background-color: #f9f9f9;
                      margin: 0;
                      padding: 0;
                  }
                  .container {
                      width: 100%;
                      max-width: 600px;
                      margin: 0 auto;
                      background-color: #ffffff;
                      padding: 20px;
                      box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                  }
                  .header {
                      text-align: center;
                  }
                  .header img {
                      max-width: 150px;
                  }
                  .content {
                      margin: 20px 0;
                  }
                  .order-details {
                      width: 100%;
                      border-collapse: collapse;
                      margin-bottom: 20px;
                  }
                  .order-details th, .order-details td {
                      border: 1px solid #dddddd;
                      padding: 8px;
                      text-align: left;
                  }
                  .order-details th {
                      background-color: #f2f2f2;
                  }
                  .footer {
                      text-align: center;
                      font-size: 12px;
                      color: #777777;
                  }
                  .footer a {
                      color: #007BFF;
                      text-decoration: none;
                  }
              </style>
          </head>
          <body>
              <div class="container">
                  <div class="header">
                      <img src="https://firebasestorage.googleapis.com/v0/b/quality-upholstery.appspot.com/o/single%2Flogo.single_400x400.webp?alt=media&token=c16baeeb-26f6-4f5b-aeb9-cdef0e24f3eb" alt="Company Logo">
                  </div>
                  <div class="content">
                      <h2>Order Confirmation - Thank You for Your Purchase!</h2>
                      <p>Dear ${name},</p>
                      <p>Thank you for shopping with Single! We are delighted to confirm your purchase. Below are the details of your order:</p>
                      <h3>Order ID: ${id}</h3>
                      <table class="order-details">
                          <thead>
                              <tr>
                                  <th>Title</th>
                                  <th>Description</th>
                                  <th>Amount</th>
                                  <th>Price</th>
                                  <th>Image</th>
                              </tr>
                          </thead>
                          ${generateOrderTable(purchaseArray)}
                      </table>

                      <h6>Installments: ${installments}</h6>
                      <h6>Installment amount: R$${installment_amount}</h6>

                      <h6>Total amount paid:R$${valor}</h6>
                      <p>Your order is being processed and you will receive a notification once it has been shipped.</p>
                      <h3>Shipping Information:</h3>
                      <p>${address}</p>
                      <p>If you have any questions or need further assistance, please feel free to contact our customer support team at <a href="mailto:support@singleboards.co">support@singleboards.co</a> or call us at <a href="tel:+19414486093">+1 941 448-6093</a>.</p>
                      <p>Thank you for choosing Single. We hope you enjoy your purchase!</p>
                  </div>
                  <div class="footer">
                      <p>1950 Whitfield Park Drive, A-2, Sarasota, FL 34243, United States</p>
                      <p><a href="https://singleboards.co">singleboards.co</a></p>
                  </div>
              </div>
          </body>
          </html>
      `

      await sendEmail({
        email: email,
        subject: subject,
        html: html,
      })

      return result
    }).catch((err:any) => {
      Logger.log("Error", err)
      return err

    });

  }

  res.send()
});

async function getDoc(payload:any) {
  const docRef = firestore.collection(payload.collection).doc(payload.id);
  const doc = await docRef.get();
  if (!doc.exists) {
    console.log('No such document!', payload.id);
    return null
  } else {
    console.log('No such document!', doc.id);

    return {
      data: doc.data(),
      id: doc.id
    }
  }
}

async function setPedido(data:any, collection:any) {
  Logger.log('setPedido', data, collection)
  try {
    const docRef:any = firestore.collection(collection)
    return await docRef.add(data)
  } catch (error) {
    Logger.log(error)
    return {error: error}
  }
}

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

function generateOrderTable(purchaseArray:any) {
  // Create a variable to store the table rows
  let tableRows = '';

  // Loop through each item in the purchase array
  purchaseArray.forEach((item:any) => {
      tableRows += `
          <tr>
              <td>${item.data.title}</td>
              <td>${item.data.description}</td>
              <td>${item.data.quantity}</td>
              <td>${item.data.unit_price}</td>
              <td><img src="${item.data.img}" alt="${item.data.title}" style="max-width: 50px;"></td>
          </tr>
      `;
  });

  // Wrap the table rows in tbody tags
  let tableBody = `
      <tbody>
          ${tableRows}
      </tbody>
  `;

  // Return the complete table body
  return tableBody;
}

export const webhookPay = functions.https.onRequest(app);
