// Counts how many consecutive days (ending today or yesterday) had at
// least one word added. Used to show a lightweight "streak" like habit
// trackers do, computed entirely client-side from existing timestamps.
export function calculateStreak(words) {
  if (!words.length) return 0;

  const daysWithActivity = new Set(
    words.map((w) => new Date(w.createdAt).toDateString())
  );

  let streak = 0;
  const cursor = new Date();

  // If nothing was added today, the streak can still count as "alive"
  // through yesterday - it only breaks once a full day is missed.
  if (!daysWithActivity.has(cursor.toDateString())) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (daysWithActivity.has(cursor.toDateString())) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}
