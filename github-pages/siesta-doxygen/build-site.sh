#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"

doxygen Doxyfile
mkdir -p build/html/examples
cp -R examples/. build/html/examples/
