import React from 'react';
import { BarChart3, Cloud, Code, Database, Brain, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: <BarChart3 size={24} />,
      category: 'BI & Visualization',
      skills: ['Power BI', 'SAP Analytics Cloud', 'Tableau', 'Excel (VBA)', 'DAX', 'Data Modeling']
    },
    {
      icon: <Code size={24} />,
      category: 'Programming & Analysis',
      skills: ['Python', 'SQL', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'PySpark']
    },
    {
      icon: <Cloud size={24} />,
      category: 'Cloud & Big Data',
      skills: ['AWS', 'Azure', 'Databricks', 'Snowflake', 'Microsoft Fabric', 'Apache Spark']
    },
    {
      icon: <Database size={24} />,
      category: 'SAP Technologies',
      skills: ['SAP BTP', 'SAP HANA Cloud', 'SAP Datasphere', 'Calculation Views', 'HDI Containers']
    },
    {
      icon: <Brain size={24} />,
      category: 'AI & Machine Learning',
      skills: ['Generative AI', 'LangChain', 'Prompt Engineering', 'Topic Modeling', 'Sentiment Analysis', 'Churn Prediction']
    },
    {
      icon: <Wrench size={24} />,
      category: 'Methodologies',
      skills: ['ETL Development', 'SDLC', 'Agile', 'Data Modeling', 'API Integration', 'GitHub']
    }
  ];

  return (
    <section id="skills" className="section-padding section-alt">
      <div className="container-custom">
        <div className="section-header">
          <span className="section-label">Technical Arsenal</span>
          <h2 className="section-title">Skills & Expertise</h2>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category-card">
              <div className="skill-category-header">
                <div className="skill-icon">{category.icon}</div>
                <h3 className="skill-category-title">{category.category}</h3>
              </div>
              <div className="skill-tags">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;