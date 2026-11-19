# TiMn₂O₄ band structure, band gap and DOS with Quantum ESPRESSO

This workflow starts from the supplied relaxed 28-atom cell containing 4 Ti, 8 Mn and 16 O. It uses spin-polarized PBE with the original pseudopotentials and keeps the lattice and all 28 fractional coordinates fixed. Run each step from the same project directory, using the same Quantum ESPRESSO build throughout. The commands assume `pw.x`, `bands.x`, `dos.x` and, for optional orbital projections, `projwfc.x` are on your PATH. On a cluster, use the launcher and resource settings required by your site and run compute jobs through the scheduler.

## 1. Prepare the fixed-geometry input

1. Save the [TiMn₂O₄ example input](/learning/tutorials/timn2o4-relaxed.in) as `relaxed.in` and keep it as a reference. If the file is the original input to a variable-cell relaxation, check the completed relaxation output to confirm that the supplied structure is the one you intend to study. The steps below use the supplied structure as given.
2. Copy it to `scf.in`. Keep the **entire** `ATOMIC_POSITIONS crystal` block in the original order, with every coordinate exactly as supplied. Keep the cell vectors at `6.1482059000`, `6.1482059000`, and `8.5914808100` Å along the three Cartesian axes. The downloadable input already has one pseudopotential entry per line.
3. Put each pseudopotential entry on its own line. Keep the species order shown below because the three `starting_magnetization(i)` values follow this order, which is independent of the order in the coordinates block.

```text
ATOMIC_SPECIES
Mn     54.938045 Mn.pbe-spn-kjpaw_psl.0.3.1.UPF
O      15.9994   O.pbe-n-kjpaw_psl.1.0.0.UPF
Ti     47.867    Ti.pbe-spn-kjpaw_psl.1.0.0.UPF
```

Check that `pseudo_dir` points to the directory containing these three exact files. Keep the original prefix `TiMn204` in every stage. This is a file identifier, while the material formula is TiMn₂O₄.

## 2. Calculate the self-consistent charge density

In `scf.in`, set `calculation = 'scf'` and `outdir = './out_scf/'`. Remove `etot_conv_thr`, `forc_conv_thr`, `tprnfor`, `tstress`, and the `&IONS` and `&CELL` namelists. Keep `verbosity = 'high'` and the original `&SYSTEM` and `&ELECTRONS` settings, including `ibrav=0`, `nat=28`, `ntyp=3`, `nspin=2`, the 65/780 Ry cutoffs, and cold smearing at 0.02 Ry. Keep the original mesh for this first SCF run.

```text
K_POINTS automatic
8 8 6  0 0 0
```

```bash
mkdir -p out_scf
pw.x -in scf.in > scf.out 2>&1
rg 'convergence has been achieved|total magnetization|absolute magnetization|Fermi energy|JOB DONE' scf.out
```

Check for SCF convergence and `JOB DONE`, and inspect the final total and absolute magnetization. Compare the final state with the relaxation output if available. The species-wide starting values seed the SCF calculation and do not establish the magnetic ground state. When interpreting the results, describe the magnetic solution actually obtained. The original 0.02 Ry smearing is about 0.27 eV. For a small or borderline gap, repeat the SCF with smaller smearing and test a denser SCF mesh to check that the magnetic state and band edges are stable.

## 3. Calculate eigenvalues along a band path

Give the bands and DOS calculations separate copies of the converged SCF data. Run these copy commands once after the SCF finishes, with new destination directories. For a subsequent run, start with fresh destinations or deliberately refresh the copies from the SCF you want to use.

```bash
cp -a out_scf out_bands
cp -a out_scf out_dos
cp scf.in bands.in
cp scf.in nscf.in
```

In `bands.in` set `calculation = 'bands'`, `outdir = './out_bands/'` and `startingpot = 'file'` in `&ELECTRONS`. Keep the geometry and the remaining electronic settings. Set `nbnd` in `&SYSTEM` to include enough unoccupied states for your plot. As a starting point, read the SCF output's `number of Kohn-Sham states` and use an integer about 20 larger. Increase it if the computed states do not cover your desired energy window.

Replace the automatic mesh with this example path in the reciprocal basis of the supplied cell. The labels below follow the simple tetragonal reciprocal-cell convention. Before using the path in a thesis, verify the symmetry and labels for the relaxed structure and magnetic state. If a path generator outputs coordinates for a different primitive or standardized cell, transform its reciprocal coordinates into the basis of the supplied cell before using them.

```text
K_POINTS crystal_b
8
0.0  0.0  0.0  24
0.5  0.0  0.0  24
0.5  0.5  0.0  24
0.0  0.0  0.0  24
0.0  0.0  0.5  24
0.5  0.0  0.5  24
0.5  0.5  0.5  24
0.0  0.0  0.5   1
```

The sequence is Γ–X–M–Γ–Z–R–A–Z. The fourth column controls interpolation to the next vertex. Run:

```bash
pw.x -in bands.in > bands.out 2>&1
```

After checking for `JOB DONE` and diagonalization errors, save this as `bands_up.in`:

```text
&BANDS
  prefix = 'TiMn204'
  outdir = './out_bands/'
  filband = 'bands_up.dat'
  spin_component = 1
  lsym = .false.
  no_overlap = .true.
/
```

Make `bands_down.in` from it with `filband = 'bands_down.dat'` and `spin_component = 2`. These settings export the eigenvalues in energy order at each k-point.

```bash
bands.x -in bands_up.in > bands_up.log 2>&1
bands.x -in bands_down.in > bands_down.log 2>&1
```

The files used for plotting are `bands_up.dat.gnu` and `bands_down.dat.gnu`. To get the symmetry tick positions, look for the eight `high-symmetry point` entries in `bands_up.log` and copy the final number on each line in order. These are distances along the plotted path. Check that they match the two spin files.

## 4. Calculate DOS on a dense uniform mesh

In `nscf.in` set `calculation = 'nscf'`, `outdir = './out_dos/'` and `startingpot = 'file'` in `&ELECTRONS`. Use the same `nbnd` as the bands run to start. Set `occupations = 'tetrahedra_opt'` in `&SYSTEM` and remove its `smearing` and `degauss` lines. Replace the mesh with:

```text
K_POINTS automatic
16 16 12  0 0 0
```

Start with this grid, then check the band edges and DOS near the gap with a finer grid, for example `20 20 16  0 0 0`. For these tests reuse the converged SCF density in a fresh copy of the SCF directory.

```bash
pw.x -in nscf.in > nscf.out 2>&1
```

After confirming the NSCF job finished successfully, save this as `dos.in`:

```text
&DOS
  prefix = 'TiMn204'
  outdir = './out_dos/'
  bz_sum = 'tetrahedra_opt'
  fildos = 'TiMn2O4.dos'
  DeltaE = 0.01
/
```

```bash
dos.x -in dos.in > dos.out 2>&1
head -5 TiMn2O4.dos
```

The collinear spin-polarized DOS file contains energy in eV, up DOS, down DOS, and integrated DOS. `DeltaE` sets the spacing of the output energy grid in eV. Use the DOS to confirm the features seen in the eigenvalues and to inspect states near the band edges.

### Optional orbital-resolved DOS

Use `projwfc.x` on the same dense grid. Keep the NSCF wavefunctions available. This example uses Gaussian broadening of 0.005 Ry (about 0.068 eV) for the projections. The broadening can produce tails near the gap, so use the eigenvalues to locate the band edges. Save the following as `pdos.in`:

```text
&PROJWFC
  prefix = 'TiMn204'
  outdir = './out_dos/'
  filpdos = 'TiMn2O4'
  ngauss = 0
  degauss = 0.005
  DeltaE = 0.01
/
```

```bash
projwfc.x -in pdos.in > pdos.out 2>&1
```

Check the headers of the resulting files. For individual atom/orbital files, the two spin-resolved LDOS columns give the orbital channel summed over its components. Sum those columns over the relevant atoms and matching projectors to compare Mn 3d, Ti 3d and O 2p contributions. Confirm the projector identities in `pdos.out`.

## 5. Extract the band gap from the dense-grid eigenvalues

Use `nscf.out` or the saved NSCF eigenvalues and occupation data in `out_dos/TiMn204.save/data-file-schema.xml`. The text output reports energies in eV and groups data by k-point and spin. If reading XML directly, confirm the units and the arrangement of the two spin blocks for your QE version. Record the k-point and spin for each band edge. Use the eigenvalues at the Fermi level as a cross-check when tetrahedron occupations are fractional near a crossing.

- For a gapped solution, identify the filled and empty bands in each spin channel from the occupation data and verify the classification across the mesh. The **VBM** is the highest filled-state energy across both spins and all sampled k-points. The **CBM** is the lowest empty-state energy across both spins and all sampled k-points. Calculate **E_g = CBM − VBM** in eV.
- The fundamental gap is direct if the VBM and CBM share a k-point (including equivalent points) and indirect if they occur at distinct k-points without a shared extremum. Report the edge spin labels separately. To quote the smallest same-spin direct gap, compute the CBM–VBM separation at each k-point within each spin channel and take the minimum.
- If bands cross the Fermi energy on a converged mesh, report the channel as metallic. If only one spin channel crosses while the other has a verified gap at the same Fermi energy, the result is consistent with half-metallicity. For borderline cases, refine the k-grid and verify the result against the SCF smearing and DOS resolution.
- Use the dense-grid result for the gap and the band path to display dispersion. A path can miss the actual VBM or CBM. Report the converged PBE result as a Kohn–Sham gap; an optical gap requires a separate analysis.

## 6. Plot the bands and DOS

The script below uses one energy reference for both plots. For a gapped result, use the dense-grid VBM and label the plot accordingly. For a metal, use the dense-grid Fermi energy reported by QE. Use the same converged SCF dataset for both branches and verify that both plots show the expected alignment. Save the code as `plot_results.py` and run it in the directory containing the output files.

```python
import argparse
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np

parser = argparse.ArgumentParser()
parser.add_argument("reference_ev", type=float)
parser.add_argument("reference_label", choices=["VBM", "Fermi"])
parser.add_argument("--ticks", type=float, nargs=8, required=True)
args = parser.parse_args()

fig, (ax_band, ax_dos) = plt.subplots(
    1, 2, figsize=(9, 5), sharey=True, width_ratios=[3, 1],
    layout="constrained",
)

for file, color, label in [
    ("bands_up.dat.gnu", "tab:blue", "Spin up"),
    ("bands_down.dat.gnu", "tab:orange", "Spin down"),
]:
    blocks = Path(file).read_text().strip().splitlines()
    band = []
    first_band = True
    for line in [*blocks, ""]:
        if line.strip():
            band.append(line)
        elif band:
            x, energy = np.loadtxt(band, ndmin=2).T
            ax_band.plot(x, energy - args.reference_ev, color=color,
                         lw=0.9, label=label if first_band else None)
            first_band = False
            band.clear()

labels = ["Γ", "X", "M", "Γ", "Z", "R", "A", "Z"]
ax_band.set_xticks(args.ticks, labels)
ax_band.set_xlim(args.ticks[0], args.ticks[-1])
ax_band.grid(axis="x", alpha=0.35)
ax_band.set_ylabel(f"Energy relative to {args.reference_label} (eV)")
ax_band.legend(loc="lower left")

energy, up, down = np.loadtxt("TiMn2O4.dos", usecols=(0, 1, 2)).T
ax_dos.plot(up, energy - args.reference_ev, color="tab:blue")
ax_dos.plot(-down, energy - args.reference_ev, color="tab:orange")
ax_dos.axvline(0, color="0.5", lw=0.7)
ax_dos.set_xlabel("DOS (states/eV/cell)")
ax_dos.tick_params(axis="y", labelleft=False)

for axis in (ax_band, ax_dos):
    axis.axhline(0, color="0.4", lw=0.8, ls="--")
ax_band.set_ylim(-4, 4)
fig.savefig("TiMn2O4_bands_DOS.pdf")
fig.savefig("TiMn2O4_bands_DOS.png", dpi=300)
```

Install NumPy and Matplotlib in a Python environment if needed. In the command below, replace the uppercase placeholders with the actual energy and tick distances. Use `Fermi` in place of `VBM` for a metallic result.

```bash
python plot_results.py REFERENCE_EV VBM --ticks T0 T1 T2 T3 T4 T5 T6 T7
```

The plot shows spin-down DOS to the left of zero by convention. Its magnitude remains positive. Adjust `set_ylim(-4, 4)` to show the region supported by the calculated bands. Before reporting the figure, record the QE version, pseudopotentials, magnetic moments, cutoffs, k-point meshes, smearing, DOS integration method, energy reference, and the mesh-converged band edges.

## Quantum ESPRESSO documentation

- [pw.x input reference](https://www.quantum-espresso.org/Doc/INPUT_PW.html)
- [bands.x input reference](https://www.quantum-espresso.org/Doc/INPUT_BANDS.html)
- [dos.x input reference](https://www.quantum-espresso.org/Doc/INPUT_DOS.html)
- [projwfc.x input reference](https://www.quantum-espresso.org/Doc/INPUT_PROJWFC.html)
