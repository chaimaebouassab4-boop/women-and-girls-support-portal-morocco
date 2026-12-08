import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { MessageCircleHeart, Send, X, HeartHandshake } from "lucide-react";
import { pagePaths, type Locale } from "@/lib/site-content";
import { supportDirectory } from "@/lib/support-directory";
import amanQuestions from "@/lib/aman-questions.json";
import { findAmanEntry, normalizeAmanText } from "@/lib/aman-knowledge";

type Topic = "directory" | "violence" | "rights" | "child" | "danger" | "unknown";
type Message = { role: "user" | "assistant"; text: string; topic?: Topic };
function classify(text: string): Topic {
  const q = normalizeAmanText(text);
  if (/danger|urgence|خطر|طوارئ/.test(q)) return "danger";
  if (/enfant|mineur|طفل|طفلة|الاطفال/.test(q)) return "child";
  const exact = amanQuestions.find(item => normalizeAmanText(item.ar) === q);
  if (exact?.section === 3) return "rights";
  if (exact?.section === 5) return "directory";
  if (exact?.section === 4) return "unknown";
  if (exact && [1, 2, 6].includes(exact.section)) return "violence";
  if (/droit|jurid|loi|plainte|حقوق|قانون|شكاية/.test(q)) return "rights";
  if (/centre|association|ecout|tanger|طنج|جمعية|جمعيه|مركز|نهضر|استماع|انصات/.test(q)) return "directory";
  if (/violence|harce|insult|عنف|السب|اهانة|ضرب|تحرش|نفسي/.test(q)) return "violence";
  return "unknown";
}
export function AmanAssistant({ lang }: { lang: Locale }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const bottom = useRef<HTMLDivElement>(null);
  const ar = lang === "ar";
  const tr = (a: string, f: string) => ar ? a : f;
  useEffect(() => { if (open && messages.length) bottom.current?.scrollIntoView({ block: "nearest" }); }, [messages, open]);
  function send(text: string) {
    const q = text.trim(); if (!q) return;
    const entry = findAmanEntry(q);
    const draft = amanQuestions.find(item => normalizeAmanText(item.ar) === normalizeAmanText(q));
    const topic = entry?.topic ?? classify(q);
    const tangier = /طنج|tanger|tangier/i.test(q);
    const response: Record<Topic, string> = {
      directory: tangier ? tr("ما عندناش دابا معلومات محلية مؤكدة فطنجة. تقدري تشوفي الدليل الخارجي أو موارد المساعدة الوطنية.", "Aucune fiche locale confirmée à Tanger n’est encore disponible. Consultez l’annuaire externe ou les ressources nationales.") : tr("ما عندناش دابا معلومات محلية مؤكدة حسب المدينة. تقدري تشوفي الدليل الخارجي أو موارد المساعدة الوطنية.", "Aucune fiche locale confirmée par ville n’est encore disponible. Consultez l’annuaire externe ou les ressources nationales."),
      violence: entry ? tr("الجواب المفصل ما زال خاصو المراجعة. شوفي صفحة فهم العنف باش تلقاي معلومات ومصادر.", "La réponse précise attend encore validation. Consultez la page Comprendre les violences et ses sources.") : tr("العنف يقدر يكون جسدي، نفسي، جنسي، اقتصادي، رقمي أو اجتماعي. الإهانة والتحكم المتكرر يقدرو يكونو عنف نفسي. ماشي ذنبك.", "Les violences peuvent être physiques, psychologiques, sexuelles, économiques, numériques ou sociales. Les humiliations et le contrôle répétés peuvent relever de violences psychologiques. Vous n’en êtes pas responsable."),
      rights: tr("ما عنديش جواب قانوني موثّق لهاد الحالة. شوفي المعلومات والمصادر فصفحة الحقوق والحماية.", "Je ne dispose pas de réponse juridique validée pour votre situation. Consultez les informations et sources sur les droits et la protection."),
      child: tr("للمساعدة لطفل، شوفي معلومات منصة حماية الأطفال.", "Pour un enfant, consultez la plateforme de protection des enfants."),
      danger: tr("إلى كنتي فخطر دابا، شوفي موارد الطوارئ.", "En cas de danger immédiat, consultez les ressources d’urgence."),
      unknown: tr("ما فهمتش مزيان. اختاري واحد من المواضيع لتحت أو شوفي موارد المساعدة.", "Je n’ai pas compris. Choisissez une suggestion ou consultez les ressources d’aide."),
    };
    const pending = (draft || entry) && topic !== "danger";
    const answer = pending ? tr("الجواب المفصل على هاد السؤال ما زال كيتراجع. شوفي المعلومات والمساعدة فالرابط لتحت.", "La réponse précise à cette question est encore en cours de validation. Consultez les informations et ressources indiquées ci-dessous.") : response[topic];
    setMessages(old => [...old, { role: "user", text: q }, { role: "assistant", text: answer, topic: pending && topic === "unknown" ? "directory" : topic }]); setInput("");
  }
  const suggestions = [tr("بغيت نعرف شنو هو العنف وأنواعه", "Comprendre les violences"), tr("كيفاش نعرف أنني ضحية العنف؟", "Reconnaître les violences"), tr("بغيت نعرف حقوقي القانونية", "Connaître mes droits"), tr("تعرضت للعنف وبغيت نطلب المساعدة", "Demander de l’aide"), tr("أنا فخطر دابا، شنو ندير؟", "Je suis en danger"), tr("بغيت نلقى جمعية أو مركز استماع", "Trouver un centre"), tr("بغيت نعرف أرقام الإغاثة فالمغرب", "Numéros d’urgence"), tr("كيفاش نساهم فمناهضة العنف؟", "Contribuer à la prévention")];
  return <aside className="aman-widget" lang={lang} dir={ar ? "rtl" : "ltr"} aria-label={tr("مساعد أمان", "Assistant Aman")}>
    {open && <div className="aman-window" id="aman-panel">
      <header className="aman-widget__header"><span className="aman-avatar"><HeartHandshake aria-hidden="true" /></span><div><strong>أمان / Aman</strong><small>{tr("مساعد التوجيه", "Assistant d’orientation")}</small></div><button type="button" onClick={() => {setOpen(false); setMessages([]); setInput("");}} aria-label={tr("سدّي أمان", "Fermer Aman")}><X /></button></header>
      <Link className="aman-widget__emergency" to={pagePaths.help} search={{lang}} hash="emergency-resources">{tr("أنا فخطر دابا", "Je suis en danger maintenant")}</Link>
      <div className="aman-widget__conversation" aria-live="polite"><p className="aman-bubble aman-bubble--assistant">{tr("مرحبا بك فـ أمان. نقدر نعاونك تفهمي العنف أو تلقاي معلومات ومساعدة.", "Bienvenue dans Aman. Je peux vous aider à comprendre les violences et à trouver des ressources.")}</p>
        {messages.map((m, i) => <div key={i} className={`aman-bubble aman-bubble--${m.role}`}><p>{m.text}</p>{m.topic === "directory" && <><a href={supportDirectory[0]!.url[lang]} target="_blank" rel="noreferrer">{supportDirectory[0]!.title[lang]} ↗</a><br/><Link to={pagePaths.help} search={{lang}}>{tr("موارد المساعدة", "Ressources d’aide")}</Link></>}{m.topic === "child" && <a href={supportDirectory[1]!.url[lang]} target="_blank" rel="noreferrer">{supportDirectory[1]!.title[lang]} ↗</a>}{m.topic === "violence" && <Link to={pagePaths.violence} search={{lang}}>{tr("فهم العنف", "Comprendre les violences")}</Link>}{m.topic === "rights" && <Link to={pagePaths.rights} search={{lang}}>{tr("الحقوق والحماية", "Droits et protection")}</Link>}{m.topic === "danger" && <Link to={pagePaths.help} search={{lang}} hash="emergency-resources">{tr("أرقام الطوارئ", "Ressources d’urgence")}</Link>}</div>)}<div ref={bottom}/></div>
      <div className="aman-widget__suggestions">{suggestions.map(s => <button key={s} type="button" onClick={() => send(s)}>{s}</button>)}</div>
      <form className="aman-widget__form" onSubmit={(e: FormEvent) => {e.preventDefault(); send(input);}}><label htmlFor="aman-question" className="sr-only">{tr("كتبي سؤالك هنا", "Écrivez votre question")}</label><input id="aman-question" value={input} onChange={e => setInput(e.target.value)} placeholder={tr("كتبي سؤالك هنا…", "Écrivez votre question…")} autoComplete="off" maxLength={500}/><button type="submit" aria-label={tr("إرسال", "Envoyer")}><Send size={19}/></button></form>
      <p className="aman-widget__notice">{tr("مساعد موجّه بلا ذكاء اصطناعي. ما تكتبيش معلومات شخصية.", "Assistant guidé sans IA. Ne saisissez pas d’informations personnelles.")}</p>
    </div>}
    <button type="button" className="aman-widget__launcher" aria-expanded={open} aria-controls="aman-panel" aria-label={open ? tr("سدّي أمان", "Fermer Aman") : tr("فتحي أمان", "Ouvrir Aman")} onClick={() => {setOpen(!open); if (open) {setMessages([]); setInput("");}}}>{open ? <X/> : <MessageCircleHeart/>}</button>
  </aside>;
}
