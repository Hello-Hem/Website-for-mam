import Image from "next/image";
import {
  FaGoogleScholar,
  FaResearchgate,
  FaOrcid,
  FaTwitter,
  FaLinkedin
} from "react-icons/fa6";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="profile-card">
        <Image
          src="/images/profile1.jpg"
          alt="Profile photo"
          width={250}
          height={260}
          priority
        />
      </div >
      <div className="About">
      <h2>Prof. Rimjhim</h2>
      <p className="role">Assistant Professor Gr-II</p>

      {/* EMAIL */}
      <a href="mailto:rimjhim@nitw.ac.in" className="email">
        rimjhim@nitw.ac.in
      </a>

      <p className="affiliation">
        Department of Computer Science and Engineering
        <br />
        National Institute of Technology, Warangal
      </p>

      <ul className="social-links">
        <li>
          <a
            href="https://scholar.google.com/citations?user=fHvlPoIAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGoogleScholar className="icon" />
            Google Scholar
          </a>
        </li>

        <li>
          <a
            href="https://www.researchgate.net/profile/Rimjhim-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaResearchgate className="icon" />
            ResearchGate
          </a>
        </li>

        <li>
          <a
            href="https://orcid.org/0000-0002-4701-5985"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaOrcid className="icon" />
            ORCID
          </a>
        </li>

        <li>
          <a
            href="https://x.com/rimjhimcse1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTwitter className="icon" />
            Twitter
          </a>
        </li>

        <li>
          <a
            href="https://www.linkedin.com/in/dr-rimjhim-416299a8"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin className="icon" />
            LinkedIn
          </a>
        </li>
      </ul>
      </div>
    </aside>

  );
}
