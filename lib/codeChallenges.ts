export interface CodeChallenge {
  id: string;
  title: string;
  language: "python" | "go";
  statement: string;
  examples: { input: string; output: string }[];
  solutionAscii?: string;
  starterCode: string;
  hints: string[];
  timeLimitMinutes: number;
}

export const codeChallenges: CodeChallenge[] = [
  {
    id: "two-sum",
    title: "Two Sum",
    language: "python",
    statement:
      "Given an array of integers `nums` and an integer `target`, return indices of the two numbers that add up to `target`. Assume exactly one solution.",
    examples: [
      { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]" },
      { input: "nums = [3, 2, 4], target = 6", output: "[1, 2]" },
    ],
    solutionAscii: `  nums[i] + nums[j] == target
  Use a map: value -> index
  For each num, check if (target - num) is in map; else store num -> i`,
    starterCode: `def two_sum(nums: list[int], target: int) -> list[int]:
    # your code
    pass`,
    hints: [
      "Use a dict mapping value -> index.",
      "One pass: for each num, if (target - num) in map, return [map[target-num], i].",
    ],
    timeLimitMinutes: 10,
  },
  {
    id: "freq-count",
    title: "Frequency count",
    language: "python",
    statement:
      "Given a list of strings, return a dict mapping each string to its count (how many times it appears).",
    examples: [
      { input: '["a", "b", "a", "c", "a"]', output: '{"a": 3, "b": 1, "c": 1}' },
    ],
    solutionAscii: `  for s in words:
      count[s] = count.get(s, 0) + 1`,
    starterCode: `def freq_count(words: list[str]) -> dict[str, int]:
    # your code
    pass`,
    hints: ["Use a dict; for each word, increment count[word].", "dict.get(word, 0) + 1"],
    timeLimitMinutes: 5,
  },
  {
    id: "go-two-sum",
    title: "Two Sum (Go)",
    language: "go",
    statement:
      "Given a slice of integers and target, return two indices whose values sum to target. Assume exactly one solution.",
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]" },
    ],
    solutionAscii: `  map[int]int: value -> index
  for i, n := range nums { if j, ok := m[target-n]; ok { return []int{j,i} }; m[n]=i }`,
    starterCode: `func twoSum(nums []int, target int) []int {
    // your code
    return nil
}`,
    hints: ["Use map[int]int. In one pass, check target-n then store n->i."],
    timeLimitMinutes: 10,
  },
  {
    id: "valid-brackets",
    title: "Valid parentheses",
    language: "python",
    statement: "Given a string s containing only '(', ')', '{', '}', '[', ']', determine if the input is valid: open brackets closed by same type and in correct order.",
    examples: [
      { input: "s = '()'", output: "True" },
      { input: "s = '()[]{}'", output: "True" },
      { input: "s = '(]'", output: "False" },
    ],
    solutionAscii: `  Use a stack: for each char, if open push; if close, pop and check match
  Map closing -> opening: }->{, ]->[, )->(
  Valid iff stack empty at end`,
    starterCode: `def is_valid(s: str) -> bool:
    # your code
    return False`,
    hints: ["Use a list as stack: append for open, pop for close.", "Check that popped bracket matches the closing one."],
    timeLimitMinutes: 10,
  },
  {
    id: "api-parse",
    title: "Parse JSON and return field",
    language: "python",
    statement: "Given a JSON string representing an object, parse it and return the value of a given key. If key is missing return None. Handle invalid JSON (return None).",
    examples: [
      { input: 'json_str=\'{"name":"Alice","age":30}\', key="name"', output: '"Alice"' },
      { input: 'json_str=\'{"a":1}\', key="b"', output: "None" },
    ],
    solutionAscii: `  import json
  try: data = json.loads(json_str); return data.get(key)
  except json.JSONDecodeError: return None`,
    starterCode: `def get_field(json_str: str, key: str):
    # your code
    return None`,
    hints: ["json.loads() parses a string; .get(key) returns None if missing.", "Wrap in try/except for JSONDecodeError."],
    timeLimitMinutes: 8,
  },
];

