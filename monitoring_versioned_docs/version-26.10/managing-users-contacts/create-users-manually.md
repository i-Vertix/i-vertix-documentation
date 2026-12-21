---
id: create-users-manually
title: Create users manually
---

import Breadcrumb from "../../../src/components/Breadcrumb";
import ImageCounter from "../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Configuration", "Users", "Contacts / Users"]} />

This page describes how to create a contact (user) manually and documents every field of the contact form. Users can
also be created automatically from an [LDAP directory](../administration/authentication/ldap.mdx) or an
[OpenID Connect](../administration/authentication/openid-OPENID.mdx) / [SAML](../administration/authentication/saml.mdx) identity provider.

1. Navigate to <Breadcrumb crumbs={["Configuration", "Users", "Contacts / Users"]} /> and click **Add**.
2. Fill in the three tabs of the form, as described below.
3. Click **Save**.

:::info

The form only defines who the user is and how they are notified. What a non-administrator user can see and do in the
interface is defined by [ACLs](acl.md#granting-rights-to-a-user).

:::

## General information

![Contact form - general information](../assets/managing-users/contact-form-general.png)

- <ImageCounter num={1} disableMargin /> **Alias / Login**: the login used to access the web interface.
- <ImageCounter num={2} disableMargin /> **Full Name**: the first name and last name of the user.
- <ImageCounter num={3} disableMargin /> **Email** and <ImageCounter num={4} disableMargin /> **Pager**: the email address
  and the phone number of the user (for example for notifications by SMS or call).
- <ImageCounter num={5} disableMargin /> **Contact template used**: the [contact template](contact-templates.md) the contact
  inherits its settings from.
- <ImageCounter num={6} disableMargin /> **Linked to Contact Groups**: the [contact groups](contact-groups.md) the contact belongs to.
- <ImageCounter num={7} disableMargin /> **Enable Notifications**: **Yes**, **No** or **Default** (inherited from the template).
- <ImageCounter num={8} disableMargin /> **Host Notification Options**: the host statuses that trigger notifications
  (**Down**, **Unreachable**, **Recovery**, **Flapping**, **Downtime Scheduled** or **None**).
- <ImageCounter num={9} disableMargin /> **Host Notification Period**: the time period during which host notifications are sent.
- <ImageCounter num={10} disableMargin /> **Host Notification Commands**: the commands used to send host notifications.
- <ImageCounter num={11} disableMargin /> **Service Notification Options**: the service statuses that trigger notifications
  (**Warning**, **Unknown**, **Critical**, **Recovery**, **Flapping**, **Downtime Scheduled** or **None**).
- <ImageCounter num={12} disableMargin /> **Service Notification Period**: the time period during which service notifications are sent.
- <ImageCounter num={13} disableMargin /> **Service Notification Commands**: the commands used to send service notifications.

See [Configuring notifications](../events-alerts/managing-notifications/configuring-notification.md) for details.

## Centreon authentication

![Contact form - Centreon authentication](../assets/managing-users/contact-form-authentication-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Reach Centreon Front-end**: allows the user to log in to the web interface.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Password** and <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Confirm Password**: the
  password of the user. **Generate** creates a random password that complies with the
  [password security policy](../administration/authentication/authentication-Authentication.md#configure-a-local-password-security-policy).
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Default Language**: the language of the interface for this user
  (**Detection by browser** uses the browser's language).
- <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Default page**: the page displayed after login.
- <ImageCounter color="#1F5FA8" num={6} disableMargin /> **Timezone / Location**: the time zone of the user.
- <ImageCounter color="#1F5FA8" num={7} disableMargin /> **Autologin Key**: a connection key that lets the user log in without entering
  their login and password. Click **Generate** to create a key. Connection syntax:

  ```text
  https://[CENTRAL_SERVER_IP]/centreon/main.php?autologin=1&useralias=[login_user]&token=[autologin_key]
  ```

  :::warning

  Autologin must be enabled in <Breadcrumb crumbs={["Administration", "Parameters", "Centreon UI"]} />
  (**Enable Autologin**, see [Centreon UI](../administration/parameters/centreon-UI.md#authentication-properties)).
  Anyone who knows the URL can log in as this user: use autologin only for dedicated users with limited rights.

  :::

- <ImageCounter color="#1F5FA8" num={8} disableMargin /> **Authentication Source**: whether the credentials are stored locally
  (**Centreon**) or come from an LDAP directory.
- <ImageCounter color="#1F5FA8" num={9} disableMargin /> **Admin**: whether the user is an administrator of the monitoring platform.
  Administrators have all rights, regardless of their access groups.
- <ImageCounter color="#1F5FA8" num={10} disableMargin /> **Reach API Configuration**: allows the user to use the configuration API.
- <ImageCounter color="#1F5FA8" num={11} disableMargin /> **Reach API Realtime**: allows the user to use the real-time monitoring API.
- <ImageCounter color="#1F5FA8" num={12} disableMargin /> **Access list groups**: the [access groups](acl.md#creating-an-access-group) the user belongs to.

## Additional information

![Contact form - additional information](../assets/managing-users/contact-form-additional-green.png)

- <ImageCounter color="#2E7D32" num={1} disableMargin /> to <ImageCounter color="#2E7D32" num={6} disableMargin /> **Address1** to **Address6**: additional
  contact data (other email addresses, other phone numbers, etc.), usable in notification commands.
- <ImageCounter color="#2E7D32" num={7} disableMargin /> **Status**: enables or disables the contact.
- <ImageCounter color="#2E7D32" num={8} disableMargin /> **Comments**: comments about the contact.

:::tip

To display the notification matrix of a user, click **View contact notifications** next to the **Add** button of the
contacts list.

:::
