/**
 * Recebe os leads das landing pages da Mosaico e grava na planilha "Mosaico — Leads das landing pages".
 *
 * Instalação (uma vez):
 * 1. Abra a planilha → Extensões → Apps Script. Apague o conteúdo e cole este arquivo. Salve.
 * 2. Configurações do projeto (engrenagem) → Propriedades do script → Adicionar:
 *      LEAD_WEBHOOK_SECRET = (o mesmo valor configurado na Vercel)
 * 3. Implantar → Nova implantação → Tipo: App da Web.
 *      Executar como: Eu.   Quem pode acessar: Qualquer pessoa.
 *    Autorize e copie a URL terminada em /exec. Ela vai na Vercel como LEAD_WEBHOOK_URL.
 * Só aceita envios assinados pelo servidor da landing page (HMAC-SHA256 no parâmetro sig).
 */
var COLS = ['recebido_em', 'pagina', 'formulario', 'nome', 'empresa', 'whatsapp', 'email', 'porte', 'desafio', 'sinais',
  'consentimento', 'consentimento_versao', 'consentimento_marketing_cookies', 'utm_source', 'utm_medium', 'utm_campaign',
  'utm_content', 'utm_term', 'gclid', 'fbclid', 'landing_page', 'referrer', 'oferta', 'lead_id', 'event_id'];

function doPost(e) {
  var body = (e && e.postData && e.postData.contents) || '';
  var secret = PropertiesService.getScriptProperties().getProperty('LEAD_WEBHOOK_SECRET');
  if (!secret || !e.parameter || !e.parameter.sig || hmac_(body, secret) !== String(e.parameter.sig)) return out_({ ok: false, error: 'unauthorized' });
  var lead;
  try { lead = JSON.parse(body); } catch (err) { return out_({ ok: false, error: 'invalid_json' }); }
  var o = lead.origem || {};
  var row = COLS.map(function (c) {
    var v = c in lead ? lead[c] : o[c];
    if (Array.isArray(v)) v = v.join(', ');
    if (typeof v === 'boolean') v = v ? 'sim' : 'não';
    v = v === undefined || v === null ? '' : String(v);
    return /^[=+\-@]/.test(v) ? "'" + v : v; // evita fórmulas vindas do formulário
  });
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sh.getLastRow() === 0) sh.appendRow(COLS);
    sh.appendRow(row);
  } finally { lock.releaseLock(); }
  return out_({ ok: true });
}

function hmac_(text, key) {
  return Utilities.computeHmacSha256Signature(text, key, Utilities.Charset.UTF_8)
    .map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
