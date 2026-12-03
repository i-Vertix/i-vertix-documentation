---
id: monitoring-with-snmp-traps
title: Monitoring with SNMP Traps
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

SNMP traps are processed by **passive services**: the service is not checked actively, its status changes when a trap
linked to it is received. This page explains how to create such a service, how to apply the trap configuration on the
pollers and how to customize the processing of traps.

Prerequisites:

- SNMP traps are [enabled](./enable-snmp-traps.md) on the poller that receives them;
- the trap definitions exist (see [Create SNMP traps definitions](./create-snmp-traps-definitions.md));
- the device sending the traps is monitored as a host, on the poller receiving the traps.

## Create a passive service

1. Navigate to <Breadcrumb crumbs={["Configuration", "Services", "Services by host"]} /> and click **Add**.
2. Enter a **Name**, select the **Hosts** that send the traps and select the **generic-service-passive** template.

   ![Passive service](../../assets/monitoring-resources/passive-monitoring/06createpassiveservice.png)

3. On the **Relations** tab, select the traps in **Service Trap Relation**.

   ![Service trap relation](../../assets/monitoring-resources/passive-monitoring/06servicetrapsrelation.png)

4. Click **Save**.

See [Creating services manually](../monitoring-services/create-service-manually.md) for the description of all the fields.

:::tip

Link the traps to a **service template** instead (on the **Relations** tab of the template or of the trap definition)
to apply them to all the services based on this template.

:::

## Apply the changes

The trap definitions are stored in the database of the central server. They must be exported to the trap database
used by `centreontrapd` on each poller:

1. Navigate to <Breadcrumb crumbs={["Configuration", "SNMP Traps", "Generate"]} />.

   ![Generate the trap database](../../assets/monitoring-resources/passive-monitoring/trap-generate.png)

2. <ImageCounter num={1} disableMargin /> **Poller**: select the poller to export the trap database to (or
   **All Pollers**).
3. Check <ImageCounter num={2} disableMargin /> **Generate trap database** and <ImageCounter num={3} disableMargin />
   **Apply configurations**.
4. <ImageCounter num={4} disableMargin /> **Send signal**: select the signal sent to `centreontrapd` (**Reload** is
   preferable).
5. Click <ImageCounter num={5} disableMargin /> **Generate**.
6. [Export the monitoring configuration](../export-configuration.mdx) so that the new passive services are created on
   the poller.

:::warning

Without these two steps, the new trap definitions and passive services are not known by the poller and the received
traps are ignored.

:::

## Customize the output

### Use the arguments

In the **Output Message** of a trap definition, `$*` displays all the arguments of the trap. You can display only some
of them with `$n`. For example, the output message **Link down on interface $2. State: $4.** displays only the name of
the interface and its state (arguments `$2` and `$4`).

The list of arguments is given in the MIB documentation of the vendor, or in the **Comments** field of the trap
definition:

![Trap comments](../../assets/monitoring-resources/passive-monitoring/klinkcomment.png)

In this example:

- `$1` is the index of the link;
- `$2` is the name of the interface;
- `$3` is the administrative state of the interface;
- `$4` is the operational state of the interface.

The following output message displays all of them:

```shell
Link down on interface: $2 (index: $1). Operational state: $4, Administration state: $3
```

### Use the arguments by OID

You can also retrieve an argument directly by its OID, without knowing its position:

```shell
Link down on interface: @{.1.3.6.1.2.1.2.2.1.2} (index: @{.1.3.6.1.2.1.2.2.1.1}). Operational state: @{.1.3.6.1.2.1.2.2.1.8}, Administration state: @{.1.3.6.1.2.1.2.2.1.7}
```

### Use an external value

You can enrich the output with the result of scripts or commands. On the **Advanced** tab of the trap definition, add
one or more **PREEXEC commands**:

![PREEXEC commands](../../assets/monitoring-resources/passive-monitoring/kpreexec.png)

- The first command, `snmpget -v 2c -Ovq -c public @HOSTADDRESS@ ifAlias.$1`, retrieves the alias of the interface
  (`$1` is the index of the interface sent in linkUp/linkDown traps).
- The second command, `snmpget -v 2c -Ovq -c public @HOSTADDRESS@ ifSpeed.$1`, retrieves the speed of the interface.

Use `$p1` for the result of the first command and `$p2` for the second one:

```shell
Link down on interface: $2 (index: $1). Operational state: $4, Administration state: $3, Alias : $p1, Speed : $p2
```

### Use a regular expression

The **Output Transform** option on the **Advanced** tab transforms the output with a regular expression when the trap
is received. For example:

```shell
s/\|/-/g
```

replaces every `|` of the output with `-`.

## Other actions on reception

- **Reschedule associated services** (**Main** tab): immediately schedules a check of the active service linked in
  the service configuration after the trap is received.
- **Execute special command** (**Main** tab): runs the command defined in **Special Command** after the trap is
  received.

## Route/Transfer SNMP traps

Some systems act as SNMP trap concentrators, for example Oracle GRID: it aggregates the events of all Oracle servers
and sends the traps to the monitoring itself. In that case, you want to display the trap on the service of the host
concerned, not on the concentrator. The IP address of that host is contained in the trap.

1. Create a first, generic trap definition:

   | Tab | Attribute | Value |
   | --- | --- | --- |
   | Main | Trap Name | Trap name |
   | Main | Mode | Unique |
   | Main | OID | OID of the trap |
   | Main | Default Status | Default status of the trap |
   | Main | Output Message | Custom output message |
   | Advanced | Enable routing | Checked |
   | Advanced | Route definition | `$2` (in this example, `$2` contains the IP address of the host) |

2. Create a second trap definition:

   | Tab | Attribute | Value |
   | --- | --- | --- |
   | Main | Trap Name | Trap name (different from the first one) |
   | Main | OID | OID of the trap (same as the first one) |
   | Main | Default Status | Default status of the trap |
   | Main | Output Message | Custom output message |

3. Link the first definition to a service of the Oracle GRID server (for example PING).
4. Link the second definition to a passive service of the host.
5. [Generate the trap database](#apply-the-changes) and restart `centreontrapd`.

In the **Route definition** field you can also use:

| Variable | Description |
| --- | --- |
| `@GETHOSTBYADDR($2)@` | Reverse DNS resolution: finds the DNS name from the IP address (127.0.0.1 -> localhost) |
| `@GETHOSTBYNAME($2)@` | DNS resolution: finds the IP address from the DNS name (localhost -> 127.0.0.1) |

## Ignore SNMP traps when the resource is in downtime

The **Check Downtime** option (**Advanced** tab) lets `centreontrapd` check whether the service is in a downtime when
the trap is received; the submission can then be aborted:

- **None**: no check, the trap is processed normally;
- **Real-Time**: a trap received while a downtime is in progress does not update the service status;
- **History**: a trap that refers to a past event that occurred during a downtime is not taken into account.

:::note

This option only works on the central server.

:::
