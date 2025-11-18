// src/components/AboutRealtor/AboutRealtor.jsx
import React from 'react';
import './AboutRealtor.css';

import big from '/assets/projects/Ellipse 11.svg';
import topRight from '/assets/projects/Ellipse 12.svg';
import bottomRight from '/assets/projects/Ellipse 13.svg';

import ring from '/assets/shapes/Ellipse 7-1.svg';
import dotBlue from '/assets/shapes/Ellipse 24.svg';
import dotOrange from '/assets/shapes/Ellipse 25.svg';
import rectDots from '/assets/shapes/Ellipse 26.svg';

export default function AboutRealtor(){
  return (
    <section className="about-realtor">
      {/* decorative shapes (absolute) */}
      <img src={ring} alt="" aria-hidden="true" className="shape ring" />
      <img src={dotBlue} alt="" aria-hidden="true" className="shape dot-blue" />
      <img src={dotOrange} alt="" aria-hidden="true" className="shape dot-orange" />
      <img src={rectDots} alt="" aria-hidden="true" className="shape rect-dots" />

      <div className="container about-inner">
        <div className="about-left">
          <h1 className="eyebrow">Not Your Average Realtor</h1>
         
          <p className="lead">
            We’re trusted experts for selling properties — personal touch, recent market insights,
            and effective marketing to get maximum value for your property.
          </p>
        </div>

        <div className="about-right">
          <div className="circle-grid">
            <div className="circle circle-large" role="img" aria-label="Realtor holding house">
              <img src={big} alt="Realtor" />
            </div>  

            <div className="circle circle-small top">
              <img src={topRight} alt="Happy clients" />
            </div>

            <div className="circle circle-small bottom">
              <img src={bottomRight} alt="Agent presenting" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
