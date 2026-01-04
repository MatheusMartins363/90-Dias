const TOTAL_DAYS = 90;

const dateToday = document.getElementById("dateToday");
const statusMessage = document.getElementById("statusMessage");
const completeButton = document.getElementById("completeButton");
const noteSection = document.getElementById("noteSection");
const noteInput = document.getElementById("noteInput");
const saveNote = document.getElementById("saveNote");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

let records = JSON.parse(localStorage.getItem("records")) || [];

const now = new Date();
const today = now.toISOString().split("T")[0];
const hour = now.getHours();

dateToday.textContent = `Hoje: ${today}`;

const todayRecord = records.find(r => r.date === today);

function updateProgress() {
  progressText.textContent = `Dias concluídos: ${records.length} / ${TOTAL_DAYS}`;
  progressFill.style.width = `${(records.length / TOTAL_DAYS) * 100}%`;
}

/*
 REGRA CENTRAL:
 - Só libera depois das 03h
 - Bloqueia antes das 03h
 - Bloqueia se já registrou
*/

if (todayRecord) {
  statusMessage.textContent = "O dia de hoje já foi concluído.";
  completeButton.disabled = true;

} else if (hour < 3) {
  statusMessage.textContent =
    "A oração ainda não aconteceu. O registro será liberado após as 03h.";
  completeButton.disabled = true;

} else if (hour >= 3 && hour <= 23) {
  statusMessage.textContent =
    hour === 3
      ? "Horário ideal de oração (03h)."
      : "Você pode registrar até 23:59.";
  completeButton.disabled = false;

} else {
  statusMessage.textContent = "Dia encerrado.";
  completeButton.disabled = true;
}

completeButton.addEventListener("click", () => {
  noteSection.classList.remove("hidden");
  completeButton.disabled = true;
});

saveNote.addEventListener("click", () => {
  records.push({
    date: today,
    time: now.toLocaleTimeString(),
    note: noteInput.value.trim()
  });

  localStorage.setItem("records", JSON.stringify(records));
  statusMessage.textContent = "Dia registrado com sucesso.";
  noteSection.classList.add("hidden");
  updateProgress();
});

upda
