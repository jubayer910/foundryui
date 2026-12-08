import { NewsletterForm } from "./newsletter-form";
import { ed, sec } from "@/lib/content/edit";

/** Figma s13 "Newsletter": a black card (radius 20, padding 48) in a white band with no top padding. */

/** Hugeicons mail-01, 1.5px stroke. */
function MailIcon() {
  return (
    <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
      <path d="m2 6l6.913 3.917c2.549 1.444 3.625 1.444 6.174 0L22 6" />
      <path d="M2.016 13.476c.065 3.065.098 4.598 1.229 5.733c1.131 1.136 2.705 1.175 5.854 1.254c1.94.05 3.862.05 5.802 0c3.149-.079 4.723-.118 5.854-1.254c1.131-1.135 1.164-2.668 1.23-5.733c.02-.986.02-1.966 0-2.952c-.066-3.065-.099-4.598-1.23-5.733c-1.131-1.136-2.705-1.175-5.854-1.254a115 115 0 0 0-5.802 0c-3.149.079-4.723.118-5.854 1.254c-1.131 1.135-1.164 2.668-1.23 5.733a69 69 0 0 0 0 2.952Z" />
    </svg>
  );
}

export function HomeNewsletter() {
  return (
    <section id="newsletter" aria-labelledby="newsletter-title" {...sec("home.newsletter", "Newsletter")} className="-mx-4 bg-paper sm:-mx-6">
      <div className="mx-auto w-full max-w-[1088px] px-4 pb-16 sm:px-6 lg:pb-[88px]">
        <div className="flex flex-col gap-8 rounded-[20px] bg-[#0a0a0a] p-6 text-[#fff] sm:p-10 xl:flex-row xl:items-center xl:justify-between xl:gap-10 lg:p-12 [:root[data-theme=dark]_&]:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]">
          <div className="flex flex-col gap-4">
            <span className="flex size-10 items-center justify-center rounded-[10px] bg-[#fff]/[.08]">
              <MailIcon />
            </span>
            <h2 id="newsletter-title" {...ed("home.newsletter.title")} className="text-balance text-[28px] font-medium leading-[1.125] tracking-[-0.04em] sm:text-[32px]">
              New systems, first in your inbox
            </h2>
          </div>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
