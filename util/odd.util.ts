import currency from 'currency.js'
export class OddUtil {
  // Ref: Bunhung
  static betRatePercentNumber(
    numberOfItem: number,
    numberOfParticipant: number
  ) {
    return new currency((numberOfItem / numberOfParticipant) * 100, {
      precision: 0,
    }).value
  }
  // Ref: Mizuho (ex: Odds of item A = 16 * (1 - 0.2) / 4 = 3.2)
  static percentOfOdds(
    numberOfBet: number,
    totalBet: number,
    marginRate: number
  ) {
    return (totalBet * (1 - marginRate)) / numberOfBet
  }
}
