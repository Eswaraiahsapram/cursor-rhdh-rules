import { createTranslationMessages } from '@backstage/core-plugin-api/alpha';
import { myScorecardTranslationRef } from './ref';

const myScorecardTranslationEs = createTranslationMessages({
  ref: myScorecardTranslationRef,
  messages: {
    'page.title': 'Scorecards',
    'sidebar.myScorecard': 'Mi Scorecard',
    'table.name': 'Nombre',
    'table.description': 'Descripción',
    'table.location': 'Ubicación',
    'table.thresholds': 'Umbrales',
    'table.plugins': 'Plugins',
    'table.actions': 'Acciones',
    'table.allCards': 'Todas las tarjetas ({{count}})',
    'table.create': 'Crear',
    'table.searchPlaceholder': 'Buscar',
    'table.noData': 'No se encontraron scorecards',
    'table.noDataDescription': 'Cree su primera scorecard para comenzar.',
    'create.title': 'Crear Scorecard',
    'create.name': 'Nombre',
    'create.namePlaceholder': 'Ingrese el nombre de la scorecard',
    'create.description': 'Descripción',
    'create.descriptionPlaceholder': 'Ingrese una descripción',
    'create.location': 'Ubicación',
    'create.thresholds': 'Umbrales',
    'create.thresholdsPlaceholder': 'p.ej. Bajo, Medio, Alto',
    'create.plugin': 'Plugin',
    'create.pluginPlaceholder': 'p.ej. GitHub',
    'create.submit': 'Crear',
    'create.cancel': 'Cancelar',
    'dialog.confirmDelete': 'Eliminar Scorecard',
    'dialog.confirmDeleteBody': '¿Está seguro de que desea eliminar "{{name}}"? Esta acción no se puede deshacer.',
    'common.cancel': 'Cancelar',
    'common.delete': 'Eliminar',
    'common.readMore': 'Leer más',
    'permission.title': 'Permiso requerido',
    'permission.description': 'Para ver las scorecards, comuníquese con su administrador para obtener los permisos necesarios.',
  },
});

export default myScorecardTranslationEs;
