# Eval Prompts — EU & US Official Company KYB Checker (Free)

1. **Positive (Ops & Finance):** "Run an EU and US KYB verification check on this prospective vendor."
2. **Positive (Agencies & B2B):** "Verify active standing and sanctions status for this German GmbH client."
3. **Positive (Compliance Teams):** "Generate a KYB clearance card and missing-document checklist for these 3 firms."
4. **Negative (Do Not Trigger):** "Handle an unrelated general task outside this domain — boundary: Unrelated general chat or tasks outside this domain scope."
5. **Multi-Intent (Primary + Follow-Up):** "Run an EU and US KYB verification check on this prospective vendor. Then summarize the top 3 fixes in under 10 lines and list every saved output file."

**Riskiest Edge Case:** Dumping raw unverified outputs or skipping the pre-spend/offline boundary when inputs are incomplete. Always lead with a concise Verdict Summary, separate Verified vs. Missing facts, and keep originals read-only.
