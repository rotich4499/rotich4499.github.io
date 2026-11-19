# Compile Quantum ESPRESSO 7.6 on Ubuntu

This guide records Charles Rotich’s working source build on Ubuntu with GCC/GFortran 15, Open MPI, OpenBLAS, and FFTW3. Use a fresh terminal and build directory for the steps below.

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


## Download

```bash
mkdir -p "$HOME/src" "$HOME/apps"
cd "$HOME/src"

wget -O qe-7.6.tar.gz \
  https://github.com/QEF/q-e/archive/refs/tags/qe-7.6.tar.gz

tar -xzf qe-7.6.tar.gz
test ! -e qe-7.6 || { echo 'Choose a fresh source directory.'; exit 1; }
mv q-e-qe-7.6 qe-7.6

cd "$HOME/src/qe-7.6"
```

## Clean environment

```bash
conda deactivate 2>/dev/null || true

unset CMAKE_PREFIX_PATH LD_LIBRARY_PATH LIBRARY_PATH PKG_CONFIG_PATH CPATH
unset MKLROOT MKL_HOME MKL_LIBS MKL_INC ONEAPI_ROOT I_MPI_ROOT
unset C_INCLUDE_PATH CPLUS_INCLUDE_PATH

export OMPI_FC=gfortran

make veryclean 2>/dev/null || true
```

## Configure

The important fix was to force Ubuntu OpenBLAS so configure did not select Intel MKL/DFTI.

```bash
MPIF90=mpifort \
CC=mpicc \
FC=mpifort \
F90=mpifort \
BLAS_LIBS="-lopenblas" \
LAPACK_LIBS="-lopenblas" \
./configure \
  --enable-parallel \
  --with-scalapack=yes \
  --with-libxc=yes
```

Check:

```bash
grep -E 'DFTI|FFTW3|MKL|BLAS_LIBS|LAPACK_LIBS|SCALAPACK' make.inc
```

Required:
- `-D__FFTW3` present
- `-D__DFTI` absent
- no `/opt/intel/mkl`

## Build

```bash
make -j"$(nproc)" all
```

## Install executables

QE's source `bin/` contains relative symlinks, so dereference them:

```bash
mkdir -p "$HOME/apps/qe-7.6/bin"

cp -L "$HOME/src/qe-7.6/bin/"* \
      "$HOME/apps/qe-7.6/bin/"
```

## PATH

Add once to `~/.bashrc`:

```bash
# Quantum ESPRESSO 7.6
export QE_HOME="$HOME/apps/qe-7.6"
export PATH="$QE_HOME/bin:$PATH"
```

Reload:

```bash
source "$HOME/.bashrc"
hash -r
```

## Test and run

```bash
which pw.x

timeout 3s mpirun -np 1 pw.x 2>&1 | grep -m1 "Program PWSCF"
```

Expected version banner:

```text
Program PWSCF v.7.6 starts ...
```

Production run:

```bash
mpirun -np 4 pw.x -in scf.in > scf.out
```

or:

```bash
mpirun -np 4 pw.x < scf.in > scf.out
```

### QE failure fixed

If you see:

```text
Fatal Error: mkl_dfti.f90: No such file or directory
```

clean and remove MKL/oneAPI variables:

```bash
make veryclean
unset MKLROOT MKL_HOME MKL_LIBS MKL_INC
unset ONEAPI_ROOT I_MPI_ROOT
unset CPATH C_INCLUDE_PATH CPLUS_INCLUDE_PATH
unset LIBRARY_PATH LD_LIBRARY_PATH
```

Then repeat the OpenBLAS configure command.
