/**
 * 청첩장 참석 회신을 이 구글 시트에 저장합니다.
 * 처음 한 번 'setup' 함수를 실행하면 '집계', '회신', '안내' 탭이 만들어집니다.
 * '안내' 탭에 적은 은행 · 계좌번호 · 전화번호는 청첩장에 그대로 나옵니다. 빈칸인 분은 나오지 않습니다.
 * 집계와 명단은 이 시트를 가진 계정(공유한 사람 포함)만 볼 수 있습니다.
 */
const 제목줄 = ['접수시각', '구분', '성함', '참석여부', '식사여부', '어른', '어린이', '중복확인', '회신번호'];
const 최대회신수 = 3000; // 장난 회신으로 시트가 넘치지 않도록 제한

const 안내표 = [
  ['구분', '관계', '성함', '은행', '계좌번호', '전화번호'],
  ['신랑측', '신랑', '이재준', '', '', ''],
  ['신랑측', '신랑 아버지', '이창국', '', '', ''],
  ['신랑측', '신랑 어머니', '박남이', '', '', ''],
  ['신부측', '신부', '이유림', '', '', ''],
  ['신부측', '신부 아버지', '이정석', '', '', ''],
  ['신부측', '신부 어머니', '김세라', '', '', '']
];

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone('Asia/Seoul');
  const r = ss.getSheetByName('회신') || ss.insertSheet('회신');
  if (r.getLastRow() === 0) {
    r.getRange(1, 1, 1, 제목줄.length).setValues([제목줄]).setFontWeight('bold');
    r.setFrozenRows(1);
  }
  const a = ss.getSheetByName('안내') || ss.insertSheet('안내');
  if (a.getLastRow() === 0) {
    a.getRange('A:F').setNumberFormat('@'); // 번호 맨 앞의 0이 지워지지 않도록 글자로 저장
    a.getRange(1, 1, 안내표.length, 6).setValues(안내표);
    a.getRange('A1:F1').setFontWeight('bold');
    a.setFrozenRows(1);
  }
  const s = ss.getSheetByName('집계') || ss.insertSheet('집계', 0);
  s.getRange(1, 1, 5, 7).setValues(집계표());
  s.getRange('A1:G1').setFontWeight('bold');
  s.getRange('A4:G4').setFontWeight('bold');
}

// 참석 = 어른 + 어린이, 식사 = '식사함'으로 회신한 일행 전체
function 집계표() {
  const 합 = (열, 줄, 식사) => `SUMIFS('회신'!${열}:${열},'회신'!B:B,$A${줄},'회신'!D:D,"참석"${식사 ? `,'회신'!E:E,"식사함"` : ''})`;
  const 줄 = (이름, n) => [이름, '=' + 합('F', n), '=' + 합('G', n), `=B${n}+C${n}`,
    `=${합('F', n, true)}+${합('G', n, true)}`,
    `=COUNTIFS('회신'!B:B,$A${n},'회신'!D:D,"참석")`, `=COUNTIFS('회신'!B:B,$A${n},'회신'!D:D,"불참")`];
  return [
    ['구분', '어른', '어린이', '참석 인원', '식사 인원', '참석 회신 수', '불참 회신 수'],
    줄('신랑측', 2), 줄('신부측', 3),
    ['합계', '=B2+B3', '=C2+C3', '=D2+D3', '=E2+E3', '=F2+F3', '=G2+G3'],
    ['중복 의심 회신 수', `=COUNTIF('회신'!H:H,"중복 의심")`, '', '', '', '', '']
  ];
}

// 받은 값을 검사하고, 규격에 맞지 않으면 null을 돌려줍니다.
function 검사(d) {
  if (!d || typeof d !== 'object') return null;
  const 성함 = String(d.name || '').replace(/\s+/g, ' ').trim();
  const 참석 = d.go === '참석';
  const 정수 = (v, 최소) => Number.isInteger(v) && v >= 최소 && v <= 20;
  if (!/^[a-z0-9]{8,40}$/.test(String(d.id || ''))) return null;
  if (!['신랑측', '신부측'].includes(d.side) || !['참석', '불참'].includes(d.go)) return null;
  if (!성함 || 성함.length > 20 || /^[=+\-@]/.test(성함)) return null; // 수식으로 실행될 수 있는 글자 차단
  if (참석 && (!정수(d.adult, 1) || !정수(d.child, 0) || !['식사함', '식사 안 함'].includes(d.meal))) return null;
  return [d.side, 성함, d.go, 참석 ? d.meal : '-', 참석 ? d.adult : 0, 참석 ? d.child : 0, String(d.id)];
}

function 답(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  let v = null;
  try { v = 검사(JSON.parse(e.postData.contents)); } catch (err) { return 답(false); }
  if (!v) return 답(false);
  const lock = LockService.getScriptLock(); // 동시에 여러 명이 보내도 한 명씩 저장
  if (!lock.tryLock(15000)) return 답(false);
  try {
    const r = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('회신');
    const 끝 = r.getLastRow();
    if (끝 > 최대회신수) return 답(false);
    const [구분, 성함, 참석, 식사, 어른, 어린이, 번호] = v;
    if (끝 > 1 && r.getRange(2, 9, 끝 - 1, 1).getValues().some(x => String(x[0]) === 번호)) return 답(true); // 이미 저장된 회신
    const n = 끝 + 1;
    r.getRange(n, 3).setNumberFormat('@');
    r.getRange(n, 9).setNumberFormat('@');
    r.getRange(n, 1, 1, 9).setValues([[new Date(), 구분, 성함, 참석, 식사, 어른, 어린이, 중복식(n), 번호]]);
    r.getRange(n, 1).setNumberFormat('yyyy.mm.dd hh:mm');
    SpreadsheetApp.flush();
    return 답(true);
  } catch (err) {
    return 답(false);
  } finally {
    lock.releaseLock();
  }
}

// 같은 구분, 같은 성함(띄어쓰기 무시)이 둘 이상이면 표시. 합계에서는 빼지 않습니다.
function 중복식(n) {
  return `=IF(SUMPRODUCT((B$2:B$5000=B${n})*(SUBSTITUTE(C$2:C$5000," ","")=SUBSTITUTE(C${n}," ","")))>1,"중복 의심","")`;
}

// 청첩장에 보여 줄 계좌번호 · 전화번호만 돌려줍니다. 하객 회신은 내보내지 않습니다.
function doGet() {
  const a = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('안내');
  const people = a.getDataRange().getDisplayValues().slice(1).map(r => {
    const [side, role, name, bank, account, phone] = r.map(x => String(x).trim());
    return { side, role, name, bank, account, phone };
  }).filter(p => p.name && (p.account || p.phone));
  return ContentService.createTextOutput(JSON.stringify({ people })).setMimeType(ContentService.MimeType.JSON);
}
