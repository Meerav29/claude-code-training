# Claude Code Training Exercises

> **For GTM & Customer Success teams** — no coding experience required.

You're going to use Claude Code to find and fix real bugs in this codebase, then push your changes to GitHub. By the end, you'll have a working understanding of how developers actually use AI coding tools — and you'll have shipped something real.

---

## Before you start

Make sure you have:
- [ ] Claude Code installed and authenticated (`claude --version` works in your terminal)
- [ ] A GitHub account (free at github.com)
- [ ] Forked and cloned this repo to your machine

If any of these aren't done, go back to **Module 0** in the training guide.

---

## How this works

This repo contains a small **customer order processing system** — the kind of backend code that handles things like discount codes, shipping calculations, and order status. It has **5 intentional bugs** hidden in it.

Your job: use Claude Code to find each bug, understand what's wrong, fix it, and push the fix.

**The golden rule: don't just click "Allow" on everything Claude asks.**  
Read what it's doing. Ask it to explain in plain English. This is the most important habit you can build.

---

## The bugs

### Bug #1 — Wrong discount calculation
**File:** `src/discount.js`  
**Symptom:** When a customer applies a discount code, the final price is wrong.  
**What to tell Claude:**
```
There's a bug in src/discount.js — when a discount code is applied, 
the final price calculation is wrong. The 20% discount code "SAVE20" 
should reduce a $100 order to $80, but it's giving the wrong number. 
Find the bug, explain what's wrong in plain English, fix it, and 
tell me how I can verify it's working correctly.
```

---

### Bug #2 — Missing input validation
**File:** `src/order.js`  
**Symptom:** You can place an order with a quantity of -5 items or 0 items, which breaks the system.  
**What to tell Claude:**
```
In src/order.js, there's no validation preventing negative or zero 
quantities from being submitted as orders. A customer could submit 
quantity: -1 and it would go through. Add proper validation that 
rejects orders with quantities less than 1, and returns a clear 
error message explaining why.
```

---

### Bug #3 — Broken status mapping
**File:** `src/orderStatus.js`  
**Symptom:** Order status codes from the API aren't being translated correctly. "shipped" shows as "unknown" in the customer-facing UI.  
**What to tell Claude:**
```
In src/orderStatus.js, the function that maps API status codes to 
human-readable labels has a bug. The status "shipped" from our API 
should show as "On its way!" to customers but is showing as "Unknown 
status". Find why the mapping is broken and fix it.
```

---

### Bug #4 — Off-by-one error in shipping tiers
**File:** `src/shipping.js`  
**Symptom:** Orders of exactly $50 should get free shipping, but they're being charged.  
**What to tell Claude:**
```
In src/shipping.js, there's an off-by-one bug in the free shipping 
threshold check. Orders of exactly $50.00 should qualify for free 
shipping, but they're being charged the standard rate. 
Fix the comparison so $50.00 and above gets free shipping.
```

---

### Bug #5 — Wrong config value
**File:** `src/config.js`  
**Symptom:** The tax rate is set to 215% instead of 2.15% — every order is showing an enormous tax amount.  
**What to tell Claude:**
```
In src/config.js, the TAX_RATE value looks wrong — it's causing every 
order to have an enormous tax amount. Investigate what the tax rate 
should be (we're a US-based company with a standard sales tax), fix 
the config value, and explain what you changed and why.
```

---

## After fixing each bug

Run this prompt to commit and push:
```
Commit the changes you just made with a descriptive commit message 
that explains what bug was fixed and how. Then push to my fork on GitHub.
```

---

## When you're done

You'll have:
- Made 5 commits to your GitHub fork
- Learned the core prompting loop: describe → review → approve → verify
- Seen how Claude handles different types of bugs (logic, validation, config, mapping)
- Built the habit of reading before clicking Allow

**Bonus:** Open your GitHub repo and look at your commit history. That's your work. You shipped it.

---

## Tips for non-technical learners

**"I don't understand what Claude is saying"**  
Just ask: *"Explain that in plain English without any code terms."*

**"Claude wants to edit a file I wasn't expecting"**  
Ask: *"Why do you need to edit that file? What will happen if you do?"*

**"I'm not sure if the fix worked"**  
Ask: *"How can I verify this fix is working without running the code?"*

**"Something broke after I approved a change"**  
Ask: *"Something seems wrong after that change. Can you check what changed and whether it introduced a new problem?"*

---

*This training repo was created for [Company] GTM & CS teams. For questions, reach out to [contact].*
