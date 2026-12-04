---
id: compatibility
title: Compatibility
---

This page lists the platforms, software versions and web browsers supported by i-Vertix IT Monitoring.

## Virtualization platforms

i-Vertix IT Monitoring (Central Manager and Smart Poller) is available as system images that contain the operating system and all required packages.

| Platform | Support |
| -------- | ------- |
| VMware   | 6.7 U2 or higher |
| Hyper-V  | yes |
| KVM      | yes |
| Nutanix  | yes |
| Sangfor  | yes |
| AWS EC2  | yes |
| Azure VM | yes |

See also the [Installation Requirements](../../quick-start-guide/requirements.mdx#virtualization-compatibility) and [How to import a Virtual appliance](../setup-central-poller/import-virtual-appliance.md).

## Software

### Operating system

The system images are based on **Oracle Linux 9**; other operating systems or versions are not supported. Only 64-bit operating systems (x86_64) are supported.

### DBMS

The database is **MariaDB** and is already included in the Central Manager system image.

| Software | Version |
|----------|---------|
| MariaDB  | 11.8.x  |

## Web browsers

The web interface of the Central Manager is compatible with the following web browsers:

* Google Chrome (latest version)
* Mozilla Firefox (latest version)
* Apple Safari (latest version)
* Microsoft Edge Chromium (latest version)

The screen resolution should be at least 1280x768.

:::tip

Keep your browser up to date. Older browser versions are not tested and may display parts of the interface incorrectly.

:::
