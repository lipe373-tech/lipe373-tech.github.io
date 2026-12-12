# Backup diário no Google Drive — como instalar (uns 5 minutos)

Use a conta Google **dona do projeto Firebase** (a mesma que entra no console do Firebase).

1. Abra https://script.google.com e clique em **Novo projeto**. Dê o nome "Backup Financeiro Amanda".
2. Apague o que estiver no editor e cole todo o conteúdo de **Codigo.gs**.
3. Clique na engrenagem **Configurações do projeto** (menu da esquerda) e marque
   **"Mostrar arquivo de manifesto 'appsscript.json' no editor"**.
4. Volte em **Editor**, abra o arquivo **appsscript.json**, apague tudo e cole o conteúdo do **appsscript.json** daqui.
5. Salve (ícone de disquete).
6. No topo, escolha a função **instalarAgendamento** e clique em **Executar**.
7. O Google vai pedir autorização: **Revisar permissões** → escolha a conta → se aparecer
   "O Google não verificou este app", clique em **Avançado** → **Acessar Backup Financeiro Amanda** → **Permitir**.
   (É normal: o script é seu, não de terceiros.)
8. Pronto. Abra o Google Drive: deve existir a pasta **"Backups · Financeiro Amanda"** com o primeiro arquivo.

A partir daí ele roda sozinho todo dia entre 3h e 4h e guarda os últimos 90 dias.
Se algum dia falhar, o Google manda e-mail avisando.

## Para restaurar
No sistema: **Ajustes → Backup → Restaurar** e escolha o arquivo do dia desejado.
