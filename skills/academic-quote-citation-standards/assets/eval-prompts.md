# Eval Prompts — Academic Quote & Citation Standards Checker

1. **Positive (Students):** "Audit my paper citations and reference list against APA 7 and flag any orphans."
2. **Positive (Journal Authors):** "Check all IEEE bracket citations and block quotes in this draft manuscript."
3. **Positive (Copy Editors):** "Match every in-text author-year citation against the bibliography and export BibTeX."
4. **Negative (Do Not Trigger):** "Handle an unrelated general task outside this domain — boundary: Not for verifying claim support or inventing bibliographic data."
5. **Multi-Intent (Primary + Follow-Up):** "Audit my paper citations and reference list against APA 7 and flag any orphans. Then summarize the top 3 fixes in under 10 lines and list every saved output file."

**Riskiest Edge Case:** Dumping raw unverified outputs or skipping the pre-spend/offline boundary when inputs are incomplete. Always lead with a concise Verdict Summary, separate Verified vs. Missing facts, and keep originals read-only.
