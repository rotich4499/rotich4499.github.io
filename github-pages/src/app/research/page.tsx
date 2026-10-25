import type { Metadata } from "next";
import { ProfileLayout } from "@/components/profile-layout";
import profile from "@/lib/profile.json";

export const metadata: Metadata = { title: "Research | Charles Rotich", description: "Computational materials and condensed-matter research: oxide surfaces, magnetism, electronic gaps, atomistic dynamics, and ongoing phonon and dielectric-response workflows." };

export default function Research() {
  return <ProfileLayout active="/research"><h1>Research</h1>
    <p>My research uses first-principles and atomistic simulations to connect local structure with electronic, magnetic, surface and mechanical properties.</p>
    <h2>MSc research: spinel oxides and oxygen evolution</h2>
    <p className="profile-status">The Technical University of Kenya · Selected calculations completed; MSc in progress</p>
    <p>I investigate CoMn₂O₄ and CuCo₂O₄ for photocatalytic water-splitting applications, with a focus on magnetic configurations, surface stability, adsorption and oxygen-evolution reaction (OER) thermodynamics.</p>
    <p>My work includes magnetic-state comparisons, slab construction and thickness convergence, adsorption-site screening, and computational-hydrogen-electrode free-energy analysis at pH 0 and 14. Among the screened GGA-PBE models, Co–O-terminated CuCo₂O₄ (100) gives the lowest theoretical OER overpotential, 0.391 V.</p>
    <p><a href="/projects/spinel-oxides">Read the project, selected results and original thesis figures</a>.</p>
    <h2 id="cantabria">Current research exchange at Cantabria</h2>
    <p className="profile-status">{profile.exchange.title} · {profile.exchange.institution} · {profile.exchange.date}</p>
    <h3>Electronic gaps and fractional charge</h3>
    <p>I use SIESTA to investigate electronic gaps in silicon and benzene, comparing Kohn–Sham eigenvalue gaps with integer and fractional-electron total-energy estimates. These studies motivate questions about charge localisation, delocalisation and the effect of the simulation-cell size.</p>
    <p><a href="/projects/silicon">Silicon: band gaps and cell size</a> · <a href="/projects/diamond">Diamond: electronic structure</a> · <a href="/projects/benzene">Benzene: molecular gaps</a></p>
    <h3>Phonons and dielectric response</h3>
    <p className="profile-status">Workflows in development</p>
    <p>I am developing phonon and dielectric-response workflows for silicon and BaTiO₃. This ongoing work extends my numerical experience toward lattice dynamics and the response of materials to electric fields.</p>
    <h2>Undergraduate research: temperature and vacancy defects in NbN</h2>
    <p className="profile-status">Bachelor of Technology final-year project · September 2021</p>
    <p>I used Quantum ESPRESSO, molecular dynamics and Birch–Murnaghan fitting to compare pristine, nitrogen-deficient and thermally relaxed rock-salt NbN. The project examined how the modelled structures differ in equilibrium properties and bulk modulus.</p>
    <p><a href="/projects/niobium-nitride">Project workflow and reported bulk moduli</a>.</p>
    <h2>Further research interests</h2>
    <h3>Band-gap formation in perovskite oxides</h3>
    <p>I investigate why an oversimplified structural or magnetic description can predict a metal for an insulating perovskite, and how allowing appropriate symmetry breaking changes the electronic states. Band structures and DOS/PDOS help identify the atomic and orbital contributions.</p>
    <p className="profile-small-note">Background reading: Varignon, Bibes and Zunger, <a href="https://doi.org/10.1038/s41467-019-09698-6" target="_blank" rel="noreferrer">Origin of band gaps in 3d perovskite oxides</a>, Nature Communications 10, 1658 (2019).</p>
    <h3>Magnetism, atomistic dynamics and many-body physics</h3>
    <p>My DFT and molecular-dynamics experience motivates further research into magnetic order, defects and thermal or mechanical response. During APhRICA training at the University of Rwanda / ICTP-EAIFR, I completed detailed coursework in quantum mechanics and many-body theory taught by Professor Andrea Marini.</p>
    <h2>Research software and teaching</h2>
    <p>I develop <a href="/projects/aiida-mechanical-workflows">AiiDA workflows for mechanical properties</a> using Quantum ESPRESSO, ASE and Python. The public elastic-constant workflow is an early prototype with numerical validation pending.</p>
    <p>For an introductory workflow with calculation files and reference outputs, visit <a href="/learn/siesta">Learn SIESTA</a>.</p>
  </ProfileLayout>;
}
