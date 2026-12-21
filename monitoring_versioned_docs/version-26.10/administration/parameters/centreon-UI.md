---
id: centreon-UI
title: Centreon UI
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Administration", "Parameters", "Centreon UI"]} />

The **Centreon UI** page contains the general options of the i-Vertix monitoring web interface: notification
inheritance, page sizes, session duration, refresh intervals, sort order of problems, proxy, chart options,
autologin and time zone. Changes apply to all users after you click **Save**.

## General options

![Centreon UI - general options](../../assets/administration/centreon-ui/centreon-ui-general-options.png)

- <ImageCounter num={1} disableMargin /> **Directory**: the directory where the monitoring web application is installed
  (by default `/usr/share/centreon/`).
- <ImageCounter num={2} disableMargin /> **Contacts & Contact groups method calculation**: defines how the notification
  inheritance of contacts and contact groups is calculated for hosts and services: **Vertical Inheritance Only**,
  **Closest Value** or **Cumulative inheritance**. See
  [Configuring notifications](../../events-alerts/managing-notifications/configuring-notification.md) for details.
- <ImageCounter num={3} disableMargin /> **Limit per page (default)**: number of objects displayed per page in the
  **Configuration** menu lists.
- <ImageCounter num={4} disableMargin /> **Limit per page for Monitoring**: number of objects displayed per page in the
  **Monitoring** menu.
- <ImageCounter num={5} disableMargin /> **Graph per page for Performances**: maximum number of charts displayed on the
  performance graphs page.
- <ImageCounter num={6} disableMargin /> **Number of elements loaded in select**: maximum number of elements loaded at
  once in the selection lists of forms.
- <ImageCounter num={7} disableMargin /> **Sessions Expiration Time**: maximum duration of an inactive session, in minutes.
- <ImageCounter num={8} disableMargin /> **Refresh Interval for statistics**: refresh interval of the statistics pages, in seconds.
- <ImageCounter num={9} disableMargin /> **Refresh Interval for monitoring**: refresh interval of the objects on the
  monitoring pages, in seconds.
- <ImageCounter num={10} disableMargin /> **Sort by** and <ImageCounter num={11} disableMargin /> **Order sort**: default
  sort column (**Hosts**, **Duration**, **Services**, **Status**, ...) and order of the monitoring status pages.
- <ImageCounter num={12} disableMargin /> **Sort problems by** and <ImageCounter num={13} disableMargin /> **Order sort problems**:
  default sort column and order (ascending or descending) of the problems in the **Monitoring** menu.

:::warning

A very short **Sessions Expiration Time** logs users out frequently, while a very long one keeps unattended sessions
open. Keep a value that matches your security policy.

:::

## Proxy, chart, authentication and time zone options

![Centreon UI - proxy, chart, authentication and time zone](../../assets/administration/centreon-ui/centreon-ui-proxy-chart-options-blue.png)

### Proxy options

Define a proxy if the monitoring server needs a proxy to access the Internet.

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Proxy URL**: URL of the proxy. Next to the field, the **Test Internet
  Connection** button checks the configuration: if the message **Connection Successful** appears, the configuration is
  valid. Otherwise, check your parameters.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Proxy port**: port of the proxy.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Proxy user** and <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Proxy password**:
  credentials of the proxy, if it requires authentication.

### Chart options

- <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Display downtime and acknowledgment on chart**: displays downtimes and
  acknowledgements on performance charts.
- <ImageCounter color="#1F5FA8" num={6} disableMargin /> **Display comment on chart**: displays the comments of the service on performance charts.

### Authentication properties

- <ImageCounter color="#1F5FA8" num={7} disableMargin /> **Enable Autologin**: allows users to log in with an **Autologin Key** defined in
  their [user profile](../../managing-users-contacts/create-users-manually.md#centreon-authentication).
- <ImageCounter color="#1F5FA8" num={8} disableMargin /> **Display Autologin shortcut**: displays a shortcut to the autologin URL.

:::warning[Autologin]

The autologin key works like a password included in a URL. Only enable autologin if you need it (for example for wall
screens) and use dedicated users with limited rights.

:::

### Time zone

- <ImageCounter color="#1F5FA8" num={9} disableMargin /> **Timezone**: the default time zone of the monitoring platform. Users can
  override it in their own profile.
