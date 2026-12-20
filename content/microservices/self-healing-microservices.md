---
title: Self-Healing Microservices
summary: Six-layer observability and automated Kubernetes recovery pipeline using Prometheus, ML anomaly detection, and a Watcher.
section: Microservices
order: 18
sketch: /pages/page-16.png
---

## Key points

- Integrates observability, anomaly detection, and automated Kubernetes recovery across **six layers**.
- **Observability & Recovery**: `Prometheus` feeds `ML Anomaly Detection` and `Recovery mechanisms`.
- The **Watcher** fetches logs, checks cross-service latencies against thresholds, and detects anomalies.
- If solvable, the Watcher reboots/deletes the pod or scales up pods (Kubernetes spins up a replacement); if not solvable, it sends **Alerts**.

## Details

### Six Architectural Layers

1. **Client & Dashboard Layer**: `Web/Mobile (Patient/Staff)` + `Obs (Dash) Metrics`.
2. **Routing Layer**: `API Gateway / ELB (Load)` routes requests to services.
3. **Microservices Layer**: `Serv 1` through `Serv 5` emit messaging and events.
4. **Data & Messaging Layer**: `Database (PostgreSQL)`, `Apache Kafka`, `Redis Cache (Lua script)` for messages, queues, and comms.
5. **Observability & Recovery Layer**: `Observability (Prometheus)` → `ML Anomaly Detection` → `Recovery mechanisms`.
6. **Infrastructure & Watcher Layer**: `Kubernetes Control Plane API` and `Chaos Engineering`.

### Watcher Decision Flow

The **Watcher** fetches logs, determines latency thresholds, checks cross-service latencies, and detects anomalies:

- **If solvable**: Reboots / deletes the pod or scales up pods (once deleted, Kubernetes spins up a new pod).
- **If not solvable**: Sends **Alerts**.
