import type { Metadata } from "next";
import { ProfileLayout } from "@/components/profile-layout";
import { EvidenceTable } from "@/components/research-evidence";
import results from "@/public/research/spinel-oxides/results.json";

export const metadata: Metadata = {
  title: "Spinel oxides: surfaces, magnetism and OER | Charles Rotich",
  description: "Charles Rotich's MSc research on CoMn2O4 and CuCo2O4: magnetic configurations, surface and adsorption models, and selected theoretical OER findings from the thesis."
};

export default function SpinelOxides() {
  return <ProfileLayout active="/projects">
    <p><a href="/projects">← All projects</a></p>
    <h1>Spinel oxides: surfaces, magnetism and oxygen evolution</h1>
    <p className="profile-status">MSc research · The Technical University of Kenya · Selected calculations completed; degree in progress</p>
    <p>My MSc research investigates CoMn₂O₄ (CMO) and CuCo₂O₄ (CCO) for photocatalytic water-splitting applications. I examine how magnetic configurations and the exposed surface affect adsorption and the thermodynamics of the oxygen evolution reaction (OER), the water-oxidation part of water splitting.</p>
    <p><strong>Selected finding:</strong> among the screened GGA-PBE models, Co–O-terminated CCO (100) has the lowest theoretical OER overpotential. The full reaction sequence and the exposed termination matter when comparing the surfaces.</p>
    <h2>My contribution and calculation workflow</h2>
    <ol>
      <li><strong>Compare bulk magnetic configurations.</strong> Optimise structures and compare ferromagnetic, ferrimagnetic and antiferromagnetic models to choose reference configurations.</li>
      <li><strong>Build and converge surface models.</strong> Screen low-index terminations and test slab thickness. The production calculations used six-layer CCO and ten-layer CMO slabs.</li>
      <li><strong>Screen adsorption sites.</strong> Evaluate O*, OH* and OOH* intermediates on the selected terminations.</li>
      <li><strong>Construct reaction free-energy pathways.</strong> Use the computational hydrogen electrode (CHE) model at pH 0 and 14 to identify potential-determining steps and compare theoretical overpotentials.</li>
    </ol>
    <p>The work uses first-principles calculations with VASP and Quantum ESPRESSO, with Linux/HPC workflows for modelling and analysis. The selected OER results below use spin-polarised GGA-PBE.</p>
    <h2>Selected OER results</h2>
    <EvidenceTable label="Theoretical OER descriptors"><table className="profile-table">
      <caption>My thesis, Table 5.11 (printed p. 73). Theoretical overpotentials within the stated CHE treatment are unchanged between pH 0 and 14.</caption>
      <thead><tr><th scope="col">Material and surface</th><th scope="col">Overpotential (V)</th><th scope="col">Potential-determining step</th></tr></thead>
      <tbody>{results.surfaces.map(row => <tr key={row.label}><th scope="row">{row.label}</th><td>{row.overpotential_V}</td><td>{row.potential_determining_step}</td></tr>)}</tbody>
    </table></EvidenceTable>
    <figure className="profile-research-figure"><a href="/research/spinel-oxides/overpotential-comparison.png" target="_blank" rel="noreferrer"><img src="/research/spinel-oxides/overpotential-comparison.png" alt="Calculated CHE overpotentials: 0.391 V for Co-O-terminated CCO, 0.79 V for Cu-terminated CCO and 1.02 V for Co-terminated CMO." width={1680} height={720} loading="lazy" decoding="async" /></a><figcaption>Comparison plotted from the thesis descriptors. These are theoretical thermodynamic values for the three screened surface models.<span className="profile-figure-source"><a href="/research/spinel-oxides/overpotential-comparison.png" target="_blank" rel="noreferrer">Open full-size figure</a> · <a href="/research/spinel-oxides/results.json">Result table and source details (JSON)</a></span></figcaption></figure>
    <h2>Magnetic reference configurations</h2>
    <p>CMO favours ferrimagnetic ordering among the configurations tested: its FM model is 2.5585 eV per simulation cell higher in energy. In CCO, the FM and ferrimagnetic energies differ by only 0.000004 eV per simulation cell. That very small numerical difference does not establish a physically resolved preference between those CCO states.</p>
    <p className="profile-small-note">Source: thesis Table 5.1, printed p. 49.</p>
    <h2>Original free-energy diagrams</h2>
    <p>For Co–O-terminated CCO, OOH* formation is the largest uphill step. The pH correction shifts the SHE-referenced onset and equilibrium potentials together, leaving the theoretical overpotential at 0.391 V in this CHE treatment.</p>
    <figure className="profile-research-figure"><a href="/research/spinel-oxides/cco-co-o-ph0.png" target="_blank" rel="noreferrer"><img src="/research/spinel-oxides/cco-co-o-ph0.png" alt="Original thesis free-energy diagram for Co-O-terminated CCO at pH 0, showing OOH formation as the potential-determining step." width={1958} height={1328} loading="lazy" decoding="async" /></a><figcaption>Co–O-terminated CCO at pH 0: original Figure 5.15 from my thesis, printed p. 69. The figure labels round the 0.391 V overpotential to 0.39 V.<span className="profile-figure-source"><a href="/research/spinel-oxides/cco-co-o-ph0.png" target="_blank" rel="noreferrer">Open full-size figure</a></span></figcaption></figure>
    <details className="profile-evidence-details"><summary>Compare the pH 14 free-energy diagram</summary><figure className="profile-research-figure"><a href="/research/spinel-oxides/cco-co-o-ph14.png" target="_blank" rel="noreferrer"><img src="/research/spinel-oxides/cco-co-o-ph14.png" alt="Original Co-O-terminated CCO free-energy diagram at pH 14; the onset potential shifts while the CHE overpotential remains about 0.39 V." width={1958} height={1328} loading="lazy" decoding="async" /></a><figcaption>Original Figure 5.15, pH 14 panel. The SHE-referenced onset potential is 0.793 V; the theoretical overpotential remains 0.391 V.<span className="profile-figure-source"><a href="/research/spinel-oxides/cco-co-o-ph14.png" target="_blank" rel="noreferrer">Open full-size figure</a></span></figcaption></figure></details>
    <h2>Interpretation and limits</h2>
    <p>The results connect surface termination with the complete sequence of intermediate free energies. A low screened surface energy alone does not guarantee a low OER overpotential.</p>
    <p>This comparison uses the stated GGA-PBE/CHE models. The values are thermodynamic descriptors, not measured catalytic activity or calculated activation barriers. The thesis identifies Hubbard-U sensitivity, solvation, free-energy corrections and experimental comparison as directions for further assessment.</p>
    <h2 id="sources">Sources and related work</h2>
    <p>Charles Kipchumba Rotich, <em>First-Principles Investigation of CoMn₂O₄ and CuCo₂O₄ Spinel Oxides for Photocatalytic Water Splitting</em>, MSc thesis, September 2026. Selected sources: Tables 5.1 and 5.11, Figure 5.15 and summary Table 6.1 (printed pp. 49, 73, 69 and 79).</p>
    <p><a href="/research#cantabria">Current research at Cantabria</a> · <a href="/projects/niobium-nitride">Separate undergraduate NbN project</a> · <a href="/cv">Research CV</a></p>
  </ProfileLayout>;
}
