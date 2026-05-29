export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  duration: string;
  content: string;
  quiz: QuizQuestion[];
}

export const modules: Module[] = [
  {
    id: "01-ueberblick",
    title: "Was ist der AI Act?",
    description: "Hintergrund, Ziele und Bedeutung der weltweit ersten umfassenden KI-Regulierung.",
    icon: "📋",
    duration: "5 Min.",
    content: `
## Was ist der AI Act?

Der **EU AI Act** (Verordnung (EU) 2024/1689) ist das weltweit erste umfassende Gesetz zur Regulierung von Künstlicher Intelligenz. Er wurde am 1. August 2024 in Kraft gesetzt und gilt in allen EU-Mitgliedstaaten.

### Warum gibt es den AI Act?

KI-Systeme können enorme Chancen bieten — aber auch erhebliche Risiken für Grundrechte, Sicherheit und Demokratie. Der AI Act soll:

- **Vertrauen** in KI-Systeme stärken
- **Grundrechte** der Menschen schützen
- **Innovation** fördern, ohne Schutzstandards zu senken
- Einen **einheitlichen europäischen Markt** für KI schaffen

### Für wen gilt der AI Act?

Der AI Act gilt für alle Unternehmen, die KI-Systeme:
- in der EU **entwickeln**
- auf den EU-Markt **bringen**
- in der EU **betreiben**

Das gilt auch für Unternehmen außerhalb der EU, wenn ihre KI-Systeme in der EU verwendet werden.

### Zeitplan

| Datum | Meilenstein |
|-------|------------|
| 1. August 2024 | Inkrafttreten |
| 2. Februar 2025 | Verbot unzulässiger KI-Praktiken |
| 2. August 2026 | Regeln für Hochrisiko-KI (Anhang I) |
| 2. August 2027 | Vollständige Anwendung |

### Wichtig für Unternehmen

Jedes Unternehmen, das KI einsetzt oder entwickelt, muss prüfen, welche Regeln für die eigenen Systeme gelten. Unwissenheit schützt nicht vor Bußgeldern, die bis zu **35 Millionen Euro oder 7 % des weltweiten Jahresumsatzes** betragen können.
    `,
    quiz: [
      {
        id: "q1",
        question: "Wann ist der EU AI Act in Kraft getreten?",
        options: ["1. Januar 2024", "1. August 2024", "2. Februar 2025", "1. März 2023"],
        correctIndex: 1,
        explanation: "Der AI Act ist am 1. August 2024 in Kraft getreten, nachdem er am 13. Juni 2024 im Amtsblatt der EU veröffentlicht wurde."
      },
      {
        id: "q2",
        question: "Welches maximale Bußgeld kann bei schwerwiegenden Verstößen gegen den AI Act verhängt werden?",
        options: ["1 Mio. Euro", "10 Mio. Euro oder 2 % des Umsatzes", "35 Mio. Euro oder 7 % des Umsatzes", "100 Mio. Euro"],
        correctIndex: 2,
        explanation: "Bei den schwerwiegendsten Verstößen (z.B. verbotene KI-Praktiken) können Bußgelder von bis zu 35 Millionen Euro oder 7 % des weltweiten Jahresumsatzes verhängt werden."
      },
      {
        id: "q3",
        question: "Für welche Unternehmen gilt der AI Act?",
        options: ["Nur für EU-Unternehmen", "Nur für Tech-Konzerne", "Alle Unternehmen, die KI in der EU entwickeln, vermarkten oder betreiben", "Nur für Unternehmen mit mehr als 250 Mitarbeitern"],
        correctIndex: 2,
        explanation: "Der AI Act hat einen weiten Anwendungsbereich: Er gilt für alle Unternehmen, die KI-Systeme in der EU entwickeln, auf den EU-Markt bringen oder dort betreiben — unabhängig vom Unternehmenssitz."
      }
    ]
  },
  {
    id: "02-risikoklassen",
    title: "Die Risikoklassen",
    description: "Wie der AI Act KI-Systeme nach ihrem Risikopotenzial einteilt und was das bedeutet.",
    icon: "🎯",
    duration: "7 Min.",
    content: `
## Die vier Risikoklassen des AI Act

Der AI Act teilt alle KI-Systeme in vier Risikoklassen ein. Je höher das Risiko, desto strenger die Anforderungen.

### 1. Unvertretbares Risiko — VERBOTEN ❌

Diese KI-Systeme sind vollständig verboten, da sie fundamentale Rechte verletzen:

- **Soziale Bewertungssysteme** (Social Scoring) durch Behörden
- **Manipulation** von Menschen durch unterschwellige Techniken
- **Biometrische Massenüberwachung** in der Öffentlichkeit (mit engen Ausnahmen)
- **Emotionserkennung** am Arbeitsplatz oder in Schulen
- KI zur **Ausnutzung von Schwächen** (Alter, Behinderung)

### 2. Hohes Risiko ⚠️

Diese Systeme sind erlaubt, unterliegen aber strengen Auflagen:

- KI in **kritischer Infrastruktur** (Energie, Wasser, Verkehr)
- KI in **Bildung** (Zugangsentscheidungen, Prüfungsbewertung)
- KI im **Personalwesen** (Bewerbungsauswahl, Kündigung)
- KI in **Medizinprodukten**
- KI in **Strafverfolgung und Justiz**
- KI für **Kredit- und Versicherungsentscheidungen**

### 3. Begrenztes Risiko ℹ️

Hier gelten vor allem **Transparenzpflichten**:

- **Chatbots** müssen sich als KI zu erkennen geben
- **KI-generierte Inhalte** (Deepfakes, synthetische Medien) müssen gekennzeichnet werden
- Nutzer müssen informiert werden, wenn sie mit KI interagieren

### 4. Minimales Risiko ✅

Keine spezifischen Pflichten — aber freiwillige Verhaltenskodizes empfohlen:

- KI-gestützte **Spam-Filter**
- **Empfehlungssysteme** in Streaming-Diensten
- KI in **Videospielen**

### Die Pyramide zusammengefasst

     ❌ VERBOTEN
    ⚠️ HOHES RISIKO
   ℹ️ BEGRENZTES RISIKO
  ✅ MINIMALES RISIKO (die meisten KI-Systeme)

Die meisten KI-Systeme fallen in die Kategorie "minimales Risiko" und unterliegen kaum Einschränkungen.
    `,
    quiz: [
      {
        id: "q1",
        question: "In welche Risikoklasse fällt ein KI-System, das Bewerber bei Stellenausschreibungen automatisch aussortiert?",
        options: ["Minimales Risiko", "Begrenztes Risiko", "Hohes Risiko", "Unvertretbares Risiko (verboten)"],
        correctIndex: 2,
        explanation: "KI im Personalwesen, die bei Einstellungsentscheidungen verwendet wird, gilt als Hochrisiko-KI. Solche Systeme können erhebliche Auswirkungen auf die Beschäftigung haben und müssen strenge Anforderungen erfüllen."
      },
      {
        id: "q2",
        question: "Was gilt für Chatbots laut AI Act?",
        options: ["Sie sind verboten", "Sie sind Hochrisiko-KI", "Sie müssen sich als KI zu erkennen geben", "Es gibt keine Regeln für Chatbots"],
        correctIndex: 2,
        explanation: "Chatbots fallen unter 'begrenztes Risiko' mit einer zentralen Transparenzpflicht: Nutzer müssen darüber informiert werden, dass sie mit einer KI interagieren — nicht mit einem Menschen."
      },
      {
        id: "q3",
        question: "Welches System ist durch den AI Act vollständig verboten?",
        options: ["Ein KI-Spam-Filter", "Social Scoring durch staatliche Behörden", "Ein KI-Empfehlungsalgorithmus bei Netflix", "Ein Chatbot im Kundendienst"],
        correctIndex: 1,
        explanation: "Soziale Bewertungssysteme (Social Scoring) durch staatliche Behörden sind vollständig verboten. Sie verstoßen gegen fundamentale Grundrechte wie Würde und Nicht-Diskriminierung."
      }
    ]
  },
  {
    id: "03-verbotene-ki",
    title: "Verbotene KI-Praktiken",
    description: "Welche KI-Anwendungen ab Februar 2025 in der EU vollständig verboten sind.",
    icon: "🚫",
    duration: "6 Min.",
    content: `
## Verbotene KI-Praktiken

Seit dem **2. Februar 2025** sind bestimmte KI-Systeme in der EU vollständig verboten. Diese Verbote gelten ohne Ausnahmen für private und öffentliche Akteure.

### Die verbotenen KI-Praktiken im Detail

#### 1. Unterschwellige Manipulation
KI-Systeme, die das Verhalten von Menschen **ohne ihr Wissen** beeinflussen — zum Beispiel durch Techniken unterhalb der Wahrnehmungsschwelle — sind verboten. Das schützt die menschliche Entscheidungsfreiheit.

#### 2. Ausnutzung von Schwachstellen
KI, die gezielt **Schwächen von Personen** ausnutzt (z.B. Alter, körperliche oder geistige Behinderung, soziale Lage), um ihr Verhalten zu steuern, ist verboten.

#### 3. Social Scoring durch Behörden
**Staatliche Systeme**, die Menschen anhand ihres sozialen Verhaltens bewerten und daraus Konsequenzen ableiten (wie in China bekannt), sind in der EU vollständig verboten.

#### 4. Biometrische Massenüberwachung
Die **Echtzeit-Fernidentifikation** von Personen im öffentlichen Raum durch Behörden ist grundsätzlich verboten. Es gibt sehr enge Ausnahmen für schwere Straftaten und Terrorismus.

#### 5. Biometrische Kategorisierung
KI-Systeme, die Personen anhand biometrischer Daten nach **ethnischer Herkunft, politischen Ansichten, religiösem Glauben oder sexueller Orientierung** kategorisieren, sind verboten.

#### 6. Emotionserkennung am Arbeitsplatz und in Schulen
KI-Systeme zur **Erkennung oder Ableitung von Emotionen** bei Personen in Arbeits- und Bildungsumgebungen sind verboten. Das schützt die Privatsphäre von Mitarbeitern und Schülern.

#### 7. Predictive Policing auf Basis persönlicher Merkmale
KI, die Kriminalität auf Basis **persönlicher Merkmale** (nicht konkreter Fakten) vorhersagt, ist verboten.

### Was bedeutet das für Unternehmen?

Unternehmen sollten ihre eingesetzten KI-Systeme prüfen:

- ✅ Erfasst das System Emotionen von Mitarbeitern?
- ✅ Kategorisiert es Personen nach geschützten Merkmalen?
- ✅ Beeinflusst es Nutzer auf eine Weise, die sie nicht bewusst wahrnehmen?

Wenn ja, ist sofortiger Handlungsbedarf geboten.
    `,
    quiz: [
      {
        id: "q1",
        question: "Ab wann gelten die Verbote für unzulässige KI-Praktiken?",
        options: ["1. August 2024", "2. Februar 2025", "2. August 2026", "1. Januar 2027"],
        correctIndex: 1,
        explanation: "Die Verbote für unzulässige KI-Praktiken gelten seit dem 2. Februar 2025 — das war der erste große Anwendungszeitraum des AI Acts, sechs Monate nach Inkrafttreten."
      },
      {
        id: "q2",
        question: "Welches KI-System ist laut AI Act NICHT verboten?",
        options: ["Social Scoring durch staatliche Behörden", "Emotionserkennung bei Mitarbeitern", "KI-gestützter Spam-Filter", "Biometrische Massenüberwachung in Echtzeit"],
        correctIndex: 2,
        explanation: "Ein KI-gestützter Spam-Filter ist eine harmlose Anwendung mit minimalem Risiko und vollständig erlaubt. Die anderen drei Optionen sind verbotene KI-Praktiken."
      },
      {
        id: "q3",
        question: "Darf eine Schule KI einsetzen, um die Emotionen von Schülern zu erkennen?",
        options: ["Ja, unbeschränkt", "Ja, mit elterlicher Einwilligung", "Nein, das ist verboten", "Ja, aber nur für Notfälle"],
        correctIndex: 2,
        explanation: "Emotionserkennung in Bildungseinrichtungen ist durch den AI Act ausdrücklich verboten — unabhängig von Einwilligungen. Das Verbot schützt die Privatsphäre und Würde von Schülern."
      }
    ]
  },
  {
    id: "04-hochrisiko",
    title: "Hochrisiko-KI-Systeme",
    description: "Anforderungen und Pflichten für KI-Systeme, die besondere Aufmerksamkeit erfordern.",
    icon: "⚠️",
    duration: "8 Min.",
    content: `
## Hochrisiko-KI-Systeme

Hochrisiko-KI-Systeme sind erlaubt — aber nur unter strikten Bedingungen. Sie müssen nachweislich sicher und zuverlässig sein, bevor sie eingesetzt werden dürfen.

### Wann ist ein KI-System "Hochrisiko"?

Ein System gilt als Hochrisiko, wenn es in einem der folgenden Bereiche eingesetzt wird:

| Bereich | Beispiele |
|---------|-----------|
| Kritische Infrastruktur | Stromversorgung, Wasserwerke, Verkehrssteuerung |
| Bildung | Zugangsprüfungen, automatische Bewertungen |
| Beschäftigung | Bewerbungsauswahl, Leistungsüberwachung, Kündigung |
| Wesentliche Dienstleistungen | Kredit, Versicherung, Sozialhilfe |
| Strafverfolgung | Verdächtigenanalyse, Kriminalitätsprävention |
| Grenzkontrolle | Risikoanalyse, Dokumentenprüfung |
| Justiz | Urteilsunterstützung, Rechtsstreitigkeiten |
| Medizinprodukte | Diagnose, Behandlungsempfehlung |

### Pflichten für Anbieter von Hochrisiko-KI

#### 1. Risikomanagementsystem
Ein kontinuierliches System zur Identifikation, Analyse und Minderung von Risiken muss etabliert werden.

#### 2. Datenqualität
Trainingsdaten müssen **relevant, repräsentativ, fehlerfrei und vollständig** sein. Diskriminierende Verzerrungen müssen minimiert werden.

#### 3. Technische Dokumentation
Umfassende Dokumentation über das System, seine Zwecke und Risiken muss vor dem Marktstart erstellt und gepflegt werden.

#### 4. Protokollierung (Logging)
Hochrisiko-KI-Systeme müssen **automatische Logs** erstellen, die Rückverfolgbarkeit ermöglichen.

#### 5. Transparenz gegenüber Nutzern
Nutzer müssen klare Informationen über das KI-System, seine Fähigkeiten und Einschränkungen erhalten.

#### 6. Menschliche Aufsicht
Es müssen Mechanismen vorhanden sein, die **menschliche Eingriffe** ermöglichen — Entscheidungen dürfen nicht vollständig automatisiert ablaufen.

#### 7. Genauigkeit, Robustheit, Cybersicherheit
Das System muss nachweislich **zuverlässig** sein und gegen Angriffe geschützt werden.

#### 8. Konformitätsbewertung
Vor dem Markteintritt muss eine **CE-Kennzeichnung** und Registrierung in der EU-Datenbank erfolgen.

### Was bedeutet das für Unternehmen als Nutzer?

Auch **Nutzer** (nicht nur Anbieter) von Hochrisiko-KI tragen Verantwortung:

- Systeme nur gemäß Anweisungen einsetzen
- Mitarbeiter schulen
- Menschliche Aufsicht sicherstellen
- Vorfälle melden
    `,
    quiz: [
      {
        id: "q1",
        question: "Ein Unternehmen setzt KI zur automatischen Vorselektion von Bewerbungen ein. In welche Kategorie fällt dieses System?",
        options: ["Minimales Risiko", "Begrenztes Risiko", "Hohes Risiko", "Unvertretbares Risiko"],
        correctIndex: 2,
        explanation: "KI im Bereich Beschäftigung — insbesondere bei Einstellungsentscheidungen — gilt als Hochrisiko-KI. Solche Systeme können erhebliche Auswirkungen auf das Leben von Menschen haben."
      },
      {
        id: "q2",
        question: "Was ist KEINE Pflicht für Anbieter von Hochrisiko-KI?",
        options: ["Automatische Protokollierung (Logging)", "Ein Risikomanagementsystem", "Das System muss kostenlos angeboten werden", "Menschliche Aufsicht ermöglichen"],
        correctIndex: 2,
        explanation: "Es gibt keine Kostenpflicht für Hochrisiko-KI. Die Anforderungen beziehen sich auf Sicherheit, Transparenz, Dokumentation und Aufsicht — nicht auf Preisgestaltung."
      },
      {
        id: "q3",
        question: "Darf eine Hochrisiko-KI Entscheidungen vollständig ohne menschliche Aufsicht treffen?",
        options: ["Ja, wenn sie nachweislich genau ist", "Ja, nach einer Testphase", "Nein, menschliche Aufsicht ist stets erforderlich", "Nur bei Routineentscheidungen"],
        correctIndex: 2,
        explanation: "Eine der Kernpflichten für Hochrisiko-KI ist die menschliche Aufsicht. Es müssen immer Mechanismen vorhanden sein, die es Menschen ermöglichen, einzugreifen und Entscheidungen zu überprüfen oder zu stoppen."
      }
    ]
  },
  {
    id: "05-transparenz",
    title: "Transparenzpflichten",
    description: "Was Unternehmen offenlegen müssen, wenn sie KI einsetzen oder KI-Inhalte produzieren.",
    icon: "👁️",
    duration: "5 Min.",
    content: `
## Transparenzpflichten im AI Act

Vertrauen in KI entsteht durch Transparenz. Der AI Act schreibt vor, wann und wie Nutzer über den Einsatz von KI informiert werden müssen.

### Wer muss was offenlegen?

#### Chatbots und virtuelle Assistenten
Jedes System, das mit Menschen auf natürliche Sprache interagiert, muss:
- Klar **erkennbar machen**, dass es sich um ein KI-System handelt
- Die Information muss **vor der Interaktion** erfolgen
- Ausnahme: Das System ist offensichtlich ein Werkzeug (z.B. Textverarbeitung)

**Praxis-Beispiel:** Ein KI-Kundenservice-Bot muss sich als Bot vorstellen, bevor das Gespräch beginnt.

#### KI-generierte Inhalte (Deepfakes & Co.)
Synthetische Medien, die echte Personen, Orte oder Ereignisse darstellen, müssen gekennzeichnet werden:
- **Deepfake-Videos** müssen als KI-generiert markiert sein
- **KI-generierte Texte** in Nachrichten und Medien müssen gekennzeichnet werden
- **Synthetische Sprachaufnahmen** (Voice Cloning) müssen transparent sein

#### Emotionserkennung und Biometrie (erlaubte Fälle)
Wenn ein System Emotionen erkennt oder biometrische Daten verarbeitet (soweit noch erlaubt), müssen betroffene Personen informiert werden.

### Kennzeichnungspflicht für KI-generierte Inhalte

Die EU-Kommission entwickelt technische Standards für **maschinenlesbare Wasserzeichen** und Metadaten. Bis dahin gilt:

- Klare **visuelle oder textliche Kennzeichnung**
- Informationen müssen für den durchschnittlichen Nutzer **verständlich** sein

### Ausnahmen

Transparenzpflichten gelten **nicht** bei:
- Genehmigter Strafverfolgung (unter strengen Bedingungen)
- Systemen, die eindeutig als Werkzeuge erkennbar sind (keine Täuschung möglich)

### Tipps für Unternehmen

1. **Chatbots:** Immer als KI kennzeichnen — am Anfang jeder Interaktion
2. **Marketing:** KI-generierte Bilder/Videos in Werbung kennzeichnen
3. **Content:** Automatisch erstellte Texte als KI-generiert markieren
4. **HR:** Mitarbeiter über KI-Überwachungssysteme informieren
    `,
    quiz: [
      {
        id: "q1",
        question: "Ein Unternehmen betreibt einen KI-Chatbot für den Kundendienst. Was muss es tun?",
        options: ["Nichts — Chatbots sind minimal riskant", "Den Chatbot als KI kennzeichnen, bevor die Interaktion beginnt", "Den Chatbot als Hochrisiko-System registrieren", "Den Chatbot nur tagsüber betreiben"],
        correctIndex: 1,
        explanation: "Chatbots unterliegen Transparenzpflichten: Nutzer müssen erkennen können, dass sie mit einer KI interagieren — und zwar bevor das Gespräch beginnt."
      },
      {
        id: "q2",
        question: "Ein Unternehmen veröffentlicht ein KI-generiertes Video in einer Werbekampagne. Was ist erforderlich?",
        options: ["Keine Kennzeichnung nötig, wenn es gut aussieht", "Das Video muss als KI-generiert gekennzeichnet werden", "Das Video muss von einer Behörde genehmigt werden", "KI-generierte Videos sind vollständig verboten"],
        correctIndex: 1,
        explanation: "KI-generierte oder synthetische Inhalte müssen als solche gekennzeichnet werden. Das gilt für Videos, Bilder, Texte und Audioinhalte, die durch KI erstellt wurden."
      },
      {
        id: "q3",
        question: "Für welches System gilt KEINE Transparenzpflicht?",
        options: ["Einen Kundenservice-Chatbot", "Ein KI-System zur Spam-Filterung", "Ein Deepfake-Video", "Ein Emotionserkennungssystem"],
        correctIndex: 1,
        explanation: "Ein Spam-Filter ist ein reines Werkzeug im Hintergrund — er interagiert nicht direkt mit Nutzern und täuscht niemanden. Daher gelten für ihn keine Transparenzpflichten."
      }
    ]
  },
  {
    id: "06-governance",
    title: "KI-Governance im Unternehmen",
    description: "Wie Unternehmen interne Strukturen für AI-Act-Konformität aufbauen.",
    icon: "🏢",
    duration: "7 Min.",
    content: `
## KI-Governance: Compliance im Unternehmen

Der AI Act stellt nicht nur technische, sondern auch **organisatorische Anforderungen**. Unternehmen müssen interne Strukturen aufbauen, um KI verantwortungsvoll einzusetzen.

### Wer ist verantwortlich?

Der AI Act unterscheidet zwei zentrale Rollen:

#### Anbieter (Provider)
Unternehmen, die KI-Systeme **entwickeln und auf den Markt bringen**.
- Trägt die Hauptverantwortung für Sicherheit und Konformität
- Muss technische Dokumentation erstellen
- Muss Konformitätsbewertung durchführen

#### Betreiber (Deployer)
Unternehmen, die fertige KI-Systeme **für eigene Zwecke einsetzen**.
- Verantwortung für korrekten Einsatz
- Muss Nutzer informieren
- Muss menschliche Aufsicht sicherstellen

### Die KI-Governance-Struktur

#### 1. KI-Inventar anlegen
Das erste Schritt: **Welche KI-Systeme nutzen wir eigentlich?**
- Liste aller eingesetzten KI-Systeme
- Klassifizierung nach Risikoklasse
- Zuständigkeiten festlegen

#### 2. Risikoklassen prüfen
Für jedes System:
- Fällt es unter verbotene Praktiken?
- Ist es Hochrisiko?
- Welche Transparenzpflichten gelten?

#### 3. Interne Richtlinien entwickeln
- **KI-Policy:** Grundsätze für KI-Einsatz im Unternehmen
- **Schulungsplan:** Mitarbeiter über AI Act informieren
- **Incident-Response:** Was tun bei KI-Fehlern?

#### 4. Menschliche Aufsicht sicherstellen
Für Hochrisiko-KI: klare Prozesse, wer KI-Entscheidungen überwacht und ggf. überstimmt.

#### 5. Dokumentation und Nachweisführung
- Alles dokumentieren — behördliche Prüfungen kommen
- Änderungen an KI-Systemen protokollieren
- Schulungen nachweisen

### Praxis-Checkliste für Unternehmen

| Aufgabe | Priorität |
|---------|-----------|
| KI-Inventar erstellen | 🔴 Hoch |
| Risikoklassen bestimmen | 🔴 Hoch |
| Verbotene Systeme identifizieren | 🔴 Hoch |
| Mitarbeiter schulen | 🟡 Mittel |
| KI-Richtlinie entwickeln | 🟡 Mittel |
| Dokumentationssystem aufbauen | 🟡 Mittel |
| Externe Prüfung für Hochrisiko-KI | 🟢 Wenn relevant |

### Der "Tone from the Top"

Erfolgreiche KI-Governance beginnt bei der Geschäftsführung. **KI-Compliance ist Chefsache** — nicht nur Aufgabe der IT-Abteilung.
    `,
    quiz: [
      {
        id: "q1",
        question: "Was ist der erste Schritt beim Aufbau einer KI-Governance im Unternehmen?",
        options: ["Alle KI-Systeme sofort abschalten", "Ein KI-Inventar aller eingesetzten Systeme erstellen", "Einen externen Berater beauftragen", "Die Mitarbeiter über KI schulen"],
        correctIndex: 1,
        explanation: "Bevor man KI-Risiken managen kann, muss man wissen, welche KI-Systeme überhaupt im Einsatz sind. Das KI-Inventar ist der unverzichtbare erste Schritt jeder Governance-Initiative."
      },
      {
        id: "q2",
        question: "Welche Rolle hat ein Unternehmen, das einen fertigen KI-Chatbot von einem Drittanbieter für seinen Kundendienst einsetzt?",
        options: ["Anbieter", "Betreiber", "Regulierer", "Entwickler"],
        correctIndex: 1,
        explanation: "Ein Unternehmen, das ein fertiges KI-System für eigene Zwecke einsetzt, ist ein 'Betreiber' (Deployer). Als solcher trägt es Verantwortung für den korrekten Einsatz, auch wenn es das System nicht selbst entwickelt hat."
      },
      {
        id: "q3",
        question: "Wessen Aufgabe ist KI-Compliance im Unternehmen?",
        options: ["Ausschließlich der IT-Abteilung", "Nur der Rechtsabteilung", "Der gesamten Organisation — mit Führung durch die Geschäftsführung", "Nur externer Berater"],
        correctIndex: 2,
        explanation: "KI-Governance ist eine unternehmensweite Aufgabe. Sie erfordert das Engagement der Geschäftsführung ('Tone from the Top') und die Zusammenarbeit von IT, Legal, HR und allen Fachbereichen."
      }
    ]
  },
  {
    id: "07-sanktionen",
    title: "Sanktionen & Durchsetzung",
    description: "Was bei Verstößen gegen den AI Act passiert und welche Behörden zuständig sind.",
    icon: "⚖️",
    duration: "5 Min.",
    content: `
## Sanktionen und Durchsetzung des AI Act

Der AI Act hat Zähne: Bei Verstößen drohen erhebliche Geldbußen und Reputationsschäden.

### Die Bußgeld-Staffelung

| Verstoß | Maximales Bußgeld |
|---------|------------------|
| Verbotene KI-Praktiken einsetzen | **35 Mio. € oder 7 % des Jahresumsatzes** |
| Pflichten für Hochrisiko-KI verletzen | **15 Mio. € oder 3 % des Jahresumsatzes** |
| Falsche oder irreführende Informationen an Behörden | **7,5 Mio. € oder 1,5 % des Jahresumsatzes** |

*Es gilt immer der höhere Wert.*

Für **KMU und Startups** gelten geringere Höchstgrenzen.

### Wer setzt den AI Act durch?

#### Nationale Behörden
Jeder EU-Mitgliedstaat benennt eine **nationale zuständige Behörde**. In Deutschland wird das voraussichtlich eine Bundesbehörde sein (noch nicht final bestimmt, Stand 2024).

Diese Behörden:
- Führen Marktüberwachung durch
- Reagieren auf Beschwerden
- Verhängen Bußgelder

#### EU AI Office
Das **EU AI Office** (bei der EU-Kommission) ist zuständig für:
- KI-Systeme mit allgemeinem Verwendungszweck (General Purpose AI / GPAI)
- Koordination zwischen den Mitgliedstaaten
- Durchsetzung gegenüber Anbietern von mächtigsten KI-Modellen

### Was passiert bei einem Verstoß?

1. **Behörde ermittelt** (auf Beschwerde oder eigene Initiative)
2. **Stellungnahme des Unternehmens** wird eingeholt
3. **Korrekturmaßnahmen** können angeordnet werden
4. **Bußgeld** wird festgesetzt — mit Möglichkeit des Einspruchs
5. **Rückruf oder Verbot** des KI-Systems ist möglich

### Weitere Konsequenzen

Neben Bußgeldern drohen:
- **Reputationsschäden** (öffentliche Verfahren)
- **Zivilrechtliche Klagen** von betroffenen Personen
- **Vertragsstrafen** von Geschäftspartnern
- **Haftungsrisiken** bei KI-Unfällen

### Whistleblower-Schutz

Der AI Act enthält explizite **Schutzregelungen für Hinweisgeber**: Personen, die Verstöße melden, sind vor Vergeltungsmaßnahmen geschützt.

### Praktische Konsequenz

Compliance lohnt sich: Die Kosten für Compliance-Maßnahmen sind in aller Regel **deutlich geringer** als mögliche Bußgelder und Reputationsschäden.
    `,
    quiz: [
      {
        id: "q1",
        question: "Welches Bußgeld droht maximal für den Einsatz verbotener KI-Praktiken?",
        options: ["1 Mio. € oder 0,5 % Umsatz", "7,5 Mio. € oder 1,5 % Umsatz", "15 Mio. € oder 3 % Umsatz", "35 Mio. € oder 7 % Umsatz"],
        correctIndex: 3,
        explanation: "Für den Einsatz verbotener KI-Praktiken (die schwersten Verstöße) sieht der AI Act Bußgelder von bis zu 35 Mio. € oder 7 % des weltweiten Jahresumsatzes vor — je nachdem, was höher ist."
      },
      {
        id: "q2",
        question: "Wer ist in der EU für die Durchsetzung gegenüber Anbietern mächtiger KI-Modelle (GPAI) zuständig?",
        options: ["Die nationalen Datenschutzbehörden", "Das Europäische Parlament", "Das EU AI Office bei der EU-Kommission", "Interpol"],
        correctIndex: 2,
        explanation: "Das EU AI Office — angesiedelt bei der EU-Kommission — ist für KI-Systeme mit allgemeinem Verwendungszweck (GPAI) und die Koordination auf europäischer Ebene zuständig."
      },
      {
        id: "q3",
        question: "Was schützt der AI Act bezüglich Whistleblowern?",
        options: ["Es gibt keinen Schutz für Whistleblower", "Personen, die Verstöße melden, sind vor Vergeltungsmaßnahmen geschützt", "Whistleblower erhalten eine finanzielle Belohnung", "Nur anonyme Meldungen sind möglich"],
        correctIndex: 1,
        explanation: "Der AI Act enthält explizite Schutzregelungen für Hinweisgeber: Menschen, die Verstöße gegen den AI Act melden, sind vor Vergeltungsmaßnahmen durch ihren Arbeitgeber geschützt."
      }
    ]
  },
  {
    id: "08-praxis",
    title: "AI Act in der Praxis",
    description: "Konkrete Fallbeispiele und Handlungsempfehlungen für den Unternehmensalltag.",
    icon: "💼",
    duration: "6 Min.",
    content: `
## AI Act in der Praxis

Theorie ist gut — Praxis ist besser. In diesem Modul schauen wir uns konkrete Anwendungsfälle an.

### Fallbeispiel 1: HR-Software mit KI

**Situation:** Ein mittelständisches Unternehmen kauft eine HR-Software, die KI nutzt, um Bewerbungen automatisch zu ranken und vorzusortieren.

**Analyse:**
- Einsatz im Beschäftigungsbereich → **Hochrisiko-KI**
- Das Unternehmen ist **Betreiber** (nicht Anbieter)

**Pflichten des Unternehmens:**
- Prüfen, ob der Softwareanbieter AI-Act-konform ist (CE-Kennzeichnung?)
- Mitarbeiter schulen, die das System nutzen
- **Menschliche Aufsicht** sicherstellen — keine vollautomatischen Ablehnungen
- Bewerber über KI-Einsatz informieren

---

### Fallbeispiel 2: Chatbot auf der Website

**Situation:** Ein Einzelhändler integriert einen KI-Chatbot für Kundenfragen.

**Analyse:**
- Direkter Kundenkontakt mit KI → **Transparenzpflicht**
- Kein Hochrisiko, aber Kennzeichnungspflicht

**Pflichten:**
- Chatbot **als KI kennzeichnen** (z.B. "Ich bin der KI-Assistent von…")
- Kunden müssen verstehen, dass sie nicht mit einem Menschen sprechen

---

### Fallbeispiel 3: KI für Kreditvergabe

**Situation:** Eine Bank setzt KI ein, die bei der Kreditentscheidung unterstützt.

**Analyse:**
- Kreditvergabe → **Hochrisiko-KI**
- Erheblicher Einfluss auf das Leben von Menschen

**Pflichten:**
- Vollständige technische Dokumentation
- Erklärbarkeit: Kunden müssen Gründe für Ablehnung erfahren können
- Regelmäßige Prüfung auf Diskriminierung
- Menschliche Letztentscheidung

---

### Fallbeispiel 4: KI-generierte Marketing-Inhalte

**Situation:** Die Marketing-Abteilung nutzt KI, um Werbetexte und -bilder zu erstellen.

**Analyse:**
- Minimales Risiko für die eingesetzte KI selbst
- Aber: **Transparenzpflicht** für die erstellten Inhalte, wenn Deepfakes oder täuschend echte Inhalte entstehen

**Empfehlung:**
- Intern unkompliziert nutzbar
- Für externe Inhalte: bei täuschend echten Bildern/Videos Kennzeichnung prüfen

---

### Schnell-Checkliste für den Alltag

Bevor Sie eine neue KI-Lösung einführen, fragen Sie sich:

1. **Was macht das System?** (Funktion verstehen)
2. **In welchem Bereich wird es eingesetzt?** (Risikoklasse prüfen)
3. **Sind wir Anbieter oder Betreiber?**
4. **Ist der Anbieter AI-Act-konform?** (CE-Kennzeichnung, Dokumentation)
5. **Welche Transparenzpflichten gelten?**
6. **Wie stellen wir menschliche Aufsicht sicher?**
7. **Wie dokumentieren wir den Einsatz?**
    `,
    quiz: [
      {
        id: "q1",
        question: "Ein Unternehmen kauft eine KI-gestützte HR-Software. Darf die Software Bewerber vollständig automatisch ablehnen?",
        options: ["Ja, das ist der Vorteil von KI", "Nein — menschliche Aufsicht und Letztentscheidung sind erforderlich", "Ja, wenn die Software zertifiziert ist", "Nur für interne Bewerber"],
        correctIndex: 1,
        explanation: "KI im HR-Bereich ist Hochrisiko-KI. Das bedeutet: Menschliche Aufsicht ist zwingend erforderlich. Vollständig automatische Ablehnungen ohne menschliche Überprüfung sind nicht zulässig."
      },
      {
        id: "q2",
        question: "Was sollte ein Unternehmen als erstes prüfen, bevor es eine KI-Lösung eines Drittanbieters einsetzt?",
        options: ["Den Preis der Software", "Ob der Anbieter AI-Act-konform ist (z.B. CE-Kennzeichnung)", "Ob die Konkurrenz dasselbe System nutzt", "Die Ladegeschwindigkeit des Systems"],
        correctIndex: 1,
        explanation: "Auch als Betreiber (nicht Anbieter) trägt ein Unternehmen Verantwortung. Bevor man ein KI-System einsetzt, sollte geprüft werden, ob der Anbieter die AI-Act-Anforderungen erfüllt."
      },
      {
        id: "q3",
        question: "Eine Bank lehnt einen Kreditantrag ab, der von einer KI bewertet wurde. Was hat der Antragsteller ein Recht zu erfahren?",
        options: ["Gar nichts — Geschäftsgeheimnisse schützen die Bank", "Nur die Entscheidung, nicht die Begründung", "Die Gründe für die Ablehnung (Erklärbarkeit)", "Den genauen Algorithmus-Quellcode"],
        correctIndex: 2,
        explanation: "Bei Hochrisiko-KI — wie KI bei der Kreditvergabe — müssen Betroffene die Gründe für eine negative Entscheidung erfahren können. Das Recht auf Erklärbarkeit ist ein Kernprinzip des AI Acts."
      }
    ]
  }
];
