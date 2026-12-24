import { Link } from 'react-router-dom';
import { company } from '../data/content';
import './pages.css';

const programs = [
  { name: 'HR Internship', text: 'Exposure to hiring and employee support work.' },
  { name: 'Digital Marketing Internship', text: 'Exposure to online promotion and content work.' },
  { name: 'Business Development Internship', text: 'Exposure to finding and building business opportunities.' },
  { name: 'Sales and Marketing Internship', text: 'Exposure to customer outreach and selling.' },
  { name: 'Customer Relationship Management', text: 'Learn how to manage and follow up with customers.' },
  { name: 'Communication Skills Development', text: 'Practise speaking and writing professionally.' },
];

export default function Internships() {
  return (
    <main className="page">
      <div className="page-wrap">
        <Link to="/" className="page-back">← Back to services</Link>

        <h1>Internship Programs</h1>
        <p className="page-intro">
          Learning opportunities that help students and freshers gain
          practical exposure and develop professional skills.
        </p>

        <div className="page-grid">
          {programs.map((item) => (
            <div className="page-card" key={item.name}>
              <h2>{item.name}</h2>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        <a className="page-button" href={`mailto:${company.email}?subject=Internship application`}>
          Apply by email
        </a>
      </div>
    </main>
  );
}
