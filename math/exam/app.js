(() => {
  const papers = Array.isArray(window.MATH_PAPERS) ? window.MATH_PAPERS : [];
  const paperSelect = document.getElementById("paperSelect");
  const paperHost = document.getElementById("paperHost");
  const toggleAnswersButton = document.getElementById("toggleAnswers");
  const printPaperButton = document.getElementById("printPaper");
  const printAnswersButton = document.getElementById("printAnswers");
  const metaTitle = document.getElementById("metaTitle");
  const metaPoints = document.getElementById("metaPoints");
  const metaDuration = document.getElementById("metaDuration");
  const metaQuestions = document.getElementById("metaQuestions");
  const metaDate = document.getElementById("metaDate");
  const distribution = document.getElementById("distribution");
  const sectionJump = document.getElementById("sectionJump");

  const subjectLabels = {
    calculus: "微积分",
    "linear-algebra": "线性代数",
    probability: "概率论与数理统计"
  };

  const sectionLabels = {
    choice: "一",
    fill: "二",
    solution: "三"
  };

  const params = new URLSearchParams(window.location.search);
  let remembered = "";
  try {
    remembered = localStorage.getItem("math-exam-selected-paper") || "";
  } catch (_) {}
  let currentPaper = papers.find((paper) => paper.id === params.get("paper"))
    || papers.find((paper) => paper.id === remembered)
    || papers[0];

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function typeset(target = paperHost) {
    if (window.MathJax?.startup?.promise) {
      MathJax.startup.promise
        .then(() => MathJax.typesetPromise([target]))
        .catch(() => {});
    }
  }

  function renderSheetHeader(paper) {
    return `<div class="sheet-header">
      <span>全国硕士研究生招生考试模拟试卷</span>
      <span>数学（三）· ${escapeHtml(paper.id)}</span>
    </div>`;
  }

  function renderChoiceOptions(options) {
    return `<div class="choice-options">${options.map((option, index) =>
      `<div class="choice-option"><span class="choice-letter">(${String.fromCharCode(65 + index)})</span><span>${option}</span></div>`
    ).join("")}</div>`;
  }

  function renderAnswer(question, number) {
    const answerText = question.type === "choice"
      ? `(${String.fromCharCode(65 + question.answerIndex)}) ${question.answer}`
      : question.answer;
    const general = question.solution.general.join("");
    const quick = question.solution.quick
      ? `<div class="solution-label">快捷方法</div><div class="quick-note">${question.solution.quick}</div>`
      : "";
    return `<article class="answer-entry" aria-label="第${number}题参考答案">
      <h4>第 ${number} 题 · 参考答案</h4>
      <div class="answer-question">${question.stem}</div>
      <div class="answer-value"><strong>答案：</strong>${answerText}</div>
      <div class="solution-label">通用解法</div>
      ${general}
      ${quick}
    </article>`;
  }

  function renderAnswers(paper) {
    let number = 0;
    const answers = paper.sections.map((section) => {
      const heading = `<h2>${sectionLabels[section.id]}、${section.title}</h2>`;
      const items = section.questions.map((question) => {
        number += 1;
        return renderAnswer(question, number);
      }).join("");
      return heading + items;
    }).join("");
    return `<section class="answer-archive" id="answerArchive" aria-label="参考答案与解析">
      <header><p>REFERENCE SOLUTIONS</p><h1>参考答案与详细解析</h1><span>${escapeHtml(paper.id)} · 共 ${number} 题</span></header>
      ${answers}
    </section>`;
  }

  function renderQuestion(question, number) {
    const answerSpace = question.type === "solution"
      ? '<div class="work-area" aria-label="解答作答区"></div>'
      : "";
    const options = question.type === "choice" ? renderChoiceOptions(question.options) : "";
    const displayMatch = question.stem.match(/^\s*\\\[([\s\S]*?)\\\]\s*$/);
    const stem = displayMatch ? `\\(${displayMatch[1]}\\)` : question.stem;
    const fillBlank = question.type === "fill" && !stem.includes("\\underline")
      ? '<span class="inline-answer">答：<span class="answer-rule"></span></span>'
      : "";
    return `<article class="question question-${question.type}" id="question-${number}">
      <div class="question-line">
        <strong class="question-number">（${number}）</strong>
        <div class="question-stem">${stem}${fillBlank}</div>
      </div>
      ${options}
      ${answerSpace}
    </article>`;
  }

  function renderSectionHeading(section) {
    return `<h2 class="section-heading" id="section-${section.id}">${sectionLabels[section.id]}、${section.title}</h2>
      <p class="section-instructions">${escapeHtml(section.instructions)}</p>`;
  }

  function renderPage(paper, page, number) {
    const parts = page.parts.map((part) => {
      const heading = part.withHeading ? renderSectionHeading(part.section) : "";
      const questions = part.questions.map((question) => {
        number.value += 1;
        return renderQuestion(question, number.value);
      }).join("");
      return heading + questions;
    }).join("");
    const title = page.showTitle
      ? '<h1 class="exam-kicker">全国硕士研究生招生考试数学（三）模拟试题</h1>'
      : "";
    return `<section class="paper-sheet exam-sheet" data-page="${page.index}" aria-label="试卷第${page.index}页">
      ${renderSheetHeader(paper)}
      ${title}
      ${parts}
      <div class="page-footer">模拟试卷 · ${escapeHtml(paper.id)} · 第 ${page.index} / 4 页</div>
    </section>`;
  }

  function renderExamPages(paper) {
    const [choice, fill, solution] = paper.sections;
    const pages = [
      {index: 1, showTitle: true, parts: [
        {section: choice, questions: choice.questions.slice(0, 5), withHeading: true}
      ]},
      {index: 2, showTitle: false, parts: [
        {section: choice, questions: choice.questions.slice(5, 10), withHeading: false},
        {section: fill, questions: fill.questions.slice(0, 1), withHeading: true}
      ]},
      {index: 3, showTitle: false, parts: [
        {section: fill, questions: fill.questions.slice(1, 6), withHeading: false},
        {section: solution, questions: solution.questions.slice(0, 2), withHeading: true}
      ]},
      {index: 4, showTitle: false, parts: [
        {section: solution, questions: solution.questions.slice(2, 6), withHeading: false}
      ]}
    ];
    const number = {value: 0};
    const rendered = pages.map((page) => renderPage(paper, page, number)).join("");
    if (number.value !== 22) {
      throw new Error(`Expected 22 questions, rendered ${number.value}.`);
    }
    return rendered;
  }

  function renderSidePanel(paper) {
    const totalQuestions = paper.sections.reduce((sum, section) => sum + section.questions.length, 0);
    metaTitle.textContent = paper.title;
    metaPoints.textContent = `${paper.totalPoints} 分`;
    metaDuration.textContent = `${paper.durationMinutes} 分钟`;
    metaQuestions.textContent = `${totalQuestions} 题`;
    metaDate.textContent = paper.id;

    distribution.innerHTML = Object.entries(subjectLabels).map(([key, label]) => {
      const points = paper.subjectPoints[key] || 0;
      const percent = Math.round((points / paper.totalPoints) * 100);
      return `<div class="distribution-row">
        <span>${label}</span><strong>${points} 分</strong>
        <div class="distribution-track"><div class="distribution-fill" style="width:${percent}%"></div></div>
      </div>`;
    }).join("");

    sectionJump.innerHTML = paper.sections.map((section) =>
      `<a href="#section-${section.id}">${sectionLabels[section.id]}、${section.title} · ${section.points} 分</a>`
    ).join("");
  }

  function renderPaper() {
    if (!currentPaper) {
      paperHost.innerHTML = '<div class="empty-state"><h2>暂无模拟试卷</h2><p>请先向题库增加题目并运行组卷脚本。</p></div>';
      return;
    }
    renderSidePanel(currentPaper);
    paperHost.innerHTML = `${renderExamPages(currentPaper)}${renderAnswers(currentPaper)}`;
    document.title = `${currentPaper.title} · ${currentPaper.id}`;
    paperSelect.value = currentPaper.id;
    try {
      localStorage.setItem("math-exam-selected-paper", currentPaper.id);
      const url = new URL(window.location.href);
      url.searchParams.set("paper", currentPaper.id);
      window.history.replaceState({}, "", url);
    } catch (_) {}
    typeset();
  }

  function renderPaperOptions() {
    paperSelect.innerHTML = papers.length
      ? papers.map((paper) => `<option value="${paper.id}">${paper.id} · ${paper.title}</option>`).join("")
      : '<option value="">暂无试卷</option>';
    paperSelect.disabled = papers.length === 0;
  }

  toggleAnswersButton.addEventListener("click", () => {
    const visible = document.body.classList.toggle("show-answers");
    toggleAnswersButton.textContent = visible ? "隐藏参考答案" : "显示参考答案";
    toggleAnswersButton.setAttribute("aria-pressed", String(visible));
  });

  paperSelect.addEventListener("change", () => {
    currentPaper = papers.find((paper) => paper.id === paperSelect.value);
    renderPaper();
  });

  printPaperButton.addEventListener("click", () => {
    document.body.classList.remove("print-answers");
    window.print();
  });

  printAnswersButton.addEventListener("click", () => {
    document.body.classList.add("print-answers");
    window.print();
  });

  window.addEventListener("afterprint", () => {
    document.body.classList.remove("print-answers");
  });

  renderPaperOptions();
  renderPaper();
  window.addEventListener("load", () => typeset());
})();
