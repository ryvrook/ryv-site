import { site } from './site';

export type ProjectStatus = 'ACTIVE' | 'STABLE' | 'EXPERIMENTAL' | 'BACKLOG' | 'ARCHIVED';

export type Mod = {
  name: string;
  icon: string;
  version: string;
  group: 'Gameplay' | 'Server tools' | 'Libraries';
  summary: string;
  wiki?: string;
  curseforge?: string;
  downloads?: number;
  repo?: string;
  // Shown instead of a download count, e.g. not published yet.
  note?: string;
};

export type Project = {
  slug: string;
  name: string;
  status: ProjectStatus;
  lang: string;
  updated: string;
  complexity: 1 | 2 | 3 | 4 | 5;
  // Short labels shown beside the status, e.g. AI Assist.
  tags?: string[];
  license?: string;
  pinned?: boolean;
  // Lower numbers appear first among pinned projects.
  pinnedOrder?: number;
  // deployment link
  url?: string;
  // Label for the url row, defaults to url.
  urlLabel?: string;
  // Absent = private repo although I have been ignoring this tbh
  repo?: string;
  mirror?: { href: string; label: string };
  // Extra rows for the links panel, after url and source.
  links?: { label: string; href: string }[];
  // Square brand mark or representative project image.
  image?: string;
  // Wide hero capture of the live site, shown at the top of the project page.
  banner?: string;
  summary: string;
  body: string[];
  diagram?: string;
  // A suite of related releases listed on the project page.
  mods?: Mod[];
  // Date the mod download counts were read.
  modsCountedAt?: string;
  changelog: { date: string; message: string }[];
};

export const projects: Project[] = [
  {
    slug: 'hytale-mods',
    name: 'Hytale Mods',
    status: 'ACTIVE',
    tags: ['AI Assist'],
    lang: 'Java',
    updated: '2026-10-25',
    complexity: 5,
    pinned: true,
    pinnedOrder: 3,
    url: 'https://mods.ryvrook.com',
    urlLabel: 'wiki',
    links: [
      { label: 'curseforge', href: 'https://www.curseforge.com/members/ryvrook/projects' },
    ],
    image: '/projects/hytale-logo.png',
    banner: '/projects/hytale-mods-banner.webp',
    summary:
      'Fifteen server mods for Hytale and the wiki that documents them. Twelve are on CurseForge with 694 downloads, covering achievements, statistics, a live web map, an economy, factions, survival building, Discord, and an admin API.',
    body: [
      'I started writing Hytale server plugins on 2026-10-13 and it grew into a suite of fifteen mods. Each one is a server-side Java plugin built with Gradle, with no client mod to install, and runs on Hytale server 0.7.2. Twelve are published on CurseForge, where they had 694 downloads as of 2026-10-25.',
      'TrackerAPI sits underneath most of the suite. It hooks the engine once and publishes 77 typed event kinds, per-player counters, and an hourly journal, so Feats, Chronicle Stats, Atlas, and four other mods read the same stream instead of each patching the server. Since 1.2.0 it also binds to fourteen mods by other authors, from RPG Leveling to Angler\'s Almanac, so Feats can award a tab of achievements for each one and Chronicle Stats can keep their records. The mods also detect each other while running and only add shared features while a sibling is loaded, such as Coinage balances behind Dominion faction banks, Dominion faction threads in SocialBridge, and RestAPI route groups for eight other mods.',
      'The largest mods are Dominion Factions, with 209 commands and 259 settings, and Coinage, with 157 commands over one ledger for payments, banks, shops, an auction house, and trading. Atlas serves a live web map straight from the server, with terrain, markers, a timeline of every world, and 3D views. Feats ships 455 achievements on a plain server and up to 719 with every pack and sibling mod. Across the suite there are more than 600 commands and 1,000 settings, and the wiki documents every one of them for the thirteen mods it covers.',
      'The documentation lives at mods.ryvrook.com, an Astro Starlight site written from each repository\'s source rather than its README. Every mod has pages for commands, permissions, settings, APIs, integrations, and its changelog. A separate server section explains the mods to players on my own server, with 105 pages of guides that also cover the third-party mods running there.',
      'Schematic Blueprints, started on 2026-10-19 and now on CurseForge, saves builds or loads any prefab as a hologram, then lets a player in Adventure mode build it from their own inventory with a printer, easy place, a verifier, and a material list. ItemForge turns any held item into a custom item with its own name, stats, durability, and perks, and StackSize changes how many of an item fit in one slot. Polyglot, a chat translator, is documented and waiting on its first client test before it goes to CurseForge.',
    ],
    diagram: `                    hytale server 0.7.2
                            |
                            | engine hooks, registered once
                            v
+------------------------------------------------------------------+
| TRACKERAPI     77 typed event kinds · per-player counters ·      |
|                hourly journal · bindings for fourteen mods by    |
|                other authors · read by seven sibling mods        |
+------------------------------------------------------------------+
        |              |              |              |
        v              v              v              v
 +------------+ +------------+ +------------+ +--------------+
 | feats      | | chronicle  | | atlas      | | dominion     |
 | 455 feats, | | stats      | | live web   | | factions     |
 | 719 with   | | pages, web | | map, 3D,   | | claims,      |
 | every mod  | | dashboard  | | timeline   | | sieges, bank |
 +------------+ +------------+ +------------+ +--------------+
        |              |              |              |
        +--------------+------+-------+--------------+
                              | sibling detection: bind on load,
                              | unbind on unload, one setting each
                              v
 +--------------+ +----------------+ +------------------------+
 | coinage      | | socialbridge   | | restapi                |
 | one ledger,  | | discord relay, | | http api, rcon, admin  |
 | shops, bank  | | linking, roster| | dashboard, 144 routes  |
 +--------------+ +----------------+ +------------------------+

 standalone: schematic blueprints · lullaby · keepworkbenchtier ·
             workbench chest link · itemforge · stacksize · polyglot

 docs: mods.ryvrook.com, astro starlight, one section per mod,
       plus a server section with 105 pages of player guides`,
    modsCountedAt: '2026-10-25',
    mods: [
      {
        name: 'Feats',
        icon: '/projects/hytale/feats.png',
        version: '1.10.0',
        group: 'Gameplay',
        summary: '455 achievements in eleven tabs, up to 719 across 29 tabs with packs and other mods, with unlock toasts, a banner, a browser, and a points leaderboard.',
        wiki: 'https://mods.ryvrook.com/feats/',
        curseforge: 'https://www.curseforge.com/hytale/mods/feats',
        downloads: 79,
        repo: 'https://github.com/ryvrook/feats',
      },
      {
        name: 'Chronicle Stats',
        icon: '/projects/hytale/chronicle-stats.png',
        version: '1.6.1',
        group: 'Gameplay',
        summary: 'Per-player, per-world, and per-day statistics, with in-game pages, a self-served web dashboard, and records for fourteen other mods.',
        wiki: 'https://mods.ryvrook.com/chronicle-stats/',
        curseforge: 'https://www.curseforge.com/hytale/mods/chronicle-stats',
        downloads: 37,
      },
      {
        name: 'Atlas',
        icon: '/projects/hytale/atlas.png',
        version: '1.9.1',
        group: 'Gameplay',
        summary: 'Live web map served from the server with terrain, players, markers, a timeline of every world, 3D views, and a Java API with marker events.',
        wiki: 'https://mods.ryvrook.com/atlas/',
        curseforge: 'https://www.curseforge.com/hytale/mods/atlas',
        downloads: 83,
        repo: 'https://github.com/ryvrook/atlas',
      },
      {
        name: 'Coinage',
        icon: '/projects/hytale/coinage.png',
        version: '1.3.1',
        group: 'Gameplay',
        summary: 'Economy plugin with one ledger behind payments, banknotes, banks, shops, an auction house, trading, a casino, and rewards.',
        wiki: 'https://mods.ryvrook.com/coinage/',
        curseforge: 'https://www.curseforge.com/hytale/mods/coinage',
        downloads: 26,
      },
      {
        name: 'Dominion Factions',
        icon: '/projects/hytale/dominion.png',
        version: '0.7.2',
        group: 'Gameplay',
        summary: 'Factions with power-based claims, ranks, allies and nations, sieges, a bank and market, events, clan tags, and an API for other mods.',
        wiki: 'https://mods.ryvrook.com/dominion/',
        curseforge: 'https://www.curseforge.com/hytale/mods/dominion-factions',
        downloads: 32,
        repo: 'https://github.com/ryvrook/dominion-factions',
      },
      {
        name: 'Schematic Blueprints',
        icon: '/projects/hytale/schematic-blueprints.png',
        version: '0.1.10',
        group: 'Gameplay',
        summary: 'Saves builds as prefabs or loads any prefab as a hologram, then lets an Adventure mode player build it from their own inventory with a printer, easy place, a verifier, and a material list.',
        wiki: 'https://mods.ryvrook.com/schematic-blueprints/',
        curseforge: 'https://www.curseforge.com/hytale/mods/schematic-blueprints',
        downloads: 53,
      },
      {
        name: 'Lullaby',
        icon: '/projects/hytale/lullaby.png',
        version: '1.1.0',
        group: 'Gameplay',
        summary: 'Ends the night when a share or fixed number of players sleep, leaving AFK, Creative, and spectating players out of the count.',
        wiki: 'https://mods.ryvrook.com/lullaby/',
        curseforge: 'https://www.curseforge.com/hytale/mods/lullaby',
        downloads: 93,
        repo: 'https://github.com/ryvrook/lullaby',
      },
      {
        name: 'Keep Workbench Tier',
        icon: '/projects/hytale/keepworkbenchtier.png',
        version: '1.1.0',
        group: 'Gameplay',
        summary: 'An upgraded crafting bench drops as an item of its tier when broken, and placing that item gives the bench back at that tier, including benches from other mods.',
        wiki: 'https://mods.ryvrook.com/keepworkbenchtier/',
        curseforge: 'https://www.curseforge.com/hytale/mods/kwt',
        downloads: 214,
      },
      {
        name: 'Workbench Chest Link',
        icon: '/projects/hytale/workbenchchestlink.png',
        version: '1.0.0',
        group: 'Gameplay',
        summary: 'Links a crafting bench to the owner\'s registered chests and named stashes anywhere in the world, past the vanilla 14-block search.',
        wiki: 'https://mods.ryvrook.com/workbenchchestlink/',
        curseforge: 'https://www.curseforge.com/hytale/mods/workbench-chest-link',
        downloads: 12,
      },
      {
        name: 'ItemForge',
        icon: '/projects/hytale/itemforge.svg',
        version: '1.2.0',
        group: 'Gameplay',
        summary: 'Turns any held item into a custom item with its own id, name, description, damage, quality, durability, and ten kinds of perk, handed out with /give and kept across restarts.',
        note: 'not on CurseForge yet',
      },
      {
        name: 'StackSize',
        icon: '/projects/hytale/stacksize.svg',
        version: '1.0.0',
        group: 'Gameplay',
        summary: 'Changes how many of an item type fit in one inventory slot for everyone on the server at once, saved across restarts, with a reset back to the original.',
        note: 'not on CurseForge yet',
      },
      {
        name: 'SocialBridge',
        icon: '/projects/hytale/socialbridge.png',
        version: '0.2.1',
        group: 'Server tools',
        summary: 'Discord chat relay, account linking, roster, and faction threads, with its own bot login or a bridge to a bot you already run.',
        wiki: 'https://mods.ryvrook.com/socialbridge/',
        curseforge: 'https://www.curseforge.com/hytale/mods/socialbridge',
        downloads: 12,
      },
      {
        name: 'RestAPI',
        icon: '/projects/hytale/restapi.png',
        version: '0.3.2',
        group: 'Server tools',
        summary: 'HTTP API, RCON, and an admin dashboard with scoped keys, an audit log, OpenAPI docs, and route groups for eight sibling mods.',
        wiki: 'https://mods.ryvrook.com/restapi/',
        curseforge: 'https://www.curseforge.com/hytale/mods/restapi',
        downloads: 25,
        repo: 'https://github.com/ryvrook/Hytale-RestAPI',
      },
      {
        name: 'Polyglot',
        icon: '/projects/hytale/polyglot.png',
        version: '0.1.0',
        group: 'Server tools',
        summary: 'Translates public chat into each player\'s client language through a free Google endpoint or one of five other providers.',
        wiki: 'https://mods.ryvrook.com/polyglot/',
        note: 'not on CurseForge yet',
      },
      {
        name: 'TrackerAPI',
        icon: '/projects/hytale/trackerapi.png',
        version: '1.3.0',
        group: 'Libraries',
        summary: 'Shared library that publishes 77 typed event kinds, per-player counters, an hourly journal, and bindings for fourteen other mods to sibling plugins.',
        wiki: 'https://mods.ryvrook.com/trackerapi/',
        curseforge: 'https://www.curseforge.com/hytale/mods/trackerapi',
        downloads: 28,
        repo: 'https://github.com/ryvrook/trackerapi',
      },
    ],
    changelog: [
      { date: '2026-10-25', message: 'built ItemForge through 1.2.0, custom items with their own stats and perks' },
      { date: '2026-10-24', message: 'Schematic Blueprints 0.1.10 fires the vanilla place event so skill mods count printed blocks' },
      { date: '2026-10-23', message: 'Feats 1.10.0 and TrackerAPI 1.3.0 added tabs and bindings for fourteen mods by other authors' },
      { date: '2026-10-23', message: 'Chronicle Stats 1.6.1 added a Mods tab, dashboard page, and records for those mods' },
      { date: '2026-10-23', message: 'Keep Workbench Tier 1.1.0 keeps the tier of benches from other mods' },
      { date: '2026-10-22', message: 'added a block picker to the Schematic Blueprints materials page in 0.1.8, the build on CurseForge' },
      { date: '2026-10-21', message: 'StackSize 1.0.0, per-item stack limits that survive restarts' },
      { date: '2026-10-20', message: 'RestAPI 0.3.2 fixed the dashboard login link from another site' },
      { date: '2026-10-19', message: 'Feats 1.8.1, TrackerAPI 1.1.2, and Chronicle Stats 1.5.1 stopped counting chest swaps as items gained' },
      { date: '2026-10-19', message: 'published Workbench Chest Link 1.0.0 and started Schematic Blueprints' },
      { date: '2026-10-18', message: 'served the RestAPI admin dashboard from the mod in 0.3.0' },
      { date: '2026-10-18', message: 'moved every Feats string into Hytale\'s lang files in 1.8.0 and documented Polyglot 0.1.0' },
      { date: '2026-10-18', message: 'kept the top farming and alchemy bench tiers in Keep Workbench Tier 1.0.2' },
      { date: '2026-10-17', message: 'uploaded the rest of the suite to CurseForge' },
      { date: '2026-10-16', message: 'launched the wiki at mods.ryvrook.com with a player guide section for my server' },
      { date: '2026-10-16', message: 'released SocialBridge, RestAPI, and Keep Workbench Tier' },
      { date: '2026-10-16', message: 'linked Dominion, Feats, Atlas, and Coinage through sibling detection' },
      { date: '2026-10-15', message: 'published TrackerAPI, Coinage, and Chronicle Stats' },
      { date: '2026-10-14', message: 'published Feats and Lullaby, the first two mods on CurseForge' },
      { date: '2026-10-13', message: 'started Feats, Atlas, Dominion Factions, Lullaby, and Chronicle Stats' },
    ],
  },
  {
    slug: 'apollo-coffee',
    name: 'Apollo Coffee',
    status: 'ACTIVE',
    tags: ['AI Assist'],
    lang: 'HTML / JavaScript',
    updated: '2026-10-21',
    complexity: 2,
    pinned: false,
    image: '/projects/apollo-coffee-logo.svg',
    summary:
      'Static site for a coffee trailer in New Albany, Ohio, with a menu, visit and about pages, reviews, FAQ, a generated blog, and a daily Google rating refresh.',
    body: [
      'Apollo Coffee is a coffee trailer parked in a nursery lot in New Albany, Ohio. The site is plain HTML with one stylesheet, one small script, and self-hosted subset fonts, so every page loads in one round trip and scores well on the mobile metrics that matter for a business people find on their phone.',
      'A Node build script renders the blog from markdown, writes the RSS feed and sitemap, and stamps the Google rating and review count into the pages. A GitHub Actions job pulls the rating from the Places API every day and commits the change, so the number on the site stays current without anyone touching it.',
      'The logo was redrawn as an SVG to match the sign on the trailer. Photos are graded to one look and served in four sizes, and the map only loads when it scrolls into view. The site is built for Cloudflare Pages or Netlify and waits on the domain going live.',
    ],
    changelog: [
      { date: '2026-10-21', message: 'daily Google rating and review refresh from the Places API, scroll-loaded map, photo call to action band' },
      { date: '2026-10-20', message: 'added reviews, FAQ, contact, and blog pages with RSS, a mobile layout, graded photos, and self-hosted fonts' },
      { date: '2026-10-19', message: 'built the site with home, menu, visit, and about pages, the redrawn logo, sitemap, robots, and llms.txt' },
    ],
  },
  {
    slug: 'mckay-used-books',
    name: 'McKay Used Books',
    status: 'ACTIVE',
    tags: ['AI Assist'],
    lang: 'JavaScript',
    updated: '2026-10-24',
    complexity: 3,
    pinned: false,
    image: '/projects/mckay-logo.png',
    summary:
      'Static rebuild of a used bookstore\'s WordPress site on Cloudflare Workers, keeping the old URLs, with an owner admin for hours, closures, banners, and a form inbox.',
    body: [
      'McKay Used Books is a bookstore in Manassas, Virginia whose site ran on WordPress. This rebuild keeps every old URL and generates the whole site from one dependency-free Node script, with holiday hours, events, and structured data stamped in at build time and a daily rebuild action so the hours never go stale.',
      'The design is built around the store sign, with a wide Archivo typeface, the sign\'s blue, and an aisle directory on the home page. A Cloudflare Worker serves the static output and an owner admin at /admin/ for closures, banners, pop-ups, analytics IDs, and the inbox for the contact forms, so the owner never needs a CMS.',
      'A demo build mode produces a private preview with noindex headers and the forms turned off, and a handover guide walks the owner through deploying to their own Cloudflare account with one button.',
    ],
    changelog: [
      { date: '2026-10-24', message: 'added the Workers admin with owner settings and a form inbox, plus a demo build mode' },
      { date: '2026-10-22', message: 'redesigned around the store sign with Archivo wide type, sign blue, and an aisle directory' },
      { date: '2026-10-22', message: 'static rebuild of the WordPress site with the old URLs preserved and a daily rebuild action' },
    ],
  },
  {
    slug: 'eternal-love',
    name: 'Eternal Love',
    status: 'ACTIVE',
    lang: 'TypeScript',
    updated: '2026-10-24',
    complexity: 4,
    pinned: false,
    image: '/projects/eternal-love-logo.svg',
    summary: 'Storefront and owner dashboard for my brother\'s hand-forged metal roses, with Stripe checkout, custom requests, order fulfillment, and reviewed customer stories.',
    body: [
      'Eternal Love is the shop I built for my brother\'s hand-forged metal roses in Columbus, Ohio. One Next.js application serves the storefront, marketing pages, and a Payload CMS dashboard where he can manage the catalog and the work behind each order.',
      'Stripe handles checkout, while PostgreSQL stores products, stock, orders, and content. The owner dashboard tracks fulfillment, exports shipments for Pirate Ship, and handles transactional email with delivery records and retries. Custom requests become leads and quotes with Stripe Payment Links and an expiry workflow.',
      'Customer reviews use individual request tokens and an approval step before publication. Reference images and customer photos stay private, with metadata stripped from uploads. Occasions, products, navigation, and editorial pages are managed through the same CMS.',
      'The Docker stack runs on Dokploy behind Cloudflare, with scheduled jobs, readiness checks, and backups to R2. The storefront and operating workflows are built; the repository still tracks launch work around production accounts, payments, and final content.',
    ],
    diagram: `  browser
    |
    v
+------------------------------+
| cloudflare tunnel            |
| turnstile on public forms    |
+--------------|---------------+
               v
+------------------------------------------------------------------+
| web   one next.js 16 process                                     |
|                                                                  |
|   /          storefront, gallery, shop, compare, blog            |
|   /admin     payload cms 3: products, pages, orders, media,      |
|              reviews, custom requests                            |
|   /api       payload rest · stripe webhook · jobs runner         |
+-----|---------------------|---------------------|----------------+
      v                     v                     v
+----------------+  +------------------+  +----------------------+
| postgres 17    |  | media volumes    |  | stripe checkout,     |
| catalog, orders|  | 48 photos, nine  |  | resend mail, gtm     |
| content        |  | 360 videos       |  | and ga4              |
+----------------+  +------------------+  +----------------------+

 sidecars: cron curls the jobs runner every 15 minutes; backup
           runs pg_dump nightly and copies dumps and media to r2
 deploy:   dokploy compose, four services, no exposed port`,
    changelog: [
      { date: '2026-10-24', message: 'imported the real catalog, 48 photos and nine 360 videos, with media usage tracking in the CMS' },
      { date: '2026-10-24', message: 'rebuilt the home, gallery, shop, and compare pages from CMS globals and renamed the journal to blog with redirects' },
      { date: '2026-10-07', message: 'added Google Tag Manager from the CMS, GA4 ecommerce events, and Search Console verification' },
      { date: '2026-10-07', message: 'hardened public endpoints, checkout limits, authentication cookies, and media uploads' },
      { date: '2026-10-06', message: 'connected CMS navigation and product images and configured the shared deployment network' },
      { date: '2026-10-05', message: 'built the storefront, checkout, fulfillment dashboard, custom quotes, and customer reviews' },
    ],
  },
  {
    slug: 'duckrelay',
    name: 'DuckRelay',
    status: 'ACTIVE',
    lang: 'Go / TypeScript',
    updated: '2026-10-11',
    complexity: 4,
    pinned: true,
    pinnedOrder: 4,
    image: '/projects/duckrelay-logo.svg',
    summary: 'Rubber-duck passports that keep their story across owners, with tag claims, shared journeys, vehicle miles, and a companion mobile app.',
    body: [
      'DuckRelay gives a rubber duck a story that survives each owner. A tag opens its public passport, finders can claim it, and keepers add chapters as the duck moves on. Ducks can also be registered without a tag and get a public page by slug.',
      'Rigs represent the vehicles carrying the ducks, and a ride credits miles to every duck aboard. The Expo app includes a native trip recorder, manual rides, widgets, and Live Activity support. A social feed connects posts, comments, likes, follows, badges, and the growing flock.',
      'A Go modular monolith provides the API, outbox worker, and operator CLI over PostgreSQL. Next.js serves the public passports, claims, account pages, and admin tools. Photo storage uses an S3-compatible bucket, with private duck photos restricted to owners and followers.',
      'The tag-pack shop uses Stripe webhooks to turn paid checkouts into orders, with pack assignment and shipping handled by the admin. Account tools include passkeys, recovery codes, Google and Apple sign-in, exports, user blocking, and moderation controls. The repository records deployment rehearsals and App Store preparation; the app\'s eligibility is 16 and over.',
      'In October I added an admin command center with an audit log, a reports inbox, bans and timed suspensions, and Stripe refunds. Any duck can now start with a free printable paper tag, and the store lists sticker tag packs as coming soon. An admin encode station writes official packs onto blank chip stickers and prints round QR labels and pack cards for each batch. Public posts appear as postcards inside a duck\'s passport chapters, and the public pages gained drawn share images, structured data, numbered sitemaps, an RSS feed, and analytics behind a consent banner.',
    ],
    diagram: `  browser                        mobile app (expo, react native)
    |                                      |
    v                                      |
+-----------------------------+            |
| web   next.js 16, a server- |            |
|       only client that      |            |
|       signs with an         |            |
|       internal key          |            |
+-------------|---------------+            |
              |                            |
              v                            v
+------------------------------------------------------------------+
| api   one go binary, net/http, three commands                    |
|                                                                  |
|   serve    rest at /v1, passkeys, apple and google sign-in,      |
|            stripe checkout for tag packs                         |
|   worker   drains the outbox: apns and fcm pushes, resend        |
|            mail, periodic jobs                                   |
|   migrate  schema on deploy                                      |
+---------|----------------------------|---------------------------+
          |                            |
          v                            v
+------------------------+   +------------------------------+
| postgres 16            |   | private photo bucket         |
| ducks, journeys, tags, |   | minio locally, r2 or s3      |
| outbox rows            |   | in production                |
+------------------------+   +------------------------------+

 deploy: one compose stack under dokploy, distroless go and
         node images, cloudflare tunnel in front`,
    changelog: [
      { date: '2026-10-11', message: 'built numbered sitemap files and dated the Terms on web and mobile' },
      { date: '2026-10-10', message: 'added free printable paper tags and an encode station for sticker tag packs' },
      { date: '2026-10-09', message: 'added share images, structured data, an RSS feed, and consented analytics' },
      { date: '2026-10-08', message: 'added the admin command center with reports, bans, suspensions, and refunds' },
      { date: '2026-10-08', message: 'showed public posts as postcards in each duck\'s passport chapters' },
      { date: '2026-09-29', message: 'added tag-free duck registration, public slug pages, and passkey sign-in' },
      { date: '2026-09-29', message: 'prepared iOS review with privacy, blocking, sign-in, and 16-and-over eligibility' },
      { date: '2026-09-26', message: 'rehearsed deployment and added restore and moderation runbooks' },
      { date: '2026-09-25', message: 'added the social feed and native trip recorder' },
    ],
  },
  {
    slug: 'back2paper',
    name: 'Back2Paper',
    status: 'STABLE',
    lang: 'Go / TypeScript',
    updated: '2026-09-15',
    url: 'https://back2paper.ryvrook.com',
    complexity: 3,
    pinned: false,
    image: '/projects/back2paper-logo.svg',
    summary:
      'Turns official developer documentation into guided reading, paper-and-pen reasoning, online review, and optional practice, with three consolidated level books that print as real PDFs.',
    body: [
      'Back2Paper is a learning site built around the idea that some things stick better when you work them out on paper. Every lesson is grounded in the official documentation for its subject, walks the reader through the concept, then hands them a paper exercise before an online review checks their understanding. Reading and printing are free without an account; an account saves progress, bookmarks, notes, and community participation.',
      'The curriculum covers nine tracks, from web foundations, JavaScript, TypeScript, Go, Python, HTTP, and SQL through development practices and delivery, at Beginner, Intermediate, and Advanced levels. That is 233 published lessons and 291 companion examples, including 211 executed examples and 80 shell or HTML files checked for presence, each snippet extracted from its companion source file rather than typed into the prose. Every lesson carries an independent answer-key check and a learning-design review before it is published, and corrections land as new immutable revisions instead of overwriting the old ones.',
      'The site is a Next.js app over a Go modular monolith: one binary serves the API, runs the background worker, and provides the operator CLI, with PostgreSQL holding sessions, revisions, progress, and search. The content compiler parses Markdown and YAML into both HTML for the reader and Typst for print, so the web pages and the books come from one source model.',
      'Print is a first-class output rather than a stylesheet. The builder assembles any level, track, or custom selection into an A4 or Letter PDF with embedded fonts, a document outline, and PDF/UA tagging. Each printed lesson carries a QR code pinned to its exact revision, so a reader can scan the page to review online or record the study session, and a newer revision is offered without replacing the one they printed. The three canonical level books run to about 5,500 pages across both paper sizes, and tall code listings continue across pages instead of being compressed to fit.',
      'The site is deployed behind a Cloudflare Tunnel with optional Clerk sign-in. The print builder now offers note pages, writing-space and type-size controls, reading aids, flashcards, and study schedules, with stage-by-stage build progress. The official documentation catalogue includes 27 licensed manuals. Digital verification is recorded in the repository; physical print, scan, and reader trials remain separate release work.',
    ],
    diagram: `  browser
    |
    v
+------------------------------------------------------------------+
| web   next.js 16 app router · clerk or local sign-in ·           |
|       server components call the api inside the network,        |
|       client code hits /api/* which next rewrites                |
+--------------|---------------------------------------------------+
               v
+------------------------------------------------------------------+
| b2p   one go binary, net/http, goose migrations                  |
|                                                                  |
|   api      books, tracks, collections, discussions, exports      |
|   worker   claims jobs from postgres (skip locked), builds       |
|            book and print pdfs with a bundled typst              |
|   ops      migrate · seed · books · content · backup             |
+----------|----------------------------------|--------------------+
           v                                  v
+------------------------+       +-----------------------------+
| postgres 17            |       | storage volume              |
| content, revisions,    |       | built pdfs and uploads,     |
| users, the job queue   |       | qr links pinned to a        |
|                        |       | revision                    |
+------------------------+       +-----------------------------+

 deploy: compose with caddy, or a dokploy stack behind a cloudflare
         tunnel; images published to ghcr on tags`,
    changelog: [
      { date: '2026-09-15', message: 'added profile pictures and rebuilt the site layouts for phones' },
      { date: '2026-09-14', message: 'deployed with Clerk sign-in and rebuilt the books against the public origin' },
      { date: '2026-09-14', message: 'added configurable paper tools, staged print progress, and 27 licensed documentation manuals' },
      { date: '2026-09-10', message: 'rebuilt all six canonical books and recorded final verification and handoff' },
      { date: '2026-09-10', message: 'added saved collections with revision snapshots and discussion editing' },
      { date: '2026-09-10', message: 'kept code panels whole on the page and restored missing glyphs in print' },
      { date: '2026-09-10', message: 'added an official documentation directory with scoped PDF exports' },
      { date: '2026-09-09', message: 'authored, reviewed, and published all nine Advanced tracks' },
      { date: '2026-09-09', message: 'built and verified the complete Beginner books in A4 and Letter' },
      { date: '2026-09-09', message: 'pinned printed QR links and return journeys to the published revision' },
      { date: '2026-09-09', message: 'added the Go API, worker, content compiler, and Next.js site' },
    ],
  },
  {
    slug: 'presentelle',
    name: 'Presentelle',
    status: 'EXPERIMENTAL',
    lang: 'TypeScript / Swift',
    updated: '2026-09-09',
    complexity: 4,
    pinned: false,
    image: '/projects/presentelle-logo.svg',
    summary:
      'Experimental visual thinking workspace connecting physical boards, a durable working record, and AI-assisted drafts that the user reviews and confirms.',
    body: [
      'Presentelle is a workspace for developing ideas from a physical board without losing the history behind them. Projects hold sessions, captured boards, pinned checkpoints, corrected records, selected CSV evidence, and editable outputs, so the work can be resumed and revised later.',
      'The React workspace runs over a Bun and SQLite service, with versioned drafts, portable exports, local recovery, and live session updates. Assistant proposals stay separate from confirmed records until the user reviews them.',
      'A packaged desktop application manages its local services and guides setup for model commands and local speech transcription. Live sessions connect conversation with automatic board capture and interpretation. Phone capture pairs through a browser, with recovery for stalled camera previews and stale pairings.',
      'Optional sync transfers selected workspaces between the desktop and hosted workspace. Production phone pairing and sync have recorded acceptance checks, alongside installed macOS and Debian workflows. The project remains an experimental private preview; Windows installer diagnostics and broader user trials are separate from those verified paths.',
    ],
    diagram: `  browser        ios capture app (swiftui)       desktop (electron)
    |                     |                              |
    +----------+----------+                              |
               v                                        v
+------------------------------+          +-------------------------+
| gateway   caddy, one origin  |          | local host :3210        |
|           /api /oauth /mcp   |          | the same api and web,   |
|           to the api, the    |          | spawned on the machine  |
|           rest to web        |          +-------------------------+
+------|---------------|-------+
       v               v
+----------------+ +---------------------------------------------+
| web            | | api   bun, http and sse, better-auth,       |
| react 19 on    | |       mcp server for assistant clients      |
| vinext         | +--------|-------------------|----------------+
+----------------+          v                   v
                   +----------------+  +------------------------+
                   | sqlite         |  | local adapters         |
                   | sessions,      |  | codex or claude cli,   |
                   | drafts, pairs  |  | whisper.cpp speech     |
                   +----------------+  +------------------------+

 deploy: dokploy compose at presentelle.ryvrook.com; ios through
         eas, desktop installers unsigned`,
    changelog: [
      { date: '2026-09-09', message: 'verified production phone pairing and selected workspace sync' },
      { date: '2026-09-08', message: 'packaged the desktop workspace with local speech setup and managed services' },
      { date: '2026-09-07', message: 'added atomic local migrations and operational diagnostics' },
      { date: '2026-09-07', message: 'implemented session lifecycle, live updates, and traceable assistant drafts' },
    ],
  },
  {
    slug: 'directflock',
    name: 'Direct Flock',
    status: 'BACKLOG',
    lang: 'TypeScript',
    updated: '2026-08-31',
    complexity: 4,
    pinned: true,
    pinnedOrder: 6,
    repo: 'https://github.com/ryvrook/directflock',
    image: '/projects/directflock-logo.svg',
    summary:
      'Operator dashboard for the Flock Directories network and the production line around it: acquisition, lead research, site audits, outreach, generation, release, and monitoring.',
    body: [
      'A single-operator dashboard that runs the whole flock. It sits over the Flock Directories template and the acquisition pipeline, so scaffolding a site, drafting its content, building it, releasing it, and watching its deployment all happen in one place instead of a pile of terminal sessions.',
      'The dashboard never becomes a second source of truth. Site content stays in each directory\'s validated JSON file, written only through the template\'s canonical serializer, and every change lands as a git commit. When work needs doing, Direct Flock shells out to the template\'s own scripts and the pipeline\'s CLI as child processes, so each tree\'s own validators always apply.',
      'A new site goes from nothing to a live custom domain as one job. The wizard explores real Overture data for the chosen industry, generates a validated preset, runs the acquisition, ingests what the crawl found as draft listings, curates the drafts, and provisions the Cloudflare Pages project. The deployments page then compares what each production domain actually serves against the latest build-affecting commit and flags any site that has fallen behind.',
      'The same business records now feed a lead center. Direct Flock imports acquisitions and directories into consolidated records, audits their existing sites with quoted evidence, scores the opportunities, drafts grounded outreach, and can hand a qualified prospect to Wrensmith as a versioned site brief. Twenty CRM workflows sit at the other end when a lead needs to leave the dashboard.',
      'Acquisition mappings carry crawled service areas and social links into directory imports. The mapping can also be generated from the command line, with a report of unresolved categories and locations before anything is ingested.',
      'Site generation is evidence-first rather than a one-shot prompt. It carries a real design system and copy mode into the build, reads the generated site back whole, refuses unreadable sources, and can continue or repair a generation that stopped short of its plan.',
      'It runs on my Dokploy VPS with Postgres holding operational data only. Job history, build and deploy records, and acquisition run links live in the database, while git stays the audit trail for content and secrets stay in the deployment environment.',
    ],
    diagram: `  operator
    |
    |  cloudflare access policy -> cloudflared tunnel
    |  the container publishes no ports of its own
    v
+--------------------------------------------------------------------+
| DIRECT FLOCK            next.js + bun · docker on a dokploy vps    |
+--------------------------------------------------------------------+
| /new       /site/[dir]    /acquire     /jobs      /deployments     |
| scaffold   editors+gate   presets      run log    drift check      |
|    |            |            |            |            |           |
|    +------------+-----+------+------------+------------+           |
|                       |                                            |
|                       v                                            |
| job runner · 12 kinds · every step journaled, logs on /data        |
| release-class jobs take a single slot; cancel signals the child    |
+---------------------|----------------------------------------------+
                      | spawns child processes, cwd = a git tree
         +------------+--+-------------+------------------+
         v               v             v                  v
 +--------------+ +------------+ +-----------+ +--------------------+
 | scrape_flock | | flock      | | claude    | | wrangler           |
 | cli          | | template   | | code cli  | | + cf rest api      |
 |              | | scripts    | |           | |                    |
 | explore      | |            | | drafts    | | create pages proj  |
 | plan         | | scaffold   | | guides,   | | deploy the build   |
 | crawl        | | compose    | | landing   | | attach a domain    |
 | ingest       | | validate   | | pages,    | | poll until active  |
 |              | | --launch   | | seo copy  | | fetch / + verify   |
 | overture     | | release    | |           | |                    |
 | + duckdb     | |            | |           | |                    |
 +-------|------+ +------|-----+ +-----|-----+ +----------|---------+
         +-------+-------+-------------+                  |
                 v                                        v
 +---------------------------------+   +-----------------------------+
 | git working trees on /data      |   | cloudflare pages            |
 |                                 |   |                             |
 | a validated directory.json per  |   | one project per site, plain |
 | site, written only through the  |   | static output, no node      |
 | canonical serializer            |   | runtime, its own domain     |
 | commit + push -> github         |   +-----------------------------+
 | = the content audit trail       |                  |
 +---------------------------------+                  | polled from
                                                      | outside
 +---------------------------------+                  v
 | postgres 17 · ops data only     |   +-----------------------------+
 |                                 |   | monitor worker (cf worker)  |
 | job history, build and deploy   |   |                             |
 | records, acquisition run links. |   | every ten minutes; a status |
 | never content, never secrets    |   | change emails, /deployments |
 +---------------------------------+   | reads it for drift checks   |
                                       +-----------------------------+`,
    changelog: [
      { date: '2026-08-31', message: 'added command-line mapping generation and checks for the acquisition handoff' },
      { date: '2026-08-31', message: 'carried crawled service areas and social links into directory mappings' },
      { date: '2026-08-16', message: 'continue and repair site generations that stop short of the plan' },
      { date: '2026-08-14', message: 'ground site generation in evidence, copy modes, and a real design system' },
      { date: '2026-08-14', message: 'add Twenty CRM sync and workflow definitions' },
      { date: '2026-08-13', message: 'show the full production line on one page per site' },
      { date: '2026-08-09', message: 'audit, score, and consolidate prospects before handing them to Wrensmith' },
      { date: '2026-08-06', message: 'curate a site\'s draft listings and publish what stands up' },
      { date: '2026-08-06', message: 'take a site from scaffold to a live custom domain as one job' },
      { date: '2026-08-06', message: 'generate industry presets from the vendored Overture taxonomy' },
      { date: '2026-08-06', message: 'deployments page flags sites serving a stale build' },
    ],
  },
  {
    slug: 'flock-directories',
    name: 'Flock Directories',
    status: 'ACTIVE',
    lang: 'TypeScript',
    updated: '2026-09-01',
    complexity: 4,
    pinned: true,
    pinnedOrder: 7,
    url: 'https://flockdirectories.com',
    banner: '/projects/flock-directories-banner.webp',
    repo: 'https://github.com/ryvrook/flockdirectories',
    image: '/projects/flock-logo.png',
    summary:
      'Template for running many independent local business directories, where one validated data file becomes a static site on its own domain.',
    body: [
      'A network of focused local business directories and the template they all come from. One directory is one schema-validated JSON file holding brand, taxonomy, locations, guides, editorial landing pages, and every business record, so adding a directory means writing data rather than copying page components.',
      'Every site now lives in its own directory on main, so one working tree builds them all and a template fix reaches every site at once. Each directory still builds to plain static files, which means a deployed site needs no Node runtime and no database, and sites are never hosted together and never share a deployment.',
      'The product rules are the interesting part. Verification, claimed, featured, and sponsored stay four distinct states, payment never buys verification or organic ranking, and every listing carries the source behind its record along with the open data license that source requires. Only approved category and location pairs produce public pages, so filter URLs never compete with real ones.',
      'The flock has moved beyond its first Columbus directories. The same template now supports regional directories such as the Virginia meadery list and newer service directories for tree care and septic services, while Direct Flock operates all of them from one dashboard.',
      'The template now treats discovery and page quality as build requirements. It emits complete structured-data graphs, crawlable category and location hubs, and agent-facing discovery artifacts; thin listing pages stay out of the index, and a separate readiness gate catches sites that are not ready for ads or crawlers.',
    ],
    diagram: `  operator / Direct Flock         acquisition export + mapping
           |                                  |
           +----------------+-----------------+
                            v
+------------------------------------------------------------------+
| FLOCK DIRECTORIES     one shared template, one working tree      |
|                                                                  |
| directories/<id>/directory.json + per-site logos                 |
| brand, taxonomy, locations, guides, pages, sourced listings      |
|                                                                  |
| ingest as drafts -> review -> publish                            |
| all content writers use the canonical serializer                 |
+------------------------------------------------------------------+
                            |
                            v
+------------------------------------------------------------------+
| validate schema + references + launch requirements               |
| compile the selected brand; stage only that site's logos         |
+------------------------------------------------------------------+
                            |
             +--------------+---------------+
             v                              v
 +------------------------+   +----------------------------+
 | compiled manifest      |   | optional Postgres import   |
 | in-memory store        |   | tenant-scoped build data    |
 +-----------+------------+   +-------------+--------------+
             +--------------+---------------+
                            v
+------------------------------------------------------------------+
| DirectoryStore -> shared Next.js pages -> static export          |
|                                                                  |
| listing pages, approved category/location hubs, guides           |
| structured data, sitemap, robots, discovery artifacts            |
+------------------------------------------------------------------+
                            |
                            v
+------------------------------------------------------------------+
| out/ -> one Cloudflare Pages project per directory               |
| each site has its own deployment and custom domain               |
| public pages need no Node process or database at runtime         |
+------------------------------------------------------------------+

  optional browser forms -> contributions worker -> moderation
  submitted changes are reviewed before a content rebuild`,
    changelog: [
      { date: '2026-09-01', message: 'published 142 reviewed septic service listings' },
      { date: '2026-08-31', message: 'accepted JSON and delimited list fields on import and rejected empty taxonomy mappings' },
      { date: '2026-08-24', message: 'scaffolded the septic services directory from a new industry preset' },
      { date: '2026-08-18', message: 'completed listing enrichment for the tree care directory' },
      { date: '2026-08-16', message: 'deepened listing descriptions from source evidence and gated thin pages' },
      { date: '2026-08-13', message: 'added agent discovery, structured data graphs, and crawlable taxonomy hubs' },
      { date: '2026-08-08', message: 'expanded the meadery directory across Virginia' },
      { date: '2026-08-06', message: 'collapsed every site branch onto main, one tree builds all sites' },
      { date: '2026-08-06', message: 'per-brand compile and per-site logo staging keep builds flat' },
      { date: '2026-08-04', message: 'contributions worker can deliver by email instead of a database' },
      { date: '2026-08-04', message: 'launched the Columbus pet care directory with 112 reviewed listings' },
      { date: '2026-08-04', message: 'published the network landing page' },
      { date: '2026-08-01', message: 'initial directory template with schema validation and static builds' },
    ],
  },
  {
    slug: 'friday-bot',
    name: 'AskFriday Bot',
    status: 'STABLE',
    lang: 'TypeScript',
    updated: '2026-08-20',
    complexity: 3,
    pinned: false,
    url: 'https://askfriday.ryvrook.com',
    banner: '/projects/friday-bot-banner.webp',
    repo: 'https://github.com/ryvrook/friday-bot',
    image: '/projects/friday-logo.png',
    summary:
      'Private-server Discord bot with slash commands, mention and reply triggers, bounded channel context, and per-server provider and model settings.',
    body: [
      'The standalone Discord counterpart to the AskFriday Vencord extension. It answers slash commands, mentions, and replies to existing messages, with enough recent channel context to follow the conversation. Public and ephemeral responses are both supported.',
      'Each allowlisted server can choose its own provider and model, while the host keeps control of credentials and defaults. Settings persist across restarts, incompatible model overrides are cleared when providers change, and readable Discord errors replace raw quota and rate-limit failures.',
      'Built with Bun and discord.js, deployed as a locked-down systemd service. It only responds in explicitly allowlisted servers and never operates in direct messages.',
    ],
    changelog: [
      { date: '2026-07-27', message: 'documented systemd deployment and production setup' },
      { date: '2026-07-27', message: 'added provider choices, per-server models, and usage-limit handling' },
      { date: '2026-07-27', message: 'initial Discord bot release' },
    ],
  },
  {
    slug: 'boobies-media',
    name: 'Boobies Media',
    status: 'STABLE',
    lang: 'Go',
    updated: '2026-08-20',
    complexity: 4,
    pinned: false,
    url: 'https://boobies.ryvrook.com',
    repo: 'https://github.com/ryvrook/boobies-media',
    image: '/projects/boobies-media-logo.png',
    banner: '/projects/boobies-media-banner.webp',
    summary:
      'Private media library for a small group, with resumable uploads, remote ingestion, folders, tags, share pages, and automatic thumbnails.',
    body: [
      'A private image and video library built for a small group. It accepts files, whole folders, ZIP archives, chunked resumable uploads, and remote links from Discord, Twitter/X, YouTube, TikTok, and Medal, then probes the media, generates thumbnails, and deduplicates it by content.',
      'The library has folders, tags, search, bulk actions, anonymous share pages with Discord-friendly embeds, and user administration. External downloads are handled as background jobs with SSRF protections, and missing media tools degrade only the features that need them.',
      'The server is a single Go application with an embedded TypeScript interface and SQLite storage. It ships as a production container for Dokploy behind a Cloudflare Tunnel, with nightly rotating backups and no publicly exposed application port.',
    ],
    changelog: [
      { date: '2026-08-20', message: 'added folder and ZIP archive uploads' },
      { date: '2026-07-27', message: 'fixed Discord embeds for animated media' },
      { date: '2026-07-26', message: 'added remote-ingestion fallbacks and media tooling checks' },
      { date: '2026-07-23', message: 'initial private media library release' },
    ],
  },
  {
    slug: 'booby-bot',
    name: 'booby-bot',
    status: 'STABLE',
    lang: 'Go',
    updated: '2026-07-29',
    complexity: 3,
    license: 'MIT',
    pinned: false,
    url: 'https://boobies.ryvrook.com',
    repo: 'https://github.com/ryvrook/booby-bot',
    banner: '/projects/boobies-media-banner.webp',
    summary:
      'Discord bot that saves attachments and supported media links into a boobies-media library through reactions, watched channels, commands, and message actions.',
    body: [
      'The Discord client for boobies-media. React to a message, post in a watched channel, use /upload, or choose Save to media from a message menu, and the bot sends each attachment or supported link to the library with the right folder and attribution tags.',
      'A small worker pool handles ingestion while per-user and per-server rate limits control admission. A local SQLite ledger deduplicates Discord attachments by snowflake, preserves channel mappings and watch lists, and resumes unfinished jobs after a restart.',
      'Written in Go and deployed as a static distroless container alongside boobies-media. It never downloads or processes media itself: the server handles extraction, probing, thumbnails, and storage while the bot keeps only the Discord integration and ingestion state.',
    ],
    changelog: [
      { date: '2026-07-29', message: 'accepted typed folder paths in command options' },
      { date: '2026-07-29', message: 'documented usage, administration, and deployment' },
      { date: '2026-07-29', message: 'fixed the container build after a dependency revert' },
    ],
  },
  {
    slug: 'aut-script',
    name: 'AUT Script',
    status: 'STABLE',
    lang: 'Go',
    updated: '2026-07-30',
    complexity: 4,
    pinned: false,
    summary:
      'Linux CLI for recording, running, and scheduling durable browser workflows against a dedicated Chrome profile. One binary, journaled runs, resumable.',
    body: [
      'A command-line application that records browser workflows and runs them as compiled Go programs against a dedicated Chrome or Chromium profile. The recorder produces a reviewable draft rather than something that executes blind, and captured POST requests can be converted into reviewable request workflow drafts the same way.',
      'Runs are durable and auditable. Every step is journaled, outputs are checkpointed, and an interrupted run can be inspected, paused, resumed, or aborted rather than silently restarted. A cross-process browser lease keeps concurrent invocations from fighting over the same profile.',
      'The read-only side does data harvesting: a persistent scheduler keeps harvested values fresh, everything lands in SQLite with diagnostics, and freshness checks tell you when a value has gone stale. Workflow inputs are supported at runtime, including secret inputs that are never persisted.',
    ],
    diagram: `                        +------------------------+
                        | aut · one go binary    |
                        | a linux cli            |
                        +-----------|------------+
            +-----------------------+-----------------------+
            v                       v                       v
 +---------------------+ +---------------------+ +---------------------+
 | record              | | run                 | | harvest             |
 |                     | |                     | |                     |
 | drive the browser   | | each workflow is a  | | the read-only side  |
 | once; the recorder  | | compiled go program | | of the tool         |
 | emits a reviewable  | |                     | |                     |
 | draft, never a      | | inputs supplied at  | | a persistent        |
 | blind replay        | | run time; secret    | | scheduler keeps     |
 |                     | | inputs are never    | | values fresh and    |
 | captured POSTs      | | persisted           | | freshness checks    |
 | become request      | |                     | | flag a stale one    |
 | workflow drafts too | |                     | |                     |
 +----------|----------+ +----------|----------+ +----------|----------+
            +-------+---------------+                       |
                    v                                       |
   +---------------------------------+                      |
   | dedicated chrome / chromium     |                      |
   | profile                         |                      |
   |                                 |                      |
   | a cross-process lease means     |                      |
   | two invocations never fight     |                      |
   | over the same profile           |                      |
   +----------------|----------------+                      |
                    |                                       |
                    v                                       v
+----------------------------------------------------------------------+
| sqlite                                                               |
|                                                                      |
| run journal, one row per step  ->  inspect, pause, resume, or        |
| checkpointed step outputs          abort an interrupted run          |
| harvested values + diagnostics     rather than restart it blind      |
+----------------------------------------------------------------------+`,
    changelog: [
      { date: '2026-07-30', message: 'renamed the project and binary to AUT Script' },
      { date: '2026-07-28', message: 'completed recording and request workflow tooling' },
      { date: '2026-07-27', message: 'harvest scheduling and freshness safeguards' },
    ],
  },
  {
    slug: 'dotfiles',
    name: 'dotfiles',
    status: 'ACTIVE',
    lang: 'Nix',
    updated: '2026-07-26',
    complexity: 3,
    pinned: true,
    pinnedOrder: 8,
    repo: 'https://github.com/ryvrook/dotfiles',
    summary:
      'Flake-based NixOS system configuration plus GNU Stow-managed application dotfiles, with physical-host and disposable QEMU VM targets.',
    body: [
      'My NixOS system configuration and day-to-day application settings. Nix owns packages and the system. GNU Stow keeps application dotfiles as plain symlinked files you can edit without rebuilding the machine.',
      'The flake exposes both the physical host and a disposable QEMU VM, so the complete desktop can be tested from another Linux host before it reaches the real machine. The configuration covers the Niri desktop, shell, editors, terminal tools, gaming utilities, and supporting services.',
    ],
    changelog: [
      { date: '2026-07-26', message: 'added NixOS flake and QEMU VM target' },
      { date: '2026-07-26', message: 'moved the VM to the Niri session and host QEMU' },
      { date: '2026-07-26', message: 'fixed VM cursor integration' },
    ],
  },
  {
    slug: 'nef-list',
    name: 'nef-list',
    status: 'STABLE',
    lang: 'JavaScript',
    updated: '2026-07-17',
    complexity: 2,
    pinned: false,
    url: 'https://nef.ryvrook.com',
    banner: '/projects/nef-list-banner.webp',
    repo: 'https://github.com/ryvrook/nef-list',
    summary:
      'Stupid list for friends. Drop your name, pfp, socials, and a message. No accounts, dark mode only, one plain-JS file on Cloudflare Workers + D1.',
    body: [
      'A list anyone can add themselves to: name, pfp, social handles (Discord, Telegram, Twitter/X, Bluesky, Steam friend code), and a message. No accounts. Posting hands your browser a secret edit token in localStorage, and that token is what lets you edit or delete your own entry later.',
      'Every entry gets a permalink with proper Open Graph and oEmbed tags so it embeds nicely in Discord and Telegram. Social fields take usernames only. Paste a full profile URL and it gets stripped down to the handle. The only rule is no links in name, message, or handles.',
      'One plain-JS file on Cloudflare Workers with D1 storage. No build step. Wrangler bundles it on deploy.',
    ],
    changelog: [
      { date: '2026-07-17', message: 'initial release: entries, edit tokens, embeds' },
    ],
  },
  {
    slug: 'endpoint-game',
    name: 'endpoint-game',
    status: 'EXPERIMENTAL',
    lang: 'GDScript',
    updated: '2026-07-16',
    complexity: 2,
    pinned: false,
    summary: '2D roguelike built in Godot. Early and changing shape weekly.',
    body: [
      'A 2D roguelike in Godot 4. I\'m deep in the item system right now, mapping out an expansion roadmap and getting the plumbing right before the content volume arrives.',
      'I fixed sprite bleed and deepened the signal wall effect. It\'s still early enough that the interesting writeup is ahead of it.',
    ],
    changelog: [
      { date: '2026-07-16', message: 'item expansion technical roadmap' },
      { date: '2026-07-16', message: 'fixed sprite bleed, deepened signal wall' },
    ],
  },
  {
    slug: 'enterprise-vectordns',
    name: 'enterprise-vectordns',
    status: 'ACTIVE',
    lang: 'Go',
    updated: '2026-09-30',
    complexity: 4,
    pinned: true,
    pinnedOrder: 1,
    url: 'https://vectordns.dev',
    banner: '/projects/enterprise-vectordns-banner.webp',
    image: '/projects/vectordns-logo.png',
    summary:
      'Enterprise DNS monitoring in a single Go binary. REST API, WebSockets, admin panel, org dashboard. No microservices, no JS build step.',
    body: [
      'VectorDNS rebuilt for enterprise use as one Go binary that serves everything. The same process handles the REST API, WebSocket change notifications, the admin panel, and an org-facing dashboard rendered with htmx. No microservices and no JavaScript build step. Accounts can also enter through Corvid ID while the application keeps its own organization and permission boundaries.',
      'Org-scoped access control, webhook integrations, and append-style audit logging all live in the same binary. Ships as a Docker Compose stack with PostgreSQL, Redis, Prometheus, and Grafana. Staging and production modes enforce strict security checks like verify-full Postgres TLS.',
      'The recent work has been the less visible enterprise layer: contracted billing and capacity statements, TOTP and recovery codes, SSO boundaries, retention guarantees, queue recovery, operational digests, external health checks, and acceptance tests around export and disaster recovery.',
      'Monitoring quality still sits underneath all of it. DNS, certificate, and WHOIS scanners canonicalize their observations and record how each fact was captured. Certificate state follows the latest scan, including broken observations. Analytics and reports use the viewer\'s timezone with up to a year of history, scoped share links, and scheduled reports. Domain uptime comes from recorded status transitions and customer-flagged service checks.',
    ],
    diagram: ` browser dashboard      api clients, go sdk,      status pages on
 (htmx) + admin         vdns-cli, ~189 org        customer domains
 panel                  routes                    (txt-verified)
        |                      |                         |
        +----------------------+----+--------------------+
                                    v
+----------------------------------------------------------------------+
| built-in acme listener · cloudflare origin ca + authenticated        |
| origin pulls · X-Forwarded-For honoured only from TRUSTED_PROXIES    |
| host routing: MAIN_HOST is the app, any other host is a status page  |
+-----------------------------------|----------------------------------+
                                    v
+======================================================================+
| ENTERPRISE VECTORDNS      one go binary, no js build step            |
|                           embedded migrations, templates, assets     |
+----------------------------------------------------------------------+
| middleware  csp nonces · session-bound csrf · rbac · per-org rate    |
|             limits · rls guc bind · rfc 7807 problem responses       |
|                                                                      |
| surfaces    rest api · htmx dashboard · admin panel · /docs          |
|             /ws, six org channels · /metrics behind basic auth       |
|                                                                      |
| scheduler   dns cadence by plan 8h/2h/1h/10min · flap auto-          |
|             throttle · cert scan · ct poll · whois + expiry          |
|             sweep · subdomain discovery · health recompute           |
|                                                                      |
| queue       redis streams jobs · 12h analytics rollups · nightly     |
|             prune, retention sweeps, stripe reconciliation           |
+=======|=================================================|============+
        | state                                           | egress
        v                                                 v
 +---------------------------------+ +---------------------------------+
 | postgres 16                     | | dns egress                      |
 |                                 | |                                 |
 | row-level security per org      | | ~24 public resolvers, 6 regions |
 | hmac hash-chained audit log     | | rdap / whois, team cymru asn    |
 | aes-256-gcm on secret columns   | | crt.sh transparency logs        |
 +---------------------------------+ +---------------------------------+
 | redis 7                         | | byo-key enrichment              |
 |                                 | |                                 |
 | rate limits, streams job queue  | | securitytrails, whoisxml, whoxy |
 +---------------------------------+ +---------------------------------+
 | ha profile                      | | fan-out                         |
 |                                 | |                                 |
 | pgbouncer in transaction mode,  | | webhooks, hmac-sha256 signed,   |
 | redis primary + 2 replicas      | | ssrf-guarded · smtp · siem push |
 | + 3 sentinels                   | | · stripe billing events         |
 +---------------------------------+ +---------------------------------+

 /metrics -> prometheus -> grafana
   a per-org proxy rewrites promql to force-inject org_id, so
   one tenant can never read another tenant's series`,
    changelog: [
      { date: '2026-09-30', message: 'pinned certificate state to the latest scan and flagged broken observations' },
      { date: '2026-09-24', message: 'added a read-only per-organization production audit report' },
      { date: '2026-09-16', message: 'added timezone-aware analytics, scheduled reports, scoped sharing, and measured uptime' },
      { date: '2026-08-31', message: 'hardened DNS, certificate, and WHOIS history against fabricated changes' },
      { date: '2026-08-20', message: 'closed tenant-boundary gaps across admin, billing, jobs, webhooks, and realtime' },
      { date: '2026-08-18', message: 'added Corvid ID sign-in and product-network reporting' },
      { date: '2026-08-12', message: 'shipped enterprise billing, two-factor auth, retention, recovery, and acceptance tests' },
      { date: '2026-07-15', message: 'status transition history, partial snapshot sync, daily expiry sweep' },
      { date: '2026-07-06', message: 'auto-throttle flapping domains to daily checks' },
      { date: '2026-07-06', message: 'htmx redirects converted to HX-Redirect' },
    ],
  },
  {
    slug: 'roadrunner',
    name: 'roadrunner',
    status: 'STABLE',
    lang: 'JavaScript',
    updated: '2026-10-22',
    complexity: 3,
    pinned: true,
    pinnedOrder: 2,
    url: 'https://roadrunnerlog.com',
    links: [
      { label: 'app store', href: 'https://apps.apple.com/app/id6808694361' },
      { label: 'android', href: 'https://roadrunnerlog.com/downloads/roadrunnerlog.apk' },
    ],
    banner: '/projects/roadrunner-banner.webp',
    image: '/projects/roadrunner-logo.png',
    summary:
      'Maintenance logbook for every vehicle you own, on the web, the App Store, and Android. Service records, parts, costs, odometer history, file uploads.',
    body: [
      'Tracks maintenance for bicycles, motorcycles, cars, and trucks. Service records, parts used, costs, odometer readings, and file uploads (OBD-II dumps, receipts, photos, manuals). It replaces the "replaced oil at 82,450 mi" note in your phone with structured, searchable history.',
      'Three containers: Postgres 16, an Express API with JWT auth that runs its own migrations on boot, and nginx serving the React SPA. An Expo mobile app talks to the same API. The stack refuses to start without a real JWT secret. There is no insecure default.',
      'Reminders show overdue dates or mileage and export to your calendar. The mobile app now covers the web feature set, including personal parts lists and community guides, with controls for hiding guides and blocking authors. Recent work added store screenshots from a seeded demo garage and tablet layout fixes. The iOS app is live on the App Store, and Android users can install the APK from the site.',
    ],
    diagram: `  browser                           roadrunnerlog mobile (expo)
    |                                      |
    v                                      |
+------------------------------+           |
| cloudflare   tls, optional   |<----------+
|              tunnel          |
+--------------|---------------+
               v
+------------------------------+
| nginx   serves the react /   |
|         vite spa, proxies    |
|         /api/* to the api    |
+--------------|---------------+
               v
+------------------------------------------------------------------+
| api   node 22, express, runs its own migrations at startup       |
|       jwt sessions · google, apple, facebook sign-in ·           |
|       photo uploads with sharp · vin decoding via nhtsa vpic     |
+----------|-------------------------------|-----------------------+
           v                               v
+------------------------+     +----------------------------+
| postgres 16            |     | uploads volume             |
| garages, vehicles,     |     | photos and parts images    |
| maintenance, reminders |     |                            |
+------------------------+     +----------------------------+

 deploy: docker compose on a vps, three containers; mobile through
         eas build to the app store and a direct apk download`,
    changelog: [
      { date: '2026-10-22', message: 'moved the API and web images to Node 22' },
      { date: '2026-09-14', message: 'added App Store and direct Android download links to the landing page' },
      { date: '2026-09-10', message: 'built a seeded demo garage and simulator capture flow for store screenshots' },
      { date: '2026-09-05', message: 'polished mobile parts lists, photo uploads, and request recovery for iOS release preparation' },
      { date: '2026-09-03', message: 'added calendar exports, Apple and Facebook sign-in, and community guide moderation' },
      { date: '2026-09-02', message: 'brought the mobile app to feature parity with web and added a public landing page' },
      { date: '2026-07-13', message: 'overdue reminder labels include date or mileage' },
      { date: '2026-06-26', message: 'reminder list visual pass' },
    ],
  },
  {
    slug: 'treecreeper',
    name: 'treecreeper',
    status: 'EXPERIMENTAL',
    lang: 'TypeScript',
    updated: '2026-08-17',
    complexity: 3,
    pinned: true,
    pinnedOrder: 11,
    summary:
      'Website scanner for SEO readiness and AI-search readiness. Crawls a site, runs a catalog of checks, produces a diffable JSON report.',
    body: [
      'Crawls a site and runs a catalog of checks covering classic SEO readiness and the newer question of AI-search readiness, then produces a diffable JSON report so you can track a site check-over-check.',
      'One Docker image contains a Bun server on a Playwright/Chromium base, serving both the API and SPA, with Postgres alongside it. Migrations run on boot and interrupted scans recover automatically. It runs behind Dokploy with Cloudflare in front. The runbook covers the SSRF guard, egress hardening, and backups.',
      'Recurring scans are managed through the schedules page. Reports distinguish unmeasured categories from low scores, and the image optimizer shows thumbnail previews. The service can also run behind the Corvid gateway in pass-through mode.',
    ],
    diagram: `  a scan is started by hand or by the schedules page
    |
    v
+--------------------------------------------------------------------+
| TREECREEPER      one docker image: a bun server on a               |
|                  playwright / chromium base, api + spa in          |
|                  one process, postgres alongside it                |
+--------------------------------------------------------------------+
| scheduler   recurring scans; an interrupted scan is recovered      |
|             automatically instead of silently restarting           |
|      |                                                             |
|      v                                                             |
| crawler     ssrf guard on every fetch, hardened egress,            |
|             chromium renders the page before checks run            |
|      |                                                             |
|      v                                                             |
| catalog     classic seo readiness · ai-search readiness,           |
|             one catalog of checks run over the crawl               |
|      |                                                             |
|      v                                                             |
| report      one diffable json document per scan, so a site         |
|             can be tracked check over check                        |
+-----|--------------------------------------------------------------+
      |
      v
+------------------------------------+  +------------------------------+
| postgres                           |  | edge                         |
|                                    |  |                              |
| migrations run on boot             |  | cloudflare                   |
| scan state, reports, schedules     |  |    -> dokploy                |
| nightly backups                    |  |    -> the container          |
+------------------------------------+  |                              |
                                        | no exposed app port          |
                                        +------------------------------+`,
    changelog: [
      { date: '2026-08-17', message: 'added pass-through operation behind the Corvid gateway' },
      { date: '2026-07-22', message: 'added image previews and kept unmeasured categories distinct in reports and comparisons' },
      { date: '2026-07-13', message: 'schedules management page, phase 7 complete' },
      { date: '2026-07-13', message: 'dokploy and cloudflare deployment runbook' },
    ],
  },
  {
    slug: 'qwuickswap',
    name: 'qwuickswap',
    status: 'STABLE',
    lang: 'TypeScript',
    updated: '2026-07-04',
    complexity: 3,
    pinned: true,
    pinnedOrder: 12,
    url: 'https://qwuickswap.com',
    banner: '/projects/qwuickswap-banner.webp',
    image: '/projects/qwuickswap-logo.png',
    summary:
      'Self-hosted media multitool. Image conversion runs in the browser on WASM codecs, video trims and audio extraction run server-side through ffmpeg.',
    body: [
      'Images convert, resize, and compress entirely in the browser using the Squoosh WASM codecs (mozjpeg, WebP, AVIF, JPEG XL, OxiPNG, QOI), so those files never leave your machine. Video trimming, MP3 extraction, and short soundboard clips with waveform picking, volume, and fades run server-side through ffmpeg.',
      'The server-side tools sit behind a shared access key with queue depth limits, ffmpeg timeouts, and temp file TTLs, all tunable by env var. Runs as one Docker container behind a Cloudflare Tunnel.',
      'Newest thing in the studio is a gif mode, with gif creation as a first-class job type.',
    ],
    changelog: [
      { date: '2026-07-04', message: 'gif mode in studio, gif creation job' },
      { date: '2026-07-03', message: 'initial release' },
    ],
  },
  {
    slug: 'qwuick-bot',
    name: 'qwuick-bot',
    status: 'STABLE',
    lang: 'TypeScript',
    updated: '2026-07-04',
    complexity: 2,
    pinned: false,
    url: 'https://qwuick.aidensmith.dev',
    summary:
      'Discord front-end for qwuickswap. Paste a link, get back a trimmed video, an MP3, or a soundboard clip without leaving the channel.',
    body: [
      'QwuickSwap\'s Discord face. Paste a media link in a channel and get a trimmed video, an extracted MP3, or a short soundboard clip back. Embeds, buttons, and modals mean nobody has to memorize slash-command syntax. Sources are whatever the server can fetch through yt-dlp, which in practice means YouTube, TikTok, X, and embed-proxy links.',
      'The bot does no media processing itself. It holds the API secret and drives four endpoints: fetch the source, enqueue an ffmpeg job, poll progress into the Discord reply, then download and attach the result. Fetched sources live about 15 minutes server-side, so the same source can be re-edited from the Trim / MP3 / Clip buttons without re-downloading.',
    ],
    changelog: [
      { date: '2026-07-04', message: 'gif command and button' },
      { date: '2026-07-04', message: 'preserve entry point command on global register' },
    ],
  },
  {
    slug: 'this-site',
    name: 'this site',
    status: 'ACTIVE',
    lang: 'TypeScript',
    updated: '2026-10-25',
    complexity: 1,
    pinned: true,
    pinnedOrder: 5,
    repo: 'https://github.com/ryvrook/ryv-site',
    url: 'https://ryvrook.com',
    // Same picture as the home page.
    image: site.avatar ?? undefined,
    summary:
      'This site. Next.js, one column, two data files and a folder of markdown. You\'re looking at it.',
    body: [
      'This site is a fully static Next.js App Router project styled with Tailwind. Identity and projects live in typed data files, blog posts are plain markdown, and everything else renders from those, including the RSS feed and sitemap.',
      'It grew up in my old portfolio repo through a heavier "personal OS" concept before this design replaced it with a single column and fewer ideas. Now it lives in its own repo, which is where the old one felt it deserved to end up.',
    ],
    changelog: [
      { date: '2026-10-25', message: 'added Schematic Blueprints, ItemForge, and StackSize, architecture diagrams for five projects, and two client sites' },
      { date: '2026-10-19', message: 'added the Hytale mods catalog entry with a mod list, icons, and a banner' },
      { date: '2026-09-06', message: 'refreshed Now, Recent, and project entries from recent development history' },
      { date: '2026-08-07', message: 'added collapsible architecture diagrams to five project pages' },
      { date: '2026-08-06', message: 'published a post on how Direct Flock runs the flock' },
      { date: '2026-07-17', message: 'moved to its own repo, posts are markdown now' },
      { date: '2026-07-17', message: 'terminal redesign, file-based content' },
      { date: '2026-07-03', message: 'personal-os iteration' },
    ],
  },
  {
    slug: 'ternix',
    name: 'ternix',
    status: 'STABLE',
    lang: 'TypeScript',
    updated: '2026-10-05',
    complexity: 3,
    pinned: false,
    url: 'https://ternix.org',
    banner: '/projects/ternix-banner.webp',
    image: '/projects/ternix-logo.png',
    summary:
      'Build a NixOS config in the browser from real nixpkgs data, then push it to your repo as a pull request. Btw, this project sucks.',
    body: [
      'A Git-backed web workspace for assembling a NixOS / Home-Manager configuration. Search across nixpkgs packages, NixOS options, and Home-Manager options with popularity-boosted ranking, browse curated collections, and read detail pages built from real metadata pinned to the exact nixpkgs revision.',
      'The builder collects packages and options into a selection, takes a GPU driver and channel choice, and generates plain, valid Nix for configuration.nix, home.nix, or a flake. Signed-in users can push the result to one of their repos as an additive, collision-checked pull request. It never overwrites anything.',
      'Package and NixOS option data comes from the official search.nixos.org index; Home-Manager options come from its official docs-json output, pinned to a release and commit. The generator now uses a Nix parser, with bounded import processing and secret detection. Real Nix checks cover parsing, formatting, evaluation, and import round trips. If a source is down the UI reports the failure.',
    ],
    changelog: [
      { date: '2026-10-05', message: 'clarified the free web app and flake support in site metadata' },
      { date: '2026-09-30', message: 'rebuilt config generation on a Nix parser and bounded imported module processing' },
      { date: '2026-09-30', message: 'expanded secret detection for imported options' },
      { date: '2026-08-21', message: 'hardened application security boundaries' },
      { date: '2026-07-02', message: 'preset gallery, HM option browsing, builder UI overhaul' },
      { date: '2026-07-02', message: 'nix generation overhaul: configs work out of the box' },
    ],
  },
  {
    slug: 'wrensmith',
    name: 'wrensmith',
    status: 'BACKLOG',
    lang: 'TypeScript',
    updated: '2026-08-31',
    complexity: 4,
    pinned: false,
    image: '/projects/wrensmith-logo.png',
    summary:
      'Website production engine that turns a versioned business handoff into a grounded client site, then safely carries later drafts into an existing build.',
    body: [
      'Wrensmith takes a versioned handoff containing the business evidence, offer, positioning, and site brief, then creates and tracks the client site through generation and preview. Industry manifests define what each kind of site can accept, and every generated project exposes agent-ready artifacts rather than hiding its structure inside a prompt.',
      'The engine can use multiple model transports per generation, including authenticated CLI transports, while the dashboard records which transport actually ran and what it cost. Production runs as a small set of containerized services backed by Postgres, with idempotent mutation routes and a durable generation queue.',
      'It now handles existing sites as well as new ones. A draft update is applied through a bounded workflow that preserves the site around it, giving the operator a safe revision path instead of asking the model to regenerate everything.',
    ],
    changelog: [
      { date: '2026-08-31', message: 'added safe draft updates for existing sites' },
      { date: '2026-08-21', message: 'added production services, idempotent APIs, and per-generation model transports' },
      { date: '2026-08-21', message: 'registered Wrensmith with the Corvid product network' },
      { date: '2026-08-13', message: 'shipped the handoff-driven site creation, tracking, and preview pipeline' },
      { date: '2026-06-11', message: 'research layer: keyword strategy and positioning' },
      { date: '2026-06-11', message: 'operator workbench: document saves, logo upload, fresh previews' },
    ],
  },
  {
    slug: 'askfriday',
    name: 'AskFriday',
    status: 'STABLE',
    lang: 'TypeScript',
    updated: '2026-07-27',
    complexity: 3,
    pinned: false,
    url: 'https://askfriday.ryvrook.dev',
    license: 'Apache-2.0',
    repo: 'https://github.com/ryvrook/AskFriday',
    image: '/projects/friday-logo.png',
    summary:
      'Vencord plugin. Hover a Discord message and an LLM drafts a human-sounding reply into your compose box, using the surrounding conversation as context.',
    body: [
      'A Vencord userplugin. Hover any Discord message, hit Ask Friday, and an LLM drafts a reply using the recent messages around the target (before and after) so the reply actually follows the thread. The draft lands in your compose box to review, edit, and send. Nothing goes out automatically.',
      'Three providers (Anthropic, OpenAI, Google) and two auth modes: bring-your-own API key, or a local CLI mode that reuses your existing subscription through the official CLI login. Tone controls cover style, length, emoji use, and language matching, and regenerate replaces the previous untouched draft instead of stacking a second one.',
      'Desktop and Vesktop only. Requests route through the Electron main process to dodge browser CORS, which web Vencord can\'t do.',
    ],
    changelog: [
      { date: '2026-07-27', message: 'updated the landing page, policies, branding, and Worker observability' },
      { date: '2026-06-28', message: 'style modal replaces re-roll submenu, humanized replies' },
      { date: '2026-06-28', message: 'landing page served via Cloudflare Worker' },
    ],
  },
  {
    slug: 'swallowtail',
    name: 'Swallowtail',
    status: 'STABLE',
    lang: 'Go',
    updated: '2026-08-17',
    complexity: 4,
    pinned: true,
    pinnedOrder: 10,
    url: 'https://swallowtail.app',
    banner: '/projects/swallowtail-banner.webp',
    image: '/projects/swallowtail-logo.svg',
    summary:
      'Multi-tenant redirect-mapping SaaS. Upload an old sitemap, get back a CSV or htaccess of 301s with deterministic wildcard pattern detection.',
    body: [
      'Upload the sitemap of a site being migrated and get back a redirect map: CSV, htaccess, or nginx rules, with deterministic wildcard pattern detection. Built as a multi-tenant SaaS with a Next.js frontend and a Go backend split into API, background worker, and an opt-in SSRF-isolated headless-Chromium renderer for JS-heavy pages.',
      'The tenancy model is Postgres row-level security bound to an org GUC, with an append-only hash-chained audit log. The worker queue uses SELECT FOR UPDATE SKIP LOCKED with claim-epoch fencing and heartbeats that abort themselves strictly inside the requeue deadline.',
      'The match engine runs exact and wildcard matching first, then fuzzy matching on residuals (slug Jaccard plus depth and segment alignment), streaming progress to the review table over SSE. The match engine is merged, review interactions are in progress, and exports are next.',
    ],
    diagram: `  operator uploads the sitemap of the site being migrated
    |
    v
+--------------------------------------------------------------------+
| frontend        next.js · better auth · org switcher               |
+--------------------------------------------------------------------+
    |  eddsa jwt, 5 minute ttl
    v
+--------------------------------------------------------------------+
| api (go)        org-scoped rest · enqueues work · streams sse      |
+-----|---------------------------------------------------|----------+
      |  claim: select for update skip locked,            |
      |  claim-epoch fencing, heartbeats that             |  sse
      |  abort strictly inside the requeue deadline       |  progress
      v                                                   |
+---------------------------------------------+           |
| worker (go)                                 |           |
|                                             |           |
| sitemap discovery                           |           |
|       |  robots, common roots               |           |
|       v                                     |           |
| bfs crawl ---> +----------------------+     |           |
|       |        | renderer, opt-in     |     |           |
|       |        | headless chromium in |     |           |
|       |        | an ssrf-isolated     |     |           |
|       |        | sandbox, for js-     |     |           |
|       |        | heavy pages          |     |           |
|       |        +----------------------+     |           |
|       v                                     |           |
| match engine                                |           |
|   1 exact      old path == new path         |           |
|   2 wildcard   deterministic patterns       |           |
|   3 fuzzy      residuals only: slug         |           |
|                jaccard + depth +            |           |
|                segment alignment            |           |
+------------------|--------------------------+           |
                   |                                      |
                   v                                      v
+----------------------------------+        +--------------------------+
| postgres                         |        | review table             |
|                                  |        |                          |
| row-level security bound to an   |        | rows land as the engine  |
| org guc                          |        | streams them             |
| append-only hash-chained audit   |        +--------------------------+
| job queue tables                 |                     |
+----------------------------------+                     |
                                                         v
                                            exports: csv · htaccess
                                                     · nginx rules`,
    changelog: [
      { date: '2026-08-17', message: 'accepted authenticated Corvid gateway requests on read routes' },
      { date: '2026-06-23', message: 'per-side URL CSV download, admin cap override' },
      { date: '2026-06-20', message: 'optional headless rendering with SSRF-isolated renderer' },
      { date: '2026-06-19', message: 'sitemap autodiscovery, full-site crawler' },
    ],
  },
  {
    slug: 'corvid-platform',
    name: 'Corvid Platform',
    status: 'ACTIVE',
    lang: 'Go',
    updated: '2026-08-31',
    complexity: 4,
    pinned: false,
    image: '/projects/corviddata-logo.svg',
    summary:
      'Shared API gateway and operator console for the Corvid product network. API keys, consumers, usage metering, jobs, leads, and deployments.',
    body: [
      'A shared platform for the Corvid product APIs. One Go binary handles the authenticated gateway, consumer and API key management, usage metering, and upstream health checks, while a Next.js console provides the operator interface.',
      'Direct Flock runs as a product service behind the gateway. The console brings its sites, acquisitions, leads, jobs, mappings, and deployments into one workspace, alongside the other registered products. Recent work added clearer job outcomes, mapping review, deployment readiness, and existing-site update workflows.',
    ],
    diagram: `  operator browser                         API consumers
         |                                       |
         v                                       |
  Next.js admin console                          |
         | Clerk JWT                             | API key
         v                                       v
+------------------------------------------------------------------+
| CORVID PLATFORM          Go service behind Cloudflare Tunnel     |
|                                                                  |
| /admin/v1/*                  /apis/{product}/*                   |
| products, consumers, keys    authenticated product gateway       |
| jobs, leads, deployments     entitlements, quotas, rate limits   |
|                                                                  |
| background work: usage batches, rollups, retention, health       |
+------------------------------------------------------------------+
         |                                       |
         v                                       v
 +------------------------+   +----------------------------+
 | platform Postgres      |   | registered product APIs    |
 | consumers, keys, plans |   | private upstream services  |
 | usage, audit, registry |   | over corvid-products       |
 +------------------------+   +-------------+--------------+
                                            |
             +------------------------------+
             |                              |
             v                              v
 +------------------------+   +----------------------------+
 | Direct Flock           |   | other product services     |
 | sites, leads, mappings |   | Treecreeper, Starling,      |
 | acquisition + jobs     |   | Lyrebird, VectorDNS, ...   |
 +-----------+------------+   +-------------+--------------+
             |                              |
             v                              v
 +------------------------+   +----------------------------+
 | template working trees |   | product-owned data         |
 | build + deploy tools   |   | APIs and workers keep      |
 | git content history    |   | their domain state         |
 +------------------------+   +----------------------------+

  products report metrics and health back to the platform
  platform and products keep separate database boundaries
  the gateway reaches product data through HTTP, not shared SQL`,
    changelog: [
      { date: '2026-08-31', message: 'expanded operator workflows with job outcomes, mapping review, deployment readiness, and site updates' },
    ],
  },
  {
    slug: 'corviddata',
    name: 'corviddata',
    status: 'STABLE',
    lang: 'TypeScript',
    updated: '2026-08-05',
    complexity: 1,
    pinned: false,
    image: '/projects/corviddata-logo.svg',
    url: 'https://corviddata.com',
    banner: '/projects/corviddata-banner.webp',
    summary: 'Landing page for Corvid Data LLC.',
    body: [
      'Landing page for Corvid Data LLC. Services, branding, contact. Small on purpose.',
    ],
    changelog: [
      { date: '2026-08-05', message: 'added Flock Directories to the system map' },
      { date: '2026-06-16', message: 'services and logo update' },
    ],
  },
  {
    slug: 'randomizr',
    name: 'Randomizr',
    status: 'STABLE',
    lang: 'TypeScript',
    updated: '2026-06-14',
    complexity: 3,
    pinned: true,
    pinnedOrder: 9,
    url: 'https://therandomizr.com',
    banner: '/projects/randomizr-banner.webp',
    repo: 'https://github.com/ryvrook/Randomizr',
    image: '/projects/randomizr-logo.svg',
    summary:
      'Randomize anything. Any list, any source, twenty-plus methods from roulette wheel to plinko. Descendant of a 2012 original that still lives in og/.',
    body: [
      'Feed in data from any source (typed lists, CSV, Google Sheets, images, Letterboxd and Goodreads RSS, Wikipedia, number ranges) and pick a method: roulette wheel, card draw, slot machine, amidakuji ladder, single-elimination tournament, team splitter, sort race, canvas-physics plinko, and more. Results record to local history and any list can travel as a share link.',
      'The tool also includes The Entropy Press, with short articles on how the randomness works, and Discover, with nine channels pulling random things from public APIs. There is also a documented URL scheme for sharing lists and verdicts.',
      'The design is monochrome like the 2010 original: ink on warm paper, halftone dots, hard offset shadows, the original BPdots brand font. This is a rebuild of the first website I ever made, in 2012, to help my brothers and me pick a movie. The original site is preserved in the og/ directory.',
    ],
    changelog: [
      { date: '2026-06-14', message: 'self-hosted CORS proxy for Letterboxd/Goodreads RSS' },
      { date: '2026-06-11', message: 'navigation polish, dotted loading placeholders' },
    ],
  },
  {
    slug: 'agenttailor',
    name: 'Agent Tailor',
    status: 'STABLE',
    lang: 'TypeScript',
    updated: '2026-05-18',
    complexity: 2,
    pinned: false,
    summary:
      'Pixel-art workshop where dressing an AI agent configures it for real. Hat = LLM, goggles = vision, tool belt = MCPs.',
    body: [
      'A pixel-art workshop where you dress AI agents in clothing that maps to real capabilities. Pick a hat, pick an LLM. Strap on goggles, enable vision. Tie a tool belt, add MCPs and function tools. The dressed agent exports as JSON or generated TypeScript and Python code.',
      'The v1 ships a roster, four archetypes, a unified drag tailor built on dnd-kit with seven slots, about 22 starter items, and a library room where agents wander and speak when clicked. Cloud save through Supabase with RLS is opt-in. Without it everything lives in localStorage, and an importer migrates offline agents when you sign in.',
    ],
    changelog: [
      { date: '2026-05-18', message: 'localStorage to Supabase migration shipped' },
      { date: '2026-05-18', message: 'offline to online agent import on sign-in' },
    ],
  },
  {
    slug: 'vdns-tui',
    name: 'vdns-tui',
    status: 'STABLE',
    lang: 'Go',
    updated: '2026-04-03',
    complexity: 2,
    pinned: false,
    repo: 'https://github.com/Vector-DNS/vdns-tui',
    image: '/projects/vectordns-logo.png',
    summary: 'Terminal UI companion to the VectorDNS CLI. Full report view, interactive settings, account login.',
    body: [
      'VectorDNS for people who live in the terminal. A full report view (including rate limit warnings) and a settings view with account login for the remote features.',
      'Sits alongside vdns-cli in the Vector-DNS org. The CLI is the scriptable interface. This is the one you sit in.',
    ],
    changelog: [
      { date: '2026-04-03', message: 'full report view with rate limit warning' },
      { date: '2026-04-03', message: 'interactive settings view with login' },
    ],
  },
  {
    slug: 'vectordns',
    name: 'VectorDNS',
    status: 'STABLE',
    lang: 'TypeScript',
    updated: '2026-03-30',
    complexity: 4,
    pinned: false,
    url: 'https://vectordns.io',
    banner: '/projects/vectordns-banner.webp',
    image: '/projects/vectordns-logo.png',
    summary:
      'DNS lookup, WHOIS, and domain monitoring platform. Tracks DNS changes over time with visual diffs, plus teams and Stripe billing.',
    body: [
      'The core is DNS record lookup across all the common types, WHOIS via RDAP, domain availability, propagation checks across resolvers worldwide, and DNSSEC validation. Saved domains go on a dashboard where automated re-checks detect changes and show visual diffs of exactly what moved.',
      'Around that sit teams with role-based access, tagging with auto-tag rules based on record patterns, an in-app notification feed plus email alerts, data export in five formats, and Stripe subscription tiers. A tri-view UI (Simple, Standard, Advanced) keeps the same data usable at different experience levels.',
      'The architecture is split on purpose. Next.js on Vercel for the app, Supabase for auth and Postgres with RLS, and a Go microservice on a VPS doing the actual DNS work with direct UDP/TCP resolution.',
    ],
    changelog: [
      { date: '2026-03-30', message: 'propagation ignores timed-out resolvers' },
      { date: '2026-03-30', message: 'higher anonymous lookup limit' },
    ],
  },
  {
    slug: 'vectordns-server',
    name: 'vectordns-server',
    status: 'STABLE',
    lang: 'Go',
    updated: '2026-03-30',
    complexity: 3,
    pinned: false,
    image: '/projects/vectordns-logo.png',
    summary:
      'The Go microservice behind VectorDNS. Direct UDP/TCP resolution on miekg/dns, DNSSEC validation, propagation checks from 28 global resolvers.',
    body: [
      'Where VectorDNS actually does DNS. A Go microservice built on miekg/dns doing direct UDP/TCP resolution rather than shelling out to a stub resolver. It handles record lookups, DNSSEC chain validation, and propagation checks across 28 global resolver locations.',
      'It also owns the scheduled work, monitoring re-checks and monthly usage report emails. Runs on a VPS behind the Vercel frontend, deliberately outside the serverless sandbox so it can speak raw DNS.',
    ],
    changelog: [
      { date: '2026-03-30', message: 'propagation resolvers expanded to 28 locations' },
      { date: '2026-03-26', message: 'fixed false availability without RDAP coverage' },
      { date: '2026-03-24', message: 'monthly usage report emails' },
    ],
  },
  {
    slug: 'vdns-cli',
    name: 'vdns-cli',
    status: 'STABLE',
    lang: 'Go',
    updated: '2026-03-27',
    complexity: 3,
    pinned: false,
    license: 'GPL-3.0',
    repo: 'https://github.com/Vector-DNS/vdns-cli',
    image: '/projects/vectordns-logo.png',
    summary:
      'DNS and domain lookup CLI with colored output. Works with no account via local resolution. Connect VectorDNS for WHOIS, availability, and SSL.',
    body: [
      'A DNS and domain CLI that works out of the box. Pure Go resolution through your system resolver, no account, no rate limits. You get shorthand commands per record type, multi-domain lookups, propagation checks, side-by-side domain comparison, resolver benchmarking, and watch modes including prop --until-consistent.',
      'Logging in to VectorDNS unlocks WHOIS/RDAP data, domain availability, SSL certificate details, and DNSSEC-validated lookups.',
      'Ships as a Homebrew tap (brew install Vector-DNS/tap/vdns), go install, or prebuilt binaries for Linux, macOS, and Windows, with man pages.',
    ],
    changelog: [
      { date: '2026-03-27', message: 'compare and benchmark commands, expanded resolver list' },
      { date: '2026-03-27', message: 'man pages, DNS and client tests' },
    ],
  },
  {
    slug: 'lotus-mail',
    name: 'Lotus Mail',
    status: 'STABLE',
    lang: 'TypeScript',
    updated: '2026-03-25',
    complexity: 3,
    pinned: false,
    image: '/projects/lotus-mail-logo.png',
    summary:
      'Self-hosted web client for Resend. Compose, contacts, broadcasts, a visual template editor, and live delivery events.',
    body: [
      'Turns a Resend API key into a full email workspace. It handles delivery tracking, batch sends to hundreds of recipients, contacts and segments, scheduled broadcasts, and domain management with DNS verification.',
      'Templates come two ways, a Monaco code editor for HTML and React Email or a visual block-based builder with starter presets. Delivery webhooks stream into the UI live over SSE. The API key is encrypted at rest, and the whole thing runs on Docker Compose or Kubernetes.',
    ],
    changelog: [
      { date: '2026-03-25', message: 'production readiness overhaul' },
      { date: '2026-03-23', message: 'visual editor improvements for non-technical users' },
    ],
  },
  {
    slug: 'vectordns-admin',
    name: 'vectordns-admin',
    status: 'STABLE',
    lang: 'TypeScript',
    updated: '2026-03-25',
    complexity: 2,
    pinned: false,
    image: '/projects/vectordns-logo.png',
    summary:
      'Admin panel for VectorDNS. Invite codes with expiry, support email with threading, operational controls.',
    body: [
      'The ops panel for VectorDNS. Invite code management with expiry dates, plus a support email workflow where replies go through a full compose form with threading, CC/BCC, and scheduling.',
      'Kept separate from the customer-facing platform on purpose. Different audience, different blast radius.',
    ],
    changelog: [
      { date: '2026-03-25', message: 'invite code expiry and deletion' },
      { date: '2026-03-18', message: 'support replies: threading, CC/BCC, scheduling' },
    ],
  },
  {
    slug: 'webhaptics',
    name: 'WebHapticsTest',
    status: 'EXPERIMENTAL',
    lang: 'TypeScript',
    updated: '2026-03-04',
    complexity: 1,
    pinned: false,
    summary: 'Test bench for web haptics. A page of buttons, each firing a different vibration pattern.',
    body: [
      'A small Vite/React test bench for the web Vibration API. Buttons fire different haptic patterns so you can feel what phones actually do with the values you send.',
      'Exists to answer a question, not to ship. The answers feed into other projects.',
    ],
    changelog: [
      { date: '2026-03-04', message: 'more haptic test buttons and styles' },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
