import logoCropUrl from '../assets/brand/mezi-logo-crop.png';
import founderUrl from '../assets/brand/founder.jpeg';
import visualizationUrl from '../assets/projects/project-vizualizace-mezi.png';
import bedroomUrl from '../assets/projects/project-loznice-mezi.png';

const services = [
  { title: 'Interiéry' },
  { title: 'Interiérový design' },
  { title: 'Vizualizace' },
  { title: 'Signature nábytek', note: 'připravujeme' },
  { title: 'Konzultace' },
];

const projects = [
  {
    title: 'Rodinný interiér',
    year: '2026',
    type: 'Vizualizace',
    image: visualizationUrl,
  },
  {
    title: 'Ložnice v korunách',
    year: '2026',
    type: 'Vizualizace',
    image: bedroomUrl,
  },
];

const navItems = [
  ['Manifest', '#manifest'],
  ['Founder', '#founder'],
  ['Služby', '#services'],
  ['Projekty', '#projects'],
  ['Kontakt', '#contact'],
];

const splitLine = (text, extraClass = '') =>
  `<span class="line ${extraClass}" data-splitting>${text}</span>`;

export const createApp = () => `
  <div class="cursor" aria-hidden="true"></div>

  <div class="ambient" aria-hidden="true">
    <span class="ambient__field ambient__field--one"></span>
    <span class="ambient__field ambient__field--two"></span>
    <span class="ambient__field ambient__field--three"></span>
  </div>

  <header class="site-header">
    <a class="brand" href="#top" aria-label="MEZI. domů">
      <span class="brand__text">MEZI.</span>
    </a>
    <nav class="nav" aria-label="Hlavní navigace">
      ${navItems.map(([label, href]) => `<a href="${href}">${label}</a>`).join('')}
    </nav>
  </header>

  <main id="top">
    <section class="hero panel" data-section="hero">
      <div class="hero__grain" aria-hidden="true"></div>
      <div class="hero__content" data-parallax>
        <p class="eyebrow reveal">Interiérový design / Vizualizace / Atmosféra</p>
        <h1 class="hero__title" aria-label="MEZI.">
          <img class="hero__logo" src="${logoCropUrl}" alt="" />
        </h1>
        <div class="hero__claim">
          ${splitLine('Prostor začíná dialogem.')}
        </div>
        <p class="hero__manifest reveal">
          Každý projekt začíná člověkem.<br />
          Nejdřív nasloucháme.<br />
          Teprve potom navrhujeme.
        </p>
      </div>
      <a class="scroll-cue" href="#manifest" aria-label="Pokračovat na manifest">
        <span></span>
      </a>
    </section>

    <section class="manifest section" id="manifest">
      <div class="section__number reveal">01</div>
      <div class="manifest__copy">
        <p class="kicker reveal">Manifest</p>
        <h2 class="manifest__title reveal">
          <span>MEZI není jen název.</span>
          <span>Je to prostor mezi člověkem,</span>
          <span>světlem, materiálem</span>
          <span>a domovem.</span>
        </h2>
      </div>
    </section>

    <section class="founder section" id="founder">
      <div class="founder__image image-frame reveal">
        <img src="${founderUrl}" alt="Kristýna Robová" />
      </div>
      <div class="founder__copy">
        <p class="kicker reveal">Founder</p>
        <h2 class="reveal">Kristýna Robová</h2>
        <p class="founder__statement">
          ${splitLine('Interiér nevnímám jen jako krásný obraz.')}
          ${splitLine('Vnímám ji jako možnost vytvářet místa,')}
          ${splitLine('která člověka uzdravují.')}
        </p>
      </div>
    </section>

    <section class="services section" id="services">
      <div class="section__intro">
        <p class="kicker reveal">Služby</p>
        <h2 class="reveal">Navrhujeme atmosféru, ne dekoraci.</h2>
      </div>
      <div class="service-grid">
        ${services
          .map(
            (service, index) => `
              <article class="service-card reveal">
                <span>0${index + 1}</span>
                <h3>${service.title}</h3>
                ${service.note ? `<em>${service.note}</em>` : ''}
              </article>
            `,
          )
          .join('')}
      </div>
    </section>

    <section class="projects" id="projects" aria-label="Vybrané projekty">
      ${projects
        .map(
          (project, index) => `
            <article class="project panel" style="--project-image: url('${project.image}')">
              <img src="${project.image}" alt="${project.title}" loading="${index === 0 ? 'eager' : 'lazy'}" />
              <div class="project__overlay">
                <p class="kicker reveal">Projekt</p>
                <h2 data-splitting>${project.title}</h2>
                <div class="project__meta reveal">
                  <span>${project.year}</span>
                  <span>${project.type}</span>
                </div>
              </div>
            </article>
          `,
        )
        .join('')}
    </section>

    <section class="contact section" id="contact">
      <div class="contact__heading">
        <p class="kicker reveal">Kontakt</p>
        <h2>
          ${splitLine('Začneme rozhovorem.')}
        </h2>
        <a class="contact__email reveal" href="mailto:mezi@studio.cz">mezi@studio.cz</a>
      </div>
      <form class="contact-form reveal" aria-label="Kontaktní formulář" action="mailto:mezi@studio.cz" method="post" enctype="text/plain">
        <label>
          <span>Jméno</span>
          <input type="text" name="name" autocomplete="name" />
        </label>
        <label>
          <span>E-mail</span>
          <input type="email" name="email" autocomplete="email" />
        </label>
        <label>
          <span>O čem má prostor být?</span>
          <textarea name="message" rows="5"></textarea>
        </label>
        <button type="submit">Začít dialog</button>
      </form>
    </section>
  </main>

  <footer class="footer">
    <span>MEZI.</span>
    <span>Prostor začíná dialogem.</span>
  </footer>
`;
