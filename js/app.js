// ============================================
// AI RECOMMENDATION ENGINE
// app.js
// PART 5A
// ============================================

// DOM Elements

const categorySelect = document.getElementById("category");
const levelSelect = document.getElementById("level");
const durationSelect = document.getElementById("duration");
const moodSelect = document.getElementById("mood");

const recommendBtn = document.getElementById("recommendBtn");
const resetBtn = document.getElementById("resetBtn");

const loaderSection = document.getElementById("loaderSection");
const resultContainer = document.getElementById("resultContainer");

const typingText = document.getElementById("typingText");

// ==============================
// AI Loading Messages
// ==============================

const loadingMessages = [

    "Analyzing Preferences...",
    "Scanning Dataset...",
    "Calculating Similarity...",
    "Finding Best Matches...",
    "Preparing Recommendations..."

];

// ==============================
// Read User Preferences
// ==============================

function getUserPreferences(){

    return{

        category:categorySelect.value,

        level:levelSelect.value,

        duration:durationSelect.value,

        mood:moodSelect.value

    };

}

// ==============================
// Loader
// ==============================

function showLoader(){

    loaderSection.classList.remove("hidden");

    resultContainer.innerHTML="";

}

function hideLoader(){

    loaderSection.classList.add("hidden");

}

// ==============================
// Typing Animation
// ==============================

let typingIndex = 0;

function startTyping(){

    typingText.textContent=
    loadingMessages[typingIndex];

    typingIndex++;

    if(typingIndex>=loadingMessages.length){

        typingIndex=0;

    }

}

// ==============================
// Recommendation Card
// ==============================

function createRecommendationCard(course){

    return `

<div class="recommendationCard fadeIn">

<div class="matchBadge badgeGlow">

${course.score}%

</div>

<h2>

${course.title}

</h2>

<p>

${course.description}

</p>

<div class="tags">

${generateTags(course)

.map(tag=>`<span class="tag">${tag}</span>`)

.join("")}

</div>

<div class="scoreSection">

<div class="scoreTitle">

<span>

Similarity Score

</span>

<span>

${course.score}%

</span>

</div>

<div class="progress">

<div

class="progressFill"

style="--score:${course.score}%">

</div>

</div>

</div>

<div class="reason">

<h4>

Why Recommended?

</h4>

<p>

${course.reason}

</p>

</div>

<ul class="features">

<li>

<i class="fas fa-check-circle"></i>

${getMatchLabel(course.score)}

</li>

<li>

<i class="fas fa-clock"></i>

${course.duration}

Course

</li>

<li>

<i class="fas fa-layer-group"></i>

${course.level}

Level

</li>

<li>

<i class="fas fa-folder-open"></i>

${course.category}

</li>

</ul>

</div>

`;

}

// ==============================
// Render Recommendations
// ==============================

function renderRecommendations(recommendations){

    resultContainer.innerHTML="";

    recommendations.forEach(course=>{

        resultContainer.innerHTML+=

        createRecommendationCard(course);

    });

}

// ==============================
// AI Recommendation Process
// ==============================

function recommendCourses(){

    const user=

    getUserPreferences();

    showLoader();

    let index=0;

    const animation=

    setInterval(()=>{

        typingText.textContent=

        loadingMessages[index];

        index++;

        if(index>=loadingMessages.length){

            index=0;

        }

    },500);

    setTimeout(()=>{

        clearInterval(animation);

        hideLoader();

        const recommendations=

        getRecommendations(user);

        renderRecommendations(

        recommendations

        );

        resultContainer.scrollIntoView({

            behavior:"smooth"

        });

    },2500);

}

// ==============================
// Button Events
// ==============================

recommendBtn.addEventListener(

"click",

recommendCourses

);
// ============================================
// AI RECOMMENDATION ENGINE
// app.js
// PART 5B
// ============================================

// ==============================
// Theme Toggle
// ==============================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("light")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

});

// ==============================
// Reset Filters
// ==============================

function resetSelections() {

    categorySelect.selectedIndex = 0;
    levelSelect.selectedIndex = 0;
    durationSelect.selectedIndex = 0;
    moodSelect.selectedIndex = 0;

    resultContainer.innerHTML = "";

    loaderSection.classList.add("hidden");

}

resetBtn.addEventListener(

    "click",

    resetSelections

);

// ==============================
// Recommendation Statistics
// ==============================

function displayStatistics(recommendations){

    const stats =

    getRecommendationStats(recommendations);

    console.log("Recommendations:",stats.totalRecommendations);

    console.log("Average Score:",stats.averageScore);

}

// ==============================
// High Match Animation
// ==============================

function animateBestCard(){

    const firstCard =

    document.querySelector(".recommendationCard");

    if(!firstCard) return;

    firstCard.classList.add("glow");

    setTimeout(()=>{

        firstCard.classList.remove("glow");

    },3000);

}

// ==============================
// Progress Bar Animation
// ==============================

function animateProgressBars(){

    const bars =

    document.querySelectorAll(".progressFill");

    bars.forEach(bar=>{

        const score =

        bar.style.getPropertyValue("--score");

        bar.style.width="0";

        setTimeout(()=>{

            bar.style.width=score;

        },200);

    });

}

// ==============================
// Display Recommendations
// ==============================

const originalRender = renderRecommendations;

renderRecommendations = function(recommendations){

    originalRender(recommendations);

    displayStatistics(recommendations);

    animateProgressBars();

    animateBestCard();

};

// ==============================
// Keyboard Shortcut
// Press Enter to Recommend
// ==============================

document.addEventListener(

"keydown",

function(event){

    if(event.key==="Enter"){

        recommendCourses();

    }

});

// ==============================
// Welcome Message
// ==============================

window.addEventListener(

"load",

function(){

    console.log(

        "AI Recommendation Engine Ready"

    );

});

// ==============================
// Smooth Card Hover Effect
// ==============================

document.addEventListener(

"mouseover",

function(e){

    const card =

    e.target.closest(".recommendationCard");

    if(card){

        card.style.transform=

        "translateY(-8px) scale(1.02)";

    }

});

document.addEventListener(

"mouseout",

function(e){

    const card=

    e.target.closest(".recommendationCard");

    if(card){

        card.style.transform="";

    }

});

// ==============================
// Future Enhancement Placeholder
// ==============================

function saveRecentRecommendation(course){

    localStorage.setItem(

        "lastRecommendation",

        JSON.stringify(course)

    );

}

function loadRecentRecommendation(){

    const data =

    localStorage.getItem(

        "lastRecommendation"

    );

    if(data){

        console.log(

            "Last Recommendation:",

            JSON.parse(data)

        );

    }

}

loadRecentRecommendation();

// ==============================
// End of app.js
// ==============================
