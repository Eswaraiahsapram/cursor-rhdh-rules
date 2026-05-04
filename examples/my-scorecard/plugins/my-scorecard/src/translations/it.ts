import { createTranslationMessages } from '@backstage/core-plugin-api/alpha';
import { myScorecardTranslationRef } from './ref';

const myScorecardTranslationIt = createTranslationMessages({
  ref: myScorecardTranslationRef,
  messages: {
    'page.title': 'Scorecards',
    'sidebar.myScorecard': 'La mia Scorecard',
    'table.name': 'Nome',
    'table.description': 'Descrizione',
    'table.location': 'Posizione',
    'table.thresholds': 'Soglie',
    'table.plugins': 'Plugin',
    'table.actions': 'Azioni',
    'table.allCards': 'Tutte le schede ({{count}})',
    'table.create': 'Crea',
    'table.searchPlaceholder': 'Cerca',
    'table.noData': 'Nessuna scorecard trovata',
    'table.noDataDescription': 'Crea la tua prima scorecard per iniziare.',
    'create.title': 'Crea Scorecard',
    'create.name': 'Nome',
    'create.namePlaceholder': 'Inserisci il nome della scorecard',
    'create.description': 'Descrizione',
    'create.descriptionPlaceholder': 'Inserisci una descrizione',
    'create.location': 'Posizione',
    'create.thresholds': 'Soglie',
    'create.thresholdsPlaceholder': 'es. Basso, Medio, Alto',
    'create.plugin': 'Plugin',
    'create.pluginPlaceholder': 'es. GitHub',
    'create.submit': 'Crea',
    'create.cancel': 'Annulla',
    'dialog.confirmDelete': 'Elimina Scorecard',
    'dialog.confirmDeleteBody': 'Sei sicuro di voler eliminare "{{name}}"? Questa azione non può essere annullata.',
    'common.cancel': 'Annulla',
    'common.delete': 'Elimina',
    'common.readMore': 'Scopri di più',
    'permission.title': 'Autorizzazione richiesta',
    'permission.description': 'Per visualizzare le scorecard, contatta il tuo amministratore per ottenere le autorizzazioni necessarie.',
  },
});

export default myScorecardTranslationIt;
