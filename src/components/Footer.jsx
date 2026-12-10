import { contact } from '../data/site.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p>© {new Date().getFullYear()} Thalia Mental Healthcare</p>
        <p className="footer__contact">
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span aria-hidden="true">·</span>
          <a href={`tel:${contact.hotline}`}>Hotline: {contact.hotline}</a>
        </p>
      </div>
    </footer>
  );
}
