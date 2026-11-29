# SIESTA 5.4.2 on Ubuntu 26.04

The documentation lives in `docs/`, and the curated silicon inputs and sample logs live in `examples/`.

Build with Doxygen 1.15.0 from this directory:

```bash
./build-site.sh
python3 -m http.server 8000 --directory build/html
```

Open `http://localhost:8000/` to preview the site. Publish the contents of `build/html/`, including its copied `examples/` directory. The `work/` and `results/` directories hold local simulation data.

## Update the academic website

Run `./build-site.sh`, then replace the generated files in `../src/public/siesta/` with the contents of `build/html/`. From `github-pages/`, run `npm run build` and `npm run check` to update and verify the published root and `docs/` mirror. Commit the source, public assets, generated mirrors, and published-file manifest together.
