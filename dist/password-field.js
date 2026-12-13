import "./password-field.css";
import { jsx as r } from "react/jsx-runtime";
import { inputHints as m } from "@ui-sdk/core";
import { forwardRef as f, useState as p } from "react";
import { EyeOff as c, Eye as u } from "lucide-react";
import { Input as h } from "./input.js";
import { IconButton as v } from "./button.js";
const P = "_reveal_1262y_2", y = {
  reveal: P
}, b = {
  showPassword: "Show password",
  hidePassword: "Hide password"
}, E = f(function({ size: o, messages: n, htmlSize: d, ...t }, i) {
  const [e, l] = p(!1), a = { ...b, ...n }, w = e ? c : u;
  return /* @__PURE__ */ r(
    h,
    {
      ...m("current-password"),
      ...t,
      ref: i,
      type: e ? "text" : "password",
      htmlSize: typeof o == "number" ? o : d,
      size: typeof o == "number" ? void 0 : o,
      endAdornment: /* @__PURE__ */ r(
        v,
        {
          variant: "ghost",
          size: "xs",
          className: y.reveal,
          disabled: t.disabled,
          "aria-label": e ? a.hidePassword : a.showPassword,
          onMouseDown: (s) => s.preventDefault(),
          onClick: () => l((s) => !s),
          children: /* @__PURE__ */ r(w, { "aria-hidden": !0 })
        }
      )
    }
  );
});
export {
  E as PasswordField,
  b as defaultPasswordFieldMessages
};
