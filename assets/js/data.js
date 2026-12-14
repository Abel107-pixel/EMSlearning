/* EMS Learning 3.0 — Lerninhalte
   Hier werden neue Wörter, Lektionen und Quizfragen ergänzt.
   Struktur ist bewusst einfach gehalten, damit später leicht erweitert werden kann. */
(() => {
"use strict";

const choice = (question, options, correct, explanation, difficulty = "medium") =>
  [question, options, correct, explanation, difficulty];

const written = (question, expected, explanation, difficulty = "medium") =>
  [question, { solutions: [Array.isArray(expected) ? expected : [expected]] }, null, explanation, difficulty];

const passage = (question, text, expected, explanation) =>
  [question, { passage: text, solutions: expected.map(word => [word]) }, null, explanation, "hard"];

const deutsch = {
  title: "Deutsch · Grammatik und Rechtschreibung",
  intro: "Erkenne nominalisierte Verben und Adjektive. Entscheide mit der Ersatzprobe, ob du das oder dass schreibst.",
  topics: {
    "verben-nominalisieren": {
      title: "Nominalisierung von Verben",
      intro: "Erkenne, wann ein Verb im Satz als Nomen verwendet wird.",
      lessons: [
        ["Grundregel", "Wird die Grundform eines Verbs (Infinitiv) wie ein Nomen verwendet, schreibt man sie groß. Mit dem bestimmten Artikel heißt es das Schwimmen, das Lesen und das Kochen. Als Verb schreibt man die Grundform klein: Wir können schwimmen."],
        ["Artikel und Possessivwörter", "Ein Artikel oder ein Possessivwort kann die Nominalisierung anzeigen: das Lachen, dein Schreien, ihr Husten. Auch ein gebeugtes Adjektiv kann davorstehen: lautes Singen, regelmäßiges Üben."],
        ["Präpositionen mit Artikel", "Beim, zum und vom enthalten einen Artikel: beim = bei dem, zum = zu dem, vom = von dem. Daher schreibt man beim Klettern, zum Kochen und vom vielen Planen groß. In „Wir versuchen zu klettern“ gehört zu zum Infinitiv. Deshalb schreibst du klettern in diesem Satz klein."],
        ["Artikelprobe", "Ist die Tätigkeit selbst gemeint, kannst du in manchen Sätzen einen Artikel dazudenken: „Lesen macht Spaß“ bedeutet hier „Das Lesen macht Spaß“. Mitten im Satz erkennst du den Unterschied besonders gut: „Ich mag Lesen und Zeichnen.“ – „Ich möchte lesen und zeichnen.“"]
      ],
      quiz: [
        choice("Welche Wortgruppe enthält ein nominalisiertes Verb?", ["wir schwimmen", "das Schwimmen", "schnell schwimmen"], 1, "Schwimmen wird mit dem Artikel das als Nomen verwendet.", "easy"),
        choice("Welches Wort zeigt die Nominalisierung in „Dein Schreien war bis draußen zu hören“ an?", ["war", "bis", "Dein", "draußen"], 2, "Dein ist ein Possessivwort und begleitet das Nomen Schreien."),
        choice("Was zeigt die Nominalisierung in „Häufiges Lesen erweitert den Wortschatz“ an?", ["ein gebeugtes Adjektiv", "ein Artikel", "ein Relativpronomen"], 0, "Häufiges ist ein gebeugtes Adjektiv und beschreibt das Lesen."),
        choice("Was bedeutet „beim“ in „beim Singen“?", ["bei das", "bei dem", "bei den"], 1, "Beim steht für bei dem. Dem ist der Artikel zu Singen.", "easy"),
        choice("In welchem Satz lässt sich vor der Tätigkeit der Artikel das ergänzen?", ["Wir wollen tauchen.", "Wir tauchen im See.", "Sie mag Tauchen."], 2, "„Sie mag das Tauchen“ meint dieselbe Tätigkeit als Nomen."),
        choice("Welcher Satz verwendet das nominalisierte Verb richtig?", ["Beim wechseln der Reifen hilft mir mein Onkel.", "Wir möchten die Reifen Wechseln.", "Beim Wechseln der Reifen hilft mir mein Onkel."], 2, "Beim steht für bei dem. Daher schreibt man Wechseln hier groß."),
        written("Wir … bis zur nächsten Boje. (schwimmen)", "schwimmen", "Schwimmen ist hier das Verb zum Subjekt wir und wird kleingeschrieben.", "easy"),
        written("In der Bibliothek stört lautes … die anderen. (schreien)", "Schreien", "Lautes beschreibt die Tätigkeit als Nomen: lautes Schreien."),
        written("Vor dem Schlafengehen mag ich das … besonders gern. (lesen)", "Lesen", "Der Artikel das gehört zum nominalisierten Verb Lesen.", "easy"),
        written("Zum … brauche ich eine große Pfanne. (kochen)", "Kochen", "Zum steht für zu dem. Kochen ist hier ein Nomen.", "easy"),
        written("Nächste Woche … wir unser Klassenfest. (planen)", "planen", "Planen ist das Verb zum Subjekt wir."),
        written("Vom vielen … brauchen wir eine Pause. (planen)", "Planen", "Vom steht für von dem. Planen ist hier ein Nomen."),
        written("Kannst du mir den Vorfall genauer …? (schildern)", "schildern", "Nach kannst steht schildern als Infinitiv und wird kleingeschrieben."),
        written("Beim … der Ereignisse blieb sie ganz ruhig. (schildern)", "Schildern", "Beim zeigt an, dass Schildern als Nomen verwendet wird."),
        written("Nominalisiere „schaukeln“ mit dem bestimmten Artikel.", "das Schaukeln", "Ein Beispiel: Die Kinder freuen sich auf das Schaukeln im Garten.", "easy"),
        written("Nominalisiere „irren“ mit dem bestimmten Artikel.", "das Irren", "Ein Beispiel: Das Irren gehört beim Lernen dazu."),
        written("Nominalisiere „halten“ mit dem bestimmten Artikel.", "das Halten", "Ein Beispiel: Das Halten des Gleichgewichts fällt mir auf dem Eis schwer."),
        written("Nominalisiere „erkennen“ mit dem bestimmten Artikel.", "das Erkennen", "Ein Beispiel: Das Erkennen eines Musters hilft beim Lösen der Aufgabe."),
        written("Nominalisiere „prüfen“ mit dem bestimmten Artikel.", "das Prüfen", "Ein Beispiel: Für das Prüfen der Antworten nehme ich mir Zeit."),
        passage("Ergänze die Verben im Text. Achte auf die Groß- und Kleinschreibung.",
          "Für das Schulfest ___ (planen) wir einen Bücherstand. Beim ___ (sortieren) finden wir alte Comics. Das ___ (lesen) der Titel macht uns Spaß. Bevor wir die Bücher einpacken, wollen wir die Preise ___ (prüfen).",
          ["planen", "Sortieren", "Lesen", "prüfen"],
          "In „planen wir“ und „wollen wir prüfen“ bleiben planen und prüfen klein. Beim ist das Signal für Sortieren. Das ist der Artikel vor Lesen."),
        passage("Ergänze den Text über die Sportstunde.",
          "Heute wollen wir in der Halle ___ (klettern). Beim ___ (halten) des Seils hilft mir Mia. Ihr lautes ___ (lachen) steckt mich an. Danach versuchen wir, leise zu ___ (reden).",
          ["klettern", "Halten", "Lachen", "reden"],
          "Beim Halten und lautes Lachen bezeichnen Tätigkeiten als Nomen. In „wir wollen klettern“ und „leise zu reden“ bleiben die Infinitive klein.")
      ]
    },
    "adjektive-nominalisieren": {
      title: "Nominalisierung von Adjektiven",
      intro: "Finde Hinweiswörter und bilde nominalisierte Adjektive mit der richtigen Endung.",
      lessons: [
        ["Grundregel", "Ein Adjektiv beschreibt eine Eigenschaft. Wird es als Nomen verwendet, schreibt man es groß: ein spannendes Buch → etwas Spannendes. Im ersten Beispiel beschreibt spannendes das Buch. Im zweiten steht Spannendes selbst für eine Sache mit dieser Eigenschaft."],
        ["Artikel als Hinweis", "Achte auf Artikel wie das oder des: das Neue, das Interessante, zu viel des Guten. Die Endung passt zum Satz und zum Begleiter: das Gute, des Guten."],
        ["Präposition mit Artikel als Hinweis", "Auch Präpositionen mit Artikel können ein Hinweis sein: im Dunkeln (in dem Dunkeln), vom Guten (von dem Guten), zum Wesentlichen (zu dem Wesentlichen)."],
        ["Mengenwörter und Pronomen als Hinweis", "Typische Hinweise sind etwas, nichts, alles, viel, wenig und manches. Beispiele: etwas Schönes, nichts Neues, alles Mögliche, viel Interessantes, wenig Schädliches und manches Aufregende. Lerne die Endung im Zusammenhang mit dem Hinweiswort."],
        ["Grundform wiederfinden", "Lies das Adjektiv ohne seine Endung: das Spannende → spannend, etwas Geheimnisvolles → geheimnisvoll. Bei einer Steigerungsform gehst du einen Schritt weiter: nichts Schlimmeres → schlimmer → schlimm."]
      ],
      quiz: [
        choice("Welches Wort ist das Hinweiswort in „Wir entdecken etwas Geheimnisvolles“?", ["Wir", "entdecken", "etwas", "Geheimnisvolles"], 2, "Nach etwas steht hier ein nominalisiertes Adjektiv.", "easy"),
        choice("Welches Wort ist das Hinweiswort in „Beim Ausflug sahen wir alles Mögliche“?", ["Beim", "Ausflug", "wir", "alles"], 3, "Alles ist das Hinweiswort zu Mögliche. Beim gehört hier zum Nomen Ausflug."),
        choice("Welche Wortgruppe enthält ein nominalisiertes Adjektiv?", ["das neue Spiel", "das Neue", "ein neues Spiel"], 1, "Neue steht hier selbst als Nomen. Bei „das neue Spiel“ beschreibt neue das Spiel.", "easy"),
        choice("Was zeigt „vom“ in „Wir erzählen vom Guten in unserem Alltag“ an?", ["eine Präposition mit Artikel", "ein Mengenwort", "ein Verb"], 0, "Vom steht für von dem. Guten wird hier als Nomen verwendet."),
        choice("Welche Form passt in „Die vielen Geschenke waren zu viel des …“?", ["guten", "Gute", "Guten"], 2, "Nach des steht hier die Form Guten. Es gibt kein folgendes Nomen, das guten beschreiben würde."),
        written("Gib die Grundform von „etwas Geheimnisvolles“ an.", "geheimnisvoll", "Geheimnisvolles gehört zum Adjektiv geheimnisvoll."),
        written("Gib die Grundform von „nichts Schlimmeres“ an.", "schlimm", "Schlimmer ist die Steigerungsform von schlimm."),
        written("Gib die Grundform von „viel Teures“ an.", "teuer", "Das Adjektiv heißt teuer. Bei Teures fällt das e vor dem r weg."),
        written("Ergänze nur das fehlende Wort: nichts … (besonder-)", "Besonderes", "So heißt es „ein besonderes Erlebnis“ oder nominalisiert „nichts Besonderes“."),
        written("Ergänze nur das fehlende Wort: alles … (möglich)", "Mögliche", "Alles ist das Hinweiswort: alles Mögliche."),
        written("Ergänze nur das fehlende Wort: das … daran (spannend)", "Spannende", "Der Artikel das steht hier vor dem nominalisierten Adjektiv Spannende."),
        written("Ergänze nur das fehlende Wort: etwas … (schön)", "Schönes", "Nach etwas passt hier die Endung -es: etwas Schönes."),
        written("Ergänze nur das fehlende Wort: manches … (aufregend)", "Aufregende", "Nach manches passt hier die Endung -e: manches Aufregende."),
        written("Ergänze nur das fehlende Wort: viel … (interessant)", "Interessantes", "Nach viel passt hier die Endung -es: viel Interessantes."),
        written("Ergänze nur das fehlende Wort: wenig … (schädlich)", "Schädliches", "Nach wenig passt hier die Endung -es: wenig Schädliches."),
        written("Ergänze nur das fehlende Wort: nichts … (neu)", "Neues", "Nach nichts passt hier die Endung -es: nichts Neues."),
        written("Ergänze nur das fehlende Wort: zum … kommen (wesentlich)", "Wesentlichen", "Zum steht für zu dem. Die Form lautet „zum Wesentlichen“."),
        passage("Setze die Adjektive in den Text ein. Achte auf Endungen und Großschreibung.",
          "Bei der Ausstellung sahen wir ein ___ (neu) Modell. Das ___ (spannend) daran war seine Beleuchtung. Im nächsten Raum entdeckten wir etwas ___ (geheimnisvoll). Am Schluss erzählte uns die Leiterin viel ___ (interessant) über die Modelle.",
          ["neues", "Spannende", "Geheimnisvolles", "Interessantes"],
          "In „ein neues Modell“ beschreibt neues das Nomen Modell und bleibt klein. Die übrigen Formen stehen nach das, etwas und viel als Nomen."),
        passage("Ergänze die Formen im Text über den Wandertag.",
          "Für unseren Wandertag packen wir alles ___ (möglich) ein. Im Wald sehen wir selten etwas ___ (schädlich) auf dem Boden liegen. Die ___ (schön) Aussicht ist viele Fotos wert. An der nächsten Station erleben wir manches ___ (aufregend).",
          ["Mögliche", "Schädliches", "schöne", "Aufregende"],
          "Alles, etwas und manches sind hier Hinweiswörter. In „die schöne Aussicht“ bleibt schöne klein, weil es die Aussicht beschreibt.")
      ]
    },
    "das-dass": {
      title: "das oder dass?",
      intro: "Unterscheide Artikel, Relativpronomen, Demonstrativpronomen und Konjunktion.",
      lessons: [
        ["das als Artikel (A)", "Steht das bei einem Nomen, kann es der bestimmte Artikel sein: „Das Heft liegt auf dem Tisch.“ Probe: „Dieses Heft liegt auf dem Tisch.“ Das kann auch vor einem Adjektiv stehen: das blaue Heft."],
        ["das als Relativpronomen (RP)", "Das bezieht sich auf ein Nomen und eröffnet einen Relativsatz: „Ich suche das Heft, das neben der Tasche liegt.“ Probe: „… welches neben der Tasche liegt.“ Ein eingeschobener Relativsatz steht zwischen zwei Kommas: „Das Heft, das du suchst, liegt hier.“"],
        ["das als Demonstrativpronomen (DP)", "Das kann allein stehen und auf etwas bereits Genanntes hinweisen: „Der Ausflug fällt aus. Das finde ich schade.“ Probe: „Dies finde ich schade.“"],
        ["dass als Konjunktion (K)", "Dass leitet einen Nebensatz ein. Dieser kann zum Beispiel sagen, was jemand denkt, sagt oder hofft: „Wir hoffen, dass der Bus pünktlich kommt.“ Die Ersatzprobe mit dieses, dies oder welches funktioniert an dieser Stelle nicht. Im dass-Satz steht das gebeugte Verb am Ende."],
        ["Komma und zwei ähnliche Wörter", "Hauptsatz und dass-Satz trennt ein Komma. Der Nebensatz kann auch am Anfang stehen: „Dass der Bus heute später kommt, wissen wir schon.“ Beide Wörter können direkt aufeinanderfolgen: „Wir hoffen, dass das Wetter schön bleibt.“ Dass leitet den Nebensatz ein, das ist der Artikel zu Wetter."]
      ],
      quiz: [
        choice("Welche Aufgabe hat das zweite „das“ in „Hier ist das Buch, das du gesucht hast“?", ["Artikel (A)", "Relativpronomen (RP)", "Demonstrativpronomen (DP)", "Konjunktion (K)"], 1, "Das bezieht sich auf Buch. Die Probe lautet „welches du gesucht hast“."),
        choice("Welche Aufgabe hat „das“ in „Das verstehe ich“?", ["Konjunktion (K)", "Relativpronomen (RP)", "Artikel (A)", "Demonstrativpronomen (DP)"], 3, "Das steht allein und weist auf etwas hin: „Dies verstehe ich.“"),
        choice("Welche Aufgabe hat „das“ in „Das rote Auto steht vor der Schule“?", ["Artikel (A)", "Demonstrativpronomen (DP)", "Relativpronomen (RP)", "Konjunktion (K)"], 0, "Das begleitet das Nomen Auto. Die Probe lautet „Dieses rote Auto“."),
        choice("Welche Aufgabe hat „dass“ in „Ich glaube, dass der Bus schon abgefahren ist“?", ["Demonstrativpronomen (DP)", "Relativpronomen (RP)", "Konjunktion (K)", "Artikel (A)"], 2, "Dass ist eine Konjunktion. Sie leitet den Nebensatz „dass der Bus schon abgefahren ist“ ein."),
        choice("Welches Wort ersetzt „das“ in „Das Bild, das dort hängt, gefällt mir“ beim zweiten Vorkommen?", ["dies", "dieses", "welches", "dass"], 2, "Die Probe lautet „Das Bild, welches dort hängt, gefällt mir“."),
        choice("Welcher Satz ist richtig geschrieben?", ["Wir hoffen, dass das Wetter bleibt schön.", "Wir hoffen dass das Wetter schön bleibt.", "Wir hoffen, dass das Wetter schön bleibt."], 2, "Vor dass steht hier ein Komma. Das gebeugte Verb bleibt steht am Ende des Nebensatzes."),
        choice("Wo stehen beide Kommas richtig?", ["Das Spiel, das du meinst, ist ausverkauft.", "Das Spiel das du meinst, ist ausverkauft.", "Das Spiel, das du meinst ist ausverkauft."], 0, "Der eingeschobene Relativsatz „das du meinst“ wird von zwei Kommas eingeschlossen."),
        written("Setze das oder dass ein: Ich freue mich, … du morgen mitkommst.", "dass", "Dass leitet den Nebensatz ein. Er sagt, worüber ich mich freue.", "easy"),
        written("Setze das oder dass ein: Ich suche das Heft, … du mir gestern geborgt hast.", "das", "Das bezieht sich auf Heft und lässt sich durch welches ersetzen.", "easy"),
        written("Setze das oder dass ein: Ich hoffe, … mein Zug rechtzeitig in Wien ankommt.", "dass", "Dass leitet den Nebensatz ein. Das Verb ankommt steht am Ende."),
        written("Setze das oder dass ein: Kannst du mir … neue Spiel erklären?", "das", "Das ist der Artikel zu Spiel: „dieses neue Spiel“."),
        written("Setze das oder dass ein: Der Termin wurde verschoben. … freut mich.", "Das", "Das weist auf die Nachricht davor hin. Am Satzanfang beginnt es groß."),
        written("Setze das oder dass ein: … du den Weg kennst, ist praktisch.", "Dass", "Dass leitet auch am Satzanfang einen Nebensatz ein. Das Komma folgt nach kennst."),
        written("Setze das oder dass ein: Auf der Bank liegt ein Tuch, … niemand abgeholt hat.", "das", "Das bezieht sich auf das Tuch. Ersatzprobe: „welches niemand abgeholt hat“."),
        written("Ersetze „das“ in „Das überrascht niemanden“ durch ein Demonstrativpronomen mit vier Buchstaben.", "Dies", "„Dies überrascht niemanden“ zeigt, dass Das auf etwas hinweist."),
        written("Ersetze das zweite „das“ in „Das Zimmer, das nach Süden zeigt, ist hell“ durch das passende Relativpronomen.", "welches", "„Das Zimmer, welches nach Süden zeigt, ist hell.“"),
        written("Ersatzprobe: Ersetze „das“ in „Sie liest das Buch“ durch ein passendes Wort.", ["dieses", "jenes"], "„Sie liest dieses Buch“ und „Sie liest jenes Buch“ funktionieren. Das ist hier ein Artikel."),
        passage("Schreibe das oder dass in jede Lücke. Achte auf den Satzanfang.",
          "Lea erzählt, ___ sie morgen einen Ausflug macht. Ihr Bruder zeigt ihr ___ Foto, ___ er am Ziel gemacht hat. „___ sieht schön aus!“, sagt Lea. Sie hofft, ___ es sonnig bleibt.",
          ["dass", "das", "das", "Das", "dass"],
          "Dass eröffnet die Nebensätze nach erzählt und hofft. Das erste das gehört zu Foto, das zweite bezieht sich darauf. Das am Satzanfang weist auf das Gesehene hin."),
        passage("Ergänze den Text zum Wandertag mit das oder dass.",
          "Wir hoffen, ___ ___ Wetter bis Mittag schön bleibt. ___ Kind, ___ die Karte trägt, geht vorne. Die Lehrerin sagt, ___ wir eine Pause machen. ___ finden alle gut.",
          ["dass", "das", "Das", "das", "dass", "Das"],
          "Nach hoffen und sagt leitet dass den Nebensatz ein. Das vor Wetter und Kind ist ein Artikel. Das nach Kind ist ein Relativpronomen. Das im letzten Satz bezieht sich auf die Pause."),
        passage("Finde die passenden Formen von das und dass.",
          "Ich weiß, ___ morgen ein Bücherflohmarkt stattfindet. Dort suche ich ein Buch, ___ schon lange auf meiner Wunschliste steht. Wenn ich ___ Buch finde, kaufe ich es. ___ habe ich mir fest vorgenommen.",
          ["dass", "das", "das", "Das"],
          "Dass leitet nach weiß den Nebensatz ein. Das nach Buch ist ein Relativpronomen, das vor Buch ein Artikel. Das im letzten Satz ist ein Demonstrativpronomen.")
      ]
    }
  }
};

const verbs = [
  ["be", "was / were", "been", "sein"], ["beat", "beat", "beaten", "schlagen"],
  ["become", "became", "become", "werden"], ["begin", "began", "begun", "beginnen"],
  ["blow", "blew", "blown", "blasen"], ["bend", "bent", "bent", "beugen; biegen"],
  ["break", "broke", "broken", "brechen"], ["bring", "brought", "brought", "bringen"],
  ["build", "built", "built", "bauen"], ["burn", "burnt (burned)", "burnt (burned)", "(ver-)brennen"],
  ["buy", "bought", "bought", "kaufen"], ["catch", "caught", "caught", "fangen"],
  ["choose", "chose", "chosen", "(aus-)wählen"], ["come", "came", "come", "kommen"],
  ["cost", "cost", "cost", "kosten"], ["cut", "cut", "cut", "schneiden"],
  ["do", "did", "done", "tun; machen"], ["draw", "drew", "drawn", "zeichnen"],
  ["dream", "dreamt (dreamed)", "dreamt (dreamed)", "träumen"], ["drink", "drank", "drunk", "trinken"],
  ["drive", "drove", "driven", "fahren; treiben"], ["eat", "ate", "eaten", "essen"],
  ["fall (asleep)", "fell (asleep)", "fallen (asleep)", "fallen; einschlafen"], ["feel", "felt", "felt", "fühlen"],
  ["fight", "fought", "fought", "kämpfen"], ["find", "found", "found", "finden"],
  ["fly", "flew", "flown", "fliegen"], ["forget", "forgot", "forgotten", "vergessen"],
  ["freeze", "froze", "frozen", "einfrieren; erstarren"], ["get", "got", "got", "bekommen; werden"],
  ["get up", "got up", "got up", "aufstehen"], ["give", "gave", "given", "geben"],
  ["go", "went", "gone", "gehen; fahren"], ["grow", "grew", "grown", "wachsen; anbauen"],
  ["hang", "hung", "hung", "hängen"], ["have", "had", "had", "haben"],
  ["hear", "heard", "heard", "hören"], ["hide", "hid", "hidden", "(sich) verstecken"],
  ["hit", "hit", "hit", "schlagen"], ["hold", "held", "held", "(fest-)halten"],
  ["hurt", "hurt", "hurt", "(sich) verletzen; schmerzen"], ["keep", "kept", "kept", "(be-)halten"],
  ["know", "knew", "known", "wissen; kennen"], ["learn", "learnt (learned)", "learnt (learned)", "lernen"],
  ["leave", "left", "left", "verlassen"], ["let", "let", "let", "lassen"],
  ["lose", "lost", "lost", "verlieren"], ["make", "made", "made", "machen"],
  ["meet", "met", "met", "treffen"], ["pay", "paid", "paid", "(be-)zahlen"],
  ["put", "put", "put", "legen; setzen; stellen"], ["read", "read [red]", "read [red]", "lesen"],
  ["ride", "rode", "ridden", "reiten; fahren"], ["ring", "rang", "rung", "läuten"],
  ["run", "ran", "run", "laufen"], ["say", "said", "said", "sagen"],
  ["see", "saw", "seen", "sehen"], ["sell", "sold", "sold", "verkaufen"],
  ["send", "sent", "sent", "senden; schicken"], ["set off", "set off", "set off", "abfahren"],
  ["shine", "shone", "shone", "scheinen"], ["shoot", "shot", "shot", "schießen"],
  ["show", "showed", "shown (showed)", "zeigen"], ["sing", "sang", "sung", "singen"],
  ["sit", "sat", "sat", "sitzen; sich setzen"], ["sleep", "slept", "slept", "schlafen"],
  ["smell", "smelt (smelled)", "smelt (smelled)", "riechen"], ["speak", "spoke", "spoken", "sprechen; sagen"],
  ["spend", "spent", "spent", "verbringen; ausgeben"], ["stand", "stood", "stood", "stehen"],
  ["steal", "stole", "stolen", "stehlen"], ["swim", "swam", "swum", "schwimmen"],
  ["take", "took", "taken", "nehmen"], ["teach", "taught", "taught", "lehren; unterrichten"],
  ["tell", "told", "told", "sagen; erzählen"], ["think", "thought", "thought", "denken"],
  ["throw", "threw", "thrown", "werfen"], ["understand", "understood", "understood", "verstehen"],
  ["wake (up)", "woke (up)", "woken (up)", "(auf-)wachen"], ["win", "won", "won", "gewinnen"],
  ["write", "wrote", "written", "schreiben"]
];

/* Wortschatz aus dem Workbook (Unit 4, "MORE Words and Phrases" + "WORD FILE – Adjectives
   describing animals"). Jedes Eintrag: [Begriff, Beispielsatz, deutsche Übersetzung]. */
const vocab = [
  ["polar bear", "There are 3,000 polar bears on the Svalbard Islands in Norway.", "Eisbär"],
  ["adorable", "The baby seal's parents are not as adorable.", "bezaubernd, liebenswert"],
  ["bite", "A bite from a slow loris can be deadly.", "Biss"],
  ["poison", "The slow loris produces a poison to protect its young.", "Gift"],
  ["to bite (off)", "His lizard tried to bite my finger off.", "(ab-)beißen"],
  ["lizard", "Dave's got a new lizard as a pet.", "Eidechse"],
  ["to chase away", "He managed to chase the big fish away.", "verjagen"],
  ["to complain", "She smiles a lot and never complains.", "sich beschweren"],
  ["to lift", "He dived into the water, and tried to lift the girl out.", "aufheben"],
  ["to pull down", "There was a big bull shark, and it was pulling Paige down into the water.", "hinunterziehen"],
  ["to accept", "Paige tries to accept her situation.", "akzeptieren"],
  ["immediately", "Why didn't they go back to the café immediately?", "sofort"],
  ["to advise (sb.) against sth.", "I would advise against surfing or swimming out too far.", "(jdm.) von etw. abraten, (jdn.) vor etw. warnen"],
  ["to defend", "Sharks attack to defend their territory.", "verteidigen"],
  ["on average", "They only kill one person every eight years on average.", "durchschnittlich, im Durchschnitt"],
  ["shape", "From below, the shape of a swimmer can look like a seal to a shark.", "Form"],
  ["to suppose", "I suppose so.", "vermuten, annehmen"],
  ["to communicate", "Soon they find out that Troodons can communicate.", "kommunizieren"],
  ["audience", "There are different ways to reach an audience.", "Publikum"],
  ["environment", "Foxes are a part of our environment.", "Umwelt"],
  ["to inform", "You need to inform the public about changes to the voting system.", "informieren"],
  ["poisonous", "A poisonous animal can make you very sick if it bites or stings you.", "giftig"],
  ["deadly", "A deadly animal can kill you.", "tödlich"],
  ["dangerous", "A dangerous animal can hurt or kill you.", "gefährlich"],
  ["aggressive", "An aggressive animal attacks without much reason.", "aggressiv"],
  ["elegant", "The swan moved across the lake in an elegant way.", "elegant, beeindruckend"],
  ["stunning", "Everyone agreed the swan looked stunning.", "atemberaubend"],
  ["cute", "The bear cub looked incredibly cute.", "niedlich"],
  ["cuddly", "The brown bear looked soft and cuddly.", "kuschelig"]
];

function shuffle(arr){ return [...arr].sort(()=>Math.random()-.5); }

function vocabQuiz(){
  const deck = shuffle(vocab).slice(0, 10);
  const allDe = vocab.map(v=>v[2]);
  return deck.map(v=>{
    const correct = v[2];
    const choices = shuffle([correct, ...shuffle(allDe.filter(x=>x!==correct)).slice(0,3)]);
    return [`Was bedeutet „${v[0]}“?`, choices, choices.indexOf(correct), `${v[0]} = ${v[2]}\n„${v[1]}“`, "medium"];
  });
}

function verbQuiz(){
  const deck = shuffle(verbs).slice(0, 8);
  const all = verbs.map(v=>`${v[1]} · ${v[2]}`);
  return deck.map(v=>{
    const correct = `${v[1]} · ${v[2]}`;
    const choices = shuffle([correct, ...shuffle(all.filter(x=>x!==correct)).slice(0,3)]);
    return [`Welche Formen gehören zu „${v[0]}“?`, choices, choices.indexOf(correct), `Simple Past: ${v[1]} · Past Participle: ${v[2]} · ${v[3]}`, "medium"];
  });
}

const englisch = {
  title: "Englisch · Irregular Verbs & Wortschatz",
  intro: "Trainiere die drei Formen unregelmäßiger englischer Verben und lerne neuen Wortschatz.",
  lessons: [
    ["Was sind Irregular Verbs?", "Unregelmäßige Verben bilden Simple Past und Past Participle nicht einfach mit -ed. Beispiel: go – went – gone."],
    ["Drei Formen", "Infinitive – Simple Past – Past Participle. Beispiel: write – wrote – written."],
    ["Lernstrategie", "Lerne Verben in Dreiergruppen und wiederhole besonders jene, bei denen du dich vertan hast."]
  ],
  verbs,
  vocab,
  quiz: [], // wird dynamisch aus verbQuiz()/vocabQuiz() zusammengestellt
  buildVerbQuiz: verbQuiz,
  buildVocabQuiz: vocabQuiz
};

const physik = {
  title: "Physik · Bewegung und Kräfte",
  intro: "Lerne Ruhe, Bewegung, Geschwindigkeit, Strecke, Zeit und Kräfte – mit Erklärungen und Rechenaufgaben.",
  lessons: [
    ["Ruhe und Bewegung", "Ein Körper ruht, wenn er seine Position gegenüber einem Bezugspunkt nicht verändert. Ein Körper bewegt sich, wenn sich seine Position gegenüber diesem Bezugspunkt mit der Zeit verändert. Beispiel: Im fahrenden Bus sitzt du relativ zum Sitz in Ruhe, gegenüber der Straße bewegst du dich."],
    ["Bezugspunkt", "Ob etwas ruht oder sich bewegt, hängt vom gewählten Bezugspunkt ab. Beispiel: Ein Fahrgast sitzt im Zug gegenüber dem Sitz in Ruhe, gegenüber dem Bahnhof bewegt er sich."],
    ["Bewegungsänderung", "Eine Bewegung verändert sich, wenn ein Körper schneller oder langsamer wird oder seine Bewegungsrichtung ändert. Ein Auto, das nach links abbiegt, verändert seine Bewegung – auch bei gleichbleibendem Tempo."],
    ["Gleichförmige und ungleichförmige Bewegung", "Bei gleichförmiger Bewegung bleibt die Geschwindigkeit konstant. Bei ungleichförmiger Bewegung ändert sich die Geschwindigkeit. Beispiele: Ein Auto beschleunigt beim Anfahren und bremst vor einer Ampel."],
    ["Geschwindigkeit berechnen", "Die Geschwindigkeit v ist die zurückgelegte Strecke s geteilt durch die benötigte Zeit t: v = s / t. Beispiel: 100 m in 20 s ergeben 5 m/s. Einheiten: m/s oder km/h."],
    ["Strecke berechnen", "Wenn Geschwindigkeit und Zeit bekannt sind, gilt s = v · t. Beispiel: 5 m/s · 12 s = 60 m. Achte darauf, dass die Einheiten zusammenpassen."],
    ["Zeit berechnen", "Wenn Strecke und Geschwindigkeit bekannt sind, gilt t = s / v. Beispiel: 180 km / 90 km/h = 2 h."],
    ["Geschwindigkeit umrechnen", "Von m/s nach km/h: mit 3,6 multiplizieren. Von km/h nach m/s: durch 3,6 dividieren. Beispiel: 10 m/s = 36 km/h."],
    ["Kräfte", "Kräfte können Körper beschleunigen, abbremsen, ihre Bewegungsrichtung ändern oder sie verformen. Das Formelzeichen ist F, die Einheit heißt Newton (N)."],
    ["Kräfte mit und ohne Berührung", "Manche Kräfte wirken durch Berührung, etwa beim Schieben oder Ziehen. Andere wirken ohne direkte Berührung, etwa die Gewichtskraft und die Magnetkraft."],
    ["Gewichtskraft und Magnetkraft", "Die Gewichtskraft zieht Gegenstände zur Erde. Magnetkräfte können bestimmte Materialien anziehen oder Magnete auch abstoßen. Beide können ohne direkten Kontakt wirken."],
    ["Versuchsprotokoll", "Ein Versuchsprotokoll dokumentiert ein Experiment nachvollziehbar. Es enthält einen aussagekräftigen Titel, eine Materialliste, eine Anleitung zur Durchführung, eine Versuchsskizze, eine Erklärung und eine Auswertung."],
    ["Diagrammarten", "Wichtige Diagrammarten sind Säulendiagramm, Balkendiagramm, Kreisdiagramm und Liniendiagramm. Sie stellen Messwerte oder Ergebnisse übersichtlich dar."],
    ["Bewegungen beschreiben", "Beschreibe eine Bewegung mit diesen Angaben: Wer oder was bewegt sich? Welche Art von Bewegung liegt vor? Wie schnell ist die Bewegung? In welche Richtung erfolgt sie?"],
    ["Stroboskopbild", "Bei einem Stroboskopbild wird ein bewegter Gegenstand in gleichen Zeitabständen mehrfach dargestellt. So lässt sich seine Bewegung untersuchen."],
    ["Tempo und Richtung", "Tempo und Richtung beschreiben gemeinsam eine Bewegung. Die Geschwindigkeit berücksichtigt auch die Richtung; diese lässt sich beispielsweise mit einem Pfeil darstellen."],
    ["Geschwindigkeitsarten", "Unterscheide die Geschwindigkeit zu einem bestimmten Zeitpunkt (Momentangeschwindigkeit), die Anfangsgeschwindigkeit, die Endgeschwindigkeit und die Zusatzgeschwindigkeit. Die Zusatzgeschwindigkeit beschreibt einen zusätzlichen Geschwindigkeitsanteil."],
    ["Kraft erkennen", "Eine Kraft kann man nicht direkt sehen. Ihre Wirkung lässt sich beobachten: Sie kann einen Gegenstand beschleunigen, abbremsen, umlenken oder verformen."],
    ["Kräfte im Alltag", "Beim Bremsen wird ein Fahrrad langsamer, beim Treten wird ein Ball beschleunigt, beim Lenken ändert sich die Richtung, und beim Drücken von Knete verändert sich die Form."]
  ],
  formulas: [["Geschwindigkeit", "v = s / t"], ["Strecke", "s = v · t"], ["Zeit", "t = s / v"], ["Umrechnung", "1 m/s = 3,6 km/h"]],
  quiz: [
    ["Was gehört in ein Versuchsprotokoll?", ["Titel, Materialliste, Durchführung, Versuchsskizze, Erklärung und Auswertung", "Nur der Titel", "Nur eine Zeichnung", "Nur die Note"], 0, "Ein vollständiges Versuchsprotokoll beschreibt Aufbau, Ablauf und Ergebnis eines Versuchs.", "medium"],
    ["Wozu dient ein Versuchsprotokoll?", ["Um ein Experiment nachvollziehbar zu dokumentieren", "Um die Geschwindigkeit zu verdoppeln", "Um eine Kraft zu messen", "Um die Uhrzeit zu ändern"], 0, "Es hält fest, wie ein Experiment durchgeführt und ausgewertet wurde.", "easy"],
    ["Welche vier Diagrammarten stehen in den Notizen?", ["Säulen-, Balken-, Kreis- und Liniendiagramm", "Würfel-, Stern-, Wolken- und Flächendiagramm", "Karten-, Text-, Foto- und Zahlendiagramm", "Nur Kreis- und Liniendiagramm"], 0, "Die vier genannten Arten sind Säulen-, Balken-, Kreis- und Liniendiagramm.", "medium"],
    ["Welche Frage hilft beim Beschreiben einer Bewegung?", ["In welche Richtung bewegt sich der Körper?", "Welche Farbe hat das Heft?", "Wie heißt das Experiment?", "Wie teuer ist das Fahrrad?"], 0, "Wichtig sind bewegter Körper, Bewegungsart, Tempo und Richtung.", "easy"],
    ["Welche Angaben sind beim Beschreiben einer Bewegung wichtig?", ["Wer oder was, Bewegungsart, Tempo und Richtung", "Nur die Farbe", "Nur die Masse", "Nur das Datum"], 0, "Die Notizen nennen vier Gesichtspunkte einer Bewegungsbeschreibung.", "medium"],
    ["Was zeigt ein Stroboskopbild?", ["Einen bewegten Gegenstand in gleichen Zeitabständen", "Nur einen ruhenden Körper", "Nur eine Temperaturmessung", "Nur die Masse eines Gegenstands"], 0, "Ein Stroboskopbild hält die Position eines bewegten Körpers in gleichen Zeitabständen fest.", "medium"],
    ["Wie werden die Aufnahmen in einem Stroboskopbild gemacht?", ["In gleichen Zeitabständen", "Nur einmal", "Immer nach zufälligen Tagen", "Ohne Zeitabstand"], 0, "Die Zeitabstände zwischen den dargestellten Positionen sind gleich.", "easy"],
    ["Wie lautet die Formel zur Berechnung des Tempos?", ["v = s / t", "v = s · t", "v = t / s", "v = s + t"], 0, "Tempo = Strecke geteilt durch benötigte Zeit: v = s / t.", "easy"],
    ["Wie kann man die Richtung einer Bewegung darstellen?", ["Mit einem Pfeil", "Nur mit einer Zahl ohne Richtung", "Mit einem Kreisdiagramm", "Nur mit der Masse"], 0, "Ein Pfeil kann die Bewegungsrichtung angeben.", "easy"],
    ["Welche Geschwindigkeitsbegriffe kommen in den Notizen vor?", ["Geschwindigkeit, Anfangs-, End- und Zusatzgeschwindigkeit", "Nur Licht- und Schallgeschwindigkeit", "Nur Durchschnittsgeschwindigkeit", "Nur Windgeschwindigkeit"], 0, "Die Notizen nennen Geschwindigkeit, Anfangs-, End- und Zusatzgeschwindigkeit.", "medium"],
    ["Was bedeutet Anfangsgeschwindigkeit?", ["Die Geschwindigkeit zu Beginn einer betrachteten Bewegung", "Die Kraft am Ende", "Die gesamte Strecke", "Die Zeit bis zum Stillstand"], 0, "Die Anfangsgeschwindigkeit ist die Geschwindigkeit am Anfang des betrachteten Vorgangs.", "easy"],
    ["Was bedeutet Endgeschwindigkeit?", ["Die Geschwindigkeit am Ende eines betrachteten Vorgangs", "Die Masse am Ende", "Die Richtung am Anfang", "Die zurückgelegte Strecke"], 0, "Die Endgeschwindigkeit ist die Geschwindigkeit am Ende des betrachteten Vorgangs.", "easy"],
    ["Kann man eine Kraft direkt sehen?", ["Nein, man erkennt sie an ihren Wirkungen", "Ja, jede Kraft ist blau", "Ja, jede Kraft leuchtet", "Nur nachts"], 0, "Kräfte sind nicht direkt sichtbar; ihre Wirkungen kann man beobachten.", "easy"],
    ["Woran kann man eine Kraft erkennen?", ["An Beschleunigung, Abbremsung, Richtungsänderung oder Verformung", "Nur an der Farbe", "Nur an der Uhrzeit", "Nur am Namen des Körpers"], 0, "Kräfte können Bewegungen verändern oder Körper verformen.", "medium"],
    ["Ein Radfahrer fährt 100 m in 20 s. Wie schnell ist er?", ["2 m/s", "5 m/s", "20 m/s", "120 m/s"], 1, "v = s / t = 100 m / 20 s = 5 m/s.", "easy"],
    ["Ein Auto fährt 150 km in 2 Stunden. Wie groß ist die Durchschnittsgeschwindigkeit?", ["75 km/h", "150 km/h", "300 km/h", "50 km/h"], 0, "150 km / 2 h = 75 km/h.", "medium"],
    ["Ein Läufer läuft 5 m/s für 12 Sekunden. Welche Strecke legt er zurück?", ["17 m", "60 m", "2,4 m", "120 m"], 1, "s = v · t = 5 m/s · 12 s = 60 m.", "medium"],
    ["Ein Zug fährt 180 km mit 90 km/h. Wie lange fährt er?", ["3 h", "90 min", "2 h", "1 h"], 2, "t = s / v = 180 km / 90 km/h = 2 h.", "medium"],
    ["Was ist die Einheit der Kraft?", ["Kilogramm", "Newton", "Meter", "Sekunde"], 1, "Die Einheit der Kraft heißt Newton (N).", "easy"],
    ["Ein Auto fährt geradeaus und biegt links ab. Was ändert sich?", ["Die Bewegungsrichtung", "Die Masse", "Die Zeit", "Die Einheit der Kraft"], 0, "Das Auto ändert seine Bewegungsrichtung.", "easy"],
    ["Wann ist ein Körper in Ruhe?", ["Wenn er immer schneller wird", "Wenn sich seine Position gegenüber dem Bezugspunkt nicht ändert", "Wenn er sich dreht", "Wenn eine Kraft auf ihn wirkt"], 1, "Ruhe bedeutet: keine Positionsänderung relativ zum gewählten Bezugspunkt.", "easy"],
    ["Wann ist ein Körper in Bewegung?", ["Wenn seine Position gegenüber einem Bezugspunkt mit der Zeit anders wird", "Nur wenn er fährt", "Nur wenn er schnell ist", "Wenn er schwer ist"], 0, "Bewegung ist eine Positionsänderung gegenüber einem Bezugspunkt.", "easy"],
    ["Ein Fahrgast sitzt im fahrenden Zug. Gegenüber welchem Bezugspunkt ruht er?", ["Bahnhof", "Straße", "Seinem Sitz", "Bahnsteig"], 2, "Gegenüber dem Sitz ändert der Fahrgast seine Position nicht.", "medium"],
    ["Welche Änderung zählt als Bewegungsänderung?", ["Nur eine Farbänderung", "Eine Richtungsänderung", "Nur eine Massenänderung", "Eine Temperaturänderung"], 1, "Auch eine Richtungsänderung verändert die Bewegung.", "easy"],
    ["Was ist eine gleichförmige Bewegung?", ["Eine Bewegung mit konstanter Geschwindigkeit", "Eine Bewegung, die immer schneller wird", "Eine Bewegung, die immer langsamer wird", "Eine Bewegung ohne Strecke"], 0, "Bei gleichförmiger Bewegung bleibt die Geschwindigkeit konstant.", "medium"],
    ["Welches Beispiel zeigt eine Beschleunigung?", ["Ein geparktes Fahrrad", "Ein Auto fährt an und wird schneller", "Ein Buch liegt auf dem Tisch", "Ein Ball liegt still"], 1, "Beim Anfahren nimmt die Geschwindigkeit zu.", "easy"],
    ["Welches Beispiel zeigt eine Verlangsamung?", ["Ein Fahrrad bremst", "Ein Auto wird schneller", "Ein Zug fährt konstant", "Ein Buch liegt still"], 0, "Beim Bremsen nimmt die Geschwindigkeit ab.", "easy"],
    ["Wie lautet die Formel für die Geschwindigkeit?", ["v = s · t", "v = t / s", "v = s / t", "v = s + t"], 2, "Geschwindigkeit = Strecke geteilt durch Zeit.", "easy"],
    ["Wie lautet die Formel für die Strecke?", ["s = v · t", "s = v / t", "s = t / v", "s = v + t"], 0, "Strecke = Geschwindigkeit mal Zeit.", "easy"],
    ["Wie lautet die Formel für die Zeit?", ["t = s · v", "t = v / s", "t = s / v", "t = s + v"], 2, "Zeit = Strecke geteilt durch Geschwindigkeit.", "easy"],
    ["Ein Kind läuft 60 m in 10 s. Wie groß ist seine Geschwindigkeit?", ["6 m/s", "600 m/s", "0,6 m/s", "50 m/s"], 0, "v = 60 / 10 = 6 m/s.", "medium"],
    ["Ein Auto fährt 80 km/h für 3 Stunden. Welche Strecke legt es zurück?", ["240 km", "83 km", "26,7 km", "160 km"], 0, "s = 80 · 3 = 240 km.", "medium"],
    ["Ein Radfahrer legt 24 km mit 12 km/h zurück. Wie lange braucht er?", ["12 h", "2 h", "0,5 h", "288 h"], 1, "t = 24 / 12 = 2 h.", "medium"],
    ["Wie viel km/h sind 10 m/s?", ["3,6 km/h", "36 km/h", "100 km/h", "13,6 km/h"], 1, "10 · 3,6 = 36 km/h.", "medium"],
    ["Wie viel m/s sind 72 km/h?", ["10 m/s", "20 m/s", "36 m/s", "259,2 m/s"], 1, "72 / 3,6 = 20 m/s.", "hard"],
    ["Was ist das Formelzeichen der Kraft?", ["v", "s", "F", "t"], 2, "Das Formelzeichen der Kraft ist F.", "easy"],
    ["Wie heißt die Kraft, die Gegenstände zur Erde zieht?", ["Magnetkraft", "Gewichtskraft", "Reibungskraft", "Muskelkraft"], 1, "Die Gewichtskraft zieht Gegenstände zur Erde.", "easy"],
    ["Welche Kraft kann ohne direkte Berührung wirken?", ["Magnetkraft", "Schubsen mit der Hand", "Ziehen an einem Seil", "Drücken auf Knete"], 0, "Magnetkräfte können auch ohne Berührung wirken.", "easy"],
    ["Welche zwei Kräfte können ohne direkten Kontakt wirken?", ["Gewichtskraft und Magnetkraft", "Schieben und Ziehen", "Drücken und Stoßen", "Kneten und Treten"], 0, "Gewichtskraft und Magnetkraft sind Beispiele für Kräfte ohne direkten Kontakt.", "medium"],
    ["Was kann eine Kraft bewirken?", ["Nur die Farbe ändern", "Beschleunigen, abbremsen, umlenken oder verformen", "Nur die Masse ändern", "Nur die Temperatur ändern"], 1, "Kräfte können Geschwindigkeit, Richtung oder Form ändern.", "easy"],
    ["Ein Ball wird getreten und rollt los. Was bewirkt die Kraft?", ["Beschleunigung", "Keine Änderung", "Nur Farbänderung", "Nur Temperaturänderung"], 0, "Der Ball wird durch die Kraft beschleunigt.", "easy"],
    ["Ein Fahrrad wird durch die Bremse langsamer. Was bewirkt die Kraft?", ["Verformung", "Abbremsen", "Beschleunigung", "Keine Wirkung"], 1, "Die Bremskraft verringert die Geschwindigkeit.", "easy"],
    ["Knete wird zusammengedrückt. Welche Wirkung hat die Kraft?", ["Richtungsänderung", "Beschleunigung", "Verformung", "Keine"], 2, "Die Knete wird verformt.", "easy"],
    ["Ein Ball ändert beim Aufprall seine Richtung. Welche Wirkung hat die Kraft?", ["Richtungsänderung", "Nur Farbänderung", "Nur Masseänderung", "Keine"], 0, "Eine Kraft kann die Bewegungsrichtung ändern.", "medium"],
    ["Welche Größe wird in m/s angegeben?", ["Zeit", "Strecke", "Geschwindigkeit", "Kraft"], 2, "m/s ist eine Einheit der Geschwindigkeit.", "easy"],
    ["Welche Größe wird in Sekunden (s) angegeben?", ["Zeit", "Kraft", "Geschwindigkeit", "Masse"], 0, "Sekunden sind eine Einheit der Zeit.", "easy"],
    ["Ein Körper bewegt sich 200 m in 40 s. Wie schnell ist er?", ["8 m/s", "5 m/s", "160 m/s", "0,2 m/s"], 1, "v = 200 / 40 = 5 m/s.", "medium"],
    ["Ein Auto fährt 90 km in 1,5 Stunden. Wie schnell fährt es durchschnittlich?", ["135 km/h", "45 km/h", "60 km/h", "90 km/h"], 2, "v = 90 / 1,5 = 60 km/h.", "hard"],
    ["Ein Läufer läuft 4 m/s. Wie weit kommt er in 15 Sekunden?", ["19 m", "60 m", "3,75 m", "45 m"], 1, "s = 4 · 15 = 60 m.", "medium"],
    ["Ein Auto fährt zuerst geradeaus und biegt dann links ab. Hat sich die Bewegung verändert?", ["Ja, weil sich die Richtung ändert", "Nein, solange das Tempo gleich bleibt", "Nein, weil die Masse gleich bleibt", "Nur wenn es stoppt"], 0, "Ja. Auch eine Richtungsänderung ist eine Bewegungsänderung.", "medium"]
  ]
};


const geschichte = {
  title: "Geschichte · Frühe Neuzeit",
  intro: "Lerne Reformation, Dreißigjährigen Krieg, die Konflikte um Südosteuropa und die Französische Revolution.",
  topics: {
    "reformation-gegenreformation": {
      title: "Reformation und Gegenreformation",
      intro: "Ablasshandel, Martin Luther und die religiöse Spaltung Europas.",
      lessons: [
        ["Der Ablasshandel", "Beim Ablasshandel verkaufte die katholische Kirche Ablassbriefe. Den Menschen wurde vermittelt, dass sie damit zeitliche Sündenstrafen verkürzen könnten. Der Handel mit dem Erlass von Sündenstrafen wurde von vielen kritisiert."],
        ["Martin Luther und die 95 Thesen", "Martin Luther war ein deutscher Mönch und Theologe. Am 31. Oktober 1517 veröffentlichte er seine 95 Thesen. Darin wandte er sich besonders gegen Missstände in der katholischen Kirche, zum Beispiel den Ablasshandel und den Verkauf von Ämtern."],
        ["Die Reformation", "Reformation bedeutet Erneuerung. Luther forderte eine Erneuerung der katholischen Kirche. Er übersetzte außerdem die Bibel in eine verständliche deutsche Sprache. Seine Lehre verbreitete sich rasch und führte zur Entstehung evangelischer Kirchen."],
        ["Die Gegenreformation", "Die Gegenreformation war die Reaktion der katholischen Kirche auf die Reformation. Ihr Ziel war es, die Ausbreitung des Protestantismus einzudämmen und die Einheit der katholischen Kirche wiederherzustellen. In manchen Gebieten wurden Menschen zum katholischen Glauben gezwungen."],
        ["Reformation in Österreich", "In Österreich gab es viele Anhängerinnen und Anhänger der Lehren Luthers. Im Augsburger Religionsfrieden von 1555 wurde festgelegt, dass die Landesherren die Religion ihrer Bevölkerung bestimmen konnten. Im Zusammenhang damit galt die Regel: Wessen das Land, dessen die Religion."]
      ],
      quiz: [
        choice("Was versteht man unter dem Ablasshandel?", ["Den Handel mit dem Erlass von Sündenstrafen", "Den Verkauf von Grundstücken", "Den Handel mit Bibeln"], 0, "Beim Ablasshandel verkaufte die Kirche Ablassbriefe, die Sündenstrafen verkürzen sollten.", "easy"),
        choice("Wer war Martin Luther?", ["Ein deutscher Mönch und Theologe", "Ein französischer König", "Ein osmanischer Sultan"], 0, "Martin Luther war ein deutscher Mönch und Theologe.", "easy"),
        choice("Was kritisierte Martin Luther an der katholischen Kirche?", ["Unter anderem Ablasshandel und den Verkauf von Ämtern", "Die Verwendung von Papier", "Den Bau von Schulen"], 0, "Luther wandte sich gegen Missstände wie den Ablasshandel und den Verkauf von Ämtern."),
        choice("Was veröffentlichte Martin Luther im Jahr 1517?", ["Seine 95 Thesen", "Den Westfälischen Frieden", "Die Erklärung der Menschenrechte"], 0, "1517 veröffentlichte Luther seine 95 Thesen.", "easy"),
        choice("Was bedeutet Reformation?", ["Erneuerung", "Eroberung", "Krönung"], 0, "Reformation bedeutet Erneuerung und bezeichnet die kirchliche Erneuerungsbewegung.", "easy"),
        choice("Was war das Ziel der Gegenreformation?", ["Die Ausbreitung des Protestantismus einzudämmen und die Einheit der katholischen Kirche wiederherzustellen", "Das Osmanische Reich zu vergrößern", "Eine neue Monarchie zu gründen"], 0, "Die Gegenreformation sollte die Ausbreitung des Protestantismus aufhalten und die katholische Einheit stärken."),
        choice("Welche Religionen standen sich in den Konflikten der Reformationszeit gegenüber?", ["Katholische und evangelische/protestantische Christen", "Buddhisten und Hindus", "Nur verschiedene orthodoxe Kirchen"], 0, "Die Reformation führte zur Spaltung des abendländischen Christentums in verschiedene religiöse Gruppen.", "easy"),
        choice("Welche Regel wurde 1555 im Augsburger Religionsfrieden festgelegt?", ["Die Landesherren bestimmten die Religion ihrer Bevölkerung", "Alle Menschen mussten evangelisch werden", "Der Papst wurde zum Kaiser gewählt"], 0, "Der Augsburger Religionsfrieden überließ die Religionsentscheidung den Landesherren.")
      ]
    },
    "dreissigjaehriger-krieg": {
      title: "Der Dreißigjährige Krieg",
      intro: "Ein Religionskonflikt, der sich zu einem großen europäischen Krieg entwickelte.",
      lessons: [
        ["Beginn und Dauer", "Der Dreißigjährige Krieg dauerte von 1618 bis 1648. Er begann in Böhmen als lokaler Konflikt zwischen einheimischen protestantischen Adeligen und dem katholischen Kaiser des Heiligen Römischen Reiches."],
        ["Ursachen und Ausweitung", "Die böhmischen Adeligen forderten Religionsfreiheit, die der Kaiser verweigerte. Der Konflikt breitete sich rasch über Mitteleuropa aus. Dänemark, Schweden, Frankreich, Spanien und weitere Staaten griffen ein, um Einfluss und Macht zu sichern."],
        ["Folgen für die Bevölkerung", "Der Krieg hatte verheerende Folgen. Soldaten und Söldner plünderten, raubten und mordeten. Gewalt, Seuchen und Hunger führten zu vielen Todesfällen. Im Heiligen Römischen Reich starben mindestens sieben Millionen Menschen. In Europa verlor mindestens ein Drittel der Bevölkerung ihr Leben. Viele Menschen flohen; Bauernhöfe und Dörfer wurden zerstört."],
        ["Der Westfälische Frieden", "Der Krieg wurde 1648 durch den Westfälischen Frieden beendet. Die Religionsfreiheit für Katholiken und Protestanten wurde bestätigt. Die politische Landschaft Europas veränderte sich: Das Heilige Römische Reich wurde geschwächt, während Frankreich zur Großmacht aufstieg."]
      ],
      quiz: [
        choice("Von wann bis wann dauerte der Dreißigjährige Krieg?", ["1618 bis 1648", "1517 bis 1555", "1789 bis 1799"], 0, "Der Dreißigjährige Krieg dauerte von 1618 bis 1648.", "easy"),
        choice("Wo begann der Krieg?", ["In Böhmen", "In Frankreich", "In Spanien"], 0, "Er begann in Böhmen als lokaler Konflikt.", "easy"),
        choice("Warum begann der Krieg?", ["Ein Konflikt zwischen protestantischen böhmischen Adeligen und dem katholischen Kaiser; die Adeligen forderten Religionsfreiheit", "Wegen eines Streits um Handelswege nach Amerika", "Wegen der Französischen Revolution"], 0, "Die böhmischen Adeligen forderten Religionsfreiheit, die der Kaiser verweigerte."),
        choice("Welche Staaten griffen im Verlauf des Krieges ein?", ["Dänemark, Schweden, Frankreich und Spanien", "Nur Österreich und Ungarn", "England, Portugal und Russland"], 0, "Mehrere europäische Staaten griffen ein, um Einfluss und Macht zu sichern."),
        choice("Welche Folgen hatte der Krieg für die Bevölkerung?", ["Plünderungen, Gewalt, Seuchen, Hunger, Flucht und zerstörte Dörfer", "Nur höhere Löhne", "Keine größeren Veränderungen"], 0, "Der Krieg brachte Gewalt, Hunger, Seuchen, Flucht und Zerstörung.", "easy"),
        choice("Durch welchen Friedensschluss wurde der Krieg beendet?", ["Westfälischer Frieden", "Augsburger Religionsfrieden", "Pariser Frieden"], 0, "Der Westfälische Frieden beendete 1648 den Krieg.", "easy"),
        choice("Welche politische Veränderung folgte auf den Krieg?", ["Das Heilige Römische Reich wurde geschwächt und Frankreich stieg zur Großmacht auf", "Das Osmanische Reich wurde aufgelöst", "Böhmen wurde zur europäischen Großmacht"], 0, "Nach dem Krieg war das Heilige Römische Reich geschwächt; Frankreich konnte aufsteigen.")
      ]
    },
    "krieg-suedosteuropa": {
      title: "Krieg um Südosteuropa",
      intro: "Der Machtkampf zwischen dem Osmanischen Reich und den Habsburgern.",
      lessons: [
        ["Zwei Großmächte", "Im 17. und 18. Jahrhundert kämpften vor allem zwei Großmächte um Besitz und Einfluss in Südosteuropa: das Osmanische Reich und die Habsburger in Österreich."],
        ["Das Osmanische Reich", "Das Osmanische Reich entstand ab dem 13. Jahrhundert auf dem Gebiet der heutigen Türkei. Es wurde nach seinem ersten Sultan Osman I. benannt. Durch Eroberungen dehnte es sich nach Asien, Afrika und Europa aus. 1453 eroberten die Osmanen die Stadt Byzanz, die Hauptstadt des Oströmischen Reiches."],
        ["Istanbul und der Sultan", "Die Stadt hatte im Laufe ihrer Geschichte drei Namen: Byzanz, Konstantinopel und Istanbul. Nach der Eroberung machten die Osmanen sie zu ihrer Hauptstadt. Sultan ist die Bezeichnung für einen islamischen Herrscher."],
        ["Die Türkenkriege und Wien", "Die Kämpfe zwischen den Habsburgern und dem Osmanischen Reich werden auch Türkenkriege genannt. Wien wurde zweimal von osmanischen Truppen belagert: 1529 und 1683. Die Belagerung von 1529 wurde nach drei Wochen abgebrochen. 1683 wurde Wien durch ein Entsatzheer befreit."],
        ["Prinz Eugen von Savoyen", "Prinz Eugen von Savoyen (1663–1736) war ein Feldherr der Habsburger. Er war Oberbefehlshaber bei der zweiten Belagerung Wiens und spielte eine wichtige Rolle in den Kämpfen gegen das Osmanische Reich."]
      ],
      quiz: [
        choice("Welche zwei Großmächte kämpften um Südosteuropa?", ["Das Osmanische Reich und die Habsburger", "Frankreich und Spanien", "Dänemark und Schweden"], 0, "Im 17. und 18. Jahrhundert kämpften vor allem das Osmanische Reich und die Habsburger um die Region.", "easy"),
        choice("Auf dem Gebiet welchen heutigen Landes entstand das Osmanische Reich?", ["Türkei", "Frankreich", "Polen"], 0, "Das Osmanische Reich entstand auf dem Gebiet der heutigen Türkei.", "easy"),
        choice("Wie bezeichnete man einen islamischen Herrscher?", ["Sultan", "Kaiser", "Landesherr"], 0, "Sultan ist die Bezeichnung für einen islamischen Herrscher.", "easy"),
        choice("Wie hieß die Hauptstadt des Osmanischen Reiches?", ["Istanbul", "Wien", "Augsburg"], 0, "Die Osmanen machten Istanbul zu ihrer Hauptstadt.", "easy"),
        choice("Welche drei Namen hatte die Stadt Istanbul im Laufe ihrer Geschichte?", ["Byzanz, Konstantinopel und Istanbul", "Wien, Vindobona und Salzburg", "Ankara, Smyrna und Athen"], 0, "Im Buch werden Byzanz, Konstantinopel und Istanbul genannt."),
        choice("In welchen Jahren wurde Wien von den Osmanen belagert?", ["1529 und 1683", "1618 und 1648", "1789 und 1799"], 0, "Wien wurde 1529 und 1683 belagert.", "easy"),
        choice("Wer war Prinz Eugen von Savoyen?", ["Ein Feldherr der Habsburger", "Ein französischer König", "Ein osmanischer Sultan"], 0, "Prinz Eugen war ein Feldherr und Oberbefehlshaber der Habsburger.", "easy")
      ]
    },
    "franzoesische-revolution": {
      title: "Die Französische Revolution",
      intro: "Die Krise des französischen Staates, die Stände und der Ballhausschwur.",
      lessons: [
        ["Krise in Frankreich", "Zu Beginn der Französischen Revolution regierte Ludwig XVI. (1754–1793). Frankreich befand sich in einer Krise: Der Staat hatte große Schulden und konnte seine Ausgaben nicht mehr bezahlen. Der König wollte neue Steuern beschließen lassen."],
        ["Die drei Stände", "1789 berief der König die Versammlung der Stände ein. Der erste Stand bestand aus Geistlichen, der zweite aus Adeligen und der dritte aus Bürgerinnen, Bürgern und Bauern. Der dritte Stand stellte rund 96 Prozent der Bevölkerung."],
        ["Steuern und Mitspracherecht", "Der dritte Stand musste die Steuern bezahlen. Er forderte ein stärkeres Mitspracherecht, eine gerechtere Vertretung und eine Reform des Staates. Die Abgeordneten wollten nicht mehr nach Ständen, sondern nach Köpfen abstimmen."],
        ["Der Ballhausschwur", "Am 20. Juni 1789 trafen sich die Abgeordneten des dritten Standes im Ballhaus von Versailles, nachdem ihnen der Zugang zum regulären Versammlungsraum verweigert worden war. Sie schworen, nicht auseinanderzugehen, bis sie eine neue Verfassung für Frankreich ausgearbeitet hätten."],
        ["Die konstitutionelle Monarchie", "Der Ballhausschwur markierte den Beginn des Übergangs von einer absoluten Herrschaft zu einer konstitutionellen Monarchie. In einer konstitutionellen Monarchie gibt es neben dem Monarchen eine gewählte Volksvertretung; die Verfassung bildet die Grundlage."]
      ],
      quiz: [
        choice("Wer regierte Frankreich zu Beginn der Französischen Revolution?", ["Ludwig XVI.", "Martin Luther", "Prinz Eugen"], 0, "Zu Beginn der Revolution regierte Ludwig XVI.", "easy"),
        choice("Warum befand sich Frankreich in einer Krise?", ["Der Staat hatte große Schulden und konnte seine Ausgaben nicht mehr bezahlen", "Es gab keine Landwirtschaft", "Frankreich war Teil des Osmanischen Reiches"], 0, "Der Staat hatte hohe Schulden und wollte neue Steuern beschließen."),
        choice("Wie hießen die drei Stände?", ["Geistliche, Adel und dritter Stand", "Kaiser, Sultan und König", "Bauern, Soldaten und Mönche"], 0, "Der erste Stand waren Geistliche, der zweite der Adel und der dritte Bürgerinnen, Bürger und Bauern.", "easy"),
        choice("Wie groß war ungefähr der Anteil des dritten Standes an der Bevölkerung?", ["Rund 96 Prozent", "Rund 20 Prozent", "Rund 5 Prozent"], 0, "Der dritte Stand stellte rund 96 Prozent der Bevölkerung.", "easy"),
        choice("Welcher Stand musste die Steuern bezahlen?", ["Der dritte Stand", "Nur der Adel", "Nur die Geistlichen"], 0, "Der dritte Stand musste die Steuern bezahlen."),
        choice("Was forderte der dritte Stand?", ["Mehr Mitspracherecht, gerechtere Vertretung und eine Reform des Staates", "Die Abschaffung aller Schulen", "Die Einführung des Sultanats"], 0, "Der dritte Stand wollte stärker mitbestimmen und den Staat reformieren."),
        choice("Was versteht man unter dem Ballhausschwur?", ["Der Schwur der Abgeordneten des dritten Standes, nicht auseinanderzugehen, bis eine Verfassung ausgearbeitet war", "Die Krönung Ludwigs XVI.", "Ein Friedensvertrag mit dem Osmanischen Reich"], 0, "Am 20. Juni 1789 schworen die Abgeordneten im Ballhaus von Versailles, bis zur Ausarbeitung einer Verfassung zusammenzubleiben.", "easy"),
        choice("Was ist eine konstitutionelle Monarchie?", ["Eine Monarchie mit Verfassung und gewählter Volksvertretung", "Eine Herrschaft ohne Gesetze", "Eine Herrschaft durch einen Sultan"], 0, "Neben dem Monarchen gibt es eine gewählte Volksvertretung; Grundlage ist eine Verfassung.")
      ]
    }
  }
};

const musik = {
  title: "Musik · Stimme, Gesang und Gehör",
  intro: "Lerne, wie die Stimme Töne erzeugt, wie unser Stimmapparat aufgebaut ist und wie Schall und Hören funktionieren.",
  topics: {
    "die-stimme": {
      title: "Die Stimme",
      intro: "Die Stimme ist unser eigenes, vielseitiges Musikinstrument.",
      lessons: [
        ["Die Stimme als Instrument", "Jeder Mensch besitzt eine Stimme. Wir brauchen dafür keine Saiten, Tasten oder Trommeln: Mit der Stimme können wir sprechen, singen, rufen, flüstern und Geräusche nachmachen."],
        ["Wie entsteht ein Ton?", "Luft aus der Lunge strömt durch den Kehlkopf. Dort werden die Stimmbänder durch die Luft in Schwingung versetzt. Diese Schwingungen erzeugen den Ton."],
        ["Hohe und tiefe Töne", "Wie schnell die Stimmbänder schwingen, beeinflusst die Tonhöhe: Je schneller sie schwingen, desto höher klingt der Ton; je langsamer sie schwingen, desto tiefer klingt er."],
        ["Die Stimme formen", "Mund, Zunge, Lippen und Rachenraum helfen dabei, die Stimme und die Laute zu formen. Wir können laut oder leise, hoch oder tief sowie fröhlich oder traurig klingen."],
        ["Stimmlagen und Musik", "Es gibt verschiedene Stimmlagen: Sopran, Alt, Tenor und Bass. Sie hängen davon ab, wie hoch oder tief jemand singen kann. Im Chor singen viele Stimmen zusammen. Die Stimme spielt zum Beispiel in Pop, Rock, Oper und Rap eine wichtige Rolle."],
        ["Atemstütze und Resonanz", "Beim Singen unterstützt eine kontrollierte Atemführung (Atemstütze) den Ton. Brust- und Kopfraum können als Resonanzräume den Klang der Stimme unterstützen."] ,
        ["Die Stimme trainieren", "Sängerinnen und Sänger trainieren ihre Stimme, damit sie sie gezielt einsetzen können – ähnlich wie man ein Instrument übt. Die Stimme ist ein einzigartiges, bewegliches und ausdrucksstarkes Instrument."]
      ],
      quiz: [
        choice("Warum ist die Stimme ein besonderes Musikinstrument?", ["Jeder Mensch hat sie bei sich und kann sie benutzen.", "Sie braucht immer ein Klavier.", "Sie funktioniert nur in einem Chor."], 0, "Die Stimme ist unser eigenes Instrument und braucht kein zusätzliches Instrument."),
        choice("Wie werden die Stimmbänder in Schwingung versetzt?", ["Durch Wasser", "Durch die Luft aus der Lunge", "Durch die Zunge allein"], 1, "Luft strömt aus der Lunge durch den Kehlkopf und versetzt die Stimmbänder in Schwingung."),
        choice("Wodurch entsteht der Ton?", ["Durch die Schwingungen der Stimmbänder", "Durch die Bewegung der Hände", "Durch die Zähne"], 0, "Die Schwingungen der Stimmbänder erzeugen den Ton."),
        choice("Was beeinflusst, ob ein Ton hoch oder tief klingt?", ["Die Schuhgröße", "Wie schnell die Stimmbänder schwingen", "Die Haarfarbe"], 1, "Die Schwingungsgeschwindigkeit der Stimmbänder beeinflusst die Tonhöhe."),
        choice("Welche Körperteile helfen, die Stimme zu formen?", ["Mund, Zunge, Lippen und Rachenraum", "Knie und Füße", "Finger und Zehen"], 0, "Mund, Zunge, Lippen und Rachenraum formen die Stimme."),
        choice("Welche Reihe enthält nur Stimmlagen?", ["Sopran, Alt, Tenor, Bass", "Pop, Rock, Rap, Jazz", "Laut, leise, schnell, langsam"], 0, "Sopran, Alt, Tenor und Bass sind Stimmlagen."),
        choice("Was ist ein Chor?", ["Viele Menschen singen gemeinsam.", "Eine einzelne Trommel", "Ein Raum ohne Musik"], 0, "Im Chor singen viele Stimmen zusammen."),
        choice("In welchen Musikrichtungen spielt die Stimme eine wichtige Rolle?", ["Pop, Rock, Oper und Rap", "Nur in Opern", "Nur in Instrumentalmusik"], 0, "Die Stimme spielt unter anderem in Pop, Rock, Oper und Rap eine wichtige Rolle."),
        choice("Was bedeutet Atemstütze beim Singen?", ["Die Atemführung unterstützt einen kontrollierten und tragfähigen Gesang.", "Man hält während des ganzen Liedes die Luft an.", "Man singt ausschließlich flüsternd."], 0, "Die Atemstütze hilft, den Atem beim Singen kontrolliert einzusetzen."),
        choice("Was ist eine Oper?", ["Ein Musiktheaterstück, in dem die Handlung vor allem durch Gesang und Musik erzählt wird.", "Ein einzelner Ton", "Ein Musikinstrument"], 0, "In einer Oper wird eine Geschichte durch Gesang, Musik und szenische Darstellung erzählt."),
        choice("Wo sitzen die Stimmlippen (Stimmbänder)?", ["Im Kehlkopf", "Im Ohr", "In der Lunge"], 0, "Die Stimmlippen liegen im Kehlkopf."),
        choice("Welche Beispiele sind Gesangs- bzw. Musikformen?", ["Oper, Rap und Sprechgesang", "Hammer, Amboss und Steigbügel", "Sopran, Alt und Bass sind Musikrichtungen"], 0, "Oper, Rap und Sprechgesang sind Beispiele für unterschiedliche Gesangs- und Musikformen."),
        choice("Wodurch kann der Klang der Stimme zusätzlich unterstützt werden?", ["Durch Resonanzräume wie Brust- und Kopfraum", "Durch die Fingernägel", "Durch die Ohrmuschel"], 0, "Brust- und Kopfraum können als Resonanzräume den Klang unterstützen."),
        choice("Was unterstützt die Atemstütze beim Singen?", ["Eine kontrollierte Atemführung", "Das Anhalten der Luft während des ganzen Liedes", "Das Singen ohne Luft"], 0, "Die Atemstütze hilft, den Atem beim Singen kontrolliert einzusetzen.")
      ]
    },
    "stimmapparat": {
      title: "Der Aufbau des Stimmapparates",
      intro: "Die Atemluft gelangt durch mehrere Bereiche zum Kehlkopf und bringt dort die Stimmbänder zum Schwingen.",
      lessons: [
        ["Der Weg der Luft", "Die Luft kommt aus der Lunge und strömt durch die Luftröhre zum Kehlkopf. Im Kehlkopf liegen die Stimmbänder. Wenn Luft hindurchströmt, können die Stimmbänder schwingen und einen Ton erzeugen."],
        ["Wichtige Bereiche", "Zum Stimmapparat gehören unter anderem Rachenraum, Mundraum, Kehlkopf mit Stimmbändern und Luftröhre. Mund, Lippen und Zunge formen die Laute. Der Rachenraum unterstützt die Klangformung."],
        ["Die Stimmbänder", "Die Stimmbänder liegen im Kehlkopf. Durch die ausströmende Luft geraten sie in Schwingung. Je nach Schwingung entsteht ein hoher oder tiefer Ton."]
      ],
      quiz: [
        choice("Wo liegen die Stimmbänder?", ["Im Kehlkopf", "Im Magen", "Im Ohr"], 0, "Die Stimmbänder befinden sich im Kehlkopf."),
        choice("Welcher Bereich führt die Luft von der Lunge zum Kehlkopf?", ["Die Luftröhre", "Der Gehörgang", "Die Speiseröhre"], 0, "Die Atemluft strömt durch die Luftröhre zum Kehlkopf."),
        choice("Welche Aufgabe haben die Stimmbänder?", ["Sie schwingen und erzeugen dadurch den Ton.", "Sie hören Geräusche.", "Sie bewegen die Beine."], 0, "Die Schwingungen der Stimmbänder erzeugen den Ton."),
        choice("Welche Teile helfen beim Formen der Laute?", ["Mund, Lippen und Zunge", "Lunge und Knie", "Ohren und Hände"], 0, "Mund, Lippen und Zunge formen die Laute."),
        choice("Was strömt durch den Kehlkopf?", ["Luft aus der Lunge", "Blut aus dem Herzen", "Wasser aus dem Magen"], 0, "Die Atemluft aus der Lunge strömt durch den Kehlkopf.")
      ]
    },
    "schall-gehoer": {
      title: "Schall und Gehör",
      intro: "Schall entsteht durch Schwingungen und wird im Ohr in Nervensignale umgewandelt.",
      lessons: [
        ["Wie entsteht Schall?", "Schall entsteht, wenn ein Körper hin und her schwingt. Eine Gitarrensaite ist ein Beispiel: Sie schwingt und stößt die Luftteilchen an. So breitet sich Schall als Welle aus. Im Weltall gibt es keine Luft; dort hört man nichts."],
        ["Der Weg durch das Ohr", "Die Ohrmuschel fängt den Schall auf. Er gelangt durch den Gehörgang zum Trommelfell. Dieses dünne Häutchen beginnt zu schwingen."],
        ["Das Mittelohr", "Im Mittelohr liegen drei winzige Knochen: Hammer, Amboss und Steigbügel. Sie leiten die Schwingungen weiter und verstärken sie."],
        ["Das Innenohr", "Im Innenohr liegt die mit Flüssigkeit gefüllte Schnecke. Feine Haarzellen wandeln die Schwingungen in Nervensignale um. Der Hörnerv leitet sie zum Gehirn. Erst dort hören wir den Ton."],
        ["Lautstärke und Gehörschutz", "Die Lautstärke misst man in Dezibel (dB). Sehr laute Musik kann die Haarzellen zerstören. Sie wachsen nicht mehr nach. Bei Lärm sollte man Gehörschutz tragen und Kopfhörer nicht zu laut einstellen."]
      ],
      quiz: [
        choice("Wann entsteht Schall?", ["Wenn ein Körper hin und her schwingt", "Wenn ein Körper ganz still liegt", "Nur wenn Licht scheint"], 0, "Schall entsteht durch Schwingungen."),
        choice("Was fängt den Schall zuerst auf?", ["Die Ohrmuschel", "Der Hörnerv", "Die Schnecke"], 0, "Die Ohrmuschel fängt den Schall auf."),
        choice("Wohin gelangt der Schall von der Ohrmuschel?", ["Durch den Gehörgang zum Trommelfell", "Direkt zum Fuß", "Durch die Luftröhre"], 0, "Der Schall gelangt durch den Gehörgang zum Trommelfell."),
        choice("Wie heißen die drei Gehörknöchelchen?", ["Hammer, Amboss und Steigbügel", "Schnecke, Ohrmuschel und Hörnerv", "Kiefer, Zunge und Kehlkopf"], 0, "Die drei Knöchelchen im Mittelohr heißen Hammer, Amboss und Steigbügel."),
        choice("Welche Aufgabe haben die Gehörknöchelchen?", ["Sie leiten die Schwingungen weiter und verstärken sie.", "Sie erzeugen Licht.", "Sie wandeln Nahrung um."], 0, "Hammer, Amboss und Steigbügel leiten die Schwingungen weiter und verstärken sie."),
        choice("Was befindet sich im Innenohr?", ["Die mit Flüssigkeit gefüllte Schnecke", "Die Luftröhre", "Die Stimmbänder"], 0, "Im Innenohr liegt die mit Flüssigkeit gefüllte Schnecke."),
        choice("Was machen die Haarzellen?", ["Sie wandeln Schwingungen in Nervensignale um.", "Sie fangen Licht ein.", "Sie bewegen das Trommelfell mit den Händen."], 0, "Feine Haarzellen wandeln die Schwingungen in Nervensignale um."),
        choice("Wohin leitet der Hörnerv die Signale?", ["Zum Gehirn", "Zur Lunge", "Zum Kehlkopf"], 0, "Der Hörnerv leitet die Nervensignale zum Gehirn."),
        choice("In welcher Einheit misst man die Lautstärke?", ["Dezibel", "Meter", "Kilogramm"], 0, "Die Lautstärke misst man in Dezibel (dB)."),
        choice("Warum sollte man Kopfhörer nicht zu laut einstellen?", ["Sehr laute Musik kann die Haarzellen schädigen.", "Sonst wird die Musik langsamer.", "Weil dann kein Schall entsteht."], 0, "Sehr laute Musik kann Haarzellen zerstören; sie wachsen nicht nach."),
        choice("Warum hört man im Weltall keinen Schall wie auf der Erde?", ["Dort gibt es keine Luft, die den Schall weiterträgt.", "Dort ist es immer zu hell.", "Weil es dort keine Ohren gibt."], 0, "Laut dem Arbeitsblatt breitet sich Schall über Luft aus; im Weltall gibt es keine Luft.")
      ]
    },
    "schall-und-blitz": {
      title: "Schall, Blitz und Donner",
      intro: "Ein Blitz ist zuerst zu sehen; der Donner wird wegen der langsameren Schallausbreitung später gehört.",
      lessons: [
        ["Schallgeschwindigkeit in der Luft", "Schall breitet sich in Luft bei ungefähr 20 °C mit rund 343 Metern pro Sekunde aus. Das entspricht ungefähr 1.235 Kilometern pro Stunde. Der genaue Wert hängt unter anderem von der Temperatur ab."],
        ["Blitz und Donner", "Bei einem Gewitter sieht man den Blitz, bevor man den Donner hört. Das Licht erreicht uns viel schneller als der Schall. Deshalb entsteht zwischen Blitz und Donner eine Zeitverzögerung."],
        ["Entfernung abschätzen", "Für eine grobe Schätzung kann man die Sekunden zwischen Blitz und Donner zählen. Teilt man die gezählten Sekunden ungefähr durch drei, erhält man die Entfernung in Kilometern. Das ist eine Näherung, keine genaue Messung."],
        ["Begriffe zum Thema", "Wichtige Begriffe aus dem Themenbereich sind Schall, Schwingung, Luft, Welle, Ohrmuschel, Gehörgang, Trommelfell, Hammer, Amboss, Steigbügel, Schnecke, Haarzellen, Hörnerv und Dezibel."]
      ],
      quiz: [
        choice("Was hört man bei einem Gewitter normalerweise zuerst?", ["Den Donner", "Man sieht zuerst den Blitz", "Beides immer exakt gleichzeitig"], 1, "Das Licht des Blitzes erreicht uns viel schneller als der Schall des Donners."),
        choice("Warum hört man den Donner später?", ["Weil sich Schall langsamer ausbreitet als Licht", "Weil Donner erst später entsteht", "Weil die Luft den Schall stoppt"], 0, "Licht ist viel schneller als Schall."),
        choice("Wie kann man die Entfernung eines Gewitters grob schätzen?", ["Sekunden zwischen Blitz und Donner zählen und durch ungefähr drei teilen", "Die Sekunden mit zehn multiplizieren", "Die Anzahl der Blitze zählen"], 0, "Die gezählten Sekunden geteilt durch ungefähr drei ergeben eine grobe Entfernung in Kilometern."),
        choice("Was ist Schall?", ["Eine sich ausbreitende Schwingung bzw. Welle", "Eine Farbe", "Eine Art Licht"], 0, "Schall breitet sich als Welle aus und entsteht durch Schwingungen."),
        choice("Wie schnell breitet sich Schall in Luft bei ungefähr 20 °C aus?", ["Etwa 343 m/s", "Etwa 3 m/s", "Etwa 300.000 km/s"], 0, "Bei ungefähr 20 °C beträgt die Schallgeschwindigkeit in Luft rund 343 m/s bzw. 1.235 km/h.")
      ]
    }
  }
};


const geography = {
  title: "Österreich · Bevölkerung, Lebensräume und Tourismus",
  intro: "Lerne die vier Teststoff-Bereiche: Österreich im Überblick, Bevölkerungsentwicklung, Zentrum und Peripherie sowie Tourismus.",
  topics: {
    "blick-oesterreich": {
      title: "Ein Blick auf Österreich",
      intro: "Österreich in Europa, Bundesländer, Nachbarstaaten, Binnenstaat und Demokratie.",
      lessons: [
        ["Lage und Staatsform", "Österreich liegt in Mitteleuropa. Es ist ein Binnenstaat, also ein Staat ohne direkten Zugang zum Meer. Österreich ist eine demokratische Republik. Menschen können politisch mitbestimmen, zum Beispiel indem sie bei Wahlen ihre Stimme abgeben."],
        ["Bundesländer und Nachbarstaaten", "Österreich besteht aus neun Bundesländern: Burgenland, Kärnten, Niederösterreich, Oberösterreich, Salzburg, Steiermark, Tirol, Vorarlberg und Wien. Österreich hat acht Nachbarstaaten: Deutschland, Tschechien, Slowakei, Ungarn, Slowenien, Italien, Schweiz und Liechtenstein."],
        ["Flüsse und Seen", "Die Donau ist der größte Fluss Österreichs. Zwei bekannte österreichische Seen sind der Neusiedler See und der Wolfgangsee."]
      ],
      quiz: [
        choice("Was bedeutet Binnenstaat?", ["Ein Staat ohne direkten Zugang zum Meer", "Ein Staat mit besonders vielen Inseln", "Ein Staat ohne Flüsse"], 0, "Ein Binnenstaat hat keinen direkten Zugang zum Meer."),
        choice("Wie viele Bundesländer hat Österreich?", ["7", "8", "9", "10"], 2, "Österreich besteht aus neun Bundesländern."),
        choice("Welcher Fluss ist der größte Fluss Österreichs?", ["Inn", "Donau", "Mur"], 1, "Die Donau ist Österreichs größter Fluss."),
        choice("Welche beiden Länder sind Nachbarstaaten Österreichs?", ["Spanien und Frankreich", "Ungarn und Italien", "Belgien und Dänemark"], 1, "Ungarn und Italien grenzen an Österreich."),
        choice("Wie können Menschen in einer Demokratie politisch mitbestimmen?", ["Durch Wahlen", "Nur durch das Bezahlen von Steuern", "Indem sie Gesetze allein beschließen"], 0, "Bei Wahlen können Bürgerinnen und Bürger ihre Vertreter bestimmen."),
        written("Wie heißt die Staatsform Österreichs? Eine demokratische …", "Republik", "Österreich ist eine demokratische Republik.", "easy")
      ]
    },
    "bevoelkerung": {
      title: "Bevölkerung",
      intro: "Ursachen für die Veränderung der Einwohnerzahl, Geburtenbilanz und Wanderungsbilanz.",
      lessons: [
        ["Warum verändert sich die Einwohnerzahl?", "Die Einwohnerzahl verändert sich durch Geburten, Sterbefälle, Einwanderung und Auswanderung. Geburten erhöhen die Einwohnerzahl, Sterbefälle verringern sie. Einwanderung erhöht sie, Auswanderung verringert sie."],
        ["Geburtenbilanz", "Die Geburtenbilanz vergleicht die Zahl der Geburten mit der Zahl der Sterbefälle. Gibt es mehr Geburten als Sterbefälle, ist sie positiv. Gibt es mehr Sterbefälle als Geburten, ist sie negativ."],
        ["Wanderungsbilanz", "Die Wanderungsbilanz vergleicht Zuwanderung und Abwanderung. Ziehen mehr Menschen zu als weg, ist sie positiv. Ziehen mehr Menschen weg als zu, ist sie negativ."],
        ["Bevölkerungsentwicklung in Österreich", "Laut deinem Buchtext gab es im Jahr 2024 in Österreich mehr als 55.000 Menschen mehr als im Jahr zuvor. Die Bevölkerungszunahme ist nicht in allen Bundesländern und Bezirken gleich. In manchen Regionen wächst die Bevölkerung, in anderen nimmt sie ab."],
        ["Warum wandern Menschen ab?", "Im Text zum Lavanttal wird beschrieben, dass ländliche Gemeinden Einwohner verlieren können. Gründe sind unter anderem zu wenige Arbeitsplätze und ein zu geringer Ausbau von Kinderbetreuung, Bildungs- und Freizeiteinrichtungen. Gute Natur und erfolgreiche Betriebe allein reichen nicht immer aus, um Menschen dauerhaft in einer Region zu halten."],
        ["Statistiken lesen", "Achte bei einer Statistik auf Titel, Zeitraum, Einheit und Legende. Vergleiche Werte erst dann. Beschreibe, welche Regionen stärker wachsen, kaum Veränderung zeigen oder Einwohner verlieren. Für den Test musst du laut Teststoff keine Jahreszahlen oder exakten Bevölkerungszahlen auswendig lernen."]
      ],
      quiz: [
        choice("Welche vier Vorgänge verändern die Einwohnerzahl?", ["Geburten, Sterbefälle, Einwanderung und Auswanderung", "Regen, Schnee, Wind und Sonne", "Arbeit, Schule, Freizeit und Urlaub"], 0, "Diese vier Vorgänge beeinflussen die Einwohnerzahl."),
        choice("Was bedeutet eine positive Geburtenbilanz?", ["Es gibt mehr Geburten als Sterbefälle.", "Es gibt mehr Sterbefälle als Geburten.", "Niemand wird geboren."], 0, "Mehr Geburten als Sterbefälle ergeben eine positive Geburtenbilanz."),
        choice("Was bedeutet eine positive Wanderungsbilanz?", ["Mehr Menschen wandern aus.", "Mehr Menschen wandern ein als aus.", "Niemand zieht um."], 1, "Eine positive Wanderungsbilanz bedeutet mehr Zuwanderung als Abwanderung."),
        choice("Welche Faktoren können laut dem Text die Abwanderung aus ländlichen Gemeinden begünstigen?", ["Zu wenige Arbeitsplätze und fehlende Einrichtungen", "Zu viele Flughäfen", "Zu viele Seen"], 0, "Der Text nennt Arbeitsplätze sowie Kinderbetreuung, Bildung und Freizeitangebote."),
        choice("Was solltest du beim Lesen einer Statistik zuerst beachten?", ["Titel, Zeitraum, Einheit und Legende", "Nur die größte Zahl", "Nur die Farben"], 0, "Diese Angaben helfen, die dargestellten Werte richtig zu verstehen."),
        written("Wie nennt man den Vergleich von Geburten und Sterbefällen? Geburten…", "bilanz", "Der Begriff lautet Geburtenbilanz.", "easy"),
        written("Wie nennt man den Vergleich von Zuwanderung und Abwanderung? Wanderungs…", "bilanz", "Der Begriff lautet Wanderungsbilanz.", "easy")
      ]
    },
    "zentrum-peripherie": {
      title: "Zentrum und Peripherie",
      intro: "Zentralräume und periphere Räume unterscheiden sowie Pull- und Push-Faktoren zuordnen.",
      lessons: [
        ["Zentralräume", "Zentralräume sind Gebiete mit vielen Menschen und vielen Angeboten. Dort gibt es häufig viele Arbeitsplätze, Schulen, Einkaufsmöglichkeiten, öffentliche Verkehrsmittel und andere Einrichtungen."],
        ["Periphere Räume", "Periphere Räume liegen eher abseits großer Zentren und sind oft dünner besiedelt. Wege zu Arbeitsplätzen, Schulen, Geschäften oder medizinischen Angeboten können länger sein. Dafür können Natur und Ruhe wichtige Vorteile sein."],
        ["Pull-Faktoren", "Pull-Faktoren sind Gründe, die Menschen an einen Ort ziehen. Beispiele sind gute Arbeitsmöglichkeiten, Ausbildung, viele Einkaufsmöglichkeiten, gute Verkehrsanbindungen und Freizeitangebote."],
        ["Push-Faktoren", "Push-Faktoren sind Gründe, die Menschen dazu bringen können, einen Ort zu verlassen. Beispiele sind wenige Arbeitsplätze, lange Wege, fehlende Bildungs- oder Freizeitangebote und schlechte Verkehrsanbindungen."],
        ["Warum ziehen Menschen in Zentralräume?", "Menschen ziehen häufig in Zentralräume, weil sie dort leichter Arbeit, Ausbildung, Geschäfte und öffentliche Angebote erreichen können. Das sind typische Pull-Faktoren. Fehlende Angebote in der Herkunftsregion können als Push-Faktoren wirken."]
      ],
      quiz: [
        choice("Was ist typisch für einen Zentralraum?", ["Viele Arbeitsplätze und Einrichtungen", "Sehr wenige Verkehrsverbindungen", "Nur einzelne verstreute Häuser"], 0, "Zentralräume bieten meist viele Arbeitsplätze und Versorgungsangebote."),
        choice("Was ist typisch für einen peripheren Raum?", ["Er liegt eher abseits großer Zentren.", "Er hat immer die höchste Bevölkerungsdichte.", "Dort gibt es ausschließlich Industrie."], 0, "Periphere Räume liegen eher außerhalb der großen Zentren."),
        choice("Was ist ein Pull-Faktor?", ["Ein Grund, der Menschen an einen Ort zieht", "Ein Grund, der Menschen von einem Ort wegdrängt", "Eine Bevölkerungsstatistik"], 0, "Pull-Faktoren machen einen Ort attraktiv."),
        choice("Was ist ein Push-Faktor?", ["Ein Grund, der Menschen zum Wegziehen bewegen kann", "Ein Grund, der Menschen anzieht", "Ein Freizeitangebot"], 0, "Push-Faktoren können Menschen dazu bewegen, einen Ort zu verlassen."),
        choice("Viele Ausbildungsplätze und gute öffentliche Verkehrsmittel sind …", ["Pull-Faktoren", "Push-Faktoren", "Geburtenbilanzen"], 0, "Diese Angebote ziehen Menschen an einen Ort.")
      ]
    },
    "tourismus": {
      title: "Tourismus",
      intro: "Österreich als Urlaubsland, wirtschaftliche Bedeutung und Auswirkungen des Tourismus auf die Umwelt.",
      lessons: [
        ["Warum ist Österreich ein beliebtes Urlaubsland?", "Österreich hat eine abwechslungsreiche Landschaft mit Seen und Bergen sowie eine eigene Kultur und historische Städte. Das zieht jedes Jahr viele Touristinnen und Touristen an. Österreich ist sowohl im Sommer- als auch im Wintertourismus ein wichtiges Urlaubsland."],
        ["Wirtschaftliche Bedeutung", "Der Tourismus schafft Arbeitsplätze. Im Buchtext steht, dass im Jahr 2022 39,8 Millionen Gäste ihren Urlaub in Österreich verbrachten und rund 220.000 Menschen im Tourismus arbeiteten. Auch andere Branchen profitieren, zum Beispiel Handel und Bauwirtschaft: Hotels, Seilbahnen und andere touristische Einrichtungen müssen gebaut, ausgestattet und versorgt werden."],
        ["Verlängerung der Wintersaison", "In Wintersportorten werden große Hotels und Skigebiete mit beheizten Sesselliften und Gondeln ausgebaut. Investitionen in Hotel- und Liftanlagen sollen die Wintersaison verlängern. Schneekanonen können schon früher Schnee erzeugen, damit Skipisten länger genutzt werden können."],
        ["Auswirkungen auf die Umwelt", "Das Wachstum des Tourismus verändert die Landschaft. Große Hotels, Liftanlagen und ausgebaute Skigebiete beanspruchen Platz. Schneekanonen benötigen Wasser und Energie. Mehr Tourismus kann außerdem mehr Verkehr und Umweltbelastung verursachen. Im Buchtext wird auch beschrieben, dass beschneite Pisten den Winterbetrieb verlängern können, während die Landschaft dadurch verändert wird."],
        ["Wirkungsgefüge: positive und negative Folgen", "Tourismus kann Arbeitsplätze und Wohlstand steigern und die Zahl der Tourismus- und Freizeitangebote erhöhen. Gleichzeitig kann er die Landschaft verändern, die Umwelt belasten und den Verkehr erhöhen. Mehr Verkehr und Umweltbelastung können die Lebensqualität der Einheimischen beeinträchtigen. Ein Wirkungsgefüge zeigt solche gegenseitigen Zusammenhänge mit Pfeilen."]
      ],
      quiz: [
        choice("Welche Eigenschaften machen Österreich laut Buchtext zu einem beliebten Urlaubsland?", ["Seen, Berge, Kultur und historische Städte", "Wüsten und tropische Regenwälder", "Nur große Industriegebiete"], 0, "Der Text nennt die abwechslungsreiche Landschaft, Kultur und historische Städte."),
        choice("Welche Branchen profitieren neben dem Tourismus?", ["Handel und Bauwirtschaft", "Nur die Raumfahrt", "Keine anderen Branchen"], 0, "Der Buchtext nennt ausdrücklich Handel und Bauwirtschaft."),
        choice("Was ist eine mögliche positive Folge des Tourismus?", ["Mehr Arbeitsplätze", "Immer weniger Verkehr", "Keine Veränderung der Wirtschaft"], 0, "Tourismus schafft Arbeitsplätze und kann Wohlstand fördern."),
        choice("Welche negative Folge kann stark wachsender Tourismus haben?", ["Veränderung der Landschaft und Umweltbelastung", "Weniger Gebäude und weniger Verkehr in jedem Fall", "Keine Auswirkungen auf die Natur"], 0, "Der Text beschreibt Landschaftsveränderung und Umweltbelastung."),
        choice("Wozu dienen Schneekanonen?", ["Sie erzeugen künstlichen Schnee.", "Sie reinigen Seen.", "Sie transportieren Gäste auf Berge."], 0, "Schneekanonen erzeugen künstlichen Schnee, damit Pisten länger genutzt werden können."),
        choice("Was zeigt ein Wirkungsgefüge?", ["Gegenseitige Zusammenhänge und Auswirkungen", "Nur eine Liste von Urlaubsorten", "Die genaue Einwohnerzahl eines Ortes"], 0, "Ein Wirkungsgefüge stellt Zusammenhänge mit Pfeilen dar."),
        written("Wie nennt man Menschen, die Urlaub in einem anderen Ort oder Land machen? …", "Touristen", "Touristinnen und Touristen besuchen einen Ort zu Urlaubszwecken.", "easy")
      ]
    }
  }
};

window.EMS_DATA = {
  subjects: [
    ["deutsch", "📚", "Nominalisierung von Verben und Adjektiven · das oder dass?", "Regeln · Lückentexte · Quiz"],
    ["englisch", "🇬🇧", "Irregular Verbs, Wortschatz und eigene Wortlisten", "Forms · Training · Wiederholung"],
    ["physik", "⚡", "Bewegung, Geschwindigkeit und Kräfte", "Lernen · Rechnen · Test"],
    ["geschichte", "🏛️", "Reformation, Kriege und Französische Revolution", "Lerntexte · Themenquiz · Wiederholung"],
    ["musik", "🎵", "Stimme, Gesang, Stimmapparat sowie Schall und Gehör", "Lernen · Begriffe · Quiz"],
    ["geographie", "🌍", "Österreich, Bevölkerung, Lebensräume und Tourismus", "Teststoff · Lerntexte · Quiz"]
  ],
  modules: { deutsch, englisch, physik, geschichte, musik, geographie: geography }
};
})();
