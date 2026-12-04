---
id: create-snmp-traps-definitions
title: Create SNMP Traps definitions
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

To process an SNMP trap, the monitoring must know its definition: its OID, the message to display and the status to set
on the service. Trap definitions are grouped by vendor (manufacturer). You can import them from the MIB files of your
vendors or create them manually.

The overall workflow is:

1. [Add the vendor](#add-a-vendor) (if it does not exist yet).
2. [Import the traps from a MIB file](#import-snmp-traps-from-a-mib-file) or [create them manually](#create-a-trap-definition-manually).
3. [Link the traps to a passive service](./monitoring-with-snmp-traps.md) and generate the trap database.

## Add a vendor

Vendors (manufacturers) group the trap definitions of the same origin.

Navigate to <Breadcrumb crumbs={["Configuration", "SNMP Traps", "Manufacturer"]} /> and click **Add**.

![Vendor form](../../assets/monitoring-resources/passive-monitoring/trap-vendor-form.png)

- <ImageCounter num={1} disableMargin /> **Vendor Name**: the name of the vendor.
- <ImageCounter num={2} disableMargin /> **Alias**: an alternate name of the vendor.
- <ImageCounter num={3} disableMargin /> **Description**: information about the vendor.

## Import SNMP traps from a MIB file

Navigate to <Breadcrumb crumbs={["Configuration", "SNMP Traps", "MIBs"]} />.

![Import a MIB](../../assets/monitoring-resources/passive-monitoring/trap-mib-import-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Vendor Name**: the vendor the imported traps are associated with.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **File (.mib)**: the MIB file to import.

Click **Import**. The traps defined in the MIB are created under the selected vendor.

### MIB dependencies

A MIB file often depends on other MIBs. To find these dependencies, open the MIB file with a text editor, locate the
line starting with **IMPORTS** and check the MIB names listed after the keyword **FROM**.

![MIB dependencies](../../assets/monitoring-resources/passive-monitoring/kdependances.png)

In this example, four dependencies are required to import the MIB:

- SNMPv2-SMI
- SNMPv2-TC
- SNMPv2-CONF
- SNMP-FRAMEWORK-MIB

:::info

The dependencies of the imported MIB must exist in the **/usr/share/snmp/mibs** directory of the central server. Copy the
missing ones there before the import, and remove the copied dependencies once the import is complete.

:::

## Create a trap definition manually

Navigate to <Breadcrumb crumbs={["Configuration", "SNMP Traps", "SNMP Traps"]} /> and click **Add**, or click an
existing trap to modify it. The form has three tabs.

### Main tab

![Trap form - main](../../assets/monitoring-resources/passive-monitoring/trap-form-main-green.png)

**Main information**

- <ImageCounter color="#2E7D32" num={1} disableMargin /> **Trap name**: the name of the trap.
- <ImageCounter color="#2E7D32" num={2} disableMargin /> **Mode**: how the received OID is compared with the **OID** field:
  **Unique** (exact match) or **Regexp** (regular expression).
- <ImageCounter color="#2E7D32" num={3} disableMargin /> **OID**: the root OID that identifies the trap.
- <ImageCounter color="#2E7D32" num={4} disableMargin /> **Vendor Name**: the vendor the trap belongs to.

**Convert Trap information**

- <ImageCounter color="#2E7D32" num={5} disableMargin /> **Output Message**: the message displayed when the trap is received (see the
  note below).
- <ImageCounter color="#2E7D32" num={6} disableMargin /> **Default Status**: the status set on the service when the trap is received.
- <ImageCounter color="#2E7D32" num={7} disableMargin /> **Default Severity**: the severity associated with the trap.
- <ImageCounter color="#2E7D32" num={8} disableMargin /> **Advanced matching mode**: enables the advanced matching rules described
  [below](#advanced-matching-rules).
- <ImageCounter color="#2E7D32" num={9} disableMargin /> **Advanced matching behavior**: what happens when no rule matches (for
  example *If no match, submit default status*).
- <ImageCounter color="#2E7D32" num={10} disableMargin /> **Advanced matching rules**: the list of rules; **+ Add a new entry** adds a
  rule.

**Actions**

- <ImageCounter color="#2E7D32" num={11} disableMargin /> **Submit result**: submits the result (status and output) to the monitoring
  engine.
- <ImageCounter color="#2E7D32" num={12} disableMargin /> **Reschedule associated services**: immediately schedules the next check of
  the associated active service after the trap is received.
- <ImageCounter color="#2E7D32" num={13} disableMargin /> **Execute special command** and <ImageCounter color="#2E7D32" num={14} disableMargin />
  **Special Command**: runs the given command when the trap is received.

**Trap description**

- <ImageCounter color="#2E7D32" num={15} disableMargin /> **Comments**: by default, the description of the trap from the MIB. It usually
  lists the variables contained in the trap, which is useful to build the output message.

:::note[Building the output message]

The MIB usually defines the message, for example `Link up on interface $2. State: $4.`, where `$2` is replaced by the
2nd argument of the trap. Use `$*` to display all the arguments of the trap.

You can build your own message: use the MIB to know which arguments the trap contains and retrieve them with `$n`.
As each argument is identified by an OID, you can also insert it directly with `@{OID}`, without knowing its position.
See [Variables](#variables) for all available variables.

:::

#### Advanced matching rules

Nowadays, vendors often send one root OID per event category and put the details of the event in the arguments. With
advanced matching, the status of the service is determined by analyzing the content of the trap instead of its root OID.

Check **Advanced matching mode**, then click **+ Add a new entry** and create as many rules as needed. For each rule:

- **String**: the element the search applies to (`@OUTPUT@` is the translated output message, see
  [Variables](#variables));
- **Regexp**: the regular expression to search for;
- **Status**: the status of the service when the rule matches.

:::note

The order of the rules matters: processing stops at the first matching rule.

:::

### Relations tab

![Trap form - relations](../../assets/monitoring-resources/passive-monitoring/trap-form-relations-purple.png)

- <ImageCounter color="#6A1B9A" num={1} disableMargin /> **Linked services**: the services whose status is changed by this trap.
- <ImageCounter color="#6A1B9A" num={2} disableMargin /> **Linked service templates**: the services based on these templates are linked
  to the trap.

The link can also be set from the service side, see [Monitoring with SNMP traps](./monitoring-with-snmp-traps.md).

### Advanced tab

The **Advanced** tab configures how traps are processed on reception.

![Trap form - advanced](../../assets/monitoring-resources/passive-monitoring/trap-form-advanced-orange.png)

**Route parameters**

- <ImageCounter color="#B45309" num={1} disableMargin /> **Enable routing**: enables the routing of the trap to another host (see
  [Route/transfer SNMP traps](./monitoring-with-snmp-traps.md#routetransfer-snmp-traps)).
- <ImageCounter color="#B45309" num={2} disableMargin /> **Route definition**: the value used to find the target host, for example `$2`.
- <ImageCounter color="#B45309" num={3} disableMargin /> **Filter services**: limits the services the routed trap applies to.

**Pre execution commands**

- <ImageCounter color="#B45309" num={4} disableMargin /> **PREEXEC command**: commands run before the trap is processed (before the
  output message is translated). Click **+ Add a new entry** to add as many commands as needed. See the
  [example below](#example-preexec-command).

**Misc**

- <ImageCounter color="#B45309" num={5} disableMargin /> **Insert trap's information into database**: logs the received traps in the
  database.
- <ImageCounter color="#B45309" num={6} disableMargin /> **Timeout**: the maximum processing time of the trap, in seconds, including
  the PREEXEC commands and the special command.
- <ImageCounter color="#B45309" num={7} disableMargin /> **Execution interval**: the minimum time, in seconds, between two processings
  of the same trap.
- <ImageCounter color="#B45309" num={8} disableMargin /> **Execution type**: what "the same trap" means for the execution interval:
  **None** (no restriction), **By OID**, **By OID and Host** or **By OID, Host and Service**.
- <ImageCounter color="#B45309" num={9} disableMargin /> **Execution method**: whether identical traps are processed in **Parallel** or
  **Sequential**ly.
- <ImageCounter color="#B45309" num={10} disableMargin /> **Check Downtime**: whether a trap received during a downtime is submitted:
  **None**, **Real-Time** or **History** (see
  [Ignore SNMP traps during downtimes](./monitoring-with-snmp-traps.md#ignore-snmp-traps-when-the-resource-is-in-downtime)).
- <ImageCounter color="#B45309" num={11} disableMargin /> **Output Transform**: a regular expression applied to the output (see
  [Use a regular expression](./monitoring-with-snmp-traps.md#use-a-regular-expression)).
- <ImageCounter color="#B45309" num={12} disableMargin /> **Custom code**: custom Perl code applied to the trap (see
  [Custom code](#custom-code)).

#### Example: PREEXEC command

For a Cisco `linkUp` trap, `$2` (`ifDescr`) contains the name of the interface, for example `GigabitEthernet0/1`.
The most useful description of the interface is its alias, which can be retrieved with:

```shell
snmpget -v 2c -Ovq -c <community> <cisco switch> ifAlias.$1
```

To use the result of a PREEXEC command in the output message, use the variable `$p{n}`, where `n` is the position of
the command in the list:

```shell
"Interface $2 ( $p1 ) linkUP. State: $4." "$CA"
```

The result looks like: **Interface GigabitEthernet0/1 ( NAS Server ) linkUP. State: up**

#### Custom code

The **Custom code** field allows custom Perl processing of the trap. To enable this feature, set **secure_mode** to `0`
in the **/etc/centreon/centreontrapd.pm** file:

```perl
our %centreontrapd_config = (
    ...
    secure_mode => 0,
    ...
);

1;
```

For example, to decode the 4th argument from hexadecimal:

```perl
if ($self->{trap_data}->{entvar}->[3] =~ /[[:xdigit:]]+/) {
    my $hexa_value = $self->{trap_data}->{entvar}->[3];
    $hexa_value =~ s/ //g;
    $self->{trap_data}->{entvar}->[3] = pack('H*', $hexa_value);
}
```

:::warning

The argument table starts at index 0 for argument 1 of the SNMP trap.

:::

## Variables

The following variables can be used in the **Output Message**, in the **String** of advanced matching rules and in the
**Special Command**:

<details>
<summary>Available variables</summary>

| Variable | Description |
| --- | --- |
| `@{NUMERIC_OID}` | Value of an argument retrieved by its OID, e.g. `@{.1.3.6.1.4.1.9.9.43.1.1.1}` |
| `$1, $2, ...` | Value of an argument retrieved by its position |
| `$p1, $p2, ...` | Result of the PREEXEC commands (`$p1` for the first command, `$p2` for the second, ...) |
| `$*` | All the arguments, separated by a space |
| `@HOSTNAME@` | Name (in i-Vertix) of the host the service is attached to |
| `@HOSTADDRESS@` | IP address of the host sending the trap |
| `@HOSTADDRESS2@` | DNS name of the host sending the trap (the IP address if the reverse DNS resolution fails) |
| `@SERVICEDESC@` | Service name |
| `@TRAPOUTPUT@` or `@OUTPUT@` | Output of the trap |
| `@STATUS@` | Service status |
| `@SEVERITYNAME@` | Severity name |
| `@SEVERITYLEVEL@` | Severity level |
| `@TIME@` | Timestamp of the trap reception |
| `@POLLERID@` | ID of the poller that received the trap |
| `@POLLERADDRESS@` | IP address of the poller that received the trap |
| `@CMDFILE@` | Path to the command file of the central server or of the Centreon Engine poller |

</details>

The following special variables can be used in the **Route definition** when **Enable routing** is checked:

| Variable | Description |
| --- | --- |
| `@GETHOSTBYADDR($1)@` | Reverse DNS resolution: finds the DNS name from the IP address (127.0.0.1 -> localhost) |
| `@GETHOSTBYNAME($1)@` | DNS resolution: finds the IP address from the DNS name (localhost -> 127.0.0.1) |

:::info[Apply the changes]

New or modified trap definitions are only used after you have generated the trap database and exported the
configuration, see [Apply the changes](./monitoring-with-snmp-traps.md#apply-the-changes).

:::
