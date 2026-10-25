import type { Metadata } from "next";
import { ProfileLayout } from "@/components/profile-layout";
import profile from "@/lib/profile.json";

export const metadata: Metadata = { title: "About | Charles Rotich", description: "Charles Kipchumba Rotich's background in computational materials physics, atomistic simulation, research computing and materials testing." };

export default function About() {
  return <ProfileLayout active="/about"><h1>About</h1>
    <p>I am {profile.name}, a Kenyan computational physicist working in materials and condensed-matter physics. I am pursuing an MSc in Physics at The Technical University of Kenya, registered in 2023, and currently undertaking an Erasmus+ research exchange at the University of Cantabria in Santander, Spain.</p>
    <p>My research connects electronic structure, magnetic configurations, surface reactions and atomistic dynamics. I use density functional theory, molecular dynamics and Python/Linux workflows to build models, assess convergence and interpret calculated properties.</p>
    <h2>Research background</h2>
    <p>My <a href="/projects/spinel-oxides">MSc project</a> investigates CoMn₂O₄ and CuCo₂O₄, with selected calculations of magnetic order, surface stability, adsorption and oxygen-evolution free energies. At Cantabria I study electronic gaps in silicon and benzene and develop phonon and dielectric-response workflows.</p>
    <p>I graduated from The Technical University of Kenya in 2022 with a Bachelor of Technology in Technical and Applied Physics and First Class Honours. My separate <a href="/projects/niobium-nitride">undergraduate project</a> studied temperature and nitrogen-vacancy effects on the mechanical properties of NbN.</p>
    <h2>Research and technical experience</h2>
    <p>I served as a Graduate Research Assistant at TUK from July 2025 to August 2026. My experience also includes research-cloud workflows at KENET and computational materials modelling with the TUK Material Modelling Team, both from April 2023 to July 2025, and materials testing at the Materials Testing and Research Division from January to May 2022.</p>
    <h2>Scientific training</h2>
    <p>I participated in APhRICA advanced physics training at the University of Rwanda / ICTP-EAIFR across two years, including detailed quantum-mechanics and many-body-theory coursework taught by Professor Andrea Marini. Other training includes the ICTP Physics Without Frontiers DFT workshop in Nairobi, the CUEA DFT School, and Data Science Africa at Dedan Kimathi University of Technology in Nyeri.</p>
    <h2>Sharing the workflow</h2><p>I develop <a href="/learn/siesta">step-by-step learning resources</a> so students and researchers can inspect inputs, understand numerical choices and follow the calculations. My <a href="/cv">CV</a> collects the research, experience and training record, with links to the project material.</p>
  </ProfileLayout>;
}
