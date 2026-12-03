---
id: create-host-automatically
title: Creating hosts automatically
---

import Breadcrumb from "../../../../src/components/Breadcrumb";

Creating hosts one by one is fine for a handful of devices, but for a complete infrastructure you should let i-Vertix
find and create them for you. The **Host Discovery** scans your networks, virtualization platforms and cloud accounts,
matches every discovered device with the right monitoring templates and creates the hosts (and their services) in a
few clicks.

## Prerequisites

Before you run a discovery, make sure that:

- the [Plugin Packs](../plugin-packs.mdx) for the technologies you want to monitor are installed: the discovery uses
  their host templates and discovery rules to configure the new hosts;
- the devices can be reached from the poller that runs the discovery and the monitoring protocols (SNMP, SSH, WinRM,
  API, ...) are allowed by the firewalls in between;
- you have the required credentials (SNMP communities or SNMP v3 users, SSH or WinRM accounts, API tokens, a read-only
  vCenter user, ...).

See the [requirements on the Monitoring Host page](./monitoring-host.md#requirements) for details.

## Choose a discovery type

Discovery jobs are managed in <Breadcrumb crumbs={["Configuration", "Hosts", "Discovery Jobs"]} />.
The following discovery types are available:

| Discovery type | Use it to discover | Documentation |
| --- | --- | --- |
| Network Scan | Any reachable host in a network, subnet or IP range (hostname, open ports, operating system) | [Network Scan](../discovery/host-discovery.md) |
| Network Topology | Layer 2 / layer 3 network devices and their topology | [Network Topology](../discovery/nedi.mdx) |
| VMware | Datacenters, clusters, ESX hosts, datastores and virtual machines | [VMware discovery](../discovery/vmware-discovery.mdx) |
| Cisco Meraki | The Meraki devices of your organization | [Cisco Meraki discovery](../discovery/meraki-discovery.mdx) |
| Cloud (AWS, Azure, ...) | Cloud resources | [Cloud discovery](../discovery/cloud-discovery/cloud-discovery-wizard.mdx) |

The [discovery overview](../discovery/description.mdx#host-discovery) explains the common workflow of all discovery
types.

## How it works

1. **Create a discovery job**: choose the discovery type, the poller that runs the scan, what to scan and the
   credentials to use.
2. **Run the job**: the results are stored and can be reviewed at any time.
3. **Review the results**: every discovered device is matched with host templates by *template rules*. Check the
   proposed templates, names and addresses and adjust them if needed.
4. **Add the hosts to the monitoring**: select the results you want to monitor and create the hosts. Their services
   are created automatically from the host templates.
5. [Export the configuration](../export-configuration.mdx) of the pollers.

:::info[Export the configuration]

The new hosts are only monitored after the configuration of their poller has been
[exported](../export-configuration.mdx).

:::

:::tip

After the hosts have been created, you can keep them organized and up to date automatically:

- assign them to host groups and categories with [dynamic groups](../organizing-hosts-and-services/dynamic-groups.mdx);
- set fields such as severity, timezone, macros or notification settings with
  [host configuration rules](./updating-hosts-dynamically.mdx);
- find additional services (disks, interfaces, ...) with the [service discovery](../discovery/service-discovery.mdx).

:::

## Related pages

- [Creating hosts manually](./create-host-manually.md): for single hosts or devices that cannot be discovered
- [Creating services automatically](../monitoring-services/create-service-automatically.md)
