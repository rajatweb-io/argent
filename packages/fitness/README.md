# @rajatweb/argent-fitness

Training components built on Argent. They take values and callbacks only; the app decides what a logged set means.

```tsx
// Web
import { NumberStepper } from '@rajatweb/argent-fitness'
import '@rajatweb/argent/styles.css'
import '@rajatweb/argent-fitness/styles.css'

// React Native
import { NumberStepper, SetLogger } from '@rajatweb/argent-fitness/native'
```

| Component     | Platforms   | What it does                                                                                                                                     |
| ------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| NumberStepper | web, native | Minus, a number, plus. Hold to repeat, tap or click the number to type it. Steps are snapped to the step's precision so 2.5 kg stays exact.      |
| SetLogger     | native      | One card per set: weight and reps (or seconds) steppers, RPE 6–10 with reps-in-reserve in words, "Same as last", Log button, swipe right to log. |

Next: RestTimer, MetricTile, ProgressRing, SyncBadge.

Shared logic lives in `src/core` with unit tests: step precision, bounds, parsing typed numbers, RPE words.
