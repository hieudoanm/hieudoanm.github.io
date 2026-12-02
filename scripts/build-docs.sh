#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LANDING_DIR="$ROOT_DIR/packages/landing"
DOCS_DIR="$ROOT_DIR/docs"

build_landing() {
    local app_dir="$LANDING_DIR"
    local out_dir="$app_dir/out"

    if [[ ! -f "$app_dir/package.json" ]] || [[ ! -f "$app_dir/next.config.ts" ]]; then
        echo "Skipping landing: not a Next.js app."
        return
    fi

    if [[ ! -d "$out_dir" ]]; then
        echo "No build output found at $out_dir"
        echo "Running 'pnpm run build' in $app_dir..."
        (
            cd "$app_dir"
            pnpm run build
        )
    fi

    echo "Copying $out_dir -> $DOCS_DIR"
    mkdir -p "$DOCS_DIR"
    rm -rf "$DOCS_DIR"
    cp -R "$out_dir" "$DOCS_DIR"
    touch "$DOCS_DIR/.nojekyll"
}

copy_data_public() {
    local src_dir="$ROOT_DIR/packages/data/uob/research-project/projects/public"
    local dest_dir="$DOCS_DIR/uob/research-projects"

    if [[ ! -f "$src_dir/index.html" ]]; then
        echo "Skipping UOB research projects: $src_dir/index.html not found."
        echo "Run 'make' in packages/data/uob/research-project/projects first."
        return
    fi

    echo "Copying $src_dir -> $dest_dir"
    rm -rf "$dest_dir"
    mkdir -p "$dest_dir"
    cp -R "$src_dir"/. "$dest_dir"
    touch "$dest_dir/.nojekyll"
}

require() {
    command -v "$1" >/dev/null 2>&1 || {
        echo "Error: $1 is not installed." >&2
        exit 1
    }
}

require pnpm

build_landing

copy_data_public

echo "Done."

if [[ "${CI:-}" == "" ]]; then
    pnpm turbo run build --graph=images/svg/graph.svg
fi
