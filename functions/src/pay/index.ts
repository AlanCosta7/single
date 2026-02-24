import { functions } from '../commons-init'
import * as constants from '../constants'
import axios from 'axios'
import { uid } from 'uid/single';

const DEFAULT_ENVIRONMENT = constants.ENVIRONMENT

const Logger = functions.logger

export const ordersPay = functions.https.onCall( async (data:any, context:any) => {
  try {
    // use the cart information passed from the front-end to calculate the order amount detals
    const config = getPayPalConfig()

    Logger.log('ordersPay config:', config)

    const { jsonResponse, httpStatusCode } = await createOrder(data, config);
    return {status: httpStatusCode, response: jsonResponse}
  } catch (error:any) {
    Logger.error("Failed to create order:", error?.response?.data || error?.message || error);
    return {status: 500, response: "Failed to create order."}

  }

})

export const capturePay = functions.https.onCall( async (data:any, context:any) => {

  try {
    const config = getPayPalConfig()

    Logger.log('capturePay config:', config)

    const { jsonResponse, httpStatusCode } = await captureOrder(data.orderID, config);
    return {status: httpStatusCode, response: jsonResponse}
  } catch (error:any) {
    Logger.error("Failed to capture pay:", error?.response?.data || error?.message || error);
    return {status: 500, response: { error: "Failed to capture order." }}

  }
})

export const getPay = functions.https.onCall( async (data:any, context:any) => {
  try {
    // use the cart information passed from the front-end to calculate the order amount detals
    const config = getPayPalConfig()

    Logger.log('getPay config:', config)

    const { jsonResponse, httpStatusCode } = await getOrder(data, config);
    return {status: httpStatusCode, response: jsonResponse}
  } catch (error:any) {
    Logger.error("Failed to create order:", error?.response?.data || error?.message || error);
    return {status: 500, response: "Failed to create order."}

  }

})



const getPayPalConfig = () => {
  const sandbox = DEFAULT_ENVIRONMENT === 'sandbox'
  // Logger.log('normalized environment:', env, 'sandbox mode:', sandbox)

  const clientId = sandbox
    ? (process.env.PAYPAL_CLIENT_ID_TESTE || process.env.PAYPAL_CLIENT_ID)
    : process.env.PAYPAL_CLIENT_ID
  const clientSecret = sandbox
    ? (process.env.PAYPAL_CLIENT_SECRET_TESTE || process.env.PAYPAL_CLIENT_SECRET)
    : process.env.PAYPAL_CLIENT_SECRET

  Logger.log('sandbox mode:', sandbox, 'DEFAULT_ENVIRONMENT', DEFAULT_ENVIRONMENT)

  return {
    environment: DEFAULT_ENVIRONMENT,
    base: sandbox ? 'https://api-m.sandbox.paypal.com' : 'https://api-m.paypal.com',
    clientId,
    clientSecret,
  }
}

const toMoney = (value:any) => {
  const amount = Number(value)
  if (!Number.isFinite(amount) || amount <= 0) {
    return '0.00'
  }
  return amount.toFixed(2)
}

const generateAccessToken = async (config:any) => {
  try {
    if (!config.clientId || !config.clientSecret) {
      throw new Error("MISSING_API_CREDENTIALS");
    }
    const auth = Buffer.from(
      config.clientId + ":" + config.clientSecret,
    ).toString("base64");
    const response = await axios(`${config.base}/v1/oauth2/token`, {
      method: "POST",
      data: "grant_type=client_credentials",
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    Logger.log("generateAccessToken env:", config);
    const data:any = await response.data;

    return data.access_token;
  } catch (error:any) {
    Logger.error("Failed to generate Access Token:", error?.response?.data || error?.message || error);
    throw error
  }
};

const createOrder = async (data:any, config:any) => {
  const items = (data?.items || []).map((m:any, idx:number) => {
    const quantity = String(m?.amount || 1)
    const unitAmount = toMoney(m?.valor)
    return {
      name: String(m?.title || `Item ${idx + 1}`).slice(0, 127),
      description: String(m?.description || '').slice(0, 127),
      quantity,
      unit_amount: {
        currency_code: "USD",
        value: unitAmount,
      },
      category: "DIGITAL_GOODS",
    }
  }).filter((item:any) => item.unit_amount.value !== '0.00')

  const totalFromItems = items.reduce((acc:number, item:any) => {
    return acc + (Number(item.unit_amount.value) * Number(item.quantity))
  }, 0)
  const total = totalFromItems > 0 ? totalFromItems.toFixed(2) : toMoney(data?.valor)

  // use the cart information passed from the front-end to calculate the purchase unit details
  Logger.log(
    "shopping cart information passed from the frontend createOrder() callback:",
    { total, items: items.length, environment: config.environment },
  );

  const accessToken = await generateAccessToken(config);
  const url = `${config.base}/v2/checkout/orders`;
  const purchaseUnit:any = {
    reference_id: uid(),
    amount: {
      currency_code: "USD",
      value: total,
    },
  }

  if (items.length > 0) {
    purchaseUnit.amount.breakdown = {
      item_total: {
        currency_code: "USD",
        value: total,
      },
    }
    purchaseUnit.items = items
  }

  const payload = {
    intent: "CAPTURE",
    purchase_units: [purchaseUnit],
  };

  const response = await axios(url, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      Prefer: "return=representation",
      // Uncomment one of these to force an error for negative testing (in sandbox mode only). Documentation:
      // https://developer.paypal.com/tools/sandbox/negative-testing/request-headers/
      // "PayPal-Mock-Response": '{"mock_application_codes": "MISSING_REQUIRED_PARAMETER"}'
      // "PayPal-Mock-Response": '{"mock_application_codes": "PERMISSION_DENIED"}'
      // "PayPal-Mock-Response": '{"mock_application_codes": "INTERNAL_SERVER_ERROR"}'
    },
    method: "POST",
    data: payload,
  });

  return handleResponse(response);
};

const captureOrder = async (orderID:any, config:any) => {
  const accessToken = await generateAccessToken(config);
  const url = `${config.base}/v2/checkout/orders/${orderID}/capture`;

  const response = await axios(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      // Uncomment one of these to force an error for negative testing (in sandbox mode only). Documentation:
      // https://developer.paypal.com/tools/sandbox/negative-testing/request-headers/
      // "PayPal-Mock-Response": '{"mock_application_codes": "INSTRUMENT_DECLINED"}'
      // "PayPal-Mock-Response": '{"mock_application_codes": "TRANSACTION_REFUSED"}'
      // "PayPal-Mock-Response": '{"mock_application_codes": "INTERNAL_SERVER_ERROR"}'
    },
  });

  return handleResponse(response);
};

const getOrder = async (id:any, config:any) => {

  // use the cart information passed from the front-end to calculate the purchase unit details
  Logger.log(
    "Order:",
    id,
  );

  const accessToken = await generateAccessToken(config);
  const url = `${config.base}/v2/checkout/orders/${id}`;

  const response = await axios(url, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
      // Uncomment one of these to force an error for negative testing (in sandbox mode only). Documentation:
      // https://developer.paypal.com/tools/sandbox/negative-testing/request-headers/
      // "PayPal-Mock-Response": '{"mock_application_codes": "MISSING_REQUIRED_PARAMETER"}'
      // "PayPal-Mock-Response": '{"mock_application_codes": "PERMISSION_DENIED"}'
      // "PayPal-Mock-Response": '{"mock_application_codes": "INTERNAL_SERVER_ERROR"}'
    },
    method: "GET",
  });

  return handleResponse(response);
};

async function handleResponse(response:any) {
  return {
    jsonResponse: response.data,
    httpStatusCode: response.status,
  };
}
