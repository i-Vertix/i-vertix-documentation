---
id: vmware-os-discovery
title: VMware integrated OS Discovery
---

import Breadcrumb from "../../../../src/components/Breadcrumb";

The *VMware integrated OS Discovery* extends the [VMware discovery](./vmware-discovery.mdx):
after the virtual environment has been scanned, you can assign operating system templates (e.g. Windows or Linux via SNMP)
to the discovered virtual machines and create OS-level hosts for many VMs at once.
This way the VMs are not only monitored through VMware, but also directly at the operating system level, in a more granular and accurate way.

The OS discovery covers the last two steps of the VMware job wizard: **OS Discovery** and **OS Sync**.

## Prerequisites

- A [VMware discovery job](./vmware-discovery.mdx) that has been run successfully.
- The plugins containing the OS templates you want to use are installed from the [Plugin Store](../plugin-packs.mdx).
- The VMs are reachable from the poller with the protocol of the selected template (e.g. SNMP enabled with the configured community and version).

## Start the OS discovery

1. Navigate to <Breadcrumb crumbs={["Configuration", "Hosts", "Discovery Jobs"]} /> and open the results of your VMware discovery job.

    ![VMware scans](../../assets/discovery/vmware_scans.png)

2. In the *Tree View*, click the **OS Discovery** button in the top right corner.

    ![OS discovery button](../../assets/discovery/os_discovery_button.png)

## OS Discovery

The view lists all discovered VMs. Filters on **Power State** and **Guest State** are pre-applied to show powered-on and running machines,
and the status filters **new** and **existing (ip)** show the VMs waiting to be monitored and those with an already existing IP address.

![OS discovery list](../../assets/discovery/os_discovery1.png)

### Filters

The available filters are **Virtual Machine**, **OS Type**, **Power State**, **Guest State**, **Folder**, **Datacenter**, **ESXi Host IP** and **Status**.

| Filter | Values |
| ------ | ------ |
| **Power State** | Powered on, Powered off, Suspended |
| **Guest State** | Running, Not running, Shutting down, Stand by, Resetting, Unknown |
| **Status** | **new**: highlighted in green, not yet monitored at OS level · **existing (ip)**: a host with the **same IP address** already exists, it is likely already monitored · **existing**: a host with the **same IP address and host name** already exists, it is likely already monitored |

![OS discovery filters](../../assets/discovery/os_discovery2.png)

### Templates and credentials

In the **Configuration** section:

1. Select the **VMs**.
2. Assign the matching **template** to the selected VMs.
3. Select the **credentials** used to communicate with the hosts, or create new ones.

![Templates and credentials](../../assets/discovery/os_discovery3.png)

4. Optionally select **additional services** or a general **connectivity check**.

![Additional services](../../assets/discovery/os_discovery4.png)

:::note[Creating credentials]

The first time you run the OS discovery, no credentials exist yet. Create them by clicking the **+** button next to the *Credential* field;
they can then be selected directly. Depending on the protocol, you need to enter the corresponding information (version, community, certificate, username, password, ...).

![Create credential](../../assets/discovery/os_discovery6.png)

:::

:::warning[Same credentials for all selected VMs]

The selected template and credential are applied to all selected VMs.
If you use for example the Windows SNMP template with SNMP version 2c, all servers you choose to monitor must have SNMP enabled with the same community and version.

:::

:::tip

You can also automate the discovery of additional services: for example, in addition to the default monitored `C:` drive, you can add other existing disks.

:::

### Relations and host groups

In the **Host relation** section:

- **Target Poller**: the hosts are created on this poller.
- **Access Groups**: the created hosts are assigned to these access groups. Only users assigned to these groups can see or manage the created hosts.
- **Hostgroups**: the created hosts are added to the selected host groups.

![Relations and host groups](../../assets/discovery/os_discovery5.png)

Click **Next** to continue with the OS sync.

## OS Sync

The **OS Sync** step lists the previously selected VMs. The filters **New** and **Running** are pre-applied.

![OS sync](../../assets/discovery/os_discovery7.png)

| Column | Description |
| ------ | ----------- |
| **Hostname** | Host name of the host to create |
| **Virtual Machine** | Name of the VM |
| **IP** | IP address of the VM |
| **PS** | Power state of the VM |
| **GS** | Guest state of the VM |
| **Connectivity** | <span style={{color:'#e00b3d'}}>X</span> request failed, <span style={{color:'#88b917'}}>✓</span> request succeeded |
| **Templates** | Templates assigned to the host |
| **Status** | Result status |

Before synchronizing, the OS sync verifies the connectivity and checks whether the configured settings work.
Select the VMs to add to the monitoring and synchronize them, then [export the configuration](../export-configuration.mdx) to the poller.

:::warning[Export the configuration]

The new hosts are only monitored once the configuration has been **exported to the poller(s)**.

:::

### Host details

Click a host to open a popup with information about the VM. The popup has the following tabs:

**Scan results**: information about the VM. You can change the host name, alias and IP address.

![Scan results](../../assets/discovery/os_discovery8.png)

**Host templates**: the host templates associated with the host. To replace them or add more templates, click **+ Host Template**.

![Host templates](../../assets/discovery/os_discovery9.png)

**Service discovery**: template rules can also associate additional services, detected during the discovery, with the host. Manual changes are possible.
This tab is only available if the template rules of the job are configured to detect additional services (in addition to the default ones).

![Service discovery](../../assets/discovery/os_discovery10.png)

### Linked hosts

The OS discovery recognizes hosts that are already monitored (**linked hosts**) and excludes them from the list of results.

Some VMs may already be monitored because they were added previously through other methods.
The discovery compares IP addresses and host names of the scanned VMs with the monitored hosts. To link them:

**Automatically link virtual machines**

1. Select the VMs showing the link symbol.
2. Click **Link Existing Hosts**.

![Link existing hosts](../../assets/discovery/os_discovery12.png)

**Manually link a virtual machine**

1. Click the link symbol of the VM.
2. Select the corresponding host and click **Link**.

![Link manually](../../assets/discovery/os_discovery13.png)
