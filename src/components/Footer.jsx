import { company } from '../data/content';

export default function Footer() {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} {company.name}. All rights reserved.
    </footer>
  );
}
