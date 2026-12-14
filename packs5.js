/* Anitché — Banque de mots (v1.13) pour le mode Cartes : un mot, ses traductions, un exemple montré à la correction.
   Chaque mot donne 2 cartes : anglais → français et français → anglais.
   Champs : en (mot anglais), fr (traductions acceptées, la 1re est affichée), ex (exemple), exfr (traduction), note (facultatif).
   Phrases d'exemple originales écrites pour Anitché. */
window.ANITCHE_VOCAB = {
  themes: [
    { id: 'v-finance', name: 'Finance et paie', icon: '💰', words: [
      { id: 'payroll', en: 'payroll', fr: ['la paie', 'masse salariale'], ex: "Payroll closes on the 25th every month.", exfr: "La paie est clôturée le 25 de chaque mois." },
      { id: 'payslip', en: 'payslip', fr: ['fiche de paie', 'bulletin de salaire'], ex: "Your payslip shows the overtime you worked.", exfr: "Ta fiche de paie indique les heures sup que tu as faites.", note: "US : « pay stub »." },
      { id: 'gross', en: 'gross salary', fr: ['salaire brut'], ex: "Her gross salary is fifty thousand a year.", exfr: "Son salaire brut est de cinquante mille par an." },
      { id: 'net', en: 'take-home pay', fr: ['salaire net', 'net à payer'], ex: "After taxes, my take-home pay is much lower.", exfr: "Après les impôts, mon salaire net est bien plus bas.", note: "On dit aussi « net pay » ou « net salary »." },
      { id: 'deduction', en: 'deduction', fr: ['retenue', 'déduction'], ex: "There's a deduction for the pension plan.", exfr: "Il y a une retenue pour la retraite." },
      { id: 'allowance', en: 'allowance', fr: ['indemnité', 'allocation', 'prime'], ex: "Field staff get a transport allowance.", exfr: "Le personnel de terrain touche une indemnité de transport." },
      { id: 'overtime', en: 'overtime', fr: ['heures supplémentaires', 'heures sup'], ex: "We paid a lot of overtime during the harvest.", exfr: "On a payé beaucoup d'heures sup pendant la récolte." },
      { id: 'headcount', en: 'headcount', fr: ['effectif'], ex: "Our headcount grew by twenty percent this year.", exfr: "Notre effectif a augmenté de vingt pour cent cette année." },
      { id: 'budget', en: 'budget', fr: ['budget'], ex: "We're already over budget for the quarter.", exfr: "On a déjà dépassé le budget du trimestre.", note: "« Over budget » = au-dessus du budget, « under budget » = en dessous." },
      { id: 'accrual', en: 'accrual', fr: ['provision', 'charge à payer'], ex: "Book an accrual for the bonuses not paid yet.", exfr: "Passe une provision pour les primes pas encore versées." },
      { id: 'raise', en: 'raise', fr: ['augmentation'], ex: "She asked for a raise after two years.", exfr: "Elle a demandé une augmentation après deux ans.", note: "US : « raise ». UK : « pay rise »." },
      { id: 'invoice', en: 'invoice', fr: ['facture'], ex: "Please send the invoice to the finance team.", exfr: "Merci d'envoyer la facture à l'équipe finance." }
    ] },

    { id: 'v-travail', name: 'Travail et bureau', icon: '💼', words: [
      { id: 'deadline', en: 'deadline', fr: ['date limite', 'échéance'], ex: "The deadline for the report is Friday.", exfr: "La date limite pour le rapport est vendredi." },
      { id: 'meeting', en: 'meeting', fr: ['réunion'], ex: "I have back-to-back meetings all morning.", exfr: "J'ai des réunions à la chaîne toute la matinée." },
      { id: 'coworker', en: 'coworker', fr: ['collègue'], ex: "My coworker helped me with the file.", exfr: "Mon collègue m'a aidé avec le fichier.", note: "Plus soutenu : « colleague »." },
      { id: 'manager', en: 'manager', fr: ['responsable', 'manager', 'chef'], ex: "I need to check with my manager first.", exfr: "Je dois d'abord voir avec mon responsable." },
      { id: 'task', en: 'task', fr: ['tâche'], ex: "This task should take about an hour.", exfr: "Cette tâche devrait prendre environ une heure." },
      { id: 'workload', en: 'workload', fr: ['charge de travail'], ex: "My workload is crazy this week.", exfr: "Ma charge de travail est énorme cette semaine." },
      { id: 'skills', en: 'skills', fr: ['compétences'], ex: "This job needs strong Excel skills.", exfr: "Ce poste demande de solides compétences sur Excel." },
      { id: 'hire', en: 'to hire', fr: ['embaucher', 'recruter'], ex: "We're going to hire six people.", exfr: "On va embaucher six personnes." },
      { id: 'fire', en: 'to fire', fr: ['licencier', 'virer'], ex: "He was fired for being late every day.", exfr: "Il a été licencié pour ses retards quotidiens.", note: "« Lay off » = licencier pour raisons économiques." },
      { id: 'reminder', en: 'reminder', fr: ['rappel', 'relance'], ex: "Just a quick reminder: the meeting is at ten.", exfr: "Petit rappel : la réunion est à dix heures." },
      { id: 'feedback', en: 'feedback', fr: ['retour', 'avis'], ex: "Thanks for the feedback, it really helps.", exfr: "Merci pour ton retour, ça aide vraiment.", note: "Indénombrable : « some feedback », jamais « a feedback »." },
      { id: 'attachment', en: 'attachment', fr: ['pièce jointe'], ex: "Please find the file in the attachment.", exfr: "Veuillez trouver le fichier en pièce jointe." }
    ] },

    { id: 'v-verbes', name: 'Verbes essentiels', icon: '⚡', words: [
      { id: 'borrow', en: 'to borrow', fr: ['emprunter'], ex: "Can I borrow your charger?", exfr: "Je peux emprunter ton chargeur ?", note: "Borrow = emprunter, lend = prêter. On les confond souvent." },
      { id: 'lend', en: 'to lend', fr: ['prêter'], ex: "Could you lend me twenty cedis?", exfr: "Tu pourrais me prêter vingt cedis ?" },
      { id: 'remind', en: 'to remind', fr: ['rappeler (à quelqu’un)'], ex: "Remind me to call the bank.", exfr: "Rappelle-moi d'appeler la banque.", note: "Remember = se souvenir. Remind someone = faire penser à quelqu'un." },
      { id: 'achieve', en: 'to achieve', fr: ['atteindre', 'réaliser', 'accomplir'], ex: "We achieved our target in June.", exfr: "On a atteint notre objectif en juin." },
      { id: 'improve', en: 'to improve', fr: ['améliorer', 's’améliorer'], ex: "My English is improving every day.", exfr: "Mon anglais s'améliore chaque jour." },
      { id: 'manage', en: 'to manage', fr: ['gérer', 'réussir à'], ex: "I managed to finish on time.", exfr: "J'ai réussi à finir à temps.", note: "« Manage to + verbe » = réussir à." },
      { id: 'rely', en: 'to rely on', fr: ['compter sur', 'dépendre de'], ex: "You can rely on me.", exfr: "Tu peux compter sur moi." },
      { id: 'avoid', en: 'to avoid', fr: ['éviter'], ex: "Try to avoid the main road at rush hour.", exfr: "Essaie d'éviter la route principale à l'heure de pointe.", note: "Suivi de -ing : avoid driving." },
      { id: 'suggest', en: 'to suggest', fr: ['proposer', 'suggérer'], ex: "I suggest we start without him.", exfr: "Je propose qu'on commence sans lui." },
      { id: 'afford', en: 'to afford', fr: ['avoir les moyens de', 'se permettre'], ex: "I can't afford a new car right now.", exfr: "Je n'ai pas les moyens de m'acheter une nouvelle voiture pour l'instant." },
      { id: 'expect', en: 'to expect', fr: ['s’attendre à', 'attendre (quelque chose)'], ex: "I didn't expect so many people.", exfr: "Je ne m'attendais pas à autant de monde." },
      { id: 'share', en: 'to share', fr: ['partager'], ex: "Can you share your screen?", exfr: "Tu peux partager ton écran ?" }
    ] },

    { id: 'v-adjectifs', name: 'Adjectifs pour nuancer', icon: '🎨', words: [
      { id: 'awesome', en: 'awesome', fr: ['génial', 'super'], ex: "The concert was awesome!", exfr: "Le concert était génial !" },
      { id: 'tough', en: 'tough', fr: ['difficile', 'dur'], ex: "It's been a tough week.", exfr: "Ça a été une semaine difficile." },
      { id: 'reliable', en: 'reliable', fr: ['fiable'], ex: "Kofi is the most reliable guy on the team.", exfr: "Kofi est le gars le plus fiable de l'équipe." },
      { id: 'worth', en: 'worth it', fr: ['ça vaut le coup', 'rentable'], ex: "The trip was long, but it was worth it.", exfr: "Le voyage était long, mais ça valait le coup." },
      { id: 'thorough', en: 'thorough', fr: ['minutieux', 'approfondi'], ex: "She did a thorough check of the accounts.", exfr: "Elle a fait une vérification minutieuse des comptes." },
      { id: 'overwhelmed', en: 'overwhelmed', fr: ['débordé', 'submergé'], ex: "I'm a bit overwhelmed right now.", exfr: "Je suis un peu débordé en ce moment." },
      { id: 'upset', en: 'upset', fr: ['contrarié', 'vexé', 'bouleversé'], ex: "He was upset about the decision.", exfr: "Il était contrarié par la décision." },
      { id: 'proud', en: 'proud', fr: ['fier'], ex: "My mom is proud of me.", exfr: "Ma mère est fière de moi." },
      { id: 'huge', en: 'huge', fr: ['énorme', 'immense'], ex: "That's a huge mistake.", exfr: "C'est une énorme erreur." },
      { id: 'tiny', en: 'tiny', fr: ['minuscule', 'tout petit'], ex: "There's a tiny difference between the two files.", exfr: "Il y a une toute petite différence entre les deux fichiers." },
      { id: 'reasonable', en: 'reasonable', fr: ['raisonnable', 'correct'], ex: "The price is reasonable.", exfr: "Le prix est raisonnable." },
      { id: 'boring', en: 'boring', fr: ['ennuyeux'], ex: "The meeting was so boring.", exfr: "La réunion était tellement ennuyeuse.", note: "Boring = ennuyeux (la chose). Bored = qui s'ennuie (la personne)." }
    ] },

    { id: 'v-phrasal', name: 'Phrasal verbs', icon: '🔧', words: [
      { id: 'find-out', en: 'to find out', fr: ['découvrir', 'apprendre', 'se renseigner'], ex: "I found out he was leaving.", exfr: "J'ai appris qu'il partait." },
      { id: 'look-for', en: 'to look for', fr: ['chercher'], ex: "I'm looking for my keys.", exfr: "Je cherche mes clés." },
      { id: 'look-after', en: 'to look after', fr: ['s’occuper de', 'prendre soin de'], ex: "Can you look after my bag for a minute?", exfr: "Tu peux surveiller mon sac une minute ?" },
      { id: 'pick-up', en: 'to pick up', fr: ['aller chercher', 'ramasser', 'décrocher'], ex: "I'll pick you up at the airport.", exfr: "Je viendrai te chercher à l'aéroport." },
      { id: 'get-along', en: 'to get along', fr: ['bien s’entendre'], ex: "We get along really well.", exfr: "On s'entend vraiment bien." },
      { id: 'show-up', en: 'to show up', fr: ['arriver', 'se pointer'], ex: "He showed up two hours late.", exfr: "Il est arrivé avec deux heures de retard." },
      { id: 'call-off', en: 'to call off', fr: ['annuler'], ex: "They called off the meeting.", exfr: "Ils ont annulé la réunion." },
      { id: 'fill-in', en: 'to fill in', fr: ['remplir (un formulaire)'], ex: "Please fill in this form.", exfr: "Merci de remplir ce formulaire.", note: "US : « fill out »." },
      { id: 'hang-out', en: 'to hang out', fr: ['traîner ensemble', 'passer du temps'], ex: "We hung out at the beach all day.", exfr: "On a passé la journée à la plage." },
      { id: 'run-out', en: 'to run out of', fr: ['manquer de', 'être à court de'], ex: "We ran out of fuel.", exfr: "On est tombés en panne d'essence." },
      { id: 'sort-out', en: 'to sort out', fr: ['régler', 'arranger'], ex: "Don't worry, I'll sort it out.", exfr: "T'inquiète, je vais régler ça." },
      { id: 'point-out', en: 'to point out', fr: ['faire remarquer', 'souligner'], ex: "She pointed out a mistake in my report.", exfr: "Elle a relevé une erreur dans mon rapport." }
    ] },

    { id: 'v-quotidien', name: 'Expressions du quotidien', icon: '☕', words: [
      { id: 'no-big-deal', en: 'no big deal', fr: ['pas grave', 'pas de souci'], ex: "You forgot? No big deal.", exfr: "Tu as oublié ? Pas grave." },
      { id: 'its-up-to-you', en: "it's up to you", fr: ['c’est toi qui vois', 'à toi de voir'], ex: "Stay or go, it's up to you.", exfr: "Rester ou partir, c'est toi qui vois." },
      { id: 'never-mind', en: 'never mind', fr: ['laisse tomber', 'peu importe'], ex: "Never mind, I'll do it myself.", exfr: "Laisse tomber, je le fais moi-même." },
      { id: 'sounds-good', en: 'sounds good', fr: ['ça marche', 'ça me va'], ex: "Lunch at one? Sounds good.", exfr: "Déjeuner à treize heures ? Ça marche." },
      { id: 'my-pleasure', en: 'my pleasure', fr: ['avec plaisir', 'je t’en prie'], ex: "Thanks for helping! — My pleasure.", exfr: "Merci pour ton aide ! — Avec plaisir." },
      { id: 'hold-on', en: 'hold on', fr: ['attends', 'ne quitte pas'], ex: "Hold on, let me check.", exfr: "Attends, je vérifie." },
      { id: 'good-luck', en: 'good luck', fr: ['bonne chance'], ex: "Good luck with your interview!", exfr: "Bonne chance pour ton entretien !" },
      { id: 'what-a-shame', en: 'what a shame', fr: ['dommage', 'quel dommage'], ex: "You can't come? What a shame.", exfr: "Tu ne peux pas venir ? Dommage.", note: "Ce n'est pas « quelle honte »." },
      { id: 'i-guess', en: 'I guess', fr: ['je suppose', 'j’imagine'], ex: "I guess you're right.", exfr: "Je suppose que tu as raison." },
      { id: 'kind-of', en: 'kind of', fr: ['un peu', 'plutôt', 'genre'], ex: "I'm kind of tired today.", exfr: "Je suis un peu fatigué aujourd'hui." },
      { id: 'for-sure', en: 'for sure', fr: ['c’est sûr', 'carrément'], ex: "I'll be there, for sure.", exfr: "Je serai là, c'est sûr." },
      { id: 'see-you', en: 'see you around', fr: ['à plus', 'on se recroise'], ex: "Nice talking to you, see you around!", exfr: "Sympa de parler avec toi, à plus !" }
    ] },

    { id: 'v-modaux', name: 'Modaux', icon: '🎚️', words: [
      { id: 'can', en: 'can', fr: ['pouvoir', 'savoir (faire)'], ex: "I can speak three languages.", exfr: "Je sais parler trois langues.", note: "Can = capacité ou permission." },
      { id: 'could', en: 'could', fr: ['pourrait', 'pouvait'], ex: "Could you help me?", exfr: "Tu pourrais m'aider ?" },
      { id: 'may', en: 'may', fr: ['pouvoir (permission polie)', 'il se peut'], ex: "May I come in?", exfr: "Puis-je entrer ?" },
      { id: 'might', en: 'might', fr: ['il se peut que', 'peut-être'], ex: "I might be late tonight.", exfr: "Il se peut que je sois en retard ce soir." },
      { id: 'must', en: 'must', fr: ['devoir (obligation)', 'il faut'], ex: "You must wear a helmet.", exfr: "Tu dois porter un casque." },
      { id: 'have-to', en: 'have to', fr: ['devoir', 'être obligé de'], ex: "I have to leave at five.", exfr: "Je dois partir à cinq heures." },
      { id: 'should', en: 'should', fr: ['devrait', 'devrais'], ex: "You should rest.", exfr: "Tu devrais te reposer." },
      { id: 'would', en: 'would', fr: ['conditionnel (-rais)', 'voudrais'], ex: "I would love to come.", exfr: "J'adorerais venir." },
      { id: 'will', en: 'will', fr: ['futur (-rai)'], ex: "I'll call you tomorrow.", exfr: "Je t'appellerai demain." },
      { id: 'shall', en: 'shall', fr: ['proposition (on… ?)'], ex: "Shall we go?", exfr: "On y va ?", note: "Surtout pour proposer : « Shall we…? »." },
      { id: 'neednt', en: "needn't", fr: ['pas besoin de'], ex: "You needn't worry.", exfr: "Tu n'as pas besoin de t'inquiéter.", note: "Plutôt britannique. US : « don't need to »." },
      { id: 'ought', en: 'ought to', fr: ['devrait (conseil, morale)'], ex: "You ought to apologize.", exfr: "Tu devrais t'excuser." }
    ] },

    { id: 'v-adverbes', name: 'Adverbes', icon: '⏱️', words: [
      { id: 'already', en: 'already', fr: ['déjà'], ex: "I've already sent the email.", exfr: "J'ai déjà envoyé le mail." },
      { id: 'yet', en: 'yet', fr: ['encore', 'déjà (question)'], ex: "I haven't finished yet.", exfr: "Je n'ai pas encore fini.", note: "Négation : pas encore. Question : « Have you finished yet? » = tu as déjà fini ?" },
      { id: 'still', en: 'still', fr: ['toujours', 'encore'], ex: "He still lives with his parents.", exfr: "Il vit toujours chez ses parents." },
      { id: 'hardly', en: 'hardly', fr: ['à peine', 'presque pas'], ex: "I can hardly hear you.", exfr: "Je t'entends à peine.", note: "Ce n'est pas « durement » (= hard)." },
      { id: 'lately', en: 'lately', fr: ['ces derniers temps', 'récemment'], ex: "I've been so busy lately.", exfr: "J'ai été tellement occupé ces derniers temps.", note: "Late = en retard. Lately = récemment." },
      { id: 'nearly', en: 'nearly', fr: ['presque', 'faillir'], ex: "I nearly missed the bus.", exfr: "J'ai failli rater le bus." },
      { id: 'quite', en: 'quite', fr: ['assez', 'plutôt', 'tout à fait'], ex: "It's quite expensive.", exfr: "C'est assez cher." },
      { id: 'rather', en: 'rather', fr: ['plutôt'], ex: "I'd rather stay home tonight.", exfr: "Je préfère rester à la maison ce soir." },
      { id: 'anyway', en: 'anyway', fr: ['de toute façon', 'bref'], ex: "Anyway, let's get back to work.", exfr: "Bref, reprenons le travail." },
      { id: 'probably', en: 'probably', fr: ['probablement', 'sûrement'], ex: "It'll probably rain tomorrow.", exfr: "Il va sûrement pleuvoir demain." },
      { id: 'definitely', en: 'definitely', fr: ['absolument', 'sans aucun doute'], ex: "I'm definitely coming.", exfr: "Je viens, c'est certain.", note: "Faux ami : ce n'est pas « définitivement » (= for good, permanently)." },
      { id: 'eventually', en: 'eventually', fr: ['finalement', 'à la fin'], ex: "He eventually agreed.", exfr: "Il a fini par accepter.", note: "Faux ami : ce n'est pas « éventuellement »." }
    ] },

    { id: 'v-connecteurs', name: 'Connecteurs', icon: '🔗', words: [
      { id: 'however', en: 'however', fr: ['cependant', 'pourtant'], ex: "It's cheap. However, it's not reliable.", exfr: "C'est pas cher. Cependant, ce n'est pas fiable." },
      { id: 'although', en: 'although', fr: ['bien que', 'même si'], ex: "Although I was tired, I went out.", exfr: "Même si j'étais fatigué, je suis sorti." },
      { id: 'despite', en: 'despite', fr: ['malgré'], ex: "Despite the rain, we played.", exfr: "Malgré la pluie, on a joué." },
      { id: 'therefore', en: 'therefore', fr: ['donc', 'par conséquent'], ex: "Costs went up. Therefore, prices went up.", exfr: "Les coûts ont augmenté. Par conséquent, les prix aussi." },
      { id: 'meanwhile', en: 'meanwhile', fr: ['pendant ce temps', 'en attendant'], ex: "Meanwhile, I'll prepare the slides.", exfr: "Pendant ce temps, je prépare les slides." },
      { id: 'unless', en: 'unless', fr: ['à moins que', 'sauf si'], ex: "I'll come unless it rains.", exfr: "Je viendrai sauf s'il pleut." },
      { id: 'whereas', en: 'whereas', fr: ['alors que', 'tandis que'], ex: "He likes tea, whereas I prefer coffee.", exfr: "Il aime le thé, alors que je préfère le café." },
      { id: 'moreover', en: 'moreover', fr: ['de plus', 'en outre'], ex: "Moreover, the project is late.", exfr: "De plus, le projet est en retard." },
      { id: 'otherwise', en: 'otherwise', fr: ['sinon', 'autrement'], ex: "Hurry up, otherwise we'll miss the train.", exfr: "Dépêche-toi, sinon on va rater le train." },
      { id: 'as-soon-as', en: 'as soon as', fr: ['dès que'], ex: "Call me as soon as you land.", exfr: "Appelle-moi dès que tu atterris." },
      { id: 'even-though', en: 'even though', fr: ['même si', 'alors que'], ex: "He came even though he was sick.", exfr: "Il est venu même s'il était malade." },
      { id: 'so-that', en: 'so that', fr: ['pour que', 'afin que'], ex: "Speak slowly so that everyone understands.", exfr: "Parle lentement pour que tout le monde comprenne." }
    ] }
  ]
};
