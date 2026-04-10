import React from 'react';
import { TranslationStrings, Language } from '../types';

interface AboutProps {
  t: TranslationStrings;
  language: Language;
}

const skills = [
  'Adobe Premiere Pro',
  'DaVinci Resolve',
  'Adobe After Effects',
  'Adobe Audition',
  'Adobe Photoshop',
  'Audiovisual Storytelling',
  'Color Correction',
  'Sound Adjustment',
  'Branded Content',
  'Social Media Video',
  'Trailers & Teasers',
  'Format Adaptation',
];

const education = [
  { year: '2014–2018', degreeEn: 'Social Communication — Cinema', degreePt: 'Comunicação Social — Cinema', school: 'PUC-Rio' },
  { year: '2018–2019', degreeEn: 'Social Communication — Advertising', degreePt: 'Comunicação Social — Publicidade', school: 'PUC-Rio' },
  { year: '2014', degreeEn: 'Communication Design', degreePt: 'Design de Comunicação', school: 'University of the Arts London' },
];

const certifications = [
  { year: '2023', name: 'Adobe After Effects — Pro Class' },
  { year: '2019', name: 'DaVinci Resolve — Pro Class' },
  { year: '2017', name: 'Adobe Premiere — Pro Class' },
];

export const AboutSection: React.FC<AboutProps> = ({ t, language }) => {
  return (
    <section className="section about-section" id="about">
      <div className="section__inner">
        <div className="section__header">
          <span className="section__number">02</span>
          <h2 className="section__title">{t.about.title}</h2>
        </div>

        <div className="about-grid">
          {/* Bio */}
          <div className="about-bio">
            {t.about.bio.map((para, i) => (
              <p key={i} className="about-para">{para}</p>
            ))}

            <div className="about-langs">
              <h4 className="about-sub">{t.about.languages}</h4>
              <div className="lang-list">
                <div className="lang-item">
                  <span className="lang-name">Português</span>
                  <span className="lang-level lang-level--native">Native</span>
                </div>
                <div className="lang-item">
                  <span className="lang-name">English</span>
                  <span className="lang-level lang-level--advanced">Advanced / Fluent</span>
                </div>
                <div className="lang-item">
                  <span className="lang-name">Français</span>
                  <span className="lang-level lang-level--basic">Basic</span>
                </div>
              </div>
            </div>
          </div>

          {/* Skills & Education */}
          <div className="about-side">
            <div className="about-skills">
              <h4 className="about-sub">{t.about.skills}</h4>
              <div className="skills-wrap">
                {skills.map(s => (
                  <span key={s} className="skill-tag">{s}</span>
                ))}
              </div>
            </div>

            <div className="about-edu">
              <h4 className="about-sub">{t.about.education}</h4>
              {education.map((e, i) => (
                <div key={i} className="edu-item">
                  <span className="edu-year">{e.year}</span>
                  <div className="edu-details">
                    <span className="edu-degree">{language === 'en' ? e.degreeEn : e.degreePt}</span>
                    <span className="edu-school">{e.school}</span>
                  </div>
                </div>
              ))}

              <div className="cert-list">
                {certifications.map((c, i) => (
                  <div key={i} className="cert-item">
                    <span className="cert-year">{c.year}</span>
                    <span className="cert-name">{c.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
