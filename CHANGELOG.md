# Changelog

## 1.19.0 — 2026-11-29

- Add an Apple Silicon Mac app with a menu bar companion, measured network traffic, and local SQLite history. Distribute the ad-hoc signed app in a drag-to-Applications disk image.
- Update loaded and empty watercolor delivery vehicles and aircraft, their scale, and crane delivery animation across both platforms.

## 1.18.0 — 2026-10-12

- Add ten original imagegen watercolor cranes, from timber derricks and compact mobile cranes to colorful tower, gantry and heavy-lift equipment. Choose stable, varied equipment across work yards and keep animated cables attached to each design's hoist.
- Remove floating packages above delivery vehicles. Use the authored loaded and empty cargo beds, unload road freight behind the stopped vehicle, and keep enclosed vehicle and aircraft freight inside their holds.
- Fit wide crane booms inside compact city cards while preserving residents, construction progress, animation continuity and motion controls. Bundle every new illustration offline and add rendered crane and delivery checks.

## 1.17.3 — 2026-10-11

- Reuse one request-driven Windows snapshot worker, with fresh observations every eight seconds, bounded responses, timeout/crash recovery and parent-pipe shutdown. Batch process identities and adapter queries and read each executable's version once per snapshot.
- Checkpoint only changed SQLite usage rows and coverage hours, reuse prepared writes, and skip empty ETW sighting transactions. Preserve transactional retries, lifetime city totals and capture coverage.
- Audit installed CPU/GPU use and dense city rendering. Snapshot profiling fell from 4.13 CPU-seconds per read to 0.27–0.45 after warmup. See `docs/performance-audit-2026-10-11.md` for scope and measurements.
- Paint live cities on a retained canvas with cached scenery, cropped sprite sheets and 30 FPS activity. Preserve original watercolor artwork, measured construction, deliveries, ambient residents and motion controls. Dense desktop renderer-fixture CPU fell from 1.55 to 0.34 cores (78%); compact fell from 0.91 to 0.27 (70%). Hardware GPU 3D activity rose slightly, remaining below 1% in these samples. See `docs/renderer-redesign-2026-10-11.md` for repeat runs, memory and responsiveness tradeoffs, and rendered checks across all twenty tiers.

## 1.17.1 — 2026-10-10

- Reduce city stutter during two-second refreshes by skipping discarded scenery markup, caching scene references, avoiding unchanged DOM writes and sharing route grouping work.
- Enable hardware acceleration by default, with an explicit `--software-rendering` fallback for graphics-driver issues. Reduce animation layers while retaining watercolor actors, material deliveries and measured construction.
- Suspend dashboard polling and visual motion while minimized. Keep healthy setup checks off the traffic polling path and check them once a minute; explicit setup actions still check immediately.
- Preserve animation clocks through polling, growth, sorting, resizing and offscreen scrolling, and honor pause, motion settings and reduced motion.
- Add a repeatable ten-city performance audit. In the controlled fixture, compact CPU use fell about 39%, renderer memory about 29%, and minimized CPU use about 97%; dense full-width cities remain expensive. These figures exclude the real collector and do not measure power consumption.
- Verify visible city activity and delivery continuity at desktop, compact and phone sizes. The separate original traffic artwork-sizing assertion remains unchanged and fails on the committed baseline as well.

## 1.17.0 — 2026-10-10

- Give all twenty growth levels distinct, vivid watercolor architecture and street layouts, including the estate's formal gardens, the neighborhood's shared courtyard and the city's dense blocks and tram traffic.
- Assemble scenes from one hundred transparent architectural modules with proportional scaling. Complete individual measured work parcels while keeping established buildings opaque.
- Add animated gardeners, builders, cyclists, passenger trams and swaying greenery alongside walking residents, machinery, cranes and visible material deliveries. Increase population and transit as cities grow.
- Preserve live actors and animation timelines through polling, growth, sorting and resizing. Construction waits for measured incoming data while ambient life continues; pause, motion settings and reduced motion apply throughout.
- Bundle the generated artwork offline and extend rendered visual checks for differentiated places, local construction progress, material handoffs and responsive layouts.

## 1.16.0 — 2026-10-10

- Replace repeated house and tower work sites with twenty distinct imagegen watercolor architectural projects and eighty registered construction phases, from brick foundations and timber frames to scaffolded skyscrapers, green terraces and arcologies.
- Give neighboring yards different buildings and stagger their construction using measured lifetime downloads. Keep crews, machinery and animation timelines active across polling, growth, sorting and resizing while honoring pause and reduced motion.
- Deliver bricks, timber, steel, glass, pipes, electrical wire, concrete and facade panels from incoming vehicles into work yards with visible crew handoffs and material carts. Aggregate delivered stock without discarding earlier pallets.
- Add staffed railway gantries and waterfront piers with crane lifts, attached unloading cables, dock workers and forklifts. Keep freight corridors available until their in-flight deliveries finish.
- Bundle the original watercolor sources and isolated runtime textures for offline use. Verify all eighty phases, visible unloading and growth at desktop, compact and phone sizes, along with the full regression suite.

## 1.15.0 — 2026-10-10

- Add seven original imagegen watercolor icons for Node.js, Electron, Git, Windows Service Host, Epic Games Launcher, Creality Print and PioneerGame; share Git artwork with Git LFS and the HTTPS helper, and reuse GitHub and Steam artwork for their observed helpers.
- Cover the ten highest-traffic missing apps selected from recovered monthly history. Preserve transparent source pixels, installed shape references, exact prompts and measured badge bounds; verify 18–32px badges and desktop/phone layouts.
- Refine city traffic with smaller runtime textures, smooth braking and unloading, attached crane cargo, and continuous movement through refreshes and resizing.
- Paint the sky and its rare visitors with watercolor assets, retain long randomly timed quiet gaps, and honor pause and reduced motion.
- Expand city cards to the full scene width, with an overlaid app identity, measured growth footer and hourly graphs beneath App Info.
- Show one decimal place in road speed readings so sub-megabit traffic stays visible, and update the settlement preview checks to verify the current number format and separate direction captions.

## 1.14.0 — 2026-10-09

- Expand all twenty measured city stages into integrated watercolor settlements with residents, crews, cranes, machinery and construction spread throughout the scene.
- Keep ambient residents walking while construction waits for measured downloads; preserve animation timelines across polling, growth, sorting and resizing, and honor pause and reduced motion.
- Spread the download and upload roads farther apart. Overlay plain bold italic whole-number Mbit/s readings on the left of both routes, without colored badges or borders.
- Let incoming vehicles pull into the city, unload their goods, then continue to the right and fade out. Keep dropped parcels at the delivery point during departure.
- Verify responsive city layouts, visible delivery phases, measured construction progression, local lighting and animation continuity in the rendered UI.

## 1.13.0 — 2026-10-08

- Add twenty distinct city backgrounds with local-clock lighting, clouds and birds; bundle the complete painted world with the evolving transport routes.

- Paint six evolving road surfaces: dirt, gravel, single-lane paving, boulevards, small highways and large highways. Add separate rail, canal and flight corridors with airport and spaceport destinations.
- Keep the existing side-profile fleet level on horizontal contact lines, with grounded wheel shadows and ship wakes. Preserve deliveries, in-flight departure geometry, polling, growth, pause and reduced motion.
- Bundle original transparent imagegen atlases locally; verify all city stages, mixed transport, corridor draining and desktop/phone layouts.

## 1.12.0 — 2026-10-07

- Prefer watercolor badges, then cached Windows icons, then single-letter badges. Extract transparent 64-pixel Shell icons from packaged apps, executables, and exact-target Start Menu shortcuts; keep remote service identities tied to hostname evidence.
- Share background extraction across process IDs, persist the local cache, check executable changes, and retry unavailable icons without blocking traffic collection. Failed image loads retain their letter fallback.
- Add the Watercolor wishlist in Preferences: a persistent top ten ranked by observed network time over one calendar month. Combine overlapping TCP/UDP observations, retain all candidates and byte totals, and preserve the final ranking across restarts.
- Gate builds on native icon extraction and responsive badge/wishlist checks alongside the existing tests.
- Keep the animation loop running through two-second refreshes and preserve each vehicle's departure geometry when speed labels resize the road. Update city growth in place and retain live crew/delivery state; add resize and all-tier growth regressions plus a growing-city stress check.

## 1.11.1 — 2026-10-07

- Keep application speed values anchored to the right edge when changing units. Wider measurements expand leftward and shorten the road; verify all seven units at seven window widths.
- Compact city cards and align upload and download labels with their lanes. Keep growth details available in tooltips and accessible progress descriptions.
- Move process and browser source status into a dedicated sidebar card and streamline the sort controls.

## 1.11.0 — 2026-10-07

- Build cities progressively from measured downloads: staggered foundations, framed homes, partial towers, walls, roofs, and finishing reveal the next illustrated skyline before each level advances.
- Scale construction to six cranes and six scaffold crews in giant cities, with excavators, a cement mixer, material piles, and delivery activity. Preserve crew and machinery playback through refreshes, growth, sorting, pause, and reduced motion.
- Give all 20 delivery vehicles true side profiles for their horizontal routes, with three paint variants and matching empty cargo beds. Update measured sprite bounds, clipping, prompts, and artwork verification.
- Add native construction-phase catalogs and verify within-level progress, animation continuity, responsive layouts, and final-tier construction alongside the complete automated release checks.

## 1.10.0 — 2026-10-07

- Replace all 20 city stages with individually illustrated ink-and-watercolor scenes, from a timber shack to bustling markets, gardens, layered skylines, transit, and a space-age metropolis.
- Give every supply vehicle the same illustrated treatment with three paint or material variants, including pushcarts, bicycles, trucks, trains, helicopters, planes, and ships. Match open cargo vehicles to empty versions for delivery cross-fades.
- Illustrate construction crews, cranes, and parachute supplies while preserving live journey timing, animation continuity, motion preferences, and measured-byte milestones.
- Bundle and verify all 56 transparent runtime assets. Add the complete city/fleet catalogs, alpha-bound measurements, generation prompt records, and native visual checks.

## 1.9.1 — 2026-10-07

- Update application cards in place so live refreshes and sorting preserve connected city scenes and CSS animation timelines. Cache vehicle nodes and resize geometry to avoid repeated SVG searches and layout work during animation.
- Verify animation continuity through polling, sorting, growth and pause/resume, plus a ten-city live-refresh stress check.

## 1.9.0 — 2026-10-07

- Expand passive Windows collection with kernel process lifetimes, short-lived TCP lifecycle events and retransmission diagnostics; retain ETW-only and zero-byte connection sightings independently of socket snapshots.
- Refresh capture interface addresses, preserve multicast/broadcast and loopback observations, and prevent captured process ownership from being replaced by a stale reused PID.
- Add local hosts aliases, cached IPv4/IPv6 PTR names, existing unique NetBIOS host names and hosted Windows service candidates without destination queries.
- Include hidden/virtual adapters, IPv6 gateways/link-local addresses, interface settings, packet/discard counters and OS TCP/UDP/ICMP statistics; expose unavailable counters accurately.
- Report snapshot source health, separate event/buffer losses, unsupported schemas and native capacity loss; migrate history without discarding earlier observations. Add independent UDP fallback and correct on-link routing clues.
- Document OS coverage and remaining packet/name visibility limits in the Windows network collection audit.

## 1.8.0 — 2026-10-06

- Add separate opt-in Chrome and Edge Service Insight extensions and local native bridges alongside Firefox. All integrations and Enhanced Lookup default off.
- Attribute request hostname, server IP/port, page hostname and request-kind observations only to the matching browser family. Keep shared destinations uncertain and exclude Edge WebView processes.
- Include reproducible Manifest V3 extension ZIPs with stable, distinct IDs; Preferences exports each package and explains local installation. Browser source health, recent observations and connection details identify their source.
- Read Chromium proxy mode and Windows system-proxy configuration without collecting proxy URLs or credentials. Configured or uncertain proxy requests remain visible but cannot label direct sockets. Clearly mark Chromium TLS/certificate/secure-DNS fields unavailable; response-line versions do not establish the negotiated HTTP version.
- Verify caller origin, fragmented native frames, all three bridge registrations, independent disable behavior, private/cache exclusions and worker reconnection with Windows and browser API regression tests.

## 1.7.0 — 2026-10-06

- Explain destination identification in the dashboard, route/connection drawers and connection CSV: named hostname clues, shared-IP ambiguity, network hints and unidentified services. Show possible encrypted HTTPS/QUIC transport without inferring a streaming service from a port.
- Bundle sourced offline Google and Cloudflare network ranges and the AT&T IPv6 allocation observed during Firefox streaming. Keep provider-only destinations separate by IP and explicitly label their service unknown; this catalog is partial and does not perform online lookups.
- Normalize IPv6 and mapped IPv4 DNS matches, include cached CNAME aliases and observed TTLs, preserve earlier clues on continuously observed sockets/ETW flows, and fix empty candidate arrays suppressing available hostname evidence in live traffic and saved analytics.
- Verify passive aliases, expiration, socket recreation, ambiguous names, unchanged measured totals and the desktop/narrow service explanations with a Firefox destination fixture.

- Add passive process DNS ETW, existing firewall audit endpoints, process creation/product metadata, local routing/neighbor clues and source-health reporting without changing audit policy.
- Add an optional local Firefox request/TLS native messaging bridge and reproducible unsigned development add-on; correlate hostnames and page context while excluding private windows and page content. Mozilla signing remains required for persistent distribution.
- Add Enhanced Lookup, off by default, with individual PTR/RDAP actions, restricted registry referrals, provenance, bounded cache/concurrency and cancellation on disable. Preserve offline app guards.
- Retain evidence with historical intervals and process lifetimes; avoid assigning later names to earlier bytes. Verify native host framing and real Windows PowerShell compilation, Firefox API hooks, privacy filters, UI details and lookup defaults.

## 1.6.0 — 2026-10-06

- Compact application cards with larger app names, bold speeds at the right of each lane, and a shared footer for city progress, hourly usage graphs, and the services dropdown. Move PIDs and protocols into expandable Info.
- Build hourly graphs from measured one-minute byte totals, preserving route filters and completed transfers across the rolling hour.
- Add App Filter and Sort Options with App Name, Download Speed, Upload Speed, Total Download, Total Upload, and Total Bandwidth. Repeated clicks alternate ascending and descending; speed ordering follows displayed smoothed rates.
- Increase download/upload lane spacing, fit roads to available width, and reduce departure density on narrow screens while preserving existing journeys.
- Turn walkers to face their direction of travel and add helpers as cities grow, keeping existing workers and their animation progress through refreshes and growth.
- Verify all six sort choices in both directions, compact desktop/narrow layouts, hourly graph totals, and worker turning and growth.

## 1.5.0 — 2026-10-06

- Give each application one roomy city with services available in a collapsed dropdown, with colorful architectural line art and 20 measured-data growth stages, from a small shack to a space-age metropolis. Show the current level and progress toward the next milestone.
- Persist cumulative measured traffic separately from rolling-hour traffic; grow application cities from downloads only. Seed existing cities from retained measured history and preserve growth across idle periods, service restarts, and history pruning.
- Expand deliveries to 20 throughput tiers: wheelbarrows, handcarts, cargo cycles, scooters, vans, pickups, trucks, semis, trains, helicopters, tiltrotors, planes, barges, container ships, and a futuristic cargo ship. Preserve independent directions, threshold stability, full journeys, and parachute airdrops; offer every vehicle in the transport selector.
- Animate women and men receiving supplies, carrying timber, hammering, and operating cranes while traffic is active. Preserve animation nodes during refreshes and sorting; pause and reduced-motion settings apply to crews and vehicles.
- Put cities on the left with incoming deliveries and outgoing uploads. Preserve worker animation playback across refreshes and growth; unload supplies before workers carry them to the building site.
- Verify checkpoint rollback, saved growth, all 20 milestone boundaries, desktop/narrow layouts, refresh continuity, pause, reduced motion, and final-tier helicopter/ship deliveries. Generate a full artwork catalog for visual review.

## 1.4.0 — 2026-10-06

- Make roomy service cities the default expanded service view, with colorful architectural line art and seven measured-data growth stages, from shack to metropolis.
- Persist cumulative download + upload totals separately from rolling-hour traffic. Seed existing cities from retained measured history and preserve growth across idle periods, service restarts, and history pruning.
- Replace bicycles with wood pushcarts, trucks with loaded pickups, and jets with supply planes and parachute airdrops.
- Animate women and men receiving supplies, carrying timber, hammering, and operating cranes while traffic is active. Preserve animation nodes during refreshes and sorting; pause and reduced-motion settings apply to crews and vehicles.
- Verify checkpoint rollback, saved growth, desktop/narrow layouts, refresh continuity, pause, and reduced-motion behavior.

## 1.3.1 — 2026-10-03

- Remove the repeated Traffic Management heading and introductory copy.
- Feature wider traffic graphs in compact summary cards.
- Rename the transport panel to Live Data Transport and place filters and search beside their labels in a compact toolbar.
- Reduce application and service row padding so seven application rows fit at 1440×900, up from two.

## 1.3.0 — 2026-10-03

- Keep the completed Easy Button and its seven checks in Preferences, with a red exclamation beside Preferences when collection needs repair.
- Default traffic speeds to decimal Mbit/s; click any speed to cycle bit/byte units and save the choice across launches.
- Replace the sidebar tagline with “kneurons made this for you” and a copyright year fixed to the release metadata.
- Update native setup acceptance checks for the Preferences flow and verify speed switching and persistence.

## 1.2.0 — 2026-10-03

- Move the Easy Button into the left navigation after the first successful setup, keeping its progress and seven readiness checks available to expand.
- Verify collection readiness on later launches and periodic checks; show a red repair button when a check fails, including while display updates are paused.
- Move global search, live network status, Pause/Resume and Restart Service into the left navigation.
- Remove the Observatory sidebar text and postcard, Workspace breadcrumbs and live/sample network toggle.
- Display the full release version and update the footer to “MADE FOR THE KURIOUS.”
- Generate the dashboard version from package metadata and check that the package, lockfile and dashboard versions agree.

## 1.1.3

- Verify the companion's enabled sign-in startup entry through Electron's native launch-item API.
- Validate the executable, positional collector argument and Windows startup approval state.
- Verify setup completion through the installed app's actual bridge and seven readiness checks.
