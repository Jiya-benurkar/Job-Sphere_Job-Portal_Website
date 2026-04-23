/* ============================================
   JOBSPHERE - Shared Components & Data
   ============================================ */

// ---- Mock Data Store ----
const JOBS_DATA = [
  {
    id: 1, title: "Senior Frontend Engineer", company: "Stripe", logo: "S", logoColor: "#635BFF", logoLight: "rgba(99,91,255,0.15)",
    location: "San Francisco, CA", type: "Full-time", mode: "Remote", salary: "$140K – $180K",
    category: "Engineering", tags: ["React", "TypeScript", "GraphQL"], posted: "2 days ago",
    featured: true, applicants: 48, desc: "Join Stripe's platform team to build the financial infrastructure of the internet. You'll work on core user experiences used by millions of developers worldwide.",
    requirements: ["5+ years of frontend experience", "Expert in React & TypeScript", "Experience with design systems", "Strong CS fundamentals"],
    benefits: ["Equity package", "Unlimited PTO", "Health & dental", "$5K learning budget"],
    companySize: "1000-5000",  founded: "2010", industry: "Fintech"
  },
  {
    id: 2, title: "Product Designer", company: "Figma", logo: "F", logoColor: "#F24E1E", logoLight: "rgba(242,78,30,0.15)",
    location: "New York, NY", type: "Full-time", mode: "Hybrid", salary: "$120K – $155K",
    category: "Design", tags: ["Figma", "UI/UX", "Prototyping"], posted: "3 days ago",
    featured: true, applicants: 92, desc: "Help shape the future of design tools at Figma. You'll design new features and improvements that empower millions of designers globally.",
    requirements: ["4+ years product design experience", "Strong portfolio", "Proficiency in Figma", "User research skills"],
    benefits: ["Stock options", "Flexible hours", "Remote-friendly", "Wellness stipend"],
    companySize: "500-1000", founded: "2012", industry: "SaaS"
  },
  {
    id: 3, title: "Machine Learning Engineer", company: "OpenAI", logo: "O", logoColor: "#10b981", logoLight: "rgba(16,185,129,0.15)",
    location: "San Francisco, CA", type: "Full-time", mode: "On-site", salary: "$200K – $280K",
    category: "Engineering", tags: ["Python", "PyTorch", "LLMs"], posted: "1 day ago",
    featured: true, applicants: 156, desc: "Work on the cutting edge of AI research and deployment. Help build and scale state-of-the-art language models that are changing the world.",
    requirements: ["MS/PhD in ML or CS", "Experience with large-scale training", "PyTorch proficiency", "Research publications preferred"],
    benefits: ["Top-tier compensation", "Research budget", "Compute resources", "Mission-driven work"],
    companySize: "500-1000", founded: "2015", industry: "AI"
  },
  {
    id: 4, title: "Backend Engineer (Go)", company: "Cloudflare", logo: "C", logoColor: "#F6821F", logoLight: "rgba(246,130,31,0.15)",
    location: "Austin, TX", type: "Full-time", mode: "Remote", salary: "$130K – $165K",
    category: "Engineering", tags: ["Go", "Rust", "Distributed Systems"], posted: "5 days ago",
    featured: false, applicants: 34, desc: "Build and scale Cloudflare's global network infrastructure. Work on systems that handle millions of requests per second at the edge.",
    requirements: ["4+ years backend experience", "Proficiency in Go", "Distributed systems knowledge", "Performance optimization"],
    benefits: ["Remote-first", "Stock options", "Conference budget", "Home office setup"],
    companySize: "1000-5000", founded: "2009", industry: "Infrastructure"
  },
  {
    id: 5, title: "iOS Engineer", company: "Spotify", logo: "S", logoColor: "#1DB954", logoLight: "rgba(29,185,84,0.15)",
    location: "Stockholm, Sweden", type: "Full-time", mode: "Hybrid", salary: "$110K – $145K",
    category: "Engineering", tags: ["Swift", "SwiftUI", "iOS"], posted: "1 week ago",
    featured: false, applicants: 67, desc: "Create delightful music experiences for hundreds of millions of Spotify listeners on iOS. You'll own critical parts of the app used daily worldwide.",
    requirements: ["3+ years iOS development", "Swift & SwiftUI expertise", "Passion for music & audio", "Performance optimization skills"],
    benefits: ["Spotify Premium", "Flexible work", "Learning days", "Relocation support"],
    companySize: "5000+", founded: "2006", industry: "Music Tech"
  },
  {
    id: 6, title: "Data Scientist", company: "Airbnb", logo: "A", logoColor: "#FF5A5F", logoLight: "rgba(255,90,95,0.15)",
    location: "Remote", type: "Full-time", mode: "Remote", salary: "$145K – $185K",
    category: "Data", tags: ["Python", "SQL", "Statistics"], posted: "3 days ago",
    featured: false, applicants: 78, desc: "Drive data-informed decisions across Airbnb's marketplace. Build models that optimize pricing, discovery, and guest/host experiences at scale.",
    requirements: ["MS/PhD in Statistics or Data Science", "Strong Python & SQL", "Experience with A/B testing", "Business acumen"],
    benefits: ["Travel credits", "Remote work", "Equity", "Health benefits"],
    companySize: "5000+", founded: "2008", industry: "Travel"
  },
  {
    id: 7, title: "DevOps Engineer", company: "HashiCorp", logo: "H", logoColor: "#7B42BC", logoLight: "rgba(123,66,188,0.15)",
    location: "Remote", type: "Full-time", mode: "Remote", salary: "$125K – $160K",
    category: "Engineering", tags: ["Terraform", "Kubernetes", "AWS"], posted: "4 days ago",
    featured: false, applicants: 29, desc: "Help organizations adopt cloud infrastructure at scale. Build and maintain the tools that thousands of companies rely on every day.",
    requirements: ["3+ years DevOps/SRE experience", "Terraform & Kubernetes", "AWS/GCP/Azure", "Infrastructure as Code"],
    benefits: ["Fully remote", "Competitive salary", "Open source contribution time", "Home office budget"],
    companySize: "1000-5000", founded: "2012", industry: "Developer Tools"
  },
  {
    id: 8, title: "Security Engineer", company: "GitHub", logo: "G", logoColor: "#6e40c9", logoLight: "rgba(110,64,201,0.15)",
    location: "Remote", type: "Full-time", mode: "Remote", salary: "$150K – $195K",
    category: "Security", tags: ["AppSec", "Cloud Security", "SAST"], posted: "6 days ago",
    featured: false, applicants: 41, desc: "Protect the platform that 100M+ developers depend on. Build and improve security systems that defend against sophisticated threats.",
    requirements: ["5+ years security engineering", "Application security expertise", "Incident response experience", "Security tooling development"],
    benefits: ["Microsoft benefits", "GitHub Pro", "Work from anywhere", "Education budget"],
    companySize: "5000+", founded: "2008", industry: "Developer Tools"
  },
];

const COMPANIES_DATA = [
  { id: 1, name: "Stripe", logo: "S", logoColor: "#635BFF", logoLight: "rgba(99,91,255,0.15)", industry: "Fintech", size: "1000-5000", location: "San Francisco, CA", openJobs: 24, rating: 4.8, desc: "Building the economic infrastructure of the internet." },
  { id: 2, name: "Figma", logo: "F", logoColor: "#F24E1E", logoLight: "rgba(242,78,30,0.15)", industry: "SaaS", size: "500-1000", location: "New York, NY", openJobs: 18, rating: 4.9, desc: "Making design accessible to all." },
  { id: 3, name: "OpenAI", logo: "O", logoColor: "#10b981", logoLight: "rgba(16,185,129,0.15)", industry: "AI", size: "500-1000", location: "San Francisco, CA", openJobs: 31, rating: 4.7, desc: "Ensuring AI benefits all of humanity." },
  { id: 4, name: "Cloudflare", logo: "C", logoColor: "#F6821F", logoLight: "rgba(246,130,31,0.15)", industry: "Infrastructure", size: "1000-5000", location: "Austin, TX", openJobs: 15, rating: 4.6, desc: "Building a better Internet." },
  { id: 5, name: "Spotify", logo: "S", logoColor: "#1DB954", logoLight: "rgba(29,185,84,0.15)", industry: "Music Tech", size: "5000+", location: "Stockholm, Sweden", openJobs: 42, rating: 4.8, desc: "Giving a million artists the opportunity to live off their art." },
  { id: 6, name: "Airbnb", logo: "A", logoColor: "#FF5A5F", logoLight: "rgba(255,90,95,0.15)", industry: "Travel", size: "5000+", location: "Remote", openJobs: 27, rating: 4.5, desc: "Belong anywhere." },
];

// ---- Navbar Component ----
function renderNavbar(activePage = '') {
  const pages = [
    { href: 'index.html', label: 'Home' },
    { href: 'jobs.html', label: 'Find Jobs' },
    { href: 'companies.html', label: 'Companies' },
    { href: 'dashboard.html', label: 'Dashboard' },
  ];

  const links = pages.map(p => `
    <a href="${p.href}" class="nav-link ${activePage === p.label ? 'active' : ''}">
      ${p.label}
    </a>
  `).join('');

  const session = (() => { try { return JSON.parse(localStorage.getItem('js_session')); } catch(e) { return null; } })();
  const navActions = session
    ? `<a href="dashboard.html" class="btn btn-secondary btn-sm" style="display:flex;align-items:center;gap:6px">
         <span style="width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,var(--primary),var(--secondary));display:inline-flex;align-items:center;justify-content:center;font-size:0.65rem;font-weight:700;color:#fff">
           ${session.name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2)}
         </span>
         ${session.name.split(' ')[0]}
       </a>
       <button class="btn btn-primary btn-sm" onclick="localStorage.removeItem('js_session');window.location.href='login.html'">Sign Out</button>`
    : `<a href="post-job.html" class="btn btn-secondary btn-sm">Post a Job</a>
       <a href="login.html" class="btn btn-primary btn-sm">Sign In</a>`;

  return `
    <nav class="navbar">
      <div class="container">
        <div class="nav-inner">
          <a href="index.html" class="nav-logo">⚡ JobSphere</a>
          <div class="nav-links" id="navLinks">${links}</div>
          <div class="nav-actions">
            ${navActions}
          </div>
          <div class="nav-toggle" id="navToggle" onclick="toggleNav()">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
    </nav>
  `;
}

function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ---- Footer Component ----
function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="grid grid-4" style="gap:40px">
          <div>
            <div class="footer-logo">⚡ JobSphere</div>
            <p style="font-size:0.875rem;color:var(--text-muted);max-width:220px;line-height:1.7">
              The modern job platform connecting top talent with world-class companies.
            </p>
          </div>
          <div>
            <div class="footer-heading">For Job Seekers</div>
            <div class="footer-links">
              <a href="jobs.html" class="footer-link">Browse Jobs</a>
              <a href="companies.html" class="footer-link">Companies</a>
              <a href="dashboard.html" class="footer-link">My Dashboard</a>
              <a href="#" class="footer-link">Career Advice</a>
              <a href="#" class="footer-link">Resume Builder</a>
            </div>
          </div>
          <div>
            <div class="footer-heading">For Employers</div>
            <div class="footer-links">
              <a href="post-job.html" class="footer-link">Post a Job</a>
              <a href="#" class="footer-link">Browse Candidates</a>
              <a href="#" class="footer-link">Employer Branding</a>
              <a href="#" class="footer-link">Pricing Plans</a>
              <a href="#" class="footer-link">ATS Integration</a>
            </div>
          </div>
          <div>
            <div class="footer-heading">Company</div>
            <div class="footer-links">
              <a href="#" class="footer-link">About Us</a>
              <a href="#" class="footer-link">Blog</a>
              <a href="#" class="footer-link">Press</a>
              <a href="#" class="footer-link">Careers</a>
              <a href="#" class="footer-link">Contact</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p style="font-size:0.8rem;color:var(--text-muted)">© 2026 JobSphere. All rights reserved.</p>
          <div class="footer-social">
            <a href="#" class="social-btn" title="Twitter">𝕏</a>
            <a href="#" class="social-btn" title="LinkedIn">in</a>
            <a href="#" class="social-btn" title="GitHub">⌂</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

// ---- Job Card Component ----
function renderJobCard(job, variant = 'default') {
  const featured = job.featured ? `<span class="badge badge-accent" style="margin-left:auto">⭐ Featured</span>` : '';
  const tags = job.tags.map(t => `<span class="tag">${t}</span>`).join('');

  return `
    <div class="job-card ${job.featured ? 'featured' : ''}" onclick="window.location='job-detail.html?id=${job.id}'" style="cursor:pointer">
      <div class="flex gap-16" style="align-items:flex-start">
        <div class="company-logo" style="background:${job.logoLight};color:${job.logoColor};border-color:${job.logoColor}30">
          ${job.logo}
        </div>
        <div style="flex:1;min-width:0">
          <div class="flex" style="align-items:center;gap:8px;flex-wrap:wrap">
            <h4 style="font-size:1rem;font-weight:600;color:var(--text-primary)">${job.title}</h4>
            ${featured}
          </div>
          <p style="font-size:0.875rem;color:var(--text-muted);margin-top:2px">${job.company}</p>
        </div>
      </div>
      <div class="job-meta mt-12">
        <span class="job-meta-item">📍 ${job.location}</span>
        <span class="job-meta-item">🕐 ${job.type}</span>
        <span class="job-meta-item">💻 ${job.mode}</span>
        <span class="job-meta-item">💰 ${job.salary}</span>
      </div>
      <div class="flex gap-8 mt-12" style="flex-wrap:wrap">${tags}</div>
      <div class="separator"></div>
      <div class="flex-between">
        <span style="font-size:0.78rem;color:var(--text-muted)">🕐 ${job.posted} · ${job.applicants} applicants</span>
        <button class="btn btn-primary btn-sm" onclick="event.stopPropagation();window.location='job-detail.html?id=${job.id}'">Apply Now</button>
      </div>
    </div>
  `;
}

// ---- Company Card Component ----
function renderCompanyCard(company) {
  const stars = '⭐'.repeat(Math.floor(company.rating));
  return `
    <div class="card" onclick="window.location='companies.html'" style="cursor:pointer">
      <div class="flex gap-16" style="align-items:flex-start">
        <div class="company-logo" style="background:${company.logoLight};color:${company.logoColor};border-color:${company.logoColor}30;width:56px;height:56px;font-size:1.6rem">
          ${company.logo}
        </div>
        <div style="flex:1">
          <h4 style="color:var(--text-primary)">${company.name}</h4>
          <p style="font-size:0.82rem;color:var(--text-muted);margin-top:2px">${company.industry} · ${company.location}</p>
          <div class="flex gap-8 mt-8" style="align-items:center">
            <span style="font-size:0.78rem">${stars}</span>
            <span style="font-size:0.78rem;color:var(--text-muted)">${company.rating}</span>
          </div>
        </div>
      </div>
      <p style="font-size:0.85rem;color:var(--text-muted);margin-top:12px;line-height:1.5">${company.desc}</p>
      <div class="separator"></div>
      <div class="flex-between">
        <span style="font-size:0.8rem;color:var(--text-secondary)">👥 ${company.size} employees</span>
        <span class="badge badge-primary">${company.openJobs} open jobs</span>
      </div>
    </div>
  `;
}

// ---- Search Utilities ----
function filterJobs(jobs, { query = '', category = '', mode = '', type = '' } = {}) {
  return jobs.filter(j => {
    const q = query.toLowerCase();
    const matchQuery = !q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.tags.some(t => t.toLowerCase().includes(q));
    const matchCategory = !category || j.category === category;
    const matchMode = !mode || j.mode === mode;
    const matchType = !type || j.type === type;
    return matchQuery && matchCategory && matchMode && matchType;
  });
}

// ---- Toast Notifications ----
function showToast(message, type = 'success') {
  const el = document.createElement('div');
  el.style.cssText = `
    position:fixed;bottom:24px;right:24px;z-index:9999;
    background:${type === 'success' ? 'var(--success)' : 'var(--primary)'};
    color:#fff;padding:14px 24px;border-radius:var(--radius-md);
    font-size:0.9rem;font-weight:500;
    box-shadow:var(--shadow-lg);
    animation:fadeInUp 0.3s ease;
    display:flex;align-items:center;gap:10px;
    max-width:320px;
  `;
  el.innerHTML = `<span style="font-size:1.2rem">${type === 'success' ? '✓' : 'ℹ'}</span> ${message}`;
  document.body.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity 0.3s'; setTimeout(() => el.remove(), 300); }, 3000);
}

// ---- Init Page Animations ----
function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-animate]').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

window.addEventListener('DOMContentLoaded', initAnimations);
