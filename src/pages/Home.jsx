import { Link } from 'react-router';
import VideoEmbed from '../components/VideoEmbed.jsx';
import { journeySteps, videos } from '../data/resources.js';

function isExternal(href) {
  return href.startsWith('http');
}

export default function Home() {
  return (
    <>
      <title>Thalia Mental Healthcare</title>

      <section className="hero">
        <div className="container hero__inner">
          <p className="eyebrow">Welcome to Thalia</p>
          <h1>A problem shared is a problem half solved.</h1>
          <p className="lead">
            Access personalised care for your mental health and well-being. Use any resource that
            helps your growth as we support you on the way to your best self.
          </p>
          <div className="hero__actions">
            <a className="button" href="#get-started">
              Get started
            </a>
            <Link className="button button--ghost" to="/about">
              About us
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <h2>What is mental health?</h2>
            <p>
              Mental health shapes how we think, feel and act. Learn the basics in this short
              introduction.
            </p>
          </div>
          <VideoEmbed {...videos[0]} />
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container split split--reverse">
          <div>
            <h2>Tips for mental health</h2>
            <p>Small, practical habits that support your well-being every day.</p>
          </div>
          <VideoEmbed {...videos[1]} />
        </div>
      </section>

      <section className="section" id="get-started">
        <div className="container">
          <h2 className="section__title">Start your journey in a few simple steps</h2>
          <div className="grid grid--4">
            {journeySteps.map((step) => (
              <article key={step.title} className={`card step step--${step.accent}`}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <a
                  href={step.href}
                  {...(isExternal(step.href) && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  {step.linkLabel} →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
