import type { PaginationOptions } from '../types';
import { BaseResource } from './base';

/**
 * The status of a webhook delivery.
 */
export type AppWebhookDeliveryStatus = 'pending' | 'succeeded' | 'failed';

/**
 * The delivery of an event to a webhook.
 */
export interface AppWebhookDelivery {
  id: string;
  appWebhookId: string;
  status: AppWebhookDeliveryStatus;
  attemptCount: number;
  auditLogId: string | null;
  /**
   * The type of the event, such as `job.finished`.
   */
  type: string | null;
  nextAttemptAt: string | null;
  responseStatusCode: number | null;
  responseBody: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ListWebhookDeliveriesOptions extends PaginationOptions {
  appId: string;
  webhookId: string;
  status?: AppWebhookDeliveryStatus;
}

export interface GetWebhookDeliveryOptions {
  appId: string;
  webhookId: string;
  deliveryId: string;
}

export interface ResendWebhookDeliveryOptions {
  appId: string;
  webhookId: string;
  deliveryId: string;
}

export class WebhookDeliveriesResource extends BaseResource {
  /**
   * Get app webhook deliveries, newest first.
   */
  public async list(options: ListWebhookDeliveriesOptions): Promise<AppWebhookDelivery[]> {
    return this.http.request<AppWebhookDelivery[]>({
      method: 'GET',
      path: `/v1/apps/${options.appId}/webhooks/${options.webhookId}/deliveries`,
      query: { status: options.status, limit: options.limit, offset: options.offset },
    });
  }

  /**
   * Get an app webhook delivery by id.
   */
  public async get(options: GetWebhookDeliveryOptions): Promise<AppWebhookDelivery> {
    return this.http.request<AppWebhookDelivery>({
      method: 'GET',
      path: `/v1/apps/${options.appId}/webhooks/${options.webhookId}/deliveries/${options.deliveryId}`,
    });
  }

  /**
   * Resend an app webhook delivery.
   */
  public async resend(options: ResendWebhookDeliveryOptions): Promise<AppWebhookDelivery> {
    return this.http.request<AppWebhookDelivery>({
      method: 'POST',
      path: `/v1/apps/${options.appId}/webhooks/${options.webhookId}/deliveries/${options.deliveryId}/resend`,
    });
  }
}
