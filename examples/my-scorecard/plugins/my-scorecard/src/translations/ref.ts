import { createTranslationRef } from '@backstage/core-plugin-api/alpha';

export const myScorecardMessages = {
  page: {
    title: 'Scorecards',
  },
  sidebar: {
    myScorecard: 'My Scorecard',
  },
  table: {
    name: 'Name',
    description: 'Description',
    location: 'Location',
    thresholds: 'Thresholds',
    plugins: 'Plugins',
    actions: 'Actions',
    allCards: 'All cards ({{count}})',
    create: 'Create',
    searchPlaceholder: 'Search',
    noData: 'No scorecards found',
    noDataDescription: 'Create your first scorecard to get started.',
  },
  create: {
    title: 'Create Scorecard',
    name: 'Name',
    namePlaceholder: 'Enter scorecard name',
    description: 'Description',
    descriptionPlaceholder: 'Enter a description',
    location: 'Location',
    thresholds: 'Thresholds',
    thresholdsPlaceholder: 'e.g. Low, Medium, High',
    plugin: 'Plugin',
    pluginPlaceholder: 'e.g. GitHub',
    submit: 'Create',
    cancel: 'Cancel',
  },
  dialog: {
    confirmDelete: 'Delete Scorecard',
    confirmDeleteBody: 'Are you sure you want to delete "{{name}}"? This action cannot be undone.',
  },
  common: {
    cancel: 'Cancel',
    delete: 'Delete',
    readMore: 'Read more',
  },
  permission: {
    title: 'Permission required',
    description: 'To view scorecards, contact your administrator to get the required permissions.',
  },
};

export const myScorecardTranslationRef = createTranslationRef({
  id: 'plugin.my-scorecard',
  messages: myScorecardMessages,
});
