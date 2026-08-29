# Motor Toolbox

**Motor Toolbox** is a portable, configuration-driven educational calculator suite for common AC motor and three-phase relationships. Each calculator provides units, formula, validation, result, worked example, explanation, and assumptions.

> **Engineering boundary:** These are simplified relationships, not universal machine models. Confirm the motor type, connection, loading, measurement basis, mechanical operating point, thermal limits, applicable standards, and safety controls before using a value in design or operation.

| Calculator | Formula or result |
|---|---|
| Synchronous speed | `Nₛ = 120f / P` |
| Slip | `s = (Nₛ − Nᵣ) / Nₛ × 100%` |
| Rotor speed | `Nᵣ = Nₛ(1 − s/100)` |
| Frequency and poles | Rearrangements of the synchronous-speed relationship |
| Mechanical power | `Pₘ = 2πNT / 60` |
| Torque | `T = 9550P(kW) / N` |
| Efficiency | `η = Pout / Pin × 100%` |
| Three-phase power | `P = √3 VₗIₗPF` for balanced systems |

## Local Linux and Windows use

Install **Node.js 22+** and pnpm. This is a portable local application, not a hosted service or native installer, and has no public website URL.

| Task | Linux / macOS shell | Windows PowerShell or Command Prompt |
|---|---|---|
| List calculator keys | `./run-local.sh list` | `run-local.cmd list` |
| Calculate synchronous speed | `./run-local.sh calculate synchronousSpeed --frequency 50 --poles 4` | `run-local.cmd calculate synchronousSpeed --frequency 50 --poles 4` |
| Generate the local suite | `./run-local.sh demo --out reports/demo` | `run-local.cmd demo --out reports\demo` |
| Serve on a chosen local port | `./run-local.sh serve reports/demo --port=4067` | `run-local.cmd serve reports\demo --port=4067` |

The report server binds only to `127.0.0.1`; open the printed URL on the same computer.

## Validation

```bash
pnpm install
pnpm test
pnpm check
pnpm demo
```

Tests use reference examples for every calculator, exercise invalid conditions, and verify the configuration-driven report contract.

## License

MIT.

## Live Render Demo

A responsive, synthetic/demo report is available at [https://motor-toolbox.onrender.com](https://motor-toolbox.onrender.com). The hosted view is read-only and preserves the repository's documented local-first boundaries.

<!-- render-live-url:https://motor-toolbox.onrender.com -->

<!-- clear-use-guide -->
## Clear use guide

### Install

Use Node.js 22 or newer, clone this repository, and install its dependencies:

```bash
git clone https://github.com/nandurpm/motor-toolbox.git
cd motor-toolbox
pnpm install
```

### Open it locally

Start the local web/report server:

```bash
pnpm start
```

Then open the URL printed by the terminal. The production report hosts use http://localhost:4080 unless a different PORT value is set. To choose another port, use PORT=5050 pnpm start on Linux/macOS or set PORT=5050 && pnpm start in Windows Command Prompt.


### Use the hosted version

**Live URL:** [https://motor-toolbox.onrender.com](https://motor-toolbox.onrender.com)

The hosted version is a browser-friendly report or application view. It runs on Render’s free tier, so the first request after inactivity can take longer while the instance starts.

### Windows and Linux

The same Node.js commands work in Windows PowerShell, Windows Command Prompt, and a Linux terminal. Use the platform-specific port command above only when you need a non-default local port.

### Important scope

This project follows its existing local-first and read-only boundaries. Demo/report content is generated or supplied through the documented local workflow; a hosted page does not provide hidden access to your device, private files, hardware, accounts, or network.

## Project structure

| Path | Responsibility |
|---|---|
| [`notes/`](notes/README.md) | Contains design verification notes and screenshots that support maintainers but are not loaded by the application at runtime. |
| [`src/`](src/README.md) | Contains the production implementation of Motor Toolbox: command handling, domain rules, storage, reports, and local serving as applicable. |
| [`tests/`](tests/README.md) | Contains automated regression tests for Motor Toolbox's public behavior and important safety constraints. |

Important root files include `package.json` for supported commands, `run-local.sh` and `run-local.cmd` where present for platform launchers, and this README as the primary developer entry point.

## Documentation map

- [`notes/README.md`](notes/README.md) — Contains design verification notes and screenshots that support maintainers but are not loaded by the application at runtime.
- [`src/README.md`](src/README.md) — Contains the production implementation of Motor Toolbox: command handling, domain rules, storage, reports, and local serving as applicable.
- [`tests/README.md`](tests/README.md) — Contains automated regression tests for Motor Toolbox's public behavior and important safety constraints.

