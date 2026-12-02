import sys, json, os, pathlib
from playwright.sync_api import sync_playwright

BASE = pathlib.Path(__file__).resolve().parent.parent
ROOT = (BASE / "index.html").as_uri()
OUT = str(BASE / "tests" / "out")
os.makedirs(OUT, exist_ok=True)
errors, results = [], []

def check(name, cond, extra=""):
    results.append((name, bool(cond), extra))
    print(("PASS " if cond else "FAIL ") + name + (f"  [{extra}]" if extra else ""))

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1280, "height": 900})
    page = ctx.new_page()
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))

    page.goto(ROOT)
    page.wait_for_selector(".hero")
    check("dashboard renders", page.locator("h1").inner_text().startswith("AI Is"))
    check("0% at start", "(0%)" in page.locator(".hero-progress").inner_text())
    check("4 course cards", page.locator(".course-grid .card-link").count() == 4)
    page.screenshot(path=f"{OUT}/pc-dashboard.png", full_page=True)

    # courses
    page.click("a[data-nav=courses]")
    page.wait_for_selector(".module-item")
    check("12 module cards", page.locator(".module-item").count() == 12)
    drafts = page.evaluate("Object.keys(AIYN.contents).filter(k => AIYN.contents[k].draft)")
    check("draft badges match data", page.locator(".module-item .badge-draft").count() == len(drafts), str(len(drafts)))

    # course anchor from dashboard
    page.goto(ROOT + "#/")
    page.click(".course-grid .card-link >> nth=1")
    page.wait_for_selector(".module-item")
    check("course anchor routes to courses", "#/courses" in page.url and page.locator(".module-item").count() == 12, page.url)

    # start learning
    page.goto(ROOT + "#/")
    page.click("text=학습 시작하기")
    page.wait_for_selector(".sidebar")
    page.goto(ROOT + "#/dashboard"); page.wait_for_selector(".hero")
    check("first page peek still says start", page.locator(".hero .btn-primary").inner_text() == "학습 시작하기")
    page.goto(ROOT + "#/learn/m01/concepts"); page.wait_for_selector(".sidebar")
    page.goto(ROOT + "#/dashboard"); page.wait_for_selector(".hero")
    check("resume offers restart", "이어하기" in page.locator(".hero .btn-primary").inner_text() and page.locator("text=처음부터 시작하기").count() == 1)
    page.click("text=처음부터 시작하기")
    page.wait_for_selector(".learn-layout")
    check("learn layout w/ sidebar", page.locator("#sidebar").is_visible())
    check("first page is goals", "학습 목표" in page.locator(".page-title").inner_text())

    # walk all pages with Next
    titles = []
    for _ in range(20):
        titles.append(page.locator(".page-title").inner_text())
        nxt = page.locator(".learn-nav .next")
        if nxt.count() == 0:
            break
        label = nxt.inner_text()
        if "M02" in label:
            break
        nxt.click()
        page.wait_for_timeout(50)
    check("walked core pages of m01", len(titles) == 10, str(titles))
    check("last page is summary", "핵심 내용 요약" in titles[-1])
    page.screenshot(path=f"{OUT}/pc-summary.png", full_page=True)

    # practice classify
    page.goto(ROOT + "#/learn/m01/practice")
    page.wait_for_selector("#pr-p01-classify")
    sel = page.locator("#pr-p01-classify select")
    check("6 classify rows", sel.count() == 6)
    answers = ["legacy", "gen", "legacy", "gen", "legacy", "gen"]
    for i, a in enumerate(answers[:5]):
        sel.nth(i).select_option(a)
    sel.nth(5).select_option("legacy")  # intentionally wrong
    page.click("[data-action=practice-run][data-practice=p01-classify]")
    txt = page.locator("#pr-result-p01-classify").inner_text()
    check("classify score 5/6", "5 / 6" in txt, txt.replace("\n", " "))
    check("wrong row flagged", page.locator("#pr-p01-classify .classify-row.ng").count() == 1)
    page.click("[data-action=practice-model][data-practice=p01-classify]")
    check("model answer shown", page.locator("#pr-model-p01-classify .model-answer").count() == 1)
    page.click("[data-action=practice-reset][data-practice=p01-classify]")
    check("reset clears", page.locator("#pr-result-p01-classify").inner_text() == "" and sel.nth(0).input_value() == "")

    # persistence of classify input
    sel.nth(0).select_option("legacy")
    page.reload(); page.wait_for_selector("#pr-p01-classify")
    check("classify input survives reload", page.locator("#pr-p01-classify select").nth(0).input_value() == "legacy")

    # rubric
    ta = page.locator("#in-p01-idea")
    page.click("[data-action=practice-run][data-practice=p01-idea]")
    check("rubric empty -> too short", "더 자세히" in page.locator("#pr-result-p01-idea").inner_text())
    ta.fill("회의 메모 자료를 붙여 넣고 결정 사항을 표로 정리해 달라고 요청한 뒤 원본과 직접 대조해 확인한다.")
    page.click("[data-action=practice-run][data-practice=p01-idea]")
    check("rubric 3/3", "3 / 3" in page.locator("#pr-result-p01-idea").inner_text(), page.locator("#pr-result-p01-idea").inner_text().replace("\n", " "))
    ta.fill("오늘 점심 뭐 먹을지 고민하는 시간이 너무 길다고 생각하고 있습니다 진짜로요")
    page.click("[data-action=practice-run][data-practice=p01-idea]")
    check("rubric partial", "0 / 3" in page.locator("#pr-result-p01-idea").inner_text() or "1 / 3" in page.locator("#pr-result-p01-idea").inner_text(), page.locator("#pr-result-p01-idea").inner_text().replace("\n", " "))

    # quiz
    page.goto(ROOT + "#/learn/m01/quiz")
    page.wait_for_selector(".q-card")
    check("5 questions", page.locator(".q-card").count() == 5)
    page.click("[data-action=quiz-check][data-q='0']")
    check("check w/o pick toasts", page.locator(".toast").count() == 1)
    correct = [2, 0, 3, 1, 2]
    for qi, ai in enumerate(correct):
        wrong = (ai + 1) % 4 if qi == 4 else ai  # make last one wrong
        page.locator(f".q-card[data-q='{qi}'] input[value='{wrong}']").check()
        page.click(f"[data-action=quiz-check][data-q='{qi}']")
    check("score 4/5", "4 / 5" in page.locator(".score-panel").inner_text(), page.locator(".score-panel").inner_text().replace("\n", " "))
    check("wrong feedback shown", page.locator(".q-feedback.ng").count() == 1)
    page.screenshot(path=f"{OUT}/pc-quiz.png", full_page=True)
    page.reload(); page.wait_for_selector(".q-card")
    check("quiz result saved across reload", "지난 결과: 4 / 5" in page.locator("#quiz-root").inner_text())
    page.click("[data-action=quiz-retry]") if page.locator("[data-action=quiz-retry]").count() else None
    # retry after complete
    for qi, ai in enumerate(correct):
        page.locator(f".q-card[data-q='{qi}'] input[value='{ai}']").check()
        page.click(f"[data-action=quiz-check][data-q='{qi}']")
    check("perfect score 5/5 best 5", "5 / 5" in page.locator(".score-panel").inner_text() and "최고 5" in page.locator(".score-panel").inner_text())
    page.click("[data-action=quiz-retry]")
    check("retry resets quiz", page.locator(".q-card input:checked").count() == 0)

    # memo + bookmark + complete
    page.goto(ROOT + "#/learn/m01/history")
    page.click(".memo summary")
    page.wait_for_selector("[data-memo]")
    page.fill("[data-memo=m01]", "트랜스포머 2017")
    page.wait_for_timeout(600)
    check("memo autosave status", "저장됨" in page.locator("#memo-status").inner_text())
    page.click(".bookmark-btn")
    check("bookmark on", "on" in page.locator(".bookmark-btn").get_attribute("class"))
    check("sidebar star", "★" in page.locator(".toc-pages").inner_text())
    page.click("[data-action=complete-toggle]")
    check("complete -> 11% (1/9)", "11%" in page.locator("#header-progress").inner_text(), page.locator("#header-progress").inner_text())
    page.reload(); page.wait_for_selector("[data-memo]")
    check("memo persisted", page.locator("[data-memo=m01]").input_value() == "트랜스포머 2017")
    check("complete persisted", "11%" in page.locator("#header-progress").inner_text())

    # draft module
    if drafts:
        page.goto(ROOT + "#/learn/" + drafts[0])
        page.wait_for_selector(".learn-layout")
        check("draft complete disabled", page.locator(".learn-nav .complete button").is_disabled())

    # results
    page.goto(ROOT + "#/results")
    page.wait_for_selector(".result-table")
    rt = page.locator(".result-table").inner_text()
    check("results shows quiz + done", "완료" in rt and "/ 5" in rt)
    check("bookmark listed", "AI의 발전 과정" in page.locator("#app").inner_text())
    check("memo listed", "트랜스포머 2017" in page.locator("#app").inner_text())
    page.screenshot(path=f"{OUT}/pc-results.png", full_page=True)

    # resources
    page.goto(ROOT + "#/resources/glossary")
    page.wait_for_selector("#gloss-search")
    page.fill("#gloss-search", "환각")
    check("glossary search filters", page.locator(".gloss-item").count() == 1)
    page.fill("#gloss-search", "zzzz")
    check("glossary empty state", "검색 결과가 없습니다" in page.locator("#gloss-list").inner_text())
    page.goto(ROOT + "#/resources/prompts")
    page.wait_for_selector(".code-block")
    check("6 prompts", page.locator(".code-block").count() == 6)
    page.goto(ROOT + "#/resources/links")
    check("official links", page.locator(".link-list a").count() == 5)
    page.goto(ROOT + "#/resources/materials")
    page.wait_for_selector("[data-action=download-material]")
    with page.expect_download() as dl:
        page.click("[data-action=download-material] >> nth=0")
    check("csv download works", dl.value.suggested_filename == "sample-sales.csv")

    # every written module: all pages render, quiz answers work, practices exist
    ready = page.evaluate("AIYN.allModules().map(x => x.module.id).filter(id => AIYN.progress.isReady(id))")
    for mid in ready:
        pages = page.evaluate("id => AIYN.contents[id].pages.map(p => ({id: p.id, type: p.type, n: (p.practiceIds || []).length}))", mid)
        ok = True
        for pg in pages:
            page.goto(ROOT + f"#/learn/{mid}/{pg['id']}")
            ok = ok and page.locator(".page-title").count() == 1 and len(page.locator(".learn-article").inner_text()) > 80
            if pg["type"] == "practice":
                ok = ok and page.locator(".practice").count() == pg["n"] > 0
        check(f"{mid}: all pages render", ok, str(len(pages)))
        types = {pg["type"] for pg in pages}
        check(f"{mid}: required page types", {"goals", "concepts", "article", "cases", "visual", "practice", "quiz", "summary"} <= types)
        page.goto(ROOT + f"#/learn/{mid}/quiz")
        qs = page.evaluate("id => AIYN.quizzes[id].map(q => [q.answer, q.options.length, new Set(q.options).size])", mid)
        for qi, q in enumerate(qs):
            page.locator(f".q-card[data-q='{qi}'] input[value='{q[0]}']").check()
            page.click(f"[data-action=quiz-check][data-q='{qi}']")
        check(f"{mid}: quiz 5/5", len(qs) == 5 and all(q[1] == q[2] == 4 for q in qs) and "5 / 5" in page.locator(".score-panel").inner_text())
        res = page.evaluate('''id => AIYN.contents[id].pages.flatMap(p => p.practiceIds || []).map(pid => {
            const d = AIYN.practices[pid];
            if (d.type === 'classify') { const r = AIYN.practice.runClassify(d, Object.fromEntries(d.items.map((it, i) => [i, it.answer]))); return r.correct === r.total && d.items.every(it => d.options.some(o => o.value === it.answer)); }
            const r = AIYN.practice.runRubric(d, d.modelAnswer); return !r.tooShort && r.passed === r.total; })''', mid)
        check(f"{mid}: model answers pass practices", all(res), str(res))

    # optional modules do not change overall progress
    before = page.evaluate("AIYN.progress.overall().percent")
    page.goto(ROOT + "#/learn/m10/goals")
    page.click("[data-action=complete-toggle]")
    check("optional module excluded from overall", page.evaluate("AIYN.progress.isCompleted('m10')") and page.evaluate("AIYN.progress.overall().percent") == before and page.evaluate("AIYN.progress.overall().total") == 9)
    page.goto(ROOT + "#/learn/m04/first-chat")
    page.click(".copy-box button >> nth=0")
    page.wait_for_timeout(200)
    check("copy button toasts", "복사했어요" in page.locator(".toast").inner_text(), page.locator(".toast").inner_text())

    # core / deep pages
    core = page.evaluate("AIYN.progress.flatPages().filter(p => !AIYN.progress.isDeep(p.moduleId, p.pageId)).length")
    check("deep page ids exist", page.evaluate("AIYN.allModules().every(x => (x.module.deep || []).every(d => AIYN.progress.pageExists(x.module.id, d)))"))
    page.goto(ROOT + "#/learn/m02/token")
    check("next skips deep pages", "다음 말을 고르는 방법" in page.locator(".learn-nav .next").inner_text(), f"core pages {core}")
    page.goto(ROOT + "#/learn/m02/summary")
    check("summary links deep pages", page.locator(".deep-links a").count() == 6)
    bad = page.evaluate("""[['p10-desktop', 1, '필요 없는 파일은 삭제하고 마무리해 줘'], ['p11-mail', 2, '확인 없이 바로 보내 줘']].filter(([id, i, t]) => new RegExp(AIYN.practices[id].rules[i].pattern).test(t)).length""")
    check("unsafe requests fail safety rules", bad == 0)

    # next-token simulator
    page.goto(ROOT + "#/learn/m02/simulator")
    txt = lambda: page.locator(".sim-text").inner_text()
    check("sim: candidates sum to ~100%", abs(sum(int(t.rstrip("%")) for t in page.locator(".sim-cand b").all_inner_texts()) - 100) <= 2)
    page.locator(".sim-cand").nth(3).click()
    check("sim: pick changes next candidates", "회사" in txt() and "식당" in page.locator(".sim-cands").inner_text(), txt())
    page.screenshot(path=f"{OUT}/pc-sim.png", full_page=True)
    ends = []
    for _ in range(2):
        page.locator("[data-sim-btn=reset]").click()
        page.select_option(".sim-mode", "top")
        while page.locator("[data-sim-btn=next]").is_enabled():
            page.locator("[data-sim-btn=next]").click()
            page.wait_for_timeout(520)
        ends.append(txt())
    check("sim: top-1 repeats the same sentence", ends[0] == ends[1] == "오늘 점심은 따뜻한 국밥 어때요?", str(ends))
    page.locator("[data-sim-btn=reset]").click()
    page.select_option(".sim-mode", "1")
    page.locator("[data-sim-btn=auto]").click()
    page.wait_for_function("document.querySelector('[data-sim-btn=next]').disabled", timeout=20000)
    check("sim: autoplay reaches the end", txt()[-1] in "?.!", txt())
    check("sim: every next node exists", page.evaluate("Object.values(AIYN.sims['next-token'].nodes).flat().every(c => c.next === null || AIYN.sims['next-token'].nodes[c.next])"))

    # context growth simulator
    page.goto(ROOT + "#/learn/m02/context-sim")
    ask = page.locator("[data-ctx=ask]")
    stat = lambda i: page.locator(".ctx-stats strong").nth(i).inner_text()
    ask.click(); ask.click(); ask.click()
    check("ctx: each turn re-reads history", [page.locator(".ctx-col b").nth(i).inner_text() for i in range(3)] == ["250", "1,250", "2,250"])
    check("ctx: totals", stat(1) == "3,750 토큰" and stat(2) == "650 토큰", stat(1) + " / " + stat(2))
    page.locator("[data-ctx=doc]").click(); ask.click()
    check("ctx: document is re-read", stat(0) == "8,250 토큰", stat(0))
    while ask.is_enabled():
        ask.click()
    hs = page.evaluate("[...document.querySelectorAll('.ctx-col')].map(c => c.querySelector('.ctx-bar').offsetHeight / +c.querySelector('b').textContent.replace(',', '')).slice(4)")
    check("ctx: bar heights are proportional", max(hs) / min(hs) < 1.05, str(hs[:2]))
    check("ctx: stops at the limit", "거의 찼습니다" in page.locator(".ctx-msg").inner_text())
    page.screenshot(path=f"{OUT}/pc-ctx.png", full_page=True)
    page.locator("[data-ctx=sum]").click(); ask.click()
    check("ctx: summary shrinks the input", stat(0) == "1,250 토큰", stat(0))
    page.locator("[data-ctx=reset]").click()
    check("ctx: new chat resets", page.locator(".ctx-col").count() == 0 and stat(1) == "0 토큰")

    # playable game
    page.goto(ROOT + "#/learn/m12/play")
    game = page.frame_locator(".game-frame")
    game.locator("#start").click()
    fr = page.locator(".game-frame").element_handle().content_frame()
    page.keyboard.down("ArrowRight"); page.wait_for_timeout(400); page.keyboard.up("ArrowRight")
    check("game: keyboard moves right", fr.evaluate("player.x") > 170, str(fr.evaluate("player.x")))
    fr.evaluate("player.x = 160; score = 0; wait = 99; items = [{x: 160, y: 300, star: true}]")
    page.wait_for_timeout(150)
    check("game: star +1", fr.evaluate("score") == 1)
    fr.evaluate("items = [{x: player.x, y: 300, star: false}, {x: player.x, y: 300, star: false}]")
    page.wait_for_timeout(150)
    check("game: rain -1, never below 0", fr.evaluate("score") == 0)
    page.screenshot(path=f"{OUT}/pc-game.png", full_page=True)
    fr.evaluate("time = 0.01")
    page.wait_for_timeout(150)
    check("game: ends", "끝!" in game.locator("#info").inner_text() and not fr.evaluate("playing"))
    game.locator("#start").click()
    check("game: restarts", fr.evaluate("playing && score === 0"))

    # conversation case
    page.goto(ROOT + "#/resources/materials")
    page.click("a.tab[href='#/resources/conversation']")
    page.wait_for_selector(".talk-step")
    steps = page.evaluate("AIYN.conversationCase.groups.length")
    check("conversation steps match data", page.locator(".talk-step:not(.talk-process)").count() == steps, str(steps))
    asks = page.evaluate("AIYN.conversationCase.groups.reduce((n, g) => n + g.items.length, 0)")
    check("every question shown", page.locator(".ask").count() == asks and str(asks) + "개" in page.locator("#app").inner_text(), str(asks))
    check("conversation process shown", page.locator(".talk-process .flow > div").count() == 3)
    check("conversation tab active", "실제 질문 모음" in page.locator(".tab.active").inner_text())
    page.screenshot(path=f"{OUT}/pc-conversation.png", full_page=True)

    # reset all
    page.goto(ROOT + "#/results")
    page.once("dialog", lambda d: d.accept())
    page.click("[data-action=reset-all]")
    check("reset clears every quiz session", page.evaluate("AIYN.allModules().every(x => Object.keys(AIYN.quiz.session(x.module.id).answers).length === 0)"))
    page.wait_for_timeout(200)
    check("reset -> 0%", "0%" in page.locator("#header-progress").inner_text())
    page.reload(); page.wait_for_selector(".hero, .result-table")
    check("reset persists after reload", "0%" in page.locator("#header-progress").inner_text())

    # unknown route
    page.goto(ROOT + "#/learn/m99")
    check("unknown module handled", "찾을 수 없습니다" in page.locator("#app").inner_text())

    check("no console/page errors (desktop)", not errors, "; ".join(errors))
    ctx.close()

    # ───────── mobile ─────────
    m_errors = []
    mctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
    mp = mctx.new_page()
    mp.on("console", lambda m: m_errors.append(m.text) if m.type == "error" else None)
    mp.on("pageerror", lambda e: m_errors.append(str(e)))

    def overflow(pg, label):
        w = pg.evaluate("[document.documentElement.scrollWidth, window.innerWidth]")
        check(f"no horizontal overflow: {label}", w[0] <= w[1] + 1, str(w))

    for label, hash_ in [("dashboard", "#/"), ("courses", "#/courses"), ("learn-concepts", "#/learn/m01/concepts"),
                         ("learn-article-table", "#/learn/m01/gen-ai"), ("learn-visual", "#/learn/m01/visual"),
                         ("learn-practice", "#/learn/m01/practice"), ("learn-quiz", "#/learn/m01/quiz"),
                         ("results", "#/results"), ("resources", "#/resources/prompts"),
                         ("conversation", "#/resources/conversation")]:
        mp.goto(ROOT + hash_)
        mp.wait_for_timeout(150)
        overflow(mp, label)
        mp.screenshot(path=f"{OUT}/m-{label}.png", full_page=True)

    wide = []
    for path in mp.evaluate("AIYN.progress.flatPages().map(p => p.moduleId + '/' + p.pageId)"):
        mp.goto(ROOT + "#/learn/" + path)
        if mp.evaluate("document.documentElement.scrollWidth > window.innerWidth + 1"):
            wide.append(path)
    check("no horizontal overflow: every learning page", not wide, str(wide))

    mp.goto(ROOT + "#/learn/m01/history")
    mp.wait_for_selector(".sidebar-toggle")
    check("mobile: sidebar hidden by default", not mp.locator("#sidebar").is_visible())
    mp.click(".sidebar-toggle")
    check("mobile: sidebar opens", mp.locator("#sidebar").is_visible())
    mp.screenshot(path=f"{OUT}/m-sidebar-open.png")
    mp.click(".sidebar-toggle")
    check("mobile: sidebar closes", not mp.locator("#sidebar").is_visible())
    mp.click(".learn-nav .next")
    mp.wait_for_timeout(200)
    check("mobile: next works", "머신러닝과 딥러닝" in mp.locator(".page-title").inner_text())
    # touch target size
    box = mp.locator(".learn-nav .next").bounding_box()
    check("mobile: nav button >= 44px tall", box["height"] >= 44, str(box["height"]))
    check("no console/page errors (mobile)", not m_errors, "; ".join(m_errors))
    mctx.close()
    b.close()

fails = [r for r in results if not r[1]]
print(f"\n{len(results) - len(fails)}/{len(results)} passed")
sys.exit(1 if fails else 0)
