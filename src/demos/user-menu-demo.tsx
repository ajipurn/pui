import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { IconCreditCard, IconSettings, IconUser } from "@tabler/icons-react";
import emmaCollins from "./sidebar-avatars/emma-collins.svg";
import { motionTokens } from "@/components/pui/lib/motion-tokens";
import { Button } from "@/components/pui/button/button";
import { UserMenu, type ThemePreference } from "@/components/pui/user-menu/user-menu";
import styles from "./user-menu-demo.module.css";

const USER = { name: "Emma Collins", email: "emma@example.com", plan: "Pro", avatarSrc: emmaCollins };
const THEME_NOTES: Record<ThemePreference, string> = { light: "Theme set to light", dark: "Theme set to dark", system: "Theme set to match system" };
const crossfade = { duration: motionTokens.duration.fast, ease: motionTokens.ease.standard };
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

/** The docs preview: the account menu opened on load, a status line for what was chosen, and a sign out that swaps in a Sign in button. */
export function UserMenuDemo() {
  const [open, setOpen] = useState(false);
  const [signedOut, setSignedOut] = useState(false);
  const [note, setNote] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  const signIn = useRef<HTMLButtonElement>(null);
  const swapped = useRef(false);

  // Opens right after mount without taking focus, so the preview shows the menu.
  useEffect(() => setOpen(true), []);
  // Signing out or back in moves focus to the control that replaced the pressed one.
  useEffect(() => {
    if (swapped.current) (signedOut ? signIn : trigger).current?.focus();
  }, [signedOut]);

  const show = (next: boolean, text: string) => {
    swapped.current = true;
    setSignedOut(next);
    setNote(text);
  };
  // The menu shows progress until the promise settles and closes; the Sign in button follows a beat later.
  const signOut = () => wait(900).then(() => void wait(150).then(() => show(true, "You signed out")));

  const items = [
    { label: "Profile", icon: <IconUser aria-hidden="true" size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" />, keys: ["⌘", "P"], onSelect: () => setNote("Opened profile") },
    { label: "Settings", icon: <IconSettings aria-hidden="true" size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" />, keys: ["⌘", ","], onSelect: () => setNote("Opened settings") },
    { label: "Billing", icon: <IconCreditCard aria-hidden="true" size="var(--pui-icon-md)" strokeWidth="var(--pui-icon-stroke, 2)" />, onSelect: () => setNote("Opened billing") },
  ];

  return (
    <div className={styles.stage}>
      <div className={styles.account}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={signedOut ? "signed-out" : "signed-in"} className={styles.control} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={crossfade}>
            {signedOut ? (
              <Button ref={signIn} variant="secondary" size="sm" onClick={() => show(false, "Signed back in")}>
                Sign in
              </Button>
            ) : (
              <UserMenu
                ref={trigger}
                user={USER}
                showName
                align="center"
                portal={false}
                open={open}
                onOpenChange={setOpen}
                items={items}
                onThemeChange={theme => setNote(THEME_NOTES[theme])}
                onSignOut={signOut}
                signOutKeys={["⇧", "⌘", "Q"]}
              />
            )}
          </motion.span>
        </AnimatePresence>
      </div>
      <p className={styles.note} role="status">
        <AnimatePresence initial={false}>
          {note && (
            <motion.span
              key={note}
              className={styles.noteLine}
              initial={{ opacity: 0, filter: `blur(${motionTokens.blur.soft}px)`, y: "0.3em" }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, filter: `blur(${motionTokens.blur.subtle}px)`, y: "-0.3em", transition: crossfade }}
              transition={{ duration: motionTokens.duration.standard, ease: motionTokens.ease.enter }}
            >
              {note}
            </motion.span>
          )}
        </AnimatePresence>
      </p>
    </div>
  );
}
