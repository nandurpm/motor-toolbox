# Src

## Purpose

Contains the production implementation of Motor Toolbox: command handling, domain rules, storage, reports, and local serving as applicable.

## Contents

- `calculators.mjs` — Defines Motor Toolbox's calculator catalog, input validation, formulas, and formatted results.
- `cli.mjs` — Implements Motor Toolbox's command-line interface and coordinates validation, persistence, report generation, and local serving.
- `render.mjs` — Generates and serves Motor Toolbox's demonstration report through a deployment-friendly HTTP host.
- `report.mjs` — Builds Motor Toolbox's self-contained report artifacts and browser-side interactions from validated data.

## Responsibilities

Production behavior belongs here. Generated reports, user data, and repository documentation should remain outside this folder.

## Important Notes

- This folder is part of **Motor Toolbox** and should be kept consistent with the commands and architecture documented in the root README.
- Paths and file roles listed above reflect the current repository implementation.

