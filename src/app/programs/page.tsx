"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const programs = [
  { title: "Mathematics", category: "Core subjects", description: "Numbers, algebra, geometry, and problem solving." },
  { title: "English language", category: "Core subjects", description: "Grammar, expression, reading, and comprehension." },
  { title: "Literacy & writing", category: "Core subjects", description: "Reading fluency, vocabulary, and clear written communication." },
  { title: "Statistics", category: "Core subjects", description: "Data, graphs, averages, probability, and interpretation." },
  { title: "Biology", category: "Science", description: "Living systems and scientific understanding." },
  { title: "Chemistry", category: "Science", description: "Chemical ideas, calculations, and practical reasoning." },
  { title: "Physics", category: "Science", description: "Forces, energy, electricity, and motion explained clearly." },
  { title: "Basic science", category: "Science", description: "Explore the foundations of science through questions and examples." },
  { title: "Computer science", category: "Digital skills", description: "Build a foundation in computing concepts and digital problem solving." },
  { title: "Programming", category: "Digital skills", description: "Explore frontend, backend, web, game, mobile, and AI development." },
  { title: "Web design", category: "Digital skills", description: "Learn how websites are planned, designed, and built." },
  { title: "Content creation", category: "Creative skills", description: "Explore online content and YouTube production workflows." },
  { title: "Video editing", category: "Creative skills", description: "Develop the basics of arranging and refining video content." },
  { title: "Graphics & AI graphics", category: "Creative skills", description: "Explore visual design and AI assisted graphics workflows." },
  { title: "Music", category: "Creative skills", description: "Ask about beginner, intermediate, or advanced music learning." },
  { title: "Exam preparation", category: "Exam support", description: "Structured revision and practice for upcoming assessments." },
  { title: "Study skills", category: "Exam support", description: "Planning, note taking, revision, and learning strategies." },
];

const filters = ["All programs", "Core subjects", "Science", "Digital skills", "Creative skills", "Exam support"];

export default function ProgramsPage() {
  const [filter, setFilter] = useState("All programs");
  const visible = filter === "All programs" ? programs : programs.filter((item) => item.category === filter);

  return <main>
    <section className="page-hero"><div className="page-width"><div className="section-kicker light"><span className="red-dot" /> EXPLORE LEARNING</div><h1>Find your<br /><em>way forward<span className="accent-period">.</span></em></h1><p>Explore subject areas where online support can help learners practise and grow in confidence.</p></div></section>
    <section className="support-contact-banner program-banner" aria-labelledby="program-banner-title">
      <Image src="/images/pexels-programs-study-4492189.jpg" alt="Student showing notes during an online lesson on a laptop" fill sizes="100vw" className="support-contact-image" />
      <div className="support-contact-shade" aria-hidden="true" />
      <div className="support-contact-content page-width">
        <div className="section-kicker light"><span className="red-dot" /> FIND YOUR FIT</div>
        <h2 id="program-banner-title">Support for every next step<span className="accent-period">.</span></h2>
        <p>Browse the areas below, then tell us what you would like to study. We can discuss the right level and availability when you enquire.</p>
        <Link className="text-link" href="/enroll">Ask about a subject <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
    <section className="programs-content">
      <div className="programs-intro page-width"><p>From core subjects to digital skills and exam support, choose an area to explore.</p><span>{visible.length.toString().padStart(2,"0")} AREAS OF SUPPORT</span></div>
      <div className="program-filters"><div className="program-filters-inner page-width" role="group" aria-label="Filter programs">{filters.map((item)=><button key={item} type="button" onClick={()=>setFilter(item)} aria-pressed={filter===item} className={filter===item?"active":""}>{item}</button>)}</div></div>
      <div className="program-list page-width">{visible.map((item)=><article className="program-item" key={item.title}><div><h2>{item.title}</h2><p>{item.description}</p></div><span>{item.category}</span><Link href={`/enroll?subject=${encodeURIComponent(item.title)}`} aria-label={`Enquire about ${item.title}`}>Enquire ↗</Link></article>)}</div>
    </section>
    <section className="closing-section"><div className="page-width closing-inner"><div className="section-kicker light"><span className="red-dot" /> LEARN YOUR WAY</div><h2>Learning can happen<br /><em>anywhere<span className="accent-period">.</span></em></h2><p>See how the online learning experience is designed around real life.</p><Link className="button button-light" href="/online-learning">How online learning works <span aria-hidden="true">↗</span></Link></div></section>
  </main>;
}
