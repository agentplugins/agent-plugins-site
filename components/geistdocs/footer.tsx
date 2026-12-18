import { GitHubButton } from "./github-button";
import { ThemeToggle } from "./theme-toggle";

const linkClassName =
  "underline decoration-current/40 underline-offset-3 hover:text-foreground";

export const Footer = () => (
  <footer className="border-t px-4 py-5 md:px-6">
    <div className="mx-auto flex flex-col items-center justify-between gap-4 sm:flex-row">
      <p className="flex flex-wrap justify-center gap-x-5 gap-y-1 text-center text-sm text-muted-foreground sm:justify-start sm:text-left">
        <span>Agent Plugins is a series of LF Projects, LLC.</span>
        <span className="inline-flex gap-3.5">
          <span>
            Docs:{" "}
            <a
              href="https://creativecommons.org/licenses/by/4.0/"
              className={linkClassName}
            >
              CC BY 4.0
            </a>
          </span>
          <a href="https://lfprojects.org/policies/" className={linkClassName}>
            Terms &amp; policies
          </a>
        </span>
      </p>
      <div className="flex items-center gap-2">
        <GitHubButton />
        <ThemeToggle />
      </div>
    </div>
  </footer>
);
