---
id: host-discovery
title: Network Scan
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

The *Network Scan* discovery is a basic discovery based on **nmap** and **SNMP**.
It scans a network subnet for pingable devices, tries to access them via SNMP and proposes monitoring templates for every device it finds.
Use it to quickly onboard servers and devices of a subnet when you do not need the full layer 2/3 topology of the
[Network Topology discovery](./nedi.mdx).

To create a new network scan job, open the [job creation dialog](./description.mdx#create-discovery-jobs)
in <Breadcrumb crumbs={["Configuration", "Hosts", "Discovery Jobs"]} /> and select `Network Scan`.

The job wizard consists of four steps: [Settings](#settings), [SNMP Scan](#snmp-scan), [Template Rules](#template-rules) and [Finalize](#finalize).

## Job settings

### Settings

![Network scan settings](../../assets/discovery/network-scan-settings.png)

#### Main Settings

- <ImageCounter num={1} disableMargin /> **Job Name** (required): use a meaningful name for the discovery job.
- <ImageCounter num={2} disableMargin /> **Poller** (required): select the poller that performs the scan. The poller must be able to reach the scanned network.
- <ImageCounter num={3} disableMargin /> **Network Subnet** (required): the network to scan, in CIDR notation (e.g. `10.10.100.0/23`).
- <ImageCounter num={4} disableMargin /> **Hostname Prefix** (optional): a prefix added to the host names of the discovered hosts,
  for example to "tag" them. Prefix and host name are joined with `_`.

#### Access

- <ImageCounter num={5} disableMargin /> **Access Groups**: the access groups that can view and modify this job and all the hosts it discovers.

#### Host Search Scope

- <ImageCounter num={6} disableMargin /> **Pollers**: the pollers that are used to search for already existing hosts.
  This avoids creating duplicate hosts in multi-poller setups. See [host search scope](./cloud-discovery/cloud-discovery-wizard.mdx#basic-information) for details.

#### Excluded IP addresses

To exclude IP addresses from the scan, click <ImageCounter num={7} disableMargin /> **+ Excluded IP/Range**,
enter the IP address or IP address range that must not be scanned and click **Save**.
The excluded addresses are listed in the *Excluded IP* section.

![Exclude IP](../../assets/discovery/excludeip.png)

:::tip

Exclude addresses of devices you do not want to monitor (e.g. DHCP ranges of client workstations) to keep the results list clean.

:::

Click **Next** to go to the next step.

### SNMP Scan

In this step you enter the SNMP credentials that are used to query the discovered hosts.

- Enter one or more **SNMP communities** (or SNMPv3 credentials) that are used to query the hosts.
- **Supported versions** are SNMPv1, SNMPv2c and SNMPv3.
- The job tries all configured credentials until it finds a match.

![SNMP scan](../../assets/discovery/snmp_scan.png)

:::note

Devices that are reachable but do not answer to any of the configured SNMP credentials are still found by nmap,
but they are marked with a failed SNMP check in the results and usually cannot be mapped to a monitoring template.

:::

### Template Rules

Template rules map the discovered devices to monitoring host templates.
The mapping rules are preconfigured and maintained by i-Vertix and come along with the plugins installed from the [Plugin Store](../plugin-packs.mdx).

![Template rules](../../assets/discovery/template_rules.png)

:::note[Missing template rules]

It can happen that some template rules are missing. In such a case:

1. **Download the relevant plugin** from the [Plugin Store](../plugin-packs.mdx) and install it.
2. Click **Reset** to add the template rules included in the plugin you have just installed to the template rule list.

If the template rule is still not available, contact support@i-vertix.com.

:::

### Finalize

Save the job. When **Start Job directly after saving** is enabled, the scan starts immediately; otherwise you can start it later from the
[discovery job list](./description.mdx#manage-discovery-jobs).

![Finalize](../../assets/discovery/finalize_host_discovery.png)

## View the results of a discovery job

Normally, a `/24` subnet is scanned in 120 seconds or less. Once the scan completes, the results are shown.
Which results are displayed depends on host reachability, template rule mapping, SNMP reachability and the applied status filters.

![Result filters](../../assets/discovery/filter_host_discovery.png)

### Filters

The available filters are **Vendor**, **OS**, **Type** and **Status**.
If **Show SNMP Failed** is selected, all devices on which SNMP requests have failed are shown as well.

By default, the status filters **new** and **existing (ip)** are applied.

| Status | Meaning |
| ------ | ------- |
| **new** | Highlighted in green. The SNMP connection was established and matching templates were assigned. Select these hosts and click **Add to Monitoring** to start monitoring them. |
| **existing (ip)** | A host with the **same IP address** already exists. The host is likely already monitored. |
| **existing** | A host with the **same IP address and host name** already exists. The host is likely already monitored. |
| **conflict** | A host with the **same host name** already exists, or **the host does not have any host name**. To resolve the conflict, enter or modify the host name. |
| **excluded** | The host was excluded from the discovery (*Excluded host*). |
| **no template assigned** | The host did not match any template rule. Amend the discovery job and assign a new template rule, or add the host manually. |

### Result columns

![Example result](../../assets/discovery/example_host_discovery.png)

Depending on the host type, the scan provides different information:

| Column | Description |
| ------ | ----------- |
| **IP** | IP address of the host |
| **Hostname** | Host name |
| **Vendor** | Brand/manufacturer of the host |
| **OS** | Operating system of the host |
| **OS%** | Match percentage between the detected operating system and the template rules |
| **Nmap Type** | Device type assigned to the host by nmap |
| **SNMP Type** | Device type detected via SNMP |
| **SNMP** | <span style={{color:'#e00b3d'}}>X</span> SNMP request failed, <span style={{color:'#88b917'}}>✓</span> SNMP request succeeded |
| **Desc** | Host description |
| **Templates** | Templates assigned to the host |
| **Status** | Result status (see [filters](#filters)) |

### Host details

Click a host to open its details. The details are organized in tabs:

**Scan results**: information collected by the nmap and SNMP scans. If the host is not yet monitored, the **Hostname** field can be changed.

![Scan result](../../assets/discovery/scan_result_host_discovery.png)

**Host templates**: the host templates assigned to the host by the template rules. To replace them or add more templates, click **+ Host Template**.

![Host templates](../../assets/discovery/host_templates_host_discovery.png)

**Service discovery**: available if the template rules of the job are configured to detect additional services (in addition to the default ones).
For example, when the discovery finds a Windows host, the disk `C:` is monitored by default; this tab shows additional disks that were detected,
so you can select the ones you want to monitor.

![Service discovery](../../assets/discovery/service_discovery_host_discovery.png)

Click **Save** to save your changes.

## Add hosts to the monitoring

1. Select the hosts you want to monitor (usually with status **new**).
2. Click **+ Add to Monitoring**.
3. [Export the configuration](../export-configuration.mdx) to the pollers.

![Add to monitoring](../../assets/discovery/add_monitoring_host_discovery.png)

:::warning[Export the configuration]

The new hosts are only monitored once the configuration has been **exported to the poller(s)**.

:::
