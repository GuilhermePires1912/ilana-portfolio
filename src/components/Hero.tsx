import React from 'react';
import { TranslationStrings } from '../types';
import { videos } from '../data/videos';

interface HeroProps {
  t: TranslationStrings;
  language?: string;
}

// Small video camera icon used as the dot of the "i" in Sidi
const VideoDot: React.FC = () => (
  <svg
    className="hero__name-cam"
    viewBox="0 0 22 15"
    fill="currentColor"
    aria-hidden="true"
  >
    <rect x="0.5" y="1" width="13" height="13" rx="3"/>
    <path d="M14 5.2l7-3.8v12.2l-7-3.8V5.2z"/>
  </svg>
);

export const Hero: React.FC<HeroProps> = ({ t, language = 'pt' }) => {
  // Show more featured work — first 4 featured (if available)
  const featuredVideos = videos.filter(v => v.featured).slice(0, 4);

  return (
    <section className="hero" id="hero">
      <div className="hero__bg">
        <div className="hero__grain" />
        <div className="hero__glow" />
        <div className="hero__glow hero__glow--2" />
      </div>

      <div className="hero__split">
        {/* Left: Identity */}
        <div className="hero__left">
          <p className="hero__eyebrow">
            <span className="eyebrow-line" />
            Rio de Janeiro, Brazil
          </p>

          <h1 className="hero__name">
            <span className="hero__name-first">Ilana</span>
            <span className="hero__name-last">
              {/* "Sid" + dotless-i with video camera icon as the dot */}
              Sid<span className="hero__name-idot">
                {/* ı = U+0131 dotless i */}
                &#x131;
                <VideoDot />
              </span>
            </span>
          </h1>

          <div className="hero__meta">
            <p className="hero__role">{t.hero.role}</p>
            <div className="hero__tools">
              <span className="tool-badge tool-badge--pr">
                <span className="tool-badge__abbr">Pr</span>
                <span>Adobe Premiere Pro</span>
              </span>
              <span className="tool-badge tool-badge--ae">
                <span className="tool-badge__abbr">Ae</span>
                <span>After Effects</span>
              </span>
            </div>
          </div>

          <button
            className="hero__cta"
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span>{t.hero.cta}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <polyline points="19 12 12 19 5 12" />
            </svg>
          </button>
        </div>

        {/* Right: Featured work — larger, more items */}
        <div className="hero__right">
          <div className="hero__feat-header">
            <span className="hero__feat-label">
              {language === 'en' ? 'Selected Work' : 'Trabalhos em Destaque'}
            </span>
            <span className="hero__feat-count">{videos.length}</span>
          </div>

          <div className="hero__feat-stack">
            {/* Large hero card — first featured */}
            {featuredVideos[0] && (
              <a
                className="hero__feat-card hero__feat-card--lg"
                href={featuredVideos[0].videoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={featuredVideos[0].thumbnail}
                  alt={language === 'en' ? featuredVideos[0].titleEn : featuredVideos[0].titlePt}
                  loading="lazy"
                />
                <div className="hero__feat-overlay">
                  <div className="hero__feat-bottom">
                    <span className="hero__feat-arrow">↗</span>
                  </div>
                </div>
                <div className="hero__feat-play">
                  <div className="hero__feat-play-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="5 3 19 12 5 21 5 3"/>
                    </svg>
                  </div>
                </div>
              </a>
            )}

            {/* Grid: remaining featured cards */}
            <div className="hero__feat-grid">
              {featuredVideos.slice(1).map((video) => (
                <a
                  key={video.id}
                  className="hero__feat-card"
                  href={video.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={video.thumbnail}
                    alt={language === 'en' ? video.titleEn : video.titlePt}
                    loading="lazy"
                  />
                  <div className="hero__feat-overlay">
                    <div className="hero__feat-bottom">
                      <span className="hero__feat-title">
                        {language === 'en' ? video.titleEn : video.titlePt}
                      </span>
                    </div>
                  </div>
                  <div className="hero__feat-play">
                    <div className="hero__feat-play-btn">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="5 3 19 12 5 21 5 3"/>
                      </svg>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stat strip — only years of experience */}
      <div className="hero__stat-strip">
        <div className="hero__stat">
          <span className="stat-number">10+</span>
          <span className="stat-label">
            {language === 'en' ? 'Years of Experience' : 'Anos de Experiência'}
          </span>
        </div>
      </div>
    </section>
  );
};
