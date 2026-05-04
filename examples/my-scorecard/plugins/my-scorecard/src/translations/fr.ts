import { createTranslationMessages } from '@backstage/core-plugin-api/alpha';
import { myScorecardTranslationRef } from './ref';

const myScorecardTranslationFr = createTranslationMessages({
  ref: myScorecardTranslationRef,
  messages: {
    'page.title': 'Scorecards',
    'sidebar.myScorecard': 'Mon Scorecard',
    'table.name': 'Nom',
    'table.description': 'Description',
    'table.location': 'Emplacement',
    'table.thresholds': 'Seuils',
    'table.plugins': 'Plugins',
    'table.actions': 'Actions',
    'table.allCards': 'Toutes les cartes ({{count}})',
    'table.create': 'Créer',
    'table.searchPlaceholder': 'Rechercher',
    'table.noData': 'Aucun scorecard trouvé',
    'table.noDataDescription': 'Créez votre premier scorecard pour commencer.',
    'create.title': 'Créer un Scorecard',
    'create.name': 'Nom',
    'create.namePlaceholder': 'Entrez le nom du scorecard',
    'create.description': 'Description',
    'create.descriptionPlaceholder': 'Entrez une description',
    'create.location': 'Emplacement',
    'create.thresholds': 'Seuils',
    'create.thresholdsPlaceholder': 'ex. Bas, Moyen, Élevé',
    'create.plugin': 'Plugin',
    'create.pluginPlaceholder': 'ex. GitHub',
    'create.submit': 'Créer',
    'create.cancel': 'Annuler',
    'dialog.confirmDelete': 'Supprimer le Scorecard',
    'dialog.confirmDeleteBody': 'Êtes-vous sûr de vouloir supprimer "{{name}}" ? Cette action est irréversible.',
    'common.cancel': 'Annuler',
    'common.delete': 'Supprimer',
    'common.readMore': 'En savoir plus',
    'permission.title': 'Autorisation requise',
    'permission.description': 'Pour afficher les scorecards, contactez votre administrateur pour obtenir les autorisations nécessaires.',
  },
});

export default myScorecardTranslationFr;
