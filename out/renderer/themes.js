// Presentation only. Selection and paste stay with the history controller.
function art(clip) {
  return clip.type === "image" || clip.type === "link" ? clip.type :
    clip.kind === "clip" && !clip.note && !clip.text?.includes("\n") ? "text" : "note";
}

export function themeStage(f, theme, items, index, selected, select, paste, api) {
  const clip = items[index];
  if (!clip || !["courier", "orbit"].includes(theme)) return null;
  const orbit = theme === "orbit";
  const start = Math.floor(index / 6) * 6;
  const caption = c => (c.title || c.text || c.source || "").slice(0, 100);
  const message = clip.type === "image"
    ? f.jsx("img", { src: api.imageUrl(clip.thumb), alt: caption(clip), draggable: false })
    : (clip.kind === "clip" ? clip.text : clip.title || clip.text)?.slice(0, 320);
  return f.jsxs("section", {
    className: "art-stage",
    "aria-label": "当前记录预览",
    onWheel: orbit ? e => {
      const stage = e.currentTarget;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (!delta || e.ctrlKey || e.timeStamp < Number(stage.dataset.nextStep || 0)) return;
      stage.dataset.nextStep = String(e.timeStamp + 115);
      select(index + Math.sign(delta));
    } : undefined,
    children: [
      orbit ? f.jsx("div", {
        className: "orbit-ring",
        children: items.slice(start, start + 6).map((c, i) =>
          f.jsx("button", {
            className: "orbit-node art-" + art(c),
            title: caption(c),
            "data-number": start + i + 1,
            "aria-label": "选择第" + (start + i + 1) + "条 " + caption(c),
            "aria-pressed": index === start + i,
            onClick: () => select(start + i),
            onDoubleClick: () => paste(c)
          }, c.id))
      }) : f.jsx("div", { className: "messenger", "aria-hidden": true }),
      f.jsxs("div", {
        className: "art-caption",
        children: [
          f.jsx("div", { className: "art-message", children: message }),
          f.jsx("button", {
            className: "art-paste",
            disabled: selected.length !== 1 || selected[0] !== clip.id,
            onClick: () => paste(clip),
            children: selected.length > 1 ? "已选 " + selected.length :
              clip.kind === "profile" ? "字段" : "粘贴 ↵"
          })
        ]
      })
    ]
  });
}
