---
id: ntp-configuration
title: NTP Configuration
---

import ImageCounter from "../../../../src/components/ImageCounter";

Correct system time is essential for monitoring: check results, graphs, notifications, downtimes and the communication between Central Manager and Smart Pollers all rely on synchronized clocks.
The appliances synchronize their clock with *chrony*; the timezone and the time synchronization are managed from the i-Vertix menu.

:::info

- By default the timezone `Europe/Rome` is configured.
- The timezone must be an official identifier from the [tz database](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones), for example `Europe/London` or `Europe/Vienna`.
- The appliance needs access to an NTP server (UDP 123), see [Table of network flows](../before-you-start/technical-information.md).

:::

Perform these steps on the Central Manager and on every Smart Poller, and use the same timezone on all of them.

## Change the timezone

1. Log in to the console or via SSH and run the `menu` command.
2. Choose option <ImageCounter num={1} disableMargin /> `5` (`i-Vertix settings` on the Central Manager, `i-Vertix Poller settings` on a Smart Poller).

    ![i-Vertix menu](../../assets/setup-startup-central-poller/central-menu-settings.png)

    The following options are displayed:

    ![i-Vertix settings menu](../../assets/setup-startup-central-poller/menu-settings-blue.png)

    - <ImageCounter color="#1F5FA8" num={1} disableMargin /> `1) NTP time settings`: manage the NTP servers, see [Configure the NTP servers](#configure-the-ntp-servers)
    - <ImageCounter color="#1F5FA8" num={2} disableMargin /> `2) change timezone`

3. Choose option `2` to change the timezone. The <ImageCounter color="#2E7D32" num={1} disableMargin /> current timezone is displayed.

    ![Current timezone](../../assets/setup-startup-central-poller/timezone-current-green.png)

4. Enter the new timezone (for example `Europe/London`) and press `Enter`, or enter `q` to return without changes.
    If the value is not a valid timezone identifier, an error message is displayed and you can try again.
5. The system <ImageCounter color="#6A1B9A" num={1} disableMargin /> asks you to confirm the change. <ImageCounter color="#6A1B9A" num={2} disableMargin /> Type `yes` and press `Enter`.

    ![Confirm the new timezone](../../assets/setup-startup-central-poller/timezone-confirm-purple.png)

    Any other answer discards the entered value and asks for a timezone again.

6. The message `new timezone is now <timezone>` confirms the change, and the menu returns to the *i-Vertix settings*.
    On the Central Manager the timezone of the web interface (PHP) is updated at the same time.

## Configure the NTP servers

The appliances synchronize their clock with the NTP servers configured in `/etc/chrony.conf`. By default the public pool `2.pool.ntp.org` is used.
If the appliance cannot reach the Internet, or your organization provides its own time servers, configure them as follows:

1. In the i-Vertix menu choose option `5`, then `1) NTP time settings`.
    The current `server` and `pool` entries of `/etc/chrony.conf` are displayed; a backup of the file is saved to `/etc/chrony.conf.bak`.

    ![NTP time settings](../../assets/setup-startup-central-poller/menu-ntp-settings.png)

2. Choose what to do:

    | Choice | Description |
    | ------ | ----------- |
    | `1` | Delete all existing NTP server/pool entries |
    | `2` | Add new NTP servers/pools to the existing entries |
    | `3` | Do both: delete the existing entries, then add new ones |

    Any other input leaves the configuration unchanged.

3. When adding entries, enter one entry per line in the format `server ntp.example.com` or `pool pool.ntp.org` (the option `iburst` is appended automatically).
    Type `done` when you have finished.
4. The *chronyd* service is restarted and the result is displayed.

:::warning

Choice `1` removes all time sources. Always make sure that at least one reachable NTP server remains configured, otherwise the system time is no longer synchronized.

:::

:::note

If the time is not synchronized afterwards, check that the appliance can reach its NTP servers (UDP 123) using the commands below.

:::

## Diagnose time synchronization problems

<details>
<summary>chronyc tracking — state of the synchronization</summary>

Shows the <ImageCounter color="#B45309" num={1} disableMargin /> reference server the system is synchronized with, and the <ImageCounter color="#B45309" num={2} disableMargin /> current offset of the system clock.

```bash
chronyc tracking
```

![chronyc tracking](../../assets/setup-startup-central-poller/chronyc-tracking-26-orange.png)

</details>

<details>
<summary>chronyc sources — configured time sources</summary>

Lists all configured NTP sources and their state. The <ImageCounter color="#B45309" num={1} disableMargin /> source marked with `*` is the one currently used.

```bash
chronyc sources
```

![chronyc sources](../../assets/setup-startup-central-poller/chronyc-sources-26-teal.png)

</details>

<details>
<summary>/etc/chrony.conf — chrony configuration file</summary>

The NTP servers used by chrony are defined with <ImageCounter color="#00796B" num={1} disableMargin /> `server` or `pool` lines in this file. To display only the active settings (without comments and empty lines) run:

```bash
grep -Ev '^(#|$)' /etc/chrony.conf
```

![chrony.conf](../../assets/setup-startup-central-poller/chrony-conf-26.png)

Use the menu option `1) NTP time settings` (see [Configure the NTP servers](#configure-the-ntp-servers)) to change the NTP servers.

</details>
