---
id: map-types
title: Overview
---

import Breadcrumb from "../../../src/components/Breadcrumb";

i-Vertix Maps visualize the **health status of hosts and services** and can also display **performance indicators** in **near real time**.
Use maps on wall screens of a network operations center, in custom views or simply as a graphical entry point to drill down into problems:
the color of every object on a map immediately shows where something is wrong.

Three types of maps are available:

| Map type                                       | Background                                     | Typical use case                                                            | Configured in                                                              |
| ---------------------------------------------- | ---------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| [Graphical (normal)](#graphical-normal-map)    | Static image (or plain white)                  | Floor plans, rack views, network diagrams, service overviews                | <Breadcrumb crumbs={["Configuration", "Maps"]} />                          |
| [Geographical](#geographical-map)              | Interactive world map (OpenStreetMap)          | Geographically distributed sites, branches, WAN links                       | <Breadcrumb crumbs={["Configuration", "Maps"]} />                          |
| [Topology](#topology-map)                      | Generated automatically from host relations    | Network topology, root-cause analysis of unreachable devices                | <Breadcrumb crumbs={["Monitoring", "Maps", "Topology Maps"]} />            |

All map types are displayed in <Breadcrumb crumbs={["Monitoring", "Maps", "Maps"]} /> and can also be added as widgets to custom views.

## Graphical (normal) map

This type of map lets you upload an image (such as a campus, building or floor plan, a rack picture or a screenshot of a Visio network diagram)
and use it as a static background, on which you can place monitored hosts, services, host groups, service groups, gadgets and links to other maps.

- Supported background image formats are **.jpg**, **.png**, **.tiff** and **.bmp**.
- Without a custom background, the map uses an all-white background.
- A shortcut (nested map) to another map can be placed on the map, which allows you to build drill-down hierarchies (e.g. *Country* → *Site* → *Floor* → *Rack*).

![Graphical Map](../assets/maps/map_normal.png)

Graphical maps are configured in <Breadcrumb crumbs={["Configuration", "Maps"]} /> and viewed in <Breadcrumb crumbs={["Monitoring", "Maps", "Maps"]} />.

## Geographical map

This type of map shows the position of monitored hosts and services on a **dynamic geographical** map.
It is useful to display geographically distributed networks, for example the branches of a company or the sites of a WAN.
Geolocation is performed through an integration with `openstreetmap.org` via its APIs.

Objects that are placed close to each other are automatically grouped depending on the zoom level, see [grouped resources](./visualize-maps.mdx#grouped-resources).

![Geographical Map](../assets/maps/map_geo.png)

Geographical maps are configured in <Breadcrumb crumbs={["Configuration", "Maps"]} /> and viewed in <Breadcrumb crumbs={["Monitoring", "Maps", "Maps"]} />.

:::tip

The [Cisco Meraki discovery](../monitoring-resources/discovery/meraki-discovery.mdx) can place discovered devices with coordinates directly on a geographical map.
Create the geographical map before running the discovery.

:::

## Topology map

Topology maps display the interconnection between monitored devices (hosts), along with the current status of each device.
The map is generated automatically from the parent/child relations of your hosts - you do not need to place any objects manually.

This map type is useful to visualize network or reachability problems: when a parent device goes down, all its children become *unreachable*,
which makes it easy to spot the root cause of an outage.

:::info[Host relations are required]

For this map to work properly, parent/child relations of hosts need to be configured.

Such relations are managed automatically when hosts are discovered with the [Network Topology discovery](../monitoring-resources/discovery/nedi.mdx)
or the [VMware discovery](../monitoring-resources/discovery/vmware-discovery.mdx).
To configure relations manually, navigate to <Breadcrumb crumbs={["Configuration", "Hosts", "Hosts"]} />, open the host to configure,
switch to the `Relations` tab and choose the parent or child hosts.

:::

![Topology Map](../assets/maps/map_topology.png)

Topology maps are created and viewed in <Breadcrumb crumbs={["Monitoring", "Maps", "Topology Maps"]} />.

## Next steps

- [Add a new map](./managing-maps.mdx): create graphical, geographical and topology maps
- [Place and modify objects on a map](./edit-maps.mdx): add hosts, services, lines and gadgets to a map
- [Use and display maps](./visualize-maps.mdx): understand object colors, popups and map widgets
