---
title: Safe Proxy
summary: Intermediary CLI gatekeeper enforcing cryptographic SSO identity, policy checks, two-person approval, and audit logging.
section: Microservices
order: 19
sketch: /pages/page-17.png
---

## Key points

- A **Safe Proxy** is an intermediary service placed between clients (`User`, `Automation`) and sensitive target systems so clients never interact with the target directly (no direct SSH or root access during normal operations).
- Developers run CLI commands (e.g., `prod-cli service restart <name>`) routed through the proxy.
- **Policy Verification (The Gatekeeper)** checks cryptographic identity (SSO) and policy allowance.
- Enforces a **two-person rule** (`2 person → yes`) and checks for an **active deployment freeze**, while logging every action.

## Details

### Safe Proxy Workflow

1. **CLI Commands**: Developers use a CLI tool (e.g., `prod-cli service restart <name>`) that routes requests through the proxy.
2. **Policy Verification (The Gatekeeper)**:
   - Verifies **who is asking** via cryptographic identity (SSO, etc.).
   - Checks **are they allowed** against a policy file for correct allowance.
3. **Safe or Not?**: Enforces a **two-person rule** (`2 person → yes`) or checks for an **active deployment freeze**.
4. **Benefits**: **Logs every action** via a **Logging Service** and provides **error protection** for `Read`, `Write`, and `Modify` resource operations.
5. **Pipeline**: `tool-proxy-cli` → `Tool Proxy` (with `External approvers` / `Approval Service`) → `beegfs11` → `Bora`.
