import { IconMicrophone, IconMicrophoneOff, IconPhoneOff } from "@tabler/icons-react";

/** Tabler microphone, microphone-off and phone-off at 18px and stroke 1.75, hidden from assistive tech. */

export function MicIcon() {
  return <IconMicrophone size={18} strokeWidth={1.75} aria-hidden="true" />;
}

export function MicOffIcon() {
  return <IconMicrophoneOff size={18} strokeWidth={1.75} aria-hidden="true" />;
}

export function PhoneOffIcon() {
  return <IconPhoneOff size={18} strokeWidth={1.75} aria-hidden="true" />;
}
