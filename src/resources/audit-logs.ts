import type { QueryParams } from '../http-client';
import type { PaginationOptions } from '../types';
import type { App } from './apps';
import { BaseResource } from './base';
import type { User } from './users';

/**
 * The type of actor that caused an audit log.
 */
export type AuditLogActorType = 'system' | 'user';

/**
 * A record of an action in an organization.
 */
export interface AuditLog {
  id: string;
  organizationId: string;
  type: string;
  actorType: AuditLogActorType | null;
  appId: string | null;
  objectId: string | null;
  userId: string | null;
  data: Record<string, unknown> | null;
  country: string | null;
  ipAddress: string | null;
  userAgent: string | null;
  sessionId: string | null;
  tokenId: string | null;
  jobTokenId: string | null;
  /**
   * The app of `appId`. Only present if the app was included.
   */
  app?: Pick<App, 'id' | 'name'> | null;
  /**
   * The user of `userId`. Only present if the user was included.
   */
  user?: Pick<User, 'id' | 'email' | 'name' | 'image'> | null;
  createdAt: string;
}

/**
 * The number of audit logs that match the filters, counted up to 10,000.
 */
export interface AuditLogCount {
  /**
   * The number of matching audit logs, at most 10,000.
   */
  total: number;
  /**
   * Whether more audit logs match than `total` says.
   */
  hasMore: boolean;
}

export interface AuditLogFilterOptions {
  actorType?: AuditLogActorType;
  appId?: string;
  /**
   * A day in the format `YYYY-MM-DD`.
   */
  createdSince?: string;
  /**
   * A day in the format `YYYY-MM-DD`.
   */
  createdUntil?: string;
  /**
   * The ID of the object that an audit log is about.
   */
  objectId?: string;
  /**
   * Filter audit logs by one or more types.
   */
  type?: string | string[];
  userId?: string;
  /**
   * The ID of a user, or a part of the email or the name of a member.
   */
  userQuery?: string;
}

export interface ListAuditLogsOptions extends AuditLogFilterOptions, PaginationOptions {
  organizationId: string;
  /**
   * Whether to include the app of each audit log.
   *
   * @default false
   */
  includeApp?: boolean;
  /**
   * Whether to include the user of each audit log.
   *
   * @default false
   */
  includeUser?: boolean;
}

export interface CountAuditLogsOptions extends AuditLogFilterOptions {
  organizationId: string;
}

export interface ExportAuditLogsOptions extends AuditLogFilterOptions {
  organizationId: string;
}

export class AuditLogsResource extends BaseResource {
  /**
   * Get audit logs, newest first. The API refuses an offset above 10,000. Use
   * `export` to get every log.
   */
  public async list(options: ListAuditLogsOptions): Promise<AuditLog[]> {
    const relations: string[] = [];
    if (options.includeApp) {
      relations.push('app');
    }
    if (options.includeUser) {
      relations.push('user');
    }
    return this.http.request<AuditLog[]>({
      method: 'GET',
      path: `/v1/organizations/${options.organizationId}/audit-logs`,
      query: {
        ...createAuditLogFilterQuery(options),
        relations: relations.length > 0 ? relations.join(',') : undefined,
        limit: options.limit,
        offset: options.offset,
      },
    });
  }

  /**
   * Count audit logs.
   */
  public async count(options: CountAuditLogsOptions): Promise<AuditLogCount> {
    return this.http.request<AuditLogCount>({
      method: 'GET',
      path: `/v1/organizations/${options.organizationId}/audit-logs/count`,
      query: createAuditLogFilterQuery(options),
    });
  }

  /**
   * Export audit logs as a CSV file stream.
   */
  public async export(options: ExportAuditLogsOptions): Promise<ReadableStream<Uint8Array>> {
    return this.http.requestStream({
      method: 'GET',
      path: `/v1/organizations/${options.organizationId}/audit-logs/export`,
      query: createAuditLogFilterQuery(options),
    });
  }
}

function createAuditLogFilterQuery(filters: AuditLogFilterOptions): QueryParams {
  return {
    actorType: filters.actorType,
    appId: filters.appId,
    createdSince: filters.createdSince,
    createdUntil: filters.createdUntil,
    objectId: filters.objectId,
    type: Array.isArray(filters.type) ? filters.type.join(',') : filters.type,
    userId: filters.userId,
    userQuery: filters.userQuery,
  };
}
