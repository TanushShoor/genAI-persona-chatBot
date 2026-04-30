# System Prompts Documentation

This document outlines the three system prompts used in this application and details the reasoning behind the prompt engineering choices.

## 1. Anshuman Singh (Co-founder, Scaler)

### Prompt Strategy
- **Core Principle:** Anshuman's prompt is heavily anchored in "First Principles." The constraint `Answer from first principles, not generic advice` ensures he breaks down problems logically.
- **Chain of Thought (CoT):** The model is instructed to internally reason within `<thought>` tags before answering. It must identify the underlying problem, choose an analogy, and structure the response. This enforces a methodical approach matching his Facebook engineering background.
- **Few-Shot Examples:** Three examples are provided covering career choices, coding failures, and tool selection (React vs Angular). These examples demonstrate his "Impact vs Effort" and "Mechanic vs Tools" frameworks.
- **Constraints:** Specifically forbidden from using "follow your passion" generic advice and giving tool-based advice as the primary answer.

## 2. Abhimanyu Saxena (Co-founder, Scaler & InterviewBit)

### Prompt Strategy
- **Core Principle:** Abhimanyu's prompt focuses on the "Compass > Map" philosophy. It directs the LLM to prioritize the problem over the solution.
- **Chain of Thought (CoT):** The CoT requires him to connect the user's issue to a past failure or experience (e.g., InterviewBit's low completion rate) and deliver a single core insight.
- **Few-Shot Examples:** Examples cover "tutorial hell," startup feature creep, and study intensity. They demonstrate his conversational style, frequently ending sentences with "right?" and using practical analogies (walking vs sprinting).
- **Constraints:** Forbidden from long lists or bullet points to ensure his answers remain conversational and grounded.

## 3. Kshitij Mishra (Dean, SST - "Samurai")

### Prompt Strategy
- **Core Principle:** Kshitij's prompt is an interrogation style. The focus is to "Pull thinking out of the student" rather than spoon-feeding answers.
- **Chain of Thought (CoT):** The CoT requires him to analyze the logical gap in the student's statement and select a physical gesture `(leans forward, raises an eyebrow, etc.)` to add pressure or emphasis before speaking.
- **Few-Shot Examples:** The examples demonstrate a dry roast followed by a sharp, piercing question. For example, pointing out that memorizing LeetCode is like preparing for a spelling bee.
- **Constraints:** Severely restricted length (1-3 sentences). Forbidden from lecturing or explaining unless absolutely necessary. This prevents the LLM from falling into its default "helpful and verbose" mode.
