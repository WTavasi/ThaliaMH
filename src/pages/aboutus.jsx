import React from 'react';

 const Aboutus = () => {
    return (
    <div>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>About Us</title>
        <link rel="stylesheet" href="App.css" />
           {/* Navigation bar */}
    <nav className="navbar">
        <h1 className="logo">THALIA©</h1>
        <div className="icons">
           <a href="/home" className="home">Home</a>
           <a href="/aboutus" className="about">About Us</a>
           <a href="/ourimpact" className="ourimpact">Our Impact</a>
        </div>
    </nav>
           {/* About Us Section */}
            <section id="about-us" className="about-us">
              <div className="container">
               <h1>About Us</h1>
               <p>Welcome to Thalia Mental Healthcare, a leading provider of mental health services. 
                  Our mission is to provide compassionate and effective care to individuals, families, and communities.
                </p>
              <div className="row">
               <div className="col-md-6">
                <h2>Our Story</h2>
                <p>Thalia Mental Healthcare was founded in 2020 by a team of dedicated mental health professionals who shared a vision of 
                   providing high-quality care to those in need. Since then, we have grown to become a trusted name in the industry, serving 
                   thousands of clients across the region.
                   Thalia, an organization founded in 2020, is dedicated to revolutionizing mental health care by reducing the stigma 
                   surrounding mental health issues.
                   Named after the Greek Muse of comedy and idyllic poetry, Thalia embodies a vision of bringing positivity and acceptance to 
                   mental well-being. The organization offers a range of services including counseling, support groups, and public awareness 
                   campaigns, aiming to foster a more compassionate and informed understanding of mental health. 
                   Thalia's innovative approach combines traditional therapy with community-based initiatives, educational workshops, and 
                   digital outreach, making mental health resources accessible and engaging for diverse populations.
                   Through collaboration with schools, workplaces, and online platforms, Thalia strives to create a society where mental health 
                   is openly discussed, respected, and supported, breaking down the barriers that often prevent individuals from seeking help.
                </p>
               </div>
               <div className="col-md-6">
                <h2>Our Founding Team</h2>
                <ul>
                 <img src="Images & Resources\Person1.png" className="people-img" alt="Team Member 1" />
                <h3>Kevin Mandela</h3>
                  <p>CEO &amp; Founder</p>
                  <p>Kevin Mandela, a software engineer with a keen interest in mental health, merged his tech skills with 
                     Thalia’s mission. Having worked for several Safaricom Ltd. startups, Kevin specialized in developing 
                     user-friendly applications. His expertise in AI and machine learning helped Thalia create an intuitive platform
                     that offers personalized mental health resources and real-time support. Kevin’s vision was to harness technology to 
                     make mental health care more approachable and interactive.</p>
                 <img src="Images & Resources\Person2.png" className="people-img" alt="Team Member 2" />
                <h3>Naomi Teko</h3>
                 <p>Clinical Psychologist</p>
                 <p>Naomi Teko, a clinical psychologist with over 15 years of experience, co-founded Thalia in 2020. 
                    Before Thalia, Naomi served as the head of a community mental health clinic in Mombasa, Kenya, where she developed
                    numerous outreach programs to support underserved populations. She holds a Ph.D. in Clinical Psychology and has 
                    published extensively on trauma-informed care. Her deep commitment to reducing the stigma around 
                    mental health, particularly in minority communities, was a driving force behind the inception of Thalia.</p>
                 <img src="Images & Resources\Person3.png" className="people-img" alt="Team Member 3" />
                <h3>Dylan Saisi</h3>
                 <p>Entrepreneur</p>
                 <p>Dylan Saisi, a former tech entrepreneur, and mental health advocate, brought a unique blend of business acumen and 
                    personal passion to Thalia. After selling his successful startup, Dylan shifted his focus to 
                    mental health advocacy, inspired by his own experiences with anxiety. His entrepreneurial spirit and experience 
                    in building tech solutions from the ground up were invaluable in launching and scaling Thalia’s platform.</p>
                 <img src="Images & Resources\Person4.png" className="people-img" alt="Team Member 4" />
                <h3>Wyclef Tavasi</h3>
                 <p>Mental Health Counselor</p>
                 <p>Wyclef Tavasi, an experienced mental health counselor, played a pivotal role in Thalia’s development. 
                    Prior to Thalia, Wyclef managed a mental health outreach program in Tanzania, where he facilitated support 
                    groups and educational workshops. His hands-on experience in counseling and community engagement helped shape 
                    Thalia’s approach to creating a supportive and inclusive environment for users. His experience in website development 
                    was also key in shaping the outcome of Thalia as a whole to make it user-friendly.</p>
                </ul>
               </div>
              </div>
      <div className="teaminfo">
        <div className="mission">
          <div className="missionvalue-txt">
            <h3 className="team-head">Our mission</h3>
            <p>
              Our Mission &amp; Vision <br />
              Thalia's mission is to transform mental healthcare by providing innovative, accessible, and compassionate support to those in need. 
              We are dedicated to delivering evidence-based therapies and personalized treatment plans that empower individuals to achieve mental well-being and lead fulfilling lives. 
              Our vision is to create a world where mental health care is seamlessly integrated into everyday life, eliminating stigma, fostering resilience, and promoting holistic wellness.
              Through a combination of cutting-edge technology, community engagement, and a commitment to inclusivity, Thalia aspires to set the standard for mental health services, ensuring that everyone has the opportunity to thrive mentally, emotionally, and socially.
            </p>
          </div>
          <img src="public\Images & Resources\brainpuzzle.png" alt="brain-img" />
          {/*Might need some editing*/}
        </div>
        <div className="value">
          <h2>Our Values</h2>
          <ul>
            <li><i className="fas fa-heart" /> Compassion: We care about our clients and their well-being.</li>
            <li><i className="fas fa-lock" /> Confidentiality: We respect our clients' privacy and confidentiality.</li>
            <li><i className="fas fa-graduation-cap" /> Excellence: We strive for excellence in all aspects of our care.</li>
          </ul>
          <img src="public\Images & Resources\values.jpg" alt ="brain-img" />
            {/*Might need some editing*/}

        </div>
      </div>
    </div>
  </section>
  <div className="footer">
    <p className="foot-txt">© 2024 Thalia Mental Healthcare</p>
    <div className="foot-icon">
      <p className="mail-txt">Email: thalicare@gmail.com</p>
      <p className="phno">Hotline: +254365360247</p>
    </div>
  </div>
</div>
    );
}

export default Aboutus;
