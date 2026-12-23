/* Configuração do Firebase (Configurações do projeto > Seus apps > Web).
   Esses dados não são senha: eles ficam visíveis no próprio site. A segurança está nas regras do banco.
   Hoje existe um único projeto (crystal-teste), usado como o app oficial. */
const OFICIAL = {
    apiKey: 'AIzaSyDulwy4OK6-CLCPWXiDanWfCAdZBIln6ZU', authDomain: 'crystal-teste.firebaseapp.com', projectId: 'crystal-teste', storageBucket: 'crystal-teste.firebasestorage.app', messagingSenderId: '607042098335', appId: '1:607042098335:web:7288fc028042f5efc0feaa'
  };
window.CONFIG_FIREBASE = {producao: OFICIAL, teste: OFICIAL};
