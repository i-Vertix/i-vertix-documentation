---
id: contacts-users
title: Contacts/Users
---

import Breadcrumb from "../../../src/components/Breadcrumb";
import ImageCounter from "../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Configuration", "Users", "Contacts / Users"]} />

In i-Vertix IT Monitoring, contacts (users) can:

- receive [notifications](../events-alerts/managing-notifications/configuring-notification.md),
- log in to the web interface of the central server, with their own [rights](acl.md).

You can:

- [create users manually](create-users-manually.md),
- connect the monitoring interface to an [LDAP directory](../administration/authentication/ldap.mdx),
  an [OpenID Connect](../administration/authentication/openid-OPENID.mdx) or a [SAML](../administration/authentication/saml.mdx)
  identity provider,
- group users in [contact groups](contact-groups.md) and share settings through [contact templates](contact-templates.md).

Each user can also personalize their own account (dark mode, interface language, time zone, password, default page
after login), see [My Account](../administration/parameters/my-Account.md).

## List of contacts

Navigate to <Breadcrumb crumbs={["Configuration", "Users", "Contacts / Users"]} />.

![Contacts list](../assets/managing-users/contacts-list.png)

- <ImageCounter num={1} disableMargin /> **Contact** and **Contact group**: filters to search the list; click **Search** to apply them.
- <ImageCounter num={2} disableMargin /> **More actions...**: actions on the selected contacts: **Duplicate**, **Delete**,
  **Mass Change**, **Enable**, **Disable** and **Synchronize LDAP**.
- <ImageCounter num={3} disableMargin /> **Add**: creates a new contact (see [Create users manually](create-users-manually.md)).
- <ImageCounter num={4} disableMargin /> **View contact notifications**: displays the notification matrix of the contacts.
- <ImageCounter num={5} disableMargin /> **Access**: whether the contact can log in to the web interface.
- <ImageCounter num={6} disableMargin /> **Admin**: whether the contact is an administrator.
- <ImageCounter num={7} disableMargin /> **Refresh**: for LDAP users, triggers an LDAP synchronization.

The list also shows the login, full name, email address, notification periods, language and status of each contact.

## Unblock users

Access to the monitoring interface is blocked for a user who fails to log in several times (the number of attempts is
defined in the [password security policy](../administration/authentication/authentication-Authentication.md#password-blocking-policy)).
As soon as a user is blocked, a new column named **Unblock** appears in the
<Breadcrumb crumbs={["Configuration", "Users", "Contacts / Users"]} /> list, with a red padlock on the line of the blocked user.

1. Click the red padlock.
2. Confirm your action.

The user is unblocked and can log in again.

:::note

The user may also have been blocked by the Fail2Ban service. Refer to the [Fail2Ban documentation](../installation/fail2ban.md)
for further information.

:::
