---
id: first-login
title: First CLI login
---

After the appliances have been imported into your hypervisor (see [How to import a Virtual appliance](./import-virtual-appliance.md)),
the first configuration steps are performed on the **console** of each virtual machine. This page explains how to log in and
gives an overview of the *i-Vertix menu* that is used for all following system-level tasks.

:::info

The steps on this page must be performed on **both** the Central Manager and every Smart Poller.

:::

## Start the virtual machine

1. **Start** the Central Manager and/or Smart Poller VMs in your hypervisor.
2. Open the **hypervisor console** of the VM (for example the *Web Console* in VMware vSphere).
   Startup can take from a few seconds to a few minutes; following it in the console lets you see when the system is ready.

Once the VM is started, the console shows the i-Vertix welcome banner (version, host name, IP address and license state) followed by the login prompt:

![Console login prompt](../../assets/setup-startup-central-poller/console-login.png)

## Log in

Log in to the i-Vertix console with the default credentials:

- **User**: `admin`
- **Password**: `changeme`

:::warning[Change the default password]

Change the default console password as soon as possible, see [How to modify the password](./password-modification.md).

:::

:::danger[Brute-force protection]

If you fail to log in 3 times, your IP address is blocked for 30 minutes by *fail2ban*.
See [Fail2ban](../fail2ban.md) to find out how to unban an address.

:::

## The i-Vertix menu

After the authentication, the *i-Vertix menu* is displayed. The header shows the host name, the IP configuration, the license status (Central Manager) and the state of the most important services;
below you find the available options.

<details>
<summary>Menu options of the Central Manager</summary>

![Central Manager menu](../../assets/setup-startup-central-poller/central-menu.png)

| Option | Description |
| ------ | ----------- |
| `x` | Logout |
| `0` | Shell |
| `2` | Reboot i-Vertix |
| `3` | Halt i-Vertix |
| `4` | Restart i-Vertix services |
| `5` | i-Vertix settings (NTP time settings, timezone), see [NTP Configuration](./ntp-configuration.md) |
| `6` | Network settings, see [Network Configuration](./network-configuration.mdx) |
| `7` | SMTP settings (e-mail), see [SMTP Configuration](./smtp-configuration.md) |
| `8` | Proxy Settings |
| `9` | i-Vertix license management, see [License activation](./license.md) |
| `10` | Logfiles |
| `11` | Set i-Vertix system passwords, see [How to modify the password](./password-modification.md) |

</details>

<details>
<summary>Menu options of the Smart Poller</summary>

{/* TODO-SCREENSHOT: assets/installation/console/poller-menu.png — current (26.10) i-Vertix menu of the Smart Poller after login; no markers */}
![Smart Poller menu](../../assets/setup-startup-central-poller/ivertix-menu-v4.png)

| Option | Description |
| ------ | ----------- |
| `x` | Logout |
| `0` | Shell |
| `2` | Reboot i-Vertix Poller |
| `3` | Halt i-Vertix Poller |
| `4` | Restart i-Vertix Poller services |
| `5` | i-Vertix Poller settings (NTP time settings, timezone), see [NTP Configuration](./ntp-configuration.md) |
| `6` | Network settings, see [Network Configuration](./network-configuration.mdx) |
| `7` | SMTP settings (e-mail), see [SMTP Configuration](./smtp-configuration.md) |
| `8` | Proxy Settings |
| `9` | Logfiles |
| `10` | i-Vertix Poller passwords, see [How to modify the password](./password-modification.md) |

</details>

:::tip

The menu opens automatically when you log in on the hypervisor console. If you connect via SSH, or after leaving the menu with option `0) Shell`, open it with:

```bash
menu
```

:::

## Next steps

Proceed with the [network configuration](./network-configuration.mdx).

:::info[Internet access]

An internet connection should always be available, most importantly for:

- [License activation](./license.md)
- [Plugin Packs installation](../../monitoring-resources/plugin-packs.mdx)
- [NTP configuration](./ntp-configuration.md)

:::
