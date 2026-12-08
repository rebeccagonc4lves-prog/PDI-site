(() => {
  "use strict";

  const LEGACY_DEFAULT_OBJECTIVES = [
    "Objetivo principal: aproveitar o máximo do meu estágio",
    "Objetivo principal: aproveitar ao máximo do meu estágio"
  ];
  const DEFAULT_GOAL_COUNT = 5;
  const DEFAULT_IMPROVEMENT_COUNT = 3;
  const DEMAND_STATUSES = [
    { id: "todo", label: "A fazer" },
    { id: "in_progress", label: "Em andamento" },
    { id: "done", label: "Concluído" }
  ];
  const DEMAND_PRIORITIES = {
    high: { label: "Alta", order: 0 },
    medium: { label: "Média", order: 1 },
    low: { label: "Baixa", order: 2 }
  };
  const DEFAULT_CLOSEOUT_CHECKS = [
    { id: "update-checklist", label: "Atualizar os checks e o andamento das demandas" },
    { id: "record-oncall", label: "Registrar os atendimentos feitos no On-call" },
    { id: "write-daily-note", label: "Salvar os extras e próximos passos na nota diária" },
    { id: "review-priorities", label: "Revisar prioridades e prazos que continuam abertos" },
    { id: "confirm-backlog", label: "Conferir se as demandas concluídas foram para o backlog" }
  ];
  const BUCKET_NAME = "pdi-memories";
  const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
  const IMAGE_EXTENSIONS = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/avif": "avif"
  };
  const FRAME_CANVAS = { width: 1366, height: 768 };
  const PHOTO_FRAMES = [
    { x: 242, y: 84, width: 108, height: 120 },
    { x: 230, y: 236, width: 106, height: 120 },
    { x: 103, y: 149, width: 109, height: 122 },
    { x: 89, y: 296, width: 106, height: 119 }
  ];

  const elements = {
    loginScreen: document.getElementById("login-screen"),
    loginForm: document.getElementById("login-form"),
    loginEmail: document.getElementById("login-email"),
    loginPassword: document.getElementById("login-password"),
    togglePassword: document.getElementById("toggle-password"),
    loginSubmit: document.getElementById("login-submit"),
    loginStatus: document.getElementById("login-status"),
    pdiContent: document.getElementById("pdi-content"),
    intro: document.getElementById("intro"),
    dashboard: document.getElementById("dashboard"),
    goalDetails: document.getElementById("goal-details"),
    improvements: document.getElementById("improvements"),
    demandsScreen: document.getElementById("demands-screen"),
    dashboardArt: document.getElementById("dashboard-art"),
    recordTrigger: document.getElementById("record-trigger"),
    homeOpenDemands: document.getElementById("home-open-demands"),
    demandsBackHome: document.getElementById("demands-back-home"),
    demandNew: document.getElementById("demand-new"),
    demandEditor: document.getElementById("demand-editor"),
    demandForm: document.getElementById("demand-form"),
    demandFormHeading: document.getElementById("demand-form-heading"),
    demandTitle: document.getElementById("demand-title"),
    demandRequester: document.getElementById("demand-requester"),
    demandCategory: document.getElementById("demand-category"),
    demandDeadline: document.getElementById("demand-deadline"),
    demandPriority: document.getElementById("demand-priority"),
    demandDescription: document.getElementById("demand-description"),
    demandChecklist: document.getElementById("demand-checklist"),
    demandCancel: document.getElementById("demand-cancel"),
    demandsStatus: document.getElementById("demands-status"),
    demandsCount: document.getElementById("demands-count"),
    demandsBoard: document.getElementById("demands-board"),
    organizerTabs: [...document.querySelectorAll("[data-organizer-tab]")],
    organizerPanels: [...document.querySelectorAll("[data-organizer-panel]")],
    calendarWeekLabel: document.getElementById("calendar-week-label"),
    calendarWeekGrid: document.getElementById("calendar-week-grid"),
    calendarEmpty: document.getElementById("calendar-empty"),
    calendarEventNew: document.getElementById("calendar-event-new"),
    calendarEventEditor: document.getElementById("calendar-event-editor"),
    calendarEventForm: document.getElementById("calendar-event-form"),
    calendarEventFormHeading: document.getElementById("calendar-event-form-heading"),
    calendarEventTitle: document.getElementById("calendar-event-title"),
    calendarEventDate: document.getElementById("calendar-event-date"),
    calendarEventStart: document.getElementById("calendar-event-start"),
    calendarEventEnd: document.getElementById("calendar-event-end"),
    calendarEventParticipants: document.getElementById("calendar-event-participants"),
    calendarEventLocation: document.getElementById("calendar-event-location"),
    calendarEventNotes: document.getElementById("calendar-event-notes"),
    calendarEventCancel: document.getElementById("calendar-event-cancel"),
    calendarPreviousWeek: document.getElementById("calendar-previous-week"),
    calendarCurrentWeek: document.getElementById("calendar-current-week"),
    calendarNextWeek: document.getElementById("calendar-next-week"),
    backlogCount: document.getElementById("backlog-count"),
    backlogList: document.getElementById("backlog-list"),
    backlogEmpty: document.getElementById("backlog-empty"),
    onCallForm: document.getElementById("oncall-form"),
    onCallConsumer: document.getElementById("oncall-consumer"),
    onCallService: document.getElementById("oncall-service"),
    onCallOutcome: document.getElementById("oncall-outcome"),
    onCallNextStep: document.getElementById("oncall-next-step"),
    onCallList: document.getElementById("oncall-list"),
    onCallEmpty: document.getElementById("oncall-empty"),
    dailyNoteForm: document.getElementById("daily-note-form"),
    dailyNoteDate: document.getElementById("daily-note-date"),
    dailyNoteText: document.getElementById("daily-note-text"),
    dailyNoteStatus: document.getElementById("daily-note-status"),
    dailyNoteHistory: document.getElementById("daily-note-history"),
    dailyNoteHistoryEmpty: document.getElementById("daily-note-history-empty"),
    closeoutChecklist: document.getElementById("closeout-checklist"),
    closeoutProgress: document.getElementById("closeout-progress"),
    photoStripDrag: document.getElementById("photo-strip-drag"),
    backHome: document.getElementById("back-home"),
    openGoalDetails: document.getElementById("open-goal-details"),
    backDashboardFromDetails: document.getElementById("back-dashboard-from-details"),
    openImprovements: document.getElementById("open-improvements"),
    backGoalDetails: document.getElementById("back-goal-details"),
    goalDetailsList: document.getElementById("goal-details-list"),
    goalDetailsEmpty: document.getElementById("goal-details-empty"),
    goalDetailsForm: document.getElementById("goal-details-form"),
    goalDetailsTitle: document.getElementById("goal-details-title"),
    goalDetailFields: [...document.querySelectorAll("[data-goal-detail-field]")],
    improvementsList: document.getElementById("improvements-list"),
    addImprovement: document.getElementById("add-improvement"),
    downloadPdiPdf: document.getElementById("download-pdi-pdf"),
    pdiExportStatus: document.getElementById("pdi-export-status"),
    signOut: document.getElementById("sign-out"),
    objectiveDisplay: document.getElementById("objective-display"),
    goalList: document.getElementById("goal-list"),
    addGoal: document.getElementById("goal-add"),
    dashboardStatus: document.getElementById("dashboard-status"),
    photoGrid: document.getElementById("photo-grid"),
    photoInput: document.getElementById("photo-input"),
    homeCounterTrigger: document.getElementById("home-counter-trigger"),
    homeContractDate: document.getElementById("home-contract-date"),
    homeCountdownDigits: document.getElementById("home-countdown-digits"),
    homeGoalProgressCount: document.getElementById("home-goal-progress-count"),
    homeGoalProgressLabel: document.getElementById("home-goal-progress-label"),
    homeGoalProgressBar: document.getElementById("home-goal-progress-bar"),
    homeGoalProgressFill: document.getElementById("home-goal-progress-fill"),
    homeGoalProgressNote: document.getElementById("home-goal-progress-note")
  };
  const screenFlow = [
    { name: "intro", element: elements.intro },
    { name: "dashboard", element: elements.dashboard },
    { name: "goal-details", element: elements.goalDetails },
    { name: "improvements", element: elements.improvements }
  ];

  let supabaseClient = null;
  let signedInUser = null;
  let memories = [];
  let goals = [];
  let demands = [];
  let onCalls = [];
  let dailyNotes = [];
  let closeoutChecks = [];
  let calendarEvents = [];
  let editingDemandId = null;
  let editingCalendarEventId = null;
  let activeOrganizerTab = "demands";
  let calendarWeekStart = null;
  let selectedGoalIndex = null;
  let pendingSettingsSave = Promise.resolve();
  let settingsSaveTimer = null;
  let photoStripOffsetVh = 0;
  let photoStripPointerId = null;
  let photoStripDragStartY = 0;
  let photoStripDragStartOffsetVh = 0;
  function setMessage(element, message, kind) {
    element.textContent = message;
    if (kind) {
      element.dataset.kind = kind;
    } else {
      delete element.dataset.kind;
    }
  }

  function messageForError(error) {
    if (error && typeof error.message === "string" && error.message) {
      return error.message;
    }
    return "Ocorreu um erro inesperado. Tente novamente.";
  }

  function createDefaultGoals() {
    return Array.from({ length: DEFAULT_GOAL_COUNT }, () => ({
      title: "",
      completed: false,
      obstacle: "",
      actionPlan: "",
      measure: "",
      deadline: ""
    }));
  }

  function parseGoals(value) {
    if (value === null || typeof value === "undefined") {
      return createDefaultGoals();
    }

    if (
      !Array.isArray(value) ||
      value.some((goal) =>
        !goal ||
        typeof goal.title !== "string" ||
        typeof goal.completed !== "boolean" ||
        ["obstacle", "actionPlan", "measure", "deadline"].some(
          (field) => typeof goal[field] !== "undefined" && typeof goal[field] !== "string"
        )
      )
    ) {
      throw new Error("As metas salvas estão em formato inválido. Verifique os dados de metas no Supabase.");
    }

    return value.map((goal) => ({
      title: goal.title,
      completed: goal.completed,
      obstacle: goal.obstacle || "",
      actionPlan: goal.actionPlan || "",
      measure: goal.measure || "",
      deadline: goal.deadline || ""
    }));
  }

  function parseImprovements(value) {
    if (value === null || typeof value === "undefined") {
      return [];
    }

    if (
      !Array.isArray(value) ||
      value.some((improvement) =>
        !improvement ||
        typeof improvement !== "object" ||
        Array.isArray(improvement) ||
        ["what", "how", "when"].some((field) => typeof improvement[field] !== "string")
      )
    ) {
      throw new Error("As melhorias salvas estão em formato inválido. Verifique os dados de melhorias no Supabase.");
    }

    return value.map((improvement) => ({
      what: improvement.what,
      how: improvement.how,
      when: improvement.when
    }));
  }

  function parseDemands(value) {
    if (value === null || typeof value === "undefined") {
      return [];
    }

    if (
      !Array.isArray(value) ||
      value.some((demand) =>
        !demand ||
        typeof demand.id !== "string" ||
        typeof demand.title !== "string" ||
        !demand.title.trim() ||
        typeof demand.description !== "string" ||
        !DEMAND_STATUSES.some((status) => status.id === demand.status) ||
        !Object.prototype.hasOwnProperty.call(DEMAND_PRIORITIES, demand.priority) ||
        ["requester", "category", "deadline", "createdAt", "completedAt"].some(
          (field) => typeof demand[field] !== "undefined" && typeof demand[field] !== "string"
        ) ||
        (typeof demand.checklist !== "undefined" && !Array.isArray(demand.checklist)) ||
        (Array.isArray(demand.checklist) && demand.checklist.some((item) =>
          !item ||
          typeof item.id !== "string" ||
          typeof item.text !== "string" ||
          !item.text.trim() ||
          typeof item.done !== "boolean"
        ))
      )
    ) {
      throw new Error("As demandas salvas estão em formato inválido. Verifique os dados no Supabase.");
    }

    return value.map((demand) => ({
      id: demand.id,
      title: demand.title,
      description: demand.description,
      requester: demand.requester || "",
      category: demand.category || "",
      deadline: demand.deadline || "",
      priority: demand.priority,
      status: demand.status,
      createdAt: demand.createdAt || "",
      completedAt: demand.completedAt || "",
      checklist: Array.isArray(demand.checklist) && demand.checklist.length
        ? demand.checklist.map((item) => ({
          id: item.id,
          text: item.text,
          done: item.done
        }))
        : [{
          id: createRecordId("step"),
          text: "Concluir demanda",
          done: demand.status === "done"
        }]
    }));
  }

  function parseOnCalls(value) {
    if (value === null || typeof value === "undefined") {
      return [];
    }

    if (
      !Array.isArray(value) ||
      value.some((entry) =>
        !entry ||
        typeof entry.id !== "string" ||
        typeof entry.consumer !== "string" ||
        typeof entry.service !== "string" ||
        ["outcome", "nextStep", "createdAt"].some(
          (field) => typeof entry[field] !== "undefined" && typeof entry[field] !== "string"
        )
      )
    ) {
      throw new Error("Os registros On-call estão em formato inválido. Verifique os dados no Supabase.");
    }

    return value.map((entry) => ({
      id: entry.id,
      consumer: entry.consumer,
      service: entry.service,
      outcome: entry.outcome || "",
      nextStep: entry.nextStep || "",
      createdAt: entry.createdAt || ""
    }));
  }

  function parseDailyNotes(value) {
    if (value === null || typeof value === "undefined") {
      return [];
    }

    if (
      !Array.isArray(value) ||
      value.some((note) =>
        !note ||
        typeof note.date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(note.date) ||
        typeof note.text !== "string" ||
        typeof note.updatedAt !== "string"
      )
    ) {
      throw new Error("As notas diárias estão em formato inválido. Verifique os dados no Supabase.");
    }

    return value.map((note) => ({
      date: note.date,
      text: note.text,
      updatedAt: note.updatedAt
    }));
  }

  function parseCalendarEvents(value) {
    if (value === null || typeof value === "undefined") {
      return [];
    }

    if (
      !Array.isArray(value) ||
      value.some((entry) =>
        !entry ||
        typeof entry.id !== "string" ||
        typeof entry.title !== "string" ||
        !entry.title.trim() ||
        !isValidLocalDate(entry.date) ||
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(entry.startTime) ||
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(entry.endTime) ||
        entry.endTime <= entry.startTime ||
        ["participants", "location", "notes", "createdAt"].some(
          (field) => typeof entry[field] !== "undefined" && typeof entry[field] !== "string"
        )
      )
    ) {
      throw new Error("Os compromissos da agenda estão em formato inválido. Verifique os dados no Supabase.");
    }

    return value.map((entry) => ({
      id: entry.id,
      title: entry.title,
      date: entry.date,
      startTime: entry.startTime,
      endTime: entry.endTime,
      participants: entry.participants || "",
      location: entry.location || "",
      notes: entry.notes || "",
      createdAt: entry.createdAt || ""
    }));
  }

  function createDefaultCloseoutChecks() {
    return DEFAULT_CLOSEOUT_CHECKS.map((check) => ({ id: check.id, done: false }));
  }

  function parseCloseoutChecks(value) {
    if (value === null || typeof value === "undefined") {
      return createDefaultCloseoutChecks();
    }

    if (
      !Array.isArray(value) ||
      value.some((check) =>
        !check ||
        typeof check.id !== "string" ||
        typeof check.done !== "boolean"
      )
    ) {
      throw new Error("A lista de encerramento está em formato inválido. Verifique os dados no Supabase.");
    }

    return DEFAULT_CLOSEOUT_CHECKS.map((defaultCheck) => {
      const savedCheck = value.find((check) => check.id === defaultCheck.id);
      return { id: defaultCheck.id, done: savedCheck ? savedCheck.done : false };
    });
  }

  function createRecordId(prefix) {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return `${prefix}-${window.crypto.randomUUID()}`;
    }

    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }

  function currentLocalDate() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}`;
  }

  function selectGoalDetails(index) {
    selectedGoalIndex = index;
    const goal = goals[index];
    if (!goal) {
      elements.goalDetailsForm.hidden = true;
      elements.goalDetailsTitle.textContent = "";
      return;
    }

    elements.goalDetailsList.querySelectorAll(".goal-details-choice").forEach((choice) => {
      choice.setAttribute("aria-pressed", String(Number(choice.dataset.goalIndex) === index));
    });
    elements.goalDetailsTitle.textContent = goal.title.trim() || `Meta ${index + 1}`;
    elements.goalDetailFields.forEach((field) => {
      field.value = goal[field.dataset.goalDetailField];
    });
    elements.goalDetailsForm.hidden = false;
  }

  function renderGoalDetails() {
    elements.goalDetailsList.replaceChildren();
    elements.goalDetailsEmpty.hidden = goals.length > 0;

    if (selectedGoalIndex === null || selectedGoalIndex >= goals.length) {
      selectedGoalIndex = goals.length ? 0 : null;
    }

    goals.forEach((goal, index) => {
      const choice = document.createElement("button");
      choice.type = "button";
      choice.className = "goal-details-choice";
      choice.dataset.goalIndex = String(index);
      choice.textContent = goal.title.trim() || `Meta ${index + 1}`;
      choice.setAttribute("aria-pressed", "false");
      choice.addEventListener("click", () => selectGoalDetails(index));
      elements.goalDetailsList.append(choice);
    });

    if (selectedGoalIndex === null) {
      elements.goalDetailsForm.hidden = true;
      elements.goalDetailsTitle.textContent = "";
      return;
    }

    selectGoalDetails(selectedGoalIndex);
  }

  function renderHomeGoalProgress() {
    const namedGoals = goals.filter((goal) => goal.title.trim());
    const completedCount = namedGoals.filter((goal) => goal.completed).length;
    const totalCount = namedGoals.length;
    const percentage = totalCount ? Math.round((completedCount / totalCount) * 100) : 0;

    elements.homeGoalProgressCount.textContent = `${completedCount}/${totalCount}`;
    elements.homeGoalProgressLabel.textContent = totalCount ? "metas concluídas" : "metas definidas";
    elements.homeGoalProgressFill.style.width = `${percentage}%`;
    elements.homeGoalProgressBar.setAttribute("aria-valuenow", String(percentage));
    elements.homeGoalProgressBar.setAttribute(
      "aria-valuetext",
      totalCount
        ? `${completedCount} de ${totalCount} metas concluídas`
        : "Sem metas definidas"
    );
    elements.homeGoalProgressNote.textContent = totalCount
      ? completedCount === totalCount
        ? "Todas as metas concluídas!"
        : "Continue avançando."
      : "Adicione metas ao PDI para iniciar.";
  }

  function formatDemandDeadline(value) {
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }).format(date);
  }

  function createDemandCard(demand) {
    const card = document.createElement("article");
    card.className = `demand-card demand-card--${demand.priority}`;

    const top = document.createElement("div");
    top.className = "demand-card-top";

    const priority = document.createElement("span");
    priority.className = `demand-priority demand-priority--${demand.priority}`;
    priority.textContent = DEMAND_PRIORITIES[demand.priority].label;

    const actions = document.createElement("div");
    actions.className = "demand-card-actions";

    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = "Editar";
    edit.setAttribute("aria-label", `Editar demanda: ${demand.title}`);
    edit.addEventListener("click", () => openDemandEditor(demand.id));

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Excluir";
    remove.setAttribute("aria-label", `Excluir demanda: ${demand.title}`);
    remove.addEventListener("click", () => {
      if (!window.confirm(`Excluir a demanda “${demand.title}”?`)) {
        return;
      }

      demands = demands.filter((item) => item.id !== demand.id);
      renderDemands();
      setMessage(elements.demandsStatus, "Demanda excluída.", "success");
      queueSettingsSave();
    });

    actions.append(edit, remove);
    top.append(priority, actions);

    const title = document.createElement("h3");
    title.className = "demand-card-title";
    title.textContent = demand.title;

    const cardContent = [top, title];
    if (demand.description) {
      const description = document.createElement("p");
      description.className = "demand-card-description";
      description.textContent = demand.description;
      cardContent.push(description);
    }

    const meta = document.createElement("div");
    meta.className = "demand-card-meta";
    [
      demand.requester ? `Solicitante: ${demand.requester}` : "",
      demand.category ? `Categoria: ${demand.category}` : "",
      demand.deadline ? `Prazo: ${formatDemandDeadline(demand.deadline)}` : ""
    ].filter(Boolean).forEach((value) => {
      const item = document.createElement("span");
      item.textContent = value;
      meta.append(item);
    });
    cardContent.push(meta);

    const completedSteps = demand.checklist.filter((item) => item.done).length;
    const progress = Math.round((completedSteps / demand.checklist.length) * 100);
    const progressRow = document.createElement("div");
    progressRow.className = "demand-progress";

    const progressTrack = document.createElement("div");
    progressTrack.className = "demand-progress-track";
    progressTrack.setAttribute("role", "progressbar");
    progressTrack.setAttribute("aria-label", `Andamento de ${demand.title}`);
    progressTrack.setAttribute("aria-valuemin", "0");
    progressTrack.setAttribute("aria-valuemax", "100");
    progressTrack.setAttribute("aria-valuenow", String(progress));

    const progressFill = document.createElement("span");
    progressFill.className = "demand-progress-fill";
    progressFill.style.width = `${progress}%`;
    progressTrack.append(progressFill);

    const progressLabel = document.createElement("span");
    progressLabel.textContent = `${completedSteps}/${demand.checklist.length} checks`;
    progressRow.append(progressTrack, progressLabel);
    cardContent.push(progressRow);

    const checklist = document.createElement("ul");
    checklist.className = "demand-checklist-list";
    demand.checklist.forEach((step) => {
      const item = document.createElement("li");
      const label = document.createElement("label");
      label.className = "demand-checklist-item";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = step.done;
      label.classList.toggle("is-checked", checkbox.checked);
      checkbox.setAttribute("aria-label", `${step.done ? "Desmarcar" : "Concluir"} etapa: ${step.text}`);
      checkbox.addEventListener("change", () => {
        label.classList.toggle("is-checked", checkbox.checked);
        const currentDemand = demands.find((entry) => entry.id === demand.id);
        const currentStep = currentDemand && currentDemand.checklist.find((entry) => entry.id === step.id);
        if (!currentDemand || !currentStep) {
          return;
        }

        currentStep.done = checkbox.checked;
        const hasCompletedStep = currentDemand.checklist.some((entry) => entry.done);
        const allStepsComplete = currentDemand.checklist.every((entry) => entry.done);
        if (allStepsComplete) {
          currentDemand.status = "done";
          currentDemand.completedAt = currentDemand.completedAt || new Date().toISOString();
          setMessage(elements.demandsStatus, "Demanda concluída e movida para o Backlog.", "success");
        } else if (currentDemand.status === "done") {
          currentDemand.status = hasCompletedStep ? "in_progress" : "todo";
          currentDemand.completedAt = "";
          setMessage(elements.demandsStatus, "Demanda reaberta e voltou para as demandas ativas.", "success");
        } else {
          if (hasCompletedStep && currentDemand.status === "todo") {
            currentDemand.status = "in_progress";
          }
          setMessage(elements.demandsStatus, "Andamento da demanda atualizado.", "success");
        }

        renderDemands();
        queueSettingsSave();
      });

      const stepText = document.createElement("span");
      stepText.textContent = step.text;
      label.append(checkbox, stepText);
      item.append(label);
      checklist.append(item);
    });
    cardContent.push(checklist);

    if (demand.status === "done") {
      const archivedStatus = document.createElement("p");
      archivedStatus.className = "demand-status-complete";
      archivedStatus.textContent = demand.completedAt
        ? `Concluída em ${formatDemandDeadline(demand.completedAt.slice(0, 10))}`
        : "Concluída • Backlog";
      cardContent.push(archivedStatus);
    } else {
      const statusLabel = document.createElement("label");
      statusLabel.className = "demand-status-control";
      statusLabel.append("Etapa");

      const statusSelect = document.createElement("select");
      statusSelect.setAttribute("aria-label", `Etapa da demanda: ${demand.title}`);
      DEMAND_STATUSES.filter((status) => status.id !== "done").forEach((status) => {
        const option = document.createElement("option");
        option.value = status.id;
        option.textContent = status.label;
        statusSelect.append(option);
      });
      statusSelect.value = demand.status;
      statusSelect.addEventListener("change", () => {
        const currentDemand = demands.find((item) => item.id === demand.id);
        if (!currentDemand) {
          return;
        }

        currentDemand.status = statusSelect.value;
        renderDemands();
        setMessage(elements.demandsStatus, "Etapa da demanda atualizada.", "success");
        queueSettingsSave();
      });
      statusLabel.append(statusSelect);
      cardContent.push(statusLabel);
    }

    card.append(...cardContent);
    return card;
  }

  function renderBacklog() {
    const completedDemands = demands
      .filter((demand) => demand.status === "done")
      .sort((left, right) =>
        DEMAND_PRIORITIES[left.priority].order - DEMAND_PRIORITIES[right.priority].order
      );

    elements.backlogCount.textContent = String(completedDemands.length);
    elements.backlogEmpty.hidden = completedDemands.length > 0;
    elements.backlogList.replaceChildren(...completedDemands.map(createDemandCard));
  }

  function renderDemands() {
    const activeDemands = demands.filter((demand) => demand.status !== "done");
    elements.demandsCount.textContent = activeDemands.length === 1
      ? "1 demanda aberta"
      : `${activeDemands.length} demandas abertas`;

    DEMAND_STATUSES.filter((status) => status.id !== "done").forEach((status) => {
      const column = elements.demandsBoard.querySelector(`[data-demand-column="${status.id}"]`);
      const cardList = column.querySelector(".demand-column-list");
      const items = activeDemands
        .filter((demand) => demand.status === status.id)
        .sort((left, right) =>
          DEMAND_PRIORITIES[left.priority].order - DEMAND_PRIORITIES[right.priority].order
        );

      column.querySelector("[data-demand-count]").textContent = String(items.length);
      column.querySelector(".demand-column-empty").hidden = items.length > 0;
      cardList.replaceChildren(...items.map(createDemandCard));
    });

    renderBacklog();
  }

  function formatLocalDate(value) {
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime())
      ? value
      : new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric"
      }).format(date);
  }

  function formatDateTime(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? ""
      : new Intl.DateTimeFormat("pt-BR", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(date);
  }

  function isValidLocalDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }

    const date = new Date(`${value}T00:00:00`);
    const [year, month, day] = value.split("-").map(Number);
    return !Number.isNaN(date.getTime()) &&
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day;
  }

  function localDateString(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function startOfCalendarWeek(date) {
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    start.setDate(start.getDate() - (start.getDay() + 6) % 7);
    return start;
  }

  function formatCalendarWeek(start) {
    const end = new Date(start);
    end.setDate(end.getDate() + 6);
    const formatDate = (date) => new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "short"
    }).format(date);
    return `${formatDate(start)} – ${formatDate(end)} ${end.getFullYear()}`;
  }

  function createCalendarEventCard(entry) {
    const card = document.createElement("article");
    card.className = "calendar-event-card";

    const time = document.createElement("time");
    time.className = "calendar-event-time";
    time.textContent = `${entry.startTime} – ${entry.endTime}`;
    card.append(time);

    const title = document.createElement("h4");
    title.textContent = entry.title;
    card.append(title);

    [
      ["Participantes", entry.participants],
      ["Local/link", entry.location],
      ["Observações", entry.notes]
    ].filter(([, text]) => text).forEach(([label, text]) => {
      const detail = document.createElement("p");
      if (label === "Local/link" && /^https?:\/\/\S+$/i.test(text)) {
        detail.append(`${label}: `);
        const link = document.createElement("a");
        link.href = text;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = text;
        detail.append(link);
      } else {
        detail.textContent = `${label}: ${text}`;
      }
      card.append(detail);
    });

    const actions = document.createElement("div");
    actions.className = "calendar-event-actions";
    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = "Editar";
    edit.setAttribute("aria-label", `Editar compromisso: ${entry.title}`);
    edit.addEventListener("click", () => openCalendarEventEditor(entry.id));

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Excluir";
    remove.setAttribute("aria-label", `Excluir compromisso: ${entry.title}`);
    remove.addEventListener("click", () => {
      if (!window.confirm(`Excluir o compromisso “${entry.title}”?`)) {
        return;
      }
      calendarEvents = calendarEvents.filter((item) => item.id !== entry.id);
      renderCalendarWeek();
      setMessage(elements.demandsStatus, "Compromisso excluído.", "success");
      queueSettingsSave();
    });
    actions.append(edit, remove);
    card.append(actions);
    return card;
  }

  function renderCalendarWeek() {
    if (!calendarWeekStart) {
      calendarWeekStart = startOfCalendarWeek(new Date());
    }

    elements.calendarWeekLabel.textContent = formatCalendarWeek(calendarWeekStart);
    const dates = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(calendarWeekStart);
      date.setDate(date.getDate() + index);
      return date;
    });
    const visibleDates = new Set(dates.map(localDateString));
    const weekEvents = calendarEvents.filter((entry) => visibleDates.has(entry.date));
    elements.calendarEmpty.hidden = weekEvents.length > 0;

    elements.calendarWeekGrid.replaceChildren(...dates.map((date) => {
      const dateValue = localDateString(date);
      const day = document.createElement("article");
      day.className = "calendar-day";
      if (dateValue === currentLocalDate()) {
        day.classList.add("is-today");
      }

      const header = document.createElement("header");
      const dayName = document.createElement("span");
      dayName.className = "calendar-day-name";
      dayName.textContent = new Intl.DateTimeFormat("pt-BR", { weekday: "short" })
        .format(date)
        .replace(".", "");
      const dayNumber = document.createElement("span");
      dayNumber.className = "calendar-day-number";
      dayNumber.textContent = String(date.getDate());
      const addEvent = document.createElement("button");
      addEvent.type = "button";
      addEvent.className = "calendar-day-add";
      addEvent.textContent = "+";
      addEvent.setAttribute("aria-label", `Adicionar compromisso em ${formatLocalDate(dateValue)}`);
      addEvent.addEventListener("click", () => openCalendarEventEditor(null, dateValue));
      header.append(dayName, dayNumber, addEvent);
      day.append(header);

      const dayEvents = weekEvents
        .filter((entry) => entry.date === dateValue)
        .sort((left, right) => left.startTime.localeCompare(right.startTime));
      if (!dayEvents.length) {
        const empty = document.createElement("p");
        empty.className = "calendar-day-empty";
        empty.textContent = "Sem compromissos";
        day.append(empty);
      } else {
        day.append(...dayEvents.map(createCalendarEventCard));
      }
      return day;
    }));
  }

  function renderOnCalls() {
    const entries = [...onCalls].sort((left, right) =>
      right.createdAt.localeCompare(left.createdAt)
    );
    elements.onCallEmpty.hidden = entries.length > 0;
    elements.onCallList.replaceChildren(...entries.map((entry) => {
      const card = document.createElement("article");
      card.className = "oncall-log-card";

      const header = document.createElement("header");
      const heading = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = entry.consumer;
      heading.append(title);
      if (entry.createdAt) {
        const time = document.createElement("time");
        time.dateTime = entry.createdAt;
        time.textContent = formatDateTime(entry.createdAt);
        heading.append(time);
      }

      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Excluir";
      remove.setAttribute("aria-label", `Excluir atendimento de ${entry.consumer}`);
      remove.addEventListener("click", () => {
        if (!window.confirm(`Excluir o registro de atendimento de ${entry.consumer}?`)) {
          return;
        }
        onCalls = onCalls.filter((item) => item.id !== entry.id);
        renderOnCalls();
        setMessage(elements.demandsStatus, "Registro On-call excluído.", "success");
        queueSettingsSave();
      });
      header.append(heading, remove);
      card.append(header);

      [
        ["Atendimento", entry.service],
        ["Resultado", entry.outcome],
        ["Próximo passo", entry.nextStep]
      ].filter(([, text]) => text).forEach(([label, text]) => {
        const detail = document.createElement("p");
        detail.textContent = `${label}: ${text}`;
        card.append(detail);
      });

      return card;
    }));
  }

  function renderDailyNoteForDate() {
    if (!elements.dailyNoteDate.value) {
      elements.dailyNoteDate.value = currentLocalDate();
    }
    const note = dailyNotes.find((entry) => entry.date === elements.dailyNoteDate.value);
    elements.dailyNoteText.value = note ? note.text : "";
  }

  function renderDailyNoteHistory() {
    const notes = [...dailyNotes].sort((left, right) => right.date.localeCompare(left.date));
    elements.dailyNoteHistoryEmpty.hidden = notes.length > 0;
    elements.dailyNoteHistory.replaceChildren(...notes.map((note) => {
      const card = document.createElement("article");
      card.className = "daily-note-history-card";

      const heading = document.createElement("header");
      const title = document.createElement("h3");
      title.textContent = formatLocalDate(note.date);
      heading.append(title);
      if (note.updatedAt) {
        const time = document.createElement("time");
        time.dateTime = note.updatedAt;
        time.textContent = `Atualizada ${formatDateTime(note.updatedAt)}`;
        heading.append(time);
      }
      card.append(heading);

      const text = document.createElement("p");
      text.textContent = note.text;
      card.append(text);

      const open = document.createElement("button");
      open.type = "button";
      open.textContent = "Abrir nota";
      open.addEventListener("click", () => {
        elements.dailyNoteDate.value = note.date;
        elements.dailyNoteText.value = note.text;
        elements.dailyNoteText.focus();
        elements.dailyNoteForm.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
      card.append(open);
      return card;
    }));
  }

  function updateCloseoutProgress() {
    const completedCount = closeoutChecks.filter((check) => check.done).length;
    elements.closeoutProgress.textContent = `${completedCount} de ${DEFAULT_CLOSEOUT_CHECKS.length} itens concluídos`;
  }

  function renderCloseoutChecklist() {
    elements.closeoutChecklist.replaceChildren(...DEFAULT_CLOSEOUT_CHECKS.map((check) => {
      const item = document.createElement("li");
      const label = document.createElement("label");
      label.className = "closeout-check";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      const savedCheck = closeoutChecks.find((entry) => entry.id === check.id);
      checkbox.checked = Boolean(savedCheck && savedCheck.done);
      label.classList.toggle("is-checked", checkbox.checked);
      checkbox.addEventListener("change", () => {
        const currentCheck = closeoutChecks.find((entry) => entry.id === check.id);
        if (currentCheck) {
          currentCheck.done = checkbox.checked;
        } else {
          closeoutChecks.push({ id: check.id, done: checkbox.checked });
        }
        label.classList.toggle("is-checked", checkbox.checked);
        updateCloseoutProgress();
        queueSettingsSave();
      });

      const text = document.createElement("span");
      text.textContent = check.label;
      label.append(checkbox, text);
      item.append(label);
      return item;
    }));
    updateCloseoutProgress();
  }

  function renderOrganizerData() {
    renderDemands();
    renderCalendarWeek();
    renderOnCalls();
    renderDailyNoteHistory();
    renderCloseoutChecklist();
  }

  function selectOrganizerTab(tabName, focusTab) {
    activeOrganizerTab = tabName;
    elements.organizerTabs.forEach((tab) => {
      const selected = tab.dataset.organizerTab === tabName;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focusTab) {
        tab.focus();
      }
    });
    elements.organizerPanels.forEach((panel) => {
      panel.hidden = panel.dataset.organizerPanel !== tabName;
    });
  }

  function saveOnCall(event) {
    event.preventDefault();
    const entry = {
      id: createRecordId("oncall"),
      consumer: elements.onCallConsumer.value.trim(),
      service: elements.onCallService.value.trim(),
      outcome: elements.onCallOutcome.value.trim(),
      nextStep: elements.onCallNextStep.value.trim(),
      createdAt: new Date().toISOString()
    };

    if (!entry.consumer || !entry.service) {
      setMessage(elements.demandsStatus, "Informe o consumidor e o atendimento realizado.", "error");
      return;
    }

    onCalls.push(entry);
    elements.onCallForm.reset();
    renderOnCalls();
    setMessage(elements.demandsStatus, "Atendimento On-call salvo.", "success");
    queueSettingsSave();
  }

  function saveDailyNote(event) {
    event.preventDefault();
    const date = elements.dailyNoteDate.value;
    const text = elements.dailyNoteText.value.trim();
    if (!date || !text) {
      setMessage(elements.dailyNoteStatus, "Informe uma data e escreva a nota do dia.", "error");
      return;
    }

    const existingIndex = dailyNotes.findIndex((note) => note.date === date);
    const note = { date, text, updatedAt: new Date().toISOString() };
    if (existingIndex >= 0) {
      dailyNotes.splice(existingIndex, 1, note);
    } else {
      dailyNotes.push(note);
    }

    renderDailyNoteHistory();
    setMessage(elements.dailyNoteStatus, "Nota diária salva.", "success");
    queueSettingsSave();
  }

  function resetCalendarEventEditor() {
    elements.calendarEventForm.reset();
    elements.calendarEventFormHeading.textContent = "Novo compromisso";
    elements.calendarEventEditor.hidden = true;
    editingCalendarEventId = null;
  }

  function openCalendarEventEditor(eventId, dateValue) {
    const entry = eventId
      ? calendarEvents.find((item) => item.id === eventId)
      : null;
    if (eventId && !entry) {
      return;
    }

    if (!elements.calendarEventEditor.hidden && editingCalendarEventId !== eventId) {
      if (!window.confirm("Descartar as alterações não salvas?")) {
        return;
      }
    }

    resetCalendarEventEditor();
    if (entry) {
      editingCalendarEventId = entry.id;
      elements.calendarEventTitle.value = entry.title;
      elements.calendarEventDate.value = entry.date;
      elements.calendarEventStart.value = entry.startTime;
      elements.calendarEventEnd.value = entry.endTime;
      elements.calendarEventParticipants.value = entry.participants;
      elements.calendarEventLocation.value = entry.location;
      elements.calendarEventNotes.value = entry.notes;
      elements.calendarEventFormHeading.textContent = "Editar compromisso";
    } else {
      elements.calendarEventDate.value = dateValue || currentLocalDate();
      elements.calendarEventStart.value = "09:00";
      elements.calendarEventEnd.value = "09:30";
    }

    elements.calendarEventEditor.hidden = false;
    elements.calendarEventTitle.focus();
  }

  function saveCalendarEvent(event) {
    event.preventDefault();
    const title = elements.calendarEventTitle.value.trim();
    const date = elements.calendarEventDate.value;
    const startTime = elements.calendarEventStart.value;
    const endTime = elements.calendarEventEnd.value;
    if (!title || !isValidLocalDate(date) || !startTime || !endTime || endTime <= startTime) {
      setMessage(
        elements.demandsStatus,
        "Informe título, data e horários válidos. O horário de fim deve ser depois do início.",
        "error"
      );
      return;
    }

    const existingIndex = calendarEvents.findIndex((entry) => entry.id === editingCalendarEventId);
    const existing = existingIndex >= 0 ? calendarEvents[existingIndex] : null;
    const entry = {
      id: existing ? existing.id : createRecordId("calendar"),
      title,
      date,
      startTime,
      endTime,
      participants: elements.calendarEventParticipants.value.trim(),
      location: elements.calendarEventLocation.value.trim(),
      notes: elements.calendarEventNotes.value.trim(),
      createdAt: existing ? existing.createdAt : new Date().toISOString()
    };

    if (existingIndex >= 0) {
      calendarEvents.splice(existingIndex, 1, entry);
    } else {
      calendarEvents.push(entry);
    }

    calendarWeekStart = startOfCalendarWeek(new Date(`${date}T00:00:00`));
    resetCalendarEventEditor();
    renderCalendarWeek();
    setMessage(elements.demandsStatus, "Compromisso salvo na agenda.", "success");
    queueSettingsSave();
  }

  function resetDemandEditor() {
    elements.demandForm.reset();
    elements.demandPriority.value = "medium";
    elements.demandFormHeading.textContent = "Nova demanda";
    elements.demandEditor.hidden = true;
    editingDemandId = null;
  }

  function openDemandEditor(demandId) {
    const demand = demandId ? demands.find((item) => item.id === demandId) : null;
    if (demandId && !demand) {
      return;
    }

    if (!elements.demandEditor.hidden && editingDemandId !== demandId) {
      if (!window.confirm("Descartar as alterações não salvas?")) {
        return;
      }
    }

    resetDemandEditor();
    if (demand) {
      editingDemandId = demand.id;
      elements.demandTitle.value = demand.title;
      elements.demandRequester.value = demand.requester;
      elements.demandCategory.value = demand.category;
      elements.demandDeadline.value = demand.deadline;
      elements.demandPriority.value = demand.priority;
      elements.demandDescription.value = demand.description;
      elements.demandChecklist.value = demand.checklist.map((item) => item.text).join("\n");
      elements.demandFormHeading.textContent = "Editar demanda";
    }

    elements.demandEditor.hidden = false;
    setMessage(elements.demandsStatus, "");
    elements.demandTitle.focus();
  }

  function saveDemand(event) {
    event.preventDefault();
    const title = elements.demandTitle.value.trim();
    if (!title) {
      setMessage(elements.demandsStatus, "Informe um título para a demanda.", "error");
      elements.demandTitle.focus();
      return;
    }

    const existingIndex = demands.findIndex((demand) => demand.id === editingDemandId);
    const existing = existingIndex >= 0 ? demands[existingIndex] : null;
    const checklistSteps = elements.demandChecklist.value
      .split(/\r?\n/)
      .map((step) => step.trim())
      .filter(Boolean);
    if (checklistSteps.length === 0) {
      setMessage(elements.demandsStatus, "Inclua pelo menos uma etapa no checklist.", "error");
      elements.demandChecklist.focus();
      return;
    }

    const checklist = checklistSteps.map((text, index) => {
      const previousStep = existing && existing.checklist[index];
      return {
        id: previousStep && previousStep.text === text ? previousStep.id : createRecordId("step"),
        text,
        done: Boolean(previousStep && previousStep.text === text && previousStep.done)
      };
    });
    const allStepsComplete = checklist.every((step) => step.done);
    const hasCompletedStep = checklist.some((step) => step.done);
    const demand = {
      id: existing ? existing.id : createRecordId("demand"),
      title,
      description: elements.demandDescription.value.trim(),
      requester: elements.demandRequester.value.trim(),
      category: elements.demandCategory.value.trim(),
      deadline: elements.demandDeadline.value,
      priority: elements.demandPriority.value,
      status: allStepsComplete ? "done" : existing && existing.status !== "done"
        ? existing.status
        : hasCompletedStep ? "in_progress" : "todo",
      createdAt: existing ? existing.createdAt : new Date().toISOString(),
      completedAt: allStepsComplete
        ? existing && existing.completedAt || new Date().toISOString()
        : "",
      checklist
    };

    if (existingIndex >= 0) {
      demands.splice(existingIndex, 1, demand);
    } else {
      demands.push(demand);
    }

    resetDemandEditor();
    renderDemands();
    setMessage(elements.demandsStatus, "Demanda salva.", "success");
    queueSettingsSave();
  }

  function renderGoals() {
    elements.goalList.replaceChildren();

    goals.forEach((goal, index) => {
      const item = document.createElement("li");
      item.className = `goal-item${goal.completed ? " is-complete" : ""}`;

      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "goal-toggle";
      toggle.textContent = "★";
      toggle.setAttribute("aria-pressed", String(goal.completed));
      toggle.setAttribute(
        "aria-label",
        `${goal.completed ? "Reabrir" : "Concluir"} meta ${index + 1}`
      );
      toggle.addEventListener("click", () => {
        goals[index].completed = !goals[index].completed;
        renderGoals();
        queueSettingsSave();
      });

      const title = document.createElement("input");
      title.type = "text";
      title.className = "goal-title";
      title.maxLength = 120;
      title.value = goal.title;
      title.placeholder = "Escreva uma meta";
      title.setAttribute("aria-label", `Texto da meta ${index + 1}`);
      title.addEventListener("input", () => {
        goals[index].title = title.value;
        renderHomeGoalProgress();
        scheduleSettingsSave();
      });
      title.addEventListener("change", () => {
        goals[index].title = title.value.trim();
        title.value = goals[index].title;
        renderGoalDetails();
        queueSettingsSave();
      });
      title.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          title.blur();
        }
      });

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "goal-remove";
      remove.textContent = "×";
      remove.setAttribute("aria-label", `Remover meta ${index + 1}`);
      remove.addEventListener("click", () => {
        if (selectedGoalIndex !== null) {
          if (index < selectedGoalIndex) {
            selectedGoalIndex -= 1;
          } else if (index === selectedGoalIndex && index === goals.length - 1) {
            selectedGoalIndex -= 1;
          }
        }
        goals.splice(index, 1);
        if (goals.length === 0) {
          selectedGoalIndex = null;
        } else if (selectedGoalIndex !== null && selectedGoalIndex < 0) {
          selectedGoalIndex = 0;
        }
        renderGoals();
        queueSettingsSave();
      });

      item.append(toggle, title, remove);
      elements.goalList.append(item);
    });

    renderGoalDetails();
    renderHomeGoalProgress();
  }

  function addImprovementRow(shouldFocus = true) {
    const rows = elements.improvementsList.querySelectorAll(".improvements-row");
    const index = rows.length + 1;
    const row = rows[0].cloneNode(true);
    const rowTitle = row.querySelector(".improvement-row-title");

    rowTitle.id = `improvement-row-title-${index}`;
    row.setAttribute("aria-labelledby", rowTitle.id);
    rowTitle.querySelector(".improvement-index").textContent = String(index).padStart(2, "0");
    rowTitle.querySelector(".improvement-row-name").textContent = `Melhoria ${index}`;

    const fieldNames = ["what", "how", "when"];
    const placeholders = [
      "Escreva o que deseja melhorar",
      "Descreva como vai fazer",
      "Defina um prazo"
    ];

    row.querySelectorAll(".improvement-field").forEach((field, fieldIndex) => {
      const fieldId = `improvement-${index}-${fieldNames[fieldIndex]}`;
      const label = field.querySelector("label");
      const note = field.querySelector(".improvement-note");
      label.htmlFor = fieldId;
      note.id = fieldId;
      note.value = "";
      note.placeholder = placeholders[fieldIndex];
    });

    elements.improvementsList.append(row);
    if (shouldFocus) {
      row.querySelector(".improvement-note").focus();
      row.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  function readImprovements() {
    return Array.from(elements.improvementsList.querySelectorAll(".improvements-row"), (row) => {
      const [what, how, when] = Array.from(row.querySelectorAll(".improvement-note"), (field) => field.value);
      return { what, how, when };
    });
  }

  function restoreImprovements(improvements) {
    while (elements.improvementsList.children.length > DEFAULT_IMPROVEMENT_COUNT) {
      elements.improvementsList.lastElementChild.remove();
    }

    const rowCount = Math.max(DEFAULT_IMPROVEMENT_COUNT, improvements.length);
    while (elements.improvementsList.children.length < rowCount) {
      addImprovementRow(false);
    }

    Array.from(elements.improvementsList.querySelectorAll(".improvements-row")).forEach((row, index) => {
      const improvement = improvements[index] || {};
      const values = [improvement.what, improvement.how, improvement.when];
      row.querySelectorAll(".improvement-note").forEach((field, fieldIndex) => {
        field.value = values[fieldIndex] || "";
      });
    });
  }

  function escapePdfText(value) {
    const specialCharacters = {
      "€": 0x80, "‚": 0x82, "ƒ": 0x83, "„": 0x84, "…": 0x85,
      "†": 0x86, "‡": 0x87, "ˆ": 0x88, "‰": 0x89, "Š": 0x8a,
      "‹": 0x8b, "Œ": 0x8c, "Ž": 0x8e, "‘": 0x91, "’": 0x92,
      "“": 0x93, "”": 0x94, "•": 0x95, "–": 0x96, "—": 0x97,
      "˜": 0x98, "™": 0x99, "š": 0x9a, "›": 0x9b, "œ": 0x9c,
      "ž": 0x9e, "Ÿ": 0x9f
    };

    return Array.from(String(value)).map((character) => {
      const codePoint = character.codePointAt(0);
      const byte = Object.prototype.hasOwnProperty.call(specialCharacters, character)
        ? specialCharacters[character]
        : codePoint <= 0x7f || (codePoint >= 0xa0 && codePoint <= 0xff)
          ? codePoint
          : 0x3f;

      if (byte === 0x28 || byte === 0x29 || byte === 0x5c) {
        return `\\${String.fromCharCode(byte)}`;
      }
      if (byte < 0x20 || byte > 0x7e) {
        return `\\${byte.toString(8).padStart(3, "0")}`;
      }
      return String.fromCharCode(byte);
    }).join("");
  }

  function estimatePdfTextWidth(text, fontSize) {
    return Array.from(text).reduce((width, character) => {
      const base = character.normalize("NFD").charAt(0);
      if (/\s/.test(character)) {
        return width + fontSize * 0.28;
      }
      if (/[ilI.,:;'!|]/.test(base)) {
        return width + fontSize * 0.26;
      }
      if (/[mwMW@%]/.test(base)) {
        return width + fontSize * 0.78;
      }
      if (/[A-Z0-9]/.test(base)) {
        return width + fontSize * 0.62;
      }
      return width + fontSize * 0.52;
    }, 0);
  }

  function wrapPdfText(value, maxWidth, fontSize) {
    const lines = [];
    String(value).replace(/\r/g, "").split("\n").forEach((paragraph) => {
      const words = paragraph.trim().split(/\s+/).filter(Boolean);
      if (!words.length) {
        lines.push("");
        return;
      }

      let line = "";
      words.forEach((word) => {
        if (estimatePdfTextWidth(word, fontSize) > maxWidth) {
          if (line) {
            lines.push(line);
            line = "";
          }
          let part = "";
          Array.from(word).forEach((character) => {
            if (part && estimatePdfTextWidth(part + character, fontSize) > maxWidth) {
              lines.push(part);
              part = character;
            } else {
              part += character;
            }
          });
          line = part;
          return;
        }

        const candidate = line ? `${line} ${word}` : word;
        if (line && estimatePdfTextWidth(candidate, fontSize) > maxWidth) {
          lines.push(line);
          line = word;
        } else {
          line = candidate;
        }
      });
      if (line) {
        lines.push(line);
      }
    });
    return lines;
  }

  function createPdiPdf() {
    const pageWidth = 595.28;
    const pageHeight = 841.89;
    const margin = 52;
    const contentWidth = pageWidth - margin * 2;
    const dark = "0.15 0.18 0.24";
    const muted = "0.38 0.40 0.46";
    const rose = "0.67 0.20 0.40";
    const paleRose = "0.99 0.93 0.96";
    const pages = [];
    let page;
    let cursorY;

    function drawText(text, x, y, fontSize, font, color) {
      page.push(
        `${color} rg BT /${font} ${fontSize} Tf 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${escapePdfText(text)}) Tj ET\n`
      );
    }

    function beginPage(firstPage) {
      page = [];
      pages.push(page);
      page.push(`q ${rose} rg 0 830 ${pageWidth} 12 re f Q\n`);
      if (firstPage) {
        drawText("PLANO DE DESENVOLVIMENTO INDIVIDUAL", margin, 795, 16, "F2", dark);
        drawText(`Documento de acompanhamento | Emitido em ${formatLocalDate(currentLocalDate())}`, margin, 775, 9, "F1", muted);
        page.push(`q ${paleRose} RG 0.7 w ${margin} 762 m ${pageWidth - margin} 762 l S Q\n`);
        cursorY = 738;
      } else {
        drawText("PDI | PLANO DE DESENVOLVIMENTO INDIVIDUAL", margin, 800, 9, "F2", muted);
        page.push(`q ${paleRose} RG 0.7 w ${margin} 788 m ${pageWidth - margin} 788 l S Q\n`);
        cursorY = 766;
      }
    }

    function ensureSpace(height) {
      if (cursorY - height < 54) {
        beginPage(false);
      }
    }

    function addWrappedText(value, options) {
      const fontSize = options.fontSize || 10;
      const indent = options.indent || 0;
      const font = options.bold ? "F2" : "F1";
      const color = options.color || dark;
      const lineHeight = fontSize * 1.4;
      const lines = wrapPdfText(value, contentWidth - indent, fontSize);
      lines.forEach((line) => {
        if (!line) {
          cursorY -= lineHeight * 0.55;
          return;
        }
        ensureSpace(lineHeight);
        drawText(line, margin + indent, cursorY, fontSize, font, color);
        cursorY -= lineHeight;
      });
    }

    function addSectionHeading(title) {
      ensureSpace(32);
      cursorY -= 5;
      page.push(`q ${paleRose} rg ${margin} ${(cursorY - 5).toFixed(2)} ${contentWidth} 18 re f Q\n`);
      drawText(title.toUpperCase(), margin + 7, cursorY, 10, "F2", rose);
      cursorY -= 24;
    }

    function addField(label, value) {
      if (!value || !value.trim()) {
        return;
      }
      ensureSpace(30);
      addWrappedText(label, { fontSize: 9, bold: true, color: rose });
      addWrappedText(value.trim(), { fontSize: 10, indent: 8, color: dark });
      cursorY -= 4;
    }

    beginPage(true);
    addSectionHeading("Objetivo principal");
    addWrappedText(elements.objectiveDisplay.textContent.trim() || "Não informado.", {
      fontSize: 11,
      color: dark
    });
    cursorY -= 8;

    addSectionHeading("Metas");
    const namedGoals = goals
      .map((goal, index) => ({ goal, index }))
      .filter(({ goal }) => goal.title.trim());
    if (!namedGoals.length) {
      addWrappedText("Nenhuma meta preenchida.", { fontSize: 10, color: muted });
    }
    namedGoals.forEach(({ goal, index }) => {
      ensureSpace(34);
      addWrappedText(`Meta ${String(index + 1).padStart(2, "0")} - ${goal.title.trim()}`, {
        fontSize: 11,
        bold: true,
        color: dark
      });
      addWrappedText(goal.completed ? "Status: Concluída" : "Status: Em andamento", {
        fontSize: 9,
        bold: true,
        color: rose
      });
      addField("Impedimento", goal.obstacle);
      addField("Plano de ação", goal.actionPlan);
      addField("Como medir", goal.measure);
      addField("Prazo", goal.deadline);
      cursorY -= 8;
    });

    addSectionHeading("Planejamento para melhoria");
    const improvements = [...elements.improvementsList.querySelectorAll(".improvements-row")]
      .map((row, index) => ({
        title: row.querySelector(".improvement-row-name").textContent.trim() || `Melhoria ${index + 1}`,
        values: [...row.querySelectorAll(".improvement-note")].map((field) => field.value.trim())
      }))
      .filter((entry) => entry.values.some(Boolean));
    if (!improvements.length) {
      addWrappedText("Nenhum planejamento de melhoria preenchido.", { fontSize: 10, color: muted });
    }
    improvements.forEach((improvement) => {
      ensureSpace(34);
      addWrappedText(improvement.title, { fontSize: 11, bold: true, color: dark });
      addField("O que melhorar", improvement.values[0]);
      addField("Como fazer", improvement.values[1]);
      addField("Em quanto tempo", improvement.values[2]);
      cursorY -= 8;
    });

    pages.forEach((commands, index) => {
      commands.push(`q ${paleRose} RG 0.7 w ${margin} 42 m ${pageWidth - margin} 42 l S Q\n`);
      page = commands;
      drawText(`Página ${index + 1} de ${pages.length}`, pageWidth - margin - 72, 27, 8, "F1", muted);
    });

    const pageObjectIds = pages.map((_, index) => 5 + index * 2);
    const objects = [
      "<< /Type /Catalog /Pages 2 0 R >>",
      `<< /Type /Pages /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pages.length} >>`,
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"
    ];

    pages.forEach((commands, index) => {
      const pageId = pageObjectIds[index];
      const streamId = pageId + 1;
      const content = commands.join("");
      objects.push(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${streamId} 0 R >>`,
        `<< /Length ${content.length} >>\nstream\n${content}endstream`
      );
    });

    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    objects.forEach((object, index) => {
      offsets.push(pdf.length);
      pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
    });
    const xrefOffset = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    offsets.slice(1).forEach((offset) => {
      pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
    });
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
    return new Blob([pdf], { type: "application/pdf" });
  }

  function downloadPdiPdf() {
    try {
      const pdf = createPdiPdf();
      const url = URL.createObjectURL(pdf);
      const download = document.createElement("a");
      download.href = url;
      download.download = `PDI-${currentLocalDate()}.pdf`;
      download.hidden = true;
      document.body.append(download);
      download.click();
      download.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setMessage(elements.pdiExportStatus, "PDF do PDI baixado.", "success");
    } catch (error) {
      setMessage(
        elements.pdiExportStatus,
        `Não foi possível gerar o PDF: ${messageForError(error)}`,
        "error"
      );
    }
  }

  function setPhotoStripOffset(offsetVh) {
    photoStripOffsetVh = Math.max(-14, Math.min(14, offsetVh));
    const accessibleValue = Math.round(photoStripOffsetVh);
    elements.dashboardArt.style.setProperty("--photo-strip-offset", `${photoStripOffsetVh}svh`);
    elements.photoStripDrag.setAttribute("aria-valuenow", String(accessibleValue));
    elements.photoStripDrag.setAttribute(
      "aria-valuetext",
      accessibleValue === 0
        ? "Posição inicial"
        : `${Math.abs(accessibleValue)}% ${accessibleValue < 0 ? "para cima" : "para baixo"}`
    );
  }

  function showScreen(screenName) {
    const showPdiContent = screenName !== "login";
    elements.loginScreen.hidden = showPdiContent;
    elements.pdiContent.hidden = !showPdiContent;
    elements.intro.hidden = screenName !== "intro";
    elements.dashboard.hidden = screenName !== "dashboard";
    elements.goalDetails.hidden = screenName !== "goal-details";
    elements.improvements.hidden = screenName !== "improvements";
    elements.demandsScreen.hidden = screenName !== "demands";
    if (screenName === "goal-details") {
      renderGoalDetails();
    } else if (screenName === "demands") {
      renderOrganizerData();
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function navigateScreenWithArrow(event) {
    if (!signedInUser || !supabaseClient) {
      return;
    }

    if (
      (event.key !== "ArrowLeft" && event.key !== "ArrowRight") ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    ) {
      return;
    }

    const activeElement = document.activeElement;
    if (
      activeElement instanceof HTMLElement &&
      (activeElement.matches("input, textarea, select, [role='slider']") || activeElement.isContentEditable)
    ) {
      return;
    }

    if (!elements.demandsScreen.hidden) {
      event.preventDefault();
      showScreen(event.key === "ArrowLeft" ? "intro" : "dashboard");
      return;
    }

    const currentIndex = screenFlow.findIndex((screen) => !screen.element.hidden);
    const nextIndex = currentIndex + (event.key === "ArrowRight" ? 1 : -1);
    if (currentIndex < 0 || !screenFlow[nextIndex]) {
      return;
    }

    event.preventDefault();
    showScreen(screenFlow[nextIndex].name);
  }

  function resetPrivateContent() {
    signedInUser = null;
    memories = [];
    goals = [];
    demands = [];
    onCalls = [];
    dailyNotes = [];
    closeoutChecks = createDefaultCloseoutChecks();
    calendarEvents = [];
    calendarWeekStart = null;
    resetDemandEditor();
    resetCalendarEventEditor();
    selectedGoalIndex = null;
    renderGoals();
    elements.onCallForm.reset();
    elements.dailyNoteForm.reset();
    setMessage(elements.demandsStatus, "");
    setMessage(elements.dailyNoteStatus, "");
    selectOrganizerTab("demands", false);
    renderDailyNoteForDate();
    renderOrganizerData();
    setPhotoStripOffset(0);
    elements.objectiveDisplay.textContent = "";
    elements.homeContractDate.value = "";
    elements.photoGrid.replaceChildren();
    elements.homeCountdownDigits.replaceChildren();
    while (elements.improvementsList.children.length > DEFAULT_IMPROVEMENT_COUNT) {
      elements.improvementsList.lastElementChild.remove();
    }
    elements.improvementsList.querySelectorAll(".improvement-note").forEach((note) => {
      note.value = "";
    });
    setMessage(elements.dashboardStatus, "");
  }

  function renderCountdown() {
    const dateValue = elements.homeContractDate.value;
    let remainingDays = 0;

    if (dateValue) {
      const parts = dateValue.split("-").map(Number);
      if (parts.length === 3 && parts.every(Number.isFinite)) {
        const target = Date.UTC(parts[0], parts[1] - 1, parts[2]);
        const now = new Date();
        const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
        remainingDays = Math.max(0, Math.ceil((target - today) / 86400000));
      }
    }

    const homeDigits = String(remainingDays).padStart(3, "0").split("");
    elements.homeCountdownDigits.replaceChildren(
      ...homeDigits.map((digit) => {
        const cell = document.createElement("span");
        const value = document.createElement("span");
        value.className = "home-countdown-value";
        value.textContent = digit;
        cell.append(value);
        return cell;
      })
    );
    elements.homeCountdownDigits.style.gridTemplateColumns =
      `repeat(${Math.max(3, homeDigits.length)}, minmax(0, 1fr))`;
    elements.homeCountdownDigits.style.setProperty(
      "--home-countdown-font-size",
      homeDigits.length > 3 ? "clamp(22px, 3.4vw, 40px)" : "clamp(52px, 6.2vw, 72px)"
    );
  }

  function scheduleCountdownRefresh() {
    const now = new Date();
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    window.setTimeout(() => {
      renderCountdown();
      scheduleCountdownRefresh();
    }, nextMidnight.getTime() - now.getTime() + 100);
  }

  function renderMemories() {
    elements.photoGrid.replaceChildren();
    const pageCount = Math.max(1, Math.ceil(memories.length / PHOTO_FRAMES.length));

    for (let pageIndex = 0; pageIndex < pageCount; pageIndex += 1) {
      const page = document.createElement("div");
      page.className = "memory-page";

      const artwork = document.createElement("img");
      artwork.className = "memory-frames";
      artwork.src = "img/fotos2.png";
      artwork.alt = "";

      const frameSlots = document.createElement("div");
      frameSlots.className = "frame-slots";

      PHOTO_FRAMES.forEach((frame, frameIndex) => {
        const memoryIndex = pageIndex * PHOTO_FRAMES.length + frameIndex;
        const memory = memories[memoryIndex];
        const slot = document.createElement(memory ? "figure" : "button");
        slot.className = `photo-slot ${memory ? "filled" : "empty"}`;
        slot.style.left = `${(frame.x / FRAME_CANVAS.width) * 100}%`;
        slot.style.top = `${(frame.y / FRAME_CANVAS.height) * 100}%`;
        slot.style.width = `${(frame.width / FRAME_CANVAS.width) * 100}%`;
        slot.style.height = `${(frame.height / FRAME_CANVAS.height) * 100}%`;

        if (memory) {
          const image = document.createElement("img");
          image.src = memory.signedUrl;
          image.alt = `Foto de memória ${memoryIndex + 1}`;
          image.loading = "lazy";
          slot.append(image);
        } else {
          slot.type = "button";
          slot.setAttribute("aria-label", `Adicionar foto ${memoryIndex + 1} ao mural`);
          slot.addEventListener("click", () => openPhotoPicker(true));
        }

        frameSlots.append(slot);
      });

      page.append(artwork, frameSlots);
      elements.photoGrid.append(page);
    }
  }

  async function loadMemories(userId) {
    const { data: rows, error: rowsError } = await supabaseClient
      .from("pdi_memories")
      .select("id, object_path, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: true });

    if (rowsError) {
      setMessage(elements.dashboardStatus, `Não foi possível carregar as fotos: ${messageForError(rowsError)}`, "error");
      return false;
    }

    if (!signedInUser || signedInUser.id !== userId) {
      return false;
    }

    if (!rows || rows.length === 0) {
      memories = [];
      renderMemories();
      return true;
    }

    const { data: signedUrls, error: signedUrlError } = await supabaseClient
      .storage
      .from(BUCKET_NAME)
      .createSignedUrls(rows.map((row) => row.object_path), 3600);

    if (signedUrlError) {
      setMessage(elements.dashboardStatus, `Não foi possível abrir as fotos: ${messageForError(signedUrlError)}`, "error");
      return false;
    }

    if (!signedInUser || signedInUser.id !== userId) {
      return false;
    }

    const nextMemories = [];
    for (let index = 0; index < rows.length; index += 1) {
      const signedFile = signedUrls && signedUrls[index];
      if (!signedFile || !signedFile.signedUrl) {
        setMessage(elements.dashboardStatus, "Uma das fotos não pôde ser aberta. Confira o bucket privado do Supabase.", "error");
        return false;
      }
      nextMemories.push({ ...rows[index], signedUrl: signedFile.signedUrl });
    }

    memories = nextMemories;
    renderMemories();
    return true;
  }

  async function loadDashboard() {
    if (!supabaseClient || !signedInUser) {
      showScreen("login");
      return;
    }

    const userId = signedInUser.id;
    setMessage(elements.dashboardStatus, "Carregando seu PDI...");

    const { data: settings, error: settingsError } = await supabaseClient
      .from("pdi_settings")
      .select("objective, contract_end_date, goals, improvements, demands, on_calls, daily_notes, closeout_checks, calendar_events")
      .eq("user_id", userId)
      .maybeSingle();

    if (settingsError) {
      setMessage(elements.dashboardStatus, `Não foi possível carregar seu PDI: ${messageForError(settingsError)}`, "error");
      return;
    }

    if (!signedInUser || signedInUser.id !== userId) {
      return;
    }

    let savedSettings = settings;
    if (!savedSettings) {
      const { data: createdSettings, error: createError } = await supabaseClient
        .from("pdi_settings")
        .insert({
          user_id: userId,
          objective: "",
          improvements: [],
          demands: [],
          on_calls: [],
          daily_notes: [],
          closeout_checks: createDefaultCloseoutChecks(),
          calendar_events: []
        })
        .select("objective, contract_end_date, goals, improvements, demands, on_calls, daily_notes, closeout_checks, calendar_events")
        .single();

      if (createError) {
        setMessage(
          elements.dashboardStatus,
          `A conta entrou, mas não está autorizada a acessar os dados. Confira private.pdi_owner e as políticas RLS: ${messageForError(createError)}`,
          "error"
        );
        return;
      }
      savedSettings = createdSettings;
    }

    const objectiveTitle =
      typeof savedSettings.objective === "string" ? savedSettings.objective.trim() : "";
    elements.objectiveDisplay.textContent =
      LEGACY_DEFAULT_OBJECTIVES.includes(objectiveTitle) ? "" : objectiveTitle;
    goals = parseGoals(savedSettings.goals);
    restoreImprovements(parseImprovements(savedSettings.improvements));
    demands = parseDemands(savedSettings.demands);
    onCalls = parseOnCalls(savedSettings.on_calls);
    dailyNotes = parseDailyNotes(savedSettings.daily_notes);
    closeoutChecks = parseCloseoutChecks(savedSettings.closeout_checks);
    calendarEvents = parseCalendarEvents(savedSettings.calendar_events);
    calendarWeekStart = startOfCalendarWeek(new Date());
    selectedGoalIndex = goals.length ? 0 : null;
    renderGoals();
    renderDailyNoteForDate();
    renderOrganizerData();
    elements.homeContractDate.value = savedSettings.contract_end_date || "";
    renderCountdown();

    const memoriesLoaded = await loadMemories(userId);
    if (memoriesLoaded && signedInUser && signedInUser.id === userId) {
      setMessage(elements.dashboardStatus, "Seu PDI está salvo na sua conta.", "success");
    }
  }

  function settingsStatusElement() {
    return elements.demandsScreen.hidden ? elements.dashboardStatus : elements.demandsStatus;
  }

  async function saveSettings() {
    const statusElement = settingsStatusElement();
    if (!supabaseClient || !signedInUser) {
      setMessage(statusElement, "Entre na sua conta para salvar alterações.", "error");
      return false;
    }

    setMessage(statusElement, "Salvando alterações...", "pending");
    const objective = elements.objectiveDisplay.textContent.trim();

    try {
      const { error } = await supabaseClient
        .from("pdi_settings")
        .upsert(
          {
            user_id: signedInUser.id,
            objective,
            goals,
            improvements: readImprovements(),
            demands,
            on_calls: onCalls,
            daily_notes: dailyNotes,
            closeout_checks: closeoutChecks,
            calendar_events: calendarEvents,
            contract_end_date: elements.homeContractDate.value || null,
            updated_at: new Date().toISOString()
          },
          { onConflict: "user_id" }
        );

      if (error) {
        setMessage(statusElement, `Não foi possível salvar as alterações: ${messageForError(error)}`, "error");
        return false;
      }

      setMessage(statusElement, "Alterações salvas.", "success");
      return true;
    } catch (error) {
      setMessage(statusElement, `Falha de conexão ao salvar: ${messageForError(error)}`, "error");
      return false;
    }
  }

  function queueSettingsSave() {
    if (settingsSaveTimer !== null) {
      window.clearTimeout(settingsSaveTimer);
      settingsSaveTimer = null;
    }
    pendingSettingsSave = pendingSettingsSave.then(() => saveSettings());
    return pendingSettingsSave;
  }

  function flushScheduledSettingsSave() {
    if (settingsSaveTimer !== null) {
      window.clearTimeout(settingsSaveTimer);
      settingsSaveTimer = null;
      return queueSettingsSave();
    }
    return pendingSettingsSave;
  }

  function scheduleSettingsSave() {
    if (settingsSaveTimer !== null) {
      window.clearTimeout(settingsSaveTimer);
    }
    setMessage(settingsStatusElement(), "Salvando alterações...", "pending");
    settingsSaveTimer = window.setTimeout(() => {
      settingsSaveTimer = null;
      queueSettingsSave();
    }, 350);
  }

  function openPhotoPicker(multiple) {
    elements.photoInput.multiple = multiple;
    elements.photoInput.value = "";
    elements.photoInput.click();
  }

  async function uploadPhotos(files) {
    if (files.length === 0) {
      return;
    }

    if (!supabaseClient || !signedInUser) {
      setMessage(elements.dashboardStatus, "Entre na sua conta para enviar fotos.", "error");
      return;
    }

    if (!window.crypto || typeof window.crypto.randomUUID !== "function") {
      setMessage(elements.dashboardStatus, "Envie fotos usando um servidor local seguro, como Live Server do VS Code.", "error");
      return;
    }

    let uploadedCount = 0;
    for (const file of files) {
      const extension = IMAGE_EXTENSIONS[file.type];
      if (!extension) {
        setMessage(
          elements.dashboardStatus,
          `Formato não aceito para “${file.name}”. Use JPEG, PNG, WebP, GIF ou AVIF.`,
          "error"
        );
        return;
      }
      if (file.size > MAX_IMAGE_SIZE) {
        setMessage(elements.dashboardStatus, `“${file.name}” ultrapassa o limite de 10 MB.`, "error");
        return;
      }

      setMessage(elements.dashboardStatus, `Enviando foto ${uploadedCount + 1} de ${files.length}...`);
      const userId = signedInUser.id;
      const objectPath = `${userId}/${window.crypto.randomUUID()}.${extension}`;
      const storage = supabaseClient.storage.from(BUCKET_NAME);
      const { error: uploadError } = await storage.upload(objectPath, file, {
        cacheControl: "3600",
        contentType: file.type,
        upsert: false
      });

      if (uploadError) {
        setMessage(
          elements.dashboardStatus,
          `${uploadedCount} foto(s) adicionada(s). Falha ao enviar “${file.name}”: ${messageForError(uploadError)}`,
          "error"
        );
        return;
      }

      if (!signedInUser || signedInUser.id !== userId) {
        return;
      }

      const { error: insertError } = await supabaseClient
        .from("pdi_memories")
        .insert({ user_id: userId, object_path: objectPath });

      if (insertError) {
        const { error: cleanupError } = await storage.remove([objectPath]);
        const cleanupMessage = cleanupError
          ? ` A limpeza do arquivo enviado também falhou: ${messageForError(cleanupError)}`
          : "";
        setMessage(
          elements.dashboardStatus,
          `${uploadedCount} foto(s) adicionada(s). Não foi possível registrar “${file.name}”: ${messageForError(insertError)}${cleanupMessage}`,
          "error"
        );
        return;
      }

      uploadedCount += 1;
    }

    const memoriesLoaded = await loadMemories(signedInUser.id);
    if (memoriesLoaded) {
      setMessage(
        elements.dashboardStatus,
        `${uploadedCount} foto(s) salva(s) com segurança.`,
        "success"
      );
    }
  }

  elements.togglePassword.addEventListener("click", () => {
    const showPassword = elements.loginPassword.type === "password";
    elements.loginPassword.type = showPassword ? "text" : "password";
    elements.togglePassword.textContent = showPassword ? "Ocultar" : "Mostrar";
    elements.togglePassword.setAttribute("aria-pressed", String(showPassword));
  });

  elements.loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!supabaseClient) {
      return;
    }

    elements.loginSubmit.disabled = true;
    setMessage(elements.loginStatus, "Entrando...");

    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: elements.loginEmail.value.trim(),
        password: elements.loginPassword.value
      });

      if (error) {
        setMessage(elements.loginStatus, `Não foi possível entrar: ${messageForError(error)}`, "error");
        return;
      }

      signedInUser = data.user;
      elements.loginPassword.value = "";
      setMessage(elements.loginStatus, "");
      showScreen("intro");
      try {
        await loadDashboard();
      } catch (error) {
        setMessage(elements.dashboardStatus, `Falha ao carregar o PDI: ${messageForError(error)}`, "error");
      }
    } catch (error) {
      setMessage(elements.loginStatus, `Falha de conexão com o Supabase: ${messageForError(error)}`, "error");
    } finally {
      elements.loginSubmit.disabled = false;
    }
  });

  elements.recordTrigger.addEventListener("click", () => {
    showScreen("dashboard");
  });
  elements.homeOpenDemands.addEventListener("click", () => {
    showScreen("demands");
  });
  elements.demandsBackHome.addEventListener("click", () => {
    showScreen("intro");
  });
  elements.demandNew.addEventListener("click", () => {
    if (elements.demandEditor.hidden) {
      openDemandEditor();
    } else {
      elements.demandTitle.focus();
    }
  });
  elements.demandCancel.addEventListener("click", () => {
    resetDemandEditor();
    setMessage(elements.demandsStatus, "");
  });
  elements.demandForm.addEventListener("submit", saveDemand);
  elements.calendarEventNew.addEventListener("click", () => {
    openCalendarEventEditor(null, currentLocalDate());
  });
  elements.calendarEventForm.addEventListener("submit", saveCalendarEvent);
  elements.calendarEventCancel.addEventListener("click", resetCalendarEventEditor);
  elements.calendarPreviousWeek.addEventListener("click", () => {
    calendarWeekStart.setDate(calendarWeekStart.getDate() - 7);
    renderCalendarWeek();
  });
  elements.calendarCurrentWeek.addEventListener("click", () => {
    calendarWeekStart = startOfCalendarWeek(new Date());
    renderCalendarWeek();
  });
  elements.calendarNextWeek.addEventListener("click", () => {
    calendarWeekStart.setDate(calendarWeekStart.getDate() + 7);
    renderCalendarWeek();
  });
  [elements.calendarPreviousWeek, elements.calendarNextWeek].forEach((button) => {
    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      calendarWeekStart.setDate(
        calendarWeekStart.getDate() + (event.key === "ArrowRight" ? 7 : -7)
      );
      renderCalendarWeek();
    });
  });
  elements.onCallForm.addEventListener("submit", saveOnCall);
  elements.dailyNoteForm.addEventListener("submit", saveDailyNote);
  elements.dailyNoteDate.addEventListener("change", renderDailyNoteForDate);
  elements.organizerTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectOrganizerTab(tab.dataset.organizerTab, false));
    tab.addEventListener("keydown", (event) => {
      const currentIndex = elements.organizerTabs.indexOf(tab);
      let nextIndex = currentIndex;
      if (event.key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % elements.organizerTabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + elements.organizerTabs.length) % elements.organizerTabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = elements.organizerTabs.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      selectOrganizerTab(elements.organizerTabs[nextIndex].dataset.organizerTab, true);
    });
  });
  elements.backHome.addEventListener("click", () => {
    showScreen("intro");
  });
  elements.openGoalDetails.addEventListener("click", () => {
    showScreen("goal-details");
  });
  elements.backDashboardFromDetails.addEventListener("click", () => {
    showScreen("dashboard");
  });
  elements.openImprovements.addEventListener("click", () => {
    showScreen("improvements");
  });
  elements.backGoalDetails.addEventListener("click", () => {
    showScreen("goal-details");
  });
  document.addEventListener("keydown", navigateScreenWithArrow);
  elements.addImprovement.addEventListener("click", () => {
    addImprovementRow();
    queueSettingsSave();
  });
  elements.improvementsList.addEventListener("input", (event) => {
    if (event.target instanceof HTMLTextAreaElement) {
      scheduleSettingsSave();
    }
  });
  elements.downloadPdiPdf.addEventListener("click", downloadPdiPdf);

  elements.photoStripDrag.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    photoStripPointerId = event.pointerId;
    photoStripDragStartY = event.clientY;
    photoStripDragStartOffsetVh = photoStripOffsetVh;
    elements.photoStripDrag.setPointerCapture(event.pointerId);
    elements.photoStripDrag.dataset.dragging = "true";
    event.preventDefault();
  });
  elements.photoStripDrag.addEventListener("pointermove", (event) => {
    if (event.pointerId !== photoStripPointerId) {
      return;
    }

    const movementVh = (event.clientY - photoStripDragStartY) / window.innerHeight * 100;
    setPhotoStripOffset(photoStripDragStartOffsetVh + movementVh);
  });
  const finishPhotoStripDrag = (event) => {
    if (event.pointerId !== photoStripPointerId) {
      return;
    }

    photoStripPointerId = null;
    delete elements.photoStripDrag.dataset.dragging;
  };
  elements.photoStripDrag.addEventListener("pointerup", finishPhotoStripDrag);
  elements.photoStripDrag.addEventListener("pointercancel", finishPhotoStripDrag);
  elements.photoStripDrag.addEventListener("lostpointercapture", finishPhotoStripDrag);
  elements.photoStripDrag.addEventListener("keydown", (event) => {
    const keyOffsets = {
      ArrowUp: -1,
      ArrowDown: 1,
      PageUp: -5,
      PageDown: 5,
      Home: -14,
      End: 14
    };

    if (!Object.prototype.hasOwnProperty.call(keyOffsets, event.key)) {
      return;
    }

    event.preventDefault();
    setPhotoStripOffset(photoStripOffsetVh + keyOffsets[event.key]);
  });

  elements.signOut.addEventListener("click", async () => {
    if (!supabaseClient) {
      return;
    }

    try {
      const settingsSaved = await flushScheduledSettingsSave();
      if (!settingsSaved) {
        setMessage(elements.dashboardStatus, "A última alteração não foi salva. Verifique a conexão antes de sair.", "error");
        return;
      }
      const { error } = await supabaseClient.auth.signOut();
      if (error) {
        setMessage(elements.dashboardStatus, `Não foi possível sair: ${messageForError(error)}`, "error");
        return;
      }
      resetPrivateContent();
      setMessage(elements.loginStatus, "Você saiu da sua conta.");
      showScreen("login");
    } catch (error) {
      setMessage(elements.dashboardStatus, `Falha de conexão ao sair: ${messageForError(error)}`, "error");
    }
  });

  window.addEventListener("pagehide", () => {
    flushScheduledSettingsSave();
  });

  elements.addGoal.addEventListener("click", () => {
    selectedGoalIndex = goals.length;
    goals.push({
      title: "",
      completed: false,
      obstacle: "",
      actionPlan: "",
      measure: "",
      deadline: ""
    });
    renderGoals();
    elements.goalList.lastElementChild.querySelector(".goal-title").focus();
    queueSettingsSave();
  });
  elements.goalDetailFields.forEach((field) => {
    field.addEventListener("input", () => {
      const goal = goals[selectedGoalIndex];
      if (goal) {
        goal[field.dataset.goalDetailField] = field.value;
        scheduleSettingsSave();
      }
    });
    field.addEventListener("change", () => {
      const goal = goals[selectedGoalIndex];
      if (goal) {
        goal[field.dataset.goalDetailField] = field.value;
        queueSettingsSave();
      }
    });
  });
  function openDatePicker(input) {
    if (typeof input.showPicker === "function") {
      input.showPicker();
    } else {
      input.click();
    }
  }

  elements.homeCounterTrigger.addEventListener("click", () => {
    openDatePicker(elements.homeContractDate);
  });
  elements.homeContractDate.addEventListener("change", () => {
    renderCountdown();
    queueSettingsSave();
  });

  elements.photoInput.addEventListener("change", async () => {
    try {
      await uploadPhotos(Array.from(elements.photoInput.files || []));
    } catch (error) {
      setMessage(elements.dashboardStatus, `Falha ao enviar fotos: ${messageForError(error)}`, "error");
    } finally {
      elements.photoInput.value = "";
    }
  });

  async function initialize() {
    const config = window.PDI_SUPABASE_CONFIG;
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      elements.loginSubmit.disabled = true;
      setMessage(elements.loginStatus, "Não foi possível carregar o cliente Supabase. Verifique a conexão e recarregue a página.", "error");
      return;
    }

    if (!config || !config.url || !config.anonKey) {
      elements.loginSubmit.disabled = true;
      setMessage(
        elements.loginStatus,
        "Configure a URL e a chave pública em js/supabase-config.js. Consulte SUPABASE_SETUP.md.",
        "error"
      );
      return;
    }

    try {
      supabaseClient = window.supabase.createClient(config.url, config.anonKey);
      supabaseClient.auth.onAuthStateChange((event, session) => {
        if (event === "SIGNED_OUT" || !session) {
          resetPrivateContent();
          showScreen("login");
          return;
        }

        signedInUser = session.user;
        if (event === "SIGNED_IN" || event === "INITIAL_SESSION") {
          showScreen("intro");
        }
      });

      const { data, error } = await supabaseClient.auth.getSession();
      if (error) {
        setMessage(elements.loginStatus, `Não foi possível verificar a sessão: ${messageForError(error)}`, "error");
        return;
      }

      if (data.session) {
        signedInUser = data.session.user;
        showScreen("intro");
        try {
          await loadDashboard();
        } catch (loadError) {
          setMessage(elements.dashboardStatus, `Falha ao carregar o PDI: ${messageForError(loadError)}`, "error");
        }
      } else {
        showScreen("login");
      }
      elements.loginSubmit.disabled = false;
    } catch (error) {
      if (!supabaseClient) {
        elements.loginSubmit.disabled = true;
      }
      setMessage(elements.loginStatus, `Falha ao iniciar a conexão: ${messageForError(error)}`, "error");
    }
  }

  scheduleCountdownRefresh();
  initialize();
})();
