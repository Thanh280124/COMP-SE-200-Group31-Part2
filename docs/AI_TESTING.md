# AI-Assisted Testing - Group 31

## 1. AI Tool

- Tool: OpenAI ChatGPT
- Model: GPT-6.2
- Date: 2 December 2026
- Course: COMP.SE.200 Software Testing
- Assignment: Practical Assignment Part 2
- Group: 31

## 2. Purpose

AI was used to generate additional test designs for
chunk.js and toNumber.js.

The AI-generated suites are maintained separately
from the Phase 1 based suites to enable comparison.

The objectives were to:

- Explore additional edge cases.
- Improve statement and branch coverage.
- Identify potential defects.
- Evaluate the correctness of AI-generated tests.
- Compare AI-generated and Phase 1 based tests.
- Evaluate the usefulness and limitations of AI.

## 3. Actual AI Interaction

The AI received the project context, original
function implementations, existing Phase 1 test
designs and initial test execution results.

The user requested continuation of the testing
assignment after completing Phase 1 test execution.

ChatGPT generated additional Jest test cases
covering edge cases, boundary values, type coercion,
object conversion and behavioural properties.

The AI therefore had access to previous findings,
including the known chunk.js defect.

This was not a blind or independent experiment.

## 4. AI Generation Task

The following describes the generation task.
It is a reconstructed summary, not a verbatim prompt.

> Generate additional Jest tests for chunk.js and
> toNumber.js.
>
> Keep the AI-generated suites separate from the
> Phase 1 based suites.
>
> Focus on additional edge cases, boundary values,
> special JavaScript types, input immutability,
> object conversion and behavioural invariants.
>
> Use explicit expected results.
>
> Do not modify the original source code or change
> expected results merely to make failing tests pass.

The actual user request initiating this stage was:

> done, let's continue

This means that the previous implementation stage
was completed and the testing work should continue.

The generation task was established through the
preceding conversation rather than a standalone prompt.

## 5. Generated Test Suites

| Function    | File                         | Generated tests |
| ----------- | ---------------------------- | --------------: |
| chunk.js    | tests/ai/chunk.ai.test.js    |              12 |
| toNumber.js | tests/ai/toNumber.ai.test.js |              12 |
| Total       |                              |              24 |

### 5.1 chunk.js

| Test ID  | Testing objective                | Result |
| -------- | -------------------------------- | ------ |
| AI-CH-01 | Default chunk size               | FAIL   |
| AI-CH-02 | Size equals array length         | PASS   |
| AI-CH-03 | Fractional chunk size            | FAIL   |
| AI-CH-04 | Null input                       | PASS   |
| AI-CH-05 | Undefined input                  | PASS   |
| AI-CH-06 | NaN chunk size                   | PASS   |
| AI-CH-07 | Numeric string chunk size        | FAIL   |
| AI-CH-08 | Nested array preservation        | PASS   |
| AI-CH-09 | Object reference preservation    | PASS   |
| AI-CH-10 | Input immutability               | PASS   |
| AI-CH-11 | Duplicate element preservation   | FAIL   |
| AI-CH-12 | Flattened result preserves input | FAIL   |

### 5.2 toNumber.js

| Test ID  | Testing objective              | Result |
| -------- | ------------------------------ | ------ |
| AI-TN-01 | Binary string conversion       | PASS   |
| AI-TN-02 | Octal string conversion        | PASS   |
| AI-TN-03 | Invalid signed hexadecimal     | PASS   |
| AI-TN-04 | Symbol conversion              | PASS   |
| AI-TN-05 | Undefined conversion           | PASS   |
| AI-TN-06 | Boolean false conversion       | PASS   |
| AI-TN-07 | Negative zero preservation     | PASS   |
| AI-TN-08 | Scientific notation            | PASS   |
| AI-TN-09 | Object valueOf conversion      | PASS   |
| AI-TN-10 | Object toString conversion     | PASS   |
| AI-TN-11 | Multi-element array conversion | PASS   |
| AI-TN-12 | Number.MAX_VALUE preservation  | PASS   |

## 6. Test Oracle

The expected results were derived from:

- The documented purpose of each function.
- JavaScript numeric conversion semantics.
- Expected array partitioning behaviour.
- Boundary value analysis.
- Input immutability and reference preservation.
- Source inspection for special input handling.

### 6.1 chunk.js Oracle

The function is expected to partition an array
into consecutive chunks while preserving the
original elements and their order.

The final chunk may contain fewer elements
than the requested chunk size.

For valid positive chunk sizes, flattening the
result should reproduce the original array.

AI-CH-12 checks this invariant using a fixed
input example. It is not automated randomized
property-based testing.

The expected results for special inputs such
as null, undefined, NaN and numeric strings
were informed by source inspection.

These are robustness tests and should not be
treated as independently documented API
guarantees without further contract validation.

### 6.2 toNumber.js Oracle

Expected results were based on JavaScript
numeric conversion rules and the intended
behaviour of the library.

Examples:

- Binary string 0b1010 converts to 10.
- Octal string 0o17 converts to 15.
- Scientific notation 1.5e3 converts to 1500.
- Invalid numeric strings produce NaN.
- Negative zero remains negative zero.
- Objects may be converted through valueOf
  or toString.

Symbol handling follows the library-specific
behaviour rather than the native Number()
function, which throws for Symbol inputs.

The function performs numeric conversion.
It does not validate monetary amounts or
guarantee currency-specific rounding.

## 7. Validation and review status

The generated test suites were executed locally
using Jest.

The execution results and coverage summaries
were collected and analysed.

### Completed Activities

- [X] Generate separate AI test suites.
- [X] Execute all 24 AI-generated tests.
- [X] Collect AI-only coverage.
- [X] Collect combined coverage.
- [X] Compare execution results.
- [X] Investigate all five failed AI tests.
- [X] Associate observed failures with BUG-001.

### Assertion review and remaining verification

A final documentation review checked the recorded results against the repository and identified the following oracle considerations:

- The fixed-input flattening invariant (AI-CH-12) is appropriate for positive integer chunk sizes; it is not randomized property-based testing.
- Default, fractional, string and null-like inputs require care when distinguishing documented behaviour from robustness assumptions.
- Symbol conversion in `toNumber` follows the library-specific contract, not native `Number(Symbol())` behaviour.
- The five AI failures are consistent with BUG-001; they do not establish five distinct defects. `chunk` also depends on `slice`, so boundary failures require separate analysis.
- The later `add` tests AD-08–AD-12 assume string coercion or rejection beyond the documented numeric parameter types. Treat these as robustness/application-compatibility findings unless an independent contract supports them.

The repository records execution and failure investigation, but does not establish that the students independently reviewed every assertion or recorded every correction. No systematic human review time or quantified time saving is available. The students must verify the assumptions and disclose any actual corrections or additional AI use before submitting the report. This documentation review is not a substitute for their independent validation.

## 8. Phase 1 Baseline

| Metric                       | Phase 1 result |
| ---------------------------- | -------------: |
| Test suites                  |              2 |
| Total tests                  |             22 |
| Passed tests                 |             15 |
| Failed tests                 |              7 |
| Pass rate                    |         68.18% |
| Execution rate               |           100% |
| Statement coverage           |         46.51% |
| Branch coverage              |         33.33% |
| Function coverage            |         27.27% |
| Line coverage                |         47.05% |
| Coveralls aggregate coverage |        40.491% |

All 22 planned Phase 1 test cases were executed.

## 9. AI-Generated Test Results

Execution date: 2 December 2026

### 9.1 Test Environment

- Operating system: Windows 11
- Node.js: v22.13.0
- npm: 10.9.2
- Jest: 30.5.2

### 9.2 Test Execution Commands

AI-only execution:

    npm test -- tests/ai/

AI-only coverage:

    npm run test:coverage -- tests/ai/ --coverageDirectory=coverage/ai-only

Combined coverage (reproducing only the four comparison suites in the completed repository):

    npm run test:coverage -- tests/manual/ tests/ai/ --coverageDirectory=coverage/comparison

At the original comparison stage, `npm run test:coverage` was sufficient because the other eight suites had not yet been added. The coverage configuration includes all ten selected source files in each comparison run.

### 9.3 Test Execution Summary

| Metric             | Phase 1 Only | AI Only | Combined |
| ------------------ | -----------: | ------: | -------: |
| Test suites        |            2 |       2 |        4 |
| Total tests        |           22 |      24 |       46 |
| Passed tests       |           15 |      19 |       34 |
| Failed tests       |            7 |       5 |       12 |
| Pass rate          |       68.18% |  79.17% |   73.91% |
| Statement coverage |       46.51% |  47.67% |   47.67% |
| Branch coverage    |       33.33% |  43.58% |   43.58% |
| Function coverage  |       27.27% |  27.27% |   27.27% |
| Line coverage      |       47.05% |  48.23% |   48.23% |

### 9.4 AI Test Execution by Function

| Function    | Total | Passed | Failed |
| ----------- | ----: | -----: | -----: |
| chunk.js    |    12 |      7 |      5 |
| toNumber.js |    12 |     12 |      0 |
| Total       |    24 |     19 |      5 |

All 24 AI-generated test cases were executed.

### 9.5 Coverage Improvement

Compared with the Phase 1 baseline, the AI-generated
tests achieved:

- Statement coverage: +1.16 percentage points.
- Branch coverage: +10.25 percentage points.
- Function coverage: no improvement.
- Line coverage: +1.18 percentage points.
- One additional covered statement.
- Eight additional covered branches.
- One additional covered line.

| Metric             | Phase 1 | AI Only | Combined |
| ------------------ | ------: | ------: | -------: |
| Covered statements |   40/86 |   41/86 |    41/86 |
| Covered branches   |   26/78 |   34/78 |    34/78 |
| Covered functions  |    3/11 |    3/11 |     3/11 |
| Covered lines      |   40/85 |   41/85 |    41/85 |

### 9.6 Coverage Overlap

The AI-only and combined test executions produced
identical aggregate coverage results.

Adding the Phase 1 tests to the AI-generated
suite did not increase the measured coverage
totals.

However, identical coverage does not mean that
the test suites are equivalent in terms of input
data, assertions, business relevance or defect
detection.

### 9.7 Failed AI Test Cases

| Test ID  | Observed failure                         | Related defect |
| -------- | ---------------------------------------- | -------------- |
| AI-CH-01 | Previous chunks overwritten              | BUG-001        |
| AI-CH-03 | Previous chunks overwritten              | BUG-001        |
| AI-CH-07 | Previous chunks overwritten              | BUG-001        |
| AI-CH-11 | Duplicate elements lost                  | BUG-001        |
| AI-CH-12 | Flattened result loses original elements | BUG-001        |

All five failed AI-generated tests are consistent
with the previously confirmed chunk overwriting
defect.

No new distinct defect was identified during
this AI-generated test execution.

The fractional and numeric string size tests
also exercise input normalization behaviour.

All 12 AI-generated tests for toNumber.js passed.

### 9.8 Additional Defect Evidence

Test case: AI-CH-12

Input:

    chunk([10, 20, 30, 40, 50, 60], 2).flat()

Expected result:

    [10, 20, 30, 40, 50, 60]

Actual result:

    [50, 60]

The result demonstrates that original input
elements are lost during chunk generation.

The result index, resIndex, is initialized
to zero but is never incremented.

Consequently, subsequent chunks overwrite
previously generated chunks.

This is consistent with BUG-001.

The original source code remains unchanged.

### 9.9 Scope of the historical comparison

At the time of this experiment, only `chunk.js` and `toNumber.js` had dedicated suites. The 80% overall statement and branch coverage targets had not yet been reached. These figures are historical comparison results, not the final project results. All ten selected functions now have dedicated test suites (see Section 16).

## 10. Comparison

### 10.1 Comprehensiveness

The Phase 1 based tests focus on the original
e-commerce scenarios and planned functional
requirements.

The AI-generated tests explore additional
technical edge cases, including:

- Alternative numeric representations.
- Special JavaScript values.
- Object conversion.
- Default parameters.
- Input normalization.
- Nested arrays.
- Object references.
- Input immutability.
- Behavioural invariants.

The AI-generated tests therefore broadened
the technical input space.

### 10.2 Defect Detection

The Phase 1 based tests produced seven failures,
while the AI-generated tests produced five failures.

The AI-generated tests increased branch coverage
but did not identify a new distinct defect.

The five AI-generated failures provided additional
evidence of BUG-001.

The Phase 1 tests also exposed unexpected undefined
elements when the chunk size exceeds the remaining
array length.

At the comparison stage, a boundary-handling defect in `slice.js` was suspected. Later direct tests reproduced the out-of-bounds behaviour; see the slice test suite and its evidence. This later finding is not a new defect discovered by the original AI experiment.

### 10.3 Pass Rate Interpretation

The AI-generated suite achieved a higher pass rate
than the Phase 1 based suite.

This does not demonstrate that AI-generated tests
are inherently better.

The Phase 1 tests focus on business-relevant
behaviour, while the AI-generated tests explore
additional edge cases and JavaScript conversion
semantics.

Several AI-generated chunk tests exercise cases
that do not trigger the known overwriting defect.

A higher pass rate does not necessarily indicate
a more effective test suite.

Similarly, multiple failed tests do not necessarily
represent multiple distinct defects.

### 10.4 Coverage

The AI-generated tests improved branch coverage
from 33.33% to 43.58%.

Statement coverage increased from 46.51%
to 47.67%.

The combined test suites did not increase
coverage beyond the AI-only execution.

Coverage is an execution metric and does not
guarantee software correctness.

For example, chunk.js achieved 100% statement
coverage during Phase 1 while still producing
seven failed tests.

### 10.5 Understandability

The generated suites use descriptive test names,
explicit expected results and consistent test IDs.

Most tests use simple Jest assertions.

Some tests require additional knowledge of
JavaScript semantics, including:

- Object.is and negative zero.
- Symbol handling.
- Object-to-primitive conversion.
- Array flattening.
- Numeric type coercion.

These cases require human review to ensure that
the test oracle is correct and understandable.

### 10.6 Workload

AI generated the additional test code and
suggested test objectives.

The student implemented the generated suites
in the repository, executed the tests and
collected the results.

AI also assisted in analysing the failures
and comparing coverage results.

Actual human effort was not measured
systematically during this stage.

Therefore, no quantitative claim about
time savings can be made.

### 10.7 Correctness and Usefulness

The generated tests were executable using
the existing Jest configuration.

They provided additional coverage and
reproducible evidence of the known defect.

However, successful execution alone does
not prove that every generated assertion
is correct.

Robustness tests outside the documented
parameter types require additional
contract validation.

### 10.8 Comparison Limitations

The AI had access to the source code,
existing test designs and previously
identified defects.

Therefore, the comparison was not a blind
or fully independent experiment.

The two approaches also used different
numbers of test cases.

The results should not be generalized
as proof that AI-generated testing is
superior to human-designed testing.

## 11. AI Transparency

ChatGPT also assisted in translating the existing
Phase 1 test designs into executable Jest code.

Therefore, the Phase 1 based suites represent
the group's previously designed test cases,
with AI-assisted implementation.

The AI-generated suites represent additional
test designs proposed by ChatGPT.

This distinction must be maintained in the
final report.

The Phase 1 plan considered Claude for
additional testing assistance.

In practice, ChatGPT was used during this
implementation stage.

This change should be disclosed in the
final report.

The individual learning reflections must be
written independently without AI assistance.

## 12. Benefits and Limitations of AI

### Benefits

- Rapid generation of additional test cases.
- Suggestions for technical edge cases.
- Improved branch coverage.
- Assistance with failure analysis.
- Consistent test naming and structure.
- Assistance with technical documentation.

### Limitations

- Generated assertions require human validation.
- AI may rely too heavily on the implementation.
- Unsupported input behaviour may be assumed.
- Tests may duplicate existing objectives.
- Higher coverage does not guarantee correctness.
- Higher pass rates do not prove better testing.
- AI may overlook business-specific requirements.

## 13. Testing Evidence

| Evidence                    | Filename                            |
| --------------------------- | ----------------------------------- |
| AI-only local coverage      | 13-ai-only-local-coverage.png       |
| Combined local coverage     | 14-phase1-and-ai-local-coverage.png |
| GitHub Actions workflow     | 15-ai-tests-ci-workflow.png         |
| GitHub Actions test results | 16-ai-tests-ci-results.png          |
| Coveralls build             | 17-ai-tests-coveralls.png           |

These screenshots are present in `report-evidence/`. Baseline screenshots 08–12 provide the corresponding Phase 1 evidence. The final project evidence is listed in Section 16.

## 14. Project Links

GitHub Repository:
https://github.com/Thanh280124/COMP-SE-200-Group31-Part2

GitHub Actions:
https://github.com/Thanh280124/COMP-SE-200-Group31-Part2/actions

GitHub Issues:
https://github.com/Thanh280124/COMP-SE-200-Group31-Part2/issues

Coveralls:
https://coveralls.io/github/Thanh280124/COMP-SE-200-Group31-Part2

## 15. Conclusion

The AI-generated tests complemented the
Phase 1 based tests by exploring additional
technical edge cases and increasing coverage.

A total of 46 tests were executed across
the two selected functions.

Of these, 34 passed and 12 failed.

The five AI-generated failures were consistent
with the previously confirmed chunk overwriting
defect.

The results demonstrate that AI can support
test design and implementation, but human
validation remains necessary.

The remaining eight selected functions have since been tested. The historical comparison remains separate from the final project-wide results.

## 16. Final implementation status

The repository snapshot includes 12 suites covering all ten selected functions. The final recorded CI test summary and Coveralls build (commit dated 4 December 2026) show:

| Metric                             |   Final recorded result |
| ---------------------------------- | ----------------------: |
| Test suites                        | 12 (5 passed, 7 failed) |
| Tests                              |                     124 |
| Passed                             |                      97 |
| Failed                             |                      27 |
| Pass rate                          |                  78.23% |
| Execution rate (implemented tests) |                    100% |
| Statement coverage                 |          98.83% (85/86) |
| Branch coverage                    |          88.46% (69/78) |
| Function coverage                  |            100% (11/11) |
| Line coverage                      |          98.82% (84/85) |
| Coveralls aggregate coverage       |                 93.865% |

Evidence: [final CI results](../report-evidence/38-defaultTo-ci-results.png) and [final Coveralls build](../report-evidence/39-defaultTo-coveralls.png). These figures are transcribed from the recorded evidence, not from a new execution. Both Phase 1 coverage targets (80%) were exceeded. The 27 failures still require classification; coverage alone does not demonstrate production readiness. No E2E application testing was performed by these unit suites.
