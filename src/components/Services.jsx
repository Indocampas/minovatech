
import { Link } from 'react-router-dom';
import voiceImage from '../assets/voice-process.jpg';
import nonVoiceImage from '../assets/non-voice-process.jpg';
import itImage from '../assets/it-services.jpg';
import nonItImage from '../assets/non-it-services.jpg';
import './services.css';

const services = [
  {
    number: '01',
    category: 'BUSINESS SERVICES',
    title: 'Voice Process',
    image: voiceImage,
    description:
      'We provide professional voice-based customer communication solutions to help businesses build strong customer relationships.',
    items: [
      'Inbound Customer Support',
      'Outbound Calling',
      'Telecalling Services',
      'Lead Generation',
      'Appointment Scheduling',
      'Customer Follow-ups'
    ]
  },
  {
    number: '02',
    category: 'BUSINESS SERVICES',
    title: 'Non-Voice Process',
    image: nonVoiceImage,
    description:
      'We deliver efficient non-voice support solutions to manage customer requests and improve business operations.',
    items: [
      'Email Support',
      'Chat Support',
      'Data Entry',
      'Back Office Support',
      'Data Processing',
      'Customer Query Management'
    ]
  },
  {
    number: '03',
    category: 'TECHNOLOGY SERVICES',
    title: 'IT Services',
    image: itImage,
    description:
      'We provide modern technology solutions to help businesses improve their digital presence and operational efficiency.',
    items: [
      'Website Development',
      'Web Application Development',
      'Software Development',
      'Mobile App Development',
      'UI/UX Design',
      'Technical Support'
    ]
  },
  {
    number: '04',
    category: 'BUSINESS SUPPORT',
    title: 'Non-IT Services',
    image: nonItImage,
    description:
      'We offer professional business support services to improve productivity, management and organizational growth.',
    items: [
      'HR Support',
      'Recruitment Assistance',
      'Digital Marketing',
      'Business Development',
      'Sales and Marketing',
      'Administrative Support'
    ]
  }
];

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="wrap">

        <div className="services-header">
          <span className="services-label">WHAT WE OFFER</span>
          <h2>
            Our <span>Services</span>
          </h2>
          <p>
            We provide reliable business and technology solutions
            designed to support your growth, improve efficiency,
            and create new opportunities.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.number}>

              <div className="service-image">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                />
                <span className="service-number">
                  {service.number}
                </span>
              </div>

              <div className="service-content">
                <span className="service-category">
                  {service.category}
                </span>

                <h3>{service.title}</h3>

                <p className="service-description">
                  {service.description}
                </p>

                <ul>
                  {service.items.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
