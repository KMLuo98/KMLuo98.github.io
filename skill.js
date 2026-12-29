(() => {
const labels = {
  en: {
    back: '← All skills', language: 'Language', category: 'Codex skills',
    label: 'Access code', download: 'Download ZIP', ready: 'Enter your code to download this skill.',
    loading: 'Preparing your download…', done: 'Download started.',
    invalid: 'Incorrect access code. Please try again.', failed: 'Could not load the package. Please reload and try again.',
    unavailable: 'Open this page over HTTPS in a browser with Web Crypto support.',
    usage: 'Installation and example', unzip: 'Extract the ZIP into ~/.codex/skills/ so the main file is at',
    start: 'Open a new Codex session in your manuscript folder and try this request.'
  },
  zh: {
    back: '← 全部科研技能', language: '语言', category: 'Codex 科研技能',
    label: '授权码', download: '下载 ZIP 压缩包', ready: '输入授权码后即可下载此技能。',
    loading: '正在准备下载…', done: '已开始下载。', invalid: '授权码不正确，请重新输入。',
    failed: '下载包加载失败，请刷新页面后重试。', unavailable: '请通过 HTTPS 访问，并使用支持 Web Crypto 的浏览器。',
    usage: '安装与使用示例', unzip: '将压缩包解压到 ~/.codex/skills/ 目录，确认主文件位于',
    start: '在稿件所在的项目中新建 Codex 会话，参考下面的示例提出要求。'
  }
};

const skills = {
  writing: {
    id: 'paper-writing-skill',
    releases: [
      { version: 'v2.0', asset: 'paper-writing-skill-v2.0', file: 'PaperWritingSkill-v2.0.zip' },
      { version: 'v1.0', asset: 'paper-writing-skill', file: 'PaperWritingSkill-v1.0.zip' }
    ],
    en: {
      name: 'PaperWritingSkill',
      intro: 'Write and revise physics manuscripts in the style of the American Physical Society (APS). The skill supports both Regular Articles and Letters. Its writing exercises draw primarily on papers from Physical Review E (PRE) and Physical Review Letters (PRL).',
      version: 'Download version', current: 'Current', previous: 'Previous release',
      updatesTitle: 'What’s new in v2.0',
      changes: [
        ['Study comparable papers before outlining', 'When searches are allowed, the skill looks for papers that address a similar physical question in the target format. It examines their arguments, figures, and captions, then records the DOI and the sections or figures that informed each writing decision.'],
        ['Rebuild the figure sequence from the data', 'For a full draft, the skill starts with the observations and asks which comparison could distinguish competing explanations. It can combine or split existing plots and, when permitted, use the original data for a new calculation. It keeps new results separate from earlier observations.'],
        ['Sharpen the abstract and introduction', 'The abstract keeps a number when its value is central to the discovery. The introduction explains what earlier work leaves unresolved. A Regular Article typically develops the contribution in two linked paragraphs, while a Letter makes the same turn in a compact passage.'],
        ['Explain the physics between equations', 'Both REVTeX templates now guide authors to give a coupled system one shared number. Between independently numbered equations, the text explains what follows from the first relation and why the next one is needed.']
      ],
      features: 'How the skill works with your results',
      sections: [
        ['Find the central question', 'Start with your figures, derivations, simulation results, or a draft. The skill identifies what you varied, what you measured, and which comparison supports each finding. It separates analytical results from numerical observations and flags explanations that still need a test.'],
        ['Plan a Regular Article', 'Consider two networks that reach the same steady state at different rates. A Regular Article outline could define the relaxation time, derive a prediction in a solvable limit, test it in both networks, and examine where it fails as the coupling changes. The discussion explains the limits of the model, and a separate conclusion answers the opening question.'],
        ['Plan a Letter', 'With the same results, a Letter could open with the two relaxation curves. What sets the difference in rates? The outline keeps the key derivation and the comparison that distinguishes competing explanations, then closes with a single paragraph on the physical implication and its limits.'],
        ['Draft the title, abstract, and introduction', 'The skill links the title to the main finding and checks that the abstract states what changed, under which conditions, and why it matters. For the introduction, it connects each relevant paper to a specific result, identifies the question left open, and leads into your first calculation or observation.'],
        ['Explain equations and approximations', 'For each central equation, the draft defines the symbols, states the assumptions, and explains what the relation predicts. If a derivation uses two approximations, the skill can plan separate comparisons to locate the step at which the prediction starts to drift.'],
        ['Design figures and captions', 'A figure plan specifies the observable, axes, units, fixed parameters, panel order, and the comparison each panel should make visible. For the network example, it can pair time traces on a shared scale with a plot of relaxation rate versus coupling and identify the range where theory and simulation agree.'],
        ['Revise the scientific English', 'Ask for a section rewrite or a focused edit. The skill checks whether verbs such as “predict” and “recover” match the evidence. For example, if a rate was fitted to the very curve being discussed, it describes the fit and identifies the independent comparison needed to test a prediction.'],
        ['Decide what belongs in the main text', 'The skill keeps assumptions and comparisons that change the conclusion alongside the result. It can move a lengthy intermediate calculation to an appendix, outline a reproducibility check for supplemental material, or explain why the main text is sufficient.'],
        ['Prepare a LaTeX draft', 'Start from your existing project or the included REVTeX templates. The skill can organize BibTeX entries, check citations and equation references, and inspect the compiled PDF for misplaced figures, unreadable labels, and broken cross-references when a TeX environment is available.']
      ],
      contents: 'The ZIP includes seven writing guides, separate LaTeX templates for Regular Articles and Letters, a sample BibTeX file, and the Codex skill configuration.',
      start: 'Open a new Codex session in your project. Try either of these requests with your own files.',
      usage: 'Installation and example requests',
      example: 'Use $paper-writing-skill to outline an APS-style Regular Article from my derivation and simulation data. For each section, list the question, the relevant equation or figure, and the result that leads to the next section. Flag missing tests separately.',
      secondExample: 'Use $paper-writing-skill to recast my draft as an APS-style Letter. Propose a title and abstract, explain which comparison should open the paper, and identify the derivations that can move to an appendix. Preserve the conditions under which the result holds.',
      note: 'The separate prl-figure-style skill mentioned in the guides is not bundled. Check the target journal’s current submission requirements before submitting.'
    },
    zh: {
      name: 'PaperWritingSkill',
      intro: '面向美国物理学会（APS）风格的物理论文写作与修改，支持常规论文（Regular Article）和快报（Letter）两种体例。写作训练主要以《物理评论 E》（PRE）和《物理评论快报》（PRL）的论文为范例。',
      version: '下载版本', current: '当前版本', previous: '历史版本',
      updatesTitle: 'v2.0 新增与改进',
      changes: [
        ['动笔前研读同类论文', '在允许检索时，优先选取目标期刊中研究相近物理问题、稿型相同的论文。对照正文、图表和图注，分析作者如何提出问题、安排关键对照，并在独立笔记中记录 DOI、相关章节和图号，说明哪些写作决策可供借鉴。'],
        ['从原始数据重新设计图表', '撰写全文时，先判断哪组对照能区分不同的物理解释，再决定已有图表该保留、合并、拆分还是重画。例如，两组数据的稳态相同，可以回到原始时间序列比较弛豫速率。若任务允许，还可补做计算，单独标明新结果。'],
        ['让摘要和引言突出发现', '摘要只保留本身就体现核心发现的数值。引言交代已有理论在哪些条件下仍无法解释或预测现象。常规论文通常用两段衔接研究贡献，先讲方法与发现，再讲机制或验证。快报则用一段紧凑的文字回应开篇问题。'],
        ['在公式之间补足物理推理', '两套 REVTeX 模板同步更新。需要联立阅读的方程组共用一个编号。对于各自独立编号的公式，先解释上一式揭示了什么，再说明为什么需要下一式，简短的辅助定义则放在行文中。']
      ],
      features: '如何把研究结果写成论文',
      sections: [
        ['从结果中提炼物理问题', '可以从几张图、一段推导、一组模拟数据或已有初稿开始。逐项梳理改变了哪个参数、观测了什么量、哪组对照支撑了结论，再区分哪些结果已有解析证明、哪些来自数值观测、哪些机制还需要验证。'],
        ['常规论文（Regular Article）', '假设两个网络最终到达相同的稳态，弛豫速率却不同。常规论文可以先定义弛豫时间，在可解极限下推导理论预期，再用两个网络的数值结果检验，并考察耦合强度改变时理论从何处开始失效。讨论部分解释模型的适用范围，结论单独成节，回答开篇的问题。'],
        ['快报（Letter）', '同一组结果写成快报，可以直接从两条弛豫曲线切入。既然终态相同，是什么决定了弛豫快慢？围绕这个问题，保留关键推导和能区分不同解释的那组对照，最后用一段话交代这一发现的物理意义和成立条件。'],
        ['组织标题、摘要与引言', '根据核心发现拟定标题，逐项检查摘要有没有交代“什么发生了变化、在什么条件下变化、这一变化意味着什么”。引言则把相关文献与具体进展对应起来，从已有解释尚未解决的问题，自然过渡到本文的第一项计算或观测。'],
        ['讲清公式与近似', '在关键公式前交代物理假设，按出现顺序定义符号，随后解释公式给出了什么可检验的预言。如果推导中连续用了两步近似，还可以分别设计对照，判断偏差究竟从哪一步开始出现。'],
        ['逐图设计对照与图注', '为每幅图列出观测量、坐标轴、单位、固定参数、分图顺序，以及读者应当从中看出的差异。以弛豫问题为例，先用统一的时间尺度展示两条曲线，再画出弛豫速率随耦合强度的变化，对照理论与模拟，标明两者吻合的区间。'],
        ['修改英文科学表述', '可以重写整节，也可以只改一句话。例如，若弛豫速率是从同一条曲线拟合出来的，就应准确描述拟合结果。若要使用“预测”一词，工具会指出还需要哪组独立数据来检验。'],
        ['取舍正文、附录与补充材料', '把会改变结论的假设和关键对照留在正文。对于较长的中间推导和复现所需的数值检验，分别说明哪些适合写进附录、哪些适合放进补充材料，以及何时正文已经足够完整。'],
        ['整理 LaTeX 稿件', '可以沿用已有工程，也可以从随包提供的 REVTeX 模板起稿。整理 BibTeX 条目，核对引文、公式编号和交叉引用。若具备 TeX 编译环境，还可检查 PDF 中图表的位置、标注的可读性及引用是否正确。']
      ],
      contents: '压缩包内含 7 份写作指南、常规论文与快报两套 LaTeX 模板、BibTeX 示例文件及 Codex 技能配置。',
      start: '在论文项目中新建 Codex 会话，按所需稿型选择下面的示例。',
      example: '请用 $paper-writing-skill 根据现有推导和模拟数据，拟一份 APS 风格的常规论文（Regular Article）提纲。逐节列出要回答的问题、对应的公式或图表，以及引出下一节的结果。尚需补做的检验请单独列出。',
      secondExample: '请用 $paper-writing-skill 把现有初稿改写成 APS 风格的快报（Letter）。先拟标题和摘要，说明用哪组对照开篇最有说服力，列出可以移到附录的推导，并保留结论成立的条件。',
      note: '指南中提到的 prl-figure-style 是独立的绘图技能，本压缩包不含该技能。投稿前请另行核对目标期刊的最新要求。'
    }
  },
  audit: {
    id: 'paper-audit', file: 'paper-audit.zip',
    en: {
      name: 'Paper Audit',
      intro: 'Review a LaTeX, Word, PDF, or plain-text manuscript before submission. Run all 12 checks or focus on one question, such as whether every result in the abstract is supported by the figures.',
      features: 'What the audit covers',
      sections: [
        ['Abstract and introduction', 'Identify the main findings from the body and figures first. Match them to the abstract and flag partial coverage or omissions. Check whether the introduction explains what earlier work achieved, what remains open, and how this paper advances the field.'],
        ['Authors and affiliations', 'Compare names, order, affiliation numbers, and corresponding author details with the records you supply. Flag conflicts for author confirmation and check any journal-specific fields you request.'],
        ['References and publication status', 'Follow each citation to its bibliography entry and compare the DOI, authors, title, year, volume, and article number with publisher records. The report records sources and separates verified entries from corrections and unresolved cases.'],
        ['Consistency across the paper', 'Compare units, signs, parameters, and trends across equations, captions, tables, and supplementary material. Check the conditions on both sides of an apparent contradiction. Trace abbreviations from first use and distinguish accidental duplication from useful explanation.'],
        ['Submission cleanup', 'Locate editing notes, local paths, placeholders, and passages addressed to reviewers. Distinguish numerical settings needed for reproducibility from incidental run details. Suggest wording that reflects the strength and limits of the evidence.'],
        ['Review the findings', 'Each issue includes a page, section, or figure reference, a reason, and a proposed correction. Request a report only, or ask for supported edits to an editable draft followed by a second check of citations and cross-references.']
      ],
      contents: 'The ZIP contains the 12-part audit instructions in Chinese and the Codex configuration. For a full reference check, include your bibliography and enable access to publisher records.',
      example: 'Use $paper-audit to review main.tex and the compiled PDF. Compare each abstract claim with the results and check every cited reference. Give me a separate report with source links and unresolved items. Leave the manuscript unchanged.',
      note: 'The skill follows a published-only citation policy, including formally published online articles. It excludes conflict-of-interest and AI-use statements. Review the journal’s disclosure requirements separately.'
    },
    zh: {
      name: '论文审计',
      intro: '投稿前，可以对 LaTeX、Word、PDF 或纯文本稿件做 12 项检查，也可以只核查一个问题，例如摘要是否遗漏了关键结果，或文末的预印本是否已有正式发表版本。',
      features: '检查范围与交付内容',
      sections: [
        ['摘要与引言', '先从正文和关键图表中提取主要发现，再逐项对照摘要，标明完整覆盖、部分覆盖或遗漏。检查引言是否把已有进展、尚未解决的问题和本文贡献讲清楚。'],
        ['作者与单位', '对照作者提供的资料，逐一核对姓名、署名顺序、单位编号、通讯作者标记和邮箱。对共同署名、现地址等有疑问的字段，列出需要作者确认的事项。'],
        ['文献与发表状态', '从正文引文追溯到书目条目，查阅出版方记录，核对 DOI、作者、题名、年份、卷期和文章编号。逐条列出核验来源，区分已核对、需更正和未核实的条目。'],
        ['全文一致性', '对照公式、图表、题注和补充材料，检查单位、正负号、参数与变化趋势。遇到看似矛盾的结果，先核对两处的适用条件。按首次出现顺序检查简称，并区分误复制和必要的重复说明。'],
        ['投稿稿件清理', '定位编辑批注、本地路径、占位文字和写给审稿人的解释。区分复现实验所需的参数与无关的运行记录，对超出证据范围的表述给出可替换的文字。'],
        ['报告与复核', '独立报告逐项标注页码、章节或图表号，说明判断依据和建议改法。可以要求只出报告，也可以在可编辑稿中落实有依据的修改，再复核引文、交叉引用及上下文衔接。']
      ],
      contents: '压缩包内含中文编写的 12 项审计规则及 Codex 技能配置。逐条核验文献时，请提供书目文件，并允许访问期刊或出版方的记录。',
      example: '请用 $paper-audit 核对 main.tex 和编译后的 PDF。逐项检查摘要中的结论是否有正文依据，核验全部引用文献，并在独立报告中列出来源链接和待确认项。不要修改原稿。',
      note: '这套规则只保留正式发表的文献，包括已在线正式发表的文章。利益冲突和 AI 使用声明不在审计范围内，请按目标期刊的要求另行核对。'
    }
  }
};

const selected = new URLSearchParams(location.search).get('skill');
if (selected !== 'writing' && selected !== 'audit') {
  location.replace('./index.html#skills');
  return;
}
const skill = skills[selected];
const other = selected === 'writing' ? 'audit' : 'writing';
const byId = id => document.getElementById(id);
const form = byId('download');
const code = byId('code');
const release = byId('release');
const releases = skill.releases || [{ asset: skill.id, file: skill.file }];
const button = form.querySelector('button');
const language = byId('language');
let state = 'ready';

function showState(next) {
  state = next;
  byId('state').textContent = labels[language.value][state];
  byId('state').classList.toggle('error', ['invalid', 'failed', 'unavailable'].includes(state));
  code.setAttribute('aria-invalid', String(state === 'invalid'));
  button.disabled = release.disabled = state === 'loading';
}

function renderSections(container, entries) {
  container.replaceChildren(...entries.map(([heading, text]) => {
    const row = document.createElement('section');
    if (container.id === 'features') row.className = 'app-feature';
    const title = document.createElement('h3');
    title.textContent = heading;
    const body = document.createElement('p');
    body.textContent = text;
    row.append(title, body);
    return row;
  }));
}

function render(lang) {
  language.value = lang;
  const content = { ...labels[lang], ...skill[lang] };
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = content.name + ' | Kaiming Luo';
  document.querySelectorAll('[data-text]').forEach(node => {
    const value = content[node.dataset.text];
    node.hidden = !value;
    node.textContent = value || '';
  });
  if (skill.releases) {
    const chosen = release.value || releases[0].version;
    release.replaceChildren(...releases.map(({ version }, index) => {
      const label = index === 0 ? content.current : content.previous;
      return new Option(version + ' · ' + label, version);
    }));
    release.value = chosen;
    release.hidden = false;
    byId('updates').hidden = false;
    renderSections(byId('changes'), content.changes);
  }
  renderSections(byId('features'), content.sections);
  byId('path').textContent = '~/.codex/skills/' + skill.id + '/SKILL.md';
  byId('other').href = './skill.html?skill=' + other;
  byId('other').textContent = skills[other][lang].name + ' →';
  showState(state);
  document.querySelector('main').hidden = false;
}

function syncLanguage() {
  let lang = 'en';
  try { if (localStorage.getItem('site-language') === 'zh') lang = 'zh'; } catch {}
  render(lang);
}
syncLanguage();
window.addEventListener('pageshow', event => { if (event.persisted) syncLanguage(); });
language.addEventListener('change', () => {
  try { localStorage.setItem('site-language', language.value); } catch {}
  render(language.value);
});

// The only hosted payload is salt (16 bytes), IV (12 bytes), then ciphertext with GCM tag.
async function unlock(input, data, asset) {
  const encoder = new TextEncoder();
  const material = await crypto.subtle.importKey('raw', encoder.encode(input), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: data.slice(0, 16), iterations: 600000, hash: 'SHA-256' },
    material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']
  );
  return crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: data.slice(16, 28), additionalData: encoder.encode(asset) },
    key, data.slice(28)
  );
}

release.addEventListener('change', () => showState('ready'));
code.addEventListener('input', () => { if (state !== 'loading') showState('ready'); });
window.addEventListener('pagehide', () => { form.reset(); showState('ready'); });
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (state === 'loading') return;
  if (!window.crypto?.subtle) return showState('unavailable');
  const input = code.value.trim();
  code.value = '';
  if (!input) return showState('invalid');
  const pkg = releases[release.selectedIndex] || releases[0];
  showState('loading');
  try {
    const response = await fetch('./assets/skills/' + pkg.asset + '.bin');
    if (!response.ok) throw new Error('Package unavailable');
    const zip = await unlock(input, await response.arrayBuffer(), pkg.asset);
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([zip], { type: 'application/zip' }));
    link.download = pkg.file;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    showState('done');
  } catch (error) {
    showState(error.name === 'OperationError' ? 'invalid' : 'failed');
    code.focus();
  }
});
})();
