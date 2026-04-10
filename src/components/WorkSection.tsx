import React from 'react';
import { TranslationStrings, Language } from '../types';
import { VideoCard } from './VideoCard';
import { videos } from '../data/videos';

interface WorkSectionProps {
  t: TranslationStrings;
  language: Language;
}

export const WorkSection: React.FC<WorkSectionProps> = ({ t, language }) => {
  return (
    <section className="section work-section" id="work">
      <div className="section__inner">
        <div className="section__header">
          <span className="section__number">01</span>
          <h2 className="section__title">{t.work.title}</h2>
        </div>

        <div className="video-grid">
          {videos.map((video, i) => (
            <VideoCard
              key={video.id}
              video={video}
              language={language}
              watchLabel={t.work.watchVideo}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
