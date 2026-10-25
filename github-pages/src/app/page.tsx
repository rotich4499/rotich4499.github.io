import { ProfileLayout } from "@/components/profile-layout";
import profile from "@/lib/profile.json";

export default function Home() {
  return <ProfileLayout active="/">
    <section className="profile-intro">
      <img className="profile-photo" src="/images/charles-rotich-profile.jpg" alt={profile.name} width={600} height={600} decoding="async" fetchPriority="high" />
      <div><h1>{profile.name}</h1>
        <p className="profile-role">{profile.headline}</p>
        <p>I use first-principles and atomistic simulations to study electronic structure, magnetic order, surface reactions and the mechanical response of materials.</p>
        <p>I am an MSc Physics researcher at <span className="profile-institution">The Technical University of Kenya</span>, currently undertaking an Erasmus+ research exchange at the University of Cantabria in Santander, Spain.</p>
        <div className="profile-social"><a href={"mailto:" + profile.email}>Email</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href="/Charles_Rotich_Academic_CV.pdf" download>Download CV</a></div>
      </div>
    </section>
    <section><h2>Selected research</h2>
      <h3><a href="/projects/spinel-oxides">Spinel-oxide surfaces, magnetism and oxygen evolution</a></h3><p>My MSc research compares CoMn₂O₄ and CuCo₂O₄, connecting magnetic configurations, exposed surface terminations and adsorption energetics to calculated oxygen-evolution pathways. <a href="/projects/spinel-oxides">Explore the selected findings and figures</a>.</p>
      <h3><a href="/projects/niobium-nitride">Temperature and defects in niobium nitride</a></h3><p>My separate undergraduate project used first-principles calculations, molecular dynamics and equation-of-state fitting to compare the mechanical response of pristine, nitrogen-deficient and thermally relaxed NbN.</p>
    </section>
    <section><h2>Current research exchange</h2><p>At Cantabria I investigate electronic gaps and fractional-charge behaviour in silicon and benzene using SIESTA. I am also developing phonon and dielectric-response workflows for silicon and BaTiO₃.</p><p><a href="/research#cantabria">Current work and research interests</a> · <a href="/projects/silicon">Silicon</a> · <a href="/projects/diamond">Diamond</a> · <a href="/projects/benzene">Benzene</a></p></section>
    <section><h2>Research interests</h2><p>{profile.interests}</p><p>Advanced training in quantum mechanics and many-body theory supports my interest in developing further methods for condensed-matter research.</p><p><a href="/research">Research overview</a> · <a href="/projects">All projects and worked examples</a></p></section>
    <section className="profile-learning-note"><h2>Learning resources</h2><p>I share inputs, scripts and calculation steps for students and researchers. The SIESTA course covers installation, silicon SCF calculations, convergence and relaxation.</p><a href="/learn/siesta">Learn SIESTA with silicon</a></section>
  </ProfileLayout>;
}
