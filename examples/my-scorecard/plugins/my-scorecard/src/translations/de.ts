import { createTranslationMessages } from '@backstage/core-plugin-api/alpha';
import { myScorecardTranslationRef } from './ref';

const myScorecardTranslationDe = createTranslationMessages({
  ref: myScorecardTranslationRef,
  messages: {
    'page.title': 'Scorecards',
    'sidebar.myScorecard': 'Meine Scorecard',
    'table.name': 'Name',
    'table.description': 'Beschreibung',
    'table.location': 'Standort',
    'table.thresholds': 'Schwellenwerte',
    'table.plugins': 'Plugins',
    'table.actions': 'Aktionen',
    'table.allCards': 'Alle Karten ({{count}})',
    'table.create': 'Erstellen',
    'table.searchPlaceholder': 'Suche',
    'table.noData': 'Keine Scorecards gefunden',
    'table.noDataDescription': 'Erstellen Sie Ihre erste Scorecard, um loszulegen.',
    'create.title': 'Scorecard erstellen',
    'create.name': 'Name',
    'create.namePlaceholder': 'Scorecard-Name eingeben',
    'create.description': 'Beschreibung',
    'create.descriptionPlaceholder': 'Beschreibung eingeben',
    'create.location': 'Standort',
    'create.thresholds': 'Schwellenwerte',
    'create.thresholdsPlaceholder': 'z.B. Niedrig, Mittel, Hoch',
    'create.plugin': 'Plugin',
    'create.pluginPlaceholder': 'z.B. GitHub',
    'create.submit': 'Erstellen',
    'create.cancel': 'Abbrechen',
    'dialog.confirmDelete': 'Scorecard löschen',
    'dialog.confirmDeleteBody': 'Sind Sie sicher, dass Sie "{{name}}" löschen möchten? Diese Aktion kann nicht rückgängig gemacht werden.',
    'common.cancel': 'Abbrechen',
    'common.delete': 'Löschen',
    'common.readMore': 'Mehr lesen',
    'permission.title': 'Berechtigung erforderlich',
    'permission.description': 'Um Scorecards anzuzeigen, wenden Sie sich an Ihren Administrator, um die erforderlichen Berechtigungen zu erhalten.',
  },
});

export default myScorecardTranslationDe;
