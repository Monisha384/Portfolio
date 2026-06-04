import { useMemo } from 'react'

const rawSkills = [
  { name: 'Python', level: 85 },
  { name: 'Machine Learning', level: 78 },
  { name: 'React / Next.js', level: 82 },
  { name: 'Data Analysis (Pandas/NumPy)', level: 80 },
  { name: 'Node.js / Express', level: 75 },
  { name: 'TensorFlow / Keras', level: 70 },
  { name: 'SQL / MySQL', level: 78 },

]

const timeline = [
  {
    icon: '🎓',
    title: 'B.Tech — Artificial Intelligence & Data Science',
    desc: 'Pursuing B.Tech in AIDS at a reputed engineering college. Currently in 1st year, studying core subjects like Python Programming, Statistics for Data Science, DBMS, and Data Structures.',
  },
  {
    icon: '🤖',
    title: 'AI & ML Fundamentals — Self Learning',
    desc: 'Completed courses on Machine Learning, Deep Learning, and Neural Networks via Coursera and YouTube. Built beginner ML projects including house price prediction and sentiment analysis.',
  },
  {
    icon: '🌐',
    title: 'Full Stack Web Development — Personal Projects',
    desc: 'Self-taught React, Node.js, and MySQL through hands-on projects. Built a student result management system and a personal portfolio as part of learning full-stack development.',
  },
  {
    icon: '📊',
    title: 'Data Science Exploration',
    desc: 'Exploring data science tools like Pandas, NumPy, Matplotlib, and Seaborn. Worked on EDA (Exploratory Data Analysis) projects using real-world datasets from Kaggle.',
  },
]

const services = [
  {
    icon: '🤖',
    title: 'AI & Machine Learning',
    desc: 'Building ML models for classification, regression, and prediction using Python, Scikit-learn, and TensorFlow. Passionate about applying AI to solve real problems.',
  },
  {
    icon: '🌐',
    title: 'Full Stack Development',
    desc: 'Developing end-to-end web applications using React for frontend and Node.js + MySQL for backend. Clean, responsive, and user-friendly interfaces.',
  },
  {
    icon: '📊',
    title: 'Data Science & Analytics',
    desc: 'Analyzing datasets, building visualizations, and extracting insights using Pandas, NumPy, Power BI, and Matplotlib to support data-driven decisions.',
  },
]

const coursework = [
  'Python Programming', 'Data Structures & Algorithms', 'Statistics for DS',
  'Database Management Systems', 'Machine Learning', 'Deep Learning',
  'Natural Language Processing', 'Big Data Analytics', 'Computer Vision',
  'Web Technologies', 'Cloud Computing', 'Data Visualization',
]

export default function About() {
  const skills = useMemo(
    () => [...rawSkills].sort((a, b) => b.level - a.level),
    []
  )

  return (
    <div className="section-wrap">
      <div className="about-grid">
        <div>
          <span className="badge">✦ About Me</span>
          <h1 className="about-section-title" style={{ marginTop: '1rem' }}>
            Turning data into <span className="grad">intelligence</span>
          </h1>
          <div className="about-bio">
            <p>
              Hey! I'm Monisha — a passionate B.Tech student specializing in
              <strong> Artificial Intelligence & Data Science (AIDS)</strong> 
              I'm on a mission to bridge the gap between data and
              decisions using AI, ML, and full-stack development.
            </p>
            <p>
              I love building things — whether it's a machine learning model that
              predicts outcomes, a data pipeline that processes thousands of records,
              or a full-stack web app that brings ideas to life. I believe the future
              belongs to those who can code <em>and</em> think analytically.
            </p>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text)' }}>
              Key Coursework
            </h3>
            <div className="tech-pills" style={{ gap: '0.4rem' }}>
              {coursework.map(c => (
                <span key={c} className="pill">{c}</span>
              ))}
            </div>
          </div>

          <div className="skills-section">
            <h3>Technical Skills</h3>
            <div className="skills-grid">
              {skills.map(({ name, level }) => (
                <div key={name} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{name}</span>
                    <span className="skill-pct">{level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-fill" style={{ width: `${level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.2rem' }}>
            Education & Journey
          </h3>
          <div className="timeline">
            {timeline.map((item) => (
              <div key={item.title} className="timeline-item">
                <div className="timeline-dot">{item.icon}</div>
                <div className="timeline-content">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ marginTop: '1rem' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.2rem', textAlign: 'center' }}>
          What I Can Do For You
        </h3>
        <div className="services-grid">
          {services.map(s => (
            <div key={s.title} className="service-card">
              <div className="service-icon">{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
