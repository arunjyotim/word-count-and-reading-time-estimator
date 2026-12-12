const textInput = document.getElementById("text-input");
const clearBtn = document.getElementById("clear-btn");
const statWords = document.getElementById("stat-words");
const statChars = document.getElementById("stat-chars");  
const statSentences = document.getElementById("stat-sentences");
const statParagraphs = document.getElementById("stat-paragraphs");
const statReading = document.getElementById("stat-reading");
const statSpeaking = document.getElementById("stat-speaking");
const updateStats = () => {
  const text = textInput.value;
  const characters = text.length;  
  const wordsArray = text.trim() ? text.trim().split(/\s+/) : [];
  const words = wordsArray.length;
  const sentencesArray = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const sentences = sentencesArray.length;
  const paragraphsArray = text.split(/\n+/).filter((p) => p.trim().length > 0);
  const paragraphs = paragraphsArray.length;
  const readingMinutes = words / 200;  
  const speakingMinutes = words / 130;
  statWords.textContent = words;
  statChars.textContent = characters;
  statSentences.textContent = sentences;
  statParagraphs.textContent = paragraphs;
  statReading.textContent = formatTime(readingMinutes);
  statSpeaking.textContent = formatTime(speakingMinutes);  
};
const formatTime = (minutes) => {
  if (minutes === 0) {
    return "0 min";
  }
  if (minutes < 1) {
    const seconds = Math.round(minutes * 60);  
    return seconds + " sec";
  }
  const mins = Math.floor(minutes);
  const secs = Math.round((minutes - mins) * 60);
  if (secs === 0) {
    return mins + " min";
  }  
  return mins + "m " + secs + "s";
};
textInput.addEventListener("input", updateStats);
clearBtn.addEventListener("click", () => {
  textInput.value = "";
  updateStats();
  textInput.focus();  
});
updateStats();


