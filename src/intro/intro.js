// Preloader (once per session) and the curtain between pages. Inlined in <head> by vite.config.ts:
// it must decide before the first paint. Every page is its own document, so the leaving page raises
// the curtain and the arriving one starts under it and lifts it.
;(function () {
  var root = document.documentElement
  var store
  try {
    store = window.sessionStorage
    store.getItem('intro')
  } catch {
    store = null
  }
  var reduce = matchMedia('(prefers-reduced-motion: reduce)')
  var PAGES = /^\/(?:(?:work|experience)(?:\/[^/.]+)?|toolkit|contact)?\/?$/
  var ready = false
  var onReady = null
  var run = 0 // a new sequence cancels the timers of the one before

  function set(cover) {
    if (cover) root.setAttribute('data-cover', cover)
    else root.removeAttribute('data-cover')
  }
  function after(ms, fn) {
    var mine = run
    setTimeout(function () {
      if (mine === run) fn()
    }, ms)
  }
  function show() {
    root.removeAttribute('data-hold')
    document.dispatchEvent(new Event('page:shown'))
  }
  function finish() {
    set(null)
    root.removeAttribute('data-mono')
    after(1000, function () {
      root.removeAttribute('data-enter')
    })
  }
  /** Runs fn once React has rendered, or after `cap` ms so a slow script never traps the visitor. */
  function whenReady(cap, fn) {
    var done = false
    function go() {
      if (done) return
      done = true
      onReady = null
      fn()
    }
    if (ready) return go()
    var mine = run
    onReady = function () {
      if (mine === run) go()
    }
    after(cap, go)
  }
  /** Runs fn once frames arrive evenly again, so the cover never moves while the browser is busy drawing the new page. */
  function whenSmooth(min, max, fn) {
    var mine = run
    var start = performance.now()
    var last = start
    var even = 0
    requestAnimationFrame(function tick() {
      if (mine !== run) return
      var now = performance.now()
      even = now - last < 24 ? even + 1 : 0
      last = now
      if ((even >= 5 && now - start >= min) || now - start >= max) fn()
      else requestAnimationFrame(tick)
    })
  }
  function shut() {
    run++
    set('shut')
    root.setAttribute('data-hold', '')
    root.setAttribute('data-enter', '')
  }
  function lift() {
    whenReady(1500, function () {
      whenSmooth(120, 700, function () {
        set('lift')
        after(230, show)
        after(550, finish)
      })
    })
  }
  function intro() {
    run++
    set('intro')
    root.setAttribute('data-hold', '')
    after(1600, function () {
      whenReady(1500, function () {
        whenSmooth(0, 500, function () {
          set('open')
          show()
          after(1100, finish)
        })
      })
    })
  }
  /** Chrome may load the page ahead of time or in a background tab: the preloader waits until someone can see it. */
  function introWhenSeen() {
    if (document.prerendering || document.visibilityState === 'hidden') {
      set('wait')
      root.setAttribute('data-hold', '')
      document.addEventListener(document.prerendering ? 'prerenderingchange' : 'visibilitychange', introWhenSeen, { once: true })
      return
    }
    if (store) store.setItem('intro', '1')
    intro()
  }
  function fade() {
    root.animate([{ opacity: 0 }, { opacity: 1 }], 150)
  }

  document.addEventListener('page:ready', function () {
    ready = true
    if (onReady) onReady()
  })

  // --- arriving ---
  var nav = performance.getEntriesByType('navigation')[0]
  var traverse = !!nav && nav.type === 'back_forward'
  var raised = false // the leaving page already raised the curtain
  var first = false
  if (store) {
    raised = Date.now() - Number(store.getItem('curtain') || 0) < 15000
    store.removeItem('curtain')
    first = !store.getItem('intro')
    if (!first || raised || traverse || reduce.matches) store.setItem('intro', '1')
  }
  var slides = 'onpagereveal' in window
  if (reduce.matches) {
    if ((raised || traverse) && !slides) fade()
  } else if (raised || traverse) {
    shut()
    if (!slides) lift()
  } else if (first) {
    introWhenSeen()
  }

  if (slides) {
    addEventListener('pagereveal', function (e) {
      if (root.getAttribute('data-cover') !== 'shut') return
      if (!e.viewTransition) return lift()
      e.viewTransition.ready.catch(function () {})
      root.setAttribute('data-mono', '')
      var mine = run
      var go = function () {
        if (mine === run) lift()
      }
      e.viewTransition.finished.then(go, go)
    })
    // A clicked link has its own curtain; only back and forward (or reduced motion) need the browser's.
    addEventListener('pageswap', function (e) {
      var type = e.activation && e.activation.navigationType
      if (!e.viewTransition || type === 'traverse' || reduce.matches) return
      e.viewTransition.ready.catch(function () {}) // skipping rejects it
      e.viewTransition.skipTransition()
    })
  }

  // --- leaving ---
  addEventListener('pagehide', function (e) {
    // Kept in memory for back/forward: come back under the curtain.
    if (e.persisted && !reduce.matches) shut()
  })
  addEventListener('pageshow', function (e) {
    if (!e.persisted) return
    if (store) store.removeItem('curtain')
    if (reduce.matches) {
      run++
      set(null)
      root.removeAttribute('data-hold')
      if (!slides) fade()
      return
    }
    // The entrance animations already played in this document: start them again.
    document.getAnimations().forEach(function (a) {
      if (a.timeline === document.timeline && /^(word-in|swap-in|hero-up|hero-zoom)$/.test(a.animationName)) a.currentTime = 0
    })
    if (!slides) lift()
  })

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    var a = e.target.closest && e.target.closest('a[href]')
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
    var url = new URL(a.href, location.href)
    if (url.origin !== location.origin || !PAGES.test(url.pathname)) return
    if (url.hash && url.pathname === location.pathname) return
    if (root.hasAttribute('data-cover')) return e.preventDefault()
    if (reduce.matches) {
      if (store) store.setItem('curtain', Date.now())
      return
    }
    e.preventDefault()
    run++
    set('rise')
    var hint = document.createElement('link')
    hint.rel = 'prefetch'
    hint.href = url.href
    document.head.appendChild(hint)
    after(520, function () {
      set('shut')
      if (store) store.setItem('curtain', Date.now())
      location.href = url.href
      // Still here: the page did not load, so give the old one back.
      after(10000, function () {
        root.removeAttribute('data-hold')
        finish()
      })
    })
  })

  // The page must not scroll behind the cover.
  addEventListener(
    'wheel',
    function (e) {
      if (root.hasAttribute('data-hold')) {
        e.preventDefault()
        e.stopImmediatePropagation()
      }
    },
    { passive: false, capture: true },
  )
})()
