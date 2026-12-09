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

export function ClockIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </Svg>
  );
}
