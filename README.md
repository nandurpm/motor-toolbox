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
