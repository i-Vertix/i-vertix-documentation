---
id: import-virtual-appliance
title: How to import a Virtual appliance
---

i-Vertix provides ready-to-use virtual appliances for the **Central Manager** and the **Smart Poller**.
This page explains how to import them into VMware and how to size the virtual hardware before the first start.

## i-Vertix appliances (Central Manager & Smart Poller)

The appliances are delivered in **OVA** format for VMware environments (other formats on request).
They are based on **Oracle Linux 9** with all required packages and contain a pre-installed i-Vertix system, so you can start your first monitoring quickly.

- The **Central Manager** appliance also contains the database (**MariaDB 11.8.x**).
- The **Smart Poller** appliance contains the monitoring engine and Gorgone; it has no web interface.

### Requirements

| Requirement | Value |
| ----------- | ----- |
| Hypervisor | VMware 6.7 U2 or higher (see the [full list of compatible hypervisors](../../quick-start-guide/requirements.mdx#virtualization-compatibility)) |
| Architecture | 64-bit (x86_64) |
| Web browser | Latest Google Chrome, Mozilla Firefox, Apple Safari or Microsoft Edge, screen resolution of at least 1280x768 (see [Compatibility](../before-you-start/compatibility.md)) |

<details>
<summary>Recommended virtual hardware</summary>

The resources needed for optimal performance depend on the number of hosts and services, the check intervals and the data retention.
Adding more devices, services and other configuration options increases the server and database workload, so adjustments may be necessary over time.

**Central Manager** (starting point)

| Resource | Value |
| -------- | ----- |
| CPU | 4 vCPU (\*) |
| RAM | 8 GB |
| Disk | 150 GB or greater (\*\*) |

**Smart Poller** (starting point)

| Resource | Value |
| -------- | ----- |
| CPU | 2 vCPU |
| RAM | 8 GB (\*\*\*) |
| Disk | 60 GB |

(\*) The exact number of CPUs depends on the frequency and type of checks.<br />
(\*\*) The disk space needed to store status and performance data depends on the polling interval, the number and type of checks and the data retention period.<br />
(\*\*\*) Memory depends on the frequency and type of checks.

For sizing by number of services see [Prerequisites](../before-you-start/prerequisites.mdx) and the [storage consumption estimate](../before-you-start/prerequisites.mdx#storage-consumption).

</details>

:::note

The disks of the appliances use **thin provisioning** to save as much free space as possible on the datastore (best practice).

:::

## Steps to import a VM in VMware

### Download the appliance

Download the `.ova` files using the link in the e-mail you received. Depending on your order you get an OVA for the Central Manager, an OVA for the Smart Poller, or both.

### Import the OVA in VMware

Log in to your vCenter or VMware host client and:

1. Right-click the host in the inventory and select **Create/Register VM**. The *New Virtual Machine* wizard opens.
2. On the **Select creation type** page, select **Deploy a virtual machine from an OVF or OVA file** and click **Next**.
3. On the **Select OVF and VMDK files** page, enter a unique name for the virtual machine.
4. Click the blue panel to select the OVA file to deploy. Your local file browser opens.
5. Select the downloaded `.ova` file and click **Open**. The file appears in the blue panel. Click **Next**.
6. On the **Select storage** page, select a datastore and click **Next**.
7. On the **Deployment options** page, select the network mapping, the disk provisioning (thin) and whether the virtual machine should power on after deployment. Click **Next**.
8. On the **Ready to complete** page, review the details and click **Finish**.

:::warning

Connect the VM to the correct network (port group/VLAN) of your infrastructure. The Central Manager and the Smart Pollers must be able to reach each other and the systems they monitor.

:::

:::tip

Do not power on the VM automatically after deployment: adjust the virtual hardware first (next step).

:::

### Configure the virtual hardware

Once the OVA has been imported, adjust CPU, memory and network to your requirements:

![VMware - Edit Settings](../../assets/installation/VMW_machine.png)

1. Browse to the virtual machine in the vSphere Client.
2. Right-click it and select **Edit Settings**.
3. Set the **CPU** resources.
4. Set the **Memory** resources.
5. Check the **Network adapter** (port group/VLAN).
6. Click **OK**.

### Start the VM

Start the VM and wait for the login prompt in the console.

![Console login prompt](../../assets/setup-startup-central-poller/console-login.png)

Now you can [log in via the VMware console](./first-login.md) and configure the network.
