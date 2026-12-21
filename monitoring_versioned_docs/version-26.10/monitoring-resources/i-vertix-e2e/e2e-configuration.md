---
id: e2e-configuration
title: E2E Configuration
---

import Breadcrumb from "../../../../src/components/Breadcrumb";
import ImageCounter from "../../../../src/components/ImageCounter";

i-Vertix E2E (end-to-end) monitoring replays user scenarios in a real browser, for example logging into a web
application and opening a page, and measures the availability and response time of every step. This page explains how
to install the E2E plugin, record a scenario and monitor it.

## 1. Install the plugin

Navigate to <Breadcrumb crumbs={["Administration", "Stores", "Plugin Store"]} /> and install the
**Selenese synthetic monitoring** Plugin Pack (see [Plugin Packs](../plugin-packs.mdx)).

![Selenese synthetic monitoring Plugin Pack](../../assets/quick-start/e2e2.png)

## 2. Create a host

The E2E service can be created on an existing host or on a new, dedicated host (for example a host representing the
monitored application). See [Creating hosts manually](../monitoring-hosts/create-host-manually.md).

## 3. Record a scenario

Scenarios are recorded with the Selenium browser extension. Install the extension in your browser:

![Selenium browser extension](../../assets/quick-start/e2e10.png)

Then record the actions of your scenario. Here is an example of a recorded scenario:

![Recorded scenario](../../assets/quick-start/e2e9.gif)

:::note

Contact [support@i-vertix.com](mailto:support@i-vertix.com) for further assistance in creating scenarios.

:::

## 4. Create the E2E service

Navigate to <Breadcrumb crumbs={["Configuration", "Services", "E2E Management"]} />. The page lists all E2E scenarios.

![E2E Management](../../assets/monitoring-resources/e2e/e2e-management-list.png)

- <ImageCounter num={1} disableMargin /> **Search**: filters the list by text.
- <ImageCounter num={2} disableMargin /> **Poller**, <ImageCounter num={3} disableMargin /> **Host**, <ImageCounter num={4} disableMargin /> **Servicegroup** and <ImageCounter num={5} disableMargin /> **Browser**: show only the scenarios of the selected objects. The number shows how many values are selected, the `X` clears the filter.
- <ImageCounter num={6} disableMargin /> **Changed only**: shows only the scenarios that were changed and not deployed yet.
- <ImageCounter num={7} disableMargin /> **Add Scenario**: opens the form to create a new scenario (see below).
- <ImageCounter num={8} disableMargin /> **Deploy Scenarios**: copies the selected scenarios to their pollers. A dialog shows the result per poller.
- <ImageCounter num={9} disableMargin /> **Move Scenarios**: moves the selected scenarios to another host. The services are moved to the destination host and, if the poller changes, the scenarios are deployed to the new poller and removed from the previous one.
- <ImageCounter num={10} disableMargin /> **More Actions**: **Enable** or **Disable** the selected scenarios.
- <ImageCounter num={11} disableMargin /> **D** (deployed): a green icon means the scenario is deployed, an orange icon means it was changed and must be deployed again.

Select scenarios with the checkboxes at the beginning of each row before using **Deploy Scenarios**, **Move Scenarios** or **More Actions**.
Each row also offers actions to upload a new version of the scenario file, download the scenario and delete it.

:::info[Export the configuration]

After adding, moving, enabling, disabling or deleting scenarios, [export the configuration](../export-configuration.mdx) of the pollers concerned.

:::

### Add a scenario

Click <ImageCounter num={7} disableMargin /> **Add Scenario** and fill in the form. Fields marked with `*` are required.

![Add a scenario](../../assets/monitoring-resources/e2e/e2e-add-scenario-form-blue.png)

- <ImageCounter color="#1F5FA8" num={1} disableMargin /> **Service Name**: a meaningful name for the E2E service.
- <ImageCounter color="#1F5FA8" num={2} disableMargin /> **Service Template**: the E2E service template, for example `apps-selenese-scenario`. The timeouts and thresholds are filled in with the default values of the template.
- <ImageCounter color="#1F5FA8" num={3} disableMargin /> **Poller**: optional, limits the **Host** list to the hosts monitored by this poller.
- <ImageCounter color="#1F5FA8" num={4} disableMargin /> **Host**: the host the E2E service is attached to. The scenario runs on the poller of this host.
- <ImageCounter color="#1F5FA8" num={5} disableMargin /> **Scenario**: click the upload icon and select the recorded scenario file.
- <ImageCounter color="#1F5FA8" num={6} disableMargin /> **Browser**: the browser that runs the scenario (default `Google Chrome`).
- <ImageCounter color="#1F5FA8" num={7} disableMargin /> **Scenario Timeout**: the maximum time the whole scenario may take.
- <ImageCounter color="#1F5FA8" num={8} disableMargin /> **Step Timeout**: the maximum time for each single step.
- <ImageCounter color="#1F5FA8" num={9} disableMargin /> **Warning Time** and <ImageCounter color="#1F5FA8" num={10} disableMargin /> **Critical Time**: the duration after which the scenario is reported as WARNING or CRITICAL.
  The icon at the end of the timeout and threshold fields resets the value to the default of the service template.
- <ImageCounter color="#1F5FA8" num={11} disableMargin /> **Enable Screenshots**: saves a screenshot of every step (shown in the *Screenshots* column and in the status details).
- <ImageCounter color="#1F5FA8" num={12} disableMargin /> **Enable Debug Log**: enables the debug log, to troubleshoot a scenario.
- <ImageCounter color="#1F5FA8" num={13} disableMargin /> **Comment**: a description or comment.
- <ImageCounter color="#1F5FA8" num={14} disableMargin /> **Save** creates the scenario, <ImageCounter color="#1F5FA8" num={15} disableMargin /> **Reset** discards the entered values.

Click **Save**, then [export the configuration](../export-configuration.mdx) of the poller.

:::info[Export the configuration]

The scenario is only run after the configuration of its poller has been [exported](../export-configuration.mdx).

:::

## 5. Check the results

Navigate to <Breadcrumb crumbs={["Monitoring", "Resources Status"]} /> and search for the E2E host:

![E2E service in Resources Status](../../assets/quick-start/e2e7.gif)

Click the E2E scenario service and open the **Details** tab to check every monitored step.

For a detailed view of each step, navigate to <Breadcrumb crumbs={["Monitoring", "Status Details", "E2E Management"]} />.
The list can be filtered by **Poller**, **Host** and **Scenario**.

![E2E Management status details](../../assets/quick-start/e2e8.png)

On the **Step Overview** tab you can select the individual steps of the scenario. A screenshot (when
**Enable Screenshots** is enabled) and performance information may be available for each step.
