import { useState } from 'react'
import RadarReveal from './components/RadarReveal'
import {
  certificates, confusions, hcrAccuracy, internship, links, otherProjects, sarPanels, sarScores, skills,
} from './data/content'

function ThemeButton() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      className="theme"
      onClick={() => {
        document.documentElement.dataset.theme = next
        try { localStorage.setItem('theme', next) } catch { /* storage blocked */ }
        setTheme(next)
      }}
    >
      {next === 'dark' ? 'Dark' : 'Light'}<span className="sr"> theme</span>
    </button>
  )
}

const Out = ({ href, children }) => <a href={href} target="_blank" rel="noreferrer">{children}</a>

function Handwriting() {
  return (
    <article className="project" id="handwriting">
      <header>
        <h3>Reading handwritten Gujarati</h3>
        <p>
          A research project: recognise 46 handwritten Gujarati characters from 10,864 scanned samples. I
          fine-tuned two pretrained vision models under the same training settings and compared them with my
          earlier network trained from scratch.
        </p>
        <p className="stack">PyTorch, MambaVision, ConvNeXt, OpenCV, Scikit-learn</p>
      </header>
      <div className="split">
        <figure>
          <figcaption>Test accuracy on 889 images</figcaption>
          <dl className="bars">
            {hcrAccuracy.map((m) => (
              <div key={m.name} className={m.baseline ? 'baseline' : undefined}>
                <dt>{m.name}</dt>
                <dd><i style={{ '--v': m.value / 100 }} /><b>{m.value}%</b></dd>
              </div>
            ))}
          </dl>
          <p className="note">
            Pretraining made the difference. The two pretrained models are too close to call from one run
            each. Samples are split by sheet, not by writer, so new writers may be harder.
          </p>
        </figure>
        <figure>
          <figcaption>What MambaVision still confuses</figcaption>
          <ul className="pairs">
            {confusions.map(([from, to, n]) => (
              <li key={from + to}>
                <span lang="gu">{from}</span>
                <span className="arrow" aria-label="read as">→</span>
                <span lang="gu" className="wrong">{to}</span>
                <small>{n} times</small>
              </li>
            ))}
          </ul>
        </figure>
      </div>
    </article>
  )
}

function Flood() {
  return (
    <article className="project" id="flood-mapping">
      <header>
        <h3>Mapping floods from space</h3>
        <p>
          Radar satellites see through cloud, so they can map floods while it is still raining. I built the
          full pipeline: speckle filtering, five radar features and a 7.85M-parameter{' '}
          <span className="nb">U-Net</span> that marks water pixel by pixel.
        </p>
        <p className="stack">PyTorch, Rasterio, NumPy, SciPy, Sentinel-1</p>
        <p><Out href={`${links.github}/sar-flood-mapping`}>Code on GitHub</Out></p>
      </header>
      <ul className="panels">
        {sarPanels.map((p) => (
          <li key={p.src}>
            <img src={p.src} alt={p.alt} width="512" height="512" loading="lazy" />
            <span>{p.label}</span>
          </li>
        ))}
      </ul>
      <p className="legend">
        <span className="hit">Correct water</span>
        <span className="false">False alarm</span>
        <span className="miss">Missed water</span>
      </p>
      <div className="split">
        <table>
          <thead><tr><th scope="col">Test region</th><th scope="col">Tiles</th><th scope="col">F1</th><th scope="col">IoU</th></tr></thead>
          <tbody>
            {sarScores.map((s) => (
              <tr key={s.region}><th scope="row">{s.region}</th><td>{s.tiles}</td><td>{s.f1}</td><td>{s.iou}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="note">
          The model trained on 8 tiles from Bolivia only. I tested it on India without retraining to see how
          much a new landscape hurts, and the drop is large. The Bolivia test set is only 3 tiles, so the
          India score says more.
        </p>
      </div>
    </article>
  )
}

function ExcelQuery() {
  return (
    <article className="project" id="excel">
      <header>
        <h3>Asking a spreadsheet questions</h3>
        <p>
          A command-line tool that turns a plain-English question into Pandas code with Llama&nbsp;3 running
          locally, checks the code, then runs it. About 85% of questions succeed, and reporting takes about
          70% less time.
        </p>
        <p className="stack">Python, Pandas, Ollama, Llama 3</p>
        <p><Out href={`${links.github}/AI_Excel_Query_System`}>Code on GitHub</Out></p>
      </header>
      <ol className="flow">
        <li>
          <h4>You ask</h4>
          <p className="ask">Which item sold most between 10am and 12pm?</p>
        </li>
        <li>
          <h4>Llama 3 writes Pandas</h4>
          <pre tabIndex="0" aria-label="Example Pandas code"><code>{`morning = df[
  (df["OrderHour"] >= 10)
  & (df["OrderHour"] < 12)
]
result = (
  morning.groupby("ItemName")
  ["Quantity"].sum().idxmax()
)`}</code></pre>
        </li>
        <li>
          <h4>The code is checked before it runs</h4>
          <p>Imports, file opening, <code>eval</code> and <code>exec</code> are rejected. If the code fails, the error goes back to the model for one more try.</p>
        </li>
      </ol>
    </article>
  )
}

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <header className="top">
        <a className="name" href="#top">Kavy Amrutiya</a>
        <nav aria-label="Main">
          <a href="#work">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#background">Background</a>
          <a href="#contact">Contact</a>
        </nav>
        <ThemeButton />
      </header>

      <main id="top">
        <section className="hero">
          <div>
            <h1>I teach models to read radar images and handwriting.</h1>
            <p className="lead">
              I&rsquo;m Kavy, a Computer Engineering student at CHARUSAT in Gujarat, India. I&rsquo;m looking for an
              AI / machine learning engineering internship.
            </p>
            <p className="actions">
              <a className="button" href={links.resume} target="_blank" rel="noreferrer">View resume (PDF)</a>
              <a href={`mailto:${links.email}`}>Email me</a>
              <Out href={links.github}>GitHub</Out>
            </p>
          </div>
          <RadarReveal />
        </section>

        <section id="work" aria-labelledby="work-title">
          <h2 id="work-title">Projects</h2>
          <Handwriting />
          <Flood />
          <ExcelQuery />
          <h3 className="more-title">More things I&rsquo;ve built</h3>
          <ul className="more">
            {otherProjects.map((p) => (
              <li key={p.name}>
                <h4>{p.url ? <Out href={p.url}>{p.name}</Out> : p.name}</h4>
                <p>{p.text}</p>
                <p className="stack">{p.stack}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" aria-labelledby="exp-title">
          <h2 id="exp-title">Experience</h2>
          <div className="row">
            <div>
              <h3>Software Engineering Intern, Clozion</h3>
              <p className="meta">May to June 2026</p>
              <p className="stack">Angular, ASP.NET Core, C#, Python, SQL Server, Azure DevOps</p>
            </div>
            <ul className="points">{internship.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </section>

        <section id="background" aria-labelledby="bg-title">
          <h2 id="bg-title">Background</h2>
          <div className="row">
            <h3>Education</h3>
            <div>
              <p><strong>B.Tech, Computer Engineering</strong>, 2024 to 2028 (expected)</p>
              <p>Chandubhai S. Patel Institute of Technology, CHARUSAT. SGPA 7.75 / 10.</p>
            </div>
          </div>
          <div className="row">
            <h3>Skills</h3>
            <dl className="skills">
              {skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
          <div className="row">
            <h3>Certificates</h3>
            <ul className="plain">
              {certificates.map(([name, url]) => <li key={url}><Out href={url}>{name}</Out>, IBM / Coursera, March 2026</li>)}
            </ul>
          </div>
          <div className="row">
            <h3>Outside class</h3>
            <ul className="plain">
              <li><Out href={links.leetcode}>150+ LeetCode problems solved</Out>, including 72 medium and 29 hard, with the 100 Days Badge 2026</li>
              <li>Co-organized a quiz competition at Spoural, the CHARUSAT college festival</li>
            </ul>
          </div>
        </section>

        <section id="contact" className="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Have an AI / ML internship? Write to me.</h2>
          <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
          <p className="actions">
            <Out href={links.linkedin}>LinkedIn</Out>
            <Out href={links.github}>GitHub</Out>
            <Out href={links.leetcode}>LeetCode</Out>
            <a href={links.resume} target="_blank" rel="noreferrer">Resume (PDF)</a>
          </p>
        </section>
      </main>
      <footer>
        <p>Radar data: Sen1Floods11 (Sentinel-1). Typeset in Anek Latin and Anek Gujarati.</p>
      </footer>
    </>
  )
}
