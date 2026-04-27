const segmentData = [
  {
    title: "Family Fortunes",
    description:
      "Ask chat to guess top survey answers and reveal them one by one.",
    prompts: [
      "Name something people forget before leaving home.",
      "Name a snack people binge while watching a series.",
      "Name something people always lose in the couch."
    ]
  },
  {
    title: "This or That",
    description:
      "Fast either/or questions to get instant audience interaction.",
    prompts: [
      "Beach vacation or mountain getaway?",
      "Early bird or night owl?",
      "Video game marathon or movie marathon?"
    ]
  },
  {
    title: "Hot Take Minute",
    description: "Share a spicy but fun opinion and let chat vote.",
    prompts: [
      "Pineapple belongs on pizza.",
      "Long intros are better than jumping straight in.",
      "Cold leftovers taste better than fresh."
    ]
  },
  {
    title: "Story Time Hook",
    description: "Use a personal mini-story to transition into the main topic.",
    prompts: [
      "Tell the story of your most awkward livestream moment.",
      "Share a small win from this week.",
      "Talk about one lesson from your first stream."
    ]
  }
];

let queue = structuredClone(segmentData);
let current = null;
let startTime = Date.now();

const currentSegment = document.getElementById("currentSegment");
const queueList = document.getElementById("queue");
const promptList = document.getElementById("promptList");
const timerEl = document.getElementById("segmentTimer");
const template = document.getElementById("segmentTemplate");

function shufflePrompts(segment) {
  segment.prompts = [...segment.prompts].sort(() => Math.random() - 0.5);
}

function drawCurrent(segment) {
  const fragment = template.content.cloneNode(true);
  fragment.querySelector(".segment-title").textContent = segment.title;
  fragment.querySelector(".segment-description").textContent = segment.description;

  const promptsNode = fragment.querySelector(".segment-prompts");
  segment.prompts.forEach((prompt) => {
    const item = document.createElement("li");
    item.textContent = prompt;
    promptsNode.appendChild(item);
  });

  currentSegment.replaceChildren(fragment);
}

function drawQueue() {
  queueList.replaceChildren();

  if (!queue.length) {
    const empty = document.createElement("li");
    empty.textContent = "Queue complete — reset when ready for another round.";
    queueList.appendChild(empty);
    return;
  }

  queue.forEach((segment) => {
    const item = document.createElement("li");
    item.textContent = segment.title;
    queueList.appendChild(item);
  });
}

function drawPromptBoard() {
  promptList.replaceChildren();

  const source = current ? [current, ...queue] : queue;
  source.forEach((segment) => {
    segment.prompts.forEach((prompt) => {
      const chip = document.createElement("article");
      chip.className = "prompt-chip";
      chip.innerHTML = `<strong>${segment.title}</strong>${prompt}`;
      promptList.appendChild(chip);
    });
  });
}

function nextSegment() {
  current = queue.shift() ?? {
    title: "All done",
    description: "You have reached the end of your segment lineup.",
    prompts: ["Hit reset to run these openers again."]
  };

  startTime = Date.now();
  drawCurrent(current);
  drawQueue();
  drawPromptBoard();
}

function resetSession() {
  queue = structuredClone(segmentData);
  current = null;
  nextSegment();
}

function shuffleAllPrompts() {
  if (current) {
    shufflePrompts(current);
  }

  queue = queue.map((segment) => {
    const clone = structuredClone(segment);
    shufflePrompts(clone);
    return clone;
  });

  drawCurrent(current);
  drawQueue();
  drawPromptBoard();
}

function tickTimer() {
  const elapsedMs = Date.now() - startTime;
  const minutes = Math.floor(elapsedMs / 60000)
    .toString()
    .padStart(2, "0");
  const seconds = Math.floor((elapsedMs % 60000) / 1000)
    .toString()
    .padStart(2, "0");

  timerEl.textContent = `${minutes}:${seconds}`;
}

document.getElementById("nextSegmentBtn").addEventListener("click", nextSegment);
document.getElementById("shuffleBtn").addEventListener("click", shuffleAllPrompts);
document.getElementById("resetBtn").addEventListener("click", resetSession);

resetSession();
setInterval(tickTimer, 1000);
