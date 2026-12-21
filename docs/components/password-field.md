# Password field

```tsx
import { PasswordField } from "@/components/pui/password-field/password-field";

<PasswordField label="Kata sandi" name="password"
  messages={{ showPassword: "Tampilkan kata sandi", hidePassword: "Sembunyikan kata sandi" }} />
```

The field starts masked. The trailing button toggles between `password` and `text` while preserving the value. The default messages are "Show password" and "Hide password". Both can be localized independently. `disabled` applies to the input and the button.

The field accepts [Input](input.md) props except `type` and `endAdornment`. `autoComplete` defaults to `current-password`. Set `new-password` for registration. Use `size` for PUI sizing and `htmlSize` for a native character count. A numeric `size` remains supported for compatibility.
