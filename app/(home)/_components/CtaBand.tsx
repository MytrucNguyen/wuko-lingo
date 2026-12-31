import { Button } from "@/components/Button";

export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="cta-card">
        <div className="cta-doodle d1" aria-hidden="true">✦</div>
        <div className="cta-doodle d2" aria-hidden="true">✦</div>
        <div className="cta-doodle d3" aria-hidden="true">✦</div>
        <h2 className="cta-title">Ready when you are.</h2>
        <p className="cta-sub">I&apos;ll meet you at lesson one.</p>
        <Button variant="cta" href="/courses">
          Browse Courses
        </Button>
      </div>
    </section>
  );
}
