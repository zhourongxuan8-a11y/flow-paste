import {groups} from "./groups.js";
export function features(R, api) {
  const { createElement: h, useState: use, useEffect: effect, useRef: ref } = R;
  const btn = (text, onClick, className = "secondary-button", props = {}) =>
    h("button", { className, onClick, type: "button", ...props }, text);
  const line = (name, control) => h("div", { className: "setting-row" }, h("strong", null, name), control);
  const parts = {
    brand: "名称与 Logo",
    source: "来源应用",
    time: "复制时间",
    size: "字符数与大小",
    footer: "底部提示",
    icons: "装饰图标",
  };
  const Toggle = (label, on, fn) =>
    btn(h("i"), () => fn(!on), "toggle" + (on ? " on" : ""), {
      role: "switch",
      "aria-label": label,
      "aria-checked": on,
    });
  function Look({ s, save }) {
    const hidden = s.hiddenParts || [];
    return h(
      "section",
      { className: "clean-options" },
      line(
        "极简模式",
        Toggle("极简模式", hidden.length === 6, (v) => save({ hiddenParts: v ? Object.keys(parts) : [] })),
      ),
      h("small", null, "勾选需要隐藏的内容"),
      h(
        "div",
        null,
        ...Object.keys(parts).map((k) =>
          h(
            "label",
            { key: k },
            h("input", {
              type: "checkbox",
              checked: hidden.includes(k),
              onChange: () =>
                save({ hiddenParts: hidden.includes(k) ? hidden.filter((v) => v !== k) : [...hidden, k] }),
            }),
            parts[k],
          ),
        ),
      ),
      line(
        "鼠标悬停预览",
        Toggle("悬停预览", s.hoverPreview, (v) => save({ hoverPreview: v })),
      ),
    );
  }
  function General({ s, save }) {
    return h(
      R.Fragment,
      null,
      s.panelPosition === "edge" &&
        line(
          "右侧停留时间",
          h(
            "select",
            { value: s.edgeDelay, onChange: (e) => save({ edgeDelay: +e.target.value }) },
            ...[100, 300, 500].map((v) => h("option", { key: v, value: v }, v + " 毫秒")),
          ),
        ),
      line(
        "按粘贴次数排序",
        Toggle("频率排序", s.frequent, (v) => save({ frequent: v })),
      ),
      line(
        "后台识别图片文字",
        Toggle("自动识别", s.autoOcr, (v) => save({ autoOcr: v })),
      ),
      h("small", { className: "tool-hint" }, "使用 Windows 本机识别，结果可搜索。关闭后保留已识别的文字。"),
    );
  }
  function Note({ clip, done }) {
    const [text, set] = use(clip.note || ""),
      [issue, warn] = use("");
    const save = async () => {
      try {
        await api.desktop("note", clip.id, text.trim());
        done("备注已保存");
      } catch (e) {
        warn(e.message);
      }
    };
    return h(
      "div",
      { className: "tool-form" },
      h("h2", null, "备注"),
      h("small", { className: "tool-hint" }, clip.title),
      h(
        "label",
        { className: "tool-field" },
        "备注只用于查找，不随正文粘贴",
        h("textarea", {
          autoFocus: true,
          rows: 5,
          maxLength: 4000,
          value: text,
          placeholder: "记录用途或关键词",
          onChange: (e) => set(e.target.value),
          onKeyDown: (e) => {
            if (e.ctrlKey && e.key === "Enter") save();
          },
        }),
      ),
      issue,
      btn("保存备注", save, "primary-button"),
    );
  }
  function Scan({ clip, output }) {
    const [text, set] = use(""),
      [status, msg] = use(""),
      [box, mark] = use(null);
    const start = ref(),
      latest = ref(0);
    async function read(rect) {
      const ticket = ++latest.current;
      set("");
      msg("正在本机识别…");
      try {
        const t = await api.desktop("ocr", clip.id, rect);
        if (ticket !== latest.current) return;
        set(t);
        msg(t ? "" : "未识别到文字，请扩大选区或重试。");
      } catch (e) {
        if (ticket === latest.current) msg(e.message.split("Error: ").pop());
      }
    }
    effect(() => {
      read();
      return () => {
        latest.current++;
      };
    }, []);
    const point = (e) => {
      const b = e.currentTarget.getBoundingClientRect(),
        unit = (v) => Math.min(1, Math.max(0, v));
      return [unit((e.clientX - b.x) / b.width), unit((e.clientY - b.y) / b.height)];
    };
    function move(e) {
      if (!start.current) return;
      const [x, y] = point(e),
        [a, b] = start.current;
      const rect = { x: Math.min(x, a), y: Math.min(y, b), width: Math.abs(x - a), height: Math.abs(y - b) };
      mark(rect);
      return rect;
    }
    const contacts = [
      ...new Set(
        text.match(
          /https?:\/\/[^\s，。！？；）]+|[A-Za-z0-9._%+-]+@[\w.-]+\.[A-Za-z]{2,}|\+?\d[\d ()-]{5,20}\d/gi,
        ) || [],
      ),
    ];
    return h(
      "div",
      { className: "tool-form" },
      h("h2", null, "提取图片文字"),
      h("small", { className: "tool-hint" }, "在图上拖动框选，或识别整张图片。可直接修改识别结果。"),
      h(
        "div",
        { className: "scan-wrap" },
        h(
          "div",
          {
            className: "scan-image",
            onPointerDown: (e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              start.current = point(e);
              mark(null);
            },
            onPointerMove: move,
            onPointerCancel: () => {
              start.current = null;
              mark(null);
            },
            onPointerUp: (e) => {
              const b = move(e);
              start.current = null;
              if (b && b.width > 0.008 && b.height > 0.008) read(b);
              else {
                mark(null);
                read();
              }
            },
          },
          h("img", { src: api.imageUrl(clip.image), draggable: false }),
          box &&
            h("i", {
              style: {
                left: box.x * 100 + "%",
                top: box.y * 100 + "%",
                width: box.width * 100 + "%",
                height: box.height * 100 + "%",
              },
            }),
        ),
      ),
      status && h("small", { role: "status" }, status),
      h(
        "label",
        { className: "tool-field" },
        box ? "选区文字" : "全文",
        h("textarea", { rows: 4, value: text, onChange: (e) => set(e.target.value) }),
      ),
      contacts.length > 0 &&
        h(
          "div",
          { className: "tag-list" },
          contacts
            .slice(0, 24)
            .map((s) => btn(s, () => output(s, true, true), "chip", { key: s, title: "点击复制" })),
        ),
      h(
        "div",
        { className: "tool-actions" },
        btn(
          "识别整图",
          () => {
            mark(null);
            read();
          },
          "text-button",
        ),
        btn(box ? "复制选区" : "复制全文", () => output(text, true, true), "primary-button", {
          disabled: !text,
        }),
      ),
    );
  }
  const {Tree}=groups(R,api);
  function Favorite({ app, clip, ids, done }) {
    const [query,search]=use("");
    const [error, warn] = use("");
    async function pick(b) {
      const value = ids.length > 1 || !clip.boardIds.includes(b.id);
      try {
        await api.pin(ids, b.id, value);
        done(value ? "已收藏到 " + b.name : "已移出 " + b.name);
      } catch (e) {
        warn(e.message);
      }
    }
    return h(
      "div",
      { className: "tool-form" },
      h("h2", null, "收藏分组"),
      h("input",{className:"tree-search",type:"search",autoFocus:true,placeholder:"搜索收藏分组",value:query,onChange:e=>search(e.target.value)}),
      h(Tree,{items:app.boards,scope:"favorite",checked:clip.boardIds,onPick:pick,search:query}),
      !app.boards.length && h("small", null, "先用 ＋ 新建收藏分组"),
      error,
    );
  }
  function usePreview(enabled, side) {
    const [peek, setPeek] = use(null);
    const timer = ref(), dragging = ref(false);
    const keep = () => clearTimeout(timer.current);
    function clearPeek() {
      keep();
      dragging.current = false;
      setPeek(null);
    }
    function leave() {
      keep();
      if (!dragging.current) timer.current = setTimeout(clearPeek, 170);
    }
    function enter(e, clip) {
      keep();
      if (dragging.current || peek?.clip.id === clip.id) return;
      setPeek(null);
      if (!enabled || e.buttons) return;
      const card = e.currentTarget;
      timer.current = setTimeout(() => {
        if (!card.isConnected || !card.matches(":hover")) return;
        const r = card.getBoundingClientRect();
        const width = Math.min(310, innerWidth * 0.72);
        const clamp = (v, max) => Math.max(10, Math.min(v, max - 10));
        const style = { width };
        // Place the nearest edge flush against the record so the pointer can cross directly.
        if (!side && Math.max(r.left, innerWidth - r.right) >= width + 10) {
          style.left = r.left > innerWidth - r.right ? r.left - width : r.right;
          style.top = clamp(r.top, innerHeight - 128);
          style.maxHeight = Math.min(250, innerHeight - style.top - 10);
        } else {
          style.left = clamp((r.left + r.right - width) / 2, innerWidth - width);
          const above = r.top > innerHeight - r.bottom;
          const space = above ? r.top : innerHeight - r.bottom;
          const height = Math.min(250, innerHeight * 0.32, Math.max(92, space - 10));
          style.maxHeight = height;
          style[above ? "bottom" : "top"] = Math.min(innerHeight - space, innerHeight - height - 10);
        }
        setPeek({ clip, style });
      }, 1200);
    }
    effect(() => {
      function scroll(e) {
        if (!e.target.closest?.(".peek")) clearPeek();
      }
      function release(e) {
        if (!dragging.current) return;
        dragging.current = false;
        if (!document.elementFromPoint(e.clientX,e.clientY)?.closest(".peek")) leave();
      }
      document.addEventListener("scroll", scroll, true);
      window.addEventListener("resize", clearPeek);
      window.addEventListener("mouseup", release, true);
      window.addEventListener("blur", clearPeek);
      return () => {
        keep();
        document.removeEventListener("scroll", scroll, true);
        window.removeEventListener("resize", clearPeek);
        window.removeEventListener("mouseup", release, true);
        window.removeEventListener("blur", clearPeek);
      };
    }, []);
    effect(clearPeek, [enabled,side]);
    return { peek, clearPeek, enter, leave, keep, drag: () => {keep();dragging.current=true} };
  }
  function Pop({ preview }) {
    const { clip, style } = preview.peek;
    const text = clip.expanded ?? clip.text;
    return h("aside", {
        className: "peek", style,
        onMouseEnter: preview.keep, onMouseLeave: preview.leave,
        onMouseDown: preview.drag, onMouseMove: e => { if (!e.buttons) preview.keep() },
        onWheel: e => e.stopPropagation(),
        "aria-label":"悬停预览"
      },
      clip.title && clip.title !== text && clip.title !== "图片" && h("strong",null,clip.title),
      clip.type === "image"
        ? h("img", { src: api.imageUrl(clip.image), draggable:false, alt:"图片预览" })
        : h("p",null,text),
      clip.note && h("small",null,clip.note)
    );
  }
  return { Look, General, Scan, Note, Favorite, Pop, usePreview };
}
