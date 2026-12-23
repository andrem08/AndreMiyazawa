// Gera o currículo em HTML (PT e EN) a partir de js/i18n.js, para imprimir em PDF.
// Uso:  node tools/cv/build-cv.js <pasta-de-saída>
// Depois: chrome --headless --print-to-pdf=assets/cv/andre-miyazawa-cv-pt.pdf --no-pdf-header-footer <saída>/cv-pt.html
// As experiências, a formação e as certificações vêm do site; resumo, projetos e habilidades
// do currículo ficam aqui, porque são versões curtas do que está no site.

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..', '..');
const src = fs.readFileSync(path.join(root, 'js', 'i18n.js'), 'utf8');
const { LANGUAGES, CREDENTIALS } = new Function(`${src}; return { LANGUAGES, CREDENTIALS };`)();

const CONTACT = {
  email: 'andre08.m@gmail.com',
  phone: '+55 11 96278-0208',
  site: 'andrem08.github.io/AndreMiyazawa',
  linkedin: 'linkedin.com/in/andre-miyazawa-2446a21b7',
  github: 'github.com/andrem08'
};

const CV = {
  pt: {
    lang: 'pt-BR',
    docTitle: 'Currículo · André Miyazawa',
    headline: 'Engenheiro de Software · Salesforce, Go e AWS',
    location: 'São Paulo, SP',
    labels: {
      summary: 'Resumo', experience: 'Experiência', projects: 'Projetos pessoais', education: 'Formação',
      certs: 'Certificações', awards: 'Reconhecimentos', skills: 'Habilidades', languages: 'Idiomas'
    },
    summary: 'Engenheiro de Software na <b>Rede</b>, a empresa de meios de pagamento do <b>Itaú Unibanco</b>. Trabalho na jornada que credencia novos lojistas, das telas e regras de negócio em <b>Salesforce</b> (Apex, LWC, Flow) às APIs em <b>Go</b> na <b>AWS</b>. Liderei a migração das integrações do credenciamento para a nova governança de APIs do banco e fui ponto focal do agrupamento de lojistas, cujos chamados caíram 67%. Vim da área de dados, com base em estatística, Python e R.',
    companies: { rede: 'Rede · Itaú Unibanco', itau: 'Itaú BBA', inmetro: 'Inmetro' },
    metas: { rede: 'Meios de pagamento', itau: 'Risco de Crédito', inmetro: 'Bolsa de pesquisa' },
    projects: [
      '<b>Plataforma de dados com n8n:</b> ETL que reúne num PostgreSQL os dados de um ERP, do Clockify, do GLPI e do Microsoft Planner (Microsoft Graph), com orquestração a cada 30 minutos, UPSERT dinâmico e controle de execução por rota.',
      '<b>Extensão de Chrome (React, TypeScript):</b> coleta dados de um ERP e envia ao n8n; cerca de 190 testes offline com Vitest e CI/CD no GitHub Actions com releases automáticas.',
      '<b>lc, agente de código no terminal:</b> CLI em TypeScript para agentes do LibreChat (Responses API, SSE), com aprovação de cada ação, sandbox e desfazer com git.'
    ],
    skills: [
      ['Salesforce', 'Apex, LWC, Flow, SOQL, Aura, Visualforce, Salesforce CPQ'],
      ['Back-end e integrações', 'Go, Node.js, Python, REST, OAuth2 / STS, mTLS'],
      ['Cloud e DevOps', 'AWS (API Gateway, EKS, Secrets Manager, IAM, Lambda, S3, Glue), Docker, GitHub Actions, CI/CD, Datadog'],
      ['Front-end', 'JavaScript, TypeScript, React, Angular'],
      ['Dados e automação', 'SQL, PostgreSQL, n8n, R, estatística']
    ],
    hackathon: '3º lugar · Hackathon interno de segurança',
    languages: 'Português (nativo) · Inglês (fluente; Cultura Inglesa, Upper Advanced)'
  },
  en: {
    lang: 'en',
    docTitle: 'Resume · André Miyazawa',
    headline: 'Software Engineer · Salesforce, Go and AWS',
    location: 'São Paulo, Brazil',
    labels: {
      summary: 'Summary', experience: 'Experience', projects: 'Personal projects', education: 'Education',
      certs: 'Certifications', awards: 'Awards', skills: 'Skills', languages: 'Languages'
    },
    summary: 'Software Engineer at <b>Rede</b>, the payments company of <b>Itaú Unibanco</b>. I work on the journey that onboards new merchants, from screens and business rules in <b>Salesforce</b> (Apex, LWC, Flow) to <b>Go</b> APIs on <b>AWS</b>. I led the move of the onboarding integrations to the bank\'s new API governance and was the focal point for merchant grouping, whose support tickets dropped 67%. I come from data, with a background in statistics, Python and R.',
    companies: { rede: 'Rede · Itaú Unibanco', itau: 'Itaú BBA', inmetro: 'Inmetro' },
    metas: { rede: 'Payments', itau: 'Credit Risk', inmetro: 'Research grant' },
    projects: [
      '<b>Data platform on n8n:</b> ETL that brings data from an ERP, Clockify, GLPI and Microsoft Planner (Microsoft Graph) into PostgreSQL, orchestrated every 30 minutes, with dynamic UPSERTs and per-route run tracking.',
      '<b>Chrome extension (React, TypeScript):</b> collects ERP data and sends it to n8n; about 190 offline Vitest tests and CI/CD on GitHub Actions with automatic releases.',
      '<b>lc, a terminal coding agent:</b> TypeScript CLI for LibreChat agents (Responses API, SSE), with approval for every action, a sandbox and undo through git.'
    ],
    skills: [
      ['Salesforce', 'Apex, LWC, Flow, SOQL, Aura, Visualforce, Salesforce CPQ'],
      ['Back end and integrations', 'Go, Node.js, Python, REST, OAuth2 / STS, mTLS'],
      ['Cloud and DevOps', 'AWS (API Gateway, EKS, Secrets Manager, IAM, Lambda, S3, Glue), Docker, GitHub Actions, CI/CD, Datadog'],
      ['Front end', 'JavaScript, TypeScript, React, Angular'],
      ['Data and automation', 'SQL, PostgreSQL, n8n, R, statistics']
    ],
    hackathon: '3rd place · Internal security hackathon',
    languages: 'Portuguese (native) · English (fluent; Cultura Inglesa, Upper Advanced)'
  }
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const plain = s => String(s).replace(/<[^>]+>/g, '');

function build(lang) {
  const L = LANGUAGES[lang];
  const c = CV[lang];
  const items = L.experience.items;

  const job = key => {
    const it = items[key];
    const roles = it.roles.map(r => `
      <div class="role">
        <div class="row"><h4>${esc(plain(r.title))}</h4><span class="date">${esc(r.date)}</span></div>
        <ul>${r.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
      </div>`).join('');
    return `
    <div class="job">
      <div class="row"><h3>${esc(c.companies[key])}</h3><span class="meta">${esc(c.metas[key])}</span></div>
      ${roles}
    </div>`;
  };

  const ed = L.education;
  const certs = CREDENTIALS.map(x => `<li>${esc(x.name)} <span class="yr">${esc(x.year)}</span></li>`).join('');
  const awards = [{ name: c.hackathon, year: '2026' }, ...ed.awards]
    .map(a => `<li>${esc(a.name)} <span class="yr">${esc(a.year)}</span></li>`).join('');

  return `<!DOCTYPE html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<title>${esc(c.docTitle)}</title>
<style>
  @page { size: A4; margin: 13mm 14mm 12mm; }
  * { box-sizing: border-box; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { margin: 0; font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif; font-size: 9.3pt; line-height: 1.42; color: #1f2430; }
  a { color: inherit; text-decoration: none; }
  b { font-weight: 600; color: #11151d; }
  header { padding-bottom: 9px; border-bottom: 2px solid #5b4bdb; margin-bottom: 10px; }
  h1 { margin: 0; font-size: 22pt; letter-spacing: .5px; color: #11151d; line-height: 1.1; }
  .headline { margin: 3px 0 6px; font-size: 11pt; font-weight: 600; color: #5b4bdb; }
  .contact { font-size: 8.6pt; color: #4a5160; }
  .contact span + span::before { content: "·"; margin: 0 6px; color: #9aa1ad; }
  section { margin-top: 10px; }
  h2 { margin: 0 0 5px; font-size: 9.2pt; letter-spacing: .3px; text-transform: uppercase; color: #5b4bdb; border-bottom: 1px solid #e2e4ea; padding-bottom: 2px; }
  p { margin: 0; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
  h3 { margin: 0; font-size: 10.6pt; color: #11151d; }
  h4 { margin: 0; font-size: 9.6pt; font-weight: 600; color: #2b3140; }
  .meta, .date, .yr { font-size: 8.4pt; color: #6b7280; white-space: nowrap; }
  .job { margin-bottom: 7px; }
  .job > .row { margin-bottom: 2px; }
  .role { margin: 4px 0 0; }
  .role > .row { break-after: avoid; }
  li { break-inside: avoid; }
  ul { margin: 2px 0 0; padding-left: 14px; }
  li { margin: 0 0 2.5px; }
  li::marker { color: #5b4bdb; }
  .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 0 22px; }
  .plain { list-style: none; padding: 0; }
  .plain li { margin-bottom: 1.5px; }
  .skills { display: grid; grid-template-columns: auto 1fr; gap: 2px 12px; }
  .skills dt { font-weight: 600; color: #2b3140; }
  .skills dd { margin: 0; }
  .keep { break-inside: avoid; }
  .langs { margin-top: 4px; }
  .contact + .contact { margin-top: 1px; }
</style>
</head>
<body>
  <header>
    <h1>André Miyazawa</h1>
    <div class="headline">${esc(c.headline)}</div>
    <div class="contact">
      <span>${esc(c.location)}</span>
      <span><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></span>
      <span>${CONTACT.phone}</span>
    </div>
    <div class="contact">
      <span><a href="https://${CONTACT.linkedin}">${CONTACT.linkedin}</a></span>
      <span><a href="https://${CONTACT.github}">${CONTACT.github}</a></span>
      <span><a href="https://${CONTACT.site}/">${CONTACT.site}</a></span>
    </div>
  </header>

  <section>
    <h2>${c.labels.summary}</h2>
    <p>${c.summary}</p>
  </section>

  <section>
    <h2>${c.labels.experience}</h2>
    ${job('rede')}
    ${job('itau')}
    ${job('inmetro')}
  </section>

  <section class="keep">
    <h2>${c.labels.projects}</h2>
    <ul>${c.projects.map(p => `<li>${p}</li>`).join('')}</ul>
  </section>

  <section class="keep">
    <h2>${c.labels.skills}</h2>
    <dl class="skills">${c.skills.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
  </section>

  <section class="keep">
    <h2>${c.labels.education}</h2>
    <div class="row"><h3>${esc(ed.degree)}</h3><span class="date">${esc(ed.school.replace(/^.*· /, ''))}</span></div>
    <p>${esc(ed.school.replace(/ · [^·]*$/, ''))}</p>
    <p class="langs"><b>${c.labels.languages}:</b> ${esc(c.languages)}</p>
  </section>

  <div class="cols keep">
    <section>
      <h2>${c.labels.certs}</h2>
      <ul class="plain">${certs}</ul>
    </section>
    <section>
      <h2>${c.labels.awards}</h2>
      <ul class="plain">${awards}</ul>
    </section>
  </div>

</body>
</html>`;
}

const out = path.resolve(process.argv[2] || '.');
fs.mkdirSync(out, { recursive: true });
for (const lang of ['pt', 'en']) {
  fs.writeFileSync(path.join(out, `cv-${lang}.html`), build(lang));
  console.log(path.join(out, `cv-${lang}.html`));
}
