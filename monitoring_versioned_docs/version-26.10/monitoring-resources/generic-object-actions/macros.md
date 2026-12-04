---
id: macros
title: Macros
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

A macro is a variable that is replaced by a value when the monitoring engine runs a [command](./commands.md).
A macro always starts and ends with the `$` character, for example `$HOSTADDRESS$`.

There are four kinds of macros:

| Kind | Example | Defined by |
| --- | --- | --- |
| [Standard macros](#standard-macros) | `$HOSTADDRESS$` | The monitoring engine |
| [Custom macros](#custom-macros) | `$_HOSTSNMPCOMMUNITY$`, `$_SERVICEWARNING$` | You, on hosts, services and their templates |
| [Global macros](#global-macros) | `$IVERTIXPLUGINS$`, `$USER1$` | You, per poller |
| [On-demand macros](#on-demand-macros) | `$CONTACTEMAIL:mailuser$` | The monitoring engine |

## Standard macros

Standard macros are predefined by the monitoring engine. They return values of the objects involved in the command,
for example:

- `$HOSTADDRESS$`: the address of the host;
- `$CONTACTEMAIL$`: the email address of the contact (in notification commands).

:::tip

The complete list of standard macros is available in the
[Nagios documentation](https://assets.nagios.com/downloads/nagioscore/docs/nagioscore/3/en/macrolist.html).

:::

## Custom macros

Custom macros are defined by you on hosts, services and their templates, in the **Custom macros** section of the
[host form](../monitoring-hosts/create-host-manually.md#host-check-options-and-scheduling) or
[service form](../monitoring-services/create-service-manually.md#service-check-options). They are used in check commands.

- Host macros are called with the `$_HOST` prefix, for example a macro `SNMPCOMMUNITY` on a host is called
  `$_HOSTSNMPCOMMUNITY$` in a command.
- Service macros are called with the `$_SERVICE` prefix, for example `$_SERVICEWARNING$`.

Custom macros have several advantages over command arguments (`$ARG1$`, ...):

- their name describes their purpose: `$_HOSTINTRANETPASSWORD$` is easier to understand than `$ARG1$`;
- they are inherited through host and service templates, so you can change one macro on one host or service only.
  With arguments, all arguments must be redefined as soon as one of them changes;
- the number of arguments is limited to 32, custom macros are unlimited.

Typical uses:

- **host macros** hold values specific to the host and shared by all its services: credentials, connection port,
  SNMP community, ...
- **service macros** hold values specific to one check: WARNING / CRITICAL thresholds, the partition or interface to
  check, ...

### Example

The following macros are defined on a host:

![Host macros](../../assets/monitoring-resources/organizing-hosts-and-services/01hostmacros.png)

In a command, they are called with:

```text
$_HOSTNSCLIENT-TIMEOUT$
$_HOSTNSCLIENT-PORT$
$_HOSTNSCLIENT-PROTO$
$_HOSTNSCLIENT-PWD$
```

The following macro is defined on a service:

![Service macros](../../assets/monitoring-resources/organizing-hosts-and-services/01servicemacros.png)

In a command, it is called with `$_SERVICENAME$`.

:::note[A special case]

The **SNMP Community & Version** fields of the host form automatically generate the custom macros
`$_HOSTSNMPCOMMUNITY$` and `$_HOSTSNMPVERSION$`.

:::

:::tip

Mark macros containing credentials as **Password** in the host or service form so that their value is hidden in the
interface.

:::

## Global macros

Global macros (also called *resource macros*) are defined per poller and can be used by any command. In general, they
hold paths, such as the directory containing the monitoring plugins (`$IVERTIXPLUGINS$`), or values shared by all
commands. Historically they have the form `$USERn$` (for example `$USER1$`, with a value such as
`/usr/lib/nagios/plugins`).

To add a global macro:

1. Navigate to <Breadcrumb crumbs={["Configuration", "Pollers", "Global macros"]} /> and click **Add**.
2. Fill in the form and click **Save**.

![Global macro form](../../assets/monitoring-resources/macros/global-macro-form.png)

- <ImageCounter num={1} disableMargin /> **Name**: the name of the macro, including the `$` characters (for example
  `$USER3$`).
- <ImageCounter num={2} disableMargin /> **Value**: the value of the macro.
- <ImageCounter num={3} disableMargin /> **Password**: hides the value in the interface.
- <ImageCounter num={4} disableMargin /> **Linked Instances**: the pollers on which the macro is available.
- <ImageCounter num={5} disableMargin /> **Status**: enables or disables the macro.
- <ImageCounter num={6} disableMargin /> **Comment**: a free comment.

:::info[Export the configuration]

Global macros are written into the configuration of the linked pollers when you
[export the configuration](../export-configuration.mdx).

:::

## On-demand macros

On-demand macros retrieve, at a given moment, a value of **another** object than the one the command is running for.
They complement the standard macros:

- the standard macro `$CONTACTEMAIL$` returns the email address of the contact being notified;
- the on-demand macro `$CONTACTEMAIL:mailuser$` returns the email address of the contact `mailuser`.

The complete documentation is available in the
[Nagios documentation](https://assets.nagios.com/downloads/nagioscore/docs/nagioscore/3/en/macros.html).

:::warning

On-demand macros are not recommended: looking up values of other objects consumes resources. They cannot be used when
the **Use large installation tweaks** option of the engine is enabled.

:::
