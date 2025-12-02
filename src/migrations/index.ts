import * as migration_20251202_011554_init from './20251202_011554_init';
import * as migration_20251202_011830_add_name_in_user from './20251202_011830_add_name_in_user';
import * as migration_20251202_011851_add_age_in_user from './20251202_011851_add_age_in_user';
import * as migration_20251202_012241_add_store_table from './20251202_012241_add_store_table';

export const migrations = [
  {
    up: migration_20251202_011554_init.up,
    down: migration_20251202_011554_init.down,
    name: '20251202_011554_init',
  },
  {
    up: migration_20251202_011830_add_name_in_user.up,
    down: migration_20251202_011830_add_name_in_user.down,
    name: '20251202_011830_add_name_in_user',
  },
  {
    up: migration_20251202_011851_add_age_in_user.up,
    down: migration_20251202_011851_add_age_in_user.down,
    name: '20251202_011851_add_age_in_user',
  },
  {
    up: migration_20251202_012241_add_store_table.up,
    down: migration_20251202_012241_add_store_table.down,
    name: '20251202_012241_add_store_table'
  },
];
