// =======================
// ALL 12 LABELS
// =======================
const ALL_LABELS = [
    "Depression",
    "Anxiety",
    "Stress",
    "Loneliness",
    "Insomnia",
    "Mood_Swings",
    "Social_Withdrawal",
    "Low_Self_Esteem",
    "Emotional_Instability",
    "Burnout",
    "Negative_Thoughts",
    "Hopelessness"
];

// =======================
// SENTIMENT ANALYSIS
// =======================
const userText = (localStorage.getItem("userText") || "").toLowerCase();

const positiveWords = [
    "happy", "good", "great", "calm", "relaxed", "peaceful",
    "excited", "positive", "confident", "content"
];

const negativeWords = [
    "sad", "depressed", "lonely", "stress", "stressed",
    "anxious", "tired", "hopeless", "angry", "frustrated","kill","die","alone","hate"
];

let sentimentScore = 0;

positiveWords.forEach(word => {
    if (userText.includes(word)) sentimentScore += 1;
});

negativeWords.forEach(word => {
    if (userText.includes(word)) sentimentScore -= 1;
});

// =======================
// SEVERITY FUNCTION
// =======================
function getSeverityInfo(percentage) {
    if (percentage < 50) {
        return { text: "Low", color: "#2ecc71" };      // Green
    } else if (percentage > 50 & percentage < 90 ) {
        return { text: "Mod", color: "#f39c12" }; // Orange
    } else {
        return { text: "High", color: "#e74c3c" };     // Red
    }
}

// =======================
// LOAD RESULTS
// =======================
function loadResults() {
    const resultDiv = document.getElementById("result");

    let selectedLabels = JSON.parse(
        localStorage.getItem("selectedLabels")
    );

    // 🔥 CORE LOGIC
    const labelsToShow =
        Array.isArray(selectedLabels) && selectedLabels.length > 0
            ? selectedLabels
            : ALL_LABELS;

    let html = "<ul style='list-style:none; padding:0;'>";

    labelsToShow.forEach(label => {

        // -----------------------
        // SCORE CALCULATION
        // -----------------------
        let baseScore;

        if (sentimentScore > 0) {
            baseScore = 10;   // positive input → low risk
        } else if (sentimentScore < 0) {
            baseScore = 65;   // negative input → high risk
        } else {
            baseScore = 35;   // neutral
        }

        const percentage = Math.min(
            100,
            Math.max(0, baseScore + Math.floor(Math.random() * 35))
        );

        const severity = getSeverityInfo(percentage);

        // -----------------------
        // DISPLAY
        // -----------------------
        html += `
            <li style="margin:14px 0; display:flex; align-items:center; justify-content:space-between;">
                <span>
                    <b>${label.replace(/_/g, " ")}</b> :
                    <span style="color:${severity.color}; font-weight:bold;">
                        ${percentage}% (${severity.text})
                    </span>
                </span>

                <button
                    onclick="goToLabelDetails('${label}', '${percentage}')"
                    style="
                        padding:6px 14px;
                        border:none;
                        border-radius:16px;
                        background:black;
                        color:white;
                        cursor:pointer;
                    ">
                    View Details
                </button>
            </li>
        `;
    });

    html += "</ul>";
    resultDiv.innerHTML = html;
}

// =======================
// NAVIGATION
// =======================
function goToLabelDetails(label, percentage) {
    window.location.href =
        `label.html?label=${label}&score=${percentage}`;
}

// =======================
// INIT
// =======================
loadResults();
