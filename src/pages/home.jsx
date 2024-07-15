import React from 'react';

const Home = () => {
    return (
     <div>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Thalia</title>
        {/*Link to css file*/}
      <link rel="stylesheet" href="App.css" />
        {/* Navigation bar page linking/ Navigation bar button creation*/}
      <nav className="navbar">
      <h1 className="logo">THALIA©</h1>
      <div className="icons">
      <a href="/home" className="home">Home</a>
      <a href="/aboutus" className="about">About Us</a>
      <a href="/ourimpact" className="ourimpact">Our Impact</a>
      </div>
    </nav>
     <div className="container">
      <div className="section1">
       <div className="sec1txt"><h2>What is <br /> Mental Health?</h2></div>
        <div className="sec1para"><iframe width={560} height={315} src="https://www.youtube.com/embed/oxx564hMBUI?si=ilhfNOLaNjiSAofM" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen className="video" /></div>
      </div>
     <div className="open">
      <p className="open-txt">
        Welcome to Thalia<br />
        A problem shared is a problem half solved!<br />
        Here you can access personalized care for your mental health and well-being. 
        Feel free to use any resource that is necessary for your own growth and development as we aim to assist you to reach your highest state of self through joy!
      </p>
     </div>
     <div className="section2">
      <iframe width={560} height={315} src="https://www.youtube.com/embed/wOGqlVqyvCM?si=vL-xNSEG184YcIjH" title="YouTube video player" frameBorder={0} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen className="video" />
      <h2>Tips for<br />Mental Health</h2>
    </div>
    <h1 className="therapy-txt">Start your journey through a few simple steps</h1>
    <div className="therapyselect">
      <div className="box1">
        <h2>Take an Assessment</h2>
        <h4><p>Complete our online-assessment form</p>
          <a href="Images & Resources/Mental Health Assessment Docusheet.pdf">Form Link</a></h4>
      </div>
      <div className="box2">
        <h2>Find your therapist</h2>
        <h4><p>Connect with one of our licensed professionals anonymously</p>
          <a href="https://chat.appa.edu/">Chat Link</a></h4>
      </div>
      <div className="box3">
        <h2>Remote Care</h2>
        <h4><p>Follow our step-by-step guides on how you can better your care at home to better yourself</p>
          <a href="Images & Resources\Selfcare Docusheet.pdf">Self-Care Link</a></h4>
      </div>
      <div className="box4">
        <h2>Personal Journal</h2>
        <h4><p>Document your feelings, development and issues as you track your progress!</p>
          <a href="https://onlinenotepad.org/notepad">Journal Link</a></h4>
      </div>
    </div>
  </div>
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

export default Home;
