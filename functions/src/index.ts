import * as Pay from './pay/index'
import * as WebhookPay from './pay/webhook'
import * as MercadoPago from './pay/mercadopago'

// import * as Email from './email/index'

export const ordersPay = Pay.ordersPay
export const capturePay = Pay.capturePay
export const webhookPay = WebhookPay.webhookPay

export const createPaymentIntent = MercadoPago.createPaymentIntent
