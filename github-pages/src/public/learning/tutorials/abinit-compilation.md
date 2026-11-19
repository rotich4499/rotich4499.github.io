# Compile ABINIT 10.8.3 on Ubuntu

This guide records Charles Rotich’s working source build on Ubuntu with GCC/GFortran 15 and Ubuntu-provided scientific libraries. The steps include the linker fixes for FFTW, BLAS/LAPACK, and Wannier90.

## Common environment

Use Ubuntu system libraries rather than a private MPI/BLAS/FFTW/NetCDF stack.

```bash
conda deactivate 2>/dev/null || true
unset CMAKE_PREFIX_PATH LD_LIBRARY_PATH LIBRARY_PATH PKG_CONFIG_PATH CPATH
unset MKLROOT MKL_HOME MKL_LIBS MKL_INC ONEAPI_ROOT I_MPI_ROOT
hash -r
```

Install the common packages:

```bash
sudo apt update

sudo apt install -y \
  build-essential gcc g++ gfortran cmake git wget curl pkg-config \
  python3 python3-pip \
  openmpi-bin libopenmpi-dev \
  libopenblas-dev liblapack-dev libscalapack-openmpi-dev \
  libfftw3-dev \
  libhdf5-openmpi-dev \
  libnetcdf-dev libnetcdff-dev libpnetcdf-dev \
  libxc-dev \
  libxmlf90-dev libpsml-dev libgridxc-dev \
  wannier90 libwannier90-dev \
  libxml2-dev zlib1g-dev
```

Check:

```bash
gcc --version
gfortran --version
mpicc --showme:command
mpifort --showme:command
cmake --version
```

Do not mix Intel MKL/Intel MPI, a private OpenMPI, or Conda libraries into these builds.


## Download official packaged tarball

```bash
mkdir -p "$HOME/src" "$HOME/apps"
cd "$HOME/src"

wget -O abinit-10.8.3.tar.gz \
  https://forge.abinit.org/abinit-10.8.3.tar.gz
```

Verify:

```bash
echo \
"cfad7f1c1bfa90c2fac3dca02f8d4d1c7aaf7d6e0d3bba24c091185d559c503b  abinit-10.8.3.tar.gz" \
| sha256sum -c -
```

Expected:

```text
abinit-10.8.3.tar.gz: OK
```

Extract:

```bash
tar -xzf abinit-10.8.3.tar.gz
cd "$HOME/src/abinit-10.8.3"
```

Use the official packaged tarball. An automatically generated source archive was missing generated files such as `m_cppopts_dumper.F90`.

## Clean environment

```bash
conda deactivate 2>/dev/null || true
unset CMAKE_PREFIX_PATH LD_LIBRARY_PATH LIBRARY_PATH PKG_CONFIG_PATH CPATH
hash -r
```

## Create `myconf.ac9`

```bash
cat > myconf.ac9 <<'EOF'
prefix="${HOME}/apps/abinit-10.8.3"

CC="/usr/bin/mpicc"
CXX="/usr/bin/mpicxx"
FC="/usr/bin/mpifort"

enable_mpi="yes"
enable_mpi_io="yes"
enable_openmp="no"

with_linalg_flavor="netlib+openblas"
LINALG_LIBS="-lopenblas -lscalapack-openmpi"

with_fft_flavor="fftw3"

with_hdf5="/usr"
with_netcdf="/usr"
with_netcdf_fortran="/usr"
with_libxc="/usr"

with_xmlf90="yes"
XMLF90_FCFLAGS="$(pkg-config --cflags xmlf90)"
XMLF90_LIBS="$(pkg-config --libs xmlf90)"

with_libpsml="yes"
LIBPSML_FCFLAGS="$(pkg-config --cflags libpsml)"
LIBPSML_LIBS="$(pkg-config --libs libpsml)"

with_wannier90="yes"
WANNIER90_FCFLAGS="-I/usr/include"
EOF
```

## Wannier90 Ubuntu-library fix

Ubuntu provides:

```text
/usr/include/w90_wannierise.mod
/usr/lib/x86_64-linux-gnu/libwannier.a
```

Confirm API symbols:

```bash
nm -A /usr/lib/x86_64-linux-gnu/libwannier.a | \
  grep -Ei 'wannier_setup|wannier_run' | head -20
```

Expected:

```text
wannier_run_
wannier_setup_
```

Use `-lwannier`, not `-lwannier90`.

## Configure

```bash
make distclean 2>/dev/null || true
rm -f config.log config.status

FC_LIBS_EXTRA="-lfftw3f -llapack -lblas" \
WANNIER90_FCFLAGS="-I/usr/include" \
WANNIER90_LDFLAGS="-L/usr/lib/x86_64-linux-gnu" \
WANNIER90_LIBS="-lwannier" \
./configure --with-config-file="myconf.ac9"
```

Verify:

```bash
grep -E \
'FC_LIBS_EXTRA=|sd_fftw3_(libs|ok)|sd_wannier90_(libs|ok)|LINALG_LIBS=' \
config.log
```

Working result:

```text
FC_LIBS_EXTRA='-lfftw3f -llapack -lblas'
LINALG_LIBS='-lopenblas -lscalapack-openmpi'
sd_fftw3_libs='-lfftw3'
sd_fftw3_ok='yes'
sd_wannier90_libs='-lwannier'
sd_wannier90_ok='yes'
```

Also:

```bash
grep -E '^(FC_LIBS|FFTW3_LIBS|LINALG_LIBS)[[:space:]]*=' \
  src/98_main/Makefile | head -20
```

`FC_LIBS` must contain:

```text
-lfftw3f -llapack -lblas
```

## Build

```bash
make -j"$(nproc)" 2>&1 | tee build.log
```

The extra libraries fix:

```text
undefined reference to symbol 'sfftw_plan_many_dft_'
liblapack.so.3: error adding symbols: DSO missing from command line
```

## Install

```bash
make install
```

Executables go to:

```text
$HOME/apps/abinit-10.8.3/bin
```

## PATH

Add once:

```bash
# ABINIT 10.8.3
export ABINIT_HOME="$HOME/apps/abinit-10.8.3"
export PATH="$ABINIT_HOME/bin:$PATH"
```

Reload:

```bash
source "$HOME/.bashrc"
hash -r
```

Check:

```bash
which abinit
type -a abinit
```

Remove obsolete PATH entries if an old `$HOME/hpc/abinit/bin/abinit` also appears.

## Test and run

```bash
mpirun -np 1 abinit --version
```

Expected:

```text
10.8.3
```

Build information:

```bash
mpirun -np 1 abinit -b
```

The successful build contained:
- MPI / MPI-IO
- FFTW3
- OpenBLAS
- ScaLAPACK
- HDF5 / HDF5-MPI
- NetCDF / NetCDF-Fortran
- LibXC
- libPSML
- XMLF90
- Wannier90

Production run:

```bash
mpirun -np 4 abinit run.abi > run.log
```
