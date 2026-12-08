# OCR

Photos are added **on demand** right before selection; the flow picks the first
picker item (Android `icon_thumbnail` index 0, iOS first grid cell).

**Order.** Both pickers (iOS 26 Recents, Android Photo Picker) sort newest-first
by EXIF `DateTimeOriginal`, not add time. Asset dates must strictly increase in
the order its case adds them (gallery: image, title, description, tags, time,
nutrition, preparation, ingredient names, quantities; camera V3: ingredients
before preparation): one minute per recipe (HelloFresh `21:29`, V1 `21:30`, V2
`21:31`, V3 `21:32`), one second per step, offset `+01:00` (else read as UTC).
After adding or reordering an asset, re-date it and `grep -r <file> tests/e2e`
for other flows' order:

```bash
exiftool -overwrite_original -DateTimeOriginal="2025:03:18 21:31:05" \
  -CreateDate="2025:03:18 21:31:05" -ModifyDate="2025:03:18 21:31:05" \
  -OffsetTimeOriginal=+01:00 -OffsetTime=+01:00 -OffsetTimeDigitized=+01:00 \
  tests/assets/pouletSatay/nutrition.jpg
```

**No mid-flow cleanup.** Only `checkIfCleanIsNeeded.yaml` (case start) deletes
photos: on iOS that opens Photos, CI kills the backgrounded app, form lost.

**iOS Photos "What's New".** On a fresh simulator, Photos slides a "What's New"
sheet over the grid seconds after its first launch, so the cleanup can't see it.
Flows don't handle it: `run-e2e-job.sh` disables it for `usesPhotos` suites.
Locally, run once per simulator:

```bash
xcrun simctl spawn booted defaults write com.apple.mobileslideshow LastWhatsNewShown -int 9999
```

**iOS Photos warm-up.** On a fresh simulator the first `addMedia` is slow, and
once Photos has opened its library assetsd runs a background "post migration
actions" pass (~8 min seen in CI) that blocks every `addMedia` past Maestro's
hardcoded 5 min timeout. For `usesPhotos` suites, `run-e2e-job.sh` runs
`warm-up-ios-photos.sh` during the install: it imports a photo, opens and closes
Photos, then waits for the migration to complete.

**Android count wait.** `android/addMedia.yaml` increments
`output.galleryPhotoCount` (reset in `checkIfCleanIsNeeded.yaml`);
`android/waitAndVerifyGalleryReady.yaml` waits for `icon_thumbnail` index
`count - 1`, else closes and reopens the picker (it never refreshes while open
and MediaStore lags), so index 0 is never stale. iOS has no wait: `addMedia`
blocks until `simctl addmedia` finishes.

Per field: OCR button → `{android,iOS}/addMedia.yaml` (env `FIELD_NAME`; the
path is picked by `RECIPE_NAME`/`FIELD_NAME` conditionals since `addMedia` does
not interpolate) → `{android,iOS}/selectMostRecentFromModal.yaml`, which taps
`Modal::List#${output.modalImageCounter}` and increments it. On the gallery path
`gallery/ocrImage.yaml` picks `Modal::List#0` and sets the counter to 1 itself,
so callers need no seed; the camera path starts it at 1
(`camera/addRecipeFromCamera.yaml`, whose `ocrImage.yaml` skips the FAB gallery
button).

New OCR recipe: add `assets/{recipeName}/{field}.jpg` (dated as above), extend
`addMedia.yaml` with its conditionals, add
`asserts/recipe/ocr/{recipeName}.yaml`, wire it into an OCR case.
