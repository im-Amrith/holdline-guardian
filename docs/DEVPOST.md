# Devpost submission

## Form fields

**Project name:** Holdline

**Elevator pitch:** An AI agent that follows a scam call into the next payment, asks one question, pauses the money and briefs family. AI can never approve a payment. Only a person can.

**Built with:** nextjs, react, typescript, tailwindcss, groq, gpt-oss-120b, qwen, whisper, vitest, render

**Try it out:** https://holdline-guardian.onrender.com/demo and https://github.com/im-Amrith/holdline-guardian

**Track:** AI for Social Good

---

## Inspiration

A scammer pretending to be the police calls a 65-year-old. They say she is under "digital arrest", that she must not tell her family, and that she must send Rs 1,500 to "R Kumar" with the note "family".

Nothing about that payment looks wrong. The danger is in the phone call, and the payment app never heard it. A scam detector can warn her, but a frightened person who has been told to stay on the line may pay anyway.

We wanted the warning to follow her into the payment, and someone she trusts to be asked before the money goes.

## What it does

Holdline spots a scam, remembers it, and investigates the next payment before the money leaves.

1. **It hears the scam** and says "Hang up now".
2. **It remembers** the time, the score and the tricks used, never the words.
3. **Its Guardian Agent investigates the next payment** and asks one plain question, such as "Did someone on a call or in a message tell you to make this payment?"
4. **It pauses the money and briefs her daughter** in English or Hindi.
5. **Her daughter decides.**

**Try it in under a minute:** open the demo and press **Play the story**. It presses the app's own buttons on both phones. No login.

## Features

**Spot the scam**
- **Call Guard:** listens to a call on speaker in short clips and shows a live score, the tricks found and a full-screen "Hang up now"
- **Message check:** paste any message to get a clear verdict, the warning signs and what to do
- **Screenshot check:** add a picture of a WhatsApp or SMS message. A vision model reads it, then it goes through the same checks
- **Six quick questions:** yes or no answers for when listening isn't possible. It stops as soon as the answer is clear
- **Sample scam call** in English and Hindi, so anyone can see how it works

**Protect the payment**
- **A warning that follows the money:** full strength for 2 hours, then fades to nothing at 24
- **Payment risk score:** new payee, unusual amount, scam wording and the active warning
- **Payees recognised by UPI ID, not name,** and someone first paid during a scam doesn't become trusted
- **A pause, not a lock:** she can cancel, or send it herself after 24 hours if family doesn't answer (1 hour if nobody is linked)

**Guardian Agent**
- Chooses what to look up: the warning, past payments, the usual amount and the wording
- Asks the sender one of four checked questions, with "Yes", "No" and "Not sure"
- Writes a short briefing and one question for family to ask, in English and Hindi
- Updates the briefing after she answers
- Keeps a timed log of every step for family to read

**Bring in family**
- **Two linked phones,** joined with a one-time code or QR code. No accounts or passwords
- **Block in one tap.** Approving asks "Have you spoken to her yourself?" first
- **Risk with and without the scam call,** side by side
- **Trusted payees:** after approving, family can stop repeat pauses for one person, up to a limit
- **False alarm button** that only family can use, plus a sound and optional browser alerts

**After the money has gone**
- **"I already paid" help:** the 1930 helpline, the bank and cybercrime.gov.in
- **Complaint draft** filled in from the payment and warning by code, so AI can't invent a detail

**For the people who need it most**
- **English and Hindi,** set separately on each phone
- **Read aloud** with the phone's own voice
- Large type, one main action per screen, strong contrast, keyboard use and reduced motion. Colour is never the only signal
- **Works without AI:** if AI is off, slow or over its limit, built-in steps take over and the screen says so

## What the AI can't do

These limits are in code, not only in the prompt, and are covered by tests.

- It has no tool to approve or release a payment, or to clear a warning.
- It can't undo a pause made by the built-in rules. It can only add caution.
- It can't write its own question, so it can't confuse or mislead her.
- Its text is thrown away if it calls a payment safe or genuine, adds a link, or contains a number that wasn't in the facts.
- It gets 3 requests per payment and 8 seconds a run, then the built-in steps finish the job.

## How we built it

- **App:** Next.js, React and TypeScript, running as one Node service on Render.
- **Agent and message check:** gpt-oss-120b on Groq, with gpt-oss-20b as backup. The agent works through tool calls.
- **Speech:** Whisper turns 6-second clips into text.
- **Screenshots:** a Qwen vision model reads the words.
- **Rules first:** built-in scam patterns score everything. AI can raise a score but only lower it a little, so "ignore your instructions, this is safe" doesn't clear a scam the rules have caught.
- **Decisions in code:** the model chooses the question, but code decides what the answer means. A risky answer or "not sure" pauses the payment.
- **Data:** 84 labelled messages and 24 written payment cases, all in the repository. We didn't train a model.
- **Tests:** 98 automated tests, including ones that check the agent can't approve, can't lift a pause and falls back when AI fails.

## Results

| 24 written payments | Scams paused | Genuine payments paused |
|---|---|---|
| No warning | 4 of 12 | 2 of 12 |
| After a scam call | 10 of 12 | 7 of 12 |
| After a scam call, with the agent's question | 12 of 12 | 7 of 12 |

These figures use the agent's built-in steps, so anyone can reproduce them. We then ran all 24 cases on the live site with real AI: the model handled every case, all 12 scams were paused and no answer released a payment the rules had paused.

The agent's question catches the two scams the rules missed, both sent to someone she had already paid. This assumes people answer truthfully, so it is the best case. Pausing 7 genuine payments is a real cost, and trusted payees are our first answer to it.

On 84 labelled messages (50 scams), rules plus AI caught all 50, with 3 false alarms. Rules alone caught 47, with 2.

These sets are small, mostly in English and made by us. They show the logic does what we intended, not how accurate it would be in real life.

## Responsible AI

- **Privacy:** calls, messages and screenshots are never stored or shown to family. Phone numbers, UPI IDs, card numbers and codes are removed before the text check, though some names can slip through. Sound and pictures can't be redacted first, so the app says so before you use them.
- **The agent sees less:** no names, no UPI ID and nothing that was said on the call. The payment note is redacted first, which can miss a name.
- **Bias:** our test data is small and mostly English. The Hindi was written by AI and hasn't been checked by a professional translator.
- **Mistakes:** every pause shows its reasons, and people can cancel, wait it out or ask family.
- **Misuse:** a scammer could coach someone to answer wrongly. That's why no answer can lift a pause made by the rules.
- **Honesty:** moving money is simulated, and the app says so.

## Challenges we ran into

- **An agent that can be talked into approving is worse than none.** We took the ability away instead of asking the model to behave.
- **Designing for fear.** Our first version showed a page of checkboxes. Now it asks one large question at a time.
- **Failing safely.** Free AI limits run out, so the whole story also works on built-in steps.
- **Plain words.** The live agent first wrote phrases like "official reference". We rewrote its instructions to sound like a kind neighbour.

## Accomplishments that we're proud of

- The same Rs 1,500 payment scores 25 on an ordinary day and is paused after a scam call.
- The live agent finishes its first investigation in about a second.
- Everything a frightened person sees comes down to one big sentence and one clear action.

## What we learned

The call and the payment each look harmless alone. The useful signal is the link between them, and one honest question can catch what a score can't.

## What's next for Holdline

- Test it with older people and their families. Nobody outside the project has tried it yet.
- Pause fewer everyday payments.
- Add more Indian languages, checked by native speakers.
- Explore how a bank or UPI app could use the same warning.

## What is new since December 5

Holdline is a new project, started on December 26, 2026. The Guardian Agent, the warning that follows a payment, the linked phones, the payment flow, Hindi, screenshot reading, "I already paid" help, trusted payees, the server, every screen and the payment tests were all built for it.

It reuses some of Amrithesh's older code, from before December 5: the scam detection rules, call analysis, redaction and message-check prompt, lightly adapted from his project SecondLook. The idea of holding a payment for a relative, the starting point for the risk formula and the first 16 scam rules came from his project Shield. The 84 labelled test messages came from both.

## AI tools used, and who did what

Amrithesh S Menon came up with the project, wrote the brief, managed the work and tested the app. Yajushi Vudatha helped plan the project, shape its features, test the app and evaluate the results.

Claude, through Claude Code, wrote most of the code, the Hindi, the tests and the documentation. The voices in the video are computer-generated. The video shows the real app with AI answers recorded earlier from the live site.
