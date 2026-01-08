# Weekday Aggregation & Interpolation

## Overview

This project aggregates date-based numeric values by weekday (`Mon`–`Sun`).  
If a weekday is missing, its value is computed using **linear interpolation** between the nearest known weekdays.

The core logic is implemented as a **pure function**, supported by automated tests, and can also be executed directly from the console.

---

## Input & Output

- **Input:**  
  An object where keys are dates in `YYYY-MM-DD` format and values are integers.

- **Output:**  
  An object with exactly seven keys (`Mon` to `Sun`) containing aggregated or interpolated values.

---

## Assumptions

Based on the problem statement:

- **Monday and Sunday are always present** in the input.
- Missing weekdays occur **only between known weekdays**.
- There is no scenario where all weekdays are missing.

These guarantees allow deterministic interpolation.

---

## Solution Approach

### 1. Date to Weekday Mapping

Each date string is converted into a JavaScript `Date` object.  
The weekday index is adjusted so that:

```
Mon → 0, Tue → 1, ... Sun → 6
```

---

### 2. Weekday Aggregation

- Initialize all weekdays with `null`
- Iterate over input entries
- For each date:
  - Determine its weekday
  - Add its value to that weekday
- If multiple dates fall on the same weekday, their values are summed

---

### 3. Filling Missing Weekdays (Linear Interpolation)

For any weekday with no value:

- Locate the nearest previous weekday with a value
- Locate the nearest next weekday with a value
- Fill missing values using linear interpolation

Interpolation formula:

```
step = (nextValue - previousValue) / gap
filledValue = previousValue + step × distance
```

This handles single or multiple consecutive missing weekdays correctly.

---

## Floating-Point Precision

JavaScript uses IEEE-754 floating-point arithmetic, which can introduce very small rounding differences during division.

To handle this safely:

- Tests use tolerance-based assertions (`toBeCloseTo`)
- This avoids false failures while preserving numerical correctness

---

## Time & Space Complexity

- **Time Complexity:**  
  `O(n)` where `n` is the number of input dates  
  (weekday interpolation is constant time)

- **Space Complexity:**  
  `O(1)` — only seven weekday values are stored

---

## Running from the Console

An optional runner file is included to allow manual execution.

1. Use or update input in `index.js`

2. Run:

```bash
node index.js
```

---

## Running Tests

```bash
npm install
npm test
```

---

## Notes

- The core logic is written as a pure, reusable function
- Automated tests validate correctness and edge cases
- Numerical precision is handled using tolerance-based testing
- The solution is deterministic, efficient, and interview-ready
