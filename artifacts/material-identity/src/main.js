import './index.css';

const heroSupportingCopy = document.querySelector('#why > p:nth-of-type(3)');
if (heroSupportingCopy) {
  heroSupportingCopy.textContent = 'Material Identity provides open industry base schemas that translate established industry standards into a common, machine-readable language — while allowing organizations to define their own requirements.';
}

const schemasHeading = document.querySelector('#schemas');
const schemasHeadingText = schemasHeading && [...schemasHeading.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
if (schemasHeadingText) schemasHeadingText.textContent = 'Open schemas for real industries.';

const schemasIntro = document.querySelector('#schemas + p');
if (schemasIntro) {
  schemasIntro.textContent = 'Explore our documented, versioned industry base schemas. Each provides a harmonized foundation for material declarations and the creation of individual derived schemas.';
}

const howHeading = document.querySelector('#how');
const howIntro = howHeading?.nextElementSibling;
const schemaLayers = howIntro?.nextElementSibling;
const standardsOwnershipCopy = schemaLayers?.nextElementSibling;
if (howHeading && howIntro instanceof HTMLParagraphElement && schemaLayers && standardsOwnershipCopy instanceof HTMLParagraphElement) {
  const headingText = [...howHeading.childNodes].find((node) => node.nodeType === Node.TEXT_NODE);
  if (headingText) headingText.textContent = 'Built on industry standards. Open to individual requirements.';

  howIntro.textContent = 'Material Identity is an open-source, vendor-neutral project. We bring established industry standards, material expertise and technology together to create harmonized, machine-readable JSON schemas.';

  schemaLayers.innerHTML = `
    <div class="box-row flex gap-3 p-4">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="mt-1 flex-none" style="color:var(--fg-muted)" aria-hidden="true"><path d="M12 7v14"></path><path d="M3 18V5a2 2 0 0 1 2-2h3a4 4 0 0 1 4 4 4 4 0 0 1 4-4h3a2 2 0 0 1 2 2v13"></path><path d="M3 18a3 3 0 0 1 3-3h2a4 4 0 0 1 4 4 4 4 0 0 1 4-4h2a3 3 0 0 1 3 3"></path></svg>
      <div><div class="text-[14px] font-semibold">Industry Standard</div><div class="text-[14px]" style="color:var(--fg-muted)">Defines the normative requirements.</div></div>
    </div>
    <div class="box-row flex gap-3 p-4">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="mt-1 flex-none" style="color:var(--fg-muted)" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6"></path><path d="m10 13-2 2 2 2"></path><path d="m14 13 2 2-2 2"></path></svg>
      <div><div class="text-[14px] font-semibold">Industry Base Schema</div><div class="text-[14px]" style="color:var(--fg-muted)">Translates these requirements into a harmonized, machine-readable data structure.</div></div>
    </div>
    <div class="box-row flex gap-3 p-4">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="mt-1 flex-none" style="color:var(--fg-muted)" aria-hidden="true"><path d="m12 2 9 5-9 5-9-5 9-5Z"></path><path d="m3 12 9 5 9-5"></path><path d="m3 17 9 5 9-5"></path></svg>
      <div><div class="text-[14px] font-semibold">Derived Schema</div><div class="text-[14px]" style="color:var(--fg-muted)">Allows individual extensions and additional requirements while preserving the applicable normative requirements.</div></div>
    </div>`;

  const availabilityCopy = document.createElement('p');
  availabilityCopy.className = 'text-[14px]';
  availabilityCopy.style.color = 'var(--fg-muted)';
  availabilityCopy.textContent = 'Industry Base Schemas are open and publicly available. Derived Schemas can be public, licensed or strictly confidential.';
  schemaLayers.after(availabilityCopy);

  standardsOwnershipCopy.textContent = 'Existing industry standards retain their identity and ownership. Organizations retain control over their proprietary knowledge.';
}

const applicationsBox = [...document.querySelectorAll('main .box')].find(
  (box) => box.querySelector('p.font-semibold')?.textContent?.trim() === 'One foundation. Multiple applications.',
);
if (applicationsBox) {
  const headingCopy = applicationsBox.querySelector(':scope > p.font-semibold');
  const description = headingCopy?.nextElementSibling;
  const disclaimer = description?.nextElementSibling;

  if (headingCopy instanceof HTMLParagraphElement && description instanceof HTMLParagraphElement && disclaimer instanceof HTMLParagraphElement) {
    const section = document.createElement('section');
    section.setAttribute('aria-labelledby', 'applications');

    const heading = document.createElement('h2');
    heading.id = 'applications';
    heading.className = 'hd';

    const anchor = document.querySelector('#schemas .anchor');
    if (anchor instanceof HTMLAnchorElement) {
      const sectionAnchor = anchor.cloneNode(true);
      sectionAnchor.href = '#applications';
      sectionAnchor.setAttribute('aria-label', 'Link to this section');
      heading.append(sectionAnchor);
    }
    heading.append(document.createTextNode(headingCopy.textContent.trim()));

    description.className = '';
    description.textContent = 'Material Identity provides shared data definitions, independent of software platforms and technologies. They enable different applications to work with material data consistently, without repeatedly translating or interpreting it.';

    const applicationTypes = [
      ['ERP & Enterprise Systems', '<path d="M4 5c0-1.1 3.6-2 8-2s8 .9 8 2-3.6 2-8 2-8-.9-8-2Z"></path><path d="M4 5v14c0 1.1 3.6 2 8 2s8-.9 8-2V5"></path><path d="M4 12c0 1.1 3.6 2 8 2s8-.9 8-2"></path>'],
      ['Quality Management', '<rect x="5" y="4" width="14" height="18" rx="2"></rect><path d="M9 4.5V3h6v1.5"></path><path d="m9 13 2 2 4-4"></path>'],
      ['Supplier Declarations', '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6"></path><path d="m9 15 2 2 4-4"></path>'],
      ['Compliance & Due Diligence', '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"></path><path d="m9 12 2 2 4-4"></path>'],
      ['Validation & Conformity', '<circle cx="12" cy="12" r="9"></circle><path d="m8 12 3 3 5-6"></path>'],
      ['Industrial Platforms', '<circle cx="12" cy="5" r="2"></circle><circle cx="6" cy="18" r="2"></circle><circle cx="18" cy="18" r="2"></circle><path d="M12 7v4M6 16v-2a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v2"></path>'],
    ];
    const applicationGrid = document.createElement('div');
    applicationGrid.className = 'grid grid-cols-1 gap-3 sm:grid-cols-3';
    applicationGrid.innerHTML = applicationTypes.map(([label, icon]) => `
      <div class="box flex min-h-[78px] flex-col items-center justify-center gap-2 p-3 text-center text-[14px] font-semibold">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="color:var(--fg-muted)" aria-hidden="true">${icon}</svg>
        <span>${label}</span>
      </div>`).join('');

    const divider = document.createElement('div');
    divider.className = 'my-5 border-t';
    divider.setAttribute('aria-hidden', 'true');

    disclaimer.className = 'text-[14px]';
    disclaimer.style.color = 'var(--fg-muted)';
    disclaimer.textContent = 'A schema defines how data is structured and understood. It does not establish who issued the data, whether it has been altered or whether the declared information is accurate.';

    const schemasLink = document.createElement('p');
    schemasLink.className = 'mb-0 text-[14px]';
    schemasLink.innerHTML = 'For verifiable material data, explore the <a href="https://digitalmaterialpassport.com/" target="_blank" rel="noopener noreferrer">Digital Material Passport</a>.';

    section.append(heading, description, applicationGrid, divider, disclaimer, schemasLink);
    applicationsBox.replaceWith(section);
  }
}

const ICONS = {
  system: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-monitor\" aria-hidden=\"true\"><rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\"></rect><line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\"></line><line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\"></line></svg>",
  light: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-sun\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 2v2\"></path><path d=\"M12 20v2\"></path><path d=\"m4.93 4.93 1.41 1.41\"></path><path d=\"m17.66 17.66 1.41 1.41\"></path><path d=\"M2 12h2\"></path><path d=\"M20 12h2\"></path><path d=\"m6.34 17.66-1.41 1.41\"></path><path d=\"m19.07 4.93-1.41 1.41\"></path></svg>",
  dark: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.75\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-moon\" aria-hidden=\"true\"><path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"></path></svg>",
  menu: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-menu\" aria-hidden=\"true\"><path d=\"M4 5h16\"></path><path d=\"M4 12h16\"></path><path d=\"M4 19h16\"></path></svg>",
  close: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-x\" aria-hidden=\"true\"><path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path></svg>"
};

function setUpThemeToggle() {
  const button = document.querySelector('[data-theme-toggle]');
  if (!button) return;
  const nextPreference = { system: 'light', light: 'dark', dark: 'system' };
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = 'system';
  try {
    const stored = localStorage.getItem('mi-theme');
    if (stored === 'light' || stored === 'dark') preference = stored;
  } catch {}
  const apply = () => {
    const dark = preference === 'dark' || (preference === 'system' && darkQuery.matches);
    document.documentElement.classList.toggle('dark', dark);
    const label = `Theme: ${preference}. Switch to ${nextPreference[preference]}`;
    button.innerHTML = ICONS[preference];
    button.setAttribute('aria-label', label);
    button.title = label;
  };
  button.addEventListener('click', () => {
    preference = nextPreference[preference];
    try {
      if (preference === 'system') localStorage.removeItem('mi-theme');
      else localStorage.setItem('mi-theme', preference);
    } catch {}
    apply();
  });
  darkQuery.addEventListener('change', apply);
  apply();
}

function setUpMobileMenu() {
  const button = document.querySelector('[data-menu-toggle]');
  const nav = document.getElementById('mobile-nav');
  if (!button || !nav) return;
  const setOpen = (open) => {
    nav.hidden = !open;
    button.innerHTML = open ? ICONS.close : ICONS.menu;
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  button.addEventListener('click', () => setOpen(nav.hidden));
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
}

function highlightCurrentSection() {
  const links = [...document.querySelectorAll('nav.toc a[href^="#"]')];
  if (links.length === 0) return;
  const sections = links.map((link) => document.getElementById(link.getAttribute('href').slice(1))).filter(Boolean);
  const setActive = (id) => links.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
  setActive(sections[0].id);
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visible[0]) setActive(visible[0].target.id);
  }, { rootMargin: '-70px 0px -65% 0px' });
  sections.forEach((section) => observer.observe(section));
}

setUpThemeToggle();
setUpMobileMenu();
highlightCurrentSection();
