/* ============================================================
   BÄYGE OYYNY – Horse Race Quiz Game  (v2 – corrected logic)
   script.js  |  Vanilla JS – no frameworks
   ============================================================

   KEY RULES (all implemented here)
   ─────────────────────────────────
   1. Track image is shown via <img> in CSS – no JS needed for that.
   2. Horses are vertically aligned to lanes via CSS variables
      derived from scanning track.png pixel rows.
   3. Move distance is DYNAMIC: measured at runtime so that
      exactly (total questions) correct answers fills the lane.
   4. Wrong answer → same question stays; team retries until correct.
   5. No early-winner popup. When a team finishes its last question
      correctly its horse reaches the end and a small ✅ badge appears.
   6. The congratulations banner appears only when ALL teams finish.

   TEACHER CUSTOMISATION
   ─────────────────────
   • Edit questions in the `questions` object below – add/remove/change
     entries without touching anything else.
   • `LANE_END_FRACTION` (default 0.856) is the fraction of the wrapper
     width where the MERE badge sits. Horses travel up to that point.
   ============================================================ */

// ──────────────────────────────────────────────────
// CONFIGURATION
// ──────────────────────────────────────────────────

// The MERE badge on track.png sits at x ≈ 1150 out of 1344 px → fraction 0.856.
// After all questions are answered correctly the horse's right edge (head)
// reaches exactly this point.  Tweak only if you swap in a different track image.
const LANE_END_FRACTION = 0.856;

// ──────────────────────────────────────────────────
// QUIZ DATA
// ──────────────────────────────────────────────────
// Structure per question:
//   { q: "question", opts: ["A.…","B.…","C.…","D.…"], ans: <0-based index> }
// ──────────────────────────────────────────────────

const questions = {

    // ══════════════════════════════════════════════
    // TEAM 1 – Soil Erosion & Ecological Problems
    // ══════════════════════════════════════════════
    team1: [
        { q:"Топырақтың экологиялық проблемаларына не жатады?",
          opts:["A. Атмосфераның ластануы","B. Су ресурстарының азаюы","C. Топырақ эрозиясы","D. Климаттың жылынуы"], ans:2 },
        { q:"Топырақ эрозиясы дегеніміз не?",
          opts:["A. Топырақтың ылғалдануы","B. Топырақтың құнарлы қабатының бұзылуы","C. Өсімдіктердің көбеюі","D. Жер бедерінің тегістелуі"], ans:1 },
        { q:"Жел эрозиясы көбіне қай жерлерде байқалады?",
          opts:["A. Таулы аймақтарда","B. Орманды жерлерде","C. Құрғақ, жазық аймақтарда","D. Өзен аңғарларында"], ans:2 },
        { q:"Су эрозиясының негізгі себебі:",
          opts:["A. Қатты жел","B. Қуаңшылық","C. Ағын судың топырақты шайып кетуі","D. Температураның төмендеуі"], ans:2 },
        { q:"Топырақтың тозуына әсер ететін антропогендік фактор:",
          opts:["A. Климат","B. Жауын-шашын","C. Малды шамадан тыс жаю","D. Жер бедері"], ans:2 },
        { q:"Топырақтың табиғи құнарлылығы нені білдіреді?",
          opts:["A. Топырақтың түсін","B. Өсімдік өсіруге қабілетін","C. Топырақтың қаттылығын","D. Жердің көлемін"], ans:1 },
        { q:"Қазақстанда кең таралған эрозия түрі:",
          opts:["A. Химиялық","B. Биологиялық","C. Жел эрозиясы","D. Мұздық"], ans:2 },
        { q:"Топырақтың экологиялық қызметіне не жатады?",
          opts:["A. Жерді тегістеу","B. Ластағыштарды сүзу","C. Көлік жолдарын салу","D. Құрылыс жүргізу"], ans:1 },
        { q:"Эрозияға ұшыраған жер қалай аталады?",
          opts:["A. Құнарлы жер","B. Суармалы жер","C. Эрозияланған жер","D. Тың жер"], ans:2 },
        { q:"Топырақтың экологиялық проблемаларының басты салдары:",
          opts:["A. Жер көлемінің артуы","B. Құнарлылықтың төмендеуі","C. Ауа райының өзгеруі","D. Өзендердің көбеюі"], ans:1 }
    ],

    // ══════════════════════════════════════════════
    // TEAM 2 – Soil Pollution & Salinization
    // ══════════════════════════════════════════════
    team2: [
        { q:"Топырақтың сортаңдануы қандай жағдайда болады?",
          opts:["A. Жел соққанда","B. Шамадан тыс суарғанда","C. Орман отырғызғанда","D. Қар қалың жауған кезде"], ans:1 },
        { q:"Сортаң топырақтың басты белгісі:",
          opts:["A. Қарашіріктің көбеюі","B. Тұз мөлшерінің артуы","C. Ылғалдың азаюы","D. Өсімдіктің қалың өсуі"], ans:1 },
        { q:"Топырақтың ластану көзіне не жатады?",
          opts:["A. Жаңбыр","B. Қар","C. Өнеркәсіп қалдықтары","D. Жел"], ans:2 },
        { q:"Пестицидтер дегеніміз:",
          opts:["A. Табиғи тыңайтқыштар","B. Зиянкестерді жоюға арналған улы химикаттар","C. Өсімдіктердің түрі","D. Су көздері"], ans:1 },
        { q:"Топырақтың ластануы ең алдымен нені зақымдайды?",
          opts:["A. Ғимараттарды","B. Топырақтағы тірі организмдерді","C. Жолдарды","D. Тауларды"], ans:1 },
        { q:"Минералды тыңайтқыштарды шамадан тыс қолдану неге әкеледі?",
          opts:["A. Топырақтың қатуына","B. Ластанған өнім алынуына","C. Су тапшылығына","D. Желдің күшеюіне"], ans:1 },
        { q:"Радиоактивті ластану қай аймақта байқалады?",
          opts:["A. Тек орманда","B. Өндіріс және полигон маңында","C. Биік тауда","D. Теңіз түбінде"], ans:1 },
        { q:"Топырақтың ластануы адамға қалай әсер етеді?",
          opts:["A. Иммунитетті күшейтеді","B. Аурулардың пайда болуына әкеледі","C. Өмір сүруді жеңілдетеді","D. Табиғатты жақсартады"], ans:1 },
        { q:"Топырақтың өзін-өзі тазарту қабілеті неге төмендейді?",
          opts:["A. Құрғақшылықтан","B. Химиялық ластанудан","C. Қардың көптігінен","D. Күн сәулесінен"], ans:1 },
        { q:"Топырақты ластанудан қорғаудың басты жолы:",
          opts:["A. Жерді жырту","B. Ластаушы заттардың түсуін болдырмау","C. Суару","D. Мал жаю"], ans:1 }
    ],

    // ══════════════════════════════════════════════
    // TEAM 3 – Desertification & Soil Protection
    // ══════════════════════════════════════════════
    team3: [
        { q:"Шөлейттену дегеніміз не?",
          opts:["A. Жердің суға толуы","B. Жердің құнарсызданып, шөлге айналуы","C. Орманның көбеюі","D. Өзендердің тартылуы"], ans:1 },
        { q:"Шөлейттенудің табиғи себебі:",
          opts:["A. Жер жырту","B. Құрғақ климат","C. Өнеркәсіп","D. Мал жаю"], ans:1 },
        { q:"Шөлейттенудің антропогендік себебі:",
          opts:["A. Жел","B. Орманды кесу","C. Жауын-шашын","D. Температура"], ans:1 },
        { q:"Қазақстанда шөлейттену кең таралған аймақ:",
          opts:["A. Солтүстік Қазақстан","B. Арал маңы","C. Алтай","D. Көкшетау"], ans:1 },
        { q:"Шөлейттенудің салдары:",
          opts:["A. Өнімділіктің артуы","B. Астық көлемінің азаюы","C. Орманның көбеюі","D. Су қорының артуы"], ans:1 },
        { q:"Топырақты қорғау үшін қолданылатын шаралар қалай аталады?",
          opts:["A. Урбанизация","B. Индустрияландыру","C. Мелиорация","D. Механизация"], ans:2 },
        { q:"Жел эрозиясына қарсы тиімді шара:",
          opts:["A. Жерді терең жырту","B. Қорғаныш орман белдеулерін отырғызу","C. Суару","D. Тыңайтқыш себу"], ans:1 },
        { q:"Су эрозиясына қарсы қолданылатын әдіс:",
          opts:["A. Мал жаю","B. Террасалау","C. Орман кесу","D. Қоқыс төгу"], ans:1 },
        { q:"Топырақтың тозуын азайтатын әдіс:",
          opts:["A. Бір дақылды үнемі егу","B. Ауыспалы егіс қолдану","C. Шамадан тыс суару","D. Ауыр техниканы пайдалану"], ans:1 },
        { q:"Топырақты қорғау – бұл:",
          opts:["A. Табиғатқа әсер ету","B. Адамның табиғат алдындағы жауапкершілігі","C. Қосымша жұмыс","D. Маңызды емес іс"], ans:1 }
    ]
};

// ──────────────────────────────────────────────────
// RUNTIME CONSTANTS  (computed once after DOM loads)
// ──────────────────────────────────────────────────
let MOVE_STEP   = 0;   // px per correct answer  – set in calcMoveStep()
let FINISH_POS  = 0;   // final left px the horse reaches – set in calcMoveStep()

/**
 * calcMoveStep()
 * Reads the actual rendered width of .track-wrapper, subtracts the
 * horse's own width, and divides by question count so that answering
 * every question correctly lands the horse exactly at LANE_END_FRACTION.
 */
function calcMoveStep() {
    const wrapper   = document.getElementById('trackWrapper');
    const wrapW     = wrapper.getBoundingClientRect().width;
    const horse     = document.getElementById('horse1');      // all horses same size
    const horseW    = horse.getBoundingClientRect().width;

    // The target left-edge position: horse head (right edge) reaches the badge
    FINISH_POS  = wrapW * LANE_END_FRACTION - horseW;
    if (FINISH_POS < 0) FINISH_POS = 0;

    // Each team has the same number of questions (10).
    // Divide evenly so all 10 correct = exactly at finish.
    const qCount = questions.team1.length;   // all teams equal length
    MOVE_STEP    = FINISH_POS / qCount;
}

// ──────────────────────────────────────────────────
// GAME STATE
// ──────────────────────────────────────────────────
let state = {};

function initState() {
    state = {
        currentQ  : { team1: 0, team2: 0, team3: 0 },   // current question index
        horsePos  : { team1: 0, team2: 0, team3: 0 },   // current left px
        score     : { team1: 0, team2: 0, team3: 0 },   // correct count
        finished  : { team1: false, team2: false, team3: false }, // completed all Qs
        answering : { team1: false, team2: false, team3: false }  // lock while showing result
    };
}

// ──────────────────────────────────────────────────
// DOM HELPERS
// ──────────────────────────────────────────────────

function getHorseEl(team) {
    return document.getElementById({ team1:'horse1', team2:'horse2', team3:'horse3' }[team]);
}
function teamNum(team) { return team.replace('team',''); }

// ──────────────────────────────────────────────────
// RENDER QUESTION  (or "all done" message)
// ──────────────────────────────────────────────────
function renderQuestion(team) {
    const n   = teamNum(team);
    const idx = state.currentQ[team];
    const tot = questions[team].length;

    const qEl  = document.getElementById('q-text-'   + n);
    const opts = document.getElementById('options-'  + n);
    const fb   = document.getElementById('feedback-' + n);

    // Clear feedback
    fb.textContent = '';
    fb.className   = 'feedback';

    // All questions answered → show completion message (no icons)
    if (idx >= tot) {
        qEl.textContent  = 'Бұл топ барлық сұраққа дұрыс жауап берді!';
        opts.innerHTML   = '';
        fb.textContent   = '';
        fb.className     = 'feedback';
        return;
    }

    const question = questions[team][idx];

    // Question text
    qEl.textContent = question.q;

    // Score badge
    document.getElementById('score' + n).textContent = state.score[team] + ' / ' + tot;

    // Build option buttons – each calls handleAnswer on click
    opts.innerHTML = '';
    question.opts.forEach((text, i) => {
        const btn       = document.createElement('button');
        btn.className   = 'option-btn';
        btn.textContent = text;
        btn.addEventListener('click', () => handleAnswer(team, i));
        opts.appendChild(btn);
    });
}

// ──────────────────────────────────────────────────
// HANDLE ANSWER
// ──────────────────────────────────────────────────
function handleAnswer(team, chosenIdx) {
    // Ignore if team already finished or is in the middle of showing a result
    if (state.finished[team] || state.answering[team]) return;

    state.answering[team] = true;   // lock buttons momentarily

    const n        = teamNum(team);
    const idx      = state.currentQ[team];
    const question = questions[team][idx];
    const correct  = question.ans;

    // Grab all buttons for this team
    const buttons = document.querySelectorAll('#options-' + n + ' .option-btn');
    buttons.forEach(b => b.disabled = true);   // disable while showing result

    const fb = document.getElementById('feedback-' + n);

    if (chosenIdx === correct) {
        // ──── CORRECT ────
        buttons[chosenIdx].classList.add('correct');
        fb.textContent = '✅ Дұрыс жауап! Ат алдыққа жүреді!';
        fb.className   = 'feedback correct-fb';

        // Update score
        state.score[team]++;
        document.getElementById('score' + n).textContent =
            state.score[team] + ' / ' + questions[team].length;

        // Move horse
        state.horsePos[team] += MOVE_STEP;
        const horse = getHorseEl(team);
        horse.style.left = state.horsePos[team] + 'px';

        // Bounce animation
        horse.classList.add('bounce');
        horse.addEventListener('animationend', () => horse.classList.remove('bounce'), { once: true });

        // Advance question after short delay
        setTimeout(() => {
            state.currentQ[team]++;
            state.answering[team] = false;

            // If this was the last question → mark finished
            if (state.currentQ[team] >= questions[team].length) {
                state.finished[team] = true;
            }

            // Render next question (or done message)
            renderQuestion(team);

            // Check if ALL teams are done → show banner
            if (state.finished.team1 && state.finished.team2 && state.finished.team3) {
                showAllDoneBanner();
            }
        }, 1400);

    } else {
        // ──── WRONG – same question stays, team retries ────
        buttons[chosenIdx].classList.add('wrong');
        fb.textContent = '❌ Тура емес. Қайтан жауап беруіңізді сұрамын.';
        fb.className   = 'feedback wrong-fb';

        // After a moment, re-render the SAME question (buttons reset, no index advance)
        setTimeout(() => {
            state.answering[team] = false;
            renderQuestion(team);   // same idx → same question, fresh buttons
        }, 1400);
    }
}

// ──────────────────────────────────────────────────
// ALL-DONE BANNER  (shown when every team finishes)
// ──────────────────────────────────────────────────
function showAllDoneBanner() {
    const banner = document.getElementById('all-done-banner');
    const msg    = document.getElementById('done-message');
    msg.textContent = '🎉 Барлық команда бағыны аймакталған!\nСіздер мұздық жүздерін көрсетіп жүрді!';
    banner.classList.remove('hidden');
}

// ──────────────────────────────────────────────────
// RESTART
// ──────────────────────────────────────────────────
function restartGame() {
    initState();

    // Reset horse positions
    ['team1','team2','team3'].forEach(team => {
        getHorseEl(team).style.left = '0px';
    });

    // Hide all-done banner
    document.getElementById('all-done-banner').classList.add('hidden');

    // Re-render questions
    renderQuestion('team1');
    renderQuestion('team2');
    renderQuestion('team3');
}

// ──────────────────────────────────────────────────
// BOOTSTRAP
// ──────────────────────────────────────────────────
(function init() {
    initState();

    // Wait for images to load so getBoundingClientRect is accurate
    const trackImg = document.querySelector('.track-img');
    function start() {
        calcMoveStep();
        renderQuestion('team1');
        renderQuestion('team2');
        renderQuestion('team3');
    }

    if (trackImg.complete) {
        start();
    } else {
        trackImg.addEventListener('load', start);
    }

    // Recalculate on window resize so movement stays correct at any viewport
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            calcMoveStep();
            // Reposition horses that have already moved
            ['team1','team2','team3'].forEach(team => {
                const n     = teamNum(team);
                const horse = getHorseEl(team);
                // Recalculate current position proportionally
                const totalQ  = questions[team].length;
                const correct = state.score[team];
                state.horsePos[team] = MOVE_STEP * correct;
                horse.style.left = state.horsePos[team] + 'px';
            });
        }, 150);
    });
})();
