# Devpost text

**Name:** Holdline

**Tagline:** The scam warning that follows the money

**Track:** AI for Social Good

**Built with:** Next.js, React, TypeScript, Tailwind CSS, Groq, gpt-oss-120b, Qwen, Whisper, Vitest, Render

**Links:** https://holdline-btdf.onrender.com/demo and https://github.com/im-Amrith/holdline-guardian

---

## The problem

A scammer pretending to be the police calls a 65-year-old. They say she is under "digital arrest", that she must not tell her family, and that she must send Rs 1,500 to "R Kumar" with the note "family".

Nothing about that payment looks wrong. The danger is in the phone call, and the payment app never heard it. A scam detector can warn her, but a frightened person may pay anyway.

## What Holdline does

Holdline carries the warning from the call into the payment, then investigates before the money goes.

1. **It spots the scam** in a call on speaker, a pasted message, a screenshot or a few yes/no answers, and says "Hang up now".
2. **It remembers.** It stores the time, the score and the tricks used, never the words.
3. **Its Guardian Agent investigates the next payment.** It checks the warning, past payments, the amount and the wording. It asks her one plain question: "Did someone on a call or in a message tell you to make this payment?"
4. **It pauses the money and briefs her daughter,** in English or Hindi, with one question to ask her mother and a log of every step.
5. **Her daughter decides.** AI can't approve a payment. Only she can.

If the money has already gone, "I already paid" gives the 1930 helpline, the bank step, cybercrime.gov.in and a complaint draft filled in from the payment.

**Try it:** open the demo and press **Play the story**. It takes under a minute and presses the app's own buttons.

## An AI agent with hard limits

The model (gpt-oss-120b on Groq, using tool calls) chooses what to look up, which question to ask and what to tell family. Code enforces the rest:

- It has no tool to approve, release or clear anything.
- It can't undo a pause made by the built-in rules. It can only add caution.
- It picks its question from four checked ones, so it can't confuse or mislead her.
- Its text is thrown away if it calls a payment safe, adds a link or contains a number that wasn't in the facts.
- After 3 requests or 8 seconds the built-in steps take over, and the log says so.

## Results

| 24 written payments | Scams paused | Genuine payments paused |
|---|---|---|
| No warning | 4 of 12 | 2 of 12 |
| 10 minutes after a scam call | 10 of 12 | 7 of 12 |
| ...and with the agent's question | 12 of 12 | 7 of 12 |

The question catches the two scams the rules missed, both sent to someone she had already paid. That row assumes people answer truthfully, so it is the best case, and it uses the agent's built-in steps so anyone can reproduce it.

Pausing 7 genuine payments is a real cost. Family can now trust a payee up to a limit, so the same person isn't paused again.

On 84 labelled messages (50 scams), rules plus AI caught all 50, with 3 false alarms. Rules alone caught 47, with 2.

These sets are small, mostly in English and made by us. They show the logic does what we intended, not how accurate it would be in real life.

## How we built it

- **App:** Next.js, React and TypeScript, one Node service on Render.
- **AI:** gpt-oss-120b for the agent and message check, with gpt-oss-20b as backup. Whisper turns speech into text. A Qwen vision model reads screenshots.
- **Rules first:** built-in scam patterns score everything, so Holdline still works with no AI.
- **Data:** our own labelled messages and written payment cases, all in the repository. No model was trained.
- **Tests:** 98 automated tests, including ones that check the agent can't approve, can't lift a pause and falls back when AI fails.

## Responsible AI

- **Privacy:** calls, messages and screenshots are never stored or shown to family. Personal details are removed before the text check. Sound and pictures can't be redacted first, so the app says so before you use them.
- **The agent sees less:** no names, no UPI ID and nothing that was said on the call. The payment note is redacted first, which can miss a name.
- **Bias:** test data is small and mostly English. The Hindi was written by AI and hasn't been checked by a professional translator.
- **Mistakes:** every pause shows its reasons. People can cancel, wait it out or ask family.
- **Misuse:** a scammer could coach someone to answer wrongly. That's why an answer can never lift a pause made by the rules.

## Challenges

- **Knowing when not to trust the AI.** An agent that can be talked into approving is worse than none, so we removed the ability instead of asking it to behave.
- **Designing for fear.** Our first version showed a page of checkboxes. Now it asks one large question at a time.
- **Failing safely.** Free AI limits run out. The whole story, including the question and briefing, still works on built-in steps and says so.

## What we learned

The payment and the call each look harmless alone. The useful signal is in the link between them, and one honest question catches what a score can't.

## Real and simulated

Scam checks, the agent, holds and linking two devices all work on whatever you type or say. Moving money is simulated, and the app says so. The sample scam call is a script that goes through the same checks as a real one. Nobody outside the project has tested it yet.

## What's next

- Test it with older people and their families.
- Pause fewer everyday payments.
- Explore how a bank or UPI app could use the same warning.

## What is new since December 5, 2026

Holdline was started on December 26, 2026. **New:** the warning that follows the person into a payment, the Guardian Agent, one-question checks, Hindi and read aloud, screenshot reading, "I already paid" help, trusted payees, two linked phones, the payment flow, the server, every screen and the payment tests.

**Older, from my own earlier projects** SecondLook and Shield (November 2026): the scam detection rules, call analysis, redaction and message-check prompt, lightly adapted; the idea of holding a payment for a relative; the starting point for the risk formula; and the 84 labelled test messages.

## Who did what, and AI tools used

I came up with the project, wrote the brief, managed the work and did the testing. Claude, through Claude Code, wrote most of the code, the Hindi, the tests and the documentation. The narrator and caller in the video are computer-generated voices.
