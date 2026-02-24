import { defineStore } from 'pinia';

import { $auth, $analytics, $firestore, $functions, $storage } from '../boot/firebase'
import { doc, getDoc, getDocs, deleteDoc, addDoc, setDoc, updateDoc, collection, query, where, onSnapshot, arrayUnion } from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";
import { getStorage, ref, uploadBytes, list, listAll, uploadBytesResumable, getDownloadURL, deleteObject, getMetadata } from "firebase/storage";
import { signInWithEmailAndPassword, onAuthStateChanged, sendSignInLinkToEmail, signInWithEmailLink, isSignInWithEmailLink } from "firebase/auth";
import { Platform, Notify, Loading, Dialog, uid, Lang } from 'quasar'
import langEnUS from 'quasar/lang/en-US'
import langPtBR from 'quasar/lang/pt-BR'
import axios from 'axios'

const QUASAR_LANG_MAP = {
  'en-US': langEnUS,
  'pt-BR': langPtBR,
}

export const useGlobalStore = defineStore('global', {
    state: () => ({
      currentUser: null,
      dialogPay: false,
      carrinho: [],
      listaGaleria: [],
      home: null,
      team: null,
      footer: null,
      lang: 'en-US',
      listaProduto: [],
      errors: {
        'auth/app-deleted': 'O banco de dados não foi localizado.',
        'auth/expired-action-code': 'O código da ação o ou link expirou.',
        'auth/invalid-action-code': 'O código da ação é inválido. Isso pode acontecer se o código estiver malformado ou já tiver sido usado.',
        'auth/user-disabled': 'O usuário correspondente à credencial fornecida foi desativado.',
        'auth/user-not-found': 'O usuário não correponde à nenhuma credencial.',
        'auth/weak-password': 'A senha é muito fraca.',
        'auth/email-already-in-use': 'Já existi uma conta com o endereço de email fornecido.',
        'auth/invalid-email': 'O endereço de e-mail não é válido.',
        'auth/operation-not-allowed': 'O tipo de conta correspondente à esta credencial, ainda não encontra-se ativada.',
        'auth/account-exists-with-different-credential': 'E-mail já associado a outra conta.',
        'auth/auth-domain-config-required': 'A configuração para autenticação não foi fornecida.',
        'auth/credential-already-in-use': 'Já existe uma conta para esta credencial.',
        'auth/operation-not-supported-in-this-environment': 'Esta operação não é suportada no ambiente que está sendo executada. Verifique se deve ser http ou https.',
        'auth/timeout': 'Excedido o tempo de resposta. O domínio pode não estar autorizado para realizar operações.',
        'auth/missing-android-pkg-name': 'Deve ser fornecido um nome de pacote para instalação do aplicativo Android.',
        'auth/missing-continue-uri': 'A próxima URL deve ser fornecida na solicitação.',
        'auth/missing-ios-bundle-id': 'Deve ser fornecido um nome de pacote para instalação do aplicativo iOS.',
        'auth/invalid-continue-uri': 'A próxima URL fornecida na solicitação é inválida.',
        'auth/unauthorized-continue-uri': 'O domínio da próxima URL não está na lista de autorizações.',
        'auth/invalid-dynamic-link-domain': 'O domínio de link dinâmico fornecido, não está autorizado ou configurado no projeto atual.',
        'auth/argument-error': 'Verifique a configuração de link para o aplicativo.',
        'auth/invalid-persistence-type': 'O tipo especificado para a persistência dos dados é inválido.',
        'auth/unsupported-persistence-type': 'O ambiente atual não suportar o tipo especificado para persistência dos dados.',
        'auth/invalid-credential': 'A credencial expirou ou está mal formada.',
        'auth/wrong-password': 'Senha incorreta.',
        'auth/invalid-verification-code': 'O código de verificação da credencial não é válido.',
        'auth/invalid-verification-id': 'O ID de verificação da credencial não é válido.',
        'auth/custom-token-mismatch': 'O token está diferente do padrão solicitado.',
        'auth/invalid-custom-token': 'O token fornecido não é válido.',
        // 'auth/invalid-email': 'O endereço de e-mail não é válido.',
        'auth/captcha-check-failed': 'O token de resposta do reCAPTCHA não é válido, expirou ou o domínio não é permitido.',
        'auth/invalid-phone-number': 'O número de telefone está em um formato inválido (padrão E.164).',
        'auth/missing-phone-number': 'O número de telefone é requerido.',
        'auth/quota-exceeded': 'A cota de SMS foi excedida.',
        'auth/cancelled-popup-request': 'Somente uma solicitação de janela pop-up é permitida de uma só vez.',
        'auth/popup-blocked': 'A janela pop-up foi bloqueado pelo navegador.',
        'auth/popup-closed-by-user': 'A janela pop-up foi fechada pelo usuário sem concluir o login no provedor.',
        'auth/unauthorized-domain': 'O domínio do aplicativo não está autorizado para realizar operações.',
        'auth/invalid-user-token': 'O usuário atual não foi identificado.',
        'auth/user-token-expired': 'O token do usuário atual expirou.',
        'auth/null-user': 'O usuário atual é nulo.',
        'auth/app-not-authorized': 'Aplicação não autorizada para autenticar com a chave informada.',
        'auth/invalid-api-key': 'A chave da API fornecida é inválida.',
        'auth/network-request-failed': 'Falha de conexão com a rede.',
        'auth/requires-recent-login': 'O último horário de acesso do usuário não atende ao limite de segurança.',
        'auth/too-many-requests': 'As solicitações foram bloqueadas devido a atividades incomuns. Tente novamente depois que algum tempo.',
        'auth/web-storage-unsupported': 'O navegador não suporta armazenamento ou se o usuário desativou este recurso.',
        'auth/invalid-claims': 'Os atributos de cadastro personalizado são inválidos.',
        'auth/claims-too-large': 'O tamanho da requisição excede o tamanho máximo permitido de 1 Megabyte.',
        'auth/id-token-expired': 'O token informado expirou.',
        'auth/id-token-revoked': 'O token informado perdeu a validade.',
        'auth/invalid-argument': 'Um argumento inválido foi fornecido a um método.',
        'auth/invalid-creation-time': 'O horário da criação precisa ser uma data UTC válida.',
        'auth/invalid-disabled-field': 'A propriedade para usuário desabilitado é inválida.',
        'auth/invalid-display-name': 'O nome do usuário é inválido.',
        'auth/invalid-email-verified': 'O e-mail é inválido.',
        'auth/invalid-hash-algorithm': 'O algoritmo de HASH não é uma criptografia compatível.',
        'auth/invalid-hash-block-size': 'O tamanho do bloco de HASH não é válido.',
        'auth/invalid-hash-derived-key-length': 'O tamanho da chave derivada do HASH não é válido.',
        'auth/invalid-hash-key': 'A chave de HASH precisa ter um buffer de byte válido.',
        'auth/invalid-hash-memory-cost': 'O custo da memória HASH não é válido.',
        'auth/invalid-hash-parallelization': 'O carregamento em paralelo do HASH não é válido.',
        'auth/invalid-hash-rounds': 'O arredondamento de HASH não é válido.',
        'auth/invalid-hash-salt-separator': 'O campo do separador de SALT do algoritmo de geração de HASH precisa ser um buffer de byte válido.',
        'auth/invalid-id-token': 'O código do token informado não é válido.',
        'auth/invalid-last-sign-in-time': 'O último horário de login precisa ser uma data UTC válida.',
        'auth/invalid-page-token': 'A próxima URL fornecida na solicitação é inválida.',
        'auth/invalid-password': 'A senha é inválida, precisa ter pelo menos 6 caracteres.',
        'auth/invalid-password-hash': 'O HASH da senha não é válida.',
        'auth/invalid-password-salt': 'O SALT da senha não é válido.',
        'auth/invalid-photo-url': 'A URL da foto de usuário é inválido.',
        'auth/invalid-provider-id': 'O identificador de provedor não é compatível.',
        'auth/invalid-session-cookie-duration': 'A duração do COOKIE da sessão precisa ser um número válido em milissegundos, entre 5 minutos e 2 semanas.',
        'auth/invalid-uid': 'O identificador fornecido deve ter no máximo 128 caracteres.',
        'auth/invalid-user-import': 'O registro do usuário a ser importado não é válido.',
        'auth/invalid-provider-data': 'O provedor de dados não é válido.',
        'auth/maximum-user-count-exceeded': 'O número máximo permitido de usuários a serem importados foi excedido.',
        'auth/missing-hash-algorithm': 'É necessário fornecer o algoritmo de geração de HASH e seus parâmetros para importar usuários.',
        'auth/missing-uid': 'Um identificador é necessário para a operação atual.',
        'auth/reserved-claims': 'Uma ou mais propriedades personalizadas fornecidas usaram palavras reservadas.',
        'auth/session-cookie-revoked': 'O COOKIE da sessão perdeu a validade.',
        'auth/uid-alread-exists': 'O indentificador fornecido já está em uso.',
        'auth/email-already-exists': 'O e-mail fornecido já está em uso.',
        'auth/phone-number-already-exists': 'O telefone fornecido já está em uso.',
        'auth/project-not-found': 'Nenhum projeto foi encontrado.',
        'auth/insufficient-permission': 'A credencial utilizada não tem permissão para acessar o recurso solicitado.',
        'auth/internal-error': 'O servidor de autenticação encontrou um erro inesperado ao tentar processar a solicitação.'
      },
    }),
    getters: {
      mobile() {
        return Platform?.is?.mobile ? true : false
      },
      getLang() {
        const langPack = QUASAR_LANG_MAP[this.lang] || langEnUS
        Lang.set(langPack)
        return this.lang
      }
    },
    actions: {
      handleCallback(payload) {
          if(payload.type && payload.message) {
              Notify.create({
                  type: payload.type,
                  message: payload.message,
                  timeout: 2000,
              })
          }
      },
      async setCurrentUser(userCredential) {

        const {uid, email, emailVerified, displayName, photoURL, providerData, phoneNumber} = userCredential
        const providerId = providerData && providerData.length > 0 ? providerData[0].providerId : userCredential.providerId

        this.currentUser = {
          uid,
          email,
          emailVerified,
          displayName,
          photoURL,
          providerId,
          phoneNumber,
        }
        return this.currentUser
      },
      async signInWithEmailAndPassword(payload) {
        let his = this
        let email = payload.email
        let password = payload.password
        const currentUser = $auth.currentUser;
        if(!currentUser) {
          let result = signInWithEmailAndPassword($auth, email, password)
          .then(async (userCredential) => {
            // Signed in

            await this.setCurrentUser(userCredential.user)
            //return result
            // ...
            return true
          })
          .catch((error) => {
            let code = error.code;
            his.error = error
            console.log('error', error)
            if(code) {
              var throwError = !!his.errors[code] ? his.errors[code] : 'Ops!'
              let val = {
                type: "negative",
                message: throwError
              }
              his.handleCallback(val)
            }

            return false

          })
          return result
        } else {
          await this.setCurrentUser(currentUser)
          return false
        }

      },
      async isOnAuthStateChanged() {
        return onAuthStateChanged($auth, async (user) => {
          if (user) {
            this.setCurrentUser(user)
            return user
          } else {

            setTimeout(() => {
              this.setCurrentUser(null)
            }, 2000);

            return null
          }
        });
      },
      async signOut() {

        Dialog.create({
          title: "Deslogar",
          message: "Tem certeza que deseja sair?",
          cancel: true,
          persistent: true,
        })
          .onOk(async () => {
            // Sign-out successful.

            let val = {
              type: "positive",
              message: "Você foi deslogado com sucesso",
            }
            this.handleCallback(val)

            await $auth.signOut()

          })
          .onCancel(() => {
            return false
          })
          .onDismiss(() => {
            return false
          });
      },
      async promiseAll() {
          let lista = ['produtos', 'home', 'team', 'footer']
          for (let i = 0; i < lista.length; i++) {
            const element = lista[i];
            await this.getCollection(element)
          }

          return true
        },
      async getCollection(item) {
          if(item) {
              const q = query(collection($firestore, item));

              onSnapshot(q, (querySnapshot) => {
                  const lista = [];
                  querySnapshot.forEach((doc) => {
                      lista.push({
                        id: doc.id,
                        data: doc.data()
                      });
                  });
                  switch (item) {
                    case 'produtos':
                      this.listaProduto = lista
                      break;
                    case 'home':
                      this.home = lista[0]
                      break;
                    case 'team':
                      this.team = lista[0]
                      break;
                    case 'footer':
                      this.footer = lista[0]
                      break;
                    default:
                      break;
                  }
              });

          }

      },
      async sendHttpCall(payload) {

          const send = httpsCallable($functions, payload.functions);
          const result = await send(payload.data).then((result) => {
              const data = result?.data;
              return data
          }).catch((error) => {
              console.log('sendHttpCall', error)
              return {error: error}
          })
          console.log('sendHttpCall result', result, payload)
          return result
      },
      async updateDocs(payload) {

        return await updateDoc(doc($firestore, payload.collection, payload.id), payload.data)
        .then(() => {
          let val = {
            type: "positive",
            message: "Salvo com sucesso",
          }

          this.handleCallback(val)
          return true
        })
        .catch((error) => {
          console.error("Error writing document: ", error);

          let val = {
            type: "negative",
            message: 'Ops! não foi possível salvar'
          }
          this.handleCallback(val)
          return {error: error}
        });
      },
      async deletImg(item) {
        // Create a reference to the file to delete
        let lista = ['200x200', '400x400', '600x600', '800x800', '1600x1600']
        for (let i = 0; i < lista.length; i++) {
          const element = lista[i];
          const desertRef = ref($storage, `single/galeria/${item.id}_${element}`);
          deleteObject(desertRef).then(() => {
            // File deleted successfully
            this.listaGaleria.splice(this.listaGaleria.map(m => m.id).indexOf(item.id), 1);

            let val = {
              type: "positive",
              message: 'Imagem deletada com sucesso'
            }
            this.handleCallback(val)
          }).catch((error) => {
            // Uh-oh, an error occurred!
            console.error("Error delete imagem: ", error);
            let val = {
              type: "negative",
              message: 'Oops! Could not delete an image'
            }
            this.handleCallback(val)
          });
        }


      },
      async saveDoc(payload) {

        return await addDoc(collection($firestore, payload.collection), payload.data)
        .then(() => {
          let val = {
            type: "positive",
            message: "Salvo com sucesso",
          }

          this.handleCallback(val)
          return true
        })
        .catch((error) => {
          console.error("Error writing document: ", error);

          let val = {
            type: "negative",
            message: 'Ops! não foi possível salvar'
          }
          this.handleCallback(val)
          return {error: error}
        });

      },
      async deleteDocs(payload) {
        let his = this
        await deleteDoc(doc($firestore, payload.collection, payload.id))
        .then(() => {
          let val = {
            type: "positive",
            message: 'Deletado com sucesso',
          }
          his.handleCallback(val)
        })
        .catch((error) => {
          console.error("Error writing document: ", error);

          let val = {
            type: "negative",
            message: 'Ops! não foi possível deletar',
          }
          this.handleCallback(val)

        });

      },
      async getImg() {
        this.listaGaleria = []
        const listRef = ref($storage, `single/galeria`);
        // Find all the prefixes and items.
        return list(listRef)
        .then((res) => {

          for (let i = 0; i < res.items.length; i++) {
              const itemRef = res.items[i];
              const starsRef = ref($storage, itemRef.fullPath);

              getDownloadURL(starsRef)
              .then((url) => {

                  let a = url.split('?') // single%2Fgaleria%2F
                  let b = a[0].split('_')
                  let c = b[1]
                  let id = b[0].split('single%2Fgaleria%2F')[1]

                  // "https://firebasestorage.googleapis.com/v0/b/quality-upholstery.appspot.com/o/single%2Fgaleria%2F0c4080b3-9f50-4db8-b554-0456a9455e32_200x200
                  // ?alt=media&token=56ca2fa2-0fa7-473f-b15f-814411774ed0"

                  switch (c) {
                      case '200x200':
                        this.listaGaleria.push({
                            img_200: url,
                            id: id
                        })

                        break;
                      case '400x400':
                        this.listaGaleria.push({
                            img_400: url,
                            id: id
                        })

                        break;
                      case '600x600':
                        this.listaGaleria.push({
                            img_600: url,
                            id: id
                        })

                        break;
                      case '800x800':
                        this.listaGaleria.push({
                            img_800: url,
                            id: id
                        })

                        break;
                      case '1600x1600':
                        this.listaGaleria.push({
                            img_1600: url,
                            id: id
                        })

                        break;
                      default:
                          break;
                  }

                  return
              })
              .catch((error) => {
                  // A full list of error codes is available at
                  // https://firebase.google.com/docs/storage/web/handle-errors
                  switch (error.code) {
                  case 'storage/object-not-found':
                      // File doesn't exist
                      break;
                  case 'storage/unauthorized':
                      // User doesn't have permission to access the object
                      break;
                  case 'storage/canceled':
                      // User canceled the upload
                      break;

                  // ...

                  case 'storage/unknown':
                      // Unknown error occurred, inspect the server response
                      break;
                  }
              });
          }

        }).catch((error) => {
            console.log('error:', error)
        });

      },
      async uploadPhotoURL(payload) {

        let his = this
        Loading.show({
          html: true,
          message: '<h3>Salvando imagem...</h3>'
        })

        const id = uid();

        const files = payload

        if (!files) {
          return;
        } else {
          const storageRef = `single/galeria/${id}`

          const uidRef = ref($storage, storageRef)

          const uploadTask = uploadBytesResumable(uidRef, files);

          uploadTask.on('state_changed',
            (snapshot) => {
              // Get task progress, including the number of bytes uploaded and the total number of bytes to be uploaded
              const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
              switch (snapshot.state) {
                case 'paused':
                  console.log('Upload is paused');
                  break;
                case 'running':
                  console.log('Upload is running');
                  break;
              }
            },
            (error) => {
              // A full list of error codes is available at
              // https://firebase.google.com/docs/storage/web/handle-errors
              switch (error.code) {
                case 'storage/unauthorized':
                  // User doesn't have permission to access the object
                  break;
                case 'storage/canceled':
                  // User canceled the upload
                  break;

                // ...

                case 'storage/unknown':
                  // Unknown error occurred, inspect error.serverResponse
                  break;
              }
            }
          );
        }

        Loading.hide()

      },
      setDialogPay(item) {
        this.dialogPay = item
      },
      addCarrinho(item) {
        this.carrinho.push(item)
      },
      onRemoveCarrinho(i) {
        this.carrinho.splice(i, 1)
      },
      clearCarrinho () {
        this.carrinho = []
      },
      sumValues(array, key) {
        return array.reduce((acc, obj) => Number(acc) + Number(obj[key] || 0), 0);
      },
      setLang(item) {
        this.lang = item
        const langPack = QUASAR_LANG_MAP[this.lang] || langEnUS
        Lang.set(langPack)
      }

    }
})
