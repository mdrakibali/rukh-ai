import { ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@rukh/design-system";
import { AppLink } from "@rukh/coworker-ui/router";

type RukhHomeProps = { coworkerEnabled: boolean };

function CoworkerIcon() {
  return (
    <svg
      className="size-[23px]"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M8.2 10.1a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M2.8 19.1c.4-3.2 2.2-4.8 5.4-4.8 1.3 0 2.4.3 3.2.9M15.7 10.1a2.7 2.7 0 1 0 0-5.4M14.7 14.5c3.8-.7 6.1.9 6.5 4.6h-5.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="m13.4 12.2 1.5 1.5 3-3.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function EditorIcon() {
  return (
    <svg
      className="size-[23px]"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M6 3.8h8l4 4v12.4H6V3.8Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M14 3.8v4.4h4M9 12h6M9 15.5h6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
function CodeIcon() {
  return (
    <svg
      className="size-[23px]"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M14 4l-4 16"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function WritingIcon() {
  return (
    <svg
      className="size-[23px]"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M4 20h4L19.2 8.8a2.8 2.8 0 0 0-4-4L4 16v4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="m13.8 6.2 4 4M4 20l5-1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
function FlowDocumentIcon() {
  return (
    <svg
      className="size-[18px]"
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M5 2.8h6.5L15 6.3v10.9H5V2.8Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 2.8v3.5H15M7.5 9.5h5M7.5 12.2h5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}
function StepArrowIcon() {
  return (
    <svg
      className="block size-[18px]"
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path
        d="M4 10h11M11 6l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ACTION_LINK_CLASSES =
  "inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-primary bg-primary px-[15px] text-[11px] font-bold text-primary-foreground no-underline whitespace-nowrap transition-[background-color,border-color,box-shadow] duration-[180ms] ease-in-out hover:border-primary-hover hover:bg-primary-hover hover:shadow-[0_5px_14px_rgba(23,107,91,0.12)] focus-visible:outline-[3px] focus-visible:outline-transparent focus-visible:outline-offset-[3px] focus-visible:shadow-[var(--rukh-focus)] motion-reduce:transition-none max-[380px]:min-h-[42px] max-[380px]:px-[13px]";

export default function RukhHome({ coworkerEnabled }: RukhHomeProps) {
  return (
    <div className="rukh-home h-dvh min-h-dvh [scrollbar-width:thin] [scrollbar-color:var(--rukh-border-strong)_transparent] overflow-x-hidden overflow-y-auto bg-background font-sans text-foreground selection:bg-primary-soft selection:text-foreground">
      <header className="rukh-home-header sticky top-0 z-20 flex min-h-[74px] items-center gap-3 border-b border-border bg-card px-[clamp(20px,4.5vw,68px)] max-[980px]:flex-wrap max-[980px]:gap-[10px] max-[620px]:min-h-0 max-[620px]:px-4 max-[620px]:pt-3 max-[620px]:pb-0 max-[380px]:gap-[9px]">
        <AppLink
          className="rukh-home-brand inline-flex w-fit items-center gap-[11px] text-inherit no-underline focus-visible:shadow-[var(--rukh-focus)] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-transparent max-[380px]:gap-2"
          href="/"
          aria-label="Rukh AI workspace home"
        >
          <span
            className="rukh-home-mark grid size-9 place-items-center rounded-xl bg-primary text-[24px] leading-none font-extrabold tracking-[-0.09em] text-primary-foreground max-[380px]:size-8"
            aria-hidden="true"
          >
            r
          </span>
          <span className="rukh-home-brand-copy">
            <strong className="block text-[14px] font-bold tracking-[-0.045em] max-[380px]:text-[13px]">
              Rukh AI
            </strong>
            <small className="mt-0.5 block text-[10px] text-muted-foreground">
              Workspace
            </small>
          </span>
        </AppLink>
        <nav
          className="rukh-home-nav ml-auto flex min-w-0 items-center justify-center gap-[clamp(16px,2.5vw,34px)] max-[980px]:order-4 max-[980px]:ml-0 max-[980px]:w-full max-[980px]:max-w-full max-[980px]:flex-[0_0_100%] max-[980px]:justify-start max-[980px]:overflow-x-auto max-[980px]:pt-0 max-[980px]:pr-0 max-[980px]:pb-3 max-[980px]:pl-[47px] max-[620px]:[scrollbar-width:none] max-[620px]:gap-[18px] max-[620px]:pb-[11px] max-[620px]:pl-0 max-[380px]:gap-[13px] max-[620px]:[&::-webkit-scrollbar]:hidden"
          aria-label="Workspace navigation"
        >
          <AppLink
            className="inline-flex min-h-[44px] items-center gap-[7px] text-[12px] font-semibold whitespace-nowrap text-muted-foreground no-underline hover:text-foreground focus-visible:shadow-[var(--rukh-focus)] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-transparent max-[380px]:text-[11px]"
            href="/coworker"
          >
            AI Coworker
          </AppLink>
          <AppLink
            className="inline-flex min-h-[44px] items-center gap-[7px] text-[12px] font-semibold whitespace-nowrap text-muted-foreground no-underline hover:text-foreground focus-visible:shadow-[var(--rukh-focus)] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-transparent max-[380px]:text-[11px]"
            href="/fly"
          >
            Fly
          </AppLink>
          <AppLink
            className="inline-flex min-h-[44px] items-center gap-[7px] text-[12px] font-semibold whitespace-nowrap text-muted-foreground no-underline hover:text-foreground focus-visible:shadow-[var(--rukh-focus)] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-transparent max-[380px]:text-[11px]"
            href="/writing"
          >
            Writing Assistant
          </AppLink>
        </nav>
        <ThemeToggle className="max-[980px]:order-2" />
        <AppLink
          className="rukh-home-header-action inline-flex min-h-[44px] items-center justify-center gap-[9px] rounded-full border border-primary bg-primary px-4 text-[11px] font-bold whitespace-nowrap text-primary-foreground no-underline transition-[background-color,border-color,box-shadow] duration-[180ms] ease-in-out hover:border-primary-hover hover:bg-primary-hover hover:shadow-[0_5px_14px_rgba(23,107,91,0.12)] focus-visible:shadow-[var(--rukh-focus)] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-transparent motion-reduce:transition-none max-[980px]:order-3 max-[620px]:min-h-[40px] max-[620px]:px-[11px] max-[620px]:text-[10px] max-[380px]:min-h-[38px] max-[380px]:px-[9px]"
          href="/coworker"
        >
          Open AI Coworker{" "}
          <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
        </AppLink>
      </header>

      <main className="rukh-home-main mx-auto w-[min(100%,1440px)] px-[clamp(20px,4.5vw,68px)] pt-[clamp(36px,5vw,68px)] pb-7 max-[620px]:px-4 max-[620px]:pt-[34px] max-[620px]:pb-5">
        <section
          className="rukh-home-intro mb-[clamp(34px,4.5vw,58px)] grid grid-cols-[minmax(0,1fr)_minmax(180px,250px)] items-end gap-[clamp(30px,6vw,92px)] max-[980px]:grid-cols-[minmax(0,1fr)_190px] max-[620px]:mb-7 max-[620px]:grid-cols-1 max-[620px]:gap-[22px]"
          aria-labelledby="rukh-home-title"
        >
          <div className="rukh-home-intro-copy min-w-0">
            <h1
              id="rukh-home-title"
              className="m-0 max-w-[13ch] font-display text-[clamp(42px,5.2vw,72px)] leading-[1.02] font-semibold tracking-[-0.065em] text-balance text-foreground max-[620px]:max-w-[12ch] max-[620px]:text-[clamp(39px,11vw,56px)]"
            >
              Think clearly. Move work forward.
            </h1>
            <p className="mt-[21px] mb-0 max-w-[62ch] text-[16px] leading-[1.75] text-muted-foreground max-[620px]:mt-[15px] max-[620px]:text-[15px]">
              Rukh brings thoughtful writing and hands-on work into one place.
              Choose the workspace that fits what you need to do next.
            </p>
          </div>
          <aside
            className="rukh-home-intro-note border-t border-border-strong pt-[15px] max-[620px]:max-w-[260px] dark:border-border dark:bg-card"
            aria-label="Rukh AI approach"
          >
            <p className="m-0 text-[19px] leading-[1.4] font-medium tracking-[-0.035em] text-foreground max-[620px]:text-[17px]">
              Writing and execution,
              <br />
              connected.
            </p>
            <span className="mt-[17px] block text-[9px] font-bold tracking-[0.14em] text-muted-foreground">
              RUKH AI / WORKSPACE
            </span>
          </aside>
        </section>

        <section
          className="rukh-home-products grid grid-cols-3 items-stretch gap-[17px] max-[980px]:grid-cols-1 max-[620px]:gap-3"
          aria-label="Choose a workspace"
        >
          <article className="rukh-home-product rukh-home-product--coworkers flex min-h-[490px] min-w-0 flex-col rounded-[16px] border border-border bg-card p-[clamp(23px,3vw,36px)] shadow-[0_10px_30px_rgba(25,30,24,0.045)] max-[980px]:min-h-[450px] max-[620px]:min-h-0 max-[620px]:rounded-[19px] max-[620px]:px-[19px] max-[620px]:py-[22px]">
            <div className="rukh-home-product-top flex items-center justify-between gap-4">
              <span className="rukh-home-product-icon grid size-[44px] shrink-0 place-items-center rounded-[14px] border border-border bg-card text-primary">
                <CoworkerIcon />
              </span>
              <span
                className={
                  coworkerEnabled
                    ? "rukh-home-product-status text-[10px] font-bold tracking-[0.025em] text-success"
                    : "rukh-home-product-status text-[10px] font-bold tracking-[0.025em] text-primary"
                }
              >
                {coworkerEnabled ? "Available" : "Account required"}
              </span>
            </div>
            <div className="rukh-home-product-copy mt-[25px] max-[620px]:mt-5">
              <h2 className="m-0 text-[clamp(25px,2.4vw,32px)] leading-[1.1] font-semibold tracking-[-0.055em] text-foreground max-[620px]:text-[27px]">
                AI Coworker
              </h2>
              <p className="mt-[11px] mb-0 max-w-[56ch] text-[14px] leading-[1.75] text-muted-foreground">
                Delegate multi-step work to an AI teammate that keeps the brief,
                source files and conversation together. Review each result
                before deciding what happens next.
              </p>
            </div>
            <div className="rukh-home-flow mt-auto pt-6 max-[620px]:pt-[19px]">
              <p className="rukh-home-flow-title mt-0 mb-[7px] text-[12px] font-bold tracking-[-0.01em] text-foreground">
                From brief to review
              </p>
              <ol
                className="rukh-home-flow-list m-0 list-none p-0"
                aria-label="Illustrative AI Coworker workflow"
              >
                <li className="rukh-home-flow-step grid min-h-[65px] grid-cols-[34px_minmax(0,1fr)_20px] items-center gap-3 border-t border-border py-[10px] dark:bg-surface-raised">
                  <span className="rukh-home-flow-symbol grid size-8 place-items-center rounded-[10px] bg-muted text-primary">
                    <FlowDocumentIcon />
                  </span>
                  <span className="rukh-home-flow-copy grid min-w-0 gap-1">
                    <strong className="text-[12px] font-bold text-foreground">
                      Understand the brief
                    </strong>
                    <small className="text-[11px] leading-[1.45] text-muted-foreground">
                      Keep context and source material together
                    </small>
                  </span>
                  <span className="rukh-home-flow-state text-muted-foreground">
                    <StepArrowIcon />
                  </span>
                </li>
                <li className="rukh-home-flow-step grid min-h-[65px] grid-cols-[34px_minmax(0,1fr)_20px] items-center gap-3 border-t border-border py-[10px] dark:bg-surface-raised">
                  <span className="rukh-home-flow-symbol grid size-8 place-items-center rounded-[10px] bg-muted text-primary">
                    <CoworkerIcon />
                  </span>
                  <span className="rukh-home-flow-copy grid min-w-0 gap-1">
                    <strong className="text-[12px] font-bold text-foreground">
                      Prepare the work
                    </strong>
                    <small className="text-[11px] leading-[1.45] text-muted-foreground">
                      Organize, research and draft
                    </small>
                  </span>
                  <span className="rukh-home-flow-state text-muted-foreground">
                    <StepArrowIcon />
                  </span>
                </li>
                <li className="rukh-home-flow-step grid min-h-[65px] grid-cols-[34px_minmax(0,1fr)_20px] items-center gap-3 border-t border-border py-[10px] dark:bg-surface-raised">
                  <span className="rukh-home-flow-symbol grid size-8 place-items-center rounded-[10px] bg-muted text-primary">
                    <EditorIcon />
                  </span>
                  <span className="rukh-home-flow-copy grid min-w-0 gap-1">
                    <strong className="text-[12px] font-bold text-foreground">
                      Bring it back for review
                    </strong>
                    <small className="text-[11px] leading-[1.45] text-muted-foreground">
                      You decide what happens next
                    </small>
                  </span>
                  <span className="rukh-home-flow-state text-muted-foreground">
                    <StepArrowIcon />
                  </span>
                </li>
              </ol>
            </div>
            <div className="rukh-home-product-footer mt-[15px] flex items-center justify-between gap-[14px] border-t border-border pt-[17px] max-[620px]:flex-col max-[620px]:items-start max-[620px]:gap-3 max-[380px]:gap-[10px]">
              <p className="m-0 max-w-[34ch] text-[12px] leading-[1.55] text-muted-foreground max-[620px]:max-w-[42ch]">
                Sign in to access your conversations and available workspace
                services.
              </p>
              <AppLink
                className={`rukh-home-action ${ACTION_LINK_CLASSES}`}
                href="/coworker"
              >
                Open AI Coworker{" "}
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </AppLink>
            </div>
          </article>

          <article className="rukh-home-product rukh-home-product--fly flex min-h-[490px] min-w-0 flex-col rounded-[16px] border border-border bg-card p-[clamp(23px,3vw,36px)] shadow-[0_10px_30px_rgba(25,30,24,0.045)] max-[980px]:min-h-[450px] max-[620px]:min-h-0 max-[620px]:rounded-[19px] max-[620px]:px-[19px] max-[620px]:py-[22px]">
            <div className="rukh-home-product-top flex items-center justify-between gap-4">
              <span className="rukh-home-product-icon grid size-[44px] shrink-0 place-items-center rounded-[14px] border border-border bg-card text-primary">
                <CodeIcon />
              </span>
              <span className="rukh-home-product-status text-[10px] font-bold tracking-[0.025em] text-success">
                Workspace available
              </span>
            </div>
            <div className="rukh-home-product-copy mt-[25px] max-[620px]:mt-5">
              <h2 className="m-0 text-[clamp(25px,2.4vw,32px)] leading-[1.1] font-semibold tracking-[-0.055em] text-foreground max-[620px]:text-[27px]">
                Fly
              </h2>
              <p className="mt-[11px] mb-0 max-w-[56ch] text-[14px] leading-[1.75] text-muted-foreground">
                A dedicated coding workspace for multi-file source drafts,
                private file saving, isolated HTML previews and Rukh code
                review. Python 3.11 execution is available only when the
                isolated sandbox is enabled; other language runtimes and Git
                repository access are not connected yet.
              </p>
            </div>
            <div
              className="rukh-home-code-preview mt-auto flex flex-col gap-[10px] rounded-[13px] border border-white/10 bg-code-panel p-[18px] text-code-text max-[620px]:mt-7"
              aria-label="Fly code workspace preview"
            >
              <div className="flex justify-between gap-3 text-[11px] text-code-text">
                <span>main.py</span>
                <small className="text-[9px] font-bold tracking-[0.12em] text-code-muted">
                  PYTHON SOURCE
                </small>
              </div>
              <pre className="m-0 overflow-auto font-mono text-[12px] leading-[1.75] text-code-text">
                <code>
                  def main():{"\n"} print("Hello from Fly"){"\n"}
                  {"\n"}main()
                </code>
              </pre>
              <small className="text-[9px] font-bold tracking-[0.12em] text-code-muted">
                EDIT · RUN · REVIEW
              </small>
            </div>
            <div className="rukh-home-product-footer mt-[15px] flex items-center justify-between gap-[14px] border-t border-border pt-[17px] max-[620px]:flex-col max-[620px]:items-start max-[620px]:gap-3 max-[380px]:gap-[10px]">
              <p className="m-0 max-w-[34ch] text-[12px] leading-[1.55] text-muted-foreground max-[620px]:max-w-[42ch]">
                Local drafts remain in this browser tab until saved to Rukh
                Files.
              </p>
              <AppLink
                className={`rukh-home-action ${ACTION_LINK_CLASSES}`}
                href="/fly"
              >
                Open Fly{" "}
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </AppLink>
            </div>
          </article>

          <article className="rukh-home-product rukh-home-product--writing flex min-h-[490px] min-w-0 flex-col rounded-[16px] border border-border bg-muted p-[clamp(23px,3vw,36px)] shadow-[0_10px_30px_rgba(25,30,24,0.045)] max-[980px]:min-h-[450px] max-[620px]:min-h-0 max-[620px]:rounded-[19px] max-[620px]:px-[19px] max-[620px]:py-[22px] dark:bg-card">
            <div className="rukh-home-product-top flex items-center justify-between gap-4">
              <span className="rukh-home-product-icon grid size-[44px] shrink-0 place-items-center rounded-[14px] border border-border bg-card text-primary">
                <WritingIcon />
              </span>
              <span className="rukh-home-product-status text-[10px] font-bold tracking-[0.025em] text-success">
                Available
              </span>
            </div>
            <div className="rukh-home-product-copy mt-[25px] max-[620px]:mt-5">
              <h2 className="m-0 text-[clamp(25px,2.4vw,32px)] leading-[1.1] font-semibold tracking-[-0.055em] text-foreground max-[620px]:text-[27px]">
                Writing Assistant
              </h2>
              <p className="mt-[11px] mb-0 max-w-[56ch] text-[14px] leading-[1.75] text-muted-foreground">
                Refine multilingual writing with spelling, grammar, punctuation,
                clarity and contextual AI suggestions. Review, apply or dismiss
                changes while preserving the original meaning and tone.
              </p>
            </div>
            <div className="rukh-home-editor-preview mt-auto border-t border-border-strong pt-[25px] max-[620px]:mt-7 max-[620px]:pt-5 dark:border-border dark:bg-card">
              <div className="rukh-home-editor-preview-heading flex justify-between gap-3 text-[9px] font-bold tracking-[0.12em] text-muted-foreground">
                <span>WRITING STUDIO</span>
                <span>REVIEW</span>
              </div>
              <h3 className="mt-[22px] mb-[9px] max-w-[15ch] text-[clamp(22px,2.1vw,28px)] leading-[1.12] font-semibold tracking-[-0.055em] text-foreground max-[620px]:mt-[17px]">
                A thought, made clear.
              </h3>
              <p className="m-0 max-w-[39ch] text-[13px] leading-[1.8] text-muted-foreground">
                Improve the sentence without losing the original meaning or
                tone.
              </p>
              <div className="rukh-home-editor-preview-checks mt-[23px] flex flex-wrap gap-x-[18px] gap-y-2 text-[10px] font-semibold text-foreground">
                {["Spelling", "Grammar", "Clarity"].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-[7px] dark:rounded-full dark:bg-primary-soft dark:px-2 dark:py-0.5 dark:text-primary"
                  >
                    <span
                      className="size-[5px] rounded-full bg-primary"
                      aria-hidden="true"
                    />
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="rukh-home-product-footer mt-[15px] flex items-center justify-between gap-[14px] border-t border-border pt-[17px] max-[620px]:flex-col max-[620px]:items-start max-[620px]:gap-3 max-[380px]:gap-[10px]">
              <p className="m-0 max-w-[34ch] text-[12px] leading-[1.55] text-muted-foreground max-[620px]:max-w-[42ch]">
                Keep the words, tone and final edit in your hands.
              </p>
              <AppLink
                className={`rukh-home-action ${ACTION_LINK_CLASSES}`}
                href="/writing"
              >
                Open Writing Assistant{" "}
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </AppLink>
            </div>
          </article>
        </section>

        <footer className="rukh-home-footer mt-[34px] grid grid-cols-3 items-center gap-4 border-t border-border pt-[19px] max-[620px]:mt-6 max-[620px]:grid-cols-2 max-[620px]:gap-[9px]">
          <span className="rukh-home-footer-brand text-[12px] font-bold tracking-[-0.035em] text-foreground">
            Rukh AI
          </span>
          <p className="m-0 text-center text-[10px] leading-[1.5] text-muted-foreground max-[620px]:col-span-2 max-[620px]:row-start-2 max-[620px]:text-left">
            Thoughtful writing. Work that moves forward.
          </p>
          <span className="rukh-home-footer-note text-right text-[10px] leading-[1.5] text-muted-foreground">
            A workspace built around your next step.
          </span>
        </footer>
      </main>
    </div>
  );
}
