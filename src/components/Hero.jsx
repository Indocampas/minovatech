
import { hero } from '../data/content';
import heroVideo from '../assets/Hero-bg.mp4';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">

      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src={heroVideo} type="video/mp4" />
        Your browser does not support HTML5 video.
      </video>

      <div className="hero-overlay"></div>

      <div className="wrap">
        <h1>{hero.title}</h1>
        <p>{hero.text}</p>

        <a className="btn" href="#contact">
          Send an enquiry
        </a>

        <a className="btn ghost" href="#services">
          See our services
        </a>
      </div>

    </section>
  );
}
