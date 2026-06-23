"use client";

import { PageHero } from "@/components/page-hero";

export default function SchedulePage() {
  return (
    <>
      <PageHero
        eyebrow="Calendly Booking"
        title="Schedule Your Consultation"
        text="Book a time that works for you. We'll discuss your goals, needs, and how we can help you on your journey."
      />
      <section className="section">
        <div className="container max-w-3xl">
          <div
            className="calendly-inline-widget"
            data-url="https://calendly.com/marckleyman/potential-fitness?hide_event_type_details=1&hide_gdpr_block=1"
          />
          <script type="text/javascript" src="https://assets.calendly.com/assets/external/widget.js" async />
        </div>
      </section>
    </>
  );
}
