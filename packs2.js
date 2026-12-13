/* Anitché — Pack v1.8 « langue parlée »
   1. Réécritures : les textes originaux d'Anitché, réécrits comme on parle vraiment
      (raccourcis de l'oral, phrases courtes, réactions, sans argot).
   2. Nouvelles scènes de style films et séries (textes originaux), jouables en jeu de rôle.
   Format des lignes : [texte, conseil] ; avec personnages : [personnage, texte, conseil]. */
window.ANITCHE_PACK2 = {
  /* ====================== RÉÉCRITURES (id du texte → nouvelles lignes) ====================== */
  rewrites: {
    /* ---- Monologues ---- */
    'sc-carnet': { lines: [
      ["Tout l'monde pense que c'est la rue qui m'a appris le business.", "Ton détaché, presque amusé."],
      ["Non. La rue, elle m'a appris une seule chose.", "Pause après « Non »."],
      ["Celui qui compte pas son argent… il finit par le perdre.", "Ralentissez sur la fin."],
      ["Moi j'avais rien. Un vélo, un carnet. C'est tout.", "Trois petits blocs secs."],
      ["Chaque soir, j'notais tout. Ce qui rentre, ce qui sort, qui m'doit quoi.", "Rythme régulier."],
      ["Et aujourd'hui ? Ceux qui rigolaient de mon carnet, ils m'demandent du boulot.", "Question, silence, puis chute froide."]
    ] },
    'sc-carnet-en': { lines: [
      ["Everybody thinks the streets taught me business.", "Ton détaché, presque amusé."],
      ["Nah. The streets taught me one thing.", "Pause après « Nah »."],
      ["If you don't count your money… you're gonna lose it.", "« gonna » = going to."],
      ["I had nothing. A bike, a notebook. That's it.", "Trois petits blocs secs."],
      ["Every night, I wrote it all down. What comes in, what goes out, who owes me what.", "Rythme régulier."],
      ["And now? The guys who laughed at my notebook… they're asking me for a job.", "Question, silence, puis chute froide."]
    ] },
    'sc-prof': { lines: [
      ["Vingt ans. Vingt ans à expliquer des formules à des gamins qui regardaient l'horloge.", "Répétition « Vingt ans », voix lasse."],
      ["Personne m'écoutait. Personne me voyait.", "Deux phrases miroirs."],
      ["« Monsieur ». Jamais mon nom. Toujours « monsieur ».", "Amertume, détachez chaque mot."],
      ["Mais tu sais quoi ? La patience, c'est une science aussi.", "Le ton bascule."],
      ["Faut jamais confondre un homme poli avec un homme faible.", "Voix ferme, regard fixe."],
      ["Parce que le jour où il arrête d'être poli… c'est déjà trop tard.", "Menace calme, presque murmurée."]
    ] },
    'sc-prof-en': { lines: [
      ["Twenty years. Twenty years explaining formulas to kids staring at the clock.", "Répétition « Twenty years », voix lasse."],
      ["Nobody listened. Nobody saw me.", "Deux phrases miroirs."],
      ["« Sir ». Never my name. Always « sir ».", "Amertume, détachez chaque mot."],
      ["But y'know what? Patience is a science too.", "« y'know » = you know. Le ton bascule."],
      ["Don't ever mistake a polite man for a weak one.", "Voix ferme, regard fixe."],
      ["'Cause the day he stops being polite… it's already too late.", "« 'Cause » = because. Presque murmuré."]
    ] },
    'sc-systeme': { lines: [
      ["Ici, on résout pas les affaires. On arrange les chiffres.", "Cynisme tranquille."],
      ["Un chiffre baisse, le chef sourit, le maire fait sa conférence de presse.", "Trois actions, débit rapide."],
      ["Et pendant c'temps, dehors ? Rien a changé. Rien.", "Ralentissez, répétez « Rien »."],
      ["Le problème, c'est pas un mec. C'est toute la machine.", "Appuyez « machine »."],
      ["Tu changes une pièce, elle tourne pareil.", "Ton résigné."],
      ["Alors soit tu changes les règles… soit t'apprends à jouer avec.", "Pause avant le second « soit »."]
    ] },
    'sc-systeme-en': { lines: [
      ["Around here, we don't solve cases. We fix the numbers.", "Cynisme tranquille."],
      ["A number drops, the boss smiles, the mayor does his press conference.", "Trois actions, débit rapide."],
      ["And meanwhile, out there? Nothing's changed. Nothing.", "Ralentissez, répétez « Nothing »."],
      ["The problem's not one guy. It's the whole machine.", "Appuyez « machine » (ma-CHINE)."],
      ["You swap out a part, it keeps running the same way.", "Ton résigné."],
      ["So either you change the rules… or you learn to play 'em.", "« 'em » = them. Pause avant « or »."]
    ] },
    'sc-maman': { lines: [
      ["Bon. Faut que j'vous explique un truc sur ma mère.", "Ton complice, face caméra."],
      ["Pour elle, t'as pas mangé deux fois ? T'as pas mangé.", "Question puis chute."],
      ["J'lui dis « Maman, j'fais attention en ce moment ». Elle me ressert du mafé. « Pour les forces. »", "Imitez la voix de la mère."],
      ["Et quand j'l'appelle du Ghana, c'est jamais « ça va ? ».", "Suspense léger."],
      ["C'est direct : « Tu manges bien là-bas ? »", "Intonation de question appuyée."],
      ["Et franchement… j'crois que c'est sa façon de dire « je t'aime ».", "Pause, ton tendre."]
    ] },
    'sc-maman-en': { lines: [
      ["Okay. I gotta tell you something about my mom.", "« gotta » = got to. Ton complice."],
      ["For her, if you haven't eaten twice? You haven't eaten.", "Question puis chute."],
      ["I go « Mom, I'm being careful right now ». She gives me more mafé. « For your strength. »", "Imitez la voix de la mère."],
      ["And when I call her from Ghana, it's never « how are you? ».", "Suspense léger."],
      ["It's straight up: « Are you eating well over there? »", "Intonation de question appuyée."],
      ["And honestly… I think that's her way of saying « I love you ».", "Pause, ton tendre."]
    ] },
    'sc-barbecue': { lines: [
      ["Mesdames, messieurs, c'barbecue va rentrer dans l'histoire du quartier.", "Emphase exagérée."],
      ["J'ai étudié la cuisson de la viande. Trois minutes. Sur internet.", "Fierté absurde, trois blocs."],
      ["Le secret, c'est la confiance. La viande, elle sent quand t'as peur.", "Sérieux total."],
      ["Chérie, éloigne les enfants. J'vais allumer le feu à ma façon.", "Ton héroïque."],
      ["Tout est sous contrôle… Attends. Quelqu'un a vu mes sourcils ?", "Silence, puis panique contenue."]
    ] },
    'sc-barbecue-en': { lines: [
      ["Ladies and gentlemen, this barbecue's gonna make history.", "Emphase exagérée."],
      ["I studied grilling. Three minutes. On the internet.", "Fierté absurde, trois blocs."],
      ["The secret's confidence. Meat can tell when you're scared.", "Sérieux total."],
      ["Honey, get the kids back. I'm gonna light this thing my way.", "Ton héroïque."],
      ["Everything's under control… Wait. Has anybody seen my eyebrows?", "Silence, puis panique contenue."]
    ] },
    'p-mono-boss-fr': { lines: [
      ["Tu sais pourquoi j'crie jamais ?", "Voix basse, lente."],
      ["Parce que ceux qui crient, c'est ceux qui ont peur qu'on les écoute pas.", "Appuyez « peur »."],
      ["Moi quand j'parle… la pièce se tait toute seule.", "Pause avant « la pièce »."],
      ["Le respect, ça s'demande pas. Ça s'construit. Jour après jour.", "Trois blocs, silence entre."],
      ["Alors assieds-toi. Et explique-moi, tranquillement, où est passé mon argent.", "Menace polie."]
    ] },
    'p-mono-boss-en': { lines: [
      ["Y'know why I never raise my voice?", "Voix basse, lente."],
      ["'Cause the ones who shout are scared nobody's listening.", "Appuyez « scared »."],
      ["When I talk… the room goes quiet on its own.", "Pause avant « the room »."],
      ["Respect isn't something you ask for. You build it. Day after day.", "Trois blocs, silence entre."],
      ["So sit down. And tell me, nice and slow, where my money went.", "Menace polie."]
    ] },
    'p-mono-chimie-fr': { lines: [
      ["La chimie, c'est l'étude du changement. Voilà.", "Ton de prof, posé."],
      ["Les électrons changent de niveau. Les molécules se transforment. Les hommes aussi.", "Liste qui accélère."],
      ["Pendant des années, j'ai été la version la plus prudente de moi-même.", "Amertume."],
      ["J'ai fait tout c'qu'on attendait de moi. Et ça m'a rapporté quoi ? Rien.", "Question, puis chute sèche."],
      ["Aujourd'hui… j'demande plus la permission.", "Lent, chaque mot détaché."]
    ] },
    'p-mono-chimie-en': { lines: [
      ["Chemistry is the study of change. That's it.", "« Chemistry » : le ch se dit k."],
      ["Electrons change levels. Molecules transform. So do men.", "Liste qui accélère."],
      ["For years, I was the most careful version of myself.", "Amertume."],
      ["I did everything they expected. And what'd I get? Nothing.", "« what'd » = what did."],
      ["Now… I don't ask for permission anymore.", "Lent, chaque mot détaché."]
    ] },
    'p-mono-coin-fr': { lines: [
      ["Ce coin de rue, j'le connais par cœur.", "Ton nostalgique."],
      ["Ici, on a appris à négocier avant d'apprendre à conduire.", "Petit sourire."],
      ["Y'en a qui sont partis. Y'en a qui sont tombés. Quelques-uns s'en sont sortis.", "Trois destins, trois tons."],
      ["Moi, j'ai compris un truc : personne va venir te chercher.", "Pause sur les deux-points."],
      ["Alors tu t'lèves. Et t'y vas tout seul.", "Énergie finale."]
    ] },
    'p-mono-coin-en': { lines: [
      ["I know this corner by heart.", "Ton nostalgique."],
      ["Round here, we learned to negotiate before we learned to drive.", "Petit sourire."],
      ["Some left. Some fell. A few made it out.", "Trois destins, trois tons."],
      ["Me? I figured out one thing: nobody's coming to get you.", "Pause sur les deux-points."],
      ["So you get up. And you go yourself.", "Énergie finale."]
    ] },
    'p-mono-inspecteur-fr': { lines: [
      ["Vingt-deux ans de service. J'ai jamais vu un dossier se fermer tout seul.", "Voix lasse."],
      ["Les témoins oublient. Les preuves disparaissent. Les chefs changent.", "Trois constats, même rythme."],
      ["Mais la vérité… elle attend toujours quelque part.", "Ton plus doux."],
      ["Un détail suffit. Un reçu. Un appel passé à la mauvaise heure.", "Liste rapide."],
      ["Et ce détail-là… j'crois que j'viens de le trouver.", "Chute satisfaite."]
    ] },
    'p-mono-inspecteur-en': { lines: [
      ["Twenty-two years on the job. Never seen a case close itself.", "Voix lasse."],
      ["Witnesses forget. Evidence disappears. Bosses change.", "Trois constats, même rythme."],
      ["But the truth… it's always waiting somewhere.", "Ton plus doux."],
      ["All it takes is one detail. A receipt. A call at the wrong time.", "Liste rapide."],
      ["And that detail… I think I just found it.", "Chute satisfaite."]
    ] },
    'p-mono-voisin-fr': { lines: [
      ["Alors… mon voisin. Comment dire.", "Ton gêné, complice."],
      ["Il s'est acheté une tondeuse. Et depuis, il tond. Même quand il pleut.", "Chute absurde."],
      ["Dimanche. Sept heures du matin. Vrrrrr.", "Imitez le bruit."],
      ["J'suis allé le voir pour lui dire deux mots… il m'a offert un café.", "Retournement."],
      ["Du coup maintenant, j'bois son café. Et j'supporte sa tondeuse.", "Résignation comique."]
    ] },
    'p-mono-voisin-en': { lines: [
      ["So… my neighbor. How do I put this.", "Ton gêné, complice."],
      ["He bought a lawnmower. And now he mows. Even when it's raining.", "Chute absurde."],
      ["Sunday. Seven a.m. Vrrrrr.", "Imitez le bruit."],
      ["I went over to have a word… he offered me a coffee.", "Retournement."],
      ["So now I drink his coffee. And I put up with his lawnmower.", "Résignation comique."]
    ] },
    'p-mono-papa-fr': { lines: [
      ["Mon père a découvert les messages vocaux.", "Annonce dramatique."],
      ["Maintenant il m'envoie des vocaux de sept minutes… pour dire « rappelle-moi ».", "Pause avant la chute."],
      ["Et il commence toujours par « Allô ? ». Comme si j'allais répondre dedans.", "Imitez le père."],
      ["Et il finit par « C'est papa ». Au cas où j'aurais un doute.", "Chute tendre."],
      ["Franchement ? J'les garde tous. Un jour, ils vont me manquer.", "Ton sincère, plus lent."]
    ] },
    'p-mono-papa-en': { lines: [
      ["My dad just discovered voice notes.", "Annonce dramatique."],
      ["Now he sends me seven-minute voice notes… to say « call me back ».", "Pause avant la chute."],
      ["And he always starts with « Hello? ». Like I'm gonna answer inside it.", "Imitez le père."],
      ["And he ends with « It's Dad ». Just in case I wasn't sure.", "Chute tendre."],
      ["Honestly? I keep 'em all. One day, I'm gonna miss them.", "Ton sincère, plus lent."]
    ] },
    'p-mono-coach-fr': { lines: [
      ["Hé. Regardez-moi. On est menés deux-zéro.", "Voix ferme, regard direct."],
      ["Mais moi j'vois pas une équipe battue. J'vois une équipe qui dort encore.", "Opposition « battue » / « dort »."],
      ["Quarante-cinq minutes. C'est largement assez pour changer l'histoire.", "Pause après « minutes »."],
      ["On joue simple. On joue ensemble. On lâche rien.", "Trois consignes, même rythme."],
      ["Allez. Sortez. Et montrez-leur qui vous êtes.", "Cri final."]
    ] },
    'p-mono-coach-en': { lines: [
      ["Hey. Look at me. We're two-nil down.", "Voix ferme, regard direct."],
      ["But I don't see a beaten team. I see a team that's still asleep.", "Opposition « beaten » / « asleep »."],
      ["Forty-five minutes. That's plenty of time to change the story.", "Pause après « minutes »."],
      ["Keep it simple. Play together. Don't give up.", "Trois consignes, même rythme."],
      ["Let's go. Get out there and show 'em who you are.", "Cri final."]
    ] },
    'p-mono-diaspora-fr': { lines: [
      ["En France, on m'demande d'où j'viens. « Non mais… vraiment ? »", "Imitez la question, un peu ironique."],
      ["Au pays, on m'appelle « le Français » dès que j'ouvre la bouche.", "Même structure, autre lieu."],
      ["Longtemps, j'ai cru que j'étais chez moi nulle part.", "Voix plus basse."],
      ["Et puis un jour j'ai compris. J'ai pas zéro maison. J'en ai deux.", "Le ton s'éclaire."],
      ["Et ma force, c'est justement de pouvoir passer de l'une à l'autre.", "Fierté tranquille."]
    ] },
    'p-mono-diaspora-en': { lines: [
      ["In France, people ask where I'm from. « No, but… where are you really from? »", "Imitez la question, un peu ironique."],
      ["Back in Africa, they call me « the French guy » the second I open my mouth.", "Même structure, autre lieu."],
      ["For a long time, I thought I didn't belong anywhere.", "Voix plus basse."],
      ["Then one day it hit me. I don't have zero homes. I've got two.", "Le ton s'éclaire."],
      ["And my strength is being able to move between them.", "Fierté tranquille."]
    ] },

    /* ---- Conversations ---- */
    'sc-conv-tata': { lines: [
      ['Tata', "Bon. Et toi alors ? C'est pour quand, le mariage ?", "Ton faussement innocent."],
      ['Toi', "Tata… j'viens d'arriver. Laisse-moi au moins goûter le thiéb.", "Esquive avec humour."],
      ['Tata', "Le thiéb, il va pas te trouver une femme, hein !", "Exclamation théâtrale."],
      ['Toi', "J'suis au Ghana pour le boulot. Là, j'me concentre sur ma carrière.", "Calme et poli."],
      ['Tata', "La carrière, c'est bien. Mais elle va pas t'appeler « papa ».", "Chute comique."],
      ['Toi', "Promis. Le jour où ça arrive, t'es la première invitée.", "Sourire, ton conciliant."]
    ] },
    'sc-conv-tata-en': { lines: [
      ['Auntie', "So. What about you? When's the wedding?", "Ton faussement innocent."],
      ['You', "Auntie… I just walked in. At least let me try the thieb first.", "Esquive avec humour."],
      ['Auntie', "The thieb's not gonna find you a wife, you know!", "Exclamation théâtrale."],
      ['You', "I'm in Ghana for work. Right now, I'm focusing on my career.", "Calme et poli."],
      ['Auntie', "A career's nice. But it's not gonna call you « daddy ».", "Chute comique."],
      ['You', "I promise. The day it happens, you're the first one I invite.", "Sourire, ton conciliant."]
    ] },
    'sc-conv-paie': { lines: [
      ['DAF', "La masse salariale, elle est à plus quatre pour cent ce mois-ci. Il s'passe quoi ?", "Direct, sans agressivité."],
      ['Toi', "C'est surtout les heures sup' sur les sites de récolte.", "Factuel, sans hésiter."],
      ['DAF', "C'était prévu, ça ?", "Question courte."],
      ['Toi', "En partie. On avait prévu deux semaines de pic. On en a eu trois, à cause de la météo.", "Chiffres bien articulés."],
      ['DAF', "OK. Et le mois prochain ?", ""],
      ['Toi', "J'propose de prendre des saisonniers plutôt que d'empiler les heures sup'. Ça coûte moins cher.", "Recommandation assurée."],
      ['DAF', "Envoie-moi un chiffrage pour vendredi.", ""]
    ] },
    'sc-conv-paie-en': { lines: [
      ['CFO', "Payroll's four percent over budget this month. What's going on?", "Direct, sans agressivité."],
      ['You', "It's mostly overtime on the harvest sites.", "Factuel, sans hésiter."],
      ['CFO', "Was that planned?", "Question courte."],
      ['You', "Partly. We planned for two weeks of peak. We got three, 'cause of the weather.", "Chiffres bien articulés."],
      ['CFO', "Okay. And next month?", ""],
      ['You', "I'd go with seasonal workers instead of piling on overtime. It's cheaper.", "Recommandation assurée."],
      ['CFO', "Send me the numbers by Friday.", ""]
    ] },
    'sc-conv-rap': { lines: [
      ['Karim', "Franchement, le rap d'avant, y'avait plus de texte. Plus de message.", "Sûr de lui."],
      ['Toi', "Ouais, OK. Mais la nouvelle génération, elle a plus de mélodie. Plus d'énergie.", "Concession puis contre-argument."],
      ['Karim', "La mélodie, d'accord. Mais tu retiens quoi des paroles, toi ?", "Taquin."],
      ['Toi', "On l'écoute pas pareil, c'est tout. Avant tu lisais le texte, aujourd'hui tu vis l'ambiance.", "Opposition avant / aujourd'hui."],
      ['Karim', "Donc t'avoues ! Y'a plus de texte !", "Triomphe exagéré."],
      ['Toi', "J'avoue rien du tout. Y'a de tout. Comme à chaque époque.", "Calme, dernier mot."]
    ] },
    'sc-conv-rap-en': { lines: [
      ['Karim', "Honestly, old-school rap had more lyrics. More of a message.", "Sûr de lui."],
      ['You', "Yeah, okay. But the new generation's got more melody. More energy.", "Concession puis contre-argument."],
      ['Karim', "Melody, fine. But what do you actually remember from the lyrics?", "Taquin."],
      ['You', "We just listen differently. Back then you read the lyrics. Now you feel the vibe.", "Opposition « back then » / « now »."],
      ['Karim', "So you admit it! There's no lyrics anymore!", "Triomphe exagéré."],
      ['You', "I admit nothing. There's a bit of everything. Like every era.", "Calme, dernier mot."]
    ] },
    'sc-en-makola': { lines: [
      ['Seller', "Hello, my brother! You're welcome! What're you looking for?", "Accueil chaleureux."],
      ['You', "Hi. How much for these two shirts?", "« How much for… » : phrase-clé."],
      ['Seller', "For you? Three hundred cedis. Very good quality, I promise you.", ""],
      ['You', "Three hundred? Nah, that's too much. I can do one fifty.", "Ton détendu, pas agressif."],
      ['Seller', "Ah, my brother, you wanna kill me! Okay, two-twenty.", "Exagération théâtrale."],
      ['You', "One-eighty. And I'll come back next week with my friends.", "« I'll » contracté."],
      ['Seller', "Okay, okay. One-eighty. You're a tough one, eh!", ""]
    ] },
    'sc-en-makola-fr': { lines: [
      ['Vendeur', "Bonjour mon frère ! Bienvenue ! Tu cherches quoi ?", "Accueil chaleureux."],
      ['Toi', "Bonjour. C'est combien, ces deux chemises ?", "Question simple."],
      ['Vendeur', "Pour toi ? Trois cents cedis. Très bonne qualité, j'te promets.", ""],
      ['Toi', "Trois cents ? Non, c'est trop. J'peux faire cent cinquante.", "Ton détendu, pas agressif."],
      ['Vendeur', "Ah, mon frère, tu veux me tuer ! Bon, deux cent vingt.", "Exagération théâtrale."],
      ['Toi', "Cent quatre-vingts. Et j'reviens la semaine prochaine avec mes amis.", "Liaison « mes_amis »."],
      ['Vendeur', "D'accord, d'accord. Cent quatre-vingts. T'es dur en affaires, toi !", ""]
    ] },
    'sc-en-hr': { lines: [
      ['HR', "Hi, it's Abena from HR. Got a minute? It's about the payroll file.", "Se présenter au téléphone."],
      ['You', "Sure, go ahead. Something wrong with this month's numbers?", "Ton disponible."],
      ['HR', "Yeah… twelve new seasonal workers aren't in the system.", "Petite hésitation naturelle."],
      ['You', "Okay, thanks for catching that. Can you send me their contracts today?", "Réaction rapide."],
      ['HR', "I can. But payment's due Friday.", ""],
      ['You', "No problem. I'll update the file tonight, and we'll do a final check Thursday.", "Assurance tranquille."]
    ] },
    'sc-en-hr-fr': { lines: [
      ['RH', "Salut, c'est Abena des RH. T'as deux minutes ? C'est pour le fichier de paie.", "Se présenter au téléphone."],
      ['Toi', "Oui, vas-y. Y'a un souci avec les chiffres du mois ?", "Ton disponible."],
      ['RH', "Ouais… y'a douze nouveaux saisonniers qui sont pas dans le système.", "Petite hésitation naturelle."],
      ['Toi', "OK, merci de l'avoir vu. Tu peux m'envoyer leurs contrats aujourd'hui ?", "Réaction rapide."],
      ['RH', "Oui. Mais le paiement, c'est vendredi.", ""],
      ['Toi', "Pas de souci. J'mets le fichier à jour ce soir, et on fait une dernière vérif jeudi.", "Assurance tranquille."]
    ] },
    'p-conv-salaire-fr': { lines: [
      ['RH', "Alors… on peut vous proposer trente-huit mille brut par an.", "Ton neutre."],
      ['Toi', "Merci. Vu le poste et mon expérience, j'visais plutôt quarante-trois.", "Calme, sans s'excuser."],
      ['RH', "Hmm. C'est au-dessus de notre grille pour ce niveau.", ""],
      ['Toi', "J'comprends. Et si une partie passait en variable ? Avec des objectifs clairs.", "Proposer une alternative."],
      ['RH', "Ça, c'est faisable. Disons quarante fixe, plus un bonus sur objectifs.", ""],
      ['Toi', "Ça me va. Si les objectifs sont écrits dans le contrat.", "Conclure avec une condition."]
    ] },
    'p-conv-salaire-en': { lines: [
      ['HR', "So… we can offer you thirty-eight thousand a year, gross.", "Ton neutre."],
      ['You', "Thanks. Given the role and my experience, I was looking at forty-three.", "Calme, sans s'excuser."],
      ['HR', "Hmm. That's above our range for this level.", ""],
      ['You', "I get it. What if part of it was variable? With clear targets.", "Proposer une alternative."],
      ['HR', "That we can do. Let's say forty fixed, plus a bonus on targets.", ""],
      ['You', "Works for me. As long as the targets are in the contract.", "Conclure avec une condition."]
    ] },
    'p-conv-banque-fr': { lines: [
      ['Conseillère', "Bonjour ! Qu'est-ce que j'peux faire pour vous ?", ""],
      ['Toi', "Bonjour. J'voudrais ouvrir un compte épargne. Et comprendre les frais, surtout.", "Clair, sans hésiter."],
      ['Conseillère', "Alors, pas de frais de tenue de compte. Par contre, un retrait anticipé, c'est un pour cent.", ""],
      ['Toi', "D'accord. Et le taux, il est de combien ?", "Question précise."],
      ['Conseillère', "Trois et demi par an. Versé tous les trimestres.", ""],
      ['Toi', "Parfait. J'peux tout faire aujourd'hui, avec mon passeport ?", ""]
    ] },
    'p-conv-banque-en': { lines: [
      ['Adviser', "Hi there! What can I do for you?", ""],
      ['You', "Hi. I'd like to open a savings account. And understand the fees, mostly.", "Clair, sans hésiter."],
      ['Adviser', "Okay, so there's no account fee. But early withdrawal's one percent.", ""],
      ['You', "Got it. And what's the interest rate?", "Question précise."],
      ['Adviser', "Three and a half a year. Paid every quarter.", ""],
      ['You', "Perfect. Can I do it all today, with my passport?", ""]
    ] },
    'p-conv-taxi-fr': { lines: [
      ['Chauffeur', "Bonsoir chef ! On va où ?", "Ton jovial."],
      ['Toi', "East Legon, s'il vous plaît. C'est combien ?", ""],
      ['Chauffeur', "Avec les bouchons… quatre-vingts.", "Hésitation calculée."],
      ['Toi', "Quatre-vingts ? Attendez. Hier j'ai payé cinquante, même trajet.", "Surprise polie."],
      ['Chauffeur', "Bon… soixante. Et j'mets la clim.", "Concession."],
      ['Toi', "Marché conclu. On y va !", "Ton enjoué."]
    ] },
    'p-conv-taxi-en': { lines: [
      ['Driver', "Evening, boss! Where we going?", "Ton jovial."],
      ['You', "East Legon, please. How much?", ""],
      ['Driver', "With the traffic… eighty.", "Hésitation calculée."],
      ['You', "Eighty? Hang on. I paid fifty yesterday. Same ride.", "Surprise polie."],
      ['Driver', "Okay… sixty. And I'll put the AC on.", "Concession."],
      ['You', "Deal. Let's go!", "Ton enjoué."]
    ] },
    'p-conv-waakye-fr': { lines: [
      ['Vendeuse', "Bonjour mon fils ! Waakye ?", "Ton chaleureux."],
      ['Toi', "Oui, s'il vous plaît. Avec des spaghettis, un œuf, et du gari.", "Liste claire."],
      ['Vendeuse', "Tu veux du shito ?", ""],
      ['Toi', "Un tout petit peu. La dernière fois, j'ai pleuré.", "Humour."],
      ['Vendeuse', "Haha ! Tu deviens ghanéen, petit à petit.", "Rire."],
      ['Toi', "J'essaie ! C'est combien ?", ""]
    ] },
    'p-conv-waakye-en': { lines: [
      ['Seller', "Morning, my son! Waakye?", "Ton chaleureux."],
      ['You', "Yes, please. With spaghetti, an egg, and some gari.", "Liste claire."],
      ['Seller', "You want shito?", ""],
      ['You', "Just a tiny bit. Last time, I cried.", "Humour."],
      ['Seller', "Haha! You're becoming Ghanaian, little by little.", "Rire."],
      ['You', "I'm trying! How much is it?", ""]
    ] },
    'p-conv-entretien-fr': { lines: [
      ['Recruteuse', "Quel est votre plus grand défaut ?", "Ton neutre."],
      ['Toi', "Pendant longtemps, j'voulais tout vérifier moi-même. Et parfois, ça ralentissait l'équipe.", "Sincère, sans dramatiser."],
      ['Recruteuse', "Et maintenant ?", ""],
      ['Toi', "Maintenant je contrôle par échantillon, et je délègue plus. On gagne deux jours à chaque clôture.", "Chiffre concret."],
      ['Recruteuse', "Intéressant. Vous déléguez à qui ?", ""],
      ['Toi', "Aux assistants paie. Avec une check-list claire, et un point rapide chaque semaine.", "Réponse structurée."]
    ] },
    'p-conv-entretien-en': { lines: [
      ['Recruiter', "What's your biggest weakness?", "Ton neutre."],
      ['You', "For a long time, I wanted to check everything myself. And sometimes, that slowed the team down.", "Sincère, sans dramatiser."],
      ['Recruiter', "And now?", ""],
      ['You', "Now I do sample checks and I delegate more. We save two days every closing.", "Chiffre concret."],
      ['Recruiter', "Interesting. Who do you delegate to?", ""],
      ['You', "The payroll assistants. With a clear checklist and a quick catch-up every week.", "Réponse structurée."]
    ] },
    'p-conv-foot-fr': { lines: [
      ['Kofi', "Franchement, les Black Stars, ils vont aller loin à la prochaine CAN.", "Enthousiasme."],
      ['Toi', "Avec quelle défense ? Ils prennent un but à chaque match !", "Taquin."],
      ['Kofi', "On a les meilleurs jeunes attaquants du continent, mon ami.", ""],
      ['Toi', "Les attaquants, ils gagnent des matchs. Les défenses, elles gagnent des trophées.", "Phrase-clé, pause au milieu."],
      ['Kofi', "Ah, tu parles comme un entraîneur maintenant ?", "Rire."],
      ['Toi', "Non. Comme un contrôleur de gestion. J'regarde les chiffres.", "Chute comique."]
    ] },
    'p-conv-foot-en': { lines: [
      ['Kofi', "Honestly, the Black Stars are gonna go far at the next AFCON.", "Enthousiasme."],
      ['You', "With what defense? They concede every single game!", "Taquin."],
      ['Kofi', "We've got the best young strikers on the continent, my friend.", ""],
      ['You', "Strikers win games. Defenses win trophies.", "Phrase-clé, pause au milieu."],
      ['Kofi', "Ah, so now you're a coach?", "Rire."],
      ['You', "Nope. A financial controller. I look at the numbers.", "Chute comique."]
    ] },
    'p-conv-proprio-fr': { lines: [
      ['Propriétaire', "Bon. Le loyer augmente de vingt pour cent à partir du mois prochain.", "Ton ferme."],
      ['Toi', "Vingt pour cent ? C'est énorme. Ça fait un an que j'paie toujours à l'heure.", "Rappeler sa valeur."],
      ['Propriétaire', "Tout augmente. L'électricité, l'eau, l'entretien…", ""],
      ['Toi', "J'comprends. J'peux accepter dix, si vous réparez la clim et le chauffe-eau.", "Contre-proposition."],
      ['Propriétaire', "Quinze. Et je fais les réparations cette semaine.", ""],
      ['Toi', "OK pour quinze. Mais par écrit, avec la date des travaux.", "Sécuriser l'accord."]
    ] },
    'p-conv-proprio-en': { lines: [
      ['Landlord', "Right. Rent's going up twenty percent from next month.", "Ton ferme."],
      ['You', "Twenty percent? That's huge. I've paid on time for a whole year.", "Rappeler sa valeur."],
      ['Landlord', "Everything's going up. Power, water, maintenance…", ""],
      ['You', "I get it. I can do ten, if you fix the AC and the water heater.", "Contre-proposition."],
      ['Landlord', "Fifteen. And I'll do the repairs this week.", ""],
      ['You', "Fifteen's fine. But in writing, with the repair date.", "Sécuriser l'accord."]
    ] },
    'p-conv-maman-fr': { lines: [
      ['Maman', "Allô ? T'es vivant ? Ça fait trois jours !", "Faussement fâchée."],
      ['Toi', "Maman… on s'est appelés mercredi.", "Patience amusée."],
      ['Maman', "Mercredi, c'est loin ! Tu manges bien, au moins ?", ""],
      ['Toi', "Oui ! J'ai même appris à faire du kontomire.", "Fierté."],
      ['Maman', "Du quoi ? Tu vas oublier mon mafé, là-bas !", "Jalousie comique."],
      ['Toi', "Jamais. Rien bat ton mafé. Tout l'monde le sait.", "Ton tendre."]
    ] },
    'p-conv-maman-en': { lines: [
      ['Mum', "Hello? Are you alive? It's been three days!", "Faussement fâchée."],
      ['You', "Mom… we talked on Wednesday.", "Patience amusée."],
      ['Mum', "Wednesday was ages ago! Are you at least eating well?", ""],
      ['You', "Yes! I even learned how to make kontomire stew.", "Fierté."],
      ['Mum', "Make what? You're gonna forget my mafé over there!", "Jalousie comique."],
      ['You', "Never. Nothing beats your mafé. Everybody knows that.", "Ton tendre."]
    ] },

    /* ---- Récits ---- */
    'p-recit-arrivee-fr': { lines: [
      ["La porte de l'avion s'ouvre… et là, la chaleur te tombe dessus.", "Présent de narration, immersif."],
      ["Dehors, tout l'monde parle fort, sourit, te serre la main.", "Liste vivante."],
      ["Y'a un chauffeur qui crie mon nom, avec un accent que j'avais jamais entendu.", "Imitez légèrement."],
      ["Sur la route, j'regarde tout. Les panneaux, les marchés, les couleurs.", "Ralentissez."],
      ["Et j'me dis : ça y est. Nouvelle vie.", "Pause avant la chute."]
    ] },
    'p-recit-arrivee-en': { lines: [
      ["The plane door opens… and boom, the heat just hits you.", "Présent de narration, immersif."],
      ["Outside, everybody's loud, smiling, shaking your hand.", "Liste vivante."],
      ["There's this driver yelling my name, with an accent I'd never heard before.", "Imitez légèrement."],
      ["On the road, I'm looking at everything. The signs, the markets, the colors.", "Ralentissez."],
      ["And I'm like: this is it. New life.", "« I'm like » = je me dis. Pause avant la chute."]
    ] },
    'p-recit-panne-fr': { lines: [
      ["Il est vingt-deux heures. La paie part demain matin.", "Installez la tension."],
      ["Et d'un coup… plus rien. Coupure de courant dans tout l'quartier.", "Silence avant « plus rien »."],
      ["L'ordi est à vingt pour cent. Le téléphone, à peine plus.", "Débit plus rapide."],
      ["J'attrape mes affaires, j'file au seul café qui a un générateur.", "Action."],
      ["Une heure du matin : la paie est validée. Personne l'a jamais su.", "Fierté discrète."]
    ] },
    'p-recit-panne-en': { lines: [
      ["It's ten p.m. Payroll goes out tomorrow morning.", "Installez la tension."],
      ["And all of a sudden… nothing. Power cut. Whole neighborhood.", "Silence avant « nothing »."],
      ["Laptop's at twenty percent. Phone's barely better.", "Débit plus rapide."],
      ["I grab my stuff and head to the only café with a generator.", "Action."],
      ["One a.m.: payroll's approved. Nobody ever found out.", "Fierté discrète."]
    ] },
    'p-recit-ecole-fr': { lines: [
      ["Au collège, moi, j'étais plutôt celui qui faisait rire la classe.", "Ton léger."],
      ["Un jour, mon prof de maths me garde après le cours.", "Changement de ton."],
      ["Il m'dit : « Tu fais le clown parce que t'as peur d'essayer. »", "Voix calme du prof."],
      ["Sur le coup, ça m'a vexé. Et après… ça m'a réveillé.", "Deux temps."],
      ["Dix ans plus tard, j'passe mes journées dans les chiffres. Merci, monsieur.", "Chute émue."]
    ] },
    'p-recit-ecole-en': { lines: [
      ["In middle school, I was kinda the class clown.", "« kinda » = kind of. Ton léger."],
      ["One day, my math teacher keeps me after class.", "Changement de ton."],
      ["He goes: « You play the clown 'cause you're scared to try. »", "« He goes » = il dit. Voix calme du prof."],
      ["At first, it made me mad. Then… it woke me up.", "Deux temps."],
      ["Ten years later, I spend my days with numbers. Thank you, sir.", "Chute émue."]
    ] },
    'p-recit-mariage-fr': { lines: [
      ["Le mariage devait commencer à quatorze heures.", "Ton de conteur."],
      ["Quinze heures : le marié cherche encore ses chaussures.", "Chute comique."],
      ["Seize heures : la tata prend le micro. Personne lui a rien demandé.", "Suspense."],
      ["Elle a parlé quarante minutes. Dont trente sur elle-même.", "Rire contenu."],
      ["Et pourtant… c'était le plus beau mariage de l'année.", "Ton tendre."]
    ] },
    'p-recit-mariage-en': { lines: [
      ["The wedding was supposed to start at two.", "Ton de conteur."],
      ["Three o'clock: the groom's still looking for his shoes.", "Chute comique."],
      ["Four o'clock: our auntie grabs the mic. Nobody asked her.", "Suspense."],
      ["She talked for forty minutes. Thirty of 'em about herself.", "Rire contenu."],
      ["And still… best wedding of the year.", "Ton tendre."]
    ] },
    'p-recit-match-fr': { lines: [
      ["Tous les samedis, c'était le même rituel au city.", "Nostalgie."],
      ["Cinq contre cinq. Le perdant sort, le gagnant reste.", "Règle nette."],
      ["Ce jour-là, les grands nous mettent trois-zéro.", "Tension."],
      ["Et on remonte. But après but. Jusqu'à quatre-trois.", "Montée d'énergie."],
      ["On en parle encore aujourd'hui. À chaque repas de famille.", "Sourire final."]
    ] },
    'p-recit-match-en': { lines: [
      ["Every Saturday, same ritual at the court.", "Nostalgie."],
      ["Five-on-five. Losers go off, winners stay on.", "Règle nette."],
      ["That day, the older guys are beating us three-nothing.", "Tension."],
      ["And we come back. Goal after goal. All the way to four-three.", "Montée d'énergie."],
      ["We still talk about it. Every single family dinner.", "Sourire final."]
    ] },
    'p-recit-anglais-fr': { lines: [
      ["Ma première réunion tout en anglais… je m'en souviens encore.", "Ton posé."],
      ["J'avais préparé chaque phrase. Et évidemment, personne a suivi mon script.", "Ironie."],
      ["Quelqu'un me pose une question. Et là… trou noir.", "Ralentissez."],
      ["Alors j'respire, je dis « let me think about it for a second », et je réponds simplement.", "Pause avant la citation."],
      ["Ce jour-là, j'ai compris : parler, c'est pas être parfait. C'est être clair.", "Morale."]
    ] },
    'p-recit-anglais-en': { lines: [
      ["My first meeting fully in English… I still remember it.", "Ton posé."],
      ["I'd prepared every sentence. And of course, nobody stuck to my script.", "Ironie."],
      ["Someone asks me a question. And just like that… my mind goes blank.", "Ralentissez."],
      ["So I take a breath, say « let me think about it for a second », and keep it simple.", "Pause avant la citation."],
      ["That day, I got it: speaking's not about being perfect. It's about being clear.", "Morale."]
    ] },

    /* ---- Flows : sans argot ---- */
    'sc-flow-accra': { lines: [
      ["J'ai grandi entre les tours, le béton et les rêves en vrac,", "Calez les syllabes sur un temps régulier."],
      ["Aujourd'hui j'fais mes calculs sous le soleil d'Accra.", "Appuyez la rime."],
      ["Ma mère disait « travaille », j'ai gardé le conseil,", "Petit décalage sur la citation."],
      ["J'contrôle la masse salariale, mais j'garde la tête dans le ciel.", "Débit rapide, pose sur « ciel »."],
      ["Pas besoin d'faire du bruit quand les chiffres parlent pour toi,", "Voix basse, assurée."],
      ["Chaque mois j'boucle la paie, chaque mois j'avance d'un pas.", "Même rythme sur « chaque mois »."]
    ] },
    'p-flow-daronne-fr': { title: 'Pour ma mère' },
    'sc-en-flow-fr': { lines: [
      ["Parti de la banlieue, maintenant j'travaille au bord de la mer,", "Rythme régulier, appuyez les rimes."],
      ["J'apprends chaque jour, j'trace ma route et j'reste fier.", "Rime « mer / fier »."],
      ["Une autre langue, mais la même faim au ventre,", "Voix plus basse."],
      ["Chaque erreur, c'est une marche de plus vers le centre.", "Rime « ventre / centre »."],
      ["Ma mère au téléphone : « oublie pas de manger »,", "Ton complice."],
      ["J'souris, j'lui dis qu'ici j'tiens debout, t'inquiète, c'est réglé.", "Pose finale."]
    ] }
  },

  /* ====================== NOUVELLES SCÈNES (style films & séries) ====================== */
  scenes: [
    { id: 's-interrogatoire', type: 'Scène', diff: 'Difficile', mood: 'polar',
      fr: { title: 'L’interrogatoire', lines: [
        ['Inspecteur', "Assieds-toi. On a toute la nuit, toi et moi.", "Calme, presque gentil."],
        ['Toi', "J'ai rien à dire. J'étais chez moi.", "Fermé, regard ailleurs."],
        ['Inspecteur', "Chez toi ? Bizarre. Ton téléphone, lui, il était au port à vingt-trois heures.", "Pose la preuve lentement."],
        ['Toi', "J'l'avais prêté. À un pote.", "Hésitation, trop rapide."],
        ['Inspecteur', "Un pote. Il a un nom, ton pote ?", "Ironie froide."],
        ['Toi', "… J'veux un avocat.", "Silence, puis phrase sèche."]
      ] },
      en: { title: 'The interrogation', lines: [
        ['Detective', "Sit down. We've got all night, you and me.", "Calme, presque gentil."],
        ['You', "I got nothing to say. I was home.", "Fermé, regard ailleurs."],
        ['Detective', "Home? Funny. 'Cause your phone was down at the docks at eleven p.m.", "Pose la preuve lentement."],
        ['You', "I lent it out. To a friend.", "Hésitation, trop rapide."],
        ['Detective', "A friend. Your friend got a name?", "Ironie froide."],
        ['You', "… I want a lawyer.", "Silence, puis phrase sèche."]
      ] } },
    { id: 's-associes', type: 'Scène', diff: 'Difficile', mood: 'drame',
      fr: { title: 'La rupture des associés', lines: [
        ['Malik', "T'as signé avec eux sans m'en parler. Dis-moi que c'est pas vrai.", "Voix blessée, contenue."],
        ['Toi', "J'allais t'en parler. J'attendais le bon moment.", "Mal à l'aise."],
        ['Malik', "Le bon moment ? On a monté cette boîte à deux, dans un garage !", "La colère monte."],
        ['Toi', "Et justement. Si j'signais pas, dans six mois, y'avait plus de boîte.", "Ferme, sans crier."],
        ['Malik', "Alors c'était ça. L'argent avant moi.", "Amertume."],
        ['Toi', "Non. La boîte avant nos ego. La différence est là.", "Dernier mot, lent."]
      ] },
      en: { title: 'Partners falling out', lines: [
        ['Malik', "You signed with them without telling me. Tell me it's not true.", "Voix blessée, contenue."],
        ['You', "I was gonna tell you. I was waiting for the right time.", "Mal à l'aise."],
        ['Malik', "The right time? We built this company together, in a garage!", "La colère monte."],
        ['You', "Exactly. If I didn't sign, six months from now, there's no company.", "Ferme, sans crier."],
        ['Malik', "So that's it. Money over me.", "Amertume."],
        ['You', "No. The company over our egos. That's the difference.", "Dernier mot, lent."]
      ] } },
    { id: 's-parking', type: 'Scène', diff: 'Moyen', mood: 'tension',
      fr: { title: 'Le parking', lines: [
        ['Sam', "T'es en retard. J'déteste attendre.", "Voix basse, impatiente."],
        ['Toi', "Y'avait des bouchons. J'ai ce qu'il faut.", "Calme forcé."],
        ['Sam', "Montre.", "Un seul mot, sec."],
        ['Toi', "Tout est là. Comme prévu. On est quittes maintenant.", "Assurance qui tremble un peu."],
        ['Sam', "Quittes ? Ça, c'est moi qui décide.", "Menace tranquille."],
        ['Toi', "Non, Sam. C'est fini. Tu m'revois plus.", "Ferme, il tourne les talons."]
      ] },
      en: { title: 'The parking lot', lines: [
        ['Sam', "You're late. I hate waiting.", "Voix basse, impatiente."],
        ['You', "There was traffic. I got what you need.", "Calme forcé."],
        ['Sam', "Show me.", "Deux mots, secs."],
        ['You', "It's all there. Like we said. We're even now.", "Assurance qui tremble un peu."],
        ['Sam', "Even? That's for me to decide.", "Menace tranquille."],
        ['You', "No, Sam. It's over. You won't see me again.", "Ferme, il tourne les talons."]
      ] } },
    { id: 's-diner-papa', type: 'Scène', diff: 'Facile', mood: 'sitcom',
      fr: { title: 'Le dîner avec papa', lines: [
        ['Papa', "Alors, ce travail au Ghana. Ils te paient en cacao ou en vrai argent ?", "Pince-sans-rire."],
        ['Toi', "En vrai argent, papa. Et j'gère la paie de six cents personnes.", "Amusé, fier."],
        ['Papa', "Six cents ? Et tu gères pas ta chambre quand tu viens ici.", "Chute comique."],
        ['Toi', "C'est pas pareil. La paie, elle me crie pas dessus le matin.", "Réplique du tac au tac."],
        ['Papa', "Hmm. Tu tiens ça de ta mère, ça.", "Faussement vexé."],
        ['Toi', "Non, papa. Ça, je l'tiens de toi.", "Ton tendre, sourire."]
      ] },
      en: { title: 'Dinner with Dad', lines: [
        ['Dad', "So, this job in Ghana. They pay you in cocoa or real money?", "Pince-sans-rire."],
        ['You', "Real money, Dad. And I handle payroll for six hundred people.", "Amusé, fier."],
        ['Dad', "Six hundred? And you can't handle your own room when you visit.", "Chute comique."],
        ['You', "That's different. Payroll doesn't yell at me in the morning.", "Réplique du tac au tac."],
        ['Dad', "Hmm. You get that from your mother.", "Faussement vexé."],
        ['You', "Nah, Dad. I get that from you.", "Ton tendre, sourire."]
      ] } },
    { id: 's-augmentation', type: 'Scène', diff: 'Moyen', mood: 'bureau',
      fr: { title: 'Demander une augmentation', lines: [
        ['Directrice', "Entrez. Vous vouliez me voir ?", "Polie, pressée."],
        ['Toi', "Oui. J'voudrais parler de ma rémunération.", "Direct, voix posée."],
        ['Directrice', "Ah. Le moment est un peu… compliqué.", "Esquive."],
        ['Toi', "J'comprends. Mais cette année, j'ai réduit les heures sup' de quinze pour cent. Ça fait des économies réelles.", "Chiffre en avant."],
        ['Directrice', "C'est vrai. Vous visez combien ?", "Elle s'ouvre."],
        ['Toi', "Huit pour cent. Et j'vous propose d'en reparler dans six mois, chiffres à l'appui.", "Proposition claire."]
      ] },
      en: { title: 'Asking for a raise', lines: [
        ['Director', "Come in. You wanted to see me?", "Polie, pressée."],
        ['You', "Yes. I'd like to talk about my salary.", "Direct, voix posée."],
        ['Director', "Ah. The timing's a bit… tricky.", "Esquive."],
        ['You', "I understand. But this year I cut overtime by fifteen percent. That's real savings.", "Chiffre en avant."],
        ['Director', "That's true. What are you thinking?", "Elle s'ouvre."],
        ['You', "Eight percent. And let's revisit it in six months, with the numbers.", "Proposition claire."]
      ] } },
    { id: 's-retour-quartier', type: 'Scène', diff: 'Moyen', mood: 'drame',
      fr: { title: 'Retour au quartier', lines: [
        ['Yanis', "Eh ben… regarde qui revient. Monsieur l'expatrié.", "Moqueur, mais content."],
        ['Toi', "Yanis ! Ça fait combien ? Trois ans ?", "Joie sincère."],
        ['Yanis', "Quatre. T'as même pas appelé, hein.", "Reproche léger."],
        ['Toi', "J'sais. J'ai pas d'excuse. J'ai été nul.", "Honnête, voix plus basse."],
        ['Yanis', "Bon. T'es là maintenant. Tu payes les cafés, on est quittes.", "Il pardonne avec humour."],
        ['Toi', "Les cafés, le repas, tout ce que tu veux. Ça m'a manqué, tout ça.", "Ému."]
      ] },
      en: { title: 'Back in the neighborhood', lines: [
        ['Yanis', "Well, well… look who's back. Mister Expat.", "Moqueur, mais content."],
        ['You', "Yanis! How long's it been? Three years?", "Joie sincère."],
        ['Yanis', "Four. You didn't even call, man.", "Reproche léger."],
        ['You', "I know. No excuse. I messed up.", "Honnête, voix plus basse."],
        ['Yanis', "Alright. You're here now. Coffee's on you, and we're good.", "Il pardonne avec humour."],
        ['You', "Coffee, lunch, whatever you want. I missed all this.", "Ému."]
      ] } },
    { id: 's-rdv', type: 'Scène', diff: 'Facile', mood: 'comédie',
      fr: { title: 'Premier rendez-vous', lines: [
        ['Inès', "Désolée pour le retard ! J'me suis trompée de restaurant… deux fois.", "Essoufflée, rieuse."],
        ['Toi', "Deux fois ? Bon, au moins tu fais du sport.", "Taquin, détendu."],
        ['Inès', "Très drôle. Alors, toi, tu fais quoi dans la vie ?", ""],
        ['Toi', "Contrôle de gestion. J'sais, ça fait rêver.", "Autodérision."],
        ['Inès', "Non mais ça veut dire que tu vas savoir partager l'addition, au moins.", "Chute comique."],
        ['Toi', "Au centime près. Avec un graphique, si tu veux.", "Rire."]
      ] },
      en: { title: 'First date', lines: [
        ['Ines', "Sorry I'm late! I went to the wrong restaurant… twice.", "Essoufflée, rieuse."],
        ['You', "Twice? Well, at least you got your workout in.", "Taquin, détendu."],
        ['Ines', "Very funny. So, what do you do?", ""],
        ['You', "Financial controller. I know, super exciting.", "Autodérision."],
        ['Ines', "Hey, at least it means you can split the bill.", "Chute comique."],
        ['You', "Down to the cent. With a chart, if you want.", "Rire."]
      ] } },
    { id: 's-appel-minuit', type: 'Scène', diff: 'Challenge', mood: 'thriller',
      fr: { title: 'L’appel de minuit', lines: [
        ['Inconnu', "T'es seul ? Réponds juste oui ou non.", "Voix basse, sans émotion."],
        ['Toi', "Qui est à l'appareil ? Comment vous avez eu ce numéro ?", "Inquiet, rapide."],
        ['Inconnu', "Ça n'a aucune importance. Le dossier que t'as ouvert ce matin… referme-le.", "Lent, menaçant."],
        ['Toi', "Quel dossier ? J'en ouvre cinquante par jour.", "Bluff."],
        ['Inconnu', "Celui avec les quarante salariés qui existent pas.", "Révélation, silence avant."],
        ['Toi', "… Alors c'était vous.", "Souffle coupé, très bas."]
      ] },
      en: { title: 'The midnight call', lines: [
        ['Stranger', "Are you alone? Just say yes or no.", "Voix basse, sans émotion."],
        ['You', "Who is this? How'd you get this number?", "Inquiet, rapide."],
        ['Stranger', "Doesn't matter. That file you opened this morning… close it.", "Lent, menaçant."],
        ['You', "What file? I open fifty a day.", "Bluff."],
        ['Stranger', "The one with forty employees who don't exist.", "Révélation, silence avant."],
        ['You', "… So it was you.", "Souffle coupé, très bas."]
      ] } },
    { id: 's-mentor', type: 'Scène', diff: 'Moyen', mood: 'drame',
      fr: { title: 'Le mentor', lines: [
        ['Mentor', "Pourquoi t'as pas levé la main en réunion ? T'avais la bonne réponse.", "Bienveillant mais direct."],
        ['Toi', "J'étais pas sûr à cent pour cent.", "Hésitant."],
        ['Mentor', "Personne est sûr à cent pour cent. Les autres parlent quand même.", "Ton de leçon."],
        ['Toi', "Et si j'me trompe devant tout le monde ?", "Vulnérable."],
        ['Mentor', "Alors t'auras appris un truc. En public. C'est le meilleur endroit.", "Sourire."],
        ['Toi', "OK. La prochaine fois, je parle en premier.", "Décidé."]
      ] },
      en: { title: 'The mentor', lines: [
        ['Mentor', "Why didn't you speak up in the meeting? You had the right answer.", "Bienveillant mais direct."],
        ['You', "I wasn't a hundred percent sure.", "Hésitant."],
        ['Mentor', "Nobody's ever a hundred percent sure. Other people talk anyway.", "Ton de leçon."],
        ['You', "What if I'm wrong in front of everyone?", "Vulnérable."],
        ['Mentor', "Then you learn something. In public. Best place to learn.", "Sourire."],
        ['You', "Okay. Next time, I go first.", "Décidé."]
      ] } },
    { id: 's-chauffeur', type: 'Scène', diff: 'Facile', mood: 'comédie',
      fr: { title: 'Le chauffeur bavard', lines: [
        ['Chauffeur', "Vous êtes d'où, vous ? Votre accent, là… Paris ?", "Curieux, jovial."],
        ['Toi', "Banlieue parisienne. Mais mes parents sont d'Afrique de l'Ouest.", "Simple, souriant."],
        ['Chauffeur', "Ah, j'le savais ! Et vous préférez quoi, ici ou là-bas ?", ""],
        ['Toi', "Ici, la nourriture. Là-bas, la météo… quand il pleut pas.", "Chute comique."],
        ['Chauffeur', "Ha ! Vous savez quoi ? Pour vous, le trajet, c'est cinq de moins.", "Rire."],
        ['Toi', "Si j'avais su, j'aurais raconté ma vie plus tôt.", "Taquin."]
      ] },
      en: { title: 'The chatty driver', lines: [
        ['Driver', "Where you from? That accent… Paris?", "Curieux, jovial."],
        ['You', "Just outside Paris. But my parents are from West Africa.", "Simple, souriant."],
        ['Driver', "Ha, I knew it! So which do you like better, here or there?", ""],
        ['You', "Here, the food. There, the weather… when it's not raining.", "Chute comique."],
        ['Driver', "Ha! Y'know what? For you, the ride's five off.", "Rire."],
        ['You', "If I'd known, I would've told you my life story sooner.", "Taquin."]
      ] } },
    { id: 's-vestiaire', type: 'Scène', diff: 'Moyen', mood: 'sport',
      fr: { title: 'Le vestiaire', lines: [
        ['Coach', "Toi. Pourquoi t'as arrêté de courir en deuxième mi-temps ?", "Dur, direct."],
        ['Toi', "J'avais plus de jambes, coach. J'étais épuisé.", "Sur la défensive."],
        ['Coach', "Tout le monde était cramé. La différence, c'est ceux qui courent quand même.", "Ton de leçon."],
        ['Toi', "J'sais. J'ai lâché l'équipe.", "Aveu, voix basse."],
        ['Coach', "Non. T'as lâché toi-même. L'équipe, elle t'attend encore.", "Plus doux."],
        ['Toi', "Samedi prochain, j'cours jusqu'à la dernière seconde.", "Décidé."]
      ] },
      en: { title: 'The locker room', lines: [
        ['Coach', "You. Why'd you stop running in the second half?", "Dur, direct."],
        ['You', "I had nothing left, coach. I was done.", "Sur la défensive."],
        ['Coach', "Everybody was done. The difference is who keeps running anyway.", "Ton de leçon."],
        ['You', "I know. I let the team down.", "Aveu, voix basse."],
        ['Coach', "No. You let yourself down. The team's still waiting on you.", "Plus doux."],
        ['You', "Next Saturday, I'm running till the very last second.", "Décidé."]
      ] } },
    { id: 's-reunion-crise', type: 'Scène', diff: 'Challenge', mood: 'bureau',
      fr: { title: 'La réunion de crise', lines: [
        ['PDG', "On a trois jours de retard sur la paie. Trois jours. Qui m'explique ?", "Glacial, lent."],
        ['Toi', "Moi. Le prestataire a planté samedi. On a perdu les imports.", "Assume, sans trembler."],
        ['PDG', "Et pourquoi j'l'apprends lundi ?", "Coupant."],
        ['Toi', "Parce que j'voulais venir avec une solution, pas juste un problème.", "Ferme et respectueux."],
        ['PDG', "J'écoute.", "Un mot, sec."],
        ['Toi', "Paiement manuel des six cents salariés demain midi. L'équipe est prête. Ça vous va ?", "Plan précis, question finale."]
      ] },
      en: { title: 'The crisis meeting', lines: [
        ['CEO', "We're three days late on payroll. Three days. Who's gonna explain?", "Glacial, lent."],
        ['You', "Me. The provider crashed on Saturday. We lost the imports.", "Assume, sans trembler."],
        ['CEO', "And why am I hearing about it on Monday?", "Coupant."],
        ['You', "'Cause I wanted to come with a solution, not just a problem.", "Ferme et respectueux."],
        ['CEO', "I'm listening.", "Deux mots, secs."],
        ['You', "Manual payment for all six hundred employees by noon tomorrow. The team's ready. Does that work?", "Plan précis, question finale."]
      ] } }
  ]
};
