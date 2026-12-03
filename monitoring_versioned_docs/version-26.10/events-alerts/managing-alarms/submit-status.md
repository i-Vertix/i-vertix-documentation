---
id: submit-status
title: Submitting a status
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

For passively checked services, the monitoring engine does not execute a check itself: it waits for results sent by
an external source (SNMP traps, scripts, external tools, etc.). Submitting a status manually sends such a result to
the monitoring engine. This is typically used to reset a passive service (for example a trap-based service that
stays CRITICAL until a "clear" event is received) back to OK once the problem has been solved.

:::note

**Submit a status** is only available when a single **passive** service is selected. Read more about passive
monitoring in [Monitoring with SNMP traps](../../monitoring-resources/passive-monitoring/monitoring-with-snmp-traps.md).

:::

## Submit a status from the Resources Status page

1. Navigate to <Breadcrumb crumbs={["Monitoring", "Resources Status"]} />.
2. Select the passive service whose status you want to submit.
3. Click the **More actions** button (three dots) above the list of resources and select **Submit a status**.

    ![More actions menu](../../assets/alerts/resources-status/resources-status-more-actions.png)

    - <ImageCounter num={2} disableMargin /> **Submit a status**: opens the submit window (only enabled when a single passive service is selected).

4. The following window opens. Fill in the fields and confirm with **Submit**.

    {/* TODO-SCREENSHOT: assets/managing-alarms/submit-status-dialog.png — Submit a status dialog opened on a passive service in the Resources Status page (needs live status data); markers: 1=Status, 2=Output, 3=Performance data, 4=Submit button ; marker color #1F5FA8 (blue) */}
    ![Submit a status window](../../assets/managing-alarms/submit-popup.png)

    - <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Status**: the status the service will have once the result is submitted (for example **OK**).
    - <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Output**: the message displayed for the service in the **Information** column.
    - <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Performance data**: optional performance data used to generate graphs, in the standard plugin format (for example `'used'=42%;80;90`).
    - <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Submit**: sends the result to the monitoring engine.

The new status is displayed as soon as the monitoring engine has processed the result.

<details>
<summary>Submit a result from the deprecated Status Details pages</summary>

The deprecated monitoring pages are only available if **Use deprecated monitoring pages** is enabled in your user
preferences (see [Events consoles](../viewing-events/event-console.md)).

Open the details page of the service. In the **Service Commands** category, click **Submit result for this service**.

The following window appears:

![Submit result window of the deprecated pages](../../assets/managing-alarms/submitresult.png)

- **Host Name** and **Service**: the host and service the result will be submitted for.
- **Check result**: the status of the service.
- **Check output**: the message to be displayed for the service.
- **Performance data**: performance data used to generate graphs.

</details>

## Related pages

- [Resources Status page](../viewing-events/resources-status.md)
- [Possible statuses of a resource](../viewing-events/concepts.md)
