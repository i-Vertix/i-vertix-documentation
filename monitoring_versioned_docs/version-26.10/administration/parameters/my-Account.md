---
id: my-Account
title: My Account
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

Every user can personalize their own account: display mode, interface language, time zone, default page and password.
This page describes how to log in and how to change these settings.

## Log in

To connect to the i-Vertix web interface, open the URL `https://IP_ADDRESS/centreon` in your browser. Replace
**IP_ADDRESS** with the IP address or FQDN of your i-Vertix web server (central server).

Fill in your login and password and click **Connect**:

![Login page](../../assets/administration/my-account/aconnection.png)

You are now connected to the i-Vertix web interface.

## User menu

Click the profile icon on the right of the banner to open the user menu.

### Switch to dark mode

When you first connect to the interface, it is displayed in light mode. In the user menu, use the switch to turn on
dark mode. The next time you connect, the mode you selected previously is kept.

- Light mode:

  ![Light mode](../../assets/administration/my-account/menu_light_mode.png)

- Dark mode:

  ![Dark mode](../../assets/administration/my-account/menu_dark_mode.png)

### Edit your profile

In the user menu, click **Edit profile**:

![Edit profile](../../assets/administration/my-account/menu_edit_profile.png)

This opens the <Breadcrumb crumbs={["Administration", "Parameters", "My Account"]} /> page:

![My Account](../../assets/administration/my-account/my-account-form.png)

**General Information**

- <ImageCounter num={1} disableMargin /> **Name**: your full name.
- <ImageCounter num={2} disableMargin /> **Alias / Login**: your login.
- <ImageCounter num={3} disableMargin /> **Email** and <ImageCounter num={4} disableMargin /> **Pager**: your email
  address and phone number, used for notifications.
- <ImageCounter num={5} disableMargin /> **Language**: the language of the interface. **Detection by browser** uses the
  language of your browser.
- <ImageCounter num={6} disableMargin /> **Timezone / Location**: your time zone. If empty, the
  [default time zone of the platform](./centreon-UI.md#time-zone) is used.

**Password Management**

- <ImageCounter num={7} disableMargin /> **Current password**: your current password, required to change it.
- <ImageCounter num={8} disableMargin /> **Password**: your new password. **Generate** creates a random password that
  complies with the [password security policy](../authentication/authentication-Authentication.md#configure-a-local-password-security-policy).
- <ImageCounter num={9} disableMargin /> **Confirm Password**: the new password again.

**Preferences**

- <ImageCounter num={10} disableMargin /> **Default page**: the page displayed after login (by default
  <Breadcrumb crumbs={["Monitoring", "Resources Status"]} />).
- <ImageCounter num={11} disableMargin /> **Use deprecated monitoring pages**: use the legacy monitoring pages instead of the current ones.
- <ImageCounter num={12} disableMargin /> **Use deprecated custom views**: use the legacy custom views.

**Authentication**

- <ImageCounter num={13} disableMargin /> **Autologin Key**: a key to log in without entering your credentials (if
  autologin is enabled by the administrator). Click **Generate** to create a key.

The **UI Notifications** tab lets you configure the notifications displayed in the interface.

Click **Save** to apply your changes. If you changed the language, the interface is now translated.

## Reset your password

### Reset your password before expiration

When your password expires within the next 7 days, an orange dot appears next to the profile icon in the banner:

![Password will expire](../../assets/administration/my-account/password_will_expire.png)

Click **Edit profile** and change your password:

![Password expiration](../../assets/administration/my-account/password_expiration.png)

### Reset your password when expired

If you have not changed your password before it expires, you are redirected after login to a dedicated page where you
can update it:

![Password expired](../../assets/administration/my-account/password_expired.png)

Fill in your current password, define a new one and click **Reset Password**.

:::info

The password rules (length, characters, expiration) are defined by the administrator in the
[password security policy](../authentication/authentication-Authentication.md#configure-a-local-password-security-policy).

:::
