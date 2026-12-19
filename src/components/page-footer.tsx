import Link from "next/link";
import { email } from "@/data/socials";
import { Roll } from "./roll";

function PeekingCat() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 26"
      width="64"
      height="52"
      fill="currentColor"
    >
      <path
        className="cat-heart"
        d="M23 2h1V1h2v1h1V1h2v1h1v2h-1v1h-1v1h-1v1h-1V6h-1V5h-1V4h-1Z"
      />
      <g className="cat-head">
        <path d="M5 23V14h1V7h2v1h2v1h2v1h8V9h2V8h2V7h2v7h1v9Z" />
        <path fill="#6358ae" d="M8 10h1v1h2v1H8Zm16 0h-1v1h-2v1h3Z" />
        <path
          className="cat-eyes"
          fill="var(--ink)"
          d="M10 15h2v3h-2Zm10 0h2v3h-2Z"
        />
        <path
          fill="var(--ink)"
          d="M13 18h1v1h1v-1h2v1h1v-1h1v2h-3v-1h-1v1h-2Z"
        />
        <path fill="#ffc5db" d="M7 18h2v1H7Zm16 0h2v1h-2Z" />
        <path d="M1 16h3v1H1Zm1 3h2v1H2Zm26-3h3v1h-3Zm0 3h2v1h-2Z" />
      </g>
      <path
        fill="#d3ceff"
        d="M6 22h1v-1h4v1h1v3h-1v1H7v-1H6Zm14 0h1v-1h4v1h1v3h-1v1h-4v-1h-1Z"
      />
    </svg>
  );
}

export function PageFooter({
  onHome,
  onTop,
}: {
  onHome: () => void;
  onTop: () => void;
}) {
  return (
    <footer className="page-footer">
      <Link
        href="/"
        className="footer-home"
        aria-label="Home"
        onNavigate={(event) => {
          event.preventDefault();
          onHome();
        }}
      >
        <PeekingCat />
        <span>Home</span>
      </Link>
      <small>© {new Date().getFullYear()} Deva Eka Satrio A.K.A senzxc</small>
      <div className="footer-actions">
        {/* <a className="page-link" href={`mailto:${email}`} data-cursor="Email">
          <Roll text="Say hello" />
          <span aria-hidden="true" className="arrow">
            ↗
          </span>
        </a> */}
        <button
          type="button"
          className="page-link"
          onClick={onTop}
          data-cursor="Back to top"
        >
          <Roll text="Back to top" />
          <span aria-hidden="true" className="arrow">
            ↑
          </span>
        </button>
      </div>
    </footer>
  );
}
