# Claude Code Training Repository

## Purpose
This is a training codebase for non-technical team members learning Claude Code.
It intentionally contains 5 bugs for learners to find and fix as exercises.

## For the learner
You are working through a structured training exercise. The bugs are described in README.md.
Help the learner:
1. Understand what the bug is in plain English (no jargon)
2. Find exactly where in the code the bug is
3. Explain why it's wrong and what the correct behavior should be
4. Make the minimal fix needed — don't refactor or change unrelated things
5. Describe how they can verify the fix worked

Always explain changes in plain English before and after making them.
Ask for confirmation before editing any file.

## Codebase overview
This is a Node.js order processing system for a fictional e-commerce store called "Acme Store".
It handles:
- Discount code validation and application (`src/discount.js`)
- Order creation and validation (`src/order.js`)
- Order status translation (`src/orderStatus.js`)
- Shipping cost calculation (`src/shipping.js`)
- Application configuration (`src/config.js`)

## Conventions
- Plain JavaScript (Node.js) — no TypeScript, no framework
- CommonJS modules (`require`/`module.exports`)
- Functions return objects with a consistent structure

## What NOT to do
- Don't add dependencies
- Don't refactor beyond what's needed to fix the bug
- Don't change the function signatures
- Don't add features — learners are here to fix specific, known bugs only
