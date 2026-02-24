/* eslint-disable camelcase */
import { functions, firestore } from '../commons-init'
import * as constants from '../constants'

import { Payment, MercadoPagoConfig } from 'mercadopago';

const Logger = functions.logger

const ACCESS_TOKEN:any = constants.MERCADO_PAGO_ACCESS_TOKEN
const client = new MercadoPagoConfig({ accessToken: ACCESS_TOKEN });
const payments = new Payment(client);

// Cria um pagamento via cartão de crédito e salva a compra no firestore
export const createPaymentIntent = functions.https.onCall(async (data:any, context: any) => {
  Logger.log('ACCESS_TOKEN', ACCESS_TOKEN)

  Logger.log('createPaymentIntent', data)

  let items_produto:any = data.carrinho
  let listaCarrinho:any = []
  let lista:any = []
  let first_name:any = data.cardholderName.split(' ')[0]
  let last_name:any = data.cardholderName.split(' ')[1]
  let tel:any = data.user.phoneNumber

  for (let i = 0; i < items_produto.length; i++) {
    const el:any = items_produto[i];
    Logger.log('el:', el)

    await firestore.collection('produtos').doc(el.id)
    .get().then(async (doc:any) => {
      if (doc.exists) {

        const dataProduto:any = doc.data()
        let val = Number(dataProduto.valor_br)

        listaCarrinho.push({
          id: doc.id,
          title: dataProduto.title,
          description: el.description,
          quantity: Number(el.amount),
          unit_price: Number(val)
        })

        lista.push({
          id: doc.id,
          data: {
            title: dataProduto.title,
            description: el.description,
            quantity: Number(el.amount),
            img: dataProduto.img,
            unit_price: `R$${val}`
          }
        })
      } else {
        Logger.log('No such document!')
      }

    })
  }

  Logger.log('listaCarrinho', listaCarrinho)

  let installments = data.installments?Number(data.installments):null

  let databody:any = {
    additional_info: {
      items: listaCarrinho,
      payer: {
        first_name: first_name,
        last_name: last_name,
        address: {
          zip_code: data.user.cep,
          street_name: data.user.rua,
          street_number: data.user.numero
        }
      },
      shipments: {
        receiver_address: {
          zip_code: data.user.cep,
          state_name: data.user.uf,
          city_name: data.user.cidade,
          street_name: data.user.rua,
          street_number: data.user.numero
        }
      }
    },
    metadata: {
      items: lista,
      tel: tel,
      email: data.payer.email,
      address: `${data.user.rua}, ${data.user.numero}, ${data.user.complemento},  ${data.user.bairro}, ${data.user.cidade}/${data.user.uf}, ${data.user.cep}`,
    },
    installments: installments,
    issuer_id: data.issuer_id,
    payer: {
      email: data.payer.email,
      identification: data.payer.identification,
      first_name: first_name,
      last_name: last_name,
    },
    payment_method_id: data.payment_method_id,
    statement_descriptor: "Single Boards",
    token: data.token,
    transaction_amount: Number(data.transaction_amount),
  }

  Logger.log('databody', databody)

  return await payments.create({
    body: databody,
  })
  .then((result:any) => {
    Logger.log('Result:', result)
    return {Result: result}
  })
  .catch((err:any) => {
    Logger.log('Error:', err)
    return {Error: err}
  });


})


// async function converterDolarParaReal(valorEmDolar:any) {
//   const url = 'https://economia.awesomeapi.com.br/json/last/USD-BRL';

//   try {
//       const response = await axios.get(url);
//       const dados = response.data;

//       // A API retorna um objeto com a chave USD-BRL
//       const taxaCambio = parseFloat(dados.USDBRL.bid);
//       const valorEmReal = valorEmDolar * taxaCambio;
//       return valorEmReal;
//   } catch (error) {
//       Logger.error('Erro ao converter moeda:', error);
//       return null;
//   }
// }
