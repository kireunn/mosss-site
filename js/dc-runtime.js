/*
 * Мини-рантайм для шаблонов сайта MOSSS.
 * Шаблон лежит в <template id="tpl"> и использует:
 *   {{путь}}                — подстановка значения из renderVals()
 *   <sc-for list as>        — повтор
 *   <sc-if value>           — условие
 *   onClick="{{fn}}"        — обработчики событий
 * Рендер идёт через Preact, поэтому DOM обновляется точечно (фокус в полях не теряется).
 */
(function () {
  var h = preact.h;

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (patch) {
    var p = typeof patch === 'function' ? patch(this.state) : patch;
    this.state = Object.assign({}, this.state, p);
    schedule();
  };
  DCLogic.prototype.forceUpdate = function () { schedule(); };
  window.DCLogic = DCLogic;

  var comp = null, tplNodes = [], root = null, queued = false;

  function schedule() {
    if (queued) return;
    queued = true;
    (window.requestAnimationFrame || setTimeout)(function () { queued = false; draw(); });
  }

  function look(scope, path) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var v = scope, parts = path.split('.');
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  function whole(str) { var m = /^\s*\{\{([^}]+)\}\}\s*$/.exec(str || ''); return m ? m[1] : null; }
  function interp(scope, str) {
    return str.replace(/\{\{([^}]+)\}\}/g, function (m, p) { var v = look(scope, p); return v == null ? '' : String(v); });
  }

  // Имена событий: onChange у полей ввода срабатывает на каждый символ
  function eventName(attr, tag) {
    var n = attr.slice(2);
    var lower = n.toLowerCase();
    if (lower === 'change' && (tag === 'input' || tag === 'textarea')) return 'onInput';
    return 'on' + n.charAt(0).toUpperCase() + n.slice(1);
  }

  function build(node, scope, out) {
    if (node.nodeType === 3) {
      var t = interp(scope, node.textContent);
      if (t !== '') out.push(t);
      return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.localName;
    if (tag === 'sc-for') {
      var list = look(scope, whole(node.getAttribute('list'))) || [];
      var as = node.getAttribute('as');
      for (var i = 0; i < list.length; i++) {
        var s2 = Object.assign({}, scope); s2[as] = list[i]; s2.$index = i;
        kids(node, s2, out);
      }
      return;
    }
    if (tag === 'sc-if') {
      if (look(scope, whole(node.getAttribute('value')))) kids(node, scope, out);
      return;
    }
    var props = {};
    for (var a = 0; a < node.attributes.length; a++) {
      var at = node.attributes[a], name = at.name, w = whole(at.value);
      if (/^hint-/.test(name)) continue;
      if (/^on[a-z]/i.test(name)) {
        var fn = w ? look(scope, w) : null;
        if (typeof fn === 'function') props[eventName(name, tag)] = fn;
        continue;
      }
      if (name === 'autofocus') { props.autofocus = true; continue; }
      if (name === 'value' && (tag === 'input' || tag === 'textarea')) { props.value = w ? (look(scope, w) == null ? '' : look(scope, w)) : at.value; continue; }
      props[name] = w ? look(scope, w) : interp(scope, at.value);
      if (props[name] === undefined || props[name] === null) delete props[name];
    }
    var children = [];
    kids(node, scope, children);
    out.push(h.apply(null, [tag, props].concat(children)));
  }
  function kids(node, scope, out) {
    var c = node.content ? node.content.childNodes : node.childNodes;
    for (var i = 0; i < c.length; i++) build(c[i], scope, out);
  }

  function draw() {
    var vals = comp.renderVals();
    var out = [];
    for (var i = 0; i < tplNodes.length; i++) build(tplNodes[i], vals, out);
    preact.render(h(preact.Fragment, null, out), root);
  }

  window.DCRuntime = {
    mount: function (Component, rootEl, tplEl) {
      root = rootEl; tplNodes = Array.prototype.slice.call(tplEl.content.childNodes);
      comp = new Component({});
      draw();
      if (typeof comp.componentDidMount === 'function') comp.componentDidMount();
    }
  };
})();
