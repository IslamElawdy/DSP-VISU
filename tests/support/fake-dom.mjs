// The smallest stand-in for the browser's `document` that math-render.js can
// build its formulas with. Pass it on as loadApp({ document: fakeDocument }).
// Properties such as `className` and `dir` need no code: they are plain fields.
class FakeNode {
  constructor(name, namespace = null) {
    this.nodeName = name;
    this.namespaceURI = namespace;
    this.childNodes = [];
    this.attributes = {};
    this.classList = { add: (...names) => { this.className = [this.className, ...names].filter(Boolean).join(" "); } };
  }
  // The tests build pages; nobody clicks in them.
  addEventListener() {}
  append(...nodes) { this.childNodes.push(...nodes); }
  replaceChildren(...nodes) { this.childNodes = nodes; }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  getAttribute(name) { return this.attributes[name] ?? null; }
  // The formula parser reads this to recognize a sum or limit sign.
  get textContent() { return this.childNodes.map(node => node.textContent).join(""); }
  set textContent(text) { this.replaceChildren(fakeDocument.createTextNode(text)); }
}

export const fakeDocument = {
  createElement: name => new FakeNode(name),
  createElementNS: (namespace, name) => new FakeNode(name, namespace),
  createTextNode: text => ({ nodeName: "#text", textContent: String(text) })
};
