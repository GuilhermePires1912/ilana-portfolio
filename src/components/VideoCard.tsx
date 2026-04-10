import React, { useState, useRef } from 'react';
import { Video, Language } from '../types';

interface VideoCardProps {
  video: Video;
  language: Language;
  watchLabel: string;
  index: number;
}

const PlayIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

const ExternalIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

export const VideoCard: React.FC<VideoCardProps> = ({ video, language, watchLabel, index }) => {
  const [hovered, setHovered] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const gifRef = useRef<HTMLImageElement>(null);

  const title = language === 'en' ? video.titleEn : video.titlePt;
  const category = language === 'en' ? video.categoryEn : video.categoryPt;
  const description = language === 'en' ? video.descriptionEn : video.descriptionPt;

  const categoryMap: Record<string, string> = {
    tv: 'TV & Broadcast',
    social: 'Social Media',
    institutional: 'Institucional',
    trailer: 'Trailer & Teaser',
  };

  return (
    <article
      className={`video-card ${video.featured ? 'video-card--featured' : ''}`}
      style={{ '--card-index': index } as React.CSSProperties}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <a
        href={video.videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="video-card__media"
        aria-label={title}
      >
        {/* Static thumbnail */}
        <img
          ref={imgRef}
          src={video.thumbnail}
          alt={title}
          className={`video-card__thumb ${hovered && video.gifUrl ? 'video-card__thumb--hidden' : ''}`}
          loading="lazy"
        />

        {/* GIF preview on hover */}
        {video.gifUrl && (
          <img
            ref={gifRef}
            src={hovered ? video.gifUrl : undefined}
            data-src={video.gifUrl}
            alt=""
            aria-hidden="true"
            className={`video-card__gif ${hovered ? 'video-card__gif--visible' : ''}`}
          />
        )}

        {/* Overlay */}
        <div className={`video-card__overlay ${hovered ? 'video-card__overlay--visible' : ''}`}>
          <div className="video-card__play">
            <PlayIcon />
          </div>
        </div>

        {/* Year badge */}
        <span className="video-card__year">{video.year}</span>
      </a>

      <div className="video-card__info">
        <span className="video-card__category">{categoryMap[category] || category}</span>
        <h3 className="video-card__title">{title}</h3>
        {description && <p className="video-card__desc">{description}</p>}

        <a
          href={video.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="video-card__cta"
        >
          <span>{watchLabel}</span>
          <ExternalIcon />
        </a>
      </div>
    </article>
  );
};
