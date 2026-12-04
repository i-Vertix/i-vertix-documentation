---
id: dependencies
title: Dependencies
---

import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

Dependencies describe how your monitored objects rely on each other. They serve two purposes:

- **reduce the number of alerts**: when a central component fails, you are notified about the root cause only, not
  about every object that depends on it,
- **direct alerts to the right people**: the team responsible for the failing component receives the notification.

There are two kinds of dependencies:

| Kind                     | Description                                                                                                         | Example                                                                                       |
|--------------------------|---------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------|
| **Physical** dependency  | Network path between hosts, defined with parent/child relations. Only available for hosts.                          | A switch is located downstream of a router and upstream of a set of servers.                 |
| **Logical** dependency   | Functional relation between objects that may be of different types (hosts, services, groups, meta-services).      | Access to a website that uses LDAP authentication depends on the status of the LDAP server. |

## Physical dependencies

Physical dependencies take the physical links between devices into account. They are defined with **parent** and
**child** hosts. When all parents of a host are unavailable, the monitoring engine considers the host **UNREACHABLE**
instead of **DOWN**, and does not send DOWN notifications for it.

Open the host in <Breadcrumb crumbs={["Configuration", "Hosts", "Hosts"]} /> and go to the **Relations** tab.

![Host relations tab](../../assets/managing-notifications/host-relations-parent-child.png)

- <ImageCounter num={1} disableMargin /> **Relations** tab of the host form.
- <ImageCounter num={2} disableMargin /> **Parent Hosts**: the selected hosts are parents of this host (located upstream). If all parent hosts become unavailable or unreachable, this host is considered unreachable.
- <ImageCounter num={3} disableMargin /> **Child Hosts**: this host becomes the parent of the selected hosts.

:::note

- Parent/child relations can only be defined between hosts monitored by the same poller.
- **All** parents of a host must be in a Not-OK status for the host to be considered unreachable. As long as one path
  to the host is available, the monitoring engine continues to monitor it normally.

:::

## Logical dependencies

Logical dependencies link objects that rely on each other functionally. For example, a service checks access to a web
page that requires LDAP authentication. If the LDAP server is down, the web page is not accessible either; in this
situation only the LDAP problem should be notified, not the web page.

A logical dependency always involves:

- one or more **master** objects, whose status controls the dependency,
- one or more **dependent** objects, whose checks and/or notifications are suspended when the master is in one of the
  selected failure statuses.

:::info[Failure criteria mean "do not ... if"]

The failure criteria define the statuses of the **master** object in which the dependent objects are **not** checked
(**Execution Failure Criteria**) or **not** notified (**Notification Failure Criteria**). For example, checking
*Critical* in **Notification Failure Criteria** means: "do not notify the dependent objects if the master is Critical".

:::

The dependency menus are located in <Breadcrumb crumbs={["Configuration", "Notifications", "Dependencies"]} />. Choose the type of master object, then click **Add**:

<Tabs queryString="dependency-type">
<TabItem value="hosts" label="Hosts">

Navigate to <Breadcrumb crumbs={["Configuration", "Notifications", "Dependencies", "Hosts"]} /> and click **Add**.

One or more master hosts control the execution and notification of dependent hosts. You can also control dependent
services from master hosts.

![Host dependency form](../../assets/managing-notifications/dependency-hosts-form-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Name**: name of the dependency.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Description**: description of the dependency.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Parent relationship**: if enabled, the dependency is not taken into account when the master host itself depends on an unavailable object (dependency inheritance).
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Execution Failure Criteria**: statuses of the master host(s) (**Up**, **Down**, **Unreachable**, **Pending**, or **None**) that prevent the checks of the dependent hosts or services.
- <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Notification Failure Criteria**: statuses of the master host(s) (**Ok/Up**, **Down**, **Unreachable**, **Pending**, or **None**) that prevent notifications for the dependent hosts or services.
- <ImageCounter color="#1F5FA8" num={6} disableMargin /> **Host Names**: the master host(s).
- <ImageCounter color="#1F5FA8" num={7} disableMargin /> **Dependent Host Names**: the dependent hosts.
- <ImageCounter color="#1F5FA8" num={8} disableMargin /> **Dependent Services**: the dependent services.
- <ImageCounter color="#1F5FA8" num={9} disableMargin /> **Comments**: an optional comment.

</TabItem>
<TabItem value="services" label="Services">

Navigate to <Breadcrumb crumbs={["Configuration", "Notifications", "Dependencies", "Services"]} /> and click **Add**.

One or more master services control the execution and notification of dependent services. You can also control
dependent hosts from master services.

![Service dependency form](../../assets/managing-notifications/dependency-services-form-green.png)

- <ImageCounter color="#2E7D32" num={1} disableMargin /> **Name**: name of the dependency.
- <ImageCounter color="#2E7D32" num={2} disableMargin /> **Description**: description of the dependency.
- <ImageCounter color="#2E7D32" num={3} disableMargin /> **Parent relationship**: if enabled, the dependency is not taken into account when the master service itself depends on an unavailable object (dependency inheritance).
- <ImageCounter color="#2E7D32" num={4} disableMargin /> **Execution Failure Criteria**: statuses of the master service(s) (**Ok**, **Warning**, **Unknown**, **Critical**, **Pending**, or **None**) that prevent the checks of the dependent objects.
- <ImageCounter color="#2E7D32" num={5} disableMargin /> **Notification Failure Criteria**: statuses of the master service(s) that prevent notifications for the dependent objects.
- <ImageCounter color="#2E7D32" num={6} disableMargin /> **Services**: the master service(s).
- <ImageCounter color="#2E7D32" num={7} disableMargin /> **Dependent Services**: the dependent services.
- <ImageCounter color="#2E7D32" num={8} disableMargin /> **Dependent Hosts**: the dependent hosts.
- <ImageCounter color="#2E7D32" num={9} disableMargin /> **Comments**: an optional comment.

</TabItem>
<TabItem value="hostgroups" label="Host groups">

Navigate to <Breadcrumb crumbs={["Configuration", "Notifications", "Dependencies", "Host Groups"]} /> and click **Add**.

A master host group controls the execution and notification of the dependent host groups.

![Host group dependency form](../../assets/managing-notifications/dependency-hostgroups-form-purple.png)

- <ImageCounter color="#6A1B9A" num={1} disableMargin /> **Name**: name of the dependency.
- <ImageCounter color="#6A1B9A" num={2} disableMargin /> **Description**: description of the dependency.
- <ImageCounter color="#6A1B9A" num={3} disableMargin /> **Parent relationship**: if enabled, the dependency is not taken into account when the master host group itself depends on an unavailable object.
- <ImageCounter color="#6A1B9A" num={4} disableMargin /> **Execution Failure Criteria**: statuses of the master host group(s) that prevent the checks of the dependent host groups.
- <ImageCounter color="#6A1B9A" num={5} disableMargin /> **Notification Failure Criteria**: statuses of the master host group(s) that prevent notifications for the dependent host groups.
- <ImageCounter color="#6A1B9A" num={6} disableMargin /> **Host Groups Name**: the master host group(s).
- <ImageCounter color="#6A1B9A" num={7} disableMargin /> **Dependent Host Groups Name**: the dependent host group(s).
- <ImageCounter color="#6A1B9A" num={8} disableMargin /> **Comments**: an optional comment.

</TabItem>
<TabItem value="servicegroups" label="Service groups">

Navigate to <Breadcrumb crumbs={["Configuration", "Notifications", "Dependencies", "Service Groups"]} /> and click **Add**.

A master service group controls the execution and notification of the dependent service groups.

![Service group dependency form](../../assets/managing-notifications/dependency-servicegroups-form-orange.png)

- <ImageCounter color="#B45309" num={1} disableMargin /> **Name**: name of the dependency.
- <ImageCounter color="#B45309" num={2} disableMargin /> **Description**: description of the dependency.
- <ImageCounter color="#B45309" num={3} disableMargin /> **Parent relationship**: if enabled, the dependency is not taken into account when the master service group itself depends on an unavailable object.
- <ImageCounter color="#B45309" num={4} disableMargin /> **Execution Failure Criteria**: statuses of the master service group(s) that prevent the checks of the dependent service groups.
- <ImageCounter color="#B45309" num={5} disableMargin /> **Notification Failure Criteria**: statuses of the master service group(s) that prevent notifications for the dependent service groups.
- <ImageCounter color="#B45309" num={6} disableMargin /> **Servicegroups**: the master service group(s).
- <ImageCounter color="#B45309" num={7} disableMargin /> **Dependent Servicegroups**: the dependent service group(s).
- <ImageCounter color="#B45309" num={8} disableMargin /> **Comments**: an optional comment.

</TabItem>
<TabItem value="metaservices" label="Meta-services">

Navigate to <Breadcrumb crumbs={["Configuration", "Notifications", "Dependencies", "Meta Services"]} /> and click **Add**.

A master meta-service controls the execution and notification of the dependent meta-services.

![Meta-service dependency form](../../assets/managing-notifications/dependency-metaservices-form-teal.png)

- <ImageCounter color="#00796B" num={1} disableMargin /> **Name**: name of the dependency.
- <ImageCounter color="#00796B" num={2} disableMargin /> **Description**: description of the dependency.
- <ImageCounter color="#00796B" num={3} disableMargin /> **Parent relationship**: if enabled, the dependency is not taken into account when the master meta-service itself depends on an unavailable object.
- <ImageCounter color="#00796B" num={4} disableMargin /> **Execution Failure Criteria**: statuses of the master meta-service(s) that prevent the checks of the dependent meta-services.
- <ImageCounter color="#00796B" num={5} disableMargin /> **Notification Failure Criteria**: statuses of the master meta-service(s) that prevent notifications for the dependent meta-services.
- <ImageCounter color="#00796B" num={6} disableMargin /> **Meta Service Names**: the master meta-service(s).
- <ImageCounter color="#00796B" num={7} disableMargin /> **Dependent Meta Service Names**: the dependent meta-service(s).
- <ImageCounter color="#00796B" num={8} disableMargin /> **Comments**: an optional comment.

</TabItem>
</Tabs>

Click **Save** to create the dependency.

:::warning[Export the configuration]

Dependencies are evaluated by the monitoring engine. They only take effect after you
[export the configuration](../../monitoring-resources/export-configuration.mdx) of the pollers concerned.

:::

## Examples

The following examples illustrate typical use cases.

### Services dependencies

A service runs a Selenium scenario that logs in to a web application. The credentials are stored in a MariaDB
database. If the database server does not respond, the scenario cannot complete: a logical dependency is needed
between the Selenium service and the service that checks the MariaDB server.

Since the scenario cannot run properly, no meaningful performance data can be collected either. Therefore, both the
notifications **and** the checks of the Selenium service should be suspended.

Navigate to <Breadcrumb crumbs={["Configuration", "Notifications", "Dependencies", "Services"]} /> and click **Add**:

1. Enter the name and the description of the dependency.
2. In **Execution Failure Criteria** and **Notification Failure Criteria**, check **Warning**, **Critical**, **Unknown** and **Pending**.
3. In the **Services** list, select the service that checks the MariaDB server.
4. In the **Dependent Services** list, select the service that runs the Selenium scenario.
5. Click **Save**.

From now on, while the MariaDB service is Warning, Critical, Unknown or Pending, the Selenium service is neither
executed nor notified, until the master service is OK again.

### Hosts dependencies

Two hosts A and B form a cluster. A third host C centralizes the information of the cluster.

If host A or host B has a Not-OK status, the services of host C are automatically Not-OK as well. A dependency is
needed to prevent the notifications of host C when host A or host B fails. However, the performance data of host C must
still be collected, so the checks of host C continue.

Navigate to <Breadcrumb crumbs={["Configuration", "Notifications", "Dependencies", "Hosts"]} /> and click **Add**:

1. Enter the name and the description of the dependency.
2. In **Notification Failure Criteria**, check **Down**, **Unreachable** and **Pending**.
3. In the **Host Names** list, select host A.
4. In the **Dependent Host Names** list, select host C.
5. Click **Save**.

Repeat this operation for host B.

### Service groups dependencies

An ERP application relies on a set of Oracle services. Two service groups are created:

- the **Oracle Application** group,
- the **ERP Application** group.

If the Oracle services become critical, the ERP services are automatically critical as well. A dependency prevents
the checks and notifications of the ERP services while the Oracle application is Not-OK.

Navigate to <Breadcrumb crumbs={["Configuration", "Notifications", "Dependencies", "Service Groups"]} /> and click **Add**:

1. Enter the name and the description of the dependency.
2. In **Execution Failure Criteria** and **Notification Failure Criteria**, check **Critical** and **Pending**.
3. In the **Servicegroups** list, select the service group **Oracle Application**.
4. In the **Dependent Servicegroups** list, select the service group **ERP Application**.
5. Click **Save**.

## Related pages

- [How notifications work](./how-notifications-works.md)
- [Possible statuses of a resource](../viewing-events/concepts.md)
