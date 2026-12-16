import { createContext, useContext, useEffect, useState } from "react";
import { pages, readLang, writeLang } from "./event.js";

const PageContext = createContext(pages.en);

function usePage() {
  return useContext(PageContext);
}

export default function App() {
  const [lang, setLang] = useState(readLang);
  const page = pages[lang];

  useEffect(() => {
    document.documentElement.lang = page.htmlLang;
    document.title = page.documentTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", page.description);
  }, [page]);

  function switchLang() {
    const next = page.otherLang;
    writeLang(next);
    setLang(next);
  }

  return (
    <PageContext.Provider value={page}>
      <a className="skip" href="#what">
        {page.ui.skip}
      </a>
      <Header onSwitchLang={switchLang} />
      <main>
        <Hero />
        <About />
        <Costumes />
        <Schedule />
        <Food />
        <Volunteer />
        <Visit />
        <Faq />
      </main>
      <Footer />
    </PageContext.Provider>
  );
}

function Header({ onSwitchLang }) {
  const page = usePage();
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top">
          <Flag />
          <span>{page.brand}</span>
        </a>
        <nav className="nav" aria-label={page.ui.navLabel}>
          {page.ui.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <button className="lang-switch" type="button" onClick={onSwitchLang}>
          {page.otherLangLabel}
        </button>
        <a className="btn btn-solid" href={`mailto:${page.contact.email}`}>
          {page.ui.emailUs}
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const page = usePage();
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">{page.eyebrow}</p>
        <h1>{page.title}</h1>
        <p className="subtitle">{page.subtitle}</p>
        {page.sayIt ? (
          <p className="say-it">
            {page.sayIt.label} <strong>{page.sayIt.sound}</strong>
          </p>
        ) : null}
        <p className="tagline">{page.tagline}</p>
        <ul className="promises">
          {page.promises.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="fact-row">
          <Fact label={page.when.label} headline={page.when.headline} detail={page.when.detail} />
          <Fact label={page.where.label} headline={page.where.headline} detail={page.where.detail} />
          <Fact label={page.cost.label} headline={page.cost.headline} detail={page.cost.detail} />
        </div>
        <div className="cta-row">
          <a className="btn btn-solid" href={`mailto:${page.contact.email}`}>
            {page.ui.emailUs}
          </a>
          <a className="btn btn-ghost" href="#what">
            {page.ui.whatLink}
          </a>
        </div>
      </div>
      <aside className="mask-card">
        <img
          className="hall-photo poster"
          src={`${import.meta.env.BASE_URL}Gemini_Generated_Image_yirpcuyirpcuyirp.jpeg`}
          alt={page.photos.posterAlt}
        />
        <p>{page.maskCaption}</p>
      </aside>
    </section>
  );
}

function Fact({ label, headline, detail }) {
  return (
    <article className="fact">
      <p className="fact-label">{label}</p>
      <p className="fact-headline">{headline}</p>
      {detail ? <p className="fact-detail">{detail}</p> : null}
    </article>
  );
}

function About() {
  const page = usePage();
  return (
    <section className="about" id="what">
      <div>
        <h2>{page.aboutTitle}</h2>
        {page.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <aside className="why">
        <h2>{page.whyTitle}</h2>
        <ul>
          {page.why.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </aside>
    </section>
  );
}

function Schedule() {
  const page = usePage();
  return (
    <section className="band" id="schedule">
      <div className="narrow schedule-layout">
        <div>
          <h2>{page.scheduleTitle}</h2>
          <p className="lede">{page.scheduleNote}</p>
        <ol className="timeline">
          {page.schedule.map((item) => (
            <li key={item.title}>
              <p className="time">{item.time}</p>
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        </div>
        <div className="schedule-photos">
          <figure className="match-photo">
            <img
              src={`${import.meta.env.BASE_URL}lasininis-kanapinis.jpg`}
              alt={page.photos.matchAlt}
            />
            <figcaption>{page.photos.matchCaption}</figcaption>
          </figure>
          <figure className="match-photo">
            <img
              src={`${import.meta.env.BASE_URL}more.jpg`}
              alt={page.photos.moreAlt}
            />
            <figcaption>{page.photos.moreCaption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Food() {
  const page = usePage();
  return (
    <section className="band band-food" id="food">
      <div className="narrow food-layout">
        <div>
          <h2>{page.foodTitle}</h2>
          <p className="lede">{page.foodIntro}</p>
          <div className="stack">
            {page.food.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
          <div className="trad-table">
            <h3>{page.foodTradTitle}</h3>
            <p>{page.foodTradIntro}</p>
            <dl>
              {page.foodTrad.map((dish) => (
                <div key={dish.title}>
                  <dt>{dish.title}</dt>
                  <dd>{dish.detail}</dd>
                </div>
              ))}
            </dl>
            <p className="trad-source">{page.foodTradSource}</p>
          </div>
        </div>
        <figure className="match-photo section-photo">
          <img src={`${import.meta.env.BASE_URL}blynai.jpg`} alt={page.photos.pancakesAlt} />
          <figcaption>{page.photos.pancakesCaption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

const COSTUME_PAGES = [
  "Gemini_Generated_Image_kp1zimkp1zimkp1z (2).jpeg",
  "Gemini_Generated_Image_kp1zimkp1zimkp1z (3).jpeg",
];

function Costumes() {
  const page = usePage();
  return (
    <section className="band band-costumes" id="costumes">
      <div className="narrow">
        <h2>{page.costumesTitle}</h2>
        <p className="lede">{page.costumesIntro}</p>
        <div className="costume-pages">
          {COSTUME_PAGES.map((file, index) => {
            const src = `${import.meta.env.BASE_URL}${encodeURIComponent(file)}`;
            return (
              <a key={file} href={src} target="_blank" rel="noreferrer">
                <img src={src} alt={page.costumePageAlt[index]} loading="lazy" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Volunteer() {
  const page = usePage();
  return (
    <section className="band band-volunteer" id="volunteer">
      <div className="narrow">
        <h2>{page.volunteerTitle}</h2>
        <p className="lede">{page.volunteerIntro}</p>
        <div className="volunteer-grid">
          {page.volunteerJobs.map((job) => {
            const subject = encodeURIComponent(
              page.volunteerMailSubject.replace("{title}", job.title),
            );
            const body = encodeURIComponent(
              page.volunteerMailBody.replace("{title}", job.title),
            );
            return (
              <article className="card volunteer-card" key={job.title}>
                <h3>{job.title}</h3>
                <p>{job.detail}</p>
                <a
                  className="btn btn-solid"
                  href={`mailto:${page.contact.email}?subject=${subject}&body=${body}`}
                >
                  {page.volunteerButton}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Visit() {
  const page = usePage();
  return (
    <section className="band band-visit" id="visit">
      <div className="narrow">
        <h2>{page.visitTitle}</h2>
        <p className="lede">{page.visitIntro}</p>
        <div className="visit-grid">
          {page.visit.map((item) => (
            <article className="card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
          <article className="card contact-card">
            <h3>{page.ui.contact}</h3>
            <p>
              {page.ui.email} <span className="mono">{page.contact.email}</span>
            </p>
            {page.contact.phone ? (
              <p>
                {page.ui.phone} <span className="mono">{page.contact.phone}</span>
              </p>
            ) : null}
            <a className="btn btn-solid" href={`mailto:${page.contact.email}`}>
              {page.ui.emailUs}
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const page = usePage();
  return (
    <section className="band band-faq" id="faq">
      <div className="narrow">
        <h2>{page.faqTitle}</h2>
        <div className="faq-list">
          {page.faq.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const page = usePage();
  const [beforeCode, afterCode] = page.footerNote.split("src/event.js");
  return (
    <footer className="site-footer">
      <div className="narrow">
        <p className="footer-title">
          {page.title}
          {page.footerJoiner}
          {page.parish}
        </p>
        <p className="footer-byline">{page.organizers}</p>
        {page.footerNote ? (
          <p className="footer-note">
            {beforeCode}
            <code>src/event.js</code>
            {afterCode}
          </p>
        ) : null}
      </div>
    </footer>
  );
}

function Flag() {
  return (
    <svg className="flag" viewBox="0 0 28 20" aria-hidden="true">
      <rect width="28" height="6.67" fill="#fdb913" />
      <rect y="6.67" width="28" height="6.66" fill="#006a44" />
      <rect y="13.33" width="28" height="6.67" fill="#c1272d" />
    </svg>
  );
}
