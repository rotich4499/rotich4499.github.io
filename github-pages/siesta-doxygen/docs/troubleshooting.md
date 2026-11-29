# Troubleshooting {#troubleshooting}

## CMake cannot find a dependency

Run the system-stack checks in @ref install, then read the end of the configuration log. If you changed compiler or MPI settings, configure in a fresh build directory so CMake does not reuse cached paths.

```bash
tail -n 50 "$HOME/siesta-build/siesta-configure.log"
```

## The build or a test fails

Look for the first compiler or linker error in the build log. For test failures, inspect the captured CTest output for the failing test name and command output.

```bash
grep -niE 'error:|undefined reference|FAILED|fatal error|ld returned' \
  "$HOME/siesta-build/siesta-build.log" | head -80
tail -n 80 "$HOME/siesta-build/siesta-ctest.log"
```

## The shell cannot find SIESTA

Load your Bash configuration and check which executable resolves. With the installation path used in this guide, it should be `$HOME/siesta-install/bin/siesta`.

```bash
source "$HOME/.bashrc"
hash -r
command -v siesta
```

## An example cannot find the pseudopotential

Check that you launched SIESTA from the directory containing the example input and that the downloaded file is named exactly `Si.psml`. Compare its SHA-256 with the value in @ref silicon_examples.

```bash
ls -l Si.psml
sha256sum Si.psml
```
