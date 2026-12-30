import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { cn } from "@/lib/utils";

const SOCIALS = [
  { name: "Facebook", url: "https://www.facebook.com/graylockdigital", Icon: FaFacebookF },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/graylock-digital", Icon: FaLinkedinIn },
  { name: "Instagram", url: "https://www.instagram.com/graylockdigital/", Icon: FaInstagram },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {SOCIALS.map(({ name, url, Icon }) => (
        <li key={name}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Graylock Digital on ${name}`}
            className="flex h-9 w-9 items-center justify-center rounded-full text-offwhite/90 transition-colors hover:bg-white/10 hover:text-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange"
          >
            <Icon size={17} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
