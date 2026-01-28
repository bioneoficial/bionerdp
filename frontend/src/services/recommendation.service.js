const getRecommendations = (
  formData = { selectedPreferences: [], selectedFeatures: [] },
  products
) => {
  const { selectedPreferences = [], selectedFeatures = [], selectedRecommendationType } = formData;

  if (selectedPreferences.length === 0 && selectedFeatures.length === 0) {
    return [];
  }

  const preferencesSet = new Set(selectedPreferences);
  const featuresSet = new Set(selectedFeatures);
  
  let maxScore = 0;
  const productsWithScore = [];

  for (const product of products) {
    let score = 0;

    for (const pref of product.preferences) {
      if (preferencesSet.has(pref)) score++;
    }

    for (const feat of product.features) {
      if (featuresSet.has(feat)) score++;
    }

    if (score > 0) {
      productsWithScore.push({ ...product, score });
      maxScore = Math.max(maxScore, score);
    }
  }

  if (productsWithScore.length === 0) return [];

  if (selectedRecommendationType === 'SingleProduct') {
    for (let i = productsWithScore.length - 1; i >= 0; i--) {
      if (productsWithScore[i].score === maxScore) {
        return [productsWithScore[i]];
      }
    }
  }

  return productsWithScore;
};

const recommendationService = { getRecommendations };

export default recommendationService;
