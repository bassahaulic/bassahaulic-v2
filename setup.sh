#!/bin/bash

# Bassahaulic Productions Setup Script
# Usage: ./setup.sh

echo "Initializing Bassahaulic Project..."

# 1. Scaffolding
npm create astro@latest . -- --template minimal --install --no-git --typescript strict --skip-houston

# 2. Integrations
npx astro add react tailwind cloudflare -y

# 3. Directories
mkdir -p src/layouts src/components/calculators src/pages/tools src/content/articles

echo "Setup complete. Please populate the files as defined in the architectural plan."
