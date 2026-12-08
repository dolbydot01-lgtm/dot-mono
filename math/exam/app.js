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

  function renderCover(paper) {
    return `<section class="paper-sheet cover-sheet" aria-label="试卷封面">
      <div class="cover-topline">
        <span>全国硕士研究生招生考试模拟试卷</span>
        <span>数学（三）· 模拟题</span>
      </div>
      <div class="secrecy">绝密 ★ 启用前</div>
      <table class="candidate-grid" aria-label="考生信息">
        <tr><td>考生姓名</td><td></td></tr>
        <tr><td>考生编号</td><td></td></tr>
      </table>
      <div class="cover-title">全国硕士研究生招生考试</div>
      <div class="cover-subtitle">数学（三）模拟试题</div>
      <div class="cover-code">（科目代码：303）· ${escapeHtml(paper.id)}</div>
      <div class="notice-title">考生注意事项</div>
      <div class="cover-rule"></div>
      <ol class="exam-notice">
        <li>考试时间为 180 分钟，满分 150 分。</li>
        <li>选择题和填空题的答案请填写在答题区域；解答题须写出必要的文字说明、证明过程或演算步骤。</li>
        <li>试卷内容涵盖微积分、线性代数和概率论与数理统计。</li>
        <li>本页为模拟练习，不涉及真实考试身份信息。</li>
      </ol>
      <table class="score-table">
        <thead><tr><th>题型</th><th>选择题</th><th>填空题</th><th>解答题</th></tr></thead>
        <tbody>
          <tr><td>分值</td><td>50 分</td><td>30 分</td><td>70 分</td></tr>
          <tr><td>自测分</td><td></td><td></td><td></td></tr>
        </tbody>
      </table>
    </section>`;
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
    return `<section class="answer-panel" aria-label="第${number}题参考答案">
      <h4>参考答案</h4>
      <div class="answer-value"><strong>答案：</strong>${answerText}</div>
      <div class="solution-label">通用解法</div>
      ${general}
      ${quick}
    </section>`;
  }

  function renderQuestion(question, number) {
    const answerSpace = question.type === "solution"
      ? '<div class="work-area" aria-label="解答作答区"></div>'
      : question.type === "fill"
        ? '<div class="fill-line"><span>答：</span></div>'
        : "";
    const options = question.type === "choice" ? renderChoiceOptions(question.options) : "";
    return `<article class="question" id="question-${number}">
      <div class="question-stem"><strong>（${number}）</strong> ${question.stem}</div>
      ${options}
      ${answerSpace}
      ${renderAnswer(question, number)}
    </article>`;
  }

  function renderExamBody(paper) {
    let number = 0;
    return paper.sections.map((section) => {
      const questions = section.questions.map((question) => {
        number += 1;
        return renderQuestion(question, number);
      }).join("");
      return `<section class="section-block" id="section-${section.id}">
        <h2 class="section-heading">${sectionLabels[section.id]}、${section.title}</h2>
        <p class="section-instructions">${escapeHtml(section.instructions)}</p>
        ${questions}
      </section>`;
    }).join("");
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
    paperHost.innerHTML = `${renderCover(currentPaper)}
      <section class="paper-sheet exam-sheet" aria-label="试卷正文">
        <div class="sheet-header">
          <span>全国硕士研究生招生考试模拟试卷</span>
          <span>数学（三）· ${escapeHtml(currentPaper.id)}</span>
        </div>
        <h1 class="exam-kicker">全国硕士研究生招生考试数学（三）模拟试题</h1>
        ${renderExamBody(currentPaper)}
        <div class="page-footer">模拟试卷 · ${escapeHtml(currentPaper.id)} · 共 ${currentPaper.sections.reduce((sum, section) => sum + section.questions.length, 0)} 题</div>
      </section>`;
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
