import * as dotenv from 'dotenv'
import * as functions from 'firebase-functions'

dotenv.config()
const Logger = functions.logger

const normalizeEnvironment = (value?: string) => {
  const normalized = String(value || '').trim().toLowerCase()
  if (normalized === 'sandbox' || normalized === 'test' || normalized === 'local') {
    return 'sandbox'
  }
  if (normalized === 'prod' || normalized === 'production' || normalized === 'live') {
    return 'prod'
  }
  return 'prod'
}

export const ENVIRONMENT = normalizeEnvironment(process.env.ENVIRONMENT)

Logger.log('Environment:', ENVIRONMENT)

export const PAYPAL_CLIENT_ID = ENVIRONMENT === 'sandbox' ? process.env.PAYPAL_CLIENT_ID_TESTE : process.env.PAYPAL_CLIENT_ID
export const PAYPAL_CLIENT_SECRET = ENVIRONMENT === 'sandbox' ? process.env.PAYPAL_CLIENT_SECRET_TESTE : process.env.PAYPAL_CLIENT_SECRET

export const URL = process.env.URL


export const EMAIL = process.env.EMAIL
export const PASSWORD = process.env.PASSWORD

export const MERCADO_PAGO_ACCESS_TOKEN = ENVIRONMENT === 'sandbox' ? process.env.MERCADO_PAGO_ACCESS_TOKEN_TESTE : process.env.MERCADO_PAGO_ACCESS_TOKEN
