import { BaseResource } from './base';

/**
 * A license key that gives access to the Premium SDKs its organization has selected.
 */
export interface LicenseKey {
  id: string;
  organizationId: string;
  name: string;
  key: string;
  /**
   * The date the license key expires at, or `null` if it never expires.
   */
  expiresAt: string | null;
  createdAt: string;
}

export interface ListLicenseKeysOptions {
  organizationId: string;
}

export interface GetLicenseKeyOptions {
  organizationId: string;
  licenseKeyId: string;
}

export interface CreateLicenseKeyOptions {
  organizationId: string;
  name: string;
}

export interface UpdateLicenseKeyOptions {
  organizationId: string;
  licenseKeyId: string;
  name?: string;
}

export interface DeleteLicenseKeyOptions {
  organizationId: string;
  licenseKeyId: string;
}

export interface RotateLicenseKeyOptions {
  organizationId: string;
  licenseKeyId: string;
}

export class LicenseKeysResource extends BaseResource {
  /**
   * Get license keys.
   */
  public async list(options: ListLicenseKeysOptions): Promise<LicenseKey[]> {
    return this.http.request<LicenseKey[]>({
      method: 'GET',
      path: `/v1/organizations/${options.organizationId}/license-keys`,
    });
  }

  /**
   * Get a license key by id.
   */
  public async get(options: GetLicenseKeyOptions): Promise<LicenseKey> {
    return this.http.request<LicenseKey>({
      method: 'GET',
      path: `/v1/organizations/${options.organizationId}/license-keys/${options.licenseKeyId}`,
    });
  }

  /**
   * Create a new license key.
   */
  public async create(options: CreateLicenseKeyOptions): Promise<LicenseKey> {
    const { organizationId, ...body } = options;
    return this.http.request<LicenseKey>({
      method: 'POST',
      path: `/v1/organizations/${organizationId}/license-keys`,
      body,
    });
  }

  /**
   * Update a license key.
   */
  public async update(options: UpdateLicenseKeyOptions): Promise<LicenseKey> {
    const { organizationId, licenseKeyId, ...body } = options;
    return this.http.request<LicenseKey>({
      method: 'PATCH',
      path: `/v1/organizations/${organizationId}/license-keys/${licenseKeyId}`,
      body,
    });
  }

  /**
   * Delete a license key.
   */
  public async delete(options: DeleteLicenseKeyOptions): Promise<void> {
    await this.http.request<void>({
      method: 'DELETE',
      path: `/v1/organizations/${options.organizationId}/license-keys/${options.licenseKeyId}`,
    });
  }

  /**
   * Rotate a license key. The previous key is invalidated immediately.
   */
  public async rotate(options: RotateLicenseKeyOptions): Promise<LicenseKey> {
    return this.http.request<LicenseKey>({
      method: 'POST',
      path: `/v1/organizations/${options.organizationId}/license-keys/${options.licenseKeyId}/rotate`,
    });
  }
}
