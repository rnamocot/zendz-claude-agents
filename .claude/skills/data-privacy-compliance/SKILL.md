---
name: data-privacy-compliance
description: Data privacy and compliance engineering: GDPR, CCPA, Philippine Data Privacy Act, personal data (PII) handling, consent, data retention, user data export and deletion, encryption, vendor (sub-processor) lists and SOC 2 readiness. Use when an app stores personal data, serves EU/US/PH users, sells to businesses, or adds analytics, tracking or AI processing of user data.
---

# Data Privacy and Compliance

Not legal advice: flag items that need a lawyer or DPO. Build the engineering foundations so compliance is possible.

## Know your data
- Keep a **data inventory** (`docs/data-inventory.md`): each personal field, where it is stored, why it is collected (purpose), legal basis, retention, who can access it, which vendors receive it.
- Collect the minimum. Do not store what you do not need (full card numbers, government IDs, precise location) unless required.
- Classify: public, internal, confidential (PII), restricted (passwords, payment, health, IDs).

## Protect it
- Encryption in transit (TLS) everywhere and at rest (managed DB/storage encryption). Field-level encryption for restricted data.
- Access by least privilege; production data access is logged and time-limited.
- No personal data in logs, analytics events, error reports, URLs or AI prompts unless needed and disclosed. Scrub with Sentry `beforeSend` and logger redaction.
- Non-production environments use synthetic or anonymized data, never raw production copies.

## User rights (build these as features)
- **Export**: user (or org admin) downloads their data as JSON/CSV via a background job and expiring link.
- **Delete**: account deletion flow that removes or anonymizes personal data across DB, storage, search index, cache, analytics and email tools; queued, logged, confirmed by email. Keep only what law requires (invoices).
- **Correct** and **access**: profile editing, data visible in settings.
- **Consent**: granular, recorded (who, what, when, version), withdrawable as easily as given. Marketing email opt-in separate from terms.

## Retention
Define and automate: for example logs 30 days, audit logs 1 year, deleted accounts purged after 30 days, inactive trial data after 12 months. Scheduled job enforces it.

## Transparency
Privacy policy matching the real data inventory, cookie policy and consent banner if using non-essential cookies, public sub-processor list, DPA (data processing agreement) template for business customers, breach notification process (GDPR: 72 hours to authority; PH NPC: 72 hours).

## Regional notes
- **GDPR (EU/UK)**: lawful basis per purpose, DPO when required, international transfer safeguards (SCCs), data residency option for large customers.
- **CCPA/CPRA (California)**: "Do not sell or share" link if applicable, opt-out of targeted ads.
- **Philippines Data Privacy Act (RA 10173)**: NPC registration when thresholds apply, DPO appointment, privacy notice, breach reporting.

## SOC 2 / ISO 27001 readiness (B2B)
Access reviews, MFA everywhere, audit logs, change management (PR reviews, CI), backups and restore tests, incident response plan, vendor reviews, security training. Tools: Vanta, Drata, Secureframe.
