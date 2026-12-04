---
id: authentication-Authentication
title: Configuring a local authentication
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Administration", "Authentication"]} />

Local authentication is the default way to log in to the i-Vertix monitoring interface: the login and the password of a
user are stored in the monitoring configuration database. This page explains how to allow a user to log in with a local
account and how to define the **password security policy** that applies to all local accounts.

:::tip[Other authentication methods]

Besides local authentication, the monitoring interface can authenticate users through an
[LDAP directory](./ldap.mdx), [OpenID Connect](./openid-OPENID.mdx), [SAML](./saml.mdx) or [Web SSO](./websso-WEBSSO.md).

:::

## Authorize users to access the monitoring interface

1. Navigate to <Breadcrumb crumbs={["Configuration", "Users", "Contacts / Users"]} /> and click the
   [user](../../managing-users-contacts/contacts-users.md) you want to edit.
2. On the **Centreon Authentication** tab, set **Reach Centreon Front-end** to **Yes**.
3. Fill in the **Password** and **Confirm Password** fields. The password must comply with the
   [password security policy](#configure-a-local-password-security-policy). You can use the **Generate** button to
   generate a random password that complies with this policy.
4. Click **Save**.

The fields of the **Centreon Authentication** tab are described in detail in
[Create users manually](../../managing-users-contacts/create-users-manually.md#centreon-authentication).

Users can change their own password by clicking the profile icon in the top right corner of the page and then clicking
**Edit profile**. On this page, the password expiration date is also displayed:

![Password expiration in the user profile](../../assets/administration/authentication/password_expiration.png)

## Configure a local password security policy

The **local password security policy** strengthens the security of local accounts: it forces users to choose complex
passwords, gives passwords a limited lifespan and blocks brute-force attempts.

Navigate to <Breadcrumb crumbs={["Administration", "Authentication"]} /> and open the **Password security policy** tab.

![Password security policy](../../assets/administration/authentication/password-policy-form.png)

### Password case policy

- <ImageCounter num={1} disableMargin /> **Minimum password length**: the minimum number of characters a password must contain.
- <ImageCounter num={2} disableMargin /> **Choose letter cases**: click the buttons to define which kinds of characters the
  password must contain: lower case letters (`a-z`), upper case letters (`A-Z`), numbers (`0-9`) and special characters
  (`@$!%*?&`). A gauge below the buttons shows how strong the resulting policy is (**Weak**, **Good**, ...).

### Password expiration policy

- <ImageCounter num={3} disableMargin /> **Password expires after**: the lifespan of a password, in months and days. Once
  the password has expired, the user is redirected after login to a
  [dedicated page](../../installation/first-web-access.md#reset-your-password-when-expired) to update their password.
- <ImageCounter num={4} disableMargin /> **Excluded users**: user accounts to which the password expiration policy does not
  apply (for instance the **admin** account or technical accounts accessing the APIs). The passwords of these accounts never expire.
- <ImageCounter num={5} disableMargin /> **Minimum time between password changes**: when a password has just been
  changed, how much time (days and hours) must elapse before it can be changed again.
- <ImageCounter num={6} disableMargin /> **Last 3 passwords can be reused**: when enabled, users may reuse one of their
  last 3 passwords when renewing their password.

:::warning[Technical accounts]

Add accounts used by scripts, pollers or API integrations (for example `centreon-gorgone`) to the **Excluded users**.
Otherwise their password expires and the integrations stop working.

:::

### Password blocking policy

To block brute-force attacks, use the following fields:

- <ImageCounter num={7} disableMargin /> **Number of attempts before user is blocked**: number of consecutive failed login
  attempts after which the account is blocked.
- <ImageCounter num={8} disableMargin /> **Time that must pass before new connection is allowed**: when a user is blocked,
  they must wait this amount of time (days, hours and minutes) before they can try to log in again.

An administrator can unblock a user before the end of this period, see
[Unblock users](../../managing-users-contacts/contacts-users.md#unblock-users).

Click **Save** to apply the policy, or **Reset** to discard your changes.
