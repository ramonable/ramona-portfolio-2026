// The gallery supplies the focused artwork's bounds in viewport coordinates.
function PortfolioMedia({ react, project, rect, mobile }) {
  const h = react.createElement;
  const dialog = react.useRef(null);
  const [run, setRun] = react.useState(null);
  const [status, setStatus] = react.useState("failed");
  const frame = {
    left: rect.x,
    top: rect.y,
    width: rect.w,
    height: rect.h,
  };
  if (project.video) {
    return h(
      "div",
      { className: "media-frame", style: frame },
      h("video", {
        controls: true,
        muted: true,
        playsInline: true,
        autoPlay: !matchMedia("(prefers-reduced-motion: reduce)").matches,
        src: project.video,
        "aria-label": "Assist Me guided walkthrough",
        onClick: (e) => e.stopPropagation(),
      }),
    );
  }
  if (!project.screen && !project.demo) return null;

  function trigger() {
    return h(
      "section",
      { className: "example" },
      h("p", { className: "example-label" }, "Kafka trigger · Sample data"),
      h("h2", null, "Start an agent when a payment fails"),
      h(
        "p",
        null,
        "The filter accepts only failed payments. Choose an event to see whether it starts a run.",
      ),
      h(
        "label",
        null,
        "Payment status",
        h(
          "select",
          {
            value: status,
            onChange: (e) => {
              setRun(null);
              setStatus(e.target.value);
            },
          },
          ["failed", "completed", "pending"].map((value) => h("option", { key: value, value }, value)),
        ),
      ),
      h("button", { className: "info__btn", onClick: () => setRun(status) }, "Send test event →"),
      h(
        "p",
        { role: "status", className: "example-result" },
        run === null
          ? "Waiting for an event"
          : run === "failed"
            ? "Filter matched. The support agent started a run for order 0186."
            : "The payment status was " + run + ". The filter skipped this event.",
      ),
    );
  }

  function trace() {
    return h(
      "section",
      { className: "example" },
      h("p", { className: "example-label" }, "Order support · Sample data"),
      h("h2", null, run ? "Trace for conversation 0186" : "Conversation 0186"),
      run
        ? h(
            "ol",
            { className: "trace-list" },
            h("li", null, "Read order ", h("span", null, "Completed")),
            h("li", null, "Find delivery date ", h("strong", null, "Timed out")),
            h("li", null, "Reply ", h("span", null, "Sent fallback message")),
          )
        : h(
            "div",
            null,
            h("p", { className: "question" }, "Where’s my order?"),
            h("p", { className: "reply" }, "I’m having trouble finding the delivery date."),
          ),
      h(
        "button",
        { className: "info__btn", onClick: () => setRun(!run) },
        run ? "← Back to conversation" : "View trace →",
      ),
    );
  }

  const content = project.screen
    ? h(
        "figure",
        null,
        h("img", { src: project.screen, alt: project.screenAlt }),
        h(
          "figcaption",
          null,
          project.screenAlt,
          " ",
          h("a", { href: project.screen, target: "_blank", rel: "noopener" }, "Full size ↗"),
        ),
      )
    : project.demo === "trigger"
      ? trigger()
      : trace();

  return h(
    react.Fragment,
    null,
    !mobile &&
      h(
        "div",
        { className: "media-frame", style: frame },
        h(
          "button",
          {
            className: "media-open glass",
            "aria-haspopup": "dialog",
            onClick: () => dialog.current.showModal(),
          },
          project.screen ? "View original screen" : project.hoverLabel,
        ),
      ),
    h(
      "dialog",
      {
        ref: dialog,
        className: "viewer",
        "aria-label": project.title,
        onClick: (e) => {
          if (e.target === dialog.current) dialog.current.close();
        },
        onClose: () => {
          setStatus("failed");
          setRun(null);
        },
      },
      h(
        "div",
        null,
        content,
        h(
          "button",
          {
            type: "button",
            className: "viewer-close",
            "aria-label": "Close preview",
            onClick: () => dialog.current.close(),
          },
          "×",
        ),
      ),
    ),
  );
}
