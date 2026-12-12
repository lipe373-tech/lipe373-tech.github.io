# Redirecionar amandapinheiro-6d032.web.app para o endereço oficial

Faça no seu PC, uma vez só (uns 5 minutos).

1. Instale o Node.js (versão LTS) em https://nodejs.org, se ainda não tiver.
2. Abra o terminal (Windows: "Prompt de Comando") **dentro desta pasta** `firebase-redirect`.
3. Rode, um de cada vez:

       npm install -g firebase-tools
       firebase login
       firebase deploy --only hosting --project amandapinheiro-6d032

   No `firebase login` abre o navegador: entre com a conta dona do projeto Firebase.
4. Teste: abra https://amandapinheiro-6d032.web.app, que deve pular direto para
   financeiro.amandapinheiromarketing.com.br.

Isso não mexe nos dados nem no login: só troca o que esse endereço mostra.
