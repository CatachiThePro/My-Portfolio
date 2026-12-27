import { useState } from 'react'

const categories = [
  'Short-form Videos',
  'Long-form Videos',
  'Websites',
]

const videosByTopic = {
  'AI Videos': [
    { title: 'AI presenter: tech reel', src: '/videos/ai-video-01.mp4', poster: '/images/ai-video-01-thumb.jpg' },
    { title: 'AI doctor: fertility explainer', src: '/videos/ai-video-02.mp4', poster: '/images/ai-video-02-thumb.jpg' },
  ],
  'Events & Highlights': [
    { title: 'DJ night: Halloween event promo', src: '/videos/events-01.mp4', poster: '/images/events-01-thumb.jpg' },
    { title: 'Live concert: teaser film', src: '/videos/events-02.mp4', poster: '/images/events-02-thumb.jpg' },
  ],
  'Education & Institutional Videos': [
    { title: 'School: campus film', src: '/videos/education-01.mp4', landscape: true },
    { title: 'Preschool: a day at school', src: '/videos/education-02.mp4' },
    { title: 'Preschool: student-led tour', src: '/videos/education-03.mp4' },
  ],
  'Animation & Motion Graphics': [
    { title: 'Fertility explainer: motion graphics', src: '/videos/animation-01.mp4', poster: '/images/animation-01-thumb.jpg' },
  ],
  'Talking Head Videos': [
    { title: 'Real estate agent: brand intro', src: '/videos/talking-head-01.mp4?v=perla-replacement-20261126', poster: '/images/talking-head-01-thumb.jpg' },
    { title: 'Travel company: scam warning', src: '/videos/talking-head-02.mp4', poster: '/images/talking-head-02-thumb.jpg' },
    { title: 'Food reel: restaurant interview', src: '/videos/talking-head-03.mp4', poster: '/images/talking-head-03-thumb.jpg' },
    { title: 'Investment company: Hindi explainer', src: '/videos/talking-head-04.mp4', poster: '/images/talking-head-04-thumb.jpg' },
  ],
  'Product Commercials': [
    { title: 'Sweets brand: gift box ad', src: '/videos/product-01.mp4', poster: '/images/product-01-thumb.jpg' },
    { title: 'Furniture brand: founder-led ad', src: '/videos/product-02.mp4', poster: '/images/product-02-thumb.jpg' },
  ],
  'Healthcare & Medical Videos': [
    { title: 'Fertility clinic: testing egg quality', src: '/videos/healthcare-01.mp4', poster: '/images/healthcare-01-thumb.jpg' },
    { title: 'Fertility clinic: how egg freezing works', src: '/videos/healthcare-02.mp4', poster: '/images/healthcare-02-thumb.jpg' },
    { title: 'Fertility clinic: egg freezing questions', src: '/videos/healthcare-03.mp4', poster: '/images/healthcare-03-thumb.jpg' },
    { title: 'Fertility clinic: hormones and irregular cycles', src: '/videos/healthcare-04.mp4', poster: '/images/healthcare-04-thumb.jpg' },
    { title: 'Fertility clinic: what high LH means', src: '/videos/healthcare-05.mp4', poster: '/images/healthcare-05-thumb.jpg' },
  ],
}

const subtopicsByCategory = {
  'Short-form Videos': [
    { title: 'Healthcare & Medical Videos', videos: videosByTopic['Healthcare & Medical Videos'] },
    { title: 'Talking Head Videos', videos: videosByTopic['Talking Head Videos'] },
    { title: 'Product Commercials', videos: videosByTopic['Product Commercials'] },
    { title: 'Events & Highlights', videos: videosByTopic['Events & Highlights'] },
    { title: 'Education & Institutional Videos', videos: videosByTopic['Education & Institutional Videos'] },
    { title: 'Animation & Motion Graphics', videos: videosByTopic['Animation & Motion Graphics'] },
    { title: 'AI Videos', videos: videosByTopic['AI Videos'] },
  ],
  'Long-form Videos': [
    {
      title: 'Real Estate',
      videos: [
        { title: 'Commercial real estate: Indianapolis explainer', youtubeId: 'Zc34oq41Dn4', landscape: true },
      ],
    },
    {
      title: 'Product Commercials',
      videos: [
        { title: 'Scooter brand: product film', src: '/videos/product-03.mp4', poster: '/images/product-03-thumb.jpg', landscape: true },
      ],
    },
    {
      title: 'Podcasts',
      videos: [
        { title: 'Podcast: faith and spiritual tourism', youtubeId: 'I0ne3xAnZu8', landscape: true },
        { title: 'Podcast: 20 years of design lessons', youtubeId: '_321SAVRrGY', landscape: true },
      ],
    },
  ],
  Websites: [
    {
      title: 'Business Websites',
      videos: [
        { title: 'Wise Engineering Consultants: company website (team project)', href: 'https://www.wiseengineeringconsultantspvt.ltd', image: '/images/site-wise-engineering.jpg' },
        { title: 'Skin clinic: sample site with a date planner', href: '/samples/fallow-skin/', image: '/images/site-fallow-skin.jpg' },
      ],
    },
  ],
}

const webSkills = [
  { key: 'html', mark: 'HTML', name: 'HTML' },
  { key: 'css', mark: 'CSS', name: 'CSS' },
  { key: 'js', mark: 'JS', name: 'JavaScript' },
  { key: 'react', mark: 'React', name: 'React' },
]

const serviceGroups = [
  {
    title: 'Video',
    caption: 'EDITING & MOTION FOR EVERY FRAME',
    services: [
      'Short-Form\nContent',
      'Commercial\nAds',
      'Motion\nGraphics',
      'Color\nGrading',
      'YouTube\nEditing',
      'UGC Ads',
    ],
  },
  {
    title: 'Web',
    caption: 'DESIGN & BUILD FOR EVERY SCREEN',
    services: [
      'Website\nDesign',
      'Landing\nPages',
      'Clinic\nWebsites',
      'Booking\nPages',
      'Website\nRedesigns',
      'Speed\nFixes',
    ],
  },
]

function App() {
  const [openCategories, setOpenCategories] = useState({})

  return (
    <main className="portfolio" id="top">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Avneesh Tripathi home">
          <span className="wordmark-name">AVNEESH TRIPATHI<small>VIDEO &amp; WEB</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a className="contact-link" href="https://wa.me/917355167784" target="_blank" rel="noreferrer">Contact <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-label hero-label-left">VIDEO EDITOR &amp; WEB DESIGNER</div>
        <div className="hero-label hero-label-right">2026</div>
        <h1 id="hero-title" aria-label="Portfolio">
          <span aria-hidden="true">PORTF</span>
          <img className="hero-portrait" src="/images/portfolio-face-cutout.png" alt="" aria-hidden="true" />
          <span aria-hidden="true">LIO</span>
        </h1>
        <div className="hero-symbols" aria-hidden="true">
          <span className="symbol-burst">✹</span>
          <span className="symbol-diamond">✦</span>
          <span className="symbol-flower">✿</span>
        </div>
        <a className="hero-email" href="mailto:tavneesh04@gmail.com">tavneesh04@gmail.com <span aria-hidden="true">↗</span></a>
        <div className="hero-bottom-left">AVNEESH TRIPATHI</div>
        <a className="hero-bottom-right" href="#work">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
      </section>

      <div className="format-strip" aria-label="What I make">
        {categories.map((category, index) => (
          <span className="format-item" key={category}>
            {index > 0 && <i aria-hidden="true">✳</i>}
            {category.toUpperCase()}
          </span>
        ))}
      </div>

      <section className="portfolio-transition" aria-label="Animated portfolio transition">
        <img
          src="https://mir-s3-cdn-cf.behance.net/project_modules/disp/5b3391253749437.6a7165e039d9c.gif"
          alt="Animated portfolio artwork"
          loading="lazy"
          decoding="async"
        />
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title">
        <div className="about-layout">
          <div className="about-main-column">
            <div className="about-intro">
              <p className="eyebrow">02 — ABOUT ME</p>
              <h2 id="about-title">HELLO</h2>
              <h3>Hi, I’m Avneesh Tripathi.</h3>
              <p>Great editing is more than smooth transitions and visual effects. It’s about capturing attention, keeping viewers engaged, and delivering a message people remember.</p>
              <p>I create cinematic video edits and motion design for brands, creators, and businesses, with a focus on clear storytelling and purposeful pacing.</p>
              <p>I also design and build websites: clear pages that load fast, work well on a phone, and make it easy for people to get in touch or book.</p>
            </div>
            <section className="education-block" aria-labelledby="education-title">
              <h3 id="education-title">EDUCATION</h3>
              <p className="education-program">B.TECH. IN COMPUTER SCIENCE ENGINEERING</p>
              <p className="education-specialization">CLOUD COMPUTING &amp; ARTIFICIAL INTELLIGENCE <span>·</span> 2022–2026</p>
            </section>
          </div>

          <aside className="about-sidebar">
            <section className="skills-block" aria-labelledby="skills-title">
              <h3 id="skills-title">SKILLS</h3>
              <h4 className="skill-group-title" id="skills-video">VIDEO</h4>
              <div className="skill-grid" role="group" aria-labelledby="skills-video">
                <div className="skill-tile skill-premiere" role="img" aria-label="Adobe Premiere Pro">
                  <span className="skill-app-mark">Pr</span>
                </div>
                <div className="skill-tile skill-after-effects" role="img" aria-label="Adobe After Effects">
                  <span className="skill-app-mark">Ae</span>
                </div>
                <div className="skill-tile skill-photoshop" role="img" aria-label="Adobe Photoshop"><span className="skill-app-mark">Ps</span></div>
                <div className="skill-tile skill-resolve" role="img" aria-label="DaVinci Resolve">
                  <img className="resolve-mark" src="/images/davinci-resolve-logo.svg" alt="" />
                </div>
              </div>
              <h4 className="skill-group-title" id="skills-web">WEB</h4>
              <div className="skill-grid" role="group" aria-labelledby="skills-web">
                {webSkills.map((skill) => (
                  <div className={`skill-tile skill-web skill-${skill.key}`} role="img" aria-label={skill.name} key={skill.key}>
                    <span className="skill-app-mark">{skill.mark}</span>
                  </div>
                ))}
              </div>
            </section>
            <section className="experience-block" aria-labelledby="experience-title">
              <h3 id="experience-title">EXPERIENCE</h3>
              <p className="experience-heading">VIDEO EDITOR &amp; MOTION DESIGNER</p>
              <p className="experience-date">2023–PRESENT</p>
              <p className="experience-role">Cinematic edits, motion graphics, and social content.</p>
              <p className="experience-copy">Healthcare · Real estate · Talking head · Short form · Long form</p>
              <p className="experience-heading experience-second">WEB DESIGNER</p>
              <p className="experience-role">Website design and build, from layout to launch.</p>
              <p className="experience-copy">Recent work: Wise Engineering Consultants · this portfolio · Skin clinic sample site</p>
            </section>
            <a className="text-link" href="https://wa.me/917355167784" target="_blank" rel="noreferrer">LET’S WORK TOGETHER <span aria-hidden="true">↗</span></a>
          </aside>

          <figure className="about-portrait">
            <div className="portrait-frame">
              <div className="portrait-image-mask">
                <img
                  className="about-portrait-image"
                  src="/images/avneesh-real-madrid-portrait.png"
                  alt="Avneesh Tripathi standing in a white football jersey and jeans"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="portrait-serial">AT / 01</span>
              <span className="crop-handle crop-top-left" aria-hidden="true" />
              <span className="crop-handle crop-top-center" aria-hidden="true" />
              <span className="crop-handle crop-top-right" aria-hidden="true" />
              <span className="crop-handle crop-middle-left" aria-hidden="true" />
              <span className="crop-handle crop-middle-right" aria-hidden="true" />
              <span className="crop-handle crop-bottom-left" aria-hidden="true" />
              <span className="crop-handle crop-bottom-center" aria-hidden="true" />
              <span className="crop-handle crop-bottom-right" aria-hidden="true" />
            </div>
            <figcaption><span>AVNEESH TRIPATHI</span><span>VIDEO &amp; WEB · 2026</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="services-section" id="services" aria-labelledby="services-title">
        <div className="services-hero">
          <p className="services-kicker">03 — WHAT I DO</p>
          <div className="services-hero-title" aria-hidden="true">
            <span className="services-title-cycle">
              <span>VIDEO EDITOR</span><i>♦ ♣</i>
              <span>MOTION DESIGNER</span><i>♦ ♣</i>
              <span>WEB DESIGNER</span><i>♦ ♣</i>
            </span>
            <span className="services-title-cycle" aria-hidden="true">
              <span>VIDEO EDITOR</span><i>♦ ♣</i>
              <span>MOTION DESIGNER</span><i>♦ ♣</i>
              <span>WEB DESIGNER</span><i>♦ ♣</i>
            </span>
          </div>
          <img className="services-portrait" src="/images/avneesh-services-cutout.png" alt="" aria-hidden="true" loading="lazy" decoding="async" />
        </div>
        <div className="services-paper">
          <div className="services-content">
            <h2 className="services-side-title" id="services-title">SERVICES</h2>
            <div className="services-main">
              {serviceGroups.map((group) => (
                <section className="services-group" key={group.title} aria-label={`${group.title} services`}>
                  <p className="services-caption"><strong>{group.title.toUpperCase()}</strong> {group.caption}</p>
                  <div className="services-grid">
                    {group.services.map((service, index) => (
                      <article className="service-card" key={service}>
                        <span className="service-tape" aria-hidden="true" />
                        <div className="service-note">
                          <span className="service-number">0{index + 1}</span>
                          <h3>{service}</h3>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">04 — SELECTED PROJECTS</p>
            <h2>Work by format</h2>
          </div>
          <p className="section-note">Video in two formats,<br />plus websites.</p>
        </div>

        <div className="category-groups">
          {categories.map((category, index) => {
            const categorySubtopics = subtopicsByCategory[category]
            const categoryVideos = categorySubtopics?.flatMap((subtopic) => subtopic.videos) ?? []
            const isOpen = Boolean(openCategories[category])
            const contentId = `category-content-${index}`
            const renderVideoCard = (video, videoIndex, label = category) => (
              <article className="project-card" key={video.src ?? video.youtubeId ?? video.href}>
                {video.href ? (
                  <a className="project-site" href={video.href} target="_blank" rel="noreferrer" aria-label={`Open ${video.title}`}>
                    <img src={video.image} alt="" loading="lazy" decoding="async" />
                  </a>
                ) : video.youtubeId ? (
                  <iframe
                    className={`project-video${video.landscape ? ' is-landscape' : ''}`}
                    src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                    title={video.title ?? `${label} sample ${videoIndex + 1}`}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <video
                    className={`project-video${video.landscape ? ' is-landscape' : ''}`}
                    src={video.src}
                    poster={video.poster}
                    controls
                    playsInline
                    preload="none"
                    aria-label={video.title ?? `${label} sample ${videoIndex + 1}`}
                  />
                )}
                {video.title && <h4 className="project-title">{video.title}</h4>}
                {video.href && <a className="project-open" href={video.href} target="_blank" rel="noreferrer">Open the website</a>}
              </article>
            )

            return (
              <section className={`category-group${isOpen ? ' is-open' : ''}`} key={category}>
                <button
                  className="category-toggle"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => setOpenCategories((current) => ({
                    ...current,
                    [category]: !current[category],
                  }))}
                >
                  <span className="category-number">0{index + 1}</span>
                  <span className="category-label">
                    <span className="category-title">{category}</span>
                  </span>
                  <span className="category-action">
                    <span>{categoryVideos.length} {category === 'Websites' ? (categoryVideos.length === 1 ? 'WEBSITE' : 'WEBSITES') : 'VIDEOS'}</span>
                    <span className={`category-chevron${isOpen ? ' is-open' : ''}`} aria-hidden="true">+</span>
                  </span>
                </button>
                <div className="category-content" id={contentId} hidden={!isOpen}>
                  {isOpen && categorySubtopics?.length ? categorySubtopics.map((subtopic) => (
                    <section className="project-subtopic" key={subtopic.title}>
                      <h3 className="project-subtopic-title">{subtopic.title}</h3>
                      <div className="project-grid">
                        {subtopic.videos.map((video, videoIndex) => renderVideoCard(video, videoIndex, subtopic.title))}
                      </div>
                    </section>
                  )) : isOpen && categoryVideos.length > 0 ? (
                    <div className="project-grid">
                      {categoryVideos.map((video, videoIndex) => renderVideoCard(video, videoIndex))}
                    </div>
                  ) : isOpen && (
                    <div className="project-grid">
                      <p className="empty-category">No videos in this category.</p>
                    </div>
                  )}
                </div>
              </section>
            )
          })}
        </div>
      </section>

      <footer className="site-footer">
        <a className="footer-mark" href="#top">AVNEESH TRIPATHI</a>
        <p>© {new Date().getFullYear()} · VIDEO EDITOR &amp; WEB DESIGNER</p>
        <div className="footer-contact">
          <a href="mailto:tavneesh04@gmail.com">TAVNEESH04@GMAIL.COM <span aria-hidden="true">↗</span></a>
          <a href="tel:+917355167784">+91 73551 67784 <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </main>
  )
}

export default App
