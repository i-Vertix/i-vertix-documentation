---
id: dashboard-meraki
title: Meraki Dashboard
---

import Breadcrumb from "../../../src/components/Breadcrumb";

<Breadcrumb crumbs={["Reporting", "Meraki Dashboard", "Wireless"]} />

The Cisco Meraki Dashboard gives you an overview of your Cisco Meraki wireless devices (access points) and of the
quality of the wireless connections of their clients. The data is read directly from the Meraki API, using the same
API tokens as the [Cisco Meraki discovery](../monitoring-resources/discovery/meraki-discovery.mdx).

Navigate to <Breadcrumb crumbs={["Reporting", "Meraki Dashboard", "Wireless"]} /> to open the dashboard.

![Meraki Dashboard](../assets/discovery/meraki11.png)

:::info[Prerequisites]

- A Meraki API token must be configured, for example while creating a
  [Cisco Meraki discovery job](../monitoring-resources/discovery/meraki-discovery.mdx).
- The monitoring central server must be able to reach the Meraki API.

:::

## Filters

The dashboard is organized in two tabs, **List** and **Health**, which share the following filters:

- **Token** *(required)*: the Meraki API token used to query the Meraki API.
- **Organization** *(required)*: the Meraki organization to display.
- **Network**: one or more Meraki networks. Selecting a network is required for the **Health** tab.

Click the arrow on the left of the filters to collapse or expand the **Token** and **Organization** fields.

## List tab

Select a **Token** and an **Organization** to display the list of wireless devices.

![Meraki device list](../assets/discovery/meraki12.png)

Additional filters are available above the list:

- **Search (name, serial, ip)**: filters the devices by name, serial number or IP address.
- **Device status** counters (**Online**, **Alerting**, **Offline**, **Dormant**): show the number of devices per status and let you
  filter the list by device status.

The list displays the following information for each device:

| Column    | Description                                                         |
| --------- | ------------------------------------------------------------------- |
| Status    | Device status: online, offline, alerting or dormant                 |
| Name      | Device name                                                         |
| Serial    | Serial number of the device                                         |
| Model     | Device model                                                        |
| Public Ip | Public IP address of the device                                     |
| Local Ip  | Local (LAN) IP address of the device                                |
| Ethernet  | Ethernet information of the device (icon)                           |
| Monitored | Whether the device is already monitored by the monitoring system    |

### Device details

Click a device in the list to open its details. The details panel contains several tabs:

<details>
<summary>Summary</summary>

Device information (status, name, serial number, monitored state, model, location on a map, tags, firmware), Ethernet
information (LAN IP, public IP, gateway, DNS) and the SSIDs broadcast by the device.

![Device summary](../assets/discovery/meraki13.png)

</details>

<details>
<summary>Connections</summary>

The **Problematic Connection Steps** chart shows, for the selected **Timespan**, the percentage of clients that
succeeded at each connection step (association, authentication, DHCP, DNS) and the share of clients that failed at each step.

![Device connections](../assets/discovery/meraki14.png)

</details>

<details>
<summary>Usage</summary>

The **Device usage** chart shows the traffic of the device over the selected **Timespan**.

![Device usage](../assets/discovery/meraki15.png)

</details>

<details>
<summary>Clients</summary>

The **Connected clients** chart shows the number of clients connected to the device over the selected **Timespan**, with
the list of clients (description, usage, MAC address and IP address) below.

![Device clients](../assets/discovery/meraki16.png)

</details>

<details>
<summary>Channel</summary>

![Device channel](../assets/discovery/meraki17.png)

</details>

## Health tab

The **Health** tab analyzes the connection problems of the wireless clients. Select at least one **Network** before
opening the tab. Two additional filters are available:

- **Ssid**: restricts the analysis to one SSID (wireless network name).
- **Timespan**: the period to analyze.

![Health tab filters](../assets/discovery/meraki18.png)

The tab contains the following views:

### Problematic connection steps

A wireless connection goes through several steps: association, authentication, DHCP (IP address assignment) and DNS.
This chart shows how many clients succeeded at each step and where connections fail. A large drop at one step points
you to the component to check, for example the RADIUS server for authentication failures or the DHCP server for
DHCP failures.

### Connection issues by SSID

Connection problems grouped by SSID. Use this view to find out whether problems are limited to one wireless network
(for example a misconfigured guest network).

### Connection issues by client

Connection problems grouped by client device. If only some clients fail to connect while others connect without problems,
the cause is most likely on the client side (driver, configuration, credentials).

![Connection issues by client](../assets/discovery/dash1.png)

### Connection issues by AP

Connection problems grouped by access point (AP). If the failures are concentrated on one AP or a group of APs, check
these APs (placement, interference, uplink, configuration).

For each client or AP, the tables show the percentage and number of failed connections and the **Primary failure stage**.

![Connection issues by AP](../assets/discovery/dash2.png)

### Connection issues by client device type

Connection problems grouped by type of client device (for example Apple iPhone, Android, Windows): number and percentage
of affected clients and the **Primary failure stage**. Use it to find out whether a problem affects a specific device family.

![Connection issues by client device type](../assets/discovery/dash3.png)

## Add a widget to a custom view

You can add the charts of the dashboard, for example the problematic connection steps, as widgets to a custom view
(<Breadcrumb crumbs={["Home", "Custom Views"]} />).

1. Click the **Create widget on custom view** icon next to the chart title.

   ![Create widget on custom view](../assets/discovery/meraki_widget1.png)

2. Select an existing **Custom view**, or click **Create new custom view**.

   ![Select a custom view](../assets/discovery/meraki_widget2.png)

   If you create a new custom view, select the number of columns:

   ![New custom view](../assets/discovery/meraki_widget3.png)

3. Select the **Timespan**.
4. Click **Add**.

The widget is now available in the selected custom view under <Breadcrumb crumbs={["Home", "Custom Views"]} />.
