// The only questions the agent may ask. It picks one; it can't write its own, so every question
// is plain, checked in both languages, and has a known risky answer.
import type { Answer, Bi, QuestionId } from "./types";

export const QUESTIONS: Record<QuestionId, { text: Bi; when: string; risky: "yes" | "no"; finding: Bi }> = {
  told_to_pay: {
    text: { en: "Did someone on a call or in a message tell you to make this payment?", hi: "क्या किसी ने फ़ोन या मैसेज पर आपसे यह पैसे भेजने को कहा?" },
    when: "Use this whenever a call or message warning is active, unless another question clearly fits better.",
    risky: "yes",
    finding: { en: "{sender} says someone told them to make this payment.", hi: "{sender} ने बताया कि किसी ने यह पैसे भेजने को कहा था।" },
  },
  know_them: {
    text: { en: "Have you met this person, or used this shop, before today?", hi: "क्या आप इस व्यक्ति से पहले मिले हैं, या इस दुकान से पहले कुछ लिया है?" },
    when: "First payment to this UPI ID, and the amount is ordinary.",
    risky: "no",
    finding: { en: "{sender} doesn't know the person being paid.", hi: "{sender} पैसे पाने वाले को नहीं जानते।" },
  },
  checked_voice: {
    text: { en: "Did you hear their voice today, on a number you already had?", hi: "क्या आपने आज उनकी आवाज़ उनके पुराने नंबर पर सुनी है?" },
    when: "They have paid this UPI ID before, but the account may be taken over or someone may be pretending to be them.",
    risky: "no",
    finding: { en: "{sender} hasn't spoken to {payee} to confirm this.", hi: "{sender} ने {payee} से बात करके पक्का नहीं किया है।" },
  },
  asked_secret: {
    text: { en: "Did anyone ask you to keep this payment secret?", hi: "क्या किसी ने आपसे यह भुगतान छिपाकर रखने को कहा?" },
    when: "Only when the payment is several times the usual amount and the tricks used include secrecy.",
    risky: "yes",
    finding: { en: "{sender} says someone asked them to keep this secret.", hi: "{sender} ने बताया कि किसी ने इसे छिपाने को कहा था।" },
  },
};
export const QUESTION_IDS = Object.keys(QUESTIONS) as QuestionId[];

/** "Not sure" counts as risky: when in doubt, the money waits. */
export const isRisky = (id: QuestionId, a: Answer) => a === "unsure" || a === QUESTIONS[id].risky;

export const ANSWER_TEXT: Record<Answer, Bi> = { yes: { en: "Yes", hi: "हाँ" }, no: { en: "No", hi: "नहीं" }, unsure: { en: "Not sure", hi: "पक्का नहीं" } };

export const fill = (b: Bi, v: Record<string, string>): Bi => {
  const f = (s: string) => s.replace(/\{(\w+)\}/g, (m, k: string) => v[k] ?? m);
  return { en: f(b.en), hi: f(b.hi) };
};
