The plugin pack reads its data through the Cisco Webex API. To monitor Cisco Webex (and to use the
[Cisco Webex cloud discovery](/monitoring/monitoring-resources/discovery/common-discovery#cisco-webex)), you need a
Webex **Service App** and a dedicated cache host on every poller.

### Retrieve credentials and tokens

Create a new **Service App** in the **Webex Developer Portal**. The
[Cisco Developer Documentation](https://developer.webex.com/admin/docs/service-apps) describes step by step how to create
it and how to retrieve the required information:

* Client ID
* Client Secret
* Access Token
* Refresh Token

These credentials authenticate the monitoring system against the Cisco Webex API.

### Create the Webex API cache host

The public Cisco Webex API enforces request rate limits. To stay below them, a dedicated monitoring host retrieves all
required Webex information through a central cache: the collected data is stored locally and reused by the discovery and
the monitoring. This

* significantly reduces the number of API requests sent to Cisco Webex
* prevents rate-limit issues in larger environments
* improves the monitoring performance and response times
* allows to monitor and discover an unlimited number of Webex hosts and services without additional API requests for each object

See the [Webex Developer Docs](https://developer.webex.com/meeting/docs/basics#rate-limiting) for more information about the rate limits.

:::warning

You need a dedicated cache host on every poller that performs *Webex* monitoring or discovery.

:::

Create the host with these settings:

* **Host Name**: `Cisco-Webex-Cache-{Poller Name}`
* **Host Alias**: `Cisco Webex Cache {Poller Name}`
* **Host Address**: `127.0.0.1`
* **Host Template**: [`Webex-API-cache`](#webex-api-cache)
* Select *Create Services linked to the Template too* when creating the host

Set the *Client ID*, the *Client Secret* and the *Refresh Token* in the host macros `CLIENT-ID`, `CLIENT-SECRET` and
`REFRESH-TOKEN` of the cache host.

For the discovery, [create the *Cisco Webex credential*](/monitoring/monitoring-resources/discovery/common-discovery#configuration-parameters)
in the discovery wizard.
