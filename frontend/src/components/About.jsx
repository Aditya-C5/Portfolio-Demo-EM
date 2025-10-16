import React from 'react';
import { Award, Briefcase, GraduationCap, MapPin } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <div className="section-header">
          <span className="section-label">About Me</span>
          <h2 className="section-title">Driving Impact Through Data</h2>
        </div>

        <div className="about-grid">
          <div className="about-content">
            <p className="about-text">
              I'm a results-oriented Data Analyst and AI Solutions Architect with a proven track record
              of transforming complex data into actionable business insights. Currently pursuing my
              Master's in Computer Science at California State University Fullerton, I combine technical
              expertise with strategic thinking to deliver measurable business outcomes.
            </p>
            <p className="about-text">
              My approach bridges the technical and business divide—translating complex analytics into
              clear, actionable strategies that drive growth. From reducing customer churn by 15% to
              automating workflows that save 95% in processing time, I focus on solutions that deliver
              real, quantifiable impact.
            </p>
            <p className="about-text">
              Specializing in end-to-end analytics solutions, I leverage cutting-edge technologies
              including SAP Analytics Cloud, Power BI, Python, and Generative AI to architect scalable
              data platforms that empower organizations to make confident, data-driven decisions.
            </p>
          </div>

          <div className="about-highlights">
            <div className="highlight-card">
              <div className="highlight-icon">
                <GraduationCap size={24} />
              </div>
              <div className="highlight-content">
                <h3 className="highlight-title">Education</h3>
                <p className="highlight-text">MS Computer Science</p>
                <p className="highlight-subtext">Cal State Fullerton (3.7 GPA)</p>
              </div>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">
                <Briefcase size={24} />
              </div>
              <div className="highlight-content">
                <h3 className="highlight-title">Experience</h3>
                <p className="highlight-text">3+ Years</p>
                <p className="highlight-subtext">Data Analytics & AI Solutions</p>
              </div>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">
                <Award size={24} />
              </div>
              <div className="highlight-content">
                <h3 className="highlight-title">Certification</h3>
                <p className="highlight-text">Microsoft Certified</p>
                <p className="highlight-subtext">Power BI Data Analyst (PL-300)</p>
              </div>
            </div>

            <div className="highlight-card">
              <div className="highlight-icon">
                <MapPin size={24} />
              </div>
              <div className="highlight-content">
                <h3 className="highlight-title">Location</h3>
                <p className="highlight-text">Malvern, PA</p>
                <p className="highlight-subtext">Available for immediate hiring</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;