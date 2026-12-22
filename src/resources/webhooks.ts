import type { HttpClient } from '../http-client';
import type { PaginationOptions } from '../types';
import { BaseResource } from './base';
import type { AppWebhookDelivery } from './webhook-deliveries';
import { WebhookDeliveriesResource } from './webhook-deliveries';

/**
 * An event that can trigger a webhook.
 */
export type AppWebhookEvent =
  | '*'
  | 'app_build.created'
  | 'app_deployment.created'
  | 'job.created'
  | 'job.finished';

/**
 * The payload format of a webhook.
 */
export type AppWebhookFormat = 'discord' | 'raw' | 'slack' | 'teams';

/**
 * A webhook that notifies an external service about app events.
 */
export interface AppWebhook {
  id: string;
  appId: string;
  name: string;
  url: string;
  events: AppWebhookEvent[];
  format: AppWebhookFormat;
  /**
   * The date the webhook was disabled, or `null` if it is enabled.
   */
  disabledAt: string | null;
  consecutiveFailureCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ListWebhooksOptions extends PaginationOptions {
  appId: string;
  query?: string;
}

export interface GetWebhookOptions {
  appId: string;
  webhookId: string;
}

export interface CreateWebhookOptions {
  appId: string;
  name: string;
  url: string;
  events: AppWebhookEvent[];
  format?: AppWebhookFormat;
  signingSecret?: string;
}

export interface UpdateWebhookOptions {
  appId: string;
  webhookId: string;
  name?: string;
  url?: string;
  events?: AppWebhookEvent[];
  signingSecret?: string | null;
}

export interface DeleteWebhookOptions {
  appId: string;
  webhookId: string;
}

export interface EnableWebhookOptions {
  appId: string;
  webhookId: string;
}

export interface DisableWebhookOptions {
  appId: string;
  webhookId: string;
}

export interface TestWebhookOptions {
  appId: string;
  webhookId: string;
}

export class WebhooksResource extends BaseResource {
  /**
   * Access webhook deliveries.
   */
  public readonly deliveries: WebhookDeliveriesResource;

  constructor(http: HttpClient) {
    super(http);
    this.deliveries = new WebhookDeliveriesResource(http);
  }

  /**
   * List app webhooks.
   */
  public async list(options: ListWebhooksOptions): Promise<AppWebhook[]> {
    return this.http.request<AppWebhook[]>({
      method: 'GET',
      path: `/v1/apps/${options.appId}/webhooks`,
      query: { query: options.query, limit: options.limit, offset: options.offset },
    });
  }

  /**
   * Get an app webhook by id.
   */
  public async get(options: GetWebhookOptions): Promise<AppWebhook> {
    return this.http.request<AppWebhook>({
      method: 'GET',
      path: `/v1/apps/${options.appId}/webhooks/${options.webhookId}`,
    });
  }

  /**
   * Create a new app webhook.
   */
  public async create(options: CreateWebhookOptions): Promise<AppWebhook> {
    const { appId, ...body } = options;
    return this.http.request<AppWebhook>({
      method: 'POST',
      path: `/v1/apps/${appId}/webhooks`,
      body,
    });
  }

  /**
   * Update an app webhook.
   */
  public async update(options: UpdateWebhookOptions): Promise<void> {
    const { appId, webhookId, ...body } = options;
    await this.http.request<void>({
      method: 'PATCH',
      path: `/v1/apps/${appId}/webhooks/${webhookId}`,
      body,
    });
  }

  /**
   * Delete an app webhook.
   */
  public async delete(options: DeleteWebhookOptions): Promise<void> {
    await this.http.request<void>({
      method: 'DELETE',
      path: `/v1/apps/${options.appId}/webhooks/${options.webhookId}`,
    });
  }

  /**
   * Enable a disabled app webhook.
   */
  public async enable(options: EnableWebhookOptions): Promise<void> {
    await this.http.request<void>({
      method: 'POST',
      path: `/v1/apps/${options.appId}/webhooks/${options.webhookId}/enable`,
    });
  }

  /**
   * Disable an app webhook.
   */
  public async disable(options: DisableWebhookOptions): Promise<void> {
    await this.http.request<void>({
      method: 'POST',
      path: `/v1/apps/${options.appId}/webhooks/${options.webhookId}/disable`,
    });
  }

  /**
   * Send a test event to an app webhook.
   */
  public async test(options: TestWebhookOptions): Promise<AppWebhookDelivery> {
    return this.http.request<AppWebhookDelivery>({
      method: 'POST',
      path: `/v1/apps/${options.appId}/webhooks/${options.webhookId}/test`,
    });
  }
}
