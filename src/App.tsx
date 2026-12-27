import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import type { Easing, Variants } from 'framer-motion'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, Code2, Copy, Download, ExternalLink, Layers3, Menu, Moon, Sparkles, X, Sun } from 'lucide-react'
import { activities, certificates, profile, projects, skillGroups } from './data/portfolio'

type Project = typeof projects[number]

const fadeEase: Easing = [0.22, 1, 0.36, 1]
const fade: Variants = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: fadeEase } } }

function GitHubMark({ size = 16 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 .1.81 2.13 3.47 1.52.1-.73.39-1.23.71-1.52-2.48-.28-5.08-1.24-5.08-5.5 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.16 1.78 1.16 3 0 4.27-2.6 5.22-5.09 5.5.4.35.76 1.02.76 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>
}

function LinkedInMark({ size = 16 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.9H4.98V9.4h2.95v9.5ZM6.46 8.1a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.46 10.8h-2.94v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.72V9.4h2.82v1.3h.04c.39-.74 1.35-1.52 2.78-1.52 2.98 0 3.56 1.96 3.56 4.5v5.22Z"/></svg>
}

const Github = GitHubMark
const Linkedin = LinkedInMark

function App() {
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [light, setLight] = useState(false)
  const [filter, setFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [selectedCertificate, setSelectedCertificate] = useState<(typeof certificates)[number] | null>(null)
  const [copied, setCopied] = useState(false)
  const [architectureNode, setArchitectureNode] = useState('API')

  // تتبع القسم الظاهر لتحديث حالة التنقل تلقائيًا.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: '-35% 0px -55% 0px' })
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // إغلاق النوافذ المنبثقة بزر الهروب يمنح التنقل بلوحة المفاتيح سلوكًا متوقعًا.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setSelectedProject(null); setSelectedCertificate(null); setMenuOpen(false) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const categories = ['All', ...skillGroups.map((group) => group.name)]
  const visibleSkills = useMemo(() => filter === 'All' ? skillGroups : skillGroups.filter((group) => group.name === filter), [filter])
  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }
  const goTo = (id: string) => { setActive(id); setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }

  return <MotionConfig reducedMotion="user"><div className={light ? 'site light' : 'site'}>
    <div className="grain" aria-hidden="true" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); goTo('home') }} aria-label="Ahmed Adel home"><span className="brand-mark">aa<span>.</span></span><span className="brand-name">AHMED ADEL<small>BACKEND DEVELOPER</small></span></a>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">{[['home','Home'],['about','About'],['projects','Projects'],['skills','Skills'],['journey','Journey'],['contact','Contact']].map(([id,label]) => <button key={id} className={active === id ? 'nav-link active' : 'nav-link'} onClick={() => goTo(id)}>{label}</button>)}</nav>
      <div className="top-actions"><button className="icon-button theme-button" aria-label="Toggle color theme" onClick={() => setLight(!light)}>{light ? <Moon size={17}/> : <Sun size={17}/>}</button><a className="top-cta" href={profile.cv} download>Resume <Download size={14}/></a><button className="icon-button menu-button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={18}/> : <Menu size={18}/>}</button></div>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-grid" aria-hidden="true"/><div className="hero-orb orb-a"/><div className="hero-orb orb-b"/>
        <div className="hero-content">
          <motion.div className="eyebrow" initial="hidden" animate="show" variants={fade}><span className="status-dot"/> COMPUTER SCIENCE STUDENT <span className="eyebrow-line"/> EGYPT</motion.div>
          <motion.h1 initial="hidden" animate="show" variants={fade}>Building the <em>logic</em><br/>behind great products<span className="title-dot">.</span></motion.h1>
          <motion.p className="hero-lede" initial="hidden" animate="show" transition={{delay:.1}} variants={fade}>I’m <strong>Ahmed Adel</strong>, a Computer Science student and .NET backend developer. I turn complex requirements into dependable APIs and thoughtfully designed systems.</motion.p>
          <motion.div className="hero-actions" initial="hidden" animate="show" transition={{delay:.2}} variants={fade}><button className="button button-primary" onClick={() => goTo('projects')}>Explore my work <ArrowDownRight size={17}/></button><a className="button button-quiet" href={profile.cv} download><Download size={16}/> Download CV</a></motion.div>
          <motion.div className="hero-social" initial="hidden" animate="show" transition={{delay:.3}} variants={fade}><span>FIND ME ON</span><a href={profile.github} target="_blank" rel="noreferrer"><GitHubMark size={16}/> GitHub <ArrowUpRight size={12}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInMark size={16}/> LinkedIn <ArrowUpRight size={12}/></a></motion.div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.9,delay:.2}}>
          <div className="visual-top"><span><i/> SYSTEM MAP</span><span>LIVE PREVIEW <span className="live-pulse"/></span></div>
          <div className="arch-map">
            <div className="arch-client"><span className="client-icon"><Code2 size={18}/></span><span>CLIENT<small>HTTP request</small></span><span className="client-status">01</span></div>
            <div className="arch-track"><span className="flow-packet"/><span className="track-line"/></div>
            <div className="arch-main"><div className="arch-label">APPLICATION CORE</div><div className="arch-layers">{['API','Application','Domain','Infrastructure'].map((item,i) => <button key={item} onClick={() => setArchitectureNode(item)} className={`arch-layer ${architectureNode===item?'picked':''}`}><span className="layer-index">0{i+1}</span><span>{item}</span><span className="layer-indicator"/></button>)}</div><div className="arch-foot"><span><i/> .NET CORE</span><span>REQUEST FLOW <ArrowRight size={12}/></span></div></div>
            <div className="arch-branch"><span className="branch-line"/><div className="database"><span className="db-glyph">◉</span><span>{architectureNode==='Infrastructure'?'SQL SERVER':'DATA STORE'}<small>{architectureNode==='Infrastructure'?'relational database':'persistence layer'}</small></span><span className="db-ready"/></div></div>
          </div>
          <div className="visual-bottom"><span><Layers3 size={14}/> {architectureNode.toUpperCase()} LAYER</span><span>SELECT A LAYER TO EXPLORE</span></div>
          <div className="floating-tag tag-one"><span className="tag-symbol">↗</span><span>Clean Architecture<small>separation of concerns</small></span></div><div className="floating-tag tag-two"><span className="tag-symbol tag-green">✓</span><span>Built to scale<small>designed with intent</small></span></div>
        </motion.div>
        <button className="scroll-cue" onClick={() => goTo('about')}><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></button><span className="hero-coordinate">30°02' N&nbsp; 31°14' E</span>
      </section>

      <section className="about section-wrap" id="about"><div className="section-heading"><span className="section-kicker">01 / A LITTLE ABOUT ME</span><span className="section-aside">CURIOUS BY DEFAULT</span></div><div className="about-layout"><motion.div className="about-copy" initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={{show:{transition:{staggerChildren:.12}}}}><motion.h2 variants={fade}>Good software starts<br/>with <em>good questions.</em></motion.h2><motion.p variants={fade}>I’m a Computer Science student at Mansoura University with a focus on backend engineering. I enjoy understanding how systems fit together—from the shape of a database to the behavior of an API under real-world constraints.</motion.p><motion.p variants={fade}>My project work has taken me through authentication, data isolation, caching, background jobs, real-time updates, and integration testing. I care about code that stays understandable as a product grows.</motion.p><motion.div className="about-note" variants={fade}><Sparkles size={16}/><span>Currently pursuing a B.Sc. in Computer Science<small>Mansoura University · Expected 2028</small></span></motion.div></motion.div><motion.div className="profile-card" initial={{opacity:0,rotate:2,y:20}} whileInView={{opacity:1,rotate:0,y:0}} viewport={{once:true}} transition={{duration:.7}}><img src="/assets/profile/ahmed.jpg" alt="Portrait of Ahmed Adel"/><div className="profile-vignette"/><div className="profile-caption"><span className="profile-caption-name">Ahmed Adel Alqenawy</span><span className="profile-caption-role">SOFTWARE ENGINEER · EGYPT</span></div><span className="profile-corner">01 — 03</span><div className="profile-stamp">.NET<br/><span>DEVELOPER</span></div></motion.div></div></section>

      <section className="projects-section section-wrap" id="projects"><div className="section-heading"><span className="section-kicker">02 / SELECTED WORK</span><span className="section-aside">THOUGHTFUL SYSTEMS, REAL PROBLEMS</span></div><div className="projects-title-row"><h2>Projects with<br/><em>purpose.</em></h2><p>Backend systems built from the ground up—each one a chance to solve a different engineering challenge.</p></div>
        <div className="project-list">{projects.map((project) => <motion.article key={project.id} className={`project-card ${project.accent}`} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.6}}><div className="project-art"><div className="project-art-grid"/><div className="project-art-index">PROJECT / {project.number}</div>{project.id==='mechanicshop' ? <div className="mechanic-visual"><div className="mech-ring ring-one"/><div className="mech-ring ring-two"/><div className="mech-core"><Code2 size={28}/></div><span className="mech-node node-a">WORK ORDERS</span><span className="mech-node node-b">BRANCH 01</span><span className="mech-node node-c">VEHICLES</span><span className="mech-node node-d">API / V1</span></div> : <div className="jogo-visual"><div className="jogo-scan scan-one"/><div className="jogo-scan scan-two"/><div className="jogo-player"><span/><i/><i/><i/><i/><i/><i/></div><div className="jogo-chip chip-top">MATCH ANALYSIS <span>● PROCESSING</span></div><div className="jogo-chip chip-bottom">VISION SERVICE <ArrowRight size={12}/></div><div className="jogo-score">AI <span>REPORT</span></div></div>}<span className="project-art-type">{project.featured?'FEATURED PROJECT':'HACKATHON PROJECT'}</span></div><div className="project-info"><div className="project-info-top"><span className="project-kind">{project.kind}</span><span className="project-num">{project.number} / 02</span></div><h3>{project.name}<span>.</span></h3><p>{project.description}</p><div className="project-tags">{project.stack.slice(0,5).map(tag=><span key={tag}>{tag}</span>)}<span className="tag-more">+{project.stack.length-5}</span></div><div className="project-footer"><button className="text-link" onClick={()=>setSelectedProject(project)}>View project details <ArrowRight size={15}/></button><div><a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub`}><Github size={17}/></a><a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`}><ExternalLink size={16}/></a></div></div></div></motion.article>)}</div>
      </section>

      <section className="skills-section section-wrap" id="skills"><div className="section-heading"><span className="section-kicker">03 / THE TOOLKIT</span><span className="section-aside">ALWAYS LEARNING</span></div><div className="skills-head"><h2>Tools for<br/><em>building well.</em></h2><p>Technologies and fundamentals I’ve worked with across coursework and hands-on projects.</p></div><div className="skill-filters" role="group" aria-label="Filter skill categories">{categories.map((category)=><button key={category} onClick={()=>setFilter(category)} className={filter===category?'selected':''}>{category}</button>)}</div><div className="skill-grid">{visibleSkills.map((group,index)=><motion.div key={group.name} className="skill-group" layout initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.35,delay:index*.045}}><div className="skill-group-head"><span className="skill-index">0{skillGroups.indexOf(group)+1}</span><h3>{group.name}</h3><span className="skill-count">{String(group.items.length).padStart(2,'0')}</span></div><div className="skill-chips">{group.items.map(item=><span key={item}>{item}</span>)}</div></motion.div>)}</div></section>

      <section className="journey-section section-wrap" id="journey"><div className="section-heading"><span className="section-kicker">04 / EXPERIENCE & EDUCATION</span><span className="section-aside">GROWTH IN PROGRESS</span></div><div className="journey-columns"><div><h2>Where I’ve<br/><em>been growing.</em></h2><div className="timeline">{activities.map((item,index)=><motion.div className="timeline-item" key={item.role} initial={{opacity:0,x:-15}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:index*.1}}><div className="timeline-marker"><span/></div><div className="timeline-content"><div className="timeline-meta"><span>{item.org}</span>{item.date&&<span>{item.date}</span>}</div><h3>{item.role}</h3><p>{item.body}</p></div></motion.div>)}</div></div><aside className="education-card"><span className="education-code">EDUCATION / 01</span><div className="education-icon"><span>MU</span></div><span className="education-label">BACHELOR OF SCIENCE</span><h3>Computer<br/>Science</h3><p>Faculty of Computer and Information Sciences<br/>Mansoura University</p><div className="education-rule"/><div className="education-bottom"><span>2024 — EXPECTED 2028</span><span>EGYPT</span></div><div className="language-line"><span>LANGUAGES</span><b>Arabic <i>Native</i></b><b>English <i>Intermediate</i></b></div></aside></div></section>

      <section className="cert-section section-wrap" id="certificates"><div className="section-heading"><span className="section-kicker">05 / RECOGNITION</span><span className="section-aside">EARNED & DOCUMENTED</span></div><div className="cert-head"><h2>Milestones<br/><em>worth keeping.</em></h2><p>Learning, contributing, and showing up for the team.</p></div><div className="cert-grid">{certificates.map((cert,index)=><motion.button key={cert.title} className="cert-card" onClick={()=>setSelectedCertificate(cert)} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:index*.08}}><span className="cert-number">CERTIFICATE / 0{index+1}</span><span className="cert-preview">{cert.type==='image'?<img src={cert.image} alt="" loading="lazy"/>:<span className="pdf-mark">PDF<span>COURSE</span></span>}<span className="cert-open"><ArrowUpRight size={16}/></span></span><span className="cert-title">{cert.title}</span><span className="cert-issuer">{cert.issuer}</span></motion.button>)}</div></section>

      <section className="contact-section section-wrap" id="contact"><div className="contact-inner"><div className="contact-orbit orbit-left"/><div className="contact-orbit orbit-right"/><span className="section-kicker">06 / YOUR NEXT BACKEND DEVELOPER?</span><h2>Let’s build<br/>something <em>solid.</em></h2><p>Have a team, idea, or challenge in mind? I’d be glad to hear about it.</p><div className="contact-actions"><button className="button button-primary" onClick={copyEmail}>{copied?<><Check size={16}/> Email copied</>:<>Copy my email <Copy size={15}/></>}</button><a className="button button-quiet" href={`mailto:${profile.email}`}>Send an email <ArrowUpRight size={16}/></a></div><div className="contact-bottom"><span>{profile.email}</span><div><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a></div></div></div></section>
    </main>
    <footer className="footer"><a className="brand" href="#home" onClick={(e)=>{e.preventDefault();goTo('home')}}><span className="brand-mark">aa<span>.</span></span><span className="brand-name">AHMED ADEL<small>BACKEND DEVELOPER</small></span></a><span>DESIGNED & BUILT WITH CARE · © 2026</span><button onClick={()=>goTo('home')}>BACK TO TOP <ArrowUpRight size={13}/></button></footer>

    <AnimatePresence>{selectedProject&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={(e)=>e.target===e.currentTarget&&setSelectedProject(null)}><motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{y:22,scale:.98}} animate={{y:0,scale:1}} exit={{y:12,scale:.98}}><button className="modal-close" aria-label="Close project details" onClick={()=>setSelectedProject(null)}><X size={18}/></button><span className="section-kicker">PROJECT / {selectedProject.number} · TECHNICAL OVERVIEW</span><h2 id="modal-title">{selectedProject.name}<em>.</em></h2><span className="modal-kind">{selectedProject.kind}</span><p>{selectedProject.details}</p><div className="modal-proof"><span>ENGINEERING NOTE</span><p><strong>{selectedProject.impact}</strong><br/>{selectedProject.proof}</p></div><div className="modal-tags">{selectedProject.stack.map(tag=><span key={tag}>{tag}</span>)}</div><div className="modal-links"><a href={selectedProject.github} target="_blank" rel="noreferrer"><Github size={16}/> Source code <ArrowUpRight size={14}/></a><a href={selectedProject.demo} target="_blank" rel="noreferrer"><ExternalLink size={15}/> Live demo <ArrowUpRight size={14}/></a></div></motion.div></motion.div>}</AnimatePresence>
    <AnimatePresence>{selectedCertificate&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={(e)=>e.target===e.currentTarget&&setSelectedCertificate(null)}><motion.div className="certificate-modal" role="dialog" aria-modal="true" aria-label={selectedCertificate.title} initial={{y:18,scale:.98}} animate={{y:0,scale:1}} exit={{y:10,scale:.98}}><button className="modal-close" aria-label="Close certificate" onClick={()=>setSelectedCertificate(null)}><X size={18}/></button>{selectedCertificate.type==='pdf'?<iframe src={selectedCertificate.image} title={selectedCertificate.title}/>:<img src={selectedCertificate.image} alt={selectedCertificate.title}/>}<div className="certificate-caption"><span>{selectedCertificate.title}</span><small>{selectedCertificate.issuer}</small></div></motion.div></motion.div>}</AnimatePresence>
  </div></MotionConfig>
}

export default App
