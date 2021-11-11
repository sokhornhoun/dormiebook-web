
export class OddUtil {
  // Ref: Bunhung
  static betRatePercentNumber(numberOfItem: number, numberOfParticipant: number) {
    return ((numberOfItem / numberOfParticipant) * 100);
  }
  // Ref: Mizuho (ex: Odds of item A = 16 * (1 - 0.2) / 4 = 3.2)
  static percentOfOdds(numberOfBet: number, totalBet: number, marginRate: number) {
    return totalBet * (1 - marginRate) / numberOfBet
  }
}
