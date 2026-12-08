import type { Locale } from "./site-content";

type Entry = { id: string; question: Record<Locale, string>; aliases: Record<Locale, string[]>; answer: Record<Locale, string>; topic: "violence"; status: "draft"; source: string };

// Drafts need AJASS review before they are treated as approved advice.
export const amanKnowledge: Entry[] = [
  { id: "psychological-definition", question: { ar: "شنو هو العنف النفسي؟", fr: "Qu’est-ce que la violence psychologique ?" }, aliases: { ar: ["اشنو العنف النفسي", "شنو معنى العنف النفسي"], fr: ["définition violence psychologique", "c'est quoi la violence psychologique"] }, answer: { ar: "العنف النفسي هو كلام أو تصرفات كتخوف أو كتهين أو كتحاول تتحكم فشخص، وقد تتكرر.", fr: "La violence psychologique comprend des paroles ou comportements qui intimident, humilient ou cherchent à contrôler une personne ; ils peuvent se répéter." }, topic: "violence", status: "draft", source: "https://adala.justice.gov.ma/api/uploads/2024/02/29/lutte%20contre%20les%20violences%20faites%20aux%20femmes-1709213422103.pdf" },
  { id: "insults-humiliation", question: { ar: "واش السب والشتم والإهانة كيتعتابرو عنف؟", fr: "Les insultes et les humiliations sont-elles des violences ?" }, aliases: { ar: ["واش السب والإهانة عنف", "واش الشتيمة عنف"], fr: ["les insultes sont elles une violence", "insultes et humiliations"] }, answer: { ar: "إيه، السب والإهانة المتكررين يقدرو يكونو عنف نفسي. ماشي ذنبك، وتقدري تطلبي الإنصات.", fr: "Oui, des insultes et humiliations répétées peuvent constituer des violences psychologiques. Vous n’en êtes pas responsable et pouvez demander de l’écoute." }, topic: "violence", status: "draft", source: "https://adala.justice.gov.ma/api/uploads/2024/02/29/lutte%20contre%20les%20violences%20faites%20aux%20femmes-1709213422103.pdf" },
];

export function normalizeAmanText(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f]/g, "").replace(/[إأآ]/g, "ا").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function findAmanEntry(text: string) {
  const q = normalizeAmanText(text);
  return amanKnowledge.find(e => Object.values(e.question).some(v => normalizeAmanText(v) === q)) ??
    amanKnowledge.find(e => Object.values(e.aliases).flat().some(v => normalizeAmanText(v) === q));
}
