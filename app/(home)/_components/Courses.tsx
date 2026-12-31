import Link from "next/link";

// `as` lets the /courses page use this as its page title (h1) while the home
// page keeps it as a section heading (h2).
export function Courses({ as: Title = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section className="courses" id="courses">
      <div className="courses-head">
        <div className="section-eyebrow">pick your favorite</div>
        <Title className="section-title">Which language calls to you?</Title>
        <p className="section-sub">
          Korean is ready to play with. I&apos;m busy writing the others, and they&apos;ll be here soon!
        </p>
      </div>

      <div className="courses-grid">
        <Link href="/kr" className="course available">
          <div className="course-corner-note">start here!</div>
          <div className="course-script" lang="ko">
            한글
          </div>
          <div className="course-meta">
            <div className="course-name">Korean</div>
            <div className="course-native">
              Hangul · <span lang="ko">한국어</span>
            </div>
            <div className="course-status">Ready!</div>
          </div>
        </Link>
        <div className="course disabled">
          <div className="course-script" lang="ja">
            日本語
          </div>
          <div className="course-meta">
            <div className="course-name">Japanese</div>
            <div className="course-native">Nihongo</div>
            <div className="course-status">Soon</div>
          </div>
        </div>
        <div className="course disabled">
          <div className="course-script" lang="vi">
            Tiếng Việt
          </div>
          <div className="course-meta">
            <div className="course-name">Vietnamese</div>
            <div className="course-native" lang="vi">
              Quốc ngữ
            </div>
            <div className="course-status">Soon</div>
          </div>
        </div>
        <div className="course disabled">
          <div className="course-script" lang="es">
            Español
          </div>
          <div className="course-meta">
            <div className="course-name">Spanish</div>
            <div className="course-native" lang="es">
              Castellano
            </div>
            <div className="course-status">Soon</div>
          </div>
        </div>
      </div>
    </section>
  );
}
