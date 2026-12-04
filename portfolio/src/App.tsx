import { useEffect, useState } from "react"
import MarginaliaPortfolioTemplate from "./components/marginalia-portfolio-template"
import MusicPlayer from "./components/MusicPlayer"
import PencilCursor from "./components/PencilCursor"
import { content, type Language } from "./content"
import portrait from "./assets/mohamed-islem-benouis.jpg"

function App() {
  const [language, setLanguage] = useState<Language>("en")
  const c = content[language]

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <main>
      <MusicPlayer language={language} />
      <PencilCursor />
      <div className="language-switch" role="group" aria-label="Language">
        <button type="button" className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}>EN</button>
        <button type="button" className={language === "fr" ? "active" : ""} onClick={() => setLanguage("fr")}>FR</button>
      </div>
      <MarginaliaPortfolioTemplate
        name={c.name}
        role={c.role}
        year={c.year}
        location={c.location}
        title={c.title}
        docLabel={c.docLabel}
        greeting={c.greeting}
        bio={c.bio}
        traits={c.traits}
        educationIntro={c.educationIntro}
        education={c.education}
        cvUrl={null}
        cvNote={c.cvNote}
        languages={c.languages}
        tools={c.tools}
        toolNote={c.toolNote}
        skillsIntro={c.skillsIntro}
        skills={c.skills}
        books={c.books}
        booksNote={c.booksNote}
        projectsNote={c.projectsNote}
        projects={c.projects}
        facts={c.facts}
        factsNote={c.factsNote}
        thanks={c.thanks}
        phone={c.phone}
        email={c.email}
        links={c.links}
        letter={c.letter}
        portrait={portrait}
        colors={{ paper: "#ecebe7", night: "#2b2b2e", ink: "#242426", pen: "#7d84ef" }}
      />
    </main>
  )
}

export default App
