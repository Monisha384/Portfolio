import cppCertificate from "../assets/certificates/cpp-certificate.jpeg";
import Ctraining from "../assets/certificates/c-training.jpeg";
import ccertificate from "../assets/certificates/c-certificate.jpeg";
import sqlhackerrank from "../assets/certificates/sql-hackerrank.jpeg";
import pythontraining from "../assets/certificates/python-training.jpeg";
import oraclejava from "../assets/certificates/oracle-java.jpeg";
import merninternship from "../assets/certificates/mern-internship.jpeg";
import javanptel from "../assets/certificates/java-nptel.jpeg";
import designthinking from "../assets/certificates/design-thinking.jpeg";
import cpptraining from "../assets/certificates/cpp-training.jpeg";

const certificates = [
  {
    id: 1,
    title: 'C Programming Training',
    icon: Ctraining,
    color: 'linear-gradient(135deg, #1a1a3e, #2d1b69)',
    
  },
  {
  id: 2,
  title: 'C++ Programming Certificate',
  icon: cppCertificate,
  color: 'linear-gradient(135deg, #0d2137, #0a3d62)',
},
  {
    id: 3,
    title: 'Programming in Java',
    icon: javanptel,
    color: 'linear-gradient(135deg, #1a2a1a, #2d4a1e)',
  },
  {
    id: 4,
    title: 'C++ Training',
    icon: cpptraining,
    color: 'linear-gradient(135deg, #d4dcdf, #dde6ea)',
  },
  {
    id: 5,
    title: 'Design Thinking — A Primer',
    icon: designthinking,
    color: 'linear-gradient(135deg, #2d1b3d, #4a1942)',
  },
  {
    id: 6,
    title: 'MERN Stack Internship',
    icon: merninternship,
    color: 'linear-gradient(135deg, #1a1a0d, #3d3a00)',
  },
  {
    id: 7,
    title: 'Oracle Java Badge',
    icon: oraclejava,
    color: 'linear-gradient(135deg, #1a0d2e, #3d0050)',
  },
  {
    id: 8,
    title: 'Python Training',
    icon: pythontraining,
    color: 'linear-gradient(135deg, #0d1a2e, #003d5c)',
  },
  {
    id: 9,
    title: 'SQL Hacker Rank Certificate',
    icon: sqlhackerrank,
    color: 'linear-gradient(135deg, #2e1a1a, #5c0000)',
  },
  {
    id: 10,
    title: 'C Programming',
    icon: ccertificate,
    color: 'linear-gradent(135deg, #1a2e1a, #005c00)',
  },

]

export default function Achievements() {
  return (
    <section className="achievements">
      <div className="section-wrap">
        <div className="projects-header">
          <span className="badge">✦ Certifications</span>
          <h1 className="projects-title">
            My <span className="grad">Achievements</span>
          </h1>
          <p className="projects-sub">
            Professional certifications and course completions that validate my skills.
          </p>
        </div>

        <div className="certificate-grid">
          {certificates.map((cert) => (
            <div className="certificate-card" key={cert.id}>
              <div className="certificate-thumb" style={{ background: cert.color }}>
  {typeof cert.icon === "string" && cert.icon.length < 5 ? (
    <span>{cert.icon}</span>
  ) : (
    <img
      src={cert.icon}
      alt={cert.title}
      className="certificate-image"
    />
  )}
</div>
              <div className="certificate-body">
                <h3>{cert.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
