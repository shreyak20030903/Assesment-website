import React from 'react';
import './ImageCollage.css';

import leftImg from '/assets/projects/1.svg';
import centerImg from '/assets/projects/2 (1).svg';
import rightImg from '/assets/projects/2 (2).svg';

import rectBlue from '/assets/shapes/Ellipse 21.svg';
import cornerBlue from '/assets/shapes/Ellipse 21.svg';
import cornerOrange from '/assets/shapes/Ellipse 21.svg';
import ellipseBg from '/assets/shapes/Ellipse 21.svg';

export default function ImageCollage(){
  return (
    <section className="image-collage">
      <img src={ellipseBg} className="shape ellipse-bg" alt="" aria-hidden="true" />
      <div className="container collage-inner">
        <div className="collage-left">
          <div className="card small-card">
            <img src={leftImg} alt="Consultation" />
            <img src={cornerOrange} className="corner corner-left" alt="" aria-hidden="true" />
          </div>
        </div>

        <div className="collage-center">
          <img src={rectBlue} className="shape rect-blue" alt="" aria-hidden="true" />
          <div className="card center-card">
            <img src={centerImg} alt="Team discussion" />
            <img src={cornerBlue} className="corner corner-center" alt="" aria-hidden="true" />
          </div>
        </div>

        <div className="collage-right">
          <div className="card small-card">
            <img src={rightImg} alt="Client discussion" />
            <img src={cornerOrange} className="corner corner-right" alt="" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
