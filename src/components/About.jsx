
import founderImage from '../assets/gokul.png';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="wrap">

        <div className="about-header">
          <span className="about-tag">
            ABOUT MINOVA TECHNOLOGIES
          </span>

          <div className="about-collab">
    <span>IN COLLABORATION WITH</span>
    <h3>INDOCAMPAS TECH PRIVATE LIMITED</h3>
  </div>

          <h2>
            Empowering People, <span>Growing Businesses</span>
          </h2>

          <p>
            Your trusted partner for professional business
            solutions, technology services, and career opportunities.
          </p>
        </div>

        <div className="about-intro">

          <div className="intro-content">
            <span className="about-tag">WHO WE ARE</span>

            <h3>
              Building Opportunities Through
              <span> Innovation & Excellence</span>
            </h3>

            <p>
              Minova Technologies is committed to providing
              reliable, professional, and innovative business
              solutions. We focus on helping businesses improve
              their operations while creating valuable
              opportunities for individuals to develop their skills.
            </p>

            <p>
              Our services include Voice Process, Non-Voice Process,
              IT Services, and Non-IT Services. We bring together
              technology, skilled professionals, and business
              expertise to deliver quality solutions that support
              business growth.
            </p>

            <p>
              At Minova Technologies, we believe in teamwork,
              continuous learning, customer satisfaction, and
              building long-term relationships with our clients
              and partners.
            </p>
          </div>

          <div className="about-highlights">

            <div className="highlight-card">
              <span>01</span>
              <h4>Quality Services</h4>
              <p>
                Delivering reliable and professional solutions.
              </p>
            </div>

            <div className="highlight-card">
              <span>02</span>
              <h4>Skilled Team</h4>
              <p>
                Encouraging learning, talent, and teamwork.
              </p>
            </div>

            <div className="highlight-card">
              <span>03</span>
              <h4>Business Growth</h4>
              <p>
                Supporting businesses with effective solutions.
              </p>
            </div>

            <div className="highlight-card">
              <span>04</span>
              <h4>Innovation</h4>
              <p>
                Adapting to new ideas and technologies.
              </p>
            </div>

          </div>
        </div>

        <div className="founder-section">

          <div className="founder-image">
            <img
              src={founderImage}
              alt="Founder of Minova Technologies"
            />
          </div>

          <div className="founder-content">

            <span className="about-tag">
              OUR FOUNDER
            </span>

            <h3>Gokulakrishnan K</h3>

            <h4>Founder – Minova Technologies</h4>

            <p>
              "At Minova Technologies, our goal is to create
              opportunities, develop skills, and deliver reliable
              business solutions. We believe that every individual
              has the potential to grow, and every business deserves
              the right support to succeed."
            </p>

            <p>
              "Through innovation, teamwork, and continuous learning,
              we aim to build a platform that connects talent with
              opportunities and helps businesses move forward.
              Our commitment is to create meaningful growth and
              long-term relationships with our clients and partners."
            </p>

          </div>
        </div>

  
        <div className="cofounder-section">

          <span className="about-tag">
            OUR LEADERSHIP
          </span>

          <h3>Co-Founder</h3>

          <h4>Jasmine M</h4>

        </div>

        
        <div className="vision-mission">

          <div className="vision-card">

            <span className="vm-number">01</span>

            <div className="vm-heading">
              <span className="vm-line"></span>
              <h3>Our Vision</h3>
            </div>

            <p>
              To become a trusted and leading business solutions
              provider by empowering individuals, supporting
              organizations, and creating opportunities through
              innovation, technology, and professional excellence.
              We envision a future where talent and businesses
              grow together and achieve greater success.
            </p>

          </div>

          <div className="mission-card">

            <span className="vm-number">02</span>

            <div className="vm-heading">
              <span className="vm-line"></span>
              <h3>Our Mission</h3>
            </div>

            <p>
              Our mission is to deliver high-quality Voice Process,
              Non-Voice Process, IT, and Non-IT services while
              developing skilled professionals and providing
              dependable business support. We strive to build
              strong partnerships, maintain service excellence,
              encourage continuous improvement, and create
              sustainable growth for our clients and team.
            </p>

          </div>

        </div>

        

      </div>
    </section>
  );
}
