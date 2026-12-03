---
id: create-host-manually
title: Creating host manually
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Configuration", "Hosts", "Hosts"]} />

A host is any device with an IP address or DNS name that you want to monitor. This page explains how to create a host
by hand and describes every field of the host form, tab by tab.

:::tip

In most cases you do not need to fill in all the fields: apply one or more [host templates](./host-templates.md)
(usually provided by a [Plugin Pack](../plugin-packs.mdx)) and only set the host-specific values such as name, address
and credentials. All other settings are inherited from the templates.

:::

## Create a host

1. Navigate to <Breadcrumb crumbs={["Configuration", "Hosts", "Hosts"]} /> and click **Add**.
2. Fill in at least the mandatory fields (marked with a red `*`) of the [Host Configuration](#host-configuration-tab) tab:
   **Name** and **Address**.
3. Select one or more **Templates** and set **Create Services linked to the Template too** to **Yes** if you want the
   services of the templates to be created automatically.
4. Fill in the remaining tabs as needed, then click **Save**.
5. [Export the configuration](../export-configuration.mdx) of the poller that monitors the host.

:::info[Export the configuration]

A new or modified host is only monitored after the configuration of its poller has been
[exported](../export-configuration.mdx).

:::

The host form is also used to edit an existing host: click the host name in the list to open it.
The form has five tabs, described below.

## Host Configuration tab

### Host basic information

![Host form - basic information](../../assets/monitoring-resources/hosts/host-form-basic-information.png)

- <ImageCounter num={1} disableMargin /> **Name**: the host name used by the monitoring engine. It must be unique and
  should not contain spaces or special characters.
- <ImageCounter num={2} disableMargin /> **Alias**: a longer, human-readable description of the host.
- <ImageCounter num={3} disableMargin /> **Address**: the IP address or DNS name of the host. It is available in
  commands through the `$HOSTADDRESS$` [macro](../generic-object-actions/macros.md).
- <ImageCounter num={4} disableMargin /> **Resolve**: resolves the DNS name entered in **Address** to an IP address,
  using the DNS servers configured on the central server.
- <ImageCounter num={5} disableMargin /> **SNMP Community & Version**: the SNMP community and the SNMP version
  (`1`, `2c` or `3`) used to query the host. These fields automatically fill the `$_HOSTSNMPCOMMUNITY$` and
  `$_HOSTSNMPVERSION$` custom macros. For SNMP v3, the credentials are set with the corresponding custom macros.
- <ImageCounter num={6} disableMargin /> **Monitoring server**: the poller that monitors this host.
- <ImageCounter num={7} disableMargin /> **Timezone**: the timezone of the host. Time periods (check and notification
  periods) are evaluated in this timezone.
- <ImageCounter num={8} disableMargin /> **Templates**: the [host templates](./host-templates.md) applied to the host.
  A host can have several templates.
  - <ImageCounter num={9} disableMargin /> **+ Add a new entry** adds another template.
  - <ImageCounter num={10} disableMargin /> drag this handle to change the order of the templates. If the same setting
    is defined in several templates, the template placed higher in the list wins.
  - <ImageCounter num={11} disableMargin /> opens the selected template for editing.
  - <ImageCounter num={12} disableMargin /> removes the template from the host.
- <ImageCounter num={13} disableMargin /> **Create Services linked to the Template too**: when set to **Yes**, the
  services defined by the service templates linked to the selected host templates are created automatically on save.

### Host check options and scheduling

![Host form - check options](../../assets/monitoring-resources/hosts/host-form-check-options-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Check Command**: the [command](../generic-object-actions/commands.md) used
  to check the availability of the host (for example a ping). Leave it empty to inherit it from the template.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Args**: the arguments passed to the check command (each argument starts with
  a `!`). Prefer custom macros over arguments.
- **Custom macros**: the host macros used by the commands of the host and its services
  (see [Macros](../generic-object-actions/macros.md#custom-macros)).
  - <ImageCounter color="#1F5FA8" num={3} disableMargin /> **+ Add a new entry** adds a new macro.
  - <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Name** and <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Value** of the macro.
  - <ImageCounter color="#1F5FA8" num={6} disableMargin /> **Password**: hides the value of the macro (for credentials).
  - <ImageCounter color="#1F5FA8" num={7} disableMargin /> resets the value to the one inherited from the template (only shown for
    inherited macros).
  - <ImageCounter color="#1F5FA8" num={8} disableMargin /> shows the description of the macro.
  - <ImageCounter color="#1F5FA8" num={9} disableMargin /> drag to change the order of the macros.
  - <ImageCounter color="#1F5FA8" num={10} disableMargin /> deletes the macro.
  - <ImageCounter color="#1F5FA8" num={11} disableMargin /> the color legend shows where a macro comes from: orange macros are
    inherited from a template, green macros are required by a command. Set a value to override them on this host.
- <ImageCounter color="#1F5FA8" num={12} disableMargin /> **Check Period**: the [time period](../generic-object-actions/timeperiods.md)
  during which the host is checked.
- <ImageCounter color="#1F5FA8" num={13} disableMargin /> **Max Check Attempts**: the number of checks performed before a non-UP status
  is confirmed (hard state). The notification process starts once the status is confirmed.
- <ImageCounter color="#1F5FA8" num={14} disableMargin /> **Normal Check Interval**: the interval between two checks while the host is
  UP, in minutes (multiples of 60 seconds).
- <ImageCounter color="#1F5FA8" num={15} disableMargin /> **Retry Check Interval**: the interval between checks while a non-UP status
  is not yet confirmed, in minutes.
- <ImageCounter color="#1F5FA8" num={16} disableMargin /> **Active Checks Enabled** and <ImageCounter color="#1F5FA8" num={17} disableMargin />
  **Passive Checks Enabled**: enable or disable active checks (run by the engine) and passive checks (results sent to
  the engine, e.g. by [SNMP traps](../passive-monitoring/monitoring-with-snmp-traps.md)). **Default** inherits the
  value from the template.

:::note

For all **Yes / No / Default** options, **Default** means that the value is inherited from the host template (or from
the engine default if no template defines it).

:::

## Notification tab

![Host form - notification](../../assets/monitoring-resources/hosts/host-form-notification-green.png)

- <ImageCounter color="#2E7D32" num={1} disableMargin /> **Notification Enabled**: enables or disables notifications for the host.
- <ImageCounter color="#2E7D32" num={2} disableMargin /> **Linked Contacts**: the [contacts](../../managing-users-contacts/contacts-users.md)
  that receive the notifications.
- <ImageCounter color="#2E7D32" num={3} disableMargin /> **Linked Contact Groups**: the contact groups whose members receive the
  notifications.
- <ImageCounter color="#2E7D32" num={4} disableMargin /> **Notification Options**: the statuses and events that trigger a notification
  (**Down**, **Unreachable**, **Recovery**, **Flapping**, **Downtime Scheduled**, or **None**).
- <ImageCounter color="#2E7D32" num={5} disableMargin /> **Notification Interval**: the delay, in minutes, between two notifications
  while the host stays in a non-UP status. With `0`, only one notification is sent per status change.
- <ImageCounter color="#2E7D32" num={6} disableMargin /> **Notification Period**: the time period during which notifications are sent.
- <ImageCounter color="#2E7D32" num={7} disableMargin /> **First notification delay**: the delay, in minutes, before the first
  notification is sent once a non-UP status is confirmed.
- <ImageCounter color="#2E7D32" num={8} disableMargin /> **Recovery notification delay**: the delay, in minutes, before a recovery
  notification is sent when the host goes back to UP.

<details>
<summary>Contact inheritance options</summary>

If the **Vertical inheritance only** option is enabled in
<Breadcrumb crumbs={["Administration", "Parameters", "Centreon UI"]} />, two extra checkboxes appear next to the
contact lists:

- **Contact additive inheritance**: the contacts of this host are added to the contacts defined in the parent template
  instead of replacing them.
- **Contact group additive inheritance**: the same for contact groups.

</details>

See [Configuring notifications](../../events-alerts/managing-notifications/configuring-notification.md) for the
complete notification logic.

## Relations tab

![Host form - relations](../../assets/monitoring-resources/hosts/host-form-relations-purple.png)

- <ImageCounter color="#6A1B9A" num={1} disableMargin /> **Host Groups**: the [host groups](../organizing-hosts-and-services/groups.md)
  the host belongs to.
- <ImageCounter color="#6A1B9A" num={2} disableMargin /> **Host Categories**: the
  [host categories](../organizing-hosts-and-services/categories.md) the host belongs to.
- <ImageCounter color="#6A1B9A" num={3} disableMargin /> **Parent Hosts**: the hosts this host depends on physically (for example the
  switch it is connected to). When all parents are DOWN, the host is reported as UNREACHABLE instead of DOWN.
- <ImageCounter color="#6A1B9A" num={4} disableMargin /> **Child Hosts**: the hosts that depend on this host.

:::tip

Groups and categories can also be assigned automatically with
[dynamic rules](../organizing-hosts-and-services/dynamic-groups.mdx).

:::

## Data Processing tab

![Host form - data processing](../../assets/monitoring-resources/hosts/host-form-data-processing-orange.png)

- <ImageCounter color="#B45309" num={1} disableMargin /> **Acknowledgement timeout**: the duration, in minutes, after which an
  acknowledgement on this host is removed automatically. Leave it empty for no timeout.
- <ImageCounter color="#B45309" num={2} disableMargin /> **Check Freshness**: enables the freshness check of passive results.
- <ImageCounter color="#B45309" num={3} disableMargin /> **Freshness Threshold**: in seconds. If no result is received during this
  period, the engine runs the active check command.
- <ImageCounter color="#B45309" num={4} disableMargin /> **Flap Detection Enabled**: enables the detection of flapping (status changing
  too often).
- <ImageCounter color="#B45309" num={5} disableMargin /> **Low Flap Threshold** and <ImageCounter color="#B45309" num={6} disableMargin />
  **High Flap Threshold**: the thresholds, in percent of status changes, used to detect the start and end of flapping.
- <ImageCounter color="#B45309" num={7} disableMargin /> **Event Handler Enabled**: enables the event handler.
- <ImageCounter color="#B45309" num={8} disableMargin /> **Event Handler**: the command run when the status of the host changes.
- <ImageCounter color="#B45309" num={9} disableMargin /> **Args**: the arguments of the event handler command.

## Host Extended Infos tab

![Host form - extended infos](../../assets/monitoring-resources/hosts/host-form-extended-infos-teal.png)

- <ImageCounter color="#00796B" num={1} disableMargin /> **Note URL**: a URL giving more information about the host (for example a
  wiki page). It is shown as a link in the monitoring views.
- <ImageCounter color="#00796B" num={2} disableMargin /> **Note**: an optional note.
- <ImageCounter color="#00796B" num={3} disableMargin /> **Action URL**: a URL to an action related to the host (for example a
  maintenance tool).
- <ImageCounter color="#00796B" num={4} disableMargin /> **Icon**: the icon displayed for the host.
- <ImageCounter color="#00796B" num={5} disableMargin /> **Alt icon**: the text displayed if the icon cannot be shown.
- <ImageCounter color="#00796B" num={6} disableMargin /> **Geographic coordinates**: used by the geographic maps to place the host,
  in the form `Latitude,Longitude` (for example `52.37,4.89` for Amsterdam).
- <ImageCounter color="#00796B" num={7} disableMargin /> **Host severity**: the [severity](../organizing-hosts-and-services/categories.md#severities)
  of the host.
- <ImageCounter color="#00796B" num={8} disableMargin /> **Enable/disable resource**: a disabled host is kept in the configuration but
  is not exported to the poller, so it is not monitored.
- <ImageCounter color="#00796B" num={9} disableMargin /> **Comments**: a free comment.

:::note

Users who are not administrators also see an **ACL Resource Groups** field, which links the host to resource access
groups so that it is visible to them (see [Access Control Lists](../../managing-users-contacts/acl.md)).

:::

## Related pages

- [Host templates](./host-templates.md)
- [Creating hosts automatically](./create-host-automatically.md)
- [Generic actions on hosts](./generic-actions-host.md) (duplicate, mass change, enable/disable, delete)
- [Update hosts dynamically](./updating-hosts-dynamically.mdx)
- [Creating services manually](../monitoring-services/create-service-manually.md)
