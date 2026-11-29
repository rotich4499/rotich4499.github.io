# Silicon examples {#silicon_examples}

These examples use a two-atom diamond silicon primitive cell, the PBEsol functional, a DZP basis, a 200 Ry mesh cutoff, and a 10 × 10 × 10 k-point grid. Complete @ref install first.

The sample logs identify the executable as SIESTA development build `e486d1206`. Use the reported convergence, energies, forces, and stress as reference values when running the examples with SIESTA 5.4.2.

- @ref si_pseudopotential
- @ref si_scf
- @ref si_relax

## Get the pseudopotential {#si_pseudopotential}

Download the silicon **PBEsol, scalar-relativistic norm-conserving, stringent, PSML** pseudopotential from [PseudoDojo](https://www.pseudo-dojo.org/). Save it as `Si.psml` next to each input file. The bundled inputs expect this filename. The SHA-256 of the file used for the sample output is:

```text
fa0e9fa6ca7a97ab07879cd1bc8d858ebb32a90f262535b578d14d4d515bdc95
```

## Fixed-cell SCF {#si_scf}

Download the [SCF input](examples/si-scf/si_scf.fdf) and [sample SCF output](examples/si-scf/si_scf.out). In a fresh directory containing `si_scf.fdf` and `Si.psml`, run:

```bash
mpirun -np 4 siesta < si_scf.fdf > si_scf.out 2>&1
grep -E 'SCF cycle converged|siesta: +Total =|Job completed' si_scf.out
```

The sample converged in 18 SCF iterations and reported a total energy of **−230.042602 eV** per primitive cell. Use fewer MPI ranks if your machine has fewer than four available slots.

## Geometry and cell relaxation {#si_relax}

Download the [relaxation input](examples/si-relax/si_relax.fdf) and [sample relaxation output](examples/si-relax/si_relax.out). Run the calculation in its own fresh directory with `Si.psml`. Both examples use the system label `Si`, so separate directories keep their restart and output files independent.

```bash
mpirun -np 4 siesta < si_relax.fdf > si_relax.out 2>&1
grep -E 'Atomic forces|constrained|Stress tensor Voigt|Job completed' si_relax.out
```

Check the final constrained maximum force against **0.01 eV/Å** and the stress against **0.1 GPa** (1 kbar), the tolerances in the input. The sample reported **0.000011 eV/Å** for the constrained maximum force and **0.26 kbar** for each diagonal stress component. The initial cell was already close to equilibrium.
