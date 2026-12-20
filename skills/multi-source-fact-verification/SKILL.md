---
name: multi-source-fact-verification
description: Verify fast-changing technical facts, AI model specs, service pricing/quotas, and copyright policies using parallel primary-source lookups with mandatory URL citations and check timestamps.
---

# Multi-Source Fact Verification

Eliminate stale assumptions and hallucinated specs whenever answering questions about software releases, cloud quotas, AI model pricing, API limits, or policy updates.

## Verification Protocol

1. **Primary Sources First:** Always prioritize official documentation, vendor pricing pages, release changelogs, official GitHub repositories, or live CLI/API measurements over secondary blog posts or training-data memory.
2. **Parallel Cross-Checking:** When verifying pricing, rate limits, or new model releases, cross-check at least 2 independent official surfaces (e.g., official pricing table + API docs / live status page) to catch recently deprecated tiers.
3. **Mandatory Citation Format:** Every volatile factual claim must include:
   - Exact verified value or status
   - Direct canonical source URL
   - Verification date/timestamp (with timezone)
4. **Explicit Uncertainty Over Guessing:** If a source is unreachable, paywalled, or blocked by WAF/CAPTCHA, report clearly that it could not be verified and stop—never guess numbers, dates, quotas, or undocumented limits.
5. **Measure Locally When Possible:** For local disk space, GPU VRAM, running processes, port health, and CLI versions, run the real read-only probe command instead of relying on earlier session logs.
