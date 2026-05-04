import { createTranslationMessages } from '@backstage/core-plugin-api/alpha';
import { myScorecardTranslationRef } from './ref';

const myScorecardTranslationJa = createTranslationMessages({
  ref: myScorecardTranslationRef,
  messages: {
    'page.title': 'スコアカード',
    'sidebar.myScorecard': 'マイスコアカード',
    'table.name': '名前',
    'table.description': '説明',
    'table.location': 'ロケーション',
    'table.thresholds': 'しきい値',
    'table.plugins': 'プラグイン',
    'table.actions': 'アクション',
    'table.allCards': 'すべてのカード ({{count}})',
    'table.create': '作成',
    'table.searchPlaceholder': '検索',
    'table.noData': 'スコアカードが見つかりません',
    'table.noDataDescription': '最初のスコアカードを作成して始めましょう。',
    'create.title': 'スコアカードを作成',
    'create.name': '名前',
    'create.namePlaceholder': 'スコアカード名を入力',
    'create.description': '説明',
    'create.descriptionPlaceholder': '説明を入力',
    'create.location': 'ロケーション',
    'create.thresholds': 'しきい値',
    'create.thresholdsPlaceholder': '例: 低、中、高',
    'create.plugin': 'プラグイン',
    'create.pluginPlaceholder': '例: GitHub',
    'create.submit': '作成',
    'create.cancel': 'キャンセル',
    'dialog.confirmDelete': 'スコアカードを削除',
    'dialog.confirmDeleteBody': '"{{name}}"を削除してもよろしいですか？この操作は元に戻せません。',
    'common.cancel': 'キャンセル',
    'common.delete': '削除',
    'common.readMore': '詳細を見る',
    'permission.title': '権限が必要です',
    'permission.description': 'スコアカードを表示するには、管理者に連絡して必要な権限を取得してください。',
  },
});

export default myScorecardTranslationJa;
