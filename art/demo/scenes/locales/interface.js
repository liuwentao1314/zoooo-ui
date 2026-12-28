// One presentation layer for the React app and its independently mounted scene documents.
// Store source text on the original node so a language change never replaces controls or drafts.
(() => {
  const key = 'zoooo.interface-language.v1';
  const attributes = ['aria-label','aria-description','title','placeholder','alt'];
  const excluded = 'script,style,textarea,[contenteditable="true"],[translate="no"]';
  const originals = new WeakMap();
  const catalogs = new Map();
  let language, catalogsByScope;
  const read = () => {
    const previewLanguage = document.documentElement.dataset.previewLanguage;
    if (previewLanguage) return previewLanguage === 'en-US' ? 'en' : 'zh-CN';
    try {return localStorage.getItem(key) === 'en' ? 'en' : 'zh-CN'} catch {return 'zh-CN'}
  };
  const standaloneRoom = /\/party-room\.html$/.test(location.pathname);
  const roomDocument = () => standaloneRoom || document.documentElement.hasAttribute('data-party-room-locale');
  const roomContext = node => roomDocument() || Boolean(node?.closest('main[data-prop-room]'));
  const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');

  function catalog(messages) {
    const patterns = Object.entries(messages)
      .filter(([source]) => /\{\d+\}/.test(source))
      .sort(([a],[b]) => b.replace(/\{\d+\}/g,'').length - a.replace(/\{\d+\}/g,'').length)
      .map(([source,format]) => {
        const slots = [];
        const parts = source.split(/(\{\d+\})/g).map(part => {
          if (!/^\{\d+\}$/.test(part)) return escapeRegex(part);
          slots.push(part);
          return '(.+?)';
        });
        const anchor=source.split(/\{\d+\}/g).sort((a,b)=>b.length-a.length)[0];
        return {match:new RegExp('^'+parts.join('')+'$'),format,slots,anchor};
      });
    return {dictionary:messages, patterns};
  }

  function text(source, inRoom = roomDocument()) {
    if (!catalogsByScope || !source || !source.trim() || /^[-+\d\s:.%/]+$/.test(source)) return source;
    const {dictionary,patterns} = inRoom ? catalogsByScope.room : catalogsByScope.common;
    const trimmed = source.trim();
    const normalized = trimmed.replace(/\s+/g,' ');
    let result = Object.hasOwn(dictionary,normalized) ? dictionary[normalized] : null;
    if (result == null && normalized.length < 620 && (language !== 'en' || /[\u3400-\u9fff]/.test(normalized))) {
      for (const {match,format,slots,anchor} of patterns) {
        if (!normalized.includes(anchor)) continue;
        const found = match.exec(normalized);
        if (!found) continue;
        result = format.replace(/\{\d+\}/g, slot => {
          const value = found[slots.indexOf(slot) + 1];
          return value != null && inRoom && Object.hasOwn(dictionary,value) ? dictionary[value] : value ?? slot;
        });
        break;
      }
    }
    return result == null ? source : source.slice(0,source.indexOf(trimmed))+result+source.slice(source.indexOf(trimmed)+trimmed.length);
  }

  function paint(node,field,current,write) {
    if (current == null) return;
    let fields = originals.get(node);
    const previous = fields?.get(field);
    const source = previous?.display === current ? previous.source : current;
    const display = text(source, roomContext(node.nodeType === Node.TEXT_NODE ? node.parentElement : node));
    if (display === source && !previous) return;
    if (!fields) { fields = new Map(); originals.set(node,fields) }
    fields.set(field,{source,display});
    if (display !== current) write(display);
  }
  function hiddenFromTranslation(node, attribute = false) {
    const selector = attribute && roomContext(node) ? 'script,style,[translate="no"]' : excluded;
    return node?.closest(selector);
  }
  function render(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.parentElement && !node.parentElement.closest(excluded)) {
        paint(node,'text',node.data,value=>{
          const parent=node.parentElement;
          if(parent.tagName==='OPTION' && !parent.hasAttribute('value'))parent.value=parent.value;
          node.data=value;
        });
      }
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || hiddenFromTranslation(node, true)) return;
    for (const attr of attributes) if(node.hasAttribute(attr))paint(node,attr,node.getAttribute(attr),v=>node.setAttribute(attr,v));
    if (!node.matches('textarea,[contenteditable="true"]')) for (const child of node.childNodes) render(child);
  }
  const observer = new MutationObserver(records=>{
    for (const record of records) {
      if (record.type === 'childList') {for (const node of record.addedNodes) render(node)}
      else if(record.type === 'attributes'){
        if(record.attributeName === 'data-party-room-locale' || record.attributeName === 'data-prop-room'){
          render(record.target);
        } else if(!hiddenFromTranslation(record.target, true))paint(record.target,record.attributeName,record.target.getAttribute(record.attributeName),v=>record.target.setAttribute(record.attributeName,v));
      } else render(record.target);
    }
  });
  function apply() {
    const next = read();
    if (next === language) return;
    language = next;
    document.documentElement.lang=next;
    if (!catalogs.has(next)) catalogs.set(next,fetch('../../locales/'+next+'.json')
      .then(response=>{if(!response.ok)throw new Error('Language catalog unavailable');return response.json()})
      .catch(error=>{catalogs.delete(next);throw error}));
    catalogs.get(next).then(messages=>{
      if(next!==language)return;
      const {partyRoom, ...common} = messages;
      catalogsByScope = {common:catalog(common), room:catalog({...common,...partyRoom})};
      render(document.documentElement);
      if (document.documentElement.dataset.previewLanguage) window.dispatchEvent(new Event('photo-wall-locale-ready'));
      if (roomDocument()) window.dispatchEvent(new Event('zoooo-locale-ready'));
    }).catch(()=>{if(next===language)language=null});
  }
  window.zooooLocale = {get language(){return language || read()}, text};
  window.addEventListener('storage',e=>{if(e.key===key||e.key===null)window.dispatchEvent(new Event('zoooo-language'))});
  window.addEventListener('zoooo-language',apply);
  observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:[...attributes,'data-party-room-locale','data-prop-room']});
  apply();
})();
