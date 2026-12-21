const { themes } = require('prism-react-renderer');
const lightTheme = themes.github;
const darkTheme = themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {

    title: 'i-Vertix Documentation',
    tagline: 'Managing an IT infrastructure has never been easier',
    favicon: 'img/logo-ivertix-blue-100.png',

    // Set the production url of your site here
    // url: 'https://i-vertix.guide',
    url: process.env.REACT_APP_URL ?? 'https://i-vertix.guide',
    // Set the /<baseUrl>/ pathname under which your site is served
    // For GitHub pages deployment, it is often '/<projectName>/'
    baseUrl: '/',

    // use rspack for building
    future: {
        v4: true,
        faster: true,
    },

    // GitHub pages deployment config.
    // If you aren't using GitHub pages, you don't need these.
    organizationName: 'i-Vertix', // Usually your GitHub org/user name.
    projectName: 'i-vertix-documentation', // Usually your repo name.
    noIndex: false,

    onBrokenLinks: 'warn',
    onBrokenAnchors: 'warn',

    markdown: {
        hooks: {
            onBrokenMarkdownLinks: 'warn',
        },
    },

    // Even if you don't use internalization, you can use this field to set useful
    // metadata like html lang. For example, if your site is Chinese, you may want
    // to replace "en" with "zh-Hans".
    i18n: {
        defaultLocale: 'en',
        locales: ['en'],
    },

    customFields: {
        // latest published Plugin Store release, written by scripts/pluginpacks/update-release.mjs
        pluginStoreRelease: (({ plugin_version, config_version }) => ({ plugin_version, config_version }))(
            require('./scripts/pluginpacks/packs.json').release
        ),
        products: [
            {
                id: 'monitoring',
                label: 'IT Monitoring',
                description: 'i-Vertix IT Monitoring enables an extensive oversight of the IT environment, offering an integrated monitoring with immediate error correction',
                icon: '/img/logo-monitoring-1000.png',
                Image: '/img/logo-monitoring-1000.png',
                to: '/monitoring/intro',
            },
            {
                id: 'monitoringplugins',
                label: 'IT Monitoring Plugin Packs',
                description: 'Collection of plugin packs to monitor your hardware, network, cloud services, databases and applications with i-Vertix IT Monitoring',
                icon: '/img/logo-monitoring-1000.png',
                Image: '/img/logo-monitoring-1000.png',
                to: '/monitoringplugins/monitoring-plugins/plugin-store',
            },
            // {
            //     id: 'log-management',
            //     label: 'Log & Data Management',
            //     description: 'Hi, this is a description text. I am very long',
            //     icon: '/img/logo-log-management-1000.png',
            //     Image: '/img/logo-log-management-1000.png',
            //     to: '/log-management/intro'
            // },
            {
                id: 'asset-management',
                label: 'IT Asset Management',
                description: 'i-Vertix IT Asset Management & Inventory automatically detects, updates and manages all IT assets, providing a complete overview of their use and performance over time',
                icon: '/img/logo-asset-management-1000.png',
                Image: '/img/logo-asset-management-1000.png',
                to: '/asset-management/'
            },
        ]
    },

    clientModules: [require.resolve('./src/clientModules/openDetailsOnHash.js')],

    presets: [
        [
            '@docusaurus/preset-classic',
            {
                docs: false,
                theme: {
                    customCss: [require.resolve('./src/css/custom.css')],
                },
                sitemap: {
                    ignorePatterns: ['**/api/rest-api-v2', '**/api/rest-api-v1']
                },
                gtag: {
                    trackingID: 'G-L8P31DR244',
                    anonymizeIP: true,
                },
            }
        ],
        [
            'redocusaurus',
            {
                debug: Boolean(process.env.DEBUG || process.env.CI),
            }
        ],
    ],

    themes: [
        [
            require.resolve('./plugins/docusaurus-search-local'),
            /** @type {import("./plugins/docusaurus-search-local").PluginOptions} */
            ({
                hashed: true,
                indexBlog: false,
                docsRouteBasePath: ["monitoring", "monitoringplugins", "asset-management"],
                docsDir: ["monitoring_versioned_docs", "monitoringplugins", "asset-management_versioned_docs"],
                searchContextByPaths: [
                    {
                        label: "Monitoring",
                        path: "monitoring"
                    },
                    {
                        label: "Monitoring Plugin Packs",
                        path: "monitoringplugins"
                    },
                    {
                        label: "IT Asset Mangement",
                        path: "asset-management"
                    }
                ],
                useAllContextsWithNoSearchContext: true,
                explicitSearchResultPath: true,
                language: ["en"],
                ignoreFiles: [/rest-api-v/]
            }),
        ],
    ],

    plugins: [
        'docusaurus-plugin-image-zoom',
        [
            '@docusaurus/plugin-content-docs',
            {
                id: 'monitoring',
                path: 'monitoring',
                remarkPlugins: [require('./plugins/remark-inline-icons')],
                routeBasePath: 'monitoring',
                includeCurrentVersion: false,
                versions: {
                    "26.10": {
                        label: "✨ 26.10",
                        banner: "none",
                        badge: true
                    },
                    "24.10": {
                        label: "24.10",
                        banner: "none",
                        badge: true
                    },
                    "23.10": {
                        label: "23.10",
                        banner: "none",
                        badge: true
                    },
                    "22.10": {
                        label: "22.10",
                        banner: "none",
                        badge: true
                    },
                    // "22.04": {
                    //     label: "22.04",
                    //     banner: "none",
                    //     badge: true
                    // }
                }
            },
        ],
        [
            '@docusaurus/plugin-content-docs',
            {
                // not bound to a monitoring version -> unversioned (current version only)
                id: 'monitoringplugins',
                path: 'monitoringplugins',
                remarkPlugins: [require('./plugins/remark-inline-icons')],
                routeBasePath: 'monitoringplugins',
                sidebarPath: require.resolve('./monitoringplugins_sidebars/sidebars.json'),
            },
        ],
        [
            '@docusaurus/plugin-content-docs',
            {
                id: 'asset-management',
                path: 'asset-management',
                remarkPlugins: [require('./plugins/remark-inline-icons')],
                routeBasePath: 'asset-management',
                includeCurrentVersion: false,
                versions: {
                    "10": {
                        label: "✨ 10",
                        banner: "none",
                        badge: true
                    }
                }
            },
        ],
        /*         [
                    '@docusaurus/plugin-content-docs',
                    {
                        id: 'plugin-packs',
                        path: 'plugin-packs',
                        routeBasePath: 'plugin-packs',
                        sidebarPath: require.resolve('./plugin-packs/sidebar.js'),
                        // ... other options
                    },
                ], */
    ],

    themeConfig:
        /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
        ({
            image: "/img/ivertix-guide.jpg",
            docs: {
                sidebar: {
                    hideable: true,
                    autoCollapseCategories: true
                }
            },
            zoom: {
                selector: '.markdown img:not(.ivx-inline-icon)',
                background: {
                    light: 'rgba(255, 255, 255, 0.7)',
                    dark: 'rgba(50, 50, 50, 0.7)'
                },
                config: {
                    margin: 35
                }
            },
            // algolia: {
            //     // The application ID provided by Algolia
            //     appId: '26QPCG4J0S',
            //     // Public API key: it is safe to commit it
            //     apiKey: 'd0e8f15baedb811b3e2468e17c1f603e',
            //     indexName: 'i-vertix-docs',
            //     // Optional: see doc section below
            //     contextualSearch: true,
            //     // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
            //     // externalUrlRegex: 'external\\.com|domain\\.com',
            //     // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
            //     // replaceSearchResultPathname: {
            //     //     from: '/docs/', // or as RegExp: /\/docs\//
            //     //     to: '/',
            //     // },
            //     // Optional: Algolia search parameters
            //     searchParameters: {},
            //     // Optional: path for search page that enabled by default (`false` to disable it)
            //     searchPagePath: 'search',
            //     //... other Algolia params
            // },
            navbar: {
                title: '',
                logo: {
                    alt: 'i-Vertix',
                    src: 'img/logo-ivertix-100.png',
                },
                items: [
                    {
                        type: 'custom-ivertixDropdown',
                        label: 'Docs',
                        position: 'left',
                        items: [
                            {
                                label: "IT Monitoring",
                                description: "Keep a 360° view of your IT infrastructure",
                                icon: "/img/logo-monitoring-100.png",
                                id: "ivertix-monitoring",
                                docsPluginId: "monitoring"
                            },
                            {
                                label: "IT Monitoring Plugin Packs",
                                description: "Collection of plugins to monitor your hardware and applications",
                                icon: "/img/logo-monitoring-100.png",
                                id: "ivertix-monitoringplugins",
                                docsPluginId: "monitoringplugins"
                            },
                            // {
                            //     label: "Monitoring Plugin Packs",
                            //     description: "Collection of plugins to monitor your hardware and applications",
                            //     icon: "/img/logo-monitoring-100.png",
                            //     id: "ivertix-plugin-packs",
                            //     docsPluginId: "plugin-packs"
                            // },
                            // {
                            //     label: "Log & Data Management",
                            //     description: "Analyze logfiles and network traffic in real time",
                            //     icon: "/img/logo-log-management-100.png",
                            //     id: "ivertix-log-management",
                            //     docsPluginId: "log-management"
                            // },
                            {
                                label: "IT Asset Management",
                                description: "Automatically manage, track, inventory and update your IT assets",
                                icon: "/img/logo-asset-management-100.png",
                                id: "asset-management",
                                docsPluginId: "asset-management"
                            }
                        ]
                    },
                    {
                        to: "https://i-vertix.com/en/blog/",
                        label: "Blog",
                        target: '_blank'
                    },
                    {
                        to: "https://i-vertix.com/webinar-2/",
                        label: "Academy & Webinars",
                        target: '_blank'
                    },
                    {
                        to: "https://helpdesk.i-vertix.cloud/",
                        position: "right",
                        label: "Helpdesk Portal"
                    },
                    {
                        to: "https://www.i-vertix.com/",
                        position: "right",
                        className: "header-icon-link header-homepage-link",
                    },
                    {
                        to: "https://www.linkedin.com/company/i-vertix/",
                        position: "right",
                        className: "header-icon-link header-linkedin-link",
                    },
                    {
                        type: 'search',
                        position: "right"
                    },
                    // {
                    //     type: 'docsVersionDropdown',
                    //     docsPluginId: 'monitoring',
                    //     position: "right"
                    // },
                    // {
                    //     type: 'docsVersionDropdown',
                    //     docsPluginId: 'asset-management',
                    //     position: "right"
                    // },
                    // {
                    //     type: 'docsVersionDropdown',
                    //     docsPluginId: 'log-management',
                    //     position: "right"
                    // }
                ],
            },
            footer: {
                style: 'dark',
                links: [
                    {
                        title: 'Docs',
                        items: [
                            {
                                label: 'Monitoring',
                                to: '/monitoring/intro',
                            },
                            {
                                label: 'Monitoring Plugin Packs',
                                to: '/monitoringplugins/monitoring-plugins/plugin-store',
                            },
                            // {
                            //     label: 'Plugin Packs',
                            //     to: '/plugin-packs/intro',
                            // },
                            {
                                label: 'Asset Management',
                                to: '/asset-management/',
                            },
                            // {
                            //     label: 'Log Management',
                            //     to: '/log-management/intro',
                            // },
                        ],
                    },
                    {
                        title: 'Contact us',
                        items: [
                            {
                                label: 'sales@i-vertix.com',
                                to: 'mailto:sales@i-vertix.com',
                            },
                            {
                                label: '+39 0471 1430170',
                                to: 'tel:003904711430170',
                            }
                        ],
                    },
                    {
                        title: 'Links',
                        items: [
                            {
                                label: 'Helpdesk Portal',
                                to: "https://helpdesk.i-vertix.cloud/",
                            },
                            {
                                label: 'Credits',
                                to: 'https://i-vertix.com/en/credits/',
                            },
                            {
                                label: 'Legal information',
                                to: 'https://i-vertix.com/en/privacy-conditions/',
                            }
                        ],
                    },
                    {
                        title: 'Follow us on',
                        items: [
                            {
                                html: `
<div class="footer__socials">
<a href="https://www.linkedin.com/company/i-vertix/" target="_blank" rel="noreferrer noopener" aria-label="i-Vertix on LinkedIn">
    <img src="/img/socials/linkedin.svg" alt="LinkedIn" width="32" height="32" />
</a>
<a href="https://www.youtube.com/channel/UCa38ZZWVFpCX5XhY8v0UFnQ" target="_blank" rel="noreferrer noopener" aria-label="i-Vertix on Youtube">
    <img src="/img/socials/youtube.svg" alt="Youtube" width="32" height="32" />
</a>
</div>
<div class="footer__capterra">
<a href="https://www.capterra.com/reviews/229594/i-Vertix-IT-Network-Monitoring--Management?utm_source=vendor&utm_medium=badge&utm_campaign=capterra_reviews_badge" target="_blank" rel="noreferrer noopener" aria-label="i-Vertix Reviews - Capterra">
    <img src="https://assets.capterra.com/badge/b04a3bce76c7bb9ae072469a6424cd7b.svg?v=2178388&p=229594" alt="Capterra" />
</a>
</div>`,
                            }
                        ],
                    },
                ],
                // logo: {
                //     alt: 'i-Vertix',
                //     src: 'img/logo-ivertix-100.png',
                //     href: 'https://i-vertix.com',
                //     width: 100,
                //     height: 100,
                // },
                copyright: `Copyright © ${new Date().getFullYear()} i-Vertix`,
            },
            prism: {
                additionalLanguages: ['bash', 'diff', 'json'],
                theme: lightTheme,
                darkTheme: darkTheme,
            },
        }),
};

module.exports = config;
