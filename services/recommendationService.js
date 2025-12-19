class RecommendationService {
  static calculateScore(price) {
    return (100 / price).toFixed(2);
  }
}

module.exports = RecommendationService;
