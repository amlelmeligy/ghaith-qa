# Ghaith Maestro flows

One flow per test case for the customer app (`com.quarizm.ghaith`). `shared/` holds the login flow and other reused steps.

These flows were written from the manual run and have not been run as files, so some may need small adjustments.

## Before you run

1. Install the Maestro CLI and start the emulator with the app installed.
2. Open a terminal in this folder (`maestro\test-cases`).

## Run one flow

```
maestro test TC-01.yaml
```

## Run all flows

```
maestro test .
```

This runs the `TC-*.yaml` files at the top of the folder. To run one priority, add a tag: `maestro test . --include-tags=critical`.

## Where the results go

- Screenshots are saved as `TC-XX.png` in the folder you ran the command from.
- For a results file, add `--format junit --output results.xml`.
- For logs and failure details, add `--debug-output results-debug`. Without it, Maestro keeps them under `.maestro/tests` in your home folder.

## Read this first

- **These flows change test data.** Every flow clears the app data, and the login flow signs in with the test account +966 500500500 and OTP 1234.
- **TC-04, TC-13 and TC-14 each create a real test order.** TC-13 cancels its order; TC-04 and TC-14 leave theirs open.
- **TC-17 creates a paid order until BUG 001 is fixed.** To skip every flow that creates an order, add `--exclude-tags=creates-order`.
- **Expected failures until fixed:** TC-08 (BUG 003), TC-17 (BUG 001) and TC-25 (BUG 004).
- **Manual review:** TC-05, TC-10, TC-12, TC-14, TC-22 only capture screens for prices or open questions, so check their screenshots by hand. A pass on those flows does not mean the amounts are right.
- **Screen size:** TC-09, TC-10, TC-11 and TC-20 tap fixed points for a 1080 x 2400 screen.
- **Cart state:** the cart is kept on the server. Empty it before running if you want the same quantities each time.
