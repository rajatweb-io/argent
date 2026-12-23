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
| ProgressRing  | native      | A round track that fills from the top, the number in the middle, a caption under it. Tone `accent` takes the provider's accent metal.            |
| MetricTile    | native      | One number on a Plate: an icon well, the value with its unit, the label under it. Row or column layout.                                          |
| WeekStrip     | native      | Seven day tiles with a dot each: trained, planned, missed, booked or rest. Today has the accent edge. Optional `onSelect`.                       |
| SyncBadge     | native      | "Synced", "2 to sync" or "Offline · 2 to sync" as a status Badge.                                                                                |
| TrendChart    | native      | A line over a soft area, oldest left, latest point marked: the latest value, the change since the first point, high and low, a few dates.        |
| RestTimer     | native      | The pause between sets: a clock on a Plate with a TimerRing round the edge, what comes next, +30 s and Skip. Clock derived from a timestamp.     |

`useToneColor(tone)` gives the solid and soft colour for a tone, so an app's icons match the tiles.

Next: SessionCard, ExerciseCard; web twins of the native-only components.

Shared logic lives in `src/core` with unit tests: step precision, bounds, parsing typed numbers, RPE words.
