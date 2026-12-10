import { team, values } from '../data/team.js';
import brainPuzzle from '../assets/images/brain-puzzle.png';
import valuesImage from '../assets/images/values.jpg';

export default function About() {
  return (
    <>
      <title>About Us · Thalia</title>

      <section className="page-header">
        <div className="container">
          <h1>About Us</h1>
          <p className="lead">
            Thalia Mental Healthcare provides compassionate and effective care to individuals,
            families and communities.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Our story</h2>
          <p>
            Thalia was founded in 2020 by a team of mental health professionals who shared a vision of
            high-quality, accessible care and of reducing the stigma surrounding mental health. Named
            after the Greek Muse of comedy and idyllic poetry, Thalia aims to bring positivity and
            acceptance to mental well-being.
          </p>
          <p>
            We offer counselling, support groups and public awareness campaigns, combining traditional
            therapy with community initiatives, educational workshops and digital outreach. Through
            work with schools, workplaces and online platforms, we strive for a society where mental
            health is openly discussed, respected and supported.
          </p>
        </div>
      </section>

      <section className="section section--tinted">
        <div className="container">
          <h2 className="section__title">Our founding team</h2>
          <div className="grid grid--2">
            {team.map((member) => (
              <article key={member.name} className="card member">
                <img src={member.photo} alt={member.name} className="member__photo" />
                <div>
                  <h3>{member.name}</h3>
                  <p className="member__role">{member.role}</p>
                  <p>{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid--2">
          <article className="card feature">
            <img src={brainPuzzle} alt="" className="feature__image" />
            <div className="feature__body">
              <h2>Our mission &amp; vision</h2>
              <p>
                We provide innovative, accessible and compassionate support, delivering
                evidence-based therapies and personalised treatment plans that empower people to
                lead fulfilling lives.
              </p>
              <p>
                Our vision is a world where mental health care is part of everyday life — free of
                stigma, fostering resilience and promoting holistic wellness for everyone.
              </p>
            </div>
          </article>

          <article className="card feature">
            <img src={valuesImage} alt="" className="feature__image" />
            <div className="feature__body">
              <h2>Our values</h2>
              <ul className="values">
                {values.map((value) => (
                  <li key={value.title}>
                    <strong>{value.title}.</strong> {value.text}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
