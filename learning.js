(() => {
  "use strict";

  const statuses = ["Harjoiteltava", "Kesken", "Hallussa"];
  const openedTopics = new Map();
  const get = () => window.YH;
  const esc = value => get().esc(String(value ?? ""));
  const icon = (name, size = 18) => get().icon(name, size);
  const taskTopics = task => [...new Set([task.topic, ...(task.topics || [])].filter(Boolean))];
  const tasksForCourse = id => get().tasks.filter(task => task.courses.includes(id));
  const tasksForTopic = (courseId, topicId) => tasksForCourse(courseId).filter(task => taskTopics(task).includes(topicId));
  const statusOf = topicId => get().state.topicStatus[topicId] || statuses[0];
  const courseLabel = id => id === "KERTAUS" ? "Kertauskurssi" : id;
  const courseTitle = course => course.title.replace(new RegExp("^" + course.id + "\\s+"), "");
  const countText = (number, one, many) => `${number} ${number === 1 ? one : many}`;

  let filters = null;
  let lastBankPath = "";
  const pageSize = 24;
  let visibleTasks = pageSize;
  const durations = [
    ["", "Kaikki kestot", () => true],
    ["lyhyt", "Enintään 10 min", minutes => minutes <= 10],
    ["keskipitka", "11–25 min", minutes => minutes > 10 && minutes <= 25],
    ["pitka", "26–45 min", minutes => minutes > 25 && minutes <= 45],
    ["laaja", "Yli 45 min", minutes => minutes > 45]
  ];

  function courseCode(id) {
    return `<span class="learn-course-code" data-course="${esc(id)}">${esc(courseLabel(id))}</span>`;
  }

  function sourceLink(name, url) {
    if (!url) return "";
    return `<a class="learn-source" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ${icon("external", 14)}</a>`;
  }

  function courseCard(course) {
    const tasks = tasksForCourse(course.id);
    const done = course.topics.filter(topic => statusOf(topic.id) === "Hallussa").length;
    return `<article class="learn-course-card card">
      <div class="learn-course-art" data-course="${esc(course.id)}">${get().courseVisual(course.id)}</div>
      <div class="learn-course-content">
        ${course.id === "KERTAUS" ? '<span class="learn-course-code" data-course="KERTAUS">YH01–YH04</span>' : courseCode(course.id)}
        <h2>${esc(courseTitle(course))}</h2>
        <p>${countText(course.topics.length, "aihe", "aihetta")} <span aria-hidden="true">·</span> ${countText(tasks.length, "tehtävä", "tehtävää")}</p>
        <div class="learn-course-progress"><span>${done} / ${course.topics.length} aihetta hallussa</span><progress max="${course.topics.length || 1}" value="${done}" aria-label="Hallussa olevat aiheet"></progress></div>
        <button class="button secondary" type="button" data-learn-course="${esc(course.id)}">Avaa kurssi</button>
      </div>
    </article>`;
  }

  function catalogue() {
    return `<section class="learn-page" data-learning>
      <header class="learn-page-heading"><h1>Kurssit</h1><p>Valitse kurssi ja kokoa sen aiheista oma opiskelujärjestyksesi.</p></header>
      <div class="learn-course-grid">${get().courses.map(courseCard).join("")}</div>
    </section>`;
  }

  function orderedTopics(course) {
    const saved = get().state.topicOrder[course.id] || [];
    const topics = new Map(course.topics.map(topic => [topic.id, topic]));
    return [...new Set([...saved, ...topics.keys()])].filter(id => topics.has(id)).map(id => topics.get(id));
  }

  function taskKind(task) {
    if (task.exam) return `${task.exam.session} · Tehtävä ${task.exam.number} · ${task.exam.max} p.`;
    return "Oma harjoitus";
  }

  function taskSources(task) {
    if (!task.exam) return "";
    return `<div class="learn-exam-links">${sourceLink("Ylen koesivu", task.exam.yle)}
      ${sourceLink("Lopulliset hyvän vastauksen piirteet", task.exam.hvp)}</div>`;
  }

  function taskAction(task) {
    const underway = get().state.drafts?.some(draft => draft.taskId === task.id && !draft.completed && (draft.text?.trim() || draft.plan?.trim() || draft.versions?.length || draft.quizChoices?.some(Number.isInteger)));
    return underway ? "Jatka harjoitusta" : "Aloita harjoitus";
  }

  const difficultyLabel = task => window.YHDifficulty.label(task.difficulty);

  function topicExercise(task) {
    return `<li><div><strong>${esc(task.title)}</strong><small>${esc(task.type)} · ${esc(task.minutes)} min · ${esc(taskKind(task))} · ${esc(difficultyLabel(task))}</small>${taskSources(task)}</div>
      <button class="button secondary learn-small-btn" type="button" data-learn-task="${esc(task.id)}" aria-label="${esc(taskAction(task) + ' – ' + task.title)}">${esc(taskAction(task))}</button></li>`;
  }

  function topicRow(course, topic, index, length) {
    const listed = get().state.review.includes(topic.id);
    const open = openedTopics.get(course.id)?.has(topic.id);
    const exercises = tasksForTopic(course.id, topic.id);
    const tid = esc(topic.id);
    return `<article class="learn-topic" data-topic-row="${tid}">
      <div class="learn-topic-head">
        <button type="button" class="learn-topic-toggle" data-learn-toggle="${tid}" aria-expanded="${Boolean(open)}" aria-controls="topic-body-${tid}">
          <span class="learn-topic-number">${String(index + 1).padStart(2, "0")}</span><span>${esc(topic.title)}</span><span class="learn-angle" aria-hidden="true"></span>
        </button>
        <label class="learn-status" data-level="${esc(statusOf(topic.id))}"><span class="learn-visually-hidden">Aiheen ${esc(topic.title)} tila</span>
          <select data-learn-status="${tid}">${statuses.map(status => `<option${statusOf(topic.id) === status ? " selected" : ""}>${esc(status)}</option>`).join("")}</select>
        </label>
        <div class="learn-move-group" aria-label="Aiheen järjestys">
          <button type="button" data-learn-move="-1" data-topic="${tid}" ${index === 0 ? "disabled" : ""} aria-label="Siirrä ylemmäs – ${esc(topic.title)}" title="Siirrä ylemmäs"><span class="learn-up" aria-hidden="true"></span></button>
          <button type="button" data-learn-move="1" data-topic="${tid}" ${index === length - 1 ? "disabled" : ""} aria-label="Siirrä alemmas – ${esc(topic.title)}" title="Siirrä alemmas"><span class="learn-down" aria-hidden="true"></span></button>
        </div>
      </div>
      <div class="learn-topic-body" id="topic-body-${tid}"${open ? "" : " hidden"}>
        <p class="learn-topic-description">${esc(topic.description)}</p>
        ${topic.bookReference ? `<p class="learn-reading-reference">${icon("book", 15)} <span>Forum · ${esc(topic.bookReference)}</span></p>` : ""}
        <h4>Keskeiset käsitteet</h4>
        <ul class="learn-concepts">${topic.concepts.map(concept => `<li>${esc(concept)}</li>`).join("")}</ul>
        <div class="learn-topic-foot">
          ${sourceLink(topic.sourceName, topic.sourceUrl)}
          <button type="button" class="learn-queue-button" data-learn-review="${tid}" aria-pressed="${listed}">${icon(listed ? "check" : "plus", 15)} ${listed ? "Poista kertausjonosta" : "Lisää kertausjonoon"}</button>
        </div>
        ${exercises.length ? `<h4>Aiheen harjoitukset</h4><ul class="learn-topic-tasks">${exercises.map(topicExercise).join("")}</ul>` :
          topic.studyCourse ? `<a class="button secondary learn-small-btn" href="#kurssi/${esc(topic.studyCourse)}">Avaa ${esc(topic.studyCourse)}-kurssin aiheet</a>` :
          '<p class="learn-muted">Aiheelle ei ole vielä omaa tehtävää tehtäväpankissa.</p>'}
      </div>
    </article>`;
  }

  function courseProgress(course) {
    const done = course.topics.filter(topic => statusOf(topic.id) === "Hallussa").length;
    return `<span>${done} / ${course.topics.length} aihetta hallussa</span><progress max="${course.topics.length || 1}" value="${done}" aria-label="Hallussa olevat aiheet"></progress>`;
  }

  function courseDetails(id) {
    const course = get().courses.find(item => item.id === id);
    if (!course) return catalogue();
    if (!openedTopics.has(id)) openedTopics.set(id, new Set([orderedTopics(course)[0]?.id].filter(Boolean)));
    const topics = orderedTopics(course);
    return `<section class="learn-page" data-learning data-detail="${esc(id)}">
      <nav class="learn-crumb" aria-label="Murupolku"><button type="button" data-learn-catalogue>Kurssit</button><span aria-hidden="true">/</span><span>${esc(courseLabel(id))}</span></nav>
      <header class="learn-detail-hero">
        <div>${id !== "KERTAUS" ? courseCode(id) : ""}<h1>${esc(courseTitle(course))}</h1>
          <div class="learn-course-progress" data-course-progress>${courseProgress(course)}</div>
          <button class="button primary" type="button" data-learn-bank="${esc(id)}">${icon("list", 17)} Kurssin tehtävät</button>
        </div>
        <div class="learn-detail-art" data-course="${esc(id)}" aria-hidden="true">${get().courseVisual(id)}</div>
      </header>
      <h2 class="learn-section-title">Opiskelujärjestys</h2>
      <p class="learn-help">Avaa aihe nähdäksesi käsitteet ja harjoitukset. Voit vaihtaa aiheiden järjestystä ja merkitä osaamisesi.</p>
      <div class="learn-topic-list" data-topic-list>${topics.map((topic, index) => topicRow(course, topic, index, topics.length)).join("")}</div>
      <section class="learn-book"><div class="learn-book-icon">${icon("book", 24)}</div>
        <div><h2>Oppikirja ja lähteet</h2><p>${esc(course.bookNote)}</p>${sourceLink("Otavan opiskelijasivu", course.book)} ${sourceLink("Lukion opetussuunnitelman perusteet", course.curriculumUrl)}</div>
      </section>
    </section>`;
  }

  function availableTopics(courseId) {
    const topics = new Map();
    for (const course of get().courses) {
      if (courseId && course.id !== courseId) continue;
      for (const topic of course.topics) topics.set(topic.id, topic.title);
    }
    if (courseId) {
      const relevant = new Set(tasksForCourse(courseId).flatMap(taskTopics));
      for (const course of get().courses) {
        for (const topic of course.topics) if (relevant.has(topic.id)) topics.set(topic.id, topic.title);
      }
    }
    return [...topics];
  }

  function selectFilter(name, label, options) {
    return `<label class="learn-filter"><span>${esc(label)}</span><select name="${esc(name)}" data-learn-filter="${esc(name)}">${options.map(([id, title]) => `<option value="${esc(id)}"${filters[name] === id ? " selected" : ""}>${esc(title)}</option>`).join("")}</select></label>`;
  }

  function bankControls() {
    const courses = get().courses.map(course => [course.id, course.id === "KERTAUS" ? "Kertauskurssi" : course.id + " " + courseTitle(course)]);
    const types = [...new Set(get().tasks.map(task => task.type))].sort((a, b) => a.localeCompare(b, "fi"));
    return [
      selectFilter("course", "Kurssi", [["", "Kaikki kurssit"], ...courses]),
      selectFilter("topic", "Aihe", [["", "Kaikki aiheet"], ...availableTopics(filters.course)]),
      selectFilter("type", "Tehtävätyyppi", [["", "Kaikki tyypit"], ...types.map(type => [type, type])]),
      selectFilter("duration", "Arvioitu kesto", durations),
      selectFilter("difficulty", "Vaikeustaso", [["", "Kaikki tasot"], ...window.YHDifficulty.levels.map((_, index) => [String(index + 1), window.YHDifficulty.label(index + 1)])])
    ].join("");
  }

  function taskCard(task) {
    return `<article class="learn-task-card card">
      <div class="learn-task-top"><div class="learn-codes">${task.courses.map(courseCode).join("")}</div><span class="learn-duration">${icon("clock", 15)} ${esc(task.minutes)} min</span></div>
      <p class="learn-task-kind">${esc(task.type)}${task.items ? " · " + task.items.length + " kohtaa" : ""} · ${esc(taskKind(task))}</p>
      <span class="learn-difficulty" data-level="${task.difficulty}">${esc(difficultyLabel(task))}</span>
      <h2>${esc(task.title)}</h2><p class="learn-prompt">${esc(task.prompt)}</p>
      ${taskSources(task)}
      <div class="learn-task-action"><button class="button secondary" type="button" data-learn-task="${esc(task.id)}">${icon("pen", 16)} ${esc(taskAction(task))}</button></div>
    </article>`;
  }

  function bankResults() {
    const matchesTime = durations.find(([key]) => key === filters.duration)?.[2] || durations[0][2];
    const completed = window.YHInsights.completedTasks();
    const matches = get().tasks.filter(task =>
      !completed.has(task.id) && (!filters.course || task.courses.includes(filters.course)) &&
      (!filters.topic || taskTopics(task).includes(filters.topic)) &&
      (!filters.type || task.type === filters.type) && matchesTime(task.minutes) &&
      (!filters.difficulty || task.difficulty === Number(filters.difficulty)));
    const active = Object.values(filters).some(Boolean);
    const completedRoute = '#tehdyt' + (filters.course ? '/' + filters.course + (filters.topic ? '/' + filters.topic : '') : '');
    return `<div class="learn-results-head"><h2 aria-live="polite">${countText(matches.length, "tehtävä", "tehtävää")}</h2>
      ${active ? '<button class="learn-reset" type="button" data-learn-reset>Tyhjennä suodattimet</button>' : ""}</div>
      ${matches.length ? `<div class="learn-task-grid">${matches.slice(0,visibleTasks).map(taskCard).join("")}</div>` :
        `<div class="learn-empty card"><h3>Ei tekemättömiä tehtäviä näillä valinnoilla.</h3><p>Vaihda suodattimia tai katso suorituksesi.</p><a class="button secondary" href="${esc(completedRoute)}">Katso tehdyt tehtävät</a></div>`}
      ${matches.length > visibleTasks ? '<div class="learn-more"><button class="button secondary" type="button" data-learn-more>Näytä lisää tehtäviä</button></div>' : ''}`;
  }

  function bank(parts) {
    const path = parts.join("/");
    if (!filters || path !== lastBankPath) {
      filters = {course: get().courses.some(course => course.id === parts[1]) ? parts[1] : "", topic: "", type: "", duration: "", difficulty: ""};
      if (availableTopics(filters.course).some(([key]) => key === parts[2])) filters.topic = parts[2];
      lastBankPath = path;
      visibleTasks = pageSize;
    }
    return `<section class="learn-page" data-learning data-bank>
      <header class="learn-page-heading learn-bank-heading"><div><h1>Tehtäväpankki</h1><p>Valitse harjoitus aiheen, tyypin, vaikeustason tai keston mukaan.</p></div>
        <a class="button secondary" href="#tehdyt">${icon("circlecheck",17)} Tehdyt tehtävät</a></header>
      <div class="learn-filters" data-learn-controls>${bankControls()}</div>
      <details class="learn-scale"><summary>Mitä vaikeustasot tarkoittavat?</summary>
        <ol>${window.YHDifficulty.levels.map(([name, description]) => `<li><strong>${esc(name)}</strong> ${esc(description)}</li>`).join("")}</ol>
      </details>
      <div data-learn-results>${bankResults()}</div>
    </section>`;
  }

  window.renderLearning = routeParts => {
    const parts = Array.isArray(routeParts) ? routeParts : String(routeParts).split("/");
    if (parts[0] === "tehtavat") return bank(parts);
    lastBankPath = "";
    return parts[0] === "kurssi" ? courseDetails(parts[1]) : catalogue();
  };

  function updateCourse(root, course, focusTest) {
    const topics = orderedTopics(course);
    root.querySelector("[data-topic-list]").innerHTML = topics.map((topic, index) => topicRow(course, topic, index, topics.length)).join("");
    root.querySelector("[data-course-progress]").innerHTML = courseProgress(course);
    if (focusTest) Array.from(root.querySelectorAll("button,select")).find(focusTest)?.focus({preventScroll:true});
  }

  window.bindLearning = () => {
    const root = document.querySelector("[data-learning]");
    if (!root || root.dataset.bound) return;
    root.dataset.bound = "true";
    const api = get();
    const course = api.courses.find(item => item.id === root.dataset.detail);
    const saveNotice = message => { if (api.save() !== false && message) api.toast(message); };
    root.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      const d = button.dataset;
      if ("learnCatalogue" in d) return api.go("kurssit");
      if (d.learnCourse) return api.go("kurssi/" + d.learnCourse);
      if (d.learnBank) return api.go("tehtavat/" + d.learnBank);
      if (d.learnTask) return api.startTask(d.learnTask);
      if ("learnMore" in d) {
        const firstNew=visibleTasks;
        visibleTasks+=pageSize;
        const results=root.querySelector("[data-learn-results]");
        results.innerHTML=bankResults();
        results.querySelectorAll("[data-learn-task]")[firstNew]?.focus();
        return;
      }
      if ("learnReset" in d) {
        visibleTasks=pageSize;
        filters = {course: "", topic: "", type: "", duration: "", difficulty: ""};
        root.querySelector("[data-learn-controls]").innerHTML = bankControls();
        root.querySelector("[data-learn-results]").innerHTML = bankResults();
        root.querySelector("select")?.focus({preventScroll:true});
        return;
      }
      if (!course) return;
      if (d.learnToggle) {
        const open = openedTopics.get(course.id);
        const wasOpen = open.has(d.learnToggle);
        if (wasOpen) open.delete(d.learnToggle);
        else open.add(d.learnToggle);
        button.setAttribute("aria-expanded", String(!wasOpen));
        document.getElementById(button.getAttribute("aria-controls")).hidden = wasOpen;
      } else if (d.learnReview) {
        const inQueue = api.state.review.includes(d.learnReview);
        api.state.review = inQueue ? api.state.review.filter(id => id !== d.learnReview) : [...api.state.review, d.learnReview];
        saveNotice(inQueue ? "Aihe poistettiin kertausjonosta." : "Aihe lisättiin kertausjonoon.");
        updateCourse(root, course, el => el.dataset.learnReview === d.learnReview);
      } else if ("learnMove" in d) {
        const order = orderedTopics(course).map(topic => topic.id);
        const from = order.indexOf(d.topic);
        const to = from + Number(d.learnMove);
        if (from < 0 || to < 0 || to >= order.length) return;
        [order[from], order[to]] = [order[to], order[from]];
        api.state.topicOrder[course.id] = order;
        saveNotice("Opiskelujärjestys tallennettu.");
        updateCourse(root, course, el => el.dataset.topic === d.topic && el.dataset.learnMove === d.learnMove && !el.disabled);
        if (!root.contains(document.activeElement)) Array.from(root.querySelectorAll("[data-learn-move]")).find(el => el.dataset.topic === d.topic && !el.disabled)?.focus({preventScroll:true});
      }
    });

    root.addEventListener("change", event => {
      const control = event.target;
      const key = control.dataset.learnFilter;
      if (key) {
        filters[key] = control.value;
        visibleTasks = pageSize;
        if (key === "course") {
          if (!availableTopics(filters.course).some(([id]) => id === filters.topic)) filters.topic = "";
          const topicControl = root.querySelector('[data-learn-filter="topic"]');
          topicControl.parentElement.outerHTML = selectFilter("topic", "Aihe", [["", "Kaikki aiheet"], ...availableTopics(filters.course)]);
        }
        root.querySelector("[data-learn-results]").innerHTML = bankResults();
      } else if (course && control.dataset.learnStatus && statuses.includes(control.value)) {
        api.state.topicStatus[control.dataset.learnStatus] = control.value;
        saveNotice("Aiheen tila tallennettu.");
        control.parentElement.dataset.level = control.value;
        root.querySelector("[data-course-progress]").innerHTML = courseProgress(course);
      }
    });
  };
})();
