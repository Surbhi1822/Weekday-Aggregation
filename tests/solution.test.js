const solution = require("../src/solution");

test("All days are present", () => {
  const input = {
    "2020-01-01": 4,
    "2020-01-02": 4,
    "2020-01-03": 6,
    "2020-01-04": 8,
    "2020-01-05": 2,
    "2020-01-06": -6,
    "2020-01-07": 2,
    "2020-01-08": -2
  };

  expect(solution(input)).toEqual({
    Mon: -6,
    Tue: 2,
    Wed: 2,
    Thu: 4,
    Fri: 6,
    Sat: 8,
    Sun: 2
  });
});

test("Missing Thu and Fri (linear interpolation)", () => {
  const input = {
    "2020-01-01": 6,
    "2020-01-04": 12,
    "2020-01-05": 14,
    "2020-01-06": 2,
    "2020-01-07": 4
  };

  expect(solution(input)).toEqual({
    Mon: 2,
    Tue: 4,
    Wed: 6,
    Thu: 8,
    Fri: 10,
    Sat: 12,
    Sun: 14
  });
});

test("Only one date per weekday (full week)", () => {
  const input = {
    "2023-01-02": 1,
    "2023-01-03": 2,
    "2023-01-04": 3,
    "2023-01-05": 4,
    "2023-01-06": 5,
    "2023-01-07": 6,
    "2023-01-08": 7
  };

  expect(solution(input)).toEqual({
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
    Sun: 7
  });
});

test("Multiple dates falling on same weekday", () => {
  const input = {
    "2023-01-02": 5,
    "2023-01-09": 10,
    "2023-01-03": 2,
    "2023-01-10": 3,
    "2023-01-08": 7
  };

  expect(solution(input)).toEqual({
    Mon: 15,
    Tue: 5,
    Wed: 5.4,
    Thu: 5.8,
    Fri: 6.2,
    Sat: 6.6,
    Sun: 7
  });
});

test("Negative values with guaranteed Mon and Sun", () => {
  const input = {
    "2023-01-02": -10,
    "2023-01-08": -20
  };

  expect(solution(input)).toEqual({
    Mon: -10,
    Tue: -11.666666666666666,
    Wed: -13.333333333333334,
    Thu: -15,
    Fri: -16.666666666666668,
    Sat: -18.333333333333336,
    Sun: -20
  });
});

test("Very large integer values", () => {
  const input = {
    "2023-01-02": 1000000,
    "2023-01-08": -1000000
  };

  const result = solution(input);

  expect(result.Mon).toBe(1000000);
  expect(result.Sun).toBe(-1000000);
  expect(result.Tue).toBeCloseTo(666666.6666666666, 8);
  expect(result.Wed).toBeCloseTo(333333.3333333333, 8);
  expect(result.Thu).toBeCloseTo(0, 8);
  expect(result.Fri).toBeCloseTo(-333333.3333333333, 8);
  expect(result.Sat).toBeCloseTo(-666666.6666666666, 8);

});

