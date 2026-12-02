const PROP = 'THIS_OR_THAT_SHEET_ID';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('This or That?')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function db_() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty(PROP);
  let ss;
  if (id) {
    ss = SpreadsheetApp.openById(id);
  } else {
    ss = SpreadsheetApp.create('This or That — Private Quiz Responses');
    props.setProperty(PROP, ss.getId());
    const q = ss.getSheets()[0];
    q.setName('Quizzes');
    q.appendRow(['Quiz ID', 'Owner key', 'Quiz JSON', 'Created']);
    const r = ss.insertSheet('Responses');
    r.appendRow(['Quiz ID', 'Respondent ID', 'Answers JSON', 'Submitted']);
  }
  return ss;
}

function publishQuiz(payload) {
  try {
    if (!payload || !payload.id || !payload.key || String(payload.key).length < 8) throw new Error('Invalid quiz details.');
    if (!payload.quiz || !Array.isArray(payload.quiz.questions) || payload.quiz.questions.length !== 10) throw new Error('A quiz must contain 10 questions.');
    const ss = db_();
    const sh = ss.getSheetByName('Quizzes');
    const existing = sh.getDataRange().getValues();
    if (existing.slice(1).some(row => String(row[0]) === String(payload.id))) throw new Error('Quiz ID already exists. Please publish again.');
    sh.appendRow([payload.id, payload.key, JSON.stringify(payload.quiz), new Date()]);
    return {ok:true};
  } catch (e) { return {ok:false, error:e.message}; }
}

function getQuiz(id) {
  try {
    const sh = db_().getSheetByName('Quizzes');
    const rows = sh.getDataRange().getValues();
    for (let i=1;i<rows.length;i++) {
      if (String(rows[i][0]) === String(id)) {
        const quiz = JSON.parse(rows[i][2]);
        return {ok:true, quiz:{intro:quiz.intro || '', questions:quiz.questions.map(q=>({q:q.q,a:q.a,b:q.b,msg:q.msg || ''}))}};
      }
    }
    return {ok:false,error:'This quiz link is invalid or no longer available.'};
  } catch(e) { return {ok:false,error:e.message}; }
}

function submitAnswers(payload) {
  try {
    if (!payload || !payload.quizId || !payload.respondentId || !Array.isArray(payload.answers) || payload.answers.length !== 10) throw new Error('Please complete all 10 questions.');
    const ss = db_();
    const qRows = ss.getSheetByName('Quizzes').getDataRange().getValues();
    if (!qRows.slice(1).some(row => String(row[0]) === String(payload.quizId))) throw new Error('Quiz not found.');
    const sh = ss.getSheetByName('Responses');
    const rows = sh.getDataRange().getValues();
    if (rows.slice(1).some(row => String(row[0]) === String(payload.quizId) && String(row[1]) === String(payload.respondentId))) throw new Error('A response from this browser has already been submitted.');
    sh.appendRow([payload.quizId, payload.respondentId, JSON.stringify(payload.answers), new Date()]);
    return {ok:true};
  } catch(e) { return {ok:false,error:e.message}; }
}

function getResponses(quizId, key) {
  try {
    if (!quizId || !key) throw new Error('Enter your quiz ID and owner passcode.');
    const ss = db_();
    const quizzes = ss.getSheetByName('Quizzes').getDataRange().getValues();
    const match = quizzes.slice(1).find(row => String(row[0]) === String(quizId));
    if (!match || String(match[1]) !== String(key)) throw new Error('Incorrect quiz ID or owner passcode.');
    const rows = ss.getSheetByName('Responses').getDataRange().getValues();
    const responses = rows.slice(1).filter(row => String(row[0]) === String(quizId)).map(row => ({
      respondentId: String(row[1]),
      answers: JSON.parse(row[2]),
      timestamp: new Date(row[3]).toISOString()
    }));
    return {ok:true,responses};
  } catch(e) { return {ok:false,error:e.message}; }
}
