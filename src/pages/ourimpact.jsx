import React from 'react';

const Ourimpact = () => {
    return (
    <div>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Our Impact</title>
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
  {/* Main Content */}
  <div className="container">
    <section className="intro">
      <h2>Our Impact</h2>
      <p>At Thalia , we strive to make a positive impact on the lives of individuals and community through providing support 
        and assistance with regards to mental health. Here are some of the ways we have made a difference.</p>
    </section>
    <section className="statistics">
      <h3>Impact Statistics</h3>
      <div className="stats-grid">
        <div className="box1">
          <h4>10,000+</h4>
          <p>Individuals Assisted</p>
        </div>
        <div className="box2">
          <h4>95%</h4>
          <p>Customer Satisfaction Rate</p>
        </div>
        <div className="box3">
          <h4>50+</h4>
          <p>Community Workshops</p>
        </div>
        <div className="box4">
          <h4>100+</h4>
          <p>Qualified Therapists</p>
        </div>
      </div>
    </section>
    <section className="testimonials">
      <h3>Testimonials</h3>
      <div className="testimonial-item">
        <p>"Thalia Mental Health Clinic is exceptional. The assistance I received was beyond my expectations. From 
          the moment I walked through their doors, I was greeted with warmth and understanding. The staff were 
          incredibly supportive and made me feel at ease during a very difficult time in my life. My therapist was not 
          only knowledgeable and professional but also empathetic and patient. She took the time to understand my concerns 
          and worked with me to develop a personalized treatment plan that suited my needs.
          The clinic offers a variety of services and resources that cater to different mental health issues. The 
          workshops and support groups provided a sense of community and the tools I needed to manage my mental health 
          effectively. The holistic approach they use, which includes therapy, mindfulness practices, and physical health, has 
          been instrumental in my recovery and ongoing well-being.
          I am truly grateful for the impact Thalia Mental Health Clinic has had on my life. They have helped me 
          regain my confidence and provided me with the skills to handle life's challenges more effectively. I would highly 
          recommend their services to anyone in need of mental health support."</p>
        <p className="testimonial-author">- Jane Wangari</p>
      </div>
      <div className="testimonial-item">
        <p>"Thalia is exceptional. The support I received exceeded my expectations. 
          The staff welcomed me warmly and provided understanding during a challenging time. My therapist was 
          both knowledgeable and empathetic, tailoring a treatment plan to my needs. The community workshops offered 
          invaluable lessons in stress management and connection with others. Mindfulness sessions were transformative, 
          reducing my anxiety significantly. Thalia's holistic approach and compassionate environment have been a beacon 
          of hope, making a profound impact on my mental health journey. I highly recommend Thalia to anyone seeking 
          comprehensive mental health support."
        </p>
        <p className="testimonial-author">- John Kibet</p>
      </div>
    </section>
    <section className="stories">
      <h3>Impact Stories</h3>
      <article className="story-item">
        <h4>Overcoming Depression: Sarah's Journey</h4>
        <p>Sarah's story is one of resilience and hope. Through our counseling services, she was able to overcome her 
          depression and find new purpose in life.</p>
        <p className="more-content" id="sarah-more">When Sarah first came to Thalia, she was struggling to cope with the 
          overwhelming weight of her emotions. Her depression had taken a toll on every aspect of her life, making it 
          difficult for her to see a way forward.
          With the guidance and support of her therapist at Thalia, Sarah began to explore the underlying causes of her 
          depression. Through individual therapy sessions, she learned to process her feelings and develop healthy coping 
          mechanisms. The compassionate and personalized approach of her therapist helped her to feel understood and supported 
          throughout her journey.
        </p><div>
          Sarah also participated in our community workshops, where she gained valuable skills in stress management and 
          resilience-building. The supportive group environment allowed her to connect with others who were facing similar 
          challenges, providing her with a sense of community and belonging.
          In addition to traditional therapy, Sarah benefited from our mindfulness and relaxation sessions, which played a 
          crucial role in helping her manage anxiety and stay grounded. These practices became a regular part of 
          her routine, contributing significantly to her overall well-being.
          Over time, Sarah's hard work and determination paid off. She began to see positive changes in her mental health 
          and started to reclaim her life. With a renewed sense of purpose, she pursued new interests and set goals for her 
          future. Today, Sarah is thriving. She continues to use the tools and strategies she learned at Thalia to maintain 
          her mental health and live a fulfilling life.
          Sarah's journey is a testament to the power of resilience and the transformative impact of comprehensive mental 
          health care. We are incredibly proud of her progress and honored to have been a part of her healing process. Her 
          story inspires us and reminds us of the importance of providing compassionate and effective support to all who seek 
          our help."<p>
            <a href="javascript:void(0)" classname="read-more" onclick="toggleContent('sarah-more')">Read More</a>
          </p><article classname="story-item">
            <h4>Community Support: How We Helped a Local School</h4>
            <p>We partnered with a local school to provide mental health workshops for students, helping them develop healthy 
              coping mechanisms and emotional resilience.</p>
            <p classname="more-content" id="school-more">These workshops were tailored to address the unique challenges young people 
              face today, offering practical strategies to manage stress, anxiety, and peer pressure.
              Through interactive sessions led by our experienced counselors, students learned the importance of self-care and 
              effective communication. They explored topics such as mindfulness, emotional regulation, and building supportive 
              relationships. The workshops fostered a safe and inclusive environment where students felt comfortable discussing 
              their feelings and experiences.
              By equipping students with these essential skills early on, we aimed to empower them to navigate life's challenges 
              with confidence and resilience. The positive feedback from both students and school staff underscored the impact of 
              these workshops in promoting mental well-being within the school community.
              Our ongoing partnership with the school reflects our commitment to promoting mental health awareness and support 
              among youth. Together, we continue to strive towards creating a nurturing environment where every student can thrive 
              academically, socially, and emotionally."</p>
              
{/* Provide a solution for this end section */}
            <a href="javascript:void(0)" classname="read-more" onclick="toggleContent('school-more')">Read More</a>
          </article>
          {'{'}/* Footer section */{'}'}
          <footer classname="footer">
            <p classname="foot-txt">© 2024 Thalia Mental Healthcare</p>
            <div classname="foot-icon">
              <p classname="mail-txt">Email: thalicare@gmail.com</p>
              <p classname="phno">Hotline: +254365360247</p>
            </div>
          </footer>
          {'{'}/* JavaScript for toggling content */{'}'}
        </div>
      </article></section></div></div>

    );
}

export default Ourimpact;
