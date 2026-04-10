import React from 'react';
import { TranslationStrings } from '../types';

interface FooterProps {
  t: TranslationStrings;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span className="footer__name">Ilana Sidi</span>
        <span className="footer__copy">© {new Date().getFullYear()} — {t.footer.rights}</span>
        <a
          href="https://wa.me/5521988389267?text=Ol%C3%A1%20Ilana%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar!"
          target="_blank"
          rel="noopener noreferrer"
          className="footer__social"
        >
          WhatsApp
        </a>
      </div>
    </footer>
  );
};
