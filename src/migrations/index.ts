import * as migration_20251027_095016 from './20251027_095016';
import * as migration_20261215_095849_client_feedback from './20261215_095849_client_feedback';

export const migrations = [
  {
    up: migration_20251027_095016.up,
    down: migration_20251027_095016.down,
    name: '20251027_095016',
  },
  {
    up: migration_20261215_095849_client_feedback.up,
    down: migration_20261215_095849_client_feedback.down,
    name: '20261215_095849_client_feedback'
  },
];
