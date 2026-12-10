import StoryCard from '../components/StoryCard.jsx';
import { stats, stories, testimonials } from '../data/impact.js';

export default function Impact() {
  return (
    <>
      <title>Our Impact · Thalia</title>

      <section className="page-header">
        <div className="container">
          <h1>Our Impact</h1>
          <p className="lead">
            We strive to make a positive difference in the lives of individuals and communities
            through mental health support. Here are some of the ways we have helped.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--4 stats">
            {stats.map((stat) => (
              <div key={stat.label} className="stat">
                <span className="stat__value">{stat.value}</span>
                <span className="stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <h2 className="section__title">Testimonials</h2>
          <div className="grid grid--2">
            {testimonials.map((t) => (
              <figure key={t.author} className="card testimonial">
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>— {t.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <h2 className="section__title">Impact stories</h2>
          {stories.map((story) => (
            <StoryCard key={story.title} {...story} />
          ))}
        </div>
      </section>
    </>
  );
}
