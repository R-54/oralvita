import { type SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/** Base for all icons: 24x24 line icons that inherit the text color. */
function Svg({ children, className = "size-6", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      {children}
    </svg>
  );
}

const TOOTH_PATH =
  "M12 5.5C10.5 4.3 9 3.5 7.2 3.6 4.6 3.8 3 6 3.2 8.6c.2 2.3 1.2 3.6 1.8 5.6.6 2 .8 4.3 1.6 5.8.5.9 1.6.9 2 0 .6-1.4.8-3.6 1.6-4.8.4-.6 3.2-.6 3.6 0 .8 1.2 1 3.4 1.6 4.8.4.9 1.5.9 2 0 .8-1.5 1-3.8 1.6-5.8.6-2 1.6-3.3 1.8-5.6.2-2.6-1.4-4.8-4-5-1.8-.1-3.3.7-4.8 1.9Z";

export function ToothIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d={TOOTH_PATH} />
    </Svg>
  );
}

export function RootCanalIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d={TOOTH_PATH} />
      <path d="M12 8.5v5" />
    </Svg>
  );
}

export function KidToothIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d={TOOTH_PATH} />
      <path d="M9.5 9.5s1 1.2 2.5 1.2 2.5-1.2 2.5-1.2" />
    </Svg>
  );
}

export function GumIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d={TOOTH_PATH} />
      <path d="M2.5 12.5c1.6-1.4 3.2-1.4 4.8 0s3.2 1.4 4.7 0 3.2-1.4 4.7 0 3.2 1.4 4.8 0" />
    </Svg>
  );
}

export function ScalpelIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M13.5 10.5 20 4c1 2 .6 4.6-1.2 6.4L16.5 13" />
      <path d="m13.5 10.5 3 2.5-11 8a1.5 1.5 0 0 1-2-2Z" />
    </Svg>
  );
}

export function CrownIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5.5 10 4.5 3.5l4 2.5L12 3l3.5 3 4-2.5-1 6.5Z" />
      <path d="M7 10l1.5 10.5h2.2L12 15l1.3 5.5h2.2L17 10" />
    </Svg>
  );
}

export function ClipboardIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="5.5" y="4" width="13" height="17" rx="2" />
      <rect x="9" y="2.5" width="6" height="3" rx="1" />
      <path d="M9 10h6M9 13.5h6M9 17h4" />
    </Svg>
  );
}

export function SmileIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9.5h.01M15 9.5h.01" />
    </Svg>
  );
}

export function BracesIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="2.5" y="7.5" width="19" height="9" rx="3.5" />
      <path d="M2.5 12h19M8 9.5v5M12 9.5v5M16 9.5v5" />
    </Svg>
  );
}

export function ImplantIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M7 2.5h10a2 2 0 0 1 2 2v1a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-1a2 2 0 0 1 2-2Z" />
      <path d="M9 8.5 10 21h4l1-12.5M9.3 12h5.4M9.6 15.5h4.8M9.9 19h4.2" />
    </Svg>
  );
}

export function AppleIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 7.5c-1.5-1-3.6-1.3-5.1-.3-2.2 1.4-2.5 4.4-1.7 7.2 1 3.5 3.3 6.6 5.2 6.6.7 0 1-.4 1.6-.4s.9.4 1.6.4c1.9 0 4.2-3.1 5.2-6.6.8-2.8.5-5.8-1.7-7.2-1.5-1-3.6-.7-5.1.3Z" />
      <path d="M12 7.5c0-2 .8-3.6 2.5-4.5M12 6c-1.2-1.8-3-2.4-4.5-2 .4 1.7 2 2.8 4.5 2Z" />
    </Svg>
  );
}

export function ScaleIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" />
      <path d="M8 10a4 4 0 0 1 8 0M12 10l1.8-2.2" />
    </Svg>
  );
}

export function HeartPulseIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 20s-7-4.4-8.5-9.1C2.6 7.8 4.6 5 7.5 5c1.9 0 3.4 1.1 4.5 2.6C13.1 6.1 14.6 5 16.5 5c2.9 0 4.9 2.8 4 5.9C19 15.6 12 20 12 20Z" />
      <path d="M7 12h2.5l1.5-2.5 2 4 1.5-1.5H17" />
    </Svg>
  );
}

export function FamilyIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0" />
      <circle cx="17" cy="10" r="2.3" />
      <path d="M15.6 14.4a4.5 4.5 0 0 1 4.9 5.1" />
    </Svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 3.5h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 13.5l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5.5a2 2 0 0 1 2-2Z" />
    </Svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </Svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </Svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </Svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m14.5 6-6 6 6 6" />
    </Svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m9.5 6 6 6-6 6" />
    </Svg>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M20 11.5c0 4.1-3.6 7.5-8 7.5-1.1 0-2.2-.2-3.2-.6L4 20l1.3-3.8A7.2 7.2 0 0 1 4 11.5C4 7.4 7.6 4 12 4s8 3.4 8 7.5Z" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
    </Svg>
  );
}

export function SendIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 12 20 4l-6 16-2.5-6.5Z" />
      <path d="M11.5 13.5 20 4" />
    </Svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3.5 20.5 4.8 16A8.5 8.5 0 1 1 8 19.2Z" />
      <path d="M9 8.5c0 3.3 3.2 6.5 6.5 6.5l1-1.5-2-1-1 .8a5 5 0 0 1-2.3-2.3l.8-1-1-2Z" />
    </Svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Svg>
  );
}
