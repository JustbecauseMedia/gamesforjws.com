// Keep the landing page's design tokens and resets out of the game screens.
const landing = document.createElement('template')
landing.innerHTML = `
<link rel="stylesheet" href="/home.css">
<div class="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">

    <!-- Top Navigation -->
    <header class="w-full border-b border-light-outline-variant/60 bg-light-surface">
      <div class="max-w-6xl mx-auto px-gutter-lg lg:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        <a href="#top" class="inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-lg">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" class="text-light-primary">
            <path d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"></path>
          </svg>
          <span class="font-title text-title-lg text-light-on-surface tracking-tight">gather<span class="text-light-secondary">.</span></span>
        </a>

        <p class="hidden md:block font-label text-label-sm uppercase text-light-on-surface-variant">
          Good company · Great conversations
        </p>

        <div class="flex items-center gap-gutter-sm sm:gap-gutter-md">
          <span class="hidden sm:inline-flex items-center px-3 py-1 rounded-none bg-light-surface-container text-light-on-surface-variant font-label text-label-sm uppercase">
            Demo Edition
          </span>
          <button type="button" data-action="guide" class="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-none text-light-on-surface hover:bg-light-surface-container-low font-label text-label-lg transition-colors duration-state-change ease-state-change">
            <span>How to play</span>
          </button>
          <button type="button" data-action="cast" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded-none bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change">
            <svg class="shrink-0 text-title-md text-light-primary" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M2 8V4H22V19H16M2 12A9 9 0 0 1 11 21M2 16A5 5 0 0 1 7 21M2 20V21H3"/></svg>
            <span>TV / Cast</span>
          </button>
        </div>
      </div>
    </header>

    <div id="top" class="flex-1">

      <!-- Full-Width Flat Editorial Hero Section -->
      <section class="w-full bg-light-surface border-b border-light-outline-variant">
        <div class="max-w-6xl mx-auto px-gutter-lg lg:px-page-margin py-section lg:py-20 flex flex-col items-center text-center gap-gutter-lg">
          <span class="font-label text-label-sm uppercase tracking-widest text-light-primary">
            Live Group Games · One Shared Screen
          </span>
          <h1 class="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface max-w-3xl text-balance">
            A little play. A little <em class="italic text-light-primary">closer.</em>
          </h1>

          <p class="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            Bring everyone together around one screen. Thoughtful, easy-to-host games for sharing what you know—and discovering who you know.
          </p>

          <div class="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-xs">
            <a href="#games" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-none bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change">
              <span>Explore the games</span>
              <svg class="shrink-0 text-title-md" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M12 3V21M5 14L12 21L19 14"/></svg>
            </a>
            <button type="button" data-action="guide" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-none bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change">
              <span>How a round works</span>
            </button>
          </div>

          <div class="mt-gutter-md pt-gutter-lg border-t border-light-outline-variant w-full max-w-3xl grid grid-cols-1 sm:grid-cols-3 gap-gutter-md text-light-on-surface-variant">
            <div class="flex items-center justify-center gap-gutter-sm">
              <svg class="shrink-0 text-title-md text-light-primary" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M10 17H2V4H19V7M8 17V20M5 20H11M14 10H22V21H14ZM18 18H18.2"/></svg>
              <span class="font-label text-label-md">Works on any TV or laptop</span>
            </div>
            <div class="flex items-center justify-center gap-gutter-sm">
              <svg class="shrink-0 text-title-md text-light-primary" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M14 2L4 14H11L10 22L20 10H13Z"/></svg>
              <span class="font-label text-label-md">No downloads or accounts</span>
            </div>
            <div class="flex items-center justify-center gap-gutter-sm">
              <svg class="shrink-0 text-title-md text-light-primary" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M9 11A4 4 0 1 0 9 3A4 4 0 1 0 9 11M2 21V19Q2 14 9 14T16 19V21M16 4Q22 7 16 10M18 14Q22 15 22 21"/></svg>
              <span class="font-label text-label-md">Built for 2 to 30+ players</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Games Showcase Section -->
      <section id="games" class="max-w-6xl mx-auto px-gutter-lg lg:px-page-margin pt-section pb-section">
        <!-- Section Header & Interactive Vibe Filter -->
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div class="flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm uppercase text-light-secondary">Three ways to play</span>
            <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Pick your game for tonight
            </h2>
          </div>

          <div class="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter games by play style">
            <button aria-pressed="true" type="button" data-filter="all" class="filter-chip inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-none bg-light-primary text-light-on-primary font-label text-label-md transition-colors duration-state-change ease-state-change">
              <span>All games (3)</span>
            </button>
            <button aria-pressed="false" type="button" data-filter="trivia" class="filter-chip inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-none bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md transition-colors duration-state-change ease-state-change">
              <span>Team trivia</span>
            </button>

            <button aria-pressed="false" type="button" data-filter="connection" class="filter-chip inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-none bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md transition-colors duration-state-change ease-state-change">
              <span>Stories &amp; connection</span>
            </button>

            <button aria-pressed="false" type="button" data-filter="laughs" class="filter-chip inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-none bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container font-label text-label-md transition-colors duration-state-change ease-state-change">
              <span>Quick laughs &amp; voting</span>
            </button>
          </div>
        </div>

        <!-- Games Grid: 1 Featured Spotlight + 2 Rich Cards -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">

          <!-- Game 1: Bible Jeopardy (Featured Full-Width Spotlight) -->
          <article id="game-jeopardy" data-category="trivia" class="game-card lg:col-span-2 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:-translate-y-0.5 transition-transform duration-card-lift ease-card-lift">
            <!-- Visual Stage -->
            <div class="lg:col-span-6 bg-jeopardy-surface p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div class="flex items-center justify-between gap-gutter-sm">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-none bg-light-surface-container-lowest text-on-jeopardy-surface font-label text-label-sm uppercase">
                  <svg class="shrink-0 text-label-md" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="currentColor"><path d="M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z"/></svg>
                  Most popular for big groups
                </span>
                <span class="font-label text-label-sm uppercase text-on-jeopardy-surface">A friendly challenge</span>
              </div>

              <!-- Tactile Mini Jeopardy Board -->
              <div class="rounded-lg bg-jeopardy-blue p-gutter-md text-on-jeopardy-blue">
                <div class="grid grid-cols-4 gap-2 text-center mb-2">
                  <div class="py-1.5 px-1 rounded-sm bg-light-surface-container-lowest/10 font-label text-label-sm uppercase">Prophets</div>
                  <div class="py-1.5 px-1 rounded-sm bg-light-surface-container-lowest/10 font-label text-label-sm uppercase">Parables</div>
                  <div class="py-1.5 px-1 rounded-sm bg-light-surface-container-lowest/10 font-label text-label-sm uppercase">Miracles</div>
                  <div class="py-1.5 px-1 rounded-sm bg-light-surface-container-lowest/10 font-label text-label-sm uppercase">Places</div>
                </div>
                <div class="grid grid-cols-4 gap-2 text-center font-mono text-mono-md">
                  <div class="py-2 rounded-sm bg-light-surface-container-lowest/15 text-on-jeopardy-blue">400</div>
                  <div class="py-2 rounded-sm bg-light-surface-container-lowest/15 text-on-jeopardy-blue">400</div>
                  <div class="py-2 rounded-sm bg-marigold text-on-marigold">400</div>
                  <div class="py-2 rounded-sm bg-light-surface-container-lowest/15 text-on-jeopardy-blue">400</div>
                  <div class="py-2 rounded-sm bg-light-surface-container-lowest/15 text-on-jeopardy-blue">800</div>
                  <div class="py-2 rounded-sm bg-light-surface-container-lowest/15 text-on-jeopardy-blue">800</div>
                  <div class="py-2 rounded-sm bg-light-surface-container-lowest/15 text-on-jeopardy-blue">800</div>
                  <div class="py-2 rounded-sm bg-light-surface-container-lowest/15 text-on-jeopardy-blue">800</div>
                  <div class="py-2 rounded-sm bg-light-surface-container-lowest/15 text-on-jeopardy-blue">1200</div>
                  <div class="py-2 rounded-sm bg-light-surface-container-lowest/15 text-on-jeopardy-blue">1200</div>
                  <div class="py-2 rounded-sm bg-light-surface-container-lowest/15 text-on-jeopardy-blue">1200</div>
                  <div class="py-2 rounded-sm bg-light-surface-container-lowest/15 text-on-jeopardy-blue">1200</div>
                </div>
              </div>

              <!-- Sample Clue Teaser -->
              <div class="rounded-md bg-light-surface-container-lowest/90 px-gutter-md py-3 flex items-center gap-gutter-sm">
                <svg class="shrink-0 text-title-md text-jeopardy-blue" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M9 17C9 14 5 13 5 9A7 7 0 1 1 19 9C19 13 15 14 15 17ZM10 21H14"/></svg>
                <p class="font-body text-body-md text-light-on-surface">
                  <strong class="font-semibold">Sample clue:</strong> &#34;This prophet was fed by ravens beside the brook Cherith.&#34;
                </p>
              </div>
            </div>

            <!-- Content & Launch -->
            <div class="lg:col-span-6 p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div class="flex flex-col gap-gutter-md">
                <div class="flex flex-col gap-gutter-xs">
                  <span class="font-label text-label-sm uppercase text-jeopardy-blue">Think together · Team Trivia</span>
                  <h3 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">Bible Jeopardy</h3>
                </div>

                <p class="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  A familiar game-night favorite with a Bible twist. Pick a category, reveal a clue on the big screen, and cheer your team on—with a manual host or an automatic host so everyone can play.
                </p>

                <div class="grid grid-cols-2 gap-gutter-md pt-gutter-xs">
                  <div class="rounded-md bg-light-surface-container-low p-3 flex flex-col gap-0.5">
                    <span class="font-label text-label-sm uppercase text-light-on-surface-variant">Group size</span>
                    <span class="font-mono text-mono-md text-light-on-surface">2–8 teams</span>
                  </div>
                  <div class="rounded-md bg-light-surface-container-low p-3 flex flex-col gap-0.5">
                    <span class="font-label text-label-sm uppercase text-light-on-surface-variant">Round length</span>
                    <span class="font-mono text-mono-md text-light-on-surface">20–40 min</span>
                  </div>
                </div>
              </div>

              <footer class="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant/50">
                <span class="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant">
                  <svg class="shrink-0 text-title-md text-jeopardy-blue" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M6 12V2H19V21H15M3 15Q10 15 10 22M3 19Q6 19 6 22M11 6L15 9L11 12Z"/></svg>
                  Optional phone buzzers
                </span>
                <button type="button" id="bible" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-none bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change">
                  <span>Let's play</span>
                  <svg class="shrink-0 text-title-md" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M3 12H21M14 5L21 12L14 19"/></svg>
                </button>
              </footer>
            </div>
          </article>

          <!-- Game 2: Brothers & Sisters -->
          <article id="game-brothers-sisters" data-category="connection" class="game-card h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-card-lift ease-card-lift">
            <!-- Visual Stage -->
            <div class="bg-terracotta-surface p-gutter-lg flex flex-col gap-gutter-md">
              <div class="flex items-center justify-between gap-gutter-sm">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-none bg-light-surface-container-lowest text-on-terracotta-surface font-label text-label-sm uppercase">
                  <svg class="shrink-0 text-label-md" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="currentColor"><path d="M12 21C-8 8 6 -2 12 7C18 -2 32 8 12 21Z"/></svg>
                  Best for getting closer
                </span>
                <span class="font-label text-label-sm uppercase text-on-terracotta-surface">Two ways to play</span>
              </div>

              <!-- Aligned Conversation Cards Visual -->
              <div class="py-2 grid grid-cols-2 gap-gutter-md">
                <div class="rounded-lg bg-light-surface-container-lowest p-4 border border-light-outline-variant">
                  <div class="flex items-center gap-1.5 text-light-secondary mb-2">
                    <svg class="shrink-0 text-title-md" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M3 3H17V13H8L3 17ZM9 17H16L21 21V8"/></svg>
                  </div>
                  <p class="font-title text-title-md text-light-on-surface">How well do you know me?</p>
                </div>
                <div class="rounded-lg bg-light-secondary text-light-on-secondary p-4">
                  <p class="font-headline text-title-lg">&#34;Who said that?&#34;</p>
                  <p class="font-label text-label-sm opacity-90 mt-1">Guess &amp; share the story</p>
                </div>
              </div>
            </div>

            <!-- Content & Launch -->
            <div class="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-lg">
              <div class="flex flex-col gap-gutter-md">
                <div class="flex flex-col gap-gutter-xs">
                  <span class="font-label text-label-sm uppercase text-light-secondary">Grow closer · Stories</span>
                  <h3 class="font-headline text-headline-md text-light-on-surface">Brothers &amp; Sisters</h3>
                </div>

                <p class="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Two volunteers in the hot seat, or the whole congregation playing along. Guess each other's answers and hear the stories behind them.
                </p>

                <div class="rounded-md bg-light-surface-container-low p-3 flex items-start gap-gutter-sm">
                  <svg class="shrink-0 text-title-md text-light-secondary" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M3 4H21V17H9L3 21Z"/></svg>
                  <p class="font-body text-body-md text-light-on-surface">
                    <strong class="font-semibold">Sample prompt:</strong> &#34;Which Bible character would you invite to dinner first—and why?&#34;
                  </p>
                </div>
              </div>

              <footer class="pt-gutter-md border-t border-light-outline-variant/50 flex flex-wrap items-center justify-between gap-gutter-md">
                <span class="font-mono text-mono-md text-light-on-surface-variant">2–30 players · 15–25 min</span>
                <button type="button" id="people" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-none bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-opacity duration-state-change ease-state-change">
                  <span>Let's connect</span>
                  <svg class="shrink-0 text-title-md" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M3 12H21M14 5L21 12L14 19"/></svg>
                </button>
              </footer>
            </div>
          </article>

          <!-- Game 3: What Would You Say? -->
          <article id="game-what-would-you-say" data-category="laughs" class="game-card h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-card-lift ease-card-lift">
            <!-- Visual Stage -->
            <div class="bg-plum-surface p-gutter-lg flex flex-col gap-gutter-md">
              <div class="flex items-center justify-between gap-gutter-sm">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-none bg-light-surface-container-lowest text-on-plum-surface font-label text-label-sm uppercase">
                  <svg class="shrink-0 text-label-md" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M3 21L8 7L17 16ZM13 9L19 3M16 12L22 10M11 5L12 2M20 6H21"/></svg>
                  Best for quick laughs
                </span>
                <span class="font-label text-label-sm uppercase text-on-plum-surface">Your words. Their votes.</span>
              </div>

              <!-- Prompt & Vote Badge Visual -->
              <div class="py-2 flex items-center justify-center">
                <div class="relative w-full rounded-lg bg-light-tertiary-container text-light-on-tertiary-container p-4">
                  <p class="font-headline text-title-lg text-center">
                    What would <em class="italic">you</em> say?
                  </p>
                  <div class="mt-2 flex items-center justify-center gap-2">
                    <span class="px-2.5 py-0.5 rounded-none bg-light-surface-container-lowest/15 font-label text-label-sm">Audience voting</span>
                    <span class="px-2.5 py-0.5 rounded-md bg-marigold text-on-marigold font-mono text-mono-md">+100</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Content & Launch -->
            <div class="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-lg">
              <div class="flex flex-col gap-gutter-md">
                <div class="flex flex-col gap-gutter-xs">
                  <span class="font-label text-label-sm uppercase text-light-tertiary">Think quick · Keep it kind</span>
                  <h3 class="font-headline text-headline-md text-light-on-surface">What Would You Say?</h3>
                </div>

                <p class="font-body text-body-md text-light-on-surface-variant text-pretty">
                  A Bible-inspired what-if, your best reply, and an audience ready to vote. Clever, lighthearted, and always a little unexpected.
                </p>

                <div class="rounded-md bg-light-surface-container-low p-3 flex items-start gap-gutter-sm">
                  <svg class="shrink-0 text-title-md text-light-tertiary" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M6 14H3V21H21V14H18M6 9L14 2L20 8L12 16ZM7 17H17"/></svg>
                  <p class="font-body text-body-md text-light-on-surface">
                    <strong class="font-semibold">Sample what-if:</strong> &#34;You're packing for Noah's ark—what's the one odd item you sneak aboard?&#34;
                  </p>
                </div>
              </div>

              <footer class="pt-gutter-md border-t border-light-outline-variant/50 flex flex-wrap items-center justify-between gap-gutter-md">
                <span class="font-mono text-mono-md text-light-on-surface-variant">1–8 players + audience</span>
                <button type="button" id="say-start" class="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-none bg-light-tertiary text-light-on-tertiary font-label text-label-lg hover:bg-light-tertiary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-tertiary transition-colors duration-state-change ease-state-change">
                  <span>Let's hear it</span>
                  <svg class="shrink-0 text-title-md" width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M3 12H21M14 5L21 12L14 19"/></svg>
                </button>
              </footer>
            </div>
          </article>

        </div>

        <!-- Not Sure Where to Start? Quick Match Strip -->
        <div class="mt-gutter-xl rounded-xl bg-light-surface-container-low border border-light-outline-variant/60 p-gutter-lg">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm mb-gutter-md">
            <h3 class="font-title text-title-md text-light-on-surface">Not sure which game fits your room?</h3>
            <span class="font-body text-body-md text-light-on-surface-variant">Pick your group size to jump right to a match</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            <div role="button" tabindex="0" data-match="game-brothers-sisters" class="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change cursor-pointer">
              <div class="flex items-center justify-between">
                <span class="font-title text-title-md text-light-on-surface">Cozy living room</span>
                <span class="font-mono text-mono-md text-light-secondary">2–6</span>
              </div>
              <p class="font-body text-body-md text-light-on-surface-variant">Try <strong class="font-semibold text-light-on-surface">Brothers &amp; Sisters</strong> for warm conversation.</p>
            </div>

            <div role="button" tabindex="0" data-match="game-what-would-you-say" class="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change cursor-pointer">
              <div class="flex items-center justify-between">
                <span class="font-title text-title-md text-light-on-surface">Lively game night</span>
                <span class="font-mono text-mono-md text-light-tertiary">6–15</span>
              </div>
              <p class="font-body text-body-md text-light-on-surface-variant">Try <strong class="font-semibold text-light-on-surface">What Would You Say?</strong> for crowd votes.</p>
            </div>

            <div role="button" tabindex="0" data-match="game-jeopardy" class="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change cursor-pointer">
              <div class="flex items-center justify-between">
                <span class="font-title text-title-md text-light-on-surface">Whole congregation</span>
                <span class="font-mono text-mono-md text-light-primary">15–30+</span>
              </div>
              <p class="font-body text-body-md text-light-on-surface-variant">Try <strong class="font-semibold text-light-on-surface">Bible Jeopardy</strong> with teams &amp; buzzers.</p>
            </div>
          </div>
        </div>
      </section>

    </div>

    <!-- Footer -->
    <footer class="w-full border-t border-light-outline-variant/60 bg-light-surface-container-low/60">
      <div class="max-w-6xl mx-auto px-gutter-lg lg:px-page-margin py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-light-on-surface-variant">
        <p class="font-body text-body-md">Made for moments together.</p>
        <p class="font-label text-label-md">Independent demo · Not affiliated with jw.org</p>
        <button type="button" data-action="guide" class="font-label text-label-md text-light-primary underline underline-offset-4 hover:opacity-80">
          <span>How to play</span>
        </button>
      </div>
    </footer>

  </div>
`

function renderLanding() {
  const host = document.createElement('gather-home')
  const root = host.attachShadow({mode:'open'})
  root.append(landing.content.cloneNode(true))
  app.replaceChildren(host)
  window.scrollTo(0,0)

  root.getElementById('bible').onclick = () => jeopardySetup()
  root.getElementById('people').onclick = () => chooseMode()
  root.getElementById('say-start').onclick = () => sayHub()
  root.querySelector('[data-action="cast"]').onclick = () => tvSetup()
  root.querySelectorAll('[data-action="guide"]').forEach(button=>{
    button.onclick = () => {
      modal.innerHTML = `<span class="pill">Host guide</span><h2>How a round works</h2>
        <p><strong>Bible Jeopardy</strong> Choose a host mode. Pick a category and value, then buzz in when the clue ends. With Automatic Host, teams scan a QR code to play.</p>
        <p><strong>Brothers &amp; Sisters</strong> Answer a prompt, guess what others wrote and hear the stories behind their answers.</p>
        <p><strong>What Would You Say?</strong> Write a reply to a what-if question, reveal the replies and vote for a favorite.</p>
        <div class="actions"><button class="primary" onclick="modal.close()">Got it</button></div>`
      modal.showModal()
    }
  })
  root.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.onclick = event=>{
      event.preventDefault()
      if (link.hash==='#top') window.scrollTo({top:0,behavior:'smooth'})
      else root.getElementById('games').scrollIntoView({behavior:'smooth'})
    }
  })
  for (const chip of root.querySelectorAll('.filter-chip')) {
    chip.onclick = () => filterGames(chip.dataset.filter,chip)
  }
  for (const match of root.querySelectorAll('[data-match]')) {
    match.onclick = () => spotlightGame(match.dataset.match)
    match.onkeydown = event=>{
      if (event.key==='Enter'||event.key===' ') {
        event.preventDefault()
        match.click()
      }
    }
  }

    function filterGames(category, clickedChip) {
      const chips = root.querySelectorAll('.filter-chip');
      chips.forEach((chip) => {
        const isSelected = chip === clickedChip;
        chip.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        if (isSelected) {
          chip.classList.remove('bg-light-surface-container-low', 'text-light-on-surface', 'border', 'border-light-outline-variant', 'hover:bg-light-surface-container');
          chip.classList.add('bg-light-primary', 'text-light-on-primary');
        } else {
          chip.classList.remove('bg-light-primary', 'text-light-on-primary');
          chip.classList.add('bg-light-surface-container-low', 'text-light-on-surface', 'border', 'border-light-outline-variant', 'hover:bg-light-surface-container');
        }
      });

      const cards = root.querySelectorAll('.game-card');
      cards.forEach((card) => {
        if (category === 'all' || card.dataset.category === category) {
          card.hidden = false;
        } else {
          card.hidden = true;
        }
      });
    }

    function spotlightGame(cardId) {
      const allChip = root.querySelector('.filter-chip[data-filter="all"]');
      if (allChip) filterGames('all', allChip);
      const target = root.getElementById(cardId);
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      target.classList.add('ring-2', 'ring-light-primary');
      setTimeout(() => {
        target.classList.remove('ring-2', 'ring-light-primary');
      }, 1600);
    }
}

