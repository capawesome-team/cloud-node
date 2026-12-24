import type { AppBuildType, BuildStack, PaginationOptions, Platform } from '../types';
import { BaseResource } from './base';
import type { AppCertificate } from './certificates';
import type { AppConfiguration } from './configurations';
import type { AppDestination } from './destinations';
import type { AppEnvironment } from './environments';

/**
 * The saved settings of a build for one platform.
 */
export interface AppBuildPreset {
  id: string;
  appId: string;
  /**
   * The name of the preset, unique per app and platform.
   */
  name: string;
  platform: Platform;
  gitRef: string | null;
  buildType: AppBuildType | null;
  buildStack: BuildStack | null;
  appCertificateId: string | null;
  appChannelIds: string[];
  appConfigurationId: string | null;
  appDestinationId: string | null;
  appEnvironmentId: string | null;
  /**
   * Only present if the certificate was included.
   */
  appCertificate?: AppCertificate | null;
  /**
   * Only present if the configuration was included.
   */
  appConfiguration?: AppConfiguration | null;
  /**
   * Only present if the destination was included. Also `null` when the
   * destination was deleted.
   */
  appDestination?: AppDestination | null;
  /**
   * Only present if the environment was included.
   */
  appEnvironment?: AppEnvironment | null;
  createdAt: string;
  updatedAt: string;
}

export interface BuildPresetRelationOptions {
  /**
   * Whether to include the certificate of the preset.
   *
   * @default false
   */
  includeAppCertificate?: boolean;
  /**
   * Whether to include the configuration of the preset.
   *
   * @default false
   */
  includeAppConfiguration?: boolean;
  /**
   * Whether to include the destination of the preset.
   *
   * @default false
   */
  includeAppDestination?: boolean;
  /**
   * Whether to include the environment of the preset.
   *
   * @default false
   */
  includeAppEnvironment?: boolean;
}

export interface ListBuildPresetsOptions extends PaginationOptions, BuildPresetRelationOptions {
  appId: string;
  /**
   * Filter build presets by name. The case is ignored.
   */
  name?: string;
  platform?: Platform;
  /**
   * Filter build presets by a part of the id or the name.
   */
  query?: string;
}

export interface GetBuildPresetOptions extends BuildPresetRelationOptions {
  appId: string;
  buildPresetId: string;
}

export interface CreateBuildPresetOptions {
  appId: string;
  name: string;
  /**
   * Can be left out for an Android only or iOS only app. Cannot be changed
   * later.
   */
  platform?: Platform;
  gitRef?: string;
  buildType?: AppBuildType;
  buildStack?: BuildStack;
  appCertificateId?: string;
  /**
   * The name of the certificate to use. Ignored if `appCertificateId` is set.
   */
  appCertificateName?: string;
  /**
   * The ids of the channels the builds are deployed to. At most 5.
   */
  appChannelIds?: string[];
  /**
   * The names of the channels the builds are deployed to. At most 5. Ignored
   * if `appChannelIds` is set.
   */
  appChannelNames?: string[];
  appConfigurationId?: string;
  /**
   * The name of the configuration to use. Ignored if `appConfigurationId` is
   * set.
   */
  appConfigurationName?: string;
  appDestinationId?: string;
  /**
   * The name of the destination to deploy to. Ignored if `appDestinationId` is
   * set.
   */
  appDestinationName?: string;
  appEnvironmentId?: string;
  /**
   * The name of the environment to use. Ignored if `appEnvironmentId` is set.
   */
  appEnvironmentName?: string;
}

/**
 * Omitted fields stay unchanged. `null` clears a field. An empty
 * `appChannelIds` or `appChannelNames` array also removes all channels.
 */
export interface UpdateBuildPresetOptions {
  appId: string;
  buildPresetId: string;
  name?: string;
  gitRef?: string | null;
  buildType?: AppBuildType | null;
  buildStack?: BuildStack | null;
  appCertificateId?: string | null;
  appCertificateName?: string | null;
  appChannelIds?: string[] | null;
  appChannelNames?: string[] | null;
  appConfigurationId?: string | null;
  appConfigurationName?: string | null;
  appDestinationId?: string | null;
  appDestinationName?: string | null;
  appEnvironmentId?: string | null;
  appEnvironmentName?: string | null;
}

export interface DeleteBuildPresetOptions {
  appId: string;
  buildPresetId: string;
}

export class BuildPresetsResource extends BaseResource {
  /**
   * Get app build presets.
   */
  public async list(options: ListBuildPresetsOptions): Promise<AppBuildPreset[]> {
    return this.http.request<AppBuildPreset[]>({
      method: 'GET',
      path: `/v1/apps/${options.appId}/build-presets`,
      query: {
        name: options.name,
        platform: options.platform,
        query: options.query,
        relations: joinBuildPresetRelations(options),
        limit: options.limit,
        offset: options.offset,
      },
    });
  }

  /**
   * Get an app build preset by id.
   */
  public async get(options: GetBuildPresetOptions): Promise<AppBuildPreset> {
    return this.http.request<AppBuildPreset>({
      method: 'GET',
      path: `/v1/apps/${options.appId}/build-presets/${options.buildPresetId}`,
      query: { relations: joinBuildPresetRelations(options) },
    });
  }

  /**
   * Create a new app build preset.
   */
  public async create(options: CreateBuildPresetOptions): Promise<AppBuildPreset> {
    const { appId, ...body } = options;
    return this.http.request<AppBuildPreset>({
      method: 'POST',
      path: `/v1/apps/${appId}/build-presets`,
      body,
    });
  }

  /**
   * Update an app build preset.
   */
  public async update(options: UpdateBuildPresetOptions): Promise<AppBuildPreset> {
    const { appId, buildPresetId, ...body } = options;
    return this.http.request<AppBuildPreset>({
      method: 'PATCH',
      path: `/v1/apps/${appId}/build-presets/${buildPresetId}`,
      body,
    });
  }

  /**
   * Delete an app build preset.
   */
  public async delete(options: DeleteBuildPresetOptions): Promise<void> {
    await this.http.request<void>({
      method: 'DELETE',
      path: `/v1/apps/${options.appId}/build-presets/${options.buildPresetId}`,
    });
  }
}

function joinBuildPresetRelations(options: BuildPresetRelationOptions): string | undefined {
  const relations: string[] = [];
  if (options.includeAppCertificate) {
    relations.push('appCertificate');
  }
  if (options.includeAppConfiguration) {
    relations.push('appConfiguration');
  }
  if (options.includeAppDestination) {
    relations.push('appDestination');
  }
  if (options.includeAppEnvironment) {
    relations.push('appEnvironment');
  }
  return relations.length > 0 ? relations.join(',') : undefined;
}
