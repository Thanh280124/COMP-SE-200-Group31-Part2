# Software Testing — Group 31 | Part 2

[![Coverage Status](https://coveralls.io/repos/github/Thanh280124/COMP-SE-200-Group31-Part2/badge.svg?branch=main)](https://coveralls.io/github/Thanh280124/COMP-SE-200-Group31-Part2?branch=main)

**Course:** COMP.SE.200 Software Testing, Tampere University (2026–2027)  
**Assignment:** Practical 1 — Part 2: Executing the tests  
**Group:** 31 — Pham Thanh and Georgios Malezoglou

## Purpose and scope

This project executes the unit testing portion of the Phase 1 test plan to assess whether the supplied JavaScript utility library is suitable for a food product e-commerce application. The original source library is tested using Jest, GitHub Actions and Coveralls.

The ten selected functions support three planned end-to-end scenarios. The application frontend, REST backend and external payment provider are not supplied and are not tested here. The `src/.internal/` directory is excluded from the test and coverage scope as required by the assignment; its helpers may execute indirectly as dependencies.

| Function | Scenario(s) | Test cases |
| --- | --- | ---: |
| `toNumber.js` | S1, S2, S3 | 24 |
| `filter.js` | S1 | 9 |
| `chunk.js` | S1 | 22 |
| `isEmpty.js` | S1, S2, S3 | 10 |
| `add.js` | S2 | 13 |
| `countBy.js` | S3 | 8 |
| `reduce.js` | S2 | 6 |
| `every.js` | S1, S3 | 9 |
| `defaultTo.js` | S1, S3 | 7 |
| `slice.js` | S1 | 16 |
| **Total** | | **124** |

S1: product search, filtering and pagination. S2: cart, quantities and checkout. S3: producer creation and bulk import.

## Repository structure

```text
.github/workflows/test.yml    # CI workflow
src/                          # Supplied utility library
tests/                        # Jest test suites
  manual/                     # Phase 1 based designs (2 suites)
  ai/                         # Additional AI-generated designs (2 suites)
  other/                      # Remaining eight selected functions
docs/AI_TESTING.md             # AI approach, oracles and comparison
report-evidence/              # Recorded test, CI and coverage screenshots
jest.config.js                # Jest and coverage configuration
package.json                  # npm scripts and dependencies
package-lock.json             # Locked dependency versions
```

The Phase 1 based tests use the group's original designs with AI-assisted implementation. The additional AI-generated designs for `chunk` and `toNumber` are kept separate for comparison. See [AI testing documentation](docs/AI_TESTING.md).

## Run locally

Requirements: Git, Node.js **22.13.0** (the version pinned in CI), and npm. The AI experiment records npm 10.9.2 and Jest 30.5.2.

```bash
git clone https://github.com/Thanh280124/COMP-SE-200-Group31-Part2.git
cd COMP-SE-200-Group31-Part2
npm ci
npm test
```

Generate coverage for all ten selected files:

```bash
npm run test:coverage
```

Run individual groups or a single suite:

```bash
npm test -- tests/manual/
npm test -- tests/ai/
npm test -- tests/other/
npm test -- tests/other/defaultTo.test.js
```

Reproduce the historical AI comparison using separate output directories:

```bash
npm run test:coverage -- tests/manual/ --coverageDirectory=coverage/manual-only
npm run test:coverage -- tests/ai/ --coverageDirectory=coverage/ai-only
npm run test:coverage -- tests/manual/ tests/ai/ --coverageDirectory=coverage/comparison
```

All comparison runs retain the same ten-file coverage scope. The historical comparison figures are documented separately from the full-suite results.

Coverage output from the default command:

- Console: per-file and aggregate coverage summaries.
- `coverage/lcov.info`: LCOV data used by Coveralls.
- `coverage/lcov-report/index.html`: HTML report (open in a browser).

**Note:** Some assertions intentionally expose defects or investigate robustness assumptions. Jest returns a non-zero exit status if tests fail. This does not by itself indicate a broken installation. Investigate failures against the documented contract rather than changing expectations merely to make tests pass.

## Continuous integration

The [GitHub Actions workflow](.github/workflows/test.yml) runs on pushes and pull requests targeting `main`, and can be triggered manually. It uses `ubuntu-latest`, checks out the repository, installs Node.js 22.13.0, caches npm dependencies and runs `npm ci` followed by `npm run test:coverage`.

The coverage directory is uploaded as a workflow artifact even if tests fail, and the LCOV report is submitted to Coveralls when it exists and the run has not been cancelled. The workflow uses the GitHub-provided token through `secrets.GITHUB_TOKEN`; no token needs to be committed. A failed assertion remains visible as a failed CI run.

The Jest configuration uses native ES modules (`--experimental-vm-modules`), discovers suites under `tests/`, and restricts measured coverage to the ten selected source files. Other library files and `.internal` are not included in the coverage totals.

## Recorded final results

The following snapshot is based on the saved CI and Coveralls evidence after the final `defaultTo` suite (commit dated 4 December 2026), not a newly executed run.

| Metric | Result |
| --- | ---: |
| Selected functions with tests | 10/10 |
| Test suites | 12 (5 passed, 7 failed) |
| Executed tests | 124 |
| Passed / failed | 97 / 27 |
| Pass rate | 78.23% |
| Execution rate (implemented tests) | 100% |
| Statement coverage | 98.83% (85/86) |
| Branch coverage | 88.46% (69/78) |
| Function coverage | 100% (11/11) |
| Line coverage | 98.82% (84/85) |
| Coveralls aggregate coverage | 93.865% |

The Phase 1 statement and branch coverage targets of 80% were exceeded. Coveralls aggregate coverage combines covered lines and branches, so its value is not identical to Jest statement or line coverage. High coverage does not demonstrate correctness: the failed assertions must be investigated, and the library cannot be considered production-ready solely on these results.

## Defects and evidence

Findings are tracked in [GitHub Issues](https://github.com/Thanh280124/COMP-SE-200-Group31-Part2/issues). Multiple failing tests can reproduce the same defect. Tests outside documented parameter types (for example string inputs to `add`) require separate contract validation before being classified as confirmed defects. The purpose of this assignment is testing and reporting, not fixing all defects.

Key recorded evidence:

| Evidence | Screenshot |
| --- | --- |
| CI setup and execution | [Initial workflow](report-evidence/01-initial-ci-workflow-overview.png.png), [execution steps](report-evidence/03-initial-ci-execution-steps.png.png) |
| Coveralls upload | [Upload step](report-evidence/05-coveralls-ci-upload.png) |
| Phase 1 baseline | [Local coverage](report-evidence/08-phase1-complete-local-coverage.png) |
| AI comparison | [AI only](report-evidence/13-ai-only-local-coverage.png), [combined](report-evidence/14-phase1-and-ai-local-coverage.png) |
| Final test results | [CI results](report-evidence/38-defaultTo-ci-results.png) |
| Final coverage | [Coveralls build](report-evidence/39-defaultTo-coveralls.png) |

Additional screenshots for individual functions are available in [report-evidence](report-evidence/).

## Project links

- [GitHub repository](https://github.com/Thanh280124/COMP-SE-200-Group31-Part2)
- [GitHub Actions](https://github.com/Thanh280124/COMP-SE-200-Group31-Part2/actions)
- [GitHub Issues](https://github.com/Thanh280124/COMP-SE-200-Group31-Part2/issues)
- [Coveralls](https://coveralls.io/github/Thanh280124/COMP-SE-200-Group31-Part2)
- [AI testing documentation](docs/AI_TESTING.md)

## License

This project is based on the supplied course template. Preserve both the repository [LICENSE](LICENSE) and the separate source library [license](src/LICENSE). The source license must not be removed or modified; doing so violates the terms of the supplied software.
