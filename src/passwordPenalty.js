/**
 * Calculates the sum of penalty points for a given password.
 * Double characters like `aa` count as 1 penalty point, triples and more are 2 points.
 * It returns the sum of penalty points for a password or 0.
 * @param {string} password
 * @returns {number}
 */
export default function penaltyPoints(password) {
  const password = String(password);
  let points = 0;
  let streak = 1;
  for (i = 1; i < password.length; i++) {
    if (password[i] === password[i - 1]) {
      streak++;
    }

    if (streak == 2) points += streak;
  }
  return points;
}
