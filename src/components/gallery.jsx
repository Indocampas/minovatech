
import './Gallery.css';

const galleryImages = [
  {
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902',
    title: 'Team Collaboration',
    category: 'OUR TEAM'
  },
  {
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36',
    title: 'Modern Workspace',
    category: 'OUR WORKSPACE'
  },
  {
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978',
    title: 'Business Meetings',
    category: 'TEAM MEETING'
  },
  {
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c',
    title: 'Team Work',
    category: 'TEAMWORK'
  },
  {
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72',
    title: 'Office Environment',
    category: 'OFFICE'
  },
  {
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3',
    title: 'Technology & Innovation',
    category: 'TECHNOLOGY'
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="gallery-section">
      <div className="gallery-wrap">

        <div className="gallery-header">
          <span className="gallery-label">OUR GALLERY</span>

          <h2>
            Moments at <span>Minova Technologies</span>
          </h2>

          <p>
            A glimpse of our workplace, teamwork, business
            activities and technology environment.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((item, index) => (
            <div className="gallery-card" key={index}>
              <img
                src={`${item.image}?auto=format&fit=crop&w=800&q=80`}
                alt={item.title}
                loading="lazy"
              />

              <div className="gallery-overlay">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
