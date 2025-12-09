import '../css/aboutus.css';
import img2 from '../assets/images/aboutus-image2.jpg'
import img1 from '../assets/images/aboutus-image1.jpg'


const getStarted = () => {
    window.location='/upload'
}    


    


const AboutUs = () => {
    return (
        <div className="aboutus-component">
      <label className="component-header">About Us</label>
          <div className="aboutus-container">
            <section className="aboutus-section">
              <img className="aboutus-image1" src={img1} alt="aboutus-image2" />
              <div className="aboutus-section-content">
                <ul>
                  <li>Having trouble engaging with your remote staff?</li>
                  <li>Looking for a way to measure the effectiveness of your meetings?</li>
                  <li>Curious about improving collaboration and communication within your team?</li>
                </ul>
              </div>
            </section>
      
            <section className="aboutus-section">
              <img className="aboutus-image2" src={img2} alt="aboutus-image1" />
              <div className="aboutus-section-content">
                <ul>
                  <li>Meeting Quest is a premier remote meeting engagement tool.</li>
                  <li>Automatically generate tests to quiz your meeting participants. </li>
                  <li>Identify miscommunications and misunderstandings with the blink of an eye.</li>
                  <li> Get personalized coaching on how to improve your presentation skills for your team.</li>
                </ul>
              </div>
            </section>
          </div>
          <button type="button" className="action-button" id="getStartedButton" onClick={() => getStarted()}>
            Get Started Now!
          </button>
        </div>
      );
}

export default AboutUs;