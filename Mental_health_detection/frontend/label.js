// =======================
// LABEL-WISE CONTENT
// =======================
// =======================
// LABEL → IMAGE MAPPING
// =======================

const labelContent = {
    
    "Depression": {
        recommendations: [
            "Maintain a regular daily routine",
            "Engage in physical activities",
            "Practice mindfulness or meditation"
        ],
        tips: [
            "Avoid isolation",
            "Get adequate sleep"
        ],
        suggestions: [
            "Talk to a trusted friend or family member",
            "Write down your feelings regularly"
        ]
    },

    "Anxiety": {
        recommendations: [
            "Practice deep breathing exercises",
            "Limit caffeine intake"
        ],
        tips: [
            "Stay present and grounded",
            "Break tasks into small steps"
        ],
        suggestions: [
            "Try yoga or meditation",
            "Reduce screen time before sleep"
        ]
    },

    "Stress": {
        recommendations: [
            "Take short breaks during work",
            "Engage in physical exercise"
        ],
        tips: [
            "Avoid multitasking",
            "Manage your time effectively"
        ],
        suggestions: [
            "Listen to calming music",
            "Practice relaxation techniques"
        ]
    },

    "Loneliness": {
        recommendations: [
            "Stay connected with friends and family",
            "Participate in social activities"
        ],
        tips: [
            "Reach out when you feel alone",
            "Join community groups"
        ],
        suggestions: [
            "Volunteer for social causes",
            "Engage in hobbies"
        ]
    },

    "Insomnia": {
        recommendations: [
            "Maintain a consistent sleep schedule",
            "Avoid screens before bedtime"
        ],
        tips: [
            "Create a calming bedtime routine",
            "Limit daytime naps"
        ],
        suggestions: [
            "Practice relaxation before sleep",
            "Avoid heavy meals at night"
        ]
    },

    "Mood_Swings": {
        recommendations: [
            "Track mood changes",
            "Maintain emotional balance routines"
        ],
        tips: [
            "Avoid sudden lifestyle changes",
            "Practice self-awareness"
        ],
        suggestions: [
            "Talk about emotions openly",
            "Engage in calming activities"
        ]
    },

    "Social_Withdrawal": {
        recommendations: [
            "Gradually re-engage socially",
            "Communicate feelings with trusted people"
        ],
        tips: [
            "Avoid complete isolation",
            "Participate in small social interactions"
        ],
        suggestions: [
            "Attend group activities",
            "Seek peer support"
        ]
    },

    "Low_Self_Esteem": {
        recommendations: [
            "Practice self-compassion",
            "Focus on personal strengths"
        ],
        tips: [
            "Avoid negative self-talk",
            "Celebrate small achievements"
        ],
        suggestions: [
            "Set realistic goals",
            "Engage in confidence-building activities"
        ]
    },

    "Emotional_Instability": {
        recommendations: [
            "Practice emotional regulation techniques",
            "Maintain a balanced routine"
        ],
        tips: [
            "Pause before reacting emotionally",
            "Practice mindfulness"
        ],
        suggestions: [
            "Write emotions in a journal",
            "Seek emotional support"
        ]
    },

    "Burnout": {
        recommendations: [
            "Take regular breaks",
            "Set work-life boundaries"
        ],
        tips: [
            "Avoid overworking",
            "Prioritize rest"
        ],
        suggestions: [
            "Delegate tasks",
            "Take time off when possible"
        ]
    },

    "Negative_Thoughts": {
        recommendations: [
            "Challenge negative thinking patterns",
            "Practice positive affirmations"
        ],
        tips: [
            "Replace negative thoughts consciously",
            "Avoid rumination"
        ],
        suggestions: [
            "Write positive reflections",
            "Seek cognitive behavioral techniques"
        ]
    },

    "Hopelessness": {
        recommendations: [
            "Focus on achievable short-term goals",
            "Seek emotional reassurance"
        ],
        tips: [
            "Remind yourself this phase will pass",
            "Avoid negative comparisons"
        ],
        suggestions: [
            "Talk openly about feelings",
            "Seek encouragement from others"
        ]
    }
};
// =======================
// REAL DOCTOR REFERENCES
// =======================
const doctorRecommendations = [
    {
        state: "Nellore (Andhra Pradesh)",
        doctors: [
            {
                name: "Dr. Subram Sannapareddy",
                designation: "Consultant Psychiatrist",
                hospital: "Apollo Speciality Hospitals, Nellore",
                phone: "1860-5001066"
            },
            {
                name: "Dr. Subahani Shaik",
                designation: "Consultant Psychiatrist",
                hospital: "Notion Neuro Psychiatry Centre, Nellore",
                phone: "09995522821"
            }
        ]
    },
    {
        state: "Telangana (Hyderabad)",
        doctors: [
            {
                name: "Dr. Nithin Kondapuram",
                designation: "Consultant Psychiatrist",
                hospital: "Aster Prime Hospital, Hyderabad",
                phone: "040-49594959"
            },
            {
                 name: "Dr. Madhu Vamsi G",
                 designation: "Consultant Psychiatrist",
                 hospital: "MV Clinics, Chaitanyapuri / Saidabad, Hyderabad",
                 phone: "09700168944"
            }
        ]
    },
    {
        state: "Tamil Nadu (Chennai)",
        doctors: [
            {
                name: "Dr. Bharathi",
                designation: "Consultant Psychiatrist",
                hospital: "Apollo Hospitals, Greams Road, Chennai",
                phone: "1860-500-1066"
            },
            {
                name: "Dr. Venkateswaran R",
                designation: "Consultant Psychiatrist",
                hospital: "Apollo Hospitals, Thousand Lights, Chennai",
                phone: "1860-500-1066"
            }
        ]
    }
];


// =======================
// READ URL PARAMETERS
// =======================
const params = new URLSearchParams(window.location.search);
const label = params.get("label");
const score = parseInt(params.get("score"));

// =======================
// DISPLAY BASIC INFO
// =======================
document.getElementById("labelTitle").innerText =
    label ? label.replace(/_/g, " ") : "Details";

document.getElementById("labelScore").innerText =
    `Prediction Percentage: ${score}%`;

// =======================
// LOAD CONTENT
// =======================
if (labelContent[label]) {

    labelContent[label].recommendations.forEach(item => {
        document.getElementById("recommendations")
            .innerHTML += `<li>${item}</li>`;
    });

    labelContent[label].tips.forEach(item => {
        document.getElementById("tips")
            .innerHTML += `<li>${item}</li>`;
    });

    labelContent[label].suggestions.forEach(item => {
        document.getElementById("suggestions")
            .innerHTML += `<li>${item}</li>`;
    });

    // =======================
    // 🔴 HIGH SEVERITY ADDITIONS
    // =======================
   // 🔴 HIGH SEVERITY ADDITIONS
if (score >= 70) {

    // Add consult message in Suggestions
    document.getElementById("suggestions").innerHTML += `
        <li><b>Consult a mental health professional or doctor</b></li>
        <li>Do not ignore persistent symptoms</li>
        <li>Seek professional counseling or therapy</li>
        <li>Consider talking to a psychiatrist or psychologist</li>
        <li>Reach out to immediate support if symptoms worsen</li>
    `;

    // =======================
    // SUGGESTED FOR YOU (ONLY FOR HIGH SEVERITY)
    // =======================
    const doctorDiv = document.getElementById("doctorSuggestions");

    doctorDiv.innerHTML = `
        <li><h3>Suggested for You</h3></li>
        <li><i>Based on your results, professional help is strongly recommended.</i></li>
    `;

    doctorRecommendations.forEach(region => {
        doctorDiv.innerHTML += `<li><b>${region.state}</b></li>`;

        region.doctors.forEach(doc => {
            doctorDiv.innerHTML += `
                <li style="margin-left:20px;">
                    <b>${doc.name}</b><br>
                    <i>${doc.designation}</i><br>
                    ${doc.hospital}<br>
                    📞 ${doc.phone}
                </li>
            `;
        });
    });

    doctorDiv.innerHTML += `
        <li style="margin-top:12px; font-size:14px;">
            <i>Doctor details are provided for reference only. Please verify and consult officially.</i>
        </li>
    `;
}


} else {
    document.getElementById("suggestions").innerHTML =
        "<li>No suggestions available</li>";
}



