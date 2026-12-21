# Audit of the 26.10 monitoring docs (2026-12-09)

All 138 pages of `monitoring_versioned_docs/version-26.10/` were checked. Nothing has been changed yet.
Paths below are relative to `monitoring_versioned_docs/version-26.10/`.

- No stale el8/CentOS, `yum`, `service …`, old PHP/MariaDB or "Resource macros" references were found.
- All image files and link targets exist, but some links point to the wrong section (listed below).
- "Definitely wrong" means the docs contradict themselves or the changelog.
- "Probably wrong" rests on general product knowledge and needs checking against a real 26.10 system.

## Definitely wrong

### Release notes and API

- `release-notes.mdx.feature:12` loads `version={"24.10"}`, so the page shows the 24.10 notes.
- `release-notes.json` (26.10 folder) is still placeholder text ("Fixed stuff", "Nothing special lol", versions 24.10.x).
- `api/rest-api-v2.json` is the 24.10 spec (`"version": "24.10"`). None of the new 26.10 endpoints from the changelog are in it (create pollers, the macro endpoints, reading/updating service groups).

### Upgrade

- The changelog names the playbooks `upgrade-i-vertix-26.10`, but `upgrade/upgrade-from_24.10.mdx:79` and the other commands use `…/upgrade-i-vertix-5.1/…`. One of the two is wrong.

### Installation

- **Hardware sizing disagrees:**
  - `installation/setup-central-poller/import-virtual-appliance.md:35-45` says Central 8 GB RAM / 150 GB disk and Poller 2 vCPU / 8 GB.
  - `prerequisites.mdx` and `requirements.mdx` say Central 4 GB / 250 GB and Poller 4 vCPU / 4 GB.
- `installation/fail2ban.md:46-48`: the example output shows "Currently banned: 0" next to a banned IP.
- `quick-start-guide/setup-central-poller.mdx:207` says option `1) NTP time settings` "reloads the time". The NTP page describes that option as adding/deleting NTP servers.
- `quick-start-guide/plugin-store-init.mdx:37`: the colour legend gives both green and grey as "not installed".
- `installation/setup-central-poller/first-login.md:76` and `quick-start-guide/setup-central-poller.mdx:175` show the old "i-Vertix4 Poller" console menu.

### Administration

- `administration/authentication/websso-WEBSSO.md:107,113` uses CentOS 7 commands (`/opt/rh/httpd24/...`, `httpd24-httpd`). These fail on Oracle Linux 9. Use `httpd -t` and `systemctl restart httpd`.
- `administration/parameters/backup-Backup.md:208,219` uses `cd /var/backup`, but the same page gives the backup directory as `/var/cache/centreon/backup`.

### Monitoring resources

- **Discovery contradiction:**
  - `monitoring-resources/discovery/description.mdx:67` says discoveries "never create any host configuration automatically".
  - `monitoring-resources/discovery/nedi.mdx:178` says NeDi syncs automatically after every scan.
- `monitoring-resources/generic-object-actions/macros.md:100` gives `/usr/lib/nagios/plugins`. `monitoring-Monitoring.md` says the default is `/usr/lib64/nagios/plugins/`.
- `monitoring-resources/monitoring-services/updating-services-dynamically.mdx:26` lists host notification options (down, unreachable) for services.
- `monitoring-resources/discovery/cloud-discovery/cloud-discovery-prerequisites.mdx`:
  - line 30: the API Gateway row says "S3 namespace";
  - line 140: step 15 is titled "Client ID" but describes the Client Secret.
- `monitoring-resources/discovery/cloud-discovery/cloud-discovery-wizard.mdx:165,211`: the text refers to a blue "P" marker, but the marker shown is "R".
- `monitoring-resources/plugin-packs.mdx:177`: an admonition titled "Mandatory" says the step is "recommended".
- `monitoring-resources/organizing-hosts-and-services/categories.md:28-44` still describes and shows the old host category form. The changelog says it was redesigned.
- `performance-graphs/charts-management.md:39-41` presents the deprecated Status Details pages as the normal way to find graphs. Other pages say those pages are hidden by default.
- Numbered screenshot markers point at the wrong screenshot in:
  - `updating-hosts-dynamically.mdx:277`
  - `updating-services-dynamically.mdx:277`
  - `dynamic-groups.mdx:271,290`
  - `plugin-packs.mdx:162,173`

### Maps

- **Background formats disagree:** `maps/map-types.md:27` says jpg/png/tiff/bmp, but `maps/managing-maps.mdx:45` says png/jpg only.
- **Label position name disagrees:** `lower` in `maps/managing-maps.mdx:97`, `bottom` in `maps/edit-maps.mdx:387`.
- `maps/visualize-maps.mdx:324`: the parent/child link goes to `#hosts-dependencies`. It should go to `#physical-dependencies`.
- `maps/edit-maps.mdx:254`: the Gadget tab has a tip about adjusting "start and end of your line", copied from the Line tab.

### NetFlow

- `netflow/netflow-setup.mdx:45`: the "Flows" row contains GB values copied from the Storage row.
- `netflow/netflow-flow-alerts.mdx:61` says scores are "averaged", but line 116 says they are "added together".

### BI

- `reporting/business-intelligence/bi-setup.mdx:212` gives the menu as *Administration > i-Vertix > Business Intelligence*. Every other BI page uses *Administration > Additional Modules > BI Settings*.
- `reporting/business-intelligence/bi-troubleshooting.mdx:238,240`: option `4)` is given as both "mariadb" and "report engine".
- `reporting/business-intelligence/bi-settings.mdx:354` names the pack "i-Vertix Business Intelligence"; other pages add "Server".
- The ETL duration is 10–30 min in `bi-settings.mdx:284` and 10–40 min in `bi-troubleshooting.mdx:187`.

### Screenshots without the numbered markers the text describes

- `maps/visualize-maps.mdx:18-31`
- `netflow/netflow-live-flows.mdx:35-42, 211-221`
- `netflow/netflow-traffic-report.mdx:18-25`

## Probably wrong (check against a 26.10 system)

### Commands and procedures

- `administration/parameters/backup-Backup.md:192-224` looks like legacy content: an init.d script for centengine, a plugin restore "on each poller", and NRPE/NSCA files.
- `installation/attach-a-poller-to-a-central-server.mdx:207-221`: the manual reverse Broker steps never change the poller's output to listen, so following them as written probably won't work.
- `upgrade/upgrade-from_24.10.mdx:132`: check that a `mariadb:11.8` module stream really exists on Oracle Linux 9.
- `monitoring-resources/passive-monitoring/debug-snmp-traps-management.md:61`: `netstat` isn't installed by default on Oracle Linux 9 (use `ss -lunp`).
- `administration/authentication/websso-WEBSSO.md:87`: `X-Forwarded-Proto "http"`, while the appliances are served over HTTPS.

### Outdated external facts

- **VMware:** 6.7 U2 as the minimum (`compatibility.md`, `requirements.mdx:27`, `import-virtual-appliance.md:21`) is end-of-life and doesn't list Oracle Linux 9 as a supported guest.
- **Keycloak:** the URLs with `/auth/` (`administration/authentication/openid-OPENID.mdx:326`) no longer work on current Keycloak.
- **Azure:** "Azure Active Directory" (`cloud-discovery-prerequisites.mdx:117,133-141`) is now Microsoft Entra ID.
- **AWS IAM:** some action names in `cloud-discovery-prerequisites.mdx` don't exist:
  - `ec2:DescribeCacheClusters` → `elasticache:DescribeCacheClusters`
  - `elb:DescribeLoadBalancers` → `elasticloadbalancing:DescribeLoadBalancers`
  - `s3api:ListBuckets` → `s3:ListAllMyBuckets`
- **Proxmox:** the "VM Monitor" privilege (`cloud-discovery-prerequisites.mdx:208`) was removed in Proxmox VE 9.
- **MediaWiki:** the version 1.31 requirement (`administration/parameters/knowledge-Base.md:18`) is end-of-life.

### Names and defaults

- `ChangeMe$2024` as the default password on a 26.10 image (`installation/first-web-access.md:28`, `quick-start-guide/setup-central-poller.mdx:123,137`).
- "i-Vertix4 Monitoring Central" plugin pack name (`quick-start-guide/monitoring-the-first-host.mdx:40,60`).
- The "Business Activity Diagram" widget (`events-alerts/viewing-events/dashboards.mdx:196`) needs BAM, which isn't documented anywhere else.
- "Free text search fields configurable in Centreon UI" (`events-alerts/viewing-events/resources-status.md:204`) isn't documented on the Centreon UI page.
- `installation/setup-central-poller/first-login.md:41`: IP blocking after 3 failed logins is described for console logins, which have no IP to block.

### Other inconsistencies

- `glossary.md:31` defines "Distributed architecture" differently from `architecture.mdx`.
- `glossary.md:97` recommends LVM "when you install your host system", but the product ships as pre-installed appliances.
- `glossary.md:269` points to Custom views, which are deprecated.
- `monitoring-resources/monitoring-services/service-template.md:88`: tablespaces and listener are Oracle checks, not MySQL.
- `reporting/business-intelligence/bi-job.mdx:331-334` says the job starts before the popover for choosing the period and receivers appears.

## Missing 26.10 changes (outdated rather than wrong)

- **SAML:** `administration/authentication/saml.mdx` doesn't say *Requested Authentication Context* is now off by default.
- **Pollers:** `installation/attach-a-poller-to-a-central-server.mdx` doesn't mention the automatic token/agent creation or the *Create new poller* shortcut.
- **Dashboards:** `events-alerts/viewing-events/dashboards.mdx` lacks contact-group sharing, the Status Grid state filter and the new Resource Table columns.
- **Network flows:** `installation/before-you-start/technical-information.md` has no Monitoring Agent connection.

## Remaining TODO-SCREENSHOT placeholders

- `installation/setup-central-poller/first-login.md:76`
- `quick-start-guide/setup-central-poller.mdx:174`
- `installation/attach-a-poller-to-a-central-server.mdx:193`
- `administration/parameters/data.md:17`
- `administration/platform-status/platform-Status.md:52`
- `managing-users-contacts/acl.md:296` (Reload ACL has no image at all)
