import { Link } from 'react-router-dom';
import { company } from '../data/content';
import './pages.css';

const services = [
  { name: 'Inbound Customer Support', text: 'Answering customer calls and helping with their questions.' },
  { name: 'Outbound Calling', text: 'Calling customers on behalf of your business.' },
  { name: 'Telecalling Services', text: 'Reminders, feedback and information calls.' },
  { name: 'Lead Generation', text: 'Finding and qualifying people interested in your offer.' },
  { name: 'Appointment Scheduling', text: 'Booking and confirming appointments.' },
  { name: 'Customer Follow-ups', text: 'Keeping in touch so that no enquiry is missed.' },
];

export default function VoiceProcess() {
  return (
    <main className="page">
      <div className="page-wrap">
        <Link to="/" className="page-back">← Back to services</Link>

        <h1>Voice Process Solutions</h1>
        <p className="page-intro">
          We help businesses manage customer communication through
          professional inbound and outbound calling services.
        </p>

        <div className="page-grid">
          {services.map((item) => (
            <div className="page-card" key={item.name}>
              <h2>{item.name}</h2>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        <a className="page-button" href={`mailto:${company.email}?subject=Voice process enquiry`}>
          Send an enquiry
        </a>
      </div>
    </main>
  );
}
