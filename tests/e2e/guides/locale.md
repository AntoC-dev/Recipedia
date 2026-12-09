# Language and Region

## Language Support

Language-specific assertions live in `en/` / `fr/` leaves under
`asserts/{screen}/`. A language case switches locale, runs the
`{screen}IsTranslated.yaml` verification flows, then switches back:

```yaml
- runFlow: { file: '../../flows/parameters/language/switchToFrench.yaml' }
- runFlow: { file: '../../flows/parameters/language/homeIsTranslated.yaml' }
- runFlow: { file: '../../flows/parameters/language/switchToEnglish.yaml' }
```

Adding a language: create `asserts/{screen}/{lang}/`, a
`switchTo{Language}.yaml`, the `{screen}IsTranslated.yaml` flows, and extend the
language case.

## Decimal Separators (Device Region)

Numbers follow the **device region**, never the app language — see
`architecture/ui-invariants.md` (Numbers) and `src/utils/NumberFormat.ts`.

`text:` is a full-string **regex**, so a bare `.` is a wildcard: `'8.53 g'` also
matches `8,53 g`. Write the decimal point as a character class, in the injected
value and in literals alike, or the assertion checks the digits and nothing
else:

```yaml
FAT: '8[.]53'
text: '133[.]33 g'
```

Values typed rather than matched (`inputText`, `flows/inputText.yaml`) stay
unescaped — brackets there would be typed literally.

### The locale-fr suite

Every other suite runs on its platform's default region, so they all expect
dots. `locale-fr` is the one suite proving the region actually drives the
format, and each platform takes the side it can reach:

| Platform | Device region | App language | Expects |
| -------- | ------------- | ------------ | ------- |
| Android  | France        | English      | commas  |
| iOS      | United States | French       | dots    |

Maestro has no locale command, so
`flows/device/android/setSystemLanguageToFrench.yaml` drives the Settings app.
It is Android-only — the iOS region picker restarts the device, killing the
Maestro session — and guarded on the Settings home title, so it no-ops when the
device is already French.

The region is not restored. CI wipes the emulator per suite; a local one stays
French.

> Resetting a local emulator needs more than `setprop persist.sys.locale`: the
> framework keeps its own `settings get system system_locales`, and when the two
> disagree the app renders the old region while the prop looks right. Change it
> through the Settings UI.
