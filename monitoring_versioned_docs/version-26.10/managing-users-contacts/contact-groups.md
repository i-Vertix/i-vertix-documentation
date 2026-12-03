---
id: contact-groups
title: Contacts groups
---

import Breadcrumb from "../../../src/components/Breadcrumb";
import ImageCounter from "../../../src/components/ImageCounter";

<Breadcrumb crumbs={["Configuration", "Users", "Contact Groups"]} />

Contact groups gather [contacts](contacts-users.md) so that you can manage them together. They are used:

- in the definition of a host or a service, to define who is notified,
- in the definition of a notification escalation,
- in the definition of an [access group](acl.md#creating-an-access-group), to grant rights to all members of the group.

Group your contacts in a logical way, usually according to their role in the information system, for example IT
department, Windows administrators, Linux administrators or the people in charge of a business application.

## Creating a contact group

1. Navigate to <Breadcrumb crumbs={["Configuration", "Users", "Contact Groups"]} /> and click **Add**.
2. Fill in the form:

   ![Contact group form](../assets/managing-users/contact-group-form.png)

   - <ImageCounter num={1} disableMargin /> **Contact Group Name**: the name of the contact group.
   - <ImageCounter num={2} disableMargin /> **Alias**: a description of the contact group.
   - <ImageCounter num={3} disableMargin /> **Linked Contacts**: the contacts that belong to the group.
   - <ImageCounter num={4} disableMargin /> **Linked ACL groups**: the [access groups](acl.md#creating-an-access-group) the group is linked to.
   - <ImageCounter num={5} disableMargin /> **Status**: enables or disables the contact group.
   - <ImageCounter num={6} disableMargin /> **Comments**: comments about the contact group.

3. Click **Save**.

The list of contact groups shows the number of contacts and the status of each group. Use **More actions...** to
duplicate or delete the selected groups, and **View contact group notifications** to display their notification matrix.

:::tip

Groups imported from an [LDAP directory](../administration/authentication/ldap.mdx) are listed here as well.
Avoid creating local groups with the same name as LDAP groups.

:::
