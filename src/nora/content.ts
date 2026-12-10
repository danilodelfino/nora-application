import airtableCopy from "./airtable-copy.json";
export type Locale = "en" | "pt" | "es" | "de";
export type I18n = Record<Locale, string>;
export type Question = {
  id: string;
  chapter: 0 | 1 | 2;
  kind: "single" | "multi";
  title: I18n;
  subtitle?: I18n;
  options: { id: string; label: I18n }[];
  theme?: "self" | "closeness" | "distance" | "expression" | "boundaries" | "change";
};
export const languages: { id: Locale; label: string }[] = [
  { id: "en", label: "English" }, { id: "pt", label: "Português" },
  { id: "es", label: "Español" }, { id: "de", label: "Deutsch" }
];
export const tr = (en: string, pt: string, es: string, de: string): I18n => ({en,pt,es,de});
export const ui = {
  start: tr("Begin the journey","Começar a jornada","Comenzar el viaje","Die Reise beginnen"),
  intro: tr("There is more than one way to love.","Existe mais de uma forma de amar.","Hay más de una forma de amar.","Es gibt mehr als eine Art zu lieben."),
  introSub: tr("A quiet journey into the spaces between us. No right answers. No fixed labels.","Uma jornada pelos espaços entre nós. Sem respostas certas. Sem rótulos definitivos.","Un viaje por los espacios entre nosotros. Sin respuestas correctas ni etiquetas fijas.","Eine Reise durch die Räume zwischen uns. Keine richtigen Antworten. Keine festen Etiketten."),
  explore: tr("Explore","Explorar","Explorar","Entdecken"),
  back: tr("Back","Voltar","Atrás","Zurück"),
  next: tr("Continue","Continuar","Continuar","Weiter"),
  skip: tr("Skip this moment","Pular este momento","Saltar este momento","Diesen Moment überspringen"),
  sound: tr("Sound","Som","Sonido","Ton"),
  reduced: tr("Reduced motion","Reduzir movimento","Reducir movimiento","Bewegung reduzieren"),
  chapters: tr("The journey","A jornada","El viaje","Die Reise"),
  chapter0: tr("The beginning","O começo","El comienzo","Der Anfang"),
  chapter1: tr("The space between","O espaço entre nós","El espacio entre nosotros","Der Raum dazwischen"),
  chapter2: tr("New directions","Novos caminhos","Nuevos caminos","Neue Wege"),
  chapterDesc0: tr("What shaped your world","O que moldou seu mundo","Lo que formó tu mundo","Was deine Welt geprägt hat"),
  chapterDesc1: tr("How connection feels","Como a conexão é sentida","Cómo se siente la conexión","Wie sich Nähe anfühlt"),
  chapterDesc2: tr("What you wish to explore","O que deseja explorar","Lo que deseas explorar","Was du entdecken möchtest"),
  companion: tr("A note from NORA","Uma nota de NORA","Una nota de NORA","Eine Notiz von NORA"),
  note0: tr("There is no need to have everything figured out. We can begin here.","Você não precisa entender tudo agora. Podemos começar aqui.","No tienes que tenerlo todo resuelto. Podemos empezar aquí.","Du musst nicht alles verstanden haben. Wir können hier beginnen."),
  note1: tr("Sometimes closeness and distance exist in the same heart.","Às vezes, proximidade e distância existem no mesmo coração.","A veces la cercanía y la distancia conviven en el mismo corazón.","Manchmal wohnen Nähe und Distanz im selben Herzen."),
  note2: tr("Not every path needs a destination today.","Nem todo caminho precisa de um destino hoje.","No todos los caminos necesitan un destino hoy.","Nicht jeder Weg braucht heute ein Ziel."),
  reflection: tr("Your inner landscape","Sua paisagem interior","Tu paisaje interior","Deine innere Landschaft"),
  reflectionSub: tr("A beginning, not a verdict.","Um começo, não um veredito.","Un comienzo, no un veredicto.","Ein Anfang, kein Urteil."),
  refDesc: tr("Here are a few threads from what you shared. They are possibilities to consider, not a diagnosis.","Alguns fios do que você compartilhou. São possibilidades de reflexão, não um diagnóstico.","Algunos hilos de lo que compartiste. Son posibilidades para explorar, no un diagnóstico.","Einige Fäden aus deinen Antworten. Möglichkeiten zum Nachdenken, keine Diagnose."),
  noAnswers: tr("You chose to keep some things to yourself. There is still a journey here, and nothing to prove.","Você escolheu guardar algumas coisas para si. Ainda há uma jornada aqui, sem nada a provar.","Has elegido guardar algunas cosas para ti. Aquí sigue habiendo un camino, sin nada que demostrar.","Du hast manches für dich behalten. Auch darin liegt ein Weg, ganz ohne Beweis."),
  reflectionPrompt: tr("A question to carry with you","Uma pergunta para levar com você","Una pregunta para llevar contigo","Eine Frage für deinen Weg"),
  reflectionQuestion: tr("Where in your life do you feel free to be close and still be yourself?","Onde você se sente livre para estar perto e continuar sendo você?","¿Dónde te sientes libre de estar cerca y seguir siendo tú?","Wo kannst du Nähe zulassen und trotzdem du selbst bleiben?"),
  startAgain: tr("Begin again","Começar novamente","Volver a empezar","Noch einmal beginnen"),
  exploreMap: tr("Explore the map","Explorar o mapa","Explorar el mapa","Karte entdecken"),
  optional: tr("Choose what feels right. You can always skip.","Escolha o que fizer sentido. Você pode pular.","Elige lo que te parezca adecuado. Siempre puedes saltar.","Wähle, was sich richtig anfühlt. Du kannst überspringen."),
  reflectionLink: tr("View my reflection","Ver minha reflexão","Ver mi reflexión","Meine Reflexion ansehen"),
  privacy: tr("Your answers stay in this browser session. No account is needed.","Suas respostas ficam nesta sessão do navegador. Não é preciso criar uma conta.","Tus respuestas permanecen en esta sesión del navegador. No necesitas una cuenta.","Deine Antworten bleiben in dieser Browsersitzung. Kein Konto erforderlich."),
  pause: tr("Take a moment. The path is not a race.","Respire um instante. O caminho não é uma corrida.","Tómate un momento. El camino no es una carrera.","Nimm dir einen Moment. Der Weg ist kein Rennen."),
  about: tr("About this journey","Sobre esta jornada","Sobre este viaje","Über diese Reise"),
  aboutText: tr("NORA is an artistic reflection experience. It does not diagnose, provide therapy, or infer personality from sounds or images. Every personal question is optional.","NORA é uma experiência artística de reflexão. Não oferece diagnóstico nem terapia, e não deduz personalidade de sons ou imagens. Todas as perguntas são opcionais.","NORA es una experiencia artística de reflexión. No diagnostica ni ofrece terapia, ni infiere personalidad de sonidos o imágenes. Todas las preguntas son opcionales.","NORA ist eine künstlerische Reflexion. Sie stellt keine Diagnosen und leitet keine Persönlichkeit aus Klängen oder Bildern ab. Jede persönliche Frage ist freiwillig."),
  settings: tr("Settings","Configurações","Ajustes","Einstellungen"),
  menu: tr("Open menu","Abrir menu","Abrir menú","Menü öffnen"),
  close: tr("Close","Fechar","Cerrar","Schließen"),
  revisit: tr("You can return to this at your own pace.","Você pode voltar no seu próprio ritmo.","Puedes volver a tu propio ritmo.","Du kannst in deinem eigenen Tempo zurückkehren.")
};
const opt = (id: string, en:string,pt:string,es:string,de:string) => ({id,label:tr(en,pt,es,de)});
export const questions: Question[] = [
  {id:"NORA-04",chapter:0,kind:"multi",title:tr("What words describe the world you grew up in?","Que palavras descrevem o mundo em que você cresceu?","¿Qué palabras describen el mundo en el que creciste?","Welche Worte beschreiben die Welt, in der du aufgewachsen bist?"),options:[
    opt("nurture","Warm and supportive","Acolhedor e solidário","Cálido y acogedor","Warm und unterstützend"),opt("uncertain","Unpredictable","Imprevisível","Impredecible","Unberechenbar"),opt("demanding","Demanding","Exigente","Exigente","Anspruchsvoll"),opt("lonely","Sometimes lonely","Às vezes solitário","A veces solitario","Manchmal einsam"),opt("mixed","A mixture of many things","Uma mistura de muitas coisas","Una mezcla de muchas cosas","Eine Mischung aus vielem")
  ]},
  {id:"NORA-25",chapter:0,kind:"single",theme:"self",title:tr("When things go wrong, how do you usually speak to yourself?","Quando algo dá errado, como você costuma falar consigo?","Cuando algo sale mal, ¿cómo sueles hablarte?","Wie sprichst du mit dir selbst, wenn etwas schiefgeht?"),options:[
    opt("kind","With kindness","Com gentileza","Con amabilidad","Mit Freundlichkeit"),opt("critical","With criticism","Com críticas","Con críticas","Mit Kritik"),opt("varies","It depends on the day","Depende do dia","Depende del día","Je nach Tag"),opt("unsure","I'm not sure","Não sei ao certo","No estoy seguro/a","Ich bin mir nicht sicher")
  ]},
  {id:"NORA-16",chapter:1,kind:"multi",theme:"closeness",title:tr("When you grow close to someone, what feels familiar?","Quando você se aproxima de alguém, o que parece familiar?","Cuando te acercas a alguien, ¿qué te resulta familiar?","Wenn du jemandem nahekommst, was kommt dir bekannt vor?"),options:[
    opt("welcome","I welcome the closeness","Eu acolho a proximidade","Recibo bien la cercanía","Ich begrüße die Nähe"),opt("space","I need room to breathe","Preciso de espaço para respirar","Necesito espacio para respirar","Ich brauche Raum zum Atmen"),opt("worry","I worry about losing them","Tenho medo de perder a pessoa","Me preocupa perder a esa persona","Ich sorge mich, sie zu verlieren"),opt("guard","I take time to trust","Preciso de tempo para confiar","Necesito tiempo para confiar","Ich brauche Zeit, um zu vertrauen"),opt("depends","It depends on the person","Depende da pessoa","Depende de la persona","Es hängt von der Person ab")
  ]},
  {id:"NORA-18",chapter:1,kind:"multi",theme:"distance",title:tr("When someone pulls away, what happens inside you?","Quando alguém se afasta, o que acontece dentro de você?","Cuando alguien se aleja, ¿qué sucede dentro de ti?","Was passiert in dir, wenn sich jemand zurückzieht?"),options:[
    opt("understand","I want to understand","Quero compreender","Quiero entender","Ich möchte verstehen"),opt("uncertain","I feel uncertain","Sinto insegurança","Siento incertidumbre","Ich fühle Unsicherheit"),opt("respect","I make room for their space","Respeito seu espaço","Respeto su espacio","Ich respektiere ihren Raum"),opt("withdraw","I pull away too","Eu também me afasto","Yo también me alejo","Ich ziehe mich ebenfalls zurück"),opt("relief","Sometimes I feel relieved","Às vezes sinto alívio","A veces siento alivio","Manchmal bin ich erleichtert")
  ]},
  {id:"NORA-23",chapter:1,kind:"single",theme:"expression",title:tr("Sometimes I feel something before I can find words for it.","Às vezes sinto algo antes de encontrar palavras para isso.","A veces siento algo antes de encontrar palabras para expresarlo.","Manchmal fühle ich etwas, bevor ich Worte dafür finde."),subtitle:tr("How familiar is that feeling?","O quanto isso é familiar?","¿Qué tan familiar te resulta?","Wie vertraut ist dir das?"),options:[
    opt("very","Very familiar","Muito familiar","Muy familiar","Sehr vertraut"),opt("somewhat","Somewhat familiar","Um pouco familiar","Algo familiar","Etwas vertraut"),opt("rarely","Not very familiar","Pouco familiar","Poco familiar","Nicht sehr vertraut"),opt("varies","It depends","Depende","Depende","Es kommt darauf an")
  ]},
  {id:"NORA-17",chapter:1,kind:"single",theme:"boundaries",title:tr("Have you ever stayed connected even when the relationship was hurting you?","Você já manteve uma conexão mesmo quando ela te machucava?","¿Has mantenido una conexión aunque la relación te hiciera daño?","Bist du schon einmal in Verbindung geblieben, obwohl die Beziehung dir wehgetan hat?"),options:[
    opt("often","Often","Frequentemente","A menudo","Oft"),opt("sometimes","Sometimes","Às vezes","A veces","Manchmal"),opt("rarely","Rarely","Raramente","Rara vez","Selten"),opt("unsure","I'm not sure","Não sei ao certo","No estoy seguro/a","Ich bin mir nicht sicher")
  ]},
  {id:"NORA-26",chapter:2,kind:"multi",theme:"change",title:tr("What would you like to discover on this journey?","O que gostaria de descobrir nesta jornada?","¿Qué te gustaría descubrir en este viaje?","Was möchtest du auf dieser Reise entdecken?"),options:[
    opt("connection","How I connect with people","Como me conecto com as pessoas","Cómo conecto con las personas","Wie ich Verbindung erlebe"),opt("self","How to be kinder to myself","Como ser mais gentil comigo","Cómo tratarme con más cariño","Wie ich freundlicher zu mir bin"),opt("words","How to express my feelings","Como expressar meus sentimentos","Cómo expresar mis sentimientos","Wie ich Gefühle ausdrücke"),opt("boundaries","How to care for my boundaries","Como cuidar dos meus limites","Cómo cuidar mis límites","Wie ich meine Grenzen achte"),opt("curiosity","I'm simply curious","Tenho apenas curiosidade","Simplemente tengo curiosidad","Ich bin einfach neugierig")
  ]},
  {id:"NORA-27",chapter:2,kind:"single",title:tr("What pace feels possible for you?","Qual ritmo parece possível para você?","¿Qué ritmo te parece posible?","Welches Tempo fühlt sich für dich möglich an?"),options:[
    opt("today","A moment today","Um momento hoje","Un momento hoy","Ein Moment heute"),opt("slow","A little at a time","Um pouco de cada vez","Poco a poco","Schritt für Schritt"),opt("open","I'll choose as I go","Vou escolher ao longo do caminho","Elegiré sobre la marcha","Ich entscheide unterwegs")
  ]}
];
export const reflectionTexts = {
  self: tr("You mentioned a critical inner voice at difficult moments. That may be worth meeting with curiosity, rather than another judgment.","Você mencionou uma voz crítica em momentos difíceis. Talvez valha observá-la com curiosidade, sem mais julgamentos.","Mencionaste una voz crítica en momentos difíciles. Tal vez merezca curiosidad, no más juicio.","Du hast eine kritische innere Stimme in schwierigen Momenten beschrieben. Vielleicht verdient sie Neugier statt weiterer Bewertung."),
  closeness: tr("You described welcoming connection and also needing your own space. Those needs can coexist.","Você descreveu acolher conexões e também precisar do seu espaço. Essas necessidades podem coexistir.","Describiste el deseo de cercanía y la necesidad de espacio. Ambas pueden coexistir.","Du hast Nähe und das Bedürfnis nach Raum beschrieben. Beides kann zusammen bestehen."),
  distance: tr("When someone becomes distant, uncertainty may appear. Your answers don't tell us why, but they offer a question to explore.","Quando alguém se distancia, pode surgir insegurança. Suas respostas não dizem por quê, mas abrem uma reflexão.","Cuando alguien se distancia, puede aparecer incertidumbre. Tus respuestas no explican por qué, pero invitan a reflexionar.","Wenn sich jemand entfernt, kann Unsicherheit entstehen. Deine Antworten erklären nicht warum, eröffnen aber eine Frage."),
  expression: tr("You said that sometimes feelings arrive before words. Taking time to speak can also be a way of caring for what matters.","Você contou que às vezes os sentimentos chegam antes das palavras. Levar tempo para falar também pode ser uma forma de cuidado.","Dijiste que a veces los sentimientos llegan antes que las palabras. Tomarte tiempo puede ser una forma de cuidar.","Du hast gesagt, dass Gefühle manchmal vor den Worten kommen. Sich Zeit zu nehmen kann ebenfalls Fürsorge sein."),
  boundaries: tr("You mentioned sometimes remaining in a connection that hurts. Your safety and boundaries matter, whatever happens next.","Você mencionou às vezes permanecer numa conexão que machuca. Sua segurança e seus limites importam.","Mencionaste a veces permanecer en una relación dolorosa. Tu seguridad y tus límites importan.","Du hast beschrieben, manchmal in schmerzhaften Verbindungen zu bleiben. Deine Sicherheit und Grenzen zählen."),
  change: tr("You have named something you'd like to explore. That intention can be a beginning, without needing a deadline.","Você nomeou algo que gostaria de explorar. Essa intenção pode ser um começo, sem prazo.","Has nombrado algo que deseas explorar. Esa intención puede ser un comienzo, sin plazo.","Du hast etwas benannt, das du erkunden möchtest. Das kann ein Anfang sein, ohne Frist.")
};

/** Apply reviewed Airtable editorial overrides at build time; code defaults remain complete. */
const editorial = airtableCopy as Record<string, Partial<I18n>>;
for (const question of questions) {
  const values = editorial[`question.${question.id}.title`];
  if (!values) continue;
  for (const language of ["en","pt","es","de"] as Locale[]) {
    const translated = values[language];
    if (typeof translated === "string" && translated.trim()) question.title[language] = translated;
  }
}
