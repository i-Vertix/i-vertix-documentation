---
id: contact-templates
title: Contact templates
---

import Breadcrumb from "../../../src/components/Breadcrumb";
import ImageCounter from "../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Configuration", "Users", "Contact Templates"]} />

A contact template groups settings (mainly notification settings and the default page) that several
[contacts](contacts-users.md) share. Contacts linked to a template inherit its values unless they override them.
Contact templates are also applied to users created automatically by [LDAP](../administration/authentication/ldap.mdx),
[OpenID Connect](../administration/authentication/openid-OPENID.mdx) or [SAML](../administration/authentication/saml.mdx).

:::note

A contact or a contact template can only inherit from one contact template.

:::

## Creating a contact template

1. Navigate to <Breadcrumb crumbs={["Configuration", "Users", "Contact Templates"]} /> and click **Add**.
2. Fill in the **General Information** tab:

   ![Contact template form](../assets/managing-users/contact-template-form-general.png)

   - <ImageCounter num={1} disableMargin /> **Alias / Login**: the name of the template.
   - <ImageCounter num={2} disableMargin /> **Full Name**: a full name for the template.
   - <ImageCounter num={3} disableMargin /> **Contact template used**: the parent template this template inherits from.
   - <ImageCounter num={4} disableMargin /> **Default page**: the page displayed after login for the contacts using this template.
   - <ImageCounter num={5} disableMargin /> **Enable Notifications**: **Yes**, **No** or **Default**.
   - <ImageCounter num={6} disableMargin /> **Host Notification Options**, <ImageCounter num={7} disableMargin /> **Host Notification Period** and
     <ImageCounter num={8} disableMargin /> **Host Notification Commands**: when and how host notifications are sent.
   - <ImageCounter num={9} disableMargin /> **Service Notification Options**, <ImageCounter num={10} disableMargin /> **Service Notification Period** and
     <ImageCounter num={11} disableMargin /> **Service Notification Commands**: when and how service notifications are sent.

3. On the **Additional Information** tab, fill in the optional **Address1** to **Address6**, **Status** and **Comments**
   fields (identical to the [contact form](create-users-manually.md#additional-information)).
4. Click **Save**.

The fields are described in detail in [Create users manually](create-users-manually.md).
