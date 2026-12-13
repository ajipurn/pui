import { createUndoStack as a } from "@ui-sdk/core";
function s(c, n) {
  const e = a(c, n);
  let o = c;
  function t(r) {
    return r !== void 0 && (o = r), r;
  }
  return {
    get current() {
      return o;
    },
    seal: e.seal,
    canUndo: e.canUndo,
    canRedo: e.canRedo,
    undo: () => t(e.undo()),
    redo: () => t(e.redo()),
    record(r, d) {
      e.record(r, { group: d }), o = r;
    },
    reset(r) {
      e.reset(r), o = r;
    }
  };
}
export {
  s as c
};
