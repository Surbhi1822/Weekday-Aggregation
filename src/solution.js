function solution(D) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Initialize result with nulls
  const result = Object.fromEntries(days.map(d => [d, null]));

  // Convert date string to weekday name
  const getDayName = (dateStr) => {
    const date = new Date(dateStr);
    // JS: Sun=0, Mon=1 → shift so Mon=0
    return days[(date.getDay() + 6) % 7];
  };

  // Aggregate values by weekday
  for (const [date, value] of Object.entries(D)) {
    const day = getDayName(date);
    result[day] = (result[day] ?? 0) + value;
  }

  // Fill missing weekdays using linear interpolation
  for (let i = 0; i < days.length; i++) {
    if (result[days[i]] !== null) continue;

    let start = i - 1;
    while (result[days[start]] === null) start--;

    let end = i + 1;
    while (result[days[end]] === null) end++;

    const gap = end - start;
    const step =
      (result[days[end]] - result[days[start]]) / gap;

    for (let j = start + 1; j < end; j++) {
      result[days[j]] =
        result[days[start]] + step * (j - start);
    }

    i = end - 1; // skip processed range
  }

  return result;
}

module.exports = solution;
