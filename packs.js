/* Anitché — Pack de contenu v1.5
   Chaque élément existe en français ET en anglais.
   Discours et textes classiques : œuvres du domaine public (traductions libres).
   Tout le reste : textes originaux écrits pour Anitché.
   Format des lignes : [texte, conseil] ; conversations : [personnage, texte, conseil]. */
window.ANITCHE_PACK = {
  scripts: [
    /* ====================== DISCOURS (domaine public) ====================== */
    { id: 'p-hugo-paix', type: 'Discours', diff: 'Difficile',
      src: { fr: 'Victor Hugo, Congrès de la paix, Paris, 1849 (domaine public)', en: 'Victor Hugo, Congrès de la paix, 1849 — traduction anglaise libre (domaine public)' },
      fr: { title: 'Un jour viendra', lines: [
        ["Un jour viendra où les armes vous tomberont des mains, à vous aussi !", "Anaphore « Un jour viendra » : chaque reprise monte d'un cran."],
        ["Un jour viendra où la guerre paraîtra aussi absurde entre Paris et Londres qu'elle le serait aujourd'hui entre Rouen et Amiens.", "Opposition des villes : rythme régulier."],
        ["Un jour viendra où il n'y aura plus d'autres champs de bataille que les marchés s'ouvrant au commerce et les esprits s'ouvrant aux idées.", "Parallèle « marchés » / « esprits »."],
        ["Un jour viendra où les boulets et les bombes seront remplacés par les votes.", "Chute nette sur « les votes »."]
      ] },
      en: { title: 'A day will come', lines: [
        ["A day will come when the weapons will fall from your hands, yours too!", "Anaphore « A day will come » : montez d'un cran à chaque fois."],
        ["A day will come when war between Paris and London will seem as absurd as it would be today between Rouen and Amiens.", "« absurd » : ab-SURD."],
        ["A day will come when the only battlefields will be markets opening to trade and minds opening to ideas.", "Parallèle « markets » / « minds »."],
        ["A day will come when cannonballs and bombs will be replaced by votes.", "Chute nette sur « votes »."]
      ] } },
    { id: 'p-zola', type: 'Discours', diff: 'Challenge',
      src: { fr: 'Émile Zola, « J’accuse… ! », L’Aurore, 1898 (domaine public)', en: 'Émile Zola, « J’accuse… ! », 1898 — traduction anglaise libre (domaine public)' },
      fr: { title: 'J’accuse', lines: [
        ["Je n'ai qu'une passion, celle de la lumière, au nom de l'humanité qui a tant souffert et qui a droit au bonheur.", "Ton grave, ralentissez sur « la lumière »."],
        ["Ma protestation enflammée n'est que le cri de mon âme.", "Intensité contenue."],
        ["Qu'on ose donc me traduire en cour d'assises et que l'enquête ait lieu au grand jour !", "Défi : montée de la voix."],
        ["J'attends.", "Deux mots, puis silence total."]
      ] },
      en: { title: 'I accuse', lines: [
        ["I have only one passion, the passion for light, in the name of humanity, which has suffered so much and has a right to happiness.", "Ralentissez sur « the passion for light »."],
        ["My fiery protest is nothing but the cry of my soul.", "Intensité contenue."],
        ["Let them dare, then, to bring me before a court, and let the inquiry take place in broad daylight!", "Défi : montée de la voix."],
        ["I am waiting.", "Trois mots, puis silence total."]
      ] } },
    { id: 'p-roosevelt', type: 'Discours', diff: 'Difficile',
      src: { fr: 'Theodore Roosevelt, « L’homme dans l’arène », Paris, 1910 — traduction française libre (domaine public)', en: 'Theodore Roosevelt, « The Man in the Arena », Paris, 1910 (domaine public)' },
      fr: { title: 'L’homme dans l’arène', lines: [
        ["Ce n'est pas le critique qui compte, ni celui qui montre comment l'homme fort a trébuché.", "Négation forte sur « Ce n'est pas »."],
        ["Le mérite revient à celui qui est vraiment dans l'arène, le visage couvert de poussière, de sueur et de sang.", "Liste ternaire, débit qui accélère."],
        ["Celui qui se bat avec courage, qui se trompe, qui échoue encore et encore, car il n'y a pas d'effort sans erreur.", "Respirez avant « car »."],
        ["Et qui, au pire, s'il échoue, échoue du moins en osant de grandes choses.", "Pose finale sur « de grandes choses »."]
      ] },
      en: { title: 'The man in the arena', lines: [
        ["It is not the critic who counts; not the man who points out how the strong man stumbles.", "Accent fort sur « not »."],
        ["The credit belongs to the man who is actually in the arena, whose face is marred by dust and sweat and blood.", "« marred » : r américain, sans rouler."],
        ["Who strives valiantly; who errs, who comes short again and again, because there is no effort without error and shortcoming.", "Respirez avant « because »."],
        ["Who, at the worst, if he fails, at least fails while daring greatly.", "Pose finale sur « daring greatly »."]
      ] } },
    { id: 'p-henry', type: 'Discours', diff: 'Moyen',
      src: { fr: 'Patrick Henry, Virginie, 1775 — traduction française libre (domaine public)', en: 'Patrick Henry, Virginia Convention, 1775 (domaine public)' },
      fr: { title: 'La liberté ou la mort', lines: [
        ["La vie est-elle si chère, ou la paix si douce, qu'on doive les acheter au prix des chaînes et de l'esclavage ?", "Question rhétorique : intonation montante."],
        ["Que Dieu tout-puissant nous en garde !", "Exclamation brève."],
        ["Je ne sais quelle voie les autres prendront ;", "Ton calme, presque bas."],
        ["mais pour moi, donnez-moi la liberté ou donnez-moi la mort !", "Explosion finale, articulez « liberté »."]
      ] },
      en: { title: 'Give me liberty', lines: [
        ["Is life so dear, or peace so sweet, as to be purchased at the price of chains and slavery?", "Question rhétorique : intonation montante."],
        ["Forbid it, Almighty God!", "Exclamation brève."],
        ["I know not what course others may take;", "Ton calme, presque bas."],
        ["but as for me, give me liberty or give me death!", "Explosion finale sur « liberty »."]
      ] } },
    { id: 'p-lincoln2', type: 'Discours', diff: 'Difficile',
      src: { fr: 'Abraham Lincoln, second discours d’investiture, 1865 — traduction française libre (domaine public)', en: 'Abraham Lincoln, Second Inaugural Address, 1865 (domaine public)' },
      fr: { title: 'Sans malveillance envers personne', lines: [
        ["Sans malveillance envers personne, avec bienveillance envers tous,", "Parallèle « personne » / « tous »."],
        ["avec fermeté dans le juste, tel que Dieu nous donne de le voir,", "Voix posée."],
        ["efforçons-nous d'achever l'œuvre dans laquelle nous sommes engagés,", "Impératif : appuyez « efforçons-nous »."],
        ["de panser les blessures de la nation, et de bâtir une paix juste et durable.", "Chute apaisée."]
      ] },
      en: { title: 'With malice toward none', lines: [
        ["With malice toward none, with charity for all,", "Parallèle « none » / « all »."],
        ["with firmness in the right as God gives us to see the right,", "« right » deux fois : même intonation."],
        ["let us strive on to finish the work we are in,", "Appuyez « strive on »."],
        ["to bind up the nation's wounds, and to achieve a just and lasting peace.", "« wounds » se dit « woundz », oo long."]
      ] } },
    { id: 'p-douglass', type: 'Discours', diff: 'Challenge',
      src: { fr: 'Frederick Douglass, Rochester, 1852 — traduction française libre (domaine public)', en: 'Frederick Douglass, « What to the Slave Is the Fourth of July? », 1852 (domaine public)' },
      fr: { title: 'Que représente le 4 Juillet ?', lines: [
        ["Que représente, pour l'esclave américain, votre 4 Juillet ?", "Question directe, regard vers la salle."],
        ["Je réponds : un jour qui lui révèle, plus que tous les autres jours de l'année,", "Pause après « Je réponds »."],
        ["l'injustice et la cruauté flagrantes dont il est la victime constante.", "Appuyez « injustice » et « cruauté »."]
      ] },
      en: { title: 'What is your Fourth of July?', lines: [
        ["What, to the American slave, is your Fourth of July?", "Question directe, regard vers la salle."],
        ["I answer: a day that reveals to him, more than all other days in the year,", "Pause après « I answer »."],
        ["the gross injustice and cruelty to which he is the constant victim.", "« gross » rime avec « close »."]
      ] } },
    { id: 'p-washington', type: 'Discours', diff: 'Moyen',
      src: { fr: 'Booker T. Washington, Atlanta, 1895 — traduction française libre (domaine public)', en: 'Booker T. Washington, Atlanta Exposition Address, 1895 (domaine public)' },
      fr: { title: 'Jetez votre seau là où vous êtes', lines: [
        ["Jetez votre seau là où vous êtes.", "Phrase-clé : lente et nette."],
        ["Aucun peuple ne peut prospérer tant qu'il n'a pas compris", "Suspense avant la suite."],
        ["qu'il y a autant de dignité à cultiver un champ qu'à écrire un poème.", "Parallèle « champ » / « poème »."]
      ] },
      en: { title: 'Cast down your bucket', lines: [
        ["Cast down your bucket where you are.", "Phrase-clé : lente et nette."],
        ["No race can prosper till it learns", "Suspense avant la suite."],
        ["that there is as much dignity in tilling a field as in writing a poem.", "Parallèle « tilling a field » / « writing a poem »."]
      ] } },
    { id: 'p-miserables', type: 'Discours', diff: 'Challenge',
      src: { fr: 'Victor Hugo, préface des Misérables, 1862 (domaine public)', en: 'Victor Hugo, préface des Misérables, 1862 — traduction anglaise libre (domaine public)' },
      fr: { title: 'Préface des Misérables', lines: [
        ["Tant qu'il existera, par le fait des lois et des mœurs, une damnation sociale créant artificiellement, en pleine civilisation, des enfers,", "Phrase très longue : trois respirations."],
        ["tant que les trois problèmes du siècle ne seront pas résolus :", "Pause sur les deux-points."],
        ["la dégradation de l'homme par le prolétariat, la déchéance de la femme par la faim, l'atrophie de l'enfant par la nuit ;", "Trois blocs identiques, même rythme."],
        ["des livres de la nature de celui-ci pourront ne pas être inutiles.", "Chute modeste et calme."]
      ] },
      en: { title: 'Preface to Les Misérables', lines: [
        ["As long as there exists, through laws and customs, a social damnation that artificially creates hells in the middle of civilisation,", "Phrase très longue : trois respirations."],
        ["as long as the three problems of the century remain unsolved:", "Pause sur les deux-points."],
        ["the degradation of man through poverty, the ruin of woman through hunger, the stunting of the child through darkness;", "Trois blocs identiques, même rythme."],
        ["books like this one may not be useless.", "Chute modeste et calme."]
      ] } },

    /* ====================== CLASSIQUES (théâtre, fables) ====================== */
    { id: 'p-cyrano', type: 'Classique', diff: 'Challenge',
      src: { fr: 'Edmond Rostand, Cyrano de Bergerac, 1897 (domaine public)', en: 'Edmond Rostand, Cyrano de Bergerac, 1897 — traduction anglaise libre (domaine public)' },
      fr: { title: 'Cyrano : la tirade du nez', lines: [
        ["Ah ! non ! c'est un peu court, jeune homme !", "Ton moqueur, tout de suite."],
        ["On pouvait dire… Oh ! Dieu !… bien des choses en somme…", "Jouez les hésitations, puis repartez."],
        ["En variant le ton, — par exemple, tenez :", "Annonce du jeu."],
        ["Agressif : « Moi, monsieur, si j'avais un tel nez, il faudrait sur-le-champ que je me l'amputasse ! »", "Voix dure et sèche."],
        ["Descriptif : « C'est un roc !… c'est un pic !… c'est un cap ! Que dis-je, c'est un cap ?… C'est une péninsule ! »", "Gradation : chaque mot plus fort."]
      ] },
      en: { title: 'Cyrano: the nose speech', lines: [
        ["Ah! No! That's a bit short, young man!", "Ton moqueur, tout de suite."],
        ["You could have said… oh, Lord!… so many things, really…", "Jouez les hésitations."],
        ["By varying the tone — for example, listen:", "Annonce du jeu."],
        ["Aggressive: « Sir, if I had a nose like that, I'd have it cut off on the spot! »", "Voix dure et sèche."],
        ["Descriptive: « It's a rock!… a peak!… a cape! A cape, did I say?… It's a peninsula! »", "Gradation : chaque mot plus fort."]
      ] } },
    { id: 'p-moliere', type: 'Classique', diff: 'Facile',
      src: { fr: 'Molière, Le Bourgeois gentilhomme, 1670 (domaine public)', en: 'Molière, Le Bourgeois gentilhomme, 1670 — traduction anglaise libre (domaine public)' },
      conv: true,
      fr: { title: 'Le Bourgeois gentilhomme : la prose', lines: [
        ['Le maître', "Tout ce qui n'est point prose est vers ; et tout ce qui n'est point vers est prose.", "Ton de professeur."],
        ['Monsieur Jourdain', "Et comme l'on parle, qu'est-ce que c'est donc que cela ?", "Naïveté sincère."],
        ['Le maître', "De la prose.", "Sec, évident."],
        ['Monsieur Jourdain', "Par ma foi ! il y a plus de quarante ans que je dis de la prose sans que j'en susse rien.", "Émerveillement comique."]
      ] },
      en: { title: 'The would-be gentleman: prose', lines: [
        ['Teacher', "Everything that is not prose is verse, and everything that is not verse is prose.", "Ton de professeur."],
        ['Mr Jourdain', "And the way we talk, what is that, then?", "Naïveté sincère."],
        ['Teacher', "Prose.", "Sec, évident."],
        ['Mr Jourdain', "Good heavens! For more than forty years I've been speaking prose without knowing it.", "Émerveillement comique."]
      ] } },
    { id: 'p-corbeau', type: 'Classique', diff: 'Facile',
      src: { fr: 'Jean de La Fontaine, Fables, 1668 (domaine public)', en: 'Jean de La Fontaine, Fables, 1668 — traduction anglaise libre (domaine public)' },
      fr: { title: 'Le Corbeau et le Renard', lines: [
        ["Maître Corbeau, sur un arbre perché, tenait en son bec un fromage.", "Rythme de conteur."],
        ["Maître Renard, par l'odeur alléché, lui tint à peu près ce langage :", "Ton complice."],
        ["« Hé ! bonjour, Monsieur du Corbeau. Que vous êtes joli ! que vous me semblez beau ! »", "Voix mielleuse du renard."],
        ["« Apprenez que tout flatteur vit aux dépens de celui qui l'écoute. »", "Morale : ton posé."],
        ["« Cette leçon vaut bien un fromage, sans doute. »", "Petit sourire final."]
      ] },
      en: { title: 'The Crow and the Fox', lines: [
        ["Master Crow, perched up in a tree, was holding a cheese in his beak.", "Rythme de conteur."],
        ["Master Fox, drawn by the smell, spoke to him more or less like this:", "Ton complice."],
        ["« Well, good morning, Mister Crow! How handsome you are! How fine you look to me! »", "Voix mielleuse du renard."],
        ["« Learn that every flatterer lives at the expense of the one who listens to him. »", "Morale : ton posé."],
        ["« That lesson is surely worth a cheese. »", "Petit sourire final."]
      ] } },
    { id: 'p-cigale', type: 'Classique', diff: 'Facile',
      src: { fr: 'Jean de La Fontaine, Fables, 1668 (domaine public)', en: 'Jean de La Fontaine, Fables, 1668 — traduction anglaise libre (domaine public)' },
      fr: { title: 'La Cigale et la Fourmi', lines: [
        ["La Cigale, ayant chanté tout l'été, se trouva fort dépourvue quand la bise fut venue.", "Rythme léger."],
        ["Elle alla crier famine chez la Fourmi sa voisine.", "Ton plaintif."],
        ["« Que faisiez-vous au temps chaud ? » dit-elle à cette emprunteuse.", "Voix sèche de la fourmi."],
        ["« Nuit et jour à tout venant je chantais, ne vous déplaise. »", "Fierté naïve."],
        ["« Vous chantiez ? j'en suis fort aise. Eh bien ! dansez maintenant. »", "Chute ironique."]
      ] },
      en: { title: 'The Cicada and the Ant', lines: [
        ["The Cicada, having sung all summer long, found herself with nothing when the cold wind came.", "Rythme léger."],
        ["She went to cry hunger at the house of the Ant, her neighbour.", "Ton plaintif."],
        ["« What were you doing when it was warm? » the Ant asked the borrower.", "Voix sèche de la fourmi."],
        ["« Night and day, for everyone, I sang, if you don't mind. »", "Fierté naïve."],
        ["« You sang? I'm delighted. Well then, dance now! »", "Chute ironique."]
      ] } },
    { id: 'p-hamlet', type: 'Classique', diff: 'Challenge',
      src: { fr: 'William Shakespeare, Hamlet, vers 1600 — traduction française libre (domaine public)', en: 'William Shakespeare, Hamlet, vers 1600 (domaine public)' },
      fr: { title: 'Hamlet : être ou ne pas être', lines: [
        ["Être, ou ne pas être, telle est la question.", "Lent, chaque mot pèse."],
        ["Est-il plus noble pour l'esprit de subir les coups et les flèches d'une fortune outrageante,", "Respirez après « l'esprit »."],
        ["ou de prendre les armes contre une mer de tourments,", "Montée sur « une mer »."],
        ["et, en s'y opposant, d'y mettre fin ?", "Question suspendue."]
      ] },
      en: { title: 'Hamlet: to be or not to be', lines: [
        ["To be, or not to be, that is the question:", "Lent, chaque mot pèse."],
        ["whether 'tis nobler in the mind to suffer the slings and arrows of outrageous fortune,", "« 'tis » = it is. Respirez après « mind »."],
        ["or to take arms against a sea of troubles,", "Montée sur « a sea »."],
        ["and by opposing, end them.", "Question suspendue."]
      ] } },
    { id: 'p-caesar', type: 'Classique', diff: 'Difficile',
      src: { fr: 'William Shakespeare, Jules César, 1599 — traduction française libre (domaine public)', en: 'William Shakespeare, Julius Caesar, 1599 (domaine public)' },
      fr: { title: 'Jules César : amis, Romains', lines: [
        ["Amis, Romains, compatriotes, prêtez-moi l'oreille ;", "Trois appels, voix forte."],
        ["je viens enterrer César, non pour le louer.", "Contraste « enterrer » / « louer »."],
        ["Le mal que font les hommes leur survit ;", "Ton grave."],
        ["le bien est souvent enterré avec leurs os.", "Chute basse."]
      ] },
      en: { title: 'Julius Caesar: friends, Romans', lines: [
        ["Friends, Romans, countrymen, lend me your ears;", "Trois appels, voix forte."],
        ["I come to bury Caesar, not to praise him.", "Contraste « bury » / « praise »."],
        ["The evil that men do lives after them;", "Ton grave."],
        ["the good is oft interred with their bones.", "« oft » = often. Chute basse."]
      ] } },
    { id: 'p-henryv', type: 'Classique', diff: 'Difficile',
      src: { fr: 'William Shakespeare, Henri V, 1599 — traduction française libre (domaine public)', en: 'William Shakespeare, Henry V, 1599 (domaine public)' },
      fr: { title: 'Henri V : bande de frères', lines: [
        ["Nous, peu nombreux, nous, heureux petit nombre, nous, bande de frères ;", "Trois « nous », énergie croissante."],
        ["car celui qui aujourd'hui verse son sang avec moi sera mon frère.", "Voix chaleureuse."],
        ["Et ceux qui dorment en ce moment dans leur lit se croiront maudits de n'avoir pas été ici,", "Ton de défi."],
        ["et tiendront leur virilité pour peu de chose quand parlera l'un de ceux qui ont combattu avec nous.", "Final héroïque."]
      ] },
      en: { title: 'Henry V: band of brothers', lines: [
        ["We few, we happy few, we band of brothers;", "Trois « we », énergie croissante."],
        ["for he today that sheds his blood with me shall be my brother.", "Voix chaleureuse."],
        ["And gentlemen in England now a-bed shall think themselves accursed they were not here,", "« accursed » : a-KUR-sed."],
        ["and hold their manhoods cheap whiles any speaks that fought with us.", "Final héroïque."]
      ] } },
    { id: 'p-breach', type: 'Classique', diff: 'Moyen',
      src: { fr: 'William Shakespeare, Henri V, 1599 — traduction française libre (domaine public)', en: 'William Shakespeare, Henry V, 1599 (domaine public)' },
      fr: { title: 'Henri V : encore une fois à la brèche', lines: [
        ["Encore une fois à la brèche, chers amis, encore une fois !", "Cri de ralliement."],
        ["En temps de paix, rien ne sied mieux à un homme que le calme et l'humilité ;", "Soudain calme."],
        ["mais quand le souffle de la guerre résonne à nos oreilles,", "Montée progressive."],
        ["alors imitez le tigre !", "Explosion finale."]
      ] },
      en: { title: 'Henry V: once more unto the breach', lines: [
        ["Once more unto the breach, dear friends, once more!", "Cri de ralliement."],
        ["In peace there's nothing so becomes a man as modest stillness and humility;", "Soudain calme."],
        ["but when the blast of war blows in our ears,", "Montée progressive."],
        ["then imitate the action of the tiger!", "Explosion finale."]
      ] } },

    /* ====================== MONOLOGUES (originaux) ====================== */
    { id: 'p-mono-boss', type: 'Monologue', diff: 'Difficile',
      fr: { title: 'Le patron du quartier', lines: [
        ["Tu sais pourquoi je ne hausse jamais la voix ?", "Voix basse, lente."],
        ["Parce que ceux qui crient, ce sont ceux qui ont peur d'être ignorés.", "Appuyez « peur »."],
        ["Moi, quand je parle, la pièce se tait toute seule.", "Pause avant « toute seule »."],
        ["Le respect, ça ne s'exige pas. Ça s'installe, jour après jour.", "Deux phrases, silence entre."],
        ["Alors assieds-toi, et explique-moi calmement où est passé mon argent.", "Menace polie."]
      ] },
      en: { title: 'The boss of the block', lines: [
        ["You know why I never raise my voice?", "Voix basse, lente."],
        ["Because the ones who shout are the ones who are scared of being ignored.", "Appuyez « scared »."],
        ["When I talk, the room goes quiet on its own.", "Pause avant « on its own »."],
        ["Respect isn't something you demand. It builds up, day after day.", "Deux phrases, silence entre."],
        ["So sit down, and calmly explain to me where my money went.", "Menace polie."]
      ] } },
    { id: 'p-mono-chimie', type: 'Monologue', diff: 'Challenge',
      fr: { title: 'Le chimiste', lines: [
        ["La chimie, c'est l'étude du changement.", "Ton de professeur, posé."],
        ["Les électrons changent de niveau, les molécules se transforment, les hommes aussi.", "Liste qui accélère."],
        ["Pendant des années, j'ai été la version la plus prudente de moi-même.", "Amertume."],
        ["J'ai fait ce qu'on attendait de moi, et ça ne m'a rien rapporté.", "Chute froide."],
        ["Aujourd'hui, je ne demande plus la permission.", "Lent, chaque mot détaché."]
      ] },
      en: { title: 'The chemist', lines: [
        ["Chemistry is the study of change.", "« Chemistry » : le ch se dit k."],
        ["Electrons change levels, molecules transform, and so do men.", "Liste qui accélère."],
        ["For years, I was the most careful version of myself.", "Amertume."],
        ["I did what was expected of me, and it got me nothing.", "Chute froide."],
        ["Today, I don't ask for permission anymore.", "Lent, chaque mot détaché."]
      ] } },
    { id: 'p-mono-coin', type: 'Monologue', diff: 'Moyen',
      fr: { title: 'Le coin de rue', lines: [
        ["Ce coin de rue, je le connais par cœur.", "Ton nostalgique."],
        ["Ici, on a appris à négocier avant d'apprendre à conduire.", "Petit sourire."],
        ["Certains sont partis, d'autres sont tombés, quelques-uns s'en sont sortis.", "Trois destins, trois tons."],
        ["Moi, j'ai juste compris une chose : personne ne viendra te chercher.", "Pause sur les deux-points."],
        ["Alors tu te lèves, et tu y vas toi-même.", "Énergie finale."]
      ] },
      en: { title: 'The street corner', lines: [
        ["I know this street corner by heart.", "Ton nostalgique."],
        ["Around here, we learned to negotiate before we learned to drive.", "Petit sourire."],
        ["Some left, some fell, a few made it out.", "Trois destins, trois tons."],
        ["Me, I just understood one thing: nobody's coming to get you.", "Pause sur les deux-points."],
        ["So you get up, and you go yourself.", "Énergie finale."]
      ] } },
    { id: 'p-mono-inspecteur', type: 'Monologue', diff: 'Difficile',
      fr: { title: 'L’inspecteur fatigué', lines: [
        ["Vingt-deux ans de service, et je n'ai jamais vu un dossier se fermer tout seul.", "Voix lasse."],
        ["Les témoins oublient, les preuves disparaissent, les chefs changent.", "Trois constats, même rythme."],
        ["Mais la vérité, elle, attend toujours quelque part.", "Ton plus doux."],
        ["Il suffit d'un détail, d'un reçu, d'un appel passé à la mauvaise heure.", "Liste rapide."],
        ["Et ce détail, ce soir, je crois que je viens de le trouver.", "Chute satisfaite."]
      ] },
      en: { title: 'The tired detective', lines: [
        ["Twenty-two years on the job, and I've never seen a case close itself.", "Voix lasse."],
        ["Witnesses forget, evidence disappears, bosses change.", "Trois constats, même rythme."],
        ["But the truth is always waiting somewhere.", "Ton plus doux."],
        ["All it takes is a detail, a receipt, a call made at the wrong time.", "Liste rapide."],
        ["And tonight, I think I've just found that detail.", "Chute satisfaite."]
      ] } },
    { id: 'p-mono-voisin', type: 'Monologue', diff: 'Facile',
      fr: { title: 'Face caméra : le voisin', lines: [
        ["Alors, mon voisin. Comment dire.", "Ton gêné, complice."],
        ["Il a acheté une tondeuse, et depuis, il tond même quand il pleut.", "Chute absurde."],
        ["Dimanche, sept heures du matin. Vroum.", "Imitez le bruit."],
        ["J'ai voulu aller lui parler, mais il m'a offert un café.", "Retournement."],
        ["Donc maintenant, je bois son café, et je supporte sa tondeuse.", "Résignation comique."]
      ] },
      en: { title: 'To camera: the neighbour', lines: [
        ["So, my neighbour. How can I put this.", "Ton gêné, complice."],
        ["He bought a lawnmower, and since then, he mows even when it rains.", "Chute absurde."],
        ["Sunday, seven a.m. Vroom.", "Imitez le bruit."],
        ["I went over to talk to him, but he offered me a coffee.", "Retournement."],
        ["So now I drink his coffee, and I put up with his lawnmower.", "Résignation comique."]
      ] } },
    { id: 'p-mono-papa', type: 'Monologue', diff: 'Moyen',
      fr: { title: 'Le père et la technologie', lines: [
        ["Mon père a découvert les messages vocaux.", "Annonce dramatique."],
        ["Maintenant, il m'envoie des vocaux de sept minutes pour dire « rappelle-moi ».", "Exagération comique."],
        ["Il commence toujours par « Allô ? », comme si j'allais répondre dedans.", "Imitez le père."],
        ["Et il termine par « C'est papa », au cas où j'aurais un doute.", "Chute tendre."],
        ["Honnêtement, je les garde tous. Un jour, ils me manqueront.", "Ton sincère, plus lent."]
      ] },
      en: { title: 'Dad discovers voice notes', lines: [
        ["My dad has discovered voice notes.", "Annonce dramatique."],
        ["Now he sends me seven-minute voice notes just to say « call me back ».", "Exagération comique."],
        ["He always starts with « Hello? », as if I'm going to answer inside it.", "Imitez le père."],
        ["And he ends with « It's Dad », just in case I had any doubt.", "Chute tendre."],
        ["Honestly, I keep all of them. One day, I'll miss them.", "Ton sincère, plus lent."]
      ] } },
    { id: 'p-mono-coach', type: 'Monologue', diff: 'Moyen',
      fr: { title: 'Le discours du coach', lines: [
        ["Regardez-moi. On est menés de deux buts.", "Voix ferme, regard direct."],
        ["Mais je ne vois pas une équipe battue, je vois une équipe pas encore réveillée.", "Opposition « battue » / « réveillée »."],
        ["Quarante-cinq minutes. C'est assez pour écrire une autre histoire.", "Pause après « minutes »."],
        ["On joue simple, on joue ensemble, on ne lâche rien.", "Trois consignes, même rythme."],
        ["Maintenant, sortez, et montrez-leur qui vous êtes.", "Cri final."]
      ] },
      en: { title: 'The coach’s half-time talk', lines: [
        ["Look at me. We're two goals down.", "Voix ferme, regard direct."],
        ["But I don't see a beaten team, I see a team that hasn't woken up yet.", "Opposition « beaten » / « woken up »."],
        ["Forty-five minutes. That's enough to write a different story.", "Pause après « minutes »."],
        ["We keep it simple, we play together, we never give up.", "Trois consignes, même rythme."],
        ["Now get out there and show them who you are.", "Cri final."]
      ] } },
    { id: 'p-mono-diaspora', type: 'Monologue', diff: 'Difficile',
      fr: { title: 'Ni d’ici ni de là-bas', lines: [
        ["En France, on me demande d'où je viens vraiment.", "Ton calme, un peu ironique."],
        ["En Afrique, on m'appelle « le Français » dès que j'ouvre la bouche.", "Même structure, autre lieu."],
        ["Pendant longtemps, j'ai cru que je n'étais chez moi nulle part.", "Voix plus basse."],
        ["Puis j'ai compris que j'avais simplement deux maisons.", "Le ton s'éclaire."],
        ["Et que ma richesse, c'est justement de pouvoir passer de l'une à l'autre.", "Fierté tranquille."]
      ] },
      en: { title: 'Neither here nor there', lines: [
        ["In France, people ask me where I'm really from.", "Ton calme, un peu ironique."],
        ["In Africa, they call me « the French guy » as soon as I open my mouth.", "Même structure, autre lieu."],
        ["For a long time, I thought I didn't belong anywhere.", "Voix plus basse."],
        ["Then I realised I simply had two homes.", "Le ton s'éclaire."],
        ["And my strength is being able to move from one to the other.", "Fierté tranquille."]
      ] } },

    /* ====================== FLOWS (originaux) ====================== */
    { id: 'p-flow-matin', type: 'Flow', diff: 'Facile',
      fr: { title: 'Réveil à 5h', lines: [
        ["Réveil à cinq heures, le ciel est encore gris,", "Débit posé, presque parlé."],
        ["Café, sport, objectifs, j'ai pas le temps pour les soucis.", "Liste qui claque."],
        ["Les autres dorment encore, moi j'avance en silence,", "Voix plus basse."],
        ["Chaque matin, je construis, c'est ça ma différence.", "Pose sur « différence »."]
      ] },
      en: { title: 'Up at five', lines: [
        ["Up at five in the morning, sky still grey outside,", "Débit posé, presque parlé."],
        ["Coffee, workout, goals, no time to run and hide.", "Liste qui claque."],
        ["Everybody's sleeping, I'm moving in the dark,", "Voix plus basse."],
        ["Every single morning, I'm building, that's my mark.", "Pose sur « mark »."]
      ] } },
    { id: 'p-flow-daronne', type: 'Flow', diff: 'Moyen',
      fr: { title: 'Pour la daronne', lines: [
        ["Elle a tout donné, sans jamais rien demander,", "Ton tendre, rythme lent."],
        ["Des nuits de travail pour qu'on puisse étudier.", "Appuyez « étudier »."],
        ["Aujourd'hui j'ai un bureau, une signature, un salaire,", "Liste fière."],
        ["Mais tout ce que je fais, c'est pour lui rendre ce qu'elle a fait.", "Débit rapide puis pose."],
        ["Un jour je lui offrirai la maison au pays,", "Montée d'émotion."],
        ["Et je la verrai sourire, enfin assise, enfin servie.", "Final apaisé."]
      ] },
      en: { title: 'For my mother', lines: [
        ["She gave everything, never asked for a thing,", "Ton tendre, rythme lent."],
        ["Working through the night so we could learn and sing.", "Rime « thing / sing »."],
        ["Now I've got an office, a signature, a pay,", "Liste fière."],
        ["But everything I do is to pay her back some day.", "Débit rapide puis pose."],
        ["One day I'll build her a house back home,", "Montée d'émotion."],
        ["And watch her smile, sitting down, never alone.", "Final apaisé."]
      ] } },
    { id: 'p-flow-trotro', type: 'Flow', diff: 'Difficile',
      fr: { title: 'Trotro freestyle', lines: [
        ["Dans le trotro, ça klaxonne, ça négocie, ça rigole,", "Énergie, débit rapide."],
        ["Le mate crie « Circle ! », moi je compte mes pièces de monnaie.", "Imitez le cri."],
        ["La radio crache de l'afrobeats, le chauffeur bat la mesure,", "Rythme marqué."],
        ["On est serrés comme des sardines mais l'ambiance est sûre.", "Sourire dans la voix."],
        ["Accra la nuit, Accra le jour, la ville ne dort jamais,", "Répétition « Accra »."],
        ["Et moi au milieu, j'apprends à vivre à son rythme, à sa façon.", "Pose finale."]
      ] },
      en: { title: 'Trotro freestyle', lines: [
        ["In the trotro, horns blowing, people bargaining and laughing,", "Énergie, débit rapide."],
        ["The mate shouts « Circle! », I'm counting coins, no use asking.", "Imitez le cri."],
        ["Radio spitting afrobeats, the driver keeps the time,", "Rythme marqué."],
        ["Packed in like sardines, but the vibe is always fine.", "Rime « time / fine »."],
        ["Accra by night, Accra by day, the city never sleeps,", "Répétition « Accra »."],
        ["And me right in the middle, learning how its rhythm beats.", "Pose finale."]
      ] } },
    { id: 'p-flow-ambition', type: 'Flow', diff: 'Moyen',
      fr: { title: 'Ambition', lines: [
        ["Ils disaient « reste à ta place », j'ai pris la mienne,", "Attaque franche."],
        ["J'ai transformé les doutes en carburant, en oxygène.", "Débit rapide."],
        ["Pas de piston, pas de plan B, juste l'effort et la patience,", "Liste sèche."],
        ["Chaque refus m'a appris quelque chose, chaque échec m'a fait avancer.", "Parallèle « refus » / « échec »."],
        ["Je ne cours pas après le buzz, je construis sur la durée,", "Ton posé."],
        ["Le jour où ils me verront, je serai déjà arrivé.", "Pose finale, assurance."]
      ] },
      en: { title: 'Ambition', lines: [
        ["They told me « know your place », so I went and made my own,", "Attaque franche."],
        ["Turned every doubt into fuel, now I'm running on my own.", "Débit rapide."],
        ["No connections, no plan B, just the work and the patience,", "Liste sèche."],
        ["Every no taught me something, every fall became my lesson.", "Parallèle « no » / « fall »."],
        ["I'm not chasing hype, I'm building for the long run,", "Ton posé."],
        ["By the time they notice me, the hard part will be done.", "Pose finale, assurance."]
      ] } },
    { id: 'p-flow-afro', type: 'Flow', diff: 'Facile',
      fr: { title: 'Afro love', lines: [
        ["Elle danse doucement, la musique la porte,", "Débit souple, presque chanté."],
        ["Le monde peut attendre, on a fermé la porte.", "Rime « porte / porte »."],
        ["Un regard, un sourire, pas besoin de discours,", "Ton léger."],
        ["Sous le ciel d'Accra, on danse jusqu'au jour.", "Ralentissez sur « jusqu'au jour »."]
      ] },
      en: { title: 'Afro love', lines: [
        ["She's dancing slowly, the music carries her away,", "Débit souple, presque chanté."],
        ["The world can wait outside, tonight we're here to stay.", "Rime « away / stay »."],
        ["One look, one smile, no need for any words,", "Ton léger."],
        ["Under Accra's sky, we're dancing like the birds.", "Ralentissez sur la fin."]
      ] } },
    { id: 'p-flow-bilan', type: 'Flow', diff: 'Difficile',
      fr: { title: 'Bilan de fin d’année', lines: [
        ["Fin d'année, je fais les comptes, pas que ceux du budget,", "Débit régulier."],
        ["J'ai perdu des gens, j'ai gagné de la paix, j'ai payé mes dettes.", "Trois bilans, même rythme."],
        ["J'ai appris l'anglais dans le bruit et la chaleur,", "Ton fier."],
        ["J'ai compris que la discipline bat toujours le talent sans cœur.", "Appuyez « discipline »."],
        ["L'année prochaine, je vise plus haut, plus loin, plus fort,", "Montée."],
        ["Et si je tombe, je me relève, c'est comme ça que je décolle.", "Final énergique."]
      ] },
      en: { title: 'End of year review', lines: [
        ["End of the year, I'm counting, and not just the budget,", "Débit régulier."],
        ["Lost a few people, found some peace, paid every debt I had to settle.", "Trois bilans, même rythme."],
        ["Learned my English in the noise and in the heat,", "Ton fier."],
        ["Found out discipline beats talent that won't take the heat.", "Appuyez « discipline »."],
        ["Next year I'm aiming higher, further, stronger,", "Montée."],
        ["And if I fall, I'm getting up, I'm staying in it longer.", "Final énergique."]
      ] } },

    /* ====================== CONVERSATIONS (originales) ====================== */
    { id: 'p-conv-salaire', type: 'Conversation', diff: 'Difficile', conv: true,
      fr: { title: 'Négocier son salaire', lines: [
        ['RH', "Nous pouvons vous proposer trente-huit mille euros brut par an.", "Ton neutre."],
        ['Toi', "Merci pour la proposition. Au vu du poste et de mon expérience, je visais plutôt quarante-trois mille.", "Calme, sans s'excuser."],
        ['RH', "C'est au-dessus de notre grille pour ce niveau.", ""],
        ['Toi', "Je comprends. Est-ce qu'une partie pourrait passer en variable, liée à des objectifs clairs ?", "Proposer une alternative."],
        ['RH', "Ça, c'est envisageable. Disons quarante mille fixes, plus un bonus sur objectifs.", ""],
        ['Toi', "Ça me convient, si les objectifs sont écrits dans le contrat.", "Conclure avec une condition."]
      ] },
      en: { title: 'Negotiating your salary', lines: [
        ['HR', "We can offer you thirty-eight thousand euros a year, gross.", "Ton neutre."],
        ['You', "Thank you for the offer. Given the role and my experience, I was aiming for forty-three thousand.", "Calme, sans s'excuser."],
        ['HR', "That's above our pay scale for this level.", ""],
        ['You', "I understand. Could part of it be variable, linked to clear targets?", "Proposer une alternative."],
        ['HR', "That's possible. Let's say forty thousand fixed, plus a bonus on targets.", ""],
        ['You', "That works for me, as long as the targets are written into the contract.", "Conclure avec une condition."]
      ] } },
    { id: 'p-conv-banque', type: 'Conversation', diff: 'Moyen', conv: true,
      fr: { title: 'À la banque', lines: [
        ['Conseillère', "Bonjour, que puis-je faire pour vous ?", ""],
        ['Toi', "Bonjour. Je voudrais ouvrir un compte d'épargne et comprendre les frais.", "Phrase claire, sans hésiter."],
        ['Conseillère', "Il n'y a pas de frais de tenue de compte, mais un retrait anticipé coûte un pour cent.", ""],
        ['Toi', "D'accord. Et quel est le taux d'intérêt annuel ?", "Question précise."],
        ['Conseillère', "Trois et demi pour cent, versés chaque trimestre.", ""],
        ['Toi', "Parfait. Je peux tout faire aujourd'hui avec mon passeport ?", ""]
      ] },
      en: { title: 'At the bank', lines: [
        ['Adviser', "Good morning, how can I help you?", ""],
        ['You', "Good morning. I'd like to open a savings account and understand the fees.", "Phrase claire, sans hésiter."],
        ['Adviser', "There's no account fee, but an early withdrawal costs one percent.", ""],
        ['You', "Okay. And what's the annual interest rate?", "Question précise."],
        ['Adviser', "Three and a half percent, paid every quarter.", ""],
        ['You', "Perfect. Can I do everything today with my passport?", ""]
      ] } },
    { id: 'p-conv-taxi', type: 'Conversation', diff: 'Facile', conv: true,
      fr: { title: 'Le taxi à Accra', lines: [
        ['Chauffeur', "Bonsoir, chef ! On va où ?", "Ton jovial."],
        ['Toi', "À East Legon, s'il vous plaît. C'est combien ?", ""],
        ['Chauffeur', "Avec les embouteillages, quatre-vingts cedis.", ""],
        ['Toi', "Quatre-vingts ? Hier j'ai payé cinquante pour le même trajet.", "Surprise polie."],
        ['Chauffeur', "Bon, soixante, et je mets la clim.", "Concession."],
        ['Toi', "Marché conclu. On y va !", "Ton enjoué."]
      ] },
      en: { title: 'Taxi in Accra', lines: [
        ['Driver', "Good evening, boss! Where are we going?", "Ton jovial."],
        ['You', "East Legon, please. How much?", ""],
        ['Driver', "With the traffic, eighty cedis.", ""],
        ['You', "Eighty? Yesterday I paid fifty for the same ride.", "Surprise polie."],
        ['Driver', "Okay, sixty, and I'll turn on the air conditioning.", "Concession."],
        ['You', "Deal. Let's go!", "Ton enjoué."]
      ] } },
    { id: 'p-conv-waakye', type: 'Conversation', diff: 'Facile', conv: true,
      fr: { title: 'Commander un waakye', lines: [
        ['Vendeuse', "Bonjour mon fils ! Waakye ?", "Ton chaleureux."],
        ['Toi', "Oui, s'il vous plaît. Avec du spaghetti, un œuf et du gari.", "Liste claire."],
        ['Vendeuse', "Tu veux du shito ?", ""],
        ['Toi', "Juste un peu, la dernière fois j'ai pleuré.", "Humour."],
        ['Vendeuse', "Ha ! Tu deviens ghanéen petit à petit.", "Rire."],
        ['Toi', "J'essaie ! C'est combien ?", ""]
      ] },
      en: { title: 'Ordering waakye', lines: [
        ['Seller', "Good morning, my son! Waakye?", "Ton chaleureux."],
        ['You', "Yes, please. With spaghetti, an egg and some gari.", "Liste claire."],
        ['Seller', "You want shito?", ""],
        ['You', "Just a little, last time I cried.", "Humour."],
        ['Seller', "Ha! You're slowly becoming Ghanaian.", "Rire."],
        ['You', "I'm trying! How much is it?", ""]
      ] } },
    { id: 'p-conv-entretien', type: 'Conversation', diff: 'Difficile', conv: true,
      fr: { title: 'Entretien : la question piège', lines: [
        ['Recruteuse', "Quel est votre plus grand défaut ?", "Ton neutre."],
        ['Toi', "J'ai longtemps voulu tout vérifier moi-même, ce qui ralentissait parfois l'équipe.", "Sincère, sans dramatiser."],
        ['Recruteuse', "Et aujourd'hui ?", ""],
        ['Toi', "J'ai mis en place des contrôles par échantillon et je délègue davantage. On gagne deux jours par clôture.", "Chiffre concret."],
        ['Recruteuse', "Intéressant. Vous déléguez à qui ?", ""],
        ['Toi', "Aux assistants paie, avec une check-list claire et un point rapide chaque semaine.", "Réponse structurée."]
      ] },
      en: { title: 'Interview: the trick question', lines: [
        ['Recruiter', "What's your biggest weakness?", "Ton neutre."],
        ['You', "For a long time, I wanted to check everything myself, which sometimes slowed the team down.", "Sincère, sans dramatiser."],
        ['Recruiter', "And now?", ""],
        ['You', "I set up sample-based checks and I delegate more. We save two days on every closing.", "Chiffre concret."],
        ['Recruiter', "Interesting. Who do you delegate to?", ""],
        ['You', "To the payroll assistants, with a clear checklist and a quick catch-up every week.", "Réponse structurée."]
      ] } },
    { id: 'p-conv-foot', type: 'Conversation', diff: 'Facile', conv: true,
      fr: { title: 'Débat foot au maquis', lines: [
        ['Kofi', "Franchement, les Black Stars vont aller loin à la prochaine CAN.", "Enthousiasme."],
        ['Toi', "Avec quelle défense ? Ils prennent un but à chaque match !", "Taquin."],
        ['Kofi', "On a les meilleurs jeunes attaquants du continent.", ""],
        ['Toi', "Les attaquants gagnent des matchs, mais les défenses gagnent des trophées.", "Phrase-clé : pause au milieu."],
        ['Kofi', "Tu parles comme un entraîneur maintenant ?", "Rire."],
        ['Toi', "Non, comme un contrôleur de gestion : je regarde les chiffres.", "Chute comique."]
      ] },
      en: { title: 'Football debate at the chop bar', lines: [
        ['Kofi', "Honestly, the Black Stars are going far at the next AFCON.", "Enthousiasme."],
        ['You', "With what defence? They concede a goal every match!", "Taquin."],
        ['Kofi', "We've got the best young strikers on the continent.", ""],
        ['You', "Strikers win matches, but defences win trophies.", "Phrase-clé : pause au milieu."],
        ['Kofi', "So now you talk like a coach?", "Rire."],
        ['You', "No, like a financial controller: I look at the numbers.", "Chute comique."]
      ] } },
    { id: 'p-conv-proprio', type: 'Conversation', diff: 'Moyen', conv: true,
      fr: { title: 'Le propriétaire', lines: [
        ['Propriétaire', "Je dois augmenter le loyer de vingt pour cent à partir du mois prochain.", "Ton ferme."],
        ['Toi', "Vingt pour cent, c'est beaucoup. Je paie toujours à l'heure depuis un an.", "Rappeler sa valeur."],
        ['Propriétaire', "Tout augmente, l'électricité, l'eau, l'entretien.", ""],
        ['Toi', "Je comprends. Je peux accepter dix pour cent si vous réparez la clim et le chauffe-eau.", "Contre-proposition."],
        ['Propriétaire', "Quinze, et je fais les réparations cette semaine.", ""],
        ['Toi', "D'accord pour quinze, mais par écrit, avec la date des travaux.", "Sécuriser l'accord."]
      ] },
      en: { title: 'The landlord', lines: [
        ['Landlord', "I have to raise the rent by twenty percent from next month.", "Ton ferme."],
        ['You', "Twenty percent is a lot. I've always paid on time for a year.", "Rappeler sa valeur."],
        ['Landlord', "Everything is going up: electricity, water, maintenance.", ""],
        ['You', "I understand. I can accept ten percent if you fix the air conditioning and the water heater.", "Contre-proposition."],
        ['Landlord', "Fifteen, and I'll do the repairs this week.", ""],
        ['You', "Fifteen is fine, but in writing, with the date of the repairs.", "Sécuriser l'accord."]
      ] } },
    { id: 'p-conv-maman', type: 'Conversation', diff: 'Facile', conv: true,
      fr: { title: 'L’appel du dimanche', lines: [
        ['Maman', "Allô ? Tu es vivant ? Ça fait trois jours !", "Ton faussement fâché."],
        ['Toi', "Maman, on s'est appelés mercredi.", "Patience amusée."],
        ['Maman', "Mercredi, c'était il y a longtemps. Tu manges bien ?", ""],
        ['Toi', "Oui, j'ai même appris à faire du kontomire.", "Fierté."],
        ['Maman', "Du quoi ? Tu vas oublier mon mafé là-bas !", "Jalousie comique."],
        ['Toi', "Jamais. Rien ne bat ton mafé, tout le monde le sait.", "Ton tendre."]
      ] },
      en: { title: 'The Sunday call', lines: [
        ['Mum', "Hello? Are you alive? It's been three days!", "Ton faussement fâché."],
        ['You', "Mum, we spoke on Wednesday.", "Patience amusée."],
        ['Mum', "Wednesday was a long time ago. Are you eating well?", ""],
        ['You', "Yes, I even learned how to make kontomire stew.", "Fierté."],
        ['Mum', "Make what? You're going to forget my mafé over there!", "Jalousie comique."],
        ['You', "Never. Nothing beats your mafé, everybody knows it.", "Ton tendre."]
      ] } },

    /* ====================== PRÉSENTATIONS (originales) ====================== */
    { id: 'p-pres-bulletin', type: 'Présentation', diff: 'Moyen',
      fr: { title: 'Expliquer la fiche de paie aux équipes', lines: [
        ["Bonjour à tous. En dix minutes, je vais vous expliquer comment lire votre fiche de paie.", "Ouverture simple et rassurante."],
        ["En haut, vous trouvez votre salaire de base et vos heures supplémentaires.", "Montrez du geste."],
        ["Au milieu, les cotisations : c'est ce qui finance votre retraite et votre santé.", "Phrase-clé, lente."],
        ["En bas, le net à payer : c'est la somme qui arrive sur votre compte.", "Appuyez « net à payer »."],
        ["Si un montant vous semble faux, venez me voir avant le vingt du mois.", "Consigne claire."]
      ] },
      en: { title: 'Explaining the payslip to the teams', lines: [
        ["Good morning everyone. In ten minutes, I'll explain how to read your payslip.", "Ouverture simple et rassurante."],
        ["At the top, you'll find your basic salary and your overtime.", "Montrez du geste."],
        ["In the middle, the deductions: they fund your pension and your health cover.", "Phrase-clé, lente."],
        ["At the bottom, the net pay: that's the amount that lands in your account.", "Appuyez « net pay »."],
        ["If an amount looks wrong, come and see me before the twentieth of the month.", "Consigne claire."]
      ] } },
    { id: 'p-pres-securite', type: 'Présentation', diff: 'Facile',
      fr: { title: 'Briefing sécurité à la ferme', lines: [
        ["Bonjour à tous, avant de commencer, trois règles de sécurité.", "Voix forte, posée."],
        ["Un : casque et bottes obligatoires sur toutes les parcelles.", "Numérotez nettement."],
        ["Deux : personne ne conduit un tracteur sans autorisation.", ""],
        ["Trois : en cas de blessure, même petite, on prévient le chef d'équipe tout de suite.", "Appuyez « tout de suite »."],
        ["Merci, et bonne journée à tous.", "Sourire."]
      ] },
      en: { title: 'Farm safety briefing', lines: [
        ["Good morning everyone, before we start, three safety rules.", "Voix forte, posée."],
        ["One: helmets and boots are mandatory on every plot.", "Numérotez nettement."],
        ["Two: nobody drives a tractor without authorisation.", ""],
        ["Three: if anyone gets hurt, even slightly, tell the team leader straight away.", "Appuyez « straight away »."],
        ["Thank you, and have a good day.", "Sourire."]
      ] } },
    { id: 'p-pres-budget', type: 'Présentation', diff: 'Difficile',
      fr: { title: 'Présenter le budget de l’année prochaine', lines: [
        ["L'an prochain, nous proposons une masse salariale en hausse de six pour cent.", "Chiffre-clé détaché."],
        ["Cette hausse s'explique par deux facteurs : l'inflation et l'ouverture d'un nouveau site.", "Annonce la structure."],
        ["L'inflation représente quatre points, le nouveau site deux points.", "Chiffres bien articulés."],
        ["En contrepartie, nous réduirons les heures supplémentaires de quinze pour cent grâce au recrutement saisonnier anticipé.", "Phrase longue : respirez après « contrepartie »."],
        ["Je vous propose de valider ce budget, avec un point d'étape à fin juin.", "Demande claire."]
      ] },
      en: { title: 'Presenting next year’s budget', lines: [
        ["Next year, we're proposing a six percent increase in payroll.", "Chiffre-clé détaché."],
        ["This increase is driven by two factors: inflation and the opening of a new site.", "Annonce la structure."],
        ["Inflation accounts for four points, the new site for two points.", "Chiffres bien articulés."],
        ["In return, we'll cut overtime by fifteen percent thanks to earlier seasonal hiring.", "Respirez après « In return »."],
        ["I suggest we approve this budget, with a review at the end of June.", "Demande claire."]
      ] } },
    { id: 'p-pres-onboarding', type: 'Présentation', diff: 'Facile',
      fr: { title: 'Accueillir un nouveau collègue', lines: [
        ["Bienvenue dans l'équipe ! Je suis ravi que tu nous rejoignes.", "Chaleureux."],
        ["Cette semaine, tu vas surtout observer et poser des questions.", "Rassurant."],
        ["Il n'y a pas de question bête, seulement des erreurs qu'on évite en demandant.", "Phrase-clé."],
        ["Vendredi, on fera un point ensemble pour voir comment tu te sens.", ""],
        ["Allez, je te présente tout le monde.", "Énergie."]
      ] },
      en: { title: 'Welcoming a new colleague', lines: [
        ["Welcome to the team! I'm really glad you're joining us.", "Chaleureux."],
        ["This week, you'll mostly be observing and asking questions.", "Rassurant."],
        ["There's no such thing as a stupid question, only mistakes you avoid by asking.", "Phrase-clé."],
        ["On Friday, we'll catch up to see how you're feeling.", ""],
        ["Come on, let me introduce you to everyone.", "Énergie."]
      ] } },
    { id: 'p-pres-pitch', type: 'Présentation', diff: 'Moyen',
      fr: { title: 'Pitch : une appli pour parler mieux', lines: [
        ["Avez-vous déjà perdu vos mots devant un public ?", "Question d'accroche, regard vers la salle."],
        ["Huit personnes sur dix redoutent la prise de parole.", "Chiffre marquant."],
        ["Anitché, c'est une salle de sport pour la voix, dans votre poche.", "Phrase signature."],
        ["Cinq minutes par jour : on répète, on s'enregistre, on progresse.", "Rythme ternaire."],
        ["Essayez une semaine, et écoutez la différence.", "Appel à l'action."]
      ] },
      en: { title: 'Pitch: an app to speak better', lines: [
        ["Have you ever lost your words in front of an audience?", "Question d'accroche."],
        ["Eight out of ten people dread public speaking.", "Chiffre marquant."],
        ["Anitché is a gym for your voice, in your pocket.", "Phrase signature."],
        ["Five minutes a day: you repeat, you record yourself, you improve.", "Rythme ternaire."],
        ["Try it for a week, and hear the difference.", "Appel à l'action."]
      ] } },
    { id: 'p-pres-retex', type: 'Présentation', diff: 'Difficile',
      fr: { title: 'Retour d’expérience après une erreur de paie', lines: [
        ["Le mois dernier, quarante salariés ont reçu une prime en double.", "Faits d'abord, ton neutre."],
        ["La cause : un fichier importé deux fois, sans contrôle de doublons.", "Pause sur les deux-points."],
        ["Nous avons récupéré la totalité des montants en deux semaines, sans conflit.", "Résultat rassurant."],
        ["Désormais, chaque import est vérifié par une deuxième personne.", "Mesure concrète."],
        ["Une erreur n'est grave que si on ne change rien après.", "Morale, lente."]
      ] },
      en: { title: 'Lessons learned after a payroll error', lines: [
        ["Last month, forty employees received a bonus twice.", "Faits d'abord, ton neutre."],
        ["The cause: a file imported twice, with no duplicate check.", "Pause sur les deux-points."],
        ["We recovered all the amounts within two weeks, without any conflict.", "Résultat rassurant."],
        ["From now on, every import is checked by a second person.", "Mesure concrète."],
        ["A mistake is only serious if nothing changes afterwards.", "Morale, lente."]
      ] } },

    /* ====================== RÉCITS (originaux) ====================== */
    { id: 'p-recit-arrivee', type: 'Récit', diff: 'Facile',
      fr: { title: 'Premier jour à Accra', lines: [
        ["Quand la porte de l'avion s'ouvre, la chaleur te saute au visage.", "Présent de narration, immersif."],
        ["Dehors, tout le monde parle fort, sourit, te tend la main.", "Liste vivante."],
        ["Un chauffeur crie mon nom avec un accent que je n'avais jamais entendu.", "Imitez légèrement."],
        ["Sur la route, je regarde les panneaux, les marchés, les couleurs.", "Ralentissez."],
        ["Et je me dis : ça y est, une nouvelle vie commence.", "Pause avant la chute."]
      ] },
      en: { title: 'First day in Accra', lines: [
        ["When the plane door opens, the heat hits you in the face.", "Présent de narration, immersif."],
        ["Outside, everyone speaks loudly, smiles, holds out a hand.", "Liste vivante."],
        ["A driver shouts my name with an accent I'd never heard before.", "Imitez légèrement."],
        ["On the road, I watch the signs, the markets, the colours.", "Ralentissez."],
        ["And I think: this is it, a new life is starting.", "Pause avant la chute."]
      ] } },
    { id: 'p-recit-panne', type: 'Récit', diff: 'Moyen',
      fr: { title: 'La coupure de courant', lines: [
        ["Il est vingt-deux heures, la paie part demain matin.", "Installez la tension."],
        ["Et soudain, plus rien. Coupure de courant dans tout le quartier.", "Silence avant « plus rien »."],
        ["Mon ordinateur a vingt pour cent de batterie, mon téléphone à peine plus.", "Débit plus rapide."],
        ["Je pars au seul café ouvert avec un générateur, mon fichier sous le bras.", "Action."],
        ["À une heure du matin, la paie est validée. Personne n'a jamais su.", "Fierté discrète."]
      ] },
      en: { title: 'The power cut', lines: [
        ["It's ten p.m., and payroll goes out tomorrow morning.", "Installez la tension."],
        ["And suddenly, nothing. A power cut across the whole neighbourhood.", "Silence avant « nothing »."],
        ["My laptop has twenty percent battery, my phone barely more.", "Débit plus rapide."],
        ["I head to the only café open, with a generator, my file under my arm.", "Action."],
        ["At one in the morning, payroll is approved. Nobody ever knew.", "Fierté discrète."]
      ] } },
    { id: 'p-recit-ecole', type: 'Récit', diff: 'Moyen',
      fr: { title: 'Le prof qui a cru en moi', lines: [
        ["Au collège, j'étais plutôt du genre à faire rire la classe.", "Ton léger."],
        ["Un jour, mon prof de maths me garde après le cours.", "Changement de ton."],
        ["Il me dit : « Tu fais le clown parce que tu as peur d'essayer. »", "Imitez une voix calme."],
        ["Ça m'a vexé. Puis ça m'a réveillé.", "Deux phrases courtes."],
        ["Dix ans plus tard, je passe mes journées dans les chiffres. Merci, monsieur.", "Chute émue."]
      ] },
      en: { title: 'The teacher who believed in me', lines: [
        ["In secondary school, I was more the type to make the class laugh.", "Ton léger."],
        ["One day, my maths teacher keeps me back after class.", "Changement de ton."],
        ["He says: « You play the clown because you're scared of trying. »", "Imitez une voix calme."],
        ["It annoyed me. Then it woke me up.", "Deux phrases courtes."],
        ["Ten years later, I spend my days working with numbers. Thank you, sir.", "Chute émue."]
      ] } },
    { id: 'p-recit-mariage', type: 'Récit', diff: 'Facile',
      fr: { title: 'Le mariage du cousin', lines: [
        ["Le mariage devait commencer à quatorze heures.", "Ton de conteur."],
        ["À quinze heures, le marié cherchait encore ses chaussures.", "Chute comique."],
        ["À seize heures, la tante a pris le micro sans qu'on lui demande.", "Suspense."],
        ["Elle a parlé quarante minutes, dont trente sur elle-même.", "Rire contenu."],
        ["Et pourtant, c'était le plus beau mariage de l'année.", "Ton tendre."]
      ] },
      en: { title: 'My cousin’s wedding', lines: [
        ["The wedding was supposed to start at two p.m.", "Ton de conteur."],
        ["At three, the groom was still looking for his shoes.", "Chute comique."],
        ["At four, our auntie grabbed the microphone without being asked.", "Suspense."],
        ["She spoke for forty minutes, thirty of them about herself.", "Rire contenu."],
        ["And yet, it was the most beautiful wedding of the year.", "Ton tendre."]
      ] } },
    { id: 'p-recit-match', type: 'Récit', diff: 'Moyen',
      fr: { title: 'Le match au city stade', lines: [
        ["Tous les samedis, c'était le même rituel au city stade.", "Nostalgie."],
        ["Cinq contre cinq, le perdant sort, le gagnant reste.", "Règle énoncée nettement."],
        ["Ce jour-là, on était menés trois à zéro par les grands.", "Tension."],
        ["On a remonté, but après but, jusqu'à quatre à trois.", "Montée d'énergie."],
        ["On en parle encore aujourd'hui, à chaque repas de famille.", "Sourire final."]
      ] },
      en: { title: 'The game at the local pitch', lines: [
        ["Every Saturday, it was the same ritual at the local pitch.", "Nostalgie."],
        ["Five-a-side, the losers go off, the winners stay on.", "Règle énoncée nettement."],
        ["That day, the older kids were beating us three-nil.", "Tension."],
        ["We came back, goal after goal, all the way to four-three.", "Montée d'énergie."],
        ["We still talk about it today, at every family dinner.", "Sourire final."]
      ] } },
    { id: 'p-recit-anglais', type: 'Récit', diff: 'Difficile',
      fr: { title: 'Ma première réunion en anglais', lines: [
        ["Ma première réunion entièrement en anglais, je m'en souviens encore.", "Ton posé."],
        ["J'avais préparé chaque phrase, mais personne n'a suivi mon script.", "Ironie."],
        ["Quelqu'un m'a posé une question, et ma tête s'est vidée.", "Ralentissez."],
        ["Alors j'ai respiré, j'ai dit « let me think about it for a second », et j'ai répondu simplement.", "Pause avant la citation."],
        ["Ce jour-là, j'ai compris que parler, ce n'est pas être parfait, c'est être clair.", "Morale."]
      ] },
      en: { title: 'My first meeting in English', lines: [
        ["My first meeting entirely in English, I still remember it.", "Ton posé."],
        ["I'd prepared every sentence, but nobody followed my script.", "Ironie."],
        ["Someone asked me a question, and my mind went blank.", "Ralentissez."],
        ["So I took a breath, said « let me think about it for a second », and answered simply.", "Pause avant la citation."],
        ["That day, I understood that speaking isn't about being perfect, it's about being clear.", "Morale."]
      ] } }
  ],

  /* ====================== DÉBATS ====================== */
  debates: [
    { cat: 'Société', diff: 'Moyen', fr: "Les réseaux sociaux rendent les jeunes plus seuls qu'avant.", en: "Social media makes young people lonelier than before.",
      pro: "Comparaison permanente, relations superficielles, temps d'écran qui remplace les vraies rencontres.", con: "Ils connectent les communautés éloignées, la diaspora, et ceux qui se sentent isolés localement." },
    { cat: 'Travail', diff: 'Facile', fr: "Il vaut mieux un métier passionnant mal payé qu'un métier ennuyeux bien payé.", en: "A passionate job with low pay is better than a boring job with high pay.",
      pro: "Motivation, santé mentale, progression naturelle quand on aime ce qu'on fait.", con: "La sécurité financière permet de financer ses passions à côté et de protéger sa famille." },
    { cat: 'Finances', diff: 'Moyen', fr: "Acheter sa maison est toujours mieux que louer.", en: "Buying a home is always better than renting.",
      pro: "On se constitue un patrimoine, les mensualités remplacent un loyer perdu.", con: "Frais élevés, mobilité réduite, et l'argent placé ailleurs peut rapporter davantage." },
    { cat: 'Finances', diff: 'Difficile', fr: "Les cryptomonnaies sont l'avenir de l'argent.", en: "Cryptocurrencies are the future of money.",
      pro: "Transferts rapides et peu chers, utile dans les pays où la monnaie locale perd de la valeur.", con: "Volatilité extrême, arnaques, consommation d'énergie et absence de protection des épargnants." },
    { cat: 'Société', diff: 'Difficile', fr: "Les transferts d'argent de la diaspora freinent l'autonomie économique des familles au pays.", en: "Money sent home by the diaspora holds back families' economic independence.",
      pro: "Dépendance, moins d'incitation à créer des revenus locaux, pression sur ceux qui sont partis.", con: "Ces transferts financent l'école, la santé, les petites entreprises : un levier de développement." },
    { cat: 'Éducation', diff: 'Facile', fr: "L'école devrait enseigner la gestion de l'argent dès le collège.", en: "Schools should teach money management from the age of eleven.",
      pro: "Éviter le surendettement, comprendre l'épargne et le crédit avant les premières décisions.", con: "C'est le rôle des familles, et le programme est déjà surchargé." },
    { cat: 'Éducation', diff: 'Moyen', fr: "Les diplômes comptent de moins en moins face aux compétences réelles.", en: "Degrees matter less and less compared with real skills.",
      pro: "Formations en ligne, portfolios, recrutements sur tests pratiques.", con: "Le diplôme reste un filtre simple et rassurant pour les employeurs, surtout dans les grandes entreprises." },
    { cat: 'Technologie', diff: 'Difficile', fr: "L'intelligence artificielle devrait pouvoir remplacer les recruteurs.", en: "Artificial intelligence should be allowed to replace recruiters.",
      pro: "Moins de biais personnels, tri plus rapide, critères identiques pour tous.", con: "Les algorithmes reproduisent les biais des données et ne savent pas juger le potentiel humain." },
    { cat: 'Culture & Musique', diff: 'Facile', fr: "Les afrobeats sont devenus la musique la plus influente du monde.", en: "Afrobeats has become the most influential music in the world.",
      pro: "Classements internationaux, collaborations avec les plus grandes stars, stades remplis.", con: "Le rap, la pop et le reggaeton restent plus écoutés ; l'influence se mesure sur la durée." },
    { cat: 'Culture & Musique', diff: 'Moyen', fr: "Un bon rappeur doit écrire lui-même ses textes.", en: "A good rapper must write their own lyrics.",
      pro: "Authenticité, crédibilité, le rap est né comme une parole personnelle.", con: "La musique est un travail d'équipe ; la performance et l'interprétation comptent autant." },
    { cat: 'Culture & Musique', diff: 'Facile', fr: "Les séries d'aujourd'hui sont meilleures que les films de cinéma.", en: "Today's TV series are better than cinema films.",
      pro: "Le temps de développer les personnages, les intrigues complexes, les meilleurs scénaristes.", con: "Le cinéma reste un art plus exigeant, plus condensé, et une expérience collective unique." },
    { cat: 'Carrière', diff: 'Moyen', fr: "Il faut changer d'entreprise tous les trois ans pour progresser.", en: "You need to change companies every three years to move up.",
      pro: "Hausse de salaire plus rapide, nouvelles compétences, réseau élargi.", con: "La fidélité construit la confiance et l'accès aux postes à responsabilité en interne." },
    { cat: 'Carrière', diff: 'Difficile', fr: "Travailler à l'étranger devrait être une étape obligatoire pour tout jeune diplômé.", en: "Working abroad should be a compulsory step for every young graduate.",
      pro: "Ouverture d'esprit, langues, autonomie, capacité d'adaptation.", con: "Tout le monde n'a pas les moyens ni la situation familiale pour partir ; l'obligation serait injuste." },
    { cat: 'Société', diff: 'Challenge', fr: "Le football fait plus pour l'unité d'un pays que la politique.", en: "Football does more for a country's unity than politics.",
      pro: "Les victoires rassemblent toutes les classes et toutes les régions, au-delà des partis.", con: "L'unité du foot est éphémère ; seules les institutions construisent la cohésion durable." },
    { cat: 'Stratégie', diff: 'Challenge', fr: "Dans une négociation, celui qui donne le premier chiffre est désavantagé.", en: "In a negotiation, whoever names the first number is at a disadvantage.",
      pro: "Il révèle ses attentes et peut être trop bas ou trop haut sans le savoir.", con: "Le premier chiffre crée un ancrage : il oriente toute la discussion en sa faveur." }
  ],

  /* ====================== INTERVIEWS ====================== */
  interviews: [
    { cat: "Entretien d'embauche", diff: 'Facile', structure: "Une qualité → Un exemple concret → Ce que ça apporte à l'équipe.",
      fr: { q: "Citez trois qualités que vos collègues vous reconnaissent.", fu: ["Laquelle de ces qualités peut devenir un défaut ?", "Donnez-moi un exemple précis pour la deuxième.", "Et un collègue qui ne vous apprécie pas, que dirait-il ?"] },
      en: { q: "Name three qualities your colleagues would recognise in you.", fu: ["Which of these qualities can turn into a weakness?", "Give me a specific example of the second one.", "And what would a colleague who doesn't like you say?"] } },
    { cat: "Entretien d'embauche", diff: 'Moyen', structure: "Le contexte → Votre priorité → Comment vous avez tenu le délai.",
      fr: { q: "Racontez une fois où vous avez dû livrer un travail important avec un délai très court.", fu: ["Qu'avez-vous sacrifié pour tenir le délai ?", "Avez-vous demandé de l'aide ?", "Le referiez-vous de la même manière ?"] },
      en: { q: "Tell me about a time you had to deliver important work on a very tight deadline.", fu: ["What did you sacrifice to meet the deadline?", "Did you ask for help?", "Would you do it the same way again?"] } },
    { cat: "Entretien d'embauche", diff: 'Difficile', structure: "Reconnaître le désaccord → Expliquer votre position avec des faits → Montrer comment vous avez avancé.",
      fr: { q: "Parlez-moi d'un désaccord avec votre manager. Comment l'avez-vous géré ?", fu: ["Qui avait raison au final ?", "Comment s'est passée la relation ensuite ?", "Que feriez-vous si votre manager prenait une décision que vous jugez mauvaise ?"] },
      en: { q: "Tell me about a disagreement with your manager. How did you handle it?", fu: ["Who was right in the end?", "How was the relationship afterwards?", "What would you do if your manager made a decision you thought was wrong?"] } },
    { cat: "Pitch & Média", diff: 'Moyen', structure: "Le constat → Votre point de vue → Une proposition concrète.",
      fr: { q: "Un journaliste vous demande ce que la diaspora peut apporter à l'Afrique de l'Ouest. Que répondez-vous ?", fu: ["N'est-ce pas un discours un peu idéaliste ?", "Que faites-vous personnellement ?", "Quel est le principal obstacle aujourd'hui ?"] },
      en: { q: "A journalist asks what the diaspora can bring to West Africa. What do you say?", fu: ["Isn't that a bit idealistic?", "What are you doing personally?", "What is the main obstacle today?"] } },
    { cat: "Pitch & Média", diff: 'Facile', structure: "L'artiste ou le morceau → Ce qu'il vous fait ressentir → Pourquoi l'écouter.",
      fr: { q: "Dans une émission de radio, on vous demande de présenter l'artiste que vous écoutez le plus en ce moment.", fu: ["Quel morceau faut-il écouter en premier ?", "Qu'est-ce qui le distingue des autres ?", "Vous l'écoutiez déjà il y a cinq ans ?"] },
      en: { q: "On a radio show, you're asked to present the artist you're listening to most right now.", fu: ["Which track should people listen to first?", "What makes them different from the others?", "Were you already listening to them five years ago?"] } },
    { cat: "Hot Seat (Déstabilisant)", diff: 'Challenge', structure: "Garder son calme → Reconnaître le point juste → Recentrer sur les faits.",
      fr: { q: "Votre équipe a fait une erreur de paie qui a touché quarante personnes. Pourquoi devrait-on encore vous faire confiance ?", fu: ["Qui est responsable, selon vous ?", "Combien cette erreur a-t-elle coûté ?", "Qu'est-ce qui garantit que ça ne se reproduira pas ?"] },
      en: { q: "Your team made a payroll error that affected forty people. Why should we still trust you?", fu: ["Who is responsible, in your view?", "How much did this error cost?", "What guarantees it won't happen again?"] } },
    { cat: "Hot Seat (Déstabilisant)", diff: 'Difficile', structure: "Accepter la question → Donner un argument concret → Retourner positivement.",
      fr: { q: "Vous êtes jeune. Pourquoi un directeur financier écouterait-il vos recommandations ?", fu: ["Avez-vous déjà fait changer une décision ?", "Que faites-vous quand on ne vous écoute pas ?", "Comment gagnez-vous en crédibilité ?"] },
      en: { q: "You're young. Why would a finance director listen to your recommendations?", fu: ["Have you ever changed a decision?", "What do you do when people don't listen to you?", "How do you build credibility?"] } },
    { cat: "Entrepreneur & Projets", diff: 'Moyen', structure: "Votre objectif → Les étapes → La première action concrète.",
      fr: { q: "Où vous voyez-vous dans cinq ans, concrètement ?", fu: ["Qu'est-ce qui pourrait vous faire changer de plan ?", "Quelle compétence vous manque aujourd'hui ?", "Restez-vous en Afrique ou rentrez-vous en France ?"] },
      en: { q: "Where do you see yourself in five years, concretely?", fu: ["What could make you change your plan?", "Which skill are you missing today?", "Will you stay in Africa or go back to France?"] } },
    { cat: "Entrepreneur & Projets", diff: 'Difficile', structure: "L'idée → Le marché → Le premier client.",
      fr: { q: "Si vous lanciez une entreprise au Ghana demain, laquelle serait-ce ?", fu: ["Qui serait votre premier client ?", "Combien faudrait-il pour démarrer ?", "Quel est le plus grand risque ?"] },
      en: { q: "If you started a business in Ghana tomorrow, what would it be?", fu: ["Who would be your first customer?", "How much would you need to get started?", "What's the biggest risk?"] } },
    { cat: "Entrepreneur & Projets", diff: 'Facile', structure: "Votre méthode → Un outil → Un résultat.",
      fr: { q: "Comment organisez-vous une semaine de travail chargée ?", fu: ["Quel outil ne pourriez-vous pas abandonner ?", "Que faites-vous quand tout devient urgent ?", "Comment gardez-vous du temps pour vous ?"] },
      en: { q: "How do you organise a busy working week?", fu: ["Which tool could you never give up?", "What do you do when everything becomes urgent?", "How do you keep time for yourself?"] } }
  ],

  /* ====================== ZERO FILLER ====================== */
  zero: [
    { cat: 'Culture', hint: "Contexte → moment clé → pourquoi il vous a marqué.",
      fr: "Racontez le meilleur concert ou la meilleure soirée de votre vie.", en: "Tell the story of the best concert or night out of your life." },
    { cat: 'Culture', hint: "Personnage → ce qu'il veut → pourquoi on l'aime malgré tout.",
      fr: "Présentez le personnage de série que vous trouvez le plus fascinant.", en: "Present the TV series character you find the most fascinating." },
    { cat: 'Quotidien', hint: "Présent de narration, phrases courtes.",
      fr: "Décrivez un trajet en trotro ou en transports en commun comme une scène de film.", en: "Describe a ride on a trotro or public transport as if it were a film scene." },
    { cat: 'Professionnel', hint: "Étape par étape : D'abord… Ensuite… Enfin…",
      fr: "Expliquez comment se déroule la clôture de la paie chaque mois.", en: "Explain how the monthly payroll closing works." },
    { cat: 'Professionnel', hint: "Un exemple chiffré vaut mieux qu'une définition.",
      fr: "Expliquez à un stagiaire ce qu'est un écart entre le budget et le réel.", en: "Explain to an intern what a variance between budget and actual is." },
    { cat: 'Réflexion', hint: "Deux avantages, un inconvénient, une conclusion.",
      fr: "Défendez l'idée qu'il faut quitter sa zone de confort au moins une fois par an.", en: "Defend the idea that you should leave your comfort zone at least once a year." },
    { cat: 'Storytelling', hint: "Avant → déclic → après.",
      fr: "Racontez un moment où vous avez changé d'avis sur quelque chose d'important.", en: "Tell the story of a time you changed your mind about something important." },
    { cat: 'Culture', hint: "Ingrédients → étapes → le secret.",
      fr: "Expliquez la recette du mafé ou du thiéboudienne comme dans une émission de cuisine.", en: "Explain how to make mafé or thieboudienne as if you were on a cooking show." },
    { cat: 'Valeurs', hint: "Une valeur, une histoire, une leçon.",
      fr: "Quelle valeur vos parents vous ont-ils transmise, et comment la vivez-vous aujourd'hui ?", en: "Which value did your parents pass on to you, and how do you live it today?" },
    { cat: 'Finances', hint: "Trois erreurs, une solution chacune.",
      fr: "Présentez trois erreurs d'argent que font souvent les jeunes actifs.", en: "Present three money mistakes young professionals often make." },
    { cat: 'Développement', hint: "Annoncez la règle, puis illustrez.",
      fr: "Expliquez votre règle personnelle pour rester discipliné.", en: "Explain your personal rule for staying disciplined." },
    { cat: 'Pédagogie', hint: "Une image simple dès la première phrase.",
      fr: "Expliquez ce qu'est l'inflation à un enfant de dix ans.", en: "Explain what inflation is to a ten-year-old." },
    { cat: 'Storytelling', hint: "Lieu, personnage, problème, chute.",
      fr: "Racontez l'histoire la plus drôle qui vous soit arrivée au travail.", en: "Tell the funniest story that has happened to you at work." },
    { cat: 'Réflexion', hint: "Pour, contre, votre avis.",
      fr: "Faut-il tout partager sur les réseaux sociaux ? Donnez votre avis.", en: "Should you share everything on social media? Give your opinion." },
    { cat: 'Objectifs', hint: "Objectif → obstacle → plan.",
      fr: "Présentez le plus grand défi que vous voulez relever l'an prochain.", en: "Present the biggest challenge you want to take on next year." }
  ]
};
