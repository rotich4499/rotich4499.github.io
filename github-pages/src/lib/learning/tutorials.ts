export const tutorials = [
  {
    slug: "timn2o4-band-structure-dos",
    title: "TiMn₂O₄ band structure, band gap and DOS",
    category: "Electronic structure",
    summary: "Use a fixed 28-atom cell in Quantum ESPRESSO to calculate spin-resolved bands and DOS, extract the gap, and plot the results.",
  },
  {
    slug: "quantum-espresso-compilation",
    title: "Compile Quantum ESPRESSO 7.6 on Ubuntu",
    category: "Software compilation",
    summary: "Build with GCC/GFortran 15, Open MPI, OpenBLAS and FFTW3, then verify the PWscf executable.",
  },
  {
    slug: "abinit-compilation",
    title: "Compile ABINIT 10.8.3 on Ubuntu",
    category: "Software compilation",
    summary: "Build with system libraries and apply the FFTW, LAPACK and Wannier90 linker fixes from my working installation.",
  },
] as const;
