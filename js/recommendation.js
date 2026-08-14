// ============================================
// AI RECOMMENDATION ENGINE
// recommendation.js
// ============================================

// Weight Configuration

const WEIGHTS = {

    category: 40,
    level: 25,
    duration: 15,
    mood: 20

};

// Calculate Similarity Score

function calculateSimilarity(user, item) {

    let score = 0;

    if (user.category === item.category) {
        score += WEIGHTS.category;
    }

    if (user.level === item.level) {
        score += WEIGHTS.level;
    }

    if (user.duration === item.duration) {
        score += WEIGHTS.duration;
    }

    if (user.mood === item.mood) {
        score += WEIGHTS.mood;
    }

    return score;
}

// Generate Recommendation Reason

function generateReason(user, item) {

    let reasons = [];

    if (user.category === item.category) {
        reasons.push("matches your preferred category");
    }

    if (user.level === item.level) {
        reasons.push("fits your skill level");
    }

    if (user.duration === item.duration) {
        reasons.push("matches your preferred learning duration");
    }

    if (user.mood === item.mood) {
        reasons.push("aligns with your current learning mood");
    }

    if (reasons.length === 0) {

        return "Recommended because it is closely related to your interests.";

    }

    return "Recommended because it " + reasons.join(", ") + ".";
}

// Create Recommendation Object

function buildRecommendation(user, item) {

    const score = calculateSimilarity(user, item);

    return {

        ...item,

        score: score,

        reason: generateReason(user, item)

    };

}

// Get Top Recommendations

function getRecommendations(userPreferences) {

    let results = [];

    courses.forEach(course => {

        results.push(

            buildRecommendation(
                userPreferences,
                course
            )

        );

    });

    results.sort((a, b) => b.score - a.score);

    return results.slice(0, 3);
}

// Get Best Recommendation

function getBestRecommendation(userPreferences) {

    const recommendations =
        getRecommendations(userPreferences);

    return recommendations[0];

}

// Create Match Label

function getMatchLabel(score) {

    if (score >= 90) {
        return "Perfect Match";
    }

    if (score >= 70) {
        return "Excellent Match";
    }

    if (score >= 50) {
        return "Good Match";
    }

    if (score >= 30) {
        return "Relevant Match";
    }

    return "Explore Option";

}

// Generate Tags

function generateTags(item) {

    return [

        item.category,
        item.level,
        item.duration,
        item.mood

    ];

}

// Recommendation Statistics

function getRecommendationStats(recommendations) {

    const totalScore =
        recommendations.reduce(
            (sum, item) => sum + item.score,
            0
        );

    const averageScore =
        Math.round(
            totalScore / recommendations.length
        );

    return {

        totalRecommendations:
            recommendations.length,

        averageScore

    };

}

// Search Recommendations

function searchRecommendations(keyword) {

    keyword = keyword.toLowerCase();

    return courses.filter(course =>

        course.title
            .toLowerCase()
            .includes(keyword)

        ||

        course.category
            .toLowerCase()
            .includes(keyword)

        ||

        course.description
            .toLowerCase()
            .includes(keyword)

    );

}

// Filter By Category

function filterByCategory(category) {

    return courses.filter(

        course =>
            course.category === category

    );

}

// Filter By Level

function filterByLevel(level) {

    return courses.filter(

        course =>
            course.level === level

    );

}

// Filter By Mood

function filterByMood(mood) {

    return courses.filter(

        course =>
            course.mood === mood

    );

}

// Utility

function percentage(score) {

    return Math.min(
        Math.max(score, 0),
        100
    );

}