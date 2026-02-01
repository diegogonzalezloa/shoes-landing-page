const getLevenshteinDistance = (a, b) => {
    // If one string is empty, the distance is the length of the other
    if (a.length === 0) return b.length;
    if (b.length === 0) return a.length;

    const matrix = [];

    // Initialize the matrix with row and column indices
    for (let i = 0; i <= b.length; i++) matrix[i] = [i];

    for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

    // Calculate distances
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1, // substitution
                    Math.min(
                        matrix[i][j - 1] + 1, // insertion
                        matrix[i - 1][j] + 1, // deletion
                    ),
                );
            }
        }
    }

    return matrix[b.length][a.length];
};

const fuzzySearch = (query, list, keys, maxWordDistance = 2) => {
    // Clean and split the query into individual words
    const queryWords = query.toLowerCase().split(/\s+/).filter(Boolean);

    const result = list.map((item) => {
        // Concatenate the requested properties
        const combinedString = keys
            .map((key) => (item[key] ? item[key].toString() : ""))
            .join(" ");

        // Split the combined item string into words
        const itemWords = combinedString
            .toLowerCase()
            .split(/\s+/)
            .filter(Boolean);

        // Check every word in the query
        let totalDistance = 0;

        // It is assumed that it's a match until failing to find a word
        const isMatch = queryWords.every((qWord) => {
            // Find the closest word in the item for this specific query word
            let bestWordDistance = Infinity;

            for (const iWord of itemWords) {
                const dist = getLevenshteinDistance(qWord, iWord);
                if (dist < bestWordDistance) {
                    bestWordDistance = dist;
                }
            }

            // If the best match for this word is too far off, this item fails
            if (bestWordDistance > maxWordDistance) {
                return false;
            }

            // Add to total score (lower is better)
            totalDistance += bestWordDistance;
            return true;
        });

        return { item, isMatch, totalDistance };
    });

    // Filter out non-matches and sort by best score
    return result
        .filter((result) => result.isMatch)
        .sort((a, b) => a.totalDistance - b.totalDistance)
        .map((result) => result.item);
};

export default fuzzySearch;
