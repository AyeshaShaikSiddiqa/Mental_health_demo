const symptomsData = {
  depression: [
    "Persistent sadness",
    "Loss of interest in activities",
    "Fatigue",
    "Sleep disturbances"
  ],
  anxiety: [
    "Excessive worry",
    "Restlessness",
    "Rapid heartbeat",
    "Difficulty concentrating"
  ],
  stress: [
    "Irritability",
    "Headaches",
    "Muscle tension",
    "Difficulty relaxing"
  ],
  loneliness: [
    "Feeling isolated",
    "Lack of social connection",
    "Low mood",
    "Emotional emptiness"
  ],
  insomnia: [
    "Difficulty falling asleep",
    "Frequent waking",
    "Daytime tiredness",
    "Poor concentration"
  ],
  mood_swings: [
    "Sudden emotional changes",
    "Irritability",
    "Impulsiveness",
    "Emotional sensitivity"
  ],
  social_withdrawal: [
    "Avoiding social interactions",
    "Loss of interest in people",
    "Spending excessive time alone",
    "Reduced communication"
  ],
  low_self_esteem: [
    "Negative self-talk",
    "Fear of failure",
    "Low confidence",
    "Self-doubt"
  ],
  emotional_instability: [
    "Difficulty regulating emotions",
    "Frequent mood changes",
    "Overreacting emotionally",
    "Feeling overwhelmed"
  ],
  burnout: [
    "Emotional exhaustion",
    "Reduced motivation",
    "Feeling detached",
    "Decreased productivity"
  ],
  hopelessness: [
    "Feeling helpless",
    "Lack of optimism",
    "Loss of purpose",
    "Persistent negativity"
  ],
  negative_thoughts: [
    "Constant pessimism",
    "Overthinking",
    "Self-criticism",
    "Catastrophic thinking"
  ]
};

const params = new URLSearchParams(window.location.search);
const label = params.get("label")?.toLowerCase();
const list = document.getElementById("symptomsList");

if (label && symptomsData[label]) {
  symptomsData[label].forEach(symptom => {
    const li = document.createElement("li");
    li.textContent = symptom;
    list.appendChild(li);
  });
}

function goBack() {
  window.history.back();
}

function goHome() {
  window.location.href = "index.html";
}
