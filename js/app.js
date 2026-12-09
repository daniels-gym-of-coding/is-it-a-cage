/**
 * The Cage Test — Minimal 3-Choice Assessment Controller
 */

(function () {
  const Data = window.CageDiagnosticData;

  const QUESTIONS = Data.PILLARS.flatMap((pillar) =>
    pillar.questions.map((q, idx) => ({
      ...q,
      pillarId: pillar.id,
      pillarName: pillar.name,
      pillarRoman: pillar.roman,
      pillarQuestion: pillar.question,
      pillarColor: pillar.color,
      indexInPillar: idx,
      totalInPillar: pillar.questions.length
    }))
  );

  const state = {
    view: 'intro', // 'intro' | 'assessment' | 'result'
    currentIndex: 0,
    answers: {}
  };

  const el = {
    views: {
      intro: document.getElementById('view-intro'),
      assessment: document.getElementById('view-assessment'),
      result: document.getElementById('view-result')
    },
    btnStart: document.getElementById('btn-start-assessment'),
    btnHomeAssess: document.getElementById('btn-home-assess'),
    btnHomeResult: document.getElementById('btn-home-result'),

    // Assessment
    chapterStepper: document.getElementById('chapter-stepper'),
    questionCounter: document.getElementById('question-counter'),
    progressTrack: document.getElementById('progress-track'),
    progressFill: document.getElementById('progress-fill'),
    questionCard: document.getElementById('question-card'),
    bannerPill: document.getElementById('banner-pillar-pill'),
    bannerQuestion: document.getElementById('banner-pillar-question'),
    questionTitle: document.getElementById('question-title'),
    questionPrompt: document.getElementById('question-prompt'),
    choicesGrid: document.getElementById('choices-grid'),
    btnPrev: document.getElementById('btn-prev'),
    btnNext: document.getElementById('btn-next'),

    // Result
    resultCard: document.getElementById('result-card'),
    resultVerdict: document.getElementById('result-verdict'),
    resultSummary: document.getElementById('result-summary'),
    pillarMeters: document.getElementById('pillar-meters'),
    resultBlindspot: document.getElementById('result-blindspot'),
    resultSteps: document.getElementById('result-steps'),
    btnStartOver: document.getElementById('btn-start-over'),
    btnEditAnswers: document.getElementById('btn-edit-answers'),
    btnCopySummary: document.getElementById('btn-copy-summary'),

    toast: document.getElementById('toast')
  };

  let toastTimer = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hasAnswer(questionId) {
    return state.answers[questionId] !== undefined;
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add('hidden'), 2200);
  }

  function switchView(viewName) {
    state.view = viewName;
    Object.entries(el.views).forEach(([key, node]) => {
      node.classList.toggle('active', key === viewName);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startAssessment() {
    state.currentIndex = 0;
    state.answers = {};
    switchView('assessment');
    renderQuestion();
  }

  function renderStepper(activePillarId) {
    const activeIdx = Data.PILLARS.findIndex((p) => p.id === activePillarId);
    el.chapterStepper.innerHTML = Data.PILLARS.map((pillar, idx) => {
      const cls = idx < activeIdx ? 'done' : idx === activeIdx ? 'active' : '';
      return `
        <div class="chapter-step ${cls}" data-pillar="${pillar.id}">
          <span class="chapter-dot" aria-hidden="true"></span>
          <span>${pillar.roman}. ${pillar.name}</span>
        </div>
      `;
    }).join('');
  }

  function renderQuestion() {
    const q = QUESTIONS[state.currentIndex];
    const total = QUESTIONS.length;
    const currentNum = state.currentIndex + 1;

    renderStepper(q.pillarId);

    el.questionCounter.textContent = `${currentNum} / ${total}`;
    el.progressTrack.setAttribute('aria-valuenow', String(currentNum));
    el.progressFill.style.width = `${Math.round((currentNum / total) * 100)}%`;
    el.progressFill.style.backgroundColor = q.pillarColor;

    el.questionCard.dataset.pillar = q.pillarId;
    el.bannerPill.textContent = `${q.pillarRoman} · ${q.pillarName.toUpperCase()}`;
    el.bannerQuestion.textContent = `"${q.pillarQuestion}"`;

    el.questionTitle.textContent = `Question ${q.indexInPillar + 1} of ${q.totalInPillar} · ${q.title}`;
    el.questionPrompt.textContent = q.prompt;

    const currentVal = state.answers[q.id];
    el.choicesGrid.innerHTML = '';

    q.choices.forEach((choice, idx) => {
      const isSelected = currentVal === choice.value;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `choice-card${isSelected ? ' selected' : ''}`;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(isSelected));
      btn.innerHTML = `
        <div class="choice-top">
          <span class="choice-num">${idx + 1}</span>
          <span class="choice-label">${escapeHtml(choice.label)}</span>
        </div>
        <p class="choice-desc">${escapeHtml(choice.desc)}</p>
      `;
      btn.addEventListener('click', () => {
        state.answers[q.id] = choice.value;
        renderQuestion();
      });
      el.choicesGrid.appendChild(btn);
    });

    el.btnPrev.textContent = state.currentIndex === 0 ? '← Back' : '← Previous';
    el.btnNext.disabled = !hasAnswer(q.id);
    el.btnNext.textContent = state.currentIndex === total - 1 ? 'See Result →' : 'Next →';
  }

  function goNext() {
    const q = QUESTIONS[state.currentIndex];
    if (!hasAnswer(q.id)) return;

    if (state.currentIndex < QUESTIONS.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      renderResult(Data.evaluate(state.answers));
      switchView('result');
    }
  }

  function goPrev() {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    } else {
      switchView('intro');
    }
  }

  function renderResult(result) {
    const { outcome, pillars, untestedDoor } = result;

    el.resultCard.dataset.tone = outcome.tone;
    el.resultVerdict.textContent = outcome.verdict;
    el.resultSummary.textContent = outcome.summary;
    el.resultBlindspot.textContent = outcome.blindSpot;
    el.resultSteps.innerHTML = outcome.nextSteps
      .map((step) => `<li>${escapeHtml(step)}</li>`)
      .join('');

    el.pillarMeters.innerHTML = pillars
      .map((p) => {
        let note = '';
        if (p.id === 'resistance' && untestedDoor) {
          note = 'Mostly based on fear so far — try one small "no" to see if the door actually opens.';
        } else if (p.isBorderline) {
          note = 'Right in the middle (50%) — worth rechecking after one small real-world test.';
        }

        return `
          <div class="meter-row">
            <div class="meter-head">
              <span class="meter-name">
                <span class="meter-dot" style="background:${p.color}"></span>
                ${p.roman}. ${p.name}
              </span>
              <span class="meter-reading">
                ${escapeHtml(p.label)}
                <span class="meter-pct">${p.pct}%</span>
              </span>
            </div>
            <div class="meter-track">
              <div class="meter-midline"></div>
              <div class="meter-fill" style="width:${p.pct}%; background:${p.color};"></div>
            </div>
            ${note ? `<p class="meter-note">${escapeHtml(note)}</p>` : ''}
          </div>
        `;
      })
      .join('');
  }

  async function copySummary() {
    const { outcome, pillars } = Data.evaluate(state.answers);
    const text = [
      `The Cage Test — ${outcome.verdict}`,
      '',
      outcome.summary,
      '',
      ...pillars.map((p) => `- ${p.name}: ${p.pct}% (${p.label})`),
      '',
      `Blind Spot: ${outcome.blindSpot}`,
      '',
      'What to Do Next:',
      ...outcome.nextSteps.map((s) => `- ${s}`)
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      showToast('Summary copied');
    } catch {
      showToast('Could not copy automatically');
    }
  }

  // Event Wiring
  el.btnStart.addEventListener('click', startAssessment);
  el.btnHomeAssess.addEventListener('click', () => switchView('intro'));
  el.btnHomeResult.addEventListener('click', () => switchView('intro'));
  el.btnPrev.addEventListener('click', goPrev);
  el.btnNext.addEventListener('click', goNext);
  el.btnStartOver.addEventListener('click', startAssessment);
  el.btnEditAnswers.addEventListener('click', () => {
    state.currentIndex = 0;
    switchView('assessment');
    renderQuestion();
  });
  el.btnCopySummary.addEventListener('click', copySummary);

  document.addEventListener('keydown', (e) => {
    if (state.view !== 'assessment') return;

    if (e.key >= '1' && e.key <= '3') {
      const q = QUESTIONS[state.currentIndex];
      const choice = q.choices[Number(e.key) - 1];
      if (choice) {
        state.answers[q.id] = choice.value;
        renderQuestion();
      }
    } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
      const q = QUESTIONS[state.currentIndex];
      if (hasAnswer(q.id)) {
        e.preventDefault();
        goNext();
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  });
})();
