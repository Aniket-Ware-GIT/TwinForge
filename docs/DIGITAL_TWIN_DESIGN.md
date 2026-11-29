# Digital twin design

1. Physical entity: simulated machines, buffers, products and stages.
2. Data acquisition: each machine samples telemetry each simulated second unless its sensor fault is active.
3. Virtual entity: telemetry history is separate from physical values; readings use the latest sample. Scene identity/status comes from the twin store.
4. Application services: dashboard, heuristic maintenance, quality metrics, controls, experiments and CSV export.

Displayed telemetry age is simulation-time age. Variable delay, packet loss and adjustable sampling are not modeled. There is no real factory connection.
