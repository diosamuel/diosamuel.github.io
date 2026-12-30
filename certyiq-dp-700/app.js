(function () {
  'use strict';

  const QUESTIONS = window.DP700_QUESTIONS || (typeof DP700_QUESTIONS !== 'undefined' ? DP700_QUESTIONS : []);
  const STORAGE_KEY = 'certyiq-dp-700-progress-v1';
  const LETTERS = 'ABCDEFGHIJ';
  const CATEGORIES = {
    1: 'Data Ingestion & Orchestration',
    2: 'Lakehouse & Delta Lake',
    3: 'Spark & Data Transformation',
    4: 'Real-Time Intelligence',
    5: 'Security, Monitoring & Optimization'
  };

  const $ = (sel, root) => (root || document).querySelector(sel);

  const navCard = $('#navCard');
  const questionNav = $('#questionNav');
  const content = $('#content');
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const categoryFilter = $('#categoryFilter');

  let answers = loadAnswers();     // id -> { selected: number[], submitted: boolean, revealed: boolean }
  let activeCategory = 0;
  let visibleQuestions = QUESTIONS;
  let drafts = new Map();          // id -> Set<number> for multi-select before submit
  let expandedPrompts = new Set();
  let currentIndex = 0;
  let scrollOnRender = true;

  function loadAnswers() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && parsed.answers) return parsed.answers;
      }
    } catch (_) { /* ignore corrupt or unavailable storage */ }
    return {};
  }

  function saveAnswers() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, updatedAt: Date.now() }));
    } catch (_) { /* storage may be unavailable */ }
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatText(value) {
    const raw = String(value == null ? '' : value).replace(/\r\n?/g, '\n');
    // Put bullet markers that were glued to the previous sentence on their own line.
    const withBullets = raw.replace(/([^\n])[ \t]*(?=•)/g, '$1\n');
    const lines = withBullets.split('\n');
    const out = [];
    let hasContent = false;

    lines.forEach((rawLine) => {
      const line = rawLine.trim();
      if (!line) return;

      const isBullet = /^[•\-*✔✓▪◦]/.test(line);
      const isNumbered = /^\d+[.)]\s+/.test(line);
      const isShort = line.length <= 120;
      const isHeading = isShort && (
        /^(Overview|Existing Environment|Requirements|Planned Changes|Technical Requirements|Data Transformation|Data Security|Solution|Note|Why\b|Reference\b|Correct Answer|Answer\b|Explanation\b|Important\b|Tip\b)/i.test(line) ||
        /\s-\s*$/.test(line) ||
        /^[A-Z][A-Za-z0-9 &/.,()-]{2,60}:$/.test(line)
      );
      const isAnswerLead = !hasContent && isShort && /^[A-F]\.\s/.test(line);

      const classes = ['text-line'];
      if (isBullet || isNumbered) classes.push('text-bullet');
      else if (isAnswerLead) classes.push('text-answer');
      else if (isHeading) classes.push('text-heading');

      out.push(`<p class="${classes.join(' ')}">${esc(line)}</p>`);
      hasContent = true;
    });

    return out.join('');
  }

  function correctLetters(q) {
    return q.answerLetters || [];
  }

  function isCorrectSelection(q, selected) {
    const correct = correctLetters(q).slice().sort((a, b) => a - b);
    const chosen = selected.slice().sort((a, b) => a - b);
    return correct.length === chosen.length && correct.every((v, i) => v === chosen[i]);
  }

  function recordOf(q) {
    return answers[q.id] || null;
  }

  function isAnswered(q) {
    const rec = recordOf(q);
    return !!(rec && (rec.submitted || rec.revealed));
  }

  function statusOf(q) {
    const rec = recordOf(q);
    if (!rec) return null;
    if (rec.revealed) return 'revealed';
    if (rec.submitted) return isCorrectSelection(q, rec.selected || []) ? 'correct' : 'wrong';
    return null;
  }

  function qIndexFromHash() {
    const m = /^#q(\d+)$/.exec(location.hash || '');
    if (!m) return 0;
    const n = Number(m[1]);
    const idx = visibleQuestions.findIndex((q) => q.id === n);
    return idx >= 0 ? idx : 0;
  }

  function getDraft(q) {
    if (!drafts.has(q.id)) drafts.set(q.id, new Set());
    return drafts.get(q.id);
  }

  // ---------- Rendering ----------

  function renderAll() {
    renderStats();
    renderNav();
    renderQuestion();
  }

  function renderFilter() {
    const counts = {};
    QUESTIONS.forEach((q) => { counts[q.category] = (counts[q.category] || 0) + 1; });
    const buttons = [
      `<button type="button" class="filter-btn ${activeCategory === 0 ? 'active' : ''}" data-category="0">All (${QUESTIONS.length})</button>`,
      ...Object.keys(CATEGORIES).map((c) => {
        const n = Number(c);
        return `<button type="button" class="filter-btn ${activeCategory === n ? 'active' : ''}" data-category="${n}" title="Priority ${n}: ${esc(CATEGORIES[n])}">P${n} · ${esc(CATEGORIES[n])} (${counts[n] || 0})</button>`;
      })
    ].join('');
    categoryFilter.innerHTML = buttons;
  }

  function applyCategory(category) {
    activeCategory = Number(category) || 0;
    visibleQuestions = activeCategory ? QUESTIONS.filter((q) => q.category === activeCategory) : QUESTIONS;
    renderFilter();
    if (!visibleQuestions.length) {
      content.innerHTML = '<div class="empty-state">No questions in this category.</div>';
      return;
    }
    goTo(0);
  }

  function renderStats() {
    const total = visibleQuestions.length;
    let answered = 0;
    let correct = 0;
    let graded = 0;

    visibleQuestions.forEach((q) => {
      const rec = recordOf(q);
      if (!rec) return;
      if (rec.revealed) {
        answered++;
        return;
      }
      if (rec.submitted) {
        answered++;
        if (q.options && q.options.length) {
          graded++;
          if (isCorrectSelection(q, rec.selected || [])) correct++;
        }
      }
    });

    $('#statAnswered').textContent = answered + '/' + total;
    $('#statCorrect').textContent = String(correct);
    $('#statScore').textContent = graded ? Math.round((correct / graded) * 100) + '%' : '—';
    $('#progressFill').style.width = total ? (answered / total) * 100 + '%' : '0%';
  }

  function renderNav() {
    questionNav.innerHTML = visibleQuestions.map((q, idx) => {
      const status = statusOf(q);
      const cls = [
        'nav-item',
        status || '',
        idx === currentIndex ? 'current' : ''
      ].filter(Boolean).join(' ');
      const label = `Question ${q.id}${status ? ' — ' + status : ''}`;
      return `<button type="button" class="${cls}" data-index="${idx}" aria-label="${esc(label)}" title="${esc(label)}">${q.id}</button>`;
    }).join('');
  }

  function figureHtml(src, alt) {
    return `<figure class="figure">
      <img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" data-zoom="1">
      <figcaption>${esc(alt)} — click image to enlarge</figcaption>
    </figure>`;
  }

  function renderQuestion() {
    const q = visibleQuestions[currentIndex];
    if (!q) {
      content.innerHTML = '<div class="empty-state">No questions found.</div>';
      return;
    }

    const rec = recordOf(q);
    const submitted = !!(rec && rec.submitted);
    const revealed = !!(rec && rec.revealed);
    const done = submitted || revealed;
    const isMulti = q.options && q.options.length > 0 && (q.answerLetters || []).length > 1;
    const hasOptions = q.options && q.options.length > 0;
    const selected = rec ? (rec.selected || []) : [];
    const draft = getDraft(q);

    const typeLabel = {
      single: 'Single choice',
      multiple: 'Multiple choice',
      hotspot: 'Hotspot',
      dragdrop: 'Drag and drop'
    }[q.type] || 'Question';

    const badges = [
      `<span class="badge ${esc(q.type)}">${esc(typeLabel)}</span>`,
      q.category ? `<span class="badge category" title="Priority ${q.category}">P${q.category} · ${esc(CATEGORIES[q.category] || 'General')}</span>` : '',
      ...(q.tags || []).filter((t) => t === 'Case Study').map((t) => `<span class="badge case">${esc(t)}</span>`),
      q.sourcePages && q.sourcePages.length
        ? `<span class="badge source">PDF p.${esc(q.sourcePages[0])}${q.sourcePages.length > 1 ? '–' + q.sourcePages[q.sourcePages.length - 1] : ''}</span>`
        : ''
    ].filter(Boolean).join('');

    // Prompt (case studies can be very long, so clamp them with an expand toggle)
    const longPrompt = q.prompt.length > 900 && (q.tags || []).includes('Case Study');
    const expanded = expandedPrompts.has(q.id);
    const promptClass = longPrompt && !expanded ? 'prompt clamped' : 'prompt';
    const expandBtn = longPrompt
      ? `<button class="expand-btn" type="button" data-expand="${q.id}">${expanded ? 'Collapse case study ▴' : 'Show full case study ▾'}</button>`
      : '';

    // Question images
    const questionFigures = (q.questionImages || []).map((src, i) =>
      figureHtml(src, `Exhibit for question ${q.id}${q.questionImages.length > 1 ? ' (' + (i + 1) + ')' : ''}`)
    ).join('');

    // Options
    let optionsHtml = '';
    if (hasOptions) {
      const userSet = submitted ? new Set(selected) : draft;
      const correctSet = new Set(correctLetters(q));
      optionsHtml = `<div class="options" role="${isMulti ? 'group' : 'radiogroup'}" aria-label="Answer options">` +
        q.options.map((opt, idx) => {
          const isSelected = userSet.has(idx);
          const isCorrect = correctSet.has(idx);
          const cls = ['option'];
          if (done) {
            cls.push('locked');
            if (submitted) {
              if (isCorrect) cls.push('correct');
              else if (isSelected) cls.push('wrong');
            } else if (isCorrect) {
              cls.push('correct');
            }
          } else if (isSelected) {
            cls.push('selected');
          }
          let mark = '';
          if (submitted) {
            if (isCorrect && isSelected) mark = '✓';
            else if (isCorrect) mark = '✓';
            else if (isSelected) mark = '✕';
          } else if (isSelected) {
            mark = '●';
          }
          const role = isMulti ? 'checkbox' : 'radio';
          const ariaChecked = isSelected ? 'true' : 'false';
          const lockedAttr = done ? ' disabled' : '';
          return `<button type="button" class="${cls.join(' ')}" data-option="${idx}" role="${role}" aria-checked="${ariaChecked}"${lockedAttr}>
            <span class="opt-letter">${LETTERS[idx]}</span>
            <span class="opt-text">${esc(opt)}</span>
            ${mark ? `<span class="opt-mark" aria-hidden="true">${mark}</span>` : ''}
          </button>`;
        }).join('') +
        '</div>';
    }

    // Action buttons
    let actionsHtml = '';
    if (hasOptions) {
      if (!done) {
        if (isMulti) {
          actionsHtml = `<div class="actions">
            <button class="primary-btn" type="button" data-action="submit"${draft.size ? '' : ' disabled'}>Check answer</button>
            <span class="hint">Select all that apply${draft.size ? ' — ' + draft.size + ' selected' : ''}.</span>
          </div>`;
        } else {
          actionsHtml = `<div class="actions">
            <span class="hint">Select an option to check your answer.</span>
          </div>`;
        }
      }
    } else if (!done) {
      actionsHtml = `<div class="actions">
        <button class="primary-btn" type="button" data-action="reveal">Show answer</button>
        <span class="hint">This is a ${esc(q.type === 'dragdrop' ? 'drag-and-drop' : 'hotspot')} question — review the exhibit and reveal the answer from the PDF.</span>
      </div>`;
    }

    // Result banner
    let bannerHtml = '';
    if (revealed) {
      bannerHtml = '<div class="result-banner revealed">Answer revealed — review the explanation below.</div>';
    } else if (submitted) {
      const ok = isCorrectSelection(q, selected);
      bannerHtml = ok
        ? '<div class="result-banner correct">✓ Correct — well done!</div>'
        : `<div class="result-banner wrong">✕ Not quite — the correct answer is ${esc(formatAnswerLetters(q))}.</div>`;
    }

    // Answer panel (shown once answered/revealed)
    let answerPanel = '';
    if (done) {
      const answerParts = [];

      if (hasOptions) {
        const correct = correctLetters(q);
        const list = correct.map((idx) =>
          `<div class="answer-option"><b>${LETTERS[idx]}.</b> ${esc(q.options[idx])}</div>`
        ).join('');
        answerParts.push(`<h3>Correct answer${correct.length > 1 ? 's' : ''}</h3><div class="answer-list">${list}</div>`);
      } else if (q.answerText) {
        answerParts.push(`<h3>Answer from the PDF</h3><div class="answer-value">${esc(q.answerText)}</div>`);
      }

      if (q.answerImages && q.answerImages.length) {
        answerParts.push(`<div class="answer-images">${
          q.answerImages.map((src, i) =>
            figureHtml(src, `Answer exhibit for question ${q.id}${q.answerImages.length > 1 ? ' (' + (i + 1) + ')' : ''}`)
          ).join('')
        }</div>`);
      }

      const explanationText = q.explanation || '';
      const explanationImages = (q.explanationImages || []).map((src, i) =>
        figureHtml(src, `Explanation exhibit for question ${q.id}${q.explanationImages.length > 1 ? ' (' + (i + 1) + ')' : ''}`)
      ).join('');

      if (explanationText || explanationImages) {
        answerParts.push(`<div class="explanation-block">
          <h3>Explanation</h3>
          ${explanationImages}
          <div class="explanation-text formatted-text">${formatText(explanationText)}</div>
          <div class="explanation-note">Explanation taken from the CertyIQ DP-700 PDF.</div>
        </div>`);
      } else {
        answerParts.push('<div class="explanation-note">No additional explanation text was included for this question in the source PDF.</div>');
      }

      answerPanel = `<div class="answer-panel">${answerParts.join('')}</div>`;
    }

    const prevDisabled = currentIndex === 0 ? ' disabled' : '';
    const nextDisabled = currentIndex === visibleQuestions.length - 1 ? ' disabled' : '';

    content.innerHTML = `
      <article class="question-card" data-qid="${q.id}">
        <div class="q-head">
          <div class="q-number">Question ${q.id} <span style="color:var(--muted);font-weight:600">of ${visibleQuestions.length}</span></div>
          <div class="badges">${badges}</div>
        </div>

        <div class="prompt-wrap">
          <div class="${promptClass} formatted-text">${formatText(q.prompt)}</div>
          ${expandBtn}
        </div>

        ${questionFigures ? `<div class="figures">${questionFigures}</div>` : ''}
        ${optionsHtml}
        ${actionsHtml}
        ${bannerHtml}
        ${answerPanel}

        <div class="q-footer">
          <button class="nav-btn" type="button" data-action="prev"${prevDisabled}>← Previous</button>
          <div class="footer-mid">
            ${!done ? `<button class="ghost-btn" type="button" data-action="reveal">Show answer</button>` : ''}
            <button class="ghost-btn" type="button" data-action="clear-one">Reset this question</button>
          </div>
          <button class="nav-btn" type="button" data-action="next"${nextDisabled}>Next →</button>
        </div>
      </article>
    `;

    if (scrollOnRender) {
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
      scrollOnRender = false;
    }
    if (window.innerWidth <= 900 && navCard) navCard.open = false;
  }

  function formatAnswerLetters(q) {
    if (!q.options || !q.options.length) return q.answerText || 'shown below';
    return correctLetters(q).map((i) => LETTERS[i]).join(', ');
  }

  // ---------- Interaction ----------

  function goTo(index, pushHash) {
    const next = Math.max(0, Math.min(visibleQuestions.length - 1, index));
    currentIndex = next;
    scrollOnRender = true;
    const q = visibleQuestions[currentIndex];
    if (pushHash !== false) {
      try { history.replaceState(null, '', '#q' + q.id); } catch (_) { location.hash = '#q' + q.id; }
    }
    renderAll();
  }

  function selectOption(q, idx) {
    const rec = recordOf(q);
    if (rec && (rec.submitted || rec.revealed)) return;

    const hasOptions = q.options && q.options.length > 0;
    const isMulti = hasOptions && (q.answerLetters || []).length > 1;
    if (!hasOptions) return;

    if (isMulti) {
      const draft = getDraft(q);
      if (draft.has(idx)) draft.delete(idx);
      else draft.add(idx);
      renderQuestion();
      return;
    }

    // Single choice: answer immediately
    answers[q.id] = { selected: [idx], submitted: true, revealed: false };
    saveAnswers();
    renderAll();
  }

  function submitMulti() {
    const q = visibleQuestions[currentIndex];
    if (!q || !q.options) return;
    const draft = getDraft(q);
    if (!draft.size) return;
    answers[q.id] = { selected: Array.from(draft).sort((a, b) => a - b), submitted: true, revealed: false };
    saveAnswers();
    renderAll();
  }

  function revealCurrent() {
    const q = visibleQuestions[currentIndex];
    if (!q) return;
    answers[q.id] = { selected: [], submitted: false, revealed: true };
    saveAnswers();
    renderAll();
  }

  function clearOne() {
    const q = visibleQuestions[currentIndex];
    if (!q) return;
    delete answers[q.id];
    drafts.delete(q.id);
    saveAnswers();
    renderAll();
  }

  function resetAll() {
    if (!confirm('Reset all answers and progress for DP-700?')) return;
    answers = {};
    drafts.clear();
    expandedPrompts.clear();
    saveAnswers();
    goTo(0);
  }

  // Event delegation
  categoryFilter.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-category]');
    if (!btn) return;
    applyCategory(btn.dataset.category);
  });

  questionNav.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-index]');
    if (!btn) return;
    goTo(Number(btn.dataset.index));
  });

  content.addEventListener('click', (e) => {
    const zoomImg = e.target.closest('img[data-zoom]');
    if (zoomImg) {
      openLightbox(zoomImg.src, zoomImg.alt);
      return;
    }

    const expandBtn = e.target.closest('[data-expand]');
    if (expandBtn) {
      const id = Number(expandBtn.dataset.expand);
      if (expandedPrompts.has(id)) expandedPrompts.delete(id);
      else expandedPrompts.add(id);
      renderQuestion();
      return;
    }

    const optionBtn = e.target.closest('[data-option]');
    if (optionBtn) {
      const q = visibleQuestions[currentIndex];
      if (q) selectOption(q, Number(optionBtn.dataset.option));
      return;
    }

    const actionBtn = e.target.closest('[data-action]');
    if (!actionBtn) return;
    const action = actionBtn.dataset.action;
    if (action === 'prev') goTo(currentIndex - 1);
    else if (action === 'next') goTo(currentIndex + 1);
    else if (action === 'submit') submitMulti();
    else if (action === 'reveal') revealCurrent();
    else if (action === 'clear-one') clearOne();
  });

  $('#resetBtn').addEventListener('click', resetAll);

  // Lightbox
  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || 'Enlarged exhibit';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === lightboxImg || e.target.closest('#lightboxClose')) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      return;
    }
    if (lightbox.classList.contains('open')) return;
    const tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    if (e.key === 'ArrowLeft') goTo(currentIndex - 1);
    else if (e.key === 'ArrowRight') goTo(currentIndex + 1);
  });

  window.addEventListener('hashchange', () => {
    const idx = qIndexFromHash();
    if (idx !== currentIndex) {
      currentIndex = idx;
      scrollOnRender = true;
      renderAll();
    }
  });

  // ---------- Boot ----------

  if (!QUESTIONS.length) {
    content.innerHTML = '<div class="empty-state">Could not load question data. Make sure data.js is present next to this page.</div>';
    return;
  }

  if (window.innerWidth <= 900 && navCard) navCard.open = false;
  renderFilter();
  currentIndex = qIndexFromHash();
  renderAll();
})();
