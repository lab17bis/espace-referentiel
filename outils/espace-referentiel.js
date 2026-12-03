window.SPEC_REFERENTIEL = (function () {
  // Espace « référentiel » : recenser des éléments (démarches en ligne, applications, textes de référence…), qui en est
  // responsable, et quand ils doivent être révisés. Une seule table de fiches : la déclaration par formulaire y arrive
  // à l'état « Déclarée », la validation la publie dans le catalogue, la date de révision la signale quand elle est dépassée.
  // Les responsables et les structures sont ceux de l'annuaire du document.
  var W = 'https://lab17bis.github.io/';
  var graine = 31; function hasard() { graine = (graine * 16807) % 2147483647; return graine / 2147483647; }
  function pioche(t) { return t[Math.floor(hasard() * t.length)]; }
  var J = 86400, auj = Math.floor(Date.now() / 86400000) * J;
  var DF = { dateFormat: 'DD/MM/YYYY' }, DTF = { dateFormat: 'DD/MM/YYYY', timeFormat: 'HH:mm' };
  var TYPES = ['Démarche en ligne', 'Application', 'Texte de référence', 'Formulaire', 'Autre'];
  var STATUTS = ['Déclarée', 'Validée', 'Retirée'];
  var TYPES_STRUCTURE = ['Direction', 'Service', 'Bureau', 'Établissement', 'Autre'];
  var structures = [{ Nom: 'Direction des services', Sigle: 'DS', Type: 'Direction' }, { Nom: 'Service des ressources humaines', Sigle: 'SRH', Type: 'Service', Parent: 1 },
    { Nom: 'Service des examens', Sigle: 'SEC', Type: 'Service', Parent: 1 }, { Nom: 'Bureau des affaires juridiques', Sigle: 'BAJ', Type: 'Bureau', Parent: 1 },
    { Nom: 'Service du numérique', Sigle: 'SN', Type: 'Service', Parent: 1 }];
  var P = [['Camille Exemple', 'Cheffe de bureau', 4], ['Dominique Exemple', 'Gestionnaire', 2], ['Alex Exemple', 'Chef de service', 3], ['Sacha Exemple', 'Chargée de mission', 5], ['Lou Exemple', 'Juriste', 4], ['Noa Exemple', 'Administrateur des démarches', 5]];
  var personnes = P.map(function (p) { return { Nom: p[0], Fonction: p[1], Structure: p[2], Email: p[0].toLowerCase().replace(/\s+/g, '.') + '@exemple.fr' }; });
  var E = [
    ['Inscription aux concours internes', 'Démarche en ligne', 3, 3], ['Demande de mutation', 'Démarche en ligne', 2, 2], ['Demande d\'autorisation d\'absence', 'Démarche en ligne', 2, 2],
    ['Déclaration d\'un accident de service', 'Formulaire', 2, 2], ['Réservation des salles', 'Application', 6, 5], ['Annuaire interne', 'Application', 4, 5],
    ['Circulaire relative aux congés', 'Texte de référence', 5, 4], ['Note sur le télétravail', 'Texte de référence', 1, 2], ['Règlement intérieur', 'Texte de référence', 5, 4],
    ['Charte informatique', 'Texte de référence', 4, 5], ['Demande de matériel informatique', 'Démarche en ligne', 6, 5], ['Signalement d\'incident numérique', 'Formulaire', 6, 5],
    ['Inscription aux formations', 'Démarche en ligne', 2, 2], ['Enquête de satisfaction des usagers', 'Formulaire', 4, 1], ['Procédure de recrutement des contractuels', 'Texte de référence', 2, 2],
    ['Gestion des examens', 'Application', 3, 3]
  ];
  var fiches = E.map(function (e, i) {
    var revise = auj - Math.floor(hasard() * 500) * J, per = pioche([6, 12, 12, 24]);
    var st = i < 13 ? 'Validée' : (i < 15 ? 'Déclarée' : 'Retirée');
    var dp = pioche(['Dominique Exemple', 'Sacha Exemple', 'Agent du service']);
    return { Titre: e[0], Type: e[1], Resume: 'Fiche d\'exemple : ' + e[0].toLowerCase() + '.', Description: '', Lien: 'https://www.exemple.fr/' + (i + 1),
      Responsable: st === 'Déclarée' ? 0 : e[2], Structure: e[3], Statut: st, Declaree_par: dp,
      Courriel_declarant: dp === 'Agent du service' ? 'agent.service@exemple.fr' : dp.toLowerCase().replace(/\s+/g, '.') + '@exemple.fr', Declaree_le: revise - 30 * J, Revisee_le: st === 'Déclarée' ? null : revise, Periodicite: per };
  });
  var q = function (id, col, type, libelle, aff, o) { return Object.assign({ id: id, genre: 'question', colonne: col, type: type, libelle: libelle, aide: '', obligatoire: false, affichage: aff }, o || {}); };
  var PAGE = { marque: 'République\nfrançaise', titre: 'Nom du service', sousTitre: '', boutons: [], pied: { accessibilite: 'non conforme' } };
  var declaration = { version: 1, titre: 'Déclarer un élément', introduction: 'Vous créez ou modifiez une démarche, une application ou un texte de référence ? Déclarez-le ici : il sera vérifié puis ajouté au référentiel.',
    page: PAGE, envoi: { bouton: 'Déclarer', titreConfirmation: 'Déclaration enregistrée', messageConfirmation: 'Merci ! Elle sera vérifiée avant d\'apparaître dans le référentiel.', autreReponse: true },
    mentionObligatoire: 'asterisque', mentionsDonnees: 'Vos coordonnées servent uniquement à vous recontacter au sujet de cette déclaration.',
    etapes: [{ id: 'e1', titre: 'L\'élément', description: '', condition: null, elements: [
      q('q1', 'Titre', 'Text', 'Nom de l\'élément', 'court', { obligatoire: true }),
      q('q2', 'Type', 'Choice', 'Type', 'radio', { obligatoire: true, choix: TYPES }),
      q('q3', 'Resume', 'Text', 'En une phrase, à quoi sert-il ?', 'long', { obligatoire: true }),
      q('q4', 'Lien', 'Text', 'Adresse (si l\'élément est en ligne)', 'lien'),
      q('q5', 'Structure', 'Ref:Structures', 'Structure responsable', 'liste')] },
    { id: 'e2', titre: 'Vous', description: '', condition: null, elements: [
      q('q6', 'Declaree_par', 'Text', 'Votre nom', 'court', { obligatoire: true }),
      q('q7', 'Courriel_declarant', 'Text', 'Votre adresse électronique', 'courriel', { obligatoire: true })] }] };
  var catalogue = { version: 1, page: { marque: 'République\nfrançaise', titre: 'Nom du service', sousTitre: 'Référentiel', boutons: [], pied: { accessibilite: 'non conforme' } },
    titre: 'Référentiel', introduction: 'Les démarches, applications et textes de référence du service, avec leur responsable et leur date de révision.',
    elements: { singulier: 'élément', pluriel: 'éléments', feminin: false },
    colonnes: { titre: 'Titre', resume: 'Resume', description: 'Description', lien: 'Lien', date: 'Revisee_le', publie: 'Publiee' },
    sections: { colonne: 'Type', ordre: TYPES, libelleTout: 'Tout' },
    filtres: [{ colonne: 'Structure', libelle: 'Structure' }, { colonne: 'Revision_en_retard', libelle: 'Révision dépassée' }],
    tris: [{ mode: 'alpha', libelle: 'Ordre alphabétique' }],
    etiquettes: [{ colonne: 'Type', fond: '#000091', texte: '#FFFFFF' }],
    carte: { details: ['Responsable', 'Structure'] },
    fiche: { lienRetour: 'Retour au référentiel', infos: [{ colonne: 'Responsable', libelle: 'Responsable' }, { colonne: 'Structure', libelle: 'Structure' }, { colonne: 'Prochaine_revision', libelle: 'Prochaine révision' }],
      blocs: [{ colonne: 'Description', titre: 'Présentation', format: 'texte' }] } };
  var graphique = { version: 1, page: { marque: 'République\nfrançaise', titre: 'État du référentiel', sousTitre: '', boutons: [], pied: { accessibilite: 'non conforme' } },
    tableaux: [{ id: 'etat', titre: 'Éléments, validations et révisions', introduction: 'Ce qui est recensé, ce qui reste à valider, ce qui doit être révisé.', moisDebut: 1,
      filtres: [{ id: 'f1', colonne: 'Type', libelle: 'Type', libelleTous: 'Tous les types' }],
      blocs: [
        { type: 'indicateur', titre: 'Éléments validés', table: 'Fiches', largeur: 4, mesures: [{ fonction: 'nombre' }], filtres: [{ colonne: 'Statut', operateur: 'parmi', valeur: ['Validée'] }], libelleValeur: 'dans le référentiel' },
        { type: 'indicateur', titre: 'À valider', table: 'Fiches', largeur: 4, mesures: [{ fonction: 'nombre' }], filtres: [{ colonne: 'Statut', operateur: 'parmi', valeur: ['Déclarée'] }], libelleValeur: 'déclarations reçues', seuils: { sens: 'baisse', alerte: 1, critique: 5 } },
        { type: 'indicateur', titre: 'Révisions dépassées', table: 'Fiches', largeur: 4, mesures: [{ fonction: 'nombre' }], filtres: [{ colonne: 'Revision_en_retard', operateur: 'vrai' }], libelleValeur: 'éléments à réviser', seuils: { sens: 'baisse', alerte: 1, critique: 4 } },
        { type: 'graphique', forme: 'barres-h', titre: 'Éléments par structure', table: 'Fiches', largeur: 6, axe: { colonne: 'Structure_nom' }, series: { colonne: 'Type' }, empile: 'oui', mesures: [{ fonction: 'nombre' }] },
        { type: 'graphique', forme: 'anneau', titre: 'Statut', table: 'Fiches', largeur: 6, axe: { colonne: 'Statut', tri: 'choix' }, mesures: [{ fonction: 'nombre' }] },
        { type: 'tableau', mode: 'liste', titre: 'Prochaines révisions', table: 'Fiches', largeur: 12, colonnesListe: ['Prochaine_revision', 'Titre', 'Type', 'Responsable_nom', 'Structure_nom'],
          filtres: [{ colonne: 'Statut', operateur: 'parmi', valeur: ['Validée'] }, { colonne: 'Prochaine_revision', operateur: 'rempli' }], triListe: 'Prochaine_revision', ordreListe: 'asc', limite: 10 }
      ] }] };
  return { nom: 'espace-referentiel – démonstration (données fictives)', tables: {
      Structures: { colonnes: [{ id: 'Nom' }, { id: 'Sigle' }, { id: 'Type', type: 'Choice', choices: TYPES_STRUCTURE }, { id: 'Parent', type: 'Ref:Structures', label: 'Rattachée à', affiche: 'Nom' },
        { id: 'Elements', type: 'Int', label: 'Éléments recensés', formula: 'len(Fiches.lookupRecords(Structure=$id, Statut="Validée"))' }], lignes: structures },
      Personnes: { colonnes: [{ id: 'Nom', label: 'Nom et prénom' }, { id: 'Email', label: 'Adresse électronique' }, { id: 'Structure', type: 'Ref:Structures', label: 'Structure de rattachement', affiche: 'Nom' }, { id: 'Fonction' },
        { id: 'Responsable_de', type: 'Int', label: 'Éléments dont elle est responsable', formula: 'len(Fiches.lookupRecords(Responsable=$id))' },
        { id: 'Config_annuaire' }], lignes: personnes },
      Fiches: { colonnes: [{ id: 'Titre' }, { id: 'Type', type: 'Choice', choices: TYPES }, { id: 'Resume', label: 'En bref' }, { id: 'Description', label: 'Présentation' }, { id: 'Lien' },
        { id: 'Responsable', type: 'Ref:Personnes', affiche: 'Nom' }, { id: 'Structure', type: 'Ref:Structures', affiche: 'Nom' },
        { id: 'Statut', type: 'Choice', choices: STATUTS, formula: '"Déclarée"', trigger: true },
        { id: 'Declaree_par', label: 'Déclarée par' }, { id: 'Courriel_declarant', label: 'Adresse du déclarant' },
        { id: 'Declaree_le', type: 'DateTime:Europe/Paris', label: 'Déclarée le', formula: 'NOW()', trigger: true, options: DTF },
        { id: 'Revisee_le', type: 'Date', label: 'Dernière révision', options: DF },
        { id: 'Periodicite', type: 'Int', label: 'Révision tous les (mois)', formula: '12', trigger: true },
        { id: 'Prochaine_revision', type: 'Date', label: 'Prochaine révision', options: DF,
          formula: 'if not $Revisee_le or not $Periodicite:\n  return None\nreturn DATEADD($Revisee_le, months=$Periodicite)' },
        { id: 'Revision_en_retard', type: 'Bool', label: 'Révision dépassée', formula: '$Statut == "Validée" and bool($Prochaine_revision) and $Prochaine_revision < TODAY()' },
        { id: 'Publiee', type: 'Bool', label: 'Publiée', formula: '$Statut == "Validée"' },
        { id: 'Responsable_nom', label: 'Responsable (nom)', formula: '$Responsable.Nom' }, { id: 'Structure_nom', label: 'Structure (nom)', formula: '$Structure.Nom' },
        { id: 'Declarant_fiche', type: 'Ref:Personnes', label: 'Déclarant (fiche)', affiche: 'Nom',
          formula: 'e = ($Courriel_declarant or "").strip().lower()\nif not e:\n  return None\nfor p in Personnes.all:\n  if (p.Email or "").strip().lower() == e:\n    return p\nreturn None' },
        { id: 'Config_catalogue' }, { id: 'Config_questionnaire' }, { id: 'Config_graphique' }], lignes: fiches }
    },
    reglages: [{ table: 'Fiches', colonne: 'Config_catalogue', valeur: catalogue }, { table: 'Fiches', colonne: 'Config_questionnaire', valeur: declaration }, { table: 'Fiches', colonne: 'Config_graphique', valeur: graphique }],
    pages: [
      { nom: 'Référentiel', sections: [{ table: 'Fiches', type: 'custom', titre: 'Référentiel', url: W + 'grist-catalogue/v1/index.html' }] },
      { nom: 'Éditeur du référentiel', indent: 1, sections: [{ table: 'Fiches', type: 'custom', titre: 'Éditeur du widget', url: W + 'grist-catalogue/v1/editeur.html' }] },
      { nom: 'Toutes les fiches', table: 'Fiches', sections: [{ table: 'Fiches', type: 'single', titre: 'Fiche', lien: { depuis: 'principale' } }] },
      { nom: 'Formulaire de déclaration', indent: 1, sections: [{ table: 'Fiches', type: 'custom', titre: 'Éditeur du widget', url: W + 'grist-questionnaire/v1/editeur.html' }] },
      { nom: 'État du référentiel', sections: [{ table: 'Fiches', type: 'custom', titre: 'État du référentiel', url: W + 'grist-graphique/v1/index.html' }] },
      { nom: 'Éditeur des indicateurs', indent: 1, sections: [{ table: 'Fiches', type: 'custom', titre: 'Éditeur du widget', url: W + 'grist-graphique/v1/editeur.html' }] },
      { nom: 'Responsables', sections: [{ table: 'Personnes', type: 'custom', titre: 'Annuaire', url: W + 'grist-annuaire/v1/' }] },
      { nom: 'Structures', indent: 1, table: 'Structures' }
    ] };
})();
'ok';
