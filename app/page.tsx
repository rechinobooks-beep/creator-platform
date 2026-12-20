"use client";

import { useState } from "react";

type Video = {
  id: number;
  title: string;
  creator: string;
  category: string;
  views: string;
  duration: string;
  art: string;
  initials: string;
  verified?: boolean;
};

const videos: Video[] = [
  { id: 1, title: "The hidden engineering behind the world's most extraordinary bridges", creator: "Atlas Explained", category: "Education", views: "128K views", duration: "18:42", art: "art-ocean", initials: "AE", verified: true },
  { id: 2, title: "I spent 30 days building a tiny home in the forest", creator: "Maya Builds", category: "Lifestyle", views: "84K views", duration: "24:16", art: "art-forest", initials: "MB" },
  { id: 3, title: "Why some stories stay with us forever", creator: "The Human Edit", category: "Documentary", views: "56K views", duration: "12:08", art: "art-sunset", initials: "HE", verified: true },
  { id: 4, title: "A beginner's guide to making music from scratch", creator: "Studio North", category: "Music", views: "42K views", duration: "16:31", art: "art-violet", initials: "SN" },
  { id: 5, title: "Inside the quiet world of deep-sea exploration", creator: "Beyond Blue", category: "Science", views: "210K views", duration: "21:05", art: "art-deep", initials: "BB", verified: true },
  { id: 6, title: "Small creative habits that changed my workflow", creator: "Jordan Lee", category: "Creator Life", views: "19K views", duration: "09:54", art: "art-amber", initials: "JL" }
];

const categories = ["For you", "Documentary", "Education", "Technology", "Lifestyle", "Music", "Science"];

function PlayMark() {
  return <span className="play-mark" aria-hidden="true">▶</span>;
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("For you");
  const [activeNav, setActiveNav] = useState("Home");
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");

  const filtered = videos.filter((video) => {
    const categoryMatch = activeCategory === "For you" || video.category === activeCategory;
    const searchMatch = (video.title + " " + video.creator + " " + video.category).toLowerCase().includes(search.toLowerCase());
    return categoryMatch && searchMatch;
  });

  function selectNav(label: string) {
    setActiveNav(label);
    if (label !== "Home") setNotice(label + " is part of the interface preview. This feature is not connected yet.");
    else setNotice("");
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => selectNav("Home")} aria-label="Creator Platform home">
          <span className="brand-symbol"><span /></span>
          <span>creator<span className="brand-light">platform</span></span>
        </a>
        <div className="sidebar-label">DISCOVER</div>
        <nav className="side-nav" aria-label="Main navigation">
          {[
            ["Home", "⌂"], ["Explore", "⌕"], ["Shorts", "▣"], ["Following", "♡"]
          ].map(([label, icon]) => (
            <button key={label} className={activeNav === label ? "nav-item active" : "nav-item"} onClick={() => selectNav(label)}>
              <span className="nav-icon">{icon}</span>{label}
            </button>
          ))}
        </nav>
        <div className="sidebar-divider" />
        <div className="sidebar-label">YOUR SPACE</div>
        <nav className="side-nav" aria-label="Your space">
          {[
            ["Your channel", "◎"], ["Creator Studio", "▤"], ["Saved videos", "▱"]
          ].map(([label, icon]) => (
            <button key={label} className={activeNav === label ? "nav-item active" : "nav-item"} onClick={() => selectNav(label)}>
              <span className="nav-icon">{icon}</span>{label}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="beta-card">
            <span className="beta-dot" />
            <strong>Early access preview</strong>
            <p>We&apos;re shaping a more transparent home for creators.</p>
            <button onClick={() => setNotice("Creator updates will be available when the beta program opens.")}>Learn about the vision <span>↗</span></button>
          </div>
          <div className="sidebar-foot">A concept in progress <span>·</span> v0.1</div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-symbol"><span /></span> creator<span className="brand-light">platform</span></div>
          <label className="search-box">
            <span>⌕</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search videos, creators, topics..." aria-label="Search videos and creators" />
            <kbd>⌘ K</kbd>
          </label>
          <div className="top-actions">
            <span className="preview-pill"><i /> PREVIEW</span>
            <button className="icon-button" aria-label="Notifications" onClick={() => setNotice("Notifications will be available in a future prototype update.")}>♧</button>
            <button className="sign-in" onClick={() => setNotice("Sign-in is not enabled in this prototype.")}>Sign in</button>
          </div>
        </header>

        <div className="content-wrap">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span /> A NEW SPACE FOR GREAT IDEAS</div>
              <h1>Stories worth<br /><em>your time.</em></h1>
              <p>Discover independent voices, fresh perspectives, and creators worth following.</p>
            </div>
            <div className="welcome-art" aria-hidden="true">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="orb-core"><span>c.</span></div>
              <span className="float-star star-one">✳</span><span className="float-star star-two">✦</span>
            </div>
          </section>

          {notice && <div className="notice" role="status"><span>i</span>{notice}<button onClick={() => setNotice("")} aria-label="Dismiss">×</button></div>}

          <section className="category-row" aria-label="Video categories">
            {categories.map((category) => (
              <button key={category} onClick={() => setActiveCategory(category)} className={activeCategory === category ? "category active" : "category"}>{category}</button>
            ))}
          </section>

          <section className="section-heading">
            <div><span className="section-kicker">CURATED FOR THE CURIOUS</span><h2>{activeCategory === "For you" ? "Explore the feed" : activeCategory}</h2></div>
            <button className="text-link" onClick={() => { setActiveCategory("For you"); setSearch(""); }}>View all <span>↗</span></button>
          </section>

          {filtered.length > 0 ? (
            <div className="video-grid">
              {filtered.map((video) => (
                <article className="video-card" key={video.id}>
                  <button className={"thumbnail " + video.art} onClick={() => setNotice("Video playback is a visual placeholder. Video hosting will be added in a later milestone.")} aria-label={"Preview " + video.title}>
                    <span className="thumb-top"><span>FEATURED</span><span className="duration">{video.duration}</span></span>
                    <span className="thumb-visual"><span className="visual-ring" /><span className="visual-shape" /><span className="visual-caption">{video.category.toUpperCase()}</span></span>
                    <span className="thumb-play"><PlayMark /></span>
                  </button>
                  <div className="video-info">
                    <div className="avatar">{video.initials}</div>
                    <div className="video-copy">
                      <h3>{video.title}</h3>
                      <div className="creator-name">{video.creator} {video.verified && <span className="verified">✓</span>}</div>
                      <div className="video-meta">{video.views}<span>·</span>{video.category}</div>
                    </div>
                    <button className="more-button" aria-label="More video options" onClick={() => setNotice("More video actions will be available when video pages are implemented.")}>···</button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><span>⌕</span><h3>No videos found</h3><p>Try another search or choose a different category.</p><button onClick={() => { setSearch(""); setActiveCategory("For you"); }}>Clear filters</button></div>
          )}

          <section className="creator-banner">
            <div className="banner-symbol">✳</div>
            <div><span>BUILT WITH CREATORS IN MIND</span><h2>Your work deserves<br />a fair chance to be seen.</h2><p>Clear rules. Meaningful discovery. A better creator experience.</p></div>
            <button onClick={() => setNotice("Creator onboarding will open when the private beta is ready.")}>Our creator vision <span>↗</span></button>
          </section>

          <footer className="footer"><span>© 2026 Creator Platform · Concept prototype</span><div><button onClick={() => setNotice("Community guidelines are being drafted.")}>Guidelines</button><button onClick={() => setNotice("Privacy information will be published before beta.")}>Privacy</button><button onClick={() => setNotice("Contact options will be available soon.")}>Contact</button></div></footer>
        </div>
      </section>
    </main>
  );
}
