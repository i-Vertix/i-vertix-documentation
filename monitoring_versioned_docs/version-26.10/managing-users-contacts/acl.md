---
id: acl
title: ACL
---

import Breadcrumb from "../../../src/components/Breadcrumb";
import ImageCounter from "../../../src/components/ImageCounter";

Access control lists (ACL) define what non-administrator [users](contacts-users.md) of i-Vertix IT Monitoring are
allowed to see and do:

- **resources**: which hosts, services, host groups, service groups, meta services and image folders users can see,
- **menus**: which pages of the monitoring interface users can access, in read-only or read/write mode,
- **actions**: which actions users can perform on resources or on the monitoring engines (scheduling a downtime,
  exporting the configuration, ...).

Rights are not defined at user level but through [access groups](#creating-an-access-group):

- A user can belong to several access groups: the rights defined in each group are combined.
- Non-administrator users that belong to no access group have no rights at all on the monitoring platform (empty
  screen at login).
- Administrator users have all rights, even if you add them to an access group with limited rights.

ACLs are recalculated every minute, which is why it can take a moment before changes apply to a user. You can also
[reload them](#reload-acl) manually.

## Granting rights to a user

1. [Create the user](create-users-manually.md).
2. [Create an access group](#creating-an-access-group) and add the user (or one of its contact groups) to it.
3. Create access filters on [resources](#access-filters-on-resources), [menus](#access-filters-on-menus) and
   [actions](#access-filters-on-actions).
4. Link the filters to the access group, either from the access group (**Authorizations information** tab) or from
   each filter (**Linked Groups** field).

:::tip

Link access groups to [contact groups](contact-groups.md) rather than to individual users: new users then only need
to be added to the right contact group. Contact groups can also come from an [LDAP directory](../administration/authentication/ldap.mdx).

:::

## Creating an access group

1. Navigate to <Breadcrumb crumbs={["Administration", "ACL", "Access Groups"]} /> and click **Add**.
2. Fill in the **Group Information** tab:

   ![Access group - group information](../assets/managing-users/acl-access-group-general.png)

   - <ImageCounter num={1} disableMargin /> **Group Name**: the name of the access group.
   - <ImageCounter num={2} disableMargin /> **Alias**: a description of the group.
   - <ImageCounter num={3} disableMargin /> **Linked Contacts**: the users that belong to the group. Select users in
     the **Available** column and click **Add** to move them to the **Selected** column (**Remove** does the opposite).
   - <ImageCounter num={4} disableMargin /> **Linked Contact Groups**: the contact groups whose members belong to the group.
   - <ImageCounter num={5} disableMargin /> **Status**: **Enabled** or **Disabled**.

   :::warning

   Contact groups can come from the LDAP directory connected to the monitoring interface. Do not give groups created
   in the monitoring interface the same name as LDAP groups, to avoid conflicts.

   :::

3. On the **Authorizations information** tab, link the access filters to the group (if you have already created them):

   ![Access group - authorizations information](../assets/managing-users/acl-access-group-authorizations-blue.png)

   - <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Resources access**: the [access filters on resources](#access-filters-on-resources).
   - <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Menu access**: the [access filters on menus](#access-filters-on-menus).
   - <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Actions access**: the [access filters on actions](#access-filters-on-actions).

4. Click **Save**.

The list of access groups shows the number of linked contacts and contact groups and the status of each group. Use
**More actions...** to duplicate, delete, enable or disable the selected groups.

## Creating access filters on resources, menus and actions

### Access filters on resources

Access filters on resources define which objects (hosts, host groups, services, service groups, meta services and
image folders) users can see in the monitoring interface.

1. Navigate to <Breadcrumb crumbs={["Administration", "ACL", "Resources Access"]} /> and click **Add**.
2. Fill in the tabs as described below.
3. Click **Save**.

#### General Information

![Resource access - general information](../assets/managing-users/acl-resource-access-general-green.png)

- <ImageCounter color="#2E7D32" num={1} disableMargin /> **Access list name**: the name of the filter.
- <ImageCounter color="#2E7D32" num={2} disableMargin /> **Description**: a description of the filter.
- <ImageCounter color="#2E7D32" num={3} disableMargin /> **Linked Groups**: the access groups that receive the rights defined in this filter.
- <ImageCounter color="#2E7D32" num={4} disableMargin /> **Status**: enables or disables the filter.
- <ImageCounter color="#2E7D32" num={5} disableMargin /> **Comments**: comments about the filter.

#### Host Resources

![Resource access - host resources](../assets/managing-users/acl-resource-access-hosts-purple.png)

- <ImageCounter color="#6A1B9A" num={1} disableMargin /> **Hosts**: the hosts users can see. Check **Include all hosts** to include all
  hosts, including hosts created later.
- <ImageCounter color="#6A1B9A" num={2} disableMargin /> **Host Groups**: the host groups users can see. Check **Include all hostgroups**
  to include all host groups, including host groups created later.
- <ImageCounter color="#6A1B9A" num={3} disableMargin /> **Exclude hosts from selected host groups**: hosts that must not be visible
  although they belong to a selected host group (for example when only one or two hosts of a group must be hidden).

#### Service Resources and Meta Services

![Resource access - service resources](../assets/managing-users/acl-resource-access-services-orange.png)

- <ImageCounter color="#B45309" num={1} disableMargin /> **Service Groups**: the service groups users can see.

![Resource access - meta services](../assets/managing-users/acl-resource-access-meta-services-teal.png)

- <ImageCounter color="#00796B" num={1} disableMargin /> **Meta Services**: the meta services users can see.

:::info

The services of the hosts selected on the **Host Resources** tab are visible as well.

:::

#### Filters

![Resource access - filters](../assets/managing-users/acl-resource-access-filters.png)

- <ImageCounter num={1} disableMargin /> **Poller Filter**: restricts the resources to those monitored by the selected
  pollers. If no poller is selected, all pollers are taken into account.
- <ImageCounter num={2} disableMargin /> **Host Category Filter**: restricts the hosts to the selected host categories.
- <ImageCounter num={3} disableMargin /> **Service Category Filter**: restricts the services to the selected service categories.

These filters restrict the resources selected on the other tabs: only the objects matching the filters are visible.

#### Image folders

![Resource access - image folders](../assets/managing-users/acl-resource-access-image-folders-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Image folders**: the [media](../administration/parameters/media-Media.md)
  directories users can see.

The list of resource access filters shows, for each filter, whether it includes all hosts, all host groups, all service
groups and all image folders.

### Access filters on menus

Access filters on menus define which pages of the monitoring interface users can access.

1. Navigate to <Breadcrumb crumbs={["Administration", "ACL", "Menus Access"]} /> and click **Add**.
2. Fill in the form:

   ![Menu access](../assets/managing-users/acl-menu-access-form-green.png)

   - <ImageCounter color="#2E7D32" num={1} disableMargin /> **ACL Definition**: the name of the filter.
   - <ImageCounter color="#2E7D32" num={2} disableMargin /> **Alias**: a description of the filter.
   - <ImageCounter color="#2E7D32" num={3} disableMargin /> **Status**: enables or disables the filter.
   - <ImageCounter color="#2E7D32" num={4} disableMargin /> **Linked Groups**: the access groups that receive the rights defined in this filter.
   - <ImageCounter color="#2E7D32" num={5} disableMargin /> **Accessible Pages**: the tree of menus (**Home**, **Monitoring**,
     **Reporting**, **Configuration**, **Administration**) users can access (see below).
   - <ImageCounter color="#2E7D32" num={6} disableMargin /> **Comments**: comments about the filter.

3. Click **Save**.

In the **Accessible Pages** tree, expand a menu to select its sub-menus and pages:

![Menu access - accessible pages](../assets/managing-users/acl-menu-access-tree-purple.png)

- <ImageCounter color="#6A1B9A" num={1} disableMargin /> Click **+** to expand a menu (**-** to collapse it).
- <ImageCounter color="#6A1B9A" num={2} disableMargin /> Check a menu to grant access to it.
- <ImageCounter color="#6A1B9A" num={3} disableMargin /> Check a sub-menu to grant access to it.
- <ImageCounter color="#6A1B9A" num={4} disableMargin /> For configuration pages, choose the access mode: **No access**,
  **Read/Write** (users can modify the configuration) or **Read Only**.

:::warning[Parent menus]

- A parent menu must be selected to access its child menus. If users have access to a page but not to its parent
  menu, they cannot reach it through the menu, only via a direct link.
- When a new module with its own menu is installed, add its pages to the filters of the users who need them.

:::

### Access filters on actions

Access filters on actions define which actions users can perform on resources (hosts and services), on the monitoring
engines and on the configuration.

1. Navigate to <Breadcrumb crumbs={["Administration", "ACL", "Actions Access"]} /> and click **Add**.
2. Fill in the general information and check the actions you want to allow:

   ![Action access - general information](../assets/managing-users/acl-action-access-general-orange.png)

   - <ImageCounter color="#B45309" num={1} disableMargin /> **Action Name**: the name of the filter.
   - <ImageCounter color="#B45309" num={2} disableMargin /> **Description**: a description of the filter.
   - <ImageCounter color="#B45309" num={3} disableMargin /> **Linked Groups**: the access groups that receive the rights defined in this filter.
   - <ImageCounter color="#B45309" num={4} disableMargin /> to <ImageCounter color="#B45309" num={10} disableMargin />: the actions of the
     [Global Functionalities Access](#global-functionalities-access) and
     [Poller Configuration Actions / Poller Management](#poller-configuration-actions--poller-management) sections.

   ![Action access - administration and configuration](../assets/managing-users/acl-action-access-administration-configuration-teal.png)

   - <ImageCounter color="#00796B" num={1} disableMargin /> to <ImageCounter color="#00796B" num={9} disableMargin />: the actions of the
     [Administration and Configuration](#administration-and-configuration) sections.
   - <ImageCounter color="#00796B" num={10} disableMargin /> **Status**: enables or disables the filter.

3. Click **Save**.

The available actions are described below.

#### Global Functionalities Access

| #                                      | Field                                  | Associated actions                                                               |
| -------------------------------------- | -------------------------------------- | -------------------------------------------------------------------------------- |
| <ImageCounter color="#B45309" num={4} disableMargin /> | Display Top Counter                    | The monitoring overview is displayed in the banner at the top of all pages <br/>![Top counter](../assets/managing-users/overview_hosts_services.png) |
| <ImageCounter color="#B45309" num={5} disableMargin /> | Display Top Counter pollers statistics | The poller status overview is displayed on the left of the banner at the top of all pages<br/>![Poller statistics](../assets/managing-users/overview_pollers.png) |
| <ImageCounter color="#B45309" num={6} disableMargin /> | Display Poller Listing                 | Allows users to filter on the poller on the deprecated <Breadcrumb crumbs={["Monitoring", "Status Details", "Hosts"]} /> and <Breadcrumb crumbs={["Monitoring", "Status Details", "Services"]} /> pages |

#### Poller Configuration Actions / Poller Management

| #                                       | Field                            | Associated actions                                                                                                  |
| --------------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| <ImageCounter color="#B45309" num={7} disableMargin />  | Create and edit pollers          | Users can perform **Add**, **Add (advanced)** and **Duplicate** actions on remote servers and pollers, and edit them |
| <ImageCounter color="#B45309" num={8} disableMargin />  | Delete pollers                   | Users can remove remote servers and pollers from the configuration. This action cannot be undone                    |
| <ImageCounter color="#B45309" num={9} disableMargin />  | Deploy configuration             | Users can generate, test and export the configuration to remote servers and pollers, and restart their monitoring engine |
| <ImageCounter color="#B45309" num={10} disableMargin /> | Generate SNMP Trap configuration | Users can generate and export the configuration of the SNMP traps for the Centreontrapd process on pollers and restart it |

:::danger[Deleting pollers]

Before you delete a poller, check that it no longer monitors any host and that **centengine** is stopped on it.

:::

#### Global Monitoring Engine Actions (External Process Commands)

These fields are no longer in use.

#### Services Actions Access

| Field                                                         | Associated actions                                                                     |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Enable/Disable Checks for a service                           | Allows users to enable or disable checks for a service on page <Breadcrumb crumbs={["Monitoring", "Status Details", "Services"]} /> (deprecated page)                           |
| Enable/Disable Notifications for a service                    | Allows users to enable or disable notifications for a service  on page <Breadcrumb crumbs={["Monitoring", "Status Details", "Services"]} /> (deprecated page)                          |
| Acknowledge a service                                         | Allows users to [acknowledge a service](../events-alerts/managing-alarms/acknowledge.md)                                                  |
| Disacknowledge a service | Allows users to disacknowledge a service |
| Re-schedule the next check for a service                      | Allows users to [trigger a check on a service](../events-alerts/viewing-events/resources-status.md#refresh-a-status). The check is made even outside the service's check period.     |
| Re-schedule the next check for a service (Forced)             | Allows users to [trigger a check on a service](../events-alerts/viewing-events/resources-status.md#refresh-a-status). The check is made even outside the service's check period.  |
| Schedule downtime for a service                               | Allows users to [schedule downtime](../events-alerts/managing-alarms/downtimes.md)   on a service                                         |
| Add/Delete a comment for a service                            | Allows users to add or delete a [comment](../events-alerts/managing-alarms/other.md) on a service                                   |
| Enable/Disable Event Handler for a service                    | Allows users to enable or disable the event handler processing of a service in the detailed sheet of a service accessible via the <Breadcrumb crumbs={["Monitoring", "Status Details", "Services"]} /> menu (deprecated page)           |
| Enable/Disable Flap Detection of a service                    | Allows users to enable or disable flap detection of a service in the detailed sheet of a service accessible via the <Breadcrumb crumbs={["Monitoring", "Status Details", "Services"]} /> menu (deprecated page)                          |
| Enable/Disable passive checks of a service                    | Allows users to enable or disable passive checks of a service in the detailed sheet of a service accessible via the <Breadcrumb crumbs={["Monitoring", "Status Details", "Services"]} /> menu (deprecated page)                         |
| [Submit result](../events-alerts/managing-alarms/submit-status.md) for a service                                   | Allows users to modify the status of a passive service manually, until the next check                                             |
| Display executed command by monitoring engine                 | Displays the executed command for a service in its [Details panel](../events-alerts/viewing-events/resources-status.md#service-panel)                             |

#### Hosts Actions Access

| Field                                           | Associated actions                                                                  |
| ----------------------------------------------- | ----------------------------------------------------------------------------------- |
| Enable/Disable Checks for a host                | Allows users to enable or disable checks for a host on page <Breadcrumb crumbs={["Monitoring", "Status Details", "Hosts"]} /> (deprecated page)                                  |
| Enable/Disable Notifications for a host         | Allows users to enable or disable notifications for a host on page <Breadcrumb crumbs={["Monitoring", "Status Details", "Hosts"]} /> (deprecated page)                          |
| Acknowledge a host                              | Allows users to [acknowledge a host](../events-alerts/managing-alarms/acknowledge.md)                                                  |
| Disaknowledge a host                            | Allows users to disacknowledge a host                                               |
| Schedule the check for a host                   | Allows users to [trigger a check on a host](../events-alerts/viewing-events/resources-status.md#refresh-a-status). The check is made even outside the host's check period.                                     |
| Schedule the check for a host (Forced)          | Allows users to [trigger a check on a host](../events-alerts/viewing-events/resources-status.md#refresh-a-status). The check is made even outside the host's check period.   |
| Schedule downtime for a host                    | Allows users to [schedule downtime](../events-alerts/managing-alarms/downtimes.md) on a host                                         |
| Add/Delete a comment for a host                 | Allows users to add or delete a [comment](../events-alerts/viewing-events/resources-status.md#service-panel) for a host                                   |
| Enable/Disable Event Handler for a host         | Allows users to enable or disable the event handler processing of a host on page <Breadcrumb crumbs={["Monitoring", "Status Details", "Hosts"]} /> (deprecated page)            |
| Enable/Disable Flap Detection for a host        | Allows users to enable or disable flap detection of a host on page <Breadcrumb crumbs={["Monitoring", "Status Details", "Hosts"]} /> (deprecated page)                         |
| Enable/Disable Checks services of a host        | Allows users to enable or disable all service checks of a host on page <Breadcrumb crumbs={["Monitoring", "Status Details", "Hosts"]} /> (deprecated page)                     |
| Enable/Disable Notifications services of a host | Allows users to enable or disable service notifications of a host on page <Breadcrumb crumbs={["Monitoring", "Status Details", "Hosts"]} /> (deprecated page)                  |
| [Submit result](../events-alerts/managing-alarms/submit-status.md) for a host   | Allows users to modify the status of a passive host manually, until the next check                                             |

#### Administration and Configuration

| #                                      | Field                         | Associated actions                                                                 |
| -------------------------------------- | ----------------------------- | ---------------------------------------------------------------------------------- |
| <ImageCounter color="#00796B" num={1} disableMargin /> | Manage API tokens             | Users can see, create, disable and delete the [API tokens](../api/api-tokens.md) of all users |
| <ImageCounter color="#00796B" num={2} disableMargin /> | See check commands            | Users can see the check commands                                                   |
| <ImageCounter color="#00796B" num={3} disableMargin /> | Manage check commands         | Users can create, edit and delete check commands                                   |
| <ImageCounter color="#00796B" num={4} disableMargin /> | See notification commands     | Users can see the notification commands                                            |
| <ImageCounter color="#00796B" num={5} disableMargin /> | Manage notification commands  | Users can create, edit and delete notification commands                            |
| <ImageCounter color="#00796B" num={6} disableMargin /> | See discovery commands        | Users can see the discovery commands                                               |
| <ImageCounter color="#00796B" num={7} disableMargin /> | Manage discovery commands     | Users can create, edit and delete discovery commands                               |
| <ImageCounter color="#00796B" num={8} disableMargin /> | See miscellaneous commands    | Users can see the miscellaneous commands                                           |
| <ImageCounter color="#00796B" num={9} disableMargin /> | Manage miscellaneous commands | Users can create, edit and delete miscellaneous commands                           |

## Reload ACL

ACLs are recalculated automatically every minute. To apply changes immediately for connected users:

1. Navigate to <Breadcrumb crumbs={["Administration", "ACL", "Reload ACL"]} />. The page lists the **Connected users**
   with their **IP Address** and **Position** (current page).
2. Select the user(s) whose ACLs you want to reload.
3. In the **More actions...** menu, select **Reload ACL**.

{/* TODO-SCREENSHOT: assets/managing-users/acl-reload-page.png — Reload ACL page with at least one connected user listed (test system list was empty); markers: 1=user checkbox, 2=More actions... select, 3=Reload ACL column icon */}

## Troubleshooting

<details>
<summary>A user sees an empty screen after login</summary>

The user is not an administrator and belongs to no access group, or the access groups grant no menu access. Add the
user (or one of its contact groups) to an access group linked to an access filter on menus.

</details>

<details>
<summary>A user does not see some hosts or services</summary>

- Check the resource access filters linked to the user's access groups, including the **Filters** tab (pollers and
  categories restrict the visible resources).
- Wait for the next ACL calculation (every minute) or [reload the ACLs](#reload-acl).

</details>
