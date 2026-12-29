# Eval Prompts — Blood Idiom & Rust-to-Blood Syntax Auditor

1. **Positive (Systems Devs):** "Audit this Blood file for Rust traps and decode these compiler errors."
2. **Positive (Agent Users):** "Check my generated main.blood for v0.0.25 syntax mistakes."
3. **Positive (Upgraders):** "Review this Blood package for outdated syntax and rewrite passes."
4. **Negative (Do Not Trigger):** "Handle an unrelated general task outside this domain — boundary: Unrelated general chat or tasks outside this domain scope."
5. **Multi-Intent (Primary + Follow-Up):** "Audit this Blood file for Rust traps and decode these compiler errors. Then summarize the top 3 fixes in under 10 lines and list every saved output file."

**Riskiest Edge Case:** Dumping raw unverified outputs or skipping the pre-spend/offline boundary when inputs are incomplete. Always lead with a concise Verdict Summary, separate Verified vs. Missing facts, and keep originals read-only.
