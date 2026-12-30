#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/c24950d3fe889a37993f3651df7f2c03c5c46db38116a301300d4c735b4fcbe7/contract';
import endContract from '../../snapshots/c24950d3fe889a37993f3651df7f2c03c5c46db38116a301300d4c735b4fcbe7/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Group',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('createdByUserId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('description', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'GroupMembership',
        columns: [
          col('groupId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('joinedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('leftAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('role', 'text', {
            notNull: true,
            default: lit('MEMBER'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('userId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'GroupMembership_role_check_50a44636',
            sql`"role" IN ('OWNER', 'ADMIN', 'MEMBER')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'GroupRiotAccount',
        columns: [
          col('groupId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('joinedAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('leftAt', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('riotAccountId', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'RiotAccount',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('gameName', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('ownerUserId', 'uuid', { codecRef: { codecId: 'pg/uuid@1' } }),
          col('platform', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('puuid', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('regionalRoute', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('tagLine', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'uuid', { notNull: true, codecRef: { codecId: 'pg/uuid@1' } }),
          col('name', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'GroupMembership',
        constraint: 'GroupMembership_groupId_userId_joinedAt_key',
        columns: ['groupId', 'userId', 'joinedAt'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'GroupRiotAccount',
        constraint: 'GroupRiotAccount_groupId_riotAccountId_joinedAt_key',
        columns: ['groupId', 'riotAccountId', 'joinedAt'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'RiotAccount',
        constraint: 'RiotAccount_puuid_key',
        columns: ['puuid'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_email_key',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Group',
        index: 'Group_createdByUserId_idx_93e8a540',
        columns: ['createdByUserId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'GroupMembership',
        index: 'GroupMembership_groupId_idx_e2fb5578',
        columns: ['groupId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'GroupMembership',
        index: 'GroupMembership_groupId_leftAt_idx_59dd42e3',
        columns: ['groupId', 'leftAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'GroupMembership',
        index: 'GroupMembership_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'GroupMembership',
        index: 'GroupMembership_userId_leftAt_idx_28bf66cd',
        columns: ['userId', 'leftAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'GroupRiotAccount',
        index: 'GroupRiotAccount_groupId_idx_e2fb5578',
        columns: ['groupId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'GroupRiotAccount',
        index: 'GroupRiotAccount_riotAccountId_idx_be5244e2',
        columns: ['riotAccountId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'GroupRiotAccount',
        index: 'GroupRiotAccount_riotAccountId_leftAt_idx_fd9b687d',
        columns: ['riotAccountId', 'leftAt'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'RiotAccount',
        index: 'RiotAccount_ownerUserId_idx_f93ae154',
        columns: ['ownerUserId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'RiotAccount',
        index: 'RiotAccount_platform_idx_b8f7b2d3',
        columns: ['platform'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Group',
        foreignKey: {
          name: 'Group_createdByUserId_fkey',
          columns: ['createdByUserId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'GroupMembership',
        foreignKey: {
          name: 'GroupMembership_groupId_fkey',
          columns: ['groupId'],
          references: { schema: 'public', table: 'Group', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'GroupMembership',
        foreignKey: {
          name: 'GroupMembership_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'GroupRiotAccount',
        foreignKey: {
          name: 'GroupRiotAccount_groupId_fkey',
          columns: ['groupId'],
          references: { schema: 'public', table: 'Group', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'GroupRiotAccount',
        foreignKey: {
          name: 'GroupRiotAccount_riotAccountId_fkey',
          columns: ['riotAccountId'],
          references: { schema: 'public', table: 'RiotAccount', columns: ['id'] },
          onDelete: 'restrict',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'RiotAccount',
        foreignKey: {
          name: 'RiotAccount_ownerUserId_fkey',
          columns: ['ownerUserId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
          onDelete: 'setNull',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
