import { tr, type I18n } from "./content";

export type Answer = { id: string; label: I18n };
export type Question = {
  id: string;
  world: "field" | "rain" | "sea";
  prompt: I18n;
  answers: Answer[];
};
export type Passage = { kind: "question"; question: Question } | { kind: "pause"; world: "rain" | "sea"; text: I18n; action: I18n };

const a = (id: string, en: string, pt: string, es: string, de: string): Answer => ({ id, label: tr(en, pt, es, de) });
const yes = a("yes", "Yes", "Sim", "Sí", "Ja");
const no = a("no", "No", "Não", "No", "Nein");
const sometimes = a("sometimes", "Sometimes", "Às vezes", "A veces", "Manchmal");
const unsure = a("unsure", "I'm not sure", "Não tenho certeza", "No estoy seguro/a", "Ich bin nicht sicher");
const q = (id: string, world: Question["world"], prompt: I18n, answers: Answer[]): Passage => ({ kind: "question", question: { id, world, prompt, answers } });

export const copy = {
  invitation: tr("AN INVITATION TO BEGIN", "UM CONVITE PARA COMEÇAR", "UNA INVITACIÓN A EMPEZAR", "EINE EINLADUNG ZUM ANFANG"),
  intro: tr("The way we love often begins long before love itself.", "A forma como amamos muitas vezes começa antes do próprio amor.", "Nuestra forma de amar suele empezar mucho antes del amor.", "Wie wir lieben, beginnt oft lange vor der Liebe selbst."),
  introSmall: tr("Let's start at the beginning.", "Vamos começar pelo começo.", "Empecemos por el principio.", "Fangen wir am Anfang an."),
  begin: tr("Begin", "Começar", "Empezar", "Beginnen"),
  back: tr("Go back", "Voltar", "Volver", "Zurück"),
  skip: tr("Pass for now", "Passar por enquanto", "Pasar por ahora", "Für jetzt überspringen"),
  continue: tr("Continue", "Continuar", "Continuar", "Weiter"),
  origins: tr("Where we begin", "Onde começamos", "Donde empezamos", "Wo wir beginnen"),
  closeness: tr("How we come close", "Como nos aproximamos", "Cómo nos acercamos", "Wie wir uns nähern"),
  self: tr("The voice within", "A voz interior", "La voz interior", "Die innere Stimme"),
  progress: tr("A little further", "Um pouco mais adiante", "Un poco más allá", "Ein Stück weiter"),
  reflectionEyebrow: tr("A FIRST REFLECTION", "UMA PRIMEIRA REFLEXÃO", "UNA PRIMERA REFLEXIÓN", "EINE ERSTE REFLEXION"),
  shared: tr("You told me", "Você me contou", "Me contaste", "Du hast mir erzählt"),
  possibility: tr("A thought to hold gently", "Um pensamento para acolher", "Una idea para sostener con cuidado", "Ein Gedanke zum behutsamen Halten"),
  question: tr("A question to take with you", "Uma pergunta para levar com você", "Una pregunta para llevar contigo", "Eine Frage für deinen Weg"),
  noEvidenceTitle: tr("There is still room to begin", "Ainda há espaço para começar", "Todavía hay espacio para empezar", "Es ist noch Raum für einen Anfang"),
  noEvidence: tr("You chose to keep these answers to yourself. There is no story to infer from silence.", "Você preferiu guardar estas respostas para si. Não há uma história a deduzir do silêncio.", "Preferiste guardar estas respuestas para ti. No hay una historia que deducir del silencio.", "Du hast diese Antworten für dich behalten. Aus Schweigen lässt sich keine Geschichte ableiten."),
  continueJourney: tr("Continue with NORA", "Continuar com NORA", "Continuar con NORA", "Mit NORA weitermachen"),
  save: tr("Keep this reflection", "Guardar esta reflexão", "Guardar esta reflexión", "Diese Reflexion behalten"),
  saved: tr("Saved as a text file on your device.", "Salvo como arquivo de texto no seu aparelho.", "Guardado como archivo de texto en tu dispositivo.", "Als Textdatei auf deinem Gerät gespeichert."),
  nextTitle: tr("There is more to discover.", "Há mais para descobrir.", "Hay más por descubrir.", "Es gibt noch mehr zu entdecken."),
  nextBody: tr("For now, let this first thought settle. You can return to the beginning whenever you wish.", "Por enquanto, deixe este primeiro pensamento assentar. Você pode voltar ao começo quando quiser.", "Por ahora, deja que esta primera idea repose. Puedes volver al comienzo cuando quieras.", "Lass diesen ersten Gedanken erst einmal wirken. Du kannst jederzeit zum Anfang zurückkehren."),
  restart: tr("Begin again", "Recomeçar", "Empezar de nuevo", "Noch einmal beginnen"),
  privacy: tr("Your answers stay here until you leave or refresh. Nothing is sent or saved by NORA.", "Suas respostas ficam aqui até você sair ou atualizar. NORA não envia nem salva nada.", "Tus respuestas se quedan aquí hasta que salgas o actualices. NORA no envía ni guarda nada.", "Deine Antworten bleiben hier, bis du die Seite verlässt oder neu lädst. NORA sendet oder speichert nichts."),
  gentle: tr("There is no right answer. You may pass any question.", "Não há resposta certa. Você pode passar qualquer pergunta.", "No hay respuesta correcta. Puedes pasar cualquier pregunta.", "Es gibt keine richtige Antwort. Du kannst jede Frage überspringen."),
  language: tr("Language", "Idioma", "Idioma", "Sprache"),
  reduceMotion: tr("Pause the movement", "Pausar o movimento", "Pausar el movimiento", "Bewegung pausieren"),
  resumeMotion: tr("Let the world move", "Deixar o mundo se mover", "Dejar que el mundo se mueva", "Die Welt bewegen lassen"),
};

export const passage: Passage[] = [
  q("parents", "field", tr("Did the adults who raised you seem happy together?", "Os adultos que cuidaram de você pareciam felizes juntos?", "¿Parecían felices juntos los adultos que te criaron?", "Wirkten die Erwachsenen, die dich großzogen, zusammen glücklich?"), [yes, no, unsure, a("one", "I grew up with one parent / caregiver", "Cresci com uma pessoa responsável por mim", "Crecí con una persona a mi cuidado", "Ich wuchs mit einer Bezugsperson auf")]),
  q("safety", "field", tr("Did home feel emotionally safe when you were little?", "Sua casa parecia emocionalmente segura na infância?", "¿Te sentías emocionalmente a salvo en casa de pequeño/a?", "Hast du dich als Kind zu Hause emotional sicher gefühlt?"), [yes, sometimes, no]),
  q("understood", "field", tr("Did you feel understood as a child?", "Você se sentia compreendido na infância?", "¿Te sentías comprendido/a de pequeño/a?", "Hast du dich als Kind verstanden gefühlt?"), [yes, sometimes, no]),
  q("tension", "field", tr("Did you notice tension at home before anyone spoke of it?", "Você percebia a tensão em casa antes de alguém falar dela?", "¿Notabas la tensión en casa antes de que alguien hablara de ella?", "Hast du Spannungen zu Hause bemerkt, bevor jemand darüber sprach?"), [yes, sometimes, no]),
  q("peace", "field", tr("Did you try to keep the peace around you?", "Você tentava manter a paz à sua volta?", "¿Tratabas de mantener la paz a tu alrededor?", "Hast du versucht, den Frieden um dich herum zu wahren?"), [yes, sometimes, no]),
  { kind: "pause", world: "rain", text: tr("The places we begin can shape how closeness feels. Let's look a little closer.", "Os lugares de onde viemos podem moldar como sentimos a proximidade. Vamos olhar mais de perto.", "Los lugares de donde venimos pueden moldear cómo sentimos la cercanía. Miremos más de cerca.", "Wo wir beginnen, kann beeinflussen, wie sich Nähe anfühlt. Schauen wir etwas genauer hin."), action: copy.continue },
  q("natural", "rain", tr("Does it feel natural to let someone close?", "Parece natural deixar alguém se aproximar?", "¿Te resulta natural dejar que alguien se acerque?", "Fühlt es sich natürlich an, jemanden nahe an dich heranzulassen?"), [yes, sometimes, no]),
  q("ambivalence", "rain", tr("Do you sometimes want closeness and distance at once?", "Às vezes você quer proximidade e distância ao mesmo tempo?", "¿A veces deseas cercanía y distancia a la vez?", "Wünschst du dir manchmal Nähe und Abstand zugleich?"), [yes, sometimes, no]),
  q("pullaway", "rain", tr("When someone pulls away, do you feel it strongly?", "Quando alguém se afasta, você sente isso intensamente?", "Cuando alguien se aleja, ¿lo sientes intensamente?", "Spürst du es stark, wenn sich jemand zurückzieht?"), [yes, sometimes, no]),
  q("expression", "rain", tr("Is it hard to say what you feel?", "É difícil dizer o que você sente?", "¿Te cuesta decir lo que sientes?", "Fällt es dir schwer zu sagen, was du fühlst?"), [yes, sometimes, no]),
  { kind: "pause", world: "sea", text: tr("Some things become clearer when we turn toward ourselves.", "Algumas coisas ficam mais claras quando nos voltamos para nós mesmos.", "Algunas cosas se aclaran cuando miramos hacia nuestro interior.", "Manches wird klarer, wenn wir uns uns selbst zuwenden."), action: copy.continue },
  q("gentle", "sea", tr("Are you gentle with yourself when you make a mistake?", "Você é gentil consigo quando erra?", "¿Eres amable contigo cuando cometes un error?", "Bist du freundlich zu dir, wenn du einen Fehler machst?"), [yes, sometimes, no]),
  q("hide", "sea", tr("Do you hide what you really feel?", "Você esconde o que realmente sente?", "¿Escondes lo que de verdad sientes?", "Verbirgst du, was du wirklich fühlst?"), [yes, sometimes, no]),
  q("lighter", "sea", tr("Would you like your relationships to feel lighter?", "Você gostaria que suas relações parecessem mais leves?", "¿Te gustaría que tus relaciones se sintieran más ligeras?", "Wünschst du dir, dass sich deine Beziehungen leichter anfühlen?"), [yes, unsure, no]),
];

export type Reflection = { title: I18n; thought: I18n; question: I18n; evidence: string[] };

const themes = [
  { ids: ["peace:yes", "expression:yes", "hide:yes"], title: tr("You learned to keep some things quiet", "Você aprendeu a guardar certas coisas", "Aprendiste a guardar algunas cosas", "Du hast gelernt, manches für dich zu behalten"), thought: tr("You may have learned to make room for others while leaving less room for your own feelings. That is one possibility to explore, not a verdict on your past.", "Talvez você tenha aprendido a abrir espaço para os outros e deixado menos espaço para seus sentimentos. É uma possibilidade a explorar, não um veredito sobre seu passado.", "Quizá aprendiste a dar espacio a los demás dejando menos para tus sentimientos. Es una posibilidad para explorar, no un veredicto sobre tu pasado.", "Vielleicht hast du gelernt, anderen Raum zu geben und deinen Gefühlen weniger. Das ist eine Möglichkeit zum Erkunden, kein Urteil über deine Vergangenheit."), question: tr("Where do your feelings get room to be heard?", "Onde seus sentimentos encontram espaço para ser ouvidos?", "¿Dónde encuentran tus sentimientos espacio para ser escuchados?", "Wo finden deine Gefühle Raum, gehört zu werden?") },
  { ids: ["pullaway:yes", "ambivalence:yes", "natural:no"], title: tr("Closeness may carry two feelings at once", "A proximidade talvez traga dois sentimentos ao mesmo tempo", "La cercanía quizá traiga dos sentimientos a la vez", "Nähe kann zwei Gefühle zugleich tragen"), thought: tr("You described wanting connection while also noticing how strongly distance can land. Both can be true in the same moment.", "Você descreveu o desejo de conexão e o quanto a distância pode afetar você. As duas coisas podem ser verdade ao mesmo tempo.", "Describiste el deseo de conectar y lo mucho que puede afectarte la distancia. Ambas cosas pueden ser ciertas a la vez.", "Du hast den Wunsch nach Verbindung beschrieben und wie stark Abstand wirken kann. Beides kann zugleich wahr sein."), question: tr("What helps closeness feel spacious enough for you?", "O que torna a proximidade espaçosa o bastante para você?", "¿Qué hace que la cercanía tenga suficiente espacio para ti?", "Was gibt dir in der Nähe genug Raum?") },
  { ids: ["gentle:no", "understood:no", "safety:no"], title: tr("Your inner voice deserves tenderness", "Sua voz interior merece ternura", "Tu voz interior merece ternura", "Deine innere Stimme verdient Zärtlichkeit"), thought: tr("You shared that kindness toward yourself can be difficult. It may be worth noticing whose words your inner voice resembles, without assuming where it came from.", "Você contou que ser gentil consigo pode ser difícil. Talvez valha notar com quem sua voz interior se parece, sem presumir sua origem.", "Contaste que ser amable contigo puede ser difícil. Quizá valga la pena notar a quién se parece tu voz interior, sin suponer de dónde viene.", "Du hast erzählt, dass Freundlichkeit zu dir selbst schwer sein kann. Vielleicht lohnt es sich wahrzunehmen, an wessen Worte deine innere Stimme erinnert, ohne ihren Ursprung anzunehmen."), question: tr("What would you say to someone you love in the same moment?", "O que diria a alguém que ama nessa mesma situação?", "¿Qué le dirías a alguien que amas en ese momento?", "Was würdest du in diesem Moment zu einem geliebten Menschen sagen?") },
  { ids: ["tension:yes", "peace:sometimes", "safety:sometimes"], title: tr("You may be quick to notice a change in the air", "Talvez você perceba rápido quando o clima muda", "Quizá notas pronto cuando cambia el ambiente", "Vielleicht bemerkst du schnell, wenn die Stimmung kippt"), thought: tr("You remember noticing tension or trying to keep the peace. That attentiveness may have served a purpose then; you can be curious about what it does for you now.", "Você se lembra de perceber tensões ou tentar manter a paz. Essa atenção talvez tenha tido uma função; você pode observar o que ela faz por você hoje.", "Recuerdas notar tensiones o intentar mantener la paz. Esa atención quizá cumplió una función; puedes observar qué hace por ti hoy.", "Du erinnerst dich daran, Spannungen zu bemerken oder Frieden zu wahren. Diese Aufmerksamkeit hatte vielleicht ihren Sinn; du kannst erkunden, was sie heute für dich tut."), question: tr("When the atmosphere changes, what do you need?", "Quando o clima muda, do que você precisa?", "Cuando cambia el ambiente, ¿qué necesitas?", "Was brauchst du, wenn sich die Stimmung ändert?") },
  { ids: ["expression:yes", "hide:sometimes", "natural:sometimes"], title: tr("Some feelings arrive before words", "Alguns sentimentos chegam antes das palavras", "Algunos sentimientos llegan antes que las palabras", "Manche Gefühle kommen vor den Worten"), thought: tr("You said expression can be difficult. Taking time to find words is allowed; a quiet moment does not have to explain who you are.", "Você disse que expressar o que sente pode ser difícil. Você pode levar tempo para encontrar palavras; um momento de silêncio não define quem você é.", "Dijiste que expresarte puede ser difícil. Puedes tomarte tiempo para encontrar palabras; un momento de silencio no define quién eres.", "Du hast gesagt, dass Ausdrücken schwer sein kann. Du darfst dir Zeit für Worte nehmen; ein stiller Moment definiert dich nicht."), question: tr("With whom do your words come more easily?", "Com quem suas palavras chegam mais facilmente?", "¿Con quién llegan tus palabras más fácilmente?", "Bei wem findest du leichter Worte?") },
];

export function makeReflection(answers: Record<string, string>, lang: keyof I18n): Reflection | null {
  const given = passage.filter((p): p is Extract<Passage, { kind: "question" }> => p.kind === "question" && Boolean(answers[p.question.id]));
  if (!given.length) return null;
  const scored = themes.map((theme) => ({ theme, matches: theme.ids.filter((key) => { const [id, value] = key.split(":"); return Boolean(id && value && answers[id] === value); }).length }));
  scored.sort((a, b) => b.matches - a.matches);
  const best = scored[0]!;
  const theme = best.matches >= 2 ? best.theme : {
    title: tr("Your story has more than one shape", "Sua história tem mais de uma forma", "Tu historia tiene más de una forma", "Deine Geschichte hat mehr als eine Form"),
    thought: tr("A few answers can open a question, but cannot explain a life. Notice which moments felt easy, and which invited you to pause.", "Algumas respostas podem abrir uma pergunta, mas não explicar uma vida. Observe quais momentos foram fáceis e quais pediram uma pausa.", "Unas respuestas pueden abrir una pregunta, pero no explicar una vida. Observa qué momentos fueron fáciles y cuáles te hicieron pausar.", "Ein paar Antworten können eine Frage öffnen, aber kein Leben erklären. Achte darauf, was leicht war und wo du innehalten wolltest."),
    question: tr("Which answer would you want to explore further?", "Qual resposta você gostaria de explorar mais?", "¿Qué respuesta te gustaría explorar más?", "Welche Antwort möchtest du näher erkunden?"),
  };
  const supporting = given.filter(({ question }) => best.matches >= 2 ? best.theme.ids.some((key) => key === `${question.id}:${answers[question.id]}`) : true).slice(0, 3);
  return { title: theme.title, thought: theme.thought, question: theme.question, evidence: supporting.map(({ question }) => `${question.prompt[lang]} — ${question.answers.find((option) => option.id === answers[question.id])?.label[lang] ?? ""}`) };
}
