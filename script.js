const goals = [
  { id: 1, title: "빈곤 퇴치", short: "빈곤 퇴치", icon: "🤝", color: "#e5243b", description: "어디서나 모든 사람이 빈곤으로부터 벗어나 인간다운 삶을 누리도록 돕습니다." },
  { id: 2, title: "기아 종료", short: "기아 종료", icon: "🌾", color: "#dda63a", description: "모든 사람이 충분하고 영양 있는 식량을 안정적으로 이용할 수 있게 합니다." },
  { id: 3, title: "건강과 복지", short: "건강과 복지", icon: "🩺", color: "#4c9f38", description: "모든 연령의 사람들이 건강한 삶을 누리고 의료 혜택을 받을 수 있도록 합니다." },
  { id: 4, title: "양질의 교육", short: "양질의 교육", icon: "📚", color: "#c5192d", description: "모두에게 공평하고 포용적인 교육 기회와 평생 학습 기회를 제공합니다." },
  { id: 5, title: "성평등", short: "성평등", icon: "⚖️", color: "#ff3a21", description: "성별에 관계없이 모든 사람이 동등한 권리와 기회를 갖도록 합니다." },
  { id: 6, title: "깨끗한 물과 위생", short: "깨끗한 물과 위생", icon: "💧", color: "#26bde2", description: "모두가 안전한 식수와 위생 시설을 이용할 수 있도록 보호합니다." },
  { id: 7, title: "깨끗한 에너지", short: "깨끗한 에너지", icon: "⚡", color: "#fcc30b", description: "저렴하고 안정적이며 지속 가능한 현대적 에너지를 확대합니다." },
  { id: 8, title: "일자리와 경제성장", short: "일자리와 성장", icon: "📈", color: "#a21942", description: "모두를 위한 지속 가능한 경제 성장과 존엄한 일자리를 만들고 촉진합니다." },
  { id: 9, title: "산업과 혁신", short: "산업과 혁신", icon: "🏭", color: "#fd6925", description: "회복력 있는 산업과 혁신적인 기반시설을 만들고 기술을 발전시킵니다." },
  { id: 10, title: "불평등 감소", short: "불평등 감소", icon: "🫶", color: "#dd1367", description: "국가 안팎의 불평등을 줄이고 소외된 사람의 권리를 보호합니다." },
  { id: 11, title: "지속 가능한 도시", short: "지속 가능한 도시", icon: "🏙️", color: "#fd9d24", description: "모두가 안전하고 회복력 있으며 지속 가능한 곳에서 생활하도록 합니다." },
  { id: 12, title: "책임 있는 소비", short: "책임 있는 소비", icon: "♻️", color: "#bf8b2e", description: "자원을 아끼고 지속 가능한 생산과 소비를 실천하도록 합니다." },
  { id: 13, title: "기후 행동", short: "기후 행동", icon: "🌍", color: "#3f7e44", description: "기후변화의 영향에 대응하고 긴급한 조치를 취합니다." },
  { id: 14, title: "해양 생태계", short: "해양 생태계", icon: "🐋", color: "#0a97d9", description: "바다와 해양 자원을 보호하고 지속 가능하게 이용합니다." },
  { id: 15, title: "육상 생태계", short: "육상 생태계", icon: "🌳", color: "#56c02b", description: "숲과 생물 다양성을 보호하고 육상 생태계의 황폐화를 막습니다." },
  { id: 16, title: "평화와 정의", short: "평화와 정의", icon: "🕊️", color: "#00689d", description: "모두가 살기 좋은 평화로운 사회와 효과적인 정의를 구현합니다." },
  { id: 17, title: "목표를 위한 협력", short: "목표를 위한 협력", icon: "🌐", color: "#19486a", description: "정부, 기업, 시민이 함께 협력하여 모든 목표 달성을 지원합니다." }
];

const challenges = [
  { icon: "🌱", text: "오늘은 텀블러를 사용하고 절약한 일회용품 수를 세어보세요." },
  { icon: "💡", text: "사용하지 않는 전자기기의 플러그를 뽑고 절약한 시간을 기록하세요." },
  { icon: "🚶", text: "가까운 곳은 걷거나 자전거를 타고 이동해보세요." },
  { icon: "🗑️", text: "오늘 버리는 쓰레기를 분리배출 기준에 맞게 나눠보세요." },
  { icon: "📚", text: "친구에게 도움이 필요한 일은 없을지 묻고 함께 해결해보세요." }
];

const quizQuestions = [
  { question: "SDGs는 무엇의 약자인가요?", answers: ["지속 가능한 개발 목표", "세계 기후 보호 계획", "학교 봉사 단체"], correct: 0 },
  { question: "SDGs의 달성 목표 연도는 언제인가요?", answers: ["2025년", "2030년", "2050년"], correct: 1 },
  { question: "SDGs는 모두 몇 개의 목표로 구성되어 있나요?", answers: ["10개", "17개", "25개"], correct: 1 },
  { question: "기후변화에 대응하는 목표 번호는?", answers: ["제13번", "제8번", "제16번"], correct: 0 },
  { question: "깨끗한 물과 위생에 해당하는 목표 번호는?", answers: ["제4번", "제6번", "제14번"], correct: 1 }
];

const state = {
  score: Number(localStorage.getItem("sdgs-score") || 0),
  explored: JSON.parse(localStorage.getItem("sdgs-explored") || "[]"),
  challengeDone: localStorage.getItem("sdgs-challenge-date") === new Date().toISOString().slice(0, 10),
  bestScore: Number(localStorage.getItem("sdgs-best-score") || 0),
  quizIndex: 0,
  quizScore: 0,
  selected: false
};

const goalGrid = document.getElementById("goalGrid");
const modal = document.getElementById("goalModal");
let activeGoal = null;

function saveState() {
  localStorage.setItem("sdgs-score", state.score);
  localStorage.setItem("sdgs-explored", JSON.stringify(state.explored));
  localStorage.setItem("sdgs-best-score", state.bestScore);
  updateProgress();
  document.getElementById("headerScore").textContent = state.score;
  document.getElementById("bestScore").textContent = state.bestScore;
}

function updateProgress() {
  document.getElementById("progressText").textContent = `${state.explored.length} / 17 탐험 완료`;
  document.getElementById("progressBar").style.width = `${state.explored.length / 17 * 100}%`;
}

function renderGoals() {
  goalGrid.innerHTML = "";
  goals.forEach(goal => {
    const card = document.createElement("button");
    card.className = `goal-card ${state.explored.includes(goal.id) ? "completed" : ""}`;
    card.style.background = goal.color;
    card.setAttribute("aria-label", `${goal.id}번 ${goal.title}`);
    card.innerHTML = `
      <span class="goal-card-number">NO. ${String(goal.id).padStart(2, "0")}</span>
      <span class="goal-card-icon">${goal.icon}</span>
      <span class="goal-card-title">${goal.short}</span>
    `;
    card.addEventListener("click", () => openGoal(goal));
    goalGrid.appendChild(card);
  });
}

function openGoal(goal) {
  activeGoal = goal;
  document.getElementById("modalSymbol").textContent = goal.icon;
  document.getElementById("modalSymbol").style.background = `${goal.color}18`;
  document.getElementById("modalSymbol").style.color = goal.color;
  document.getElementById("modalNumber").textContent = `SUSTAINABLE DEVELOPMENT GOALS · ${String(goal.id).padStart(2, "0")}`;
  document.getElementById("modalTitle").textContent = goal.title;
  document.getElementById("modalDescription").textContent = goal.description;
  document.getElementById("exploreComplete").textContent =
    state.explored.includes(goal.id) ? "이미 탐험 완료" : "탐험 완료 +5 ★";
  document.getElementById("exploreComplete").disabled = state.explored.includes(goal.id);
  modal.showModal();
}

document.getElementById("modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => {
  if (event.target === modal) modal.close();
});

document.getElementById("exploreComplete").addEventListener("click", () => {
  if (!activeGoal || state.explored.includes(activeGoal.id)) return;
  state.explored.push(activeGoal.id);
  state.score += 5;
  saveState();
  renderGoals();
  modal.close();
  showToast(`${activeGoal.title} 목표를 탐험했어요!`);
});

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

const dayIndex = new Date().getDate() % challenges.length;
const todayChallenge = challenges[dayIndex];
document.getElementById("challengeIcon").textContent = todayChallenge.icon;
document.getElementById("challengeText").textContent = todayChallenge.text;
const challengeButton = document.getElementById("challengeComplete");
if (state.challengeDone) {
  challengeButton.disabled = true;
  challengeButton.textContent = "오늘의 미션 완료 ✓";
  challengeButton.closest(".challenge-card").classList.add("completed");
}
challengeButton.addEventListener("click", () => {
  if (state.challengeDone) return;
  state.challengeDone = true;
  state.score += 10;
  localStorage.setItem("sdgs-challenge-date", new Date().toISOString().slice(0, 10));
  saveState();
  challengeButton.disabled = true;
  challengeButton.textContent = "오늘의 미션 완료 ✓";
  challengeButton.closest(".challenge-card").classList.add("completed");
  showToast("미션 완료! 지구에 한 걸음 가까워졌어요.");
});

function renderQuiz() {
  state.selected = false;
  const item = quizQuestions[state.quizIndex];
  document.getElementById("questionCount").textContent = `문제 ${state.quizIndex + 1} / ${quizQuestions.length}`;
  document.getElementById("quizProgress").style.width = `${(state.quizIndex + 1) / quizQuestions.length * 100}%`;
  document.getElementById("questionText").textContent = item.question;
  const answers = document.getElementById("answers");
  answers.innerHTML = "";
  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer;
    button.addEventListener("click", () => selectAnswer(index, button));
    answers.appendChild(button);
  });
  document.getElementById("nextQuestion").disabled = true;
  document.getElementById("nextQuestion").textContent =
    state.quizIndex === quizQuestions.length - 1 ? "결과 보기 →" : "다음 문제 →";
}

function selectAnswer(index, button) {
  if (state.selected) return;
  state.selected = true;
  const correct = quizQuestions[state.quizIndex].correct;
  [...document.querySelectorAll(".answer")].forEach((answer, answerIndex) => {
    answer.disabled = true;
    if (answerIndex === correct) answer.classList.add("correct");
  });
  if (index === correct) {
    state.quizScore++;
  } else {
    button.classList.add("wrong");
  }
  document.getElementById("nextQuestion").disabled = false;
}

document.getElementById("nextQuestion").addEventListener("click", () => {
  if (state.quizIndex < quizQuestions.length - 1) {
    state.quizIndex++;
    renderQuiz();
  } else {
    finishQuiz();
  }
});

function finishQuiz() {
  const earned = state.quizScore * 2;
  state.score += earned;
  state.bestScore = Math.max(state.bestScore, state.quizScore);
  saveState();
  document.getElementById("quizPanel").innerHTML = `
    <div style="height:100%; display:grid; place-items:center; text-align:center">
      <div>
        <div style="font-size:64px">🏆</div>
        <p class="section-kicker">QUIZ COMPLETE</p>
        <h3 style="font-size:28px; margin:8px 0">총 ${state.quizScore}문제 정답!</h3>
        <p style="color:var(--muted)">퀴즈 점수로 <strong>${earned} ★</strong>를 획득했어요.</p>
        <button class="button button-primary" id="restartQuiz">다시 도전하기</button>
      </div>
    </div>
  `;
  document.getElementById("restartQuiz").addEventListener("click", () => {
    state.quizIndex = 0;
    state.quizScore = 0;
    document.getElementById("quizPanel").innerHTML = `
      <div class="quiz-progress">
        <span id="questionCount"></span>
        <div class="progress-track"><div class="progress-bar quiz-bar" id="quizProgress"></div></div>
      </div>
      <h3 id="questionText"></h3>
      <div class="answers" id="answers"></div>
      <button class="button button-primary next-button" id="nextQuestion" disabled>다음 문제 →</button>
    `;
    document.getElementById("nextQuestion").addEventListener("click", () => {
      if (state.quizIndex < quizQuestions.length - 1) {
        state.quizIndex++;
        renderQuiz();
      } else finishQuiz();
    });
    renderQuiz();
  });
}

document.getElementById("menuButton").addEventListener("click", event => {
  const nav = document.getElementById("nav");
  nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", nav.classList.contains("open"));
});

renderGoals();
renderQuiz();
saveState();
