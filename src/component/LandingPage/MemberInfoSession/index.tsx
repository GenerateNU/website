import React from 'react';

import PopupAd from '@/component/LandingPage/PopupAd';

import puzzle from './assets/gen-puzzle.svg';
import './style.css';

type ApplyTodayPopupProps = {
  url: string;
  infoSessionUrl: string;
  onClose?: () => void;
};

/**
 * Member Info Session popup.
 */
function ApplyTodayPopup({ url, infoSessionUrl, onClose }: ApplyTodayPopupProps) {
  return (
    <PopupAd onClose={onClose} className="mis-popup">
      <div className="mis-card">
        <img className="mis-mascot" src={puzzle} alt="" aria-hidden="true" />

        <p className="mis-eyebrow">MEMBER APPLICATIONS OPEN</p>

        <h2 className="mis-headline">
          We want <s className="mis-strike">Engineers</s> <span className="mis-highlight">Builders</span>
        </h2>

        <p className="mis-body">
          Whether you're into hardware engineering, UX design, marketing, game design, finance, data science, or art
          there's a space for <strong>YOU</strong> in Generate.
        </p>

        <p className="mis-body">
          Yes, we hire plenty of hardware, software, and data engineers. But we build alongside marketers, operations
          specialists, artists, internal systems developers, game developers, and more.
        </p>

        <p className="mis-body">
          Not sure where you fit? Join us at our Member Info Session to meet the team and ask questions.
        </p>

        <a className="mis-cta" href={infoSessionUrl} target="_blank" rel="noopener noreferrer">
          <span className="mis-cta-text">Member Info Session</span>
          <span className="mis-cta-arrow" aria-hidden="true">
            &rarr;
          </span>
        </a>

        <a className="mis-subtle-link" href={url}>
          See applications
        </a>
      </div>
    </PopupAd>
  );
}

export default ApplyTodayPopup;
