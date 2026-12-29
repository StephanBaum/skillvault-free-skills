# Eval Prompts — AI Draft, Pitch Deck & Report Fact-Checker

1. **Positive (Founders):** "Fact-check our Series A pitch deck draft and flag any unsupported market numbers."
2. **Positive (Consultants):** "Audit this AI-written industry report for hallucinated stats and dead links."
3. **Positive (Content Teams):** "Score this draft article on factual accuracy and list every line needing proof."
4. **Negative (Do Not Trigger):** "Handle an unrelated general task outside this domain — boundary: Not for peer-reviewed BibTeX formatting or legal opinions."
5. **Multi-Intent (Primary + Follow-Up):** "Fact-check our Series A pitch deck draft and flag any unsupported market numbers. Then summarize the top 3 fixes in under 10 lines and list every saved output file."

**Riskiest Edge Case:** Dumping raw unverified outputs or skipping the pre-spend/offline boundary when inputs are incomplete. Always lead with a concise Verdict Summary, separate Verified vs. Missing facts, and keep originals read-only.
