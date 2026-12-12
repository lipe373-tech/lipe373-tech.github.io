/**
 * Backup diário do sistema financeiro (Firestore) para o Google Drive.
 *
 * Roda sozinho uma vez por dia nos servidores do Google, mesmo que ninguém abra o sistema.
 * Cada arquivo sai no mesmo formato do "Exportar backup" do sistema, então dá para
 * restaurar em Ajustes → Backup → Restaurar.
 *
 * Como instalar: veja COMO-INSTALAR.md.
 */
const PROJETO = 'amandapinheiro-6d032';
const PASTA = 'Backups · Financeiro Amanda';
const MANTER_DIAS = 90; // apaga backups mais antigos que isso

function backupDiario() {
  const base = 'https://firestore.googleapis.com/v1/projects/' + PROJETO + '/databases/(default)/documents/financeiro';
  const docs = [];
  let pageToken = '';
  do {
    const r = UrlFetchApp.fetch(base + '?pageSize=50' + (pageToken ? '&pageToken=' + pageToken : ''), {
      headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() },
      muteHttpExceptions: true,
    });
    if (r.getResponseCode() !== 200) throw new Error('Firestore respondeu ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 300));
    const j = JSON.parse(r.getContentText());
    (j.documents || []).forEach(d => docs.push(d));
    pageToken = j.nextPageToken || '';
  } while (pageToken);
  if (!docs.length) throw new Error('Nenhum dado encontrado em "financeiro".');

  const pasta = obterPasta();
  const agora = new Date();
  const dia = Utilities.formatDate(agora, 'America/Sao_Paulo', 'yyyy-MM-dd');
  docs.forEach(d => {
    const uid = d.name.split('/').pop();
    const dados = deFirestore({ mapValue: d.fields ? { fields: d.fields } : {} });
    const nome = 'backup-financeiro-' + dia + '-' + uid.slice(0, 6) + '.json';
    const conteudo = JSON.stringify({ app: 'ap-financeiro', versao: 1, geradoEm: agora.toISOString(), dados: dados }, null, 2);
    const existentes = pasta.getFilesByName(nome);
    if (existentes.hasNext()) existentes.next().setContent(conteudo);
    else pasta.createFile(nome, conteudo, 'application/json');
  });
  limparAntigos(pasta);
}

/* Converte o formato tipado da API do Firestore para JSON comum */
function deFirestore(v) {
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) return v.timestampValue;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(deFirestore);
  if ('mapValue' in v) {
    const o = {};
    const f = v.mapValue.fields || {};
    Object.keys(f).forEach(k => { o[k] = deFirestore(f[k]); });
    return o;
  }
  return null;
}

function obterPasta() {
  const it = DriveApp.getFoldersByName(PASTA);
  return it.hasNext() ? it.next() : DriveApp.createFolder(PASTA);
}

function limparAntigos(pasta) {
  const limite = Date.now() - MANTER_DIAS * 86400000;
  const it = pasta.getFiles();
  while (it.hasNext()) {
    const f = it.next();
    if (/^backup-financeiro-/.test(f.getName()) && f.getDateCreated().getTime() < limite) f.setTrashed(true);
  }
}

/* Rode UMA vez para ligar o backup automático todo dia entre 3h e 4h */
function instalarAgendamento() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'backupDiario').forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('backupDiario').timeBased().everyDays(1).atHour(3).inTimezone('America/Sao_Paulo').create();
  backupDiario(); // já faz o primeiro agora, para conferir
}
