const $ = (s) => document.querySelector(s),
  act = window.paste.desktop;
async function refresh() {
  const c = await act("load");
  if (!c) return act("close");
  $("b").textContent = c.title;
  if (c.type === "image") {
    const img = new Image();
    img.src = window.paste.imageUrl(c.image);
    img.alt = c.title;
    $("main").replaceChildren(img);
  } else $("main").textContent = (c.expanded ?? c.text).replace("{{光标}}", "│");
}
function fold() {
  act("fold");
  $("#fold").textContent = document.body.classList.toggle("fold") ? "+" : "−";
}
$("b").ondblclick = $("main").ondblclick = $("#fold").onclick = fold;
$("#close").onclick = () => act("close");
$("#copy").onclick = async () => {
  const r = await act("copy");
  $("#copy").textContent = r.ok ? "✓ 已复制" : "重试";
  setTimeout(() => ($("#copy").textContent = "复制"), 1200);
};
$("#edit").onclick = () => act("edit");
$("input").oninput = (e) => act("opacity", Number(e.target.value) / 100);
document.onkeydown = (e) => {
  if (e.key === "Escape") act("close");
};
window.paste.onChange(refresh);
refresh();
