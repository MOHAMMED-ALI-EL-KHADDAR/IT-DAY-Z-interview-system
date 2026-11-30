/**
 * IT DAY'Z 12 – Entretiens de sélection
 * Reçoit les évaluations (POST) et les enregistre dans :
 *  - l'onglet "Master_Results" (toutes les cellules)
 *  - un onglet par cellule (créé automatiquement)
 */
var MASTER = 'Master_Results';
var HEADERS = ['Horodatage','Recruteur','Cellule','Nom & Prénom','Email','Téléphone','Niveau / Filière',
               'Priorité du choix','Détail des questions','Score brut','Score max','Note /20','Verdict','Remarques',"Ville d'origine"];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(30000);
    var d = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var tz = ss.getSpreadsheetTimeZone();
    var row = [
      Utilities.formatDate(new Date(d.timestamp || new Date()), tz, 'yyyy-MM-dd HH:mm:ss'),
      d.recruiter, d.cellule, d.name, d.email, "'" + (d.phone || ''), d.level, d.choice,
      d.details, d.rawScore, d.maxScore, d.score20, d.verdict, d.remarks, d.city || ''
    ];
    appendRow_(getSheet_(ss, MASTER), row);
    appendRow_(getSheet_(ss, tabName_(d.cellule)), row);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function doGet() {
  return ContentService.createTextOutput("IT DAY'Z 12 – script actif ✔");
}

function tabName_(name) {
  var n = String(name || 'Sans_cellule').replace(/[\[\]\*\?\:\/\\]/g, '-').trim().substring(0, 90);
  return (n === MASTER || !n) ? 'Cellule_' + n : n;
}

function getSheet_(ss, name) {
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
      .setFontWeight('bold').setBackground('#4f46e5').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }
  if (!sh.getRange(1, HEADERS.length).getValue()) {
    sh.getRange(1, HEADERS.length).setValue(HEADERS[HEADERS.length - 1])
      .setFontWeight('bold').setBackground('#4f46e5').setFontColor('#ffffff');
  }
  return sh;
}

function appendRow_(sh, row) {
  sh.appendRow(row);
  var r = sh.getLastRow();
  sh.getRange(r, 9).setWrapStrategy(SpreadsheetApp.WrapStrategy.WRAP);
  sh.getRange(r, 6).setNumberFormat('@');
  sh.getRange(r, 6).setValue(String(row[5]).replace(/^'/, ''));
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}