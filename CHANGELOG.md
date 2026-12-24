# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [0.3.1](https://github.com/capawesome-team/cloud-node/compare/v0.3.0...v0.3.1) (2026-12-24)


### Features

* **automations:** clear a setting of an automation with null ([98107ad](https://github.com/capawesome-team/cloud-node/commit/98107ad24caac7bcf69bd1251d2e33d96b339de9))
* **build-presets:** add the build presets of an app ([#33](https://github.com/capawesome-team/cloud-node/issues/33)) ([98107ad](https://github.com/capawesome-team/cloud-node/commit/98107ad24caac7bcf69bd1251d2e33d96b339de9))

## [0.3.0](https://github.com/capawesome-team/cloud-node/compare/v0.2.1...v0.3.0) (2026-12-22)


### ⚠ BREAKING CHANGES

* **webhooks:** Webhook event names have a new form, such as `job.finished` in place of `job_finished`. `webhooks.update()` returns nothing and no longer takes `enabled` and `format`. `AppWebhook.enabled` is replaced by `AppWebhook.disabledAt`.

### Features

* **audit-logs:** add the audit logs of an organization ([#31](https://github.com/capawesome-team/cloud-node/issues/31)) ([c46ebb3](https://github.com/capawesome-team/cloud-node/commit/c46ebb33ebcf4428471e8497d23d2a9a7291ee2b))
* **webhooks:** add deliveries and the enable, disable and test methods ([#30](https://github.com/capawesome-team/cloud-node/issues/30)) ([2af380e](https://github.com/capawesome-team/cloud-node/commit/2af380ec6138c502d77e528102433d86b998a627))

## [0.2.1](https://github.com/capawesome-team/cloud-node/compare/v0.2.0...v0.2.1) (2026-12-15)


### Features

* **builds:** add the enterprise build type ([#25](https://github.com/capawesome-team/cloud-node/issues/25)) ([f512f01](https://github.com/capawesome-team/cloud-node/commit/f512f015cc365e4d80a2bfc510140f46adbed024))
* **channels:** add expiresAt to the channel type ([#27](https://github.com/capawesome-team/cloud-node/issues/27)) ([0f2894a](https://github.com/capawesome-team/cloud-node/commit/0f2894a8b01dba87bd42402c466ad12e62350afd))

## [0.2.0](https://github.com/capawesome-team/cloud-node/compare/v0.1.9...v0.2.0) (2026-12-01)


### ⚠ BREAKING CHANGES

* **license-keys:** `packageIds` is removed from `licenseKeys.create()` and `licenseKeys.update()`, and `includePackages` from `licenseKeys.list()` and `licenseKeys.get()`. The types `LicenseKeyPackage` and `LicensedPackage` and the fields `licenseKeyPackages` and `lockedUntil` of `LicenseKey` are removed. A license key gives access to the Premium SDKs that its organization has selected.

### Features

* **license-keys:** remove the package options ([#23](https://github.com/capawesome-team/cloud-node/issues/23)) ([3d10a4f](https://github.com/capawesome-team/cloud-node/commit/3d10a4f51f4095209db1b77fb7c3f769a6e88e6a))

## [0.1.9](https://github.com/capawesome-team/cloud-node/compare/v0.1.8...v0.1.9) (2026-11-23)


### Features

* **devices:** add probe ([#21](https://github.com/capawesome-team/cloud-node/issues/21)) ([c38e191](https://github.com/capawesome-team/cloud-node/commit/c38e1919b7f8a18548efb2f68e8dbe7ceddfe8f1))

## [0.1.8](https://github.com/capawesome-team/cloud-node/compare/v0.1.7...v0.1.8) (2026-11-18)


### Features

* identify the SDK in request headers ([#19](https://github.com/capawesome-team/cloud-node/issues/19)) ([c7715d3](https://github.com/capawesome-team/cloud-node/commit/c7715d30fbdfcd4ede5a1c0c36ef2507e6eb0437))

## [0.1.7](https://github.com/capawesome-team/cloud-node/compare/v0.1.6...v0.1.7) (2026-10-04)


### Features

* add multi-channel options to automations.create and update ([#15](https://github.com/capawesome-team/cloud-node/issues/15)) ([1a982d2](https://github.com/capawesome-team/cloud-node/commit/1a982d2026d81d1c6f705ea1a7cb4426b7d212db))

## [0.1.6](https://github.com/capawesome-team/cloud-node/compare/v0.1.5...v0.1.6) (2026-10-01)


### Features

* **apps:** add `buildStack` and the `macos-golden-gate` stack ([#13](https://github.com/capawesome-team/cloud-node/issues/13)) ([9831767](https://github.com/capawesome-team/cloud-node/commit/9831767d351e47ff2e979c00a0ab5952c33be65b))

## [0.1.5](https://github.com/capawesome-team/cloud-node/compare/v0.1.4...v0.1.5) (2026-09-30)


### Features

* add release notes and Apple submission settings ([#11](https://github.com/capawesome-team/cloud-node/issues/11)) ([acb78e7](https://github.com/capawesome-team/cloud-node/commit/acb78e74b73d1aa1b1770f1ae4d12ff0bdd3dd9a))

## [0.1.4](https://github.com/capawesome-team/cloud-node/compare/v0.1.3...v0.1.4) (2026-09-26)


### Features

* add multi-channel options to builds.create ([#7](https://github.com/capawesome-team/cloud-node/issues/7)) ([ff5ec91](https://github.com/capawesome-team/cloud-node/commit/ff5ec917460fc5692c6da88b17998cdb523bee94))
* add the destination type and Huawei AppGallery and Firebase App Distribution fields ([#10](https://github.com/capawesome-team/cloud-node/issues/10)) ([f02ee44](https://github.com/capawesome-team/cloud-node/commit/f02ee44372c42e5573a794fbf66f35ca23af49dc))
* add the form factor of build artifacts ([#8](https://github.com/capawesome-team/cloud-node/issues/8)) ([64e22f2](https://github.com/capawesome-team/cloud-node/commit/64e22f211d8fe4dcbfa5d94dc7ffe5b97b98370f))

## [0.1.3](https://github.com/capawesome-team/cloud-node/compare/v0.1.2...v0.1.3) (2026-08-17)


### Features

* add organization, user and Git repository resources ([#5](https://github.com/capawesome-team/cloud-node/issues/5)) ([fbcbef1](https://github.com/capawesome-team/cloud-node/commit/fbcbef1a62179cbf0f5000c708fe85eeff6b88c2))

## [0.1.2](https://github.com/capawesome-team/cloud-node/compare/v0.1.1...v0.1.2) (2026-08-13)


### Bug Fixes

* add repository field for npm provenance ([f990749](https://github.com/capawesome-team/cloud-node/commit/f9907494c273063d6b3860573529a518abb6ff93))

## [0.1.1](https://github.com/capawesome-team/cloud-node/compare/v0.1.0...v0.1.1) (2026-08-13)

### Bug Fixes

- add `default` export condition to support CommonJS `require()` ([#2](https://github.com/capawesome-team/cloud-node/issues/2)) ([20fc3d5](https://github.com/capawesome-team/cloud-node/commit/20fc3d5d58f6f01b60426dd9eb0434e12700027f))

## 0.1.0 (2026-06-02)

### Features

- add Capawesome Cloud Node.js SDK ([#1](https://github.com/capawesome-team/cloud-node/issues/1)) ([d615ee4](https://github.com/capawesome-team/cloud-node/commit/d615ee4de7af6fb1ee233148209d4127ab924297))
