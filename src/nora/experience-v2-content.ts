
import { tr, type I18n, type Locale } from "./content";

export type Path = "closeness" | "distance" | "self";
export type Prompt = {
  id:string; chapter: "threshold"|"pattern"; kind:"single"|"multi";
  question:I18n; cue?:I18n; answers:{id:string; text:I18n}[];
};
const answer=(id:string,en:string,pt:string,es:string,de:string)=>({id,text:tr(en,pt,es,de)});
export const script={
  arrivalOverline:tr("A DIFFERENT KIND OF JOURNEY","UMA JORNADA DIFERENTE","UN VIAJE DIFERENTE","EINE ANDERE REISE"),
  arrivalTitle:tr("What if love has more than one shape?","E se o amor tiver mais de uma forma?","¿Y si el amor tuviera más de una forma?","Was, wenn Liebe mehr als eine Form hat?"),
  arrivalText:tr("Some connections bring us closer. Others reveal the distance we carry inside.","Algumas conexões nos aproximam. Outras revelam a distância que carregamos.","Algunas conexiones nos acercan. Otras revelan la distancia que llevamos dentro.","Manche Verbindungen bringen uns näher. Andere zeigen die Distanz in uns."),
  begin:tr("Enter the journey","Entrar na jornada","Entrar en el viaje","Die Reise beginnen"),
  threshold:tr("THE FIRST DOOR","A PRIMEIRA PORTA","LA PRIMERA PUERTA","DIE ERSTE TÜR"),
  thresholdTitle:tr("Where does your curiosity begin?","Onde começa sua curiosidade?","¿Dónde comienza tu curiosidad?","Wo beginnt deine Neugier?"),
  choose:tr("Choose a direction. It won't define you.","Escolha uma direção. Ela não define você.","Elige una dirección. No te define.","Wähle eine Richtung. Sie definiert dich nicht."),
  closer:tr("When someone comes close","Quando alguém se aproxima","Cuando alguien se acerca","Wenn dir jemand nahekommt"),
  away:tr("When someone moves away","Quando alguém se afasta","Cuando alguien sich entfernt","Wenn sich jemand entfernt"),
  own:tr("When I am with myself","Quando estou comigo","Cuando estoy conmigo","Wenn ich mit mir selbst bin"),
  observe:tr("A MOMENT TO NOTICE","UM MOMENTO PARA NOTAR","UN MOMENTO PARA NOTAR","EIN MOMENT ZUM INNEHALTEN"),
  onward:tr("Follow this thread","Seguir este fio","Seguir este hilo","Diesem Faden folgen"),
  continue:tr("Continue","Continuar","Continuar","Weiter"),
  skip:tr("Pass for now","Passar por enquanto","Pasar por ahora","Für jetzt überspringen"),
  back:tr("Back","Voltar","Volver","Zurück"),
  open:tr("A FIRST GLIMPSE","UM PRIMEIRO VISLUMBRE","UN PRIMER VISTAZO","EIN ERSTER BLICK"),
  glimpseIntro:tr("Something worth noticing","Algo que vale observar","Algo que vale la pena observar","Etwas, das Aufmerksamkeit verdient"),
  glimpseBody:tr("This is an early clue, not an explanation of who you are. There may be other reasons for what you feel.","Esta é uma pista inicial, não uma explicação de quem você é. Pode haver outras razões para o que sente.","Es una pista inicial, no una explicación de quién eres. Puede haber otras razones para lo que sientes.","Dies ist eine erste Spur, keine Erklärung dafür, wer du bist. Es kann andere Gründe geben."),
  deeper:tr("Look a little closer","Olhar um pouco mais de perto","Mirar un poco más de cerca","Etwas genauer hinsehen"),
  landscape:tr("YOUR INNER LANDSCAPE","SUA PAISAGEM INTERIOR","TU PAISAJE INTERIOR","DEINE INNERE LANDSCHAFT"),
  resultTitle:tr("There is more than one truth in a feeling.","Há mais de uma verdade num sentimento.","Hay más de una verdad en un sentimiento.","In einem Gefühl steckt mehr als eine Wahrheit."),
  evidence:tr("WHAT YOU SHARED","O QUE VOCÊ COMPARTILHOU","LO QUE COMPARTISTE","WAS DU GETEILT HAST"),
  possibility:tr("ONE POSSIBILITY","UMA POSSIBILIDADE","UNA POSIBILIDAD","EINE MÖGLICHKEIT"),
  question:tr("TAKE THIS WITH YOU","LEVE ISTO COM VOCÊ","LLÉVATE ESTO","NIMM DIES MIT"),
  noEvidence:tr("You kept some things private. NORA won't invent a story about you.","Você guardou algumas coisas para si. NORA não vai inventar sua história.","Guardaste algunas cosas para ti. NORA no inventará tu historia.","Du hast manches für dich behalten. NORA erfindet keine Geschichte über dich."),
  free:tr("Your first reflection is yours, freely.","Sua primeira reflexão é sua, gratuitamente.","Tu primera reflexión es tuya, gratis.","Deine erste Reflexion gehört dir, kostenlos."),
  nextWorld:tr("Another world awaits","Outro mundo espera","Otro mundo te espera","Eine andere Welt wartet"),
  nextDesc:tr("Return to explore trust, boundaries and the changing forms of love. No payment or account is required for this journey.","Volte para explorar confiança, limites e novas formas de amor. Esta jornada não exige pagamento nem conta.","Vuelve para explorar confianza, límites y otras formas de amor. Este viaje no requiere pago ni cuenta.","Kehre zurück und erkunde Vertrauen, Grenzen und die Formen der Liebe. Keine Zahlung, kein Konto nötig."),
  restart:tr("Begin another path","Começar outro caminho","Comenzar otro camino","Einen anderen Weg beginnen"),
  soundOff:tr("Sound is off","Som desligado","Sonido desactivado","Ton ausgeschaltet"),
  soundOn:tr("Sound is on","Som ligado","Sonido activado","Ton eingeschaltet"),
  context:tr("Your answers are not a diagnosis. You can skip any moment.","Suas respostas não são um diagnóstico. Você pode pular qualquer momento.","Tus respuestas no son un diagnóstico. Puedes omitir cualquier momento.","Deine Antworten sind keine Diagnose. Du kannst jederzeit überspringen."),
  paths:tr("Choose a way through","Escolha seu caminho","Elige tu camino","Wähle deinen Weg"),
  clear:tr("Start over","Recomeçar","Empezar de nuevo","Neu beginnen"),
  language:tr("Language","Idioma","Idioma","Sprache"),
  menu:tr("Menu","Menu","Menú","Menü"),
  reduceMotion:tr("Reduce motion","Reduzir movimento","Reducir movimiento","Bewegung reduzieren"),
  about:tr("About NORA","Sobre NORA","Acerca de NORA","Über NORA"),
  privacy:tr("Your answers stay in this browser session and are not sent to Airtable.","Suas respostas ficam nesta sessão e não são enviadas ao Airtable.","Tus respuestas permanecen en esta sesión y no se envían a Airtable.","Deine Antworten bleiben in dieser Sitzung und werden nicht an Airtable gesendet."),
  soundHint:tr("Audio is optional and silent by default.","Áudio opcional e desligado por padrão.","Audio opcional y desactivado por defecto.","Audio ist optional und standardmäßig aus."),
  limited:tr("You might feel differently with different people. NORA cannot know the reason from a few answers.","Você pode sentir coisas diferentes com pessoas diferentes. NORA não pode saber a razão com poucas respostas.","Puedes sentir cosas diferentes con distintas personas. NORA no puede saber por qué a partir de pocas respuestas.","Bei verschiedenen Menschen kannst du unterschiedlich fühlen. NORA kann den Grund aus wenigen Antworten nicht kennen.")
};
export const scenes:Prompt[]=[
{id:"DISTANCE-01",chapter:"threshold",kind:"single",
 question:tr("Someone you care about becomes quieter. What arrives first?","Alguém de quem você gosta fica mais distante. O que vem primeiro?","Alguien que te importa se vuelve más distante. ¿Qué aparece primero?","Jemand, der dir wichtig ist, wird stiller. Was spürst du zuerst?"),
 cue:tr("Imagine a message unanswered. A little more silence than usual.","Imagine uma mensagem sem resposta. Um silêncio maior que o normal.","Imagina un mensaje sin respuesta. Un silencio más largo de lo habitual.","Stell dir eine Nachricht ohne Antwort vor. Etwas mehr Stille als sonst."),
 answers:[answer("concern","A need to understand","Vontade de compreender","Necesidad de entender","Das Bedürfnis zu verstehen"),answer("worry","Fear that something changed","Receio de que algo mudou","Temor de que algo cambió","Angst, dass sich etwas verändert hat"),answer("room","I let them have space","Deixo a pessoa ter seu espaço","Le doy su espacio","Ich lasse Raum"),answer("retreat","I retreat as well","Eu também me afasto","Yo también me alejo","Ich ziehe mich ebenfalls zurück")]},
{id:"CLOSENESS-01",chapter:"threshold",kind:"single",
 question:tr("Someone wants to know you more deeply. Which feeling is closest?","Alguém quer te conhecer mais profundamente. Qual sentimento aparece?","Alguien quiere conocerte más profundamente. ¿Qué sientes?","Jemand möchte dich tiefer kennenlernen. Was fühlst du?"),
 cue:tr("Not a stranger. Someone whose presence matters.","Não é um estranho. É alguém cuja presença importa.","No es alguien desconocido. Es una persona importante.","Kein Fremder. Jemand, dessen Gegenwart zählt."),
 answers:[answer("open","I want to open the door","Quero abrir a porta","Quiero abrir la puerta","Ich möchte die Tür öffnen"),answer("slow","I need time to feel safe","Preciso de tempo para me sentir seguro","Necesito tiempo para sentirme a salvo","Ich brauche Zeit, um mich sicher zu fühlen"),answer("intense","I want closeness, almost urgently","Quero proximidade, quase urgentemente","Quiero cercanía, casi con urgencia","Ich wünsche mir Nähe, fast dringend"),answer("unsure","I don't yet know what I want","Ainda não sei o que quero","Aún no sé lo que quiero","Ich weiß noch nicht, was ich will")]},
{id:"SELF-01",chapter:"threshold",kind:"single",
 question:tr("When you disappoint yourself, whose voice do you hear?","Quando você se decepciona, que voz escuta?","Cuando te decepcionas, ¿qué voz escuchas?","Wenn du dich selbst enttäuschst, welche Stimme hörst du?"),
 cue:tr("Think of a small mistake. Nothing dramatic.","Pense em um pequeno erro. Nada dramático.","Piensa en un pequeño error. Nada dramático.","Denk an einen kleinen Fehler. Nichts Dramatisches."),
 answers:[answer("kind","One that gives me room to learn","Uma que me dá espaço para aprender","Una que me deja aprender","Eine, die mir Raum zum Lernen gibt"),answer("critic","A demanding, critical voice","Uma voz exigente e crítica","Una voz exigente y crítica","Eine fordernde, kritische Stimme"),answer("someone","Words that sound like someone else","Palavras que lembram outra pessoa","Palabras que suenan a otra persona","Worte, die nach jemand anderem klingen"),answer("varies","It changes depending on the day","Muda dependendo do dia","Cambia según el día","Das ändert sich je nach Tag")]},
{id:"COMMON-02",chapter:"threshold",kind:"single",
 question:tr("When something matters emotionally, what is hardest?","Quando algo importa emocionalmente, o que é mais difícil?","Cuando algo importa emocionalmente, ¿qué es lo más difícil?","Wenn etwas emotional wichtig ist, was fällt dir am schwersten?"),
 answers:[answer("ask","Asking for what I need","Pedir o que preciso","Pedir lo que necesito","Um das zu bitten, was ich brauche"),answer("trust","Trusting that I can be understood","Confiar que posso ser compreendido","Confiar en que puedo ser entendido","Zu vertrauen, dass ich verstanden werde"),answer("words","Finding the words","Encontrar as palavras","Encontrar las palabras","Die Worte zu finden"),answer("limits","Knowing when to draw a line","Saber quando estabelecer limites","Saber cuándo poner límites","Zu wissen, wann ich eine Grenze ziehe")]},
{id:"COMMON-03",chapter:"pattern",kind:"single",
 question:tr("Think of a connection that felt complicated. What did you protect?","Pense numa conexão complicada. O que você protegeu?","Piensa en un vínculo complicado. ¿Qué protegías?","Denk an eine komplizierte Verbindung. Was hast du geschützt?"),
 answers:[answer("peace","The peace between us","A paz entre nós","La paz entre nosotros","Den Frieden zwischen uns"),answer("self","My own space","Meu próprio espaço","Mi propio espacio","Meinen eigenen Raum"),answer("hope","The possibility it could work","A possibilidade de dar certo","La posibilidad de que funcionara","Die Hoffnung, dass es klappt"),answer("dignity","My sense of dignity","Meu senso de dignidade","Mi dignidad","Meine Würde")]},
{id:"COMMON-04",chapter:"pattern",kind:"single",
 question:tr("What happens when a feeling has no easy answer?","O que acontece quando um sentimento não tem resposta fácil?","¿Qué pasa cuando un sentimiento no tiene respuesta fácil?","Was geschieht, wenn ein Gefühl keine einfache Antwort hat?"),
 answers:[answer("sit","I can stay with uncertainty","Consigo ficar com a incerteza","Puedo convivir con la incertidumbre","Ich kann bei der Unsicherheit bleiben"),answer("solve","I try to solve it immediately","Tento resolver logo","Intento resolverlo de inmediato","Ich versuche es sofort zu lösen"),answer("silence","I go quiet","Fico em silêncio","Me quedo en silencio","Ich werde still"),answer("reach","I reach for someone","Procuro alguém","Busco a alguien","Ich suche jemanden")]},
{id:"COMMON-05",chapter:"pattern",kind:"multi",
 question:tr("What would you like to understand better?","O que você gostaria de compreender melhor?","¿Qué te gustaría entender mejor?","Was möchtest du besser verstehen?"),
 answers:[answer("distance","The space between two people","O espaço entre duas pessoas","La distancia entre dos personas","Den Raum zwischen zwei Menschen"),answer("voice","How to say what I feel","Como dizer o que sinto","Cómo decir lo que siento","Wie ich meine Gefühle ausdrücke"),answer("care","How to care without losing myself","Como cuidar sem me perder","Cómo cuidar sin perderme","Wie ich für andere sorge, ohne mich zu verlieren"),answer("change","Why love can change shape","Por que o amor muda de forma","Por qué el amor puede cambiar de forma","Warum Liebe ihre Form verändern kann")]}
];
export const openingFor:Record<Path,I18n>={
  closeness:tr("Closeness can be wanted and unsettling at once.","A proximidade pode ser desejada e desconcertante ao mesmo tempo.","La cercanía puede desearse y desconcertar a la vez.","Nähe kann erwünscht und beunruhigend zugleich sein."),
  distance:tr("Sometimes the silence between people becomes louder than words.","Às vezes o silêncio entre pessoas fica mais alto que as palavras.","A veces el silencio entre personas pesa más que las palabras.","Manchmal wird die Stille zwischen Menschen lauter als Worte."),
  self:tr("The relationship you carry everywhere is the one with yourself.","A relação que você leva para todo lugar é a relação consigo.","La relación que llevas a todas partes es la relación contigo.","Die Beziehung, die du überallhin mitnimmst, ist die zu dir selbst.")
};
export const clue:Record<string,{title:I18n;body:I18n;reflection:I18n}>={
  worry:{title:tr("When silence feels like a signal","Quando o silêncio parece um sinal","Cuando el silencio parece una señal","Wenn Stille wie ein Signal wirkt"),body:tr("You noticed a fear that something had changed. That may be worth exploring alongside what you actually know.","Você percebeu o receio de uma mudança. Vale explorar isso junto ao que realmente sabe.","Notaste el temor de que algo haya cambiado. Vale la pena explorar lo que realmente sabes.","Du hast die Sorge vor Veränderung bemerkt. Es lohnt sich, sie neben das zu stellen, was du wirklich weißt."),reflection:tr("When contact changes, what is a fact — and what is a possibility?","Quando o contato muda, o que é fato e o que é possibilidade?","Cuando cambia el contacto, ¿qué es un hecho y qué es una posibilidad?","Wenn sich Kontakt verändert: Was ist Tatsache und was Möglichkeit?")},
  retreat:{title:tr("Distance may have more than one purpose","A distância pode ter mais de uma função","La distancia puede tener más de un sentido","Abstand kann mehr als einen Zweck haben"),body:tr("You said you sometimes step back when another person does. That might protect space, reduce uncertainty, or mean something else entirely.","Você disse que às vezes também se afasta. Isso pode proteger seu espaço, reduzir incerteza ou ter outro sentido.","Dijiste que a veces también te alejas. Puede proteger tu espacio, reducir incertidumbre o significar otra cosa.","Du hast gesagt, du ziehst dich manchmal ebenfalls zurück. Das kann Raum schützen, Unsicherheit verringern oder etwas anderes bedeuten."),reflection:tr("What does distance give you in that moment?","O que a distância lhe oferece naquele momento?","¿Qué te aporta la distancia en ese momento?","Was gibt dir der Abstand in diesem Moment?")},
  slow:{title:tr("Time can be a form of care","O tempo pode ser uma forma de cuidado","El tiempo puede ser una forma de cuidado","Zeit kann eine Form der Fürsorge sein"),body:tr("You need time before opening up. That alone says nothing about your ability to love or trust.","Você precisa de tempo para se abrir. Isso não define sua capacidade de amar ou confiar.","Necesitas tiempo para abrirte. Eso no define tu capacidad de amar o confiar.","Du brauchst Zeit, dich zu öffnen. Das sagt nichts über deine Fähigkeit zu lieben oder zu vertrauen."),reflection:tr("What would make closeness feel safer, without rushing it?","O que tornaria a proximidade mais segura, sem pressa?","¿Qué haría más segura la cercanía, sin prisa?","Was würde Nähe sicherer machen, ohne Eile?")},
  critic:{title:tr("The voice you live with matters","A voz com que você vive importa","La voz con la que vives importa","Die Stimme, mit der du lebst, zählt"),body:tr("You described an inner critic. Rather than judging it, it may help to notice when it appears and what it asks of you.","Você descreveu uma voz crítica interior. Pode ser útil notar quando aparece e o que exige.","Describiste una voz crítica interior. Puede ayudar observar cuándo aparece y qué te exige.","Du hast eine innere kritische Stimme beschrieben. Vielleicht hilft es zu bemerken, wann sie erscheint und was sie fordert."),reflection:tr("Would you speak this way to someone you love?","Você falaria assim com alguém que ama?","¿Hablarías así a alguien que amas?","Würdest du so mit einem geliebten Menschen sprechen?")}
};
export function firstClue(path:Path, answers:Record<string,string[]>){
 const first=answers[path==="closeness"?"CLOSENESS-01":path==="distance"?"DISTANCE-01":"SELF-01"]?.[0];
 return (first&&clue[first])??{
 title:tr("A feeling is not a fixed identity","Um sentimento não é uma identidade fixa","Un sentimiento no es una identidad fija","Ein Gefühl ist keine feste Identität"),
 body:tr("Your first answers give us a direction, not a conclusion. We can look at the situation from more than one side.","Suas primeiras respostas indicam uma direção, não uma conclusão. Podemos olhar por mais de um ângulo.","Tus primeras respuestas nos dan una dirección, no una conclusión. Podemos mirar desde más de un lado.","Deine ersten Antworten zeigen eine Richtung, keinen Schluss. Wir können aus mehreren Blickwinkeln schauen."),
 reflection:tr("What else might be true about this moment?","O que mais pode ser verdade neste momento?","¿Qué más podría ser cierto en este momento?","Was könnte in diesem Moment noch wahr sein?")
 };
}
export function questionSequence(path:Path){
 const start=path==="distance"?"DISTANCE-01":path==="closeness"?"CLOSENESS-01":"SELF-01";
 return [scenes.find(p=>p.id===start)!, ...scenes.filter(p=>p.id.startsWith("COMMON-"))];
}
export function localized(text:I18n,lang:Locale){return text[lang];}

export function outcomeLayer(answers:Record<string,string[]>){
 const has=(q:string,id:string)=>answers[q]?.includes(id)??false;
 let pattern: I18n;
 if(has("COMMON-02","words") && has("COMMON-04","silence")){
  pattern=tr("You selected both finding words and becoming quiet when feelings have no easy answer. It may help to distinguish needing time from being unable to speak.","Você escolheu tanto a dificuldade de encontrar palavras quanto o silêncio diante de sentimentos complexos. Pode ajudar distinguir precisar de tempo de não conseguir falar.","Elegiste tanto la dificultad de encontrar palabras como el silencio ante sentimientos complejos. Puede ayudar distinguir necesitar tiempo de no poder hablar.","Du hast Schwierigkeiten mit Worten und Rückzug in Stille beschrieben. Es könnte helfen, Zeitbedarf von Sprachlosigkeit zu unterscheiden.");
 }else if(has("COMMON-02","ask") && has("COMMON-03","peace")){
  pattern=tr("You named asking for your needs as difficult, and you chose protecting peace between people. Those two answers invite a question: whose needs become quieter when harmony matters?","Você disse que pedir o que precisa é difícil e que protege a paz entre as pessoas. Isso convida à pergunta: quais necessidades ficam em silêncio quando a harmonia importa?","Dijiste que pedir lo que necesitas es difícil y que proteges la paz entre las personas. ¿Qué necesidades quedan en silencio cuando importa la armonía?","Du hast Schwierigkeiten beschrieben, um Bedürfnisse zu bitten, und den Frieden zwischen Menschen zu schützen. Welche Bedürfnisse werden leiser, wenn Harmonie zählt?");
 }else if(has("COMMON-03","hope") && has("COMMON-04","solve")){
  pattern=tr("You chose protecting the possibility of a connection and trying to solve uncertainty quickly. Perhaps hope and the need for an answer sometimes pull in the same direction.","Você escolheu proteger a possibilidade de uma conexão e resolver a incerteza rapidamente. Talvez a esperança e a busca por resposta caminhem juntas às vezes.","Elegiste proteger la posibilidad de una conexión y resolver rápido la incertidumbre. Tal vez la esperanza y la necesidad de respuesta a veces vayan juntas.","Du hast Hoffnung auf eine Verbindung und schnelles Lösen von Unsicherheit gewählt. Vielleicht ziehen Hoffnung und Antwortsuche manchmal in dieselbe Richtung.");
 }else if(has("COMMON-03","self") && has("COMMON-04","sit")){
  pattern=tr("You described protecting your own space while being able to sit with uncertainty. Those answers suggest that giving yourself room is important in the situations you recalled.","Você descreveu proteger seu espaço e conseguir ficar com a incerteza. Essas respostas indicam que seu espaço importa nas situações lembradas.","Describiste proteger tu espacio y convivir con la incertidumbre. Esas respuestas indican que el espacio propio importa en las situaciones que recordaste.","Du hast beschrieben, deinen Raum zu schützen und Unsicherheit auszuhalten. Dein eigener Raum scheint in den erinnerten Situationen wichtig zu sein.");
 }else if(has("COMMON-02","limits") || has("COMMON-03","dignity")){
  pattern=tr("You drew attention to boundaries or dignity. A useful next step may be exploring the difference between protecting a boundary and distancing yourself from connection.","Você destacou limites ou dignidade. Um próximo passo pode ser explorar a diferença entre proteger um limite e se afastar de uma conexão.","Destacaste límites o dignidad. Podrías explorar la diferencia entre proteger un límite y alejarte de una conexión.","Du hast Grenzen oder Würde betont. Du könntest den Unterschied zwischen Grenzschutz und Rückzug aus Verbindung erkunden.");
 }else if(has("COMMON-04","reach") || has("COMMON-02","trust")){
  pattern=tr("Your answers bring other people into the way you navigate uncertainty. The conditions under which support feels possible may be more revealing than a single label.","Suas respostas incluem outras pessoas na maneira de lidar com incertezas. As condições para sentir apoio talvez revelem mais do que um rótulo.","Tus respuestas incluyen a otras personas al afrontar incertidumbre. Las condiciones para sentir apoyo pueden revelar más que una etiqueta.","Deine Antworten bringen andere Menschen in deinen Umgang mit Unsicherheit. Die Bedingungen für Unterstützung können mehr sagen als ein Etikett.");
 }else{
  pattern=tr("Your answers point to several possibilities, but not enough to explain why you respond as you do. Different connections may bring out different needs.","Suas respostas apontam possibilidades, mas não explicam por que você reage assim. Conexões diferentes podem despertar necessidades diferentes.","Tus respuestas apuntan a posibilidades, pero no explican por qué respondes así. Distintas conexiones pueden despertar necesidades diferentes.","Deine Antworten zeigen Möglichkeiten, erklären aber nicht, warum du so reagierst. Unterschiedliche Beziehungen können unterschiedliche Bedürfnisse wecken.");
 }
 let question: I18n;
 if(has("COMMON-05","care")) question=tr("What does caring for another person look like when you also care for yourself?","Como é cuidar de outra pessoa enquanto também cuida de si?","¿Cómo es cuidar a otra persona mientras también te cuidas?","Wie sieht Fürsorge für andere aus, wenn du auch für dich sorgst?");
 else if(has("COMMON-05","voice")) question=tr("What would you say if you knew you could take your time?","O que você diria se pudesse levar seu tempo?","¿Qué dirías si supieras que puedes tomarte tu tiempo?","Was würdest du sagen, wenn du dir Zeit nehmen dürftest?");
 else if(has("COMMON-05","distance")) question=tr("Which kinds of distance protect a relationship, and which make it harder to understand?","Que distâncias protegem uma relação, e quais dificultam compreendê-la?","¿Qué distancias protegen una relación y cuáles dificultan comprenderla?","Welche Formen von Distanz schützen eine Beziehung und welche erschweren sie?");
 else if(has("COMMON-05","change")) question=tr("What could change in a relationship without losing what made it meaningful?","O que pode mudar numa relação sem perder o que a tornava significativa?","¿Qué podría cambiar en una relación sin perder lo que la hacía significativa?","Was könnte sich in einer Beziehung verändern, ohne ihren Sinn zu verlieren?");
 else question=tr("What would you want someone close to you to understand about this?","O que gostaria que alguém próximo entendesse sobre isso?","¿Qué te gustaría que alguien cercano entendiera sobre esto?","Was sollte ein nahestehender Mensch darüber verstehen?");
 return {pattern,question};
}
