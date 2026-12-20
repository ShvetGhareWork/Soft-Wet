---
title: GFS
summary: Google File System separates a central Master coordinator from Linux Chunk Servers for big sequential reads and primary-leased writes.
section: Distributed Systems
order: 3
sketch: /pages/page-03.png
---

## Key points

- **GFS** is **Big, fast, global**, using **Sharding**, **Automatic Backup**, deployed in a **Single data center**, for **Internal use**, and optimized for **Big Sequential access**.
- **Master** acts as the **Central Coordinator** backed by **Log / Checkpoint Reliability** (logs and snapshots saved in storage).
- **Chunk Servers (`CS`)** store actual data blocks as separate files on a Linux filesystem.
- **Reads** can go to any replica; **Writes** require a **Primary** assigned by the Master using **version numbers (VN)**.

## Details

### The Big Storage Cycle and Consistency Challenges

"Big storage is difficult" in large-scale systems, forming a scaling feedback loop:

1. **Low Performance** drives **Sharding / Partitioning** across **Thousands of servers**.
2. Scaling to thousands of servers causes **Constant Faults**.
3. Constant faults require a higher **Replication Factor** to achieve **Tolerance via replication**.
4. Higher replication introduces **Inconsistencies**, which create **High inconsistencies** and loop back to **Low Performance**.

Uncoordinated writes break consistency:

- **Concurrent Write Ambiguity**: Two clients (`C11`, `C12`) write to a single server `S` holding a key-value store (`k | value`), while `C3` and `C4` issue reads (`R x?`). Because `C1` performs `W1` and `C2` performs `W2` simultaneously with no confirmation of which completes first, there is no guarantee about what `C3` and `C4` will read.
- **Bad Replication Design**: Client `C1` sends `W1` to both `S1` and `S2`, while `C2` sends `W2` to both `S1` and `S2` without any ordering mechanism. Packets may arrive in different orders at `S1` and `S2`, leaving servers with different states. *"No order provided. Completely shatters the replication"* → **Consistency Failure**.

### GFS Architecture

- **Clients (`C1`, `C2`)**: Issue application requests.
- **Master**: The **Central Coordinator**, backed by **Log / Checkpoint Reliability** where **Logs & Snapshots are saved in storage**.
- **Chunk Servers (`CS`, `CS`, `CS`)**: **Store actual data blocks** as separate files on a Linux filesystem.

### GFS Read Workflow (Can be read from any replica)

1. Client sends `Filename, offset` → **Master**.
2. **Master** sends back the **chunk handle & list of servers** (client is free to choose any replica).
3. Client **caches the result**.
4. **Client** talks directly to the chosen **Chunk Server**, and the Chunk Server returns the data.

### GFS Write Workflow (Primary needed)

The Master assigns one replica as **Primary** alongside secondaries (`Replica 1`, `R2`, `R3`):

1. **Lease Assignment**: If no Primary is assigned, the Master finds the most up-to-date replica via **version number (VN)**, increments the VN and writes it to disk, and writes the VN to its own disk after assigning (for liability in case of Master/Chunk failure).
2. **Offset Selection**: The **Primary** picks the offset.
3. **Propagation**: All replicas (secondaries) are told to write to that offset.
4. **Acknowledgment**: If **all** replicas respond **yes** → **success** → reported to **client**; **else (No)** → failure reported to **client**.

## Interview trap

In GFS, the Master is never on the data path for reads or writes. It only returns chunk handles and replica locations so clients stream data directly from Chunk Servers.
