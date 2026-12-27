// No second React runtime. Use the instance already bundled with the panel.
import {semanticTools} from "./semantic.js";
import {groups,initialTags,readTags,tagMatches,completeTag} from "./groups.js";
export function highlighted(h,text,query){
  const term=query?.trim().replace(/\s+/g," ").replaceAll("／","/");
  if(!text || !term || /^[#＃]/.test(term))return text;
  const start=text.toLowerCase().indexOf(term.toLowerCase());
  if(start<0)return text;
  const end=start+term.length;
  const before=start>64?"…"+text.slice(start-12,start):text.slice(0,start);
  return [before,h("mark",{className:"search-hit",key:"match"},text.slice(start,end)),text.slice(end)];
}
export function clickSelection(items,selected,current,index,ctrl,shift,anchorId){
  const id=items[index].id;
  if(shift){
    const found=items.findIndex(c=>c.id===anchorId);
    const anchor=found<0 ? current : found;
    return {index,ids:items.slice(Math.min(anchor,index),Math.max(anchor,index)+1).map(c=>c.id),anchor:items[anchor]?.id};
  }
  if(!ctrl)return {index,ids:[id],anchor:id};
  const ids=selected.includes(id)?selected.filter(v=>v!==id):[...selected,id];
  if(!ids.length)return {index,ids:[id],anchor:id};
  const active=ids.at(-1);
  return {index:items.findIndex(c=>c.id===active),ids,anchor:active};
}
export function createTools(React, api) {
  const { createElement: h, useState: state, useEffect: effect, useRef: ref } = React;
  const {Tags,SearchTags} = groups(React,api);
  const button = (text, onClick, cls = "secondary-button", props = {}) =>
    h("button", { type: "button", className: cls, onClick, ...props }, text);
  const field = (label, value, change, props = {}) =>
    h(
      "label",
      { className: "tool-field" },
      label,
      h(props.rows ? "textarea" : "input", { ...props, value, onChange: (e) => change(e.target.value) }),
    );
  const actions = (...children) => h("div", { className: "tool-actions" }, ...children);
  const hint = (text) => h("small", { className: "tool-hint" }, text);
  const error = (text) => text && h("div", { role: "alert", className: "form-error" }, text);
  const token = /\{\{\s*([^{}\n]{1,128}?)\s*\}\}/g;
  const variables = (text) => [...new Set([...text.matchAll(token)].map((x) => x[1]))];
  function fill(text, values) {
    const date = new Date(),
      pad = (n) => String(n).padStart(2, "0");
    const defaults = {
      日期: [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join("-"),
      时间: pad(date.getHours()) + ":" + pad(date.getMinutes()),
    };
    return text.replace(token, (_, key) =>
      key === "光标" ? "{{光标}}" : Object.hasOwn(defaults, key) ? defaults[key] : values.get(key) || "",
    );
  }
  function Editor({ clip = {}, kind, initial, app, done, close }) {
    const [title, setTitle] = state(clip.title || ""),
      [body, setBody] = state(clip.text || "");
    const [tags, setTags] = state(initialTags(clip.tags ?? initial)),
      [key, setKey] = state(clip.trigger || "");
    const [fields, setFields] = state(clip.fields?.length ? clip.fields : [{ name: "", value: "" }]);
    const [issue, setIssue] = state(""),
      [busy, setBusy] = state(false);
    const profile = kind === "profile",
      phrase = kind === "phrase";
    const [picture,setPicture]=state(undefined);
    const canAttach=phrase && (!clip.id || (clip.kind==="phrase" && !!clip.image));
    const preview=canAttach && (picture===undefined && clip.thumb ? api.imageUrl(clip.thumb) : picture);
    async function choosePicture(){
      setIssue("");
      try{
        const url=await api.choosePicture();
        if(url)setPicture(url);
      }catch(e){setIssue(e.message.split("Error: ").pop())}
    }
    const save = async () => {
      if (busy) return;
      setBusy(true);
      try {
        await api.librarySave({
          id: clip.id,
          kind,
          title,
          text: body,
          picture: canAttach ? picture : undefined,
          tags: readTags(tags),
          fields,
          trigger: phrase && !preview ? key : "",
        });
        done(kind === "clip" && clip.saved ? "标签已更新" : "已保存到常用");
      } catch (e) {
        setIssue(e.message.split("Error: ").pop());
        setBusy(false);
      }
    };
    const change = (i, k, v) => setFields(fields.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
    return h(
      "div",
      {
        className: "tool-form",
        onKeyDown: (e) => {
          if (e.ctrlKey && e.key === "Enter" && !e.nativeEvent.isComposing) save();
        },
      },
      h(
        "h2",
        null,
        kind === "clip" ? "管理标签" : (clip.id ? "编辑" : "新建") + (profile ? "资料卡" : "模板"),
      ),
      kind === "clip" && h("div",{className:"tag-context",title:clip.title},clip.thumb && h("img",{src:api.imageUrl(clip.thumb),alt:""}),h("span",null,clip.title)),
      kind !== "clip" &&
        field("标题", title, setTitle, {
          autoFocus: true,
          placeholder: profile ? "例如  ·  收货资料" : "便于搜索的名称",
          maxLength: 160,
        }),
      phrase && field("正文", body, setBody, { rows: 4, placeholder: "你好，{{称呼}}，今天是 {{日期}}。" }),
      phrase &&
        hint(
          "用 {{称呼}} 留下待填内容。{{日期}} 和 {{时间}} 自动填写。用 {{引用:标题}} 插入模板，{{光标}} 指定输入位置。",
        ),
      canAttach && h("div",{className:"phrase-picture"},
        preview && h("img",{src:preview,alt:"模板配图"}),
        h("div",null,
          button(preview?"更换图片":"＋ 添加图片",choosePicture,"secondary-button",{disabled:busy}),
          preview && button("移除",()=>setPicture(null),"text-button"),
          hint(preview?"先粘贴文字，再粘贴图片。图文不支持缩写和光标定位。":"可选一张 PNG 或 JPG，最大 20 MB。")
        )
      ),
      phrase && !preview && field("输入缩写 · 可选", key, setKey, { placeholder: "例如 ;dz", maxLength: 25 }),
      phrase && !preview &&
        hint(
          app.settings.expand
            ? "英文键盘输入缩写后按空格展开。支持固定引用和光标定位。"
            : "在「设置 → 通用」开启。缩写支持固定内容和光标定位。",
        ),
      profile &&
        h(
          "div",
          { className: "field-stack" },
          fields.map((f, i) =>
            h(
              "div",
              { key: i, className: "field-row" },
              field("字段", f.name, (v) => change(i, "name", v), { placeholder: "姓名", maxLength: 40 }),
              field("内容", f.value, (v) => change(i, "value", v), {
                placeholder: "填写内容",
                maxLength: 10000,
              }),
              button("×", () => setFields(fields.filter((_, j) => j !== i)), "icon-button", {
                disabled: fields.length === 1,
                title: "移除字段",
              }),
            ),
          ),
          button("＋ 添加字段", () => setFields([...fields, { name: "", value: "" }]), "text-button", {
            disabled: fields.length >= 30,
          }),
          hint("字段按普通文本保存在本机和备份中，请勿填写密码。"),
        ),
      h(Tags,{value:tags,change:setTags,options:app.stats.tags,autoFocus:kind==="clip"}),
      issue && error(issue),
      actions(button("取消", close), button(kind==="clip" && !clip.saved?"加入常用":"保存", save, "primary-button", { disabled: busy })),
    );
  }

  function Use({ clip, output, edit }) {
    const [values, setValues] = state(new Map());
    const names = variables(clip.expanded ?? clip.text)
      .filter((x) => x !== "光标" && !clip.templateError)
      .filter((x) => x !== "日期" && x !== "时间");
    const text = fill(clip.expanded ?? clip.text, values);
    const profile = clip.kind === "profile";
    const missing = !!clip.templateError || names.some((k) => !values.get(k)?.trim());
    return h(
      "div",
      { className: "tool-form" },
      h("h2", null, clip.title),
      error(clip.templateError),
      clip.image && h("div",{className:"phrase-picture"},h("img",{src:api.imageUrl(clip.thumb),alt:"模板配图"}), hint("先粘贴文字，再粘贴图片。")),
      profile
        ? clip.fields.map((f, i) =>
            h(
              "div",
              { className: "profile-row", key: i },
              h("div", null, h("small", null, f.name), h("div", null, f.value)),
              button("复制", () => output(f.value, true, true), "text-button"),
              button("粘贴", () => output(f.value), "text-button"),
            ),
          )
        : h(
            React.Fragment,
            null,
            names.map((name, i) =>
              h(
                React.Fragment,
                { key: name },
                field(name, values.get(name) || "", (v) => setValues(new Map(values).set(name, v)), {
                  autoFocus: i === 0,
                }),
              ),
            ),
            h("div", { className: "tool-preview" }, text.replace("{{光标}}", "│")),
          ),
      actions(
        button("编辑", edit, "text-button"),
        button("复制全部", () => output(profile ? clip.text : text, true), "secondary-button", {
          disabled: !profile && missing,
        }),
        button(profile ? "全部粘贴" : clip.image ? "粘贴图文" : "粘贴", () => output(profile ? clip.text : text), "primary-button", {
          disabled: !profile && missing,
        }),
      ),
    );
  }

  function Merge({ clips, output }) {
    const [sep, setSep] = state("\n"),
      [custom, setCustom] = state(""),
      [order, setOrder] = state("selected");
    const items = [...clips];
    if (order !== "selected") items.sort((a, b) => (a.copiedAt - b.copiedAt) * (order === "old" ? 1 : -1));
    const [values, setValues] = state(new Map());
    const names = [
      ...new Set(items.filter((x) => x.kind === "phrase").flatMap((x) => variables(x.expanded ?? x.text))),
    ]
      .filter((x) => x !== "光标")
      .filter((x) => x !== "日期" && x !== "时间");
    const missing = names.some((k) => !values.get(k)?.trim());
    const text = items
      .map((x) => (x.kind === "phrase" ? fill(x.expanded ?? x.text, values) : x.text))
      .join(sep === "custom" ? custom : sep);
    const problem = items.find((x) => x.templateError)?.templateError;
    const unsupported = !!problem || items.some((c) => c.type === "image" || c.image);
    return h(
      "div",
      { className: "tool-form" },
      h("h2", null, "合并 " + items.length + " 项"),
      h(
        "div",
        { className: "tag-list" },
        [
          ["换行", "\n"],
          ["空格", " "],
          ["逗号", "，"],
          ["无", ""],
          ["自定义", "custom"],
        ].map(([name, k]) =>
          button(name, () => setSep(k), sep === k ? "chip active" : "chip", { key: name, "aria-pressed":sep===k }),
        ),
      ),
      sep === "custom" && field("分隔符", custom, setCustom, { autoFocus: true }),
      h(
        "select",
        { value: order, "aria-label":"合并顺序", onChange: (e) => setOrder(e.target.value) },
        h("option", { value: "selected" }, "按选中顺序"),
        h("option", { value: "old" }, "最早复制在前"),
        h("option", { value: "new" }, "最近复制在前"),
      ),
      names.map((k) =>
        h(
          React.Fragment,
          { key: k },
          field(k, values.get(k) || "", (v) => setValues(new Map(values).set(k, v))),
        ),
      ),
      unsupported
        ? error(problem || "仅支持合并文字和链接，请先取消选中的图片。")
        : h("div", { className: "tool-preview" }, text.slice(0, 4000) + (text.length > 4000 ? "…" : "")),
      actions(
        button("复制", () => output(text, true), "secondary-button", { disabled: unsupported || missing }),
        button("合并粘贴", () => output(text), "primary-button", { disabled: unsupported || missing }),
      ),
    );
  }
  const {useSemantic,Settings,label}=semanticTools(React,api);
  function Quick({ choose,enabled,tagOptions=[] }) {
    const [q, set] = state(""),
      [items, update] = state([]),
      [active, select] = state(0),
      [issue, warn] = state("");
    const input = ref(),
      list = ref(),
      sequence = ref(0),
      [pending, busy] = state(true);
    const smart=useSemantic(true,enabled,q,{quick:true},set,()=>input.current.focus());
    const lastKey=ref(""), queued=ref(null), manualId=ref(null), [revision,refresh]=state(0);
    effect(()=>api.onChange(event=>{
      if(event.kind==="hide"){queued.current=null;manualId.current=null;sequence.current++}
      if(!document.hidden && ["data","memo"].includes(event.kind))refresh(v=>v+1);
    }),[]);
    effect(() => {
      const key=JSON.stringify([q,smart.language,smart.typedTags]);
      if(lastKey.current!==key)manualId.current=null;
      lastKey.current=key;
      const id = ++sequence.current;
      busy(true);
      warn("");
      api
        .query({ quick: true, library:!!smart.typedTags,tags:smart.typedTags,search: smart.search, language:smart.language,semanticIds:smart.ids,limit: 40 })
        .then((r) => {
          if (sequence.current === id) {
            update(r.items);
            const next=r.items.findIndex(item=>item.id===manualId.current);
            if(next<0){manualId.current=null;list.current.scrollTop=0}
            select(Math.max(0,next));
            busy(false);
          }
        })
        .catch((e) => {
          if (sequence.current === id) {
            update([]);
            queued.current=null;
            warn(e.message);
            busy(false);
          }
        });
      return () => {
        sequence.current++;
      };
    }, [q,smart.language,smart.typedTags,smart.ids,revision]);
    function complete(value){queued.current=null;sequence.current++;busy(true);set(value);input.current?.focus()}
    React.useLayoutEffect(()=>{
      if(!pending && manualId.current)list.current.children[active]?.scrollIntoView({block:"nearest"});
    },[pending,items,active]);
    const go = async (i, plain = false,copyOnly=false) => {
      if (pending || !items[i]) return;
      try {
        const ticket=sequence.current;
        const c = await api.get(items[i].id);
        if (c && ticket===sequence.current && !document.hidden) choose(c, plain,copyOnly);
      } catch (e) {
        warn(e.message);
      }
    };
    effect(()=>{
      if(pending || !queued.current)return;
      const request=queued.current;
      queued.current=null;
      if(request.value===q && document.hasFocus() && document.activeElement===input.current)go(active,request.plain,request.copyOnly);
    },[pending,items]);
    return h(
      "div",
      {
        className: "quick-view",
        onKeyDown: (e) => {
          if (e.nativeEvent.isComposing || e.keyCode===229) return;
          queued.current=null;
          if (e.key === "Escape") {api.hide();return}
          if(e.target.closest("button"))return;
          const copyOnly=e.ctrlKey && !e.altKey && !e.shiftKey && e.key.toLowerCase()==="c" &&
            e.target===input.current && input.current.selectionStart===input.current.selectionEnd;
          if (e.key === "Enter" || copyOnly){
            e.preventDefault();
            if(pending || input.current.value!==q)queued.current={value:input.current.value,plain:e.shiftKey,copyOnly};
            else go(active,e.shiftKey,copyOnly);
          }
          if (["ArrowDown", "ArrowUp"].includes(e.key)) {
            e.preventDefault();
            if(pending)return;
            const i = Math.max(0, Math.min(items.length - 1, active + (e.key === "ArrowDown" ? 1 : -1)));
            manualId.current=items[i]?.id;
            select(i);
            list.current.children[i]?.scrollIntoView({ block: "nearest" });
          }
        },
      },
      h(
        "header",
        null,
        h("svg", {width:19,height:19,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round","aria-hidden":true},
          h("circle",{cx:10,cy:10,r:7}),h("path",{d:"m15 15 6 6"})),
        h("input", {
          autoFocus: true,
          ref: input,
          placeholder: enabled?"搜索关键词或描述常用内容":"搜索历史、常用和标签",
          value: q,
          maxLength: 1000,
          onKeyDown:e=>{
            if(e.nativeEvent.isComposing || e.key!=="Tab" || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey)return;
            const first=tagMatches(q,tagOptions)[0];
            if(first){e.preventDefault();e.stopPropagation();complete(completeTag(q,first))}
          },
          onChange: (e) => {
            queued.current=null;
            sequence.current++;
            busy(true);
            set(e.target.value);
          },
        }),
        smart.select,
        button("Esc", () => api.hide(), "text-button"),
      ),
      h(SearchTags,{raw:q,options:tagOptions,choose:complete}),
      h(
        "div",
        { className: "quick-list", ref: list, "aria-busy": pending },
        items.map((c, i) =>
          button(
            h(React.Fragment, null, h("span",{className:"quick-result"},
              h("span",null,highlighted(h,c.title,smart.search)),
              c.matchText && h("span",{className:"quick-context"},highlighted(h,c.matchText,smart.search))),
              h("small", null, label(c))),
            () => go(i),
            active === i ? "current" : "",
            { key: c.id },
          ),
        ),
        !pending && !items.length && hint(issue || smart.info || (smart.language?"该语言下没有结果，试试「全部语言」":q?"没有匹配的内容，换个关键词试试":"暂无复制记录")),
      ),
      h("footer", {className:"keyboard-hints"}, smart.info ||
        [["↑ ↓","选择"],["Enter","粘贴"],["Ctrl+C","复制"],["Shift+Enter","纯文本"]].map(
          ([key,text])=>h("span",{key},h("kbd",null,key),text))),
    );
  }
  return { Editor, Use, Merge, Quick, variables, useSemantic, Settings, label };
}
