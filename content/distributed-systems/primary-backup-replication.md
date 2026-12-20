---
title: Primary-Backup Replication
summary: Virtual-machine-level state replication using a Primary, Backup, Disk server, and the Output Rule to prevent split-brain.
section: Distributed Systems
order: 4
sketch: /pages/page-03.png
---

## Key points

- **Primary-Backup Replication** replicates state at the virtual machine level, where communication between machines and clients is tracked via logging data.
- **Failover**: If the Primary stops sending inputs to the Backup for a certain time, the Backup goes live and all packets reach the Backup instead of the Primary.
- **Premature Failover / Split-Brain**: If the Backup responds to a client while the Primary is still running or crashes mid-operation, the Backup overtakes ahead of the Primary, producing improper values.
- **Output Rule**: Unless the Backup acknowledges receiving the input from the Primary, no output is released to the client.

## Details

### Architecture

- **Primary** (`App`, `OS`, `Virtual Machine Monitor`) and **Backup** (`App`, `OS`, `Virtual Machine Monitor`) are connected over a **LAN** alongside a **Disk server** and clients `C1`, `C2`.
- The Primary sends **copies / packets** to the Backup and returns responses to clients.
- **Failover**: *"If Primary stops sending inputs to the Backup for a certain time, the Backup GOES LIVE and all the packets now reach Backup instead of Primary."*

### Premature Failover / Split-Brain Problem

If the Primary is still running (or crashes mid-operation after incrementing a counter from `10` to `11`) and the Backup also increments to `11` and responds to the client, the Backup **overtakes ahead of Primary**, resulting in improper values.

### Resolution — The Output Rule

Between **Primary** (`11`) and **Backup** (`11`), the Backup sends an **Acknowledge** for every input `u` before output `c` is released to the client.

> **Output Rule**: *"Unless Backup acknowledges that it received the input from the Primary, no value is stored. Hence if ever Primary crashes, backup is still safe and works accordingly."*

Generally, increment counters stop clients from incrementing values inconsistently from Primary/Backup.

## Interview trap

Acking only after the Backup receives the log entry (the Output Rule) prevents the Primary from exposing an externally visible side effect that the Backup has not yet recorded.
