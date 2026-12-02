/**
 * Utility to dynamically generate a clean study sheet text file with AEEMCI and UPGC styling metadata
 * and trigger a client-side download.
 */
export function downloadLibraryDocument(title: string, author: string, category: string, level: string, year: string) {
  const categoryLabel = 
    category === 'eco' ? 'Sciences Économiques' : 
    category === 'droit' ? 'Droit & Jurisprudence Civile' : 
    category === 'philo' ? 'Philosophie & Éthique' : 
    category === 'is' ? 'Études Islamiques' : 
    'Général / Culture';

  const content = `========================================================================
             ASSOCIATION DES ELEVES ET ETUDIANTS MUSULMANS
                        EN COTE D'IVOIRE (AEEMCI)
            UNIVERSITE PELEFORO GON COULIBALY (UPGC) • KORHOGO
========================================================================
                     FICHE DE REVISION ACADEMIQUE
------------------------------------------------------------------------
TITRE : ${title.toUpperCase()}
AUTEUR / ENSEIGNANT : ${author}
NIVEAU / PROGRAMME : ${level} (${year})
DISCIPLINE : ${categoryLabel.toUpperCase()}
Délivré par: Commission Académique AEEMCI - UPGC Korhogo
========================================================================

           "Rechercher le savoir est un devoir pour tout croyant."

------------------------------------------------------------------------
I. RECOMMANDATIONS METHODOLOGIQUES ET ETHIQUES D'ETUDE :
------------------------------------------------------------------------
1. Pureté d'intention : Abordez vos cours avec une quête authentique d'excellence.
2. Rigueur et constance : Révisez régulièrement, pas seulement la veille des examens.
3. Solidarité : Partagez vos fiches et soutenez vos camarades de promotion dans le besoin.
4. Auto-évaluation : Utilisez les quiz interactifs AEEMCI pour valider vos acquis.

------------------------------------------------------------------------
II. RESUME SYNTHETIQUE DU COURS :
------------------------------------------------------------------------
Cette ressource, validée par nos comités de lecture, aborde les principes 
fondamentaux requis pour exceller dans le module de ${categoryLabel}.

[Points Clés] :
- Assimilation approfondie des définitions de base présentées en cours magistral.
- Schémas analytiques et application des théorèmes clés liés à l'année académique.
- Éthique appliquée de la discipline dans le contexte contemporain ivoirien.

------------------------------------------------------------------------
III. QUESTIONNAIRE D'AUTO-EVALUATION :
------------------------------------------------------------------------
Q1. Quelles sont les hypothèses de base formulées par l'enseignant pour introduire cette thématique ?
Q2. Justifiez la pertinence sociale ou scientifique des théorèmes étudiés dans ce module.
Q3. Pouvez-vous faire une synthèse claire des trois chapitres principaux de ce cours ?

------------------------------------------------------------------------
                     Savoir collectif • Partage • Réussite
               © Bibliothèque AEEMCI UPGC Korhogo - Tous Droits Réservés
========================================================================`;

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  // Clean title for file name
  const sanitizedTitle = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // remove accents
    .replace(/[^a-z0-9]+/g, '_') // replace spaces/specials with underscore
    .substring(0, 40);

  const link = document.createElement('a');
  link.href = url;
  link.download = `AEEMCI_UPGC_${sanitizedTitle}_${level}.txt`;
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
