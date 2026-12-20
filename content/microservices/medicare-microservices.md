---
title: Medicare Microservices
summary: Containerized clinical/patient/admin services with Kafka DLQ, Patroni HA Postgres, Redis rate limiting, and K8s Watcher.
section: Microservices
order: 17
sketch: /pages/page-14.png
---

## Key points

- Serves three portals (**Worker (Clinical)**, **Patient (Portal)**, **Admin (Portal)**) across loosely coupled, containerized microservices (`Admin Service`, `Worker/Doctor Service`, `Clinical Service`, `Patient Service`).
- Multithreaded **Kafka message queue** handles ingestion and forwarding with an inbuilt **Dead Letter Queue (DLQ)** for bad messages.
- Each service owns its database (`PS db`, `CS db`, `AS db`) managed by **Patroni** with a **Primary** and **Replicas** (leader-follower).
- **API Gateway** enforces **Redis-backed Rate Limiting** and a **Dynamic IP Blocklist**.

## Details

### Messaging, Resilience, and Databases

- **Messaging**: Multithreaded **Kafka message queue** handles ingestion and forwarding, with an inbuilt **Dead Letter Queue (DLQ)** to separate bad messages.
- **Resilience & Caching**: Every service (especially Admin, Clinical, and Patient) uses **Circuit Breakers**; Redis caching is **not implemented** for patient DB access.
- **Databases (Patroni)**: Each service has its own database (`PS db`, `CS db`, `AS db`) managed by **Patroni** with a **Primary** (write & read access) and **Replicas** (leader-follower).

### API Gateway, Kubernetes, and Watcher

- **API Gateway**: Enforces **Redis-backed Rate Limiting** (keyed by client IP for unauthenticated endpoints) and a **Dynamic IP Blocklist** (offending IPs stored in Redis with TTL; repetitive errors lead to permanent blacklisting).
- **Kubernetes & Watcher**: Dockerized containers run as multiple pods (`P1, P2, P3`) behind the `K8s API-G` load balancer, with **Grafana** visualization/tracking. Clinical and Admin sides require cross-verification before restart. Non-restart actions include `Delete → Patch (New) [Restart]` and `Get + Post` (fetch JSON/XML and post duplicate with new name).
