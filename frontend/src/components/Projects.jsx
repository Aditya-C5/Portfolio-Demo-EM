import React, { useState } from 'react';
import { X, ExternalLink, Github, ArrowRight } from 'lucide-react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'NeuraCRM - AI Workflow Automation',
      category: 'Generative AI',
      thumbnail: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      shortDesc: 'Conversational AI assistant automating 5-step Jira ticket creation workflow',
      impact: '95% reduction in task completion time',
      technologies: ['Python', 'LangChain', 'GenAI', 'Jira API'],
      fullDescription: 'Designed and deployed a conversational AI assistant that revolutionized manual workflow processes by automating a complex 5-step Jira ticket creation system. The proof-of-concept demonstrated exceptional efficiency gains, reducing task completion time from 3 minutes to under 10 seconds.',
      achievements: [
        'Engineered a scalable GenAI pipeline capable of processing over 100 text-based conversations per minute',
        'Established a framework to accelerate insight generation from unstructured data',
        'Automated post-call tasks, freeing significant agent time',
        'Applied advanced prompt engineering for effective parsing of unstructured data'
      ],
      metrics: [
        { label: 'Time Saved', value: '95%' },
        { label: 'Processing Speed', value: '100+ conv/min' },
        { label: 'Completion Time', value: '<10 sec' }
      ]
    },
    {
      id: 2,
      title: 'Customer Success Intelligence on SAP BTP',
      category: 'Business Intelligence',
      thumbnail: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      shortDesc: 'End-to-end SAP Analytics Cloud solution on 1M+ customer records',
      impact: 'Query response time: 30 seconds vs 2+ hours manual',
      technologies: ['SAP Analytics Cloud', 'SAP BTP', 'Python', 'Databricks'],
      fullDescription: 'Architected a comprehensive business intelligence solution on SAP Business Technology Platform, creating dynamic dashboards that transformed how leadership accessed critical customer insights. Built on over 1 million customer records, the solution bridged critical data gaps across disparate sources.',
      achievements: [
        'Developed dashboards answering complex business queries in under 30 seconds',
        'Implemented 15+ distinct data validation rules achieving 99.8% data consistency',
        'Quantified millions of dollars in at-risk revenue through advanced churn analysis',
        'Created unified view across Databricks and SAP Analytics Cloud',
        'Designed ELT processes ensuring data quality and reliability'
      ],
      metrics: [
        { label: 'Records Processed', value: '1M+' },
        { label: 'Data Consistency', value: '99.8%' },
        { label: 'Query Time', value: '30 sec' }
      ]
    },
    {
      id: 3,
      title: 'Amazon Product Review Sentiment Analysis',
      category: 'Machine Learning',
      thumbnail: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      shortDesc: 'BERT-based sentiment analysis on 10,000 product reviews',
      impact: 'Automated 150+ hours of manual analysis work',
      technologies: ['Python', 'BERT', 'NLP', 'Topic Modeling', 'Tableau'],
      fullDescription: 'Engineered a sophisticated Python-based sentiment analysis workflow leveraging BERT models to process and analyze thousands of product reviews. The solution successfully transformed unstructured customer feedback into actionable business intelligence.',
      achievements: [
        'Processed 10,000 product reviews in under 20 minutes',
        'Automated analysis projected to take 150+ hours manually',
        'Identified top 5 most critical product feature gaps through topic modeling',
        'Built interactive dashboards for clear communication of findings',
        'Demonstrated repeatable process for turning raw data into business strategy'
      ],
      metrics: [
        { label: 'Reviews Analyzed', value: '10,000' },
        { label: 'Processing Time', value: '20 min' },
        { label: 'Time Saved', value: '150+ hrs' }
      ]
    },
    {
      id: 4,
      title: 'Cloud Data Engineering Pipeline',
      category: 'Data Engineering',
      thumbnail: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      shortDesc: 'Scalable medallion architecture on Databricks and Snowflake',
      impact: 'Dimensional star-schema with exceptional data quality',
      technologies: ['Databricks', 'Snowflake', 'Python', 'PySpark', 'SQL'],
      fullDescription: 'Architected a production-grade, scalable data pipeline implementing modern data engineering best practices. The solution utilized medallion architecture (Bronze-Silver-Gold layers) to ensure data quality and reliability at scale.',
      achievements: [
        'Built automated ETL pipeline with Databricks and Python',
        'Implemented dimensional star-schema model in Snowflake',
        'Applied rigorous data validation ensuring exceptional consistency',
        'Designed for scalability and maintainability',
        'Followed software engineering principles of modularity'
      ],
      metrics: [
        { label: 'Architecture', value: 'Medallion' },
        { label: 'Data Quality', value: 'High' },
        { label: 'Scalability', value: 'Enterprise' }
      ]
    },
    {
      id: 5,
      title: 'Power BI Analytics Platform',
      category: 'Business Intelligence',
      thumbnail: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      shortDesc: 'Company-wide Power BI solution with real-time KPI monitoring',
      impact: '30% improvement in decision-making speed',
      technologies: ['Power BI', 'DAX', 'Power Query', 'SQL', 'Python'],
      fullDescription: 'Architected and deployed an enterprise-wide Power BI analytics solution that transformed how leadership accessed and utilized business intelligence. The platform provided near real-time visibility into critical performance metrics.',
      achievements: [
        'Developed optimized data models improving query performance by 20%',
        'Created interactive dashboards for KPI visualization',
        'Drove 30% improvement in data-driven decision-making',
        'Provided documentation and training for 50+ stakeholders',
        'Increased stakeholder trust in analytics platform'
      ],
      metrics: [
        { label: 'Decision Speed', value: '+30%' },
        { label: 'Performance Gain', value: '20%' },
        { label: 'Stakeholders', value: '50+' }
      ]
    },
    {
      id: 6,
      title: 'AI Adoption & Impact Analysis',
      category: 'AI Strategy',
      thumbnail: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      shortDesc: 'Strategic AI adoption analysis with engagement KPIs',
      impact: 'Projected 25% increase in AI tool adoption',
      technologies: ['Python', 'Analytics', 'KPI Development', 'Tableau'],
      fullDescription: 'Conducted comprehensive analysis of AI tool adoption patterns and developed strategic recommendations to drive organizational AI transformation. Created custom KPIs from engagement data to measure adoption effectiveness.',
      achievements: [
        'Analyzed user adoption trends for AI models',
        'Developed KPIs from simulated engagement data',
        'Provided actionable recommendations with measurable impact',
        'Projected 25% increase in AI tool adoption',
        'Linked technical solutions to business outcomes'
      ],
      metrics: [
        { label: 'Adoption Increase', value: '25%' },
        { label: 'KPIs Created', value: 'Custom' },
        { label: 'Impact', value: 'Strategic' }
      ]
    }
  ];

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <div className="section-header">
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-description">
            End-to-end solutions delivering measurable business impact through data analytics and AI
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card"
              onClick={() => setSelectedProject(project)}
            >
              <div
                className="project-thumbnail"
                style={{ background: project.thumbnail }}
              >
                <div className="project-category">{project.category}</div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.shortDesc}</p>
                <div className="project-impact">{project.impact}</div>
                <div className="project-tech">
                  {project.technologies.slice(0, 3).map((tech, index) => (
                    <span key={index} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
                <button className="project-cta">
                  View Details <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
            >
              <X size={24} />
            </button>

            <div
              className="modal-header"
              style={{ background: selectedProject.thumbnail }}
            >
              <div className="modal-category">{selectedProject.category}</div>
              <h2 className="modal-title">{selectedProject.title}</h2>
            </div>

            <div className="modal-body">
              <div className="modal-section">
                <h3 className="modal-section-title">Overview</h3>
                <p className="modal-text">{selectedProject.fullDescription}</p>
              </div>

              <div className="modal-section">
                <h3 className="modal-section-title">Key Achievements</h3>
                <ul className="modal-list">
                  {selectedProject.achievements.map((achievement, index) => (
                    <li key={index}>{achievement}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h3 className="modal-section-title">Impact Metrics</h3>
                <div className="metrics-grid">
                  {selectedProject.metrics.map((metric, index) => (
                    <div key={index} className="metric-card">
                      <div className="metric-value">{metric.value}</div>
                      <div className="metric-label">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h3 className="modal-section-title">Technologies Used</h3>
                <div className="modal-tech">
                  {selectedProject.technologies.map((tech, index) => (
                    <span key={index} className="modal-tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;