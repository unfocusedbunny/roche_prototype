/*
 * How Sangui was made: a case study. An ordinary reading page, no 3D, and nothing moves by itself.
 * It looks like Mimi's portfolio (light grey page, white cards, Open Sans headings, the system font for text, a mint accent), not like Sangui.
 * The two pieces in Sangui's own colours are the working crowd chart and the 3D cell, shown as the artifacts they are.
 * Order: cover, title and facts, then context, the prototype, key design moments, design system, reflections, who did what.
 */
import { useState } from 'react';
import { FIGMA_URL, CV_FILE } from '../links.js';
import CrowdChart from '../crowd/CrowdChart.jsx';
import Cell3D from './Cell3D.jsx';
import { TUBES, CHART } from '../content.js';
import { keepLang } from '../lang.js';
import {
  TOP,
  NAV,
  WHY,
  WHAT,
  PATH,
  MOMENTS,
  SYSTEM,
  REFLECTIONS,
  CREDIT,
  FOOTER,
} from './content.js';

/* This page lives one folder below the prototype */
/* back to the prototype, in the language the reader came from (this page itself is English only) */
const HOME = keepLang('../'),
  CV = '../' + CV_FILE;
const FIGMA_EMBED =
  FIGMA_URL.replace('https://www.figma.com/', 'https://embed.figma.com/') +
  (FIGMA_URL.includes('?') ? '&' : '?') +
  'embed-host=share';
/* the value the chart on this page shows */
const HEMOGLOBIN = TUBES.flatMap((t) => t.values).find((v) => v.key === 'hemoglobin');

/* Text with its [MIMI: …] gaps shown as yellow notes, so a missing line can't pass for a finished one.
   Words between two pairs of stars (**like this**) are shown bold, and [words](address) become a link. */
function T({ children }) {
  return children.split(/(\[[^\]]+\]\([^)]+\)|\[MIMI:[^\]]*\]|\*\*[^*]+\*\*)/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return (
        <a key={i} href={link[2]}>
          {link[1]}
        </a>
      );
    if (part.startsWith('[MIMI:')) return <mark key={i}>{part}</mark>;
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

const List = ({ items }) => (
  <ul className="list">
    {items.map((p) => (
      <li key={p}>
        <T>{p}</T>
      </li>
    ))}
  </ul>
);

/* The Figma file is only fetched once the reader asks for it */
function Figma() {
  const [on, setOn] = useState(false);
  return (
    <div className="figma">
      {on && (
        <iframe
          ref={(el) => el && el.focus()}
          title={SYSTEM.figma.title}
          src={FIGMA_EMBED}
          allowFullScreen
        />
      )}
      <p>
        {!on && (
          <button className="btn" onClick={() => setOn(true)}>
            {SYSTEM.figma.show}
          </button>
        )}
        <a href={FIGMA_URL}>{SYSTEM.figma.link}</a>
      </p>
      {!on && <p className="fine">{SYSTEM.figma.note}</p>}
    </div>
  );
}

/* The working chart from the prototype, in Sangui's own colours and fonts */
function Chart({ note }) {
  const [who, setWho] = useState(CHART.startCrowd);
  return (
    <figure className="sangui">
      <figcaption>{note}</figcaption>
      <p className="valname">{HEMOGLOBIN.name}</p>
      <CrowdChart v={HEMOGLOBIN} who={who} setWho={setWho} />
    </figure>
  );
}

export default function About() {
  return (
    <>
      <header className="bar">
        <p className="crumb">
          <a href={HOME}>
            <span aria-hidden="true">← </span>
            {TOP.back}
          </a>
          <span aria-hidden="true"> / </span>
          <span>{TOP.here}</span>
        </p>
        <p className="out">
          <a href={FIGMA_URL}>{TOP.links.figma}</a>
          <a href={CV}>{TOP.links.cv}</a>
        </p>
      </header>

      <main>
        <div className="wide">
          <img
            className="cover"
            src={'./' + TOP.cover.file}
            alt={TOP.cover.alt}
            width="1440"
            height="900"
          />
        </div>

        <div className="frame">
          <nav className="toc" aria-label={NAV.label}>
            <ol>
              {NAV.items.map(([id, name]) => (
                <li key={id}>
                  <a href={'#' + id}>{name}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="col">
            <h1>{TOP.title}</h1>
            <p className="lead">
              <a href={HOME}>{TOP.name}</a>
              <T>{TOP.lead}</T>
            </p>
            <dl className="facts">
              {TOP.facts.map(([k, lines]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  {lines.map((l) => (
                    <dd key={l}>{l}</dd>
                  ))}
                </div>
              ))}
            </dl>

            <section id="context">
              <h2>{WHY.heading}</h2>
              <p>
                <T>{WHY.story}</T>
              </p>
            </section>

            <section id="prototype">
              <h2>{WHAT.heading}</h2>
              <img
                className="shot"
                src={'./' + WHAT.shot.file}
                alt={WHAT.shot.alt}
                width="1440"
                height="900"
                loading="lazy"
              />
              <List items={WHAT.points} />
              <Cell3D />
              <h3>{PATH.title}</h3>
              <p>
                <T>{PATH.text}</T>
              </p>
              <figure className="path">
                <div>
                  {PATH.shots.map((s) => (
                    <img
                      key={s.file}
                      src={'./' + s.file}
                      alt={s.alt}
                      width={s.w}
                      height={s.h}
                      loading="lazy"
                    />
                  ))}
                </div>
                <figcaption>{PATH.who}</figcaption>
              </figure>
            </section>

            <section id="moments">
              <h2>{MOMENTS.heading}</h2>
              {MOMENTS.items.map((m, i) => (
                <article className="moment" key={m.key}>
                  <p className="num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3>{m.title}</h3>
                  {m.text.map((p) => (
                    <p key={p}>
                      <T>{p}</T>
                    </p>
                  ))}
                  {m.chart && <Chart note={m.chartNote} />}
                  {m.shots && (
                    <figure className="shots">
                      <div>
                        {m.shots.map((s) => (
                          <img
                            key={s.file}
                            src={'./' + s.file}
                            alt={s.alt}
                            width={s.w}
                            height={s.h}
                            loading="lazy"
                            style={{ flex: s.w / s.h }}
                          />
                        ))}
                      </div>
                      <figcaption>{m.caption}</figcaption>
                    </figure>
                  )}
                  <p className="by">{m.who}</p>
                </article>
              ))}
            </section>

            <section id="system">
              <h2>{SYSTEM.heading}</h2>
              <p>{SYSTEM.credit}</p>
              <ul className="swatches">
                {SYSTEM.colours.map((c) => (
                  <li key={c.name}>
                    <span className="chip" style={{ background: c.css }} />
                    {c.name}
                    <span className="fine">{c.value}</span>
                  </li>
                ))}
              </ul>
              <Figma />
            </section>

            <section id="reflections">
              <h2>{REFLECTIONS.heading}</h2>
              {REFLECTIONS.own.map((p) => (
                <p key={p}>
                  <T>{p}</T>
                </p>
              ))}
              <p>
                <T>{REFLECTIONS.limits}</T>
              </p>
            </section>

            <section id="credit">
              <h2>{CREDIT.heading}</h2>
              {/* on a narrow screen the table scrolls sideways; tabIndex lets the arrow keys do that too */}
              <div className="scroll-x" tabIndex={0} role="region" aria-label={CREDIT.heading}>
                <table>
                  <thead>
                    <tr>
                      <td />
                      {CREDIT.columns.map((c) => (
                        <th key={c} scope="col">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {CREDIT.rows.map(([work, ...who]) => (
                      <tr key={work}>
                        <th scope="row">{work}</th>
                        {who.map((w, i) => (
                          <td key={i}>{w}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                <T>{CREDIT.note}</T>
              </p>
            </section>
          </div>
        </div>
      </main>

      <footer>
        <a href={CV}>{FOOTER.cv}</a> · <a href={FIGMA_URL}>{FOOTER.figma}</a> ·{' '}
        <a href={FOOTER.siteUrl}>{FOOTER.site}</a> ·{' '}
        <a href={'mailto:' + FOOTER.email}>{FOOTER.email}</a>
      </footer>
    </>
  );
}
