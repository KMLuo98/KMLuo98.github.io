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
    id: 'paper-writing-skill', file: 'PaperWritingSkill.zip',
    en: {
      name: 'PaperWritingSkill',
      intro: 'Start with a set of figures, a derivation, or an existing draft. This skill helps you decide which physics result should lead the paper and how to make the evidence for it clear to readers.',
      features: 'From results to a manuscript',
      sections: [
        ['Choose the central question', 'Compare the results with the closest published explanation. Identify what remains unresolved, which observation settles it, and where the explanation breaks down. The outline distinguishes results you already have from tests you still need.'],
        ['Plan a Letter or Regular Article', 'For Physical Review Letters, build a compact argument around the decisive comparison. For Physical Review E or Physical Review Research, develop the model, analysis, and evidence in greater depth and close with a separate conclusion.'],
        ['Connect claims to figures', 'Give each figure a question to answer. If two physical states could produce the same plot, identify a second observable or comparison that distinguishes them. Keep the evidence a reader needs to judge the main claim in the paper.'],
        ['Write the physics', 'Define symbols in reading order, make the assumptions behind each equation explicit, and explain what changes across regimes. Check the abstract against the findings, including limiting cases and results that qualify the conclusion.'],
        ['Prepare the LaTeX files', 'Choose a manuscript template, replace the illustrative equations and references, and decide which derivations belong in an appendix or supplement. With a working TeX installation, check the compiled figures, captions, and cross-references at reading size.']
      ],
      contents: 'The ZIP contains seven writing guides, separate LaTeX templates for Letters and Regular Articles, a sample BibTeX file, and the Codex skill configuration.',
      example: 'Use $paper-writing-skill to outline a PRL from my figures and notes. Explain which comparison best supports the main result, give each figure a role, and flag any missing evidence. Stop at the outline.',
      note: 'The separate prl-figure-style skill mentioned in the guides is not bundled. Check the target journal’s current submission requirements before submitting.'
    },
    zh: {
      name: 'PaperWritingSkill',
      intro: '手里已经有了推导、数值结果和几张图，论文该从哪里写起？这套写作工具从结果出发，帮你找出最值得回答的物理问题，梳理证据，再按目标期刊的体例组织全文。',
      features: '从研究结果到论文初稿',
      sections: [
        ['提炼物理问题', '先对照已有研究，找出哪些现象尚未得到解释，再从现有结果中挑出能回答问题的关键对照。与预期不符的结果也纳入分析，并在提纲里区分已有证据和仍需补做的检验。'],
        ['按稿型组织全文', '撰写《物理评论快报》（PRL）时，围绕最有说服力的一组对照展开，合并讨论与结论。撰写《物理评论 E》（PRE）或《物理评论研究》（PRR）的常规论文时，充分交代模型、推导与验证，单列结论。'],
        ['设计图表与对照', '逐图说明读者能从中得出什么判断。如果不同的物理状态会产生相似的曲线，就进一步考虑用哪个观测量或哪组对照加以区分。支撑核心结论的证据保留在正文中。'],
        ['打磨英文表述', '按阅读顺序定义符号，说明公式成立的条件，区分不同参数区间内的物理行为。回看摘要时，逐项核对主要发现、限制条件和会改变结论的反例。'],
        ['整理 LaTeX 稿件', '根据稿型选用模板，替换示例公式和文献，判断哪些推导适合放进附录或补充材料。若本地具备 TeX 编译环境，还可按实际阅读尺寸检查图表、题注和交叉引用。']
      ],
      contents: '压缩包内含 7 份写作指南、短文和常规论文两套 LaTeX 模板、BibTeX 示例文件及 Codex 技能配置。',
      example: '请用 $paper-writing-skill 根据现有图表和笔记拟一份 PRL 提纲。说明哪组对照最能支撑核心结论、每张图分别说明什么，并列出还缺哪些证据。先只给提纲。',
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
const button = form.querySelector('button');
const language = byId('language');
let state = 'ready';

function showState(next) {
  state = next;
  byId('state').textContent = labels[language.value][state];
  byId('state').classList.toggle('error', ['invalid', 'failed', 'unavailable'].includes(state));
  code.setAttribute('aria-invalid', String(state === 'invalid'));
  button.disabled = state === 'loading';
}

function render(lang) {
  language.value = lang;
  const content = { ...labels[lang], ...skill[lang] };
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = content.name + ' | Kaiming Luo';
  document.querySelectorAll('[data-text]').forEach(node => {
    node.textContent = content[node.dataset.text];
  });
  byId('features').replaceChildren(...content.sections.map(([heading, text]) => {
    const row = document.createElement('section');
    row.className = 'app-feature';
    const title = document.createElement('h3');
    title.textContent = heading;
    const body = document.createElement('p');
    body.textContent = text;
    row.append(title, body);
    return row;
  }));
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
async function unlock(input, data) {
  const encoder = new TextEncoder();
  const material = await crypto.subtle.importKey('raw', encoder.encode(input), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: data.slice(0, 16), iterations: 600000, hash: 'SHA-256' },
    material, { name: 'AES-GCM', length: 256 }, false, ['decrypt']
  );
  return crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: data.slice(16, 28), additionalData: encoder.encode(skill.id) },
    key, data.slice(28)
  );
}

code.addEventListener('input', () => { if (state !== 'loading') showState('ready'); });
window.addEventListener('pagehide', () => { form.reset(); showState('ready'); });
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (state === 'loading') return;
  if (!window.crypto?.subtle) return showState('unavailable');
  const input = code.value.trim();
  code.value = '';
  if (!input) return showState('invalid');
  showState('loading');
  try {
    const response = await fetch('./assets/skills/' + skill.id + '.bin');
    if (!response.ok) throw new Error('Package unavailable');
    const zip = await unlock(input, await response.arrayBuffer());
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([zip], { type: 'application/zip' }));
    link.download = skill.file;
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
