---
id: create-custom-view
title: Creating a custom view
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

A custom view is a page made of widgets (lists of problems, top 10 graphs, global health, etc.) arranged in one to
three columns. Custom views can be private or shared with other users.

:::warning[Deprecated feature]

Custom views are a **deprecated** feature and are hidden from the **Home** menu by default. Use
[Dashboards](dashboards.mdx) instead: they offer more widgets, better visualizations, sharing and playlists.

To keep using custom views, enable **Use deprecated custom views** in your user preferences, in
<Breadcrumb crumbs={["Administration", "Parameters", "My Account"]} />:

![Deprecated pages options](../../assets/alerts/event-console/my-account-deprecated-pages.png)

- <ImageCounter num={2} disableMargin /> **Use deprecated custom views**: displays the **Custom Views** menu entry again.

:::

## Create your first custom view

1. Navigate to <Breadcrumb crumbs={["Home", "Custom Views"]} />.
2. Click the pencil icon on the far right of the page to enable the edition mode.
3. Click **Add view**. The **Create a view** form opens:

    ![Create a view form](../../assets/alerts/create-custom-view/custom-view-add-form-blue.png)

    - <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Show/Hide edit mode**: toggles the edition mode (the icon changes while the edition mode is active).
    - <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Add view**: opens the **Create a view** form.
    - <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Create new view** / **Load from existing view**: create an empty view, or load an existing view (for example a view another user has made public).
    - <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Name**: the name of the view, for example **My view**.
    - <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Layout**: the number of columns of the view (**1 Column**, **2 Columns** or **3 Columns**).
    - <ImageCounter color="#1F5FA8" num={6} disableMargin /> **Public**: makes the view available to other users, who can then load it.
    - <ImageCounter color="#1F5FA8" num={7} disableMargin /> **Submit**: creates the view.

    In this example, enter **My view** as name, select **2 Columns** and click **Submit**:

    ![New view](../../assets/alerts/create-custom-view/cv_1.png)

## Add widgets

1. Click **+ Add widget**, enter **TOP 10 CPU** as title and select **Live Top 10 CPU Usage**. Click **Submit**:

    ![Add the TOP 10 CPU widget](../../assets/alerts/create-custom-view/cv_2.png)

2. Click **+ Add widget**, enter **TOP 10 Memory** and select **Live Top 10 Memory Usage**. Click **Submit**:

    ![Add the TOP 10 Memory widget](../../assets/alerts/create-custom-view/cv_3.png)

    The second widget is automatically placed in the second column:

    ![Two widgets](../../assets/alerts/create-custom-view/cv_4.png)

3. Click **+ Add widget**, enter **Unhandled Problems** and select **Services Monitoring**. Click **Submit**:

    ![Add the Unhandled Problems widget](../../assets/alerts/create-custom-view/cv_5.png)

4. Edit this widget by clicking its wrench icon:

    ![Edit a widget](../../assets/alerts/create-custom-view/cv_6.png)

    In the window that opens, uncheck the following options, then click **Apply**:

    - **Display Pending**
    - **Display Duration**
    - **Display Tries**

5. Click **+ Add widget**, enter **Global Health** and select **Global Health**. Click **Submit**:

    ![Add the Global Health widget](../../assets/alerts/create-custom-view/cv_7.png)

6. Edit this widget by clicking its wrench icon, select **Show services** for the **Services/Hosts** field and click **Apply**.

Your first custom view is created:

![Finished custom view](../../assets/alerts/create-custom-view/cv_8.png)

## Related pages

- [Dashboards](dashboards.mdx)
