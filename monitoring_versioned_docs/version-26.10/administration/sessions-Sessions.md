---
id: sessions-Sessions
title: Sessions
---

import Breadcrumb from "../../../src/components/Breadcrumb";
import ImageCounter from "../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Administration", "Sessions"]} />

The **Sessions** page lists the sessions of the users currently logged in to the i-Vertix monitoring interface. Use it
to see who is connected and on which page, to trigger an LDAP synchronization of a user or to force a user to log out.

![Sessions](../assets/administration/sessions/sessions-list.png)

| #                                      | Column         | Description                                                                                   |
| -------------------------------------- | -------------- | --------------------------------------------------------------------------------------------- |
| <ImageCounter num={1} disableMargin /> | Users          | Name of the logged-in user                                                                    |
| <ImageCounter num={2} disableMargin /> | IP Address     | Source IP address of the session                                                              |
| <ImageCounter num={3} disableMargin /> | Position       | Page the user is currently on                                                                 |
| <ImageCounter num={4} disableMargin /> | Last request   | Time of the last request of the session                                                       |
| <ImageCounter num={5} disableMargin /> | Last LDAP sync | Time of the last [LDAP synchronization](./authentication/ldap.mdx) of the user (LDAP users only) |
| <ImageCounter num={6} disableMargin /> | Refresh LDAP   | Triggers an LDAP synchronization of the user (LDAP users only)                                |
| <ImageCounter num={7} disableMargin /> | Logout user    | Click the icon to close the session and force the user to log out                              |

:::note

A user can have several sessions at the same time, for example one per browser.

:::
