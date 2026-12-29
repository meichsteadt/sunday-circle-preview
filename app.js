(() => {
  "use strict";

  // =========================================================================
  // 1. DUMMY DATA ("Sunday Circle")
  // =========================================================================
  const MEMBERS = {
    maya: { id: "maya", name: "Maya Lin", handle: "@mayalin", initials: "ML", color: "#18181b", bio: "Hosting Sunday dinners & collecting ceramic mugs." },
    sarah: { id: "sarah", name: "Sarah Chen", handle: "@sarahchen", initials: "SC", color: "#be123c" },
    marcus: { id: "marcus", name: "Marcus Brody", handle: "@marcus_b", initials: "MB", color: "#1d4ed8" },
    elena: { id: "elena", name: "Elena Rostova", handle: "@elena", initials: "ER", color: "#047857" },
    devon: { id: "devon", name: "Devon Park", handle: "@devonp", initials: "DP", color: "#7c3aed" }
  };

  const ROOMS = [
    { id: "general", title: "General", members: 18 },
    { id: "design-crit", title: "Design Crit", members: 9 },
    { id: "supper-club", title: "Supper Club", members: 14 },
    { id: "watercooler", title: "Watercooler", members: 18 }
  ];

  const SAMPLE_PHOTOS = [
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
  ];

  const POSTS = [
    {
      id: "p1",
      roomId: "general",
      authorId: "sarah",
      location: "Mission District",
      time: "2h",
      orientation: "landscape",
      photo: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
      caption: "Wrapping up our afternoon studio session! We spent three hours pinning up rough wireframes, testing typography scales at arm's length, and debating how quiet a social feed can feel when you strip away every unnecessary box. Thank you to everyone who brought sketches, film cameras, and fresh cardamom buns from Tartine—next Thursday we're doing a focused critique on mobile gestures and empty states.",
      loves: 24,
      loved: false,
      comments: [
        {
          id: "c1",
          authorId: "marcus",
          time: "1h",
          body: "The natural light in that corner room is unbeatable, especially around 4pm when it hits the brick wall.\n\nAlso, seeing the mobile layouts printed out at actual 1:1 scale on the table made a huge difference—the extra vertical breathing room between posts felt immediately calmer than what we had in Figma earlier this week.",
          replies: [
            {
              id: "r1",
              authorId: "sarah",
              time: "45m",
              body: "100% agreed. Printing at 1:1 caught two spacing issues we completely missed on a 27-inch monitor. I already reserved the same room for next Thursday afternoon if you want to bring the new typography pass."
            },
            {
              id: "r2",
              authorId: "devon",
              time: "38m",
              body: "I'll bring a few sheets of warm matte paper too so we can compare the print feel against the screen."
            }
          ]
        },
        {
          id: "c2",
          authorId: "elena",
          time: "32m",
          body: "Sad I missed this one—got stuck wrapping up client notes across town. Count me in for next week, and I can grab coffee from Four Barrel on the way over!",
          replies: [
            {
              id: "r3",
              authorId: "maya",
              time: "24m",
              body: "Yes please! Grab an extra oat cortado and I'll Venmo you."
            }
          ]
        },
        {
          id: "c5",
          authorId: "devon",
          time: "18m",
          body: "Still thinking about those cardamom buns tbh."
        ,
          replies: []
        },
        {
          id: "c6",
          authorId: "sarah",
          time: "10m",
          body: "Quick note for anyone joining next week: bring any rough sketches or half-baked ideas you want eyes on. No need to polish anything beforehand—the best conversations today started from messy pencil thumbnails.",
          replies: []
        }
      ]
    },
    {
      id: "p_portrait",
      roomId: "general",
      authorId: "devon",
      location: "Golden Gate Park",
      time: "3h",
      orientation: "portrait",
      photo: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&h=1350&q=80",
      caption: "Afternoon light hitting the conservatory glass.",
      loves: 19,
      loved: false,
      comments: []
    },
    {
      id: "p2",
      roomId: "general",
      authorId: "marcus",
      location: "Engineering",
      time: "4h",
      richTitle: "Why we're keeping the UI clean, borderless, and calm",
      richParagraphs: [
        "Over the past two weeks we stripped out almost every nested card, heavy drop shadow, and redundant label in the app. When every element sits on a warm canvas with generous vertical rhythm, your eye naturally settles on the photos and words instead of the container chrome.",
        "We also leaned into fluid CSS spacing tokens and native container queries so mobile and desktop feel like siblings rather than two separate products. On phones, photos go edge-to-edge and take center stage; on desktop, everything centers into a quiet reading measure.",
        "Next up is wiring this exact visual language into Rails ViewComponents, Stimulus micro-interactions, and Turbo morphing—keeping zero JS build complexity while making every tap feel immediate and tactile."
      ],
      richBullets: [
        "Label-free clarity: context and typography replace noisy form labels",
        "Compositor-only motion: smooth spring taps and slide-over threads",
        "Content first: short notes and long essays both breathe comfortably"
      ],
      richQuote: "Perfection is achieved not when there is nothing more to add, but when there is nothing left to take away.",
      loves: 18,
      loved: true,
      comments: [
        {
          id: "c3",
          authorId: "devon",
          time: "3h",
          body: "Loving the spring animation on the heart button and how calm the thread flyout feels without chat bubbles everywhere.",
          replies: []
        }
      ]
    },
    {
      id: "p3",
      roomId: "general",
      authorId: "elena",
      location: "Sausalito",
      time: "7h",
      orientation: "landscape",
      photo: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80",
      caption: "Slow morning pour-over before the fog cleared out over the bay.",
      loves: 31,
      loved: false,
      comments: []
    },
    {
      id: "p4",
      roomId: "design-crit",
      authorId: "devon",
      location: "Figma / CSS",
      time: "3h",
      richTitle: "Label-free forms: where to draw the line?",
      richBody: "Testing inline placeholders + icon affordances on the composer and search bar while keeping sr-only labels for screen readers. Feels much lighter on 375px screens.",
      loves: 15,
      loved: false,
      comments: [
        {
          id: "c4",
          authorId: "maya",
          time: "2h",
          body: "Works great for single-field inputs like search and quick replies!",
          replies: []
        }
      ]
    },
    {
      id: "p5",
      roomId: "supper-club",
      authorId: "maya",
      location: "Noe Valley",
      time: "5h",
      photo: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
      caption: "Menu locked for Sunday: handmade cacio e pepe, charred broccolini, and blood orange olive oil cake.",
      loves: 29,
      loved: true,
      comments: []
    },
    {
      id: "p6",
      roomId: "watercooler",
      authorId: "marcus",
      location: "SF",
      time: "1d",
      richTitle: "Weekend album rotation",
      richBody: "Drop whatever you've had on repeat this week—ambient, jazz, or upbeat cooking playlists.",
      loves: 11,
      loved: false,
      comments: []
    }
  ];

  const EVENTS = [
    {
      id: "e1",
      title: "Sunday Ceramics & Coffee",
      badge: "Tomorrow",
      time: "10:30 AM · Mission Studio",
      roomId: "general",
      hostId: "sarah",
      rsvp: "going",
      attendees: ["maya", "sarah", "marcus", "elena"]
    },
    {
      id: "e2",
      title: "Design Crit & Pizza Night",
      badge: "Thu",
      time: "6:30 PM · Maya's Loft",
      roomId: "design-crit",
      hostId: "maya",
      rsvp: "none",
      attendees: ["maya", "devon", "marcus"]
    },
    {
      id: "e3",
      title: "Marin Headlands Morning Hike",
      badge: "Sat",
      time: "8:00 AM · Rodeo Beach",
      roomId: "general",
      hostId: "elena",
      rsvp: "maybe",
      attendees: ["elena", "sarah"]
    },
    {
      id: "e4",
      title: "Sunday Cacio e Pepe Supper",
      badge: "Sun",
      time: "7:00 PM · Noe Valley",
      roomId: "supper-club",
      hostId: "maya",
      rsvp: "going",
      attendees: ["maya", "elena", "devon"]
    }
  ];

  // =========================================================================
  // 2. STATE
  // =========================================================================
  const state = {
    viewport: "desktop",
    feedMode: "editorial", // "gallery" | "editorial" | "immersive"
    landscapeMode: "ambient", // "ambient" | "matte" | "cinema"
    activeRoomId: "general",
    activeView: "room", // "room" | "events"
    activeSlideIndex: 0,
    sidebarCollapsed: false,
    searchQuery: "",
    composerText: "",
    composerPhoto: "",
    composerModalOpen: false,
    selectedPostId: "p1",
    selectedEventId: "e1",
    replyingToCommentId: null,
    eventFilterRoom: "all",
    eventFilterHost: "all",
    eventFilterRsvp: "all",
    sheetOpen: false,
    sheetType: "comments", // "comments" | "event"
    leftDrawerOpen: false,
    settingsOpen: false,
    newlyAddedPostId: null,
    expandedPosts: new Set(),
    expandedCaptions: new Set(),
    expandedComments: new Set()
  };

  let cleanupMainProgress = null;
  let cleanupSheetProgress = null;

  // =========================================================================
  // 3. ICONS & HELPERS
  // =========================================================================
  const ICONS = {
    menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`,
    sidebar: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="9" y1="4" x2="9" y2="20"/></svg>`,
    search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.65" y2="16.65"/></svg>`,
    heart: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    comment: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    image: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
    compose: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>`,
    calendar: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    chevronLeft: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    settings: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09c-.658.003-1.25.396-1.51 1z"/></svg>`
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function avatarHtml(memberId, size = 38) {
    const m = MEMBERS[memberId] || MEMBERS.maya;
    return `<span class="b-avatar" style="--avatar-size:${size}px;background:${m.color}" title="${esc(m.name)}">${esc(m.initials)}</span>`;
  }

  function totalComments(post) {
    return post.comments.reduce((acc, c) => acc + 1 + c.replies.length, 0);
  }

  function activeRoom() {
    return ROOMS.find((r) => r.id === state.activeRoomId) || ROOMS[0];
  }

  function filteredPosts() {
    const q = state.searchQuery.trim().toLowerCase();
    return POSTS.filter((p) => {
      if (p.roomId !== state.activeRoomId) return false;
      if (!q) return true;
      const author = MEMBERS[p.authorId]?.name.toLowerCase() || "";
      const text = `${p.caption || ""} ${p.richTitle || ""} ${p.richBody || ""} ${(p.richParagraphs || []).join(" ")} ${author}`.toLowerCase();
      return text.includes(q);
    });
  }

  function rsvpLabel(status) {
    if (status === "going") return "✓ Going";
    if (status === "maybe") return "? Maybe";
    if (status === "no") return "Can't go";
    return "RSVP";
  }

  // =========================================================================
  // 4. TEMPLATE PARTIALS
  // =========================================================================
  function renderNavItems() {
    return `
      ${ROOMS.map((r) => `
        <button type="button" class="b-room-link" data-action="select-room" data-room-id="${r.id}" data-active="${state.activeView === "room" && r.id === state.activeRoomId}">
          <span class="l-cluster" style="--cluster-space:10px"><span class="b-room-dot"></span><span>${esc(r.title)}</span></span>
          <span class="b-room-link__count">${r.members}</span>
        </button>
      `).join("")}
      <div class="b-rail__divider" role="separator"></div>
      <button type="button" class="b-room-link" data-action="select-events" data-active="${state.activeView === "events"}">
        <span class="l-cluster" style="--cluster-space:10px">${ICONS.calendar}<span>Events</span></span>
        <span class="b-room-link__count">${EVENTS.length}</span>
      </button>
    `;
  }

  function renderRail() {
    const me = MEMBERS.maya;
    return `
      <aside class="b-rail" aria-label="Rooms">
        <div class="b-rail__header">
          <span class="b-brand"><span class="b-brand__mark">C</span>Sunday Circle</span>
          <button type="button" class="b-icon-btn" data-action="toggle-sidebar" aria-label="Collapse sidebar">
            ${ICONS.sidebar}
          </button>
        </div>
        <nav class="b-rail__rooms" aria-label="Room list">
          ${renderNavItems()}
        </nav>
        <div class="b-rail__footer">
          <button type="button" class="b-room-link" data-action="open-settings">
            <span class="l-cluster" style="--cluster-space:10px">
              ${avatarHtml("maya", 30)}
              <span>${esc(me.name)}</span>
            </span>
            ${ICONS.settings}
          </button>
        </div>
      </aside>
    `;
  }

  function renderTopBar() {
    const title = state.activeView === "events" ? "Events" : activeRoom().title;
    const isImmersiveRoom = state.feedMode === "immersive" && state.activeView === "room";
    return `
      <header id="app-topbar" data-hidden="false" class="b-topbar">
        <div class="b-topbar__inner">
          <button type="button" class="b-icon-btn mobile-only" data-action="toggle-left-drawer" aria-label="Open navigation menu">
            ${ICONS.sidebar}
          </button>
          <h1 class="b-topbar__title">${esc(title)}</h1>
          <div class="b-search-wrap">
            <span class="b-search-icon">${ICONS.search}</span>
            <label for="room-search" class="sr-only">Search ${esc(title)}</label>
            <input id="room-search" type="search" class="b-search-input" placeholder="Search ${esc(title)}..." value="${esc(state.searchQuery)}">
          </div>
          ${isImmersiveRoom ? `
            <button type="button" class="b-icon-btn" data-action="open-composer-modal" aria-label="Write a post">
              ${ICONS.compose}
            </button>
          ` : ""}
        </div>
      </header>
    `;
  }

  function renderRichBlocks(post) {
    const paragraphs = post.richParagraphs || (post.richBody ? [post.richBody] : []);
    return `
      ${post.richTitle ? `<h3>${esc(post.richTitle)}</h3>` : ""}
      ${paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
      ${post.richBullets?.length ? `
        <ul class="b-rich-list">
          ${post.richBullets.map((item) => `<li>${esc(item)}</li>`).join("")}
        </ul>
      ` : ""}
      ${post.richQuote ? `<blockquote>${esc(post.richQuote)}</blockquote>` : ""}
    `;
  }

  function isLongRichPost(post) {
    const len = (post.richParagraphs || [post.richBody || ""]).join(" ").length + (post.richBullets || []).join(" ").length;
    return (post.richParagraphs && post.richParagraphs.length > 1) || len > 280;
  }

  function formatCommentParagraphs(body) {
    return String(body).split(/\n\s*\n/).map((p) => `<p>${esc(p)}</p>`).join("");
  }

  function renderCaptionBlock(post, baseClass) {
    if (!post.caption) return "";
    const isLong = post.caption.length > 150;
    const expanded = state.expandedCaptions.has(post.id);
    if (!isLong) {
      return `<p class="${baseClass}">${esc(post.caption)}</p>`;
    }
    return `
      <div class="${baseClass}">
        <p class="b-clamp-caption" data-expanded="${expanded}">${esc(post.caption)}</p>
        <button type="button" class="b-read-more" data-action="toggle-caption" data-post-id="${post.id}">
          ${expanded ? "Show less" : "more"}
        </button>
      </div>
    `;
  }

  function renderPostCard(post) {
    const author = MEMBERS[post.authorId] || MEMBERS.maya;
    const count = totalComments(post);
    const entering = state.newlyAddedPostId === post.id ? "b-post--entering" : "";
    const isSelected = state.sheetOpen && state.sheetType === "comments" && state.selectedPostId === post.id;
    const isLandscape = post.orientation !== "portrait";
    const isLongRich = Boolean(post.richTitle) && isLongRichPost(post);
    const isExpanded = state.expandedPosts.has(post.id);

    return `
      <article class="b-post b-post--editorial ${entering}" data-post-id="${post.id}" data-selected="${isSelected}">
        <header class="b-post__header">
          <div class="b-post__author">
            ${avatarHtml(post.authorId, 34)}
            <div class="b-post__name">${esc(author.name)}</div>
          </div>
          <span class="b-post__meta">${esc(post.time)}</span>
        </header>

        ${post.photo ? (isLandscape ? `
          <div class="b-media-frame b-media-frame--landscape">
            <img class="b-media-frame__bg" src="${esc(post.photo)}" alt="" aria-hidden="true" loading="lazy">
            <img class="b-media-frame__fg" src="${esc(post.photo)}" alt="Photo by ${esc(author.name)}" loading="lazy">
          </div>
        ` : `
          <div class="b-media-frame">
            <img src="${esc(post.photo)}" alt="Photo by ${esc(author.name)}" loading="lazy">
          </div>
        `) : ""}

        ${post.richTitle ? `
          <div class="b-post__editorial-rich">
            <div class="${isLongRich ? "b-long-post" : ""}" ${isLongRich ? `data-expanded="${isExpanded}"` : ""} style="display:flex;flex-direction:column;gap:var(--space-xs)">
              ${renderRichBlocks(post)}
            </div>
            ${isLongRich ? `
              <div>
                <button type="button" class="b-read-more" data-action="toggle-post-expand" data-post-id="${post.id}">
                  ${isExpanded ? "Show less" : "Read more"}
                </button>
              </div>
            ` : ""}
          </div>
        ` : ""}

        <footer class="b-post__actions">
          <button type="button" class="b-action-pill" data-action="toggle-love" data-post-id="${post.id}" data-loved="${post.loved}" aria-label="Love post">
            ${ICONS.heart}
            <span class="b-love-count">${post.loves}</span>
          </button>
          <button type="button" class="b-action-pill" data-action="open-post-comments" data-post-id="${post.id}" aria-label="View comments">
            ${ICONS.comment}
            <span class="b-comment-count">${count}</span>
          </button>
        </footer>

        ${renderCaptionBlock(post, "b-post__caption")}
      </article>
    `;
  }

  function renderEventCard(ev) {
    const attendees = ev.attendees.slice(0, 3);
    const room = ROOMS.find((r) => r.id === ev.roomId);
    const host = MEMBERS[ev.hostId];
    const meta = room && host ? `${ev.time} · ${room.title} · ${host.name}` : ev.time;

    return `
      <article class="b-card b-event" data-event-id="${ev.id}">
        <div class="b-event__top">
          <button type="button" style="background:none;border:0;text-align:start;padding:0" data-action="open-event-detail" data-event-id="${ev.id}">
            <div class="b-event__title">${esc(ev.title)}</div>
          </button>
          <span class="b-badge">${esc(ev.badge)}</span>
        </div>
        <div class="b-event__meta">${esc(meta)}</div>
        <div class="b-event__footer">
          <button type="button" class="l-cluster" style="--cluster-space:8px;background:none;border:0;padding:0" data-action="open-event-detail" data-event-id="${ev.id}">
            <span class="b-avatar-stack">
              ${attendees.map((id) => avatarHtml(id, 24)).join("")}
            </span>
            <span style="font-size:0.75rem;color:var(--color-muted);">${ev.attendees.length} going</span>
          </button>
          <button type="button" class="b-rsvp-btn" data-action="cycle-rsvp" data-event-id="${ev.id}" data-status="${ev.rsvp}">
            ${rsvpLabel(ev.rsvp)}
          </button>
        </div>
      </article>
    `;
  }

  function renderEventsView() {
    const q = state.searchQuery.trim().toLowerCase();
    const hostIds = [...new Set(EVENTS.map((ev) => ev.hostId))];
    const hasActiveFilters = state.eventFilterRoom !== "all" || state.eventFilterHost !== "all" || state.eventFilterRsvp !== "all" || Boolean(q);
    const events = EVENTS.filter((ev) => {
      if (state.eventFilterRoom !== "all" && ev.roomId !== state.eventFilterRoom) return false;
      if (state.eventFilterHost !== "all" && ev.hostId !== state.eventFilterHost) return false;
      if (state.eventFilterRsvp === "going" && ev.rsvp !== "going") return false;
      if (state.eventFilterRsvp === "none" && ev.rsvp !== "none") return false;
      if (!q) return true;
      const roomTitle = ROOMS.find((r) => r.id === ev.roomId)?.title || "";
      const hostName = MEMBERS[ev.hostId]?.name || "";
      return `${ev.title} ${ev.time} ${ev.badge} ${roomTitle} ${hostName}`.toLowerCase().includes(q);
    });

    return `
      <div class="b-filter-bar" aria-label="Filter events">
        <label for="filter-event-room" class="sr-only">Filter by room</label>
        <select id="filter-event-room" class="b-filter-select" data-active="${state.eventFilterRoom !== "all"}">
          <option value="all" ${state.eventFilterRoom === "all" ? "selected" : ""}>All rooms</option>
          ${ROOMS.map((r) => `<option value="${r.id}" ${state.eventFilterRoom === r.id ? "selected" : ""}>${esc(r.title)}</option>`).join("")}
        </select>

        <label for="filter-event-host" class="sr-only">Filter by host</label>
        <select id="filter-event-host" class="b-filter-select" data-active="${state.eventFilterHost !== "all"}">
          <option value="all" ${state.eventFilterHost === "all" ? "selected" : ""}>All hosts</option>
          ${hostIds.map((id) => `<option value="${id}" ${state.eventFilterHost === id ? "selected" : ""}>${esc(MEMBERS[id]?.name || id)}</option>`).join("")}
        </select>

        <button type="button" class="b-pill-btn" data-action="toggle-event-rsvp-filter" data-val="going" data-active="${state.eventFilterRsvp === "going"}">Going</button>
        <button type="button" class="b-pill-btn" data-action="toggle-event-rsvp-filter" data-val="none" data-active="${state.eventFilterRsvp === "none"}">Needs RSVP</button>
        ${hasActiveFilters ? `<button type="button" class="b-filter-reset" data-action="reset-event-filters">Clear</button>` : ""}
      </div>

      <div class="l-stack" style="--stack-space:var(--space-s)">
        ${events.length ? events.map(renderEventCard).join("") : `
          <div class="b-card b-empty">
            <p style="font-weight:600;color:var(--color-ink)">No matching events</p>
            <p style="font-size:0.875rem;margin-top:4px;">Try clearing a filter or searching another term.</p>
          </div>
        `}
      </div>
    `;
  }

  const TEXT_SLIDE_TONES = ["#f5f1ea", "#eef2ee", "#f6efef"];

  function renderImmersiveSlide(post, index) {
    const author = MEMBERS[post.authorId] || MEMBERS.maya;
    const count = totalComments(post);
    const isPhoto = Boolean(post.photo);
    const isLandscape = isPhoto && post.orientation !== "portrait";
    const tone = TEXT_SLIDE_TONES[index % TEXT_SLIDE_TONES.length];
    const slideClasses = [
      "b-slide",
      isPhoto ? "b-slide--photo" : "b-slide--text",
      isPhoto ? (isLandscape ? "b-slide--landscape" : "b-slide--portrait") : ""
    ].filter(Boolean).join(" ");

    let mediaMarkup = "";
    if (isPhoto) {
      mediaMarkup = `
        <div class="b-slide__bg">
          <img src="${esc(post.photo)}" alt="" aria-hidden="true" loading="lazy">
        </div>
        <div class="b-slide__scrim"></div>
        <div class="b-slide__stage">
          <img class="b-slide__frame" data-action="toggle-slide-zoom" src="${esc(post.photo)}" alt="Photo by ${esc(author.name)}" loading="lazy">
        </div>
      `;
    } else {
      const isLong = isLongRichPost(post);
      mediaMarkup = `
        <div class="b-slide__poster">
          <div class="b-slide__poster-body" data-long="${isLong}">
            <h2>${esc(post.richTitle || "")}</h2>
            ${(post.richParagraphs || [post.richBody || ""]).map((p) => `<p>${esc(p)}</p>`).join("")}
            ${post.richQuote ? `<blockquote>${esc(post.richQuote)}</blockquote>` : ""}
          </div>
          ${isLong ? `
            <div>
              <button type="button" class="b-pill-btn" data-action="open-post-comments" data-post-id="${post.id}">
                Read full post
              </button>
            </div>
          ` : ""}
        </div>
      `;
    }

    return `
      <article class="${slideClasses}" style="${isPhoto ? "" : `--slide-tone:${tone}`}" data-post-id="${post.id}" data-slide-index="${index}" data-zoomed="false">
        ${mediaMarkup}

        <div class="b-slide__meta">
          <div class="b-post__author">
            ${avatarHtml(post.authorId, 38)}
            <div>
              <div class="b-post__name">${esc(author.name)}</div>
              <div class="b-post__meta">${esc(post.location)} · ${esc(post.time)}</div>
            </div>
          </div>
          ${isPhoto ? renderCaptionBlock(post, "b-slide__caption") : ""}
        </div>

        <div class="b-slide__rail">
          <button type="button" class="b-slide__action" data-action="toggle-love" data-post-id="${post.id}" data-loved="${post.loved}" aria-label="Love post">
            <span class="b-slide__action-circle">${ICONS.heart}</span>
            <span class="b-slide__count b-love-count">${post.loves}</span>
          </button>
          <button type="button" class="b-slide__action" data-action="open-post-comments" data-post-id="${post.id}" aria-label="View comments">
            <span class="b-slide__action-circle">${ICONS.comment}</span>
            <span class="b-slide__count b-comment-count">${count}</span>
          </button>
        </div>
      </article>
    `;
  }

  function renderGalleryCard(post) {
    const author = MEMBERS[post.authorId] || MEMBERS.maya;
    const count = totalComments(post);
    const entering = state.newlyAddedPostId === post.id ? "b-post--entering" : "";
    const isSelected = state.sheetOpen && state.sheetType === "comments" && state.selectedPostId === post.id;
    const hasCaption = Boolean(post.caption);

    return `
      <article class="b-card b-post b-post--gallery ${entering}" data-post-id="${post.id}" data-selected="${isSelected}">
        ${post.photo ? `
          <div class="b-media-frame">
            <img src="${esc(post.photo)}" alt="Photo by ${esc(author.name)}" loading="lazy">
          </div>
        ` : ""}

        ${post.richTitle ? `
          <div class="b-post__gallery-rich">
            <div class="${isLongRichPost(post) ? "b-long-post" : ""}" ${isLongRichPost(post) ? `data-expanded="${state.expandedPosts.has(post.id)}"` : ""} style="display:flex;flex-direction:column;gap:var(--space-xs)">
              ${renderRichBlocks(post)}
            </div>
            ${isLongRichPost(post) ? `
              <div>
                <button type="button" class="b-read-more" data-action="toggle-post-expand" data-post-id="${post.id}">
                  ${state.expandedPosts.has(post.id) ? "Show less" : "Read more"}
                </button>
              </div>
            ` : ""}
          </div>
        ` : ""}

        <div class="b-post__gallery-bar ${hasCaption ? "b-post__gallery-bar--with-caption" : ""}">
          <div class="b-post__author">
            ${avatarHtml(post.authorId, 32)}
            <div style="min-inline-size:0">
              <div class="b-post__name">${esc(author.name)}</div>
              <div class="b-post__meta">${esc(post.location)} · ${esc(post.time)}</div>
            </div>
          </div>
          <div class="b-post__gallery-actions">
            <button type="button" class="b-action-pill" data-action="toggle-love" data-post-id="${post.id}" data-loved="${post.loved}" aria-label="Love post">
              ${ICONS.heart}
              <span class="b-love-count">${post.loves}</span>
            </button>
            <button type="button" class="b-action-pill" data-action="open-post-comments" data-post-id="${post.id}" aria-label="View comments">
              ${ICONS.comment}
              <span class="b-comment-count">${count}</span>
            </button>
          </div>
        </div>

        ${renderCaptionBlock(post, "b-post__gallery-caption")}
      </article>
    `;
  }

  function renderMainContent() {
    if (state.activeView === "events") {
      return `<div class="b-feed-col">${renderEventsView()}</div>`;
    }

    const posts = filteredPosts();

    if (state.feedMode === "immersive") {
      if (!posts.length) {
        return `
          <div class="b-feed-col" style="padding:calc(var(--topbar-h,64px) + var(--space-l)) var(--space-m)">
            <div class="b-card b-empty">
              <p style="font-weight:600;color:var(--color-ink)">Nothing matches "${esc(state.searchQuery)}"</p>
              <p style="font-size:0.875rem;margin-top:4px;">Try another keyword or clear your search.</p>
            </div>
          </div>
        `;
      }
      return posts.map((post, i) => renderImmersiveSlide(post, i)).join("");
    }

    const cardRenderer = state.feedMode === "gallery" ? renderGalleryCard : renderPostCard;

    return `
      <div class="b-feed-col">
        ${posts.length ? posts.map(cardRenderer).join("") : `
          <div class="b-card b-empty">
            <p style="font-weight:600;color:var(--color-ink)">Nothing matches "${esc(state.searchQuery)}"</p>
            <p style="font-size:0.875rem;margin-top:4px;">Try another keyword or clear your search.</p>
          </div>
        `}
      </div>
    `;
  }

  function renderThreadBody(post) {
    if (!post) return `<div class="b-empty">Select a post to read its thread.</div>`;
    const postAuthor = MEMBERS[post.authorId]?.name || "";
    return `
      <div class="b-thread-post">
        <div class="b-thread-post__header">
          <div class="b-post__author">
            ${avatarHtml(post.authorId, 30)}
            <div class="b-post__name">${esc(postAuthor)}</div>
          </div>
          <span class="b-post__meta">${esc(post.time)}</span>
        </div>
        ${post.photo ? `
          <div class="b-thread-post__media">
            <img src="${esc(post.photo)}" alt="Photo by ${esc(postAuthor)}">
          </div>
        ` : ""}
        <div class="b-thread-post__copy">
          ${post.richTitle ? renderRichBlocks(post) : ""}
          ${post.caption ? `<p>${esc(post.caption)}</p>` : ""}
        </div>
      </div>

      <div class="b-thread-comments">
        ${post.comments.length ? post.comments.map((c) => {
          const cAuthor = MEMBERS[c.authorId]?.name || "";
          const isReplying = state.replyingToCommentId === c.id;
          const isLongComment = c.body.length > 340;
          const isExpanded = state.expandedComments.has(c.id);
          return `
            <div class="b-comment-wrap">
              <div class="b-comment">
                ${avatarHtml(c.authorId, 30)}
                <div class="b-comment__content">
                  <div class="l-cluster" style="justify-content:space-between">
                    <strong style="font-size:0.875rem">${esc(cAuthor)}</strong>
                    <span class="b-post__meta">${esc(c.time)}</span>
                  </div>
                  <div class="b-comment__body" ${isLongComment ? `data-clamped="${!isExpanded}"` : ""}>${formatCommentParagraphs(c.body)}</div>
                  ${isLongComment ? `
                    <div>
                      <button type="button" class="b-read-more" data-action="toggle-comment-expand" data-comment-id="${c.id}">
                        ${isExpanded ? "Show less" : "Read more"}
                      </button>
                    </div>
                  ` : ""}
                  <div class="b-comment__actions">
                    <button type="button" class="b-comment__reply-btn" data-action="start-reply" data-comment-id="${c.id}">Reply</button>
                  </div>
                </div>
              </div>
              ${c.replies.length ? `
                <div class="b-reply-list">
                  ${c.replies.map((r) => `
                    <div class="b-comment">
                      ${avatarHtml(r.authorId, 24)}
                      <div class="b-comment__content">
                        <div class="l-cluster" style="justify-content:space-between">
                          <strong style="font-size:0.8125rem">${esc(MEMBERS[r.authorId]?.name || "")}</strong>
                          <span style="font-size:0.75rem;color:var(--color-faint)">${esc(r.time)}</span>
                        </div>
                        <div class="b-comment__body" style="font-size:0.875rem">${formatCommentParagraphs(r.body)}</div>
                      </div>
                    </div>
                  `).join("")}
                </div>
              ` : ""}
              ${isReplying ? `
                <form class="b-reply-form" id="inline-reply-form" data-post-id="${post.id}" data-comment-id="${c.id}">
                  <label for="inline-reply-input" class="sr-only">Reply to ${esc(cAuthor)}</label>
                  <input id="inline-reply-input" type="text" class="b-inline-input" placeholder="Reply to ${esc(cAuthor)}..." required>
                  <button type="submit" class="b-btn-primary" style="padding:6px 12px;min-block-size:34px;font-size:0.8125rem">Reply</button>
                  <button type="button" class="b-btn-ghost" style="padding:6px 10px;min-block-size:34px;font-size:0.75rem" data-action="cancel-reply">Cancel</button>
                </form>
              ` : ""}
            </div>
          `;
        }).join("") : `<div class="b-empty" style="padding:var(--space-m) 0">No comments yet. Start the conversation below!</div>`}
      </div>
    `;
  }

  function renderEventDetailBody(ev) {
    if (!ev) return "";
    return `
      <div class="b-event-detail l-stack" style="--stack-space:var(--space-s)">
        <div>
          <span class="b-badge">${esc(ev.badge)}</span>
          <h3 style="font-size:1.125rem;font-weight:700;margin-top:8px">${esc(ev.title)}</h3>
          <p style="font-size:0.875rem;color:var(--color-muted);margin-top:4px">${esc(ev.time)}</p>
        </div>
        <div class="l-cluster" style="--cluster-space:6px">
          <button type="button" class="b-rsvp-btn" data-action="set-rsvp" data-event-id="${ev.id}" data-rsvp="going" data-status="${ev.rsvp === "going" ? "going" : ""}">Going</button>
          <button type="button" class="b-rsvp-btn" data-action="set-rsvp" data-event-id="${ev.id}" data-rsvp="maybe" data-status="${ev.rsvp === "maybe" ? "maybe" : ""}">Maybe</button>
          <button type="button" class="b-rsvp-btn" data-action="set-rsvp" data-event-id="${ev.id}" data-rsvp="no" data-status="${ev.rsvp === "no" ? "no" : ""}">Can't go</button>
        </div>
        <div class="l-stack" style="--stack-space:8px">
          <div class="b-section-label">Attendees (${ev.attendees.length})</div>
          ${ev.attendees.map((id) => {
            const m = MEMBERS[id] || MEMBERS.maya;
            return `
              <div class="l-cluster" style="justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--color-border)">
                <span class="l-cluster" style="--cluster-space:10px">${avatarHtml(id, 32)}<span style="font-size:0.9rem;font-weight:500">${esc(m.name)}</span></span>
                <span style="font-size:0.75rem;color:var(--color-going);font-weight:600">${id === ev.hostId ? "Host" : "Going"}</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 5. SHELL & PERSISTENT OVERLAY SYNC
  // =========================================================================
  function renderShell() {
    const app = document.getElementById("app");
    const shell = document.getElementById("app-shell");
    app.setAttribute("data-feed-mode", state.feedMode);
    app.setAttribute("data-landscape", state.landscapeMode);
    app.setAttribute("data-view", state.activeView);
    app.setAttribute("data-sidebar-collapsed", String(state.sidebarCollapsed));

    const landscapeTabs = document.getElementById("landscape-tabs");
    if (landscapeTabs) landscapeTabs.setAttribute("data-visible", String(state.feedMode === "immersive"));

    cleanupMainProgress?.();
    cleanupMainProgress = null;

    const isImmersiveRoom = state.feedMode === "immersive" && state.activeView === "room";
    const posts = isImmersiveRoom ? filteredPosts() : [];

    shell.innerHTML = `
      ${renderRail()}
      <div class="b-main">
        <button type="button" class="b-icon-btn b-sidebar-reopen" data-action="toggle-sidebar" aria-label="Open sidebar">
          ${ICONS.sidebar}
        </button>
        ${renderTopBar()}
        <main class="b-scroll-area" id="main-scroll">
          ${renderMainContent()}
        </main>
        ${state.feedMode === "editorial" ? `
          <div class="b-progress" id="main-progress" data-visible="false" aria-hidden="true">
            <div class="b-progress__fill"></div>
          </div>
        ` : ""}
        ${isImmersiveRoom && posts.length > 1 ? `
          <nav class="b-slide-dots" id="slide-dots" aria-label="Post navigation">
            ${posts.map((_, i) => `
              <button type="button" class="b-slide-dot" data-action="jump-slide" data-slide-index="${i}" data-active="${i === state.activeSlideIndex}" aria-label="Jump to post ${i + 1}"></button>
            `).join("")}
          </nav>
        ` : ""}
        ${state.activeView === "room" && state.feedMode !== "immersive" ? `
          <button type="button" class="b-glass-compose" id="compose-fab" data-hidden="false" data-action="open-composer-modal" aria-label="Write a post">
            ${ICONS.compose}
          </button>
        ` : ""}
      </div>
    `;

    attachScrollAutoHide();
    if (isImmersiveRoom) attachSlideObserver();
    if (state.feedMode === "editorial") {
      cleanupMainProgress = attachScrollProgress(
        document.getElementById("main-scroll"),
        document.getElementById("main-progress")
      );
    }
  }

  function attachSlideObserver() {
    const scrollEl = document.getElementById("main-scroll");
    if (!scrollEl) return;
    const slides = [...scrollEl.querySelectorAll(".b-slide")];
    if (!slides.length) return;

    const updateDots = (idx) => {
      state.activeSlideIndex = idx;
      document.querySelectorAll(".b-slide-dot").forEach((dot, i) => {
        dot.setAttribute("data-active", String(i === idx));
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          const idx = Number(entry.target.getAttribute("data-slide-index") || 0);
          updateDots(idx);
        }
      });
    }, { root: scrollEl, threshold: 0.6 });

    slides.forEach((s) => observer.observe(s));
  }

  function attachScrollProgress(scrollEl, barEl) {
    if (!scrollEl || !barEl) return () => {};
    const fillEl = barEl.querySelector(".b-progress__fill");
    if (!fillEl) return () => {};

    let rafId = null;

    const update = () => {
      rafId = null;
      const scrollHeight = scrollEl.scrollHeight;
      const clientHeight = scrollEl.clientHeight;
      if (scrollHeight - clientHeight <= 1) {
        barEl.setAttribute("data-visible", "false");
        fillEl.style.transform = "translate3d(-100%, 0, 0)";
        return;
      }

      const progress = Math.max(0.06, Math.min(1, (scrollEl.scrollTop + clientHeight) / scrollHeight));
      barEl.setAttribute("data-visible", "true");
      fillEl.style.transform = `translate3d(${(progress - 1) * 100}%, 0, 0)`;
    };

    const scheduleUpdate = () => {
      if (rafId === null) rafId = requestAnimationFrame(update);
    };

    scrollEl.addEventListener("scroll", scheduleUpdate, { passive: true });
    scrollEl.addEventListener("load", scheduleUpdate, true);

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(scrollEl);
    if (scrollEl.firstElementChild) resizeObserver.observe(scrollEl.firstElementChild);

    scheduleUpdate();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      scrollEl.removeEventListener("scroll", scheduleUpdate);
      scrollEl.removeEventListener("load", scheduleUpdate, true);
    };
  }

  function attachScrollAutoHide() {
    const scrollEl = document.getElementById("main-scroll");
    const topbar = document.getElementById("app-topbar");
    const fab = document.getElementById("compose-fab");
    if (!scrollEl || (!topbar && !fab)) return;

    const THRESHOLD = 48;
    let lastTop = scrollEl.scrollTop;
    let accum = 0;
    let lastDir = 0;
    let hidden = false;

    const setHidden = (next) => {
      hidden = next;
      if (topbar) topbar.setAttribute("data-hidden", String(next));
      if (fab) fab.setAttribute("data-hidden", String(next));
    };

    scrollEl.addEventListener("scroll", () => {
      const currentTop = Math.max(0, scrollEl.scrollTop);
      const delta = currentTop - lastTop;
      lastTop = currentTop;

      if (currentTop <= 24 || document.activeElement?.id === "room-search") {
        accum = 0;
        if (hidden) setHidden(false);
        return;
      }

      if (delta === 0) return;

      const dir = delta > 0 ? 1 : -1;
      if (dir !== lastDir) {
        accum = 0;
        lastDir = dir;
      }
      accum += Math.abs(delta);

      if (dir === 1 && !hidden && currentTop > 56 && accum >= THRESHOLD) {
        setHidden(true);
        accum = 0;
      } else if (dir === -1 && hidden && accum >= THRESHOLD) {
        setHidden(false);
        accum = 0;
      }
    }, { passive: true });
  }

  function buildSheetMarkup() {
    let sheetTitle = "";
    let sheetBody = "";
    let sheetFooter = "";

    if (state.sheetType === "comments") {
      const post = POSTS.find((p) => p.id === state.selectedPostId) || POSTS[0];
      sheetTitle = `Thread (${totalComments(post)})`;
      sheetBody = renderThreadBody(post);
      sheetFooter = `
        <form class="b-inline-form" id="sheet-comment-form" data-post-id="${post.id}">
          <label for="sheet-comment-input" class="sr-only">Write a comment</label>
          <input id="sheet-comment-input" type="text" class="b-inline-input" placeholder="Write a comment..." required>
          <button type="submit" class="b-btn-primary">Send</button>
        </form>
      `;
    } else if (state.sheetType === "event") {
      const ev = EVENTS.find((e) => e.id === state.selectedEventId) || EVENTS[0];
      sheetTitle = ev.title;
      sheetBody = renderEventDetailBody(ev);
    }

    return `
      <div class="b-sheet__header">
        <div class="l-cluster" style="--cluster-space:6px">
          <button type="button" class="b-icon-btn b-sheet__back" data-action="close-overlays" aria-label="Back">${ICONS.chevronLeft}</button>
          <strong style="font-size:0.95rem">${esc(sheetTitle)}</strong>
        </div>
        <button type="button" class="b-icon-btn b-sheet__close" data-action="close-overlays" aria-label="Close panel">${ICONS.close}</button>
      </div>
      <div class="b-sheet__body-wrap">
        <div class="b-sheet__body" id="sheet-scroll">${sheetBody}</div>
        <div class="b-progress" id="sheet-progress" data-visible="false" aria-hidden="true">
          <div class="b-progress__fill"></div>
        </div>
      </div>
      ${sheetFooter}
    `;
  }

  function buildLeftDrawerMarkup() {
    const me = MEMBERS.maya;
    return `
      <div>
        <div class="b-rail__header">
          <span class="b-brand"><span class="b-brand__mark">C</span>Sunday Circle</span>
          <button type="button" class="b-icon-btn" data-action="close-overlays" aria-label="Close menu">${ICONS.close}</button>
        </div>
        <nav class="b-rail__rooms" aria-label="Mobile rooms">
          ${renderNavItems()}
        </nav>
      </div>
      <div class="b-rail__footer">
        <button type="button" class="b-room-link" data-action="open-settings">
          <span class="l-cluster" style="--cluster-space:10px">${avatarHtml("maya", 30)}<span>${esc(me.name)}</span></span>
          ${ICONS.settings}
        </button>
      </div>
    `;
  }

  function buildSettingsMarkup() {
    const me = MEMBERS.maya;
    return `
      <div class="b-modal" role="dialog" aria-modal="true" aria-label="Account settings">
        <div class="l-cluster" style="justify-content:space-between;margin-bottom:var(--space-s)">
          <h2 style="font-size:1.125rem;font-weight:700">Profile Settings</h2>
          <button type="button" class="b-icon-btn" data-action="close-settings" aria-label="Close settings">${ICONS.close}</button>
        </div>
        <form id="settings-form" class="l-stack" style="--stack-space:var(--space-s)">
          <div class="l-cluster" style="--cluster-space:var(--space-s)">
            ${avatarHtml("maya", 54)}
            <div>
              <div style="font-weight:600">${esc(me.name)}</div>
              <div style="font-size:0.8125rem;color:var(--color-muted)">${esc(me.handle)}</div>
            </div>
          </div>
          <div>
            <label for="settings-name" class="sr-only">Display name</label>
            <input id="settings-name" type="text" class="b-field" value="${esc(me.name)}" placeholder="Your name" required>
          </div>
          <div>
            <label for="settings-bio" class="sr-only">Bio</label>
            <textarea id="settings-bio" rows="3" class="b-field" placeholder="A short line about you...">${esc(me.bio)}</textarea>
          </div>
          <div class="l-cluster" style="justify-content:flex-end">
            <button type="button" class="b-btn-ghost" data-action="close-settings">Cancel</button>
            <button type="submit" class="b-btn-primary">Save</button>
          </div>
        </form>
      </div>
    `;
  }

  function buildComposerModalMarkup() {
    const room = activeRoom();
    const hasPhoto = Boolean(state.composerPhoto);
    return `
      <div class="b-modal" role="dialog" aria-modal="true" aria-label="New post">
        <div class="l-cluster" style="justify-content:space-between;margin-bottom:var(--space-xs)">
          <span class="l-cluster" style="--cluster-space:10px">
            ${avatarHtml("maya", 32)}
            <strong style="font-size:0.95rem">New post in ${esc(room.title)}</strong>
          </span>
          <button type="button" class="b-icon-btn" data-action="close-composer-modal" aria-label="Close composer">${ICONS.close}</button>
        </div>
        <form id="composer-form">
          <label for="composer-input" class="sr-only">Post content</label>
          <textarea id="composer-input" class="b-composer__textarea" placeholder="${hasPhoto ? "Write a short caption..." : "What's on your mind?"}">${esc(state.composerText)}</textarea>
          ${hasPhoto ? `
            <div class="b-composer__photo-preview">
              <img src="${esc(state.composerPhoto)}" alt="Attached preview">
              <button type="button" class="b-composer__remove-photo" data-action="remove-photo">Remove</button>
            </div>
          ` : ""}
          <div class="b-composer__footer">
            <div class="l-cluster" style="--cluster-space:4px">
              <label class="b-icon-btn" title="Choose image" aria-label="Upload image">
                ${ICONS.image}
                <input type="file" accept="image/*" id="composer-file" class="sr-only">
              </label>
              <button type="button" class="b-btn-ghost" data-action="attach-sample-photo">Sample photo</button>
            </div>
            <div class="l-cluster" style="--cluster-space:6px">
              <button type="button" class="b-btn-ghost" data-action="close-composer-modal">Cancel</button>
              <button type="submit" class="b-btn-primary">Post</button>
            </div>
          </div>
        </form>
      </div>
    `;
  }

  function syncOverlays() {
    const backdrop = document.getElementById("overlay-backdrop");
    const sheet = document.getElementById("overlay-sheet");
    const drawer = document.getElementById("overlay-left-drawer");
    const settings = document.getElementById("overlay-settings");
    const composer = document.getElementById("overlay-composer");

    backdrop.setAttribute("data-open", String(state.sheetOpen || state.leftDrawerOpen));

    cleanupSheetProgress?.();
    cleanupSheetProgress = null;

    if (state.sheetOpen) {
      sheet.innerHTML = buildSheetMarkup();
      void sheet.offsetWidth;
      cleanupSheetProgress = attachScrollProgress(
        document.getElementById("sheet-scroll"),
        document.getElementById("sheet-progress")
      );
    }
    sheet.setAttribute("data-open", String(state.sheetOpen));

    if (state.leftDrawerOpen) {
      drawer.innerHTML = buildLeftDrawerMarkup();
      void drawer.offsetWidth;
    }
    drawer.setAttribute("data-open", String(state.leftDrawerOpen));

    if (state.settingsOpen) {
      settings.innerHTML = buildSettingsMarkup();
      void settings.offsetWidth;
    }
    settings.setAttribute("data-open", String(state.settingsOpen));

    if (state.composerModalOpen) {
      composer.innerHTML = buildComposerModalMarkup();
      void composer.offsetWidth;
    }
    composer.setAttribute("data-open", String(state.composerModalOpen));
  }

  function render() {
    renderShell();
    syncOverlays();
  }

  function withTransition(fn) {
    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(() => {
        fn();
        render();
      });
    } else {
      fn();
      render();
    }
  }

  // =========================================================================
  // 6. EVENT HANDLING
  // =========================================================================
  document.querySelectorAll("[data-mode-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-mode-btn");
      document.querySelectorAll("[data-mode-btn]").forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      try {
        const url = new URL(window.location.href);
        if (mode === "editorial") {
          url.searchParams.delete("mode");
        } else {
          url.searchParams.set("mode", mode);
        }
        history.replaceState(null, "", url);
      } catch {}
      withTransition(() => {
        state.feedMode = mode;
        state.activeSlideIndex = 0;
      });
    });
  });

  document.querySelectorAll("[data-landscape-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-landscape-btn");
      state.landscapeMode = next;
      document.querySelectorAll("[data-landscape-btn]").forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      const app = document.getElementById("app");
      if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        document.startViewTransition(() => app.setAttribute("data-landscape", next));
      } else {
        app.setAttribute("data-landscape", next);
      }
    });
  });

  document.querySelectorAll("[data-vp-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const vp = btn.getAttribute("data-vp-btn");
      state.viewport = vp;
      document.body.setAttribute("data-viewport", vp);
      document.querySelectorAll("[data-vp-btn]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      setTimeout(render, 270);
    });
  });

  const appEl = document.getElementById("app");
  appEl.addEventListener("click", (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) return;

    const action = target.getAttribute("data-action");

    if (action === "modal-backdrop") {
      if (e.target === target) {
        state.settingsOpen = false;
        syncOverlays();
      }
      return;
    }

    if (action === "composer-backdrop") {
      if (e.target === target) {
        state.composerModalOpen = false;
        syncOverlays();
      }
      return;
    }

    if (action === "toggle-sidebar") {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      appEl.setAttribute("data-sidebar-collapsed", String(state.sidebarCollapsed));
    } else if (action === "toggle-left-drawer") {
      state.leftDrawerOpen = !state.leftDrawerOpen;
      syncOverlays();
    } else if (action === "select-room") {
      const roomId = target.getAttribute("data-room-id");
      withTransition(() => {
        state.activeRoomId = roomId;
        state.activeView = "room";
        state.activeSlideIndex = 0;
        state.searchQuery = "";
        state.replyingToCommentId = null;
        state.sheetOpen = false;
        state.leftDrawerOpen = false;
      });
    } else if (action === "jump-slide") {
      const idx = Number(target.getAttribute("data-slide-index") || 0);
      const slide = document.querySelector(`.b-slide[data-slide-index="${idx}"]`);
      slide?.scrollIntoView({ behavior: "smooth" });
    } else if (action === "toggle-slide-zoom") {
      const slide = target.closest(".b-slide--photo");
      if (!slide) return;
      const zoomed = slide.getAttribute("data-zoomed") === "true";
      slide.setAttribute("data-zoomed", String(!zoomed));
    } else if (action === "select-events") {
      withTransition(() => {
        state.activeView = "events";
        state.searchQuery = "";
        state.replyingToCommentId = null;
        state.sheetOpen = false;
        state.leftDrawerOpen = false;
      });
    } else if (action === "open-composer-modal") {
      state.composerPhoto = "";
      state.composerModalOpen = true;
      syncOverlays();
      document.getElementById("composer-input")?.focus();
    } else if (action === "close-composer-modal") {
      state.composerModalOpen = false;
      state.composerText = "";
      state.composerPhoto = "";
      syncOverlays();
    } else if (action === "attach-sample-photo") {
      state.composerPhoto = SAMPLE_PHOTOS[Math.floor(Math.random() * SAMPLE_PHOTOS.length)];
      syncOverlays();
      document.getElementById("composer-input")?.focus();
    } else if (action === "remove-photo") {
      state.composerPhoto = "";
      syncOverlays();
    } else if (action === "toggle-love") {
      const postId = target.getAttribute("data-post-id");
      const post = POSTS.find((p) => p.id === postId);
      if (!post) return;
      post.loved = !post.loved;
      post.loves += post.loved ? 1 : -1;
      target.setAttribute("data-loved", String(post.loved));
      target.querySelector(".b-love-count").textContent = String(post.loves);
      if (post.loved) {
        target.setAttribute("data-pop", "true");
        setTimeout(() => target.removeAttribute("data-pop"), 450);
      }
    } else if (action === "toggle-caption") {
      const postId = target.getAttribute("data-post-id");
      const expanded = state.expandedCaptions.has(postId);
      if (expanded) state.expandedCaptions.delete(postId);
      else state.expandedCaptions.add(postId);
      const wrap = target.parentElement;
      const captionEl = wrap?.querySelector(".b-clamp-caption");
      if (captionEl) captionEl.setAttribute("data-expanded", String(!expanded));
      target.textContent = !expanded ? "Show less" : "more";
    } else if (action === "toggle-post-expand") {
      const postId = target.getAttribute("data-post-id");
      const expanded = state.expandedPosts.has(postId);
      if (expanded) state.expandedPosts.delete(postId);
      else state.expandedPosts.add(postId);
      const article = target.closest(".b-post");
      const longEl = article?.querySelector(".b-long-post");
      if (longEl) longEl.setAttribute("data-expanded", String(!expanded));
      target.textContent = !expanded ? "Show less" : "Read more";
    } else if (action === "toggle-comment-expand") {
      const commentId = target.getAttribute("data-comment-id");
      const expanded = state.expandedComments.has(commentId);
      if (expanded) state.expandedComments.delete(commentId);
      else state.expandedComments.add(commentId);
      const contentEl = target.closest(".b-comment__content");
      const bodyEl = contentEl?.querySelector(".b-comment__body");
      if (bodyEl) bodyEl.setAttribute("data-clamped", String(expanded));
      target.textContent = !expanded ? "Show less" : "Read more";
    } else if (action === "open-post-comments") {
      state.selectedPostId = target.getAttribute("data-post-id");
      state.replyingToCommentId = null;
      state.sheetType = "comments";
      state.sheetOpen = true;
      renderShell();
      syncOverlays();
    } else if (action === "start-reply") {
      state.replyingToCommentId = target.getAttribute("data-comment-id");
      document.getElementById("overlay-sheet").innerHTML = buildSheetMarkup();
      document.getElementById("inline-reply-input")?.focus();
    } else if (action === "cancel-reply") {
      state.replyingToCommentId = null;
      document.getElementById("overlay-sheet").innerHTML = buildSheetMarkup();
    } else if (action === "open-event-detail") {
      state.selectedEventId = target.getAttribute("data-event-id");
      state.sheetType = "event";
      state.sheetOpen = true;
      syncOverlays();
    } else if (action === "cycle-rsvp") {
      const ev = EVENTS.find((item) => item.id === target.getAttribute("data-event-id"));
      if (!ev) return;
      const order = ["none", "going", "maybe", "no"];
      applyRsvp(ev, order[(order.indexOf(ev.rsvp) + 1) % order.length]);
      render();
    } else if (action === "set-rsvp") {
      const ev = EVENTS.find((item) => item.id === target.getAttribute("data-event-id"));
      if (!ev) return;
      applyRsvp(ev, target.getAttribute("data-rsvp"));
      render();
    } else if (action === "toggle-event-rsvp-filter") {
      const val = target.getAttribute("data-val");
      state.eventFilterRsvp = state.eventFilterRsvp === val ? "all" : val;
      renderShell();
    } else if (action === "reset-event-filters") {
      state.eventFilterRoom = "all";
      state.eventFilterHost = "all";
      state.eventFilterRsvp = "all";
      state.searchQuery = "";
      renderShell();
    } else if (action === "close-overlays") {
      state.sheetOpen = false;
      state.leftDrawerOpen = false;
      state.replyingToCommentId = null;
      syncOverlays();
      document.querySelectorAll(".b-post[data-selected='true']").forEach((el) => el.setAttribute("data-selected", "false"));
    } else if (action === "open-settings") {
      state.leftDrawerOpen = false;
      state.settingsOpen = true;
      syncOverlays();
    } else if (action === "close-settings") {
      state.settingsOpen = false;
      syncOverlays();
    }
  });

  function applyRsvp(ev, next) {
    ev.rsvp = next;
    const hasMe = ev.attendees.includes("maya");
    if (next === "going" && !hasMe) ev.attendees.unshift("maya");
    if (next !== "going" && hasMe) ev.attendees = ev.attendees.filter((id) => id !== "maya");
  }

  appEl.addEventListener("input", (e) => {
    if (e.target.id === "room-search") {
      const pos = e.target.selectionStart;
      state.searchQuery = e.target.value;
      renderShell();
      const input = document.getElementById("room-search");
      if (input) {
        input.focus();
        input.setSelectionRange(pos, pos);
      }
    } else if (e.target.id === "composer-input") {
      state.composerText = e.target.value;
    }
  });

  appEl.addEventListener("change", (e) => {
    if (e.target.id === "composer-file" && e.target.files?.[0]) {
      state.composerPhoto = URL.createObjectURL(e.target.files[0]);
      syncOverlays();
    } else if (e.target.id === "filter-event-room") {
      state.eventFilterRoom = e.target.value;
      renderShell();
    } else if (e.target.id === "filter-event-host") {
      state.eventFilterHost = e.target.value;
      renderShell();
    }
  });

  appEl.addEventListener("submit", (e) => {
    e.preventDefault();
    if (e.target.id === "composer-form") {
      const text = state.composerText.trim();
      if (!text && !state.composerPhoto) return;
      const newPost = {
        id: `p_${Date.now()}`,
        roomId: state.activeRoomId,
        authorId: "maya",
        location: "San Francisco",
        time: "Just now",
        photo: state.composerPhoto || null,
        caption: state.composerPhoto ? text : null,
        richTitle: !state.composerPhoto ? (text.split("\n")[0].slice(0, 60) || "Quick note") : null,
        richBody: !state.composerPhoto ? text : null,
        loves: 0,
        loved: false,
        comments: []
      };
      POSTS.unshift(newPost);
      state.newlyAddedPostId = newPost.id;
      state.composerModalOpen = false;
      state.composerText = "";
      state.composerPhoto = "";
      render();
      document.getElementById("main-scroll")?.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => { state.newlyAddedPostId = null; }, 600);
    } else if (e.target.id === "sheet-comment-form") {
      const postId = e.target.getAttribute("data-post-id");
      const input = e.target.querySelector("input");
      const body = input?.value.trim();
      const post = POSTS.find((p) => p.id === postId);
      if (!post || !body) return;
      post.comments.push({
        id: `c_${Date.now()}`,
        authorId: "maya",
        time: "Just now",
        body,
        replies: []
      });
      renderShell();
      document.getElementById("overlay-sheet").innerHTML = buildSheetMarkup();
    } else if (e.target.id === "inline-reply-form") {
      const postId = e.target.getAttribute("data-post-id");
      const commentId = e.target.getAttribute("data-comment-id");
      const input = e.target.querySelector("input");
      const body = input?.value.trim();
      const post = POSTS.find((p) => p.id === postId);
      const comment = post?.comments.find((c) => c.id === commentId);
      if (!comment || !body) return;
      comment.replies.push({
        id: `r_${Date.now()}`,
        authorId: "maya",
        time: "Just now",
        body
      });
      state.replyingToCommentId = null;
      renderShell();
      document.getElementById("overlay-sheet").innerHTML = buildSheetMarkup();
    } else if (e.target.id === "settings-form") {
      const name = document.getElementById("settings-name").value.trim();
      const bio = document.getElementById("settings-bio").value.trim();
      if (name) {
        MEMBERS.maya.name = name;
        MEMBERS.maya.initials = name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
      }
      MEMBERS.maya.bio = bio;
      state.settingsOpen = false;
      render();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
      if (state.feedMode === "immersive" && state.activeView === "room" && !isTyping && !state.sheetOpen && !state.leftDrawerOpen && !state.settingsOpen && !state.composerModalOpen) {
        const slides = document.querySelectorAll(".b-slide");
        if (!slides.length) return;
        e.preventDefault();
        const nextIdx = Math.max(0, Math.min(slides.length - 1, state.activeSlideIndex + (e.key === "ArrowDown" ? 1 : -1)));
        slides[nextIdx]?.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    if (e.key === "Escape") {
      if (state.replyingToCommentId) {
        state.replyingToCommentId = null;
        if (state.sheetOpen) document.getElementById("overlay-sheet").innerHTML = buildSheetMarkup();
        return;
      }
      if (state.sheetOpen || state.leftDrawerOpen || state.settingsOpen || state.composerModalOpen) {
        state.sheetOpen = false;
        state.leftDrawerOpen = false;
        state.settingsOpen = false;
        state.composerModalOpen = false;
        syncOverlays();
        document.querySelectorAll(".b-post[data-selected='true']").forEach((el) => el.setAttribute("data-selected", "false"));
      }
    }
  });

  try {
    const initialMode = new URLSearchParams(window.location.search).get("mode");
    if (initialMode && document.querySelector(`[data-mode-btn="${initialMode}"]`)) {
      state.feedMode = initialMode;
      document.querySelectorAll("[data-mode-btn]").forEach((b) => {
        b.setAttribute("aria-selected", String(b.getAttribute("data-mode-btn") === initialMode));
      });
    }
  } catch {}

  render();
})();
