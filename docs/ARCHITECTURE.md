# Architecture

The independent TypeScript engine advances in fixed 0.25-second steps, updating WIP, routing, equipment condition and metrics. Virtual sensors emit timestamped samples at one simulated-second intervals. Zustand connects the dashboard, telemetry and engine command interface.

```mermaid
flowchart TB
 UI[Dashboard and charts] -->|commands| ENG[Simulation engine]
 EXP[Experiment runner] --> ENG
 ENG --> SENS[Virtual sensors]
 SENS -->|telemetry| TWIN[Digital twin state]
 TWIN --> VIEW[Factory view and readings]
 VIEW --> UI
```

The browser is simulation-only; no PLC or device transport exists. The command function models application-to-physical control.
