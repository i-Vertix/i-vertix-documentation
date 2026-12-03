---
id: commands
title: Commands
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Configuration", "Commands", "Commands"]} />

A **command** defines the command line that the monitoring engine runs to perform an action, usually a monitoring
plugin with its options. Commands are used by hosts, services and their templates, and receive their values through
[macros](./macros.md).

There are four types of commands:

| Type | Used for |
| --- | --- |
| **Check** | Checking the status of a host or a service |
| **Notification** | Notifying contacts (email, SMS, ...) |
| **Discovery** | Discovery operations |
| **Miscellaneous** | Other purposes, for example event handlers or additional modules |

:::tip

Commands provided by [Plugin Packs](../plugin-packs.mdx) are ready to use: you rarely need to create a command yourself.
Use the [host](../monitoring-hosts/host-templates.md) and [service templates](../monitoring-services/service-template.md)
of the Plugin Packs and only set the macros.

:::

## The command list

Navigate to <Breadcrumb crumbs={["Configuration", "Commands", "Commands"]} />.

![Command list](../../assets/monitoring-resources/commands/command-list.png)

- <ImageCounter num={1} disableMargin /> **Add**: creates a new command.
- <ImageCounter num={2} disableMargin /> **Search**: filters the list. The icon on the right of the search bar opens
  advanced filters.
- <ImageCounter num={3} disableMargin /> click a command to open it.
- <ImageCounter num={4} disableMargin /> **Used by hosts** and <ImageCounter num={5} disableMargin />
  **Used by services**: how many hosts and services use the command.
- <ImageCounter num={6} disableMargin /> **Actions**: duplicate or delete the command.
- <ImageCounter num={7} disableMargin /> **Enable/Disable**: enables or disables the command.
- <ImageCounter num={8} disableMargin /> **Connectors**: switches to the list of connectors (see
  [Connectors](#connectors)).

## Add or modify a command

Click **Add**, or click a command in the list, to open the command form.

![Command form](../../assets/monitoring-resources/commands/command-form-blue.png)

### General information

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Name**: the name of the command.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Command type**: **Notification**, **Check**, **Miscellaneous** or
  **Discovery**.
- **Command line**: the command to run. The helpers on the left insert values at the cursor position of the
  <ImageCounter color="#1F5FA8" num={7} disableMargin /> command line field:
  - <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Poller global macros**: the [global macros](./macros.md#global-macros) of
    the pollers, for example `$IVERTIXPLUGINS$` (the plugin directory);
  - <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Installed plugins**: the monitoring plugins installed on the system;
  - <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Standard macros**: the [standard macros](./macros.md#standard-macros) of the
    engine, for example `$HOSTADDRESS$`;
  - <ImageCounter color="#1F5FA8" num={6} disableMargin /> the arrow next to each helper inserts the selected value.
- <ImageCounter color="#1F5FA8" num={8} disableMargin /> **Enable shell syntax**: runs the command through a shell, so that shell
  features such as pipes or redirections can be used.

### Additional information

- <ImageCounter color="#1F5FA8" num={9} disableMargin /> **Select an optimization connector**: the [connector](#connectors) used to run
  the command faster.
- <ImageCounter color="#1F5FA8" num={10} disableMargin /> **Comments**: a free comment.

Click **Save** to save the command.

:::info[Export the configuration]

Changes to a command only take effect after you have [exported the configuration](../export-configuration.mdx) of the
pollers that use it.

:::

## Arguments and macros

The command line can contain [macros](./macros.md) and arguments. When the engine runs the command, each macro and
argument is replaced with its value. Macros have the form `$value$`:

```shell
$IVERTIXPLUGINS$/os-linux-local.pl --plugin=os::linux::local::plugin --mode=cpu \
--hostname=$HOSTADDRESS$ --ssh-backend=$_HOSTSSH-BACKEND$ --ssh-username=$_HOSTSSH-USERNAME$ \
--ssh-password='$_HOSTSSH-PASSWORD$' --ssh-priv-key='$_HOSTSSH-PRIV-KEY$' --sshcli-option='$_HOSTSSHCLI-OPTION$' \
--warning-average=$_SERVICEWARNING-AVERAGE$ --warning-core=$_SERVICEWARNING-CORE$ \
--critical-average=$_SERVICECRITICAL-AVERAGE$ --critical-core=$_SERVICECRITICAL-CORE$ \
--ssh-port=$_HOSTSSH-PORT$
```

In this example:

- `$IVERTIXPLUGINS$` is a global macro (the directory of the plugins);
- `$HOSTADDRESS$` is a standard macro (the address of the host);
- `$_HOSTSSH-USERNAME$` is a custom host macro and `$_SERVICEWARNING-AVERAGE$` a custom service macro. They appear in the
  **Custom macros** section of the hosts and services that use the command.

Arguments have the form `$ARG1$`, `$ARG2$`, ... and are filled in the **Args** field of the host or service.

:::tip[Best practice]

Use [custom macros](./macros.md#custom-macros) instead of arguments: their names describe their purpose, they are
inherited through templates and there is no limit on their number.

:::

## Connectors

Connectors are persistent processes that speed up the execution of checks by the monitoring engine. They are listed on
the **Connectors** tab of the command page (<Breadcrumb crumbs={["Configuration", "Commands", "Connectors"]} />).

- **Perl Connector**: speeds up the execution of Perl scripts (most i-Vertix plugins are written in Perl).
- **SSH Connector**: speeds up checks executed over SSH.

Both connectors are free software under the Apache Software License version 2 (ASL 2.0).
