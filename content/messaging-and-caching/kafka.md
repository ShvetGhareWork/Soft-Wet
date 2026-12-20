---
title: Kafka
summary: Queues vs Streams, Continue Watching offset tracking with Redis/CDN, and Kafka cluster metadata (ZooKeeper vs KRaft).
section: Messaging and Caching
order: 10
sketch: /pages/page-06.png
---

## Key points

- **Postgres** achieves high throughput compared to MySQL by allowing concurrent writes on the DB without full DB locks, while data locking prevents data manipulation or corruption.
- **Queues (RabbitMQ)** delete tasks once completed (no analytics/replay); **Streams (Kafka)** store events without modification for **multi-user read** and **replay older records**.
- A **Kafka Cluster** connects a **Producer** to **Kafka Brokers** (`Topics` and `Partitions`), consumed by **Consumer Groups**.
- **KRaft (Kafka Raft)** replaces external **ZooKeeper** with internal **Quorum Controllers** and a **Metadata Topic**.

## Details

### Queues (RabbitMQ) vs. Streams (Kafka)

- **Queue (RabbitMQ)**: Once a task (`Task A`, `Task B`, `Task C`) is done, it is **gone forever** with no record of it.
  - *Hotel Analogy*: Waiter gets order → gives ticket to chef → chef prepares food → gives food to waiter → **throws ticket into the dustbin** (no record of the ticket remains).
  - *Use Case*: Image processing (e.g., **I love PDF**), where data is not stored once work is done. Because queues do not retain messages, they cannot be used where analytics is required.
- **Stream (Kafka)**: Events (`TA → TB → TC`) are registered and **stored** without modification rather than disappearing. Multiple teams (`Team 1` at `TA`, `Team 2` at `TC`) can read data at the same time from multiple positions.
  - *Use Case*: Ticket sales analytics.
  - *Why Stream over Queue*: **Multi-user read** and **Replay older records**.

### "Continue Watching" Stream Architecture

1. A **CDN** delivers heavy downstream video data to the **User** so they can watch movies.
2. Simultaneously, **Kafka** sends small JSON objects upstream every **5–10 seconds** to track the data processed and stores the latest position in **Redis**.
3. If the user terminates the session, the final closest timestamp value remains in **Redis**.
4. Upon reconnection, the system queries **Redis** (scans the user DB) and instructs the **CDN** to start from that latest bookmark/offset, skipping the initial part.

### Kafka Cluster Architecture: ZooKeeper vs. KRaft

A **Kafka Cluster** connects a **Producer** to multiple **Kafka Brokers** (`Broker 1`, `Broker 2`, `Broker 3`), which organize data into **Topics** and **Partitions**, consumed by **Consumer Groups** (`Consumer 1`, `Consumer 2`, `Consumer 3`).

- **ZooKeeper (Legacy)**: Acted like a manager storing **metadata** ("data of the data available"), handling broker registration, leader selection across multiple Kafka brokers/containers, and security roles (read/write).
- **KRaft / Kafka Raft (Replacement)**: ZooKeeper is an external service, whereas **KRaft is internal** to Kafka. Moving metadata management inside Kafka via **Quorum Controllers** makes it faster and higher performance:
  - `Kafka Broker A (Quorum Controller)` ↔ **Metadata Topic** ↔ `Kafka Broker B (Quorum Controller Leader)` → **Periodic Snapshot**.
