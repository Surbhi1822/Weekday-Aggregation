const solution = require("./src/solution");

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

const output = solution(input);

console.log("Input:", input);
console.log("Output:", output);
