/* Anitché — Banque de mots (v1.13) pour le mode Cartes : un mot, ses traductions, un exemple montré à la correction.
   Chaque mot donne 2 cartes : anglais → français et français → anglais.
   Champs : en (mot anglais), fr (traductions acceptées, la 1re est affichée), ex (exemple), exfr (traduction), note (facultatif), syn (synonymes anglais avec leur nuance).
   Phrases d'exemple originales écrites pour Anitché. */
window.ANITCHE_VOCAB = {
  themes: [
    { id: 'v-finance', name: 'Finance et paie', icon: '💰', words: [
      { id: 'payroll', en: 'payroll', fr: ['la paie', 'masse salariale'], ex: "Payroll closes on the 25th every month.", exfr: "La paie est clôturée le 25 de chaque mois.", syn: [{ w: 'wages', n: 'les salaires versés' }, { w: 'pay', n: 'la paie, plus courant à l’oral' }] },
      { id: 'payslip', en: 'payslip', fr: ['fiche de paie', 'bulletin de salaire'], ex: "Your payslip shows the overtime you worked.", exfr: "Ta fiche de paie indique les heures sup que tu as faites.", note: "US : « pay stub ».", syn: [{ w: 'pay stub', n: 'US' }, { w: 'wage slip', n: 'UK, plus rare' }] },
      { id: 'gross', en: 'gross salary', fr: ['salaire brut'], ex: "Her gross salary is fifty thousand a year.", exfr: "Son salaire brut est de cinquante mille par an.", syn: [{ w: 'gross pay', n: 'même sens' }, { w: 'pre-tax salary', n: 'avant impôts' }] },
      { id: 'net', en: 'take-home pay', fr: ['salaire net', 'net à payer'], ex: "After taxes, my take-home pay is much lower.", exfr: "Après les impôts, mon salaire net est bien plus bas.", note: "On dit aussi « net pay » ou « net salary ».", syn: [{ w: 'net pay', n: 'même sens' }, { w: 'net salary', n: 'plus formel' }] },
      { id: 'deduction', en: 'deduction', fr: ['retenue', 'déduction'], ex: "There's a deduction for the pension plan.", exfr: "Il y a une retenue pour la retraite.", syn: [{ w: 'withholding', n: 'retenue à la source, US' }, { w: 'withdrawal', n: 'prélèvement, sens plus large' }] },
      { id: 'allowance', en: 'allowance', fr: ['indemnité', 'allocation', 'prime'], ex: "Field staff get a transport allowance.", exfr: "Le personnel de terrain touche une indemnité de transport.", syn: [{ w: 'benefit', n: 'avantage, plus large' }, { w: 'stipend', n: 'indemnité fixe, soutenu' }] },
      { id: 'overtime', en: 'overtime', fr: ['heures supplémentaires', 'heures sup'], ex: "We paid a lot of overtime during the harvest.", exfr: "On a payé beaucoup d'heures sup pendant la récolte.", syn: [{ w: 'extra hours', n: 'plus familier' }, { w: 'OT', n: 'abréviation au bureau' }] },
      { id: 'headcount', en: 'headcount', fr: ['effectif'], ex: "Our headcount grew by twenty percent this year.", exfr: "Notre effectif a augmenté de vingt pour cent cette année.", syn: [{ w: 'workforce', n: 'main-d’œuvre, effectif global' }, { w: 'staff numbers', n: 'UK' }] },
      { id: 'budget', en: 'budget', fr: ['budget'], ex: "We're already over budget for the quarter.", exfr: "On a déjà dépassé le budget du trimestre.", note: "« Over budget » = au-dessus du budget, « under budget » = en dessous.", syn: [{ w: 'allocation', n: 'enveloppe allouée' }, { w: 'spending plan', n: 'plus descriptif' }] },
      { id: 'accrual', en: 'accrual', fr: ['provision', 'charge à payer'], ex: "Book an accrual for the bonuses not paid yet.", exfr: "Passe une provision pour les primes pas encore versées.", syn: [{ w: 'provision', n: 'proche, sens comptable' }, { w: 'accrued expense', n: 'charge constatée, plus précis' }] },
      { id: 'raise', en: 'raise', fr: ['augmentation'], ex: "She asked for a raise after two years.", exfr: "Elle a demandé une augmentation après deux ans.", note: "US : « raise ». UK : « pay rise ».", syn: [{ w: 'pay rise', n: 'UK' }, { w: 'salary increase', n: 'plus formel' }] },
      { id: 'invoice', en: 'invoice', fr: ['facture'], ex: "Please send the invoice to the finance team.", exfr: "Merci d'envoyer la facture à l'équipe finance.", syn: [{ w: 'bill', n: 'facture, plus courant au quotidien' }, { w: 'statement', n: 'relevé' }] }
    ] },

    { id: 'v-travail', name: 'Travail et bureau', icon: '💼', words: [
      { id: 'deadline', en: 'deadline', fr: ['date limite', 'échéance'], ex: "The deadline for the report is Friday.", exfr: "La date limite pour le rapport est vendredi.", syn: [{ w: 'due date', n: 'date d’échéance' }, { w: 'cutoff', n: 'heure ou date limite stricte' }] },
      { id: 'meeting', en: 'meeting', fr: ['réunion'], ex: "I have back-to-back meetings all morning.", exfr: "J'ai des réunions à la chaîne toute la matinée.", syn: [{ w: 'call', n: 'réunion à distance' }, { w: 'catch-up', n: 'point rapide, familier' }] },
      { id: 'coworker', en: 'coworker', fr: ['collègue'], ex: "My coworker helped me with the file.", exfr: "Mon collègue m'a aidé avec le fichier.", note: "Plus soutenu : « colleague ».", syn: [{ w: 'colleague', n: 'plus soutenu' }, { w: 'teammate', n: 'membre de l’équipe' }] },
      { id: 'manager', en: 'manager', fr: ['responsable', 'manager', 'chef'], ex: "I need to check with my manager first.", exfr: "Je dois d'abord voir avec mon responsable.", syn: [{ w: 'boss', n: 'familier' }, { w: 'supervisor', n: 'responsable direct' }] },
      { id: 'task', en: 'task', fr: ['tâche'], ex: "This task should take about an hour.", exfr: "Cette tâche devrait prendre environ une heure.", syn: [{ w: 'assignment', n: 'tâche confiée' }, { w: 'to-do', n: 'familier' }] },
      { id: 'workload', en: 'workload', fr: ['charge de travail'], ex: "My workload is crazy this week.", exfr: "Ma charge de travail est énorme cette semaine.", syn: [{ w: 'pressure', n: 'charge ressentie' }] },
      { id: 'skills', en: 'skills', fr: ['compétences'], ex: "This job needs strong Excel skills.", exfr: "Ce poste demande de solides compétences sur Excel.", syn: [{ w: 'abilities', n: 'capacités' }, { w: 'expertise', n: 'savoir-faire pointu' }] },
      { id: 'hire', en: 'to hire', fr: ['embaucher', 'recruter'], ex: "We're going to hire six people.", exfr: "On va embaucher six personnes.", syn: [{ w: 'to recruit', n: 'plus formel' }, { w: 'to take on', n: 'UK, familier' }] },
      { id: 'fire', en: 'to fire', fr: ['licencier', 'virer'], ex: "He was fired for being late every day.", exfr: "Il a été licencié pour ses retards quotidiens.", note: "« Lay off » = licencier pour raisons économiques.", syn: [{ w: 'to dismiss', n: 'formel' }, { w: 'to let go', n: 'adouci, euphémisme' }] },
      { id: 'reminder', en: 'reminder', fr: ['rappel', 'relance'], ex: "Just a quick reminder: the meeting is at ten.", exfr: "Petit rappel : la réunion est à dix heures.", syn: [{ w: 'follow-up', n: 'relance' }, { w: 'heads-up', n: 'avertissement amical, familier' }] },
      { id: 'feedback', en: 'feedback', fr: ['retour', 'avis'], ex: "Thanks for the feedback, it really helps.", exfr: "Merci pour ton retour, ça aide vraiment.", note: "Indénombrable : « some feedback », jamais « a feedback ».", syn: [{ w: 'input', n: 'avis, contribution' }, { w: 'comments', n: 'remarques' }] },
      { id: 'attachment', en: 'attachment', fr: ['pièce jointe'], ex: "Please find the file in the attachment.", exfr: "Veuillez trouver le fichier en pièce jointe.", syn: [{ w: 'enclosure', n: 'pièce jointe d’une lettre, formel' }, { w: 'attached file', n: 'plus descriptif' }] }
    ] },

    { id: 'v-verbes', name: 'Verbes essentiels', icon: '⚡', words: [
      { id: 'borrow', en: 'to borrow', fr: ['emprunter'], ex: "Can I borrow your charger?", exfr: "Je peux emprunter ton chargeur ?", note: "Borrow = emprunter, lend = prêter. On les confond souvent.", syn: [{ w: 'to take out (a loan)', n: 'emprunter de l’argent' }] },
      { id: 'lend', en: 'to lend', fr: ['prêter'], ex: "Could you lend me twenty cedis?", exfr: "Tu pourrais me prêter vingt cedis ?", syn: [{ w: 'to loan', n: 'surtout US ou formel' }] },
      { id: 'remind', en: 'to remind', fr: ['rappeler (à quelqu’un)'], ex: "Remind me to call the bank.", exfr: "Rappelle-moi d'appeler la banque.", note: "Remember = se souvenir. Remind someone = faire penser à quelqu'un.", syn: [{ w: 'to prompt', n: 'rappeler, inciter' }] },
      { id: 'achieve', en: 'to achieve', fr: ['atteindre', 'réaliser', 'accomplir'], ex: "We achieved our target in June.", exfr: "On a atteint notre objectif en juin.", syn: [{ w: 'to reach', n: 'atteindre, courant' }, { w: 'to accomplish', n: 'plus soutenu' }] },
      { id: 'improve', en: 'to improve', fr: ['améliorer', 's’améliorer'], ex: "My English is improving every day.", exfr: "Mon anglais s'améliore chaque jour.", syn: [{ w: 'to get better', n: 'familier, s’améliorer' }, { w: 'to enhance', n: 'améliorer, formel' }] },
      { id: 'manage', en: 'to manage', fr: ['gérer', 'réussir à'], ex: "I managed to finish on time.", exfr: "J'ai réussi à finir à temps.", note: "« Manage to + verbe » = réussir à.", syn: [{ w: 'to handle', n: 'gérer, courant' }, { w: 'to run', n: 'diriger' }] },
      { id: 'rely', en: 'to rely on', fr: ['compter sur', 'dépendre de'], ex: "You can rely on me.", exfr: "Tu peux compter sur moi.", syn: [{ w: 'to count on', n: 'courant' }, { w: 'to depend on', n: 'dépendre de' }] },
      { id: 'avoid', en: 'to avoid', fr: ['éviter'], ex: "Try to avoid the main road at rush hour.", exfr: "Essaie d'éviter la route principale à l'heure de pointe.", note: "Suivi de -ing : avoid driving.", syn: [{ w: 'to stay away from', n: 'familier' }, { w: 'to steer clear of', n: 'expression imagée' }] },
      { id: 'suggest', en: 'to suggest', fr: ['proposer', 'suggérer'], ex: "I suggest we start without him.", exfr: "Je propose qu'on commence sans lui.", syn: [{ w: 'to propose', n: 'plus formel' }, { w: 'to recommend', n: 'conseiller' }] },
      { id: 'afford', en: 'to afford', fr: ['avoir les moyens de', 'se permettre'], ex: "I can't afford a new car right now.", exfr: "Je n'ai pas les moyens de m'acheter une nouvelle voiture pour l'instant.", syn: [{ w: 'to pay for', n: 'payer' }, { w: 'to have the money for', n: 'plus explicite' }] },
      { id: 'expect', en: 'to expect', fr: ['s’attendre à', 'attendre (quelque chose)'], ex: "I didn't expect so many people.", exfr: "Je ne m'attendais pas à autant de monde.", syn: [{ w: 'to anticipate', n: 'formel' }, { w: 'to count on', n: 'compter sur' }] },
      { id: 'share', en: 'to share', fr: ['partager'], ex: "Can you share your screen?", exfr: "Tu peux partager ton écran ?", syn: [{ w: 'to split', n: 'partager une somme' }, { w: 'to pass on', n: 'transmettre' }] }
    ] },

    { id: 'v-adjectifs', name: 'Adjectifs pour nuancer', icon: '🎨', words: [
      { id: 'awesome', en: 'awesome', fr: ['génial', 'super'], ex: "The concert was awesome!", exfr: "Le concert était génial !", syn: [{ w: 'amazing', n: 'très courant' }, { w: 'great', n: 'plus neutre' }] },
      { id: 'tough', en: 'tough', fr: ['difficile', 'dur'], ex: "It's been a tough week.", exfr: "Ça a été une semaine difficile.", syn: [{ w: 'hard', n: 'neutre' }, { w: 'challenging', n: 'plus positif, formel' }] },
      { id: 'reliable', en: 'reliable', fr: ['fiable'], ex: "Kofi is the most reliable guy on the team.", exfr: "Kofi est le gars le plus fiable de l'équipe.", syn: [{ w: 'dependable', n: 'même sens' }, { w: 'trustworthy', n: 'digne de confiance' }] },
      { id: 'worth', en: 'worth it', fr: ['ça vaut le coup', 'rentable'], ex: "The trip was long, but it was worth it.", exfr: "Le voyage était long, mais ça valait le coup.", syn: [{ w: 'worthwhile', n: 'adjectif : qui en vaut la peine' }] },
      { id: 'thorough', en: 'thorough', fr: ['minutieux', 'approfondi'], ex: "She did a thorough check of the accounts.", exfr: "Elle a fait une vérification minutieuse des comptes.", syn: [{ w: 'detailed', n: 'détaillé' }, { w: 'meticulous', n: 'soutenu' }] },
      { id: 'overwhelmed', en: 'overwhelmed', fr: ['débordé', 'submergé'], ex: "I'm a bit overwhelmed right now.", exfr: "Je suis un peu débordé en ce moment.", syn: [{ w: 'swamped', n: 'familier, débordé de travail' }, { w: 'snowed under', n: 'expression UK' }] },
      { id: 'upset', en: 'upset', fr: ['contrarié', 'vexé', 'bouleversé'], ex: "He was upset about the decision.", exfr: "Il était contrarié par la décision.", syn: [{ w: 'annoyed', n: 'agacé, plus léger' }, { w: 'hurt', n: 'blessé, affecté' }] },
      { id: 'proud', en: 'proud', fr: ['fier'], ex: "My mom is proud of me.", exfr: "Ma mère est fière de moi.", syn: [{ w: 'pleased', n: 'content, plus faible' }] },
      { id: 'huge', en: 'huge', fr: ['énorme', 'immense'], ex: "That's a huge mistake.", exfr: "C'est une énorme erreur.", syn: [{ w: 'massive', n: 'courant à l’oral' }, { w: 'enormous', n: 'plus soutenu' }] },
      { id: 'tiny', en: 'tiny', fr: ['minuscule', 'tout petit'], ex: "There's a tiny difference between the two files.", exfr: "Il y a une toute petite différence entre les deux fichiers.", syn: [{ w: 'minor', n: 'sens figuré : mineur' }, { w: 'slight', n: 'léger' }] },
      { id: 'reasonable', en: 'reasonable', fr: ['raisonnable', 'correct'], ex: "The price is reasonable.", exfr: "Le prix est raisonnable.", syn: [{ w: 'fair', n: 'juste, correct' }, { w: 'affordable', n: 'abordable, pour un prix' }] },
      { id: 'boring', en: 'boring', fr: ['ennuyeux'], ex: "The meeting was so boring.", exfr: "La réunion était tellement ennuyeuse.", note: "Boring = ennuyeux (la chose). Bored = qui s'ennuie (la personne).", syn: [{ w: 'dull', n: 'terne' }, { w: 'tedious', n: 'fastidieux' }] }
    ] },

    { id: 'v-phrasal', name: 'Phrasal verbs', icon: '🔧', words: [
      { id: 'find-out', en: 'to find out', fr: ['découvrir', 'apprendre', 'se renseigner'], ex: "I found out he was leaving.", exfr: "J'ai appris qu'il partait.", syn: [{ w: 'to discover', n: 'plus formel' }, { w: 'to learn', n: 'apprendre une nouvelle' }] },
      { id: 'look-for', en: 'to look for', fr: ['chercher'], ex: "I'm looking for my keys.", exfr: "Je cherche mes clés.", syn: [{ w: 'to search for', n: 'plus formel' }, { w: 'to seek', n: 'soutenu' }] },
      { id: 'look-after', en: 'to look after', fr: ['s’occuper de', 'prendre soin de'], ex: "Can you look after my bag for a minute?", exfr: "Tu peux surveiller mon sac une minute ?", syn: [{ w: 'to take care of', n: 'courant' }, { w: 'to watch', n: 'surveiller, familier' }] },
      { id: 'pick-up', en: 'to pick up', fr: ['aller chercher', 'ramasser', 'décrocher'], ex: "I'll pick you up at the airport.", exfr: "Je viendrai te chercher à l'aéroport.", syn: [{ w: 'to collect', n: 'UK, aller chercher' }, { w: 'to fetch', n: 'aller chercher' }] },
      { id: 'get-along', en: 'to get along', fr: ['bien s’entendre'], ex: "We get along really well.", exfr: "On s'entend vraiment bien.", syn: [{ w: 'to get on', n: 'UK' }, { w: 'to hit it off', n: 's’entendre tout de suite, familier' }] },
      { id: 'show-up', en: 'to show up', fr: ['arriver', 'se pointer'], ex: "He showed up two hours late.", exfr: "Il est arrivé avec deux heures de retard.", syn: [{ w: 'to turn up', n: 'même sens' }, { w: 'to arrive', n: 'neutre' }] },
      { id: 'call-off', en: 'to call off', fr: ['annuler'], ex: "They called off the meeting.", exfr: "Ils ont annulé la réunion.", syn: [{ w: 'to cancel', n: 'neutre' }] },
      { id: 'fill-in', en: 'to fill in', fr: ['remplir (un formulaire)'], ex: "Please fill in this form.", exfr: "Merci de remplir ce formulaire.", note: "US : « fill out ».", syn: [{ w: 'to fill out', n: 'US' }, { w: 'to complete', n: 'formel' }] },
      { id: 'hang-out', en: 'to hang out', fr: ['traîner ensemble', 'passer du temps'], ex: "We hung out at the beach all day.", exfr: "On a passé la journée à la plage.", syn: [{ w: 'to chill', n: 'très familier' }, { w: 'to spend time', n: 'neutre' }] },
      { id: 'run-out', en: 'to run out of', fr: ['manquer de', 'être à court de'], ex: "We ran out of fuel.", exfr: "On est tombés en panne d'essence.", syn: [{ w: 'to be out of', n: 'ne plus avoir' }, { w: 'to be short of', n: 'manquer un peu de' }] },
      { id: 'sort-out', en: 'to sort out', fr: ['régler', 'arranger'], ex: "Don't worry, I'll sort it out.", exfr: "T'inquiète, je vais régler ça.", syn: [{ w: 'to fix', n: 'courant' }, { w: 'to deal with', n: 's’occuper de' }] },
      { id: 'point-out', en: 'to point out', fr: ['faire remarquer', 'souligner'], ex: "She pointed out a mistake in my report.", exfr: "Elle a relevé une erreur dans mon rapport.", syn: [{ w: 'to highlight', n: 'souligner, formel' }, { w: 'to mention', n: 'mentionner' }] }
    ] },

    { id: 'v-quotidien', name: 'Expressions du quotidien', icon: '☕', words: [
      { id: 'no-big-deal', en: 'no big deal', fr: ['pas grave', 'pas de souci'], ex: "You forgot? No big deal.", exfr: "Tu as oublié ? Pas grave.", syn: [{ w: 'no worries', n: 'pas de souci' }, { w: "it's nothing", n: 'ce n’est rien' }] },
      { id: 'its-up-to-you', en: "it's up to you", fr: ['c’est toi qui vois', 'à toi de voir'], ex: "Stay or go, it's up to you.", exfr: "Rester ou partir, c'est toi qui vois.", syn: [{ w: 'your call', n: 'familier' }, { w: 'you decide', n: 'direct' }] },
      { id: 'never-mind', en: 'never mind', fr: ['laisse tomber', 'peu importe'], ex: "Never mind, I'll do it myself.", exfr: "Laisse tomber, je le fais moi-même.", syn: [{ w: 'forget it', n: 'plus sec' }, { w: "it doesn't matter", n: 'ce n’est pas grave' }] },
      { id: 'sounds-good', en: 'sounds good', fr: ['ça marche', 'ça me va'], ex: "Lunch at one? Sounds good.", exfr: "Déjeuner à treize heures ? Ça marche.", syn: [{ w: 'works for me', n: 'ça me va' }, { w: 'fine by me', n: 'familier' }] },
      { id: 'my-pleasure', en: 'my pleasure', fr: ['avec plaisir', 'je t’en prie'], ex: "Thanks for helping! — My pleasure.", exfr: "Merci pour ton aide ! — Avec plaisir.", syn: [{ w: "you're welcome", n: 'neutre' }, { w: 'anytime', n: 'familier, quand tu veux' }] },
      { id: 'hold-on', en: 'hold on', fr: ['attends', 'ne quitte pas'], ex: "Hold on, let me check.", exfr: "Attends, je vérifie.", syn: [{ w: 'hang on', n: 'familier' }, { w: 'wait a sec', n: 'très familier' }] },
      { id: 'good-luck', en: 'good luck', fr: ['bonne chance'], ex: "Good luck with your interview!", exfr: "Bonne chance pour ton entretien !", syn: [{ w: 'fingers crossed', n: 'je croise les doigts' }, { w: 'break a leg', n: 'avant un spectacle' }] },
      { id: 'what-a-shame', en: 'what a shame', fr: ['dommage', 'quel dommage'], ex: "You can't come? What a shame.", exfr: "Tu ne peux pas venir ? Dommage.", note: "Ce n'est pas « quelle honte ».", syn: [{ w: 'what a pity', n: 'un peu plus soutenu' }, { w: 'too bad', n: 'familier' }] },
      { id: 'i-guess', en: 'I guess', fr: ['je suppose', 'j’imagine'], ex: "I guess you're right.", exfr: "Je suppose que tu as raison.", syn: [{ w: 'I suppose', n: 'plus soutenu' }, { w: 'I think so', n: 'neutre' }] },
      { id: 'kind-of', en: 'kind of', fr: ['un peu', 'plutôt', 'genre'], ex: "I'm kind of tired today.", exfr: "Je suis un peu fatigué aujourd'hui.", syn: [{ w: 'sort of', n: 'même sens' }, { w: 'a bit', n: 'un peu' }] },
      { id: 'for-sure', en: 'for sure', fr: ['c’est sûr', 'carrément'], ex: "I'll be there, for sure.", exfr: "Je serai là, c'est sûr.", syn: [{ w: 'definitely', n: 'certainement' }, { w: 'of course', n: 'bien sûr' }] },
      { id: 'see-you', en: 'see you around', fr: ['à plus', 'on se recroise'], ex: "Nice talking to you, see you around!", exfr: "Sympa de parler avec toi, à plus !", syn: [{ w: 'see you later', n: 'courant' }, { w: 'catch you later', n: 'familier' }] }
    ] },

    { id: 'v-modaux', name: 'Modaux', icon: '🎚️', words: [
      { id: 'can', en: 'can', fr: ['pouvoir', 'savoir (faire)'], ex: "I can speak three languages.", exfr: "Je sais parler trois langues.", note: "Can = capacité ou permission.", syn: [{ w: 'to be able to', n: 'pour les autres temps' }] },
      { id: 'could', en: 'could', fr: ['pourrait', 'pouvait'], ex: "Could you help me?", exfr: "Tu pourrais m'aider ?", syn: [{ w: 'would be able to', n: 'conditionnel explicite' }] },
      { id: 'may', en: 'may', fr: ['pouvoir (permission polie)', 'il se peut'], ex: "May I come in?", exfr: "Puis-je entrer ?", syn: [{ w: 'might', n: 'possibilité plus faible' }] },
      { id: 'might', en: 'might', fr: ['il se peut que', 'peut-être'], ex: "I might be late tonight.", exfr: "Il se peut que je sois en retard ce soir.", syn: [{ w: 'may', n: 'un peu plus probable' }, { w: 'could', n: 'possibilité' }] },
      { id: 'must', en: 'must', fr: ['devoir (obligation)', 'il faut'], ex: "You must wear a helmet.", exfr: "Tu dois porter un casque.", syn: [{ w: 'have to', n: 'courant à l’oral' }, { w: 'need to', n: 'besoin' }] },
      { id: 'have-to', en: 'have to', fr: ['devoir', 'être obligé de'], ex: "I have to leave at five.", exfr: "Je dois partir à cinq heures.", syn: [{ w: 'must', n: 'plus fort, règle' }, { w: 'need to', n: 'besoin' }] },
      { id: 'should', en: 'should', fr: ['devrait', 'devrais'], ex: "You should rest.", exfr: "Tu devrais te reposer.", syn: [{ w: 'ought to', n: 'plus soutenu' }, { w: 'had better', n: 'conseil pressant' }] },
      { id: 'would', en: 'would', fr: ['conditionnel (-rais)', 'voudrais'], ex: "I would love to come.", exfr: "J'adorerais venir.", syn: [{ w: 'would like', n: 'pour un souhait poli' }] },
      { id: 'will', en: 'will', fr: ['futur (-rai)'], ex: "I'll call you tomorrow.", exfr: "Je t'appellerai demain.", syn: [{ w: 'be going to', n: 'intention déjà décidée' }] },
      { id: 'shall', en: 'shall', fr: ['proposition (on… ?)'], ex: "Shall we go?", exfr: "On y va ?", note: "Surtout pour proposer : « Shall we…? ».", syn: [{ w: 'should we', n: 'plus courant aux US' }, { w: "let's", n: 'proposition directe' }] },
      { id: 'neednt', en: "needn't", fr: ['pas besoin de'], ex: "You needn't worry.", exfr: "Tu n'as pas besoin de t'inquiéter.", note: "Plutôt britannique. US : « don't need to ».", syn: [{ w: "don't need to", n: 'US, courant' }, { w: "don't have to", n: 'pas obligé' }] },
      { id: 'ought', en: 'ought to', fr: ['devrait (conseil, morale)'], ex: "You ought to apologize.", exfr: "Tu devrais t'excuser.", syn: [{ w: 'should', n: 'plus courant' }] }
    ] },

    { id: 'v-adverbes', name: 'Adverbes', icon: '⏱️', words: [
      { id: 'already', en: 'already', fr: ['déjà'], ex: "I've already sent the email.", exfr: "J'ai déjà envoyé le mail.", syn: [{ w: 'by now', n: 'd’ici maintenant' }] },
      { id: 'yet', en: 'yet', fr: ['encore', 'déjà (question)'], ex: "I haven't finished yet.", exfr: "Je n'ai pas encore fini.", note: "Négation : pas encore. Question : « Have you finished yet? » = tu as déjà fini ?", syn: [{ w: 'so far', n: 'jusqu’à présent' }] },
      { id: 'still', en: 'still', fr: ['toujours', 'encore'], ex: "He still lives with his parents.", exfr: "Il vit toujours chez ses parents.", syn: [{ w: 'even now', n: 'insistance' }] },
      { id: 'hardly', en: 'hardly', fr: ['à peine', 'presque pas'], ex: "I can hardly hear you.", exfr: "Je t'entends à peine.", note: "Ce n'est pas « durement » (= hard).", syn: [{ w: 'barely', n: 'même sens' }, { w: 'scarcely', n: 'soutenu' }] },
      { id: 'lately', en: 'lately', fr: ['ces derniers temps', 'récemment'], ex: "I've been so busy lately.", exfr: "J'ai été tellement occupé ces derniers temps.", note: "Late = en retard. Lately = récemment.", syn: [{ w: 'recently', n: 'neutre' }, { w: 'these days', n: 'courant' }] },
      { id: 'nearly', en: 'nearly', fr: ['presque', 'faillir'], ex: "I nearly missed the bus.", exfr: "J'ai failli rater le bus.", syn: [{ w: 'almost', n: 'courant' }] },
      { id: 'quite', en: 'quite', fr: ['assez', 'plutôt', 'tout à fait'], ex: "It's quite expensive.", exfr: "C'est assez cher.", syn: [{ w: 'fairly', n: 'assez, plus faible' }, { w: 'pretty', n: 'familier' }] },
      { id: 'rather', en: 'rather', fr: ['plutôt'], ex: "I'd rather stay home tonight.", exfr: "Je préfère rester à la maison ce soir.", syn: [{ w: 'preferably', n: 'de préférence' }, { w: 'somewhat', n: 'quelque peu' }] },
      { id: 'anyway', en: 'anyway', fr: ['de toute façon', 'bref'], ex: "Anyway, let's get back to work.", exfr: "Bref, reprenons le travail.", syn: [{ w: 'anyhow', n: 'familier' }, { w: 'in any case', n: 'plus soutenu' }] },
      { id: 'probably', en: 'probably', fr: ['probablement', 'sûrement'], ex: "It'll probably rain tomorrow.", exfr: "Il va sûrement pleuvoir demain.", syn: [{ w: 'likely', n: 'probable' }, { w: 'most likely', n: 'très probablement' }] },
      { id: 'definitely', en: 'definitely', fr: ['absolument', 'sans aucun doute'], ex: "I'm definitely coming.", exfr: "Je viens, c'est certain.", note: "Faux ami : ce n'est pas « définitivement » (= for good, permanently).", syn: [{ w: 'certainly', n: 'neutre' }, { w: 'for sure', n: 'familier' }] },
      { id: 'eventually', en: 'eventually', fr: ['finalement', 'à la fin'], ex: "He eventually agreed.", exfr: "Il a fini par accepter.", note: "Faux ami : ce n'est pas « éventuellement ».", syn: [{ w: 'in the end', n: 'courant' }, { w: 'finally', n: 'neutre' }] }
    ] },

    { id: 'v-connecteurs', name: 'Connecteurs', icon: '🔗', words: [
      { id: 'however', en: 'however', fr: ['cependant', 'pourtant'], ex: "It's cheap. However, it's not reliable.", exfr: "C'est pas cher. Cependant, ce n'est pas fiable.", syn: [{ w: 'but', n: 'courant' }, { w: 'nevertheless', n: 'soutenu' }] },
      { id: 'although', en: 'although', fr: ['bien que', 'même si'], ex: "Although I was tired, I went out.", exfr: "Même si j'étais fatigué, je suis sorti.", syn: [{ w: 'even though', n: 'plus fort' }, { w: 'though', n: 'familier' }] },
      { id: 'despite', en: 'despite', fr: ['malgré'], ex: "Despite the rain, we played.", exfr: "Malgré la pluie, on a joué.", syn: [{ w: 'in spite of', n: 'même sens' }, { w: 'regardless of', n: 'sans tenir compte de' }] },
      { id: 'therefore', en: 'therefore', fr: ['donc', 'par conséquent'], ex: "Costs went up. Therefore, prices went up.", exfr: "Les coûts ont augmenté. Par conséquent, les prix aussi.", syn: [{ w: 'so', n: 'courant' }, { w: 'thus', n: 'soutenu' }] },
      { id: 'meanwhile', en: 'meanwhile', fr: ['pendant ce temps', 'en attendant'], ex: "Meanwhile, I'll prepare the slides.", exfr: "Pendant ce temps, je prépare les slides.", syn: [{ w: 'in the meantime', n: 'en attendant' }, { w: 'at the same time', n: 'au même moment' }] },
      { id: 'unless', en: 'unless', fr: ['à moins que', 'sauf si'], ex: "I'll come unless it rains.", exfr: "Je viendrai sauf s'il pleut.", syn: [{ w: 'except if', n: 'plus explicite' }, { w: 'if not', n: 'si… ne pas' }] },
      { id: 'whereas', en: 'whereas', fr: ['alors que', 'tandis que'], ex: "He likes tea, whereas I prefer coffee.", exfr: "Il aime le thé, alors que je préfère le café.", syn: [{ w: 'while', n: 'courant' }, { w: 'on the other hand', n: 'en revanche' }] },
      { id: 'moreover', en: 'moreover', fr: ['de plus', 'en outre'], ex: "Moreover, the project is late.", exfr: "De plus, le projet est en retard.", syn: [{ w: 'furthermore', n: 'soutenu' }, { w: 'besides', n: 'courant' }] },
      { id: 'otherwise', en: 'otherwise', fr: ['sinon', 'autrement'], ex: "Hurry up, otherwise we'll miss the train.", exfr: "Dépêche-toi, sinon on va rater le train.", syn: [{ w: 'or else', n: 'familier' }, { w: 'if not', n: 'sinon' }] },
      { id: 'as-soon-as', en: 'as soon as', fr: ['dès que'], ex: "Call me as soon as you land.", exfr: "Appelle-moi dès que tu atterris.", syn: [{ w: 'once', n: 'une fois que' }, { w: 'the moment', n: 'dès l’instant où' }] },
      { id: 'even-though', en: 'even though', fr: ['même si', 'alors que'], ex: "He came even though he was sick.", exfr: "Il est venu même s'il était malade.", syn: [{ w: 'although', n: 'un peu plus faible' }, { w: 'despite the fact that', n: 'formel' }] },
      { id: 'so-that', en: 'so that', fr: ['pour que', 'afin que'], ex: "Speak slowly so that everyone understands.", exfr: "Parle lentement pour que tout le monde comprenne.", syn: [{ w: 'in order that', n: 'formel' }, { w: 'so', n: 'familier' }] }
    ] }
  ]
};
