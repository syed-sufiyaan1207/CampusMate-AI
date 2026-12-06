var ic = { exports: {} }, Ra = {}, sc = { exports: {} }, Ie = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ip;
function A7() {
  if (ip) return Ie;
  ip = 1;
  var t = Symbol.for("react.element"), e = Symbol.for("react.portal"), n = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), l = Symbol.for("react.provider"), c = Symbol.for("react.context"), d = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), g = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), w = Symbol.iterator;
  function S(I) {
    return I === null || typeof I != "object" ? null : (I = w && I[w] || I["@@iterator"], typeof I == "function" ? I : null);
  }
  var z = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, A = Object.assign, P = {};
  function D(I, W, xe) {
    this.props = I, this.context = W, this.refs = P, this.updater = xe || z;
  }
  D.prototype.isReactComponent = {}, D.prototype.setState = function(I, W) {
    if (typeof I != "object" && typeof I != "function" && I != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, I, W, "setState");
  }, D.prototype.forceUpdate = function(I) {
    this.updater.enqueueForceUpdate(this, I, "forceUpdate");
  };
  function q() {
  }
  q.prototype = D.prototype;
  function H(I, W, xe) {
    this.props = I, this.context = W, this.refs = P, this.updater = xe || z;
  }
  var U = H.prototype = new q();
  U.constructor = H, A(U, D.prototype), U.isPureReactComponent = !0;
  var _ = Array.isArray, Z = Object.prototype.hasOwnProperty, ee = { current: null }, L = { key: !0, ref: !0, __self: !0, __source: !0 };
  function O(I, W, xe) {
    var Ae, Re = {}, Oe = null, je = null;
    if (W != null) for (Ae in W.ref !== void 0 && (je = W.ref), W.key !== void 0 && (Oe = "" + W.key), W) Z.call(W, Ae) && !L.hasOwnProperty(Ae) && (Re[Ae] = W[Ae]);
    var Me = arguments.length - 2;
    if (Me === 1) Re.children = xe;
    else if (1 < Me) {
      for (var Fe = Array(Me), at = 0; at < Me; at++) Fe[at] = arguments[at + 2];
      Re.children = Fe;
    }
    if (I && I.defaultProps) for (Ae in Me = I.defaultProps, Me) Re[Ae] === void 0 && (Re[Ae] = Me[Ae]);
    return { $$typeof: t, type: I, key: Oe, ref: je, props: Re, _owner: ee.current };
  }
  function se(I, W) {
    return { $$typeof: t, type: I.type, key: W, ref: I.ref, props: I.props, _owner: I._owner };
  }
  function le(I) {
    return typeof I == "object" && I !== null && I.$$typeof === t;
  }
  function Pe(I) {
    var W = { "=": "=0", ":": "=2" };
    return "$" + I.replace(/[=:]/g, function(xe) {
      return W[xe];
    });
  }
  var Te = /\/+/g;
  function Ne(I, W) {
    return typeof I == "object" && I !== null && I.key != null ? Pe("" + I.key) : W.toString(36);
  }
  function qe(I, W, xe, Ae, Re) {
    var Oe = typeof I;
    (Oe === "undefined" || Oe === "boolean") && (I = null);
    var je = !1;
    if (I === null) je = !0;
    else switch (Oe) {
      case "string":
      case "number":
        je = !0;
        break;
      case "object":
        switch (I.$$typeof) {
          case t:
          case e:
            je = !0;
        }
    }
    if (je) return je = I, Re = Re(je), I = Ae === "" ? "." + Ne(je, 0) : Ae, _(Re) ? (xe = "", I != null && (xe = I.replace(Te, "$&/") + "/"), qe(Re, W, xe, "", function(at) {
      return at;
    })) : Re != null && (le(Re) && (Re = se(Re, xe + (!Re.key || je && je.key === Re.key ? "" : ("" + Re.key).replace(Te, "$&/") + "/") + I)), W.push(Re)), 1;
    if (je = 0, Ae = Ae === "" ? "." : Ae + ":", _(I)) for (var Me = 0; Me < I.length; Me++) {
      Oe = I[Me];
      var Fe = Ae + Ne(Oe, Me);
      je += qe(Oe, W, xe, Fe, Re);
    }
    else if (Fe = S(I), typeof Fe == "function") for (I = Fe.call(I), Me = 0; !(Oe = I.next()).done; ) Oe = Oe.value, Fe = Ae + Ne(Oe, Me++), je += qe(Oe, W, xe, Fe, Re);
    else if (Oe === "object") throw W = String(I), Error("Objects are not valid as a React child (found: " + (W === "[object Object]" ? "object with keys {" + Object.keys(I).join(", ") + "}" : W) + "). If you meant to render a collection of children, use an array instead.");
    return je;
  }
  function He(I, W, xe) {
    if (I == null) return I;
    var Ae = [], Re = 0;
    return qe(I, Ae, "", "", function(Oe) {
      return W.call(xe, Oe, Re++);
    }), Ae;
  }
  function Ye(I) {
    if (I._status === -1) {
      var W = I._result;
      W = W(), W.then(function(xe) {
        (I._status === 0 || I._status === -1) && (I._status = 1, I._result = xe);
      }, function(xe) {
        (I._status === 0 || I._status === -1) && (I._status = 2, I._result = xe);
      }), I._status === -1 && (I._status = 0, I._result = W);
    }
    if (I._status === 1) return I._result.default;
    throw I._result;
  }
  var Se = { current: null }, te = { transition: null }, me = { ReactCurrentDispatcher: Se, ReactCurrentBatchConfig: te, ReactCurrentOwner: ee };
  function oe() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ie.Children = { map: He, forEach: function(I, W, xe) {
    He(I, function() {
      W.apply(this, arguments);
    }, xe);
  }, count: function(I) {
    var W = 0;
    return He(I, function() {
      W++;
    }), W;
  }, toArray: function(I) {
    return He(I, function(W) {
      return W;
    }) || [];
  }, only: function(I) {
    if (!le(I)) throw Error("React.Children.only expected to receive a single React element child.");
    return I;
  } }, Ie.Component = D, Ie.Fragment = n, Ie.Profiler = o, Ie.PureComponent = H, Ie.StrictMode = s, Ie.Suspense = p, Ie.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = me, Ie.act = oe, Ie.cloneElement = function(I, W, xe) {
    if (I == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + I + ".");
    var Ae = A({}, I.props), Re = I.key, Oe = I.ref, je = I._owner;
    if (W != null) {
      if (W.ref !== void 0 && (Oe = W.ref, je = ee.current), W.key !== void 0 && (Re = "" + W.key), I.type && I.type.defaultProps) var Me = I.type.defaultProps;
      for (Fe in W) Z.call(W, Fe) && !L.hasOwnProperty(Fe) && (Ae[Fe] = W[Fe] === void 0 && Me !== void 0 ? Me[Fe] : W[Fe]);
    }
    var Fe = arguments.length - 2;
    if (Fe === 1) Ae.children = xe;
    else if (1 < Fe) {
      Me = Array(Fe);
      for (var at = 0; at < Fe; at++) Me[at] = arguments[at + 2];
      Ae.children = Me;
    }
    return { $$typeof: t, type: I.type, key: Re, ref: Oe, props: Ae, _owner: je };
  }, Ie.createContext = function(I) {
    return I = { $$typeof: c, _currentValue: I, _currentValue2: I, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, I.Provider = { $$typeof: l, _context: I }, I.Consumer = I;
  }, Ie.createElement = O, Ie.createFactory = function(I) {
    var W = O.bind(null, I);
    return W.type = I, W;
  }, Ie.createRef = function() {
    return { current: null };
  }, Ie.forwardRef = function(I) {
    return { $$typeof: d, render: I };
  }, Ie.isValidElement = le, Ie.lazy = function(I) {
    return { $$typeof: y, _payload: { _status: -1, _result: I }, _init: Ye };
  }, Ie.memo = function(I, W) {
    return { $$typeof: g, type: I, compare: W === void 0 ? null : W };
  }, Ie.startTransition = function(I) {
    var W = te.transition;
    te.transition = {};
    try {
      I();
    } finally {
      te.transition = W;
    }
  }, Ie.unstable_act = oe, Ie.useCallback = function(I, W) {
    return Se.current.useCallback(I, W);
  }, Ie.useContext = function(I) {
    return Se.current.useContext(I);
  }, Ie.useDebugValue = function() {
  }, Ie.useDeferredValue = function(I) {
    return Se.current.useDeferredValue(I);
  }, Ie.useEffect = function(I, W) {
    return Se.current.useEffect(I, W);
  }, Ie.useId = function() {
    return Se.current.useId();
  }, Ie.useImperativeHandle = function(I, W, xe) {
    return Se.current.useImperativeHandle(I, W, xe);
  }, Ie.useInsertionEffect = function(I, W) {
    return Se.current.useInsertionEffect(I, W);
  }, Ie.useLayoutEffect = function(I, W) {
    return Se.current.useLayoutEffect(I, W);
  }, Ie.useMemo = function(I, W) {
    return Se.current.useMemo(I, W);
  }, Ie.useReducer = function(I, W, xe) {
    return Se.current.useReducer(I, W, xe);
  }, Ie.useRef = function(I) {
    return Se.current.useRef(I);
  }, Ie.useState = function(I) {
    return Se.current.useState(I);
  }, Ie.useSyncExternalStore = function(I, W, xe) {
    return Se.current.useSyncExternalStore(I, W, xe);
  }, Ie.useTransition = function() {
    return Se.current.useTransition();
  }, Ie.version = "18.3.1", Ie;
}
var sp;
function Fd() {
  return sp || (sp = 1, sc.exports = A7()), sc.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ap;
function E7() {
  if (ap) return Ra;
  ap = 1;
  var t = Fd(), e = Symbol.for("react.element"), n = Symbol.for("react.fragment"), s = Object.prototype.hasOwnProperty, o = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, l = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(d, p, g) {
    var y, w = {}, S = null, z = null;
    g !== void 0 && (S = "" + g), p.key !== void 0 && (S = "" + p.key), p.ref !== void 0 && (z = p.ref);
    for (y in p) s.call(p, y) && !l.hasOwnProperty(y) && (w[y] = p[y]);
    if (d && d.defaultProps) for (y in p = d.defaultProps, p) w[y] === void 0 && (w[y] = p[y]);
    return { $$typeof: e, type: d, key: S, ref: z, props: w, _owner: o.current };
  }
  return Ra.Fragment = n, Ra.jsx = c, Ra.jsxs = c, Ra;
}
var op;
function D7() {
  return op || (op = 1, ic.exports = E7()), ic.exports;
}
var x = D7(), V = Fd(), g0 = {}, ac = { exports: {} }, lr = {}, oc = { exports: {} }, lc = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var lp;
function P7() {
  return lp || (lp = 1, (function(t) {
    function e(te, me) {
      var oe = te.length;
      te.push(me);
      e: for (; 0 < oe; ) {
        var I = oe - 1 >>> 1, W = te[I];
        if (0 < o(W, me)) te[I] = me, te[oe] = W, oe = I;
        else break e;
      }
    }
    function n(te) {
      return te.length === 0 ? null : te[0];
    }
    function s(te) {
      if (te.length === 0) return null;
      var me = te[0], oe = te.pop();
      if (oe !== me) {
        te[0] = oe;
        e: for (var I = 0, W = te.length, xe = W >>> 1; I < xe; ) {
          var Ae = 2 * (I + 1) - 1, Re = te[Ae], Oe = Ae + 1, je = te[Oe];
          if (0 > o(Re, oe)) Oe < W && 0 > o(je, Re) ? (te[I] = je, te[Oe] = oe, I = Oe) : (te[I] = Re, te[Ae] = oe, I = Ae);
          else if (Oe < W && 0 > o(je, oe)) te[I] = je, te[Oe] = oe, I = Oe;
          else break e;
        }
      }
      return me;
    }
    function o(te, me) {
      var oe = te.sortIndex - me.sortIndex;
      return oe !== 0 ? oe : te.id - me.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var l = performance;
      t.unstable_now = function() {
        return l.now();
      };
    } else {
      var c = Date, d = c.now();
      t.unstable_now = function() {
        return c.now() - d;
      };
    }
    var p = [], g = [], y = 1, w = null, S = 3, z = !1, A = !1, P = !1, D = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, H = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function U(te) {
      for (var me = n(g); me !== null; ) {
        if (me.callback === null) s(g);
        else if (me.startTime <= te) s(g), me.sortIndex = me.expirationTime, e(p, me);
        else break;
        me = n(g);
      }
    }
    function _(te) {
      if (P = !1, U(te), !A) if (n(p) !== null) A = !0, Ye(Z);
      else {
        var me = n(g);
        me !== null && Se(_, me.startTime - te);
      }
    }
    function Z(te, me) {
      A = !1, P && (P = !1, q(O), O = -1), z = !0;
      var oe = S;
      try {
        for (U(me), w = n(p); w !== null && (!(w.expirationTime > me) || te && !Pe()); ) {
          var I = w.callback;
          if (typeof I == "function") {
            w.callback = null, S = w.priorityLevel;
            var W = I(w.expirationTime <= me);
            me = t.unstable_now(), typeof W == "function" ? w.callback = W : w === n(p) && s(p), U(me);
          } else s(p);
          w = n(p);
        }
        if (w !== null) var xe = !0;
        else {
          var Ae = n(g);
          Ae !== null && Se(_, Ae.startTime - me), xe = !1;
        }
        return xe;
      } finally {
        w = null, S = oe, z = !1;
      }
    }
    var ee = !1, L = null, O = -1, se = 5, le = -1;
    function Pe() {
      return !(t.unstable_now() - le < se);
    }
    function Te() {
      if (L !== null) {
        var te = t.unstable_now();
        le = te;
        var me = !0;
        try {
          me = L(!0, te);
        } finally {
          me ? Ne() : (ee = !1, L = null);
        }
      } else ee = !1;
    }
    var Ne;
    if (typeof H == "function") Ne = function() {
      H(Te);
    };
    else if (typeof MessageChannel < "u") {
      var qe = new MessageChannel(), He = qe.port2;
      qe.port1.onmessage = Te, Ne = function() {
        He.postMessage(null);
      };
    } else Ne = function() {
      D(Te, 0);
    };
    function Ye(te) {
      L = te, ee || (ee = !0, Ne());
    }
    function Se(te, me) {
      O = D(function() {
        te(t.unstable_now());
      }, me);
    }
    t.unstable_IdlePriority = 5, t.unstable_ImmediatePriority = 1, t.unstable_LowPriority = 4, t.unstable_NormalPriority = 3, t.unstable_Profiling = null, t.unstable_UserBlockingPriority = 2, t.unstable_cancelCallback = function(te) {
      te.callback = null;
    }, t.unstable_continueExecution = function() {
      A || z || (A = !0, Ye(Z));
    }, t.unstable_forceFrameRate = function(te) {
      0 > te || 125 < te ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : se = 0 < te ? Math.floor(1e3 / te) : 5;
    }, t.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, t.unstable_getFirstCallbackNode = function() {
      return n(p);
    }, t.unstable_next = function(te) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var me = 3;
          break;
        default:
          me = S;
      }
      var oe = S;
      S = me;
      try {
        return te();
      } finally {
        S = oe;
      }
    }, t.unstable_pauseExecution = function() {
    }, t.unstable_requestPaint = function() {
    }, t.unstable_runWithPriority = function(te, me) {
      switch (te) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          te = 3;
      }
      var oe = S;
      S = te;
      try {
        return me();
      } finally {
        S = oe;
      }
    }, t.unstable_scheduleCallback = function(te, me, oe) {
      var I = t.unstable_now();
      switch (typeof oe == "object" && oe !== null ? (oe = oe.delay, oe = typeof oe == "number" && 0 < oe ? I + oe : I) : oe = I, te) {
        case 1:
          var W = -1;
          break;
        case 2:
          W = 250;
          break;
        case 5:
          W = 1073741823;
          break;
        case 4:
          W = 1e4;
          break;
        default:
          W = 5e3;
      }
      return W = oe + W, te = { id: y++, callback: me, priorityLevel: te, startTime: oe, expirationTime: W, sortIndex: -1 }, oe > I ? (te.sortIndex = oe, e(g, te), n(p) === null && te === n(g) && (P ? (q(O), O = -1) : P = !0, Se(_, oe - I))) : (te.sortIndex = W, e(p, te), A || z || (A = !0, Ye(Z))), te;
    }, t.unstable_shouldYield = Pe, t.unstable_wrapCallback = function(te) {
      var me = S;
      return function() {
        var oe = S;
        S = me;
        try {
          return te.apply(this, arguments);
        } finally {
          S = oe;
        }
      };
    };
  })(lc)), lc;
}
var up;
function N7() {
  return up || (up = 1, oc.exports = P7()), oc.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cp;
function j7() {
  if (cp) return lr;
  cp = 1;
  var t = Fd(), e = N7();
  function n(r) {
    for (var i = "https://reactjs.org/docs/error-decoder.html?invariant=" + r, a = 1; a < arguments.length; a++) i += "&args[]=" + encodeURIComponent(arguments[a]);
    return "Minified React error #" + r + "; visit " + i + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var s = /* @__PURE__ */ new Set(), o = {};
  function l(r, i) {
    c(r, i), c(r + "Capture", i);
  }
  function c(r, i) {
    for (o[r] = i, r = 0; r < i.length; r++) s.add(i[r]);
  }
  var d = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), p = Object.prototype.hasOwnProperty, g = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, y = {}, w = {};
  function S(r) {
    return p.call(w, r) ? !0 : p.call(y, r) ? !1 : g.test(r) ? w[r] = !0 : (y[r] = !0, !1);
  }
  function z(r, i, a, u) {
    if (a !== null && a.type === 0) return !1;
    switch (typeof i) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return u ? !1 : a !== null ? !a.acceptsBooleans : (r = r.toLowerCase().slice(0, 5), r !== "data-" && r !== "aria-");
      default:
        return !1;
    }
  }
  function A(r, i, a, u) {
    if (i === null || typeof i > "u" || z(r, i, a, u)) return !0;
    if (u) return !1;
    if (a !== null) switch (a.type) {
      case 3:
        return !i;
      case 4:
        return i === !1;
      case 5:
        return isNaN(i);
      case 6:
        return isNaN(i) || 1 > i;
    }
    return !1;
  }
  function P(r, i, a, u, h, m, k) {
    this.acceptsBooleans = i === 2 || i === 3 || i === 4, this.attributeName = u, this.attributeNamespace = h, this.mustUseProperty = a, this.propertyName = r, this.type = i, this.sanitizeURL = m, this.removeEmptyString = k;
  }
  var D = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(r) {
    D[r] = new P(r, 0, !1, r, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(r) {
    var i = r[0];
    D[i] = new P(i, 1, !1, r[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(r) {
    D[r] = new P(r, 2, !1, r.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(r) {
    D[r] = new P(r, 2, !1, r, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(r) {
    D[r] = new P(r, 3, !1, r.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(r) {
    D[r] = new P(r, 3, !0, r, null, !1, !1);
  }), ["capture", "download"].forEach(function(r) {
    D[r] = new P(r, 4, !1, r, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(r) {
    D[r] = new P(r, 6, !1, r, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(r) {
    D[r] = new P(r, 5, !1, r.toLowerCase(), null, !1, !1);
  });
  var q = /[\-:]([a-z])/g;
  function H(r) {
    return r[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(r) {
    var i = r.replace(
      q,
      H
    );
    D[i] = new P(i, 1, !1, r, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(r) {
    var i = r.replace(q, H);
    D[i] = new P(i, 1, !1, r, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(r) {
    var i = r.replace(q, H);
    D[i] = new P(i, 1, !1, r, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(r) {
    D[r] = new P(r, 1, !1, r.toLowerCase(), null, !1, !1);
  }), D.xlinkHref = new P("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(r) {
    D[r] = new P(r, 1, !1, r.toLowerCase(), null, !0, !0);
  });
  function U(r, i, a, u) {
    var h = D.hasOwnProperty(i) ? D[i] : null;
    (h !== null ? h.type !== 0 : u || !(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N") && (A(i, a, h, u) && (a = null), u || h === null ? S(i) && (a === null ? r.removeAttribute(i) : r.setAttribute(i, "" + a)) : h.mustUseProperty ? r[h.propertyName] = a === null ? h.type === 3 ? !1 : "" : a : (i = h.attributeName, u = h.attributeNamespace, a === null ? r.removeAttribute(i) : (h = h.type, a = h === 3 || h === 4 && a === !0 ? "" : "" + a, u ? r.setAttributeNS(u, i, a) : r.setAttribute(i, a))));
  }
  var _ = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Z = Symbol.for("react.element"), ee = Symbol.for("react.portal"), L = Symbol.for("react.fragment"), O = Symbol.for("react.strict_mode"), se = Symbol.for("react.profiler"), le = Symbol.for("react.provider"), Pe = Symbol.for("react.context"), Te = Symbol.for("react.forward_ref"), Ne = Symbol.for("react.suspense"), qe = Symbol.for("react.suspense_list"), He = Symbol.for("react.memo"), Ye = Symbol.for("react.lazy"), Se = Symbol.for("react.offscreen"), te = Symbol.iterator;
  function me(r) {
    return r === null || typeof r != "object" ? null : (r = te && r[te] || r["@@iterator"], typeof r == "function" ? r : null);
  }
  var oe = Object.assign, I;
  function W(r) {
    if (I === void 0) try {
      throw Error();
    } catch (a) {
      var i = a.stack.trim().match(/\n( *(at )?)/);
      I = i && i[1] || "";
    }
    return `
` + I + r;
  }
  var xe = !1;
  function Ae(r, i) {
    if (!r || xe) return "";
    xe = !0;
    var a = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (i) if (i = function() {
        throw Error();
      }, Object.defineProperty(i.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(i, []);
        } catch ($) {
          var u = $;
        }
        Reflect.construct(r, [], i);
      } else {
        try {
          i.call();
        } catch ($) {
          u = $;
        }
        r.call(i.prototype);
      }
      else {
        try {
          throw Error();
        } catch ($) {
          u = $;
        }
        r();
      }
    } catch ($) {
      if ($ && u && typeof $.stack == "string") {
        for (var h = $.stack.split(`
`), m = u.stack.split(`
`), k = h.length - 1, T = m.length - 1; 1 <= k && 0 <= T && h[k] !== m[T]; ) T--;
        for (; 1 <= k && 0 <= T; k--, T--) if (h[k] !== m[T]) {
          if (k !== 1 || T !== 1)
            do
              if (k--, T--, 0 > T || h[k] !== m[T]) {
                var N = `
` + h[k].replace(" at new ", " at ");
                return r.displayName && N.includes("<anonymous>") && (N = N.replace("<anonymous>", r.displayName)), N;
              }
            while (1 <= k && 0 <= T);
          break;
        }
      }
    } finally {
      xe = !1, Error.prepareStackTrace = a;
    }
    return (r = r ? r.displayName || r.name : "") ? W(r) : "";
  }
  function Re(r) {
    switch (r.tag) {
      case 5:
        return W(r.type);
      case 16:
        return W("Lazy");
      case 13:
        return W("Suspense");
      case 19:
        return W("SuspenseList");
      case 0:
      case 2:
      case 15:
        return r = Ae(r.type, !1), r;
      case 11:
        return r = Ae(r.type.render, !1), r;
      case 1:
        return r = Ae(r.type, !0), r;
      default:
        return "";
    }
  }
  function Oe(r) {
    if (r == null) return null;
    if (typeof r == "function") return r.displayName || r.name || null;
    if (typeof r == "string") return r;
    switch (r) {
      case L:
        return "Fragment";
      case ee:
        return "Portal";
      case se:
        return "Profiler";
      case O:
        return "StrictMode";
      case Ne:
        return "Suspense";
      case qe:
        return "SuspenseList";
    }
    if (typeof r == "object") switch (r.$$typeof) {
      case Pe:
        return (r.displayName || "Context") + ".Consumer";
      case le:
        return (r._context.displayName || "Context") + ".Provider";
      case Te:
        var i = r.render;
        return r = r.displayName, r || (r = i.displayName || i.name || "", r = r !== "" ? "ForwardRef(" + r + ")" : "ForwardRef"), r;
      case He:
        return i = r.displayName || null, i !== null ? i : Oe(r.type) || "Memo";
      case Ye:
        i = r._payload, r = r._init;
        try {
          return Oe(r(i));
        } catch {
        }
    }
    return null;
  }
  function je(r) {
    var i = r.type;
    switch (r.tag) {
      case 24:
        return "Cache";
      case 9:
        return (i.displayName || "Context") + ".Consumer";
      case 10:
        return (i._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return r = i.render, r = r.displayName || r.name || "", i.displayName || (r !== "" ? "ForwardRef(" + r + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return i;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return Oe(i);
      case 8:
        return i === O ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof i == "function") return i.displayName || i.name || null;
        if (typeof i == "string") return i;
    }
    return null;
  }
  function Me(r) {
    switch (typeof r) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return r;
      case "object":
        return r;
      default:
        return "";
    }
  }
  function Fe(r) {
    var i = r.type;
    return (r = r.nodeName) && r.toLowerCase() === "input" && (i === "checkbox" || i === "radio");
  }
  function at(r) {
    var i = Fe(r) ? "checked" : "value", a = Object.getOwnPropertyDescriptor(r.constructor.prototype, i), u = "" + r[i];
    if (!r.hasOwnProperty(i) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var h = a.get, m = a.set;
      return Object.defineProperty(r, i, { configurable: !0, get: function() {
        return h.call(this);
      }, set: function(k) {
        u = "" + k, m.call(this, k);
      } }), Object.defineProperty(r, i, { enumerable: a.enumerable }), { getValue: function() {
        return u;
      }, setValue: function(k) {
        u = "" + k;
      }, stopTracking: function() {
        r._valueTracker = null, delete r[i];
      } };
    }
  }
  function hr(r) {
    r._valueTracker || (r._valueTracker = at(r));
  }
  function dn(r) {
    if (!r) return !1;
    var i = r._valueTracker;
    if (!i) return !0;
    var a = i.getValue(), u = "";
    return r && (u = Fe(r) ? r.checked ? "true" : "false" : r.value), r = u, r !== a ? (i.setValue(r), !0) : !1;
  }
  function er(r) {
    if (r = r || (typeof document < "u" ? document : void 0), typeof r > "u") return null;
    try {
      return r.activeElement || r.body;
    } catch {
      return r.body;
    }
  }
  function Sr(r, i) {
    var a = i.checked;
    return oe({}, i, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: a ?? r._wrapperState.initialChecked });
  }
  function Bn(r, i) {
    var a = i.defaultValue == null ? "" : i.defaultValue, u = i.checked != null ? i.checked : i.defaultChecked;
    a = Me(i.value != null ? i.value : a), r._wrapperState = { initialChecked: u, initialValue: a, controlled: i.type === "checkbox" || i.type === "radio" ? i.checked != null : i.value != null };
  }
  function On(r, i) {
    i = i.checked, i != null && U(r, "checked", i, !1);
  }
  function Ut(r, i) {
    On(r, i);
    var a = Me(i.value), u = i.type;
    if (a != null) u === "number" ? (a === 0 && r.value === "" || r.value != a) && (r.value = "" + a) : r.value !== "" + a && (r.value = "" + a);
    else if (u === "submit" || u === "reset") {
      r.removeAttribute("value");
      return;
    }
    i.hasOwnProperty("value") ? Br(r, i.type, a) : i.hasOwnProperty("defaultValue") && Br(r, i.type, Me(i.defaultValue)), i.checked == null && i.defaultChecked != null && (r.defaultChecked = !!i.defaultChecked);
  }
  function Kr(r, i, a) {
    if (i.hasOwnProperty("value") || i.hasOwnProperty("defaultValue")) {
      var u = i.type;
      if (!(u !== "submit" && u !== "reset" || i.value !== void 0 && i.value !== null)) return;
      i = "" + r._wrapperState.initialValue, a || i === r.value || (r.value = i), r.defaultValue = i;
    }
    a = r.name, a !== "" && (r.name = ""), r.defaultChecked = !!r._wrapperState.initialChecked, a !== "" && (r.name = a);
  }
  function Br(r, i, a) {
    (i !== "number" || er(r.ownerDocument) !== r) && (a == null ? r.defaultValue = "" + r._wrapperState.initialValue : r.defaultValue !== "" + a && (r.defaultValue = "" + a));
  }
  var Wt = Array.isArray;
  function Cr(r, i, a, u) {
    if (r = r.options, i) {
      i = {};
      for (var h = 0; h < a.length; h++) i["$" + a[h]] = !0;
      for (a = 0; a < r.length; a++) h = i.hasOwnProperty("$" + r[a].value), r[a].selected !== h && (r[a].selected = h), h && u && (r[a].defaultSelected = !0);
    } else {
      for (a = "" + Me(a), i = null, h = 0; h < r.length; h++) {
        if (r[h].value === a) {
          r[h].selected = !0, u && (r[h].defaultSelected = !0);
          return;
        }
        i !== null || r[h].disabled || (i = r[h]);
      }
      i !== null && (i.selected = !0);
    }
  }
  function wi(r, i) {
    if (i.dangerouslySetInnerHTML != null) throw Error(n(91));
    return oe({}, i, { value: void 0, defaultValue: void 0, children: "" + r._wrapperState.initialValue });
  }
  function Xr(r, i) {
    var a = i.value;
    if (a == null) {
      if (a = i.children, i = i.defaultValue, a != null) {
        if (i != null) throw Error(n(92));
        if (Wt(a)) {
          if (1 < a.length) throw Error(n(93));
          a = a[0];
        }
        i = a;
      }
      i == null && (i = ""), a = i;
    }
    r._wrapperState = { initialValue: Me(a) };
  }
  function bi(r, i) {
    var a = Me(i.value), u = Me(i.defaultValue);
    a != null && (a = "" + a, a !== r.value && (r.value = a), i.defaultValue == null && r.defaultValue !== a && (r.defaultValue = a)), u != null && (r.defaultValue = "" + u);
  }
  function hn(r) {
    var i = r.textContent;
    i === r._wrapperState.initialValue && i !== "" && i !== null && (r.value = i);
  }
  function ki(r) {
    switch (r) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Si(r, i) {
    return r == null || r === "http://www.w3.org/1999/xhtml" ? ki(i) : r === "http://www.w3.org/2000/svg" && i === "foreignObject" ? "http://www.w3.org/1999/xhtml" : r;
  }
  var zr, Or = (function(r) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(i, a, u, h) {
      MSApp.execUnsafeLocalFunction(function() {
        return r(i, a, u, h);
      });
    } : r;
  })(function(r, i) {
    if (r.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in r) r.innerHTML = i;
    else {
      for (zr = zr || document.createElement("div"), zr.innerHTML = "<svg>" + i.valueOf().toString() + "</svg>", i = zr.firstChild; r.firstChild; ) r.removeChild(r.firstChild);
      for (; i.firstChild; ) r.appendChild(i.firstChild);
    }
  });
  function Fn(r, i) {
    if (i) {
      var a = r.firstChild;
      if (a && a === r.lastChild && a.nodeType === 3) {
        a.nodeValue = i;
        return;
      }
    }
    r.textContent = i;
  }
  var Vn = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, oo = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Vn).forEach(function(r) {
    oo.forEach(function(i) {
      i = i + r.charAt(0).toUpperCase() + r.substring(1), Vn[i] = Vn[r];
    });
  });
  function Us(r, i, a) {
    return i == null || typeof i == "boolean" || i === "" ? "" : a || typeof i != "number" || i === 0 || Vn.hasOwnProperty(r) && Vn[r] ? ("" + i).trim() : i + "px";
  }
  function vt(r, i) {
    r = r.style;
    for (var a in i) if (i.hasOwnProperty(a)) {
      var u = a.indexOf("--") === 0, h = Us(a, i[a], u);
      a === "float" && (a = "cssFloat"), u ? r.setProperty(a, h) : r[a] = h;
    }
  }
  var Ji = oe({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Ws(r, i) {
    if (i) {
      if (Ji[r] && (i.children != null || i.dangerouslySetInnerHTML != null)) throw Error(n(137, r));
      if (i.dangerouslySetInnerHTML != null) {
        if (i.children != null) throw Error(n(60));
        if (typeof i.dangerouslySetInnerHTML != "object" || !("__html" in i.dangerouslySetInnerHTML)) throw Error(n(61));
      }
      if (i.style != null && typeof i.style != "object") throw Error(n(62));
    }
  }
  function Gs(r, i) {
    if (r.indexOf("-") === -1) return typeof i.is == "string";
    switch (r) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Ys = null;
  function Tr(r) {
    return r = r.target || r.srcElement || window, r.correspondingUseElement && (r = r.correspondingUseElement), r.nodeType === 3 ? r.parentNode : r;
  }
  var et = null, fn = null, pn = null;
  function qn(r) {
    if (r = xa(r)) {
      if (typeof et != "function") throw Error(n(280));
      var i = r.stateNode;
      i && (i = Po(i), et(r.stateNode, r.type, i));
    }
  }
  function lo(r) {
    fn ? pn ? pn.push(r) : pn = [r] : fn = r;
  }
  function uo() {
    if (fn) {
      var r = fn, i = pn;
      if (pn = fn = null, qn(r), i) for (r = 0; r < i.length; r++) qn(i[r]);
    }
  }
  function co(r, i) {
    return r(i);
  }
  function Ks() {
  }
  var Xs = !1;
  function Qs(r, i, a) {
    if (Xs) return r(i, a);
    Xs = !0;
    try {
      return co(r, i, a);
    } finally {
      Xs = !1, (fn !== null || pn !== null) && (Ks(), uo());
    }
  }
  function Hn(r, i) {
    var a = r.stateNode;
    if (a === null) return null;
    var u = Po(a);
    if (u === null) return null;
    a = u[i];
    e: switch (i) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (u = !u.disabled) || (r = r.type, u = !(r === "button" || r === "input" || r === "select" || r === "textarea")), r = !u;
        break e;
      default:
        r = !1;
    }
    if (r) return null;
    if (a && typeof a != "function") throw Error(n(231, i, typeof a));
    return a;
  }
  var Ci = !1;
  if (d) try {
    var zi = {};
    Object.defineProperty(zi, "passive", { get: function() {
      Ci = !0;
    } }), window.addEventListener("test", zi, zi), window.removeEventListener("test", zi, zi);
  } catch {
    Ci = !1;
  }
  function bl(r, i, a, u, h, m, k, T, N) {
    var $ = Array.prototype.slice.call(arguments, 3);
    try {
      i.apply(a, $);
    } catch (X) {
      this.onError(X);
    }
  }
  var Ti = !1, Mi = null, es = !1, Zs = null, kl = { onError: function(r) {
    Ti = !0, Mi = r;
  } };
  function Sl(r, i, a, u, h, m, k, T, N) {
    Ti = !1, Mi = null, bl.apply(kl, arguments);
  }
  function Js(r, i, a, u, h, m, k, T, N) {
    if (Sl.apply(this, arguments), Ti) {
      if (Ti) {
        var $ = Mi;
        Ti = !1, Mi = null;
      } else throw Error(n(198));
      es || (es = !0, Zs = $);
    }
  }
  function Fr(r) {
    var i = r, a = r;
    if (r.alternate) for (; i.return; ) i = i.return;
    else {
      r = i;
      do
        i = r, (i.flags & 4098) !== 0 && (a = i.return), r = i.return;
      while (r);
    }
    return i.tag === 3 ? a : null;
  }
  function ho(r) {
    if (r.tag === 13) {
      var i = r.memoizedState;
      if (i === null && (r = r.alternate, r !== null && (i = r.memoizedState)), i !== null) return i.dehydrated;
    }
    return null;
  }
  function fo(r) {
    if (Fr(r) !== r) throw Error(n(188));
  }
  function Cl(r) {
    var i = r.alternate;
    if (!i) {
      if (i = Fr(r), i === null) throw Error(n(188));
      return i !== r ? null : r;
    }
    for (var a = r, u = i; ; ) {
      var h = a.return;
      if (h === null) break;
      var m = h.alternate;
      if (m === null) {
        if (u = h.return, u !== null) {
          a = u;
          continue;
        }
        break;
      }
      if (h.child === m.child) {
        for (m = h.child; m; ) {
          if (m === a) return fo(h), r;
          if (m === u) return fo(h), i;
          m = m.sibling;
        }
        throw Error(n(188));
      }
      if (a.return !== u.return) a = h, u = m;
      else {
        for (var k = !1, T = h.child; T; ) {
          if (T === a) {
            k = !0, a = h, u = m;
            break;
          }
          if (T === u) {
            k = !0, u = h, a = m;
            break;
          }
          T = T.sibling;
        }
        if (!k) {
          for (T = m.child; T; ) {
            if (T === a) {
              k = !0, a = m, u = h;
              break;
            }
            if (T === u) {
              k = !0, u = m, a = h;
              break;
            }
            T = T.sibling;
          }
          if (!k) throw Error(n(189));
        }
      }
      if (a.alternate !== u) throw Error(n(190));
    }
    if (a.tag !== 3) throw Error(n(188));
    return a.stateNode.current === a ? r : i;
  }
  function po(r) {
    return r = Cl(r), r !== null ? ea(r) : null;
  }
  function ea(r) {
    if (r.tag === 5 || r.tag === 6) return r;
    for (r = r.child; r !== null; ) {
      var i = ea(r);
      if (i !== null) return i;
      r = r.sibling;
    }
    return null;
  }
  var G = e.unstable_scheduleCallback, ge = e.unstable_cancelCallback, Xe = e.unstable_shouldYield, $e = e.unstable_requestPaint, De = e.unstable_now, Rt = e.unstable_getCurrentPriorityLevel, Ve = e.unstable_ImmediatePriority, Qr = e.unstable_UserBlockingPriority, tr = e.unstable_NormalPriority, mn = e.unstable_LowPriority, rt = e.unstable_IdlePriority, ot = null, Ke = null;
  function rr(r) {
    if (Ke && typeof Ke.onCommitFiberRoot == "function") try {
      Ke.onCommitFiberRoot(ot, r, void 0, (r.current.flags & 128) === 128);
    } catch {
    }
  }
  var St = Math.clz32 ? Math.clz32 : ts, mo = Math.log, ta = Math.LN2;
  function ts(r) {
    return r >>>= 0, r === 0 ? 32 : 31 - (mo(r) / ta | 0) | 0;
  }
  var rs = 64, gn = 4194304;
  function Ai(r) {
    switch (r & -r) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return r & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return r & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return r;
    }
  }
  function vn(r, i) {
    var a = r.pendingLanes;
    if (a === 0) return 0;
    var u = 0, h = r.suspendedLanes, m = r.pingedLanes, k = a & 268435455;
    if (k !== 0) {
      var T = k & ~h;
      T !== 0 ? u = Ai(T) : (m &= k, m !== 0 && (u = Ai(m)));
    } else k = a & ~h, k !== 0 ? u = Ai(k) : m !== 0 && (u = Ai(m));
    if (u === 0) return 0;
    if (i !== 0 && i !== u && (i & h) === 0 && (h = u & -u, m = i & -i, h >= m || h === 16 && (m & 4194240) !== 0)) return i;
    if ((u & 4) !== 0 && (u |= a & 16), i = r.entangledLanes, i !== 0) for (r = r.entanglements, i &= u; 0 < i; ) a = 31 - St(i), h = 1 << a, u |= r[a], i &= ~h;
    return u;
  }
  function yn(r, i) {
    switch (r) {
      case 1:
      case 2:
      case 4:
        return i + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return i + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function zl(r, i) {
    for (var a = r.suspendedLanes, u = r.pingedLanes, h = r.expirationTimes, m = r.pendingLanes; 0 < m; ) {
      var k = 31 - St(m), T = 1 << k, N = h[k];
      N === -1 ? ((T & a) === 0 || (T & u) !== 0) && (h[k] = yn(T, i)) : N <= i && (r.expiredLanes |= T), m &= ~T;
    }
  }
  function ns(r) {
    return r = r.pendingLanes & -1073741825, r !== 0 ? r : r & 1073741824 ? 1073741824 : 0;
  }
  function Ei() {
    var r = rs;
    return rs <<= 1, (rs & 4194240) === 0 && (rs = 64), r;
  }
  function Tl(r) {
    for (var i = [], a = 0; 31 > a; a++) i.push(r);
    return i;
  }
  function ra(r, i, a) {
    r.pendingLanes |= i, i !== 536870912 && (r.suspendedLanes = 0, r.pingedLanes = 0), r = r.eventTimes, i = 31 - St(i), r[i] = a;
  }
  function K3(r, i) {
    var a = r.pendingLanes & ~i;
    r.pendingLanes = i, r.suspendedLanes = 0, r.pingedLanes = 0, r.expiredLanes &= i, r.mutableReadLanes &= i, r.entangledLanes &= i, i = r.entanglements;
    var u = r.eventTimes;
    for (r = r.expirationTimes; 0 < a; ) {
      var h = 31 - St(a), m = 1 << h;
      i[h] = 0, u[h] = -1, r[h] = -1, a &= ~m;
    }
  }
  function Ml(r, i) {
    var a = r.entangledLanes |= i;
    for (r = r.entanglements; a; ) {
      var u = 31 - St(a), h = 1 << u;
      h & i | r[u] & i && (r[u] |= i), a &= ~h;
    }
  }
  var Qe = 0;
  function L1(r) {
    return r &= -r, 1 < r ? 4 < r ? (r & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var I1, Al, B1, O1, F1, El = !1, go = [], $n = null, _n = null, Un = null, na = /* @__PURE__ */ new Map(), ia = /* @__PURE__ */ new Map(), Wn = [], X3 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function V1(r, i) {
    switch (r) {
      case "focusin":
      case "focusout":
        $n = null;
        break;
      case "dragenter":
      case "dragleave":
        _n = null;
        break;
      case "mouseover":
      case "mouseout":
        Un = null;
        break;
      case "pointerover":
      case "pointerout":
        na.delete(i.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ia.delete(i.pointerId);
    }
  }
  function sa(r, i, a, u, h, m) {
    return r === null || r.nativeEvent !== m ? (r = { blockedOn: i, domEventName: a, eventSystemFlags: u, nativeEvent: m, targetContainers: [h] }, i !== null && (i = xa(i), i !== null && Al(i)), r) : (r.eventSystemFlags |= u, i = r.targetContainers, h !== null && i.indexOf(h) === -1 && i.push(h), r);
  }
  function Q3(r, i, a, u, h) {
    switch (i) {
      case "focusin":
        return $n = sa($n, r, i, a, u, h), !0;
      case "dragenter":
        return _n = sa(_n, r, i, a, u, h), !0;
      case "mouseover":
        return Un = sa(Un, r, i, a, u, h), !0;
      case "pointerover":
        var m = h.pointerId;
        return na.set(m, sa(na.get(m) || null, r, i, a, u, h)), !0;
      case "gotpointercapture":
        return m = h.pointerId, ia.set(m, sa(ia.get(m) || null, r, i, a, u, h)), !0;
    }
    return !1;
  }
  function q1(r) {
    var i = Di(r.target);
    if (i !== null) {
      var a = Fr(i);
      if (a !== null) {
        if (i = a.tag, i === 13) {
          if (i = ho(a), i !== null) {
            r.blockedOn = i, F1(r.priority, function() {
              B1(a);
            });
            return;
          }
        } else if (i === 3 && a.stateNode.current.memoizedState.isDehydrated) {
          r.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
          return;
        }
      }
    }
    r.blockedOn = null;
  }
  function vo(r) {
    if (r.blockedOn !== null) return !1;
    for (var i = r.targetContainers; 0 < i.length; ) {
      var a = Pl(r.domEventName, r.eventSystemFlags, i[0], r.nativeEvent);
      if (a === null) {
        a = r.nativeEvent;
        var u = new a.constructor(a.type, a);
        Ys = u, a.target.dispatchEvent(u), Ys = null;
      } else return i = xa(a), i !== null && Al(i), r.blockedOn = a, !1;
      i.shift();
    }
    return !0;
  }
  function H1(r, i, a) {
    vo(r) && a.delete(i);
  }
  function Z3() {
    El = !1, $n !== null && vo($n) && ($n = null), _n !== null && vo(_n) && (_n = null), Un !== null && vo(Un) && (Un = null), na.forEach(H1), ia.forEach(H1);
  }
  function aa(r, i) {
    r.blockedOn === i && (r.blockedOn = null, El || (El = !0, e.unstable_scheduleCallback(e.unstable_NormalPriority, Z3)));
  }
  function oa(r) {
    function i(h) {
      return aa(h, r);
    }
    if (0 < go.length) {
      aa(go[0], r);
      for (var a = 1; a < go.length; a++) {
        var u = go[a];
        u.blockedOn === r && (u.blockedOn = null);
      }
    }
    for ($n !== null && aa($n, r), _n !== null && aa(_n, r), Un !== null && aa(Un, r), na.forEach(i), ia.forEach(i), a = 0; a < Wn.length; a++) u = Wn[a], u.blockedOn === r && (u.blockedOn = null);
    for (; 0 < Wn.length && (a = Wn[0], a.blockedOn === null); ) q1(a), a.blockedOn === null && Wn.shift();
  }
  var is = _.ReactCurrentBatchConfig, yo = !0;
  function J3(r, i, a, u) {
    var h = Qe, m = is.transition;
    is.transition = null;
    try {
      Qe = 1, Dl(r, i, a, u);
    } finally {
      Qe = h, is.transition = m;
    }
  }
  function e6(r, i, a, u) {
    var h = Qe, m = is.transition;
    is.transition = null;
    try {
      Qe = 4, Dl(r, i, a, u);
    } finally {
      Qe = h, is.transition = m;
    }
  }
  function Dl(r, i, a, u) {
    if (yo) {
      var h = Pl(r, i, a, u);
      if (h === null) Yl(r, i, u, xo, a), V1(r, u);
      else if (Q3(h, r, i, a, u)) u.stopPropagation();
      else if (V1(r, u), i & 4 && -1 < X3.indexOf(r)) {
        for (; h !== null; ) {
          var m = xa(h);
          if (m !== null && I1(m), m = Pl(r, i, a, u), m === null && Yl(r, i, u, xo, a), m === h) break;
          h = m;
        }
        h !== null && u.stopPropagation();
      } else Yl(r, i, u, null, a);
    }
  }
  var xo = null;
  function Pl(r, i, a, u) {
    if (xo = null, r = Tr(u), r = Di(r), r !== null) if (i = Fr(r), i === null) r = null;
    else if (a = i.tag, a === 13) {
      if (r = ho(i), r !== null) return r;
      r = null;
    } else if (a === 3) {
      if (i.stateNode.current.memoizedState.isDehydrated) return i.tag === 3 ? i.stateNode.containerInfo : null;
      r = null;
    } else i !== r && (r = null);
    return xo = r, null;
  }
  function $1(r) {
    switch (r) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Rt()) {
          case Ve:
            return 1;
          case Qr:
            return 4;
          case tr:
          case mn:
            return 16;
          case rt:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Gn = null, Nl = null, wo = null;
  function _1() {
    if (wo) return wo;
    var r, i = Nl, a = i.length, u, h = "value" in Gn ? Gn.value : Gn.textContent, m = h.length;
    for (r = 0; r < a && i[r] === h[r]; r++) ;
    var k = a - r;
    for (u = 1; u <= k && i[a - u] === h[m - u]; u++) ;
    return wo = h.slice(r, 1 < u ? 1 - u : void 0);
  }
  function bo(r) {
    var i = r.keyCode;
    return "charCode" in r ? (r = r.charCode, r === 0 && i === 13 && (r = 13)) : r = i, r === 10 && (r = 13), 32 <= r || r === 13 ? r : 0;
  }
  function ko() {
    return !0;
  }
  function U1() {
    return !1;
  }
  function fr(r) {
    function i(a, u, h, m, k) {
      this._reactName = a, this._targetInst = h, this.type = u, this.nativeEvent = m, this.target = k, this.currentTarget = null;
      for (var T in r) r.hasOwnProperty(T) && (a = r[T], this[T] = a ? a(m) : m[T]);
      return this.isDefaultPrevented = (m.defaultPrevented != null ? m.defaultPrevented : m.returnValue === !1) ? ko : U1, this.isPropagationStopped = U1, this;
    }
    return oe(i.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var a = this.nativeEvent;
      a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = ko);
    }, stopPropagation: function() {
      var a = this.nativeEvent;
      a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = ko);
    }, persist: function() {
    }, isPersistent: ko }), i;
  }
  var ss = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(r) {
    return r.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, jl = fr(ss), la = oe({}, ss, { view: 0, detail: 0 }), t6 = fr(la), Rl, Ll, ua, So = oe({}, la, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Bl, button: 0, buttons: 0, relatedTarget: function(r) {
    return r.relatedTarget === void 0 ? r.fromElement === r.srcElement ? r.toElement : r.fromElement : r.relatedTarget;
  }, movementX: function(r) {
    return "movementX" in r ? r.movementX : (r !== ua && (ua && r.type === "mousemove" ? (Rl = r.screenX - ua.screenX, Ll = r.screenY - ua.screenY) : Ll = Rl = 0, ua = r), Rl);
  }, movementY: function(r) {
    return "movementY" in r ? r.movementY : Ll;
  } }), W1 = fr(So), r6 = oe({}, So, { dataTransfer: 0 }), n6 = fr(r6), i6 = oe({}, la, { relatedTarget: 0 }), Il = fr(i6), s6 = oe({}, ss, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), a6 = fr(s6), o6 = oe({}, ss, { clipboardData: function(r) {
    return "clipboardData" in r ? r.clipboardData : window.clipboardData;
  } }), l6 = fr(o6), u6 = oe({}, ss, { data: 0 }), G1 = fr(u6), c6 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, d6 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, h6 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function f6(r) {
    var i = this.nativeEvent;
    return i.getModifierState ? i.getModifierState(r) : (r = h6[r]) ? !!i[r] : !1;
  }
  function Bl() {
    return f6;
  }
  var p6 = oe({}, la, { key: function(r) {
    if (r.key) {
      var i = c6[r.key] || r.key;
      if (i !== "Unidentified") return i;
    }
    return r.type === "keypress" ? (r = bo(r), r === 13 ? "Enter" : String.fromCharCode(r)) : r.type === "keydown" || r.type === "keyup" ? d6[r.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Bl, charCode: function(r) {
    return r.type === "keypress" ? bo(r) : 0;
  }, keyCode: function(r) {
    return r.type === "keydown" || r.type === "keyup" ? r.keyCode : 0;
  }, which: function(r) {
    return r.type === "keypress" ? bo(r) : r.type === "keydown" || r.type === "keyup" ? r.keyCode : 0;
  } }), m6 = fr(p6), g6 = oe({}, So, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Y1 = fr(g6), v6 = oe({}, la, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Bl }), y6 = fr(v6), x6 = oe({}, ss, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), w6 = fr(x6), b6 = oe({}, So, {
    deltaX: function(r) {
      return "deltaX" in r ? r.deltaX : "wheelDeltaX" in r ? -r.wheelDeltaX : 0;
    },
    deltaY: function(r) {
      return "deltaY" in r ? r.deltaY : "wheelDeltaY" in r ? -r.wheelDeltaY : "wheelDelta" in r ? -r.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), k6 = fr(b6), S6 = [9, 13, 27, 32], Ol = d && "CompositionEvent" in window, ca = null;
  d && "documentMode" in document && (ca = document.documentMode);
  var C6 = d && "TextEvent" in window && !ca, K1 = d && (!Ol || ca && 8 < ca && 11 >= ca), X1 = " ", Q1 = !1;
  function Z1(r, i) {
    switch (r) {
      case "keyup":
        return S6.indexOf(i.keyCode) !== -1;
      case "keydown":
        return i.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function J1(r) {
    return r = r.detail, typeof r == "object" && "data" in r ? r.data : null;
  }
  var as = !1;
  function z6(r, i) {
    switch (r) {
      case "compositionend":
        return J1(i);
      case "keypress":
        return i.which !== 32 ? null : (Q1 = !0, X1);
      case "textInput":
        return r = i.data, r === X1 && Q1 ? null : r;
      default:
        return null;
    }
  }
  function T6(r, i) {
    if (as) return r === "compositionend" || !Ol && Z1(r, i) ? (r = _1(), wo = Nl = Gn = null, as = !1, r) : null;
    switch (r) {
      case "paste":
        return null;
      case "keypress":
        if (!(i.ctrlKey || i.altKey || i.metaKey) || i.ctrlKey && i.altKey) {
          if (i.char && 1 < i.char.length) return i.char;
          if (i.which) return String.fromCharCode(i.which);
        }
        return null;
      case "compositionend":
        return K1 && i.locale !== "ko" ? null : i.data;
      default:
        return null;
    }
  }
  var M6 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function eh(r) {
    var i = r && r.nodeName && r.nodeName.toLowerCase();
    return i === "input" ? !!M6[r.type] : i === "textarea";
  }
  function th(r, i, a, u) {
    lo(u), i = Ao(i, "onChange"), 0 < i.length && (a = new jl("onChange", "change", null, a, u), r.push({ event: a, listeners: i }));
  }
  var da = null, ha = null;
  function A6(r) {
    xh(r, 0);
  }
  function Co(r) {
    var i = ds(r);
    if (dn(i)) return r;
  }
  function E6(r, i) {
    if (r === "change") return i;
  }
  var rh = !1;
  if (d) {
    var Fl;
    if (d) {
      var Vl = "oninput" in document;
      if (!Vl) {
        var nh = document.createElement("div");
        nh.setAttribute("oninput", "return;"), Vl = typeof nh.oninput == "function";
      }
      Fl = Vl;
    } else Fl = !1;
    rh = Fl && (!document.documentMode || 9 < document.documentMode);
  }
  function ih() {
    da && (da.detachEvent("onpropertychange", sh), ha = da = null);
  }
  function sh(r) {
    if (r.propertyName === "value" && Co(ha)) {
      var i = [];
      th(i, ha, r, Tr(r)), Qs(A6, i);
    }
  }
  function D6(r, i, a) {
    r === "focusin" ? (ih(), da = i, ha = a, da.attachEvent("onpropertychange", sh)) : r === "focusout" && ih();
  }
  function P6(r) {
    if (r === "selectionchange" || r === "keyup" || r === "keydown") return Co(ha);
  }
  function N6(r, i) {
    if (r === "click") return Co(i);
  }
  function j6(r, i) {
    if (r === "input" || r === "change") return Co(i);
  }
  function R6(r, i) {
    return r === i && (r !== 0 || 1 / r === 1 / i) || r !== r && i !== i;
  }
  var Vr = typeof Object.is == "function" ? Object.is : R6;
  function fa(r, i) {
    if (Vr(r, i)) return !0;
    if (typeof r != "object" || r === null || typeof i != "object" || i === null) return !1;
    var a = Object.keys(r), u = Object.keys(i);
    if (a.length !== u.length) return !1;
    for (u = 0; u < a.length; u++) {
      var h = a[u];
      if (!p.call(i, h) || !Vr(r[h], i[h])) return !1;
    }
    return !0;
  }
  function ah(r) {
    for (; r && r.firstChild; ) r = r.firstChild;
    return r;
  }
  function oh(r, i) {
    var a = ah(r);
    r = 0;
    for (var u; a; ) {
      if (a.nodeType === 3) {
        if (u = r + a.textContent.length, r <= i && u >= i) return { node: a, offset: i - r };
        r = u;
      }
      e: {
        for (; a; ) {
          if (a.nextSibling) {
            a = a.nextSibling;
            break e;
          }
          a = a.parentNode;
        }
        a = void 0;
      }
      a = ah(a);
    }
  }
  function lh(r, i) {
    return r && i ? r === i ? !0 : r && r.nodeType === 3 ? !1 : i && i.nodeType === 3 ? lh(r, i.parentNode) : "contains" in r ? r.contains(i) : r.compareDocumentPosition ? !!(r.compareDocumentPosition(i) & 16) : !1 : !1;
  }
  function uh() {
    for (var r = window, i = er(); i instanceof r.HTMLIFrameElement; ) {
      try {
        var a = typeof i.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) r = i.contentWindow;
      else break;
      i = er(r.document);
    }
    return i;
  }
  function ql(r) {
    var i = r && r.nodeName && r.nodeName.toLowerCase();
    return i && (i === "input" && (r.type === "text" || r.type === "search" || r.type === "tel" || r.type === "url" || r.type === "password") || i === "textarea" || r.contentEditable === "true");
  }
  function L6(r) {
    var i = uh(), a = r.focusedElem, u = r.selectionRange;
    if (i !== a && a && a.ownerDocument && lh(a.ownerDocument.documentElement, a)) {
      if (u !== null && ql(a)) {
        if (i = u.start, r = u.end, r === void 0 && (r = i), "selectionStart" in a) a.selectionStart = i, a.selectionEnd = Math.min(r, a.value.length);
        else if (r = (i = a.ownerDocument || document) && i.defaultView || window, r.getSelection) {
          r = r.getSelection();
          var h = a.textContent.length, m = Math.min(u.start, h);
          u = u.end === void 0 ? m : Math.min(u.end, h), !r.extend && m > u && (h = u, u = m, m = h), h = oh(a, m);
          var k = oh(
            a,
            u
          );
          h && k && (r.rangeCount !== 1 || r.anchorNode !== h.node || r.anchorOffset !== h.offset || r.focusNode !== k.node || r.focusOffset !== k.offset) && (i = i.createRange(), i.setStart(h.node, h.offset), r.removeAllRanges(), m > u ? (r.addRange(i), r.extend(k.node, k.offset)) : (i.setEnd(k.node, k.offset), r.addRange(i)));
        }
      }
      for (i = [], r = a; r = r.parentNode; ) r.nodeType === 1 && i.push({ element: r, left: r.scrollLeft, top: r.scrollTop });
      for (typeof a.focus == "function" && a.focus(), a = 0; a < i.length; a++) r = i[a], r.element.scrollLeft = r.left, r.element.scrollTop = r.top;
    }
  }
  var I6 = d && "documentMode" in document && 11 >= document.documentMode, os = null, Hl = null, pa = null, $l = !1;
  function ch(r, i, a) {
    var u = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    $l || os == null || os !== er(u) || (u = os, "selectionStart" in u && ql(u) ? u = { start: u.selectionStart, end: u.selectionEnd } : (u = (u.ownerDocument && u.ownerDocument.defaultView || window).getSelection(), u = { anchorNode: u.anchorNode, anchorOffset: u.anchorOffset, focusNode: u.focusNode, focusOffset: u.focusOffset }), pa && fa(pa, u) || (pa = u, u = Ao(Hl, "onSelect"), 0 < u.length && (i = new jl("onSelect", "select", null, i, a), r.push({ event: i, listeners: u }), i.target = os)));
  }
  function zo(r, i) {
    var a = {};
    return a[r.toLowerCase()] = i.toLowerCase(), a["Webkit" + r] = "webkit" + i, a["Moz" + r] = "moz" + i, a;
  }
  var ls = { animationend: zo("Animation", "AnimationEnd"), animationiteration: zo("Animation", "AnimationIteration"), animationstart: zo("Animation", "AnimationStart"), transitionend: zo("Transition", "TransitionEnd") }, _l = {}, dh = {};
  d && (dh = document.createElement("div").style, "AnimationEvent" in window || (delete ls.animationend.animation, delete ls.animationiteration.animation, delete ls.animationstart.animation), "TransitionEvent" in window || delete ls.transitionend.transition);
  function To(r) {
    if (_l[r]) return _l[r];
    if (!ls[r]) return r;
    var i = ls[r], a;
    for (a in i) if (i.hasOwnProperty(a) && a in dh) return _l[r] = i[a];
    return r;
  }
  var hh = To("animationend"), fh = To("animationiteration"), ph = To("animationstart"), mh = To("transitionend"), gh = /* @__PURE__ */ new Map(), vh = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Yn(r, i) {
    gh.set(r, i), l(i, [r]);
  }
  for (var Ul = 0; Ul < vh.length; Ul++) {
    var Wl = vh[Ul], B6 = Wl.toLowerCase(), O6 = Wl[0].toUpperCase() + Wl.slice(1);
    Yn(B6, "on" + O6);
  }
  Yn(hh, "onAnimationEnd"), Yn(fh, "onAnimationIteration"), Yn(ph, "onAnimationStart"), Yn("dblclick", "onDoubleClick"), Yn("focusin", "onFocus"), Yn("focusout", "onBlur"), Yn(mh, "onTransitionEnd"), c("onMouseEnter", ["mouseout", "mouseover"]), c("onMouseLeave", ["mouseout", "mouseover"]), c("onPointerEnter", ["pointerout", "pointerover"]), c("onPointerLeave", ["pointerout", "pointerover"]), l("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), l("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), l("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), l("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), l("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), l("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var ma = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), F6 = new Set("cancel close invalid load scroll toggle".split(" ").concat(ma));
  function yh(r, i, a) {
    var u = r.type || "unknown-event";
    r.currentTarget = a, Js(u, i, void 0, r), r.currentTarget = null;
  }
  function xh(r, i) {
    i = (i & 4) !== 0;
    for (var a = 0; a < r.length; a++) {
      var u = r[a], h = u.event;
      u = u.listeners;
      e: {
        var m = void 0;
        if (i) for (var k = u.length - 1; 0 <= k; k--) {
          var T = u[k], N = T.instance, $ = T.currentTarget;
          if (T = T.listener, N !== m && h.isPropagationStopped()) break e;
          yh(h, T, $), m = N;
        }
        else for (k = 0; k < u.length; k++) {
          if (T = u[k], N = T.instance, $ = T.currentTarget, T = T.listener, N !== m && h.isPropagationStopped()) break e;
          yh(h, T, $), m = N;
        }
      }
    }
    if (es) throw r = Zs, es = !1, Zs = null, r;
  }
  function it(r, i) {
    var a = i[eu];
    a === void 0 && (a = i[eu] = /* @__PURE__ */ new Set());
    var u = r + "__bubble";
    a.has(u) || (wh(i, r, 2, !1), a.add(u));
  }
  function Gl(r, i, a) {
    var u = 0;
    i && (u |= 4), wh(a, r, u, i);
  }
  var Mo = "_reactListening" + Math.random().toString(36).slice(2);
  function ga(r) {
    if (!r[Mo]) {
      r[Mo] = !0, s.forEach(function(a) {
        a !== "selectionchange" && (F6.has(a) || Gl(a, !1, r), Gl(a, !0, r));
      });
      var i = r.nodeType === 9 ? r : r.ownerDocument;
      i === null || i[Mo] || (i[Mo] = !0, Gl("selectionchange", !1, i));
    }
  }
  function wh(r, i, a, u) {
    switch ($1(i)) {
      case 1:
        var h = J3;
        break;
      case 4:
        h = e6;
        break;
      default:
        h = Dl;
    }
    a = h.bind(null, i, a, r), h = void 0, !Ci || i !== "touchstart" && i !== "touchmove" && i !== "wheel" || (h = !0), u ? h !== void 0 ? r.addEventListener(i, a, { capture: !0, passive: h }) : r.addEventListener(i, a, !0) : h !== void 0 ? r.addEventListener(i, a, { passive: h }) : r.addEventListener(i, a, !1);
  }
  function Yl(r, i, a, u, h) {
    var m = u;
    if ((i & 1) === 0 && (i & 2) === 0 && u !== null) e: for (; ; ) {
      if (u === null) return;
      var k = u.tag;
      if (k === 3 || k === 4) {
        var T = u.stateNode.containerInfo;
        if (T === h || T.nodeType === 8 && T.parentNode === h) break;
        if (k === 4) for (k = u.return; k !== null; ) {
          var N = k.tag;
          if ((N === 3 || N === 4) && (N = k.stateNode.containerInfo, N === h || N.nodeType === 8 && N.parentNode === h)) return;
          k = k.return;
        }
        for (; T !== null; ) {
          if (k = Di(T), k === null) return;
          if (N = k.tag, N === 5 || N === 6) {
            u = m = k;
            continue e;
          }
          T = T.parentNode;
        }
      }
      u = u.return;
    }
    Qs(function() {
      var $ = m, X = Tr(a), J = [];
      e: {
        var K = gh.get(r);
        if (K !== void 0) {
          var ce = jl, fe = r;
          switch (r) {
            case "keypress":
              if (bo(a) === 0) break e;
            case "keydown":
            case "keyup":
              ce = m6;
              break;
            case "focusin":
              fe = "focus", ce = Il;
              break;
            case "focusout":
              fe = "blur", ce = Il;
              break;
            case "beforeblur":
            case "afterblur":
              ce = Il;
              break;
            case "click":
              if (a.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              ce = W1;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ce = n6;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ce = y6;
              break;
            case hh:
            case fh:
            case ph:
              ce = a6;
              break;
            case mh:
              ce = w6;
              break;
            case "scroll":
              ce = t6;
              break;
            case "wheel":
              ce = k6;
              break;
            case "copy":
            case "cut":
            case "paste":
              ce = l6;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ce = Y1;
          }
          var ve = (i & 4) !== 0, yt = !ve && r === "scroll", B = ve ? K !== null ? K + "Capture" : null : K;
          ve = [];
          for (var R = $, F; R !== null; ) {
            F = R;
            var ie = F.stateNode;
            if (F.tag === 5 && ie !== null && (F = ie, B !== null && (ie = Hn(R, B), ie != null && ve.push(va(R, ie, F)))), yt) break;
            R = R.return;
          }
          0 < ve.length && (K = new ce(K, fe, null, a, X), J.push({ event: K, listeners: ve }));
        }
      }
      if ((i & 7) === 0) {
        e: {
          if (K = r === "mouseover" || r === "pointerover", ce = r === "mouseout" || r === "pointerout", K && a !== Ys && (fe = a.relatedTarget || a.fromElement) && (Di(fe) || fe[xn])) break e;
          if ((ce || K) && (K = X.window === X ? X : (K = X.ownerDocument) ? K.defaultView || K.parentWindow : window, ce ? (fe = a.relatedTarget || a.toElement, ce = $, fe = fe ? Di(fe) : null, fe !== null && (yt = Fr(fe), fe !== yt || fe.tag !== 5 && fe.tag !== 6) && (fe = null)) : (ce = null, fe = $), ce !== fe)) {
            if (ve = W1, ie = "onMouseLeave", B = "onMouseEnter", R = "mouse", (r === "pointerout" || r === "pointerover") && (ve = Y1, ie = "onPointerLeave", B = "onPointerEnter", R = "pointer"), yt = ce == null ? K : ds(ce), F = fe == null ? K : ds(fe), K = new ve(ie, R + "leave", ce, a, X), K.target = yt, K.relatedTarget = F, ie = null, Di(X) === $ && (ve = new ve(B, R + "enter", fe, a, X), ve.target = F, ve.relatedTarget = yt, ie = ve), yt = ie, ce && fe) t: {
              for (ve = ce, B = fe, R = 0, F = ve; F; F = us(F)) R++;
              for (F = 0, ie = B; ie; ie = us(ie)) F++;
              for (; 0 < R - F; ) ve = us(ve), R--;
              for (; 0 < F - R; ) B = us(B), F--;
              for (; R--; ) {
                if (ve === B || B !== null && ve === B.alternate) break t;
                ve = us(ve), B = us(B);
              }
              ve = null;
            }
            else ve = null;
            ce !== null && bh(J, K, ce, ve, !1), fe !== null && yt !== null && bh(J, yt, fe, ve, !0);
          }
        }
        e: {
          if (K = $ ? ds($) : window, ce = K.nodeName && K.nodeName.toLowerCase(), ce === "select" || ce === "input" && K.type === "file") var ye = E6;
          else if (eh(K)) if (rh) ye = j6;
          else {
            ye = P6;
            var we = D6;
          }
          else (ce = K.nodeName) && ce.toLowerCase() === "input" && (K.type === "checkbox" || K.type === "radio") && (ye = N6);
          if (ye && (ye = ye(r, $))) {
            th(J, ye, a, X);
            break e;
          }
          we && we(r, K, $), r === "focusout" && (we = K._wrapperState) && we.controlled && K.type === "number" && Br(K, "number", K.value);
        }
        switch (we = $ ? ds($) : window, r) {
          case "focusin":
            (eh(we) || we.contentEditable === "true") && (os = we, Hl = $, pa = null);
            break;
          case "focusout":
            pa = Hl = os = null;
            break;
          case "mousedown":
            $l = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            $l = !1, ch(J, a, X);
            break;
          case "selectionchange":
            if (I6) break;
          case "keydown":
          case "keyup":
            ch(J, a, X);
        }
        var be;
        if (Ol) e: {
          switch (r) {
            case "compositionstart":
              var ze = "onCompositionStart";
              break e;
            case "compositionend":
              ze = "onCompositionEnd";
              break e;
            case "compositionupdate":
              ze = "onCompositionUpdate";
              break e;
          }
          ze = void 0;
        }
        else as ? Z1(r, a) && (ze = "onCompositionEnd") : r === "keydown" && a.keyCode === 229 && (ze = "onCompositionStart");
        ze && (K1 && a.locale !== "ko" && (as || ze !== "onCompositionStart" ? ze === "onCompositionEnd" && as && (be = _1()) : (Gn = X, Nl = "value" in Gn ? Gn.value : Gn.textContent, as = !0)), we = Ao($, ze), 0 < we.length && (ze = new G1(ze, r, null, a, X), J.push({ event: ze, listeners: we }), be ? ze.data = be : (be = J1(a), be !== null && (ze.data = be)))), (be = C6 ? z6(r, a) : T6(r, a)) && ($ = Ao($, "onBeforeInput"), 0 < $.length && (X = new G1("onBeforeInput", "beforeinput", null, a, X), J.push({ event: X, listeners: $ }), X.data = be));
      }
      xh(J, i);
    });
  }
  function va(r, i, a) {
    return { instance: r, listener: i, currentTarget: a };
  }
  function Ao(r, i) {
    for (var a = i + "Capture", u = []; r !== null; ) {
      var h = r, m = h.stateNode;
      h.tag === 5 && m !== null && (h = m, m = Hn(r, a), m != null && u.unshift(va(r, m, h)), m = Hn(r, i), m != null && u.push(va(r, m, h))), r = r.return;
    }
    return u;
  }
  function us(r) {
    if (r === null) return null;
    do
      r = r.return;
    while (r && r.tag !== 5);
    return r || null;
  }
  function bh(r, i, a, u, h) {
    for (var m = i._reactName, k = []; a !== null && a !== u; ) {
      var T = a, N = T.alternate, $ = T.stateNode;
      if (N !== null && N === u) break;
      T.tag === 5 && $ !== null && (T = $, h ? (N = Hn(a, m), N != null && k.unshift(va(a, N, T))) : h || (N = Hn(a, m), N != null && k.push(va(a, N, T)))), a = a.return;
    }
    k.length !== 0 && r.push({ event: i, listeners: k });
  }
  var V6 = /\r\n?/g, q6 = /\u0000|\uFFFD/g;
  function kh(r) {
    return (typeof r == "string" ? r : "" + r).replace(V6, `
`).replace(q6, "");
  }
  function Eo(r, i, a) {
    if (i = kh(i), kh(r) !== i && a) throw Error(n(425));
  }
  function Do() {
  }
  var Kl = null, Xl = null;
  function Ql(r, i) {
    return r === "textarea" || r === "noscript" || typeof i.children == "string" || typeof i.children == "number" || typeof i.dangerouslySetInnerHTML == "object" && i.dangerouslySetInnerHTML !== null && i.dangerouslySetInnerHTML.__html != null;
  }
  var Zl = typeof setTimeout == "function" ? setTimeout : void 0, H6 = typeof clearTimeout == "function" ? clearTimeout : void 0, Sh = typeof Promise == "function" ? Promise : void 0, $6 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Sh < "u" ? function(r) {
    return Sh.resolve(null).then(r).catch(_6);
  } : Zl;
  function _6(r) {
    setTimeout(function() {
      throw r;
    });
  }
  function Jl(r, i) {
    var a = i, u = 0;
    do {
      var h = a.nextSibling;
      if (r.removeChild(a), h && h.nodeType === 8) if (a = h.data, a === "/$") {
        if (u === 0) {
          r.removeChild(h), oa(i);
          return;
        }
        u--;
      } else a !== "$" && a !== "$?" && a !== "$!" || u++;
      a = h;
    } while (a);
    oa(i);
  }
  function Kn(r) {
    for (; r != null; r = r.nextSibling) {
      var i = r.nodeType;
      if (i === 1 || i === 3) break;
      if (i === 8) {
        if (i = r.data, i === "$" || i === "$!" || i === "$?") break;
        if (i === "/$") return null;
      }
    }
    return r;
  }
  function Ch(r) {
    r = r.previousSibling;
    for (var i = 0; r; ) {
      if (r.nodeType === 8) {
        var a = r.data;
        if (a === "$" || a === "$!" || a === "$?") {
          if (i === 0) return r;
          i--;
        } else a === "/$" && i++;
      }
      r = r.previousSibling;
    }
    return null;
  }
  var cs = Math.random().toString(36).slice(2), Zr = "__reactFiber$" + cs, ya = "__reactProps$" + cs, xn = "__reactContainer$" + cs, eu = "__reactEvents$" + cs, U6 = "__reactListeners$" + cs, W6 = "__reactHandles$" + cs;
  function Di(r) {
    var i = r[Zr];
    if (i) return i;
    for (var a = r.parentNode; a; ) {
      if (i = a[xn] || a[Zr]) {
        if (a = i.alternate, i.child !== null || a !== null && a.child !== null) for (r = Ch(r); r !== null; ) {
          if (a = r[Zr]) return a;
          r = Ch(r);
        }
        return i;
      }
      r = a, a = r.parentNode;
    }
    return null;
  }
  function xa(r) {
    return r = r[Zr] || r[xn], !r || r.tag !== 5 && r.tag !== 6 && r.tag !== 13 && r.tag !== 3 ? null : r;
  }
  function ds(r) {
    if (r.tag === 5 || r.tag === 6) return r.stateNode;
    throw Error(n(33));
  }
  function Po(r) {
    return r[ya] || null;
  }
  var tu = [], hs = -1;
  function Xn(r) {
    return { current: r };
  }
  function st(r) {
    0 > hs || (r.current = tu[hs], tu[hs] = null, hs--);
  }
  function nt(r, i) {
    hs++, tu[hs] = r.current, r.current = i;
  }
  var Qn = {}, Vt = Xn(Qn), nr = Xn(!1), Pi = Qn;
  function fs(r, i) {
    var a = r.type.contextTypes;
    if (!a) return Qn;
    var u = r.stateNode;
    if (u && u.__reactInternalMemoizedUnmaskedChildContext === i) return u.__reactInternalMemoizedMaskedChildContext;
    var h = {}, m;
    for (m in a) h[m] = i[m];
    return u && (r = r.stateNode, r.__reactInternalMemoizedUnmaskedChildContext = i, r.__reactInternalMemoizedMaskedChildContext = h), h;
  }
  function ir(r) {
    return r = r.childContextTypes, r != null;
  }
  function No() {
    st(nr), st(Vt);
  }
  function zh(r, i, a) {
    if (Vt.current !== Qn) throw Error(n(168));
    nt(Vt, i), nt(nr, a);
  }
  function Th(r, i, a) {
    var u = r.stateNode;
    if (i = i.childContextTypes, typeof u.getChildContext != "function") return a;
    u = u.getChildContext();
    for (var h in u) if (!(h in i)) throw Error(n(108, je(r) || "Unknown", h));
    return oe({}, a, u);
  }
  function jo(r) {
    return r = (r = r.stateNode) && r.__reactInternalMemoizedMergedChildContext || Qn, Pi = Vt.current, nt(Vt, r), nt(nr, nr.current), !0;
  }
  function Mh(r, i, a) {
    var u = r.stateNode;
    if (!u) throw Error(n(169));
    a ? (r = Th(r, i, Pi), u.__reactInternalMemoizedMergedChildContext = r, st(nr), st(Vt), nt(Vt, r)) : st(nr), nt(nr, a);
  }
  var wn = null, Ro = !1, ru = !1;
  function Ah(r) {
    wn === null ? wn = [r] : wn.push(r);
  }
  function G6(r) {
    Ro = !0, Ah(r);
  }
  function Zn() {
    if (!ru && wn !== null) {
      ru = !0;
      var r = 0, i = Qe;
      try {
        var a = wn;
        for (Qe = 1; r < a.length; r++) {
          var u = a[r];
          do
            u = u(!0);
          while (u !== null);
        }
        wn = null, Ro = !1;
      } catch (h) {
        throw wn !== null && (wn = wn.slice(r + 1)), G(Ve, Zn), h;
      } finally {
        Qe = i, ru = !1;
      }
    }
    return null;
  }
  var ps = [], ms = 0, Lo = null, Io = 0, Mr = [], Ar = 0, Ni = null, bn = 1, kn = "";
  function ji(r, i) {
    ps[ms++] = Io, ps[ms++] = Lo, Lo = r, Io = i;
  }
  function Eh(r, i, a) {
    Mr[Ar++] = bn, Mr[Ar++] = kn, Mr[Ar++] = Ni, Ni = r;
    var u = bn;
    r = kn;
    var h = 32 - St(u) - 1;
    u &= ~(1 << h), a += 1;
    var m = 32 - St(i) + h;
    if (30 < m) {
      var k = h - h % 5;
      m = (u & (1 << k) - 1).toString(32), u >>= k, h -= k, bn = 1 << 32 - St(i) + h | a << h | u, kn = m + r;
    } else bn = 1 << m | a << h | u, kn = r;
  }
  function nu(r) {
    r.return !== null && (ji(r, 1), Eh(r, 1, 0));
  }
  function iu(r) {
    for (; r === Lo; ) Lo = ps[--ms], ps[ms] = null, Io = ps[--ms], ps[ms] = null;
    for (; r === Ni; ) Ni = Mr[--Ar], Mr[Ar] = null, kn = Mr[--Ar], Mr[Ar] = null, bn = Mr[--Ar], Mr[Ar] = null;
  }
  var pr = null, mr = null, lt = !1, qr = null;
  function Dh(r, i) {
    var a = Nr(5, null, null, 0);
    a.elementType = "DELETED", a.stateNode = i, a.return = r, i = r.deletions, i === null ? (r.deletions = [a], r.flags |= 16) : i.push(a);
  }
  function Ph(r, i) {
    switch (r.tag) {
      case 5:
        var a = r.type;
        return i = i.nodeType !== 1 || a.toLowerCase() !== i.nodeName.toLowerCase() ? null : i, i !== null ? (r.stateNode = i, pr = r, mr = Kn(i.firstChild), !0) : !1;
      case 6:
        return i = r.pendingProps === "" || i.nodeType !== 3 ? null : i, i !== null ? (r.stateNode = i, pr = r, mr = null, !0) : !1;
      case 13:
        return i = i.nodeType !== 8 ? null : i, i !== null ? (a = Ni !== null ? { id: bn, overflow: kn } : null, r.memoizedState = { dehydrated: i, treeContext: a, retryLane: 1073741824 }, a = Nr(18, null, null, 0), a.stateNode = i, a.return = r, r.child = a, pr = r, mr = null, !0) : !1;
      default:
        return !1;
    }
  }
  function su(r) {
    return (r.mode & 1) !== 0 && (r.flags & 128) === 0;
  }
  function au(r) {
    if (lt) {
      var i = mr;
      if (i) {
        var a = i;
        if (!Ph(r, i)) {
          if (su(r)) throw Error(n(418));
          i = Kn(a.nextSibling);
          var u = pr;
          i && Ph(r, i) ? Dh(u, a) : (r.flags = r.flags & -4097 | 2, lt = !1, pr = r);
        }
      } else {
        if (su(r)) throw Error(n(418));
        r.flags = r.flags & -4097 | 2, lt = !1, pr = r;
      }
    }
  }
  function Nh(r) {
    for (r = r.return; r !== null && r.tag !== 5 && r.tag !== 3 && r.tag !== 13; ) r = r.return;
    pr = r;
  }
  function Bo(r) {
    if (r !== pr) return !1;
    if (!lt) return Nh(r), lt = !0, !1;
    var i;
    if ((i = r.tag !== 3) && !(i = r.tag !== 5) && (i = r.type, i = i !== "head" && i !== "body" && !Ql(r.type, r.memoizedProps)), i && (i = mr)) {
      if (su(r)) throw jh(), Error(n(418));
      for (; i; ) Dh(r, i), i = Kn(i.nextSibling);
    }
    if (Nh(r), r.tag === 13) {
      if (r = r.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(n(317));
      e: {
        for (r = r.nextSibling, i = 0; r; ) {
          if (r.nodeType === 8) {
            var a = r.data;
            if (a === "/$") {
              if (i === 0) {
                mr = Kn(r.nextSibling);
                break e;
              }
              i--;
            } else a !== "$" && a !== "$!" && a !== "$?" || i++;
          }
          r = r.nextSibling;
        }
        mr = null;
      }
    } else mr = pr ? Kn(r.stateNode.nextSibling) : null;
    return !0;
  }
  function jh() {
    for (var r = mr; r; ) r = Kn(r.nextSibling);
  }
  function gs() {
    mr = pr = null, lt = !1;
  }
  function ou(r) {
    qr === null ? qr = [r] : qr.push(r);
  }
  var Y6 = _.ReactCurrentBatchConfig;
  function wa(r, i, a) {
    if (r = a.ref, r !== null && typeof r != "function" && typeof r != "object") {
      if (a._owner) {
        if (a = a._owner, a) {
          if (a.tag !== 1) throw Error(n(309));
          var u = a.stateNode;
        }
        if (!u) throw Error(n(147, r));
        var h = u, m = "" + r;
        return i !== null && i.ref !== null && typeof i.ref == "function" && i.ref._stringRef === m ? i.ref : (i = function(k) {
          var T = h.refs;
          k === null ? delete T[m] : T[m] = k;
        }, i._stringRef = m, i);
      }
      if (typeof r != "string") throw Error(n(284));
      if (!a._owner) throw Error(n(290, r));
    }
    return r;
  }
  function Oo(r, i) {
    throw r = Object.prototype.toString.call(i), Error(n(31, r === "[object Object]" ? "object with keys {" + Object.keys(i).join(", ") + "}" : r));
  }
  function Rh(r) {
    var i = r._init;
    return i(r._payload);
  }
  function Lh(r) {
    function i(B, R) {
      if (r) {
        var F = B.deletions;
        F === null ? (B.deletions = [R], B.flags |= 16) : F.push(R);
      }
    }
    function a(B, R) {
      if (!r) return null;
      for (; R !== null; ) i(B, R), R = R.sibling;
      return null;
    }
    function u(B, R) {
      for (B = /* @__PURE__ */ new Map(); R !== null; ) R.key !== null ? B.set(R.key, R) : B.set(R.index, R), R = R.sibling;
      return B;
    }
    function h(B, R) {
      return B = ai(B, R), B.index = 0, B.sibling = null, B;
    }
    function m(B, R, F) {
      return B.index = F, r ? (F = B.alternate, F !== null ? (F = F.index, F < R ? (B.flags |= 2, R) : F) : (B.flags |= 2, R)) : (B.flags |= 1048576, R);
    }
    function k(B) {
      return r && B.alternate === null && (B.flags |= 2), B;
    }
    function T(B, R, F, ie) {
      return R === null || R.tag !== 6 ? (R = Zu(F, B.mode, ie), R.return = B, R) : (R = h(R, F), R.return = B, R);
    }
    function N(B, R, F, ie) {
      var ye = F.type;
      return ye === L ? X(B, R, F.props.children, ie, F.key) : R !== null && (R.elementType === ye || typeof ye == "object" && ye !== null && ye.$$typeof === Ye && Rh(ye) === R.type) ? (ie = h(R, F.props), ie.ref = wa(B, R, F), ie.return = B, ie) : (ie = l0(F.type, F.key, F.props, null, B.mode, ie), ie.ref = wa(B, R, F), ie.return = B, ie);
    }
    function $(B, R, F, ie) {
      return R === null || R.tag !== 4 || R.stateNode.containerInfo !== F.containerInfo || R.stateNode.implementation !== F.implementation ? (R = Ju(F, B.mode, ie), R.return = B, R) : (R = h(R, F.children || []), R.return = B, R);
    }
    function X(B, R, F, ie, ye) {
      return R === null || R.tag !== 7 ? (R = qi(F, B.mode, ie, ye), R.return = B, R) : (R = h(R, F), R.return = B, R);
    }
    function J(B, R, F) {
      if (typeof R == "string" && R !== "" || typeof R == "number") return R = Zu("" + R, B.mode, F), R.return = B, R;
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case Z:
            return F = l0(R.type, R.key, R.props, null, B.mode, F), F.ref = wa(B, null, R), F.return = B, F;
          case ee:
            return R = Ju(R, B.mode, F), R.return = B, R;
          case Ye:
            var ie = R._init;
            return J(B, ie(R._payload), F);
        }
        if (Wt(R) || me(R)) return R = qi(R, B.mode, F, null), R.return = B, R;
        Oo(B, R);
      }
      return null;
    }
    function K(B, R, F, ie) {
      var ye = R !== null ? R.key : null;
      if (typeof F == "string" && F !== "" || typeof F == "number") return ye !== null ? null : T(B, R, "" + F, ie);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case Z:
            return F.key === ye ? N(B, R, F, ie) : null;
          case ee:
            return F.key === ye ? $(B, R, F, ie) : null;
          case Ye:
            return ye = F._init, K(
              B,
              R,
              ye(F._payload),
              ie
            );
        }
        if (Wt(F) || me(F)) return ye !== null ? null : X(B, R, F, ie, null);
        Oo(B, F);
      }
      return null;
    }
    function ce(B, R, F, ie, ye) {
      if (typeof ie == "string" && ie !== "" || typeof ie == "number") return B = B.get(F) || null, T(R, B, "" + ie, ye);
      if (typeof ie == "object" && ie !== null) {
        switch (ie.$$typeof) {
          case Z:
            return B = B.get(ie.key === null ? F : ie.key) || null, N(R, B, ie, ye);
          case ee:
            return B = B.get(ie.key === null ? F : ie.key) || null, $(R, B, ie, ye);
          case Ye:
            var we = ie._init;
            return ce(B, R, F, we(ie._payload), ye);
        }
        if (Wt(ie) || me(ie)) return B = B.get(F) || null, X(R, B, ie, ye, null);
        Oo(R, ie);
      }
      return null;
    }
    function fe(B, R, F, ie) {
      for (var ye = null, we = null, be = R, ze = R = 0, jt = null; be !== null && ze < F.length; ze++) {
        be.index > ze ? (jt = be, be = null) : jt = be.sibling;
        var Ue = K(B, be, F[ze], ie);
        if (Ue === null) {
          be === null && (be = jt);
          break;
        }
        r && be && Ue.alternate === null && i(B, be), R = m(Ue, R, ze), we === null ? ye = Ue : we.sibling = Ue, we = Ue, be = jt;
      }
      if (ze === F.length) return a(B, be), lt && ji(B, ze), ye;
      if (be === null) {
        for (; ze < F.length; ze++) be = J(B, F[ze], ie), be !== null && (R = m(be, R, ze), we === null ? ye = be : we.sibling = be, we = be);
        return lt && ji(B, ze), ye;
      }
      for (be = u(B, be); ze < F.length; ze++) jt = ce(be, B, ze, F[ze], ie), jt !== null && (r && jt.alternate !== null && be.delete(jt.key === null ? ze : jt.key), R = m(jt, R, ze), we === null ? ye = jt : we.sibling = jt, we = jt);
      return r && be.forEach(function(oi) {
        return i(B, oi);
      }), lt && ji(B, ze), ye;
    }
    function ve(B, R, F, ie) {
      var ye = me(F);
      if (typeof ye != "function") throw Error(n(150));
      if (F = ye.call(F), F == null) throw Error(n(151));
      for (var we = ye = null, be = R, ze = R = 0, jt = null, Ue = F.next(); be !== null && !Ue.done; ze++, Ue = F.next()) {
        be.index > ze ? (jt = be, be = null) : jt = be.sibling;
        var oi = K(B, be, Ue.value, ie);
        if (oi === null) {
          be === null && (be = jt);
          break;
        }
        r && be && oi.alternate === null && i(B, be), R = m(oi, R, ze), we === null ? ye = oi : we.sibling = oi, we = oi, be = jt;
      }
      if (Ue.done) return a(
        B,
        be
      ), lt && ji(B, ze), ye;
      if (be === null) {
        for (; !Ue.done; ze++, Ue = F.next()) Ue = J(B, Ue.value, ie), Ue !== null && (R = m(Ue, R, ze), we === null ? ye = Ue : we.sibling = Ue, we = Ue);
        return lt && ji(B, ze), ye;
      }
      for (be = u(B, be); !Ue.done; ze++, Ue = F.next()) Ue = ce(be, B, ze, Ue.value, ie), Ue !== null && (r && Ue.alternate !== null && be.delete(Ue.key === null ? ze : Ue.key), R = m(Ue, R, ze), we === null ? ye = Ue : we.sibling = Ue, we = Ue);
      return r && be.forEach(function(M7) {
        return i(B, M7);
      }), lt && ji(B, ze), ye;
    }
    function yt(B, R, F, ie) {
      if (typeof F == "object" && F !== null && F.type === L && F.key === null && (F = F.props.children), typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case Z:
            e: {
              for (var ye = F.key, we = R; we !== null; ) {
                if (we.key === ye) {
                  if (ye = F.type, ye === L) {
                    if (we.tag === 7) {
                      a(B, we.sibling), R = h(we, F.props.children), R.return = B, B = R;
                      break e;
                    }
                  } else if (we.elementType === ye || typeof ye == "object" && ye !== null && ye.$$typeof === Ye && Rh(ye) === we.type) {
                    a(B, we.sibling), R = h(we, F.props), R.ref = wa(B, we, F), R.return = B, B = R;
                    break e;
                  }
                  a(B, we);
                  break;
                } else i(B, we);
                we = we.sibling;
              }
              F.type === L ? (R = qi(F.props.children, B.mode, ie, F.key), R.return = B, B = R) : (ie = l0(F.type, F.key, F.props, null, B.mode, ie), ie.ref = wa(B, R, F), ie.return = B, B = ie);
            }
            return k(B);
          case ee:
            e: {
              for (we = F.key; R !== null; ) {
                if (R.key === we) if (R.tag === 4 && R.stateNode.containerInfo === F.containerInfo && R.stateNode.implementation === F.implementation) {
                  a(B, R.sibling), R = h(R, F.children || []), R.return = B, B = R;
                  break e;
                } else {
                  a(B, R);
                  break;
                }
                else i(B, R);
                R = R.sibling;
              }
              R = Ju(F, B.mode, ie), R.return = B, B = R;
            }
            return k(B);
          case Ye:
            return we = F._init, yt(B, R, we(F._payload), ie);
        }
        if (Wt(F)) return fe(B, R, F, ie);
        if (me(F)) return ve(B, R, F, ie);
        Oo(B, F);
      }
      return typeof F == "string" && F !== "" || typeof F == "number" ? (F = "" + F, R !== null && R.tag === 6 ? (a(B, R.sibling), R = h(R, F), R.return = B, B = R) : (a(B, R), R = Zu(F, B.mode, ie), R.return = B, B = R), k(B)) : a(B, R);
    }
    return yt;
  }
  var vs = Lh(!0), Ih = Lh(!1), Fo = Xn(null), Vo = null, ys = null, lu = null;
  function uu() {
    lu = ys = Vo = null;
  }
  function cu(r) {
    var i = Fo.current;
    st(Fo), r._currentValue = i;
  }
  function du(r, i, a) {
    for (; r !== null; ) {
      var u = r.alternate;
      if ((r.childLanes & i) !== i ? (r.childLanes |= i, u !== null && (u.childLanes |= i)) : u !== null && (u.childLanes & i) !== i && (u.childLanes |= i), r === a) break;
      r = r.return;
    }
  }
  function xs(r, i) {
    Vo = r, lu = ys = null, r = r.dependencies, r !== null && r.firstContext !== null && ((r.lanes & i) !== 0 && (sr = !0), r.firstContext = null);
  }
  function Er(r) {
    var i = r._currentValue;
    if (lu !== r) if (r = { context: r, memoizedValue: i, next: null }, ys === null) {
      if (Vo === null) throw Error(n(308));
      ys = r, Vo.dependencies = { lanes: 0, firstContext: r };
    } else ys = ys.next = r;
    return i;
  }
  var Ri = null;
  function hu(r) {
    Ri === null ? Ri = [r] : Ri.push(r);
  }
  function Bh(r, i, a, u) {
    var h = i.interleaved;
    return h === null ? (a.next = a, hu(i)) : (a.next = h.next, h.next = a), i.interleaved = a, Sn(r, u);
  }
  function Sn(r, i) {
    r.lanes |= i;
    var a = r.alternate;
    for (a !== null && (a.lanes |= i), a = r, r = r.return; r !== null; ) r.childLanes |= i, a = r.alternate, a !== null && (a.childLanes |= i), a = r, r = r.return;
    return a.tag === 3 ? a.stateNode : null;
  }
  var Jn = !1;
  function fu(r) {
    r.updateQueue = { baseState: r.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Oh(r, i) {
    r = r.updateQueue, i.updateQueue === r && (i.updateQueue = { baseState: r.baseState, firstBaseUpdate: r.firstBaseUpdate, lastBaseUpdate: r.lastBaseUpdate, shared: r.shared, effects: r.effects });
  }
  function Cn(r, i) {
    return { eventTime: r, lane: i, tag: 0, payload: null, callback: null, next: null };
  }
  function ei(r, i, a) {
    var u = r.updateQueue;
    if (u === null) return null;
    if (u = u.shared, (_e & 2) !== 0) {
      var h = u.pending;
      return h === null ? i.next = i : (i.next = h.next, h.next = i), u.pending = i, Sn(r, a);
    }
    return h = u.interleaved, h === null ? (i.next = i, hu(u)) : (i.next = h.next, h.next = i), u.interleaved = i, Sn(r, a);
  }
  function qo(r, i, a) {
    if (i = i.updateQueue, i !== null && (i = i.shared, (a & 4194240) !== 0)) {
      var u = i.lanes;
      u &= r.pendingLanes, a |= u, i.lanes = a, Ml(r, a);
    }
  }
  function Fh(r, i) {
    var a = r.updateQueue, u = r.alternate;
    if (u !== null && (u = u.updateQueue, a === u)) {
      var h = null, m = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var k = { eventTime: a.eventTime, lane: a.lane, tag: a.tag, payload: a.payload, callback: a.callback, next: null };
          m === null ? h = m = k : m = m.next = k, a = a.next;
        } while (a !== null);
        m === null ? h = m = i : m = m.next = i;
      } else h = m = i;
      a = { baseState: u.baseState, firstBaseUpdate: h, lastBaseUpdate: m, shared: u.shared, effects: u.effects }, r.updateQueue = a;
      return;
    }
    r = a.lastBaseUpdate, r === null ? a.firstBaseUpdate = i : r.next = i, a.lastBaseUpdate = i;
  }
  function Ho(r, i, a, u) {
    var h = r.updateQueue;
    Jn = !1;
    var m = h.firstBaseUpdate, k = h.lastBaseUpdate, T = h.shared.pending;
    if (T !== null) {
      h.shared.pending = null;
      var N = T, $ = N.next;
      N.next = null, k === null ? m = $ : k.next = $, k = N;
      var X = r.alternate;
      X !== null && (X = X.updateQueue, T = X.lastBaseUpdate, T !== k && (T === null ? X.firstBaseUpdate = $ : T.next = $, X.lastBaseUpdate = N));
    }
    if (m !== null) {
      var J = h.baseState;
      k = 0, X = $ = N = null, T = m;
      do {
        var K = T.lane, ce = T.eventTime;
        if ((u & K) === K) {
          X !== null && (X = X.next = {
            eventTime: ce,
            lane: 0,
            tag: T.tag,
            payload: T.payload,
            callback: T.callback,
            next: null
          });
          e: {
            var fe = r, ve = T;
            switch (K = i, ce = a, ve.tag) {
              case 1:
                if (fe = ve.payload, typeof fe == "function") {
                  J = fe.call(ce, J, K);
                  break e;
                }
                J = fe;
                break e;
              case 3:
                fe.flags = fe.flags & -65537 | 128;
              case 0:
                if (fe = ve.payload, K = typeof fe == "function" ? fe.call(ce, J, K) : fe, K == null) break e;
                J = oe({}, J, K);
                break e;
              case 2:
                Jn = !0;
            }
          }
          T.callback !== null && T.lane !== 0 && (r.flags |= 64, K = h.effects, K === null ? h.effects = [T] : K.push(T));
        } else ce = { eventTime: ce, lane: K, tag: T.tag, payload: T.payload, callback: T.callback, next: null }, X === null ? ($ = X = ce, N = J) : X = X.next = ce, k |= K;
        if (T = T.next, T === null) {
          if (T = h.shared.pending, T === null) break;
          K = T, T = K.next, K.next = null, h.lastBaseUpdate = K, h.shared.pending = null;
        }
      } while (!0);
      if (X === null && (N = J), h.baseState = N, h.firstBaseUpdate = $, h.lastBaseUpdate = X, i = h.shared.interleaved, i !== null) {
        h = i;
        do
          k |= h.lane, h = h.next;
        while (h !== i);
      } else m === null && (h.shared.lanes = 0);
      Bi |= k, r.lanes = k, r.memoizedState = J;
    }
  }
  function Vh(r, i, a) {
    if (r = i.effects, i.effects = null, r !== null) for (i = 0; i < r.length; i++) {
      var u = r[i], h = u.callback;
      if (h !== null) {
        if (u.callback = null, u = a, typeof h != "function") throw Error(n(191, h));
        h.call(u);
      }
    }
  }
  var ba = {}, Jr = Xn(ba), ka = Xn(ba), Sa = Xn(ba);
  function Li(r) {
    if (r === ba) throw Error(n(174));
    return r;
  }
  function pu(r, i) {
    switch (nt(Sa, i), nt(ka, r), nt(Jr, ba), r = i.nodeType, r) {
      case 9:
      case 11:
        i = (i = i.documentElement) ? i.namespaceURI : Si(null, "");
        break;
      default:
        r = r === 8 ? i.parentNode : i, i = r.namespaceURI || null, r = r.tagName, i = Si(i, r);
    }
    st(Jr), nt(Jr, i);
  }
  function ws() {
    st(Jr), st(ka), st(Sa);
  }
  function qh(r) {
    Li(Sa.current);
    var i = Li(Jr.current), a = Si(i, r.type);
    i !== a && (nt(ka, r), nt(Jr, a));
  }
  function mu(r) {
    ka.current === r && (st(Jr), st(ka));
  }
  var dt = Xn(0);
  function $o(r) {
    for (var i = r; i !== null; ) {
      if (i.tag === 13) {
        var a = i.memoizedState;
        if (a !== null && (a = a.dehydrated, a === null || a.data === "$?" || a.data === "$!")) return i;
      } else if (i.tag === 19 && i.memoizedProps.revealOrder !== void 0) {
        if ((i.flags & 128) !== 0) return i;
      } else if (i.child !== null) {
        i.child.return = i, i = i.child;
        continue;
      }
      if (i === r) break;
      for (; i.sibling === null; ) {
        if (i.return === null || i.return === r) return null;
        i = i.return;
      }
      i.sibling.return = i.return, i = i.sibling;
    }
    return null;
  }
  var gu = [];
  function vu() {
    for (var r = 0; r < gu.length; r++) gu[r]._workInProgressVersionPrimary = null;
    gu.length = 0;
  }
  var _o = _.ReactCurrentDispatcher, yu = _.ReactCurrentBatchConfig, Ii = 0, ht = null, Ct = null, Pt = null, Uo = !1, Ca = !1, za = 0, K6 = 0;
  function qt() {
    throw Error(n(321));
  }
  function xu(r, i) {
    if (i === null) return !1;
    for (var a = 0; a < i.length && a < r.length; a++) if (!Vr(r[a], i[a])) return !1;
    return !0;
  }
  function wu(r, i, a, u, h, m) {
    if (Ii = m, ht = i, i.memoizedState = null, i.updateQueue = null, i.lanes = 0, _o.current = r === null || r.memoizedState === null ? J6 : e7, r = a(u, h), Ca) {
      m = 0;
      do {
        if (Ca = !1, za = 0, 25 <= m) throw Error(n(301));
        m += 1, Pt = Ct = null, i.updateQueue = null, _o.current = t7, r = a(u, h);
      } while (Ca);
    }
    if (_o.current = Yo, i = Ct !== null && Ct.next !== null, Ii = 0, Pt = Ct = ht = null, Uo = !1, i) throw Error(n(300));
    return r;
  }
  function bu() {
    var r = za !== 0;
    return za = 0, r;
  }
  function en() {
    var r = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Pt === null ? ht.memoizedState = Pt = r : Pt = Pt.next = r, Pt;
  }
  function Dr() {
    if (Ct === null) {
      var r = ht.alternate;
      r = r !== null ? r.memoizedState : null;
    } else r = Ct.next;
    var i = Pt === null ? ht.memoizedState : Pt.next;
    if (i !== null) Pt = i, Ct = r;
    else {
      if (r === null) throw Error(n(310));
      Ct = r, r = { memoizedState: Ct.memoizedState, baseState: Ct.baseState, baseQueue: Ct.baseQueue, queue: Ct.queue, next: null }, Pt === null ? ht.memoizedState = Pt = r : Pt = Pt.next = r;
    }
    return Pt;
  }
  function Ta(r, i) {
    return typeof i == "function" ? i(r) : i;
  }
  function ku(r) {
    var i = Dr(), a = i.queue;
    if (a === null) throw Error(n(311));
    a.lastRenderedReducer = r;
    var u = Ct, h = u.baseQueue, m = a.pending;
    if (m !== null) {
      if (h !== null) {
        var k = h.next;
        h.next = m.next, m.next = k;
      }
      u.baseQueue = h = m, a.pending = null;
    }
    if (h !== null) {
      m = h.next, u = u.baseState;
      var T = k = null, N = null, $ = m;
      do {
        var X = $.lane;
        if ((Ii & X) === X) N !== null && (N = N.next = { lane: 0, action: $.action, hasEagerState: $.hasEagerState, eagerState: $.eagerState, next: null }), u = $.hasEagerState ? $.eagerState : r(u, $.action);
        else {
          var J = {
            lane: X,
            action: $.action,
            hasEagerState: $.hasEagerState,
            eagerState: $.eagerState,
            next: null
          };
          N === null ? (T = N = J, k = u) : N = N.next = J, ht.lanes |= X, Bi |= X;
        }
        $ = $.next;
      } while ($ !== null && $ !== m);
      N === null ? k = u : N.next = T, Vr(u, i.memoizedState) || (sr = !0), i.memoizedState = u, i.baseState = k, i.baseQueue = N, a.lastRenderedState = u;
    }
    if (r = a.interleaved, r !== null) {
      h = r;
      do
        m = h.lane, ht.lanes |= m, Bi |= m, h = h.next;
      while (h !== r);
    } else h === null && (a.lanes = 0);
    return [i.memoizedState, a.dispatch];
  }
  function Su(r) {
    var i = Dr(), a = i.queue;
    if (a === null) throw Error(n(311));
    a.lastRenderedReducer = r;
    var u = a.dispatch, h = a.pending, m = i.memoizedState;
    if (h !== null) {
      a.pending = null;
      var k = h = h.next;
      do
        m = r(m, k.action), k = k.next;
      while (k !== h);
      Vr(m, i.memoizedState) || (sr = !0), i.memoizedState = m, i.baseQueue === null && (i.baseState = m), a.lastRenderedState = m;
    }
    return [m, u];
  }
  function Hh() {
  }
  function $h(r, i) {
    var a = ht, u = Dr(), h = i(), m = !Vr(u.memoizedState, h);
    if (m && (u.memoizedState = h, sr = !0), u = u.queue, Cu(Wh.bind(null, a, u, r), [r]), u.getSnapshot !== i || m || Pt !== null && Pt.memoizedState.tag & 1) {
      if (a.flags |= 2048, Ma(9, Uh.bind(null, a, u, h, i), void 0, null), Nt === null) throw Error(n(349));
      (Ii & 30) !== 0 || _h(a, i, h);
    }
    return h;
  }
  function _h(r, i, a) {
    r.flags |= 16384, r = { getSnapshot: i, value: a }, i = ht.updateQueue, i === null ? (i = { lastEffect: null, stores: null }, ht.updateQueue = i, i.stores = [r]) : (a = i.stores, a === null ? i.stores = [r] : a.push(r));
  }
  function Uh(r, i, a, u) {
    i.value = a, i.getSnapshot = u, Gh(i) && Yh(r);
  }
  function Wh(r, i, a) {
    return a(function() {
      Gh(i) && Yh(r);
    });
  }
  function Gh(r) {
    var i = r.getSnapshot;
    r = r.value;
    try {
      var a = i();
      return !Vr(r, a);
    } catch {
      return !0;
    }
  }
  function Yh(r) {
    var i = Sn(r, 1);
    i !== null && Ur(i, r, 1, -1);
  }
  function Kh(r) {
    var i = en();
    return typeof r == "function" && (r = r()), i.memoizedState = i.baseState = r, r = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ta, lastRenderedState: r }, i.queue = r, r = r.dispatch = Z6.bind(null, ht, r), [i.memoizedState, r];
  }
  function Ma(r, i, a, u) {
    return r = { tag: r, create: i, destroy: a, deps: u, next: null }, i = ht.updateQueue, i === null ? (i = { lastEffect: null, stores: null }, ht.updateQueue = i, i.lastEffect = r.next = r) : (a = i.lastEffect, a === null ? i.lastEffect = r.next = r : (u = a.next, a.next = r, r.next = u, i.lastEffect = r)), r;
  }
  function Xh() {
    return Dr().memoizedState;
  }
  function Wo(r, i, a, u) {
    var h = en();
    ht.flags |= r, h.memoizedState = Ma(1 | i, a, void 0, u === void 0 ? null : u);
  }
  function Go(r, i, a, u) {
    var h = Dr();
    u = u === void 0 ? null : u;
    var m = void 0;
    if (Ct !== null) {
      var k = Ct.memoizedState;
      if (m = k.destroy, u !== null && xu(u, k.deps)) {
        h.memoizedState = Ma(i, a, m, u);
        return;
      }
    }
    ht.flags |= r, h.memoizedState = Ma(1 | i, a, m, u);
  }
  function Qh(r, i) {
    return Wo(8390656, 8, r, i);
  }
  function Cu(r, i) {
    return Go(2048, 8, r, i);
  }
  function Zh(r, i) {
    return Go(4, 2, r, i);
  }
  function Jh(r, i) {
    return Go(4, 4, r, i);
  }
  function ef(r, i) {
    if (typeof i == "function") return r = r(), i(r), function() {
      i(null);
    };
    if (i != null) return r = r(), i.current = r, function() {
      i.current = null;
    };
  }
  function tf(r, i, a) {
    return a = a != null ? a.concat([r]) : null, Go(4, 4, ef.bind(null, i, r), a);
  }
  function zu() {
  }
  function rf(r, i) {
    var a = Dr();
    i = i === void 0 ? null : i;
    var u = a.memoizedState;
    return u !== null && i !== null && xu(i, u[1]) ? u[0] : (a.memoizedState = [r, i], r);
  }
  function nf(r, i) {
    var a = Dr();
    i = i === void 0 ? null : i;
    var u = a.memoizedState;
    return u !== null && i !== null && xu(i, u[1]) ? u[0] : (r = r(), a.memoizedState = [r, i], r);
  }
  function sf(r, i, a) {
    return (Ii & 21) === 0 ? (r.baseState && (r.baseState = !1, sr = !0), r.memoizedState = a) : (Vr(a, i) || (a = Ei(), ht.lanes |= a, Bi |= a, r.baseState = !0), i);
  }
  function X6(r, i) {
    var a = Qe;
    Qe = a !== 0 && 4 > a ? a : 4, r(!0);
    var u = yu.transition;
    yu.transition = {};
    try {
      r(!1), i();
    } finally {
      Qe = a, yu.transition = u;
    }
  }
  function af() {
    return Dr().memoizedState;
  }
  function Q6(r, i, a) {
    var u = ii(r);
    if (a = { lane: u, action: a, hasEagerState: !1, eagerState: null, next: null }, of(r)) lf(i, a);
    else if (a = Bh(r, i, a, u), a !== null) {
      var h = Yt();
      Ur(a, r, u, h), uf(a, i, u);
    }
  }
  function Z6(r, i, a) {
    var u = ii(r), h = { lane: u, action: a, hasEagerState: !1, eagerState: null, next: null };
    if (of(r)) lf(i, h);
    else {
      var m = r.alternate;
      if (r.lanes === 0 && (m === null || m.lanes === 0) && (m = i.lastRenderedReducer, m !== null)) try {
        var k = i.lastRenderedState, T = m(k, a);
        if (h.hasEagerState = !0, h.eagerState = T, Vr(T, k)) {
          var N = i.interleaved;
          N === null ? (h.next = h, hu(i)) : (h.next = N.next, N.next = h), i.interleaved = h;
          return;
        }
      } catch {
      } finally {
      }
      a = Bh(r, i, h, u), a !== null && (h = Yt(), Ur(a, r, u, h), uf(a, i, u));
    }
  }
  function of(r) {
    var i = r.alternate;
    return r === ht || i !== null && i === ht;
  }
  function lf(r, i) {
    Ca = Uo = !0;
    var a = r.pending;
    a === null ? i.next = i : (i.next = a.next, a.next = i), r.pending = i;
  }
  function uf(r, i, a) {
    if ((a & 4194240) !== 0) {
      var u = i.lanes;
      u &= r.pendingLanes, a |= u, i.lanes = a, Ml(r, a);
    }
  }
  var Yo = { readContext: Er, useCallback: qt, useContext: qt, useEffect: qt, useImperativeHandle: qt, useInsertionEffect: qt, useLayoutEffect: qt, useMemo: qt, useReducer: qt, useRef: qt, useState: qt, useDebugValue: qt, useDeferredValue: qt, useTransition: qt, useMutableSource: qt, useSyncExternalStore: qt, useId: qt, unstable_isNewReconciler: !1 }, J6 = { readContext: Er, useCallback: function(r, i) {
    return en().memoizedState = [r, i === void 0 ? null : i], r;
  }, useContext: Er, useEffect: Qh, useImperativeHandle: function(r, i, a) {
    return a = a != null ? a.concat([r]) : null, Wo(
      4194308,
      4,
      ef.bind(null, i, r),
      a
    );
  }, useLayoutEffect: function(r, i) {
    return Wo(4194308, 4, r, i);
  }, useInsertionEffect: function(r, i) {
    return Wo(4, 2, r, i);
  }, useMemo: function(r, i) {
    var a = en();
    return i = i === void 0 ? null : i, r = r(), a.memoizedState = [r, i], r;
  }, useReducer: function(r, i, a) {
    var u = en();
    return i = a !== void 0 ? a(i) : i, u.memoizedState = u.baseState = i, r = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: r, lastRenderedState: i }, u.queue = r, r = r.dispatch = Q6.bind(null, ht, r), [u.memoizedState, r];
  }, useRef: function(r) {
    var i = en();
    return r = { current: r }, i.memoizedState = r;
  }, useState: Kh, useDebugValue: zu, useDeferredValue: function(r) {
    return en().memoizedState = r;
  }, useTransition: function() {
    var r = Kh(!1), i = r[0];
    return r = X6.bind(null, r[1]), en().memoizedState = r, [i, r];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(r, i, a) {
    var u = ht, h = en();
    if (lt) {
      if (a === void 0) throw Error(n(407));
      a = a();
    } else {
      if (a = i(), Nt === null) throw Error(n(349));
      (Ii & 30) !== 0 || _h(u, i, a);
    }
    h.memoizedState = a;
    var m = { value: a, getSnapshot: i };
    return h.queue = m, Qh(Wh.bind(
      null,
      u,
      m,
      r
    ), [r]), u.flags |= 2048, Ma(9, Uh.bind(null, u, m, a, i), void 0, null), a;
  }, useId: function() {
    var r = en(), i = Nt.identifierPrefix;
    if (lt) {
      var a = kn, u = bn;
      a = (u & ~(1 << 32 - St(u) - 1)).toString(32) + a, i = ":" + i + "R" + a, a = za++, 0 < a && (i += "H" + a.toString(32)), i += ":";
    } else a = K6++, i = ":" + i + "r" + a.toString(32) + ":";
    return r.memoizedState = i;
  }, unstable_isNewReconciler: !1 }, e7 = {
    readContext: Er,
    useCallback: rf,
    useContext: Er,
    useEffect: Cu,
    useImperativeHandle: tf,
    useInsertionEffect: Zh,
    useLayoutEffect: Jh,
    useMemo: nf,
    useReducer: ku,
    useRef: Xh,
    useState: function() {
      return ku(Ta);
    },
    useDebugValue: zu,
    useDeferredValue: function(r) {
      var i = Dr();
      return sf(i, Ct.memoizedState, r);
    },
    useTransition: function() {
      var r = ku(Ta)[0], i = Dr().memoizedState;
      return [r, i];
    },
    useMutableSource: Hh,
    useSyncExternalStore: $h,
    useId: af,
    unstable_isNewReconciler: !1
  }, t7 = { readContext: Er, useCallback: rf, useContext: Er, useEffect: Cu, useImperativeHandle: tf, useInsertionEffect: Zh, useLayoutEffect: Jh, useMemo: nf, useReducer: Su, useRef: Xh, useState: function() {
    return Su(Ta);
  }, useDebugValue: zu, useDeferredValue: function(r) {
    var i = Dr();
    return Ct === null ? i.memoizedState = r : sf(i, Ct.memoizedState, r);
  }, useTransition: function() {
    var r = Su(Ta)[0], i = Dr().memoizedState;
    return [r, i];
  }, useMutableSource: Hh, useSyncExternalStore: $h, useId: af, unstable_isNewReconciler: !1 };
  function Hr(r, i) {
    if (r && r.defaultProps) {
      i = oe({}, i), r = r.defaultProps;
      for (var a in r) i[a] === void 0 && (i[a] = r[a]);
      return i;
    }
    return i;
  }
  function Tu(r, i, a, u) {
    i = r.memoizedState, a = a(u, i), a = a == null ? i : oe({}, i, a), r.memoizedState = a, r.lanes === 0 && (r.updateQueue.baseState = a);
  }
  var Ko = { isMounted: function(r) {
    return (r = r._reactInternals) ? Fr(r) === r : !1;
  }, enqueueSetState: function(r, i, a) {
    r = r._reactInternals;
    var u = Yt(), h = ii(r), m = Cn(u, h);
    m.payload = i, a != null && (m.callback = a), i = ei(r, m, h), i !== null && (Ur(i, r, h, u), qo(i, r, h));
  }, enqueueReplaceState: function(r, i, a) {
    r = r._reactInternals;
    var u = Yt(), h = ii(r), m = Cn(u, h);
    m.tag = 1, m.payload = i, a != null && (m.callback = a), i = ei(r, m, h), i !== null && (Ur(i, r, h, u), qo(i, r, h));
  }, enqueueForceUpdate: function(r, i) {
    r = r._reactInternals;
    var a = Yt(), u = ii(r), h = Cn(a, u);
    h.tag = 2, i != null && (h.callback = i), i = ei(r, h, u), i !== null && (Ur(i, r, u, a), qo(i, r, u));
  } };
  function cf(r, i, a, u, h, m, k) {
    return r = r.stateNode, typeof r.shouldComponentUpdate == "function" ? r.shouldComponentUpdate(u, m, k) : i.prototype && i.prototype.isPureReactComponent ? !fa(a, u) || !fa(h, m) : !0;
  }
  function df(r, i, a) {
    var u = !1, h = Qn, m = i.contextType;
    return typeof m == "object" && m !== null ? m = Er(m) : (h = ir(i) ? Pi : Vt.current, u = i.contextTypes, m = (u = u != null) ? fs(r, h) : Qn), i = new i(a, m), r.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = Ko, r.stateNode = i, i._reactInternals = r, u && (r = r.stateNode, r.__reactInternalMemoizedUnmaskedChildContext = h, r.__reactInternalMemoizedMaskedChildContext = m), i;
  }
  function hf(r, i, a, u) {
    r = i.state, typeof i.componentWillReceiveProps == "function" && i.componentWillReceiveProps(a, u), typeof i.UNSAFE_componentWillReceiveProps == "function" && i.UNSAFE_componentWillReceiveProps(a, u), i.state !== r && Ko.enqueueReplaceState(i, i.state, null);
  }
  function Mu(r, i, a, u) {
    var h = r.stateNode;
    h.props = a, h.state = r.memoizedState, h.refs = {}, fu(r);
    var m = i.contextType;
    typeof m == "object" && m !== null ? h.context = Er(m) : (m = ir(i) ? Pi : Vt.current, h.context = fs(r, m)), h.state = r.memoizedState, m = i.getDerivedStateFromProps, typeof m == "function" && (Tu(r, i, m, a), h.state = r.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof h.getSnapshotBeforeUpdate == "function" || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (i = h.state, typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount(), i !== h.state && Ko.enqueueReplaceState(h, h.state, null), Ho(r, a, h, u), h.state = r.memoizedState), typeof h.componentDidMount == "function" && (r.flags |= 4194308);
  }
  function bs(r, i) {
    try {
      var a = "", u = i;
      do
        a += Re(u), u = u.return;
      while (u);
      var h = a;
    } catch (m) {
      h = `
Error generating stack: ` + m.message + `
` + m.stack;
    }
    return { value: r, source: i, stack: h, digest: null };
  }
  function Au(r, i, a) {
    return { value: r, source: null, stack: a ?? null, digest: i ?? null };
  }
  function Eu(r, i) {
    try {
      console.error(i.value);
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  var r7 = typeof WeakMap == "function" ? WeakMap : Map;
  function ff(r, i, a) {
    a = Cn(-1, a), a.tag = 3, a.payload = { element: null };
    var u = i.value;
    return a.callback = function() {
      r0 || (r0 = !0, _u = u), Eu(r, i);
    }, a;
  }
  function pf(r, i, a) {
    a = Cn(-1, a), a.tag = 3;
    var u = r.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var h = i.value;
      a.payload = function() {
        return u(h);
      }, a.callback = function() {
        Eu(r, i);
      };
    }
    var m = r.stateNode;
    return m !== null && typeof m.componentDidCatch == "function" && (a.callback = function() {
      Eu(r, i), typeof u != "function" && (ri === null ? ri = /* @__PURE__ */ new Set([this]) : ri.add(this));
      var k = i.stack;
      this.componentDidCatch(i.value, { componentStack: k !== null ? k : "" });
    }), a;
  }
  function mf(r, i, a) {
    var u = r.pingCache;
    if (u === null) {
      u = r.pingCache = new r7();
      var h = /* @__PURE__ */ new Set();
      u.set(i, h);
    } else h = u.get(i), h === void 0 && (h = /* @__PURE__ */ new Set(), u.set(i, h));
    h.has(a) || (h.add(a), r = g7.bind(null, r, i, a), i.then(r, r));
  }
  function gf(r) {
    do {
      var i;
      if ((i = r.tag === 13) && (i = r.memoizedState, i = i !== null ? i.dehydrated !== null : !0), i) return r;
      r = r.return;
    } while (r !== null);
    return null;
  }
  function vf(r, i, a, u, h) {
    return (r.mode & 1) === 0 ? (r === i ? r.flags |= 65536 : (r.flags |= 128, a.flags |= 131072, a.flags &= -52805, a.tag === 1 && (a.alternate === null ? a.tag = 17 : (i = Cn(-1, 1), i.tag = 2, ei(a, i, 1))), a.lanes |= 1), r) : (r.flags |= 65536, r.lanes = h, r);
  }
  var n7 = _.ReactCurrentOwner, sr = !1;
  function Gt(r, i, a, u) {
    i.child = r === null ? Ih(i, null, a, u) : vs(i, r.child, a, u);
  }
  function yf(r, i, a, u, h) {
    a = a.render;
    var m = i.ref;
    return xs(i, h), u = wu(r, i, a, u, m, h), a = bu(), r !== null && !sr ? (i.updateQueue = r.updateQueue, i.flags &= -2053, r.lanes &= ~h, zn(r, i, h)) : (lt && a && nu(i), i.flags |= 1, Gt(r, i, u, h), i.child);
  }
  function xf(r, i, a, u, h) {
    if (r === null) {
      var m = a.type;
      return typeof m == "function" && !Qu(m) && m.defaultProps === void 0 && a.compare === null && a.defaultProps === void 0 ? (i.tag = 15, i.type = m, wf(r, i, m, u, h)) : (r = l0(a.type, null, u, i, i.mode, h), r.ref = i.ref, r.return = i, i.child = r);
    }
    if (m = r.child, (r.lanes & h) === 0) {
      var k = m.memoizedProps;
      if (a = a.compare, a = a !== null ? a : fa, a(k, u) && r.ref === i.ref) return zn(r, i, h);
    }
    return i.flags |= 1, r = ai(m, u), r.ref = i.ref, r.return = i, i.child = r;
  }
  function wf(r, i, a, u, h) {
    if (r !== null) {
      var m = r.memoizedProps;
      if (fa(m, u) && r.ref === i.ref) if (sr = !1, i.pendingProps = u = m, (r.lanes & h) !== 0) (r.flags & 131072) !== 0 && (sr = !0);
      else return i.lanes = r.lanes, zn(r, i, h);
    }
    return Du(r, i, a, u, h);
  }
  function bf(r, i, a) {
    var u = i.pendingProps, h = u.children, m = r !== null ? r.memoizedState : null;
    if (u.mode === "hidden") if ((i.mode & 1) === 0) i.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, nt(Ss, gr), gr |= a;
    else {
      if ((a & 1073741824) === 0) return r = m !== null ? m.baseLanes | a : a, i.lanes = i.childLanes = 1073741824, i.memoizedState = { baseLanes: r, cachePool: null, transitions: null }, i.updateQueue = null, nt(Ss, gr), gr |= r, null;
      i.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, u = m !== null ? m.baseLanes : a, nt(Ss, gr), gr |= u;
    }
    else m !== null ? (u = m.baseLanes | a, i.memoizedState = null) : u = a, nt(Ss, gr), gr |= u;
    return Gt(r, i, h, a), i.child;
  }
  function kf(r, i) {
    var a = i.ref;
    (r === null && a !== null || r !== null && r.ref !== a) && (i.flags |= 512, i.flags |= 2097152);
  }
  function Du(r, i, a, u, h) {
    var m = ir(a) ? Pi : Vt.current;
    return m = fs(i, m), xs(i, h), a = wu(r, i, a, u, m, h), u = bu(), r !== null && !sr ? (i.updateQueue = r.updateQueue, i.flags &= -2053, r.lanes &= ~h, zn(r, i, h)) : (lt && u && nu(i), i.flags |= 1, Gt(r, i, a, h), i.child);
  }
  function Sf(r, i, a, u, h) {
    if (ir(a)) {
      var m = !0;
      jo(i);
    } else m = !1;
    if (xs(i, h), i.stateNode === null) Qo(r, i), df(i, a, u), Mu(i, a, u, h), u = !0;
    else if (r === null) {
      var k = i.stateNode, T = i.memoizedProps;
      k.props = T;
      var N = k.context, $ = a.contextType;
      typeof $ == "object" && $ !== null ? $ = Er($) : ($ = ir(a) ? Pi : Vt.current, $ = fs(i, $));
      var X = a.getDerivedStateFromProps, J = typeof X == "function" || typeof k.getSnapshotBeforeUpdate == "function";
      J || typeof k.UNSAFE_componentWillReceiveProps != "function" && typeof k.componentWillReceiveProps != "function" || (T !== u || N !== $) && hf(i, k, u, $), Jn = !1;
      var K = i.memoizedState;
      k.state = K, Ho(i, u, k, h), N = i.memoizedState, T !== u || K !== N || nr.current || Jn ? (typeof X == "function" && (Tu(i, a, X, u), N = i.memoizedState), (T = Jn || cf(i, a, T, u, K, N, $)) ? (J || typeof k.UNSAFE_componentWillMount != "function" && typeof k.componentWillMount != "function" || (typeof k.componentWillMount == "function" && k.componentWillMount(), typeof k.UNSAFE_componentWillMount == "function" && k.UNSAFE_componentWillMount()), typeof k.componentDidMount == "function" && (i.flags |= 4194308)) : (typeof k.componentDidMount == "function" && (i.flags |= 4194308), i.memoizedProps = u, i.memoizedState = N), k.props = u, k.state = N, k.context = $, u = T) : (typeof k.componentDidMount == "function" && (i.flags |= 4194308), u = !1);
    } else {
      k = i.stateNode, Oh(r, i), T = i.memoizedProps, $ = i.type === i.elementType ? T : Hr(i.type, T), k.props = $, J = i.pendingProps, K = k.context, N = a.contextType, typeof N == "object" && N !== null ? N = Er(N) : (N = ir(a) ? Pi : Vt.current, N = fs(i, N));
      var ce = a.getDerivedStateFromProps;
      (X = typeof ce == "function" || typeof k.getSnapshotBeforeUpdate == "function") || typeof k.UNSAFE_componentWillReceiveProps != "function" && typeof k.componentWillReceiveProps != "function" || (T !== J || K !== N) && hf(i, k, u, N), Jn = !1, K = i.memoizedState, k.state = K, Ho(i, u, k, h);
      var fe = i.memoizedState;
      T !== J || K !== fe || nr.current || Jn ? (typeof ce == "function" && (Tu(i, a, ce, u), fe = i.memoizedState), ($ = Jn || cf(i, a, $, u, K, fe, N) || !1) ? (X || typeof k.UNSAFE_componentWillUpdate != "function" && typeof k.componentWillUpdate != "function" || (typeof k.componentWillUpdate == "function" && k.componentWillUpdate(u, fe, N), typeof k.UNSAFE_componentWillUpdate == "function" && k.UNSAFE_componentWillUpdate(u, fe, N)), typeof k.componentDidUpdate == "function" && (i.flags |= 4), typeof k.getSnapshotBeforeUpdate == "function" && (i.flags |= 1024)) : (typeof k.componentDidUpdate != "function" || T === r.memoizedProps && K === r.memoizedState || (i.flags |= 4), typeof k.getSnapshotBeforeUpdate != "function" || T === r.memoizedProps && K === r.memoizedState || (i.flags |= 1024), i.memoizedProps = u, i.memoizedState = fe), k.props = u, k.state = fe, k.context = N, u = $) : (typeof k.componentDidUpdate != "function" || T === r.memoizedProps && K === r.memoizedState || (i.flags |= 4), typeof k.getSnapshotBeforeUpdate != "function" || T === r.memoizedProps && K === r.memoizedState || (i.flags |= 1024), u = !1);
    }
    return Pu(r, i, a, u, m, h);
  }
  function Pu(r, i, a, u, h, m) {
    kf(r, i);
    var k = (i.flags & 128) !== 0;
    if (!u && !k) return h && Mh(i, a, !1), zn(r, i, m);
    u = i.stateNode, n7.current = i;
    var T = k && typeof a.getDerivedStateFromError != "function" ? null : u.render();
    return i.flags |= 1, r !== null && k ? (i.child = vs(i, r.child, null, m), i.child = vs(i, null, T, m)) : Gt(r, i, T, m), i.memoizedState = u.state, h && Mh(i, a, !0), i.child;
  }
  function Cf(r) {
    var i = r.stateNode;
    i.pendingContext ? zh(r, i.pendingContext, i.pendingContext !== i.context) : i.context && zh(r, i.context, !1), pu(r, i.containerInfo);
  }
  function zf(r, i, a, u, h) {
    return gs(), ou(h), i.flags |= 256, Gt(r, i, a, u), i.child;
  }
  var Nu = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ju(r) {
    return { baseLanes: r, cachePool: null, transitions: null };
  }
  function Tf(r, i, a) {
    var u = i.pendingProps, h = dt.current, m = !1, k = (i.flags & 128) !== 0, T;
    if ((T = k) || (T = r !== null && r.memoizedState === null ? !1 : (h & 2) !== 0), T ? (m = !0, i.flags &= -129) : (r === null || r.memoizedState !== null) && (h |= 1), nt(dt, h & 1), r === null)
      return au(i), r = i.memoizedState, r !== null && (r = r.dehydrated, r !== null) ? ((i.mode & 1) === 0 ? i.lanes = 1 : r.data === "$!" ? i.lanes = 8 : i.lanes = 1073741824, null) : (k = u.children, r = u.fallback, m ? (u = i.mode, m = i.child, k = { mode: "hidden", children: k }, (u & 1) === 0 && m !== null ? (m.childLanes = 0, m.pendingProps = k) : m = u0(k, u, 0, null), r = qi(r, u, a, null), m.return = i, r.return = i, m.sibling = r, i.child = m, i.child.memoizedState = ju(a), i.memoizedState = Nu, r) : Ru(i, k));
    if (h = r.memoizedState, h !== null && (T = h.dehydrated, T !== null)) return i7(r, i, k, u, T, h, a);
    if (m) {
      m = u.fallback, k = i.mode, h = r.child, T = h.sibling;
      var N = { mode: "hidden", children: u.children };
      return (k & 1) === 0 && i.child !== h ? (u = i.child, u.childLanes = 0, u.pendingProps = N, i.deletions = null) : (u = ai(h, N), u.subtreeFlags = h.subtreeFlags & 14680064), T !== null ? m = ai(T, m) : (m = qi(m, k, a, null), m.flags |= 2), m.return = i, u.return = i, u.sibling = m, i.child = u, u = m, m = i.child, k = r.child.memoizedState, k = k === null ? ju(a) : { baseLanes: k.baseLanes | a, cachePool: null, transitions: k.transitions }, m.memoizedState = k, m.childLanes = r.childLanes & ~a, i.memoizedState = Nu, u;
    }
    return m = r.child, r = m.sibling, u = ai(m, { mode: "visible", children: u.children }), (i.mode & 1) === 0 && (u.lanes = a), u.return = i, u.sibling = null, r !== null && (a = i.deletions, a === null ? (i.deletions = [r], i.flags |= 16) : a.push(r)), i.child = u, i.memoizedState = null, u;
  }
  function Ru(r, i) {
    return i = u0({ mode: "visible", children: i }, r.mode, 0, null), i.return = r, r.child = i;
  }
  function Xo(r, i, a, u) {
    return u !== null && ou(u), vs(i, r.child, null, a), r = Ru(i, i.pendingProps.children), r.flags |= 2, i.memoizedState = null, r;
  }
  function i7(r, i, a, u, h, m, k) {
    if (a)
      return i.flags & 256 ? (i.flags &= -257, u = Au(Error(n(422))), Xo(r, i, k, u)) : i.memoizedState !== null ? (i.child = r.child, i.flags |= 128, null) : (m = u.fallback, h = i.mode, u = u0({ mode: "visible", children: u.children }, h, 0, null), m = qi(m, h, k, null), m.flags |= 2, u.return = i, m.return = i, u.sibling = m, i.child = u, (i.mode & 1) !== 0 && vs(i, r.child, null, k), i.child.memoizedState = ju(k), i.memoizedState = Nu, m);
    if ((i.mode & 1) === 0) return Xo(r, i, k, null);
    if (h.data === "$!") {
      if (u = h.nextSibling && h.nextSibling.dataset, u) var T = u.dgst;
      return u = T, m = Error(n(419)), u = Au(m, u, void 0), Xo(r, i, k, u);
    }
    if (T = (k & r.childLanes) !== 0, sr || T) {
      if (u = Nt, u !== null) {
        switch (k & -k) {
          case 4:
            h = 2;
            break;
          case 16:
            h = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            h = 32;
            break;
          case 536870912:
            h = 268435456;
            break;
          default:
            h = 0;
        }
        h = (h & (u.suspendedLanes | k)) !== 0 ? 0 : h, h !== 0 && h !== m.retryLane && (m.retryLane = h, Sn(r, h), Ur(u, r, h, -1));
      }
      return Xu(), u = Au(Error(n(421))), Xo(r, i, k, u);
    }
    return h.data === "$?" ? (i.flags |= 128, i.child = r.child, i = v7.bind(null, r), h._reactRetry = i, null) : (r = m.treeContext, mr = Kn(h.nextSibling), pr = i, lt = !0, qr = null, r !== null && (Mr[Ar++] = bn, Mr[Ar++] = kn, Mr[Ar++] = Ni, bn = r.id, kn = r.overflow, Ni = i), i = Ru(i, u.children), i.flags |= 4096, i);
  }
  function Mf(r, i, a) {
    r.lanes |= i;
    var u = r.alternate;
    u !== null && (u.lanes |= i), du(r.return, i, a);
  }
  function Lu(r, i, a, u, h) {
    var m = r.memoizedState;
    m === null ? r.memoizedState = { isBackwards: i, rendering: null, renderingStartTime: 0, last: u, tail: a, tailMode: h } : (m.isBackwards = i, m.rendering = null, m.renderingStartTime = 0, m.last = u, m.tail = a, m.tailMode = h);
  }
  function Af(r, i, a) {
    var u = i.pendingProps, h = u.revealOrder, m = u.tail;
    if (Gt(r, i, u.children, a), u = dt.current, (u & 2) !== 0) u = u & 1 | 2, i.flags |= 128;
    else {
      if (r !== null && (r.flags & 128) !== 0) e: for (r = i.child; r !== null; ) {
        if (r.tag === 13) r.memoizedState !== null && Mf(r, a, i);
        else if (r.tag === 19) Mf(r, a, i);
        else if (r.child !== null) {
          r.child.return = r, r = r.child;
          continue;
        }
        if (r === i) break e;
        for (; r.sibling === null; ) {
          if (r.return === null || r.return === i) break e;
          r = r.return;
        }
        r.sibling.return = r.return, r = r.sibling;
      }
      u &= 1;
    }
    if (nt(dt, u), (i.mode & 1) === 0) i.memoizedState = null;
    else switch (h) {
      case "forwards":
        for (a = i.child, h = null; a !== null; ) r = a.alternate, r !== null && $o(r) === null && (h = a), a = a.sibling;
        a = h, a === null ? (h = i.child, i.child = null) : (h = a.sibling, a.sibling = null), Lu(i, !1, h, a, m);
        break;
      case "backwards":
        for (a = null, h = i.child, i.child = null; h !== null; ) {
          if (r = h.alternate, r !== null && $o(r) === null) {
            i.child = h;
            break;
          }
          r = h.sibling, h.sibling = a, a = h, h = r;
        }
        Lu(i, !0, a, null, m);
        break;
      case "together":
        Lu(i, !1, null, null, void 0);
        break;
      default:
        i.memoizedState = null;
    }
    return i.child;
  }
  function Qo(r, i) {
    (i.mode & 1) === 0 && r !== null && (r.alternate = null, i.alternate = null, i.flags |= 2);
  }
  function zn(r, i, a) {
    if (r !== null && (i.dependencies = r.dependencies), Bi |= i.lanes, (a & i.childLanes) === 0) return null;
    if (r !== null && i.child !== r.child) throw Error(n(153));
    if (i.child !== null) {
      for (r = i.child, a = ai(r, r.pendingProps), i.child = a, a.return = i; r.sibling !== null; ) r = r.sibling, a = a.sibling = ai(r, r.pendingProps), a.return = i;
      a.sibling = null;
    }
    return i.child;
  }
  function s7(r, i, a) {
    switch (i.tag) {
      case 3:
        Cf(i), gs();
        break;
      case 5:
        qh(i);
        break;
      case 1:
        ir(i.type) && jo(i);
        break;
      case 4:
        pu(i, i.stateNode.containerInfo);
        break;
      case 10:
        var u = i.type._context, h = i.memoizedProps.value;
        nt(Fo, u._currentValue), u._currentValue = h;
        break;
      case 13:
        if (u = i.memoizedState, u !== null)
          return u.dehydrated !== null ? (nt(dt, dt.current & 1), i.flags |= 128, null) : (a & i.child.childLanes) !== 0 ? Tf(r, i, a) : (nt(dt, dt.current & 1), r = zn(r, i, a), r !== null ? r.sibling : null);
        nt(dt, dt.current & 1);
        break;
      case 19:
        if (u = (a & i.childLanes) !== 0, (r.flags & 128) !== 0) {
          if (u) return Af(r, i, a);
          i.flags |= 128;
        }
        if (h = i.memoizedState, h !== null && (h.rendering = null, h.tail = null, h.lastEffect = null), nt(dt, dt.current), u) break;
        return null;
      case 22:
      case 23:
        return i.lanes = 0, bf(r, i, a);
    }
    return zn(r, i, a);
  }
  var Ef, Iu, Df, Pf;
  Ef = function(r, i) {
    for (var a = i.child; a !== null; ) {
      if (a.tag === 5 || a.tag === 6) r.appendChild(a.stateNode);
      else if (a.tag !== 4 && a.child !== null) {
        a.child.return = a, a = a.child;
        continue;
      }
      if (a === i) break;
      for (; a.sibling === null; ) {
        if (a.return === null || a.return === i) return;
        a = a.return;
      }
      a.sibling.return = a.return, a = a.sibling;
    }
  }, Iu = function() {
  }, Df = function(r, i, a, u) {
    var h = r.memoizedProps;
    if (h !== u) {
      r = i.stateNode, Li(Jr.current);
      var m = null;
      switch (a) {
        case "input":
          h = Sr(r, h), u = Sr(r, u), m = [];
          break;
        case "select":
          h = oe({}, h, { value: void 0 }), u = oe({}, u, { value: void 0 }), m = [];
          break;
        case "textarea":
          h = wi(r, h), u = wi(r, u), m = [];
          break;
        default:
          typeof h.onClick != "function" && typeof u.onClick == "function" && (r.onclick = Do);
      }
      Ws(a, u);
      var k;
      a = null;
      for ($ in h) if (!u.hasOwnProperty($) && h.hasOwnProperty($) && h[$] != null) if ($ === "style") {
        var T = h[$];
        for (k in T) T.hasOwnProperty(k) && (a || (a = {}), a[k] = "");
      } else $ !== "dangerouslySetInnerHTML" && $ !== "children" && $ !== "suppressContentEditableWarning" && $ !== "suppressHydrationWarning" && $ !== "autoFocus" && (o.hasOwnProperty($) ? m || (m = []) : (m = m || []).push($, null));
      for ($ in u) {
        var N = u[$];
        if (T = h?.[$], u.hasOwnProperty($) && N !== T && (N != null || T != null)) if ($ === "style") if (T) {
          for (k in T) !T.hasOwnProperty(k) || N && N.hasOwnProperty(k) || (a || (a = {}), a[k] = "");
          for (k in N) N.hasOwnProperty(k) && T[k] !== N[k] && (a || (a = {}), a[k] = N[k]);
        } else a || (m || (m = []), m.push(
          $,
          a
        )), a = N;
        else $ === "dangerouslySetInnerHTML" ? (N = N ? N.__html : void 0, T = T ? T.__html : void 0, N != null && T !== N && (m = m || []).push($, N)) : $ === "children" ? typeof N != "string" && typeof N != "number" || (m = m || []).push($, "" + N) : $ !== "suppressContentEditableWarning" && $ !== "suppressHydrationWarning" && (o.hasOwnProperty($) ? (N != null && $ === "onScroll" && it("scroll", r), m || T === N || (m = [])) : (m = m || []).push($, N));
      }
      a && (m = m || []).push("style", a);
      var $ = m;
      (i.updateQueue = $) && (i.flags |= 4);
    }
  }, Pf = function(r, i, a, u) {
    a !== u && (i.flags |= 4);
  };
  function Aa(r, i) {
    if (!lt) switch (r.tailMode) {
      case "hidden":
        i = r.tail;
        for (var a = null; i !== null; ) i.alternate !== null && (a = i), i = i.sibling;
        a === null ? r.tail = null : a.sibling = null;
        break;
      case "collapsed":
        a = r.tail;
        for (var u = null; a !== null; ) a.alternate !== null && (u = a), a = a.sibling;
        u === null ? i || r.tail === null ? r.tail = null : r.tail.sibling = null : u.sibling = null;
    }
  }
  function Ht(r) {
    var i = r.alternate !== null && r.alternate.child === r.child, a = 0, u = 0;
    if (i) for (var h = r.child; h !== null; ) a |= h.lanes | h.childLanes, u |= h.subtreeFlags & 14680064, u |= h.flags & 14680064, h.return = r, h = h.sibling;
    else for (h = r.child; h !== null; ) a |= h.lanes | h.childLanes, u |= h.subtreeFlags, u |= h.flags, h.return = r, h = h.sibling;
    return r.subtreeFlags |= u, r.childLanes = a, i;
  }
  function a7(r, i, a) {
    var u = i.pendingProps;
    switch (iu(i), i.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ht(i), null;
      case 1:
        return ir(i.type) && No(), Ht(i), null;
      case 3:
        return u = i.stateNode, ws(), st(nr), st(Vt), vu(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (r === null || r.child === null) && (Bo(i) ? i.flags |= 4 : r === null || r.memoizedState.isDehydrated && (i.flags & 256) === 0 || (i.flags |= 1024, qr !== null && (Gu(qr), qr = null))), Iu(r, i), Ht(i), null;
      case 5:
        mu(i);
        var h = Li(Sa.current);
        if (a = i.type, r !== null && i.stateNode != null) Df(r, i, a, u, h), r.ref !== i.ref && (i.flags |= 512, i.flags |= 2097152);
        else {
          if (!u) {
            if (i.stateNode === null) throw Error(n(166));
            return Ht(i), null;
          }
          if (r = Li(Jr.current), Bo(i)) {
            u = i.stateNode, a = i.type;
            var m = i.memoizedProps;
            switch (u[Zr] = i, u[ya] = m, r = (i.mode & 1) !== 0, a) {
              case "dialog":
                it("cancel", u), it("close", u);
                break;
              case "iframe":
              case "object":
              case "embed":
                it("load", u);
                break;
              case "video":
              case "audio":
                for (h = 0; h < ma.length; h++) it(ma[h], u);
                break;
              case "source":
                it("error", u);
                break;
              case "img":
              case "image":
              case "link":
                it(
                  "error",
                  u
                ), it("load", u);
                break;
              case "details":
                it("toggle", u);
                break;
              case "input":
                Bn(u, m), it("invalid", u);
                break;
              case "select":
                u._wrapperState = { wasMultiple: !!m.multiple }, it("invalid", u);
                break;
              case "textarea":
                Xr(u, m), it("invalid", u);
            }
            Ws(a, m), h = null;
            for (var k in m) if (m.hasOwnProperty(k)) {
              var T = m[k];
              k === "children" ? typeof T == "string" ? u.textContent !== T && (m.suppressHydrationWarning !== !0 && Eo(u.textContent, T, r), h = ["children", T]) : typeof T == "number" && u.textContent !== "" + T && (m.suppressHydrationWarning !== !0 && Eo(
                u.textContent,
                T,
                r
              ), h = ["children", "" + T]) : o.hasOwnProperty(k) && T != null && k === "onScroll" && it("scroll", u);
            }
            switch (a) {
              case "input":
                hr(u), Kr(u, m, !0);
                break;
              case "textarea":
                hr(u), hn(u);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof m.onClick == "function" && (u.onclick = Do);
            }
            u = h, i.updateQueue = u, u !== null && (i.flags |= 4);
          } else {
            k = h.nodeType === 9 ? h : h.ownerDocument, r === "http://www.w3.org/1999/xhtml" && (r = ki(a)), r === "http://www.w3.org/1999/xhtml" ? a === "script" ? (r = k.createElement("div"), r.innerHTML = "<script><\/script>", r = r.removeChild(r.firstChild)) : typeof u.is == "string" ? r = k.createElement(a, { is: u.is }) : (r = k.createElement(a), a === "select" && (k = r, u.multiple ? k.multiple = !0 : u.size && (k.size = u.size))) : r = k.createElementNS(r, a), r[Zr] = i, r[ya] = u, Ef(r, i, !1, !1), i.stateNode = r;
            e: {
              switch (k = Gs(a, u), a) {
                case "dialog":
                  it("cancel", r), it("close", r), h = u;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  it("load", r), h = u;
                  break;
                case "video":
                case "audio":
                  for (h = 0; h < ma.length; h++) it(ma[h], r);
                  h = u;
                  break;
                case "source":
                  it("error", r), h = u;
                  break;
                case "img":
                case "image":
                case "link":
                  it(
                    "error",
                    r
                  ), it("load", r), h = u;
                  break;
                case "details":
                  it("toggle", r), h = u;
                  break;
                case "input":
                  Bn(r, u), h = Sr(r, u), it("invalid", r);
                  break;
                case "option":
                  h = u;
                  break;
                case "select":
                  r._wrapperState = { wasMultiple: !!u.multiple }, h = oe({}, u, { value: void 0 }), it("invalid", r);
                  break;
                case "textarea":
                  Xr(r, u), h = wi(r, u), it("invalid", r);
                  break;
                default:
                  h = u;
              }
              Ws(a, h), T = h;
              for (m in T) if (T.hasOwnProperty(m)) {
                var N = T[m];
                m === "style" ? vt(r, N) : m === "dangerouslySetInnerHTML" ? (N = N ? N.__html : void 0, N != null && Or(r, N)) : m === "children" ? typeof N == "string" ? (a !== "textarea" || N !== "") && Fn(r, N) : typeof N == "number" && Fn(r, "" + N) : m !== "suppressContentEditableWarning" && m !== "suppressHydrationWarning" && m !== "autoFocus" && (o.hasOwnProperty(m) ? N != null && m === "onScroll" && it("scroll", r) : N != null && U(r, m, N, k));
              }
              switch (a) {
                case "input":
                  hr(r), Kr(r, u, !1);
                  break;
                case "textarea":
                  hr(r), hn(r);
                  break;
                case "option":
                  u.value != null && r.setAttribute("value", "" + Me(u.value));
                  break;
                case "select":
                  r.multiple = !!u.multiple, m = u.value, m != null ? Cr(r, !!u.multiple, m, !1) : u.defaultValue != null && Cr(
                    r,
                    !!u.multiple,
                    u.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof h.onClick == "function" && (r.onclick = Do);
              }
              switch (a) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  u = !!u.autoFocus;
                  break e;
                case "img":
                  u = !0;
                  break e;
                default:
                  u = !1;
              }
            }
            u && (i.flags |= 4);
          }
          i.ref !== null && (i.flags |= 512, i.flags |= 2097152);
        }
        return Ht(i), null;
      case 6:
        if (r && i.stateNode != null) Pf(r, i, r.memoizedProps, u);
        else {
          if (typeof u != "string" && i.stateNode === null) throw Error(n(166));
          if (a = Li(Sa.current), Li(Jr.current), Bo(i)) {
            if (u = i.stateNode, a = i.memoizedProps, u[Zr] = i, (m = u.nodeValue !== a) && (r = pr, r !== null)) switch (r.tag) {
              case 3:
                Eo(u.nodeValue, a, (r.mode & 1) !== 0);
                break;
              case 5:
                r.memoizedProps.suppressHydrationWarning !== !0 && Eo(u.nodeValue, a, (r.mode & 1) !== 0);
            }
            m && (i.flags |= 4);
          } else u = (a.nodeType === 9 ? a : a.ownerDocument).createTextNode(u), u[Zr] = i, i.stateNode = u;
        }
        return Ht(i), null;
      case 13:
        if (st(dt), u = i.memoizedState, r === null || r.memoizedState !== null && r.memoizedState.dehydrated !== null) {
          if (lt && mr !== null && (i.mode & 1) !== 0 && (i.flags & 128) === 0) jh(), gs(), i.flags |= 98560, m = !1;
          else if (m = Bo(i), u !== null && u.dehydrated !== null) {
            if (r === null) {
              if (!m) throw Error(n(318));
              if (m = i.memoizedState, m = m !== null ? m.dehydrated : null, !m) throw Error(n(317));
              m[Zr] = i;
            } else gs(), (i.flags & 128) === 0 && (i.memoizedState = null), i.flags |= 4;
            Ht(i), m = !1;
          } else qr !== null && (Gu(qr), qr = null), m = !0;
          if (!m) return i.flags & 65536 ? i : null;
        }
        return (i.flags & 128) !== 0 ? (i.lanes = a, i) : (u = u !== null, u !== (r !== null && r.memoizedState !== null) && u && (i.child.flags |= 8192, (i.mode & 1) !== 0 && (r === null || (dt.current & 1) !== 0 ? zt === 0 && (zt = 3) : Xu())), i.updateQueue !== null && (i.flags |= 4), Ht(i), null);
      case 4:
        return ws(), Iu(r, i), r === null && ga(i.stateNode.containerInfo), Ht(i), null;
      case 10:
        return cu(i.type._context), Ht(i), null;
      case 17:
        return ir(i.type) && No(), Ht(i), null;
      case 19:
        if (st(dt), m = i.memoizedState, m === null) return Ht(i), null;
        if (u = (i.flags & 128) !== 0, k = m.rendering, k === null) if (u) Aa(m, !1);
        else {
          if (zt !== 0 || r !== null && (r.flags & 128) !== 0) for (r = i.child; r !== null; ) {
            if (k = $o(r), k !== null) {
              for (i.flags |= 128, Aa(m, !1), u = k.updateQueue, u !== null && (i.updateQueue = u, i.flags |= 4), i.subtreeFlags = 0, u = a, a = i.child; a !== null; ) m = a, r = u, m.flags &= 14680066, k = m.alternate, k === null ? (m.childLanes = 0, m.lanes = r, m.child = null, m.subtreeFlags = 0, m.memoizedProps = null, m.memoizedState = null, m.updateQueue = null, m.dependencies = null, m.stateNode = null) : (m.childLanes = k.childLanes, m.lanes = k.lanes, m.child = k.child, m.subtreeFlags = 0, m.deletions = null, m.memoizedProps = k.memoizedProps, m.memoizedState = k.memoizedState, m.updateQueue = k.updateQueue, m.type = k.type, r = k.dependencies, m.dependencies = r === null ? null : { lanes: r.lanes, firstContext: r.firstContext }), a = a.sibling;
              return nt(dt, dt.current & 1 | 2), i.child;
            }
            r = r.sibling;
          }
          m.tail !== null && De() > Cs && (i.flags |= 128, u = !0, Aa(m, !1), i.lanes = 4194304);
        }
        else {
          if (!u) if (r = $o(k), r !== null) {
            if (i.flags |= 128, u = !0, a = r.updateQueue, a !== null && (i.updateQueue = a, i.flags |= 4), Aa(m, !0), m.tail === null && m.tailMode === "hidden" && !k.alternate && !lt) return Ht(i), null;
          } else 2 * De() - m.renderingStartTime > Cs && a !== 1073741824 && (i.flags |= 128, u = !0, Aa(m, !1), i.lanes = 4194304);
          m.isBackwards ? (k.sibling = i.child, i.child = k) : (a = m.last, a !== null ? a.sibling = k : i.child = k, m.last = k);
        }
        return m.tail !== null ? (i = m.tail, m.rendering = i, m.tail = i.sibling, m.renderingStartTime = De(), i.sibling = null, a = dt.current, nt(dt, u ? a & 1 | 2 : a & 1), i) : (Ht(i), null);
      case 22:
      case 23:
        return Ku(), u = i.memoizedState !== null, r !== null && r.memoizedState !== null !== u && (i.flags |= 8192), u && (i.mode & 1) !== 0 ? (gr & 1073741824) !== 0 && (Ht(i), i.subtreeFlags & 6 && (i.flags |= 8192)) : Ht(i), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(n(156, i.tag));
  }
  function o7(r, i) {
    switch (iu(i), i.tag) {
      case 1:
        return ir(i.type) && No(), r = i.flags, r & 65536 ? (i.flags = r & -65537 | 128, i) : null;
      case 3:
        return ws(), st(nr), st(Vt), vu(), r = i.flags, (r & 65536) !== 0 && (r & 128) === 0 ? (i.flags = r & -65537 | 128, i) : null;
      case 5:
        return mu(i), null;
      case 13:
        if (st(dt), r = i.memoizedState, r !== null && r.dehydrated !== null) {
          if (i.alternate === null) throw Error(n(340));
          gs();
        }
        return r = i.flags, r & 65536 ? (i.flags = r & -65537 | 128, i) : null;
      case 19:
        return st(dt), null;
      case 4:
        return ws(), null;
      case 10:
        return cu(i.type._context), null;
      case 22:
      case 23:
        return Ku(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Zo = !1, $t = !1, l7 = typeof WeakSet == "function" ? WeakSet : Set, he = null;
  function ks(r, i) {
    var a = r.ref;
    if (a !== null) if (typeof a == "function") try {
      a(null);
    } catch (u) {
      mt(r, i, u);
    }
    else a.current = null;
  }
  function Bu(r, i, a) {
    try {
      a();
    } catch (u) {
      mt(r, i, u);
    }
  }
  var Nf = !1;
  function u7(r, i) {
    if (Kl = yo, r = uh(), ql(r)) {
      if ("selectionStart" in r) var a = { start: r.selectionStart, end: r.selectionEnd };
      else e: {
        a = (a = r.ownerDocument) && a.defaultView || window;
        var u = a.getSelection && a.getSelection();
        if (u && u.rangeCount !== 0) {
          a = u.anchorNode;
          var h = u.anchorOffset, m = u.focusNode;
          u = u.focusOffset;
          try {
            a.nodeType, m.nodeType;
          } catch {
            a = null;
            break e;
          }
          var k = 0, T = -1, N = -1, $ = 0, X = 0, J = r, K = null;
          t: for (; ; ) {
            for (var ce; J !== a || h !== 0 && J.nodeType !== 3 || (T = k + h), J !== m || u !== 0 && J.nodeType !== 3 || (N = k + u), J.nodeType === 3 && (k += J.nodeValue.length), (ce = J.firstChild) !== null; )
              K = J, J = ce;
            for (; ; ) {
              if (J === r) break t;
              if (K === a && ++$ === h && (T = k), K === m && ++X === u && (N = k), (ce = J.nextSibling) !== null) break;
              J = K, K = J.parentNode;
            }
            J = ce;
          }
          a = T === -1 || N === -1 ? null : { start: T, end: N };
        } else a = null;
      }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Xl = { focusedElem: r, selectionRange: a }, yo = !1, he = i; he !== null; ) if (i = he, r = i.child, (i.subtreeFlags & 1028) !== 0 && r !== null) r.return = i, he = r;
    else for (; he !== null; ) {
      i = he;
      try {
        var fe = i.alternate;
        if ((i.flags & 1024) !== 0) switch (i.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (fe !== null) {
              var ve = fe.memoizedProps, yt = fe.memoizedState, B = i.stateNode, R = B.getSnapshotBeforeUpdate(i.elementType === i.type ? ve : Hr(i.type, ve), yt);
              B.__reactInternalSnapshotBeforeUpdate = R;
            }
            break;
          case 3:
            var F = i.stateNode.containerInfo;
            F.nodeType === 1 ? F.textContent = "" : F.nodeType === 9 && F.documentElement && F.removeChild(F.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(n(163));
        }
      } catch (ie) {
        mt(i, i.return, ie);
      }
      if (r = i.sibling, r !== null) {
        r.return = i.return, he = r;
        break;
      }
      he = i.return;
    }
    return fe = Nf, Nf = !1, fe;
  }
  function Ea(r, i, a) {
    var u = i.updateQueue;
    if (u = u !== null ? u.lastEffect : null, u !== null) {
      var h = u = u.next;
      do {
        if ((h.tag & r) === r) {
          var m = h.destroy;
          h.destroy = void 0, m !== void 0 && Bu(i, a, m);
        }
        h = h.next;
      } while (h !== u);
    }
  }
  function Jo(r, i) {
    if (i = i.updateQueue, i = i !== null ? i.lastEffect : null, i !== null) {
      var a = i = i.next;
      do {
        if ((a.tag & r) === r) {
          var u = a.create;
          a.destroy = u();
        }
        a = a.next;
      } while (a !== i);
    }
  }
  function Ou(r) {
    var i = r.ref;
    if (i !== null) {
      var a = r.stateNode;
      switch (r.tag) {
        case 5:
          r = a;
          break;
        default:
          r = a;
      }
      typeof i == "function" ? i(r) : i.current = r;
    }
  }
  function jf(r) {
    var i = r.alternate;
    i !== null && (r.alternate = null, jf(i)), r.child = null, r.deletions = null, r.sibling = null, r.tag === 5 && (i = r.stateNode, i !== null && (delete i[Zr], delete i[ya], delete i[eu], delete i[U6], delete i[W6])), r.stateNode = null, r.return = null, r.dependencies = null, r.memoizedProps = null, r.memoizedState = null, r.pendingProps = null, r.stateNode = null, r.updateQueue = null;
  }
  function Rf(r) {
    return r.tag === 5 || r.tag === 3 || r.tag === 4;
  }
  function Lf(r) {
    e: for (; ; ) {
      for (; r.sibling === null; ) {
        if (r.return === null || Rf(r.return)) return null;
        r = r.return;
      }
      for (r.sibling.return = r.return, r = r.sibling; r.tag !== 5 && r.tag !== 6 && r.tag !== 18; ) {
        if (r.flags & 2 || r.child === null || r.tag === 4) continue e;
        r.child.return = r, r = r.child;
      }
      if (!(r.flags & 2)) return r.stateNode;
    }
  }
  function Fu(r, i, a) {
    var u = r.tag;
    if (u === 5 || u === 6) r = r.stateNode, i ? a.nodeType === 8 ? a.parentNode.insertBefore(r, i) : a.insertBefore(r, i) : (a.nodeType === 8 ? (i = a.parentNode, i.insertBefore(r, a)) : (i = a, i.appendChild(r)), a = a._reactRootContainer, a != null || i.onclick !== null || (i.onclick = Do));
    else if (u !== 4 && (r = r.child, r !== null)) for (Fu(r, i, a), r = r.sibling; r !== null; ) Fu(r, i, a), r = r.sibling;
  }
  function Vu(r, i, a) {
    var u = r.tag;
    if (u === 5 || u === 6) r = r.stateNode, i ? a.insertBefore(r, i) : a.appendChild(r);
    else if (u !== 4 && (r = r.child, r !== null)) for (Vu(r, i, a), r = r.sibling; r !== null; ) Vu(r, i, a), r = r.sibling;
  }
  var Lt = null, $r = !1;
  function ti(r, i, a) {
    for (a = a.child; a !== null; ) If(r, i, a), a = a.sibling;
  }
  function If(r, i, a) {
    if (Ke && typeof Ke.onCommitFiberUnmount == "function") try {
      Ke.onCommitFiberUnmount(ot, a);
    } catch {
    }
    switch (a.tag) {
      case 5:
        $t || ks(a, i);
      case 6:
        var u = Lt, h = $r;
        Lt = null, ti(r, i, a), Lt = u, $r = h, Lt !== null && ($r ? (r = Lt, a = a.stateNode, r.nodeType === 8 ? r.parentNode.removeChild(a) : r.removeChild(a)) : Lt.removeChild(a.stateNode));
        break;
      case 18:
        Lt !== null && ($r ? (r = Lt, a = a.stateNode, r.nodeType === 8 ? Jl(r.parentNode, a) : r.nodeType === 1 && Jl(r, a), oa(r)) : Jl(Lt, a.stateNode));
        break;
      case 4:
        u = Lt, h = $r, Lt = a.stateNode.containerInfo, $r = !0, ti(r, i, a), Lt = u, $r = h;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!$t && (u = a.updateQueue, u !== null && (u = u.lastEffect, u !== null))) {
          h = u = u.next;
          do {
            var m = h, k = m.destroy;
            m = m.tag, k !== void 0 && ((m & 2) !== 0 || (m & 4) !== 0) && Bu(a, i, k), h = h.next;
          } while (h !== u);
        }
        ti(r, i, a);
        break;
      case 1:
        if (!$t && (ks(a, i), u = a.stateNode, typeof u.componentWillUnmount == "function")) try {
          u.props = a.memoizedProps, u.state = a.memoizedState, u.componentWillUnmount();
        } catch (T) {
          mt(a, i, T);
        }
        ti(r, i, a);
        break;
      case 21:
        ti(r, i, a);
        break;
      case 22:
        a.mode & 1 ? ($t = (u = $t) || a.memoizedState !== null, ti(r, i, a), $t = u) : ti(r, i, a);
        break;
      default:
        ti(r, i, a);
    }
  }
  function Bf(r) {
    var i = r.updateQueue;
    if (i !== null) {
      r.updateQueue = null;
      var a = r.stateNode;
      a === null && (a = r.stateNode = new l7()), i.forEach(function(u) {
        var h = y7.bind(null, r, u);
        a.has(u) || (a.add(u), u.then(h, h));
      });
    }
  }
  function _r(r, i) {
    var a = i.deletions;
    if (a !== null) for (var u = 0; u < a.length; u++) {
      var h = a[u];
      try {
        var m = r, k = i, T = k;
        e: for (; T !== null; ) {
          switch (T.tag) {
            case 5:
              Lt = T.stateNode, $r = !1;
              break e;
            case 3:
              Lt = T.stateNode.containerInfo, $r = !0;
              break e;
            case 4:
              Lt = T.stateNode.containerInfo, $r = !0;
              break e;
          }
          T = T.return;
        }
        if (Lt === null) throw Error(n(160));
        If(m, k, h), Lt = null, $r = !1;
        var N = h.alternate;
        N !== null && (N.return = null), h.return = null;
      } catch ($) {
        mt(h, i, $);
      }
    }
    if (i.subtreeFlags & 12854) for (i = i.child; i !== null; ) Of(i, r), i = i.sibling;
  }
  function Of(r, i) {
    var a = r.alternate, u = r.flags;
    switch (r.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (_r(i, r), tn(r), u & 4) {
          try {
            Ea(3, r, r.return), Jo(3, r);
          } catch (ve) {
            mt(r, r.return, ve);
          }
          try {
            Ea(5, r, r.return);
          } catch (ve) {
            mt(r, r.return, ve);
          }
        }
        break;
      case 1:
        _r(i, r), tn(r), u & 512 && a !== null && ks(a, a.return);
        break;
      case 5:
        if (_r(i, r), tn(r), u & 512 && a !== null && ks(a, a.return), r.flags & 32) {
          var h = r.stateNode;
          try {
            Fn(h, "");
          } catch (ve) {
            mt(r, r.return, ve);
          }
        }
        if (u & 4 && (h = r.stateNode, h != null)) {
          var m = r.memoizedProps, k = a !== null ? a.memoizedProps : m, T = r.type, N = r.updateQueue;
          if (r.updateQueue = null, N !== null) try {
            T === "input" && m.type === "radio" && m.name != null && On(h, m), Gs(T, k);
            var $ = Gs(T, m);
            for (k = 0; k < N.length; k += 2) {
              var X = N[k], J = N[k + 1];
              X === "style" ? vt(h, J) : X === "dangerouslySetInnerHTML" ? Or(h, J) : X === "children" ? Fn(h, J) : U(h, X, J, $);
            }
            switch (T) {
              case "input":
                Ut(h, m);
                break;
              case "textarea":
                bi(h, m);
                break;
              case "select":
                var K = h._wrapperState.wasMultiple;
                h._wrapperState.wasMultiple = !!m.multiple;
                var ce = m.value;
                ce != null ? Cr(h, !!m.multiple, ce, !1) : K !== !!m.multiple && (m.defaultValue != null ? Cr(
                  h,
                  !!m.multiple,
                  m.defaultValue,
                  !0
                ) : Cr(h, !!m.multiple, m.multiple ? [] : "", !1));
            }
            h[ya] = m;
          } catch (ve) {
            mt(r, r.return, ve);
          }
        }
        break;
      case 6:
        if (_r(i, r), tn(r), u & 4) {
          if (r.stateNode === null) throw Error(n(162));
          h = r.stateNode, m = r.memoizedProps;
          try {
            h.nodeValue = m;
          } catch (ve) {
            mt(r, r.return, ve);
          }
        }
        break;
      case 3:
        if (_r(i, r), tn(r), u & 4 && a !== null && a.memoizedState.isDehydrated) try {
          oa(i.containerInfo);
        } catch (ve) {
          mt(r, r.return, ve);
        }
        break;
      case 4:
        _r(i, r), tn(r);
        break;
      case 13:
        _r(i, r), tn(r), h = r.child, h.flags & 8192 && (m = h.memoizedState !== null, h.stateNode.isHidden = m, !m || h.alternate !== null && h.alternate.memoizedState !== null || ($u = De())), u & 4 && Bf(r);
        break;
      case 22:
        if (X = a !== null && a.memoizedState !== null, r.mode & 1 ? ($t = ($ = $t) || X, _r(i, r), $t = $) : _r(i, r), tn(r), u & 8192) {
          if ($ = r.memoizedState !== null, (r.stateNode.isHidden = $) && !X && (r.mode & 1) !== 0) for (he = r, X = r.child; X !== null; ) {
            for (J = he = X; he !== null; ) {
              switch (K = he, ce = K.child, K.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Ea(4, K, K.return);
                  break;
                case 1:
                  ks(K, K.return);
                  var fe = K.stateNode;
                  if (typeof fe.componentWillUnmount == "function") {
                    u = K, a = K.return;
                    try {
                      i = u, fe.props = i.memoizedProps, fe.state = i.memoizedState, fe.componentWillUnmount();
                    } catch (ve) {
                      mt(u, a, ve);
                    }
                  }
                  break;
                case 5:
                  ks(K, K.return);
                  break;
                case 22:
                  if (K.memoizedState !== null) {
                    qf(J);
                    continue;
                  }
              }
              ce !== null ? (ce.return = K, he = ce) : qf(J);
            }
            X = X.sibling;
          }
          e: for (X = null, J = r; ; ) {
            if (J.tag === 5) {
              if (X === null) {
                X = J;
                try {
                  h = J.stateNode, $ ? (m = h.style, typeof m.setProperty == "function" ? m.setProperty("display", "none", "important") : m.display = "none") : (T = J.stateNode, N = J.memoizedProps.style, k = N != null && N.hasOwnProperty("display") ? N.display : null, T.style.display = Us("display", k));
                } catch (ve) {
                  mt(r, r.return, ve);
                }
              }
            } else if (J.tag === 6) {
              if (X === null) try {
                J.stateNode.nodeValue = $ ? "" : J.memoizedProps;
              } catch (ve) {
                mt(r, r.return, ve);
              }
            } else if ((J.tag !== 22 && J.tag !== 23 || J.memoizedState === null || J === r) && J.child !== null) {
              J.child.return = J, J = J.child;
              continue;
            }
            if (J === r) break e;
            for (; J.sibling === null; ) {
              if (J.return === null || J.return === r) break e;
              X === J && (X = null), J = J.return;
            }
            X === J && (X = null), J.sibling.return = J.return, J = J.sibling;
          }
        }
        break;
      case 19:
        _r(i, r), tn(r), u & 4 && Bf(r);
        break;
      case 21:
        break;
      default:
        _r(
          i,
          r
        ), tn(r);
    }
  }
  function tn(r) {
    var i = r.flags;
    if (i & 2) {
      try {
        e: {
          for (var a = r.return; a !== null; ) {
            if (Rf(a)) {
              var u = a;
              break e;
            }
            a = a.return;
          }
          throw Error(n(160));
        }
        switch (u.tag) {
          case 5:
            var h = u.stateNode;
            u.flags & 32 && (Fn(h, ""), u.flags &= -33);
            var m = Lf(r);
            Vu(r, m, h);
            break;
          case 3:
          case 4:
            var k = u.stateNode.containerInfo, T = Lf(r);
            Fu(r, T, k);
            break;
          default:
            throw Error(n(161));
        }
      } catch (N) {
        mt(r, r.return, N);
      }
      r.flags &= -3;
    }
    i & 4096 && (r.flags &= -4097);
  }
  function c7(r, i, a) {
    he = r, Ff(r);
  }
  function Ff(r, i, a) {
    for (var u = (r.mode & 1) !== 0; he !== null; ) {
      var h = he, m = h.child;
      if (h.tag === 22 && u) {
        var k = h.memoizedState !== null || Zo;
        if (!k) {
          var T = h.alternate, N = T !== null && T.memoizedState !== null || $t;
          T = Zo;
          var $ = $t;
          if (Zo = k, ($t = N) && !$) for (he = h; he !== null; ) k = he, N = k.child, k.tag === 22 && k.memoizedState !== null ? Hf(h) : N !== null ? (N.return = k, he = N) : Hf(h);
          for (; m !== null; ) he = m, Ff(m), m = m.sibling;
          he = h, Zo = T, $t = $;
        }
        Vf(r);
      } else (h.subtreeFlags & 8772) !== 0 && m !== null ? (m.return = h, he = m) : Vf(r);
    }
  }
  function Vf(r) {
    for (; he !== null; ) {
      var i = he;
      if ((i.flags & 8772) !== 0) {
        var a = i.alternate;
        try {
          if ((i.flags & 8772) !== 0) switch (i.tag) {
            case 0:
            case 11:
            case 15:
              $t || Jo(5, i);
              break;
            case 1:
              var u = i.stateNode;
              if (i.flags & 4 && !$t) if (a === null) u.componentDidMount();
              else {
                var h = i.elementType === i.type ? a.memoizedProps : Hr(i.type, a.memoizedProps);
                u.componentDidUpdate(h, a.memoizedState, u.__reactInternalSnapshotBeforeUpdate);
              }
              var m = i.updateQueue;
              m !== null && Vh(i, m, u);
              break;
            case 3:
              var k = i.updateQueue;
              if (k !== null) {
                if (a = null, i.child !== null) switch (i.child.tag) {
                  case 5:
                    a = i.child.stateNode;
                    break;
                  case 1:
                    a = i.child.stateNode;
                }
                Vh(i, k, a);
              }
              break;
            case 5:
              var T = i.stateNode;
              if (a === null && i.flags & 4) {
                a = T;
                var N = i.memoizedProps;
                switch (i.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    N.autoFocus && a.focus();
                    break;
                  case "img":
                    N.src && (a.src = N.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (i.memoizedState === null) {
                var $ = i.alternate;
                if ($ !== null) {
                  var X = $.memoizedState;
                  if (X !== null) {
                    var J = X.dehydrated;
                    J !== null && oa(J);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(n(163));
          }
          $t || i.flags & 512 && Ou(i);
        } catch (K) {
          mt(i, i.return, K);
        }
      }
      if (i === r) {
        he = null;
        break;
      }
      if (a = i.sibling, a !== null) {
        a.return = i.return, he = a;
        break;
      }
      he = i.return;
    }
  }
  function qf(r) {
    for (; he !== null; ) {
      var i = he;
      if (i === r) {
        he = null;
        break;
      }
      var a = i.sibling;
      if (a !== null) {
        a.return = i.return, he = a;
        break;
      }
      he = i.return;
    }
  }
  function Hf(r) {
    for (; he !== null; ) {
      var i = he;
      try {
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            var a = i.return;
            try {
              Jo(4, i);
            } catch (N) {
              mt(i, a, N);
            }
            break;
          case 1:
            var u = i.stateNode;
            if (typeof u.componentDidMount == "function") {
              var h = i.return;
              try {
                u.componentDidMount();
              } catch (N) {
                mt(i, h, N);
              }
            }
            var m = i.return;
            try {
              Ou(i);
            } catch (N) {
              mt(i, m, N);
            }
            break;
          case 5:
            var k = i.return;
            try {
              Ou(i);
            } catch (N) {
              mt(i, k, N);
            }
        }
      } catch (N) {
        mt(i, i.return, N);
      }
      if (i === r) {
        he = null;
        break;
      }
      var T = i.sibling;
      if (T !== null) {
        T.return = i.return, he = T;
        break;
      }
      he = i.return;
    }
  }
  var d7 = Math.ceil, e0 = _.ReactCurrentDispatcher, qu = _.ReactCurrentOwner, Pr = _.ReactCurrentBatchConfig, _e = 0, Nt = null, xt = null, It = 0, gr = 0, Ss = Xn(0), zt = 0, Da = null, Bi = 0, t0 = 0, Hu = 0, Pa = null, ar = null, $u = 0, Cs = 1 / 0, Tn = null, r0 = !1, _u = null, ri = null, n0 = !1, ni = null, i0 = 0, Na = 0, Uu = null, s0 = -1, a0 = 0;
  function Yt() {
    return (_e & 6) !== 0 ? De() : s0 !== -1 ? s0 : s0 = De();
  }
  function ii(r) {
    return (r.mode & 1) === 0 ? 1 : (_e & 2) !== 0 && It !== 0 ? It & -It : Y6.transition !== null ? (a0 === 0 && (a0 = Ei()), a0) : (r = Qe, r !== 0 || (r = window.event, r = r === void 0 ? 16 : $1(r.type)), r);
  }
  function Ur(r, i, a, u) {
    if (50 < Na) throw Na = 0, Uu = null, Error(n(185));
    ra(r, a, u), ((_e & 2) === 0 || r !== Nt) && (r === Nt && ((_e & 2) === 0 && (t0 |= a), zt === 4 && si(r, It)), or(r, u), a === 1 && _e === 0 && (i.mode & 1) === 0 && (Cs = De() + 500, Ro && Zn()));
  }
  function or(r, i) {
    var a = r.callbackNode;
    zl(r, i);
    var u = vn(r, r === Nt ? It : 0);
    if (u === 0) a !== null && ge(a), r.callbackNode = null, r.callbackPriority = 0;
    else if (i = u & -u, r.callbackPriority !== i) {
      if (a != null && ge(a), i === 1) r.tag === 0 ? G6(_f.bind(null, r)) : Ah(_f.bind(null, r)), $6(function() {
        (_e & 6) === 0 && Zn();
      }), a = null;
      else {
        switch (L1(u)) {
          case 1:
            a = Ve;
            break;
          case 4:
            a = Qr;
            break;
          case 16:
            a = tr;
            break;
          case 536870912:
            a = rt;
            break;
          default:
            a = tr;
        }
        a = Zf(a, $f.bind(null, r));
      }
      r.callbackPriority = i, r.callbackNode = a;
    }
  }
  function $f(r, i) {
    if (s0 = -1, a0 = 0, (_e & 6) !== 0) throw Error(n(327));
    var a = r.callbackNode;
    if (zs() && r.callbackNode !== a) return null;
    var u = vn(r, r === Nt ? It : 0);
    if (u === 0) return null;
    if ((u & 30) !== 0 || (u & r.expiredLanes) !== 0 || i) i = o0(r, u);
    else {
      i = u;
      var h = _e;
      _e |= 2;
      var m = Wf();
      (Nt !== r || It !== i) && (Tn = null, Cs = De() + 500, Fi(r, i));
      do
        try {
          p7();
          break;
        } catch (T) {
          Uf(r, T);
        }
      while (!0);
      uu(), e0.current = m, _e = h, xt !== null ? i = 0 : (Nt = null, It = 0, i = zt);
    }
    if (i !== 0) {
      if (i === 2 && (h = ns(r), h !== 0 && (u = h, i = Wu(r, h))), i === 1) throw a = Da, Fi(r, 0), si(r, u), or(r, De()), a;
      if (i === 6) si(r, u);
      else {
        if (h = r.current.alternate, (u & 30) === 0 && !h7(h) && (i = o0(r, u), i === 2 && (m = ns(r), m !== 0 && (u = m, i = Wu(r, m))), i === 1)) throw a = Da, Fi(r, 0), si(r, u), or(r, De()), a;
        switch (r.finishedWork = h, r.finishedLanes = u, i) {
          case 0:
          case 1:
            throw Error(n(345));
          case 2:
            Vi(r, ar, Tn);
            break;
          case 3:
            if (si(r, u), (u & 130023424) === u && (i = $u + 500 - De(), 10 < i)) {
              if (vn(r, 0) !== 0) break;
              if (h = r.suspendedLanes, (h & u) !== u) {
                Yt(), r.pingedLanes |= r.suspendedLanes & h;
                break;
              }
              r.timeoutHandle = Zl(Vi.bind(null, r, ar, Tn), i);
              break;
            }
            Vi(r, ar, Tn);
            break;
          case 4:
            if (si(r, u), (u & 4194240) === u) break;
            for (i = r.eventTimes, h = -1; 0 < u; ) {
              var k = 31 - St(u);
              m = 1 << k, k = i[k], k > h && (h = k), u &= ~m;
            }
            if (u = h, u = De() - u, u = (120 > u ? 120 : 480 > u ? 480 : 1080 > u ? 1080 : 1920 > u ? 1920 : 3e3 > u ? 3e3 : 4320 > u ? 4320 : 1960 * d7(u / 1960)) - u, 10 < u) {
              r.timeoutHandle = Zl(Vi.bind(null, r, ar, Tn), u);
              break;
            }
            Vi(r, ar, Tn);
            break;
          case 5:
            Vi(r, ar, Tn);
            break;
          default:
            throw Error(n(329));
        }
      }
    }
    return or(r, De()), r.callbackNode === a ? $f.bind(null, r) : null;
  }
  function Wu(r, i) {
    var a = Pa;
    return r.current.memoizedState.isDehydrated && (Fi(r, i).flags |= 256), r = o0(r, i), r !== 2 && (i = ar, ar = a, i !== null && Gu(i)), r;
  }
  function Gu(r) {
    ar === null ? ar = r : ar.push.apply(ar, r);
  }
  function h7(r) {
    for (var i = r; ; ) {
      if (i.flags & 16384) {
        var a = i.updateQueue;
        if (a !== null && (a = a.stores, a !== null)) for (var u = 0; u < a.length; u++) {
          var h = a[u], m = h.getSnapshot;
          h = h.value;
          try {
            if (!Vr(m(), h)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (a = i.child, i.subtreeFlags & 16384 && a !== null) a.return = i, i = a;
      else {
        if (i === r) break;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === r) return !0;
          i = i.return;
        }
        i.sibling.return = i.return, i = i.sibling;
      }
    }
    return !0;
  }
  function si(r, i) {
    for (i &= ~Hu, i &= ~t0, r.suspendedLanes |= i, r.pingedLanes &= ~i, r = r.expirationTimes; 0 < i; ) {
      var a = 31 - St(i), u = 1 << a;
      r[a] = -1, i &= ~u;
    }
  }
  function _f(r) {
    if ((_e & 6) !== 0) throw Error(n(327));
    zs();
    var i = vn(r, 0);
    if ((i & 1) === 0) return or(r, De()), null;
    var a = o0(r, i);
    if (r.tag !== 0 && a === 2) {
      var u = ns(r);
      u !== 0 && (i = u, a = Wu(r, u));
    }
    if (a === 1) throw a = Da, Fi(r, 0), si(r, i), or(r, De()), a;
    if (a === 6) throw Error(n(345));
    return r.finishedWork = r.current.alternate, r.finishedLanes = i, Vi(r, ar, Tn), or(r, De()), null;
  }
  function Yu(r, i) {
    var a = _e;
    _e |= 1;
    try {
      return r(i);
    } finally {
      _e = a, _e === 0 && (Cs = De() + 500, Ro && Zn());
    }
  }
  function Oi(r) {
    ni !== null && ni.tag === 0 && (_e & 6) === 0 && zs();
    var i = _e;
    _e |= 1;
    var a = Pr.transition, u = Qe;
    try {
      if (Pr.transition = null, Qe = 1, r) return r();
    } finally {
      Qe = u, Pr.transition = a, _e = i, (_e & 6) === 0 && Zn();
    }
  }
  function Ku() {
    gr = Ss.current, st(Ss);
  }
  function Fi(r, i) {
    r.finishedWork = null, r.finishedLanes = 0;
    var a = r.timeoutHandle;
    if (a !== -1 && (r.timeoutHandle = -1, H6(a)), xt !== null) for (a = xt.return; a !== null; ) {
      var u = a;
      switch (iu(u), u.tag) {
        case 1:
          u = u.type.childContextTypes, u != null && No();
          break;
        case 3:
          ws(), st(nr), st(Vt), vu();
          break;
        case 5:
          mu(u);
          break;
        case 4:
          ws();
          break;
        case 13:
          st(dt);
          break;
        case 19:
          st(dt);
          break;
        case 10:
          cu(u.type._context);
          break;
        case 22:
        case 23:
          Ku();
      }
      a = a.return;
    }
    if (Nt = r, xt = r = ai(r.current, null), It = gr = i, zt = 0, Da = null, Hu = t0 = Bi = 0, ar = Pa = null, Ri !== null) {
      for (i = 0; i < Ri.length; i++) if (a = Ri[i], u = a.interleaved, u !== null) {
        a.interleaved = null;
        var h = u.next, m = a.pending;
        if (m !== null) {
          var k = m.next;
          m.next = h, u.next = k;
        }
        a.pending = u;
      }
      Ri = null;
    }
    return r;
  }
  function Uf(r, i) {
    do {
      var a = xt;
      try {
        if (uu(), _o.current = Yo, Uo) {
          for (var u = ht.memoizedState; u !== null; ) {
            var h = u.queue;
            h !== null && (h.pending = null), u = u.next;
          }
          Uo = !1;
        }
        if (Ii = 0, Pt = Ct = ht = null, Ca = !1, za = 0, qu.current = null, a === null || a.return === null) {
          zt = 1, Da = i, xt = null;
          break;
        }
        e: {
          var m = r, k = a.return, T = a, N = i;
          if (i = It, T.flags |= 32768, N !== null && typeof N == "object" && typeof N.then == "function") {
            var $ = N, X = T, J = X.tag;
            if ((X.mode & 1) === 0 && (J === 0 || J === 11 || J === 15)) {
              var K = X.alternate;
              K ? (X.updateQueue = K.updateQueue, X.memoizedState = K.memoizedState, X.lanes = K.lanes) : (X.updateQueue = null, X.memoizedState = null);
            }
            var ce = gf(k);
            if (ce !== null) {
              ce.flags &= -257, vf(ce, k, T, m, i), ce.mode & 1 && mf(m, $, i), i = ce, N = $;
              var fe = i.updateQueue;
              if (fe === null) {
                var ve = /* @__PURE__ */ new Set();
                ve.add(N), i.updateQueue = ve;
              } else fe.add(N);
              break e;
            } else {
              if ((i & 1) === 0) {
                mf(m, $, i), Xu();
                break e;
              }
              N = Error(n(426));
            }
          } else if (lt && T.mode & 1) {
            var yt = gf(k);
            if (yt !== null) {
              (yt.flags & 65536) === 0 && (yt.flags |= 256), vf(yt, k, T, m, i), ou(bs(N, T));
              break e;
            }
          }
          m = N = bs(N, T), zt !== 4 && (zt = 2), Pa === null ? Pa = [m] : Pa.push(m), m = k;
          do {
            switch (m.tag) {
              case 3:
                m.flags |= 65536, i &= -i, m.lanes |= i;
                var B = ff(m, N, i);
                Fh(m, B);
                break e;
              case 1:
                T = N;
                var R = m.type, F = m.stateNode;
                if ((m.flags & 128) === 0 && (typeof R.getDerivedStateFromError == "function" || F !== null && typeof F.componentDidCatch == "function" && (ri === null || !ri.has(F)))) {
                  m.flags |= 65536, i &= -i, m.lanes |= i;
                  var ie = pf(m, T, i);
                  Fh(m, ie);
                  break e;
                }
            }
            m = m.return;
          } while (m !== null);
        }
        Yf(a);
      } catch (ye) {
        i = ye, xt === a && a !== null && (xt = a = a.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Wf() {
    var r = e0.current;
    return e0.current = Yo, r === null ? Yo : r;
  }
  function Xu() {
    (zt === 0 || zt === 3 || zt === 2) && (zt = 4), Nt === null || (Bi & 268435455) === 0 && (t0 & 268435455) === 0 || si(Nt, It);
  }
  function o0(r, i) {
    var a = _e;
    _e |= 2;
    var u = Wf();
    (Nt !== r || It !== i) && (Tn = null, Fi(r, i));
    do
      try {
        f7();
        break;
      } catch (h) {
        Uf(r, h);
      }
    while (!0);
    if (uu(), _e = a, e0.current = u, xt !== null) throw Error(n(261));
    return Nt = null, It = 0, zt;
  }
  function f7() {
    for (; xt !== null; ) Gf(xt);
  }
  function p7() {
    for (; xt !== null && !Xe(); ) Gf(xt);
  }
  function Gf(r) {
    var i = Qf(r.alternate, r, gr);
    r.memoizedProps = r.pendingProps, i === null ? Yf(r) : xt = i, qu.current = null;
  }
  function Yf(r) {
    var i = r;
    do {
      var a = i.alternate;
      if (r = i.return, (i.flags & 32768) === 0) {
        if (a = a7(a, i, gr), a !== null) {
          xt = a;
          return;
        }
      } else {
        if (a = o7(a, i), a !== null) {
          a.flags &= 32767, xt = a;
          return;
        }
        if (r !== null) r.flags |= 32768, r.subtreeFlags = 0, r.deletions = null;
        else {
          zt = 6, xt = null;
          return;
        }
      }
      if (i = i.sibling, i !== null) {
        xt = i;
        return;
      }
      xt = i = r;
    } while (i !== null);
    zt === 0 && (zt = 5);
  }
  function Vi(r, i, a) {
    var u = Qe, h = Pr.transition;
    try {
      Pr.transition = null, Qe = 1, m7(r, i, a, u);
    } finally {
      Pr.transition = h, Qe = u;
    }
    return null;
  }
  function m7(r, i, a, u) {
    do
      zs();
    while (ni !== null);
    if ((_e & 6) !== 0) throw Error(n(327));
    a = r.finishedWork;
    var h = r.finishedLanes;
    if (a === null) return null;
    if (r.finishedWork = null, r.finishedLanes = 0, a === r.current) throw Error(n(177));
    r.callbackNode = null, r.callbackPriority = 0;
    var m = a.lanes | a.childLanes;
    if (K3(r, m), r === Nt && (xt = Nt = null, It = 0), (a.subtreeFlags & 2064) === 0 && (a.flags & 2064) === 0 || n0 || (n0 = !0, Zf(tr, function() {
      return zs(), null;
    })), m = (a.flags & 15990) !== 0, (a.subtreeFlags & 15990) !== 0 || m) {
      m = Pr.transition, Pr.transition = null;
      var k = Qe;
      Qe = 1;
      var T = _e;
      _e |= 4, qu.current = null, u7(r, a), Of(a, r), L6(Xl), yo = !!Kl, Xl = Kl = null, r.current = a, c7(a), $e(), _e = T, Qe = k, Pr.transition = m;
    } else r.current = a;
    if (n0 && (n0 = !1, ni = r, i0 = h), m = r.pendingLanes, m === 0 && (ri = null), rr(a.stateNode), or(r, De()), i !== null) for (u = r.onRecoverableError, a = 0; a < i.length; a++) h = i[a], u(h.value, { componentStack: h.stack, digest: h.digest });
    if (r0) throw r0 = !1, r = _u, _u = null, r;
    return (i0 & 1) !== 0 && r.tag !== 0 && zs(), m = r.pendingLanes, (m & 1) !== 0 ? r === Uu ? Na++ : (Na = 0, Uu = r) : Na = 0, Zn(), null;
  }
  function zs() {
    if (ni !== null) {
      var r = L1(i0), i = Pr.transition, a = Qe;
      try {
        if (Pr.transition = null, Qe = 16 > r ? 16 : r, ni === null) var u = !1;
        else {
          if (r = ni, ni = null, i0 = 0, (_e & 6) !== 0) throw Error(n(331));
          var h = _e;
          for (_e |= 4, he = r.current; he !== null; ) {
            var m = he, k = m.child;
            if ((he.flags & 16) !== 0) {
              var T = m.deletions;
              if (T !== null) {
                for (var N = 0; N < T.length; N++) {
                  var $ = T[N];
                  for (he = $; he !== null; ) {
                    var X = he;
                    switch (X.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Ea(8, X, m);
                    }
                    var J = X.child;
                    if (J !== null) J.return = X, he = J;
                    else for (; he !== null; ) {
                      X = he;
                      var K = X.sibling, ce = X.return;
                      if (jf(X), X === $) {
                        he = null;
                        break;
                      }
                      if (K !== null) {
                        K.return = ce, he = K;
                        break;
                      }
                      he = ce;
                    }
                  }
                }
                var fe = m.alternate;
                if (fe !== null) {
                  var ve = fe.child;
                  if (ve !== null) {
                    fe.child = null;
                    do {
                      var yt = ve.sibling;
                      ve.sibling = null, ve = yt;
                    } while (ve !== null);
                  }
                }
                he = m;
              }
            }
            if ((m.subtreeFlags & 2064) !== 0 && k !== null) k.return = m, he = k;
            else e: for (; he !== null; ) {
              if (m = he, (m.flags & 2048) !== 0) switch (m.tag) {
                case 0:
                case 11:
                case 15:
                  Ea(9, m, m.return);
              }
              var B = m.sibling;
              if (B !== null) {
                B.return = m.return, he = B;
                break e;
              }
              he = m.return;
            }
          }
          var R = r.current;
          for (he = R; he !== null; ) {
            k = he;
            var F = k.child;
            if ((k.subtreeFlags & 2064) !== 0 && F !== null) F.return = k, he = F;
            else e: for (k = R; he !== null; ) {
              if (T = he, (T.flags & 2048) !== 0) try {
                switch (T.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Jo(9, T);
                }
              } catch (ye) {
                mt(T, T.return, ye);
              }
              if (T === k) {
                he = null;
                break e;
              }
              var ie = T.sibling;
              if (ie !== null) {
                ie.return = T.return, he = ie;
                break e;
              }
              he = T.return;
            }
          }
          if (_e = h, Zn(), Ke && typeof Ke.onPostCommitFiberRoot == "function") try {
            Ke.onPostCommitFiberRoot(ot, r);
          } catch {
          }
          u = !0;
        }
        return u;
      } finally {
        Qe = a, Pr.transition = i;
      }
    }
    return !1;
  }
  function Kf(r, i, a) {
    i = bs(a, i), i = ff(r, i, 1), r = ei(r, i, 1), i = Yt(), r !== null && (ra(r, 1, i), or(r, i));
  }
  function mt(r, i, a) {
    if (r.tag === 3) Kf(r, r, a);
    else for (; i !== null; ) {
      if (i.tag === 3) {
        Kf(i, r, a);
        break;
      } else if (i.tag === 1) {
        var u = i.stateNode;
        if (typeof i.type.getDerivedStateFromError == "function" || typeof u.componentDidCatch == "function" && (ri === null || !ri.has(u))) {
          r = bs(a, r), r = pf(i, r, 1), i = ei(i, r, 1), r = Yt(), i !== null && (ra(i, 1, r), or(i, r));
          break;
        }
      }
      i = i.return;
    }
  }
  function g7(r, i, a) {
    var u = r.pingCache;
    u !== null && u.delete(i), i = Yt(), r.pingedLanes |= r.suspendedLanes & a, Nt === r && (It & a) === a && (zt === 4 || zt === 3 && (It & 130023424) === It && 500 > De() - $u ? Fi(r, 0) : Hu |= a), or(r, i);
  }
  function Xf(r, i) {
    i === 0 && ((r.mode & 1) === 0 ? i = 1 : (i = gn, gn <<= 1, (gn & 130023424) === 0 && (gn = 4194304)));
    var a = Yt();
    r = Sn(r, i), r !== null && (ra(r, i, a), or(r, a));
  }
  function v7(r) {
    var i = r.memoizedState, a = 0;
    i !== null && (a = i.retryLane), Xf(r, a);
  }
  function y7(r, i) {
    var a = 0;
    switch (r.tag) {
      case 13:
        var u = r.stateNode, h = r.memoizedState;
        h !== null && (a = h.retryLane);
        break;
      case 19:
        u = r.stateNode;
        break;
      default:
        throw Error(n(314));
    }
    u !== null && u.delete(i), Xf(r, a);
  }
  var Qf;
  Qf = function(r, i, a) {
    if (r !== null) if (r.memoizedProps !== i.pendingProps || nr.current) sr = !0;
    else {
      if ((r.lanes & a) === 0 && (i.flags & 128) === 0) return sr = !1, s7(r, i, a);
      sr = (r.flags & 131072) !== 0;
    }
    else sr = !1, lt && (i.flags & 1048576) !== 0 && Eh(i, Io, i.index);
    switch (i.lanes = 0, i.tag) {
      case 2:
        var u = i.type;
        Qo(r, i), r = i.pendingProps;
        var h = fs(i, Vt.current);
        xs(i, a), h = wu(null, i, u, r, h, a);
        var m = bu();
        return i.flags |= 1, typeof h == "object" && h !== null && typeof h.render == "function" && h.$$typeof === void 0 ? (i.tag = 1, i.memoizedState = null, i.updateQueue = null, ir(u) ? (m = !0, jo(i)) : m = !1, i.memoizedState = h.state !== null && h.state !== void 0 ? h.state : null, fu(i), h.updater = Ko, i.stateNode = h, h._reactInternals = i, Mu(i, u, r, a), i = Pu(null, i, u, !0, m, a)) : (i.tag = 0, lt && m && nu(i), Gt(null, i, h, a), i = i.child), i;
      case 16:
        u = i.elementType;
        e: {
          switch (Qo(r, i), r = i.pendingProps, h = u._init, u = h(u._payload), i.type = u, h = i.tag = w7(u), r = Hr(u, r), h) {
            case 0:
              i = Du(null, i, u, r, a);
              break e;
            case 1:
              i = Sf(null, i, u, r, a);
              break e;
            case 11:
              i = yf(null, i, u, r, a);
              break e;
            case 14:
              i = xf(null, i, u, Hr(u.type, r), a);
              break e;
          }
          throw Error(n(
            306,
            u,
            ""
          ));
        }
        return i;
      case 0:
        return u = i.type, h = i.pendingProps, h = i.elementType === u ? h : Hr(u, h), Du(r, i, u, h, a);
      case 1:
        return u = i.type, h = i.pendingProps, h = i.elementType === u ? h : Hr(u, h), Sf(r, i, u, h, a);
      case 3:
        e: {
          if (Cf(i), r === null) throw Error(n(387));
          u = i.pendingProps, m = i.memoizedState, h = m.element, Oh(r, i), Ho(i, u, null, a);
          var k = i.memoizedState;
          if (u = k.element, m.isDehydrated) if (m = { element: u, isDehydrated: !1, cache: k.cache, pendingSuspenseBoundaries: k.pendingSuspenseBoundaries, transitions: k.transitions }, i.updateQueue.baseState = m, i.memoizedState = m, i.flags & 256) {
            h = bs(Error(n(423)), i), i = zf(r, i, u, a, h);
            break e;
          } else if (u !== h) {
            h = bs(Error(n(424)), i), i = zf(r, i, u, a, h);
            break e;
          } else for (mr = Kn(i.stateNode.containerInfo.firstChild), pr = i, lt = !0, qr = null, a = Ih(i, null, u, a), i.child = a; a; ) a.flags = a.flags & -3 | 4096, a = a.sibling;
          else {
            if (gs(), u === h) {
              i = zn(r, i, a);
              break e;
            }
            Gt(r, i, u, a);
          }
          i = i.child;
        }
        return i;
      case 5:
        return qh(i), r === null && au(i), u = i.type, h = i.pendingProps, m = r !== null ? r.memoizedProps : null, k = h.children, Ql(u, h) ? k = null : m !== null && Ql(u, m) && (i.flags |= 32), kf(r, i), Gt(r, i, k, a), i.child;
      case 6:
        return r === null && au(i), null;
      case 13:
        return Tf(r, i, a);
      case 4:
        return pu(i, i.stateNode.containerInfo), u = i.pendingProps, r === null ? i.child = vs(i, null, u, a) : Gt(r, i, u, a), i.child;
      case 11:
        return u = i.type, h = i.pendingProps, h = i.elementType === u ? h : Hr(u, h), yf(r, i, u, h, a);
      case 7:
        return Gt(r, i, i.pendingProps, a), i.child;
      case 8:
        return Gt(r, i, i.pendingProps.children, a), i.child;
      case 12:
        return Gt(r, i, i.pendingProps.children, a), i.child;
      case 10:
        e: {
          if (u = i.type._context, h = i.pendingProps, m = i.memoizedProps, k = h.value, nt(Fo, u._currentValue), u._currentValue = k, m !== null) if (Vr(m.value, k)) {
            if (m.children === h.children && !nr.current) {
              i = zn(r, i, a);
              break e;
            }
          } else for (m = i.child, m !== null && (m.return = i); m !== null; ) {
            var T = m.dependencies;
            if (T !== null) {
              k = m.child;
              for (var N = T.firstContext; N !== null; ) {
                if (N.context === u) {
                  if (m.tag === 1) {
                    N = Cn(-1, a & -a), N.tag = 2;
                    var $ = m.updateQueue;
                    if ($ !== null) {
                      $ = $.shared;
                      var X = $.pending;
                      X === null ? N.next = N : (N.next = X.next, X.next = N), $.pending = N;
                    }
                  }
                  m.lanes |= a, N = m.alternate, N !== null && (N.lanes |= a), du(
                    m.return,
                    a,
                    i
                  ), T.lanes |= a;
                  break;
                }
                N = N.next;
              }
            } else if (m.tag === 10) k = m.type === i.type ? null : m.child;
            else if (m.tag === 18) {
              if (k = m.return, k === null) throw Error(n(341));
              k.lanes |= a, T = k.alternate, T !== null && (T.lanes |= a), du(k, a, i), k = m.sibling;
            } else k = m.child;
            if (k !== null) k.return = m;
            else for (k = m; k !== null; ) {
              if (k === i) {
                k = null;
                break;
              }
              if (m = k.sibling, m !== null) {
                m.return = k.return, k = m;
                break;
              }
              k = k.return;
            }
            m = k;
          }
          Gt(r, i, h.children, a), i = i.child;
        }
        return i;
      case 9:
        return h = i.type, u = i.pendingProps.children, xs(i, a), h = Er(h), u = u(h), i.flags |= 1, Gt(r, i, u, a), i.child;
      case 14:
        return u = i.type, h = Hr(u, i.pendingProps), h = Hr(u.type, h), xf(r, i, u, h, a);
      case 15:
        return wf(r, i, i.type, i.pendingProps, a);
      case 17:
        return u = i.type, h = i.pendingProps, h = i.elementType === u ? h : Hr(u, h), Qo(r, i), i.tag = 1, ir(u) ? (r = !0, jo(i)) : r = !1, xs(i, a), df(i, u, h), Mu(i, u, h, a), Pu(null, i, u, !0, r, a);
      case 19:
        return Af(r, i, a);
      case 22:
        return bf(r, i, a);
    }
    throw Error(n(156, i.tag));
  };
  function Zf(r, i) {
    return G(r, i);
  }
  function x7(r, i, a, u) {
    this.tag = r, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = i, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = u, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Nr(r, i, a, u) {
    return new x7(r, i, a, u);
  }
  function Qu(r) {
    return r = r.prototype, !(!r || !r.isReactComponent);
  }
  function w7(r) {
    if (typeof r == "function") return Qu(r) ? 1 : 0;
    if (r != null) {
      if (r = r.$$typeof, r === Te) return 11;
      if (r === He) return 14;
    }
    return 2;
  }
  function ai(r, i) {
    var a = r.alternate;
    return a === null ? (a = Nr(r.tag, i, r.key, r.mode), a.elementType = r.elementType, a.type = r.type, a.stateNode = r.stateNode, a.alternate = r, r.alternate = a) : (a.pendingProps = i, a.type = r.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = r.flags & 14680064, a.childLanes = r.childLanes, a.lanes = r.lanes, a.child = r.child, a.memoizedProps = r.memoizedProps, a.memoizedState = r.memoizedState, a.updateQueue = r.updateQueue, i = r.dependencies, a.dependencies = i === null ? null : { lanes: i.lanes, firstContext: i.firstContext }, a.sibling = r.sibling, a.index = r.index, a.ref = r.ref, a;
  }
  function l0(r, i, a, u, h, m) {
    var k = 2;
    if (u = r, typeof r == "function") Qu(r) && (k = 1);
    else if (typeof r == "string") k = 5;
    else e: switch (r) {
      case L:
        return qi(a.children, h, m, i);
      case O:
        k = 8, h |= 8;
        break;
      case se:
        return r = Nr(12, a, i, h | 2), r.elementType = se, r.lanes = m, r;
      case Ne:
        return r = Nr(13, a, i, h), r.elementType = Ne, r.lanes = m, r;
      case qe:
        return r = Nr(19, a, i, h), r.elementType = qe, r.lanes = m, r;
      case Se:
        return u0(a, h, m, i);
      default:
        if (typeof r == "object" && r !== null) switch (r.$$typeof) {
          case le:
            k = 10;
            break e;
          case Pe:
            k = 9;
            break e;
          case Te:
            k = 11;
            break e;
          case He:
            k = 14;
            break e;
          case Ye:
            k = 16, u = null;
            break e;
        }
        throw Error(n(130, r == null ? r : typeof r, ""));
    }
    return i = Nr(k, a, i, h), i.elementType = r, i.type = u, i.lanes = m, i;
  }
  function qi(r, i, a, u) {
    return r = Nr(7, r, u, i), r.lanes = a, r;
  }
  function u0(r, i, a, u) {
    return r = Nr(22, r, u, i), r.elementType = Se, r.lanes = a, r.stateNode = { isHidden: !1 }, r;
  }
  function Zu(r, i, a) {
    return r = Nr(6, r, null, i), r.lanes = a, r;
  }
  function Ju(r, i, a) {
    return i = Nr(4, r.children !== null ? r.children : [], r.key, i), i.lanes = a, i.stateNode = { containerInfo: r.containerInfo, pendingChildren: null, implementation: r.implementation }, i;
  }
  function b7(r, i, a, u, h) {
    this.tag = i, this.containerInfo = r, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Tl(0), this.expirationTimes = Tl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Tl(0), this.identifierPrefix = u, this.onRecoverableError = h, this.mutableSourceEagerHydrationData = null;
  }
  function ec(r, i, a, u, h, m, k, T, N) {
    return r = new b7(r, i, a, T, N), i === 1 ? (i = 1, m === !0 && (i |= 8)) : i = 0, m = Nr(3, null, null, i), r.current = m, m.stateNode = r, m.memoizedState = { element: u, isDehydrated: a, cache: null, transitions: null, pendingSuspenseBoundaries: null }, fu(m), r;
  }
  function k7(r, i, a) {
    var u = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: ee, key: u == null ? null : "" + u, children: r, containerInfo: i, implementation: a };
  }
  function Jf(r) {
    if (!r) return Qn;
    r = r._reactInternals;
    e: {
      if (Fr(r) !== r || r.tag !== 1) throw Error(n(170));
      var i = r;
      do {
        switch (i.tag) {
          case 3:
            i = i.stateNode.context;
            break e;
          case 1:
            if (ir(i.type)) {
              i = i.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        i = i.return;
      } while (i !== null);
      throw Error(n(171));
    }
    if (r.tag === 1) {
      var a = r.type;
      if (ir(a)) return Th(r, a, i);
    }
    return i;
  }
  function ep(r, i, a, u, h, m, k, T, N) {
    return r = ec(a, u, !0, r, h, m, k, T, N), r.context = Jf(null), a = r.current, u = Yt(), h = ii(a), m = Cn(u, h), m.callback = i ?? null, ei(a, m, h), r.current.lanes = h, ra(r, h, u), or(r, u), r;
  }
  function c0(r, i, a, u) {
    var h = i.current, m = Yt(), k = ii(h);
    return a = Jf(a), i.context === null ? i.context = a : i.pendingContext = a, i = Cn(m, k), i.payload = { element: r }, u = u === void 0 ? null : u, u !== null && (i.callback = u), r = ei(h, i, k), r !== null && (Ur(r, h, k, m), qo(r, h, k)), k;
  }
  function d0(r) {
    if (r = r.current, !r.child) return null;
    switch (r.child.tag) {
      case 5:
        return r.child.stateNode;
      default:
        return r.child.stateNode;
    }
  }
  function tp(r, i) {
    if (r = r.memoizedState, r !== null && r.dehydrated !== null) {
      var a = r.retryLane;
      r.retryLane = a !== 0 && a < i ? a : i;
    }
  }
  function tc(r, i) {
    tp(r, i), (r = r.alternate) && tp(r, i);
  }
  function S7() {
    return null;
  }
  var rp = typeof reportError == "function" ? reportError : function(r) {
    console.error(r);
  };
  function rc(r) {
    this._internalRoot = r;
  }
  h0.prototype.render = rc.prototype.render = function(r) {
    var i = this._internalRoot;
    if (i === null) throw Error(n(409));
    c0(r, i, null, null);
  }, h0.prototype.unmount = rc.prototype.unmount = function() {
    var r = this._internalRoot;
    if (r !== null) {
      this._internalRoot = null;
      var i = r.containerInfo;
      Oi(function() {
        c0(null, r, null, null);
      }), i[xn] = null;
    }
  };
  function h0(r) {
    this._internalRoot = r;
  }
  h0.prototype.unstable_scheduleHydration = function(r) {
    if (r) {
      var i = O1();
      r = { blockedOn: null, target: r, priority: i };
      for (var a = 0; a < Wn.length && i !== 0 && i < Wn[a].priority; a++) ;
      Wn.splice(a, 0, r), a === 0 && q1(r);
    }
  };
  function nc(r) {
    return !(!r || r.nodeType !== 1 && r.nodeType !== 9 && r.nodeType !== 11);
  }
  function f0(r) {
    return !(!r || r.nodeType !== 1 && r.nodeType !== 9 && r.nodeType !== 11 && (r.nodeType !== 8 || r.nodeValue !== " react-mount-point-unstable "));
  }
  function np() {
  }
  function C7(r, i, a, u, h) {
    if (h) {
      if (typeof u == "function") {
        var m = u;
        u = function() {
          var $ = d0(k);
          m.call($);
        };
      }
      var k = ep(i, u, r, 0, null, !1, !1, "", np);
      return r._reactRootContainer = k, r[xn] = k.current, ga(r.nodeType === 8 ? r.parentNode : r), Oi(), k;
    }
    for (; h = r.lastChild; ) r.removeChild(h);
    if (typeof u == "function") {
      var T = u;
      u = function() {
        var $ = d0(N);
        T.call($);
      };
    }
    var N = ec(r, 0, !1, null, null, !1, !1, "", np);
    return r._reactRootContainer = N, r[xn] = N.current, ga(r.nodeType === 8 ? r.parentNode : r), Oi(function() {
      c0(i, N, a, u);
    }), N;
  }
  function p0(r, i, a, u, h) {
    var m = a._reactRootContainer;
    if (m) {
      var k = m;
      if (typeof h == "function") {
        var T = h;
        h = function() {
          var N = d0(k);
          T.call(N);
        };
      }
      c0(i, k, r, h);
    } else k = C7(a, i, r, h, u);
    return d0(k);
  }
  I1 = function(r) {
    switch (r.tag) {
      case 3:
        var i = r.stateNode;
        if (i.current.memoizedState.isDehydrated) {
          var a = Ai(i.pendingLanes);
          a !== 0 && (Ml(i, a | 1), or(i, De()), (_e & 6) === 0 && (Cs = De() + 500, Zn()));
        }
        break;
      case 13:
        Oi(function() {
          var u = Sn(r, 1);
          if (u !== null) {
            var h = Yt();
            Ur(u, r, 1, h);
          }
        }), tc(r, 1);
    }
  }, Al = function(r) {
    if (r.tag === 13) {
      var i = Sn(r, 134217728);
      if (i !== null) {
        var a = Yt();
        Ur(i, r, 134217728, a);
      }
      tc(r, 134217728);
    }
  }, B1 = function(r) {
    if (r.tag === 13) {
      var i = ii(r), a = Sn(r, i);
      if (a !== null) {
        var u = Yt();
        Ur(a, r, i, u);
      }
      tc(r, i);
    }
  }, O1 = function() {
    return Qe;
  }, F1 = function(r, i) {
    var a = Qe;
    try {
      return Qe = r, i();
    } finally {
      Qe = a;
    }
  }, et = function(r, i, a) {
    switch (i) {
      case "input":
        if (Ut(r, a), i = a.name, a.type === "radio" && i != null) {
          for (a = r; a.parentNode; ) a = a.parentNode;
          for (a = a.querySelectorAll("input[name=" + JSON.stringify("" + i) + '][type="radio"]'), i = 0; i < a.length; i++) {
            var u = a[i];
            if (u !== r && u.form === r.form) {
              var h = Po(u);
              if (!h) throw Error(n(90));
              dn(u), Ut(u, h);
            }
          }
        }
        break;
      case "textarea":
        bi(r, a);
        break;
      case "select":
        i = a.value, i != null && Cr(r, !!a.multiple, i, !1);
    }
  }, co = Yu, Ks = Oi;
  var z7 = { usingClientEntryPoint: !1, Events: [xa, ds, Po, lo, uo, Yu] }, ja = { findFiberByHostInstance: Di, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, T7 = { bundleType: ja.bundleType, version: ja.version, rendererPackageName: ja.rendererPackageName, rendererConfig: ja.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: _.ReactCurrentDispatcher, findHostInstanceByFiber: function(r) {
    return r = po(r), r === null ? null : r.stateNode;
  }, findFiberByHostInstance: ja.findFiberByHostInstance || S7, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var m0 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!m0.isDisabled && m0.supportsFiber) try {
      ot = m0.inject(T7), Ke = m0;
    } catch {
    }
  }
  return lr.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = z7, lr.createPortal = function(r, i) {
    var a = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!nc(i)) throw Error(n(200));
    return k7(r, i, null, a);
  }, lr.createRoot = function(r, i) {
    if (!nc(r)) throw Error(n(299));
    var a = !1, u = "", h = rp;
    return i != null && (i.unstable_strictMode === !0 && (a = !0), i.identifierPrefix !== void 0 && (u = i.identifierPrefix), i.onRecoverableError !== void 0 && (h = i.onRecoverableError)), i = ec(r, 1, !1, null, null, a, !1, u, h), r[xn] = i.current, ga(r.nodeType === 8 ? r.parentNode : r), new rc(i);
  }, lr.findDOMNode = function(r) {
    if (r == null) return null;
    if (r.nodeType === 1) return r;
    var i = r._reactInternals;
    if (i === void 0)
      throw typeof r.render == "function" ? Error(n(188)) : (r = Object.keys(r).join(","), Error(n(268, r)));
    return r = po(i), r = r === null ? null : r.stateNode, r;
  }, lr.flushSync = function(r) {
    return Oi(r);
  }, lr.hydrate = function(r, i, a) {
    if (!f0(i)) throw Error(n(200));
    return p0(null, r, i, !0, a);
  }, lr.hydrateRoot = function(r, i, a) {
    if (!nc(r)) throw Error(n(405));
    var u = a != null && a.hydratedSources || null, h = !1, m = "", k = rp;
    if (a != null && (a.unstable_strictMode === !0 && (h = !0), a.identifierPrefix !== void 0 && (m = a.identifierPrefix), a.onRecoverableError !== void 0 && (k = a.onRecoverableError)), i = ep(i, null, r, 1, a ?? null, h, !1, m, k), r[xn] = i.current, ga(r), u) for (r = 0; r < u.length; r++) a = u[r], h = a._getVersion, h = h(a._source), i.mutableSourceEagerHydrationData == null ? i.mutableSourceEagerHydrationData = [a, h] : i.mutableSourceEagerHydrationData.push(
      a,
      h
    );
    return new h0(i);
  }, lr.render = function(r, i, a) {
    if (!f0(i)) throw Error(n(200));
    return p0(null, r, i, !1, a);
  }, lr.unmountComponentAtNode = function(r) {
    if (!f0(r)) throw Error(n(40));
    return r._reactRootContainer ? (Oi(function() {
      p0(null, null, r, !1, function() {
        r._reactRootContainer = null, r[xn] = null;
      });
    }), !0) : !1;
  }, lr.unstable_batchedUpdates = Yu, lr.unstable_renderSubtreeIntoContainer = function(r, i, a, u) {
    if (!f0(a)) throw Error(n(200));
    if (r == null || r._reactInternals === void 0) throw Error(n(38));
    return p0(r, i, a, !1, u);
  }, lr.version = "18.3.1-next-f1338f8080-20240426", lr;
}
var dp;
function R7() {
  if (dp) return ac.exports;
  dp = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (e) {
        console.error(e);
      }
  }
  return t(), ac.exports = j7(), ac.exports;
}
var hp;
function L7() {
  if (hp) return g0;
  hp = 1;
  var t = R7();
  return g0.createRoot = t.createRoot, g0.hydrateRoot = t.hydrateRoot, g0;
}
var I7 = L7();
const Vd = V.createContext({});
function qd(t) {
  const e = V.useRef(null);
  return e.current === null && (e.current = t()), e.current;
}
const B7 = typeof window < "u", _a = B7 ? V.useLayoutEffect : V.useEffect, tl = /* @__PURE__ */ V.createContext(null);
function Hd(t, e) {
  t.indexOf(e) === -1 && t.push(e);
}
function H0(t, e) {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}
const jn = (t, e, n) => n > e ? e : n < t ? t : n;
let rl = () => {
};
const Pn = {}, $d = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t), P4 = (t) => typeof t == "object" && t !== null, _d = (t) => /^0[^.\s]+$/u.test(t);
// @__NO_SIDE_EFFECTS__
function N4(t) {
  let e;
  return () => (e === void 0 && (e = t()), e);
}
const Yr = /* @__NO_SIDE_EFFECTS__ */ (t) => t, no = (...t) => t.reduce((e, n) => (s) => n(e(s))), Ua = /* @__NO_SIDE_EFFECTS__ */ (t, e, n) => {
  const s = e - t;
  return s ? (n - t) / s : 1;
};
class $0 {
  constructor() {
    this.subscriptions = [];
  }
  add(e) {
    return Hd(this.subscriptions, e), () => this.remove(e);
  }
  remove(e) {
    H0(this.subscriptions, e);
  }
  notify(e, n, s) {
    const o = this.subscriptions.length;
    if (o)
      if (o === 1)
        this.subscriptions[0](e, n, s);
      else
        for (let l = 0; l < o; l++) {
          const c = this.subscriptions[l];
          c && c(e, n, s);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const Lr = /* @__NO_SIDE_EFFECTS__ */ (t) => t * 1e3, jr = /* @__NO_SIDE_EFFECTS__ */ (t) => t / 1e3, j4 = /* @__NO_SIDE_EFFECTS__ */ (t, e) => e ? t * (1e3 / e) : 0, R4 = (t, e, n) => (((1 - 3 * n + 3 * e) * t + (3 * n - 6 * e)) * t + 3 * e) * t, O7 = 1e-7, F7 = 12;
function V7(t, e, n, s, o) {
  let l, c, d = 0;
  do
    c = e + (n - e) / 2, l = R4(c, s, o) - t, l > 0 ? n = c : e = c;
  while (Math.abs(l) > O7 && ++d < F7);
  return c;
}
// @__NO_SIDE_EFFECTS__
function io(t, e, n, s) {
  if (t === e && n === s)
    return Yr;
  const o = (l) => V7(l, 0, 1, t, n);
  return (l) => l === 0 || l === 1 ? l : R4(o(l), e, s);
}
const L4 = /* @__NO_SIDE_EFFECTS__ */ (t) => (e) => e <= 0.5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2, I4 = /* @__NO_SIDE_EFFECTS__ */ (t) => (e) => 1 - t(1 - e), B4 = /* @__PURE__ */ io(0.33, 1.53, 0.69, 0.99), Ud = /* @__PURE__ */ I4(B4), O4 = /* @__PURE__ */ L4(Ud), F4 = (t) => t >= 1 ? 1 : (t *= 2) < 1 ? 0.5 * Ud(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))), Wd = (t) => 1 - Math.sin(Math.acos(t)), V4 = /* @__PURE__ */ I4(Wd), q4 = /* @__PURE__ */ L4(Wd), q7 = /* @__PURE__ */ io(0.42, 0, 1, 1), H7 = /* @__PURE__ */ io(0, 0, 0.58, 1), Gd = /* @__PURE__ */ io(0.42, 0, 0.58, 1), $7 = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] != "number", H4 = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] == "number", _7 = {
  linear: Yr,
  easeIn: q7,
  easeInOut: Gd,
  easeOut: H7,
  circIn: Wd,
  circInOut: q4,
  circOut: V4,
  backIn: Ud,
  backInOut: O4,
  backOut: B4,
  anticipate: F4
}, U7 = (t) => typeof t == "string", fp = (t) => {
  if (/* @__PURE__ */ H4(t)) {
    rl(t.length === 4);
    const [e, n, s, o] = t;
    return /* @__PURE__ */ io(e, n, s, o);
  } else if (U7(t))
    return _7[t];
  return t;
}, Mt = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
};
let P0;
function W7() {
  P0 = void 0;
}
const Ot = {
  now: () => (P0 === void 0 && Ot.set(Mt.isProcessing || Pn.useManualTiming ? Mt.timestamp : performance.now()), P0),
  set: (t) => {
    P0 = t, queueMicrotask(W7);
  }
}, Rs = (t) => Math.round(t * 1e5) / 1e5, $4 = (t) => (e) => typeof e == "string" && e.startsWith(t), _4 = /* @__PURE__ */ $4("--"), G7 = /* @__PURE__ */ $4("var(--"), Yd = (t) => G7(t) ? Y7.test(t.split("/*")[0].trim()) : !1, Y7 = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function pp(t) {
  return typeof t != "string" ? !1 : t.split("/*")[0].includes("var(--");
}
const Vs = {
  test: (t) => typeof t == "number",
  parse: parseFloat,
  transform: (t) => t
}, Wa = {
  ...Vs,
  transform: (t) => jn(0, 1, t)
}, v0 = {
  ...Vs,
  default: 1
}, Kd = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function K7(t) {
  return t == null;
}
const X7 = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Xd = (t, e) => (n) => !!(typeof n == "string" && X7.test(n) && n.startsWith(t) || e && !K7(n) && Object.prototype.hasOwnProperty.call(n, e)), U4 = (t, e, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [o, l, c, d] = s.match(Kd);
  return {
    [t]: parseFloat(o),
    [e]: parseFloat(l),
    [n]: parseFloat(c),
    alpha: d !== void 0 ? parseFloat(d) : 1
  };
}, Q7 = (t) => jn(0, 255, t), uc = {
  ...Vs,
  transform: (t) => Math.round(Q7(t))
}, Gi = {
  test: /* @__PURE__ */ Xd("rgb", "red"),
  parse: /* @__PURE__ */ U4("red", "green", "blue"),
  transform: ({ red: t, green: e, blue: n, alpha: s = 1 }) => "rgba(" + uc.transform(t) + ", " + uc.transform(e) + ", " + uc.transform(n) + ", " + Rs(Wa.transform(s)) + ")"
};
function Z7(t) {
  let e = "", n = "", s = "", o = "";
  return t.length > 5 ? (e = t.substring(1, 3), n = t.substring(3, 5), s = t.substring(5, 7), o = t.substring(7, 9)) : (e = t.substring(1, 2), n = t.substring(2, 3), s = t.substring(3, 4), o = t.substring(4, 5), e += e, n += n, s += s, o += o), {
    red: parseInt(e, 16),
    green: parseInt(n, 16),
    blue: parseInt(s, 16),
    alpha: o ? parseInt(o, 16) / 255 : 1
  };
}
const Wc = {
  test: /* @__PURE__ */ Xd("#"),
  parse: Z7,
  transform: Gi.transform
}, so = /* @__NO_SIDE_EFFECTS__ */ (t) => ({
  test: (e) => typeof e == "string" && e.endsWith(t) && e.split(" ").length === 1,
  parse: parseFloat,
  transform: (e) => `${e}${t}`
}), An = /* @__PURE__ */ so("deg"), on = /* @__PURE__ */ so("%"), pe = /* @__PURE__ */ so("px"), J7 = /* @__PURE__ */ so("vh"), eg = /* @__PURE__ */ so("vw"), mp = {
  ...on,
  parse: (t) => on.parse(t) / 100,
  transform: (t) => on.transform(t * 100)
}, Ds = {
  test: /* @__PURE__ */ Xd("hsl", "hue"),
  parse: /* @__PURE__ */ U4("hue", "saturation", "lightness"),
  transform: ({ hue: t, saturation: e, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(t) + ", " + on.transform(Rs(e)) + ", " + on.transform(Rs(n)) + ", " + Rs(Wa.transform(s)) + ")"
}, Et = {
  test: (t) => Gi.test(t) || Wc.test(t) || Ds.test(t),
  parse: (t) => Gi.test(t) ? Gi.parse(t) : Ds.test(t) ? Ds.parse(t) : Wc.parse(t),
  transform: (t) => typeof t == "string" ? t : t.hasOwnProperty("red") ? Gi.transform(t) : Ds.transform(t),
  getAnimatableNone: (t) => {
    const e = Et.parse(t);
    return e.alpha = 0, Et.transform(e);
  }
}, tg = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, W4 = /* @__PURE__ */ new RegExp(Kd.source), G4 = /* @__PURE__ */ new RegExp(tg.source, "i");
function rg(t) {
  return isNaN(t) && typeof t == "string" && (W4.test(t) || G4.test(t));
}
const Y4 = "number", K4 = "color", ng = "var", ig = "var(", gp = "${}", sg = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ag(t) {
  const e = t.toString();
  return W4.test(e) || G4.test(e);
}
function Ga(t) {
  const e = t.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, o = [];
  let l = 0;
  const d = e.replace(sg, (p) => (Et.test(p) ? (s.color.push(l), o.push(K4), n.push(Et.parse(p))) : p.startsWith(ig) ? (s.var.push(l), o.push(ng), n.push(p)) : (s.number.push(l), o.push(Y4), n.push(parseFloat(p))), ++l, gp)).split(gp);
  return { values: n, split: d, indexes: s, types: o };
}
function og(t) {
  return Ga(t).values;
}
function X4({ split: t, types: e }) {
  const n = t.length;
  return (s) => {
    let o = "";
    for (let l = 0; l < n; l++)
      if (o += t[l], s[l] !== void 0) {
        const c = e[l];
        c === Y4 ? o += Rs(s[l]) : c === K4 ? o += Et.transform(s[l]) : o += s[l];
      }
    return o;
  };
}
function lg(t) {
  return X4(Ga(t));
}
const ug = (t) => typeof t == "number" ? 0 : Et.test(t) ? Et.getAnimatableNone(t) : t, cg = (t, e) => typeof t == "number" ? e?.trim().endsWith("/") ? t : 0 : ug(t);
function dg(t) {
  const e = Ga(t);
  return X4(e)(e.values.map((s, o) => cg(s, e.split[o])));
}
const yr = {
  test: rg,
  parse: og,
  createTransformer: lg,
  getAnimatableNone: dg
};
function cc(t, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + (e - t) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t;
}
function hg({ hue: t, saturation: e, lightness: n, alpha: s }) {
  t /= 360, e /= 100, n /= 100;
  let o = 0, l = 0, c = 0;
  if (!e)
    o = l = c = n;
  else {
    const d = n < 0.5 ? n * (1 + e) : n + e - n * e, p = 2 * n - d;
    o = cc(p, d, t + 1 / 3), l = cc(p, d, t), c = cc(p, d, t - 1 / 3);
  }
  return {
    red: Math.round(o * 255),
    green: Math.round(l * 255),
    blue: Math.round(c * 255),
    alpha: s
  };
}
function _0(t, e) {
  return (n) => n > 0 ? e : t;
}
const Ze = (t, e, n) => t + (e - t) * n, dc = (t, e, n) => {
  const s = t * t, o = n * (e * e - s) + s;
  return o < 0 ? 0 : Math.sqrt(o);
}, fg = [Wc, Gi, Ds], pg = (t) => fg.find((e) => e.test(t));
function vp(t) {
  const e = pg(t);
  if (!e)
    return !1;
  let n = e.parse(t);
  return e === Ds && (n = hg(n)), n;
}
const yp = (t, e) => {
  const n = vp(t), s = vp(e);
  if (!n || !s)
    return _0(t, e);
  const o = { ...n };
  return (l) => (o.red = dc(n.red, s.red, l), o.green = dc(n.green, s.green, l), o.blue = dc(n.blue, s.blue, l), o.alpha = Ze(n.alpha, s.alpha, l), Gi.transform(o));
}, Gc = /* @__PURE__ */ new Set(["none", "hidden"]);
function mg(t, e) {
  return Gc.has(t) ? (n) => n <= 0 ? t : e : (n) => n >= 1 ? e : t;
}
function gg(t, e) {
  return (n) => Ze(t, e, n);
}
function Qd(t) {
  return typeof t == "number" ? gg : typeof t == "string" ? Yd(t) ? _0 : Et.test(t) ? yp : xg : Array.isArray(t) ? Q4 : typeof t == "object" ? Et.test(t) ? yp : vg : _0;
}
function Q4(t, e) {
  const n = [...t], s = n.length, o = t.map((l, c) => Qd(l)(l, e[c]));
  return (l) => {
    for (let c = 0; c < s; c++)
      n[c] = o[c](l);
    return n;
  };
}
function vg(t, e) {
  const n = { ...t, ...e }, s = {};
  for (const o in n)
    t[o] !== void 0 && e[o] !== void 0 && (s[o] = Qd(t[o])(t[o], e[o]));
  return (o) => {
    for (const l in s)
      n[l] = s[l](o);
    return n;
  };
}
function yg(t, e) {
  const n = [], s = { color: 0, var: 0, number: 0 };
  for (let o = 0; o < e.values.length; o++) {
    const l = e.types[o], c = t.indexes[l][s[l]], d = t.values[c] ?? 0;
    n[o] = d, s[l]++;
  }
  return n;
}
const xg = (t, e) => {
  const n = yr.createTransformer(e), s = Ga(t), o = Ga(e);
  return s.indexes.var.length === o.indexes.var.length && s.indexes.color.length === o.indexes.color.length && s.indexes.number.length >= o.indexes.number.length ? Gc.has(t) && !o.values.length || Gc.has(e) && !s.values.length ? mg(t, e) : no(Q4(yg(s, o), o.values), n) : _0(t, e);
}, xp = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function wg(t, e) {
  const n = xp.exec(t);
  if (!n)
    return;
  const s = xp.exec(e);
  if (!s || n[2] !== s[2])
    return;
  const o = n[2], l = parseFloat(n[1]), c = parseFloat(s[1]);
  return (d) => Rs(Ze(l, c, d)) + o;
}
function Zd(t, e, n) {
  if (typeof t == "number" && typeof e == "number" && typeof n == "number")
    return Ze(t, e, n);
  if (typeof t == "string" && typeof e == "string") {
    const o = wg(t, e);
    if (o)
      return o;
  }
  return Qd(t)(t, e);
}
const y0 = [
  "setup",
  // Compute
  "read",
  // Read
  "resolveKeyframes",
  // Write/Read/Write/Read
  "preUpdate",
  // Compute
  "update",
  // Compute
  "preRender",
  // Compute
  "render",
  // Write
  "postRender"
  // Compute
];
function bg(t) {
  let e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), s = !1, o = !1;
  const l = /* @__PURE__ */ new Set();
  let c = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function d(g) {
    l.has(g) && (n.add(g), t()), g(c);
  }
  const p = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (g, y = !1, w = !1) => {
      const z = w && s ? e : n;
      return y && l.add(g), z.add(g), g;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (g) => {
      n.delete(g), l.delete(g);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (g) => {
      if (c = g, s) {
        o = !0;
        return;
      }
      s = !0;
      const y = e;
      e = n, n = y, e.forEach(d), e.clear(), s = !1, o && (o = !1, p.process(g));
    }
  };
  return p;
}
const kg = 40;
function Z4(t, e, n = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
}) {
  let s = !1, o = !0;
  const l = () => s = !0, c = y0.reduce((U, _) => (U[_] = bg(l), U), {}), { setup: d, read: p, resolveKeyframes: g, preUpdate: y, update: w, preRender: S, render: z, postRender: A } = c, P = () => {
    const U = Pn.useManualTiming, _ = U ? n.timestamp : performance.now();
    s = !1, U || (n.delta = o ? 1e3 / 60 : Math.max(Math.min(_ - n.timestamp, kg), 1)), n.timestamp = _, n.isProcessing = !0, d.process(n), p.process(n), g.process(n), y.process(n), w.process(n), S.process(n), z.process(n), A.process(n), n.isProcessing = !1, s && e && (o = !1, t(P));
  }, D = () => {
    s = !0, o = !0, n.isProcessing || t(P);
  };
  return { schedule: y0.reduce((U, _) => {
    const Z = c[_];
    return U[_] = (ee, L = !1, O = !1) => (s || D(), Z.schedule(ee, L, O)), U;
  }, {}), cancel: (U) => {
    for (let _ = 0; _ < y0.length; _++)
      c[y0[_]].cancel(U);
  }, state: n, steps: c };
}
const { schedule: tt, cancel: fi, steps: hc } = /* @__PURE__ */ Z4(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Yr, !0, Mt), Sg = (t) => {
  const e = ({ timestamp: n }) => t(n);
  return {
    start: (n = !0) => tt.update(e, n),
    stop: () => fi(e),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => Mt.isProcessing ? Mt.timestamp : Ot.now()
  };
}, J4 = (t, e, n = 10) => {
  let s = "";
  const o = Math.max(Math.round(e / n), 2);
  for (let l = 0; l < o; l++)
    s += Math.round(t(l / (o - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
}, Jd = 2e4;
function e1(t, e = 50, n = Jd, s) {
  let o = 0, l = t.next(o);
  for (; !l.done && o < n; )
    o += e, l = t.next(o);
  return o >= n ? 1 / 0 : o;
}
function Cg(t, e = 100, n) {
  const s = n({ ...t, keyframes: [0, e] }), o = Math.min(e1(s), Jd);
  return {
    type: "keyframes",
    ease: (l) => s.next(o * l).value / e,
    duration: /* @__PURE__ */ jr(o)
  };
}
const Bt = {
  // Default spring physics
  stiffness: 100,
  damping: 10,
  mass: 1,
  // Default duration/bounce-based options
  duration: 800,
  // in ms
  bounce: 0.3,
  visualDuration: 0.3,
  // in seconds
  // Rest thresholds
  restSpeed: {
    granular: 0.01,
    default: 2
  },
  restDelta: {
    granular: 5e-3,
    default: 0.5
  },
  // Limits
  minDuration: 0.01,
  // in seconds
  maxDuration: 10,
  // in seconds
  minDamping: 0.05
}, e2 = (t) => t < 0 ? 1 / Math.max(1 + t, Bt.minDamping) : Math.max(1 - t, Bt.minDamping);
function t2(t, e) {
  if (!(t > 1))
    return 1;
  const n = Math.sqrt(t * t - 1), s = t - n, o = t + n, l = 2 * n * Math.exp(-e) * (1 + e);
  return r2((c) => o * Math.exp(-s * c) - s * Math.exp(-o * c) - l, (c) => Math.exp(-o * c) - Math.exp(-s * c), e) / e;
}
function Yc(t, e) {
  return t * Math.sqrt(1 - e * e);
}
const zg = 12;
function r2(t, e, n) {
  let s = n;
  for (let o = 1; o < zg; o++)
    s = s - t(s) / e(s);
  return s;
}
const fc = 1e-3;
function Tg({ duration: t = Bt.duration, bounce: e = Bt.bounce }) {
  let n, s;
  const o = e2(e);
  t = jn(Bt.minDuration, Bt.maxDuration, /* @__PURE__ */ jr(t)), o < 1 ? (n = (g) => {
    const y = g * o, w = y * t, S = Yc(g, o), z = Math.exp(-w);
    return fc - y / S * z;
  }, s = (g) => {
    const w = g * o * t, S = o * o * g * g * t, z = Math.exp(-w), A = Yc(g * g, o);
    return (-n(g) + fc > 0 ? -1 : 1) * -S * z / A;
  }) : (n = (g) => {
    const y = Math.exp(-g * t), w = g * t + 1;
    return -fc + y * w;
  }, s = (g) => {
    const y = Math.exp(-g * t), w = -g * (t * t);
    return y * w;
  });
  const l = 5 / t, c = r2(n, s, l), d = c * t2(o, c * t), p = d * d;
  return {
    stiffness: p,
    damping: o * 2 * Math.sqrt(p),
    duration: /* @__PURE__ */ Lr(t)
  };
}
const Kc = (t, e) => (e ? t >= 0 : t > 0) && t < 1 / 0;
function pc(t, e) {
  if (Kc(t, e))
    return t;
}
function Mg(t) {
  const e = pc(t.stiffness), n = pc(t.damping, !0), s = pc(t.mass), o = {
    ...t,
    stiffness: e ?? Bt.stiffness,
    damping: n ?? Bt.damping,
    mass: s ?? Bt.mass,
    isResolvedFromDuration: !1,
    // stiffness/damping/mass overrides duration/bounce
    isTimeDefined: (e ?? n ?? s) === void 0 && (t.duration !== void 0 || t.bounce !== void 0)
  };
  if (o.isTimeDefined) {
    if (t.visualDuration) {
      const l = e2(t.bounce || 0), c = 2 * Math.PI / (t.visualDuration * 1.2) * t2(l, 2 * Math.PI / 1.2);
      o.stiffness = c * c, o.damping = 2 * l * Math.sqrt(o.stiffness);
    } else
      Object.assign(o, Tg(o)), o.isResolvedFromDuration = !0;
    (!Kc(o.stiffness) || !Kc(o.damping, !0)) && (o.stiffness = Bt.stiffness, o.damping = Bt.damping);
  }
  return o;
}
function U0(t = Bt.visualDuration, e = Bt.bounce) {
  const n = typeof t != "object" ? {
    visualDuration: t,
    keyframes: [0, 1],
    bounce: e
  } : t, s = n.keyframes[0], o = n.keyframes[n.keyframes.length - 1], l = { done: !1, value: s }, { stiffness: c, damping: d, mass: p, duration: g, isResolvedFromDuration: y, isTimeDefined: w } = Mg({ ...n }), S = (L) => w ? 0 : -/* @__PURE__ */ jr(L), z = d / (2 * Math.sqrt(c * p)), A = /* @__PURE__ */ jr(Math.sqrt(c / p)), P = z * A, D = {
    target: o,
    delta: o - s,
    velocity: S(n.velocity || 0) || 0,
    restSpeed: 0,
    restDelta: 0
  }, q = () => {
    const L = Math.abs(D.delta) < 5;
    D.restSpeed = n.restSpeed || (L ? Bt.restSpeed.granular : Bt.restSpeed.default), D.restDelta = n.restDelta || (L ? Bt.restDelta.granular : Bt.restDelta.default);
  };
  q();
  let H, U, _;
  if (z < 1) {
    const L = Yc(A, z), O = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
    _ = () => {
      O.A = (D.velocity + P * D.delta) / L, O.sinC = P * O.A + D.delta * L, O.cosC = P * D.delta - O.A * L;
    };
    const se = (le) => {
      le !== O.t && (O.t = le, O.env = Math.exp(-P * le), O.sin = Math.sin(L * le), O.cos = Math.cos(L * le));
    };
    H = (le) => (se(le), D.target - O.env * (O.A * O.sin + D.delta * O.cos)), U = (le) => (se(le), O.env * (O.sinC * O.sin + O.cosC * O.cos));
  } else if (z === 1) {
    H = (O) => D.target - Math.exp(-A * O) * (D.delta + (D.velocity + A * D.delta) * O);
    const L = { C: 0 };
    _ = () => {
      L.C = D.velocity + A * D.delta;
    }, U = (O) => Math.exp(-A * O) * (A * L.C * O - D.velocity);
  } else {
    const L = A * Math.sqrt(z * z - 1), O = P - L, se = P + L, le = w ? 1 / 0 : 300 / L, Pe = (Ne, qe) => Math.exp(qe > le ? -Ne * le - P * (qe - le) : -Ne * qe), Te = { S: 0, F: 0 };
    _ = () => {
      const Ne = (D.velocity + P * D.delta) / L;
      Te.S = (D.delta + Ne) / 2, Te.F = (D.delta - Ne) / 2;
    }, H = (Ne) => D.target - Te.S * Pe(O, Ne) - Te.F * Pe(se, Ne), U = (Ne) => O * Te.S * Pe(O, Ne) + se * Te.F * Pe(se, Ne);
  }
  _();
  const Z = y && g || null, ee = {
    calculatedDuration: Z,
    /**
     * Aim the spring at a new target from its current position and
     * velocity, reusing the resolved physics and closures.
     */
    retarget: (L, O) => {
      D.target = L[L.length - 1], D.delta = D.target - L[0], D.velocity = S(O), n.restSpeed && n.restDelta || q(), ee.calculatedDuration = Z, l.done = !1, _();
    },
    velocity: (L) => /* @__PURE__ */ Lr(U(L)),
    next: (L) => {
      const O = H(L);
      if (y)
        l.done = L >= g;
      else {
        const se = /* @__PURE__ */ Lr(U(L));
        l.done = Math.abs(se) <= D.restSpeed && Math.abs(D.target - O) <= D.restDelta;
      }
      return l.value = l.done ? D.target : O, l;
    },
    toString: () => {
      const L = Math.min(e1(ee), Jd), O = J4((se) => ee.next(L * se).value, L, 30);
      return L + "ms " + O;
    },
    toTransition: () => {
    }
  };
  return ee;
}
U0.applyToOptions = (t) => {
  const e = Cg(t, 100, U0);
  return t.ease = e.ease, t.duration = /* @__PURE__ */ Lr(e.duration), t.type = "keyframes", t;
};
function Xc({ keyframes: t, velocity: e = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: o = 10, bounceStiffness: l = 500, modifyTarget: c, min: d, max: p, restDelta: g = 0.5, restSpeed: y }) {
  const w = t[0], S = {
    done: !1,
    value: w
  }, z = (L) => L < d || L > p, A = (L) => d === void 0 ? p : p === void 0 || Math.abs(d - L) < Math.abs(p - L) ? d : p;
  let P = n * e;
  const D = w + P, q = c === void 0 ? D : c(D);
  q !== D && (P = q - w);
  const H = (L) => -P * Math.exp(-L / s), U = (L) => {
    const O = H(L);
    S.done = Math.abs(O) <= g, S.value = S.done ? q : q + O;
  };
  let _, Z;
  const ee = (L) => {
    z(S.value) && (_ = L, Z = U0({
      keyframes: [S.value, A(S.value)],
      /**
       * The friction curve is target + calcDelta(t), so its exact
       * derivative is -calcDelta(t) / timeConstant in units/ms,
       * converted here to the units/second expected by spring.
       */
      velocity: -H(L) / s * 1e3,
      damping: o,
      stiffness: l,
      restDelta: g,
      restSpeed: y
    }));
  };
  return ee(0), {
    calculatedDuration: null,
    next: (L) => {
      let O = !1;
      return !Z && _ === void 0 && (O = !0, U(L), ee(L)), _ !== void 0 && L >= _ ? Z.next(L - _) : (!O && U(L), S);
    }
  };
}
function Ag(t, e, n) {
  const s = [], o = n || Pn.mix || Zd, l = t.length - 1;
  for (let c = 0; c < l; c++) {
    let d = o(t[c], t[c + 1]);
    if (e) {
      const p = Array.isArray(e) ? e[c] || Yr : e;
      d = no(p, d);
    }
    s.push(d);
  }
  return s;
}
function Eg(t, e, { clamp: n = !0, ease: s, mixer: o } = {}) {
  const l = t.length;
  if (rl(l === e.length), l === 1)
    return () => e[0];
  if (l === 2 && e[0] === e[1])
    return () => e[1];
  const c = t[0] === t[1];
  t[0] > t[l - 1] && (t = [...t].reverse(), e = [...e].reverse());
  const d = Ag(e, s, o), p = d.length, g = (y) => {
    if (c && y < t[0])
      return e[0];
    let w = 0;
    if (p > 1)
      for (; w < t.length - 2 && !(y < t[w + 1]); w++)
        ;
    const S = /* @__PURE__ */ Ua(t[w], t[w + 1], y);
    return d[w](S);
  };
  return n ? (y) => g(jn(t[0], t[l - 1], y)) : g;
}
function Dg(t, e) {
  const n = t[t.length - 1];
  for (let s = 1; s <= e; s++) {
    const o = /* @__PURE__ */ Ua(0, e, s);
    t.push(Ze(n, 1, o));
  }
}
function Pg(t) {
  const e = [0];
  return Dg(e, t.length - 1), e;
}
function Ng(t, e) {
  return t.map((n) => n * e);
}
function jg(t, e) {
  return t.map(() => e || Gd).splice(0, t.length - 1);
}
function Va({ duration: t = 300, keyframes: e, times: n, ease: s = "easeInOut" }) {
  const o = /* @__PURE__ */ $7(s) ? s.map(fp) : fp(s) || Gd, l = {
    done: !1,
    value: e[0]
  };
  if (e.length === 2 && !Array.isArray(o) && (!n || n.length !== 2 || n[0] === 0 && n[1] === 1)) {
    const [p, g] = e, y = p === g ? void 0 : (Pn.mix || Zd)(p, g);
    return {
      calculatedDuration: t,
      next: (w) => (l.value = y ? y(o(t > 0 ? jn(0, 1, w / t) : 1)) : g, l.done = w >= t, l)
    };
  }
  const c = Ng(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === e.length ? n : Pg(e),
    t
  ), d = Eg(c, e, {
    ease: Array.isArray(o) ? o : jg(e, o)
  });
  return {
    calculatedDuration: t,
    next: (p) => (l.value = d(p), l.done = p >= t, l)
  };
}
const Rg = 5;
function Lg(t, e, n) {
  const s = Math.max(e - Rg, 0);
  return /* @__PURE__ */ j4(n - t(s), e - s);
}
function Ig(t, e, n = 0) {
  return e <= 0 ? n : t.velocity ? t.velocity(e) : Lg((s) => t.next(s).value, e, t.next(e).value);
}
const Bg = (t) => t !== null;
function nl(t, { repeat: e, repeatType: n = "loop" }, s, o = 1) {
  const l = t.filter(Bg), d = o < 0 || e && n !== "loop" && e % 2 === 1 ? 0 : l.length - 1;
  return !d || s === void 0 ? l[d] : s;
}
const Og = {
  decay: Xc,
  inertia: Xc,
  tween: Va,
  keyframes: Va,
  spring: U0
};
function n2(t) {
  typeof t.type == "string" && (t.type = Og[t.type]);
}
function i2(t, e) {
  return {
    kind: t,
    animation: e,
    timestamp: Ot.now(),
    frameTimestamp: Mt.timestamp,
    frameIsProcessing: Mt.isProcessing
  };
}
function s2(t, e, n) {
  const s = globalThis.__MOTION_INSPECT__;
  if (s)
    try {
      s({
        ...i2("animation-start", t),
        options: n ? { ...e, ...n } : e
      });
    } catch {
    }
}
function Fg(t, e) {
  const n = globalThis.__MOTION_INSPECT__;
  if (n)
    try {
      n({
        ...i2("layout-animation-start", t),
        node: e
      });
    } catch {
    }
}
class t1 {
  constructor() {
    this.isResolved = !1;
  }
  get finished() {
    return this._finished || (this._finished = this.isResolved ? Promise.resolve() : new Promise((e) => {
      this._resolve = e;
    })), this._finished;
  }
  updateFinished() {
    this._finished = this._resolve = void 0, this.isResolved = !1;
  }
  notifyFinished() {
    this.isResolved = !0, this._resolve?.();
  }
  /**
   * Allows the animation to be awaited.
   *
   * @deprecated Use `finished` instead.
   */
  then(e, n) {
    return this.finished.then(e, n);
  }
}
const Vg = (t) => t / 100;
class W0 extends t1 {
  constructor(e) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      const { motionValue: n } = this.options;
      n && n.updatedAt !== Ot.now() && this.tick(Ot.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
    }, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause(), s2(this, this.options);
  }
  initAnimation() {
    const { options: e } = this;
    n2(e);
    const { type: n = Va, repeat: s = 0, repeatDelay: o = 0, repeatType: l, velocity: c = 0 } = e;
    let { keyframes: d } = e;
    const p = n || Va;
    p !== Va && typeof d[0] != "number" && (this.mixKeyframes = no(Vg, Zd(d[0], d[1])), d = [0, 100]);
    const g = p(d === e.keyframes ? e : { ...e, keyframes: d });
    l === "mirror" && (this.mirroredGenerator = p({
      ...e,
      keyframes: [...d].reverse(),
      velocity: -c
    })), g.calculatedDuration === null && (g.calculatedDuration = e1(g));
    const { calculatedDuration: y } = g;
    this.calculatedDuration = y, this.resolvedDuration = y + o, this.totalDuration = this.resolvedDuration * (s + 1) - o, this.generator = g;
  }
  updateTime(e) {
    const n = Math.round(e - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n;
  }
  tick(e, n = !1) {
    const { generator: s, totalDuration: o, mixKeyframes: l, mirroredGenerator: c, resolvedDuration: d, calculatedDuration: p } = this;
    if (this.startTime === null)
      return s.next(0);
    const { delay: g = 0, keyframes: y, repeat: w, repeatType: S, repeatDelay: z, type: A, onUpdate: P, finalKeyframe: D } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - o / this.speed, this.startTime)), n ? this.currentTime = e : this.updateTime(e);
    const q = this.currentTime - g * (this.playbackSpeed >= 0 ? 1 : -1), H = this.playbackSpeed >= 0 ? q < 0 : q > o;
    this.currentTime = Math.max(q, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = o);
    let U = this.currentTime, _ = s;
    if (w) {
      const O = Math.min(this.currentTime, o) / d;
      let se = Math.floor(O), le = O % 1;
      !le && O >= 1 && (le = 1), le === 1 && se--, se = Math.min(se, w + 1), !!(se % 2) && (S === "reverse" ? (le = 1 - le, z && (le -= z / d)) : S === "mirror" && (_ = c)), U = jn(0, 1, le) * d;
    }
    let Z;
    H ? (this.delayState.value = y[0], Z = this.delayState) : Z = _.next(U), l && !H && (Z.value = l(Z.value));
    let { done: ee } = Z;
    !H && p !== null && (ee = this.playbackSpeed >= 0 ? this.currentTime >= o : this.currentTime <= 0);
    const L = this.holdTime === null && (this.state === "finished" || this.state === "running" && ee);
    return L && A !== Xc && (Z.value = nl(y, this.options, D, this.speed)), P && P(Z.value), L && this.finish(), Z;
  }
  /**
   * Allows the returned animation to be awaited or promise-chained. Currently
   * resolves when the animation finishes at all but in a future update could/should
   * reject if its cancels.
   */
  then(e, n) {
    return this.finished.then(e, n);
  }
  get duration() {
    return /* @__PURE__ */ jr(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: e = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ jr(e);
  }
  get time() {
    return /* @__PURE__ */ jr(this.currentTime);
  }
  set time(e) {
    e = /* @__PURE__ */ Lr(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = e, this.tick(e));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    return Ig(this.generator, this.currentTime, this.options.velocity);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(e) {
    const n = this.playbackSpeed !== e;
    n && this.driver && this.updateTime(Ot.now()), this.playbackSpeed = e, n && this.driver && (this.time = /* @__PURE__ */ jr(this.currentTime));
  }
  play() {
    if (this.isStopped)
      return;
    const { driver: e = Sg, startTime: n } = this.options;
    this.driver || (this.driver = e((o) => this.tick(o))), this.options.onPlay?.();
    const s = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = s) : this.holdTime !== null ? this.startTime = s - this.holdTime : this.startTime || (this.startTime = n ?? s), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(Ot.now()), this.holdTime = this.currentTime;
  }
  complete() {
    this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null;
  }
  finish() {
    this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.();
  }
  cancel() {
    this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.();
  }
  teardown() {
    this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null;
  }
  stopDriver() {
    this.driver && (this.driver.stop(), this.driver = void 0);
  }
  sample(e) {
    return this.startTime = 0, this.tick(e, !0);
  }
  attachTimeline(e) {
    return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), e.observe(this);
  }
}
const qg = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function Hg(t) {
  const [e, n] = t.slice(0, -1).split("(");
  if (e === "drop-shadow")
    return t;
  const [s] = n.match(Kd) || [];
  if (!s)
    return t;
  const o = n.replace(s, "");
  let l = qg.has(e) ? 1 : 0;
  return s !== n && (l *= 100), e + "(" + l + o + ")";
}
const $g = /\b([a-z-]*)\(.*?\)/gu, Qc = {
  ...yr,
  getAnimatableNone: (t) => {
    const e = t.match($g);
    return e ? e.map(Hg).join(" ") : t;
  }
}, Zc = {
  ...yr,
  getAnimatableNone: (t) => {
    const e = yr.parse(t);
    return yr.createTransformer(t)(e.map((s) => typeof s == "number" ? 0 : typeof s == "object" ? { ...s, alpha: 1 } : s));
  }
}, wp = {
  ...Vs,
  transform: Math.round
}, _g = {
  rotate: An,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: An,
  rotateX: An,
  rotateY: An,
  rotateZ: An,
  scale: v0,
  scaleX: v0,
  scaleY: v0,
  scaleZ: v0,
  skew: An,
  skewX: An,
  skewY: An,
  distance: pe,
  translateX: pe,
  translateY: pe,
  translateZ: pe,
  x: pe,
  y: pe,
  z: pe,
  perspective: pe,
  transformPerspective: pe,
  opacity: Wa,
  originX: mp,
  originY: mp,
  originZ: pe
}, G0 = {
  // Border props
  borderWidth: pe,
  borderTopWidth: pe,
  borderRightWidth: pe,
  borderBottomWidth: pe,
  borderLeftWidth: pe,
  borderRadius: pe,
  borderTopLeftRadius: pe,
  borderTopRightRadius: pe,
  borderBottomRightRadius: pe,
  borderBottomLeftRadius: pe,
  // Positioning props
  width: pe,
  maxWidth: pe,
  height: pe,
  maxHeight: pe,
  top: pe,
  right: pe,
  bottom: pe,
  left: pe,
  inset: pe,
  insetBlock: pe,
  insetBlockStart: pe,
  insetBlockEnd: pe,
  insetInline: pe,
  insetInlineStart: pe,
  insetInlineEnd: pe,
  // Spacing props
  padding: pe,
  paddingTop: pe,
  paddingRight: pe,
  paddingBottom: pe,
  paddingLeft: pe,
  paddingBlock: pe,
  paddingBlockStart: pe,
  paddingBlockEnd: pe,
  paddingInline: pe,
  paddingInlineStart: pe,
  paddingInlineEnd: pe,
  margin: pe,
  marginTop: pe,
  marginRight: pe,
  marginBottom: pe,
  marginLeft: pe,
  marginBlock: pe,
  marginBlockStart: pe,
  marginBlockEnd: pe,
  marginInline: pe,
  marginInlineStart: pe,
  marginInlineEnd: pe,
  // Typography
  fontSize: pe,
  // Misc
  backgroundPositionX: pe,
  backgroundPositionY: pe,
  ..._g,
  zIndex: wp,
  // SVG
  fillOpacity: Wa,
  strokeOpacity: Wa,
  numOctaves: wp
}, Ug = {
  ...G0,
  // Color props
  color: Et,
  backgroundColor: Et,
  outlineColor: Et,
  fill: Et,
  stroke: Et,
  // Border props
  borderColor: Et,
  borderTopColor: Et,
  borderRightColor: Et,
  borderBottomColor: Et,
  borderLeftColor: Et,
  filter: Qc,
  WebkitFilter: Qc,
  mask: Zc,
  WebkitMask: Zc
}, a2 = (t) => Ug[t], Wg = /* @__PURE__ */ new Set([Qc, Zc]);
function r1(t, e) {
  let n = a2(t);
  return Wg.has(n) || (n = yr), n.getAnimatableNone ? n.getAnimatableNone(e) : void 0;
}
function Gg(t) {
  for (let e = 1; e < t.length; e++)
    t[e] ?? (t[e] = t[e - 1]);
}
const Yi = (t) => t * 180 / Math.PI, Jc = (t) => {
  const e = Yi(Math.atan2(t[1], t[0]));
  return ed(e);
}, Yg = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
  rotate: Jc,
  rotateZ: Jc,
  skewX: (t) => Yi(Math.atan(t[1])),
  skewY: (t) => Yi(Math.atan(t[2])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2
}, ed = (t) => (t = t % 360, t < 0 && (t += 360), t), bp = Jc, kp = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]), Sp = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]), Kg = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: kp,
  scaleY: Sp,
  scale: (t) => (kp(t) + Sp(t)) / 2,
  rotateX: (t) => ed(Yi(Math.atan2(t[6], t[5]))),
  rotateY: (t) => ed(Yi(Math.atan2(-t[2], t[0]))),
  rotateZ: bp,
  rotate: bp,
  skewX: (t) => Yi(Math.atan(t[4])),
  skewY: (t) => Yi(Math.atan(t[1])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2
};
function Ya(t) {
  return t.includes("scale") ? 1 : 0;
}
function td(t, e) {
  if (!t || t === "none")
    return Ya(e);
  const n = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let s, o;
  if (n)
    s = Kg, o = n;
  else {
    const d = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    s = Yg, o = d;
  }
  if (!o)
    return Ya(e);
  const l = s[e], c = o[1].split(",").map(Qg);
  return typeof l == "function" ? l(c) : c[l];
}
const Xg = (t, e) => {
  const { transform: n = "none" } = getComputedStyle(t);
  return td(n, e);
};
function Qg(t) {
  return parseFloat(t.trim());
}
const qs = [
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY"
], hi = /* @__PURE__ */ new Set([...qs, "pathRotation"]), Cp = (t) => t === Vs || t === pe, Zg = /* @__PURE__ */ new Set(["x", "y", "z"]), Jg = qs.filter((t) => !Zg.has(t));
function ev(t) {
  const e = [];
  return Jg.forEach((n) => {
    const s = t.getValue(n);
    if (s !== void 0) {
      const o = s.get(), l = n.startsWith("scale") ? 1 : 0;
      if (o === l)
        return;
      e.push([n, o]), s.set(l);
    }
  }), e;
}
const tv = /* @__PURE__ */ new Set(["bottom", "right"]);
function zp(t, e, n, s, o, l) {
  const c = parseFloat(t);
  if (!isNaN(c))
    return c;
  const { min: d, max: p } = e()[n], g = p - d;
  return l === "border-box" ? g : g - parseFloat(s) - parseFloat(o);
}
const Ki = {
  // Dimensions
  width: ({ width: t, paddingLeft: e = "0", paddingRight: n = "0", boxSizing: s }, o) => zp(t, o, "x", e, n, s),
  height: ({ height: t, paddingTop: e = "0", paddingBottom: n = "0", boxSizing: s }, o) => zp(t, o, "y", e, n, s),
  top: ({ top: t }) => parseFloat(t),
  left: ({ left: t }) => parseFloat(t),
  bottom: ({ top: t }, e) => {
    const { y: n } = e();
    return parseFloat(t) + (n.max - n.min);
  },
  right: ({ left: t }, e) => {
    const { x: n } = e();
    return parseFloat(t) + (n.max - n.min);
  },
  // Transform
  x: ({ transform: t }) => td(t, "x"),
  y: ({ transform: t }) => td(t, "y")
};
Ki.translateX = Ki.x;
Ki.translateY = Ki.y;
const Xi = /* @__PURE__ */ new Set();
let rd = !1, nd = !1, id = !1;
function o2() {
  if (nd) {
    const t = [], e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
    Xi.forEach((o) => {
      o.needsMeasurement && (t.push(o), e.add(o.element), tv.has(o.name) && n.add(o.element));
    });
    const s = /* @__PURE__ */ new Map();
    n.forEach((o) => {
      const l = ev(o);
      l.length && (s.set(o, l), o.render());
    }), t.forEach((o) => o.measureInitialState()), e.forEach((o) => {
      o.render();
      const l = s.get(o);
      l && l.forEach(([c, d]) => {
        o.getValue(c)?.set(d);
      });
    }), t.forEach((o) => o.measureEndState()), t.forEach((o) => {
      o.suspendedScrollY !== void 0 && window.scrollTo(0, o.suspendedScrollY);
    });
  }
  nd = !1, rd = !1, Xi.forEach((t) => t.complete(id)), Xi.clear();
}
function l2() {
  Xi.forEach((t) => {
    t.readKeyframes(), t.needsMeasurement && (nd = !0);
  });
}
function rv() {
  id = !0, l2(), o2(), id = !1;
}
function nv(t, e, n) {
  if (typeof t == "string") {
    if ($d(t) || _d(t))
      return parseFloat(t);
    if (!yr.test(t) && yr.test(n))
      return r1(e, n);
  }
  return t ?? void 0;
}
class n1 {
  constructor(e, n, s, o, l, c = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = n, this.name = s, this.motionValue = o, this.element = l, this.isAsync = c;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Xi.add(this), rd || (rd = !0, tt.read(l2), tt.resolveKeyframes(o2))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, name: n, element: s, motionValue: o } = this;
    if (e[0] === null) {
      const l = o?.get(), c = e[e.length - 1];
      if (l !== void 0)
        e[0] = l;
      else if (s && n) {
        const d = nv(s.readValue(n, c), n, c);
        d !== void 0 && (e[0] = d);
      }
      e[0] === void 0 && (e[0] = c), o && l === void 0 && o.set(e[0]);
    }
    Gg(e);
  }
  setFinalKeyframe() {
  }
  measureInitialState() {
  }
  renderEndStyles() {
  }
  measureEndState() {
  }
  complete(e = !1) {
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), Xi.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Xi.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const iv = (t) => t.startsWith("--");
function u2(t, e, n) {
  iv(e) ? t.style.setProperty(e, n) : t.style[e] = n;
}
const sv = {};
function c2(t, e) {
  const n = /* @__PURE__ */ N4(t);
  return () => sv[e] ?? n();
}
const av = /* @__PURE__ */ c2(() => window.ScrollTimeline !== void 0, "scrollTimeline"), d2 = /* @__PURE__ */ c2(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Oa = ([t, e, n, s]) => `cubic-bezier(${t}, ${e}, ${n}, ${s})`, Tp = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Oa([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Oa([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Oa([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Oa([0.33, 1.53, 0.69, 0.99])
};
function h2(t, e) {
  if (t)
    return typeof t == "function" ? d2() ? J4(t, e) : "ease-out" : /* @__PURE__ */ H4(t) ? Oa(t) : Array.isArray(t) ? t.map((n) => h2(n, e) || Tp.easeOut) : Tp[t];
}
function ov(t, e, n, { delay: s = 0, duration: o = 300, repeat: l = 0, repeatType: c = "loop", ease: d = "easeOut", times: p } = {}, g = void 0) {
  const y = {
    [e]: n
  };
  p && (y.offset = p);
  const w = h2(d, o);
  Array.isArray(w) && (y.easing = w);
  const S = {
    delay: s,
    duration: o,
    easing: Array.isArray(w) ? "linear" : w,
    fill: "both",
    iterations: l + 1,
    direction: c === "reverse" ? "alternate" : "normal"
  };
  return g && (S.pseudoElement = g), t.animate(y, S);
}
function f2(t) {
  return typeof t == "function" && "applyToOptions" in t;
}
function lv({ type: t, ...e }) {
  return f2(t) && d2() ? t.applyToOptions(e) : (e.duration ?? (e.duration = 300), e.ease ?? (e.ease = "easeOut"), e);
}
class p2 extends t1 {
  constructor(e) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e)
      return;
    const { element: n, name: s, keyframes: o, pseudoElement: l, allowFlatten: c = !1, finalKeyframe: d, onComplete: p } = e;
    this.isPseudoElement = !!l, this.allowFlatten = c, this.options = e, rl(typeof e.type != "string");
    const g = lv(e);
    this.animation = ov(n, s, o, g, l), g.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !l) {
        const y = nl(o, this.options, d, this.speed);
        this.updateMotionValue && this.updateMotionValue(y), u2(n, s, y), this.animation.cancel();
      }
      p?.(), this.notifyFinished();
    }, s2(this, e, g);
  }
  play() {
    this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {
    }
  }
  stop() {
    if (this.isStopped)
      return;
    this.isStopped = !0;
    const { state: e } = this;
    e === "idle" || e === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * In this method, we commit styles back to the DOM before cancelling
   * the animation.
   *
   * This is designed to be overridden by NativeAnimationExtended, which
   * will create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to also correctly calculate velocity for any subsequent animation
   * while deferring the commit until the next animation frame.
   */
  commitStyles() {
    const e = this.options?.element;
    !this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
  }
  get duration() {
    const e = this.animation.effect?.getComputedTiming?.().duration || 0;
    return /* @__PURE__ */ jr(Number(e));
  }
  get iterationDuration() {
    const { delay: e = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ jr(e);
  }
  get time() {
    return /* @__PURE__ */ jr(Number(this.animation.currentTime) || 0);
  }
  set time(e) {
    const n = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ Lr(e), n && this.animation.pause();
  }
  /**
   * The playback speed of the animation.
   * 1 = normal speed, 2 = double speed, 0.5 = half speed.
   */
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(e) {
    e < 0 && (this.finishedTime = null), this.animation.playbackRate = e;
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(e) {
    this.manualStartTime = this.animation.startTime = e;
  }
  /**
   * Attaches a timeline to the animation, for instance the `ScrollTimeline`.
   */
  attachTimeline({
    timeline: e,
    onAttach: n,
    observe: s,
    // Deprecated rangeStart/rangeEnd from framer-motion 13.0–13.4. Removed in v14.
    ...o
  }) {
    return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, e && av() ? (this.animation.timeline = e, Object.assign(this.animation, o), n?.(this.animation), Yr) : s(this);
  }
}
const m2 = {
  anticipate: F4,
  backInOut: O4,
  circInOut: q4
};
function uv(t) {
  return t in m2;
}
function cv(t) {
  typeof t.ease == "string" && uv(t.ease) && (t.ease = m2[t.ease]);
}
const mc = 10;
class dv extends p2 {
  constructor(e) {
    cv(e), n2(e), super(e), e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime), this.options = e;
  }
  /**
   * WAAPI doesn't natively have any interruption capabilities.
   *
   * Rather than read committed styles back out of the DOM, we can
   * create a renderless JS animation and sample it twice to calculate
   * its current value, "previous" value, and therefore allow
   * Motion to calculate velocity for any subsequent animation.
   */
  updateMotionValue(e) {
    const { motionValue: n, onUpdate: s, onComplete: o, element: l, ...c } = this.options;
    if (!n)
      return;
    if (e !== void 0) {
      n.set(e);
      return;
    }
    const d = new W0({
      ...c,
      autoplay: !1
    }), p = Math.max(mc, Ot.now() - this.startTime), g = jn(0, mc, p - mc), y = d.sample(p).value, { name: w } = this.options;
    l && w && u2(l, w, y), n.setWithVelocity(d.sample(Math.max(0, p - g)).value, y, g), d.stop();
  }
}
const Mp = (t, e) => e === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && // It's animatable if we have a string
(yr.test(t) || t === "0") && // And it contains numbers and/or colors
!t.startsWith("url("));
function hv(t) {
  const e = t[0];
  if (t.length === 1)
    return !0;
  for (let n = 0; n < t.length; n++)
    if (t[n] !== e)
      return !0;
}
function fv(t, e, n, s) {
  const o = t[0];
  if (o === null)
    return !1;
  if (e === "display" || e === "visibility")
    return !0;
  const l = t[t.length - 1], c = Mp(o, e), d = Mp(l, e);
  return !c || !d ? !1 : hv(t) || (n === "spring" || f2(n)) && s;
}
function sd(t) {
  t.duration = 0, t.type = "keyframes";
}
const ad = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), pv = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function mv(t) {
  for (let e = 0; e < t.length; e++)
    if (typeof t[e] == "string" && pv.test(t[e]))
      return !0;
  return !1;
}
const Ap = /* @__PURE__ */ new Set([
  "color",
  "backgroundColor",
  "outlineColor",
  "fill",
  "stroke",
  "borderColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor"
]), gv = /* @__PURE__ */ N4(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function vv(t) {
  const { motionValue: e, name: n, repeatDelay: s, repeatType: o, damping: l, type: c, keyframes: d } = t;
  if (!n || !(ad.has(n) || Ap.has(n)))
    return !1;
  const p = e?.owner?.current;
  if (!(p instanceof HTMLElement) && !(p instanceof SVGElement))
    return !1;
  const { onUpdate: g, transformTemplate: y } = e.owner.getProps();
  return gv() && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (ad.has(n) || Ap.has(n) && mv(d)) && (n !== "transform" || !y) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !g && !s && o !== "mirror" && l !== 0 && c !== "inertia";
}
const yv = 40;
class xv extends t1 {
  constructor(e) {
    super(), this.stop = () => {
      this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
    }, this.createdAt = Ot.now();
    const { keyframes: n, name: s, motionValue: o, element: l } = e, c = e;
    c.autoplay ?? (c.autoplay = !0), c.delay ?? (c.delay = 0), c.type ?? (c.type = "keyframes"), c.repeat ?? (c.repeat = 0), c.repeatDelay ?? (c.repeatDelay = 0), c.repeatType ?? (c.repeatType = "loop");
    const d = l?.KeyframeResolver || n1;
    this.keyframeResolver = new d(n, (p, g, y) => this.onKeyframesResolved(p, g, c, !y), s, o, l), this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(e, n, s, o) {
    this.keyframeResolver = void 0;
    const { name: l, type: c, velocity: d, delay: p, isHandoff: g, onUpdate: y } = s;
    this.resolvedAt = Ot.now();
    let w = !0;
    fv(e, l, c, d) || (w = !1, (Pn.instantAnimations || !p) && y?.(nl(e, s, n)), e[0] = e[e.length - 1], sd(s), s.repeat = 0);
    const S = o ? this.resolvedAt ? this.resolvedAt - this.createdAt > yv ? this.resolvedAt : this.createdAt : this.createdAt : void 0, { onComplete: z } = s;
    s.startTime ?? (s.startTime = S), s.finalKeyframe = n, s.keyframes = e, s.onComplete = () => {
      z?.(), this.notifyFinished();
    };
    const A = w && !g && vv(s);
    let P;
    if (A) {
      s.element = s.motionValue?.owner?.current;
      try {
        P = new dv(s);
      } catch {
        P = new W0(s);
      }
    } else
      P = new W0(s);
    this.pendingTimeline && (this.stopTimeline = P.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = P;
  }
  get finished() {
    return this._animation ? this._animation.finished : super.finished;
  }
  then(e, n) {
    return this.finished.finally(e).then(() => {
    });
  }
  get animation() {
    return this._animation || (this.keyframeResolver?.resume(), rv()), this._animation;
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(e) {
    this.animation.time = e;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(e) {
    this.animation.speed = e;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(e) {
    return this._animation ? this.stopTimeline = this.animation.attachTimeline(e) : this.pendingTimeline = e, () => this.stop();
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
  }
}
function g2(t, e, n, s = 0, o = 1) {
  const l = Array.from(t).sort((g, y) => g.sortNodePosition(y)).indexOf(e), c = t.size, d = (c - 1) * s;
  return typeof n == "function" ? n(l, c) : o === 1 ? l * s : d - l * s;
}
const Ep = 30, wv = (t) => !isNaN(parseFloat(t));
class bv {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(e, n = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (s) => {
      const o = Ot.now();
      if (this.updatedAt !== o && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(s), this.current !== this.prev && (this.notifyChange(), this.dependents))
        for (const l of this.dependents)
          l.dirty();
    }, this.hasAnimated = !1, this.setCurrent(e), this.owner = n.owner;
  }
  setCurrent(e) {
    this.current = e, this.updatedAt = Ot.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = wv(this.current));
  }
  setPrevFrameValue(e = this.current) {
    this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
  }
  /**
   * Adds a function that will be notified when the `MotionValue` is updated.
   *
   * It returns a function that, when called, will cancel the subscription.
   *
   * When calling `onChange` inside a React component, it should be wrapped with the
   * `useEffect` hook. As it returns an unsubscribe function, this should be returned
   * from the `useEffect` function to ensure you don't add duplicate subscribers..
   *
   * ```jsx
   * export const MyComponent = () => {
   *   const x = useMotionValue(0)
   *   const y = useMotionValue(0)
   *   const opacity = useMotionValue(1)
   *
   *   useEffect(() => {
   *     function updateOpacity() {
   *       const maxXY = Math.max(x.get(), y.get())
   *       const newOpacity = transform(maxXY, [0, 100], [1, 0])
   *       opacity.set(newOpacity)
   *     }
   *
   *     const unsubscribeX = x.on("change", updateOpacity)
   *     const unsubscribeY = y.on("change", updateOpacity)
   *
   *     return () => {
   *       unsubscribeX()
   *       unsubscribeY()
   *     }
   *   }, [])
   *
   *   return <motion.div style={{ x }} />
   * }
   * ```
   *
   * @param subscriber - A function that receives the latest value.
   * @returns A function that, when called, will cancel this subscription.
   *
   * @deprecated
   */
  onChange(e) {
    return this.on("change", e);
  }
  on(e, n) {
    var s;
    return e === "change" ? this.onChangeSubscribe(n) : ((s = this.events)[e] || (s[e] = new $0())).add(n);
  }
  onChangeSubscribe(e) {
    const { events: n } = this;
    return !n.change && !this.changeSubscriber ? this.changeSubscriber = e : (n.change || (n.change = new $0(), n.change.add(this.changeSubscriber), this.changeSubscriber = void 0), n.change.add(e)), () => {
      this.changeSubscriber === e ? this.changeSubscriber = void 0 : n.change?.remove(e), this.stopIfUnobserved();
    };
  }
  /**
   * If we have no more change listeners by the start
   * of the next frame, stop active animations.
   */
  stopIfUnobserved() {
    tt.read(() => {
      !this.changeSubscriber && !this.events.change?.getSize() && this.stop();
    });
  }
  clearListeners() {
    this.changeSubscriber = void 0;
    for (const e in this.events)
      this.events[e].clear();
  }
  /**
   * Attaches a passive effect to the `MotionValue`.
   */
  attach(e, n) {
    this.passiveEffect = e, this.stopPassiveEffect = n;
  }
  /**
   * Sets the state of the `MotionValue`.
   *
   * @remarks
   *
   * ```jsx
   * const x = useMotionValue(0)
   * x.set(10)
   * ```
   *
   * @param latest - Latest value to set.
   * @param render - Whether to notify render subscribers. Defaults to `true`
   *
   * @public
   */
  set(e) {
    this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e);
  }
  setWithVelocity(e, n, s) {
    this.set(n), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - s;
  }
  /**
   * Set the state of the `MotionValue`, stopping any active animations,
   * effects, and resets velocity to `0`.
   */
  jump(e, n = !0) {
    this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, n && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    this.notifyChange();
  }
  notifyChange() {
    const { current: e, changeSubscriber: n } = this;
    n ? n(e) : this.events.change?.notify(e);
  }
  addDependent(e) {
    this.dependents || (this.dependents = /* @__PURE__ */ new Set()), this.dependents.add(e);
  }
  removeDependent(e) {
    this.dependents && this.dependents.delete(e);
  }
  /**
   * Returns the latest state of `MotionValue`
   *
   * @returns - The latest state of `MotionValue`
   *
   * @public
   */
  get() {
    return this.current;
  }
  /**
   * @public
   */
  getPrevious() {
    return this.prev;
  }
  /**
   * Returns the latest velocity of `MotionValue`
   *
   * @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
   *
   * @public
   */
  getVelocity() {
    const e = Ot.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > Ep)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, Ep);
    return /* @__PURE__ */ j4(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  /**
   * Registers a new animation to control this `MotionValue`. Only one
   * animation can drive a `MotionValue` at one time.
   *
   * ```jsx
   * value.start()
   * ```
   *
   * @param animation - A function that starts the provided animation
   */
  start(e) {
    return this.stop(), new Promise((n) => {
      this.hasAnimated = !0;
      let s = !1, o;
      o = e(() => {
        s = !0, this.events.animationComplete?.notify(), this.animation === o && this.clearAnimation(), n();
      }), s || (this.animation = o), this.events.animationStart?.notify();
    });
  }
  /**
   * Stop the currently active animation.
   *
   * @public
   */
  stop() {
    this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
  }
  /**
   * Returns `true` if this value is currently animating.
   *
   * @public
   */
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    this.animation = void 0;
  }
  /**
   * Destroy and clean up subscribers to this `MotionValue`.
   *
   * The `MotionValue` hooks like `useMotionValue` and `useTransform` automatically
   * handle the lifecycle of the returned `MotionValue`, so this method is only necessary if you've manually
   * created a `MotionValue` via the `motionValue` function.
   *
   * @public
   */
  destroy() {
    this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function Is(t, e) {
  return new bv(t, e);
}
function v2(t, e) {
  if (t?.inherit && e) {
    const { inherit: n, ...s } = t;
    return { ...e, ...s };
  }
  return t;
}
function i1(t, e) {
  const n = t?.[e] ?? t?.default ?? t;
  return n !== t ? v2(n, t) : n;
}
const kv = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, Sv = (t) => ({
  type: "spring",
  stiffness: 550,
  damping: t === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), Cv = {
  type: "keyframes",
  duration: 0.8
}, zv = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, Tv = (t, { keyframes: e }) => e.length > 2 ? Cv : hi.has(t) ? t.startsWith("scale") ? Sv(e[1]) : kv : zv, Mv = /* @__PURE__ */ new Set([
  "when",
  "delay",
  "delayChildren",
  "staggerChildren",
  "staggerDirection",
  "repeat",
  "repeatType",
  "repeatDelay",
  "from",
  "elapsed"
]);
function Av(t) {
  for (const e in t)
    if (!Mv.has(e))
      return !0;
  return !1;
}
const s1 = (t, e, n, s = {}, o, l) => (c) => {
  const d = i1(s, t) || {}, p = d.delay || s.delay || 0;
  let { elapsed: g = 0 } = s;
  g = g - /* @__PURE__ */ Lr(p);
  const y = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: e.getVelocity(),
    ...d,
    delay: -g,
    onUpdate: (S) => {
      e.set(S), d.onUpdate && d.onUpdate(S);
    },
    onComplete: () => {
      c(), d.onComplete && d.onComplete();
    },
    name: t,
    motionValue: e,
    element: l ? void 0 : o
  };
  Av(d) || Object.assign(y, Tv(t, y)), y.duration && (y.duration = /* @__PURE__ */ Lr(y.duration)), y.repeatDelay && (y.repeatDelay = /* @__PURE__ */ Lr(y.repeatDelay)), y.from !== void 0 && (y.keyframes[0] = y.from);
  let w = !1;
  if ((y.type === !1 || y.duration === 0 && !y.repeatDelay) && (sd(y), y.delay === 0 && (w = !0)), (Pn.instantAnimations || Pn.skipAnimations || o?.shouldSkipAnimations || d.skipAnimations) && (w = !0, sd(y), y.delay = 0), y.allowFlatten = !d.type && !d.ease, w && !l && e.get() !== void 0) {
    const S = nl(y.keyframes, d);
    if (S !== void 0) {
      tt.update(() => {
        y.onUpdate(S), y.onComplete();
      });
      return;
    }
  }
  return d.isSync ? new W0(y) : new xv(y);
}, Ev = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function Dv(t) {
  const e = Ev.exec(t);
  if (!e)
    return [,];
  const [, n, s, o] = e;
  return [`--${n ?? s}`, o];
}
function y2(t, e, n = 1) {
  const [s, o] = Dv(t);
  if (!s)
    return;
  const l = window.getComputedStyle(e).getPropertyValue(s);
  if (l) {
    const c = l.trim();
    return $d(c) ? parseFloat(c) : c;
  }
  return Yd(o) ? y2(o, e, n + 1) : o;
}
function Pv(t) {
  const e = [{}, {}];
  return t?.values.forEach((n, s) => {
    e[0][s] = n.get(), e[1][s] = n.getVelocity();
  }), e;
}
function x2(t, e, n, s) {
  const o = (l) => typeof l == "function" ? l(n !== void 0 ? n : t.custom, ...Pv(s)) : l;
  return e = o(e), typeof e == "string" && (e = t.variants && t.variants[e]), o(e);
}
function Qi(t, e, n) {
  return x2(t.getProps(), e, n, t);
}
const w2 = (t, e) => e === "exit" ? t.presenceContext?.custom : void 0, b2 = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...qs
]), Nv = (t) => Array.isArray(t);
function jv(t, e, n) {
  t.hasValue(e) ? t.getValue(e).set(n) : t.addValue(e, Is(n));
}
function Rv(t) {
  return Nv(t) ? t[t.length - 1] || 0 : t;
}
function Lv(t, e) {
  const n = Qi(t, e);
  let { transitionEnd: s = {}, transition: o = {}, ...l } = n || {};
  l = { ...l, ...s };
  for (const c in l) {
    const d = Rv(l[c]);
    jv(t, c, d);
  }
}
const Ft = (t) => !!(t && t.getVelocity);
function Iv(t) {
  return !!(Ft(t) && t.add);
}
function od(t, e) {
  const n = t.getValue("willChange");
  if (Iv(n))
    return n.add(e);
  if (!n && Pn.WillChange) {
    const s = new Pn.WillChange("auto");
    t.addValue("willChange", s), s.add(e);
  }
}
function a1(t) {
  return t.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
const Bv = "framerAppearId", k2 = "data-" + a1(Bv);
function S2(t) {
  return t.props[k2];
}
const Ov = typeof window < "u";
function Fv({ protectedKeys: t, needsAnimating: e }, n) {
  const s = n in t && !e[n];
  return e[n] = !1, s;
}
function C2(t, e, { delay: n = 0, transitionOverride: s, type: o } = {}) {
  let { transition: l, transitionEnd: c, ...d } = e;
  const p = t.getDefaultTransition();
  l = l ? v2(l, p) : p;
  const g = l?.reduceMotion, y = l?.skipAnimations;
  s && (l = s);
  const w = [], S = o && t.animationState?.getState()[o], z = l?.path;
  z && z.animateVisualElement(t, d, l, n, w);
  for (const A in d) {
    const P = t.getValue(A, t.latestValues[A] ?? null), D = d[A];
    if (D === void 0 || S && Fv(S, A))
      continue;
    const q = {
      delay: n,
      ...i1(l || {}, A)
    };
    y && (q.skipAnimations = !0);
    const H = P.get();
    if (H !== void 0 && !P.isAnimating() && !Array.isArray(D) && D === H && !q.velocity) {
      tt.update(() => P.set(D));
      continue;
    }
    let U = !1;
    if (Ov && window.MotionHandoffAnimation) {
      const ee = S2(t);
      if (ee) {
        const L = window.MotionHandoffAnimation(ee, A, tt);
        L !== null && (q.startTime = L, U = !0);
      }
    }
    od(t, A);
    const _ = g ?? t.shouldReduceMotion;
    P.start(s1(A, P, D, _ && b2.has(A) ? { type: !1 } : q, t, U));
    const Z = P.animation;
    Z && w.push(Z);
  }
  if (c) {
    const A = () => tt.update(() => {
      c && Lv(t, c);
    });
    w.length ? Promise.all(w).then(A) : A();
  }
  return w;
}
function ld(t, e, n = {}) {
  const s = Qi(t, e, w2(t, n.type)), o = n.transitionOverride || (s?.transition ?? (t.getDefaultTransition() || {})), l = () => Promise.all(s ? C2(t, s, n) : []), c = (p = 0) => {
    const { variantChildren: g } = t, { delayChildren: y = 0, staggerChildren: w, staggerDirection: S } = o, z = [];
    return g?.forEach((A) => {
      A.notify("AnimationStart", e), z.push(ld(A, e, {
        ...n,
        delay: p + (typeof y == "function" ? 0 : y) + g2(g, A, y, w, S)
      }).then(() => A.notify("AnimationComplete", e)));
    }), Promise.all(z);
  }, { when: d } = o;
  return d ? d === "beforeChildren" ? l().then(() => c()) : c().then(l) : Promise.all([l(), c(n.delay)]);
}
function Vv(t, e, n = {}) {
  return t.notify("AnimationStart", e), (Array.isArray(e) ? Promise.all(e.map((o) => ld(t, o, n))) : typeof e == "string" ? ld(t, e, n) : Promise.all(C2(t, Qi(t, e, n.custom), n))).then(() => {
    t.notify("AnimationComplete", e);
  });
}
const qv = {
  test: (t) => t === "auto",
  parse: (t) => t
}, Hv = (t) => (e) => e.test(t), $v = [Vs, pe, on, An, eg, J7, qv], Dp = (t) => $v.find(Hv(t));
function _v(t) {
  return typeof t == "number" ? t === 0 : t !== null ? t === "none" || t === "0" || _d(t) : !0;
}
const Uv = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function Wv(t, e, n) {
  let s = 0, o;
  for (; s < t.length && !o; ) {
    const l = t[s];
    typeof l == "string" && !Uv.has(l) && ag(l) && (o = t[s]), s++;
  }
  if (o && n)
    for (const l of e)
      t[l] !== o && (t[l] = r1(n, o));
}
class Gv extends n1 {
  constructor(e, n, s, o, l) {
    super(e, n, s, o, l, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, element: n, name: s } = this;
    if (!n || !n.current)
      return;
    super.readKeyframes();
    for (let y = 0; y < e.length; y++) {
      let w = e[y];
      if (typeof w == "string" && (w = w.trim(), Yd(w))) {
        const S = y2(w, n.current);
        S !== void 0 && (e[y] = S), y === e.length - 1 && (this.finalKeyframe = w);
      }
    }
    if (this.resolveNoneKeyframes(), !b2.has(s) || e.length !== 2)
      return;
    const [o, l] = e;
    if (typeof o == "number" && typeof l == "number")
      return;
    const c = Dp(o), d = Dp(l), p = pp(o), g = pp(l);
    if (p !== g && Ki[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (c !== d)
      if (Cp(c) && Cp(d))
        for (let y = 0; y < e.length; y++) {
          const w = e[y];
          typeof w == "string" && (e[y] = parseFloat(w));
        }
      else Ki[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: e, name: n } = this, s = [];
    for (let o = 0; o < e.length; o++)
      (e[o] === null || _v(e[o])) && s.push(o);
    s.length && Wv(e, s, n);
  }
  measure() {
    const { element: e, name: n } = this;
    return Ki[n](window.getComputedStyle(e.current), () => e.measureViewportBox());
  }
  measureInitialState() {
    const { element: e, unresolvedKeyframes: n, name: s } = this;
    if (!e || !e.current)
      return;
    s === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), n[0] = this.measuredOrigin;
    const o = n[n.length - 1];
    o !== void 0 && this.motionValue?.jump(o, !1);
  }
  measureEndState() {
    const { element: e, unresolvedKeyframes: n } = this;
    if (!e || !e.current)
      return;
    this.motionValue?.jump(this.measuredOrigin, !1);
    const s = n.length - 1, o = n[s];
    n[s] = this.measure(), o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o), this.removedTransforms?.length && this.removedTransforms.forEach(([l, c]) => {
      e.getValue(l).set(c);
    }), this.resolveNoneKeyframes();
  }
}
const o1 = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function N0(t) {
  return P4(t) && "offsetHeight" in t && !("ownerSVGElement" in t);
}
function l1(t) {
  return P4(t) && "ownerSVGElement" in t;
}
const ud = (t, e) => e && typeof t == "number" ? e.transform(t) : t;
function z2(t, e, n) {
  if (t == null)
    return [];
  if (t instanceof EventTarget)
    return [t];
  if (typeof t == "string") {
    let s = document;
    const o = n?.[t] ?? s.querySelectorAll(t);
    return o ? Array.from(o) : [];
  }
  return Array.from(t).filter((s) => s != null);
}
const Yv = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Kv = qs.length;
function Xv(t, e, n) {
  let s = "", o = !0;
  for (let c = 0; c < Kv; c++) {
    const d = qs[c], p = t[d];
    if (p === void 0)
      continue;
    let g = !0;
    if (typeof p == "number")
      g = p === (d.startsWith("scale") ? 1 : 0);
    else {
      const y = parseFloat(p);
      g = d.startsWith("scale") ? y === 1 : y === 0;
    }
    if (!g || n) {
      const y = ud(p, G0[d]);
      if (!g) {
        o = !1;
        const w = Yv[d] || d;
        s += `${w}(${y}) `;
      }
      n && (e[d] = y);
    }
  }
  const l = t.pathRotation;
  return l && (o = !1, s += `rotate(${ud(l, G0.pathRotation)}) `), s = s.trim(), n ? s = n(e, o ? "" : s) : o && (s = "none"), s;
}
function u1(t, e, n) {
  const { style: s, vars: o, transformOrigin: l } = t;
  let c = !1, d = !1;
  for (const p in e) {
    const g = e[p];
    if (hi.has(p)) {
      c = !0;
      continue;
    } else if (_4(p)) {
      o[p] = g;
      continue;
    } else {
      const y = ud(g, G0[p]);
      p.startsWith("origin") ? (d = !0, l[p] = y) : s[p] = y;
    }
  }
  if (e.transform || (c || n ? s.transform = Xv(e, t.transform, n) : s.transform && (s.transform = "none")), d) {
    const { originX: p = "50%", originY: g = "50%", originZ: y = 0 } = l;
    s.transformOrigin = `${p} ${g} ${y}`;
  }
}
const Qv = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Zv = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function Jv(t, e, n = 1, s = 0, o = !0) {
  t.pathLength = 1;
  const l = o ? Qv : Zv;
  t[l.offset] = `${-s}`, t[l.array] = `${e} ${n}`;
}
const T2 = [
  "transform",
  "opacity",
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function M2(t, {
  attrX: e,
  attrY: n,
  attrScale: s,
  pathLength: o,
  pathSpacing: l = 1,
  pathOffset: c = 0,
  // This is object creation, which we try to avoid per-frame.
  ...d
}, p, g, y) {
  if (u1(t, d, g), p) {
    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
    return;
  }
  t.attrs = t.style, t.style = {};
  const { attrs: w, style: S } = t;
  for (const z of T2)
    w[z] !== void 0 && (S[z] = w[z], delete w[z]);
  (S.transform || w.transformOrigin) && (S.transformOrigin = w.transformOrigin ?? "50% 50%", delete w.transformOrigin), S.transform && (S.transformBox = y?.transformBox ?? "fill-box", delete w.transformBox), e !== void 0 && (w.x = e), n !== void 0 && (w.y = n), s !== void 0 && (w.scale = s), o !== void 0 && Jv(w, o, l, c, !1);
}
function A2({ top: t, left: e, right: n, bottom: s }) {
  return {
    x: { min: e, max: n },
    y: { min: t, max: s }
  };
}
function e8({ x: t, y: e }) {
  return { top: e.min, right: t.max, bottom: e.max, left: t.min };
}
function t8(t, e) {
  if (!e)
    return t;
  const n = e({ x: t.left, y: t.top }), s = e({ x: t.right, y: t.bottom });
  return {
    top: n.y,
    left: n.x,
    bottom: s.y,
    right: s.x
  };
}
function gc(t) {
  return t === void 0 || t === 1;
}
function cd({ scale: t, scaleX: e, scaleY: n }) {
  return !gc(t) || !gc(e) || !gc(n);
}
function Ui(t) {
  return cd(t) || E2(t) || t.z || t.rotate || t.rotateX || t.rotateY || t.skewX || t.skewY;
}
function E2(t) {
  return Pp(t.x) || Pp(t.y);
}
function Pp(t) {
  return t && t !== "0%";
}
function Y0(t, e, n) {
  const s = t - n, o = e * s;
  return n + o;
}
function Np(t, e, n, s, o) {
  return o !== void 0 && (t = Y0(t, o, s)), Y0(t, n, s) + e;
}
function dd(t, e = 0, n = 1, s, o) {
  t.min = Np(t.min, e, n, s, o), t.max = Np(t.max, e, n, s, o);
}
function D2(t, { x: e, y: n }) {
  dd(t.x, e.translate, e.scale, e.originPoint), dd(t.y, n.translate, n.scale, n.originPoint);
}
const jp = 0.999999999999, Rp = 1.0000000000001;
function r8(t, e, n, s = !1) {
  const o = n.length;
  if (!o)
    return;
  e.x = e.y = 1;
  let l, c;
  for (let d = 0; d < o; d++) {
    l = n[d], c = l.projectionDelta;
    const { visualElement: p } = l.options;
    p && p.props.style && p.props.style.display === "contents" || (s && l.options.layoutScroll && l.scroll && l !== l.root && (nn(t.x, -l.scroll.offset.x), nn(t.y, -l.scroll.offset.y)), c && (e.x *= c.x.scale, e.y *= c.y.scale, D2(t, c)), s && Ui(l.latestValues) && j0(t, l.latestValues, l.layout?.layoutBox));
  }
  e.x < Rp && e.x > jp && (e.x = 1), e.y < Rp && e.y > jp && (e.y = 1);
}
function nn(t, e) {
  t.min += e, t.max += e;
}
function Lp(t, e, n, s, o = 0.5) {
  const l = Ze(t.min, t.max, o);
  dd(t, e, n, l, s);
}
function Ip(t, e) {
  return typeof t == "string" ? parseFloat(t) / 100 * (e.max - e.min) : t;
}
function j0(t, e, n) {
  const s = n ?? t;
  Lp(t.x, Ip(e.x, s.x), e.scaleX, e.scale, e.originX), Lp(t.y, Ip(e.y, s.y), e.scaleY, e.scale, e.originY);
}
function P2(t, e) {
  return A2(t8(t.getBoundingClientRect(), e));
}
function n8(t, e, n) {
  const s = P2(t, n), { scroll: o } = e;
  return o && (nn(s.x, o.offset.x), nn(s.y, o.offset.y)), s;
}
const { schedule: c1 } = /* @__PURE__ */ Z4(queueMicrotask, !1), Gr = {
  x: !1,
  y: !1
};
function N2() {
  return Gr.x || Gr.y;
}
function i8(t) {
  return t === "x" || t === "y" ? Gr[t] ? null : (Gr[t] = !0, () => {
    Gr[t] = !1;
  }) : Gr.x || Gr.y ? null : (Gr.x = Gr.y = !0, () => {
    Gr.x = Gr.y = !1;
  });
}
function j2(t, e) {
  const n = z2(t), s = new AbortController(), o = {
    passive: !0,
    ...e,
    signal: s.signal
  };
  return [n, o, () => s.abort()];
}
function s8(t) {
  return !(t.pointerType === "touch" || N2());
}
function a8(t, e, n = {}) {
  const [s, o, l] = j2(t, n);
  return s.forEach((c) => {
    let d = !1, p = !1, g;
    const y = () => {
      c.removeEventListener("pointerleave", A);
    }, w = (D) => {
      g && (g(D), g = void 0), y();
    }, S = (D) => {
      d = !1, window.removeEventListener("pointerup", S), window.removeEventListener("pointercancel", S), p && (p = !1, w(D));
    }, z = () => {
      d = !0, window.addEventListener("pointerup", S, o), window.addEventListener("pointercancel", S, o);
    }, A = (D) => {
      if (D.pointerType !== "touch") {
        if (d) {
          p = !0;
          return;
        }
        w(D);
      }
    }, P = (D) => {
      if (!s8(D))
        return;
      p = !1;
      const q = e(c, D);
      typeof q == "function" && (g = q, c.addEventListener("pointerleave", A, o));
    };
    c.addEventListener("pointerenter", P, o), c.addEventListener("pointerdown", z, o);
  }), l;
}
const R2 = (t, e) => e ? t === e ? !0 : R2(t, e.parentElement) : !1, d1 = (t) => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1, o8 = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function l8(t) {
  return o8.has(t.tagName) || t.isContentEditable === !0;
}
const u8 = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function c8(t) {
  return u8.has(t.tagName) || t.isContentEditable === !0;
}
const R0 = /* @__PURE__ */ new WeakSet();
function Bp(t) {
  return (e) => {
    e.key === "Enter" && t(e);
  };
}
function vc(t, e) {
  t.dispatchEvent(new PointerEvent("pointer" + e, { isPrimary: !0, bubbles: !0 }));
}
const d8 = (t, e) => {
  const n = t.currentTarget;
  if (!n)
    return;
  const s = Bp(() => {
    if (R0.has(n))
      return;
    vc(n, "down");
    const o = Bp(() => {
      vc(n, "up");
    }), l = () => vc(n, "cancel");
    n.addEventListener("keyup", o, e), n.addEventListener("blur", l, e);
  });
  n.addEventListener("keydown", s, e), n.addEventListener("blur", () => n.removeEventListener("keydown", s), e);
};
function Op(t) {
  return d1(t) && !N2();
}
const Fp = /* @__PURE__ */ new WeakSet();
function h8(t, e, n = {}) {
  const [s, o, l] = j2(t, n), c = (d) => {
    const p = d.currentTarget;
    if (!Op(d) || Fp.has(d))
      return;
    R0.add(p), n.stopPropagation && Fp.add(d);
    const g = e(p, d), y = { ...o, capture: !0 }, w = (A, P) => {
      window.removeEventListener("pointerup", S, y), window.removeEventListener("pointercancel", z, y), R0.has(p) && R0.delete(p), Op(A) && typeof g == "function" && g(A, { success: P });
    }, S = (A) => {
      w(A, p === window || p === document || n.useGlobalTarget || R2(p, A.target));
    }, z = (A) => {
      w(A, !1);
    };
    window.addEventListener("pointerup", S, y), window.addEventListener("pointercancel", z, y);
  };
  return s.forEach((d) => {
    (n.useGlobalTarget ? window : d).addEventListener("pointerdown", c, o), N0(d) && (d.addEventListener("focus", (g) => d8(g, o)), !l8(d) && !d.hasAttribute("tabindex") && (d.tabIndex = 0));
  }), l;
}
const L0 = /* @__PURE__ */ new WeakMap();
let I0;
const L2 = (t, e, n) => (s, o) => o && o[0] ? o[0][t + "Size"] : l1(s) && "getBBox" in s ? s.getBBox()[e] : s[n], f8 = /* @__PURE__ */ L2("inline", "width", "offsetWidth"), p8 = /* @__PURE__ */ L2("block", "height", "offsetHeight");
function m8({ target: t, borderBoxSize: e }) {
  L0.get(t)?.forEach((n) => {
    n(t, {
      get width() {
        return f8(t, e);
      },
      get height() {
        return p8(t, e);
      }
    });
  });
}
function g8(t) {
  t.forEach(m8);
}
function v8() {
  typeof ResizeObserver > "u" || (I0 = new ResizeObserver(g8));
}
function y8(t, e) {
  I0 || v8();
  const n = z2(t);
  return n.forEach((s) => {
    let o = L0.get(s);
    o || (o = /* @__PURE__ */ new Set(), L0.set(s, o)), o.add(e), I0?.observe(s);
  }), () => {
    n.forEach((s) => {
      const o = L0.get(s);
      o?.delete(e), o?.size || I0?.unobserve(s);
    });
  };
}
const B0 = /* @__PURE__ */ new Set();
let Ps;
function x8() {
  Ps = () => {
    const t = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    B0.forEach((e) => e(t));
  }, window.addEventListener("resize", Ps);
}
function w8(t) {
  return B0.add(t), Ps || x8(), () => {
    B0.delete(t), !B0.size && typeof Ps == "function" && (window.removeEventListener("resize", Ps), Ps = void 0);
  };
}
function Vp(t, e) {
  return typeof t == "function" ? w8(t) : y8(t, e);
}
function b8(t) {
  return l1(t) && t.tagName === "svg";
}
const qp = (t) => typeof t == "number" ? t : parseFloat(t), Hp = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Ns = () => ({
  x: Hp(),
  y: Hp()
}), $p = () => ({ min: 0, max: 0 }), Tt = () => ({
  x: $p(),
  y: $p()
}), k8 = /* @__PURE__ */ new WeakMap();
function il(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
function Ka(t) {
  return typeof t == "string" || Array.isArray(t);
}
const h1 = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], _p = ["initial", ...h1];
function sl(t) {
  if (il(t.animate))
    return !0;
  for (let e = 0; e < _p.length; e++)
    if (Ka(t[_p[e]]))
      return !0;
  return !1;
}
function I2(t) {
  return !!(sl(t) || t.variants);
}
function S8(t, e, n) {
  for (const s in e) {
    const o = e[s], l = n[s];
    if (Ft(o))
      t.addValue(s, o);
    else if (Ft(l))
      t.addValue(s, Is(o, { owner: t }));
    else if (l !== o)
      if (t.hasValue(s)) {
        const c = t.getValue(s);
        c.liveStyle === !0 ? c.jump(o) : c.hasAnimated || c.set(o);
      } else {
        const c = t.getStaticValue(s);
        t.addValue(s, Is(c !== void 0 ? c : o, { owner: t }));
      }
  }
  for (const s in n)
    e[s] === void 0 && t.removeValue(s);
  return e;
}
const hd = { current: null }, B2 = { current: !1 }, C8 = typeof window < "u";
function z8() {
  if (B2.current = !0, !!C8)
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"), e = () => hd.current = t.matches;
      t.addEventListener("change", e), e();
    } else
      hd.current = !1;
}
const Up = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let K0 = {};
function O2(t) {
  K0 = t;
}
function T8() {
  return K0;
}
class M8 {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(e, n, s) {
    return {};
  }
  constructor({ parent: e, props: n, presenceContext: s, reducedMotionConfig: o, skipAnimations: l, blockInitialAnimation: c, visualState: d }, p = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = n1, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const z = Ot.now();
      this.renderScheduledAt < z && (this.renderScheduledAt = z, tt.render(this.render, !1, !0));
    };
    const { latestValues: g, renderState: y } = d;
    this.latestValues = g, this.baseTarget = { ...g }, this.initialValues = n.initial ? { ...g } : {}, this.renderState = y, this.parent = e, this.props = n, this.presenceContext = s, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = o, this.skipAnimationsConfig = l, this.options = p, this.blockInitialAnimation = !!c, this.isControllingVariants = sl(n), this.isVariantNode = I2(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
    const { willChange: w, ...S } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const z in S) {
      const A = S[z];
      g[z] !== void 0 && Ft(A) && A.set(g[z]);
    }
  }
  mount(e) {
    if (this.hasBeenMounted)
      for (const n in this.initialValues)
        this.values.get(n)?.jump(this.initialValues[n]), this.latestValues[n] = this.initialValues[n];
    if (this.current = e, k8.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.isVariantNode && !this.isControllingVariants) {
      let n = this;
      do
        n = n.props.inherit !== !1 && n.parent;
      while (n && !n.isVariantNode);
      if (n) {
        const { variantChildren: s } = n;
        s.add(this), this.removeFromVariantTree = () => s.delete(this);
      }
    }
    this.values.forEach((n, s) => this.bindToMotionValue(s, n)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (B2.current || z8(), this.shouldReduceMotion = hd.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    this.projection && this.projection.unmount(), fi(this.notifyUpdate), fi(this.render), this.valueSubscriptions.forEach((e) => e()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
    for (const e in this.events)
      this.events[e].clear();
    for (const e in this.features) {
      const n = this.features[e];
      n && (n.unmount(), n.isMounted = !1);
    }
    this.current = null;
  }
  addChild(e) {
    this.children.add(e), this.enteringChildren ?? (this.enteringChildren = /* @__PURE__ */ new Set()), this.enteringChildren.add(e);
  }
  removeChild(e) {
    this.children.delete(e), this.enteringChildren && this.enteringChildren.delete(e);
  }
  bindToMotionValue(e, n) {
    if (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(), n.accelerate && ad.has(e) && this.current instanceof HTMLElement) {
      const { factory: c, keyframes: d, times: p, ease: g, duration: y } = n.accelerate, w = new p2({
        element: this.current,
        name: e,
        keyframes: d,
        times: p,
        ease: g,
        duration: /* @__PURE__ */ Lr(y)
      }), S = c(w);
      this.valueSubscriptions.set(e, () => {
        S(), w.cancel();
      });
      return;
    }
    const s = hi.has(e);
    s && this.onBindTransform && this.onBindTransform();
    const o = n.on("change", (c) => {
      this.latestValues[e] = c, this.props.onUpdate && tt.preRender(this.notifyUpdate), s && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
    });
    let l;
    typeof window < "u" && window.MotionCheckAppearSync && (l = window.MotionCheckAppearSync(this, e, n)), this.valueSubscriptions.set(e, () => {
      o(), l && l();
    });
  }
  sortNodePosition(e) {
    return !this.current || !e.current || !this.sortInstanceNodePosition || this.type !== e.type ? 0 : this.sortInstanceNodePosition(this.current, e.current);
  }
  updateFeatures() {
    let e = "animation";
    for (e in K0) {
      const n = K0[e];
      if (!n)
        continue;
      const { isEnabled: s, Feature: o } = n;
      if (!this.features[e] && o && s(this.props) && (this.features[e] = new o(this)), this.features[e]) {
        const l = this.features[e];
        l.isMounted ? l.update() : (l.mount(), l.isMounted = !0);
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  /**
   * Measure the current viewport box with or without transforms.
   * Only measures axis-aligned boxes, rotate and skew must be manually
   * removed with a re-render to work.
   */
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Tt();
  }
  getStaticValue(e) {
    return this.latestValues[e];
  }
  setStaticValue(e, n) {
    this.latestValues[e] = n;
  }
  /**
   * Update the provided props. Ensure any newly-added motion values are
   * added to our map, old ones removed, and listeners updated.
   */
  update(e, n) {
    (e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = e, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
    for (let s = 0; s < Up.length; s++) {
      const o = Up[s];
      this.propEventSubscriptions[o] && (this.propEventSubscriptions[o](), delete this.propEventSubscriptions[o]);
      const l = "on" + o, c = e[l];
      c && (this.propEventSubscriptions[o] = this.on(o, c));
    }
    this.prevMotionValues = S8(this, this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  /**
   * Returns the variant definition with a given name.
   */
  getVariant(e) {
    return this.props.variants ? this.props.variants[e] : void 0;
  }
  /**
   * Returns the defined default transition on this component.
   */
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  /**
   * Add a motion value and bind it to this visual element.
   */
  addValue(e, n) {
    const s = this.values.get(e);
    if (n !== s) {
      s && this.removeValue(e), this.bindToMotionValue(e, n), this.values.set(e, n);
      const o = n.get();
      o !== void 0 && (this.latestValues[e] = o);
    }
  }
  /**
   * Remove a motion value and unbind any active subscriptions.
   */
  removeValue(e) {
    this.values.delete(e);
    const n = this.valueSubscriptions.get(e);
    n && (n(), this.valueSubscriptions.delete(e)), delete this.latestValues[e], this.removeValueFromRenderState(e, this.renderState);
  }
  /**
   * Check whether we have a motion value for this key
   */
  hasValue(e) {
    return this.values.has(e);
  }
  getValue(e, n) {
    if (this.props.values && this.props.values[e])
      return this.props.values[e];
    let s = this.values.get(e);
    return s === void 0 && n !== void 0 && (s = Is(n ?? this.getDefaultValue?.(e), {
      owner: this
    }), this.addValue(e, s)), s;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(e, n) {
    let s = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
    return s != null && (typeof s == "string" && ($d(s) || _d(s)) ? s = parseFloat(s) : (
      /**
       * If the value as read isn't animatable (e.g. "none") but
       * the target is, derive an animatable none from the target.
       * A value is animatable if it's a number or contains a
       * number or color, which is cheaper to check than trying
       * every value type in turn.
       */
      typeof s != "number" && !yr.test(s) && yr.test(n) && (s = r1(e, n))
    ), this.setBaseTarget(e, Ft(s) ? s.get() : s)), Ft(s) ? s.get() : s;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(e, n) {
    this.baseTarget[e] = n;
  }
  on(e, n) {
    return this.events[e] || (this.events[e] = new $0()), this.events[e].add(n);
  }
  notify(e, ...n) {
    this.events[e] && this.events[e].notify(...n);
  }
  scheduleRenderMicrotask() {
    c1.render(this.render);
  }
}
class F2 extends M8 {
  constructor() {
    super(...arguments), this.KeyframeResolver = Gv;
  }
  sortInstanceNodePosition(e, n) {
    return e.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(e, n) {
    const s = e.style;
    return s ? s[n] : void 0;
  }
  removeValueFromRenderState(e, { vars: n, style: s }) {
    delete n[e], delete s[e];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: e } = this.props;
    Ft(e) && (this.childSubscription = e.on("change", (n) => {
      this.current && (this.current.textContent = `${n}`);
    }));
  }
}
class yi {
  constructor(e) {
    this.isMounted = !1, this.node = e;
  }
  update() {
  }
}
function V2(t, { style: e, vars: n }, s, o) {
  const l = t.style;
  let c;
  for (c in e)
    l[c] = e[c];
  o?.applyProjectionStyles(l, s);
  for (c in n)
    l.setProperty(c, n[c]);
}
const Xa = {};
function q2(t, { layout: e, layoutId: n }) {
  return hi.has(t) || t.startsWith("origin") || (e || n !== void 0) && (!!Xa[t] || t === "opacity");
}
function f1(t, e, n) {
  const s = t.style, o = e?.style, l = {};
  if (!s)
    return l;
  for (const c in s)
    (Ft(s[c]) || o && Ft(o[c]) || q2(c, t) || n?.getValue(c)?.liveStyle !== void 0) && (l[c] = s[c]);
  return l;
}
function A8(t) {
  return window.getComputedStyle(t);
}
class E8 extends F2 {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = V2;
  }
  mount(e) {
    rl(!!e.style), super.mount(e);
  }
  readValueFromInstance(e, n) {
    if (hi.has(n))
      return this.projection?.isProjecting ? Ya(n) : Xg(e, n);
    {
      const s = A8(e), o = (_4(n) ? s.getPropertyValue(n) : s[n]) || 0;
      return typeof o == "string" ? o.trim() : o;
    }
  }
  measureInstanceViewportBox(e, { transformPagePoint: n }) {
    return P2(e, n);
  }
  build(e, n, s) {
    u1(e, n, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(e, n, s) {
    return f1(e, n, s);
  }
}
const H2 = /* @__PURE__ */ new Set([
  "baseFrequency",
  "diffuseConstant",
  "kernelMatrix",
  "kernelUnitLength",
  "keySplines",
  "keyTimes",
  "limitingConeAngle",
  "markerHeight",
  "markerWidth",
  "numOctaves",
  "targetX",
  "targetY",
  "surfaceScale",
  "specularConstant",
  "specularExponent",
  "stdDeviation",
  "tableValues",
  "viewBox",
  "gradientTransform",
  "pathLength",
  "startOffset",
  "textLength",
  "lengthAdjust"
]), $2 = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function D8(t, e, n, s) {
  V2(t, e, void 0, s);
  for (const o in e.attrs)
    t.setAttribute(H2.has(o) ? o : a1(o), e.attrs[o]);
}
function _2(t, e, n) {
  const s = f1(t, e, n);
  for (const o in t)
    if (Ft(t[o]) || Ft(e[o])) {
      const l = qs.indexOf(o) !== -1 ? "attr" + o.charAt(0).toUpperCase() + o.substring(1) : o;
      s[l] = t[o];
    }
  return s;
}
class P8 extends F2 {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Tt;
  }
  getBaseTargetFromProps(e, n) {
    return hi.has(n) ? super.getBaseTargetFromProps(e, n) ?? Ya(n) : e[n];
  }
  /**
   * An independent transform's origin is never read from the DOM, so it
   * starts from its latest or default value and renders on mount.
   */
  getDefaultValue(e) {
    return hi.has(e) ? this.latestValues[e] ?? Ya(e) : void 0;
  }
  readValueFromInstance(e, n) {
    if (hi.has(n)) {
      const s = a2(n);
      return s && s.default || 0;
    }
    if (T2.includes(n)) {
      const o = getComputedStyle(e)[n];
      if (typeof o == "string" && o)
        return o.trim();
    }
    return n = H2.has(n) ? n : a1(n), e.getAttribute(n);
  }
  scrapeMotionValuesFromProps(e, n, s) {
    return _2(e, n, s);
  }
  build(e, n, s) {
    M2(e, n, this.isSVGTag, s.transformTemplate, s.style);
  }
  renderInstance(e, n, s, o) {
    D8(e, n, s, o);
  }
  mount(e) {
    this.isSVGTag = $2(e.tagName), super.mount(e);
  }
}
function U2(t, e) {
  if (!Array.isArray(e))
    return !1;
  const n = e.length;
  if (n !== t.length)
    return !1;
  for (let s = 0; s < n; s++)
    if (e[s] !== t[s])
      return !1;
  return !0;
}
const N8 = [...h1].reverse();
function j8(t) {
  let e = (d) => Promise.all(d.map(({ animation: p, options: g }) => Vv(t, p, g))), n = Wp(), s = !0, o = !1;
  function l(d) {
    const { props: p, parent: g, manuallyAnimateOnMount: y } = t, w = s || o, S = [], z = /* @__PURE__ */ new Set();
    let A = {}, P = 1 / 0, D = t;
    do
      D = D.props.inherit !== !1 && D.parent;
    while (D && !D.isControllingVariants);
    if (N8.forEach((H, U) => {
      const _ = n[H], Z = p[H], ee = D && D.props[H], L = Z !== void 0 ? Z : Ka(ee) || ee === !1 ? ee : void 0, O = Ka(L), se = H === d ? _.isActive : null;
      se === !1 && (P = U);
      const le = O && Z === void 0 && !(w && y);
      if (_.protectedKeys = { ...A }, !_.isActive && se === null || !L && !_.prevProp || il(L) || typeof L == "boolean")
        return;
      if (H === "exit" && _.isActive && se !== !0) {
        A = {
          ...A,
          ..._.prevResolvedValues
        };
        return;
      }
      const Pe = R8(_.prevProp, L);
      let Te = Pe || O && (se && !le || U > P), Ne = !1;
      const qe = Array.isArray(L) ? L : [L];
      let He = {};
      if (se !== !1)
        for (const Se of qe) {
          const { transition: te, transitionEnd: me, ...oe } = Qi(t, Se, w2(t, H)) || {};
          He = {
            ...He,
            ...oe,
            ...me
          };
        }
      const { prevResolvedValues: Ye } = _;
      for (const Se in { ...Ye, ...He }) {
        if (Se in A)
          continue;
        const te = He[Se], me = Ye[Se], oe = Array.isArray(te) && Array.isArray(me) ? !U2(te, me) || Pe : te !== me;
        if (oe && te == null)
          z.add(Se);
        else if (oe || te !== void 0 && z.has(Se)) {
          Te = !0, z.delete(Se) && (Ne = !0), _.needsAnimating[Se] = !0;
          const I = t.getValue(Se);
          I && (I.liveStyle = !1);
        } else
          _.protectedKeys[Se] = !0;
      }
      if (_.prevProp = L, _.prevResolvedValues = He, _.isActive && (A = { ...A, ...He }), Te && (!(le && Pe) || Ne))
        for (const Se of qe) {
          const te = { type: H };
          if (typeof Se == "string" && w && y && g?.enteringChildren) {
            const me = Qi(g, Se)?.transition?.delayChildren;
            te.delay = g2(g.enteringChildren, t, me);
          }
          S.push({ animation: Se, options: te });
        }
    }), z.size) {
      const { initial: H } = p, U = {}, _ = typeof H != "boolean" && Qi(t, Array.isArray(H) ? H[0] : H, t.presenceContext?.custom);
      _ && _.transition && (U.transition = _.transition), z.forEach((Z) => {
        const ee = t.getValue(Z);
        ee && (ee.liveStyle = !0);
        const L = _ && !Array.isArray(H) ? _[Z] : void 0, O = t.getBaseTargetFromProps(p, Z);
        U[Z] = (L !== void 0 ? L : O !== void 0 && !Ft(O) ? O : t.initialValues[Z] === void 0 ? t.baseTarget[Z] : void 0) ?? null;
      }), S.push({ animation: U });
    }
    const q = w && t.blockInitialAnimation || s && !y && (p.initial === !1 || p.initial === p.animate);
    return s = o = !1, !q && S.length ? e(S) : Promise.resolve();
  }
  function c(d, p) {
    if (n[d].isActive === p)
      return Promise.resolve();
    t.variantChildren?.forEach((y) => y.animationState?.setActive(d, p)), n[d].isActive = p;
    const g = l(d);
    for (const y in n)
      n[y].protectedKeys = {};
    return g;
  }
  return {
    animateChanges: l,
    setActive: c,
    /**
     * Allows tests to inject a mocked animate function.
     * @internal
     */
    setAnimateFunction: (d) => {
      e = d(t);
    },
    getState: () => n,
    reset: () => {
      n = Wp(), o = !0;
    }
  };
}
function R8(t, e) {
  return typeof e == "string" ? e !== t : Array.isArray(e) ? !U2(e, t) : !1;
}
function Wp() {
  const t = {};
  for (const e of h1)
    t[e] = {
      isActive: e === "animate",
      protectedKeys: {},
      needsAnimating: {},
      prevResolvedValues: {}
    };
  return t;
}
function fd(t, e) {
  t.min = e.min, t.max = e.max;
}
function Wr(t, e) {
  fd(t.x, e.x), fd(t.y, e.y);
}
function Gp(t, e) {
  t.translate = e.translate, t.scale = e.scale, t.originPoint = e.originPoint, t.origin = e.origin;
}
const W2 = 1e-4, L8 = 1 - W2, I8 = 1 + W2, G2 = 0.01, B8 = 0 - G2, O8 = 0 + G2;
function Qt(t) {
  return t.max - t.min;
}
function F8(t, e, n) {
  return Math.abs(t - e) <= n;
}
function Yp(t, e, n, s = 0.5) {
  t.origin = s, t.originPoint = Ze(e.min, e.max, t.origin), t.scale = Qt(n) / Qt(e), t.translate = Ze(n.min, n.max, t.origin) - t.originPoint, (t.scale >= L8 && t.scale <= I8 || isNaN(t.scale)) && (t.scale = 1), (t.translate >= B8 && t.translate <= O8 || isNaN(t.translate)) && (t.translate = 0);
}
function qa(t, e, n, s) {
  Yp(t.x, e.x, n.x, s ? s.originX : void 0), Yp(t.y, e.y, n.y, s ? s.originY : void 0);
}
function Kp(t, e, n, s = 0) {
  const o = s ? Ze(n.min, n.max, s) : n.min;
  t.min = o + e.min, t.max = t.min + Qt(e);
}
function V8(t, e, n, s) {
  Kp(t.x, e.x, n.x, s?.x), Kp(t.y, e.y, n.y, s?.y);
}
function Xp(t, e, n, s = 0) {
  const o = s ? Ze(n.min, n.max, s) : n.min;
  t.min = e.min - o, t.max = t.min + Qt(e);
}
function X0(t, e, n, s) {
  Xp(t.x, e.x, n.x, s?.x), Xp(t.y, e.y, n.y, s?.y);
}
function Qp(t, e, n, s, o) {
  return t -= e, t = Y0(t, 1 / n, s), o !== void 0 && (t = Y0(t, 1 / o, s)), t;
}
function q8(t, e = 0, n = 1, s = 0.5, o, l = t, c = t) {
  if (on.test(e) && (e = parseFloat(e), e = Ze(c.min, c.max, e / 100) - c.min), typeof e != "number")
    return;
  let d = Ze(l.min, l.max, s);
  t === l && (d -= e), t.min = Qp(t.min, e, n, d, o), t.max = Qp(t.max, e, n, d, o);
}
function Zp(t, e, [n, s, o], l, c) {
  q8(t, e[n], e[s], e[o], e.scale, l, c);
}
const H8 = ["x", "scaleX", "originX"], $8 = ["y", "scaleY", "originY"];
function Jp(t, e, n, s) {
  Zp(t.x, e, H8, n ? n.x : void 0, s ? s.x : void 0), Zp(t.y, e, $8, n ? n.y : void 0, s ? s.y : void 0);
}
function em(t) {
  return t.translate === 0 && t.scale === 1;
}
function Y2(t) {
  return em(t.x) && em(t.y);
}
function tm(t, e) {
  return t.min === e.min && t.max === e.max;
}
function _8(t, e) {
  return tm(t.x, e.x) && tm(t.y, e.y);
}
function rm(t, e) {
  return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max);
}
function K2(t, e) {
  return rm(t.x, e.x) && rm(t.y, e.y);
}
function nm(t) {
  return Qt(t.x) / Qt(t.y);
}
function im(t, e) {
  return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint;
}
function rn(t) {
  return [t("x"), t("y")];
}
function sm(t, e) {
  return e.max === e.min ? 0 : t / (e.max - e.min) * 100;
}
const La = {
  correct: (t, e) => {
    if (!e.target)
      return t;
    if (typeof t == "string")
      if (pe.test(t))
        t = parseFloat(t);
      else
        return t;
    const n = sm(t, e.target.x), s = sm(t, e.target.y);
    return `${n}% ${s}%`;
  }
}, U8 = {
  correct: (t, { treeScale: e, projectionDelta: n }) => {
    const s = t, o = yr.parse(t);
    if (o.length > 5)
      return s;
    const l = yr.createTransformer(t), c = typeof o[0] != "number" ? 1 : 0, d = n.x.scale * e.x, p = n.y.scale * e.y;
    o[0 + c] /= d, o[1 + c] /= p;
    const g = Ze(d, p, 0.5);
    return typeof o[2 + c] == "number" && (o[2 + c] /= g), typeof o[3 + c] == "number" && (o[3 + c] /= g), l(o);
  }
};
function W8(t, e, n) {
  let s = "";
  const o = t.x.translate / e.x, l = t.y.translate / e.y, c = n?.z || 0;
  if ((o || l || c) && (s = `translate3d(${o}px, ${l}px, ${c}px) `), (e.x !== 1 || e.y !== 1) && (s += `scale(${1 / e.x}, ${1 / e.y}) `), n) {
    const { transformPerspective: g, rotate: y, pathRotation: w, rotateX: S, rotateY: z, skewX: A, skewY: P } = n;
    g && (s = `perspective(${g}px) ${s}`), y && (s += `rotate(${y}deg) `), w && (s += `rotate(${w}deg) `), S && (s += `rotateX(${S}deg) `), z && (s += `rotateY(${z}deg) `), A && (s += `skewX(${A}deg) `), P && (s += `skewY(${P}deg) `);
  }
  const d = t.x.scale * e.x, p = t.y.scale * e.y;
  return (d !== 1 || p !== 1) && (s += `scale(${d}, ${p})`), s || "none";
}
const G8 = o1.length, am = (t) => typeof t == "number" || pe.test(t);
function Y8(t, e, n, s, o, l) {
  o ? (t.opacity = Ze(0, n.opacity ?? 1, K8(s)), t.opacityExit = Ze(e.opacity ?? 1, 0, X8(s))) : l && (t.opacity = Ze(e.opacity ?? 1, n.opacity ?? 1, s));
  for (let c = 0; c < G8; c++) {
    const d = o1[c];
    let p = om(e, d), g = om(n, d);
    if (p === void 0 && g === void 0)
      continue;
    p || (p = 0), g || (g = 0), p === 0 || g === 0 || am(p) === am(g) ? (t[d] = Math.max(Ze(qp(p), qp(g), s), 0), (on.test(g) || on.test(p)) && (t[d] += "%")) : t[d] = g;
  }
  (e.rotate || n.rotate) && (t.rotate = Ze(e.rotate || 0, n.rotate || 0, s));
}
function om(t, e) {
  return t[e] !== void 0 ? t[e] : t.borderRadius;
}
const K8 = /* @__PURE__ */ X2(0, 0.5, V4), X8 = /* @__PURE__ */ X2(0.5, 0.95, Yr);
function X2(t, e, n) {
  return (s) => s < t ? 0 : s > e ? 1 : n(/* @__PURE__ */ Ua(t, e, s));
}
function Q8(t, e, n) {
  const s = Ft(t) ? t : Is(t);
  return s.start(s1("", s, e, n)), s.animation;
}
function Qa(t, e, n, s = { passive: !0 }) {
  return t.addEventListener(e, n, s), () => t.removeEventListener(e, n, s);
}
const Z8 = (t, e) => t.depth - e.depth;
class J8 {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(e) {
    Hd(this.children, e), this.isDirty = !0;
  }
  remove(e) {
    H0(this.children, e), this.isDirty = !0;
  }
  forEach(e) {
    this.isDirty && this.children.sort(Z8), this.isDirty = !1, this.children.forEach(e);
  }
}
function ey(t, e) {
  const n = Ot.now(), s = ({ timestamp: o }) => {
    const l = o - n;
    l >= e && (fi(s), t(l - e));
  };
  return tt.setup(s, !0), () => fi(s);
}
function O0(t) {
  return Ft(t) ? t.get() : t;
}
class ty {
  constructor() {
    this.members = [];
  }
  add(e) {
    Hd(this.members, e);
    for (let n = this.members.length - 1; n >= 0; n--) {
      const s = this.members[n];
      if (s === e || s === this.lead || s === this.prevLead)
        continue;
      const o = s.instance;
      (!o || o.isConnected === !1) && !s.snapshot && (H0(this.members, s), s.unmount());
    }
    e.scheduleRender();
  }
  remove(e) {
    if (H0(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(e) {
    for (let n = this.members.indexOf(e) - 1; n >= 0; n--) {
      const s = this.members[n];
      if (s.isPresent !== !1 && s.instance?.isConnected !== !1)
        return this.promote(s), !0;
    }
    return !1;
  }
  promote(e, n) {
    const s = this.lead;
    if (e !== s && (this.prevLead = s, this.lead = e, e.show(), s)) {
      s.updateSnapshot(), e.scheduleRender();
      const { layoutDependency: o } = s.options, { layoutDependency: l } = e.options;
      (o === void 0 || o !== l) && (e.resumeFrom = s, n && (s.preserveOpacity = !0), s.snapshot && (e.snapshot = s.snapshot, e.snapshot.latestValues = s.animationValues || s.latestValues), e.root?.isUpdating && (e.isLayoutDirty = !0)), e.options.crossfade === !1 && s.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((e) => {
      e.options.onExitComplete?.(), e.resumingFrom?.options.onExitComplete?.();
    });
  }
  scheduleRender() {
    this.members.forEach((e) => e.instance && e.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    this.lead?.snapshot && (this.lead.snapshot = void 0);
  }
}
const ry = {
  borderRadius: {
    ...La,
    applyTo: [...o1]
  },
  borderTopLeftRadius: La,
  borderTopRightRadius: La,
  borderBottomLeftRadius: La,
  borderBottomRightRadius: La,
  boxShadow: U8
}, F0 = {
  /**
   * Global flag as to whether the tree has animated since the last time
   * we resized the window
   */
  hasAnimatedSinceResize: !0,
  /**
   * We set this to true once, on the first update. Any nodes added to the tree beyond that
   * update will be given a `data-projection-id` attribute.
   */
  hasEverUpdated: !1
};
Object.assign(Xa, {
  ...ry,
  ...Xa
});
const yc = ["", "X", "Y", "Z"], ny = 1e3;
let iy = 0;
function xc(t, e, n, s) {
  const { latestValues: o } = e;
  o[t] && (n[t] = o[t], e.setStaticValue(t, 0), s && (s[t] = 0));
}
function Q2(t) {
  if (t.hasCheckedOptimisedAppear = !0, t.root === t)
    return;
  const { visualElement: e } = t.options;
  if (!e)
    return;
  const n = S2(e);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: o, layoutId: l } = t.options;
    window.MotionCancelOptimisedAnimation(n, "transform", tt, !(o || l));
  }
  const { parent: s } = t;
  s && !s.hasCheckedOptimisedAppear && Q2(s);
}
function Z2({ attachResizeListener: t, defaultParent: e, measureScroll: n, checkIsScrollRoot: s, resetTransform: o }) {
  return class {
    constructor(c = {}, d = e?.()) {
      this.id = iy++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(oy), this.nodes.forEach(py), this.nodes.forEach(my), this.nodes.forEach(ly);
      }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = c, this.root = d ? d.root || d : this, this.path = d ? [...d.path, d] : [], this.parent = d, this.depth = d ? d.depth + 1 : 0;
      for (let p = 0; p < this.path.length; p++)
        this.path[p].shouldResetTransform = !0;
      this.root === this && (this.nodes = new J8());
    }
    addEventListener(c, d) {
      return this.eventHandlers.has(c) || this.eventHandlers.set(c, new $0()), this.eventHandlers.get(c).add(d);
    }
    notifyListeners(c, ...d) {
      const p = this.eventHandlers.get(c);
      p && p.notify(...d);
    }
    hasListeners(c) {
      return this.eventHandlers.has(c);
    }
    /**
     * Lifecycles
     */
    mount(c) {
      if (this.instance)
        return;
      this.isSVG = l1(c) && !b8(c), this.instance = c;
      const { layoutId: d, layout: p, visualElement: g } = this.options;
      if (g && !g.current && g.mount(c), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (p || d) && (this.isLayoutDirty = !0), t) {
        let y, w = 0;
        const S = () => this.root.updateBlockedByResize = !1;
        tt.read(() => {
          w = window.innerWidth;
        }), t(c, () => {
          const z = window.innerWidth;
          z !== w && (w = z, this.root.updateBlockedByResize = !0, y && y(), y = ey(S, 250), F0.hasAnimatedSinceResize && (F0.hasAnimatedSinceResize = !1, this.nodes.forEach(cm)));
        });
      }
      d && this.root.registerSharedNode(d, this), this.options.animate !== !1 && g && (d || p) && this.addEventListener("didUpdate", ({ delta: y, hasLayoutChanged: w, hasRelativeLayoutChanged: S, layout: z }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const A = this.options.transition || g.getDefaultTransition() || wy, { onLayoutAnimationStart: P, onLayoutAnimationComplete: D } = g.getProps(), q = !this.targetLayout || !K2(this.targetLayout, z), H = !w && S;
        if (this.options.layoutRoot || this.resumeFrom || H || w && (q || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const U = {
            ...i1(A, "layout"),
            onPlay: P,
            onComplete: D
          };
          (g.shouldReduceMotion || this.options.layoutRoot) && (U.delay = 0, U.type = !1), this.startAnimation(U), this.setAnimationOrigin(y, H, U.path);
        } else
          w || cm(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = z;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const c = this.getStack();
      c && c.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), fi(this.updateProjection);
    }
    // only on the root
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1;
    }
    // Note: currently only running on root node
    startUpdate() {
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(gy), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: c } = this.options;
      return c && c.getProps().transformTemplate;
    }
    willUpdate(c = !0) {
      if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Q2(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let y = 0; y < this.path.length; y++) {
        const w = this.path[y];
        w.shouldResetTransform = !0, (typeof w.latestValues.x == "string" || typeof w.latestValues.y == "string") && (w.isLayoutDirty = !0), w.updateScroll("snapshot"), w.options.layoutRoot && w.willUpdate(!1);
      }
      const { layoutId: d, layout: p } = this.options;
      if (d === void 0 && !p)
        return;
      const g = this.getTransformTemplate();
      this.prevTransformTemplateValue = g ? g(this.latestValues, "") : void 0, this.updateSnapshot(), c && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const p = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), p && this.nodes.forEach(cy), this.nodes.forEach(lm);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(um);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(dy), this.nodes.forEach(hy), this.nodes.forEach(fy), this.nodes.forEach(sy), this.nodes.forEach(ay)) : this.nodes.forEach(um), this.clearAllSnapshots();
      const d = Ot.now();
      Mt.delta = jn(0, 1e3 / 60, d - Mt.timestamp), Mt.timestamp = d, Mt.isProcessing = !0, hc.update.process(Mt), hc.preRender.process(Mt), hc.render.process(Mt), Mt.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, c1.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(uy), this.sharedNodes.forEach(vy);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, tt.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      tt.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !Qt(this.snapshot.measuredBox.x) && !Qt(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let p = 0; p < this.path.length; p++)
          this.path[p].updateScroll();
      const c = this.layout;
      this.layout = this.measure(!1), this.layoutCorrected || (this.layoutCorrected = Tt()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: d } = this.options;
      d && d.notify("LayoutMeasure", this.layout.layoutBox, c ? c.layoutBox : void 0);
    }
    updateScroll(c = "measure") {
      let d = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === c && (d = !1), d && this.instance) {
        const p = s(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: c,
          isRoot: p,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : p
        };
      }
    }
    resetTransform() {
      if (!o)
        return;
      const c = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, d = this.projectionDelta && !Y2(this.projectionDelta), p = this.getTransformTemplate(), g = p ? p(this.latestValues, "") : void 0, y = g !== this.prevTransformTemplateValue;
      c && this.instance && (d || Ui(this.latestValues) || y) && (o(this.instance, g), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(c = !0) {
      const d = this.measurePageBox();
      let p = this.removeElementScroll(d);
      return c && (p = this.removeTransform(p)), by(p), {
        animationId: this.root.animationId,
        measuredBox: d,
        layoutBox: p,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      const { visualElement: c } = this.options;
      if (!c)
        return Tt();
      const d = c.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(ky))) {
        const { scroll: g } = this.root;
        g && (nn(d.x, g.offset.x), nn(d.y, g.offset.y));
      }
      return d;
    }
    removeElementScroll(c) {
      const d = Tt();
      if (Wr(d, c), this.scroll?.wasRoot)
        return d;
      for (let p = 0; p < this.path.length; p++) {
        const g = this.path[p], { scroll: y, options: w } = g;
        g !== this.root && y && w.layoutScroll && (y.wasRoot && Wr(d, c), nn(d.x, y.offset.x), nn(d.y, y.offset.y));
      }
      return d;
    }
    applyTransform(c, d = !1, p) {
      const g = p || Tt();
      Wr(g, c);
      for (let y = 0; y < this.path.length; y++) {
        const w = this.path[y];
        !d && w.options.layoutScroll && w.scroll && w !== w.root && (nn(g.x, -w.scroll.offset.x), nn(g.y, -w.scroll.offset.y)), Ui(w.latestValues) && j0(g, w.latestValues, w.layout?.layoutBox);
      }
      return Ui(this.latestValues) && j0(g, this.latestValues, this.layout?.layoutBox), g;
    }
    removeTransform(c) {
      const d = Tt();
      Wr(d, c);
      for (let p = 0; p < this.path.length; p++) {
        const g = this.path[p];
        if (!Ui(g.latestValues))
          continue;
        let y;
        g.instance && (cd(g.latestValues) && g.updateSnapshot(), y = Tt(), Wr(y, g.measurePageBox())), Jp(d, g.latestValues, g.snapshot?.layoutBox, y);
      }
      return Ui(this.latestValues) && Jp(d, this.latestValues), d;
    }
    setTargetDelta(c) {
      this.targetDelta = c, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
    }
    setOptions(c) {
      this.options = {
        ...this.options,
        ...c,
        crossfade: c.crossfade !== void 0 ? c.crossfade : !0
      };
    }
    clearMeasurements() {
      this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Mt.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(c = !1) {
      const d = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = d.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = d.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = d.isSharedProjectionDirty);
      const p = !!this.resumingFrom || this !== d;
      if (!(c || p && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: y, layoutId: w } = this.options;
      if (!this.layout || !(y || w))
        return;
      this.resolvedRelativeTargetAt = Mt.timestamp;
      const S = this.getClosestProjectingParent();
      !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && S && S.layout ? this.createRelativeTarget(S, this.layout.layoutBox, S.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Tt(), this.targetWithTransforms = Tt()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), V8(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : Wr(this.target, this.layout.layoutBox), D2(this.target, this.targetDelta)) : Wr(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && S && !!S.resumingFrom == !!this.resumingFrom && !S.options.layoutScroll && S.target && this.animationProgress !== 1 ? this.createRelativeTarget(S, this.target, S.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || cd(this.parent.latestValues) || E2(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(c, d, p) {
      this.relativeParent = c, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Tt(), this.relativeTargetOrigin = Tt(), X0(this.relativeTargetOrigin, d, p, this.options.layoutAnchor || void 0), Wr(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const c = this.getLead(), d = !!this.resumingFrom || this !== c;
      let p = !0;
      if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (p = !1), d && (this.isSharedProjectionDirty || this.isTransformDirty) && (p = !1), this.resolvedRelativeTargetAt === Mt.timestamp && (p = !1), p)
        return;
      const { layout: g, layoutId: y } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(g || y))
        return;
      Wr(this.layoutCorrected, this.layout.layoutBox);
      const w = this.treeScale.x, S = this.treeScale.y;
      r8(this.layoutCorrected, this.treeScale, this.path, d), c.layout && !c.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (c.target = c.layout.layoutBox, c.targetWithTransforms = Tt());
      const { target: z } = c;
      if (!z) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Gp(this.prevProjectionDelta.x, this.projectionDelta.x), Gp(this.prevProjectionDelta.y, this.projectionDelta.y)), qa(this.projectionDelta, this.layoutCorrected, z, this.latestValues), (this.treeScale.x !== w || this.treeScale.y !== S || !im(this.projectionDelta.x, this.prevProjectionDelta.x) || !im(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", z));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(c = !0) {
      if (this.options.visualElement?.scheduleRender(), c) {
        const d = this.getStack();
        d && d.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Ns(), this.projectionDelta = Ns(), this.projectionDeltaWithTransform = Ns();
    }
    setAnimationOrigin(c, d = !1, p) {
      const g = this.snapshot, y = g ? g.latestValues : {}, w = { ...this.latestValues }, S = Ns();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !d;
      const z = Tt(), A = g ? g.source : void 0, P = this.layout ? this.layout.source : void 0, D = A !== P, q = this.getStack(), H = !q || q.members.length <= 1, U = !!(D && !H && this.options.crossfade === !0 && !this.path.some(xy));
      this.animationProgress = 0;
      let _;
      const Z = p?.interpolateProjection(c);
      this.mixTargetDelta = (ee) => {
        const L = ee / 1e3, O = Z?.(L);
        O ? (S.x.translate = O.x, S.x.scale = Ze(c.x.scale, 1, L), S.x.origin = c.x.origin, S.x.originPoint = c.x.originPoint, S.y.translate = O.y, S.y.scale = Ze(c.y.scale, 1, L), S.y.origin = c.y.origin, S.y.originPoint = c.y.originPoint) : (dm(S.x, c.x, L), dm(S.y, c.y, L)), this.setTargetDelta(S), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (X0(z, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), yy(this.relativeTarget, this.relativeTargetOrigin, z, L), _ && _8(this.relativeTarget, _) && (this.isProjectionDirty = !1), _ || (_ = Tt()), Wr(_, this.relativeTarget)), D && (this.animationValues = w, Y8(w, y, this.latestValues, L, U, H)), O && O.rotate !== void 0 && (this.animationValues || (this.animationValues = w), this.animationValues.pathRotation = O.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = L;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(c) {
      this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (fi(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = tt.update(() => {
        F0.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = Is(0)), this.motionValue.jump(0, !1), this.currentAnimation = Q8(this.motionValue, [0, 1e3], {
          ...c,
          velocity: 0,
          isSync: !0,
          onUpdate: (d) => {
            this.mixTargetDelta(d), c.onUpdate && c.onUpdate(d);
          },
          onComplete: () => {
            c.onComplete && c.onComplete(), this.completeAnimation();
          }
        }), Fg(this.currentAnimation, this), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const c = this.getStack();
      c && c.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(ny), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const c = this.getLead(), { targetWithTransforms: d, layout: p, latestValues: g } = c;
      let { target: y } = c;
      if (!(!d || !y || !p)) {
        if (this !== c && this.layout && p && J2(this.options.animationType, this.layout.layoutBox, p.layoutBox)) {
          y = this.target || Tt();
          const w = Qt(this.layout.layoutBox.x);
          y.x.min = c.target.x.min, y.x.max = y.x.min + w;
          const S = Qt(this.layout.layoutBox.y);
          y.y.min = c.target.y.min, y.y.max = y.y.min + S;
        }
        Wr(d, y), j0(d, g), qa(this.projectionDeltaWithTransform, this.layoutCorrected, d, g);
      }
    }
    registerSharedNode(c, d) {
      this.sharedNodes.has(c) || this.sharedNodes.set(c, new ty()), this.sharedNodes.get(c).add(d);
      const g = d.options.initialPromotionConfig;
      d.promote({
        transition: g ? g.transition : void 0,
        preserveFollowOpacity: g && g.shouldPreserveFollowOpacity ? g.shouldPreserveFollowOpacity(d) : void 0
      });
    }
    isLead() {
      const c = this.getStack();
      return c ? c.lead === this : !0;
    }
    getLead() {
      const { layoutId: c } = this.options;
      return c ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: c } = this.options;
      return c ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: c } = this.options;
      if (c)
        return this.root.sharedNodes.get(c);
    }
    promote({ needsReset: c, transition: d, preserveFollowOpacity: p } = {}) {
      const g = this.getStack();
      g && g.promote(this, p), c && (this.projectionDelta = void 0, this.needsReset = !0), d && this.setOptions({ transition: d });
    }
    relegate() {
      const c = this.getStack();
      return c ? c.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: c } = this.options;
      if (!c)
        return;
      let d = !1;
      const { latestValues: p } = c;
      if ((p.z || p.rotate || p.rotateX || p.rotateY || p.rotateZ || p.skewX || p.skewY) && (d = !0), !d)
        return;
      const g = {};
      p.z && xc("z", c, g, this.animationValues);
      for (let y = 0; y < yc.length; y++)
        xc(`rotate${yc[y]}`, c, g, this.animationValues), xc(`skew${yc[y]}`, c, g, this.animationValues);
      c.render();
      for (const y in g)
        c.setStaticValue(y, g[y]), this.animationValues && (this.animationValues[y] = g[y]);
      c.scheduleRender();
    }
    applyProjectionStyles(c, d) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        c.visibility = "hidden";
        return;
      }
      const p = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, c.visibility = "", c.opacity = "", c.pointerEvents = O0(d?.pointerEvents) || "", c.transform = p ? p(this.latestValues, "") : "none";
        return;
      }
      const g = this.getLead();
      if (!this.projectionDelta || !this.layout || !g.target) {
        this.options.layoutId && (c.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, c.pointerEvents = O0(d?.pointerEvents) || ""), this.hasProjected && !Ui(this.latestValues) && (c.transform = p ? p({}, "") : "none", this.hasProjected = !1);
        return;
      }
      c.visibility = "";
      const y = g.animationValues || g.latestValues;
      this.applyTransformsToTarget();
      let w = W8(this.projectionDeltaWithTransform, this.treeScale, y);
      p && (w = p(y, w)), c.transform = w;
      const { x: S, y: z } = this.projectionDelta;
      c.transformOrigin = `${S.origin * 100}% ${z.origin * 100}% 0`, g.animationValues ? c.opacity = g === this ? y.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit : c.opacity = g === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0;
      for (const A in Xa) {
        if (y[A] === void 0)
          continue;
        const { correct: P, applyTo: D, isCSSVariable: q } = Xa[A], H = w === "none" ? y[A] : P(y[A], g);
        if (D) {
          const U = D.length;
          for (let _ = 0; _ < U; _++)
            c[D[_]] = H;
        } else
          q ? this.options.visualElement.renderState.vars[A] = H : c[A] = H;
      }
      this.options.layoutId && (c.pointerEvents = g === this ? O0(d?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((c) => c.currentAnimation?.stop()), this.root.nodes.forEach(lm), this.root.sharedNodes.clear();
    }
  };
}
function sy(t) {
  t.updateLayout();
}
function ay(t) {
  const e = t.resumeFrom?.snapshot || t.snapshot;
  if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
    const { layoutBox: n, measuredBox: s } = t.layout, { animationType: o } = t.options, l = e.source !== t.layout.source;
    if (o === "size")
      rn((y) => {
        const w = l ? e.measuredBox[y] : e.layoutBox[y], S = Qt(w);
        w.min = n[y].min, w.max = w.min + S;
      });
    else if (o === "x" || o === "y") {
      const y = o === "x" ? "y" : "x";
      fd(l ? e.measuredBox[y] : e.layoutBox[y], n[y]);
    } else J2(o, e.layoutBox, n) && rn((y) => {
      const w = l ? e.measuredBox[y] : e.layoutBox[y], S = Qt(n[y]);
      w.max = w.min + S, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[y].max = t.relativeTarget[y].min + S);
    });
    const c = Ns();
    qa(c, n, e.layoutBox);
    const d = Ns();
    l ? qa(d, t.applyTransform(s, !0), e.measuredBox) : qa(d, n, e.layoutBox);
    const p = !Y2(c);
    let g = !1;
    if (!t.resumeFrom) {
      const y = t.getClosestProjectingParent();
      if (y && !y.resumeFrom) {
        const { snapshot: w, layout: S } = y;
        if (w && S) {
          const z = t.options.layoutAnchor || void 0, A = Tt();
          X0(A, e.layoutBox, w.layoutBox, z);
          const P = Tt();
          X0(P, n, S.layoutBox, z), K2(A, P) || (g = !0), y.options.layoutRoot && (t.relativeTarget = P, t.relativeTargetOrigin = A, t.relativeParent = y);
        }
      }
    }
    t.notifyListeners("didUpdate", {
      layout: n,
      snapshot: e,
      delta: d,
      layoutDelta: c,
      hasLayoutChanged: p,
      hasRelativeLayoutChanged: g
    });
  } else if (t.isLead()) {
    const { onExitComplete: n } = t.options;
    n && n();
  }
  t.options.transition = void 0;
}
function oy(t) {
  t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
}
function ly(t) {
  t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function uy(t) {
  t.clearSnapshot();
}
function lm(t) {
  t.clearMeasurements();
}
function cy(t) {
  t.isLayoutDirty = !0, t.updateLayout();
}
function um(t) {
  t.isLayoutDirty = !1;
}
function dy(t) {
  t.isAnimationBlocked && t.layout && !t.isLayoutDirty && (t.snapshot = t.layout, t.isLayoutDirty = !0);
}
function hy(t) {
  t.relativeTarget && t.relativeParent?.isLayoutDirty && (t.currentAnimation ? t.isLayoutDirty = !0 : (t.targetDelta = void 0, t.removeRelativeTarget()));
}
function fy(t) {
  const { visualElement: e } = t.options;
  e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform();
}
function cm(t) {
  t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0;
}
function py(t) {
  t.resolveTargetDelta();
}
function my(t) {
  t.calcProjection();
}
function gy(t) {
  t.resetSkewAndRotation();
}
function vy(t) {
  t.removeLeadSnapshot();
}
function dm(t, e, n) {
  t.translate = Ze(e.translate, 0, n), t.scale = Ze(e.scale, 1, n), t.origin = e.origin, t.originPoint = e.originPoint;
}
function hm(t, e, n, s) {
  t.min = Ze(e.min, n.min, s), t.max = Ze(e.max, n.max, s);
}
function yy(t, e, n, s) {
  hm(t.x, e.x, n.x, s), hm(t.y, e.y, n.y, s);
}
function xy(t) {
  return t.animationValues && t.animationValues.opacityExit !== void 0;
}
const wy = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, fm = (t) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t), pm = fm("applewebkit/") && !fm("chrome/") ? Math.round : Yr;
function mm(t) {
  t.min = pm(t.min), t.max = pm(t.max);
}
function by(t) {
  mm(t.x), mm(t.y);
}
function J2(t, e, n) {
  return t === "position" || t === "preserve-aspect" && !F8(nm(e), nm(n), 0.2);
}
function ky(t) {
  return t !== t.root && t.scroll?.wasRoot;
}
const Sy = Z2({
  attachResizeListener: (t, e) => Qa(t, "resize", e),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
    y: document.documentElement.scrollTop || document.body?.scrollTop || 0
  }),
  checkIsScrollRoot: () => !0
}), wc = {
  current: void 0
}, e5 = Z2({
  measureScroll: (t) => ({
    x: t.scrollLeft,
    y: t.scrollTop
  }),
  defaultParent: () => {
    if (!wc.current) {
      const t = new Sy({});
      t.mount(window), t.setOptions({ layoutScroll: !0 }), wc.current = t;
    }
    return wc.current;
  },
  resetTransform: (t, e) => {
    t.style.transform = e !== void 0 ? e : "none";
  },
  checkIsScrollRoot: (t) => window.getComputedStyle(t).position === "fixed"
}), p1 = V.createContext({
  transformPagePoint: (t) => t,
  isStatic: !1,
  reducedMotion: "never"
});
function gm(t, e) {
  if (typeof t == "function")
    return t(e);
  t != null && (t.current = e);
}
function Cy(...t) {
  return (e) => {
    let n = !1;
    const s = t.map((o) => {
      const l = gm(o, e);
      return !n && typeof l == "function" && (n = !0), l;
    });
    if (n)
      return () => {
        for (let o = 0; o < s.length; o++) {
          const l = s[o];
          typeof l == "function" ? l() : gm(t[o], null);
        }
      };
  };
}
function zy(...t) {
  return V.useCallback(Cy(...t), t);
}
class Ty extends V.Component {
  getSnapshotBeforeUpdate(e) {
    const n = this.props.childRef.current;
    if (N0(n) && e.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const s = n.offsetParent, o = N0(s) && s.offsetWidth || 0, l = N0(s) && s.offsetHeight || 0, c = getComputedStyle(n), d = this.props.sizeRef.current;
      d.height = parseFloat(c.height), d.width = parseFloat(c.width), d.top = n.offsetTop, d.left = n.offsetLeft, d.right = o - d.width - d.left, d.bottom = l - d.height - d.top, d.direction = c.direction;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function My({ children: t, isPresent: e, anchorX: n, anchorY: s, root: o, pop: l }) {
  const c = V.useId(), d = V.useRef(null), p = V.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: g } = V.useContext(p1), y = l !== !1 ? t.props?.ref ?? t?.ref : void 0, w = zy(d, y);
  return V.useInsertionEffect(() => {
    const { width: S, height: z, top: A, left: P, right: D, bottom: q, direction: H } = p.current;
    if (e || l === !1 || !d.current || !S || !z)
      return;
    const U = H === "rtl", _ = n === "left" ? U ? `right: ${D}` : `left: ${P}` : U ? `left: ${P}` : `right: ${D}`, Z = s === "bottom" ? `bottom: ${q}` : `top: ${A}`;
    d.current.dataset.motionPopId = c;
    const ee = document.createElement("style");
    g && (ee.nonce = g);
    const L = o ?? document.head;
    return L.appendChild(ee), ee.sheet && ee.sheet.insertRule(`
          [data-motion-pop-id="${c}"] {
            position: absolute !important;
            width: ${S}px !important;
            height: ${z}px !important;
            ${_}px !important;
            ${Z}px !important;
          }
        `), () => {
      d.current?.removeAttribute("data-motion-pop-id"), L.contains(ee) && L.removeChild(ee);
    };
  }, [e]), x.jsx(Ty, { isPresent: e, childRef: d, sizeRef: p, pop: l, children: l === !1 ? t : V.cloneElement(t, { ref: w }) });
}
const Ay = ({ children: t, initial: e, isPresent: n, onExitComplete: s, custom: o, presenceAffectsLayout: l, mode: c, anchorX: d, anchorY: p, root: g }) => {
  const y = qd(Ey), w = V.useId(), S = V.useRef(n), z = V.useRef(s);
  _a(() => {
    S.current = n, z.current = s;
  });
  let A = !0, P = V.useMemo(() => (A = !1, {
    id: w,
    initial: e,
    isPresent: n,
    custom: o,
    onExitComplete: (D) => {
      y.set(D, !0);
      for (const q of y.values())
        if (!q)
          return;
      s && s();
    },
    register: (D) => (y.set(D, !1), () => {
      y.delete(D), !S.current && !y.size && z.current?.();
    })
  }), [n, y, s]);
  return l && A && (P = { ...P }), V.useMemo(() => {
    y.forEach((D, q) => y.set(q, !1));
  }, [n]), V.useEffect(() => {
    !n && !y.size && s && s();
  }, [n]), t = x.jsx(My, { pop: c === "popLayout", isPresent: n, anchorX: d, anchorY: p, root: g, children: t }), x.jsx(tl.Provider, { value: P, children: t });
};
function Ey() {
  return /* @__PURE__ */ new Map();
}
function t5(t = !0) {
  const e = V.useContext(tl);
  if (e === null)
    return [!0, null];
  const { isPresent: n, onExitComplete: s, register: o } = e, l = V.useId();
  V.useEffect(() => {
    if (t)
      return o(l);
  }, [t]);
  const c = V.useCallback(() => t && s && s(l), [l, s, t]);
  return !n && s ? [!1, c] : [!0];
}
const Ia = (t) => t.key || "";
function vm(t) {
  const e = [];
  return V.Children.forEach(t, (n) => {
    V.isValidElement(n) && e.push(n);
  }), e;
}
const ci = ({ children: t, custom: e, initial: n = !0, onExitComplete: s, presenceAffectsLayout: o = !0, mode: l = "sync", propagate: c = !1, anchorX: d = "left", anchorY: p = "top", root: g }) => {
  const [y, w] = t5(c), S = V.useMemo(() => vm(t), [t]), z = c && !y ? [] : S.map(Ia), A = V.useRef(!0), P = qd(() => /* @__PURE__ */ new Map()), D = V.useRef(/* @__PURE__ */ new Set()), [q, H] = V.useState(S), [U, _] = V.useState(S);
  _a(() => {
    c && !y && !U.length && w?.();
  }, [y, c, U.length, w]), _a(() => {
    A.current = !1;
    for (let L = 0; L < U.length; L++) {
      const O = Ia(U[L]);
      z.includes(O) ? (P.delete(O), D.current.delete(O)) : P.get(O) !== !0 && P.set(O, !1);
    }
  }, [U, z.length, z.join("-")]);
  const Z = [];
  if (S !== q) {
    let L = [...S], O = 0;
    for (const se of U) {
      const le = z.indexOf(Ia(se));
      le === -1 ? (L.splice(O++, 0, se), Z.push(se)) : O = le + Z.length + 1;
    }
    return Z.every((se) => P.get(Ia(se))) ? L = S : l === "wait" && (L = Z), _(vm(L)), H(S), null;
  }
  const { forceRender: ee } = V.useContext(Vd);
  return x.jsx(x.Fragment, { children: U.map((L) => {
    const O = Ia(L), se = c && !y ? !1 : S === U || z.includes(O), le = () => {
      if (D.current.has(O))
        return;
      if (P.has(O))
        D.current.add(O), P.set(O, !0);
      else
        return;
      let Pe = !0;
      P.forEach((Te) => {
        Te || (Pe = !1);
      }), Pe && (ee?.(), H([]), c && w?.(), s && s());
    };
    return x.jsx(Ay, { isPresent: se, initial: !A.current || n ? void 0 : !1, custom: e, presenceAffectsLayout: o, mode: l, root: g, onExitComplete: se ? void 0 : le, anchorX: d, anchorY: p, children: L }, O);
  }) });
}, r5 = V.createContext({ strict: !1 }), ym = {
  animation: [
    "animate",
    "variants",
    "whileHover",
    "whileTap",
    "exit",
    "whileInView",
    "whileFocus",
    "whileDrag"
  ],
  exit: ["exit"],
  drag: ["drag", "dragControls"],
  focus: ["whileFocus"],
  hover: ["whileHover", "onHoverStart", "onHoverEnd"],
  tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
  pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
  inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
  layout: ["layout", "layoutId"]
};
let xm = !1;
function Dy() {
  if (xm)
    return;
  const t = {};
  for (const e in ym)
    t[e] = {
      isEnabled: (n) => ym[e].some((s) => !!n[s])
    };
  O2(t), xm = !0;
}
function n5() {
  return Dy(), T8();
}
function Py(t) {
  const e = n5();
  for (const n in t)
    e[n] = {
      ...e[n],
      ...t[n]
    };
  O2(e);
}
const al = /* @__PURE__ */ V.createContext({});
function Ny(t, e) {
  if (sl(t)) {
    const { initial: n, animate: s } = t;
    return {
      initial: n === !1 || Ka(n) ? n : void 0,
      animate: Ka(s) ? s : void 0
    };
  }
  return t.inherit !== !1 ? e : {};
}
function jy(t) {
  const { initial: e, animate: n } = Ny(t, V.useContext(al));
  return V.useMemo(() => ({ initial: e, animate: n }), [wm(e), wm(n)]);
}
function wm(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const m1 = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function i5(t, e, n) {
  for (const s in e)
    !Ft(e[s]) && !q2(s, n) && (t[s] = e[s]);
}
function Ry({ transformTemplate: t }, e) {
  return V.useMemo(() => {
    const n = m1();
    return u1(n, e, t), Object.assign({}, n.vars, n.style);
  }, [e]);
}
function Ly(t, e) {
  const n = t.style || {}, s = {};
  return i5(s, n, t), Object.assign(s, Ry(t, e)), s;
}
function Iy(t, e) {
  const n = {}, s = Ly(t, e);
  return t.drag && t.dragListener !== !1 && (n.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`), t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (n.tabIndex = 0), n.style = s, n;
}
const s5 = () => ({
  ...m1(),
  attrs: {}
});
function By(t, e, n, s) {
  const o = V.useMemo(() => {
    const l = s5();
    return M2(l, e, $2(s), t.transformTemplate, t.style), {
      ...l.attrs,
      style: { ...l.style }
    };
  }, [e]);
  if (t.style) {
    const l = {};
    i5(l, t.style, t), o.style = { ...l, ...o.style };
  }
  return o;
}
const Oy = /* @__PURE__ */ new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport"
]);
function Q0(t) {
  return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || Oy.has(t);
}
function Fy(t, e) {
  return t.startsWith("on") ? !Q0(t) : e?.(t) ?? !Q0(t);
}
function Vy(t, e, n, s) {
  const o = {};
  for (const l in t)
    l === "values" && typeof t.values == "object" || Ft(t[l]) || (Fy(l, s) || n === !0 && Q0(l) || !e && !Q0(l) || // If trying to use native HTML drag events, forward drag listeners
    t.draggable && l.startsWith("onDrag")) && (o[l] = t[l]);
  return o;
}
const qy = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view"
];
function g1(t) {
  return (
    /**
     * If it's not a string, it's a custom React component. Currently we only support
     * HTML custom React components.
     */
    typeof t != "string" || /**
     * If it contains a dash, the element is a custom HTML webcomponent.
     */
    t.includes("-") ? !1 : (
      /**
       * If it's in our list of lowercase SVG tags, it's an SVG component
       */
      !!(qy.indexOf(t) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(t))
    )
  );
}
function Hy(t, e, n, { latestValues: s }, o, l = !1, c, d) {
  const g = (c ?? g1(t) ? By : Iy)(e, s, o, t), y = Vy(e, typeof t == "string", l, d), w = t !== V.Fragment ? { ...y, ...g, ref: n } : {}, { children: S } = e, z = V.useMemo(() => Ft(S) ? S.get() : S, [S]);
  return V.createElement(t, {
    ...w,
    children: z
  });
}
function $y({ scrapeMotionValuesFromProps: t, createRenderState: e }, n, s, o) {
  return {
    latestValues: _y(n, s, o, t),
    renderState: e()
  };
}
function _y(t, e, n, s) {
  const o = {}, l = s(t, {});
  for (const S in l)
    o[S] = O0(l[S]);
  let { initial: c, animate: d } = t;
  const p = sl(t), g = I2(t);
  e && g && !p && t.inherit !== !1 && (c === void 0 && (c = e.initial), d === void 0 && (d = e.animate));
  let y = n ? n.initial === !1 : !1;
  y = y || c === !1;
  const w = y ? d : c;
  if (w && typeof w != "boolean" && !il(w)) {
    const S = Array.isArray(w) ? w : [w];
    for (let z = 0; z < S.length; z++) {
      const A = x2(t, S[z]);
      if (A) {
        const { transitionEnd: P, transition: D, ...q } = A;
        for (const H in q) {
          let U = q[H];
          if (Array.isArray(U)) {
            const _ = y ? U.length - 1 : 0;
            U = U[_];
          }
          U !== null && (o[H] = U);
        }
        for (const H in P)
          o[H] = P[H];
      }
    }
  }
  return o;
}
const a5 = (t) => (e, n) => {
  const s = V.useContext(al), o = V.useContext(tl), l = () => $y(t, e, s, o);
  return n ? l() : qd(l);
}, Uy = /* @__PURE__ */ a5({
  scrapeMotionValuesFromProps: f1,
  createRenderState: m1
}), Wy = /* @__PURE__ */ a5({
  scrapeMotionValuesFromProps: _2,
  createRenderState: s5
}), Gy = Symbol.for("motionComponentSymbol");
function Yy(t, e, n) {
  const s = V.useRef(n);
  V.useInsertionEffect(() => {
    s.current = n;
  });
  const o = V.useRef(null);
  return V.useCallback((l) => {
    l && t.onMount?.(l), e && (l ? e.mount(l) : e.unmount());
    const c = s.current;
    if (typeof c == "function")
      if (l) {
        const d = c(l);
        typeof d == "function" && (o.current = d);
      } else o.current ? (o.current(), o.current = null) : c(l);
    else c && (c.current = l);
  }, [e]);
}
const o5 = V.createContext({});
function As(t) {
  return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current");
}
function Ky(t, e, n, s, o, l) {
  const { visualElement: c } = V.useContext(al), d = V.useContext(r5), p = V.useContext(tl), g = V.useContext(p1), y = g.reducedMotion, w = g.skipAnimations, S = V.useRef(null), z = V.useRef(!1);
  s = s || d.renderer, !S.current && s && (S.current = s(t, {
    visualState: e,
    parent: c,
    props: n,
    presenceContext: p,
    blockInitialAnimation: p ? p.initial === !1 : !1,
    reducedMotionConfig: y,
    skipAnimations: w,
    isSVG: l
  }), z.current && S.current && (S.current.manuallyAnimateOnMount = !0));
  const A = S.current, P = V.useContext(o5);
  A && !A.projection && o && (A.type === "html" || A.type === "svg") && Xy(S.current, n, o, P);
  const D = V.useRef(!1);
  V.useInsertionEffect(() => {
    A && D.current && A.update(n, p);
  });
  const q = n[k2], H = V.useRef(!!q && typeof window < "u" && !window.MotionHandoffIsComplete?.(q) && window.MotionHasOptimisedAnimation?.(q));
  return _a(() => {
    !z.current || !A || (A.animationState?.animateChanges(), A.enteringChildren = void 0);
  }, []), _a(() => {
    z.current = !0, A && (D.current = !0, window.MotionIsMounted = !0, A.updateFeatures(), A.scheduleRenderMicrotask(), H.current && A.animationState && A.animationState.animateChanges());
  }), V.useEffect(() => {
    A && (!H.current && A.animationState && A.animationState.animateChanges(), H.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(q);
    }), H.current = !1), A.enteringChildren = void 0);
  }), A;
}
function Xy(t, e, n, s) {
  const { layoutId: o, layout: l, drag: c, dragConstraints: d, layoutScroll: p, layoutRoot: g, layoutAnchor: y, layoutCrossfade: w } = e;
  t.projection = new n(t.latestValues, e["data-framer-portal-id"] ? void 0 : l5(t.parent)), t.projection.setOptions({
    layoutId: o,
    layout: l,
    alwaysMeasureLayout: !!c || d && As(d),
    visualElement: t,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof l == "string" ? l : "both",
    initialPromotionConfig: s,
    crossfade: w,
    layoutScroll: p,
    layoutRoot: g,
    layoutAnchor: y
  });
}
function l5(t) {
  if (t)
    return t.options.allowProjection !== !1 ? t.projection : l5(t.parent);
}
function bc(t, { forwardMotionProps: e = !1, type: n } = {}, s, o) {
  s && Py(s);
  const l = n ? n === "svg" : g1(t), c = l ? Wy : Uy;
  function d(g, y) {
    let w;
    const S = {
      ...V.useContext(p1),
      ...g,
      layoutId: Qy(g)
    }, { isStatic: z, isValidProp: A } = S, P = jy(g), D = c(g, z);
    if (!z && typeof window < "u") {
      Zy();
      const q = Jy(S);
      w = q.MeasureLayout, P.visualElement = Ky(t, D, S, o, q.ProjectionNode, l);
    }
    return x.jsxs(al.Provider, { value: P, children: [w && P.visualElement ? x.jsx(w, { visualElement: P.visualElement, ...S }) : null, Hy(t, g, Yy(D, P.visualElement, y), D, z, e, l, A)] });
  }
  d.displayName = `motion.${typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`}`;
  const p = V.forwardRef(d);
  return p[Gy] = t, p;
}
function Qy({ layoutId: t }) {
  const e = V.useContext(Vd).id;
  return e && t !== void 0 ? e + "-" + t : t;
}
function Zy(t, e) {
  V.useContext(r5).strict;
}
function Jy(t) {
  const e = n5(), { drag: n, layout: s } = e;
  if (!n && !s)
    return {};
  const o = { ...n, ...s };
  return {
    MeasureLayout: n?.isEnabled(t) || s?.isEnabled(t) ? o.MeasureLayout : void 0,
    ProjectionNode: o.ProjectionNode
  };
}
function e9(t, e) {
  if (typeof Proxy > "u")
    return bc;
  const n = /* @__PURE__ */ new Map(), s = (l, c) => bc(l, c, t, e), o = (l, c) => s(l, c);
  return new Proxy(o, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (l, c) => c === "create" ? s : (n.has(c) || n.set(c, bc(c, void 0, t, e)), n.get(c))
  });
}
const t9 = (t, e) => e.isSVG ?? g1(t) ? new P8(e) : new E8(e, {
  allowProjection: t !== V.Fragment
});
class r9 extends yi {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(e) {
    super(e), e.animationState || (e.animationState = j8(e));
  }
  updateAnimationControlsSubscription() {
    const { animate: e } = this.node.getProps();
    il(e) && (this.unmountControls = e.subscribe(this.node));
  }
  /**
   * Subscribe any provided AnimationControls to the component's VisualElement
   */
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: e } = this.node.getProps(), { animate: n } = this.node.prevProps || {};
    e !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let n9 = 0;
class i9 extends yi {
  constructor() {
    super(...arguments), this.id = n9++;
  }
  update() {
    const { presenceContext: e, prevPresenceContext: n, animationState: s } = this.node;
    if (!e || !s)
      return;
    const { isPresent: o, onExitComplete: l } = e, c = n?.isPresent;
    if (o === c)
      return;
    if (o && c === !1) {
      if (this.exit === !0) {
        const { initial: p } = this.node.getProps();
        if (p && !Array.isArray(p)) {
          const { transition: g, transitionEnd: y, ...w } = Qi(this.node, p) || {};
          for (const S in w)
            this.node.getValue(S)?.jump(w[S]);
        }
        this.node.blockInitialAnimation = !1, s.reset(), s.animateChanges();
      } else
        s.setActive("exit", !1);
      this.exit = void 0;
      return;
    }
    const d = this.exit = s.setActive("exit", !o);
    l && !o && d.then(() => {
      this.exit === d && (this.exit = !0, l(this.id));
    });
  }
  mount() {
    const { register: e, onExitComplete: n } = this.node.presenceContext || {};
    n && n(this.id), e && (this.unmount = e(this.id));
  }
  unmount() {
  }
}
const s9 = {
  animation: {
    Feature: r9
  },
  exit: {
    Feature: i9
  }
};
function ol(t) {
  return {
    point: {
      x: t.pageX,
      y: t.pageY
    }
  };
}
const a9 = (t) => (e) => d1(e) && t(e, ol(e));
function Ha(t, e, n, s) {
  return Qa(t, e, a9(n), s);
}
const u5 = ({ current: t }) => t ? t.ownerDocument.defaultView : null, bm = (t, e) => Math.abs(t - e);
function o9(t, e) {
  const n = bm(t.x, e.x), s = bm(t.y, e.y);
  return Math.sqrt(n ** 2 + s ** 2);
}
const km = /* @__PURE__ */ new Set(["auto", "scroll"]);
class c5 {
  constructor(e, n, { transformPagePoint: s, contextWindow: o = window, dragSnapToOrigin: l = !1, distanceThreshold: c = 3, element: d } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (A) => {
      this.handleScroll(A.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.hasPendingMove = !1, this.lastRawMoveEventInfo && (this.lastMoveEventInfo = x0(this.lastRawMoveEventInfo, this.transformPagePoint));
      const A = kc(this.lastMoveEventInfo, this.history), P = this.startEvent !== null, D = o9(A.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!P && !D)
        return;
      const { point: q } = A;
      this.history.push({ ...q, timestamp: Ot.now() });
      const { onStart: H, onMove: U } = this.handlers;
      P || (H && H(this.lastMoveEvent, A), this.startEvent = this.lastMoveEvent), U && U(this.lastMoveEvent, A);
    }, this.handlePointerMove = (A, P) => {
      this.lastMoveEvent = A, this.lastRawMoveEventInfo = P, this.lastMoveEventInfo = x0(P, this.transformPagePoint), this.hasPendingMove = !0, tt.update(this.updatePoint, !0);
    }, this.handlePointerUp = (A, P) => {
      this.hasPendingMove && this.updatePoint(), this.end();
      const { onEnd: D, onSessionEnd: q, resumeAnimation: H } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && H && H(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const U = kc(A.type === "pointercancel" ? this.lastMoveEventInfo : x0(P, this.transformPagePoint), this.history);
      this.startEvent && D && D(A, U), q && q(A, U);
    }, !d1(e))
      return;
    this.dragSnapToOrigin = l, this.handlers = n, this.transformPagePoint = s, this.distanceThreshold = c, this.contextWindow = o || window;
    const p = ol(e), g = x0(p, this.transformPagePoint), { point: y } = g, { timestamp: w } = Mt;
    this.history = [{ ...y, timestamp: w }];
    const { onSessionStart: S } = n;
    S && S(e, kc(g, this.history));
    const z = { passive: !0, capture: !0 };
    this.removeListeners = no(Ha(this.contextWindow, "pointermove", this.handlePointerMove, z), Ha(this.contextWindow, "pointerup", this.handlePointerUp, z), Ha(this.contextWindow, "pointercancel", this.handlePointerUp, z)), d && this.startScrollTracking(d);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(e) {
    let n = e.parentElement;
    for (; n; ) {
      const s = getComputedStyle(n);
      (km.has(s.overflowX) || km.has(s.overflowY)) && this.scrollPositions.set(n, {
        x: n.scrollLeft,
        y: n.scrollTop
      }), n = n.parentElement;
    }
    this.scrollPositions.set(window, {
      x: window.scrollX,
      y: window.scrollY
    }), window.addEventListener("scroll", this.onElementScroll, {
      capture: !0
    }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
      window.removeEventListener("scroll", this.onElementScroll, {
        capture: !0
      }), window.removeEventListener("scroll", this.onWindowScroll);
    };
  }
  /**
   * Handle scroll compensation during drag.
   *
   * For element scroll: adjusts history origin since pageX/pageY doesn't change.
   * For window scroll: adjusts lastMoveEventInfo since pageX/pageY would change.
   */
  handleScroll(e) {
    const n = this.scrollPositions.get(e);
    if (!n)
      return;
    const s = e === window, o = s ? { x: window.scrollX, y: window.scrollY } : {
      x: e.scrollLeft,
      y: e.scrollTop
    }, l = { x: o.x - n.x, y: o.y - n.y };
    l.x === 0 && l.y === 0 || (s ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += l.x, this.lastMoveEventInfo.point.y += l.y) : this.history.length > 0 && (this.history[0].x -= l.x, this.history[0].y -= l.y), this.scrollPositions.set(e, o), tt.update(this.updatePoint, !0));
  }
  updateHandlers(e) {
    this.handlers = e;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), fi(this.updatePoint);
  }
}
function x0(t, e) {
  return e ? { point: e(t.point) } : t;
}
function Sm(t, e) {
  return { x: t.x - e.x, y: t.y - e.y };
}
function kc({ point: t }, e) {
  return {
    point: t,
    delta: Sm(t, d5(e)),
    offset: Sm(t, l9(e)),
    velocity: u9(e, 0.1)
  };
}
function l9(t) {
  return t[0];
}
function d5(t) {
  return t[t.length - 1];
}
function u9(t, e) {
  if (t.length < 2)
    return { x: 0, y: 0 };
  let n = t.length - 1, s = null;
  const o = d5(t);
  for (; n >= 0 && (s = t[n], !(o.timestamp - s.timestamp > /* @__PURE__ */ Lr(e))); )
    n--;
  if (!s)
    return { x: 0, y: 0 };
  s === t[0] && t.length > 2 && o.timestamp - s.timestamp > /* @__PURE__ */ Lr(e) * 2 && (s = t[1]);
  const l = /* @__PURE__ */ jr(o.timestamp - s.timestamp);
  if (l === 0)
    return { x: 0, y: 0 };
  const c = {
    x: (o.x - s.x) / l,
    y: (o.y - s.y) / l
  };
  return c.x === 1 / 0 && (c.x = 0), c.y === 1 / 0 && (c.y = 0), c;
}
function c9(t, { min: e, max: n }, s) {
  return e !== void 0 && t < e ? t = s ? Ze(e, t, s.min) : Math.max(t, e) : n !== void 0 && t > n && (t = s ? Ze(n, t, s.max) : Math.min(t, n)), t;
}
function Cm(t, e, n) {
  return {
    min: e !== void 0 ? t.min + e : void 0,
    max: n !== void 0 ? t.max + n - (t.max - t.min) : void 0
  };
}
function d9(t, { top: e, left: n, bottom: s, right: o }) {
  return {
    x: Cm(t.x, n, o),
    y: Cm(t.y, e, s)
  };
}
function zm(t, e) {
  let n = e.min - t.min, s = e.max - t.max;
  return e.max - e.min < t.max - t.min && ([n, s] = [s, n]), { min: n, max: s };
}
function h9(t, e) {
  return {
    x: zm(t.x, e.x),
    y: zm(t.y, e.y)
  };
}
function f9(t, e) {
  let n = 0.5;
  const s = Qt(t), o = Qt(e);
  return o > s ? n = /* @__PURE__ */ Ua(e.min, e.max - s, t.min) : s > o && (n = /* @__PURE__ */ Ua(t.min, t.max - o, e.min)), jn(0, 1, n);
}
function p9(t, e) {
  const n = {};
  return e.min !== void 0 && (n.min = e.min - t.min), e.max !== void 0 && (n.max = e.max - t.min), n;
}
const pd = 0.35;
function m9(t = pd) {
  return t === !1 ? t = 0 : t === !0 && (t = pd), {
    x: Tm(t, "left", "right"),
    y: Tm(t, "top", "bottom")
  };
}
function Tm(t, e, n) {
  return {
    min: Mm(t, e),
    max: Mm(t, n)
  };
}
function Mm(t, e) {
  return typeof t == "number" ? t : t[e] || 0;
}
const g9 = /* @__PURE__ */ new WeakMap();
class v9 {
  constructor(e) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Tt(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e;
  }
  start(e, { snapToCursor: n = !1, distanceThreshold: s } = {}) {
    const { presenceContext: o } = this.visualElement;
    if (o && o.isPresent === !1)
      return;
    const l = (w) => {
      n && this.snapToCursor(w), this.stopAnimation();
    }, c = (w, S) => {
      const { drag: z, dragPropagation: A, onDragStart: P } = this.getProps();
      if (z && !A && (this.openDragLock && this.openDragLock(), this.openDragLock = i8(z), !this.openDragLock))
        return;
      this.latestPointerEvent = w, this.latestPanInfo = S, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), rn((q) => {
        let H = this.getAxisMotionValue(q).get() || 0;
        if (on.test(H)) {
          const { projection: U } = this.visualElement;
          if (U && U.layout) {
            const _ = U.layout.layoutBox[q];
            _ && (H = Qt(_) * (parseFloat(H) / 100));
          }
        }
        this.originPoint[q] = H;
      }), P && tt.update(() => P(w, S), !1, !0), od(this.visualElement, "transform");
      const { animationState: D } = this.visualElement;
      D && D.setActive("whileDrag", !0);
    }, d = (w, S) => {
      this.latestPointerEvent = w, this.latestPanInfo = S;
      const { dragPropagation: z, dragDirectionLock: A, onDirectionLock: P, onDrag: D } = this.getProps();
      if (!z && !this.openDragLock)
        return;
      const { offset: q } = S;
      if (A && this.currentDirection === null) {
        this.currentDirection = x9(q), this.currentDirection !== null && P && P(this.currentDirection);
        return;
      }
      this.updateAxis("x", S.point, q), this.updateAxis("y", S.point, q), this.visualElement.render(), D && tt.update(() => D(w, S), !1, !0);
    }, p = (w, S) => {
      this.latestPointerEvent = w, this.latestPanInfo = S, this.stop(w, S), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, g = () => {
      const { dragSnapToOrigin: w } = this.getProps();
      (w || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: y } = this.getProps();
    this.panSession = new c5(e, {
      onSessionStart: l,
      onStart: c,
      onMove: d,
      onSessionEnd: p,
      resumeAnimation: g
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: y,
      distanceThreshold: s,
      contextWindow: u5(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(e, n) {
    const s = e || this.latestPointerEvent, o = n || this.latestPanInfo, l = this.isDragging;
    if (this.cancel(), !l || !o || !s)
      return;
    const { velocity: c } = o;
    this.startAnimation(c);
    const { onDragEnd: d } = this.getProps();
    d && tt.postRender(() => d(s, o));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: e, animationState: n } = this.visualElement;
    e && (e.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: s } = this.getProps();
    !s && this.openDragLock && (this.openDragLock(), this.openDragLock = null), n && n.setActive("whileDrag", !1);
  }
  /**
   * Clean up the pan session without modifying other drag state.
   * This is used during unmount to ensure event listeners are removed
   * without affecting projection animations or drag locks.
   * @internal
   */
  endPanSession() {
    this.panSession && this.panSession.end(), this.panSession = void 0;
  }
  updateAxis(e, n, s) {
    const { drag: o } = this.getProps();
    if (!s || !w0(e, o, this.currentDirection))
      return;
    const l = this.getAxisMotionValue(e);
    let c = this.originPoint[e] + s[e];
    this.constraints && this.constraints[e] && (c = c9(c, this.constraints[e], this.elastic[e])), l.set(c);
  }
  resolveConstraints() {
    const { dragConstraints: e, dragElastic: n } = this.getProps(), s = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, o = this.constraints;
    e && As(e) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : e && s ? this.constraints = d9(s.layoutBox, e) : this.constraints = !1, this.elastic = m9(n), o !== this.constraints && !As(e) && s && this.constraints && !this.hasMutatedConstraints && rn((l) => {
      this.constraints !== !1 && this.getAxisMotionValue(l) && (this.constraints[l] = p9(s.layoutBox[l], this.constraints[l]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: e, onMeasureDragConstraints: n } = this.getProps();
    if (!e || !As(e))
      return !1;
    const s = e.current, { projection: o } = this.visualElement;
    if (!o || !o.layout)
      return !1;
    o.root && (o.root.scroll = void 0, o.root.updateScroll());
    const l = n8(s, o.root, this.visualElement.getTransformPagePoint());
    let c = h9(o.layout.layoutBox, l);
    if (n) {
      const d = n(e8(c));
      this.hasMutatedConstraints = !!d, d && (c = A2(d));
    }
    return c;
  }
  startAnimation(e) {
    const { drag: n, dragMomentum: s, dragElastic: o, dragTransition: l, dragSnapToOrigin: c, onDragTransitionEnd: d } = this.getProps(), p = this.constraints || {}, g = rn((y) => {
      if (!w0(y, n, this.currentDirection))
        return;
      let w = p && p[y] || {};
      (c === !0 || c === y) && (w = { min: 0, max: 0 });
      const S = o ? 200 : 1e6, z = o ? 40 : 1e7, A = {
        type: "inertia",
        velocity: s ? e[y] : 0,
        bounceStiffness: S,
        bounceDamping: z,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...l,
        ...w
      };
      return this.startAxisValueAnimation(y, A);
    });
    return Promise.all(g).then(d);
  }
  startAxisValueAnimation(e, n) {
    const s = this.getAxisMotionValue(e);
    return od(this.visualElement, e), s.start(s1(e, s, 0, n, this.visualElement, !1));
  }
  stopAnimation() {
    rn((e) => this.getAxisMotionValue(e).stop());
  }
  /**
   * Drag works differently depending on which props are provided.
   *
   * - If _dragX and _dragY are provided, we output the gesture delta directly to those motion values.
   * - Otherwise, we apply the delta to the x/y motion values.
   */
  getAxisMotionValue(e) {
    const n = `_drag${e.toUpperCase()}`, o = this.visualElement.getProps()[n];
    return o || this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0);
  }
  /**
   * Measure the live box - projection.layout may or may not include the
   * drag transform, depending on when it was measured.
   */
  snapToCursor({ clientX: e, clientY: n }) {
    const { drag: s } = this.getProps(), o = { x: e, y: n }, l = this.visualElement.getTransformPagePoint()?.(o) || o, c = this.visualElement.measureViewportBox();
    rn((d) => {
      if (!w0(d, s, this.currentDirection))
        return;
      const p = this.getAxisMotionValue(d), { min: g, max: y } = c[d];
      p.set((p.get() || 0) + l[d] - Ze(g, y, 0.5));
    });
  }
  /**
   * When the viewport resizes we want to check if the measured constraints
   * have changed and, if so, reposition the element within those new constraints
   * relative to where it was before the resize.
   */
  scalePositionWithinConstraints() {
    if (!this.visualElement.current)
      return;
    const { drag: e, dragConstraints: n } = this.getProps(), { projection: s } = this.visualElement;
    if (!As(n) || !s || !this.constraints)
      return;
    this.stopAnimation();
    const o = this.constraints, l = { x: 0, y: 0 };
    rn((d) => {
      const p = this.getAxisMotionValue(d).get();
      l[d] = f9({ min: p, max: p }, o[d]);
    });
    const { transformTemplate: c } = this.visualElement.getProps();
    this.visualElement.current.style.transform = c ? c({}, "") : "none", s.root && s.root.updateScroll(), s.updateLayout(), this.constraints = !1, this.resolveConstraints(), rn((d) => {
      const p = this.getAxisMotionValue(d);
      if (!w0(d, e, null) || !p.get())
        return;
      const { min: g, max: y } = this.constraints[d];
      p.set(Ze(g, y, l[d]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    g9.set(this.visualElement, this);
    const e = this.visualElement.current, n = Ha(e, "pointerdown", (g) => {
      const { drag: y, dragListener: w = !0 } = this.getProps(), S = g.target, z = S !== e && c8(S);
      y && w && !z && this.start(g);
    });
    let s;
    const o = () => {
      const { dragConstraints: g } = this.getProps();
      As(g) && g.current && (this.constraints = this.resolveRefConstraints(), s || (s = y9(e, g.current, () => this.scalePositionWithinConstraints())));
    }, { projection: l } = this.visualElement, c = l.addEventListener("measure", o);
    l && !l.layout && (l.root && l.root.updateScroll(), l.updateLayout()), tt.read(o);
    const d = Qa(window, "resize", () => this.scalePositionWithinConstraints()), p = l.addEventListener("didUpdate", (({ delta: g, hasLayoutChanged: y }) => {
      this.isDragging && y && (rn((w) => {
        const S = this.getAxisMotionValue(w);
        S && (this.originPoint[w] += g[w].translate, S.set(S.get() + g[w].translate));
      }), this.visualElement.render());
    }));
    return () => {
      d(), n(), c(), p && p(), s && s();
    };
  }
  getProps() {
    const e = this.visualElement.getProps(), { drag: n = !1, dragDirectionLock: s = !1, dragPropagation: o = !1, dragConstraints: l = !1, dragElastic: c = pd, dragMomentum: d = !0 } = e;
    return {
      ...e,
      drag: n,
      dragDirectionLock: s,
      dragPropagation: o,
      dragConstraints: l,
      dragElastic: c,
      dragMomentum: d
    };
  }
}
function Am(t) {
  let e = !0;
  return () => {
    if (e) {
      e = !1;
      return;
    }
    t();
  };
}
function y9(t, e, n) {
  const s = Vp(t, Am(n)), o = Vp(e, Am(n));
  return () => {
    s(), o();
  };
}
function w0(t, e, n) {
  return (e === !0 || e === t) && (n === null || n === t);
}
function x9(t, e = 10) {
  let n = null;
  return Math.abs(t.y) > e ? n = "y" : Math.abs(t.x) > e && (n = "x"), n;
}
class w9 extends yi {
  constructor(e) {
    super(e), this.removeGroupControls = Yr, this.removeListeners = Yr, this.controls = new v9(e);
  }
  mount() {
    const { dragControls: e } = this.node.getProps();
    e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Yr;
  }
  update() {
    const { dragControls: e } = this.node.getProps(), { dragControls: n } = this.node.prevProps || {};
    e !== n && (this.removeGroupControls(), e && (this.removeGroupControls = e.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const Sc = (t) => (e, n) => {
  t && tt.update(() => t(e, n), !1, !0);
};
class b9 extends yi {
  constructor() {
    super(...arguments), this.removePointerDownListener = Yr;
  }
  onPointerDown(e) {
    this.session = new c5(e, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: u5(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: e, onPanStart: n, onPan: s, onPanEnd: o } = this.node.getProps();
    return {
      onSessionStart: Sc(e),
      onStart: Sc(n),
      onMove: Sc(s),
      onEnd: (l, c) => {
        delete this.session, o && tt.postRender(() => o(l, c));
      }
    };
  }
  mount() {
    this.removePointerDownListener = Ha(this.node.current, "pointerdown", (e) => this.onPointerDown(e));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let Cc = !1;
class k9 extends V.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: s, layoutId: o } = this.props, { projection: l } = e;
    l && (n.group && n.group.add(l), s && s.register && o && s.register(l), Cc && l.root.didUpdate(), l.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), l.setOptions({
      ...l.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), F0.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(e) {
    const { layoutDependency: n, visualElement: s, drag: o, isPresent: l } = this.props, { projection: c } = s;
    return c && (c.isPresent = l, e.layoutDependency !== n && c.setOptions({
      ...c.options,
      layoutDependency: n
    }), Cc = !0, o || e.layoutDependency !== n || n === void 0 || e.isPresent !== l ? c.willUpdate() : this.safeToRemove(), e.isPresent !== l && (l ? c.promote() : c.relegate() || tt.postRender(() => {
      const d = c.getStack();
      (!d || !d.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: e, layoutAnchor: n } = this.props, { projection: s } = e;
    s && (s.options.layoutAnchor = n, s.root.didUpdate(), c1.postRender(() => {
      !s.currentAnimation && s.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: s } = this.props, { projection: o } = e;
    Cc = !0, o && (o.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(o), s && s.deregister && s.deregister(o));
  }
  safeToRemove() {
    const { safeToRemove: e } = this.props;
    e && e();
  }
  render() {
    return null;
  }
}
function h5(t) {
  const [e, n] = t5(), s = V.useContext(Vd);
  return x.jsx(k9, { ...t, layoutGroup: s, switchLayoutGroup: V.useContext(o5), isPresent: e, safeToRemove: n });
}
const S9 = {
  pan: {
    Feature: b9
  },
  drag: {
    Feature: w9,
    ProjectionNode: e5,
    MeasureLayout: h5
  }
};
function Em(t, e, n) {
  const { props: s } = t;
  t.animationState && s.whileHover && t.animationState.setActive("whileHover", n === "Start");
  const o = "onHover" + n, l = s[o];
  l && tt.postRender(() => l(e, ol(e)));
}
class C9 extends yi {
  mount() {
    const { current: e } = this.node;
    e && (this.unmount = a8(e, (n, s) => (Em(this.node, s, "Start"), (o) => Em(this.node, o, "End"))));
  }
  unmount() {
  }
}
class z9 extends yi {
  constructor() {
    super(...arguments), this.isActive = !1;
  }
  onFocus() {
    let e = !1;
    try {
      e = this.node.current.matches(":focus-visible");
    } catch {
      e = !0;
    }
    !e || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
  }
  onBlur() {
    !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
  }
  mount() {
    this.unmount = no(Qa(this.node.current, "focus", () => this.onFocus()), Qa(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Dm(t, e, n) {
  const { props: s } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled)
    return;
  t.animationState && s.whileTap && t.animationState.setActive("whileTap", n === "Start");
  const o = "onTap" + (n === "End" ? "" : n), l = s[o];
  l && tt.postRender(() => l(e, ol(e)));
}
class T9 extends yi {
  mount() {
    const { current: e } = this.node;
    if (!e)
      return;
    const { globalTapTarget: n, propagate: s } = this.node.props;
    this.unmount = h8(e, (o, l) => (Dm(this.node, l, "Start"), (c, { success: d }) => Dm(this.node, c, d ? "End" : "Cancel")), {
      useGlobalTarget: n,
      stopPropagation: s?.tap === !1
    });
  }
  unmount() {
  }
}
const md = /* @__PURE__ */ new WeakMap(), zc = /* @__PURE__ */ new WeakMap(), M9 = (t) => {
  const e = md.get(t.target);
  e && e(t);
}, A9 = (t) => {
  t.forEach(M9);
};
function E9({ root: t, ...e }) {
  const n = t || document;
  zc.has(n) || zc.set(n, {});
  const s = zc.get(n), o = JSON.stringify(e);
  return s[o] || (s[o] = new IntersectionObserver(A9, { root: t, ...e })), s[o];
}
function D9(t, e, n) {
  const s = E9(e);
  return md.set(t, n), s.observe(t), () => {
    md.delete(t), s.unobserve(t);
  };
}
const P9 = {
  some: 0,
  all: 1
};
class N9 extends yi {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.stopObserver?.();
    const { viewport: e = {} } = this.node.getProps(), { root: n, margin: s, amount: o = "some", once: l } = e, c = {
      root: n ? n.current : void 0,
      rootMargin: s,
      threshold: typeof o == "number" ? o : P9[o]
    }, d = (p) => {
      const { isIntersecting: g } = p;
      if (this.isInView === g || (this.isInView = g, l && !g && this.hasEnteredView))
        return;
      g && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", g);
      const { onViewportEnter: y, onViewportLeave: w } = this.node.getProps(), S = g ? y : w;
      S && S(p);
    };
    this.stopObserver = D9(this.node.current, c, d);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: e, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(j9(e, n)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function j9({ viewport: t = {} }, { viewport: e = {} } = {}) {
  return (n) => t[n] !== e[n];
}
const R9 = {
  inView: {
    Feature: N9
  },
  tap: {
    Feature: T9
  },
  focus: {
    Feature: z9
  },
  hover: {
    Feature: C9
  }
}, L9 = {
  layout: {
    ProjectionNode: e5,
    MeasureLayout: h5
  }
}, I9 = {
  ...s9,
  ...R9,
  ...S9,
  ...L9
}, B9 = /* @__PURE__ */ e9(I9, t9), vr = B9;
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const O9 = (t) => t?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
function F9(t, e, n = []) {
  if (e == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: O9(t),
    size: 24,
    node: e,
    ...n.length > 0 ? { aliases: n } : {}
  };
}
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const V9 = (t) => {
  let e = "", n = !1;
  for (const s of t) {
    if (s === "-" || s === "_" || s <= " ") {
      n = e.length > 0;
      continue;
    }
    e.length === 0 ? e += s.toLowerCase() : e += n ? s.toUpperCase() : s, n = !1;
  }
  return e;
};
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const q9 = (t) => {
  const e = V9(t);
  return e.charAt(0).toUpperCase() + e.slice(1);
};
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gd = (...t) => t.filter((e, n, s) => !!e && e.trim() !== "" && s.indexOf(e) === n).join(" ").trim();
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hi = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
function Tc(t) {
  return t != null;
}
function H9(t, e = {}) {
  const n = e.attributeNames ?? {}, s = (S) => n[S] ?? S, o = t.size ?? t.width ?? Hi.width, l = t.size ?? t.height ?? Hi.height, c = t.aliases?.filter((S) => typeof S == "string" && S.trim() !== "").map((S) => `lucide-${S}`) ?? [], d = [...t.name ? [`lucide-${t.name}`] : [], ...c], p = e.className?.split(" ").filter(Boolean) ?? [], g = e.includeDefaultClasses === !1 ? gd(...p) : gd("lucide", ...d, ...p), y = e.absoluteStrokeWidth ? Number(e.strokeWidth ?? Hi["stroke-width"]) * Number(t.size ?? t.width ?? Hi.width) / Number(e.size ?? e.width ?? Hi.width) : e.strokeWidth ?? Hi["stroke-width"];
  return [
    "svg",
    {
      ...Object.entries(Hi).reduce((S, [z, A]) => (S[s(z)] = A, S), {}),
      ..."color" in e && e.color && {
        [s("stroke")]: e.color
      },
      ..."size" in e && Tc(e.size) && {
        [s("width")]: e.size,
        [s("height")]: e.size
      },
      ..."width" in e && Tc(e.width) && {
        [s("width")]: e.width
      },
      ..."height" in e && Tc(e.height) && {
        [s("height")]: e.height
      },
      [s("stroke-width")]: y,
      ...g && {
        [s("class")]: g
      },
      [s("viewBox")]: `0 0 ${o} ${l}`,
      ...e.hasA11yProp === !1 ? {
        [s("aria-hidden")]: "true"
      } : {},
      ..."attributes" in e && e.attributes
    },
    t.node.map((S) => {
      const [z, A, P] = S, D = e.nonScalingStroke ? { [s("vector-effect")]: "non-scaling-stroke", ...A } : A;
      return P ? [z, D, P] : [z, D];
    })
  ];
}
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
function $9(t, e = {}) {
  return H9(t, {
    ...e,
    attributeNames: {
      ...e.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _9 = (t) => {
  for (const e in t)
    if (e.startsWith("aria-") || e === "role" || e === "title")
      return !0;
  return !1;
}, U9 = V.createContext({}), W9 = () => V.useContext(U9), G9 = V.forwardRef(
  ({
    color: t,
    size: e,
    width: n,
    height: s,
    strokeWidth: o,
    absoluteStrokeWidth: l,
    nonScalingStroke: c,
    className: d = "",
    children: p,
    iconNode: g = [],
    icon: y = {
      node: g,
      aliases: [],
      size: 24
    },
    ...w
  }, S) => {
    const {
      size: z = 24,
      strokeWidth: A = 2,
      absoluteStrokeWidth: P = !1,
      nonScalingStroke: D = !1,
      color: q = "currentColor",
      className: H = ""
    } = W9() ?? {}, U = !!p || _9(w), [_, Z, ee = []] = $9(y, {
      color: t ?? q,
      width: n ?? e ?? z,
      height: s ?? e ?? z,
      strokeWidth: o ?? A,
      absoluteStrokeWidth: l ?? P,
      nonScalingStroke: c ?? D,
      className: gd(H, d),
      hasA11yProp: U,
      attributes: w
    });
    return V.createElement(
      _,
      {
        ref: S,
        ...Z
      },
      [
        ...ee.map(([L, O]) => V.createElement(L, O)),
        ...Array.isArray(p) ? p : [p]
      ]
    );
  }
);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
function Le(t, e = [], n = []) {
  const s = typeof t == "string" ? F9(t, e, n) : t, o = V.forwardRef(
    ({ className: l, ...c }, d) => V.createElement(G9, {
      ref: d,
      icon: s,
      className: l,
      ...c
    })
  );
  return s.name && (o.displayName = q9(s.name)), o;
}
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const f5 = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
f5.node;
const ll = Le(f5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p5 = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
p5.node;
const Y9 = Le(p5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m5 = {
  name: "book-open",
  size: 24,
  node: [
    ["path", { d: "M12 5v16", key: "1f6ucr" }],
    [
      "path",
      {
        d: "M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",
        key: "1fyvmf"
      }
    ]
  ]
};
m5.node;
const Pm = Le(m5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const g5 = {
  name: "bot",
  size: 24,
  node: [
    ["path", { d: "M12 8V4H8", key: "hb8ula" }],
    ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
    ["path", { d: "M2 14h2", key: "vft8re" }],
    ["path", { d: "M20 14h2", key: "4cs60a" }],
    ["path", { d: "M15 13v2", key: "1xurst" }],
    ["path", { d: "M9 13v2", key: "rq6x2g" }]
  ]
};
g5.node;
const Nm = Le(g5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const v5 = {
  name: "camera",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
        key: "18u6gg"
      }
    ],
    ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
  ]
};
v5.node;
const K9 = Le(v5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const y5 = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
y5.node;
const jm = Le(y5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const x5 = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
x5.node;
const X9 = Le(x5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w5 = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
w5.node;
const Rm = Le(w5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b5 = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
b5.node;
const Q9 = Le(b5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const k5 = {
  name: "circle-user-round",
  size: 24,
  node: [
    ["path", { d: "M17.925 20.056a6 6 0 0 0-11.851.001", key: "z69sun" }],
    ["circle", { cx: "12", cy: "11", r: "4", key: "1gt34v" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ],
  aliases: ["user-circle-2"]
};
k5.node;
const Mc = Le(k5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const S5 = {
  name: "circle-x",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "m9 9 6 6", key: "z0biqf" }]
  ],
  aliases: ["x-circle"]
};
S5.node;
const Z9 = Le(S5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const C5 = {
  name: "clipboard",
  size: 24,
  node: [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
    [
      "path",
      {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        key: "116196"
      }
    ]
  ]
};
C5.node;
const J9 = Le(C5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z5 = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
z5.node;
const ex = Le(z5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const T5 = {
  name: "graduation-cap",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
        key: "j76jl0"
      }
    ],
    ["path", { d: "M22 10v6", key: "1lu8f3" }],
    ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }]
  ]
};
T5.node;
const Es = Le(T5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const M5 = {
  name: "image",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
    ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
  ]
};
M5.node;
const tx = Le(M5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const A5 = {
  name: "list-checks",
  size: 24,
  node: [
    ["path", { d: "M13 5h8", key: "a7qcls" }],
    ["path", { d: "M13 12h8", key: "h98zly" }],
    ["path", { d: "M13 19h8", key: "c3s6r1" }],
    ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
    ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }]
  ]
};
A5.node;
const ul = Le(A5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const E5 = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
E5.node;
const Lm = Le(E5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const D5 = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
D5.node;
const rx = Le(D5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const P5 = {
  name: "message-square",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
        key: "18887p"
      }
    ]
  ]
};
P5.node;
const nx = Le(P5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const N5 = {
  name: "mic",
  size: 24,
  node: [
    ["path", { d: "M12 19v3", key: "npa21l" }],
    ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
    ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }]
  ]
};
N5.node;
const ix = Le(N5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j5 = {
  name: "moon",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
        key: "kfwtm"
      }
    ]
  ]
};
j5.node;
const Im = Le(j5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const R5 = {
  name: "panel-left",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }]
  ],
  aliases: ["sidebar"]
};
R5.node;
const sx = Le(R5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L5 = {
  name: "paperclip",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",
        key: "1miecu"
      }
    ]
  ]
};
L5.node;
const Ac = Le(L5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const I5 = {
  name: "pen-line",
  size: 24,
  node: [
    ["path", { d: "M13 21h8", key: "1jsn5i" }],
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
        key: "1a8usu"
      }
    ]
  ],
  aliases: ["edit-3"]
};
I5.node;
const ax = Le(I5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const B5 = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
B5.node;
const ox = Le(B5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const O5 = {
  name: "refresh-cw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]
};
O5.node;
const v1 = Le(O5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const F5 = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
F5.node;
const lx = Le(F5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const V5 = {
  name: "send",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3"
      }
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
  ]
};
V5.node;
const ux = Le(V5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const q5 = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
q5.node;
const Bm = Le(q5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const H5 = {
  name: "sparkles",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
        key: "1s2grr"
      }
    ],
    ["path", { d: "M20 2v4", key: "1rf3ol" }],
    ["path", { d: "M22 4h-4", key: "gwowj6" }],
    ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
  ],
  aliases: ["stars"]
};
H5.node;
const b0 = Le(H5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $5 = {
  name: "sun",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
    ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
    ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
  ]
};
$5.node;
const Om = Le($5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _5 = {
  name: "target",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]
};
_5.node;
const cx = Le(_5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const U5 = {
  name: "trash",
  size: 24,
  node: [
    ["path", { d: "M10 11v6", key: "nco0om" }],
    ["path", { d: "M14 11v6", key: "outv1u" }],
    ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
  ],
  aliases: ["trash-2"]
};
U5.node;
const vd = Le(U5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const W5 = {
  name: "triangle-alert",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
        key: "wmoenq"
      }
    ],
    ["path", { d: "M12 9v4", key: "juzpu7" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["alert-triangle"]
};
W5.node;
const G5 = Le(W5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Y5 = {
  name: "trophy",
  size: 24,
  node: [
    ["path", { d: "M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2", key: "pwuv1l" }],
    ["path", { d: "M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2", key: "1y54w1" }],
    ["path", { d: "M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3", key: "e30mpu" }],
    ["path", { d: "M4 22h16", key: "57wxv0" }],
    ["path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z", key: "1mhfuq" }],
    ["path", { d: "M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3", key: "i0yafy" }]
  ]
};
Y5.node;
const dx = Le(Y5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const K5 = {
  name: "volume-2",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw"
      }
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
    ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
  ]
};
K5.node;
const hx = Le(K5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const X5 = {
  name: "volume-x",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z",
        key: "1p7khw"
      }
    ],
    ["path", { d: "m16.5 14.5 5-5", key: "cul3yw" }],
    ["path", { d: "m16.5 9.5 5 5", key: "1akey5" }]
  ]
};
X5.node;
const fx = Le(X5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Q5 = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
Q5.node;
const js = Le(Q5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Z5 = {
  name: "zap",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",
        key: "1v7up4"
      }
    ]
  ]
};
Z5.node;
const Fm = Le(Z5);
function ur(...t) {
  return t.filter(Boolean).join(" ");
}
class re extends Error {
  // The underlying error message without any context added.
  constructor(e, n) {
    var s = "KaTeX parse error: " + e, o, l, c = n && n.loc;
    if (c && c.start <= c.end) {
      var d = c.lexer.input;
      o = c.start, l = c.end, o === d.length ? s += " at end of input: " : s += " at position " + (o + 1) + ": ";
      var p = d.slice(o, l).replace(/[^]/g, "$&̲"), g;
      o > 15 ? g = "…" + d.slice(o - 15, o) : g = d.slice(0, o);
      var y;
      l + 15 < d.length ? y = d.slice(l, l + 15) + "…" : y = d.slice(l), s += g + p + y;
    }
    super(s), this.name = "ParseError", this.position = void 0, this.length = void 0, this.rawMessage = void 0, Object.setPrototypeOf(this, re.prototype), this.position = o, o != null && l != null && (this.length = l - o), this.rawMessage = e;
  }
}
var px = /([A-Z])/g, mx = (t) => t.replace(px, "-$1").toLowerCase(), gx = {
  "&": "&amp;",
  ">": "&gt;",
  "<": "&lt;",
  '"': "&quot;",
  "'": "&#x27;"
}, vx = /[&><"']/g, _t = (t) => String(t).replace(vx, (e) => gx[e]), V0 = (t) => t.type === "ordgroup" || t.type === "color" ? t.body.length === 1 ? V0(t.body[0]) : t : t.type === "font" ? V0(t.body) : t, yx = /* @__PURE__ */ new Set(["mathord", "textord", "atom"]), Rn = (t) => yx.has(V0(t).type), xx = (t) => {
  var e = /^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(t);
  return e ? e[2] !== ":" || !/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(e[1]) ? null : e[1].toLowerCase() : "_relative";
}, yd = {
  displayMode: {
    type: "boolean",
    description: "Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",
    cli: "-d, --display-mode"
  },
  output: {
    type: {
      enum: ["htmlAndMathml", "html", "mathml"]
    },
    description: "Determines the markup language of the output.",
    cli: "-F, --format <type>"
  },
  leqno: {
    type: "boolean",
    description: "Render display math in leqno style (left-justified tags)."
  },
  fleqn: {
    type: "boolean",
    description: "Render display math flush left."
  },
  throwOnError: {
    type: "boolean",
    default: !0,
    cli: "-t, --no-throw-on-error",
    cliDescription: "Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."
  },
  errorColor: {
    type: "string",
    default: "#cc0000",
    cli: "-c, --error-color <color>",
    cliDescription: "A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",
    cliProcessor: (t) => "#" + t
  },
  macros: {
    type: "object",
    cli: "-m, --macro <def>",
    cliDescription: "Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",
    cliDefault: [],
    cliProcessor: (t, e) => (e.push(t), e)
  },
  minRuleThickness: {
    type: "number",
    description: "Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",
    processor: (t) => Math.max(0, t),
    cli: "--min-rule-thickness <size>",
    cliProcessor: parseFloat
  },
  colorIsTextColor: {
    type: "boolean",
    description: "Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",
    cli: "-b, --color-is-text-color"
  },
  strict: {
    type: [{
      enum: ["warn", "ignore", "error"]
    }, "boolean", "function"],
    description: "Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",
    cli: "-S, --strict",
    cliDefault: !1
  },
  trust: {
    type: ["boolean", "function"],
    description: "Trust the input, enabling all HTML features such as \\url.",
    cli: "-T, --trust"
  },
  maxSize: {
    type: "number",
    default: 1 / 0,
    description: "If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",
    processor: (t) => Math.max(0, t),
    cli: "-s, --max-size <n>",
    cliProcessor: parseInt
  },
  maxExpand: {
    type: "number",
    default: 1e3,
    description: "Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",
    processor: (t) => Math.max(0, t),
    cli: "-e, --max-expand <n>",
    cliProcessor: (t) => t === "Infinity" ? 1 / 0 : parseInt(t)
  },
  globalGroup: {
    type: "boolean",
    cli: !1
  }
};
function wx(t) {
  if (typeof t != "string")
    return t.enum[0];
  switch (t) {
    case "boolean":
      return !1;
    case "string":
      return "";
    case "number":
      return 0;
    case "object":
      return {};
    default:
      throw new Error("Unexpected schema type; settings must declare an explicit default.");
  }
}
function bx(t) {
  if (Object.prototype.hasOwnProperty.call(t, "default") && t.default !== void 0)
    return t.default;
  var e = Array.isArray(t.type) ? t.type[0] : t.type;
  return wx(e);
}
function kx(t, e, n, s) {
  var o = Object.prototype.hasOwnProperty.call(n, e) ? n[e] : void 0, l = Object.prototype.hasOwnProperty.call(s, "processor") ? s.processor : void 0;
  t[e] = o !== void 0 ? l ? l(o) : o : bx(s);
}
class y1 {
  constructor(e) {
    e === void 0 && (e = {}), this.displayMode = void 0, this.output = void 0, this.leqno = void 0, this.fleqn = void 0, this.throwOnError = void 0, this.errorColor = void 0, this.macros = void 0, this.minRuleThickness = void 0, this.colorIsTextColor = void 0, this.strict = void 0, this.trust = void 0, this.maxSize = void 0, this.maxExpand = void 0, this.globalGroup = void 0, e = e || {};
    for (var n of Object.keys(yd)) {
      var s = yd[n];
      s && kx(this, n, e, s);
    }
  }
  /**
   * Check whether to test potentially dangerous input, and return
   * `true` (trusted) or `false` (untrusted).  The sole argument `context`
   * should be an object with `command` field specifying the relevant LaTeX
   * command (as a string starting with `\`), and any other arguments, etc.
   * If `context` has a `url` field, a `protocol` field will automatically
   * get added by this function (changing the specified object).
   */
  isTrusted(e) {
    if ("url" in e && e.url && !e.protocol) {
      var n = xx(e.url);
      if (n == null)
        return !1;
      e.protocol = n;
    }
    var s = typeof this.trust == "function" ? this.trust(e) : this.trust;
    return !!s;
  }
}
class li {
  constructor(e, n, s) {
    this.id = void 0, this.size = void 0, this.cramped = void 0, this.id = e, this.size = n, this.cramped = s;
  }
  /**
   * Get the style of a superscript given a base in the current style.
   */
  sup() {
    return sn[Sx[this.id]];
  }
  /**
   * Get the style of a subscript given a base in the current style.
   */
  sub() {
    return sn[Cx[this.id]];
  }
  /**
   * Get the style of a fraction numerator given the fraction in the current
   * style.
   */
  fracNum() {
    return sn[zx[this.id]];
  }
  /**
   * Get the style of a fraction denominator given the fraction in the current
   * style.
   */
  fracDen() {
    return sn[Tx[this.id]];
  }
  /**
   * Get the cramped version of a style (in particular, cramping a cramped style
   * doesn't change the style).
   */
  cramp() {
    return sn[Mx[this.id]];
  }
  /**
   * Get a text or display version of this style.
   */
  text() {
    return sn[Ax[this.id]];
  }
  /**
   * Return true if this style is tightly spaced (scriptstyle/scriptscriptstyle)
   */
  isTight() {
    return this.size >= 2;
  }
}
var x1 = 0, Z0 = 1, Ls = 2, Dn = 3, Za = 4, Rr = 5, Bs = 6, Zt = 7, sn = [new li(x1, 0, !1), new li(Z0, 0, !0), new li(Ls, 1, !1), new li(Dn, 1, !0), new li(Za, 2, !1), new li(Rr, 2, !0), new li(Bs, 3, !1), new li(Zt, 3, !0)], Sx = [Za, Rr, Za, Rr, Bs, Zt, Bs, Zt], Cx = [Rr, Rr, Rr, Rr, Zt, Zt, Zt, Zt], zx = [Ls, Dn, Za, Rr, Bs, Zt, Bs, Zt], Tx = [Dn, Dn, Rr, Rr, Zt, Zt, Zt, Zt], Mx = [Z0, Z0, Dn, Dn, Rr, Rr, Zt, Zt], Ax = [x1, Z0, Ls, Dn, Ls, Dn, Ls, Dn], Ee = {
  DISPLAY: sn[x1],
  TEXT: sn[Ls],
  SCRIPT: sn[Za],
  SCRIPTSCRIPT: sn[Bs]
}, xd = [{
  // Latin characters beyond the Latin-1 characters we have metrics for.
  // Needed for Czech, Hungarian and Turkish text, for example.
  name: "latin",
  blocks: [
    [256, 591],
    // Latin Extended-A and Latin Extended-B
    [768, 879]
    // Combining Diacritical marks
  ]
}, {
  // The Cyrillic script used by Russian and related languages.
  // A Cyrillic subset used to be supported as explicitly defined
  // symbols in symbols.js
  name: "cyrillic",
  blocks: [[1024, 1279]]
}, {
  // Armenian
  name: "armenian",
  blocks: [[1328, 1423]]
}, {
  // The Brahmic scripts of South and Southeast Asia
  // Devanagari (0900–097F)
  // Bengali (0980–09FF)
  // Gurmukhi (0A00–0A7F)
  // Gujarati (0A80–0AFF)
  // Oriya (0B00–0B7F)
  // Tamil (0B80–0BFF)
  // Telugu (0C00–0C7F)
  // Kannada (0C80–0CFF)
  // Malayalam (0D00–0D7F)
  // Sinhala (0D80–0DFF)
  // Thai (0E00–0E7F)
  // Lao (0E80–0EFF)
  // Tibetan (0F00–0FFF)
  // Myanmar (1000–109F)
  name: "brahmic",
  blocks: [[2304, 4255]]
}, {
  name: "georgian",
  blocks: [[4256, 4351]]
}, {
  // Chinese and Japanese.
  // The "k" in cjk is for Korean, but we've separated Korean out
  name: "cjk",
  blocks: [
    [12288, 12543],
    // CJK symbols and punctuation, Hiragana, Katakana
    [19968, 40879],
    // CJK ideograms
    [65280, 65376]
    // Fullwidth punctuation
    // TODO: add halfwidth Katakana and Romanji glyphs
  ]
}, {
  // Korean
  name: "hangul",
  blocks: [[44032, 55215]]
}];
function Ex(t) {
  for (var e = 0; e < xd.length; e++)
    for (var n = xd[e], s = 0; s < n.blocks.length; s++) {
      var o = n.blocks[s];
      if (t >= o[0] && t <= o[1])
        return n.name;
    }
  return null;
}
var q0 = [];
xd.forEach((t) => t.blocks.forEach((e) => q0.push(...e)));
function J5(t) {
  for (var e = 0; e < q0.length; e += 2)
    if (t >= q0[e] && t <= q0[e + 1])
      return !0;
  return !1;
}
var At = (t) => t + " " + t, Ts = 80, Dx = function(e, n) {
  return "M95," + (622 + e + n) + `
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l` + e / 2.075 + " -" + e + `
c5.3,-9.3,12,-14,20,-14
H400000v` + (40 + e) + `H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M` + (834 + e) + " " + n + "h400000v" + (40 + e) + "h-400000z";
}, Px = function(e, n) {
  return "M263," + (601 + e + n) + `c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l` + e / 2.084 + " -" + e + `
c4.7,-7.3,11,-11,19,-11
H40000v` + (40 + e) + `H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M` + (1001 + e) + " " + n + "h400000v" + (40 + e) + "h-400000z";
}, Nx = function(e, n) {
  return "M983 " + (10 + e + n) + `
l` + e / 3.13 + " -" + e + `
c4,-6.7,10,-10,18,-10 H400000v` + (40 + e) + `
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M` + (1001 + e) + " " + n + "h400000v" + (40 + e) + "h-400000z";
}, jx = function(e, n) {
  return "M424," + (2398 + e + n) + `
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l` + e / 4.223 + " -" + e + `c4,-6.7,10,-10,18,-10 H400000
v` + (40 + e) + `H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M` + (1001 + e) + " " + n + `
h400000v` + (40 + e) + "h-400000z";
}, Rx = function(e, n) {
  return "M473," + (2713 + e + n) + `
c339.3,-1799.3,509.3,-2700,510,-2702 l` + e / 5.298 + " -" + e + `
c3.3,-7.3,9.3,-11,18,-11 H400000v` + (40 + e) + `H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM` + (1001 + e) + " " + n + "h400000v" + (40 + e) + "H1017.7z";
}, Lx = function(e) {
  var n = e / 2;
  return "M400000 " + e + " H0 L" + n + " 0 l65 45 L145 " + (e - 80) + " H400000z";
}, Ix = function(e, n, s) {
  var o = s - 54 - n - e;
  return "M702 " + (e + n) + "H400000" + (40 + e) + `
H742v` + o + `l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 ` + n + "H400000v" + (40 + e) + "H742z";
}, Bx = function(e, n, s) {
  n = 1e3 * n;
  var o = "";
  switch (e) {
    case "sqrtMain":
      o = Dx(n, Ts);
      break;
    case "sqrtSize1":
      o = Px(n, Ts);
      break;
    case "sqrtSize2":
      o = Nx(n, Ts);
      break;
    case "sqrtSize3":
      o = jx(n, Ts);
      break;
    case "sqrtSize4":
      o = Rx(n, Ts);
      break;
    case "sqrtTall":
      o = Ix(n, Ts, s);
  }
  return o;
}, Ox = function(e, n) {
  switch (e) {
    case "⎜":
      return At("M291 0 H417 V" + n + " H291z");
    case "∣":
      return At("M145 0 H188 V" + n + " H145z");
    case "∥":
      return At("M145 0 H188 V" + n + " H145z") + At("M367 0 H410 V" + n + " H367z");
    case "⎟":
      return At("M457 0 H583 V" + n + " H457z");
    case "⎢":
      return At("M319 0 H403 V" + n + " H319z");
    case "⎥":
      return At("M263 0 H347 V" + n + " H263z");
    case "⎪":
      return At("M384 0 H504 V" + n + " H384z");
    case "⏐":
      return At("M312 0 H355 V" + n + " H312z");
    case "‖":
      return At("M257 0 H300 V" + n + " H257z") + At("M478 0 H521 V" + n + " H478z");
    default:
      return "";
  }
}, Vm = {
  // The doubleleftarrow geometry is from glyph U+21D0 in the font KaTeX Main
  doubleleftarrow: `M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`,
  // doublerightarrow is from glyph U+21D2 in font KaTeX Main
  doublerightarrow: `M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`,
  // leftarrow is from glyph U+2190 in font KaTeX Main
  leftarrow: `M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`,
  // overbrace is from glyphs U+23A9/23A8/23A7 in font KaTeX_Size4-Regular
  leftbrace: `M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`,
  leftbraceunder: `M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`,
  // overgroup is from the MnSymbol package (public domain)
  leftgroup: `M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`,
  leftgroupunder: `M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`,
  // Harpoons are from glyph U+21BD in font KaTeX Main
  leftharpoon: `M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`,
  leftharpoonplus: `M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`,
  leftharpoondown: `M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`,
  leftharpoondownplus: `M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`,
  // hook is from glyph U+21A9 in font KaTeX Main
  lefthook: `M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`,
  leftlinesegment: At("M40 281 V428 H0 V94 H40 V241 H400000 v40z"),
  leftbracketunder: At("M0 0 h120 V290 H399995 v120 H0z"),
  leftbracketover: At("M0 440 h120 V150 H399995 v-120 H0z"),
  leftmapsto: At("M40 281 V448H0V74H40V241H400000v40z"),
  // tofrom is from glyph U+21C4 in font KaTeX AMS Regular
  leftToFrom: `M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,
  longequal: At("M0 50 h400000 v40H0z m0 194h40000v40H0z"),
  midbrace: `M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`,
  midbraceunder: `M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`,
  oiintSize1: `M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`,
  oiintSize2: `M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`,
  oiiintSize1: `M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`,
  oiiintSize2: `M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`,
  rightarrow: `M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`,
  rightbrace: `M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`,
  rightbraceunder: `M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`,
  rightgroup: `M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`,
  rightgroupunder: `M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`,
  rightharpoon: `M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`,
  rightharpoonplus: `M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`,
  rightharpoondown: `M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`,
  rightharpoondownplus: `M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`,
  righthook: `M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,
  rightlinesegment: At("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"),
  rightbracketunder: At("M399995 0 h-120 V290 H0 v120 H400000z"),
  rightbracketover: At("M399995 440 h-120 V150 H0 v-120 H399995z"),
  rightToFrom: `M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`,
  // twoheadleftarrow is from glyph U+219E in font KaTeX AMS Regular
  twoheadleftarrow: `M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`,
  twoheadrightarrow: `M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`,
  // tilde1 is a modified version of a glyph from the MnSymbol package
  tilde1: `M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`,
  // ditto tilde2, tilde3, & tilde4
  tilde2: `M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`,
  tilde3: `M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`,
  tilde4: `M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`,
  // vec is from glyph U+20D7 in font KaTeX Main
  vec: `M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`,
  // widehat1 is a modified version of a glyph from the MnSymbol package
  widehat1: `M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`,
  // ditto widehat2, widehat3, & widehat4
  widehat2: `M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,
  widehat3: `M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,
  widehat4: `M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,
  // widecheck paths are all inverted versions of widehat
  widecheck1: `M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`,
  widecheck2: `M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,
  widecheck3: `M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,
  widecheck4: `M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,
  // The next ten paths support reaction arrows from the mhchem package.
  // Arrows for \ce{<-->} are offset from xAxis by 0.22ex, per mhchem in LaTeX
  // baraboveleftarrow is mostly from glyph U+2190 in font KaTeX Main
  baraboveleftarrow: `M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`,
  // rightarrowabovebar is mostly from glyph U+2192, KaTeX Main
  rightarrowabovebar: `M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`,
  // The short left harpoon has 0.5em (i.e. 500 units) kern on the left end.
  // Ref from mhchem.sty: \rlap{\raisebox{-.22ex}{$\kern0.5em
  baraboveshortleftharpoon: `M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`,
  rightharpoonaboveshortbar: `M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`,
  shortbaraboveleftharpoon: `M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`,
  shortrightharpoonabovebar: `M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`
}, Fx = function(e, n) {
  switch (e) {
    case "lbrack":
      return "M403 1759 V84 H666 V0 H319 V1759 v" + n + ` v1759 v84 h347 v-84
H403z M403 1759 V0 H319 V1759 v` + n + " v1759 v84 h84z";
    case "rbrack":
      return "M347 1759 V0 H0 V84 H263 V1759 v" + n + ` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v` + n + " v1759 h84z";
    case "vert":
      return "M145 15 v585 v" + n + ` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v` + -n + ` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v` + n + " v585 h43z";
    case "doublevert":
      return "M145 15 v585 v" + n + ` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v` + -n + ` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v` + n + ` v585 h43z
M367 15 v585 v` + n + ` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v` + -n + ` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v` + n + " v585 h43z";
    case "lfloor":
      return "M319 602 V0 H403 V602 v" + n + ` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v` + n + " v1715 H319z";
    case "rfloor":
      return "M319 602 V0 H403 V602 v" + n + ` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v` + n + " v1715 H319z";
    case "lceil":
      return "M403 1759 V84 H666 V0 H319 V1759 v" + n + ` v602 h84z
M403 1759 V0 H319 V1759 v` + n + " v602 h84z";
    case "rceil":
      return "M347 1759 V0 H0 V84 H263 V1759 v" + n + ` v602 h84z
M347 1759 V0 h-84 V1759 v` + n + " v602 h84z";
    case "lparen":
      return `M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,` + (n + 84) + `c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-` + (n + 92) + `c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;
    case "rparen":
      return `M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,` + (n + 9) + `
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-` + (n + 144) + `c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;
    default:
      throw new Error("Unknown stretchy delimiter.");
  }
};
function Vx(t) {
  return "toText" in t;
}
class Hs {
  // Never used; needed for satisfying interface.
  constructor(e) {
    this.children = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.children = e, this.classes = [], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = {};
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  /** Convert the fragment into a node. */
  toNode() {
    for (var e = document.createDocumentFragment(), n = 0; n < this.children.length; n++)
      e.appendChild(this.children[n].toNode());
    return e;
  }
  /** Convert the fragment into HTML markup. */
  toMarkup() {
    for (var e = "", n = 0; n < this.children.length; n++)
      e += this.children[n].toMarkup();
    return e;
  }
  /**
   * Converts the math node into a string, similar to innerText. Applies to
   * MathDomNode's only.
   */
  toText() {
    return this.children.map((e) => {
      if (Vx(e))
        return e.toText();
      throw new Error("Expected MathDomNode with toText, got " + e.constructor.name);
    }).join("");
  }
}
var wd = {
  // https://en.wikibooks.org/wiki/LaTeX/Lengths and
  // https://tex.stackexchange.com/a/8263
  pt: 1,
  // TeX point
  mm: 7227 / 2540,
  // millimeter
  cm: 7227 / 254,
  // centimeter
  in: 72.27,
  // inch
  bp: 803 / 800,
  // big (PostScript) points
  pc: 12,
  // pica
  dd: 1238 / 1157,
  // didot
  cc: 14856 / 1157,
  // cicero (12 didot)
  nd: 685 / 642,
  // new didot
  nc: 1370 / 107,
  // new cicero (12 new didot)
  sp: 1 / 65536,
  // scaled point (TeX's internal smallest unit)
  // https://tex.stackexchange.com/a/41371
  px: 803 / 800
  // \pdfpxdimen defaults to 1 bp in pdfTeX and LuaTeX
}, qx = {
  ex: !0,
  em: !0,
  mu: !0
}, e3 = function(e) {
  return typeof e != "string" && (e = e.unit), e in wd || e in qx || e === "ex";
}, pt = function(e, n) {
  var s;
  if (e.unit in wd)
    s = wd[e.unit] / n.fontMetrics().ptPerEm / n.sizeMultiplier;
  else if (e.unit === "mu")
    s = n.fontMetrics().cssEmPerMu;
  else {
    var o;
    if (n.style.isTight() ? o = n.havingStyle(n.style.text()) : o = n, e.unit === "ex")
      s = o.fontMetrics().xHeight;
    else if (e.unit === "em")
      s = o.fontMetrics().quad;
    else
      throw new re("Invalid unit: '" + e.unit + "'");
    o !== n && (s *= o.sizeMultiplier / n.sizeMultiplier);
  }
  return Math.min(e.number * s, n.maxSize);
}, ae = function(e) {
  return +e.toFixed(4) + "em";
}, pi = function(e) {
  return e.filter((n) => n).join(" ");
}, w1 = function(e) {
  var n = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o !== void 0 && (n += mx(s) + ":" + o + ";");
  }
  return n;
}, t3 = function(e, n, s) {
  if (this.classes = e || [], this.attributes = {}, this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = s || {}, n) {
    n.style.isTight() && this.classes.push("mtight");
    var o = n.getColor();
    o && (this.style.color = o);
  }
}, r3 = function(e) {
  var n = document.createElement(e);
  n.className = pi(this.classes), Object.assign(n.style, this.style);
  for (var s of Object.keys(this.attributes))
    n.setAttribute(s, this.attributes[s]);
  for (var o = 0; o < this.children.length; o++)
    n.appendChild(this.children[o].toNode());
  return n;
}, Hx = /[\s"'>/=\x00-\x1f]/, n3 = function(e) {
  var n = "<" + e;
  this.classes.length && (n += ' class="' + _t(pi(this.classes)) + '"');
  var s = w1(this.style);
  s && (n += ' style="' + _t(s) + '"');
  for (var o of Object.keys(this.attributes)) {
    if (Hx.test(o))
      throw new re("Invalid attribute name '" + o + "'");
    n += " " + o + '="' + _t(this.attributes[o]) + '"';
  }
  n += ">";
  for (var l = 0; l < this.children.length; l++)
    n += this.children[l].toMarkup();
  return n += "</" + e + ">", n;
};
class $s {
  constructor(e, n, s, o) {
    this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.width = void 0, this.maxFontSize = void 0, this.style = void 0, this.italic = void 0, t3.call(this, e, s, o), this.children = n || [];
  }
  /**
   * Sets an arbitrary attribute on the span. Warning: use this wisely. Not
   * all browsers support attributes the same, and having too many custom
   * attributes is probably bad.
   */
  setAttribute(e, n) {
    this.attributes[e] = n;
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    return r3.call(this, "span");
  }
  toMarkup() {
    return n3.call(this, "span");
  }
}
class cl {
  constructor(e, n, s, o) {
    this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, t3.call(this, n, o), this.children = s || [], this.setAttribute("href", e);
  }
  setAttribute(e, n) {
    this.attributes[e] = n;
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    return r3.call(this, "a");
  }
  toMarkup() {
    return n3.call(this, "a");
  }
}
class $x {
  constructor(e, n, s) {
    this.src = void 0, this.alt = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.alt = n, this.src = e, this.classes = ["mord"], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = s;
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    var e = document.createElement("img");
    return e.src = this.src, e.alt = this.alt, e.className = "mord", Object.assign(e.style, this.style), e;
  }
  toMarkup() {
    var e = '<img src="' + _t(this.src) + '"' + (' alt="' + _t(this.alt) + '"'), n = w1(this.style);
    return n && (e += ' style="' + _t(n) + '"'), e += "'/>", e;
  }
}
var _x = {
  î: "ı̂",
  ï: "ı̈",
  í: "ı́",
  // 'ī': '\u0131\u0304', // enable when we add Extended Latin
  ì: "ı̀"
};
class wr {
  constructor(e, n, s, o, l, c, d, p) {
    this.text = void 0, this.height = void 0, this.depth = void 0, this.italic = void 0, this.skew = void 0, this.width = void 0, this.maxFontSize = void 0, this.classes = void 0, this.style = void 0, this.text = e, this.height = n || 0, this.depth = s || 0, this.italic = o || 0, this.skew = l || 0, this.width = c || 0, this.classes = d || [], this.style = p || {}, this.maxFontSize = 0;
    var g = Ex(this.text.charCodeAt(0));
    g && this.classes.push(g + "_fallback"), /[îïíì]/.test(this.text) && (this.text = _x[this.text]);
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  /**
   * Creates a text node or span from a symbol node. Note that a span is only
   * created if it is needed.
   */
  toNode() {
    var e = document.createTextNode(this.text), n = null;
    return this.italic > 0 && (n = document.createElement("span"), n.style.marginRight = ae(this.italic)), this.classes.length > 0 && (n = n || document.createElement("span"), n.className = pi(this.classes)), Object.keys(this.style).length > 0 && (n = n || document.createElement("span"), Object.assign(n.style, this.style)), n ? (n.appendChild(e), n) : e;
  }
  /**
   * Creates markup for a symbol node.
   */
  toMarkup() {
    var e = !1, n = "<span";
    this.classes.length && (e = !0, n += ' class="', n += _t(pi(this.classes)), n += '"');
    var s = "";
    this.italic > 0 && (s += "margin-right:" + ae(this.italic) + ";"), s += w1(this.style), s && (e = !0, n += ' style="' + _t(s) + '"');
    var o = _t(this.text);
    return e ? (n += ">", n += o, n += "</span>", n) : o;
  }
}
class Nn {
  constructor(e, n) {
    this.children = void 0, this.attributes = void 0, this.children = e || [], this.attributes = n || {};
  }
  toNode() {
    var e = "http://www.w3.org/2000/svg", n = document.createElementNS(e, "svg");
    for (var s of Object.keys(this.attributes))
      n.setAttribute(s, this.attributes[s]);
    for (var o = 0; o < this.children.length; o++)
      n.appendChild(this.children[o].toNode());
    return n;
  }
  toMarkup() {
    var e = '<svg xmlns="http://www.w3.org/2000/svg"';
    for (var n of Object.keys(this.attributes))
      e += " " + n + '="' + _t(this.attributes[n]) + '"';
    e += ">";
    for (var s = 0; s < this.children.length; s++)
      e += this.children[s].toMarkup();
    return e += "</svg>", e;
  }
}
class mi {
  constructor(e, n) {
    this.pathName = void 0, this.alternate = void 0, this.pathName = e, this.alternate = n;
  }
  toNode() {
    var e = "http://www.w3.org/2000/svg", n = document.createElementNS(e, "path");
    return this.alternate ? n.setAttribute("d", this.alternate) : n.setAttribute("d", Vm[this.pathName]), n;
  }
  toMarkup() {
    return this.alternate ? '<path d="' + _t(this.alternate) + '"/>' : '<path d="' + _t(Vm[this.pathName]) + '"/>';
  }
}
class bd {
  constructor(e) {
    this.attributes = void 0, this.attributes = e || {};
  }
  toNode() {
    var e = "http://www.w3.org/2000/svg", n = document.createElementNS(e, "line");
    for (var s of Object.keys(this.attributes))
      n.setAttribute(s, this.attributes[s]);
    return n;
  }
  toMarkup() {
    var e = "<line";
    for (var n of Object.keys(this.attributes))
      e += " " + n + '="' + _t(this.attributes[n]) + '"';
    return e += "/>", e;
  }
}
function Ux(t) {
  if (t instanceof wr)
    return t;
  throw new Error("Expected symbolNode but got " + String(t) + ".");
}
function Wx(t) {
  if (t instanceof $s)
    return t;
  throw new Error("Expected span<HtmlDomNode> but got " + String(t) + ".");
}
var Gx = (t) => t instanceof $s || t instanceof cl || t instanceof Hs, an = {
  "AMS-Regular": {
    32: [0, 0, 0, 0, 0.25],
    65: [0, 0.68889, 0, 0, 0.72222],
    66: [0, 0.68889, 0, 0, 0.66667],
    67: [0, 0.68889, 0, 0, 0.72222],
    68: [0, 0.68889, 0, 0, 0.72222],
    69: [0, 0.68889, 0, 0, 0.66667],
    70: [0, 0.68889, 0, 0, 0.61111],
    71: [0, 0.68889, 0, 0, 0.77778],
    72: [0, 0.68889, 0, 0, 0.77778],
    73: [0, 0.68889, 0, 0, 0.38889],
    74: [0.16667, 0.68889, 0, 0, 0.5],
    75: [0, 0.68889, 0, 0, 0.77778],
    76: [0, 0.68889, 0, 0, 0.66667],
    77: [0, 0.68889, 0, 0, 0.94445],
    78: [0, 0.68889, 0, 0, 0.72222],
    79: [0.16667, 0.68889, 0, 0, 0.77778],
    80: [0, 0.68889, 0, 0, 0.61111],
    81: [0.16667, 0.68889, 0, 0, 0.77778],
    82: [0, 0.68889, 0, 0, 0.72222],
    83: [0, 0.68889, 0, 0, 0.55556],
    84: [0, 0.68889, 0, 0, 0.66667],
    85: [0, 0.68889, 0, 0, 0.72222],
    86: [0, 0.68889, 0, 0, 0.72222],
    87: [0, 0.68889, 0, 0, 1],
    88: [0, 0.68889, 0, 0, 0.72222],
    89: [0, 0.68889, 0, 0, 0.72222],
    90: [0, 0.68889, 0, 0, 0.66667],
    107: [0, 0.68889, 0, 0, 0.55556],
    160: [0, 0, 0, 0, 0.25],
    165: [0, 0.675, 0.025, 0, 0.75],
    174: [0.15559, 0.69224, 0, 0, 0.94666],
    240: [0, 0.68889, 0, 0, 0.55556],
    295: [0, 0.68889, 0, 0, 0.54028],
    710: [0, 0.825, 0, 0, 2.33334],
    732: [0, 0.9, 0, 0, 2.33334],
    770: [0, 0.825, 0, 0, 2.33334],
    771: [0, 0.9, 0, 0, 2.33334],
    989: [0.08167, 0.58167, 0, 0, 0.77778],
    1008: [0, 0.43056, 0.04028, 0, 0.66667],
    8245: [0, 0.54986, 0, 0, 0.275],
    8463: [0, 0.68889, 0, 0, 0.54028],
    8487: [0, 0.68889, 0, 0, 0.72222],
    8498: [0, 0.68889, 0, 0, 0.55556],
    8502: [0, 0.68889, 0, 0, 0.66667],
    8503: [0, 0.68889, 0, 0, 0.44445],
    8504: [0, 0.68889, 0, 0, 0.66667],
    8513: [0, 0.68889, 0, 0, 0.63889],
    8592: [-0.03598, 0.46402, 0, 0, 0.5],
    8594: [-0.03598, 0.46402, 0, 0, 0.5],
    8602: [-0.13313, 0.36687, 0, 0, 1],
    8603: [-0.13313, 0.36687, 0, 0, 1],
    8606: [0.01354, 0.52239, 0, 0, 1],
    8608: [0.01354, 0.52239, 0, 0, 1],
    8610: [0.01354, 0.52239, 0, 0, 1.11111],
    8611: [0.01354, 0.52239, 0, 0, 1.11111],
    8619: [0, 0.54986, 0, 0, 1],
    8620: [0, 0.54986, 0, 0, 1],
    8621: [-0.13313, 0.37788, 0, 0, 1.38889],
    8622: [-0.13313, 0.36687, 0, 0, 1],
    8624: [0, 0.69224, 0, 0, 0.5],
    8625: [0, 0.69224, 0, 0, 0.5],
    8630: [0, 0.43056, 0, 0, 1],
    8631: [0, 0.43056, 0, 0, 1],
    8634: [0.08198, 0.58198, 0, 0, 0.77778],
    8635: [0.08198, 0.58198, 0, 0, 0.77778],
    8638: [0.19444, 0.69224, 0, 0, 0.41667],
    8639: [0.19444, 0.69224, 0, 0, 0.41667],
    8642: [0.19444, 0.69224, 0, 0, 0.41667],
    8643: [0.19444, 0.69224, 0, 0, 0.41667],
    8644: [0.1808, 0.675, 0, 0, 1],
    8646: [0.1808, 0.675, 0, 0, 1],
    8647: [0.1808, 0.675, 0, 0, 1],
    8648: [0.19444, 0.69224, 0, 0, 0.83334],
    8649: [0.1808, 0.675, 0, 0, 1],
    8650: [0.19444, 0.69224, 0, 0, 0.83334],
    8651: [0.01354, 0.52239, 0, 0, 1],
    8652: [0.01354, 0.52239, 0, 0, 1],
    8653: [-0.13313, 0.36687, 0, 0, 1],
    8654: [-0.13313, 0.36687, 0, 0, 1],
    8655: [-0.13313, 0.36687, 0, 0, 1],
    8666: [0.13667, 0.63667, 0, 0, 1],
    8667: [0.13667, 0.63667, 0, 0, 1],
    8669: [-0.13313, 0.37788, 0, 0, 1],
    8672: [-0.064, 0.437, 0, 0, 1.334],
    8674: [-0.064, 0.437, 0, 0, 1.334],
    8705: [0, 0.825, 0, 0, 0.5],
    8708: [0, 0.68889, 0, 0, 0.55556],
    8709: [0.08167, 0.58167, 0, 0, 0.77778],
    8717: [0, 0.43056, 0, 0, 0.42917],
    8722: [-0.03598, 0.46402, 0, 0, 0.5],
    8724: [0.08198, 0.69224, 0, 0, 0.77778],
    8726: [0.08167, 0.58167, 0, 0, 0.77778],
    8733: [0, 0.69224, 0, 0, 0.77778],
    8736: [0, 0.69224, 0, 0, 0.72222],
    8737: [0, 0.69224, 0, 0, 0.72222],
    8738: [0.03517, 0.52239, 0, 0, 0.72222],
    8739: [0.08167, 0.58167, 0, 0, 0.22222],
    8740: [0.25142, 0.74111, 0, 0, 0.27778],
    8741: [0.08167, 0.58167, 0, 0, 0.38889],
    8742: [0.25142, 0.74111, 0, 0, 0.5],
    8756: [0, 0.69224, 0, 0, 0.66667],
    8757: [0, 0.69224, 0, 0, 0.66667],
    8764: [-0.13313, 0.36687, 0, 0, 0.77778],
    8765: [-0.13313, 0.37788, 0, 0, 0.77778],
    8769: [-0.13313, 0.36687, 0, 0, 0.77778],
    8770: [-0.03625, 0.46375, 0, 0, 0.77778],
    8774: [0.30274, 0.79383, 0, 0, 0.77778],
    8776: [-0.01688, 0.48312, 0, 0, 0.77778],
    8778: [0.08167, 0.58167, 0, 0, 0.77778],
    8782: [0.06062, 0.54986, 0, 0, 0.77778],
    8783: [0.06062, 0.54986, 0, 0, 0.77778],
    8785: [0.08198, 0.58198, 0, 0, 0.77778],
    8786: [0.08198, 0.58198, 0, 0, 0.77778],
    8787: [0.08198, 0.58198, 0, 0, 0.77778],
    8790: [0, 0.69224, 0, 0, 0.77778],
    8791: [0.22958, 0.72958, 0, 0, 0.77778],
    8796: [0.08198, 0.91667, 0, 0, 0.77778],
    8806: [0.25583, 0.75583, 0, 0, 0.77778],
    8807: [0.25583, 0.75583, 0, 0, 0.77778],
    8808: [0.25142, 0.75726, 0, 0, 0.77778],
    8809: [0.25142, 0.75726, 0, 0, 0.77778],
    8812: [0.25583, 0.75583, 0, 0, 0.5],
    8814: [0.20576, 0.70576, 0, 0, 0.77778],
    8815: [0.20576, 0.70576, 0, 0, 0.77778],
    8816: [0.30274, 0.79383, 0, 0, 0.77778],
    8817: [0.30274, 0.79383, 0, 0, 0.77778],
    8818: [0.22958, 0.72958, 0, 0, 0.77778],
    8819: [0.22958, 0.72958, 0, 0, 0.77778],
    8822: [0.1808, 0.675, 0, 0, 0.77778],
    8823: [0.1808, 0.675, 0, 0, 0.77778],
    8828: [0.13667, 0.63667, 0, 0, 0.77778],
    8829: [0.13667, 0.63667, 0, 0, 0.77778],
    8830: [0.22958, 0.72958, 0, 0, 0.77778],
    8831: [0.22958, 0.72958, 0, 0, 0.77778],
    8832: [0.20576, 0.70576, 0, 0, 0.77778],
    8833: [0.20576, 0.70576, 0, 0, 0.77778],
    8840: [0.30274, 0.79383, 0, 0, 0.77778],
    8841: [0.30274, 0.79383, 0, 0, 0.77778],
    8842: [0.13597, 0.63597, 0, 0, 0.77778],
    8843: [0.13597, 0.63597, 0, 0, 0.77778],
    8847: [0.03517, 0.54986, 0, 0, 0.77778],
    8848: [0.03517, 0.54986, 0, 0, 0.77778],
    8858: [0.08198, 0.58198, 0, 0, 0.77778],
    8859: [0.08198, 0.58198, 0, 0, 0.77778],
    8861: [0.08198, 0.58198, 0, 0, 0.77778],
    8862: [0, 0.675, 0, 0, 0.77778],
    8863: [0, 0.675, 0, 0, 0.77778],
    8864: [0, 0.675, 0, 0, 0.77778],
    8865: [0, 0.675, 0, 0, 0.77778],
    8872: [0, 0.69224, 0, 0, 0.61111],
    8873: [0, 0.69224, 0, 0, 0.72222],
    8874: [0, 0.69224, 0, 0, 0.88889],
    8876: [0, 0.68889, 0, 0, 0.61111],
    8877: [0, 0.68889, 0, 0, 0.61111],
    8878: [0, 0.68889, 0, 0, 0.72222],
    8879: [0, 0.68889, 0, 0, 0.72222],
    8882: [0.03517, 0.54986, 0, 0, 0.77778],
    8883: [0.03517, 0.54986, 0, 0, 0.77778],
    8884: [0.13667, 0.63667, 0, 0, 0.77778],
    8885: [0.13667, 0.63667, 0, 0, 0.77778],
    8888: [0, 0.54986, 0, 0, 1.11111],
    8890: [0.19444, 0.43056, 0, 0, 0.55556],
    8891: [0.19444, 0.69224, 0, 0, 0.61111],
    8892: [0.19444, 0.69224, 0, 0, 0.61111],
    8901: [0, 0.54986, 0, 0, 0.27778],
    8903: [0.08167, 0.58167, 0, 0, 0.77778],
    8905: [0.08167, 0.58167, 0, 0, 0.77778],
    8906: [0.08167, 0.58167, 0, 0, 0.77778],
    8907: [0, 0.69224, 0, 0, 0.77778],
    8908: [0, 0.69224, 0, 0, 0.77778],
    8909: [-0.03598, 0.46402, 0, 0, 0.77778],
    8910: [0, 0.54986, 0, 0, 0.76042],
    8911: [0, 0.54986, 0, 0, 0.76042],
    8912: [0.03517, 0.54986, 0, 0, 0.77778],
    8913: [0.03517, 0.54986, 0, 0, 0.77778],
    8914: [0, 0.54986, 0, 0, 0.66667],
    8915: [0, 0.54986, 0, 0, 0.66667],
    8916: [0, 0.69224, 0, 0, 0.66667],
    8918: [0.0391, 0.5391, 0, 0, 0.77778],
    8919: [0.0391, 0.5391, 0, 0, 0.77778],
    8920: [0.03517, 0.54986, 0, 0, 1.33334],
    8921: [0.03517, 0.54986, 0, 0, 1.33334],
    8922: [0.38569, 0.88569, 0, 0, 0.77778],
    8923: [0.38569, 0.88569, 0, 0, 0.77778],
    8926: [0.13667, 0.63667, 0, 0, 0.77778],
    8927: [0.13667, 0.63667, 0, 0, 0.77778],
    8928: [0.30274, 0.79383, 0, 0, 0.77778],
    8929: [0.30274, 0.79383, 0, 0, 0.77778],
    8934: [0.23222, 0.74111, 0, 0, 0.77778],
    8935: [0.23222, 0.74111, 0, 0, 0.77778],
    8936: [0.23222, 0.74111, 0, 0, 0.77778],
    8937: [0.23222, 0.74111, 0, 0, 0.77778],
    8938: [0.20576, 0.70576, 0, 0, 0.77778],
    8939: [0.20576, 0.70576, 0, 0, 0.77778],
    8940: [0.30274, 0.79383, 0, 0, 0.77778],
    8941: [0.30274, 0.79383, 0, 0, 0.77778],
    8994: [0.19444, 0.69224, 0, 0, 0.77778],
    8995: [0.19444, 0.69224, 0, 0, 0.77778],
    9416: [0.15559, 0.69224, 0, 0, 0.90222],
    9484: [0, 0.69224, 0, 0, 0.5],
    9488: [0, 0.69224, 0, 0, 0.5],
    9492: [0, 0.37788, 0, 0, 0.5],
    9496: [0, 0.37788, 0, 0, 0.5],
    9585: [0.19444, 0.68889, 0, 0, 0.88889],
    9586: [0.19444, 0.74111, 0, 0, 0.88889],
    9632: [0, 0.675, 0, 0, 0.77778],
    9633: [0, 0.675, 0, 0, 0.77778],
    9650: [0, 0.54986, 0, 0, 0.72222],
    9651: [0, 0.54986, 0, 0, 0.72222],
    9654: [0.03517, 0.54986, 0, 0, 0.77778],
    9660: [0, 0.54986, 0, 0, 0.72222],
    9661: [0, 0.54986, 0, 0, 0.72222],
    9664: [0.03517, 0.54986, 0, 0, 0.77778],
    9674: [0.11111, 0.69224, 0, 0, 0.66667],
    9733: [0.19444, 0.69224, 0, 0, 0.94445],
    10003: [0, 0.69224, 0, 0, 0.83334],
    10016: [0, 0.69224, 0, 0, 0.83334],
    10731: [0.11111, 0.69224, 0, 0, 0.66667],
    10846: [0.19444, 0.75583, 0, 0, 0.61111],
    10877: [0.13667, 0.63667, 0, 0, 0.77778],
    10878: [0.13667, 0.63667, 0, 0, 0.77778],
    10885: [0.25583, 0.75583, 0, 0, 0.77778],
    10886: [0.25583, 0.75583, 0, 0, 0.77778],
    10887: [0.13597, 0.63597, 0, 0, 0.77778],
    10888: [0.13597, 0.63597, 0, 0, 0.77778],
    10889: [0.26167, 0.75726, 0, 0, 0.77778],
    10890: [0.26167, 0.75726, 0, 0, 0.77778],
    10891: [0.48256, 0.98256, 0, 0, 0.77778],
    10892: [0.48256, 0.98256, 0, 0, 0.77778],
    10901: [0.13667, 0.63667, 0, 0, 0.77778],
    10902: [0.13667, 0.63667, 0, 0, 0.77778],
    10933: [0.25142, 0.75726, 0, 0, 0.77778],
    10934: [0.25142, 0.75726, 0, 0, 0.77778],
    10935: [0.26167, 0.75726, 0, 0, 0.77778],
    10936: [0.26167, 0.75726, 0, 0, 0.77778],
    10937: [0.26167, 0.75726, 0, 0, 0.77778],
    10938: [0.26167, 0.75726, 0, 0, 0.77778],
    10949: [0.25583, 0.75583, 0, 0, 0.77778],
    10950: [0.25583, 0.75583, 0, 0, 0.77778],
    10955: [0.28481, 0.79383, 0, 0, 0.77778],
    10956: [0.28481, 0.79383, 0, 0, 0.77778],
    57350: [0.08167, 0.58167, 0, 0, 0.22222],
    57351: [0.08167, 0.58167, 0, 0, 0.38889],
    57352: [0.08167, 0.58167, 0, 0, 0.77778],
    57353: [0, 0.43056, 0.04028, 0, 0.66667],
    57356: [0.25142, 0.75726, 0, 0, 0.77778],
    57357: [0.25142, 0.75726, 0, 0, 0.77778],
    57358: [0.41951, 0.91951, 0, 0, 0.77778],
    57359: [0.30274, 0.79383, 0, 0, 0.77778],
    57360: [0.30274, 0.79383, 0, 0, 0.77778],
    57361: [0.41951, 0.91951, 0, 0, 0.77778],
    57366: [0.25142, 0.75726, 0, 0, 0.77778],
    57367: [0.25142, 0.75726, 0, 0, 0.77778],
    57368: [0.25142, 0.75726, 0, 0, 0.77778],
    57369: [0.25142, 0.75726, 0, 0, 0.77778],
    57370: [0.13597, 0.63597, 0, 0, 0.77778],
    57371: [0.13597, 0.63597, 0, 0, 0.77778]
  },
  "Caligraphic-Regular": {
    32: [0, 0, 0, 0, 0.25],
    65: [0, 0.68333, 0, 0.19445, 0.79847],
    66: [0, 0.68333, 0.03041, 0.13889, 0.65681],
    67: [0, 0.68333, 0.05834, 0.13889, 0.52653],
    68: [0, 0.68333, 0.02778, 0.08334, 0.77139],
    69: [0, 0.68333, 0.08944, 0.11111, 0.52778],
    70: [0, 0.68333, 0.09931, 0.11111, 0.71875],
    71: [0.09722, 0.68333, 0.0593, 0.11111, 0.59487],
    72: [0, 0.68333, 965e-5, 0.11111, 0.84452],
    73: [0, 0.68333, 0.07382, 0, 0.54452],
    74: [0.09722, 0.68333, 0.18472, 0.16667, 0.67778],
    75: [0, 0.68333, 0.01445, 0.05556, 0.76195],
    76: [0, 0.68333, 0, 0.13889, 0.68972],
    77: [0, 0.68333, 0, 0.13889, 1.2009],
    78: [0, 0.68333, 0.14736, 0.08334, 0.82049],
    79: [0, 0.68333, 0.02778, 0.11111, 0.79611],
    80: [0, 0.68333, 0.08222, 0.08334, 0.69556],
    81: [0.09722, 0.68333, 0, 0.11111, 0.81667],
    82: [0, 0.68333, 0, 0.08334, 0.8475],
    83: [0, 0.68333, 0.075, 0.13889, 0.60556],
    84: [0, 0.68333, 0.25417, 0, 0.54464],
    85: [0, 0.68333, 0.09931, 0.08334, 0.62583],
    86: [0, 0.68333, 0.08222, 0, 0.61278],
    87: [0, 0.68333, 0.08222, 0.08334, 0.98778],
    88: [0, 0.68333, 0.14643, 0.13889, 0.7133],
    89: [0.09722, 0.68333, 0.08222, 0.08334, 0.66834],
    90: [0, 0.68333, 0.07944, 0.13889, 0.72473],
    160: [0, 0, 0, 0, 0.25]
  },
  "Fraktur-Regular": {
    32: [0, 0, 0, 0, 0.25],
    33: [0, 0.69141, 0, 0, 0.29574],
    34: [0, 0.69141, 0, 0, 0.21471],
    38: [0, 0.69141, 0, 0, 0.73786],
    39: [0, 0.69141, 0, 0, 0.21201],
    40: [0.24982, 0.74947, 0, 0, 0.38865],
    41: [0.24982, 0.74947, 0, 0, 0.38865],
    42: [0, 0.62119, 0, 0, 0.27764],
    43: [0.08319, 0.58283, 0, 0, 0.75623],
    44: [0, 0.10803, 0, 0, 0.27764],
    45: [0.08319, 0.58283, 0, 0, 0.75623],
    46: [0, 0.10803, 0, 0, 0.27764],
    47: [0.24982, 0.74947, 0, 0, 0.50181],
    48: [0, 0.47534, 0, 0, 0.50181],
    49: [0, 0.47534, 0, 0, 0.50181],
    50: [0, 0.47534, 0, 0, 0.50181],
    51: [0.18906, 0.47534, 0, 0, 0.50181],
    52: [0.18906, 0.47534, 0, 0, 0.50181],
    53: [0.18906, 0.47534, 0, 0, 0.50181],
    54: [0, 0.69141, 0, 0, 0.50181],
    55: [0.18906, 0.47534, 0, 0, 0.50181],
    56: [0, 0.69141, 0, 0, 0.50181],
    57: [0.18906, 0.47534, 0, 0, 0.50181],
    58: [0, 0.47534, 0, 0, 0.21606],
    59: [0.12604, 0.47534, 0, 0, 0.21606],
    61: [-0.13099, 0.36866, 0, 0, 0.75623],
    63: [0, 0.69141, 0, 0, 0.36245],
    65: [0, 0.69141, 0, 0, 0.7176],
    66: [0, 0.69141, 0, 0, 0.88397],
    67: [0, 0.69141, 0, 0, 0.61254],
    68: [0, 0.69141, 0, 0, 0.83158],
    69: [0, 0.69141, 0, 0, 0.66278],
    70: [0.12604, 0.69141, 0, 0, 0.61119],
    71: [0, 0.69141, 0, 0, 0.78539],
    72: [0.06302, 0.69141, 0, 0, 0.7203],
    73: [0, 0.69141, 0, 0, 0.55448],
    74: [0.12604, 0.69141, 0, 0, 0.55231],
    75: [0, 0.69141, 0, 0, 0.66845],
    76: [0, 0.69141, 0, 0, 0.66602],
    77: [0, 0.69141, 0, 0, 1.04953],
    78: [0, 0.69141, 0, 0, 0.83212],
    79: [0, 0.69141, 0, 0, 0.82699],
    80: [0.18906, 0.69141, 0, 0, 0.82753],
    81: [0.03781, 0.69141, 0, 0, 0.82699],
    82: [0, 0.69141, 0, 0, 0.82807],
    83: [0, 0.69141, 0, 0, 0.82861],
    84: [0, 0.69141, 0, 0, 0.66899],
    85: [0, 0.69141, 0, 0, 0.64576],
    86: [0, 0.69141, 0, 0, 0.83131],
    87: [0, 0.69141, 0, 0, 1.04602],
    88: [0, 0.69141, 0, 0, 0.71922],
    89: [0.18906, 0.69141, 0, 0, 0.83293],
    90: [0.12604, 0.69141, 0, 0, 0.60201],
    91: [0.24982, 0.74947, 0, 0, 0.27764],
    93: [0.24982, 0.74947, 0, 0, 0.27764],
    94: [0, 0.69141, 0, 0, 0.49965],
    97: [0, 0.47534, 0, 0, 0.50046],
    98: [0, 0.69141, 0, 0, 0.51315],
    99: [0, 0.47534, 0, 0, 0.38946],
    100: [0, 0.62119, 0, 0, 0.49857],
    101: [0, 0.47534, 0, 0, 0.40053],
    102: [0.18906, 0.69141, 0, 0, 0.32626],
    103: [0.18906, 0.47534, 0, 0, 0.5037],
    104: [0.18906, 0.69141, 0, 0, 0.52126],
    105: [0, 0.69141, 0, 0, 0.27899],
    106: [0, 0.69141, 0, 0, 0.28088],
    107: [0, 0.69141, 0, 0, 0.38946],
    108: [0, 0.69141, 0, 0, 0.27953],
    109: [0, 0.47534, 0, 0, 0.76676],
    110: [0, 0.47534, 0, 0, 0.52666],
    111: [0, 0.47534, 0, 0, 0.48885],
    112: [0.18906, 0.52396, 0, 0, 0.50046],
    113: [0.18906, 0.47534, 0, 0, 0.48912],
    114: [0, 0.47534, 0, 0, 0.38919],
    115: [0, 0.47534, 0, 0, 0.44266],
    116: [0, 0.62119, 0, 0, 0.33301],
    117: [0, 0.47534, 0, 0, 0.5172],
    118: [0, 0.52396, 0, 0, 0.5118],
    119: [0, 0.52396, 0, 0, 0.77351],
    120: [0.18906, 0.47534, 0, 0, 0.38865],
    121: [0.18906, 0.47534, 0, 0, 0.49884],
    122: [0.18906, 0.47534, 0, 0, 0.39054],
    160: [0, 0, 0, 0, 0.25],
    8216: [0, 0.69141, 0, 0, 0.21471],
    8217: [0, 0.69141, 0, 0, 0.21471],
    58112: [0, 0.62119, 0, 0, 0.49749],
    58113: [0, 0.62119, 0, 0, 0.4983],
    58114: [0.18906, 0.69141, 0, 0, 0.33328],
    58115: [0.18906, 0.69141, 0, 0, 0.32923],
    58116: [0.18906, 0.47534, 0, 0, 0.50343],
    58117: [0, 0.69141, 0, 0, 0.33301],
    58118: [0, 0.62119, 0, 0, 0.33409],
    58119: [0, 0.47534, 0, 0, 0.50073]
  },
  "Main-Bold": {
    32: [0, 0, 0, 0, 0.25],
    33: [0, 0.69444, 0, 0, 0.35],
    34: [0, 0.69444, 0, 0, 0.60278],
    35: [0.19444, 0.69444, 0, 0, 0.95833],
    36: [0.05556, 0.75, 0, 0, 0.575],
    37: [0.05556, 0.75, 0, 0, 0.95833],
    38: [0, 0.69444, 0, 0, 0.89444],
    39: [0, 0.69444, 0, 0, 0.31944],
    40: [0.25, 0.75, 0, 0, 0.44722],
    41: [0.25, 0.75, 0, 0, 0.44722],
    42: [0, 0.75, 0, 0, 0.575],
    43: [0.13333, 0.63333, 0, 0, 0.89444],
    44: [0.19444, 0.15556, 0, 0, 0.31944],
    45: [0, 0.44444, 0, 0, 0.38333],
    46: [0, 0.15556, 0, 0, 0.31944],
    47: [0.25, 0.75, 0, 0, 0.575],
    48: [0, 0.64444, 0, 0, 0.575],
    49: [0, 0.64444, 0, 0, 0.575],
    50: [0, 0.64444, 0, 0, 0.575],
    51: [0, 0.64444, 0, 0, 0.575],
    52: [0, 0.64444, 0, 0, 0.575],
    53: [0, 0.64444, 0, 0, 0.575],
    54: [0, 0.64444, 0, 0, 0.575],
    55: [0, 0.64444, 0, 0, 0.575],
    56: [0, 0.64444, 0, 0, 0.575],
    57: [0, 0.64444, 0, 0, 0.575],
    58: [0, 0.44444, 0, 0, 0.31944],
    59: [0.19444, 0.44444, 0, 0, 0.31944],
    60: [0.08556, 0.58556, 0, 0, 0.89444],
    61: [-0.10889, 0.39111, 0, 0, 0.89444],
    62: [0.08556, 0.58556, 0, 0, 0.89444],
    63: [0, 0.69444, 0, 0, 0.54305],
    64: [0, 0.69444, 0, 0, 0.89444],
    65: [0, 0.68611, 0, 0, 0.86944],
    66: [0, 0.68611, 0, 0, 0.81805],
    67: [0, 0.68611, 0, 0, 0.83055],
    68: [0, 0.68611, 0, 0, 0.88194],
    69: [0, 0.68611, 0, 0, 0.75555],
    70: [0, 0.68611, 0, 0, 0.72361],
    71: [0, 0.68611, 0, 0, 0.90416],
    72: [0, 0.68611, 0, 0, 0.9],
    73: [0, 0.68611, 0, 0, 0.43611],
    74: [0, 0.68611, 0, 0, 0.59444],
    75: [0, 0.68611, 0, 0, 0.90138],
    76: [0, 0.68611, 0, 0, 0.69166],
    77: [0, 0.68611, 0, 0, 1.09166],
    78: [0, 0.68611, 0, 0, 0.9],
    79: [0, 0.68611, 0, 0, 0.86388],
    80: [0, 0.68611, 0, 0, 0.78611],
    81: [0.19444, 0.68611, 0, 0, 0.86388],
    82: [0, 0.68611, 0, 0, 0.8625],
    83: [0, 0.68611, 0, 0, 0.63889],
    84: [0, 0.68611, 0, 0, 0.8],
    85: [0, 0.68611, 0, 0, 0.88472],
    86: [0, 0.68611, 0.01597, 0, 0.86944],
    87: [0, 0.68611, 0.01597, 0, 1.18888],
    88: [0, 0.68611, 0, 0, 0.86944],
    89: [0, 0.68611, 0.02875, 0, 0.86944],
    90: [0, 0.68611, 0, 0, 0.70277],
    91: [0.25, 0.75, 0, 0, 0.31944],
    92: [0.25, 0.75, 0, 0, 0.575],
    93: [0.25, 0.75, 0, 0, 0.31944],
    94: [0, 0.69444, 0, 0, 0.575],
    95: [0.31, 0.13444, 0.03194, 0, 0.575],
    97: [0, 0.44444, 0, 0, 0.55902],
    98: [0, 0.69444, 0, 0, 0.63889],
    99: [0, 0.44444, 0, 0, 0.51111],
    100: [0, 0.69444, 0, 0, 0.63889],
    101: [0, 0.44444, 0, 0, 0.52708],
    102: [0, 0.69444, 0.10903, 0, 0.35139],
    103: [0.19444, 0.44444, 0.01597, 0, 0.575],
    104: [0, 0.69444, 0, 0, 0.63889],
    105: [0, 0.69444, 0, 0, 0.31944],
    106: [0.19444, 0.69444, 0, 0, 0.35139],
    107: [0, 0.69444, 0, 0, 0.60694],
    108: [0, 0.69444, 0, 0, 0.31944],
    109: [0, 0.44444, 0, 0, 0.95833],
    110: [0, 0.44444, 0, 0, 0.63889],
    111: [0, 0.44444, 0, 0, 0.575],
    112: [0.19444, 0.44444, 0, 0, 0.63889],
    113: [0.19444, 0.44444, 0, 0, 0.60694],
    114: [0, 0.44444, 0, 0, 0.47361],
    115: [0, 0.44444, 0, 0, 0.45361],
    116: [0, 0.63492, 0, 0, 0.44722],
    117: [0, 0.44444, 0, 0, 0.63889],
    118: [0, 0.44444, 0.01597, 0, 0.60694],
    119: [0, 0.44444, 0.01597, 0, 0.83055],
    120: [0, 0.44444, 0, 0, 0.60694],
    121: [0.19444, 0.44444, 0.01597, 0, 0.60694],
    122: [0, 0.44444, 0, 0, 0.51111],
    123: [0.25, 0.75, 0, 0, 0.575],
    124: [0.25, 0.75, 0, 0, 0.31944],
    125: [0.25, 0.75, 0, 0, 0.575],
    126: [0.35, 0.34444, 0, 0, 0.575],
    160: [0, 0, 0, 0, 0.25],
    163: [0, 0.69444, 0, 0, 0.86853],
    168: [0, 0.69444, 0, 0, 0.575],
    172: [0, 0.44444, 0, 0, 0.76666],
    176: [0, 0.69444, 0, 0, 0.86944],
    177: [0.13333, 0.63333, 0, 0, 0.89444],
    184: [0.17014, 0, 0, 0, 0.51111],
    198: [0, 0.68611, 0, 0, 1.04166],
    215: [0.13333, 0.63333, 0, 0, 0.89444],
    216: [0.04861, 0.73472, 0, 0, 0.89444],
    223: [0, 0.69444, 0, 0, 0.59722],
    230: [0, 0.44444, 0, 0, 0.83055],
    247: [0.13333, 0.63333, 0, 0, 0.89444],
    248: [0.09722, 0.54167, 0, 0, 0.575],
    305: [0, 0.44444, 0, 0, 0.31944],
    338: [0, 0.68611, 0, 0, 1.16944],
    339: [0, 0.44444, 0, 0, 0.89444],
    567: [0.19444, 0.44444, 0, 0, 0.35139],
    710: [0, 0.69444, 0, 0, 0.575],
    711: [0, 0.63194, 0, 0, 0.575],
    713: [0, 0.59611, 0, 0, 0.575],
    714: [0, 0.69444, 0, 0, 0.575],
    715: [0, 0.69444, 0, 0, 0.575],
    728: [0, 0.69444, 0, 0, 0.575],
    729: [0, 0.69444, 0, 0, 0.31944],
    730: [0, 0.69444, 0, 0, 0.86944],
    732: [0, 0.69444, 0, 0, 0.575],
    733: [0, 0.69444, 0, 0, 0.575],
    915: [0, 0.68611, 0, 0, 0.69166],
    916: [0, 0.68611, 0, 0, 0.95833],
    920: [0, 0.68611, 0, 0, 0.89444],
    923: [0, 0.68611, 0, 0, 0.80555],
    926: [0, 0.68611, 0, 0, 0.76666],
    928: [0, 0.68611, 0, 0, 0.9],
    931: [0, 0.68611, 0, 0, 0.83055],
    933: [0, 0.68611, 0, 0, 0.89444],
    934: [0, 0.68611, 0, 0, 0.83055],
    936: [0, 0.68611, 0, 0, 0.89444],
    937: [0, 0.68611, 0, 0, 0.83055],
    8211: [0, 0.44444, 0.03194, 0, 0.575],
    8212: [0, 0.44444, 0.03194, 0, 1.14999],
    8216: [0, 0.69444, 0, 0, 0.31944],
    8217: [0, 0.69444, 0, 0, 0.31944],
    8220: [0, 0.69444, 0, 0, 0.60278],
    8221: [0, 0.69444, 0, 0, 0.60278],
    8224: [0.19444, 0.69444, 0, 0, 0.51111],
    8225: [0.19444, 0.69444, 0, 0, 0.51111],
    8242: [0, 0.55556, 0, 0, 0.34444],
    8407: [0, 0.72444, 0.15486, 0, 0.575],
    8463: [0, 0.69444, 0, 0, 0.66759],
    8465: [0, 0.69444, 0, 0, 0.83055],
    8467: [0, 0.69444, 0, 0, 0.47361],
    8472: [0.19444, 0.44444, 0, 0, 0.74027],
    8476: [0, 0.69444, 0, 0, 0.83055],
    8501: [0, 0.69444, 0, 0, 0.70277],
    8592: [-0.10889, 0.39111, 0, 0, 1.14999],
    8593: [0.19444, 0.69444, 0, 0, 0.575],
    8594: [-0.10889, 0.39111, 0, 0, 1.14999],
    8595: [0.19444, 0.69444, 0, 0, 0.575],
    8596: [-0.10889, 0.39111, 0, 0, 1.14999],
    8597: [0.25, 0.75, 0, 0, 0.575],
    8598: [0.19444, 0.69444, 0, 0, 1.14999],
    8599: [0.19444, 0.69444, 0, 0, 1.14999],
    8600: [0.19444, 0.69444, 0, 0, 1.14999],
    8601: [0.19444, 0.69444, 0, 0, 1.14999],
    8636: [-0.10889, 0.39111, 0, 0, 1.14999],
    8637: [-0.10889, 0.39111, 0, 0, 1.14999],
    8640: [-0.10889, 0.39111, 0, 0, 1.14999],
    8641: [-0.10889, 0.39111, 0, 0, 1.14999],
    8656: [-0.10889, 0.39111, 0, 0, 1.14999],
    8657: [0.19444, 0.69444, 0, 0, 0.70277],
    8658: [-0.10889, 0.39111, 0, 0, 1.14999],
    8659: [0.19444, 0.69444, 0, 0, 0.70277],
    8660: [-0.10889, 0.39111, 0, 0, 1.14999],
    8661: [0.25, 0.75, 0, 0, 0.70277],
    8704: [0, 0.69444, 0, 0, 0.63889],
    8706: [0, 0.69444, 0.06389, 0, 0.62847],
    8707: [0, 0.69444, 0, 0, 0.63889],
    8709: [0.05556, 0.75, 0, 0, 0.575],
    8711: [0, 0.68611, 0, 0, 0.95833],
    8712: [0.08556, 0.58556, 0, 0, 0.76666],
    8715: [0.08556, 0.58556, 0, 0, 0.76666],
    8722: [0.13333, 0.63333, 0, 0, 0.89444],
    8723: [0.13333, 0.63333, 0, 0, 0.89444],
    8725: [0.25, 0.75, 0, 0, 0.575],
    8726: [0.25, 0.75, 0, 0, 0.575],
    8727: [-0.02778, 0.47222, 0, 0, 0.575],
    8728: [-0.02639, 0.47361, 0, 0, 0.575],
    8729: [-0.02639, 0.47361, 0, 0, 0.575],
    8730: [0.18, 0.82, 0, 0, 0.95833],
    8733: [0, 0.44444, 0, 0, 0.89444],
    8734: [0, 0.44444, 0, 0, 1.14999],
    8736: [0, 0.69224, 0, 0, 0.72222],
    8739: [0.25, 0.75, 0, 0, 0.31944],
    8741: [0.25, 0.75, 0, 0, 0.575],
    8743: [0, 0.55556, 0, 0, 0.76666],
    8744: [0, 0.55556, 0, 0, 0.76666],
    8745: [0, 0.55556, 0, 0, 0.76666],
    8746: [0, 0.55556, 0, 0, 0.76666],
    8747: [0.19444, 0.69444, 0.12778, 0, 0.56875],
    8764: [-0.10889, 0.39111, 0, 0, 0.89444],
    8768: [0.19444, 0.69444, 0, 0, 0.31944],
    8771: [222e-5, 0.50222, 0, 0, 0.89444],
    8773: [0.027, 0.638, 0, 0, 0.894],
    8776: [0.02444, 0.52444, 0, 0, 0.89444],
    8781: [222e-5, 0.50222, 0, 0, 0.89444],
    8801: [222e-5, 0.50222, 0, 0, 0.89444],
    8804: [0.19667, 0.69667, 0, 0, 0.89444],
    8805: [0.19667, 0.69667, 0, 0, 0.89444],
    8810: [0.08556, 0.58556, 0, 0, 1.14999],
    8811: [0.08556, 0.58556, 0, 0, 1.14999],
    8826: [0.08556, 0.58556, 0, 0, 0.89444],
    8827: [0.08556, 0.58556, 0, 0, 0.89444],
    8834: [0.08556, 0.58556, 0, 0, 0.89444],
    8835: [0.08556, 0.58556, 0, 0, 0.89444],
    8838: [0.19667, 0.69667, 0, 0, 0.89444],
    8839: [0.19667, 0.69667, 0, 0, 0.89444],
    8846: [0, 0.55556, 0, 0, 0.76666],
    8849: [0.19667, 0.69667, 0, 0, 0.89444],
    8850: [0.19667, 0.69667, 0, 0, 0.89444],
    8851: [0, 0.55556, 0, 0, 0.76666],
    8852: [0, 0.55556, 0, 0, 0.76666],
    8853: [0.13333, 0.63333, 0, 0, 0.89444],
    8854: [0.13333, 0.63333, 0, 0, 0.89444],
    8855: [0.13333, 0.63333, 0, 0, 0.89444],
    8856: [0.13333, 0.63333, 0, 0, 0.89444],
    8857: [0.13333, 0.63333, 0, 0, 0.89444],
    8866: [0, 0.69444, 0, 0, 0.70277],
    8867: [0, 0.69444, 0, 0, 0.70277],
    8868: [0, 0.69444, 0, 0, 0.89444],
    8869: [0, 0.69444, 0, 0, 0.89444],
    8900: [-0.02639, 0.47361, 0, 0, 0.575],
    8901: [-0.02639, 0.47361, 0, 0, 0.31944],
    8902: [-0.02778, 0.47222, 0, 0, 0.575],
    8968: [0.25, 0.75, 0, 0, 0.51111],
    8969: [0.25, 0.75, 0, 0, 0.51111],
    8970: [0.25, 0.75, 0, 0, 0.51111],
    8971: [0.25, 0.75, 0, 0, 0.51111],
    8994: [-0.13889, 0.36111, 0, 0, 1.14999],
    8995: [-0.13889, 0.36111, 0, 0, 1.14999],
    9651: [0.19444, 0.69444, 0, 0, 1.02222],
    9657: [-0.02778, 0.47222, 0, 0, 0.575],
    9661: [0.19444, 0.69444, 0, 0, 1.02222],
    9667: [-0.02778, 0.47222, 0, 0, 0.575],
    9711: [0.19444, 0.69444, 0, 0, 1.14999],
    9824: [0.12963, 0.69444, 0, 0, 0.89444],
    9825: [0.12963, 0.69444, 0, 0, 0.89444],
    9826: [0.12963, 0.69444, 0, 0, 0.89444],
    9827: [0.12963, 0.69444, 0, 0, 0.89444],
    9837: [0, 0.75, 0, 0, 0.44722],
    9838: [0.19444, 0.69444, 0, 0, 0.44722],
    9839: [0.19444, 0.69444, 0, 0, 0.44722],
    10216: [0.25, 0.75, 0, 0, 0.44722],
    10217: [0.25, 0.75, 0, 0, 0.44722],
    10815: [0, 0.68611, 0, 0, 0.9],
    10927: [0.19667, 0.69667, 0, 0, 0.89444],
    10928: [0.19667, 0.69667, 0, 0, 0.89444],
    57376: [0.19444, 0.69444, 0, 0, 0]
  },
  "Main-BoldItalic": {
    32: [0, 0, 0, 0, 0.25],
    33: [0, 0.69444, 0.11417, 0, 0.38611],
    34: [0, 0.69444, 0.07939, 0, 0.62055],
    35: [0.19444, 0.69444, 0.06833, 0, 0.94444],
    37: [0.05556, 0.75, 0.12861, 0, 0.94444],
    38: [0, 0.69444, 0.08528, 0, 0.88555],
    39: [0, 0.69444, 0.12945, 0, 0.35555],
    40: [0.25, 0.75, 0.15806, 0, 0.47333],
    41: [0.25, 0.75, 0.03306, 0, 0.47333],
    42: [0, 0.75, 0.14333, 0, 0.59111],
    43: [0.10333, 0.60333, 0.03306, 0, 0.88555],
    44: [0.19444, 0.14722, 0, 0, 0.35555],
    45: [0, 0.44444, 0.02611, 0, 0.41444],
    46: [0, 0.14722, 0, 0, 0.35555],
    47: [0.25, 0.75, 0.15806, 0, 0.59111],
    48: [0, 0.64444, 0.13167, 0, 0.59111],
    49: [0, 0.64444, 0.13167, 0, 0.59111],
    50: [0, 0.64444, 0.13167, 0, 0.59111],
    51: [0, 0.64444, 0.13167, 0, 0.59111],
    52: [0.19444, 0.64444, 0.13167, 0, 0.59111],
    53: [0, 0.64444, 0.13167, 0, 0.59111],
    54: [0, 0.64444, 0.13167, 0, 0.59111],
    55: [0.19444, 0.64444, 0.13167, 0, 0.59111],
    56: [0, 0.64444, 0.13167, 0, 0.59111],
    57: [0, 0.64444, 0.13167, 0, 0.59111],
    58: [0, 0.44444, 0.06695, 0, 0.35555],
    59: [0.19444, 0.44444, 0.06695, 0, 0.35555],
    61: [-0.10889, 0.39111, 0.06833, 0, 0.88555],
    63: [0, 0.69444, 0.11472, 0, 0.59111],
    64: [0, 0.69444, 0.09208, 0, 0.88555],
    65: [0, 0.68611, 0, 0, 0.86555],
    66: [0, 0.68611, 0.0992, 0, 0.81666],
    67: [0, 0.68611, 0.14208, 0, 0.82666],
    68: [0, 0.68611, 0.09062, 0, 0.87555],
    69: [0, 0.68611, 0.11431, 0, 0.75666],
    70: [0, 0.68611, 0.12903, 0, 0.72722],
    71: [0, 0.68611, 0.07347, 0, 0.89527],
    72: [0, 0.68611, 0.17208, 0, 0.8961],
    73: [0, 0.68611, 0.15681, 0, 0.47166],
    74: [0, 0.68611, 0.145, 0, 0.61055],
    75: [0, 0.68611, 0.14208, 0, 0.89499],
    76: [0, 0.68611, 0, 0, 0.69777],
    77: [0, 0.68611, 0.17208, 0, 1.07277],
    78: [0, 0.68611, 0.17208, 0, 0.8961],
    79: [0, 0.68611, 0.09062, 0, 0.85499],
    80: [0, 0.68611, 0.0992, 0, 0.78721],
    81: [0.19444, 0.68611, 0.09062, 0, 0.85499],
    82: [0, 0.68611, 0.02559, 0, 0.85944],
    83: [0, 0.68611, 0.11264, 0, 0.64999],
    84: [0, 0.68611, 0.12903, 0, 0.7961],
    85: [0, 0.68611, 0.17208, 0, 0.88083],
    86: [0, 0.68611, 0.18625, 0, 0.86555],
    87: [0, 0.68611, 0.18625, 0, 1.15999],
    88: [0, 0.68611, 0.15681, 0, 0.86555],
    89: [0, 0.68611, 0.19803, 0, 0.86555],
    90: [0, 0.68611, 0.14208, 0, 0.70888],
    91: [0.25, 0.75, 0.1875, 0, 0.35611],
    93: [0.25, 0.75, 0.09972, 0, 0.35611],
    94: [0, 0.69444, 0.06709, 0, 0.59111],
    95: [0.31, 0.13444, 0.09811, 0, 0.59111],
    97: [0, 0.44444, 0.09426, 0, 0.59111],
    98: [0, 0.69444, 0.07861, 0, 0.53222],
    99: [0, 0.44444, 0.05222, 0, 0.53222],
    100: [0, 0.69444, 0.10861, 0, 0.59111],
    101: [0, 0.44444, 0.085, 0, 0.53222],
    102: [0.19444, 0.69444, 0.21778, 0, 0.4],
    103: [0.19444, 0.44444, 0.105, 0, 0.53222],
    104: [0, 0.69444, 0.09426, 0, 0.59111],
    105: [0, 0.69326, 0.11387, 0, 0.35555],
    106: [0.19444, 0.69326, 0.1672, 0, 0.35555],
    107: [0, 0.69444, 0.11111, 0, 0.53222],
    108: [0, 0.69444, 0.10861, 0, 0.29666],
    109: [0, 0.44444, 0.09426, 0, 0.94444],
    110: [0, 0.44444, 0.09426, 0, 0.64999],
    111: [0, 0.44444, 0.07861, 0, 0.59111],
    112: [0.19444, 0.44444, 0.07861, 0, 0.59111],
    113: [0.19444, 0.44444, 0.105, 0, 0.53222],
    114: [0, 0.44444, 0.11111, 0, 0.50167],
    115: [0, 0.44444, 0.08167, 0, 0.48694],
    116: [0, 0.63492, 0.09639, 0, 0.385],
    117: [0, 0.44444, 0.09426, 0, 0.62055],
    118: [0, 0.44444, 0.11111, 0, 0.53222],
    119: [0, 0.44444, 0.11111, 0, 0.76777],
    120: [0, 0.44444, 0.12583, 0, 0.56055],
    121: [0.19444, 0.44444, 0.105, 0, 0.56166],
    122: [0, 0.44444, 0.13889, 0, 0.49055],
    126: [0.35, 0.34444, 0.11472, 0, 0.59111],
    160: [0, 0, 0, 0, 0.25],
    168: [0, 0.69444, 0.11473, 0, 0.59111],
    176: [0, 0.69444, 0, 0, 0.94888],
    184: [0.17014, 0, 0, 0, 0.53222],
    198: [0, 0.68611, 0.11431, 0, 1.02277],
    216: [0.04861, 0.73472, 0.09062, 0, 0.88555],
    223: [0.19444, 0.69444, 0.09736, 0, 0.665],
    230: [0, 0.44444, 0.085, 0, 0.82666],
    248: [0.09722, 0.54167, 0.09458, 0, 0.59111],
    305: [0, 0.44444, 0.09426, 0, 0.35555],
    338: [0, 0.68611, 0.11431, 0, 1.14054],
    339: [0, 0.44444, 0.085, 0, 0.82666],
    567: [0.19444, 0.44444, 0.04611, 0, 0.385],
    710: [0, 0.69444, 0.06709, 0, 0.59111],
    711: [0, 0.63194, 0.08271, 0, 0.59111],
    713: [0, 0.59444, 0.10444, 0, 0.59111],
    714: [0, 0.69444, 0.08528, 0, 0.59111],
    715: [0, 0.69444, 0, 0, 0.59111],
    728: [0, 0.69444, 0.10333, 0, 0.59111],
    729: [0, 0.69444, 0.12945, 0, 0.35555],
    730: [0, 0.69444, 0, 0, 0.94888],
    732: [0, 0.69444, 0.11472, 0, 0.59111],
    733: [0, 0.69444, 0.11472, 0, 0.59111],
    915: [0, 0.68611, 0.12903, 0, 0.69777],
    916: [0, 0.68611, 0, 0, 0.94444],
    920: [0, 0.68611, 0.09062, 0, 0.88555],
    923: [0, 0.68611, 0, 0, 0.80666],
    926: [0, 0.68611, 0.15092, 0, 0.76777],
    928: [0, 0.68611, 0.17208, 0, 0.8961],
    931: [0, 0.68611, 0.11431, 0, 0.82666],
    933: [0, 0.68611, 0.10778, 0, 0.88555],
    934: [0, 0.68611, 0.05632, 0, 0.82666],
    936: [0, 0.68611, 0.10778, 0, 0.88555],
    937: [0, 0.68611, 0.0992, 0, 0.82666],
    8211: [0, 0.44444, 0.09811, 0, 0.59111],
    8212: [0, 0.44444, 0.09811, 0, 1.18221],
    8216: [0, 0.69444, 0.12945, 0, 0.35555],
    8217: [0, 0.69444, 0.12945, 0, 0.35555],
    8220: [0, 0.69444, 0.16772, 0, 0.62055],
    8221: [0, 0.69444, 0.07939, 0, 0.62055]
  },
  "Main-Italic": {
    32: [0, 0, 0, 0, 0.25],
    33: [0, 0.69444, 0.12417, 0, 0.30667],
    34: [0, 0.69444, 0.06961, 0, 0.51444],
    35: [0.19444, 0.69444, 0.06616, 0, 0.81777],
    37: [0.05556, 0.75, 0.13639, 0, 0.81777],
    38: [0, 0.69444, 0.09694, 0, 0.76666],
    39: [0, 0.69444, 0.12417, 0, 0.30667],
    40: [0.25, 0.75, 0.16194, 0, 0.40889],
    41: [0.25, 0.75, 0.03694, 0, 0.40889],
    42: [0, 0.75, 0.14917, 0, 0.51111],
    43: [0.05667, 0.56167, 0.03694, 0, 0.76666],
    44: [0.19444, 0.10556, 0, 0, 0.30667],
    45: [0, 0.43056, 0.02826, 0, 0.35778],
    46: [0, 0.10556, 0, 0, 0.30667],
    47: [0.25, 0.75, 0.16194, 0, 0.51111],
    48: [0, 0.64444, 0.13556, 0, 0.51111],
    49: [0, 0.64444, 0.13556, 0, 0.51111],
    50: [0, 0.64444, 0.13556, 0, 0.51111],
    51: [0, 0.64444, 0.13556, 0, 0.51111],
    52: [0.19444, 0.64444, 0.13556, 0, 0.51111],
    53: [0, 0.64444, 0.13556, 0, 0.51111],
    54: [0, 0.64444, 0.13556, 0, 0.51111],
    55: [0.19444, 0.64444, 0.13556, 0, 0.51111],
    56: [0, 0.64444, 0.13556, 0, 0.51111],
    57: [0, 0.64444, 0.13556, 0, 0.51111],
    58: [0, 0.43056, 0.0582, 0, 0.30667],
    59: [0.19444, 0.43056, 0.0582, 0, 0.30667],
    61: [-0.13313, 0.36687, 0.06616, 0, 0.76666],
    63: [0, 0.69444, 0.1225, 0, 0.51111],
    64: [0, 0.69444, 0.09597, 0, 0.76666],
    65: [0, 0.68333, 0, 0, 0.74333],
    66: [0, 0.68333, 0.10257, 0, 0.70389],
    67: [0, 0.68333, 0.14528, 0, 0.71555],
    68: [0, 0.68333, 0.09403, 0, 0.755],
    69: [0, 0.68333, 0.12028, 0, 0.67833],
    70: [0, 0.68333, 0.13305, 0, 0.65277],
    71: [0, 0.68333, 0.08722, 0, 0.77361],
    72: [0, 0.68333, 0.16389, 0, 0.74333],
    73: [0, 0.68333, 0.15806, 0, 0.38555],
    74: [0, 0.68333, 0.14028, 0, 0.525],
    75: [0, 0.68333, 0.14528, 0, 0.76888],
    76: [0, 0.68333, 0, 0, 0.62722],
    77: [0, 0.68333, 0.16389, 0, 0.89666],
    78: [0, 0.68333, 0.16389, 0, 0.74333],
    79: [0, 0.68333, 0.09403, 0, 0.76666],
    80: [0, 0.68333, 0.10257, 0, 0.67833],
    81: [0.19444, 0.68333, 0.09403, 0, 0.76666],
    82: [0, 0.68333, 0.03868, 0, 0.72944],
    83: [0, 0.68333, 0.11972, 0, 0.56222],
    84: [0, 0.68333, 0.13305, 0, 0.71555],
    85: [0, 0.68333, 0.16389, 0, 0.74333],
    86: [0, 0.68333, 0.18361, 0, 0.74333],
    87: [0, 0.68333, 0.18361, 0, 0.99888],
    88: [0, 0.68333, 0.15806, 0, 0.74333],
    89: [0, 0.68333, 0.19383, 0, 0.74333],
    90: [0, 0.68333, 0.14528, 0, 0.61333],
    91: [0.25, 0.75, 0.1875, 0, 0.30667],
    93: [0.25, 0.75, 0.10528, 0, 0.30667],
    94: [0, 0.69444, 0.06646, 0, 0.51111],
    95: [0.31, 0.12056, 0.09208, 0, 0.51111],
    97: [0, 0.43056, 0.07671, 0, 0.51111],
    98: [0, 0.69444, 0.06312, 0, 0.46],
    99: [0, 0.43056, 0.05653, 0, 0.46],
    100: [0, 0.69444, 0.10333, 0, 0.51111],
    101: [0, 0.43056, 0.07514, 0, 0.46],
    102: [0.19444, 0.69444, 0.21194, 0, 0.30667],
    103: [0.19444, 0.43056, 0.08847, 0, 0.46],
    104: [0, 0.69444, 0.07671, 0, 0.51111],
    105: [0, 0.65536, 0.1019, 0, 0.30667],
    106: [0.19444, 0.65536, 0.14467, 0, 0.30667],
    107: [0, 0.69444, 0.10764, 0, 0.46],
    108: [0, 0.69444, 0.10333, 0, 0.25555],
    109: [0, 0.43056, 0.07671, 0, 0.81777],
    110: [0, 0.43056, 0.07671, 0, 0.56222],
    111: [0, 0.43056, 0.06312, 0, 0.51111],
    112: [0.19444, 0.43056, 0.06312, 0, 0.51111],
    113: [0.19444, 0.43056, 0.08847, 0, 0.46],
    114: [0, 0.43056, 0.10764, 0, 0.42166],
    115: [0, 0.43056, 0.08208, 0, 0.40889],
    116: [0, 0.61508, 0.09486, 0, 0.33222],
    117: [0, 0.43056, 0.07671, 0, 0.53666],
    118: [0, 0.43056, 0.10764, 0, 0.46],
    119: [0, 0.43056, 0.10764, 0, 0.66444],
    120: [0, 0.43056, 0.12042, 0, 0.46389],
    121: [0.19444, 0.43056, 0.08847, 0, 0.48555],
    122: [0, 0.43056, 0.12292, 0, 0.40889],
    126: [0.35, 0.31786, 0.11585, 0, 0.51111],
    160: [0, 0, 0, 0, 0.25],
    168: [0, 0.66786, 0.10474, 0, 0.51111],
    176: [0, 0.69444, 0, 0, 0.83129],
    184: [0.17014, 0, 0, 0, 0.46],
    198: [0, 0.68333, 0.12028, 0, 0.88277],
    216: [0.04861, 0.73194, 0.09403, 0, 0.76666],
    223: [0.19444, 0.69444, 0.10514, 0, 0.53666],
    230: [0, 0.43056, 0.07514, 0, 0.71555],
    248: [0.09722, 0.52778, 0.09194, 0, 0.51111],
    338: [0, 0.68333, 0.12028, 0, 0.98499],
    339: [0, 0.43056, 0.07514, 0, 0.71555],
    710: [0, 0.69444, 0.06646, 0, 0.51111],
    711: [0, 0.62847, 0.08295, 0, 0.51111],
    713: [0, 0.56167, 0.10333, 0, 0.51111],
    714: [0, 0.69444, 0.09694, 0, 0.51111],
    715: [0, 0.69444, 0, 0, 0.51111],
    728: [0, 0.69444, 0.10806, 0, 0.51111],
    729: [0, 0.66786, 0.11752, 0, 0.30667],
    730: [0, 0.69444, 0, 0, 0.83129],
    732: [0, 0.66786, 0.11585, 0, 0.51111],
    733: [0, 0.69444, 0.1225, 0, 0.51111],
    915: [0, 0.68333, 0.13305, 0, 0.62722],
    916: [0, 0.68333, 0, 0, 0.81777],
    920: [0, 0.68333, 0.09403, 0, 0.76666],
    923: [0, 0.68333, 0, 0, 0.69222],
    926: [0, 0.68333, 0.15294, 0, 0.66444],
    928: [0, 0.68333, 0.16389, 0, 0.74333],
    931: [0, 0.68333, 0.12028, 0, 0.71555],
    933: [0, 0.68333, 0.11111, 0, 0.76666],
    934: [0, 0.68333, 0.05986, 0, 0.71555],
    936: [0, 0.68333, 0.11111, 0, 0.76666],
    937: [0, 0.68333, 0.10257, 0, 0.71555],
    8211: [0, 0.43056, 0.09208, 0, 0.51111],
    8212: [0, 0.43056, 0.09208, 0, 1.02222],
    8216: [0, 0.69444, 0.12417, 0, 0.30667],
    8217: [0, 0.69444, 0.12417, 0, 0.30667],
    8220: [0, 0.69444, 0.1685, 0, 0.51444],
    8221: [0, 0.69444, 0.06961, 0, 0.51444],
    8463: [0, 0.68889, 0, 0, 0.54028]
  },
  "Main-Regular": {
    32: [0, 0, 0, 0, 0.25],
    33: [0, 0.69444, 0, 0, 0.27778],
    34: [0, 0.69444, 0, 0, 0.5],
    35: [0.19444, 0.69444, 0, 0, 0.83334],
    36: [0.05556, 0.75, 0, 0, 0.5],
    37: [0.05556, 0.75, 0, 0, 0.83334],
    38: [0, 0.69444, 0, 0, 0.77778],
    39: [0, 0.69444, 0, 0, 0.27778],
    40: [0.25, 0.75, 0, 0, 0.38889],
    41: [0.25, 0.75, 0, 0, 0.38889],
    42: [0, 0.75, 0, 0, 0.5],
    43: [0.08333, 0.58333, 0, 0, 0.77778],
    44: [0.19444, 0.10556, 0, 0, 0.27778],
    45: [0, 0.43056, 0, 0, 0.33333],
    46: [0, 0.10556, 0, 0, 0.27778],
    47: [0.25, 0.75, 0, 0, 0.5],
    48: [0, 0.64444, 0, 0, 0.5],
    49: [0, 0.64444, 0, 0, 0.5],
    50: [0, 0.64444, 0, 0, 0.5],
    51: [0, 0.64444, 0, 0, 0.5],
    52: [0, 0.64444, 0, 0, 0.5],
    53: [0, 0.64444, 0, 0, 0.5],
    54: [0, 0.64444, 0, 0, 0.5],
    55: [0, 0.64444, 0, 0, 0.5],
    56: [0, 0.64444, 0, 0, 0.5],
    57: [0, 0.64444, 0, 0, 0.5],
    58: [0, 0.43056, 0, 0, 0.27778],
    59: [0.19444, 0.43056, 0, 0, 0.27778],
    60: [0.0391, 0.5391, 0, 0, 0.77778],
    61: [-0.13313, 0.36687, 0, 0, 0.77778],
    62: [0.0391, 0.5391, 0, 0, 0.77778],
    63: [0, 0.69444, 0, 0, 0.47222],
    64: [0, 0.69444, 0, 0, 0.77778],
    65: [0, 0.68333, 0, 0, 0.75],
    66: [0, 0.68333, 0, 0, 0.70834],
    67: [0, 0.68333, 0, 0, 0.72222],
    68: [0, 0.68333, 0, 0, 0.76389],
    69: [0, 0.68333, 0, 0, 0.68056],
    70: [0, 0.68333, 0, 0, 0.65278],
    71: [0, 0.68333, 0, 0, 0.78472],
    72: [0, 0.68333, 0, 0, 0.75],
    73: [0, 0.68333, 0, 0, 0.36111],
    74: [0, 0.68333, 0, 0, 0.51389],
    75: [0, 0.68333, 0, 0, 0.77778],
    76: [0, 0.68333, 0, 0, 0.625],
    77: [0, 0.68333, 0, 0, 0.91667],
    78: [0, 0.68333, 0, 0, 0.75],
    79: [0, 0.68333, 0, 0, 0.77778],
    80: [0, 0.68333, 0, 0, 0.68056],
    81: [0.19444, 0.68333, 0, 0, 0.77778],
    82: [0, 0.68333, 0, 0, 0.73611],
    83: [0, 0.68333, 0, 0, 0.55556],
    84: [0, 0.68333, 0, 0, 0.72222],
    85: [0, 0.68333, 0, 0, 0.75],
    86: [0, 0.68333, 0.01389, 0, 0.75],
    87: [0, 0.68333, 0.01389, 0, 1.02778],
    88: [0, 0.68333, 0, 0, 0.75],
    89: [0, 0.68333, 0.025, 0, 0.75],
    90: [0, 0.68333, 0, 0, 0.61111],
    91: [0.25, 0.75, 0, 0, 0.27778],
    92: [0.25, 0.75, 0, 0, 0.5],
    93: [0.25, 0.75, 0, 0, 0.27778],
    94: [0, 0.69444, 0, 0, 0.5],
    95: [0.31, 0.12056, 0.02778, 0, 0.5],
    97: [0, 0.43056, 0, 0, 0.5],
    98: [0, 0.69444, 0, 0, 0.55556],
    99: [0, 0.43056, 0, 0, 0.44445],
    100: [0, 0.69444, 0, 0, 0.55556],
    101: [0, 0.43056, 0, 0, 0.44445],
    102: [0, 0.69444, 0.07778, 0, 0.30556],
    103: [0.19444, 0.43056, 0.01389, 0, 0.5],
    104: [0, 0.69444, 0, 0, 0.55556],
    105: [0, 0.66786, 0, 0, 0.27778],
    106: [0.19444, 0.66786, 0, 0, 0.30556],
    107: [0, 0.69444, 0, 0, 0.52778],
    108: [0, 0.69444, 0, 0, 0.27778],
    109: [0, 0.43056, 0, 0, 0.83334],
    110: [0, 0.43056, 0, 0, 0.55556],
    111: [0, 0.43056, 0, 0, 0.5],
    112: [0.19444, 0.43056, 0, 0, 0.55556],
    113: [0.19444, 0.43056, 0, 0, 0.52778],
    114: [0, 0.43056, 0, 0, 0.39167],
    115: [0, 0.43056, 0, 0, 0.39445],
    116: [0, 0.61508, 0, 0, 0.38889],
    117: [0, 0.43056, 0, 0, 0.55556],
    118: [0, 0.43056, 0.01389, 0, 0.52778],
    119: [0, 0.43056, 0.01389, 0, 0.72222],
    120: [0, 0.43056, 0, 0, 0.52778],
    121: [0.19444, 0.43056, 0.01389, 0, 0.52778],
    122: [0, 0.43056, 0, 0, 0.44445],
    123: [0.25, 0.75, 0, 0, 0.5],
    124: [0.25, 0.75, 0, 0, 0.27778],
    125: [0.25, 0.75, 0, 0, 0.5],
    126: [0.35, 0.31786, 0, 0, 0.5],
    160: [0, 0, 0, 0, 0.25],
    163: [0, 0.69444, 0, 0, 0.76909],
    167: [0.19444, 0.69444, 0, 0, 0.44445],
    168: [0, 0.66786, 0, 0, 0.5],
    172: [0, 0.43056, 0, 0, 0.66667],
    176: [0, 0.69444, 0, 0, 0.75],
    177: [0.08333, 0.58333, 0, 0, 0.77778],
    182: [0.19444, 0.69444, 0, 0, 0.61111],
    184: [0.17014, 0, 0, 0, 0.44445],
    198: [0, 0.68333, 0, 0, 0.90278],
    215: [0.08333, 0.58333, 0, 0, 0.77778],
    216: [0.04861, 0.73194, 0, 0, 0.77778],
    223: [0, 0.69444, 0, 0, 0.5],
    230: [0, 0.43056, 0, 0, 0.72222],
    247: [0.08333, 0.58333, 0, 0, 0.77778],
    248: [0.09722, 0.52778, 0, 0, 0.5],
    305: [0, 0.43056, 0, 0, 0.27778],
    338: [0, 0.68333, 0, 0, 1.01389],
    339: [0, 0.43056, 0, 0, 0.77778],
    567: [0.19444, 0.43056, 0, 0, 0.30556],
    710: [0, 0.69444, 0, 0, 0.5],
    711: [0, 0.62847, 0, 0, 0.5],
    713: [0, 0.56778, 0, 0, 0.5],
    714: [0, 0.69444, 0, 0, 0.5],
    715: [0, 0.69444, 0, 0, 0.5],
    728: [0, 0.69444, 0, 0, 0.5],
    729: [0, 0.66786, 0, 0, 0.27778],
    730: [0, 0.69444, 0, 0, 0.75],
    732: [0, 0.66786, 0, 0, 0.5],
    733: [0, 0.69444, 0, 0, 0.5],
    915: [0, 0.68333, 0, 0, 0.625],
    916: [0, 0.68333, 0, 0, 0.83334],
    920: [0, 0.68333, 0, 0, 0.77778],
    923: [0, 0.68333, 0, 0, 0.69445],
    926: [0, 0.68333, 0, 0, 0.66667],
    928: [0, 0.68333, 0, 0, 0.75],
    931: [0, 0.68333, 0, 0, 0.72222],
    933: [0, 0.68333, 0, 0, 0.77778],
    934: [0, 0.68333, 0, 0, 0.72222],
    936: [0, 0.68333, 0, 0, 0.77778],
    937: [0, 0.68333, 0, 0, 0.72222],
    8211: [0, 0.43056, 0.02778, 0, 0.5],
    8212: [0, 0.43056, 0.02778, 0, 1],
    8216: [0, 0.69444, 0, 0, 0.27778],
    8217: [0, 0.69444, 0, 0, 0.27778],
    8220: [0, 0.69444, 0, 0, 0.5],
    8221: [0, 0.69444, 0, 0, 0.5],
    8224: [0.19444, 0.69444, 0, 0, 0.44445],
    8225: [0.19444, 0.69444, 0, 0, 0.44445],
    8230: [0, 0.123, 0, 0, 1.172],
    8242: [0, 0.55556, 0, 0, 0.275],
    8407: [0, 0.71444, 0.15382, 0, 0.5],
    8463: [0, 0.68889, 0, 0, 0.54028],
    8465: [0, 0.69444, 0, 0, 0.72222],
    8467: [0, 0.69444, 0, 0.11111, 0.41667],
    8472: [0.19444, 0.43056, 0, 0.11111, 0.63646],
    8476: [0, 0.69444, 0, 0, 0.72222],
    8501: [0, 0.69444, 0, 0, 0.61111],
    8592: [-0.13313, 0.36687, 0, 0, 1],
    8593: [0.19444, 0.69444, 0, 0, 0.5],
    8594: [-0.13313, 0.36687, 0, 0, 1],
    8595: [0.19444, 0.69444, 0, 0, 0.5],
    8596: [-0.13313, 0.36687, 0, 0, 1],
    8597: [0.25, 0.75, 0, 0, 0.5],
    8598: [0.19444, 0.69444, 0, 0, 1],
    8599: [0.19444, 0.69444, 0, 0, 1],
    8600: [0.19444, 0.69444, 0, 0, 1],
    8601: [0.19444, 0.69444, 0, 0, 1],
    8614: [0.011, 0.511, 0, 0, 1],
    8617: [0.011, 0.511, 0, 0, 1.126],
    8618: [0.011, 0.511, 0, 0, 1.126],
    8636: [-0.13313, 0.36687, 0, 0, 1],
    8637: [-0.13313, 0.36687, 0, 0, 1],
    8640: [-0.13313, 0.36687, 0, 0, 1],
    8641: [-0.13313, 0.36687, 0, 0, 1],
    8652: [0.011, 0.671, 0, 0, 1],
    8656: [-0.13313, 0.36687, 0, 0, 1],
    8657: [0.19444, 0.69444, 0, 0, 0.61111],
    8658: [-0.13313, 0.36687, 0, 0, 1],
    8659: [0.19444, 0.69444, 0, 0, 0.61111],
    8660: [-0.13313, 0.36687, 0, 0, 1],
    8661: [0.25, 0.75, 0, 0, 0.61111],
    8704: [0, 0.69444, 0, 0, 0.55556],
    8706: [0, 0.69444, 0.05556, 0.08334, 0.5309],
    8707: [0, 0.69444, 0, 0, 0.55556],
    8709: [0.05556, 0.75, 0, 0, 0.5],
    8711: [0, 0.68333, 0, 0, 0.83334],
    8712: [0.0391, 0.5391, 0, 0, 0.66667],
    8715: [0.0391, 0.5391, 0, 0, 0.66667],
    8722: [0.08333, 0.58333, 0, 0, 0.77778],
    8723: [0.08333, 0.58333, 0, 0, 0.77778],
    8725: [0.25, 0.75, 0, 0, 0.5],
    8726: [0.25, 0.75, 0, 0, 0.5],
    8727: [-0.03472, 0.46528, 0, 0, 0.5],
    8728: [-0.05555, 0.44445, 0, 0, 0.5],
    8729: [-0.05555, 0.44445, 0, 0, 0.5],
    8730: [0.2, 0.8, 0, 0, 0.83334],
    8733: [0, 0.43056, 0, 0, 0.77778],
    8734: [0, 0.43056, 0, 0, 1],
    8736: [0, 0.69224, 0, 0, 0.72222],
    8739: [0.25, 0.75, 0, 0, 0.27778],
    8741: [0.25, 0.75, 0, 0, 0.5],
    8743: [0, 0.55556, 0, 0, 0.66667],
    8744: [0, 0.55556, 0, 0, 0.66667],
    8745: [0, 0.55556, 0, 0, 0.66667],
    8746: [0, 0.55556, 0, 0, 0.66667],
    8747: [0.19444, 0.69444, 0.11111, 0, 0.41667],
    8764: [-0.13313, 0.36687, 0, 0, 0.77778],
    8768: [0.19444, 0.69444, 0, 0, 0.27778],
    8771: [-0.03625, 0.46375, 0, 0, 0.77778],
    8773: [-0.022, 0.589, 0, 0, 0.778],
    8776: [-0.01688, 0.48312, 0, 0, 0.77778],
    8781: [-0.03625, 0.46375, 0, 0, 0.77778],
    8784: [-0.133, 0.673, 0, 0, 0.778],
    8801: [-0.03625, 0.46375, 0, 0, 0.77778],
    8804: [0.13597, 0.63597, 0, 0, 0.77778],
    8805: [0.13597, 0.63597, 0, 0, 0.77778],
    8810: [0.0391, 0.5391, 0, 0, 1],
    8811: [0.0391, 0.5391, 0, 0, 1],
    8826: [0.0391, 0.5391, 0, 0, 0.77778],
    8827: [0.0391, 0.5391, 0, 0, 0.77778],
    8834: [0.0391, 0.5391, 0, 0, 0.77778],
    8835: [0.0391, 0.5391, 0, 0, 0.77778],
    8838: [0.13597, 0.63597, 0, 0, 0.77778],
    8839: [0.13597, 0.63597, 0, 0, 0.77778],
    8846: [0, 0.55556, 0, 0, 0.66667],
    8849: [0.13597, 0.63597, 0, 0, 0.77778],
    8850: [0.13597, 0.63597, 0, 0, 0.77778],
    8851: [0, 0.55556, 0, 0, 0.66667],
    8852: [0, 0.55556, 0, 0, 0.66667],
    8853: [0.08333, 0.58333, 0, 0, 0.77778],
    8854: [0.08333, 0.58333, 0, 0, 0.77778],
    8855: [0.08333, 0.58333, 0, 0, 0.77778],
    8856: [0.08333, 0.58333, 0, 0, 0.77778],
    8857: [0.08333, 0.58333, 0, 0, 0.77778],
    8866: [0, 0.69444, 0, 0, 0.61111],
    8867: [0, 0.69444, 0, 0, 0.61111],
    8868: [0, 0.69444, 0, 0, 0.77778],
    8869: [0, 0.69444, 0, 0, 0.77778],
    8872: [0.249, 0.75, 0, 0, 0.867],
    8900: [-0.05555, 0.44445, 0, 0, 0.5],
    8901: [-0.05555, 0.44445, 0, 0, 0.27778],
    8902: [-0.03472, 0.46528, 0, 0, 0.5],
    8904: [5e-3, 0.505, 0, 0, 0.9],
    8942: [0.03, 0.903, 0, 0, 0.278],
    8943: [-0.19, 0.313, 0, 0, 1.172],
    8945: [-0.1, 0.823, 0, 0, 1.282],
    8968: [0.25, 0.75, 0, 0, 0.44445],
    8969: [0.25, 0.75, 0, 0, 0.44445],
    8970: [0.25, 0.75, 0, 0, 0.44445],
    8971: [0.25, 0.75, 0, 0, 0.44445],
    8994: [-0.14236, 0.35764, 0, 0, 1],
    8995: [-0.14236, 0.35764, 0, 0, 1],
    9136: [0.244, 0.744, 0, 0, 0.412],
    9137: [0.244, 0.745, 0, 0, 0.412],
    9651: [0.19444, 0.69444, 0, 0, 0.88889],
    9657: [-0.03472, 0.46528, 0, 0, 0.5],
    9661: [0.19444, 0.69444, 0, 0, 0.88889],
    9667: [-0.03472, 0.46528, 0, 0, 0.5],
    9711: [0.19444, 0.69444, 0, 0, 1],
    9824: [0.12963, 0.69444, 0, 0, 0.77778],
    9825: [0.12963, 0.69444, 0, 0, 0.77778],
    9826: [0.12963, 0.69444, 0, 0, 0.77778],
    9827: [0.12963, 0.69444, 0, 0, 0.77778],
    9837: [0, 0.75, 0, 0, 0.38889],
    9838: [0.19444, 0.69444, 0, 0, 0.38889],
    9839: [0.19444, 0.69444, 0, 0, 0.38889],
    10216: [0.25, 0.75, 0, 0, 0.38889],
    10217: [0.25, 0.75, 0, 0, 0.38889],
    10222: [0.244, 0.744, 0, 0, 0.412],
    10223: [0.244, 0.745, 0, 0, 0.412],
    10229: [0.011, 0.511, 0, 0, 1.609],
    10230: [0.011, 0.511, 0, 0, 1.638],
    10231: [0.011, 0.511, 0, 0, 1.859],
    10232: [0.024, 0.525, 0, 0, 1.609],
    10233: [0.024, 0.525, 0, 0, 1.638],
    10234: [0.024, 0.525, 0, 0, 1.858],
    10236: [0.011, 0.511, 0, 0, 1.638],
    10815: [0, 0.68333, 0, 0, 0.75],
    10927: [0.13597, 0.63597, 0, 0, 0.77778],
    10928: [0.13597, 0.63597, 0, 0, 0.77778],
    57376: [0.19444, 0.69444, 0, 0, 0]
  },
  "Math-BoldItalic": {
    32: [0, 0, 0, 0, 0.25],
    48: [0, 0.44444, 0, 0, 0.575],
    49: [0, 0.44444, 0, 0, 0.575],
    50: [0, 0.44444, 0, 0, 0.575],
    51: [0.19444, 0.44444, 0, 0, 0.575],
    52: [0.19444, 0.44444, 0, 0, 0.575],
    53: [0.19444, 0.44444, 0, 0, 0.575],
    54: [0, 0.64444, 0, 0, 0.575],
    55: [0.19444, 0.44444, 0, 0, 0.575],
    56: [0, 0.64444, 0, 0, 0.575],
    57: [0.19444, 0.44444, 0, 0, 0.575],
    65: [0, 0.68611, 0, 0, 0.86944],
    66: [0, 0.68611, 0.04835, 0, 0.8664],
    67: [0, 0.68611, 0.06979, 0, 0.81694],
    68: [0, 0.68611, 0.03194, 0, 0.93812],
    69: [0, 0.68611, 0.05451, 0, 0.81007],
    70: [0, 0.68611, 0.15972, 0, 0.68889],
    71: [0, 0.68611, 0, 0, 0.88673],
    72: [0, 0.68611, 0.08229, 0, 0.98229],
    73: [0, 0.68611, 0.07778, 0, 0.51111],
    74: [0, 0.68611, 0.10069, 0, 0.63125],
    75: [0, 0.68611, 0.06979, 0, 0.97118],
    76: [0, 0.68611, 0, 0, 0.75555],
    77: [0, 0.68611, 0.11424, 0, 1.14201],
    78: [0, 0.68611, 0.11424, 0, 0.95034],
    79: [0, 0.68611, 0.03194, 0, 0.83666],
    80: [0, 0.68611, 0.15972, 0, 0.72309],
    81: [0.19444, 0.68611, 0, 0, 0.86861],
    82: [0, 0.68611, 421e-5, 0, 0.87235],
    83: [0, 0.68611, 0.05382, 0, 0.69271],
    84: [0, 0.68611, 0.15972, 0, 0.63663],
    85: [0, 0.68611, 0.11424, 0, 0.80027],
    86: [0, 0.68611, 0.25555, 0, 0.67778],
    87: [0, 0.68611, 0.15972, 0, 1.09305],
    88: [0, 0.68611, 0.07778, 0, 0.94722],
    89: [0, 0.68611, 0.25555, 0, 0.67458],
    90: [0, 0.68611, 0.06979, 0, 0.77257],
    97: [0, 0.44444, 0, 0, 0.63287],
    98: [0, 0.69444, 0, 0, 0.52083],
    99: [0, 0.44444, 0, 0, 0.51342],
    100: [0, 0.69444, 0, 0, 0.60972],
    101: [0, 0.44444, 0, 0, 0.55361],
    102: [0.19444, 0.69444, 0.11042, 0, 0.56806],
    103: [0.19444, 0.44444, 0.03704, 0, 0.5449],
    104: [0, 0.69444, 0, 0, 0.66759],
    105: [0, 0.69326, 0, 0, 0.4048],
    106: [0.19444, 0.69326, 0.0622, 0, 0.47083],
    107: [0, 0.69444, 0.01852, 0, 0.6037],
    108: [0, 0.69444, 88e-4, 0, 0.34815],
    109: [0, 0.44444, 0, 0, 1.0324],
    110: [0, 0.44444, 0, 0, 0.71296],
    111: [0, 0.44444, 0, 0, 0.58472],
    112: [0.19444, 0.44444, 0, 0, 0.60092],
    113: [0.19444, 0.44444, 0.03704, 0, 0.54213],
    114: [0, 0.44444, 0.03194, 0, 0.5287],
    115: [0, 0.44444, 0, 0, 0.53125],
    116: [0, 0.63492, 0, 0, 0.41528],
    117: [0, 0.44444, 0, 0, 0.68102],
    118: [0, 0.44444, 0.03704, 0, 0.56666],
    119: [0, 0.44444, 0.02778, 0, 0.83148],
    120: [0, 0.44444, 0, 0, 0.65903],
    121: [0.19444, 0.44444, 0.03704, 0, 0.59028],
    122: [0, 0.44444, 0.04213, 0, 0.55509],
    160: [0, 0, 0, 0, 0.25],
    915: [0, 0.68611, 0.15972, 0, 0.65694],
    916: [0, 0.68611, 0, 0, 0.95833],
    920: [0, 0.68611, 0.03194, 0, 0.86722],
    923: [0, 0.68611, 0, 0, 0.80555],
    926: [0, 0.68611, 0.07458, 0, 0.84125],
    928: [0, 0.68611, 0.08229, 0, 0.98229],
    931: [0, 0.68611, 0.05451, 0, 0.88507],
    933: [0, 0.68611, 0.15972, 0, 0.67083],
    934: [0, 0.68611, 0, 0, 0.76666],
    936: [0, 0.68611, 0.11653, 0, 0.71402],
    937: [0, 0.68611, 0.04835, 0, 0.8789],
    945: [0, 0.44444, 0, 0, 0.76064],
    946: [0.19444, 0.69444, 0.03403, 0, 0.65972],
    947: [0.19444, 0.44444, 0.06389, 0, 0.59003],
    948: [0, 0.69444, 0.03819, 0, 0.52222],
    949: [0, 0.44444, 0, 0, 0.52882],
    950: [0.19444, 0.69444, 0.06215, 0, 0.50833],
    951: [0.19444, 0.44444, 0.03704, 0, 0.6],
    952: [0, 0.69444, 0.03194, 0, 0.5618],
    953: [0, 0.44444, 0, 0, 0.41204],
    954: [0, 0.44444, 0, 0, 0.66759],
    955: [0, 0.69444, 0, 0, 0.67083],
    956: [0.19444, 0.44444, 0, 0, 0.70787],
    957: [0, 0.44444, 0.06898, 0, 0.57685],
    958: [0.19444, 0.69444, 0.03021, 0, 0.50833],
    959: [0, 0.44444, 0, 0, 0.58472],
    960: [0, 0.44444, 0.03704, 0, 0.68241],
    961: [0.19444, 0.44444, 0, 0, 0.6118],
    962: [0.09722, 0.44444, 0.07917, 0, 0.42361],
    963: [0, 0.44444, 0.03704, 0, 0.68588],
    964: [0, 0.44444, 0.13472, 0, 0.52083],
    965: [0, 0.44444, 0.03704, 0, 0.63055],
    966: [0.19444, 0.44444, 0, 0, 0.74722],
    967: [0.19444, 0.44444, 0, 0, 0.71805],
    968: [0.19444, 0.69444, 0.03704, 0, 0.75833],
    969: [0, 0.44444, 0.03704, 0, 0.71782],
    977: [0, 0.69444, 0, 0, 0.69155],
    981: [0.19444, 0.69444, 0, 0, 0.7125],
    982: [0, 0.44444, 0.03194, 0, 0.975],
    1009: [0.19444, 0.44444, 0, 0, 0.6118],
    1013: [0, 0.44444, 0, 0, 0.48333],
    57649: [0, 0.44444, 0, 0, 0.39352],
    57911: [0.19444, 0.44444, 0, 0, 0.43889]
  },
  "Math-Italic": {
    32: [0, 0, 0, 0, 0.25],
    48: [0, 0.43056, 0, 0, 0.5],
    49: [0, 0.43056, 0, 0, 0.5],
    50: [0, 0.43056, 0, 0, 0.5],
    51: [0.19444, 0.43056, 0, 0, 0.5],
    52: [0.19444, 0.43056, 0, 0, 0.5],
    53: [0.19444, 0.43056, 0, 0, 0.5],
    54: [0, 0.64444, 0, 0, 0.5],
    55: [0.19444, 0.43056, 0, 0, 0.5],
    56: [0, 0.64444, 0, 0, 0.5],
    57: [0.19444, 0.43056, 0, 0, 0.5],
    65: [0, 0.68333, 0, 0.13889, 0.75],
    66: [0, 0.68333, 0.05017, 0.08334, 0.75851],
    67: [0, 0.68333, 0.07153, 0.08334, 0.71472],
    68: [0, 0.68333, 0.02778, 0.05556, 0.82792],
    69: [0, 0.68333, 0.05764, 0.08334, 0.7382],
    70: [0, 0.68333, 0.13889, 0.08334, 0.64306],
    71: [0, 0.68333, 0, 0.08334, 0.78625],
    72: [0, 0.68333, 0.08125, 0.05556, 0.83125],
    73: [0, 0.68333, 0.07847, 0.11111, 0.43958],
    74: [0, 0.68333, 0.09618, 0.16667, 0.55451],
    75: [0, 0.68333, 0.07153, 0.05556, 0.84931],
    76: [0, 0.68333, 0, 0.02778, 0.68056],
    77: [0, 0.68333, 0.10903, 0.08334, 0.97014],
    78: [0, 0.68333, 0.10903, 0.08334, 0.80347],
    79: [0, 0.68333, 0.02778, 0.08334, 0.76278],
    80: [0, 0.68333, 0.13889, 0.08334, 0.64201],
    81: [0.19444, 0.68333, 0, 0.08334, 0.79056],
    82: [0, 0.68333, 773e-5, 0.08334, 0.75929],
    83: [0, 0.68333, 0.05764, 0.08334, 0.6132],
    84: [0, 0.68333, 0.13889, 0.08334, 0.58438],
    85: [0, 0.68333, 0.10903, 0.02778, 0.68278],
    86: [0, 0.68333, 0.22222, 0, 0.58333],
    87: [0, 0.68333, 0.13889, 0, 0.94445],
    88: [0, 0.68333, 0.07847, 0.08334, 0.82847],
    89: [0, 0.68333, 0.22222, 0, 0.58056],
    90: [0, 0.68333, 0.07153, 0.08334, 0.68264],
    97: [0, 0.43056, 0, 0, 0.52859],
    98: [0, 0.69444, 0, 0, 0.42917],
    99: [0, 0.43056, 0, 0.05556, 0.43276],
    100: [0, 0.69444, 0, 0.16667, 0.52049],
    101: [0, 0.43056, 0, 0.05556, 0.46563],
    102: [0.19444, 0.69444, 0.10764, 0.16667, 0.48959],
    103: [0.19444, 0.43056, 0.03588, 0.02778, 0.47697],
    104: [0, 0.69444, 0, 0, 0.57616],
    105: [0, 0.65952, 0, 0, 0.34451],
    106: [0.19444, 0.65952, 0.05724, 0, 0.41181],
    107: [0, 0.69444, 0.03148, 0, 0.5206],
    108: [0, 0.69444, 0.01968, 0.08334, 0.29838],
    109: [0, 0.43056, 0, 0, 0.87801],
    110: [0, 0.43056, 0, 0, 0.60023],
    111: [0, 0.43056, 0, 0.05556, 0.48472],
    112: [0.19444, 0.43056, 0, 0.08334, 0.50313],
    113: [0.19444, 0.43056, 0.03588, 0.08334, 0.44641],
    114: [0, 0.43056, 0.02778, 0.05556, 0.45116],
    115: [0, 0.43056, 0, 0.05556, 0.46875],
    116: [0, 0.61508, 0, 0.08334, 0.36111],
    117: [0, 0.43056, 0, 0.02778, 0.57246],
    118: [0, 0.43056, 0.03588, 0.02778, 0.48472],
    119: [0, 0.43056, 0.02691, 0.08334, 0.71592],
    120: [0, 0.43056, 0, 0.02778, 0.57153],
    121: [0.19444, 0.43056, 0.03588, 0.05556, 0.49028],
    122: [0, 0.43056, 0.04398, 0.05556, 0.46505],
    160: [0, 0, 0, 0, 0.25],
    915: [0, 0.68333, 0.13889, 0.08334, 0.61528],
    916: [0, 0.68333, 0, 0.16667, 0.83334],
    920: [0, 0.68333, 0.02778, 0.08334, 0.76278],
    923: [0, 0.68333, 0, 0.16667, 0.69445],
    926: [0, 0.68333, 0.07569, 0.08334, 0.74236],
    928: [0, 0.68333, 0.08125, 0.05556, 0.83125],
    931: [0, 0.68333, 0.05764, 0.08334, 0.77986],
    933: [0, 0.68333, 0.13889, 0.05556, 0.58333],
    934: [0, 0.68333, 0, 0.08334, 0.66667],
    936: [0, 0.68333, 0.11, 0.05556, 0.61222],
    937: [0, 0.68333, 0.05017, 0.08334, 0.7724],
    945: [0, 0.43056, 37e-4, 0.02778, 0.6397],
    946: [0.19444, 0.69444, 0.05278, 0.08334, 0.56563],
    947: [0.19444, 0.43056, 0.05556, 0, 0.51773],
    948: [0, 0.69444, 0.03785, 0.05556, 0.44444],
    949: [0, 0.43056, 0, 0.08334, 0.46632],
    950: [0.19444, 0.69444, 0.07378, 0.08334, 0.4375],
    951: [0.19444, 0.43056, 0.03588, 0.05556, 0.49653],
    952: [0, 0.69444, 0.02778, 0.08334, 0.46944],
    953: [0, 0.43056, 0, 0.05556, 0.35394],
    954: [0, 0.43056, 0, 0, 0.57616],
    955: [0, 0.69444, 0, 0, 0.58334],
    956: [0.19444, 0.43056, 0, 0.02778, 0.60255],
    957: [0, 0.43056, 0.06366, 0.02778, 0.49398],
    958: [0.19444, 0.69444, 0.04601, 0.11111, 0.4375],
    959: [0, 0.43056, 0, 0.05556, 0.48472],
    960: [0, 0.43056, 0.03588, 0, 0.57003],
    961: [0.19444, 0.43056, 0, 0.08334, 0.51702],
    962: [0.09722, 0.43056, 0.07986, 0.08334, 0.36285],
    963: [0, 0.43056, 0.03588, 0, 0.57141],
    964: [0, 0.43056, 0.1132, 0.02778, 0.43715],
    965: [0, 0.43056, 0.03588, 0.02778, 0.54028],
    966: [0.19444, 0.43056, 0, 0.08334, 0.65417],
    967: [0.19444, 0.43056, 0, 0.05556, 0.62569],
    968: [0.19444, 0.69444, 0.03588, 0.11111, 0.65139],
    969: [0, 0.43056, 0.03588, 0, 0.62245],
    977: [0, 0.69444, 0, 0.08334, 0.59144],
    981: [0.19444, 0.69444, 0, 0.08334, 0.59583],
    982: [0, 0.43056, 0.02778, 0, 0.82813],
    1009: [0.19444, 0.43056, 0, 0.08334, 0.51702],
    1013: [0, 0.43056, 0, 0.05556, 0.4059],
    57649: [0, 0.43056, 0, 0.02778, 0.32246],
    57911: [0.19444, 0.43056, 0, 0.08334, 0.38403]
  },
  "SansSerif-Bold": {
    32: [0, 0, 0, 0, 0.25],
    33: [0, 0.69444, 0, 0, 0.36667],
    34: [0, 0.69444, 0, 0, 0.55834],
    35: [0.19444, 0.69444, 0, 0, 0.91667],
    36: [0.05556, 0.75, 0, 0, 0.55],
    37: [0.05556, 0.75, 0, 0, 1.02912],
    38: [0, 0.69444, 0, 0, 0.83056],
    39: [0, 0.69444, 0, 0, 0.30556],
    40: [0.25, 0.75, 0, 0, 0.42778],
    41: [0.25, 0.75, 0, 0, 0.42778],
    42: [0, 0.75, 0, 0, 0.55],
    43: [0.11667, 0.61667, 0, 0, 0.85556],
    44: [0.10556, 0.13056, 0, 0, 0.30556],
    45: [0, 0.45833, 0, 0, 0.36667],
    46: [0, 0.13056, 0, 0, 0.30556],
    47: [0.25, 0.75, 0, 0, 0.55],
    48: [0, 0.69444, 0, 0, 0.55],
    49: [0, 0.69444, 0, 0, 0.55],
    50: [0, 0.69444, 0, 0, 0.55],
    51: [0, 0.69444, 0, 0, 0.55],
    52: [0, 0.69444, 0, 0, 0.55],
    53: [0, 0.69444, 0, 0, 0.55],
    54: [0, 0.69444, 0, 0, 0.55],
    55: [0, 0.69444, 0, 0, 0.55],
    56: [0, 0.69444, 0, 0, 0.55],
    57: [0, 0.69444, 0, 0, 0.55],
    58: [0, 0.45833, 0, 0, 0.30556],
    59: [0.10556, 0.45833, 0, 0, 0.30556],
    61: [-0.09375, 0.40625, 0, 0, 0.85556],
    63: [0, 0.69444, 0, 0, 0.51945],
    64: [0, 0.69444, 0, 0, 0.73334],
    65: [0, 0.69444, 0, 0, 0.73334],
    66: [0, 0.69444, 0, 0, 0.73334],
    67: [0, 0.69444, 0, 0, 0.70278],
    68: [0, 0.69444, 0, 0, 0.79445],
    69: [0, 0.69444, 0, 0, 0.64167],
    70: [0, 0.69444, 0, 0, 0.61111],
    71: [0, 0.69444, 0, 0, 0.73334],
    72: [0, 0.69444, 0, 0, 0.79445],
    73: [0, 0.69444, 0, 0, 0.33056],
    74: [0, 0.69444, 0, 0, 0.51945],
    75: [0, 0.69444, 0, 0, 0.76389],
    76: [0, 0.69444, 0, 0, 0.58056],
    77: [0, 0.69444, 0, 0, 0.97778],
    78: [0, 0.69444, 0, 0, 0.79445],
    79: [0, 0.69444, 0, 0, 0.79445],
    80: [0, 0.69444, 0, 0, 0.70278],
    81: [0.10556, 0.69444, 0, 0, 0.79445],
    82: [0, 0.69444, 0, 0, 0.70278],
    83: [0, 0.69444, 0, 0, 0.61111],
    84: [0, 0.69444, 0, 0, 0.73334],
    85: [0, 0.69444, 0, 0, 0.76389],
    86: [0, 0.69444, 0.01528, 0, 0.73334],
    87: [0, 0.69444, 0.01528, 0, 1.03889],
    88: [0, 0.69444, 0, 0, 0.73334],
    89: [0, 0.69444, 0.0275, 0, 0.73334],
    90: [0, 0.69444, 0, 0, 0.67223],
    91: [0.25, 0.75, 0, 0, 0.34306],
    93: [0.25, 0.75, 0, 0, 0.34306],
    94: [0, 0.69444, 0, 0, 0.55],
    95: [0.35, 0.10833, 0.03056, 0, 0.55],
    97: [0, 0.45833, 0, 0, 0.525],
    98: [0, 0.69444, 0, 0, 0.56111],
    99: [0, 0.45833, 0, 0, 0.48889],
    100: [0, 0.69444, 0, 0, 0.56111],
    101: [0, 0.45833, 0, 0, 0.51111],
    102: [0, 0.69444, 0.07639, 0, 0.33611],
    103: [0.19444, 0.45833, 0.01528, 0, 0.55],
    104: [0, 0.69444, 0, 0, 0.56111],
    105: [0, 0.69444, 0, 0, 0.25556],
    106: [0.19444, 0.69444, 0, 0, 0.28611],
    107: [0, 0.69444, 0, 0, 0.53056],
    108: [0, 0.69444, 0, 0, 0.25556],
    109: [0, 0.45833, 0, 0, 0.86667],
    110: [0, 0.45833, 0, 0, 0.56111],
    111: [0, 0.45833, 0, 0, 0.55],
    112: [0.19444, 0.45833, 0, 0, 0.56111],
    113: [0.19444, 0.45833, 0, 0, 0.56111],
    114: [0, 0.45833, 0.01528, 0, 0.37222],
    115: [0, 0.45833, 0, 0, 0.42167],
    116: [0, 0.58929, 0, 0, 0.40417],
    117: [0, 0.45833, 0, 0, 0.56111],
    118: [0, 0.45833, 0.01528, 0, 0.5],
    119: [0, 0.45833, 0.01528, 0, 0.74445],
    120: [0, 0.45833, 0, 0, 0.5],
    121: [0.19444, 0.45833, 0.01528, 0, 0.5],
    122: [0, 0.45833, 0, 0, 0.47639],
    126: [0.35, 0.34444, 0, 0, 0.55],
    160: [0, 0, 0, 0, 0.25],
    168: [0, 0.69444, 0, 0, 0.55],
    176: [0, 0.69444, 0, 0, 0.73334],
    180: [0, 0.69444, 0, 0, 0.55],
    184: [0.17014, 0, 0, 0, 0.48889],
    305: [0, 0.45833, 0, 0, 0.25556],
    567: [0.19444, 0.45833, 0, 0, 0.28611],
    710: [0, 0.69444, 0, 0, 0.55],
    711: [0, 0.63542, 0, 0, 0.55],
    713: [0, 0.63778, 0, 0, 0.55],
    728: [0, 0.69444, 0, 0, 0.55],
    729: [0, 0.69444, 0, 0, 0.30556],
    730: [0, 0.69444, 0, 0, 0.73334],
    732: [0, 0.69444, 0, 0, 0.55],
    733: [0, 0.69444, 0, 0, 0.55],
    915: [0, 0.69444, 0, 0, 0.58056],
    916: [0, 0.69444, 0, 0, 0.91667],
    920: [0, 0.69444, 0, 0, 0.85556],
    923: [0, 0.69444, 0, 0, 0.67223],
    926: [0, 0.69444, 0, 0, 0.73334],
    928: [0, 0.69444, 0, 0, 0.79445],
    931: [0, 0.69444, 0, 0, 0.79445],
    933: [0, 0.69444, 0, 0, 0.85556],
    934: [0, 0.69444, 0, 0, 0.79445],
    936: [0, 0.69444, 0, 0, 0.85556],
    937: [0, 0.69444, 0, 0, 0.79445],
    8211: [0, 0.45833, 0.03056, 0, 0.55],
    8212: [0, 0.45833, 0.03056, 0, 1.10001],
    8216: [0, 0.69444, 0, 0, 0.30556],
    8217: [0, 0.69444, 0, 0, 0.30556],
    8220: [0, 0.69444, 0, 0, 0.55834],
    8221: [0, 0.69444, 0, 0, 0.55834]
  },
  "SansSerif-Italic": {
    32: [0, 0, 0, 0, 0.25],
    33: [0, 0.69444, 0.05733, 0, 0.31945],
    34: [0, 0.69444, 316e-5, 0, 0.5],
    35: [0.19444, 0.69444, 0.05087, 0, 0.83334],
    36: [0.05556, 0.75, 0.11156, 0, 0.5],
    37: [0.05556, 0.75, 0.03126, 0, 0.83334],
    38: [0, 0.69444, 0.03058, 0, 0.75834],
    39: [0, 0.69444, 0.07816, 0, 0.27778],
    40: [0.25, 0.75, 0.13164, 0, 0.38889],
    41: [0.25, 0.75, 0.02536, 0, 0.38889],
    42: [0, 0.75, 0.11775, 0, 0.5],
    43: [0.08333, 0.58333, 0.02536, 0, 0.77778],
    44: [0.125, 0.08333, 0, 0, 0.27778],
    45: [0, 0.44444, 0.01946, 0, 0.33333],
    46: [0, 0.08333, 0, 0, 0.27778],
    47: [0.25, 0.75, 0.13164, 0, 0.5],
    48: [0, 0.65556, 0.11156, 0, 0.5],
    49: [0, 0.65556, 0.11156, 0, 0.5],
    50: [0, 0.65556, 0.11156, 0, 0.5],
    51: [0, 0.65556, 0.11156, 0, 0.5],
    52: [0, 0.65556, 0.11156, 0, 0.5],
    53: [0, 0.65556, 0.11156, 0, 0.5],
    54: [0, 0.65556, 0.11156, 0, 0.5],
    55: [0, 0.65556, 0.11156, 0, 0.5],
    56: [0, 0.65556, 0.11156, 0, 0.5],
    57: [0, 0.65556, 0.11156, 0, 0.5],
    58: [0, 0.44444, 0.02502, 0, 0.27778],
    59: [0.125, 0.44444, 0.02502, 0, 0.27778],
    61: [-0.13, 0.37, 0.05087, 0, 0.77778],
    63: [0, 0.69444, 0.11809, 0, 0.47222],
    64: [0, 0.69444, 0.07555, 0, 0.66667],
    65: [0, 0.69444, 0, 0, 0.66667],
    66: [0, 0.69444, 0.08293, 0, 0.66667],
    67: [0, 0.69444, 0.11983, 0, 0.63889],
    68: [0, 0.69444, 0.07555, 0, 0.72223],
    69: [0, 0.69444, 0.11983, 0, 0.59722],
    70: [0, 0.69444, 0.13372, 0, 0.56945],
    71: [0, 0.69444, 0.11983, 0, 0.66667],
    72: [0, 0.69444, 0.08094, 0, 0.70834],
    73: [0, 0.69444, 0.13372, 0, 0.27778],
    74: [0, 0.69444, 0.08094, 0, 0.47222],
    75: [0, 0.69444, 0.11983, 0, 0.69445],
    76: [0, 0.69444, 0, 0, 0.54167],
    77: [0, 0.69444, 0.08094, 0, 0.875],
    78: [0, 0.69444, 0.08094, 0, 0.70834],
    79: [0, 0.69444, 0.07555, 0, 0.73611],
    80: [0, 0.69444, 0.08293, 0, 0.63889],
    81: [0.125, 0.69444, 0.07555, 0, 0.73611],
    82: [0, 0.69444, 0.08293, 0, 0.64584],
    83: [0, 0.69444, 0.09205, 0, 0.55556],
    84: [0, 0.69444, 0.13372, 0, 0.68056],
    85: [0, 0.69444, 0.08094, 0, 0.6875],
    86: [0, 0.69444, 0.1615, 0, 0.66667],
    87: [0, 0.69444, 0.1615, 0, 0.94445],
    88: [0, 0.69444, 0.13372, 0, 0.66667],
    89: [0, 0.69444, 0.17261, 0, 0.66667],
    90: [0, 0.69444, 0.11983, 0, 0.61111],
    91: [0.25, 0.75, 0.15942, 0, 0.28889],
    93: [0.25, 0.75, 0.08719, 0, 0.28889],
    94: [0, 0.69444, 0.0799, 0, 0.5],
    95: [0.35, 0.09444, 0.08616, 0, 0.5],
    97: [0, 0.44444, 981e-5, 0, 0.48056],
    98: [0, 0.69444, 0.03057, 0, 0.51667],
    99: [0, 0.44444, 0.08336, 0, 0.44445],
    100: [0, 0.69444, 0.09483, 0, 0.51667],
    101: [0, 0.44444, 0.06778, 0, 0.44445],
    102: [0, 0.69444, 0.21705, 0, 0.30556],
    103: [0.19444, 0.44444, 0.10836, 0, 0.5],
    104: [0, 0.69444, 0.01778, 0, 0.51667],
    105: [0, 0.67937, 0.09718, 0, 0.23889],
    106: [0.19444, 0.67937, 0.09162, 0, 0.26667],
    107: [0, 0.69444, 0.08336, 0, 0.48889],
    108: [0, 0.69444, 0.09483, 0, 0.23889],
    109: [0, 0.44444, 0.01778, 0, 0.79445],
    110: [0, 0.44444, 0.01778, 0, 0.51667],
    111: [0, 0.44444, 0.06613, 0, 0.5],
    112: [0.19444, 0.44444, 0.0389, 0, 0.51667],
    113: [0.19444, 0.44444, 0.04169, 0, 0.51667],
    114: [0, 0.44444, 0.10836, 0, 0.34167],
    115: [0, 0.44444, 0.0778, 0, 0.38333],
    116: [0, 0.57143, 0.07225, 0, 0.36111],
    117: [0, 0.44444, 0.04169, 0, 0.51667],
    118: [0, 0.44444, 0.10836, 0, 0.46111],
    119: [0, 0.44444, 0.10836, 0, 0.68334],
    120: [0, 0.44444, 0.09169, 0, 0.46111],
    121: [0.19444, 0.44444, 0.10836, 0, 0.46111],
    122: [0, 0.44444, 0.08752, 0, 0.43472],
    126: [0.35, 0.32659, 0.08826, 0, 0.5],
    160: [0, 0, 0, 0, 0.25],
    168: [0, 0.67937, 0.06385, 0, 0.5],
    176: [0, 0.69444, 0, 0, 0.73752],
    184: [0.17014, 0, 0, 0, 0.44445],
    305: [0, 0.44444, 0.04169, 0, 0.23889],
    567: [0.19444, 0.44444, 0.04169, 0, 0.26667],
    710: [0, 0.69444, 0.0799, 0, 0.5],
    711: [0, 0.63194, 0.08432, 0, 0.5],
    713: [0, 0.60889, 0.08776, 0, 0.5],
    714: [0, 0.69444, 0.09205, 0, 0.5],
    715: [0, 0.69444, 0, 0, 0.5],
    728: [0, 0.69444, 0.09483, 0, 0.5],
    729: [0, 0.67937, 0.07774, 0, 0.27778],
    730: [0, 0.69444, 0, 0, 0.73752],
    732: [0, 0.67659, 0.08826, 0, 0.5],
    733: [0, 0.69444, 0.09205, 0, 0.5],
    915: [0, 0.69444, 0.13372, 0, 0.54167],
    916: [0, 0.69444, 0, 0, 0.83334],
    920: [0, 0.69444, 0.07555, 0, 0.77778],
    923: [0, 0.69444, 0, 0, 0.61111],
    926: [0, 0.69444, 0.12816, 0, 0.66667],
    928: [0, 0.69444, 0.08094, 0, 0.70834],
    931: [0, 0.69444, 0.11983, 0, 0.72222],
    933: [0, 0.69444, 0.09031, 0, 0.77778],
    934: [0, 0.69444, 0.04603, 0, 0.72222],
    936: [0, 0.69444, 0.09031, 0, 0.77778],
    937: [0, 0.69444, 0.08293, 0, 0.72222],
    8211: [0, 0.44444, 0.08616, 0, 0.5],
    8212: [0, 0.44444, 0.08616, 0, 1],
    8216: [0, 0.69444, 0.07816, 0, 0.27778],
    8217: [0, 0.69444, 0.07816, 0, 0.27778],
    8220: [0, 0.69444, 0.14205, 0, 0.5],
    8221: [0, 0.69444, 316e-5, 0, 0.5]
  },
  "SansSerif-Regular": {
    32: [0, 0, 0, 0, 0.25],
    33: [0, 0.69444, 0, 0, 0.31945],
    34: [0, 0.69444, 0, 0, 0.5],
    35: [0.19444, 0.69444, 0, 0, 0.83334],
    36: [0.05556, 0.75, 0, 0, 0.5],
    37: [0.05556, 0.75, 0, 0, 0.83334],
    38: [0, 0.69444, 0, 0, 0.75834],
    39: [0, 0.69444, 0, 0, 0.27778],
    40: [0.25, 0.75, 0, 0, 0.38889],
    41: [0.25, 0.75, 0, 0, 0.38889],
    42: [0, 0.75, 0, 0, 0.5],
    43: [0.08333, 0.58333, 0, 0, 0.77778],
    44: [0.125, 0.08333, 0, 0, 0.27778],
    45: [0, 0.44444, 0, 0, 0.33333],
    46: [0, 0.08333, 0, 0, 0.27778],
    47: [0.25, 0.75, 0, 0, 0.5],
    48: [0, 0.65556, 0, 0, 0.5],
    49: [0, 0.65556, 0, 0, 0.5],
    50: [0, 0.65556, 0, 0, 0.5],
    51: [0, 0.65556, 0, 0, 0.5],
    52: [0, 0.65556, 0, 0, 0.5],
    53: [0, 0.65556, 0, 0, 0.5],
    54: [0, 0.65556, 0, 0, 0.5],
    55: [0, 0.65556, 0, 0, 0.5],
    56: [0, 0.65556, 0, 0, 0.5],
    57: [0, 0.65556, 0, 0, 0.5],
    58: [0, 0.44444, 0, 0, 0.27778],
    59: [0.125, 0.44444, 0, 0, 0.27778],
    61: [-0.13, 0.37, 0, 0, 0.77778],
    63: [0, 0.69444, 0, 0, 0.47222],
    64: [0, 0.69444, 0, 0, 0.66667],
    65: [0, 0.69444, 0, 0, 0.66667],
    66: [0, 0.69444, 0, 0, 0.66667],
    67: [0, 0.69444, 0, 0, 0.63889],
    68: [0, 0.69444, 0, 0, 0.72223],
    69: [0, 0.69444, 0, 0, 0.59722],
    70: [0, 0.69444, 0, 0, 0.56945],
    71: [0, 0.69444, 0, 0, 0.66667],
    72: [0, 0.69444, 0, 0, 0.70834],
    73: [0, 0.69444, 0, 0, 0.27778],
    74: [0, 0.69444, 0, 0, 0.47222],
    75: [0, 0.69444, 0, 0, 0.69445],
    76: [0, 0.69444, 0, 0, 0.54167],
    77: [0, 0.69444, 0, 0, 0.875],
    78: [0, 0.69444, 0, 0, 0.70834],
    79: [0, 0.69444, 0, 0, 0.73611],
    80: [0, 0.69444, 0, 0, 0.63889],
    81: [0.125, 0.69444, 0, 0, 0.73611],
    82: [0, 0.69444, 0, 0, 0.64584],
    83: [0, 0.69444, 0, 0, 0.55556],
    84: [0, 0.69444, 0, 0, 0.68056],
    85: [0, 0.69444, 0, 0, 0.6875],
    86: [0, 0.69444, 0.01389, 0, 0.66667],
    87: [0, 0.69444, 0.01389, 0, 0.94445],
    88: [0, 0.69444, 0, 0, 0.66667],
    89: [0, 0.69444, 0.025, 0, 0.66667],
    90: [0, 0.69444, 0, 0, 0.61111],
    91: [0.25, 0.75, 0, 0, 0.28889],
    93: [0.25, 0.75, 0, 0, 0.28889],
    94: [0, 0.69444, 0, 0, 0.5],
    95: [0.35, 0.09444, 0.02778, 0, 0.5],
    97: [0, 0.44444, 0, 0, 0.48056],
    98: [0, 0.69444, 0, 0, 0.51667],
    99: [0, 0.44444, 0, 0, 0.44445],
    100: [0, 0.69444, 0, 0, 0.51667],
    101: [0, 0.44444, 0, 0, 0.44445],
    102: [0, 0.69444, 0.06944, 0, 0.30556],
    103: [0.19444, 0.44444, 0.01389, 0, 0.5],
    104: [0, 0.69444, 0, 0, 0.51667],
    105: [0, 0.67937, 0, 0, 0.23889],
    106: [0.19444, 0.67937, 0, 0, 0.26667],
    107: [0, 0.69444, 0, 0, 0.48889],
    108: [0, 0.69444, 0, 0, 0.23889],
    109: [0, 0.44444, 0, 0, 0.79445],
    110: [0, 0.44444, 0, 0, 0.51667],
    111: [0, 0.44444, 0, 0, 0.5],
    112: [0.19444, 0.44444, 0, 0, 0.51667],
    113: [0.19444, 0.44444, 0, 0, 0.51667],
    114: [0, 0.44444, 0.01389, 0, 0.34167],
    115: [0, 0.44444, 0, 0, 0.38333],
    116: [0, 0.57143, 0, 0, 0.36111],
    117: [0, 0.44444, 0, 0, 0.51667],
    118: [0, 0.44444, 0.01389, 0, 0.46111],
    119: [0, 0.44444, 0.01389, 0, 0.68334],
    120: [0, 0.44444, 0, 0, 0.46111],
    121: [0.19444, 0.44444, 0.01389, 0, 0.46111],
    122: [0, 0.44444, 0, 0, 0.43472],
    126: [0.35, 0.32659, 0, 0, 0.5],
    160: [0, 0, 0, 0, 0.25],
    168: [0, 0.67937, 0, 0, 0.5],
    176: [0, 0.69444, 0, 0, 0.66667],
    184: [0.17014, 0, 0, 0, 0.44445],
    305: [0, 0.44444, 0, 0, 0.23889],
    567: [0.19444, 0.44444, 0, 0, 0.26667],
    710: [0, 0.69444, 0, 0, 0.5],
    711: [0, 0.63194, 0, 0, 0.5],
    713: [0, 0.60889, 0, 0, 0.5],
    714: [0, 0.69444, 0, 0, 0.5],
    715: [0, 0.69444, 0, 0, 0.5],
    728: [0, 0.69444, 0, 0, 0.5],
    729: [0, 0.67937, 0, 0, 0.27778],
    730: [0, 0.69444, 0, 0, 0.66667],
    732: [0, 0.67659, 0, 0, 0.5],
    733: [0, 0.69444, 0, 0, 0.5],
    915: [0, 0.69444, 0, 0, 0.54167],
    916: [0, 0.69444, 0, 0, 0.83334],
    920: [0, 0.69444, 0, 0, 0.77778],
    923: [0, 0.69444, 0, 0, 0.61111],
    926: [0, 0.69444, 0, 0, 0.66667],
    928: [0, 0.69444, 0, 0, 0.70834],
    931: [0, 0.69444, 0, 0, 0.72222],
    933: [0, 0.69444, 0, 0, 0.77778],
    934: [0, 0.69444, 0, 0, 0.72222],
    936: [0, 0.69444, 0, 0, 0.77778],
    937: [0, 0.69444, 0, 0, 0.72222],
    8211: [0, 0.44444, 0.02778, 0, 0.5],
    8212: [0, 0.44444, 0.02778, 0, 1],
    8216: [0, 0.69444, 0, 0, 0.27778],
    8217: [0, 0.69444, 0, 0, 0.27778],
    8220: [0, 0.69444, 0, 0, 0.5],
    8221: [0, 0.69444, 0, 0, 0.5]
  },
  "Script-Regular": {
    32: [0, 0, 0, 0, 0.25],
    65: [0, 0.7, 0.22925, 0, 0.80253],
    66: [0, 0.7, 0.04087, 0, 0.90757],
    67: [0, 0.7, 0.1689, 0, 0.66619],
    68: [0, 0.7, 0.09371, 0, 0.77443],
    69: [0, 0.7, 0.18583, 0, 0.56162],
    70: [0, 0.7, 0.13634, 0, 0.89544],
    71: [0, 0.7, 0.17322, 0, 0.60961],
    72: [0, 0.7, 0.29694, 0, 0.96919],
    73: [0, 0.7, 0.19189, 0, 0.80907],
    74: [0.27778, 0.7, 0.19189, 0, 1.05159],
    75: [0, 0.7, 0.31259, 0, 0.91364],
    76: [0, 0.7, 0.19189, 0, 0.87373],
    77: [0, 0.7, 0.15981, 0, 1.08031],
    78: [0, 0.7, 0.3525, 0, 0.9015],
    79: [0, 0.7, 0.08078, 0, 0.73787],
    80: [0, 0.7, 0.08078, 0, 1.01262],
    81: [0, 0.7, 0.03305, 0, 0.88282],
    82: [0, 0.7, 0.06259, 0, 0.85],
    83: [0, 0.7, 0.19189, 0, 0.86767],
    84: [0, 0.7, 0.29087, 0, 0.74697],
    85: [0, 0.7, 0.25815, 0, 0.79996],
    86: [0, 0.7, 0.27523, 0, 0.62204],
    87: [0, 0.7, 0.27523, 0, 0.80532],
    88: [0, 0.7, 0.26006, 0, 0.94445],
    89: [0, 0.7, 0.2939, 0, 0.70961],
    90: [0, 0.7, 0.24037, 0, 0.8212],
    160: [0, 0, 0, 0, 0.25]
  },
  "Size1-Regular": {
    32: [0, 0, 0, 0, 0.25],
    40: [0.35001, 0.85, 0, 0, 0.45834],
    41: [0.35001, 0.85, 0, 0, 0.45834],
    47: [0.35001, 0.85, 0, 0, 0.57778],
    91: [0.35001, 0.85, 0, 0, 0.41667],
    92: [0.35001, 0.85, 0, 0, 0.57778],
    93: [0.35001, 0.85, 0, 0, 0.41667],
    123: [0.35001, 0.85, 0, 0, 0.58334],
    125: [0.35001, 0.85, 0, 0, 0.58334],
    160: [0, 0, 0, 0, 0.25],
    710: [0, 0.72222, 0, 0, 0.55556],
    732: [0, 0.72222, 0, 0, 0.55556],
    770: [0, 0.72222, 0, 0, 0.55556],
    771: [0, 0.72222, 0, 0, 0.55556],
    8214: [-99e-5, 0.601, 0, 0, 0.77778],
    8593: [1e-5, 0.6, 0, 0, 0.66667],
    8595: [1e-5, 0.6, 0, 0, 0.66667],
    8657: [1e-5, 0.6, 0, 0, 0.77778],
    8659: [1e-5, 0.6, 0, 0, 0.77778],
    8719: [0.25001, 0.75, 0, 0, 0.94445],
    8720: [0.25001, 0.75, 0, 0, 0.94445],
    8721: [0.25001, 0.75, 0, 0, 1.05556],
    8730: [0.35001, 0.85, 0, 0, 1],
    8739: [-599e-5, 0.606, 0, 0, 0.33333],
    8741: [-599e-5, 0.606, 0, 0, 0.55556],
    8747: [0.30612, 0.805, 0.19445, 0, 0.47222],
    8748: [0.306, 0.805, 0.19445, 0, 0.47222],
    8749: [0.306, 0.805, 0.19445, 0, 0.47222],
    8750: [0.30612, 0.805, 0.19445, 0, 0.47222],
    8896: [0.25001, 0.75, 0, 0, 0.83334],
    8897: [0.25001, 0.75, 0, 0, 0.83334],
    8898: [0.25001, 0.75, 0, 0, 0.83334],
    8899: [0.25001, 0.75, 0, 0, 0.83334],
    8968: [0.35001, 0.85, 0, 0, 0.47222],
    8969: [0.35001, 0.85, 0, 0, 0.47222],
    8970: [0.35001, 0.85, 0, 0, 0.47222],
    8971: [0.35001, 0.85, 0, 0, 0.47222],
    9168: [-99e-5, 0.601, 0, 0, 0.66667],
    10216: [0.35001, 0.85, 0, 0, 0.47222],
    10217: [0.35001, 0.85, 0, 0, 0.47222],
    10752: [0.25001, 0.75, 0, 0, 1.11111],
    10753: [0.25001, 0.75, 0, 0, 1.11111],
    10754: [0.25001, 0.75, 0, 0, 1.11111],
    10756: [0.25001, 0.75, 0, 0, 0.83334],
    10758: [0.25001, 0.75, 0, 0, 0.83334]
  },
  "Size2-Regular": {
    32: [0, 0, 0, 0, 0.25],
    40: [0.65002, 1.15, 0, 0, 0.59722],
    41: [0.65002, 1.15, 0, 0, 0.59722],
    47: [0.65002, 1.15, 0, 0, 0.81111],
    91: [0.65002, 1.15, 0, 0, 0.47222],
    92: [0.65002, 1.15, 0, 0, 0.81111],
    93: [0.65002, 1.15, 0, 0, 0.47222],
    123: [0.65002, 1.15, 0, 0, 0.66667],
    125: [0.65002, 1.15, 0, 0, 0.66667],
    160: [0, 0, 0, 0, 0.25],
    710: [0, 0.75, 0, 0, 1],
    732: [0, 0.75, 0, 0, 1],
    770: [0, 0.75, 0, 0, 1],
    771: [0, 0.75, 0, 0, 1],
    8719: [0.55001, 1.05, 0, 0, 1.27778],
    8720: [0.55001, 1.05, 0, 0, 1.27778],
    8721: [0.55001, 1.05, 0, 0, 1.44445],
    8730: [0.65002, 1.15, 0, 0, 1],
    8747: [0.86225, 1.36, 0.44445, 0, 0.55556],
    8748: [0.862, 1.36, 0.44445, 0, 0.55556],
    8749: [0.862, 1.36, 0.44445, 0, 0.55556],
    8750: [0.86225, 1.36, 0.44445, 0, 0.55556],
    8896: [0.55001, 1.05, 0, 0, 1.11111],
    8897: [0.55001, 1.05, 0, 0, 1.11111],
    8898: [0.55001, 1.05, 0, 0, 1.11111],
    8899: [0.55001, 1.05, 0, 0, 1.11111],
    8968: [0.65002, 1.15, 0, 0, 0.52778],
    8969: [0.65002, 1.15, 0, 0, 0.52778],
    8970: [0.65002, 1.15, 0, 0, 0.52778],
    8971: [0.65002, 1.15, 0, 0, 0.52778],
    10216: [0.65002, 1.15, 0, 0, 0.61111],
    10217: [0.65002, 1.15, 0, 0, 0.61111],
    10752: [0.55001, 1.05, 0, 0, 1.51112],
    10753: [0.55001, 1.05, 0, 0, 1.51112],
    10754: [0.55001, 1.05, 0, 0, 1.51112],
    10756: [0.55001, 1.05, 0, 0, 1.11111],
    10758: [0.55001, 1.05, 0, 0, 1.11111]
  },
  "Size3-Regular": {
    32: [0, 0, 0, 0, 0.25],
    40: [0.95003, 1.45, 0, 0, 0.73611],
    41: [0.95003, 1.45, 0, 0, 0.73611],
    47: [0.95003, 1.45, 0, 0, 1.04445],
    91: [0.95003, 1.45, 0, 0, 0.52778],
    92: [0.95003, 1.45, 0, 0, 1.04445],
    93: [0.95003, 1.45, 0, 0, 0.52778],
    123: [0.95003, 1.45, 0, 0, 0.75],
    125: [0.95003, 1.45, 0, 0, 0.75],
    160: [0, 0, 0, 0, 0.25],
    710: [0, 0.75, 0, 0, 1.44445],
    732: [0, 0.75, 0, 0, 1.44445],
    770: [0, 0.75, 0, 0, 1.44445],
    771: [0, 0.75, 0, 0, 1.44445],
    8730: [0.95003, 1.45, 0, 0, 1],
    8968: [0.95003, 1.45, 0, 0, 0.58334],
    8969: [0.95003, 1.45, 0, 0, 0.58334],
    8970: [0.95003, 1.45, 0, 0, 0.58334],
    8971: [0.95003, 1.45, 0, 0, 0.58334],
    10216: [0.95003, 1.45, 0, 0, 0.75],
    10217: [0.95003, 1.45, 0, 0, 0.75]
  },
  "Size4-Regular": {
    32: [0, 0, 0, 0, 0.25],
    40: [1.25003, 1.75, 0, 0, 0.79167],
    41: [1.25003, 1.75, 0, 0, 0.79167],
    47: [1.25003, 1.75, 0, 0, 1.27778],
    91: [1.25003, 1.75, 0, 0, 0.58334],
    92: [1.25003, 1.75, 0, 0, 1.27778],
    93: [1.25003, 1.75, 0, 0, 0.58334],
    123: [1.25003, 1.75, 0, 0, 0.80556],
    125: [1.25003, 1.75, 0, 0, 0.80556],
    160: [0, 0, 0, 0, 0.25],
    710: [0, 0.825, 0, 0, 1.8889],
    732: [0, 0.825, 0, 0, 1.8889],
    770: [0, 0.825, 0, 0, 1.8889],
    771: [0, 0.825, 0, 0, 1.8889],
    8730: [1.25003, 1.75, 0, 0, 1],
    8968: [1.25003, 1.75, 0, 0, 0.63889],
    8969: [1.25003, 1.75, 0, 0, 0.63889],
    8970: [1.25003, 1.75, 0, 0, 0.63889],
    8971: [1.25003, 1.75, 0, 0, 0.63889],
    9115: [0.64502, 1.155, 0, 0, 0.875],
    9116: [1e-5, 0.6, 0, 0, 0.875],
    9117: [0.64502, 1.155, 0, 0, 0.875],
    9118: [0.64502, 1.155, 0, 0, 0.875],
    9119: [1e-5, 0.6, 0, 0, 0.875],
    9120: [0.64502, 1.155, 0, 0, 0.875],
    9121: [0.64502, 1.155, 0, 0, 0.66667],
    9122: [-99e-5, 0.601, 0, 0, 0.66667],
    9123: [0.64502, 1.155, 0, 0, 0.66667],
    9124: [0.64502, 1.155, 0, 0, 0.66667],
    9125: [-99e-5, 0.601, 0, 0, 0.66667],
    9126: [0.64502, 1.155, 0, 0, 0.66667],
    9127: [1e-5, 0.9, 0, 0, 0.88889],
    9128: [0.65002, 1.15, 0, 0, 0.88889],
    9129: [0.90001, 0, 0, 0, 0.88889],
    9130: [0, 0.3, 0, 0, 0.88889],
    9131: [1e-5, 0.9, 0, 0, 0.88889],
    9132: [0.65002, 1.15, 0, 0, 0.88889],
    9133: [0.90001, 0, 0, 0, 0.88889],
    9143: [0.88502, 0.915, 0, 0, 1.05556],
    10216: [1.25003, 1.75, 0, 0, 0.80556],
    10217: [1.25003, 1.75, 0, 0, 0.80556],
    57344: [-499e-5, 0.605, 0, 0, 1.05556],
    57345: [-499e-5, 0.605, 0, 0, 1.05556],
    57680: [0, 0.12, 0, 0, 0.45],
    57681: [0, 0.12, 0, 0, 0.45],
    57682: [0, 0.12, 0, 0, 0.45],
    57683: [0, 0.12, 0, 0, 0.45]
  },
  "Typewriter-Regular": {
    32: [0, 0, 0, 0, 0.525],
    33: [0, 0.61111, 0, 0, 0.525],
    34: [0, 0.61111, 0, 0, 0.525],
    35: [0, 0.61111, 0, 0, 0.525],
    36: [0.08333, 0.69444, 0, 0, 0.525],
    37: [0.08333, 0.69444, 0, 0, 0.525],
    38: [0, 0.61111, 0, 0, 0.525],
    39: [0, 0.61111, 0, 0, 0.525],
    40: [0.08333, 0.69444, 0, 0, 0.525],
    41: [0.08333, 0.69444, 0, 0, 0.525],
    42: [0, 0.52083, 0, 0, 0.525],
    43: [-0.08056, 0.53055, 0, 0, 0.525],
    44: [0.13889, 0.125, 0, 0, 0.525],
    45: [-0.08056, 0.53055, 0, 0, 0.525],
    46: [0, 0.125, 0, 0, 0.525],
    47: [0.08333, 0.69444, 0, 0, 0.525],
    48: [0, 0.61111, 0, 0, 0.525],
    49: [0, 0.61111, 0, 0, 0.525],
    50: [0, 0.61111, 0, 0, 0.525],
    51: [0, 0.61111, 0, 0, 0.525],
    52: [0, 0.61111, 0, 0, 0.525],
    53: [0, 0.61111, 0, 0, 0.525],
    54: [0, 0.61111, 0, 0, 0.525],
    55: [0, 0.61111, 0, 0, 0.525],
    56: [0, 0.61111, 0, 0, 0.525],
    57: [0, 0.61111, 0, 0, 0.525],
    58: [0, 0.43056, 0, 0, 0.525],
    59: [0.13889, 0.43056, 0, 0, 0.525],
    60: [-0.05556, 0.55556, 0, 0, 0.525],
    61: [-0.19549, 0.41562, 0, 0, 0.525],
    62: [-0.05556, 0.55556, 0, 0, 0.525],
    63: [0, 0.61111, 0, 0, 0.525],
    64: [0, 0.61111, 0, 0, 0.525],
    65: [0, 0.61111, 0, 0, 0.525],
    66: [0, 0.61111, 0, 0, 0.525],
    67: [0, 0.61111, 0, 0, 0.525],
    68: [0, 0.61111, 0, 0, 0.525],
    69: [0, 0.61111, 0, 0, 0.525],
    70: [0, 0.61111, 0, 0, 0.525],
    71: [0, 0.61111, 0, 0, 0.525],
    72: [0, 0.61111, 0, 0, 0.525],
    73: [0, 0.61111, 0, 0, 0.525],
    74: [0, 0.61111, 0, 0, 0.525],
    75: [0, 0.61111, 0, 0, 0.525],
    76: [0, 0.61111, 0, 0, 0.525],
    77: [0, 0.61111, 0, 0, 0.525],
    78: [0, 0.61111, 0, 0, 0.525],
    79: [0, 0.61111, 0, 0, 0.525],
    80: [0, 0.61111, 0, 0, 0.525],
    81: [0.13889, 0.61111, 0, 0, 0.525],
    82: [0, 0.61111, 0, 0, 0.525],
    83: [0, 0.61111, 0, 0, 0.525],
    84: [0, 0.61111, 0, 0, 0.525],
    85: [0, 0.61111, 0, 0, 0.525],
    86: [0, 0.61111, 0, 0, 0.525],
    87: [0, 0.61111, 0, 0, 0.525],
    88: [0, 0.61111, 0, 0, 0.525],
    89: [0, 0.61111, 0, 0, 0.525],
    90: [0, 0.61111, 0, 0, 0.525],
    91: [0.08333, 0.69444, 0, 0, 0.525],
    92: [0.08333, 0.69444, 0, 0, 0.525],
    93: [0.08333, 0.69444, 0, 0, 0.525],
    94: [0, 0.61111, 0, 0, 0.525],
    95: [0.09514, 0, 0, 0, 0.525],
    96: [0, 0.61111, 0, 0, 0.525],
    97: [0, 0.43056, 0, 0, 0.525],
    98: [0, 0.61111, 0, 0, 0.525],
    99: [0, 0.43056, 0, 0, 0.525],
    100: [0, 0.61111, 0, 0, 0.525],
    101: [0, 0.43056, 0, 0, 0.525],
    102: [0, 0.61111, 0, 0, 0.525],
    103: [0.22222, 0.43056, 0, 0, 0.525],
    104: [0, 0.61111, 0, 0, 0.525],
    105: [0, 0.61111, 0, 0, 0.525],
    106: [0.22222, 0.61111, 0, 0, 0.525],
    107: [0, 0.61111, 0, 0, 0.525],
    108: [0, 0.61111, 0, 0, 0.525],
    109: [0, 0.43056, 0, 0, 0.525],
    110: [0, 0.43056, 0, 0, 0.525],
    111: [0, 0.43056, 0, 0, 0.525],
    112: [0.22222, 0.43056, 0, 0, 0.525],
    113: [0.22222, 0.43056, 0, 0, 0.525],
    114: [0, 0.43056, 0, 0, 0.525],
    115: [0, 0.43056, 0, 0, 0.525],
    116: [0, 0.55358, 0, 0, 0.525],
    117: [0, 0.43056, 0, 0, 0.525],
    118: [0, 0.43056, 0, 0, 0.525],
    119: [0, 0.43056, 0, 0, 0.525],
    120: [0, 0.43056, 0, 0, 0.525],
    121: [0.22222, 0.43056, 0, 0, 0.525],
    122: [0, 0.43056, 0, 0, 0.525],
    123: [0.08333, 0.69444, 0, 0, 0.525],
    124: [0.08333, 0.69444, 0, 0, 0.525],
    125: [0.08333, 0.69444, 0, 0, 0.525],
    126: [0, 0.61111, 0, 0, 0.525],
    127: [0, 0.61111, 0, 0, 0.525],
    160: [0, 0, 0, 0, 0.525],
    176: [0, 0.61111, 0, 0, 0.525],
    184: [0.19445, 0, 0, 0, 0.525],
    305: [0, 0.43056, 0, 0, 0.525],
    567: [0.22222, 0.43056, 0, 0, 0.525],
    711: [0, 0.56597, 0, 0, 0.525],
    713: [0, 0.56555, 0, 0, 0.525],
    714: [0, 0.61111, 0, 0, 0.525],
    715: [0, 0.61111, 0, 0, 0.525],
    728: [0, 0.61111, 0, 0, 0.525],
    730: [0, 0.61111, 0, 0, 0.525],
    770: [0, 0.61111, 0, 0, 0.525],
    771: [0, 0.61111, 0, 0, 0.525],
    776: [0, 0.61111, 0, 0, 0.525],
    915: [0, 0.61111, 0, 0, 0.525],
    916: [0, 0.61111, 0, 0, 0.525],
    920: [0, 0.61111, 0, 0, 0.525],
    923: [0, 0.61111, 0, 0, 0.525],
    926: [0, 0.61111, 0, 0, 0.525],
    928: [0, 0.61111, 0, 0, 0.525],
    931: [0, 0.61111, 0, 0, 0.525],
    933: [0, 0.61111, 0, 0, 0.525],
    934: [0, 0.61111, 0, 0, 0.525],
    936: [0, 0.61111, 0, 0, 0.525],
    937: [0, 0.61111, 0, 0, 0.525],
    8216: [0, 0.61111, 0, 0, 0.525],
    8217: [0, 0.61111, 0, 0, 0.525],
    8242: [0, 0.61111, 0, 0, 0.525],
    9251: [0.11111, 0.21944, 0, 0, 0.525]
  }
}, Ec = {
  slant: [0.25, 0.25, 0.25],
  // sigma1
  space: [0, 0, 0],
  // sigma2
  stretch: [0, 0, 0],
  // sigma3
  shrink: [0, 0, 0],
  // sigma4
  xHeight: [0.431, 0.431, 0.431],
  // sigma5
  quad: [1, 1.171, 1.472],
  // sigma6
  extraSpace: [0, 0, 0],
  // sigma7
  num1: [0.677, 0.732, 0.925],
  // sigma8
  num2: [0.394, 0.384, 0.387],
  // sigma9
  num3: [0.444, 0.471, 0.504],
  // sigma10
  denom1: [0.686, 0.752, 1.025],
  // sigma11
  denom2: [0.345, 0.344, 0.532],
  // sigma12
  sup1: [0.413, 0.503, 0.504],
  // sigma13
  sup2: [0.363, 0.431, 0.404],
  // sigma14
  sup3: [0.289, 0.286, 0.294],
  // sigma15
  sub1: [0.15, 0.143, 0.2],
  // sigma16
  sub2: [0.247, 0.286, 0.4],
  // sigma17
  supDrop: [0.386, 0.353, 0.494],
  // sigma18
  subDrop: [0.05, 0.071, 0.1],
  // sigma19
  delim1: [2.39, 1.7, 1.98],
  // sigma20
  delim2: [1.01, 1.157, 1.42],
  // sigma21
  axisHeight: [0.25, 0.25, 0.25],
  // sigma22
  // These font metrics are extracted from TeX by using tftopl on cmex10.tfm;
  // they correspond to the font parameters of the extension fonts (family 3).
  // See the TeXbook, page 441. In AMSTeX, the extension fonts scale; to
  // match cmex7, we'd use cmex7.tfm values for script and scriptscript
  // values.
  defaultRuleThickness: [0.04, 0.049, 0.049],
  // xi8; cmex7: 0.049
  bigOpSpacing1: [0.111, 0.111, 0.111],
  // xi9
  bigOpSpacing2: [0.166, 0.166, 0.166],
  // xi10
  bigOpSpacing3: [0.2, 0.2, 0.2],
  // xi11
  bigOpSpacing4: [0.6, 0.611, 0.611],
  // xi12; cmex7: 0.611
  bigOpSpacing5: [0.1, 0.143, 0.143],
  // xi13; cmex7: 0.143
  // The \sqrt rule width is taken from the height of the surd character.
  // Since we use the same font at all sizes, this thickness doesn't scale.
  sqrtRuleThickness: [0.04, 0.04, 0.04],
  // This value determines how large a pt is, for metrics which are defined
  // in terms of pts.
  // This value is also used in katex.scss; if you change it make sure the
  // values match.
  ptPerEm: [10, 10, 10],
  // The space between adjacent `|` columns in an array definition. From
  // `\showthe\doublerulesep` in LaTeX. Equals 2.0 / ptPerEm.
  doubleRuleSep: [0.2, 0.2, 0.2],
  // The width of separator lines in {array} environments. From
  // `\showthe\arrayrulewidth` in LaTeX. Equals 0.4 / ptPerEm.
  arrayRuleWidth: [0.04, 0.04, 0.04],
  // Two values from LaTeX source2e:
  fboxsep: [0.3, 0.3, 0.3],
  //        3 pt / ptPerEm
  fboxrule: [0.04, 0.04, 0.04]
  // 0.4 pt / ptPerEm
}, qm = {
  // Latin-1
  Å: "A",
  Ð: "D",
  Þ: "o",
  å: "a",
  ð: "d",
  þ: "o",
  // Cyrillic
  А: "A",
  Б: "B",
  В: "B",
  Г: "F",
  Д: "A",
  Е: "E",
  Ж: "K",
  З: "3",
  И: "N",
  Й: "N",
  К: "K",
  Л: "N",
  М: "M",
  Н: "H",
  О: "O",
  П: "N",
  Р: "P",
  С: "C",
  Т: "T",
  У: "y",
  Ф: "O",
  Х: "X",
  Ц: "U",
  Ч: "h",
  Ш: "W",
  Щ: "W",
  Ъ: "B",
  Ы: "X",
  Ь: "B",
  Э: "3",
  Ю: "X",
  Я: "R",
  а: "a",
  б: "b",
  в: "a",
  г: "r",
  д: "y",
  е: "e",
  ж: "m",
  з: "e",
  и: "n",
  й: "n",
  к: "n",
  л: "n",
  м: "m",
  н: "n",
  о: "o",
  п: "n",
  р: "p",
  с: "c",
  т: "o",
  у: "y",
  ф: "b",
  х: "x",
  ц: "n",
  ч: "n",
  ш: "w",
  щ: "w",
  ъ: "a",
  ы: "m",
  ь: "a",
  э: "e",
  ю: "m",
  я: "r"
};
function Yx(t, e) {
  an[t] = e;
}
function b1(t, e, n) {
  if (!an[e])
    throw new Error("Font metrics not found for font: " + e + ".");
  var s = t.charCodeAt(0), o = an[e][s];
  if (!o && t[0] in qm && (s = qm[t[0]].charCodeAt(0), o = an[e][s]), !o && n === "text" && J5(s) && (o = an[e][77]), o)
    return {
      depth: o[0],
      height: o[1],
      italic: o[2],
      skew: o[3],
      width: o[4]
    };
}
var Dc = {};
function Kx(t) {
  var e;
  if (t >= 5 ? e = 0 : t >= 3 ? e = 1 : e = 2, !Dc[e]) {
    var n = Dc[e] = {
      cssEmPerMu: Ec.quad[e] / 18
    };
    for (var s of Object.keys(Ec))
      n[s] = Ec[s][e];
  }
  return Dc[e];
}
var ut = {
  math: {},
  text: {}
};
function f(t, e, n, s, o, l) {
  ut[t][o] = {
    font: e,
    group: n,
    replace: s
  }, l && s && (ut[t][s] = ut[t][o]);
}
var v = "math", Y = "text", b = "main", M = "ams", ct = "accent-token", de = "bin", Jt = "close", _s = "inner", ke = "mathord", kt = "op-token", br = "open", ao = "punct", E = "rel", Ln = "spacing", j = "textord";
f(v, b, E, "≡", "\\equiv", !0);
f(v, b, E, "≺", "\\prec", !0);
f(v, b, E, "≻", "\\succ", !0);
f(v, b, E, "∼", "\\sim", !0);
f(v, b, E, "⊥", "\\perp");
f(v, b, E, "⪯", "\\preceq", !0);
f(v, b, E, "⪰", "\\succeq", !0);
f(v, b, E, "≃", "\\simeq", !0);
f(v, b, E, "∣", "\\mid", !0);
f(v, b, E, "≪", "\\ll", !0);
f(v, b, E, "≫", "\\gg", !0);
f(v, b, E, "≍", "\\asymp", !0);
f(v, b, E, "∥", "\\parallel");
f(v, b, E, "⋈", "\\bowtie", !0);
f(v, b, E, "⌣", "\\smile", !0);
f(v, b, E, "⊑", "\\sqsubseteq", !0);
f(v, b, E, "⊒", "\\sqsupseteq", !0);
f(v, b, E, "≐", "\\doteq", !0);
f(v, b, E, "⌢", "\\frown", !0);
f(v, b, E, "∋", "\\ni", !0);
f(v, b, E, "∝", "\\propto", !0);
f(v, b, E, "⊢", "\\vdash", !0);
f(v, b, E, "⊣", "\\dashv", !0);
f(v, b, E, "∋", "\\owns");
f(v, b, ao, ".", "\\ldotp");
f(v, b, ao, "⋅", "\\cdotp");
f(v, b, ao, "⋅", "·");
f(Y, b, j, "⋅", "·");
f(v, b, j, "#", "\\#");
f(Y, b, j, "#", "\\#");
f(v, b, j, "&", "\\&");
f(Y, b, j, "&", "\\&");
f(v, b, j, "ℵ", "\\aleph", !0);
f(v, b, j, "∀", "\\forall", !0);
f(v, b, j, "ℏ", "\\hbar", !0);
f(v, b, j, "∃", "\\exists", !0);
f(v, b, j, "∇", "\\nabla", !0);
f(v, b, j, "♭", "\\flat", !0);
f(v, b, j, "ℓ", "\\ell", !0);
f(v, b, j, "♮", "\\natural", !0);
f(v, b, j, "♣", "\\clubsuit", !0);
f(v, b, j, "℘", "\\wp", !0);
f(v, b, j, "♯", "\\sharp", !0);
f(v, b, j, "♢", "\\diamondsuit", !0);
f(v, b, j, "ℜ", "\\Re", !0);
f(v, b, j, "♡", "\\heartsuit", !0);
f(v, b, j, "ℑ", "\\Im", !0);
f(v, b, j, "♠", "\\spadesuit", !0);
f(v, b, j, "§", "\\S", !0);
f(Y, b, j, "§", "\\S");
f(v, b, j, "¶", "\\P", !0);
f(Y, b, j, "¶", "\\P");
f(v, b, j, "†", "\\dag");
f(Y, b, j, "†", "\\dag");
f(Y, b, j, "†", "\\textdagger");
f(v, b, j, "‡", "\\ddag");
f(Y, b, j, "‡", "\\ddag");
f(Y, b, j, "‡", "\\textdaggerdbl");
f(v, b, Jt, "⎱", "\\rmoustache", !0);
f(v, b, br, "⎰", "\\lmoustache", !0);
f(v, b, Jt, "⟯", "\\rgroup", !0);
f(v, b, br, "⟮", "\\lgroup", !0);
f(v, b, de, "∓", "\\mp", !0);
f(v, b, de, "⊖", "\\ominus", !0);
f(v, b, de, "⊎", "\\uplus", !0);
f(v, b, de, "⊓", "\\sqcap", !0);
f(v, b, de, "∗", "\\ast");
f(v, b, de, "⊔", "\\sqcup", !0);
f(v, b, de, "◯", "\\bigcirc", !0);
f(v, b, de, "∙", "\\bullet", !0);
f(v, b, de, "‡", "\\ddagger");
f(v, b, de, "≀", "\\wr", !0);
f(v, b, de, "⨿", "\\amalg");
f(v, b, de, "&", "\\And");
f(v, b, E, "⟵", "\\longleftarrow", !0);
f(v, b, E, "⇐", "\\Leftarrow", !0);
f(v, b, E, "⟸", "\\Longleftarrow", !0);
f(v, b, E, "⟶", "\\longrightarrow", !0);
f(v, b, E, "⇒", "\\Rightarrow", !0);
f(v, b, E, "⟹", "\\Longrightarrow", !0);
f(v, b, E, "↔", "\\leftrightarrow", !0);
f(v, b, E, "⟷", "\\longleftrightarrow", !0);
f(v, b, E, "⇔", "\\Leftrightarrow", !0);
f(v, b, E, "⟺", "\\Longleftrightarrow", !0);
f(v, b, E, "↦", "\\mapsto", !0);
f(v, b, E, "⟼", "\\longmapsto", !0);
f(v, b, E, "↗", "\\nearrow", !0);
f(v, b, E, "↩", "\\hookleftarrow", !0);
f(v, b, E, "↪", "\\hookrightarrow", !0);
f(v, b, E, "↘", "\\searrow", !0);
f(v, b, E, "↼", "\\leftharpoonup", !0);
f(v, b, E, "⇀", "\\rightharpoonup", !0);
f(v, b, E, "↙", "\\swarrow", !0);
f(v, b, E, "↽", "\\leftharpoondown", !0);
f(v, b, E, "⇁", "\\rightharpoondown", !0);
f(v, b, E, "↖", "\\nwarrow", !0);
f(v, b, E, "⇌", "\\rightleftharpoons", !0);
f(v, M, E, "≮", "\\nless", !0);
f(v, M, E, "", "\\@nleqslant");
f(v, M, E, "", "\\@nleqq");
f(v, M, E, "⪇", "\\lneq", !0);
f(v, M, E, "≨", "\\lneqq", !0);
f(v, M, E, "", "\\@lvertneqq");
f(v, M, E, "⋦", "\\lnsim", !0);
f(v, M, E, "⪉", "\\lnapprox", !0);
f(v, M, E, "⊀", "\\nprec", !0);
f(v, M, E, "⋠", "\\npreceq", !0);
f(v, M, E, "⋨", "\\precnsim", !0);
f(v, M, E, "⪹", "\\precnapprox", !0);
f(v, M, E, "≁", "\\nsim", !0);
f(v, M, E, "", "\\@nshortmid");
f(v, M, E, "∤", "\\nmid", !0);
f(v, M, E, "⊬", "\\nvdash", !0);
f(v, M, E, "⊭", "\\nvDash", !0);
f(v, M, E, "⋪", "\\ntriangleleft");
f(v, M, E, "⋬", "\\ntrianglelefteq", !0);
f(v, M, E, "⊊", "\\subsetneq", !0);
f(v, M, E, "", "\\@varsubsetneq");
f(v, M, E, "⫋", "\\subsetneqq", !0);
f(v, M, E, "", "\\@varsubsetneqq");
f(v, M, E, "≯", "\\ngtr", !0);
f(v, M, E, "", "\\@ngeqslant");
f(v, M, E, "", "\\@ngeqq");
f(v, M, E, "⪈", "\\gneq", !0);
f(v, M, E, "≩", "\\gneqq", !0);
f(v, M, E, "", "\\@gvertneqq");
f(v, M, E, "⋧", "\\gnsim", !0);
f(v, M, E, "⪊", "\\gnapprox", !0);
f(v, M, E, "⊁", "\\nsucc", !0);
f(v, M, E, "⋡", "\\nsucceq", !0);
f(v, M, E, "⋩", "\\succnsim", !0);
f(v, M, E, "⪺", "\\succnapprox", !0);
f(v, M, E, "≆", "\\ncong", !0);
f(v, M, E, "", "\\@nshortparallel");
f(v, M, E, "∦", "\\nparallel", !0);
f(v, M, E, "⊯", "\\nVDash", !0);
f(v, M, E, "⋫", "\\ntriangleright");
f(v, M, E, "⋭", "\\ntrianglerighteq", !0);
f(v, M, E, "", "\\@nsupseteqq");
f(v, M, E, "⊋", "\\supsetneq", !0);
f(v, M, E, "", "\\@varsupsetneq");
f(v, M, E, "⫌", "\\supsetneqq", !0);
f(v, M, E, "", "\\@varsupsetneqq");
f(v, M, E, "⊮", "\\nVdash", !0);
f(v, M, E, "⪵", "\\precneqq", !0);
f(v, M, E, "⪶", "\\succneqq", !0);
f(v, M, E, "", "\\@nsubseteqq");
f(v, M, de, "⊴", "\\unlhd");
f(v, M, de, "⊵", "\\unrhd");
f(v, M, E, "↚", "\\nleftarrow", !0);
f(v, M, E, "↛", "\\nrightarrow", !0);
f(v, M, E, "⇍", "\\nLeftarrow", !0);
f(v, M, E, "⇏", "\\nRightarrow", !0);
f(v, M, E, "↮", "\\nleftrightarrow", !0);
f(v, M, E, "⇎", "\\nLeftrightarrow", !0);
f(v, M, E, "△", "\\vartriangle");
f(v, M, j, "ℏ", "\\hslash");
f(v, M, j, "▽", "\\triangledown");
f(v, M, j, "◊", "\\lozenge");
f(v, M, j, "Ⓢ", "\\circledS");
f(v, M, j, "®", "\\circledR");
f(Y, M, j, "®", "\\circledR");
f(v, M, j, "∡", "\\measuredangle", !0);
f(v, M, j, "∄", "\\nexists");
f(v, M, j, "℧", "\\mho");
f(v, M, j, "Ⅎ", "\\Finv", !0);
f(v, M, j, "⅁", "\\Game", !0);
f(v, M, j, "‵", "\\backprime");
f(v, M, j, "▲", "\\blacktriangle");
f(v, M, j, "▼", "\\blacktriangledown");
f(v, M, j, "■", "\\blacksquare");
f(v, M, j, "⧫", "\\blacklozenge");
f(v, M, j, "★", "\\bigstar");
f(v, M, j, "∢", "\\sphericalangle", !0);
f(v, M, j, "∁", "\\complement", !0);
f(v, M, j, "ð", "\\eth", !0);
f(Y, b, j, "ð", "ð");
f(v, M, j, "╱", "\\diagup");
f(v, M, j, "╲", "\\diagdown");
f(v, M, j, "□", "\\square");
f(v, M, j, "□", "\\Box");
f(v, M, j, "◊", "\\Diamond");
f(v, M, j, "¥", "\\yen", !0);
f(Y, M, j, "¥", "\\yen", !0);
f(v, M, j, "✓", "\\checkmark", !0);
f(Y, M, j, "✓", "\\checkmark");
f(v, M, j, "ℶ", "\\beth", !0);
f(v, M, j, "ℸ", "\\daleth", !0);
f(v, M, j, "ℷ", "\\gimel", !0);
f(v, M, j, "ϝ", "\\digamma", !0);
f(v, M, j, "ϰ", "\\varkappa");
f(v, M, br, "┌", "\\@ulcorner", !0);
f(v, M, Jt, "┐", "\\@urcorner", !0);
f(v, M, br, "└", "\\@llcorner", !0);
f(v, M, Jt, "┘", "\\@lrcorner", !0);
f(v, M, E, "≦", "\\leqq", !0);
f(v, M, E, "⩽", "\\leqslant", !0);
f(v, M, E, "⪕", "\\eqslantless", !0);
f(v, M, E, "≲", "\\lesssim", !0);
f(v, M, E, "⪅", "\\lessapprox", !0);
f(v, M, E, "≊", "\\approxeq", !0);
f(v, M, de, "⋖", "\\lessdot");
f(v, M, E, "⋘", "\\lll", !0);
f(v, M, E, "≶", "\\lessgtr", !0);
f(v, M, E, "⋚", "\\lesseqgtr", !0);
f(v, M, E, "⪋", "\\lesseqqgtr", !0);
f(v, M, E, "≑", "\\doteqdot");
f(v, M, E, "≓", "\\risingdotseq", !0);
f(v, M, E, "≒", "\\fallingdotseq", !0);
f(v, M, E, "∽", "\\backsim", !0);
f(v, M, E, "⋍", "\\backsimeq", !0);
f(v, M, E, "⫅", "\\subseteqq", !0);
f(v, M, E, "⋐", "\\Subset", !0);
f(v, M, E, "⊏", "\\sqsubset", !0);
f(v, M, E, "≼", "\\preccurlyeq", !0);
f(v, M, E, "⋞", "\\curlyeqprec", !0);
f(v, M, E, "≾", "\\precsim", !0);
f(v, M, E, "⪷", "\\precapprox", !0);
f(v, M, E, "⊲", "\\vartriangleleft");
f(v, M, E, "⊴", "\\trianglelefteq");
f(v, M, E, "⊨", "\\vDash", !0);
f(v, M, E, "⊪", "\\Vvdash", !0);
f(v, M, E, "⌣", "\\smallsmile");
f(v, M, E, "⌢", "\\smallfrown");
f(v, M, E, "≏", "\\bumpeq", !0);
f(v, M, E, "≎", "\\Bumpeq", !0);
f(v, M, E, "≧", "\\geqq", !0);
f(v, M, E, "⩾", "\\geqslant", !0);
f(v, M, E, "⪖", "\\eqslantgtr", !0);
f(v, M, E, "≳", "\\gtrsim", !0);
f(v, M, E, "⪆", "\\gtrapprox", !0);
f(v, M, de, "⋗", "\\gtrdot");
f(v, M, E, "⋙", "\\ggg", !0);
f(v, M, E, "≷", "\\gtrless", !0);
f(v, M, E, "⋛", "\\gtreqless", !0);
f(v, M, E, "⪌", "\\gtreqqless", !0);
f(v, M, E, "≖", "\\eqcirc", !0);
f(v, M, E, "≗", "\\circeq", !0);
f(v, M, E, "≜", "\\triangleq", !0);
f(v, M, E, "∼", "\\thicksim");
f(v, M, E, "≈", "\\thickapprox");
f(v, M, E, "⫆", "\\supseteqq", !0);
f(v, M, E, "⋑", "\\Supset", !0);
f(v, M, E, "⊐", "\\sqsupset", !0);
f(v, M, E, "≽", "\\succcurlyeq", !0);
f(v, M, E, "⋟", "\\curlyeqsucc", !0);
f(v, M, E, "≿", "\\succsim", !0);
f(v, M, E, "⪸", "\\succapprox", !0);
f(v, M, E, "⊳", "\\vartriangleright");
f(v, M, E, "⊵", "\\trianglerighteq");
f(v, M, E, "⊩", "\\Vdash", !0);
f(v, M, E, "∣", "\\shortmid");
f(v, M, E, "∥", "\\shortparallel");
f(v, M, E, "≬", "\\between", !0);
f(v, M, E, "⋔", "\\pitchfork", !0);
f(v, M, E, "∝", "\\varpropto");
f(v, M, E, "◀", "\\blacktriangleleft");
f(v, M, E, "∴", "\\therefore", !0);
f(v, M, E, "∍", "\\backepsilon");
f(v, M, E, "▶", "\\blacktriangleright");
f(v, M, E, "∵", "\\because", !0);
f(v, M, E, "⋘", "\\llless");
f(v, M, E, "⋙", "\\gggtr");
f(v, M, de, "⊲", "\\lhd");
f(v, M, de, "⊳", "\\rhd");
f(v, M, E, "≂", "\\eqsim", !0);
f(v, b, E, "⋈", "\\Join");
f(v, M, E, "≑", "\\Doteq", !0);
f(v, M, de, "∔", "\\dotplus", !0);
f(v, M, de, "∖", "\\smallsetminus");
f(v, M, de, "⋒", "\\Cap", !0);
f(v, M, de, "⋓", "\\Cup", !0);
f(v, M, de, "⩞", "\\doublebarwedge", !0);
f(v, M, de, "⊟", "\\boxminus", !0);
f(v, M, de, "⊞", "\\boxplus", !0);
f(v, M, de, "⋇", "\\divideontimes", !0);
f(v, M, de, "⋉", "\\ltimes", !0);
f(v, M, de, "⋊", "\\rtimes", !0);
f(v, M, de, "⋋", "\\leftthreetimes", !0);
f(v, M, de, "⋌", "\\rightthreetimes", !0);
f(v, M, de, "⋏", "\\curlywedge", !0);
f(v, M, de, "⋎", "\\curlyvee", !0);
f(v, M, de, "⊝", "\\circleddash", !0);
f(v, M, de, "⊛", "\\circledast", !0);
f(v, M, de, "⋅", "\\centerdot");
f(v, M, de, "⊺", "\\intercal", !0);
f(v, M, de, "⋒", "\\doublecap");
f(v, M, de, "⋓", "\\doublecup");
f(v, M, de, "⊠", "\\boxtimes", !0);
f(v, M, E, "⇢", "\\dashrightarrow", !0);
f(v, M, E, "⇠", "\\dashleftarrow", !0);
f(v, M, E, "⇇", "\\leftleftarrows", !0);
f(v, M, E, "⇆", "\\leftrightarrows", !0);
f(v, M, E, "⇚", "\\Lleftarrow", !0);
f(v, M, E, "↞", "\\twoheadleftarrow", !0);
f(v, M, E, "↢", "\\leftarrowtail", !0);
f(v, M, E, "↫", "\\looparrowleft", !0);
f(v, M, E, "⇋", "\\leftrightharpoons", !0);
f(v, M, E, "↶", "\\curvearrowleft", !0);
f(v, M, E, "↺", "\\circlearrowleft", !0);
f(v, M, E, "↰", "\\Lsh", !0);
f(v, M, E, "⇈", "\\upuparrows", !0);
f(v, M, E, "↿", "\\upharpoonleft", !0);
f(v, M, E, "⇃", "\\downharpoonleft", !0);
f(v, b, E, "⊶", "\\origof", !0);
f(v, b, E, "⊷", "\\imageof", !0);
f(v, M, E, "⊸", "\\multimap", !0);
f(v, M, E, "↭", "\\leftrightsquigarrow", !0);
f(v, M, E, "⇉", "\\rightrightarrows", !0);
f(v, M, E, "⇄", "\\rightleftarrows", !0);
f(v, M, E, "↠", "\\twoheadrightarrow", !0);
f(v, M, E, "↣", "\\rightarrowtail", !0);
f(v, M, E, "↬", "\\looparrowright", !0);
f(v, M, E, "↷", "\\curvearrowright", !0);
f(v, M, E, "↻", "\\circlearrowright", !0);
f(v, M, E, "↱", "\\Rsh", !0);
f(v, M, E, "⇊", "\\downdownarrows", !0);
f(v, M, E, "↾", "\\upharpoonright", !0);
f(v, M, E, "⇂", "\\downharpoonright", !0);
f(v, M, E, "⇝", "\\rightsquigarrow", !0);
f(v, M, E, "⇝", "\\leadsto");
f(v, M, E, "⇛", "\\Rrightarrow", !0);
f(v, M, E, "↾", "\\restriction");
f(v, b, j, "‘", "`");
f(v, b, j, "$", "\\$");
f(Y, b, j, "$", "\\$");
f(Y, b, j, "$", "\\textdollar");
f(v, b, j, "%", "\\%");
f(Y, b, j, "%", "\\%");
f(v, b, j, "_", "\\_");
f(Y, b, j, "_", "\\_");
f(Y, b, j, "_", "\\textunderscore");
f(v, b, j, "∠", "\\angle", !0);
f(v, b, j, "∞", "\\infty", !0);
f(v, b, j, "′", "\\prime");
f(v, b, j, "△", "\\triangle");
f(v, b, j, "Γ", "\\Gamma", !0);
f(v, b, j, "Δ", "\\Delta", !0);
f(v, b, j, "Θ", "\\Theta", !0);
f(v, b, j, "Λ", "\\Lambda", !0);
f(v, b, j, "Ξ", "\\Xi", !0);
f(v, b, j, "Π", "\\Pi", !0);
f(v, b, j, "Σ", "\\Sigma", !0);
f(v, b, j, "Υ", "\\Upsilon", !0);
f(v, b, j, "Φ", "\\Phi", !0);
f(v, b, j, "Ψ", "\\Psi", !0);
f(v, b, j, "Ω", "\\Omega", !0);
f(v, b, j, "A", "Α");
f(v, b, j, "B", "Β");
f(v, b, j, "E", "Ε");
f(v, b, j, "Z", "Ζ");
f(v, b, j, "H", "Η");
f(v, b, j, "I", "Ι");
f(v, b, j, "K", "Κ");
f(v, b, j, "M", "Μ");
f(v, b, j, "N", "Ν");
f(v, b, j, "O", "Ο");
f(v, b, j, "P", "Ρ");
f(v, b, j, "T", "Τ");
f(v, b, j, "X", "Χ");
f(v, b, j, "¬", "\\neg", !0);
f(v, b, j, "¬", "\\lnot");
f(v, b, j, "⊤", "\\top");
f(v, b, j, "⊥", "\\bot");
f(v, b, j, "∅", "\\emptyset");
f(v, M, j, "∅", "\\varnothing");
f(v, b, ke, "α", "\\alpha", !0);
f(v, b, ke, "β", "\\beta", !0);
f(v, b, ke, "γ", "\\gamma", !0);
f(v, b, ke, "δ", "\\delta", !0);
f(v, b, ke, "ϵ", "\\epsilon", !0);
f(v, b, ke, "ζ", "\\zeta", !0);
f(v, b, ke, "η", "\\eta", !0);
f(v, b, ke, "θ", "\\theta", !0);
f(v, b, ke, "ι", "\\iota", !0);
f(v, b, ke, "κ", "\\kappa", !0);
f(v, b, ke, "λ", "\\lambda", !0);
f(v, b, ke, "μ", "\\mu", !0);
f(v, b, ke, "ν", "\\nu", !0);
f(v, b, ke, "ξ", "\\xi", !0);
f(v, b, ke, "ο", "\\omicron", !0);
f(v, b, ke, "π", "\\pi", !0);
f(v, b, ke, "ρ", "\\rho", !0);
f(v, b, ke, "σ", "\\sigma", !0);
f(v, b, ke, "τ", "\\tau", !0);
f(v, b, ke, "υ", "\\upsilon", !0);
f(v, b, ke, "ϕ", "\\phi", !0);
f(v, b, ke, "χ", "\\chi", !0);
f(v, b, ke, "ψ", "\\psi", !0);
f(v, b, ke, "ω", "\\omega", !0);
f(v, b, ke, "ε", "\\varepsilon", !0);
f(v, b, ke, "ϑ", "\\vartheta", !0);
f(v, b, ke, "ϖ", "\\varpi", !0);
f(v, b, ke, "ϱ", "\\varrho", !0);
f(v, b, ke, "ς", "\\varsigma", !0);
f(v, b, ke, "φ", "\\varphi", !0);
f(v, b, de, "∗", "*", !0);
f(v, b, de, "+", "+");
f(v, b, de, "−", "-", !0);
f(v, b, de, "⋅", "\\cdot", !0);
f(v, b, de, "∘", "\\circ", !0);
f(v, b, de, "÷", "\\div", !0);
f(v, b, de, "±", "\\pm", !0);
f(v, b, de, "×", "\\times", !0);
f(v, b, de, "∩", "\\cap", !0);
f(v, b, de, "∪", "\\cup", !0);
f(v, b, de, "∖", "\\setminus", !0);
f(v, b, de, "∧", "\\land");
f(v, b, de, "∨", "\\lor");
f(v, b, de, "∧", "\\wedge", !0);
f(v, b, de, "∨", "\\vee", !0);
f(v, b, j, "√", "\\surd");
f(v, b, br, "⟨", "\\langle", !0);
f(v, b, br, "∣", "\\lvert");
f(v, b, br, "∥", "\\lVert");
f(v, b, Jt, "?", "?");
f(v, b, Jt, "!", "!");
f(v, b, Jt, "⟩", "\\rangle", !0);
f(v, b, Jt, "∣", "\\rvert");
f(v, b, Jt, "∥", "\\rVert");
f(v, b, E, "=", "=");
f(v, b, E, ":", ":");
f(v, b, E, "≈", "\\approx", !0);
f(v, b, E, "≅", "\\cong", !0);
f(v, b, E, "≥", "\\ge");
f(v, b, E, "≥", "\\geq", !0);
f(v, b, E, "←", "\\gets");
f(v, b, E, ">", "\\gt", !0);
f(v, b, E, "∈", "\\in", !0);
f(v, b, E, "", "\\@not");
f(v, b, E, "⊂", "\\subset", !0);
f(v, b, E, "⊃", "\\supset", !0);
f(v, b, E, "⊆", "\\subseteq", !0);
f(v, b, E, "⊇", "\\supseteq", !0);
f(v, M, E, "⊈", "\\nsubseteq", !0);
f(v, M, E, "⊉", "\\nsupseteq", !0);
f(v, b, E, "⊨", "\\models");
f(v, b, E, "←", "\\leftarrow", !0);
f(v, b, E, "≤", "\\le");
f(v, b, E, "≤", "\\leq", !0);
f(v, b, E, "<", "\\lt", !0);
f(v, b, E, "→", "\\rightarrow", !0);
f(v, b, E, "→", "\\to");
f(v, M, E, "≱", "\\ngeq", !0);
f(v, M, E, "≰", "\\nleq", !0);
f(v, b, Ln, " ", "\\ ");
f(v, b, Ln, " ", "\\space");
f(v, b, Ln, " ", "\\nobreakspace");
f(Y, b, Ln, " ", "\\ ");
f(Y, b, Ln, " ", " ");
f(Y, b, Ln, " ", "\\space");
f(Y, b, Ln, " ", "\\nobreakspace");
f(v, b, Ln, "", "\\nobreak");
f(v, b, Ln, "", "\\allowbreak");
f(v, b, ao, ",", ",");
f(v, b, ao, ";", ";");
f(v, M, de, "⊼", "\\barwedge", !0);
f(v, M, de, "⊻", "\\veebar", !0);
f(v, b, de, "⊙", "\\odot", !0);
f(v, b, de, "⊕", "\\oplus", !0);
f(v, b, de, "⊗", "\\otimes", !0);
f(v, b, j, "∂", "\\partial", !0);
f(v, b, de, "⊘", "\\oslash", !0);
f(v, M, de, "⊚", "\\circledcirc", !0);
f(v, M, de, "⊡", "\\boxdot", !0);
f(v, b, de, "△", "\\bigtriangleup");
f(v, b, de, "▽", "\\bigtriangledown");
f(v, b, de, "†", "\\dagger");
f(v, b, de, "⋄", "\\diamond");
f(v, b, de, "⋆", "\\star");
f(v, b, de, "◃", "\\triangleleft");
f(v, b, de, "▹", "\\triangleright");
f(v, b, br, "{", "\\{");
f(Y, b, j, "{", "\\{");
f(Y, b, j, "{", "\\textbraceleft");
f(v, b, Jt, "}", "\\}");
f(Y, b, j, "}", "\\}");
f(Y, b, j, "}", "\\textbraceright");
f(v, b, br, "{", "\\lbrace");
f(v, b, Jt, "}", "\\rbrace");
f(v, b, br, "[", "\\lbrack", !0);
f(Y, b, j, "[", "\\lbrack", !0);
f(v, b, Jt, "]", "\\rbrack", !0);
f(Y, b, j, "]", "\\rbrack", !0);
f(v, b, br, "(", "\\lparen", !0);
f(v, b, Jt, ")", "\\rparen", !0);
f(Y, b, j, "<", "\\textless", !0);
f(Y, b, j, ">", "\\textgreater", !0);
f(v, b, br, "⌊", "\\lfloor", !0);
f(v, b, Jt, "⌋", "\\rfloor", !0);
f(v, b, br, "⌈", "\\lceil", !0);
f(v, b, Jt, "⌉", "\\rceil", !0);
f(v, b, j, "\\", "\\backslash");
f(v, b, j, "∣", "|");
f(v, b, j, "∣", "\\vert");
f(Y, b, j, "|", "\\textbar", !0);
f(v, b, j, "∥", "\\|");
f(v, b, j, "∥", "\\Vert");
f(Y, b, j, "∥", "\\textbardbl");
f(Y, b, j, "~", "\\textasciitilde");
f(Y, b, j, "\\", "\\textbackslash");
f(Y, b, j, "^", "\\textasciicircum");
f(v, b, E, "↑", "\\uparrow", !0);
f(v, b, E, "⇑", "\\Uparrow", !0);
f(v, b, E, "↓", "\\downarrow", !0);
f(v, b, E, "⇓", "\\Downarrow", !0);
f(v, b, E, "↕", "\\updownarrow", !0);
f(v, b, E, "⇕", "\\Updownarrow", !0);
f(v, b, kt, "∐", "\\coprod");
f(v, b, kt, "⋁", "\\bigvee");
f(v, b, kt, "⋀", "\\bigwedge");
f(v, b, kt, "⨄", "\\biguplus");
f(v, b, kt, "⋂", "\\bigcap");
f(v, b, kt, "⋃", "\\bigcup");
f(v, b, kt, "∫", "\\int");
f(v, b, kt, "∫", "\\intop");
f(v, b, kt, "∬", "\\iint");
f(v, b, kt, "∭", "\\iiint");
f(v, b, kt, "∏", "\\prod");
f(v, b, kt, "∑", "\\sum");
f(v, b, kt, "⨂", "\\bigotimes");
f(v, b, kt, "⨁", "\\bigoplus");
f(v, b, kt, "⨀", "\\bigodot");
f(v, b, kt, "∮", "\\oint");
f(v, b, kt, "∯", "\\oiint");
f(v, b, kt, "∰", "\\oiiint");
f(v, b, kt, "⨆", "\\bigsqcup");
f(v, b, kt, "∫", "\\smallint");
f(Y, b, _s, "…", "\\textellipsis");
f(v, b, _s, "…", "\\mathellipsis");
f(Y, b, _s, "…", "\\ldots", !0);
f(v, b, _s, "…", "\\ldots", !0);
f(v, b, _s, "⋯", "\\@cdots", !0);
f(v, b, _s, "⋱", "\\ddots", !0);
f(v, b, j, "⋮", "\\varvdots");
f(Y, b, j, "⋮", "\\varvdots");
f(v, b, ct, "ˊ", "\\acute");
f(v, b, ct, "ˋ", "\\grave");
f(v, b, ct, "¨", "\\ddot");
f(v, b, ct, "~", "\\tilde");
f(v, b, ct, "ˉ", "\\bar");
f(v, b, ct, "˘", "\\breve");
f(v, b, ct, "ˇ", "\\check");
f(v, b, ct, "^", "\\hat");
f(v, b, ct, "⃗", "\\vec");
f(v, b, ct, "˙", "\\dot");
f(v, b, ct, "˚", "\\mathring");
f(v, b, ke, "", "\\@imath");
f(v, b, ke, "", "\\@jmath");
f(v, b, j, "ı", "ı");
f(v, b, j, "ȷ", "ȷ");
f(Y, b, j, "ı", "\\i", !0);
f(Y, b, j, "ȷ", "\\j", !0);
f(Y, b, j, "ß", "\\ss", !0);
f(Y, b, j, "æ", "\\ae", !0);
f(Y, b, j, "œ", "\\oe", !0);
f(Y, b, j, "ø", "\\o", !0);
f(Y, b, j, "Æ", "\\AE", !0);
f(Y, b, j, "Œ", "\\OE", !0);
f(Y, b, j, "Ø", "\\O", !0);
f(Y, b, ct, "ˊ", "\\'");
f(Y, b, ct, "ˋ", "\\`");
f(Y, b, ct, "ˆ", "\\^");
f(Y, b, ct, "˜", "\\~");
f(Y, b, ct, "ˉ", "\\=");
f(Y, b, ct, "˘", "\\u");
f(Y, b, ct, "˙", "\\.");
f(Y, b, ct, "¸", "\\c");
f(Y, b, ct, "˚", "\\r");
f(Y, b, ct, "ˇ", "\\v");
f(Y, b, ct, "¨", '\\"');
f(Y, b, ct, "˝", "\\H");
f(Y, b, ct, "◯", "\\textcircled");
var i3 = {
  "--": !0,
  "---": !0,
  "``": !0,
  "''": !0
};
f(Y, b, j, "–", "--", !0);
f(Y, b, j, "–", "\\textendash");
f(Y, b, j, "—", "---", !0);
f(Y, b, j, "—", "\\textemdash");
f(Y, b, j, "‘", "`", !0);
f(Y, b, j, "‘", "\\textquoteleft");
f(Y, b, j, "’", "'", !0);
f(Y, b, j, "’", "\\textquoteright");
f(Y, b, j, "“", "``", !0);
f(Y, b, j, "“", "\\textquotedblleft");
f(Y, b, j, "”", "''", !0);
f(Y, b, j, "”", "\\textquotedblright");
f(v, b, j, "°", "\\degree", !0);
f(Y, b, j, "°", "\\degree");
f(Y, b, j, "°", "\\textdegree", !0);
f(v, b, j, "£", "\\pounds");
f(v, b, j, "£", "\\mathsterling", !0);
f(Y, b, j, "£", "\\pounds");
f(Y, b, j, "£", "\\textsterling", !0);
f(v, M, j, "✠", "\\maltese");
f(Y, M, j, "✠", "\\maltese");
var Hm = '0123456789/@."';
for (var Pc = 0; Pc < Hm.length; Pc++) {
  var $m = Hm.charAt(Pc);
  f(v, b, j, $m, $m);
}
var _m = '0123456789!@*()-=+";:?/.,';
for (var Nc = 0; Nc < _m.length; Nc++) {
  var Um = _m.charAt(Nc);
  f(Y, b, j, Um, Um);
}
var J0 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
for (var jc = 0; jc < J0.length; jc++) {
  var k0 = J0.charAt(jc);
  f(v, b, ke, k0, k0), f(Y, b, j, k0, k0);
}
f(v, M, j, "C", "ℂ");
f(Y, M, j, "C", "ℂ");
f(v, M, j, "H", "ℍ");
f(Y, M, j, "H", "ℍ");
f(v, M, j, "N", "ℕ");
f(Y, M, j, "N", "ℕ");
f(v, M, j, "P", "ℙ");
f(Y, M, j, "P", "ℙ");
f(v, M, j, "Q", "ℚ");
f(Y, M, j, "Q", "ℚ");
f(v, M, j, "R", "ℝ");
f(Y, M, j, "R", "ℝ");
f(v, M, j, "Z", "ℤ");
f(Y, M, j, "Z", "ℤ");
f(v, b, ke, "h", "ℎ");
f(Y, b, ke, "h", "ℎ");
var Ce;
for (var Kt = 0; Kt < J0.length; Kt++) {
  var gt = J0.charAt(Kt);
  Ce = String.fromCharCode(55349, 56320 + Kt), f(v, b, ke, gt, Ce), f(Y, b, j, gt, Ce), Ce = String.fromCharCode(55349, 56372 + Kt), f(v, b, ke, gt, Ce), f(Y, b, j, gt, Ce), Ce = String.fromCharCode(55349, 56424 + Kt), f(v, b, ke, gt, Ce), f(Y, b, j, gt, Ce), Ce = String.fromCharCode(55349, 56580 + Kt), f(v, b, ke, gt, Ce), f(Y, b, j, gt, Ce), Ce = String.fromCharCode(55349, 56684 + Kt), f(v, b, ke, gt, Ce), f(Y, b, j, gt, Ce), Ce = String.fromCharCode(55349, 56736 + Kt), f(v, b, ke, gt, Ce), f(Y, b, j, gt, Ce), Ce = String.fromCharCode(55349, 56788 + Kt), f(v, b, ke, gt, Ce), f(Y, b, j, gt, Ce), Ce = String.fromCharCode(55349, 56840 + Kt), f(v, b, ke, gt, Ce), f(Y, b, j, gt, Ce), Ce = String.fromCharCode(55349, 56944 + Kt), f(v, b, ke, gt, Ce), f(Y, b, j, gt, Ce), Kt < 26 && (Ce = String.fromCharCode(55349, 56632 + Kt), f(v, b, ke, gt, Ce), f(Y, b, j, gt, Ce), Ce = String.fromCharCode(55349, 56476 + Kt), f(v, b, ke, gt, Ce), f(Y, b, j, gt, Ce));
}
Ce = "𝕜";
f(v, b, ke, "k", Ce);
f(Y, b, j, "k", Ce);
for (var $i = 0; $i < 10; $i++) {
  var ui = $i.toString();
  Ce = String.fromCharCode(55349, 57294 + $i), f(v, b, ke, ui, Ce), f(Y, b, j, ui, Ce), Ce = String.fromCharCode(55349, 57314 + $i), f(v, b, ke, ui, Ce), f(Y, b, j, ui, Ce), Ce = String.fromCharCode(55349, 57324 + $i), f(v, b, ke, ui, Ce), f(Y, b, j, ui, Ce), Ce = String.fromCharCode(55349, 57334 + $i), f(v, b, ke, ui, Ce), f(Y, b, j, ui, Ce);
}
var kd = "ÐÞþ";
for (var Rc = 0; Rc < kd.length; Rc++) {
  var S0 = kd.charAt(Rc);
  f(v, b, ke, S0, S0), f(Y, b, j, S0, S0);
}
var Sd = {
  mathClass: "mathbf",
  textClass: "textbf",
  font: "Main-Bold"
}, Wm = {
  mathClass: "mathnormal",
  textClass: "textit",
  font: "Math-Italic"
}, Gm = {
  mathClass: "boldsymbol",
  textClass: "boldsymbol",
  font: "Main-BoldItalic"
}, Xx = {
  mathClass: "mathscr",
  textClass: "textscr",
  font: "Script-Regular"
}, Wi = {
  mathClass: "",
  textClass: "",
  font: ""
}, Ym = {
  mathClass: "mathfrak",
  textClass: "textfrak",
  font: "Fraktur-Regular"
}, Km = {
  mathClass: "mathbb",
  textClass: "textbb",
  font: "AMS-Regular"
}, Xm = {
  mathClass: "mathboldfrak",
  textClass: "textboldfrak",
  font: "Fraktur-Regular"
}, Cd = {
  mathClass: "mathsf",
  textClass: "textsf",
  font: "SansSerif-Regular"
}, zd = {
  mathClass: "mathboldsf",
  textClass: "textboldsf",
  font: "SansSerif-Bold"
}, Qm = {
  mathClass: "mathitsf",
  textClass: "textitsf",
  font: "SansSerif-Italic"
}, Td = {
  mathClass: "mathtt",
  textClass: "texttt",
  font: "Typewriter-Regular"
}, Zm = [
  Sd,
  Sd,
  // A-Z, a-z
  Wm,
  Wm,
  // A-Z, a-z
  Gm,
  Gm,
  // A-Z, a-z
  // Map fancy A-Z letters to script, not calligraphic.
  // This aligns with unicode-math and math fonts (except Cambria Math).
  Xx,
  Wi,
  // A-Z script, a-z — no font
  Wi,
  Wi,
  // A-Z bold script, a-z bold script — no font
  Ym,
  Ym,
  // A-Z, a-z
  Km,
  Km,
  // A-Z double-struck, k double-struck
  // Note that we are using a bold font, but font metrics for regular Fraktur.
  Xm,
  Xm,
  // A-Z, a-z
  Cd,
  Cd,
  // A-Z, a-z
  zd,
  zd,
  // A-Z, a-z
  Qm,
  Qm,
  // A-Z, a-z
  Wi,
  Wi,
  // A-Z bold italic sans, a-z bold italic sans - no font
  Td,
  Td
  // A-Z, a-z
], Qx = [
  Sd,
  // 0-9
  Wi,
  // 0-9 double-struck. No KaTeX font.
  Cd,
  // 0-9
  zd,
  // 0-9
  Td
  // 0-9
], Zx = (t) => {
  var e = t.charCodeAt(0), n = t.charCodeAt(1), s = (e - 55296) * 1024 + (n - 56320) + 65536;
  if (119808 <= s && s < 120484) {
    var o = Math.floor((s - 119808) / 26);
    return Zm[o];
  } else if (120782 <= s && s <= 120831) {
    var l = Math.floor((s - 120782) / 10);
    return Qx[l];
  } else {
    if (s === 120485 || s === 120486)
      return Zm[0];
    if (120486 < s && s < 120782)
      return Wi;
    throw new re("Unsupported character: " + t);
  }
};
function dr(t) {
  var e = t.strict, n = t.errorCode, s = t.errorMsg, o = t.token, l = t.report, c = e;
  if (typeof e == "function")
    if (l)
      c = e(n, s, o);
    else
      try {
        c = e(n, s, o);
      } catch {
        c = "error";
      }
  switch (c) {
    case !0:
    case "error":
      if (l)
        throw new re("LaTeX-incompatible input and strict mode is set to 'error': " + (s + " [" + n + "]"), o);
      return !0;
    case !1:
    case "ignore":
      if (!l)
        return !1;
      break;
    case "warn":
    default:
      if (typeof console < "u" && console.warn("LaTeX-incompatible input and strict mode is set to 'warn': " + (s + " [" + n + "]")), !l)
        return !1;
      break;
  }
}
var dl = function(e, n, s) {
  if (ut[s][e]) {
    var o = ut[s][e].replace;
    o && (e = o);
  }
  return {
    value: e,
    metrics: b1(e, n, s)
  };
}, Xt = function(e, n, s, o, l) {
  var c = dl(e, n, s), d = c.metrics;
  e = c.value;
  var p;
  if (d) {
    var g = d.italic;
    (s === "text" || o && o.font === "mathit") && (g = 0), p = new wr(e, d.height, d.depth, g, d.skew, d.width, l);
  } else
    dr({
      strict: o.strict,
      errorCode: "symbolNotInFont",
      errorMsg: "No character metrics for '" + e + "' in style '" + n + "' and mode '" + s + "'",
      report: !0
    }), p = new wr(e, 0, 0, 0, 0, 0, l);
  p.maxFontSize = o.sizeMultiplier, o.style.isTight() && p.classes.push("mtight");
  var y = o.getColor();
  return y && (p.style.color = y), p;
}, k1 = function(e, n, s, o) {
  return o === void 0 && (o = []), s.font === "boldsymbol" && dl(e, "Main-Bold", n).metrics ? Xt(e, "Main-Bold", n, s, o.concat(["mathbf"])) : e === "\\" || ut[n][e].font === "main" ? Xt(e, "Main-Regular", n, s, o) : Xt(e, "AMS-Regular", n, s, o.concat(["amsrm"]));
}, Jx = function(e, n, s) {
  return s !== "textord" && dl(e, "Math-BoldItalic", n).metrics ? {
    fontName: "Math-BoldItalic",
    fontClass: "boldsymbol"
  } : {
    fontName: "Main-Bold",
    fontClass: "mathbf"
  };
}, hl = function(e, n) {
  var s = e.type === "mathord" ? "mathord" : "textord", o = e.mode, l = e.text, c = ["mord"], d = n.font, p = n.fontFamily, g = n.fontWeight, y = n.fontShape, w = o === "math" || o === "text" && !!d, S = w ? d : p, z = "", A = "";
  if (l.charCodeAt(0) === 55349) {
    var P = Zx(l);
    z = P.font, A = P[o + "Class"];
  }
  if (z)
    return Xt(l, z, o, n, c.concat(A));
  if (S) {
    var D, q;
    if (S === "boldsymbol") {
      var H = Jx(l, o, s);
      D = H.fontName, q = [H.fontClass];
    } else w ? (D = Md[d].fontName, q = [d]) : (D = C0(p, g, y), q = [p, g, y]);
    if (dl(l, D, o).metrics)
      return Xt(l, D, o, n, c.concat(q));
    if (Object.prototype.hasOwnProperty.call(i3, l) && D.slice(0, 10) === "Typewriter") {
      for (var U = [], _ = 0; _ < l.length; _++)
        U.push(Xt(l[_], D, o, n, c.concat(q)));
      return In(U);
    }
  }
  if (s === "mathord")
    return Xt(l, "Math-Italic", o, n, c.concat(["mathnormal"]));
  if (s === "textord") {
    var Z = ut[o][l] && ut[o][l].font;
    if (Z === "ams") {
      var ee = C0("amsrm", g, y);
      return Xt(l, ee, o, n, c.concat("amsrm", g, y));
    } else if (Z === "main" || !Z) {
      var L = C0("textrm", g, y);
      return Xt(l, L, o, n, c.concat(g, y));
    } else {
      var O = C0(Z, g, y);
      return Xt(l, O, o, n, c.concat(O, g, y));
    }
  } else
    throw new Error("unexpected type: " + s + " in makeOrd");
}, ew = (t, e) => {
  if (pi(t.classes) !== pi(e.classes) || t.skew !== e.skew || t.maxFontSize !== e.maxFontSize || t.italic !== 0 && t.hasClass("mathnormal"))
    return !1;
  if (t.classes.length === 1) {
    var n = t.classes[0];
    if (n === "mbin" || n === "mord")
      return !1;
  }
  for (var s of Object.keys(t.style))
    if (t.style[s] !== e.style[s])
      return !1;
  for (var o of Object.keys(e.style))
    if (t.style[o] !== e.style[o])
      return !1;
  return !0;
}, s3 = (t) => {
  for (var e = 0; e < t.length - 1; e++) {
    var n = t[e], s = t[e + 1];
    n instanceof wr && s instanceof wr && ew(n, s) && (n.text += s.text, n.height = Math.max(n.height, s.height), n.depth = Math.max(n.depth, s.depth), n.italic = s.italic, t.splice(e + 1, 1), e--);
  }
  return t;
}, S1 = function(e) {
  for (var n = 0, s = 0, o = 0, l = 0; l < e.children.length; l++) {
    var c = e.children[l];
    c.height > n && (n = c.height), c.depth > s && (s = c.depth), c.maxFontSize > o && (o = c.maxFontSize);
  }
  e.height = n, e.depth = s, e.maxFontSize = o;
}, Q = function(e, n, s, o) {
  var l = new $s(e, n, s, o);
  return S1(l), l;
}, gi = (t, e, n, s) => new $s(t, e, n, s), Os = function(e, n, s) {
  var o = Q([e], [], n);
  return o.height = Math.max(s || n.fontMetrics().defaultRuleThickness, n.minRuleThickness), o.style.borderBottomWidth = ae(o.height), o.maxFontSize = 1, o;
}, tw = function(e, n, s, o) {
  var l = new cl(e, n, s, o);
  return S1(l), l;
}, In = function(e) {
  var n = new Hs(e);
  return S1(n), n;
}, Fs = function(e, n) {
  return e instanceof Hs ? Q([], [e], n) : e;
}, rw = function(e) {
  if (e.positionType === "individualShift") {
    for (var n = e.children, s = [n[0]], o = -n[0].shift - n[0].elem.depth, l = o, c = 1; c < n.length; c++) {
      var d = -n[c].shift - l - n[c].elem.depth, p = d - (n[c - 1].elem.height + n[c - 1].elem.depth);
      l = l + d, s.push({
        type: "kern",
        size: p
      }), s.push(n[c]);
    }
    return {
      children: s,
      depth: o
    };
  }
  var g;
  if (e.positionType === "top") {
    for (var y = e.positionData, w = 0; w < e.children.length; w++) {
      var S = e.children[w];
      y -= S.type === "kern" ? S.size : S.elem.height + S.elem.depth;
    }
    g = y;
  } else if (e.positionType === "bottom")
    g = -e.positionData;
  else {
    var z = e.children[0];
    if (z.type !== "elem")
      throw new Error('First child must have type "elem".');
    if (e.positionType === "shift")
      g = -z.elem.depth - e.positionData;
    else if (e.positionType === "firstBaseline")
      g = -z.elem.depth;
    else
      throw new Error("Invalid positionType " + e.positionType + ".");
  }
  return {
    children: e.children,
    depth: g
  };
}, Ge = function(e, n) {
  for (var s = rw(e), o = s.children, l = s.depth, c = 0, d = 0; d < o.length; d++) {
    var p = o[d];
    if (p.type === "elem") {
      var g = p.elem;
      c = Math.max(c, g.maxFontSize, g.height);
    }
  }
  c += 2;
  var y = Q(["pstrut"], []);
  y.style.height = ae(c);
  for (var w = [], S = l, z = l, A = l, P = 0; P < o.length; P++) {
    var D = o[P];
    if (D.type === "kern")
      A += D.size;
    else {
      var q = D.elem, H = D.wrapperClasses || [], U = D.wrapperStyle || {}, _ = Q(H, [y, q], void 0, U);
      _.style.top = ae(-c - A - q.depth), D.marginLeft && (_.style.marginLeft = D.marginLeft), D.marginRight && (_.style.marginRight = D.marginRight), w.push(_), A += q.height + q.depth;
    }
    S = Math.min(S, A), z = Math.max(z, A);
  }
  var Z = Q(["vlist"], w);
  Z.style.height = ae(z);
  var ee;
  if (S < 0) {
    var L = Q([], []), O = Q(["vlist"], [L]);
    O.style.height = ae(-S);
    var se = Q(["vlist-s"], [new wr("​")]);
    ee = [Q(["vlist-r"], [Z, se]), Q(["vlist-r"], [O])];
  } else
    ee = [Q(["vlist-r"], [Z])];
  var le = Q(["vlist-t"], ee);
  return ee.length === 2 && le.classes.push("vlist-t2"), le.height = z, le.depth = -S, le;
}, a3 = (t, e) => {
  var n = Q(["mspace"], [], e), s = pt(t, e);
  return n.style.marginRight = ae(s), n;
}, C0 = (t, e, n) => {
  var s, o;
  switch (t) {
    case "amsrm":
      s = "AMS";
      break;
    case "textrm":
      s = "Main";
      break;
    case "textsf":
      s = "SansSerif";
      break;
    case "texttt":
      s = "Typewriter";
      break;
    default:
      s = t;
  }
  return e === "textbf" && n === "textit" ? o = "BoldItalic" : e === "textbf" ? o = "Bold" : n === "textit" ? o = "Italic" : o = "Regular", s + "-" + o;
}, Md = {
  // styles
  mathbf: {
    variant: "bold",
    fontName: "Main-Bold"
  },
  mathrm: {
    variant: "normal",
    fontName: "Main-Regular"
  },
  textit: {
    variant: "italic",
    fontName: "Main-Italic"
  },
  mathit: {
    variant: "italic",
    fontName: "Main-Italic"
  },
  mathnormal: {
    variant: "italic",
    fontName: "Math-Italic"
  },
  mathsfit: {
    variant: "sans-serif-italic",
    fontName: "SansSerif-Italic"
  },
  // "boldsymbol" is missing because they require the use of multiple fonts:
  // Math-BoldItalic and Main-Bold.  This is handled by a special case in
  // makeOrd which ends up calling boldsymbol.
  // families
  mathbb: {
    variant: "double-struck",
    fontName: "AMS-Regular"
  },
  mathcal: {
    variant: "script",
    fontName: "Caligraphic-Regular"
  },
  mathfrak: {
    variant: "fraktur",
    fontName: "Fraktur-Regular"
  },
  mathscr: {
    variant: "script",
    fontName: "Script-Regular"
  },
  mathsf: {
    variant: "sans-serif",
    fontName: "SansSerif-Regular"
  },
  mathtt: {
    variant: "monospace",
    fontName: "Typewriter-Regular"
  }
}, o3 = {
  //   path, width, height
  vec: ["vec", 0.471, 0.714],
  // values from the font glyph
  oiintSize1: ["oiintSize1", 0.957, 0.499],
  // oval to overlay the integrand
  oiintSize2: ["oiintSize2", 1.472, 0.659],
  oiiintSize1: ["oiiintSize1", 1.304, 0.499],
  oiiintSize2: ["oiiintSize2", 1.98, 0.659]
}, l3 = function(e, n) {
  var s = o3[e], o = s[0], l = s[1], c = s[2], d = new mi(o), p = new Nn([d], {
    width: ae(l),
    height: ae(c),
    // Override CSS rule `.katex svg { width: 100% }`
    style: "width:" + ae(l),
    viewBox: "0 0 " + 1e3 * l + " " + 1e3 * c,
    preserveAspectRatio: "xMinYMin"
  }), g = gi(["katex-overlay"], [p], n);
  return g.height = c, g.style.height = ae(c), g.style.width = ae(l), g;
}, ft = {
  number: 3,
  unit: "mu"
}, _i = {
  number: 4,
  unit: "mu"
}, Mn = {
  number: 5,
  unit: "mu"
}, nw = {
  mord: {
    mop: ft,
    mbin: _i,
    mrel: Mn,
    minner: ft
  },
  mop: {
    mord: ft,
    mop: ft,
    mrel: Mn,
    minner: ft
  },
  mbin: {
    mord: _i,
    mop: _i,
    mopen: _i,
    minner: _i
  },
  mrel: {
    mord: Mn,
    mop: Mn,
    mopen: Mn,
    minner: Mn
  },
  mopen: {},
  mclose: {
    mop: ft,
    mbin: _i,
    mrel: Mn,
    minner: ft
  },
  mpunct: {
    mord: ft,
    mop: ft,
    mrel: Mn,
    mopen: ft,
    mclose: ft,
    mpunct: ft,
    minner: ft
  },
  minner: {
    mord: ft,
    mop: ft,
    mbin: _i,
    mrel: Mn,
    mopen: ft,
    mpunct: ft,
    minner: ft
  }
}, iw = {
  mord: {
    mop: ft
  },
  mop: {
    mord: ft,
    mop: ft
  },
  mbin: {},
  mrel: {},
  mopen: {},
  mclose: {
    mop: ft
  },
  mpunct: {},
  minner: {
    mop: ft
  }
}, u3 = {}, Ja = {}, eo = {};
function ue(t) {
  for (var e = t.type, n = t.names, s = t.htmlBuilder, o = t.mathmlBuilder, l = 0; l < n.length; ++l)
    u3[n[l]] = t;
  e && (s && (Ja[e] = s), o && (eo[e] = o));
}
function Zi(t) {
  var e = t.type, n = t.htmlBuilder, s = t.mathmlBuilder;
  n && (Ja[e] = n), s && (eo[e] = s);
}
var to = function(e) {
  return e.type === "ordgroup" && e.body.length === 1 ? e.body[0] : e;
}, wt = function(e) {
  return e.type === "ordgroup" ? e.body : [e];
}, sw = /* @__PURE__ */ new Set(["leftmost", "mbin", "mopen", "mrel", "mop", "mpunct"]), aw = /* @__PURE__ */ new Set(["rightmost", "mrel", "mclose", "mpunct"]), ow = {
  display: Ee.DISPLAY,
  text: Ee.TEXT,
  script: Ee.SCRIPT,
  scriptscript: Ee.SCRIPTSCRIPT
}, lw = {
  mord: "mord",
  mop: "mop",
  mbin: "mbin",
  mrel: "mrel",
  mopen: "mopen",
  mclose: "mclose",
  mpunct: "mpunct",
  minner: "minner"
}, Dt = function(e, n, s, o) {
  o === void 0 && (o = [null, null]);
  for (var l = [], c = 0; c < e.length; c++) {
    var d = We(e[c], n);
    if (d instanceof Hs) {
      var p = d.children;
      l.push(...p);
    } else
      l.push(d);
  }
  if (s3(l), !s)
    return l;
  var g = n;
  if (e.length === 1) {
    var y = e[0];
    y.type === "sizing" ? g = n.havingSize(y.size) : y.type === "styling" && (g = n.havingStyle(ow[y.style]));
  }
  var w = Q([o[0] || "leftmost"], [], n), S = Q([o[1] || "rightmost"], [], n), z = s === "root";
  return Ad(l, (A, P) => {
    var D = P.classes[0], q = A.classes[0];
    D === "mbin" && aw.has(q) ? P.classes[0] = "mord" : q === "mbin" && sw.has(D) && (A.classes[0] = "mord");
  }, {
    node: w
  }, S, z), Ad(l, (A, P) => {
    var D, q, H = Dd(P), U = Dd(A), _ = H && U ? A.hasClass("mtight") ? (D = iw[H]) == null ? void 0 : D[U] : (q = nw[H]) == null ? void 0 : q[U] : null;
    if (_)
      return a3(_, g);
  }, {
    node: w
  }, S, z), l;
}, Ad = function(e, n, s, o, l) {
  o && e.push(o);
  for (var c = 0; c < e.length; c++) {
    var d = e[c], p = c3(d);
    if (p) {
      Ad(p.children, n, s, null, l);
      continue;
    }
    var g = !d.hasClass("mspace");
    if (g) {
      var y = n(d, s.node);
      y && (s.insertAfter ? s.insertAfter(y) : (e.unshift(y), c++));
    }
    g ? s.node = d : l && d.hasClass("katex-newline") && (s.node = Q(["leftmost"])), s.insertAfter = /* @__PURE__ */ ((w) => (S) => {
      e.splice(w + 1, 0, S), c++;
    })(c);
  }
  o && e.pop();
}, c3 = function(e) {
  return e instanceof Hs || e instanceof cl || e instanceof $s && e.hasClass("enclosing") ? e : null;
}, Ed = function(e, n) {
  var s = c3(e);
  if (s) {
    var o = s.children;
    if (o.length) {
      if (n === "right")
        return Ed(o[o.length - 1], "right");
      if (n === "left")
        return Ed(o[0], "left");
    }
  }
  return e;
}, Dd = function(e, n) {
  if (!e)
    return null;
  n && (e = Ed(e, n));
  var s = e.classes[0];
  return lw[s] || null;
}, ro = function(e, n) {
  var s = ["nulldelimiter"].concat(e.baseSizingClasses());
  return Q(n.concat(s));
}, We = function(e, n, s) {
  if (!e)
    return Q();
  if (Ja[e.type]) {
    var o = Ja[e.type](e, n);
    if (s && n.size !== s.size) {
      o = Q(n.sizingClasses(s), [o], n);
      var l = n.sizeMultiplier / s.sizeMultiplier;
      o.height *= l, o.depth *= l;
    }
    return o;
  } else
    throw new re("Got group of unknown type: '" + e.type + "'");
};
function z0(t, e) {
  var n = Q(["katex-base"], t, e), s = Q(["katex-strut"]);
  return s.style.height = ae(n.height + n.depth), n.depth && (s.style.verticalAlign = ae(-n.depth)), n.children.unshift(s), n;
}
function Pd(t, e) {
  var n = null;
  t.length === 1 && t[0].type === "tag" && (n = t[0].tag, t = t[0].body);
  var s = Dt(t, e, "root"), o;
  s.length === 2 && s[1].hasClass("katex-tag") && (o = s.pop());
  for (var l = [], c = [], d = 0; d < s.length; d++)
    if (c.push(s[d]), s[d].hasClass("mbin") || s[d].hasClass("mrel") || s[d].hasClass("allowbreak")) {
      for (var p = !1; d < s.length - 1 && s[d + 1].hasClass("mspace") && !s[d + 1].hasClass("katex-newline"); )
        d++, c.push(s[d]), s[d].hasClass("nobreak") && (p = !0);
      p || (l.push(z0(c, e)), c = []);
    } else s[d].hasClass("katex-newline") && (c.pop(), c.length > 0 && (l.push(z0(c, e)), c = []), l.push(s[d]));
  c.length > 0 && l.push(z0(c, e));
  var g;
  n ? (g = z0(Dt(n, e, !0), e), g.classes = ["katex-tag"], l.push(g)) : o && l.push(o);
  var y = Q(["katex-html"], l);
  if (y.setAttribute("aria-hidden", "true"), g) {
    var w = g.children[0];
    w.style.height = ae(y.height + y.depth), y.depth && (w.style.verticalAlign = ae(-y.depth));
  }
  return y;
}
function d3(t) {
  return new Hs(t);
}
class ne {
  constructor(e, n, s) {
    this.type = void 0, this.attributes = void 0, this.children = void 0, this.classes = void 0, this.type = e, this.attributes = {}, this.children = n || [], this.classes = s || [];
  }
  /**
   * Sets an attribute on a MathML node. MathML depends on attributes to convey a
   * semantic content, so this is used heavily.
   */
  setAttribute(e, n) {
    this.attributes[e] = n;
  }
  /**
   * Gets an attribute on a MathML node.
   */
  getAttribute(e) {
    return this.attributes[e];
  }
  /**
   * Converts the math node into a MathML-namespaced DOM element.
   */
  toNode() {
    var e = document.createElementNS("http://www.w3.org/1998/Math/MathML", this.type);
    for (var n of Object.entries(this.attributes)) {
      var s = n[0], o = n[1];
      e.setAttribute(s, o);
    }
    this.classes.length > 0 && (e.className = pi(this.classes));
    for (var l = 0; l < this.children.length; l++)
      if (this.children[l] instanceof bt && this.children[l + 1] instanceof bt) {
        for (var c = this.children[l].toText() + this.children[++l].toText(); this.children[l + 1] instanceof bt; )
          c += this.children[++l].toText();
        e.appendChild(new bt(c).toNode());
      } else
        e.appendChild(this.children[l].toNode());
    return e;
  }
  /**
   * Converts the math node into an HTML markup string.
   */
  toMarkup() {
    var e = "<" + this.type;
    for (var n of Object.entries(this.attributes)) {
      var s = n[0], o = n[1];
      e += " " + s + '="', e += _t(o), e += '"';
    }
    this.classes.length > 0 && (e += ' class ="' + _t(pi(this.classes)) + '"'), e += ">";
    for (var l = 0; l < this.children.length; l++)
      e += this.children[l].toMarkup();
    return e += "</" + this.type + ">", e;
  }
  /**
   * Converts the math node into a string, similar to innerText, but escaped.
   */
  toText() {
    return this.children.map((e) => e.toText()).join("");
  }
}
class bt {
  constructor(e) {
    this.text = void 0, this.text = e;
  }
  /**
   * Converts the text node into a DOM text node.
   */
  toNode() {
    return document.createTextNode(this.text);
  }
  /**
   * Converts the text node into escaped HTML markup
   * (representing the text itself).
   */
  toMarkup() {
    return _t(this.toText());
  }
  /**
   * Converts the text node into a string
   * (representing the text itself).
   */
  toText() {
    return this.text;
  }
}
class h3 {
  /**
   * Create a Space node with width given in CSS ems.
   */
  constructor(e) {
    this.width = void 0, this.character = void 0, this.width = e, e >= 0.05555 && e <= 0.05556 ? this.character = " " : e >= 0.1666 && e <= 0.1667 ? this.character = " " : e >= 0.2222 && e <= 0.2223 ? this.character = " " : e >= 0.2777 && e <= 0.2778 ? this.character = "  " : e >= -0.05556 && e <= -0.05555 ? this.character = " ⁣" : e >= -0.1667 && e <= -0.1666 ? this.character = " ⁣" : e >= -0.2223 && e <= -0.2222 ? this.character = " ⁣" : e >= -0.2778 && e <= -0.2777 ? this.character = " ⁣" : this.character = null;
  }
  /**
   * Converts the math node into a MathML-namespaced DOM element.
   */
  toNode() {
    if (this.character)
      return document.createTextNode(this.character);
    var e = document.createElementNS("http://www.w3.org/1998/Math/MathML", "mspace");
    return e.setAttribute("width", ae(this.width)), e;
  }
  /**
   * Converts the math node into an HTML markup string.
   */
  toMarkup() {
    return this.character ? "<mtext>" + this.character + "</mtext>" : '<mspace width="' + ae(this.width) + '"/>';
  }
  /**
   * Converts the math node into a string, similar to innerText.
   */
  toText() {
    return this.character ? this.character : " ";
  }
}
var uw = /* @__PURE__ */ new Set(["\\imath", "\\jmath"]), cw = /* @__PURE__ */ new Set(["mrow", "mtable"]), Ir = function(e, n, s) {
  var o, l;
  return ut[n][e] && ut[n][e].replace && e.charCodeAt(0) !== 55349 && !(Object.prototype.hasOwnProperty.call(i3, e) && ((s == null || (o = s.fontFamily) == null ? void 0 : o.slice(4, 6)) === "tt" || (s == null || (l = s.font) == null ? void 0 : l.slice(4, 6)) === "tt")) && (e = ut[n][e].replace), new bt(e);
}, C1 = function(e) {
  return e.length === 1 ? e[0] : new ne("mrow", e);
}, dw = {
  mathit: "italic",
  boldsymbol: (t) => t.type === "textord" ? "bold" : "bold-italic",
  mathbf: "bold",
  mathbb: "double-struck",
  mathsfit: "sans-serif-italic",
  mathfrak: "fraktur",
  mathscr: "script",
  mathcal: "script",
  mathsf: "sans-serif",
  mathtt: "monospace"
}, z1 = (t, e) => {
  if (t.mode === "text") {
    if (e.fontFamily === "texttt")
      return "monospace";
    if (e.fontFamily === "textsf")
      return e.fontShape === "textit" && e.fontWeight === "textbf" ? "sans-serif-bold-italic" : e.fontShape === "textit" ? "sans-serif-italic" : e.fontWeight === "textbf" ? "bold-sans-serif" : "sans-serif";
    if (e.fontShape === "textit" && e.fontWeight === "textbf")
      return "bold-italic";
    if (e.fontShape === "textit")
      return "italic";
    if (e.fontWeight === "textbf")
      return "bold";
  }
  var n = e.font;
  if (!n || n === "mathnormal")
    return null;
  var s = t.mode, o = dw[n];
  if (o)
    return typeof o == "function" ? o(t) : o;
  var l = t.text;
  if (uw.has(l))
    return null;
  if (ut[s][l]) {
    var c = ut[s][l].replace;
    c && (l = c);
  }
  var d = Md[n].fontName;
  return b1(l, d, s) ? Md[n].variant : null;
};
function Lc(t) {
  if (!t)
    return !1;
  if (t.type === "mi" && t.children.length === 1) {
    var e = t.children[0];
    return e instanceof bt && e.text === ".";
  } else if (t.type === "mo" && t.children.length === 1 && t.getAttribute("separator") === "true" && t.getAttribute("lspace") === "0em" && t.getAttribute("rspace") === "0em") {
    var n = t.children[0];
    return n instanceof bt && n.text === ",";
  } else
    return !1;
}
var kr = function(e, n, s) {
  if (e.length === 1) {
    var o = Je(e[0], n);
    return s && o instanceof ne && o.type === "mo" && (o.setAttribute("lspace", "0em"), o.setAttribute("rspace", "0em")), [o];
  }
  for (var l = [], c, d = 0; d < e.length; d++) {
    var p = Je(e[d], n);
    if (p instanceof ne && c instanceof ne) {
      if (p.type === "mtext" && c.type === "mtext" && p.getAttribute("mathvariant") === c.getAttribute("mathvariant")) {
        c.children.push(...p.children);
        continue;
      } else if (p.type === "mn" && c.type === "mn") {
        c.children.push(...p.children);
        continue;
      } else if (Lc(p) && c.type === "mn") {
        c.children.push(...p.children);
        continue;
      } else if (p.type === "mn" && Lc(c))
        p.children = [...c.children, ...p.children], l.pop();
      else if ((p.type === "msup" || p.type === "msub") && p.children.length >= 1 && (c.type === "mn" || Lc(c))) {
        var g = p.children[0];
        g instanceof ne && g.type === "mn" && (g.children = [...c.children, ...g.children], l.pop());
      } else if (c.type === "mi" && c.children.length === 1) {
        var y = c.children[0];
        if (y instanceof bt && y.text === "̸" && (p.type === "mo" || p.type === "mi" || p.type === "mn")) {
          var w = p.children[0];
          w instanceof bt && w.text.length > 0 && (w.text = w.text.slice(0, 1) + "̸" + w.text.slice(1), l.pop());
        }
      }
    }
    l.push(p), c = p;
  }
  return l;
}, vi = function(e, n, s) {
  return C1(kr(e, n, s));
}, Je = function(e, n) {
  if (!e)
    return new ne("mrow");
  if (eo[e.type])
    return eo[e.type](e, n);
  throw new re("Got group of unknown type: '" + e.type + "'");
};
function Jm(t, e, n, s, o) {
  var l = kr(t, n), c;
  l.length === 1 && l[0] instanceof ne && cw.has(l[0].type) ? c = l[0] : c = new ne("mrow", l);
  var d = new ne("annotation", [new bt(e)]);
  d.setAttribute("encoding", "application/x-tex");
  var p = new ne("semantics", [c, d]), g = new ne("math", [p]);
  g.setAttribute("xmlns", "http://www.w3.org/1998/Math/MathML"), s && g.setAttribute("display", "block");
  var y = o ? "katex" : "katex-mathml";
  return Q([y], [g]);
}
var hw = [
  // Each element contains [textsize, scriptsize, scriptscriptsize].
  // The size mappings are taken from TeX with \normalsize=10pt.
  [1, 1, 1],
  // size1: [5, 5, 5]              \tiny
  [2, 1, 1],
  // size2: [6, 5, 5]
  [3, 1, 1],
  // size3: [7, 5, 5]              \scriptsize
  [4, 2, 1],
  // size4: [8, 6, 5]              \footnotesize
  [5, 2, 1],
  // size5: [9, 6, 5]              \small
  [6, 3, 1],
  // size6: [10, 7, 5]             \normalsize
  [7, 4, 2],
  // size7: [12, 8, 6]             \large
  [8, 6, 3],
  // size8: [14.4, 10, 7]          \Large
  [9, 7, 6],
  // size9: [17.28, 12, 10]        \LARGE
  [10, 8, 7],
  // size10: [20.74, 14.4, 12]     \huge
  [11, 10, 9]
  // size11: [24.88, 20.74, 17.28] \HUGE
], e4 = [
  // fontMetrics.js:getGlobalMetrics also uses size indexes, so if
  // you change size indexes, change that function.
  0.5,
  0.6,
  0.7,
  0.8,
  0.9,
  1,
  1.2,
  1.44,
  1.728,
  2.074,
  2.488
], t4 = function(e, n) {
  return n.size < 2 ? e : hw[e - 1][n.size - 1];
};
class En {
  constructor(e) {
    this.style = void 0, this.color = void 0, this.size = void 0, this.textSize = void 0, this.phantom = void 0, this.font = void 0, this.fontFamily = void 0, this.fontWeight = void 0, this.fontShape = void 0, this.sizeMultiplier = void 0, this.maxSize = void 0, this.minRuleThickness = void 0, this._fontMetrics = void 0, this.strict = void 0, this.style = e.style, this.color = e.color, this.size = e.size || En.BASESIZE, this.textSize = e.textSize || this.size, this.phantom = !!e.phantom, this.font = e.font || "", this.fontFamily = e.fontFamily || "", this.fontWeight = e.fontWeight || "", this.fontShape = e.fontShape || "", this.sizeMultiplier = e4[this.size - 1], this.maxSize = e.maxSize, this.minRuleThickness = e.minRuleThickness, this.strict = e.strict, this._fontMetrics = void 0;
  }
  /**
   * Returns a new options object with the same properties as "this".  Properties
   * from "extension" will be copied to the new options object.
   */
  extend(e) {
    var n = {
      style: this.style,
      size: this.size,
      textSize: this.textSize,
      color: this.color,
      phantom: this.phantom,
      font: this.font,
      fontFamily: this.fontFamily,
      fontWeight: this.fontWeight,
      fontShape: this.fontShape,
      maxSize: this.maxSize,
      minRuleThickness: this.minRuleThickness,
      strict: this.strict
    };
    return Object.assign(n, e), new En(n);
  }
  /**
   * Return an options object with the given style. If `this.style === style`,
   * returns `this`.
   */
  havingStyle(e) {
    return this.style === e ? this : this.extend({
      style: e,
      size: t4(this.textSize, e)
    });
  }
  /**
   * Return an options object with a cramped version of the current style. If
   * the current style is cramped, returns `this`.
   */
  havingCrampedStyle() {
    return this.havingStyle(this.style.cramp());
  }
  /**
   * Return an options object with the given size and in at least `\textstyle`.
   * Returns `this` if appropriate.
   */
  havingSize(e) {
    return this.size === e && this.textSize === e ? this : this.extend({
      style: this.style.text(),
      size: e,
      textSize: e,
      sizeMultiplier: e4[e - 1]
    });
  }
  /**
   * Like `this.havingSize(BASESIZE).havingStyle(style)`. If `style` is omitted,
   * changes to at least `\textstyle`.
   */
  havingBaseStyle(e) {
    e = e || this.style.text();
    var n = t4(En.BASESIZE, e);
    return this.size === n && this.textSize === En.BASESIZE && this.style === e ? this : this.extend({
      style: e,
      size: n
    });
  }
  /**
   * Remove the effect of sizing changes such as \Huge.
   * Keep the effect of the current style, such as \scriptstyle.
   */
  havingBaseSizing() {
    var e;
    switch (this.style.id) {
      case 4:
      case 5:
        e = 3;
        break;
      case 6:
      case 7:
        e = 1;
        break;
      default:
        e = 6;
    }
    return this.extend({
      style: this.style.text(),
      size: e
    });
  }
  /**
   * Create a new options object with the given color.
   */
  withColor(e) {
    return this.extend({
      color: e
    });
  }
  /**
   * Create a new options object with "phantom" set to true.
   */
  withPhantom() {
    return this.extend({
      phantom: !0
    });
  }
  /**
   * Creates a new options object with the given math font or old text font.
   * @type {[type]}
   */
  withFont(e) {
    return this.extend({
      font: e
    });
  }
  /**
   * Create a new options objects with the given fontFamily.
   */
  withTextFontFamily(e) {
    return this.extend({
      fontFamily: e,
      font: ""
    });
  }
  /**
   * Creates a new options object with the given font weight
   */
  withTextFontWeight(e) {
    return this.extend({
      fontWeight: e,
      font: ""
    });
  }
  /**
   * Creates a new options object with the given font weight
   */
  withTextFontShape(e) {
    return this.extend({
      fontShape: e,
      font: ""
    });
  }
  /**
   * Return the CSS sizing classes required to switch from enclosing options
   * `oldOptions` to `this`. Returns an array of classes.
   */
  sizingClasses(e) {
    return e.size !== this.size ? ["katex-sizing", "reset-size" + e.size, "size" + this.size] : [];
  }
  /**
   * Return the CSS sizing classes required to switch to the base size. Like
   * `this.havingSize(BASESIZE).sizingClasses(this)`.
   */
  baseSizingClasses() {
    return this.size !== En.BASESIZE ? ["katex-sizing", "reset-size" + this.size, "size" + En.BASESIZE] : [];
  }
  /**
   * Return the font metrics for this size.
   */
  fontMetrics() {
    return this._fontMetrics || (this._fontMetrics = Kx(this.size)), this._fontMetrics;
  }
  /**
   * Gets the CSS color of the current options object
   */
  getColor() {
    return this.phantom ? "transparent" : this.color;
  }
}
En.BASESIZE = 6;
var f3 = (t) => new En({
  style: t.displayMode ? Ee.DISPLAY : Ee.TEXT,
  maxSize: t.maxSize,
  minRuleThickness: t.minRuleThickness,
  strict: t.strict
}), p3 = function(e, n) {
  if (n.displayMode) {
    var s = ["katex-display"];
    n.leqno && s.push("leqno"), n.fleqn && s.push("fleqn"), e = Q(s, [e]);
  }
  return e;
}, fw = function(e, n, s) {
  var o = f3(s), l;
  if (s.output === "mathml")
    return Jm(e, n, o, s.displayMode, !0);
  if (s.output === "html") {
    var c = Pd(e, o);
    l = Q(["katex"], [c]);
  } else {
    var d = Jm(e, n, o, s.displayMode, !1), p = Pd(e, o);
    l = Q(["katex"], [d, p]);
  }
  return p3(l, s);
}, pw = function(e, n) {
  var s = f3(n), o = Pd(e, s), l = Q(["katex"], [o]);
  return p3(l, n);
}, mw = {
  widehat: "^",
  widecheck: "ˇ",
  widetilde: "~",
  utilde: "~",
  overleftarrow: "←",
  underleftarrow: "←",
  xleftarrow: "←",
  overrightarrow: "→",
  underrightarrow: "→",
  xrightarrow: "→",
  underbrace: "⏟",
  overbrace: "⏞",
  underbracket: "⎵",
  overbracket: "⎴",
  overgroup: "⏠",
  undergroup: "⏡",
  overleftrightarrow: "↔",
  underleftrightarrow: "↔",
  xleftrightarrow: "↔",
  Overrightarrow: "⇒",
  xRightarrow: "⇒",
  overleftharpoon: "↼",
  xleftharpoonup: "↼",
  overrightharpoon: "⇀",
  xrightharpoonup: "⇀",
  xLeftarrow: "⇐",
  xLeftrightarrow: "⇔",
  xhookleftarrow: "↩",
  xhookrightarrow: "↪",
  xmapsto: "↦",
  xrightharpoondown: "⇁",
  xleftharpoondown: "↽",
  xrightleftharpoons: "⇌",
  xleftrightharpoons: "⇋",
  xtwoheadleftarrow: "↞",
  xtwoheadrightarrow: "↠",
  xlongequal: "=",
  xtofrom: "⇄",
  xrightleftarrows: "⇄",
  xrightequilibrium: "⇌",
  // Not a perfect match.
  xleftequilibrium: "⇋",
  // None better available.
  "\\cdrightarrow": "→",
  "\\cdleftarrow": "←",
  "\\cdlongequal": "="
}, fl = function(e) {
  var n = new ne("mo", [new bt(mw[e.replace(/^\\/, "")])]);
  return n.setAttribute("stretchy", "true"), n;
}, gw = {
  //   path(s), minWidth, height, align
  overrightarrow: [["rightarrow"], 0.888, 522, "xMaxYMin"],
  overleftarrow: [["leftarrow"], 0.888, 522, "xMinYMin"],
  underrightarrow: [["rightarrow"], 0.888, 522, "xMaxYMin"],
  underleftarrow: [["leftarrow"], 0.888, 522, "xMinYMin"],
  xrightarrow: [["rightarrow"], 1.469, 522, "xMaxYMin"],
  "\\cdrightarrow": [["rightarrow"], 3, 522, "xMaxYMin"],
  // CD minwwidth2.5pc
  xleftarrow: [["leftarrow"], 1.469, 522, "xMinYMin"],
  "\\cdleftarrow": [["leftarrow"], 3, 522, "xMinYMin"],
  Overrightarrow: [["doublerightarrow"], 0.888, 560, "xMaxYMin"],
  xRightarrow: [["doublerightarrow"], 1.526, 560, "xMaxYMin"],
  xLeftarrow: [["doubleleftarrow"], 1.526, 560, "xMinYMin"],
  overleftharpoon: [["leftharpoon"], 0.888, 522, "xMinYMin"],
  xleftharpoonup: [["leftharpoon"], 0.888, 522, "xMinYMin"],
  xleftharpoondown: [["leftharpoondown"], 0.888, 522, "xMinYMin"],
  overrightharpoon: [["rightharpoon"], 0.888, 522, "xMaxYMin"],
  xrightharpoonup: [["rightharpoon"], 0.888, 522, "xMaxYMin"],
  xrightharpoondown: [["rightharpoondown"], 0.888, 522, "xMaxYMin"],
  xlongequal: [["longequal"], 0.888, 334, "xMinYMin"],
  "\\cdlongequal": [["longequal"], 3, 334, "xMinYMin"],
  xtwoheadleftarrow: [["twoheadleftarrow"], 0.888, 334, "xMinYMin"],
  xtwoheadrightarrow: [["twoheadrightarrow"], 0.888, 334, "xMaxYMin"],
  overleftrightarrow: [["leftarrow", "rightarrow"], 0.888, 522],
  overbrace: [["leftbrace", "midbrace", "rightbrace"], 1.6, 548],
  underbrace: [["leftbraceunder", "midbraceunder", "rightbraceunder"], 1.6, 548],
  underleftrightarrow: [["leftarrow", "rightarrow"], 0.888, 522],
  xleftrightarrow: [["leftarrow", "rightarrow"], 1.75, 522],
  xLeftrightarrow: [["doubleleftarrow", "doublerightarrow"], 1.75, 560],
  xrightleftharpoons: [["leftharpoondownplus", "rightharpoonplus"], 1.75, 716],
  xleftrightharpoons: [["leftharpoonplus", "rightharpoondownplus"], 1.75, 716],
  xhookleftarrow: [["leftarrow", "righthook"], 1.08, 522],
  xhookrightarrow: [["lefthook", "rightarrow"], 1.08, 522],
  overlinesegment: [["leftlinesegment", "rightlinesegment"], 0.888, 522],
  underlinesegment: [["leftlinesegment", "rightlinesegment"], 0.888, 522],
  overbracket: [["leftbracketover", "rightbracketover"], 1.6, 440],
  underbracket: [["leftbracketunder", "rightbracketunder"], 1.6, 410],
  overgroup: [["leftgroup", "rightgroup"], 0.888, 342],
  undergroup: [["leftgroupunder", "rightgroupunder"], 0.888, 342],
  xmapsto: [["leftmapsto", "rightarrow"], 1.5, 522],
  xtofrom: [["leftToFrom", "rightToFrom"], 1.75, 528],
  // The next three arrows are from the mhchem package.
  // In mhchem.sty, min-length is 2.0em. But these arrows might appear in the
  // document as \xrightarrow or \xrightleftharpoons. Those have
  // min-length = 1.75em, so we set min-length on these next three to match.
  xrightleftarrows: [["baraboveleftarrow", "rightarrowabovebar"], 1.75, 901],
  xrightequilibrium: [["baraboveshortleftharpoon", "rightharpoonaboveshortbar"], 1.75, 716],
  xleftequilibrium: [["shortbaraboveleftharpoon", "shortrightharpoonabovebar"], 1.75, 716]
}, vw = /* @__PURE__ */ new Set(["widehat", "widecheck", "widetilde", "utilde"]), pl = function(e, n) {
  function s() {
    var p = 4e5, g = e.label.slice(1);
    if (vw.has(g) && "base" in e) {
      var y = e.base.type === "ordgroup" ? e.base.body.length : 1, w, S, z;
      if (y > 5)
        g === "widehat" || g === "widecheck" ? (w = 420, p = 2364, z = 0.42, S = g + "4") : (w = 312, p = 2340, z = 0.34, S = "tilde4");
      else {
        var A = [1, 1, 2, 2, 3, 3][y];
        g === "widehat" || g === "widecheck" ? (p = [0, 1062, 2364, 2364, 2364][A], w = [0, 239, 300, 360, 420][A], z = [0, 0.24, 0.3, 0.3, 0.36, 0.42][A], S = g + A) : (p = [0, 600, 1033, 2339, 2340][A], w = [0, 260, 286, 306, 312][A], z = [0, 0.26, 0.286, 0.3, 0.306, 0.34][A], S = "tilde" + A);
      }
      var P = new mi(S), D = new Nn([P], {
        width: "100%",
        height: ae(z),
        viewBox: "0 0 " + p + " " + w,
        preserveAspectRatio: "none"
      });
      return {
        span: gi([], [D], n),
        minWidth: 0,
        height: z
      };
    } else {
      var q = [], H = gw[g];
      if (!H)
        throw new Error('No SVG data for "' + g + '".');
      var U = H[0], _ = H[1], Z = H[2], ee = Z / 1e3, L = U.length, O, se;
      if (L === 1) {
        if (H.length !== 4)
          throw new Error('Expected 4-tuple for single-path SVG data "' + g + '".');
        O = ["hide-tail"], se = [H[3]];
      } else if (L === 2)
        O = ["halfarrow-left", "halfarrow-right"], se = ["xMinYMin", "xMaxYMin"];
      else if (L === 3)
        O = ["brace-left", "brace-center", "brace-right"], se = ["xMinYMin", "xMidYMin", "xMaxYMin"];
      else
        throw new Error(`Correct katexImagesData or update code here to support
                    ` + L + " children.");
      for (var le = 0; le < L; le++) {
        var Pe = new mi(U[le]), Te = new Nn([Pe], {
          width: "400em",
          height: ae(ee),
          viewBox: "0 0 " + p + " " + Z,
          preserveAspectRatio: se[le] + " slice"
        }), Ne = gi([O[le]], [Te], n);
        if (L === 1)
          return {
            span: Ne,
            minWidth: _,
            height: ee
          };
        Ne.style.height = ae(ee), q.push(Ne);
      }
      return {
        span: Q(["katex-stretchy"], q, n),
        minWidth: _,
        height: ee
      };
    }
  }
  var o = s(), l = o.span, c = o.minWidth, d = o.height;
  return l.height = d, l.style.height = ae(d), c > 0 && (l.style.minWidth = ae(c)), l;
}, yw = function(e, n, s, o, l) {
  var c, d = e.height + e.depth + s + o;
  if (/fbox|color|angl/.test(n)) {
    if (c = Q(["katex-stretchy", n], [], l), n === "fbox") {
      var p = l.color && l.getColor();
      p && (c.style.borderColor = p);
    }
  } else {
    var g = [];
    /^[bx]cancel$/.test(n) && g.push(new bd({
      x1: "0",
      y1: "0",
      x2: "100%",
      y2: "100%",
      "stroke-width": "0.046em"
    })), /^x?cancel$/.test(n) && g.push(new bd({
      x1: "0",
      y1: "100%",
      x2: "100%",
      y2: "0",
      "stroke-width": "0.046em"
    }));
    var y = new Nn(g, {
      width: "100%",
      height: ae(d)
    });
    c = gi([], [y], l);
  }
  return c.height = d, c.style.height = ae(d), c;
}, xw = ["bin", "close", "inner", "open", "punct", "rel"], ww = ["accent-token", "mathord", "op-token", "spacing", "textord"], bw = new Set(xw), kw = new Set(ww);
function Sw(t) {
  return bw.has(t);
}
function Be(t, e) {
  if (!t || t.type !== e)
    throw new Error("Expected node of type " + e + ", but got " + (t ? "node of type " + t.type : String(t)));
  return t;
}
function ml(t) {
  var e = gl(t);
  if (!e)
    throw new Error("Expected node of symbol group type, but got " + (t ? "node of type " + t.type : String(t)));
  return e;
}
function gl(t) {
  return t.type === "atom" || kw.has(t.type) ? t : null;
}
function T1(t, e, n) {
  var s = "";
  for (var o of t.body)
    if (o.type === "textord")
      s += o.text;
    else if (n && o.type === "spacing" && o.text === " ")
      s += " ";
    else
      throw new re(e, t);
  return s;
}
var m3 = (t) => {
  if (t instanceof wr)
    return t;
  if (Gx(t) && t.children.length === 1)
    return m3(t.children[0]);
}, g3 = (t, e) => {
  var n, s, o;
  t && t.type === "supsub" ? (s = Be(t.base, "accent"), n = s.base, t.base = n, o = Wx(We(t, e)), t.base = s) : (s = Be(t, "accent"), n = s.base);
  var l = We(n, e.havingCrampedStyle()), c = s.isShifty && Rn(n), d = 0;
  if (c) {
    var p, g;
    d = (p = (g = m3(l)) == null ? void 0 : g.skew) != null ? p : 0;
  }
  var y = s.label === "\\c", w = y ? l.height + l.depth : Math.min(l.height, e.fontMetrics().xHeight), S;
  if (s.isStretchy)
    S = pl(s, e), S = Ge({
      positionType: "firstBaseline",
      children: [{
        type: "elem",
        elem: l
      }, {
        type: "elem",
        elem: S,
        wrapperClasses: ["svg-align"],
        wrapperStyle: d > 0 ? {
          width: "calc(100% - " + ae(2 * d) + ")",
          marginLeft: ae(2 * d)
        } : void 0
      }]
    });
  else {
    var z, A;
    s.label === "\\vec" ? (z = l3("vec", e), A = o3.vec[1]) : (z = hl({
      type: "textord",
      mode: s.mode,
      text: s.label
    }, e), z = Ux(z), z.italic = 0, A = z.width, y && (w += z.depth)), S = Q(["accent-body"], [z]);
    var P = s.label === "\\textcircled";
    P && (S.classes.push("accent-full"), w = l.height);
    var D = d;
    P || (D -= A / 2), S.style.left = ae(D), s.label === "\\textcircled" && (S.style.top = ".2em"), S = Ge({
      positionType: "firstBaseline",
      children: [{
        type: "elem",
        elem: l
      }, {
        type: "kern",
        size: -w
      }, {
        type: "elem",
        elem: S
      }]
    });
  }
  var q = Q(["mord", "katex-accent"], [S], e);
  return o ? (o.children[0] = q, o.height = Math.max(q.height, o.height), o.classes[0] = "mord", o) : q;
}, Cw = (t, e) => {
  var n = t.isStretchy ? fl(t.label) : new ne("mo", [Ir(t.label, t.mode)]), s = new ne("mover", [Je(t.base, e), n]);
  return s.setAttribute("accent", "true"), s;
}, zw = new RegExp(["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring"].map((t) => "\\" + t).join("|"));
ue({
  type: "accent",
  names: ["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring", "\\widecheck", "\\widehat", "\\widetilde", "\\overrightarrow", "\\overleftarrow", "\\Overrightarrow", "\\overleftrightarrow", "\\overgroup", "\\overlinesegment", "\\overleftharpoon", "\\overrightharpoon"],
  numArgs: 1,
  handler: (t, e) => {
    var n = to(e[0]), s = !zw.test(t.funcName), o = !s || t.funcName === "\\widehat" || t.funcName === "\\widetilde" || t.funcName === "\\widecheck";
    return {
      type: "accent",
      mode: t.parser.mode,
      label: t.funcName,
      isStretchy: s,
      isShifty: o,
      base: n
    };
  },
  htmlBuilder: g3,
  mathmlBuilder: Cw
});
ue({
  type: "accent",
  names: ["\\'", "\\`", "\\^", "\\~", "\\=", "\\u", "\\.", '\\"', "\\c", "\\r", "\\H", "\\v", "\\textcircled"],
  numArgs: 1,
  allowedInText: !0,
  allowedInMath: !0,
  // unless in strict mode
  argTypes: ["primitive"],
  handler: (t, e) => {
    var n = e[0], s = t.parser.mode;
    return s === "math" && (dr({
      strict: t.parser.settings.strict,
      errorCode: "mathVsTextAccents",
      errorMsg: "LaTeX's accent " + t.funcName + " works only in text mode",
      report: !0
    }), s = "text"), {
      type: "accent",
      mode: s,
      label: t.funcName,
      isStretchy: !1,
      isShifty: !0,
      base: n
    };
  }
});
ue({
  type: "accentUnder",
  names: ["\\underleftarrow", "\\underrightarrow", "\\underleftrightarrow", "\\undergroup", "\\underlinesegment", "\\utilde"],
  numArgs: 1,
  handler: (t, e) => {
    var n = t.parser, s = t.funcName, o = e[0];
    return {
      type: "accentUnder",
      mode: n.mode,
      label: s,
      base: o
    };
  },
  htmlBuilder: (t, e) => {
    var n = We(t.base, e), s = pl(t, e), o = t.label === "\\utilde" ? 0.12 : 0, l = Ge({
      positionType: "top",
      positionData: n.height,
      children: [{
        type: "elem",
        elem: s,
        wrapperClasses: ["svg-align"]
      }, {
        type: "kern",
        size: o
      }, {
        type: "elem",
        elem: n
      }]
    });
    return Q(["mord", "accentunder"], [l], e);
  },
  mathmlBuilder: (t, e) => {
    var n = fl(t.label), s = new ne("munder", [Je(t.base, e), n]);
    return s.setAttribute("accentunder", "true"), s;
  }
});
var T0 = (t) => {
  var e = new ne("mpadded", t ? [t] : []);
  return e.setAttribute("width", "+0.6em"), e.setAttribute("lspace", "0.3em"), e;
};
ue({
  type: "xArrow",
  names: [
    "\\xleftarrow",
    "\\xrightarrow",
    "\\xLeftarrow",
    "\\xRightarrow",
    "\\xleftrightarrow",
    "\\xLeftrightarrow",
    "\\xhookleftarrow",
    "\\xhookrightarrow",
    "\\xmapsto",
    "\\xrightharpoondown",
    "\\xrightharpoonup",
    "\\xleftharpoondown",
    "\\xleftharpoonup",
    "\\xrightleftharpoons",
    "\\xleftrightharpoons",
    "\\xlongequal",
    "\\xtwoheadrightarrow",
    "\\xtwoheadleftarrow",
    "\\xtofrom",
    // The next 3 functions are here to support the mhchem extension.
    // Direct use of these functions is discouraged and may break someday.
    "\\xrightleftarrows",
    "\\xrightequilibrium",
    "\\xleftequilibrium",
    // The next 3 functions are here only to support the {CD} environment.
    "\\\\cdrightarrow",
    "\\\\cdleftarrow",
    "\\\\cdlongequal"
  ],
  numArgs: 1,
  numOptionalArgs: 1,
  handler(t, e, n) {
    var s = t.parser, o = t.funcName;
    return {
      type: "xArrow",
      mode: s.mode,
      label: o,
      body: e[0],
      below: n[0]
    };
  },
  htmlBuilder(t, e) {
    var n = e.style, s = e.havingStyle(n.sup()), o = Fs(We(t.body, s, e), e), l = t.label.slice(0, 2) === "\\x" ? "x" : "cd";
    o.classes.push(l + "-arrow-pad");
    var c;
    t.below && (s = e.havingStyle(n.sub()), c = Fs(We(t.below, s, e), e), c.classes.push(l + "-arrow-pad"));
    var d = pl(t, e), p = -e.fontMetrics().axisHeight + 0.5 * d.height, g = -e.fontMetrics().axisHeight - 0.5 * d.height - 0.111;
    (o.depth > 0.25 || t.label === "\\xleftequilibrium") && (g -= o.depth);
    var y;
    if (c) {
      var w = -e.fontMetrics().axisHeight + c.height + 0.5 * d.height + 0.111;
      y = Ge({
        positionType: "individualShift",
        children: [{
          type: "elem",
          elem: o,
          shift: g
        }, {
          type: "elem",
          elem: d,
          shift: p,
          wrapperClasses: ["svg-align"]
        }, {
          type: "elem",
          elem: c,
          shift: w
        }]
      });
    } else
      y = Ge({
        positionType: "individualShift",
        children: [{
          type: "elem",
          elem: o,
          shift: g
        }, {
          type: "elem",
          elem: d,
          shift: p,
          wrapperClasses: ["svg-align"]
        }]
      });
    return Q(["mrel", "x-arrow"], [y], e);
  },
  mathmlBuilder(t, e) {
    var n = fl(t.label);
    n.setAttribute("minsize", t.label.charAt(0) === "x" ? "1.75em" : "3.0em");
    var s;
    if (t.body) {
      var o = T0(Je(t.body, e));
      if (t.below) {
        var l = T0(Je(t.below, e));
        s = new ne("munderover", [n, l, o]);
      } else
        s = new ne("mover", [n, o]);
    } else if (t.below) {
      var c = T0(Je(t.below, e));
      s = new ne("munder", [n, c]);
    } else
      s = T0(), s = new ne("mover", [n, s]);
    return s;
  }
});
function Tw(t, e) {
  var n = Dt(t.body, e, !0);
  return Q([t.mclass], n, e);
}
function Mw(t, e) {
  var n, s = kr(t.body, e);
  return t.mclass === "minner" ? n = new ne("mpadded", s) : t.mclass === "mord" ? t.isCharacterBox ? (n = s[0], n.type = "mi") : n = new ne("mi", s) : (t.isCharacterBox ? (n = s[0], n.type = "mo") : n = new ne("mo", s), t.mclass === "mbin" ? (n.attributes.lspace = "0.22em", n.attributes.rspace = "0.22em") : t.mclass === "mpunct" ? (n.attributes.lspace = "0em", n.attributes.rspace = "0.17em") : (t.mclass === "mopen" || t.mclass === "mclose") && (n.attributes.lspace = "0em", n.attributes.rspace = "0em")), n;
}
ue({
  type: "mclass",
  names: ["\\mathord", "\\mathbin", "\\mathrel", "\\mathopen", "\\mathclose", "\\mathpunct", "\\mathinner"],
  numArgs: 1,
  primitive: !0,
  handler(t, e) {
    var n = t.parser, s = t.funcName, o = e[0];
    return {
      type: "mclass",
      mode: n.mode,
      mclass: "m" + s.slice(5),
      body: wt(o),
      isCharacterBox: Rn(o)
    };
  },
  htmlBuilder: Tw,
  mathmlBuilder: Mw
});
var vl = (t) => {
  var e = t.type === "ordgroup" && t.body.length ? t.body[0] : t;
  return e.type === "atom" && (e.family === "bin" || e.family === "rel") ? "m" + e.family : "mord";
};
ue({
  type: "mclass",
  names: ["\\@binrel"],
  numArgs: 2,
  handler(t, e) {
    var n = t.parser;
    return {
      type: "mclass",
      mode: n.mode,
      mclass: vl(e[0]),
      body: wt(e[1]),
      isCharacterBox: Rn(e[1])
    };
  }
});
ue({
  type: "mclass",
  names: ["\\stackrel", "\\overset", "\\underset"],
  numArgs: 2,
  handler(t, e) {
    var n = t.parser, s = t.funcName, o = e[1], l = e[0], c;
    s !== "\\stackrel" ? c = vl(o) : c = "mrel";
    var d = {
      type: "op",
      mode: o.mode,
      limits: !0,
      alwaysHandleSupSub: !0,
      parentIsSupSub: !1,
      symbol: !1,
      suppressBaseShift: s !== "\\stackrel",
      body: wt(o)
    }, p = s === "\\underset" ? {
      type: "supsub",
      mode: l.mode,
      base: d,
      sub: l
    } : {
      type: "supsub",
      mode: l.mode,
      base: d,
      sup: l
    };
    return {
      type: "mclass",
      mode: n.mode,
      mclass: c,
      body: [p],
      isCharacterBox: Rn(p)
    };
  }
});
ue({
  type: "pmb",
  names: ["\\pmb"],
  numArgs: 1,
  allowedInText: !0,
  handler(t, e) {
    var n = t.parser;
    return {
      type: "pmb",
      mode: n.mode,
      mclass: vl(e[0]),
      body: wt(e[0])
    };
  },
  htmlBuilder(t, e) {
    var n = Dt(t.body, e, !0), s = Q([t.mclass], n, e);
    return s.style.textShadow = "0.02em 0.01em 0.04px", s;
  },
  mathmlBuilder(t, e) {
    var n = kr(t.body, e), s = new ne("mstyle", n);
    return s.setAttribute("style", "text-shadow: 0.02em 0.01em 0.04px"), s;
  }
});
var Aw = {
  ">": "\\\\cdrightarrow",
  "<": "\\\\cdleftarrow",
  "=": "\\\\cdlongequal",
  A: "\\uparrow",
  V: "\\downarrow",
  "|": "\\Vert",
  ".": "no arrow"
}, r4 = () => ({
  type: "styling",
  body: [],
  mode: "math",
  style: "display",
  resetFont: !0
}), n4 = (t) => t.type === "textord" && t.text === "@", Ew = (t, e) => (t.type === "mathord" || t.type === "atom") && t.text === e;
function Dw(t, e, n) {
  var s = Aw[t];
  switch (s) {
    case "\\\\cdrightarrow":
    case "\\\\cdleftarrow":
      return n.callFunction(s, [e[0]], [e[1]]);
    case "\\uparrow":
    case "\\downarrow": {
      var o = n.callFunction("\\\\cdleft", [e[0]], []), l = {
        type: "atom",
        text: s,
        mode: "math",
        family: "rel"
      }, c = n.callFunction("\\Big", [l], []), d = n.callFunction("\\\\cdright", [e[1]], []), p = {
        type: "ordgroup",
        mode: "math",
        body: [o, c, d]
      };
      return n.callFunction("\\\\cdparent", [p], []);
    }
    case "\\\\cdlongequal":
      return n.callFunction("\\\\cdlongequal", [], []);
    case "\\Vert": {
      var g = {
        type: "textord",
        text: "\\Vert",
        mode: "math"
      };
      return n.callFunction("\\Big", [g], []);
    }
    default:
      return {
        type: "textord",
        text: " ",
        mode: "math"
      };
  }
}
function Pw(t) {
  var e = [];
  for (t.gullet.beginGroup(), t.gullet.macros.set("\\cr", "\\\\\\relax"), t.gullet.beginGroup(); ; ) {
    e.push(t.parseExpression(!1, "\\\\")), t.gullet.endGroup(), t.gullet.beginGroup();
    var n = t.fetch().text;
    if (n === "&" || n === "\\\\")
      t.consume();
    else if (n === "\\end") {
      e[e.length - 1].length === 0 && e.pop();
      break;
    } else
      throw new re("Expected \\\\ or \\cr or \\end", t.nextToken);
  }
  for (var s = [], o = [s], l = 0; l < e.length; l++) {
    for (var c = e[l], d = r4(), p = 0; p < c.length; p++)
      if (!n4(c[p]))
        d.body.push(c[p]);
      else {
        s.push(d), p += 1;
        var g = ml(c[p]).text, y = new Array(2);
        if (y[0] = {
          type: "ordgroup",
          mode: "math",
          body: []
        }, y[1] = {
          type: "ordgroup",
          mode: "math",
          body: []
        }, !"=|.".includes(g)) if ("<>AV".includes(g))
          for (var w = 0; w < 2; w++) {
            for (var S = !0, z = p + 1; z < c.length; z++) {
              if (Ew(c[z], g)) {
                S = !1, p = z;
                break;
              }
              if (n4(c[z]))
                throw new re("Missing a " + g + " character to complete a CD arrow.", c[z]);
              y[w].body.push(c[z]);
            }
            if (S)
              throw new re("Missing a " + g + " character to complete a CD arrow.", c[p]);
          }
        else
          throw new re('Expected one of "<>AV=|." after @', c[p]);
        var A = Dw(g, y, t), P = {
          type: "styling",
          body: [A],
          mode: "math",
          style: "display",
          // CD is always displaystyle.
          resetFont: !0
        };
        s.push(P), d = r4();
      }
    l % 2 === 0 ? s.push(d) : s.shift(), s = [], o.push(s);
  }
  t.gullet.endGroup(), t.gullet.endGroup();
  var D = new Array(o[0].length).fill({
    type: "align",
    align: "c",
    pregap: 0.25,
    // CD package sets \enskip between columns.
    postgap: 0.25
    // So pre and post each get half an \enskip, i.e. 0.25em.
  });
  return {
    type: "array",
    mode: "math",
    body: o,
    arraystretch: 1,
    addJot: !0,
    rowGaps: [null],
    cols: D,
    colSeparationType: "CD",
    hLinesBeforeRow: new Array(o.length + 1).fill([])
  };
}
ue({
  type: "cdlabel",
  names: ["\\\\cdleft", "\\\\cdright"],
  numArgs: 1,
  handler(t, e) {
    var n = t.parser, s = t.funcName;
    return {
      type: "cdlabel",
      mode: n.mode,
      side: s.slice(4),
      label: e[0]
    };
  },
  htmlBuilder(t, e) {
    var n = e.havingStyle(e.style.sup()), s = Fs(We(t.label, n, e), e);
    return s.classes.push("cd-label-" + t.side), s.style.bottom = ae(0.8 - s.depth), s.height = 0, s.depth = 0, s;
  },
  mathmlBuilder(t, e) {
    var n = new ne("mrow", [Je(t.label, e)]);
    return n = new ne("mpadded", [n]), n.setAttribute("width", "0"), t.side === "left" && n.setAttribute("lspace", "-1width"), n.setAttribute("voffset", "0.7em"), n = new ne("mstyle", [n]), n.setAttribute("displaystyle", "false"), n.setAttribute("scriptlevel", "1"), n;
  }
});
ue({
  type: "cdlabelparent",
  names: ["\\\\cdparent"],
  numArgs: 1,
  handler(t, e) {
    var n = t.parser;
    return {
      type: "cdlabelparent",
      mode: n.mode,
      fragment: e[0]
    };
  },
  htmlBuilder(t, e) {
    var n = Fs(We(t.fragment, e), e);
    return n.classes.push("cd-vert-arrow"), n;
  },
  mathmlBuilder(t, e) {
    return new ne("mrow", [Je(t.fragment, e)]);
  }
});
ue({
  type: "textord",
  names: ["\\@char"],
  numArgs: 1,
  allowedInText: !0,
  handler(t, e) {
    var n = t.parser, s = Be(e[0], "ordgroup"), o = T1(s, "\\@char has non-numeric argument"), l = parseInt(o), c;
    if (isNaN(l))
      throw new re("\\@char has non-numeric argument " + o);
    if (l < 0 || l > 1114111)
      throw new re("\\@char with invalid code point " + o);
    return l <= 65535 ? c = String.fromCharCode(l) : (l -= 65536, c = String.fromCharCode((l >> 10) + 55296, (l & 1023) + 56320)), {
      type: "textord",
      mode: n.mode,
      text: c
    };
  }
});
var Nw = (t, e) => {
  var n = Dt(t.body, e.withColor(t.color), !1);
  return In(n);
}, jw = (t, e) => {
  var n = kr(t.body, e.withColor(t.color)), s = new ne("mstyle", n);
  return s.setAttribute("mathcolor", t.color), s;
};
ue({
  type: "color",
  names: ["\\textcolor"],
  numArgs: 2,
  allowedInText: !0,
  argTypes: ["color", "original"],
  handler(t, e) {
    var n = t.parser, s = Be(e[0], "color-token").color, o = e[1];
    return {
      type: "color",
      mode: n.mode,
      color: s,
      body: wt(o)
    };
  },
  htmlBuilder: Nw,
  mathmlBuilder: jw
});
ue({
  type: "color",
  names: ["\\color"],
  numArgs: 1,
  allowedInText: !0,
  argTypes: ["color"],
  handler(t, e) {
    var n = t.parser, s = t.breakOnTokenText, o = Be(e[0], "color-token").color;
    n.gullet.macros.set("\\current@color", o);
    var l = n.parseExpression(!0, s);
    return {
      type: "color",
      mode: n.mode,
      color: o,
      body: l
    };
  }
});
ue({
  type: "cr",
  names: ["\\\\"],
  numArgs: 0,
  numOptionalArgs: 0,
  allowedInText: !0,
  handler(t) {
    var e = t.parser, n = e.gullet.future().text === "[" ? e.parseSizeGroup(!0) : null, s = !e.settings.displayMode || !dr({
      strict: e.settings.strict,
      errorCode: "newLineInDisplayMode",
      errorMsg: "In LaTeX, \\\\ or \\newline does nothing in display mode",
      report: !1
    });
    return {
      type: "cr",
      mode: e.mode,
      newLine: s,
      size: n && Be(n, "size").value
    };
  },
  // The following builders are called only at the top level,
  // not within tabular/array environments.
  htmlBuilder(t, e) {
    var n = Q(["mspace"], [], e);
    return t.newLine && (n.classes.push("katex-newline"), t.size && (n.style.marginTop = ae(pt(t.size, e)))), n;
  },
  mathmlBuilder(t, e) {
    var n = new ne("mspace");
    return t.newLine && (n.setAttribute("linebreak", "newline"), t.size && n.setAttribute("height", ae(pt(t.size, e)))), n;
  }
});
var Nd = {
  "\\global": "\\global",
  "\\long": "\\\\globallong",
  "\\\\globallong": "\\\\globallong",
  "\\def": "\\gdef",
  "\\gdef": "\\gdef",
  "\\edef": "\\xdef",
  "\\xdef": "\\xdef",
  "\\let": "\\\\globallet",
  "\\futurelet": "\\\\globalfuture"
}, v3 = (t) => {
  var e = t.text;
  if (/^(?:[\\{}$&#^_]|EOF)$/.test(e))
    throw new re("Expected a control sequence", t);
  return e;
}, Rw = (t) => {
  var e = t.gullet.popToken();
  return e.text === "=" && (e = t.gullet.popToken(), e.text === " " && (e = t.gullet.popToken())), e;
}, y3 = (t, e, n, s) => {
  var o = t.gullet.macros.get(n.text);
  o == null && (n.noexpand = !0, o = {
    tokens: [n],
    numArgs: 0,
    // reproduce the same behavior in expansion
    unexpandable: !t.gullet.isExpandable(n.text)
  }), t.gullet.macros.set(e, o, s);
};
ue({
  type: "internal",
  names: [
    "\\global",
    "\\long",
    "\\\\globallong"
    // can’t be entered directly
  ],
  numArgs: 0,
  allowedInText: !0,
  handler(t) {
    var e = t.parser, n = t.funcName;
    e.consumeSpaces();
    var s = e.fetch();
    if (Nd[s.text])
      return (n === "\\global" || n === "\\\\globallong") && (s.text = Nd[s.text]), Be(e.parseFunction(), "internal");
    throw new re("Invalid token after macro prefix", s);
  }
});
ue({
  type: "internal",
  names: ["\\def", "\\gdef", "\\edef", "\\xdef"],
  numArgs: 0,
  allowedInText: !0,
  primitive: !0,
  handler(t) {
    var e = t.parser, n = t.funcName, s = e.gullet.popToken(), o = s.text;
    if (/^(?:[\\{}$&#^_]|EOF)$/.test(o))
      throw new re("Expected a control sequence", s);
    for (var l = 0, c, d = [[]]; e.gullet.future().text !== "{"; )
      if (s = e.gullet.popToken(), s.text === "#") {
        if (e.gullet.future().text === "{") {
          c = e.gullet.future(), d[l].push("{");
          break;
        }
        if (s = e.gullet.popToken(), !/^[1-9]$/.test(s.text))
          throw new re('Invalid argument number "' + s.text + '"');
        if (parseInt(s.text) !== l + 1)
          throw new re('Argument number "' + s.text + '" out of order');
        l++, d.push([]);
      } else {
        if (s.text === "EOF")
          throw new re("Expected a macro definition");
        d[l].push(s.text);
      }
    var p = e.gullet.consumeArg(), g = p.tokens;
    return c && g.unshift(c), (n === "\\edef" || n === "\\xdef") && (g = e.gullet.expandTokens(g), g.reverse()), e.gullet.macros.set(o, {
      tokens: g,
      numArgs: l,
      delimiters: d
    }, n === Nd[n]), {
      type: "internal",
      mode: e.mode
    };
  }
});
ue({
  type: "internal",
  names: [
    "\\let",
    "\\\\globallet"
    // can’t be entered directly
  ],
  numArgs: 0,
  allowedInText: !0,
  primitive: !0,
  handler(t) {
    var e = t.parser, n = t.funcName, s = v3(e.gullet.popToken());
    e.gullet.consumeSpaces();
    var o = Rw(e);
    return y3(e, s, o, n === "\\\\globallet"), {
      type: "internal",
      mode: e.mode
    };
  }
});
ue({
  type: "internal",
  names: [
    "\\futurelet",
    "\\\\globalfuture"
    // can’t be entered directly
  ],
  numArgs: 0,
  allowedInText: !0,
  primitive: !0,
  handler(t) {
    var e = t.parser, n = t.funcName, s = v3(e.gullet.popToken()), o = e.gullet.popToken(), l = e.gullet.popToken();
    return y3(e, s, l, n === "\\\\globalfuture"), e.gullet.pushToken(l), e.gullet.pushToken(o), {
      type: "internal",
      mode: e.mode
    };
  }
});
var Fa = function(e, n, s) {
  var o = ut.math[e] && ut.math[e].replace, l = b1(o || e, n, s);
  if (!l)
    throw new Error("Unsupported symbol " + e + " and font size " + n + ".");
  return l;
}, M1 = function(e, n, s, o) {
  var l = s.havingBaseStyle(n), c = Q(o.concat(l.sizingClasses(s)), [e], s), d = l.sizeMultiplier / s.sizeMultiplier;
  return c.height *= d, c.depth *= d, c.maxFontSize = l.sizeMultiplier, c;
}, x3 = function(e, n, s) {
  var o = n.havingBaseStyle(s), l = (1 - n.sizeMultiplier / o.sizeMultiplier) * n.fontMetrics().axisHeight;
  e.classes.push("delimcenter"), e.style.top = ae(l), e.height -= l, e.depth += l;
}, Lw = function(e, n, s, o, l, c) {
  var d = Xt(e, "Main-Regular", l, o), p = M1(d, n, o, c);
  return x3(p, o, n), p;
}, Iw = function(e, n, s, o) {
  return Xt(e, "Size" + n + "-Regular", s, o);
}, w3 = function(e, n, s, o, l, c) {
  var d = Iw(e, n, l, o), p = M1(Q(["delimsizing", "size" + n], [d], o), Ee.TEXT, o, c);
  return s && x3(p, o, Ee.TEXT), p;
}, Ic = function(e, n, s, o) {
  var l;
  n === "Size1-Regular" ? l = "delim-size1" : l = "delim-size4";
  var c = Q(["delimsizinginner", l], [Q([], [Xt(e, n, s, o)])]);
  return {
    type: "elem",
    elem: c
  };
}, Bc = function(e, n, s) {
  var o = an["Size4-Regular"][e.charCodeAt(0)] ? an["Size4-Regular"][e.charCodeAt(0)][4] : an["Size1-Regular"][e.charCodeAt(0)][4], l = new mi("inner", Ox(e, Math.round(1e3 * n))), c = new Nn([l], {
    width: ae(o),
    height: ae(n),
    // Override CSS rule `.katex svg { width: 100% }`
    style: "width:" + ae(o),
    viewBox: "0 0 " + 1e3 * o + " " + Math.round(1e3 * n),
    preserveAspectRatio: "xMinYMin"
  }), d = gi([], [c], s);
  return d.height = n, d.style.height = ae(n), d.style.width = ae(o), {
    type: "elem",
    elem: d
  };
}, jd = 8e-3, M0 = {
  type: "kern",
  size: -1 * jd
}, Bw = /* @__PURE__ */ new Set(["|", "\\lvert", "\\rvert", "\\vert"]), Ow = /* @__PURE__ */ new Set(["\\|", "\\lVert", "\\rVert", "\\Vert"]), b3 = function(e, n, s, o, l, c) {
  var d, p, g, y, w = "", S = 0;
  d = g = y = e, p = null;
  var z = "Size1-Regular";
  e === "\\uparrow" ? g = y = "⏐" : e === "\\Uparrow" ? g = y = "‖" : e === "\\downarrow" ? d = g = "⏐" : e === "\\Downarrow" ? d = g = "‖" : e === "\\updownarrow" ? (d = "\\uparrow", g = "⏐", y = "\\downarrow") : e === "\\Updownarrow" ? (d = "\\Uparrow", g = "‖", y = "\\Downarrow") : Bw.has(e) ? (g = "∣", w = "vert", S = 333) : Ow.has(e) ? (g = "∥", w = "doublevert", S = 556) : e === "[" || e === "\\lbrack" ? (d = "⎡", g = "⎢", y = "⎣", z = "Size4-Regular", w = "lbrack", S = 667) : e === "]" || e === "\\rbrack" ? (d = "⎤", g = "⎥", y = "⎦", z = "Size4-Regular", w = "rbrack", S = 667) : e === "\\lfloor" || e === "⌊" ? (g = d = "⎢", y = "⎣", z = "Size4-Regular", w = "lfloor", S = 667) : e === "\\lceil" || e === "⌈" ? (d = "⎡", g = y = "⎢", z = "Size4-Regular", w = "lceil", S = 667) : e === "\\rfloor" || e === "⌋" ? (g = d = "⎥", y = "⎦", z = "Size4-Regular", w = "rfloor", S = 667) : e === "\\rceil" || e === "⌉" ? (d = "⎤", g = y = "⎥", z = "Size4-Regular", w = "rceil", S = 667) : e === "(" || e === "\\lparen" ? (d = "⎛", g = "⎜", y = "⎝", z = "Size4-Regular", w = "lparen", S = 875) : e === ")" || e === "\\rparen" ? (d = "⎞", g = "⎟", y = "⎠", z = "Size4-Regular", w = "rparen", S = 875) : e === "\\{" || e === "\\lbrace" ? (d = "⎧", p = "⎨", y = "⎩", g = "⎪", z = "Size4-Regular") : e === "\\}" || e === "\\rbrace" ? (d = "⎫", p = "⎬", y = "⎭", g = "⎪", z = "Size4-Regular") : e === "\\lgroup" || e === "⟮" ? (d = "⎧", y = "⎩", g = "⎪", z = "Size4-Regular") : e === "\\rgroup" || e === "⟯" ? (d = "⎫", y = "⎭", g = "⎪", z = "Size4-Regular") : e === "\\lmoustache" || e === "⎰" ? (d = "⎧", y = "⎭", g = "⎪", z = "Size4-Regular") : (e === "\\rmoustache" || e === "⎱") && (d = "⎫", y = "⎩", g = "⎪", z = "Size4-Regular");
  var A = Fa(d, z, l), P = A.height + A.depth, D = Fa(g, z, l), q = D.height + D.depth, H = Fa(y, z, l), U = H.height + H.depth, _ = 0, Z = 1;
  if (p !== null) {
    var ee = Fa(p, z, l);
    _ = ee.height + ee.depth, Z = 2;
  }
  var L = P + U + _, O = Math.max(0, Math.ceil((n - L) / (Z * q))), se = L + O * Z * q, le = o.fontMetrics().axisHeight;
  s && (le *= o.sizeMultiplier);
  var Pe = se / 2 - le, Te = [];
  if (w.length > 0) {
    var Ne = se - P - U, qe = Math.round(se * 1e3), He = Fx(w, Math.round(Ne * 1e3)), Ye = new mi(w, He), Se = ae(S / 1e3), te = ae(qe / 1e3), me = new Nn([Ye], {
      width: Se,
      height: te,
      viewBox: "0 0 " + S + " " + qe
    }), oe = gi([], [me], o);
    oe.height = qe / 1e3, oe.style.width = Se, oe.style.height = te, Te.push({
      type: "elem",
      elem: oe
    });
  } else {
    if (Te.push(Ic(y, z, l, o)), Te.push(M0), p === null) {
      var I = se - P - U + 2 * jd;
      Te.push(Bc(g, I, o));
    } else {
      var W = (se - P - U - _) / 2 + 2 * jd;
      Te.push(Bc(g, W, o)), Te.push(M0), Te.push(Ic(p, z, l, o)), Te.push(M0), Te.push(Bc(g, W, o));
    }
    Te.push(M0), Te.push(Ic(d, z, l, o));
  }
  var xe = o.havingBaseStyle(Ee.TEXT), Ae = Ge({
    positionType: "bottom",
    positionData: Pe,
    children: Te
  });
  return M1(Q(["delimsizing", "mult"], [Ae], xe), Ee.TEXT, o, c);
}, Oc = 80, Fc = 0.08, Vc = function(e, n, s, o, l) {
  var c = Bx(e, o, s), d = new mi(e, c), p = new Nn([d], {
    // Note: 1000:1 ratio of viewBox to document em width.
    width: "400em",
    height: ae(n),
    viewBox: "0 0 400000 " + s,
    preserveAspectRatio: "xMinYMin slice"
  });
  return gi(["hide-tail"], [p], l);
}, Fw = function(e, n) {
  var s = n.havingBaseSizing(), o = T3("\\surd", e * s.sizeMultiplier, z3, s), l = s.sizeMultiplier, c = Math.max(0, n.minRuleThickness - n.fontMetrics().sqrtRuleThickness), d, p, g, y, w;
  return o.type === "small" ? (y = 1e3 + 1e3 * c + Oc, e < 1 ? l = 1 : e < 1.4 && (l = 0.7), p = (1 + c + Fc) / l, g = (1 + c) / l, d = Vc("sqrtMain", p, y, c, n), d.style.minWidth = "0.853em", w = 0.833 / l) : o.type === "large" ? (y = (1e3 + Oc) * $a[o.size], g = ($a[o.size] + c) / l, p = ($a[o.size] + c + Fc) / l, d = Vc("sqrtSize" + o.size, p, y, c, n), d.style.minWidth = "1.02em", w = 1 / l) : (p = e + c + Fc, g = e + c, y = Math.floor(1e3 * e + c) + Oc, d = Vc("sqrtTall", p, y, c, n), d.style.minWidth = "0.742em", w = 1.056), d.height = g, d.style.height = ae(p), {
    span: d,
    advanceWidth: w,
    // Calculate the actual line width.
    // This actually should depend on the chosen font -- e.g. \boldmath
    // should use the thicker surd symbols from e.g. KaTeX_Main-Bold, and
    // have thicker rules.
    ruleWidth: (n.fontMetrics().sqrtRuleThickness + c) * l
  };
}, k3 = /* @__PURE__ */ new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "⌊", "⌋", "\\lceil", "\\rceil", "⌈", "⌉", "\\surd"]), Vw = /* @__PURE__ */ new Set(["\\uparrow", "\\downarrow", "\\updownarrow", "\\Uparrow", "\\Downarrow", "\\Updownarrow", "|", "\\|", "\\vert", "\\Vert", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "⟮", "⟯", "\\lmoustache", "\\rmoustache", "⎰", "⎱"]), S3 = /* @__PURE__ */ new Set(["<", ">", "\\langle", "\\rangle", "/", "\\backslash", "\\lt", "\\gt"]), $a = [0, 1.2, 1.8, 2.4, 3], C3 = function(e, n, s, o, l) {
  if (e === "<" || e === "\\lt" || e === "⟨" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "⟩") && (e = "\\rangle"), k3.has(e) || S3.has(e))
    return w3(e, n, !1, s, o, l);
  if (Vw.has(e))
    return b3(e, $a[n], !1, s, o, l);
  throw new re("Illegal delimiter: '" + e + "'");
}, qw = [{
  type: "small",
  style: Ee.SCRIPTSCRIPT
}, {
  type: "small",
  style: Ee.SCRIPT
}, {
  type: "small",
  style: Ee.TEXT
}, {
  type: "large",
  size: 1
}, {
  type: "large",
  size: 2
}, {
  type: "large",
  size: 3
}, {
  type: "large",
  size: 4
}], Hw = [{
  type: "small",
  style: Ee.SCRIPTSCRIPT
}, {
  type: "small",
  style: Ee.SCRIPT
}, {
  type: "small",
  style: Ee.TEXT
}, {
  type: "stack"
}], z3 = [{
  type: "small",
  style: Ee.SCRIPTSCRIPT
}, {
  type: "small",
  style: Ee.SCRIPT
}, {
  type: "small",
  style: Ee.TEXT
}, {
  type: "large",
  size: 1
}, {
  type: "large",
  size: 2
}, {
  type: "large",
  size: 3
}, {
  type: "large",
  size: 4
}, {
  type: "stack"
}], $w = function(e) {
  if (e.type === "small")
    return "Main-Regular";
  if (e.type === "large")
    return "Size" + e.size + "-Regular";
  if (e.type === "stack")
    return "Size4-Regular";
  var n = e.type;
  throw new Error("Add support for delim type '" + n + "' here.");
}, T3 = function(e, n, s, o) {
  for (var l = Math.min(2, 3 - o.style.size), c = l; c < s.length; c++) {
    var d = s[c];
    if (d.type === "stack")
      break;
    var p = Fa(e, $w(d), "math"), g = p.height + p.depth;
    if (d.type === "small") {
      var y = o.havingBaseStyle(d.style);
      g *= y.sizeMultiplier;
    }
    if (g > n)
      return d;
  }
  return s[s.length - 1];
}, Rd = function(e, n, s, o, l, c) {
  e === "<" || e === "\\lt" || e === "⟨" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "⟩") && (e = "\\rangle");
  var d;
  S3.has(e) ? d = qw : k3.has(e) ? d = z3 : d = Hw;
  var p = T3(e, n, d, o);
  return p.type === "small" ? Lw(e, p.style, s, o, l, c) : p.type === "large" ? w3(e, p.size, s, o, l, c) : b3(e, n, s, o, l, c);
}, qc = function(e, n, s, o, l, c) {
  var d = o.fontMetrics().axisHeight * o.sizeMultiplier, p = 901, g = 5 / o.fontMetrics().ptPerEm, y = Math.max(n - d, s + d), w = Math.max(
    // In real TeX, calculations are done using integral values which are
    // 65536 per pt, or 655360 per em. So, the division here truncates in
    // TeX but doesn't here, producing different results. If we wanted to
    // exactly match TeX's calculation, we could do
    //   Math.floor(655360 * maxDistFromAxis / 500) *
    //    delimiterFactor / 655360
    // (To see the difference, compare
    //    x^{x^{\left(\rule{0.1em}{0.68em}\right)}}
    // in TeX and KaTeX)
    y / 500 * p,
    2 * y - g
  );
  return Rd(e, w, !0, o, l, c);
}, i4 = {
  "\\bigl": {
    mclass: "mopen",
    size: 1
  },
  "\\Bigl": {
    mclass: "mopen",
    size: 2
  },
  "\\biggl": {
    mclass: "mopen",
    size: 3
  },
  "\\Biggl": {
    mclass: "mopen",
    size: 4
  },
  "\\bigr": {
    mclass: "mclose",
    size: 1
  },
  "\\Bigr": {
    mclass: "mclose",
    size: 2
  },
  "\\biggr": {
    mclass: "mclose",
    size: 3
  },
  "\\Biggr": {
    mclass: "mclose",
    size: 4
  },
  "\\bigm": {
    mclass: "mrel",
    size: 1
  },
  "\\Bigm": {
    mclass: "mrel",
    size: 2
  },
  "\\biggm": {
    mclass: "mrel",
    size: 3
  },
  "\\Biggm": {
    mclass: "mrel",
    size: 4
  },
  "\\big": {
    mclass: "mord",
    size: 1
  },
  "\\Big": {
    mclass: "mord",
    size: 2
  },
  "\\bigg": {
    mclass: "mord",
    size: 3
  },
  "\\Bigg": {
    mclass: "mord",
    size: 4
  }
}, _w = /* @__PURE__ */ new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "⌊", "⌋", "\\lceil", "\\rceil", "⌈", "⌉", "<", ">", "\\langle", "⟨", "\\rangle", "⟩", "\\lt", "\\gt", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "⟮", "⟯", "\\lmoustache", "\\rmoustache", "⎰", "⎱", "/", "\\backslash", "|", "\\vert", "\\|", "\\Vert", "\\uparrow", "\\Uparrow", "\\downarrow", "\\Downarrow", "\\updownarrow", "\\Updownarrow", "."]);
function s4(t) {
  return "isMiddle" in t;
}
function yl(t, e) {
  var n = gl(t);
  if (n && _w.has(n.text))
    return n;
  throw n ? new re("Invalid delimiter '" + n.text + "' after '" + e.funcName + "'", t) : new re("Invalid delimiter type '" + t.type + "'", t);
}
ue({
  type: "delimsizing",
  names: ["\\bigl", "\\Bigl", "\\biggl", "\\Biggl", "\\bigr", "\\Bigr", "\\biggr", "\\Biggr", "\\bigm", "\\Bigm", "\\biggm", "\\Biggm", "\\big", "\\Big", "\\bigg", "\\Bigg"],
  numArgs: 1,
  argTypes: ["primitive"],
  handler: (t, e) => {
    var n = yl(to(e[0]), t);
    return {
      type: "delimsizing",
      mode: t.parser.mode,
      size: i4[t.funcName].size,
      mclass: i4[t.funcName].mclass,
      delim: n.text
    };
  },
  htmlBuilder: (t, e) => t.delim === "." ? Q([t.mclass]) : C3(t.delim, t.size, e, t.mode, [t.mclass]),
  mathmlBuilder: (t) => {
    var e = [];
    t.delim !== "." && e.push(Ir(t.delim, t.mode));
    var n = new ne("mo", e);
    t.mclass === "mopen" || t.mclass === "mclose" ? n.setAttribute("fence", "true") : n.setAttribute("fence", "false"), n.setAttribute("stretchy", "true");
    var s = ae($a[t.size]);
    return n.setAttribute("minsize", s), n.setAttribute("maxsize", s), n;
  }
});
function a4(t) {
  if (!t.body)
    throw new Error("Bug: The leftright ParseNode wasn't fully parsed.");
}
ue({
  type: "leftright-right",
  names: ["\\right"],
  numArgs: 1,
  primitive: !0,
  handler: (t, e) => {
    var n = t.parser.gullet.macros.get("\\current@color");
    if (n && typeof n != "string")
      throw new re("\\current@color set to non-string in \\right");
    return {
      type: "leftright-right",
      mode: t.parser.mode,
      delim: yl(e[0], t).text,
      color: n
      // undefined if not set via \color
    };
  }
});
ue({
  type: "leftright",
  names: ["\\left"],
  numArgs: 1,
  primitive: !0,
  handler: (t, e) => {
    var n = yl(e[0], t), s = t.parser;
    ++s.leftrightDepth;
    var o = s.parseExpression(!1);
    --s.leftrightDepth, s.expect("\\right", !1);
    var l = Be(s.parseFunction(), "leftright-right");
    return {
      type: "leftright",
      mode: s.mode,
      body: o,
      left: n.text,
      right: l.delim,
      rightColor: l.color
    };
  },
  htmlBuilder: (t, e) => {
    a4(t);
    for (var n = Dt(t.body, e, !0, ["mopen", "mclose"]), s = 0, o = 0, l = !1, c = 0; c < n.length; c++) {
      var d = n[c];
      s4(d) ? l = !0 : (s = Math.max(n[c].height, s), o = Math.max(n[c].depth, o));
    }
    s *= e.sizeMultiplier, o *= e.sizeMultiplier;
    var p;
    if (t.left === "." ? p = ro(e, ["mopen"]) : p = qc(t.left, s, o, e, t.mode, ["mopen"]), n.unshift(p), l)
      for (var g = 1; g < n.length; g++) {
        var y = n[g];
        if (s4(y)) {
          var w = y.isMiddle;
          n[g] = qc(w.delim, s, o, w.options, t.mode, []);
        }
      }
    var S;
    if (t.right === ".")
      S = ro(e, ["mclose"]);
    else {
      var z = t.rightColor ? e.withColor(t.rightColor) : e;
      S = qc(t.right, s, o, z, t.mode, ["mclose"]);
    }
    return n.push(S), Q(["minner"], n, e);
  },
  mathmlBuilder: (t, e) => {
    a4(t);
    var n = kr(t.body, e);
    if (t.left !== ".") {
      var s = new ne("mo", [Ir(t.left, t.mode)]);
      s.setAttribute("fence", "true"), n.unshift(s);
    }
    if (t.right !== ".") {
      var o = new ne("mo", [Ir(t.right, t.mode)]);
      o.setAttribute("fence", "true"), t.rightColor && o.setAttribute("mathcolor", t.rightColor), n.push(o);
    }
    return C1(n);
  }
});
ue({
  type: "middle",
  names: ["\\middle"],
  numArgs: 1,
  primitive: !0,
  handler: (t, e) => {
    var n = yl(e[0], t);
    if (!t.parser.leftrightDepth)
      throw new re("\\middle without preceding \\left", n);
    return {
      type: "middle",
      mode: t.parser.mode,
      delim: n.text
    };
  },
  htmlBuilder: (t, e) => {
    var n;
    return t.delim === "." ? n = ro(e, []) : (n = C3(t.delim, 1, e, t.mode, []), n.isMiddle = {
      delim: t.delim,
      options: e
    }), n;
  },
  mathmlBuilder: (t, e) => {
    var n = t.delim === "\\vert" || t.delim === "|" ? Ir("|", "text") : Ir(t.delim, t.mode), s = new ne("mo", [n]);
    return s.setAttribute("fence", "true"), s.setAttribute("lspace", "0.05em"), s.setAttribute("rspace", "0.05em"), s;
  }
});
var Uw = (t, e) => {
  var n = Fs(We(t.body, e), e), s = t.label.slice(1), o = e.sizeMultiplier, l, c, d = Rn(t.body);
  if (s === "sout")
    l = Q(["katex-stretchy", "katex-sout"]), l.height = e.fontMetrics().defaultRuleThickness / o, c = -0.5 * e.fontMetrics().xHeight;
  else if (s === "phase") {
    var p = pt({
      number: 0.6,
      unit: "pt"
    }, e), g = pt({
      number: 0.35,
      unit: "ex"
    }, e), y = e.havingBaseSizing();
    o = o / y.sizeMultiplier;
    var w = n.height + n.depth + p + g;
    n.style.paddingLeft = ae(w / 2 + p);
    var S = Math.floor(1e3 * w * o), z = Lx(S), A = new Nn([new mi("phase", z)], {
      width: "400em",
      height: ae(S / 1e3),
      viewBox: "0 0 400000 " + S,
      preserveAspectRatio: "xMinYMin slice"
    });
    l = gi(["hide-tail"], [A], e), l.style.height = ae(w), c = n.depth + p + g;
  } else {
    /cancel/.test(s) ? d || n.classes.push("cancel-pad") : s === "angl" ? n.classes.push("anglpad") : n.classes.push("boxpad");
    var P, D, q = 0;
    /box/.test(s) ? (q = Math.max(
      e.fontMetrics().fboxrule,
      // default
      e.minRuleThickness
    ), P = e.fontMetrics().fboxsep + (s === "colorbox" ? 0 : q), D = P) : s === "angl" ? (q = Math.max(e.fontMetrics().defaultRuleThickness, e.minRuleThickness), P = 4 * q, D = Math.max(0, 0.25 - n.depth)) : (P = d ? 0.2 : 0, D = P), l = yw(n, s, P, D, e), /fbox|boxed|fcolorbox/.test(s) ? (l.style.borderStyle = "solid", l.style.borderWidth = ae(q)) : s === "angl" && q !== 0.049 && (l.style.borderTopWidth = ae(q), l.style.borderRightWidth = ae(q)), c = n.depth + D, t.backgroundColor && (l.style.backgroundColor = t.backgroundColor, t.borderColor && (l.style.borderColor = t.borderColor));
  }
  var H;
  if (t.backgroundColor)
    H = Ge({
      positionType: "individualShift",
      children: [
        // Put the color background behind inner;
        {
          type: "elem",
          elem: l,
          shift: c
        },
        {
          type: "elem",
          elem: n,
          shift: 0
        }
      ]
    });
  else {
    var U = /cancel|phase/.test(s) ? ["svg-align"] : [];
    H = Ge({
      positionType: "individualShift",
      children: [
        // Write the \cancel stroke on top of inner.
        {
          type: "elem",
          elem: n,
          shift: 0
        },
        {
          type: "elem",
          elem: l,
          shift: c,
          wrapperClasses: U
        }
      ]
    });
  }
  return /cancel/.test(s) && (H.height = n.height, H.depth = n.depth), /cancel/.test(s) && !d ? Q(["mord", "cancel-lap"], [H], e) : Q(["mord"], [H], e);
}, Ww = (t, e) => {
  var n, s = new ne(t.label.includes("colorbox") ? "mpadded" : "menclose", [Je(t.body, e)]);
  switch (t.label) {
    case "\\cancel":
      s.setAttribute("notation", "updiagonalstrike");
      break;
    case "\\bcancel":
      s.setAttribute("notation", "downdiagonalstrike");
      break;
    case "\\phase":
      s.setAttribute("notation", "phasorangle");
      break;
    case "\\sout":
      s.setAttribute("notation", "horizontalstrike");
      break;
    case "\\fbox":
      s.setAttribute("notation", "box");
      break;
    case "\\angl":
      s.setAttribute("notation", "actuarial");
      break;
    case "\\fcolorbox":
    case "\\colorbox":
      if (n = e.fontMetrics().fboxsep * e.fontMetrics().ptPerEm, s.setAttribute("width", "+" + 2 * n + "pt"), s.setAttribute("height", "+" + 2 * n + "pt"), s.setAttribute("lspace", n + "pt"), s.setAttribute("voffset", n + "pt"), t.label === "\\fcolorbox") {
        var o = Math.max(
          e.fontMetrics().fboxrule,
          // default
          e.minRuleThickness
        );
        s.setAttribute("style", "border: " + ae(o) + " solid " + t.borderColor);
      }
      break;
    case "\\xcancel":
      s.setAttribute("notation", "updiagonalstrike downdiagonalstrike");
      break;
  }
  return t.backgroundColor && s.setAttribute("mathbackground", t.backgroundColor), s;
};
ue({
  type: "enclose",
  names: ["\\colorbox"],
  numArgs: 2,
  allowedInText: !0,
  argTypes: ["color", "hbox"],
  handler(t, e, n) {
    var s = t.parser, o = t.funcName, l = Be(e[0], "color-token").color, c = e[1];
    return {
      type: "enclose",
      mode: s.mode,
      label: o,
      backgroundColor: l,
      body: c
    };
  },
  htmlBuilder: Uw,
  mathmlBuilder: Ww
});
ue({
  type: "enclose",
  names: ["\\fcolorbox"],
  numArgs: 3,
  allowedInText: !0,
  argTypes: ["color", "color", "hbox"],
  handler(t, e, n) {
    var s = t.parser, o = t.funcName, l = Be(e[0], "color-token").color, c = Be(e[1], "color-token").color, d = e[2];
    return {
      type: "enclose",
      mode: s.mode,
      label: o,
      backgroundColor: c,
      borderColor: l,
      body: d
    };
  }
});
ue({
  type: "enclose",
  names: ["\\fbox"],
  numArgs: 1,
  argTypes: ["hbox"],
  allowedInText: !0,
  handler(t, e) {
    var n = t.parser;
    return {
      type: "enclose",
      mode: n.mode,
      label: "\\fbox",
      body: e[0]
    };
  }
});
ue({
  type: "enclose",
  names: ["\\cancel", "\\bcancel", "\\xcancel", "\\phase"],
  numArgs: 1,
  handler(t, e) {
    var n = t.parser, s = t.funcName, o = e[0];
    return {
      type: "enclose",
      mode: n.mode,
      label: s,
      body: o
    };
  }
});
ue({
  type: "enclose",
  names: ["\\sout"],
  numArgs: 1,
  allowedInText: !0,
  handler(t, e) {
    var n = t.parser, s = t.funcName;
    n.mode === "math" && dr({
      strict: n.settings.strict,
      errorCode: "mathVsSout",
      errorMsg: "LaTeX's \\sout works only in text mode",
      report: !0
    });
    var o = e[0];
    return {
      type: "enclose",
      mode: n.mode,
      label: s,
      body: o
    };
  }
});
ue({
  type: "enclose",
  names: ["\\angl"],
  numArgs: 1,
  argTypes: ["hbox"],
  allowedInText: !1,
  handler(t, e) {
    var n = t.parser;
    return {
      type: "enclose",
      mode: n.mode,
      label: "\\angl",
      body: e[0]
    };
  }
});
var M3 = {};
function ln(t) {
  for (var e = t.type, n = t.names, s = t.props, o = t.handler, l = t.htmlBuilder, c = t.mathmlBuilder, d = {
    type: e,
    numArgs: s.numArgs || 0,
    allowedInText: !1,
    numOptionalArgs: 0,
    handler: o
  }, p = 0; p < n.length; ++p)
    M3[n[p]] = d;
  l && (Ja[e] = l), c && (eo[e] = c);
}
var A3 = {};
function C(t, e) {
  A3[t] = e;
}
class cr {
  // End offset, zero-based exclusive.
  constructor(e, n, s) {
    this.lexer = void 0, this.start = void 0, this.end = void 0, this.lexer = e, this.start = n, this.end = s;
  }
  /**
   * Merges two `SourceLocation`s from location providers, given they are
   * provided in order of appearance.
   * - Returns the first one's location if only the first is provided.
   * - Returns a merged range of the first and the last if both are provided
   *   and their lexers match.
   * - Otherwise, returns null.
   */
  static range(e, n) {
    return n ? !e || !e.loc || !n.loc || e.loc.lexer !== n.loc.lexer ? null : new cr(e.loc.lexer, e.loc.start, n.loc.end) : e && e.loc;
  }
}
class xr {
  // used in \noexpand
  constructor(e, n) {
    this.text = void 0, this.loc = void 0, this.noexpand = void 0, this.treatAsRelax = void 0, this.text = e, this.loc = n;
  }
  /**
   * Given a pair of tokens (this and endToken), compute a `Token` encompassing
   * the whole input range enclosed by these two.
   */
  range(e, n) {
    return new xr(n, cr.range(this, e));
  }
}
function o4(t) {
  var e = [];
  t.consumeSpaces();
  var n = t.fetch().text;
  for (n === "\\relax" && (t.consume(), t.consumeSpaces(), n = t.fetch().text); n === "\\hline" || n === "\\hdashline"; )
    t.consume(), e.push(n === "\\hdashline"), t.consumeSpaces(), n = t.fetch().text;
  return e;
}
var xl = (t) => {
  var e = t.parser.settings;
  if (!e.displayMode)
    throw new re("{" + t.envName + "} can be used only in display mode.");
}, Gw = /* @__PURE__ */ new Set(["gather", "gather*"]);
function A1(t) {
  if (!t.includes("ed"))
    return !t.includes("*");
}
function xi(t, e, n) {
  var s = e.hskipBeforeAndAfter, o = e.addJot, l = e.cols, c = e.arraystretch, d = e.colSeparationType, p = e.autoTag, g = e.singleRow, y = e.emptySingleRow, w = e.maxNumCols, S = e.leqno;
  if (t.gullet.beginGroup(), g || t.gullet.macros.set("\\cr", "\\\\\\relax"), !c) {
    var z = t.gullet.expandMacroAsText("\\arraystretch");
    if (z == null)
      c = 1;
    else if (c = parseFloat(z), !c || c < 0)
      throw new re("Invalid \\arraystretch: " + z);
  }
  t.gullet.beginGroup();
  var A = [], P = [A], D = [], q = [], H = p != null ? [] : void 0;
  function U() {
    p && t.gullet.macros.set("\\@eqnsw", "1", !0);
  }
  function _() {
    H && (t.gullet.macros.get("\\df@tag") ? (H.push(t.subparse([new xr("\\df@tag")])), t.gullet.macros.set("\\df@tag", void 0, !0)) : H.push(!!p && t.gullet.macros.get("\\@eqnsw") === "1"));
  }
  for (U(), q.push(o4(t)); ; ) {
    var Z = t.parseExpression(!1, g ? "\\end" : "\\\\");
    t.gullet.endGroup(), t.gullet.beginGroup();
    var ee = {
      type: "ordgroup",
      mode: t.mode,
      body: Z
    };
    n && (ee = {
      type: "styling",
      mode: t.mode,
      style: n,
      resetFont: !0,
      body: [ee]
    }), A.push(ee);
    var L = t.fetch().text;
    if (L === "&") {
      if (w && A.length === w) {
        if (g || d)
          throw new re("Too many tab characters: &", t.nextToken);
        dr({
          strict: t.settings.strict,
          errorCode: "textEnv",
          errorMsg: "Too few columns specified in the {array} column argument.",
          report: !0
        });
      }
      t.consume();
    } else if (L === "\\end") {
      _(), A.length === 1 && ee.type === "styling" && ee.body.length === 1 && ee.body[0].type === "ordgroup" && ee.body[0].body.length === 0 && (P.length > 1 || !y) && !Array.isArray(H?.[H.length - 1]) && !(p && H?.[H.length - 1] === !0) && P.pop(), q.length < P.length + 1 && q.push([]);
      break;
    } else if (L === "\\\\") {
      t.consume();
      var O = void 0;
      t.gullet.future().text !== " " && (O = t.parseSizeGroup(!0)), D.push(O ? O.value : null), _(), q.push(o4(t)), A = [], P.push(A), U();
    } else
      throw new re("Expected & or \\\\ or \\cr or \\end", t.nextToken);
  }
  return t.gullet.endGroup(), t.gullet.endGroup(), {
    type: "array",
    mode: t.mode,
    addJot: o,
    arraystretch: c,
    body: P,
    cols: l,
    rowGaps: D,
    hskipBeforeAndAfter: s,
    hLinesBeforeRow: q,
    colSeparationType: d,
    tags: H,
    leqno: S
  };
}
function E1(t) {
  return t.slice(0, 1) === "d" ? "display" : "text";
}
var un = function(e, n) {
  var s, o, l = e.body.length, c = e.hLinesBeforeRow, d = 0, p = new Array(l), g = [], y = Math.max(
    // From LaTeX \showthe\arrayrulewidth. Equals 0.04 em.
    n.fontMetrics().arrayRuleWidth,
    n.minRuleThickness
  ), w = 1 / n.fontMetrics().ptPerEm, S = 5 * w;
  if (e.colSeparationType && e.colSeparationType === "small") {
    var z = n.havingStyle(Ee.SCRIPT).sizeMultiplier;
    S = 0.2778 * (z / n.sizeMultiplier);
  }
  var A = e.colSeparationType === "CD" ? pt({
    number: 3,
    unit: "ex"
  }, n) : 12 * w, P = 3 * w, D = e.arraystretch * A, q = 0.7 * D, H = 0.3 * D, U = 0;
  function _(zr) {
    for (var Or = 0; Or < zr.length; ++Or)
      Or > 0 && (U += 0.25), g.push({
        pos: U,
        isDashed: zr[Or]
      });
  }
  for (_(c[0]), s = 0; s < e.body.length; ++s) {
    var Z = e.body[s], ee = q, L = H;
    d < Z.length && (d = Z.length);
    var O = {
      cells: new Array(Z.length),
      height: 0,
      depth: 0,
      pos: 0
    };
    for (o = 0; o < Z.length; ++o) {
      var se = We(Z[o], n);
      L < se.depth && (L = se.depth), ee < se.height && (ee = se.height), O.cells[o] = se;
    }
    var le = e.rowGaps[s], Pe = 0;
    le && (Pe = pt(le, n), Pe > 0 && (Pe += H, L < Pe && (L = Pe), Pe = 0)), e.addJot && s < e.body.length - 1 && (L += P), O.height = ee, O.depth = L, U += ee, O.pos = U, U += L + Pe, p[s] = O, _(c[s + 1]);
  }
  var Te = U / 2 + n.fontMetrics().axisHeight, Ne = e.cols || [], qe = [], He, Ye, Se = [];
  if (e.tags && e.tags.some((zr) => zr))
    for (s = 0; s < l; ++s) {
      var te = p[s], me = te.pos - Te, oe = e.tags[s], I = void 0;
      oe === !0 ? I = Q(["eqn-num"], [], n) : oe === !1 ? I = Q([], [], n) : I = Q([], Dt(oe, n, !0), n), I.depth = te.depth, I.height = te.height, Se.push({
        type: "elem",
        elem: I,
        shift: me
      });
    }
  for (
    o = 0, Ye = 0;
    // Continue while either there are more columns or more column
    // descriptions, so trailing separators don't get lost.
    o < d || Ye < Ne.length;
    ++o, ++Ye
  ) {
    for (var W, xe = Ne[Ye], Ae = !0; ((Re = xe) == null ? void 0 : Re.type) === "separator"; ) {
      var Re;
      if (Ae || (He = Q(["arraycolsep"], []), He.style.width = ae(n.fontMetrics().doubleRuleSep), qe.push(He)), xe.separator === "|" || xe.separator === ":") {
        var Oe = xe.separator === "|" ? "solid" : "dashed", je = Q(["vertical-separator"], [], n);
        je.style.height = ae(U), je.style.borderRightWidth = ae(y), je.style.borderRightStyle = Oe, je.style.margin = "0 " + ae(-y / 2);
        var Me = U - Te;
        Me && (je.style.verticalAlign = ae(-Me)), qe.push(je);
      } else
        throw new re("Invalid separator type: " + xe.separator);
      Ye++, xe = Ne[Ye], Ae = !1;
    }
    if (!(o >= d)) {
      var Fe = void 0;
      if (o > 0 || e.hskipBeforeAndAfter) {
        var at, hr;
        Fe = (at = (hr = xe) == null ? void 0 : hr.pregap) != null ? at : S, Fe !== 0 && (He = Q(["arraycolsep"], []), He.style.width = ae(Fe), qe.push(He));
      }
      var dn = [];
      for (s = 0; s < l; ++s) {
        var er = p[s], Sr = er.cells[o];
        if (Sr) {
          var Bn = er.pos - Te;
          Sr.depth = er.depth, Sr.height = er.height, dn.push({
            type: "elem",
            elem: Sr,
            shift: Bn
          });
        }
      }
      var On = Ge({
        positionType: "individualShift",
        children: dn
      }), Ut = Q(["col-align-" + (((W = xe) == null ? void 0 : W.align) || "c")], [On]);
      if (qe.push(Ut), o < d - 1 || e.hskipBeforeAndAfter) {
        var Kr, Br;
        Fe = (Kr = (Br = xe) == null ? void 0 : Br.postgap) != null ? Kr : S, Fe !== 0 && (He = Q(["arraycolsep"], []), He.style.width = ae(Fe), qe.push(He));
      }
    }
  }
  var Wt = Q(["mtable"], qe);
  if (g.length > 0) {
    for (var Cr = Os("katex-hline", n, y), wi = Os("katex-hdashline", n, y), Xr = [{
      type: "elem",
      elem: Wt,
      shift: 0
    }]; g.length > 0; ) {
      var bi = g.pop(), hn = bi.pos - Te;
      bi.isDashed ? Xr.push({
        type: "elem",
        elem: wi,
        shift: hn
      }) : Xr.push({
        type: "elem",
        elem: Cr,
        shift: hn
      });
    }
    Wt = Ge({
      positionType: "individualShift",
      children: Xr
    });
  }
  if (Se.length === 0)
    return Q(["mord"], [Wt], n);
  var ki = Ge({
    positionType: "individualShift",
    children: Se
  }), Si = Q(["katex-tag"], [ki], n);
  return In([Wt, Si]);
}, Yw = {
  c: "center ",
  l: "left ",
  r: "right "
}, cn = function(e, n) {
  for (var s = [], o = new ne("mtd", [], ["mtr-glue"]), l = new ne("mtd", [], ["mml-eqn-num"]), c = 0; c < e.body.length; c++) {
    for (var d = e.body[c], p = [], g = 0; g < d.length; g++)
      p.push(new ne("mtd", [Je(d[g], n)]));
    e.tags && e.tags[c] && (p.unshift(o), p.push(o), e.leqno ? p.unshift(l) : p.push(l)), s.push(new ne("mtr", p));
  }
  var y = new ne("mtable", s), w = e.arraystretch === 0.5 ? 0.1 : 0.16 + e.arraystretch - 1 + (e.addJot ? 0.09 : 0);
  y.setAttribute("rowspacing", ae(w));
  var S = "", z = "";
  if (e.cols && e.cols.length > 0) {
    var A = e.cols, P = "", D = !1, q = 0, H = A.length;
    A[0].type === "separator" && (S += "top ", q = 1), A[A.length - 1].type === "separator" && (S += "bottom ", H -= 1);
    for (var U = q; U < H; U++) {
      var _ = A[U];
      _.type === "align" ? (z += Yw[_.align], D && (P += "none "), D = !0) : _.type === "separator" && D && (P += _.separator === "|" ? "solid " : "dashed ", D = !1);
    }
    y.setAttribute("columnalign", z.trim()), /[sd]/.test(P) && y.setAttribute("columnlines", P.trim());
  }
  if (e.colSeparationType === "align") {
    for (var Z = e.cols || [], ee = "", L = 1; L < Z.length; L++)
      ee += L % 2 ? "0em " : "1em ";
    y.setAttribute("columnspacing", ee.trim());
  } else e.colSeparationType === "alignat" || e.colSeparationType === "gather" ? y.setAttribute("columnspacing", "0em") : e.colSeparationType === "small" ? y.setAttribute("columnspacing", "0.2778em") : e.colSeparationType === "CD" ? y.setAttribute("columnspacing", "0.5em") : y.setAttribute("columnspacing", "1em");
  var O = "", se = e.hLinesBeforeRow;
  S += se[0].length > 0 ? "left " : "", S += se[se.length - 1].length > 0 ? "right " : "";
  for (var le = 1; le < se.length - 1; le++)
    O += se[le].length === 0 ? "none " : se[le][0] ? "dashed " : "solid ";
  return /[sd]/.test(O) && y.setAttribute("rowlines", O.trim()), S !== "" && (y = new ne("menclose", [y]), y.setAttribute("notation", S.trim())), e.arraystretch && e.arraystretch < 1 && (y = new ne("mstyle", [y]), y.setAttribute("scriptlevel", "1")), y;
}, E3 = function(e, n) {
  e.envName.includes("ed") || xl(e);
  var s = [], o = e.envName === "split", l = xi(e.parser, {
    cols: s,
    addJot: !0,
    autoTag: o ? void 0 : A1(e.envName),
    emptySingleRow: !0,
    colSeparationType: e.envName.includes("at") ? "alignat" : "align",
    maxNumCols: o ? 2 : void 0,
    leqno: e.parser.settings.leqno
  }, "display"), c = 0, d = 0, p = {
    type: "ordgroup",
    mode: e.mode,
    body: []
  };
  if (n[0] && n[0].type === "ordgroup") {
    var g = "Number of columns should be a positive integer", y = T1(n[0], g);
    if (!/^[0-9]+$/.test(y) || Number(y) < 1)
      throw new re(g, n[0]);
    c = Number(y), d = c * 2;
  }
  var w = !d;
  l.body.forEach(function(P) {
    for (var D = 1; D < P.length; D += 2) {
      var q = Be(P[D], "styling"), H = Be(q.body[0], "ordgroup");
      H.body.unshift(p);
    }
    if (w)
      d < P.length && (d = P.length);
    else {
      var U = P.length / 2;
      if (c < U)
        throw new re("Too many math in a row: " + ("expected " + c + ", but got " + U), P[0]);
    }
  });
  for (var S = 0; S < d; ++S) {
    var z = "r", A = 0;
    S % 2 === 1 ? z = "l" : S > 0 && w && (A = 1), s[S] = {
      type: "align",
      align: z,
      pregap: A,
      postgap: 0
    };
  }
  return l.colSeparationType = w ? "align" : "alignat", l;
};
ln({
  type: "array",
  names: ["array", "darray"],
  props: {
    numArgs: 1
  },
  handler(t, e) {
    var n = gl(e[0]), s = n ? [e[0]] : Be(e[0], "ordgroup").body, o = s.map(function(c) {
      var d = ml(c), p = d.text;
      if ("lcr".includes(p))
        return {
          type: "align",
          align: p
        };
      if (p === "|")
        return {
          type: "separator",
          separator: "|"
        };
      if (p === ":")
        return {
          type: "separator",
          separator: ":"
        };
      throw new re("Unknown column alignment: " + p, c);
    }), l = {
      cols: o,
      hskipBeforeAndAfter: !0,
      // \@preamble in lttab.dtx
      maxNumCols: o.length
    };
    return xi(t.parser, l, E1(t.envName));
  },
  htmlBuilder: un,
  mathmlBuilder: cn
});
ln({
  type: "array",
  names: ["matrix", "pmatrix", "bmatrix", "Bmatrix", "vmatrix", "Vmatrix", "matrix*", "pmatrix*", "bmatrix*", "Bmatrix*", "vmatrix*", "Vmatrix*"],
  props: {
    numArgs: 0
  },
  handler(t) {
    var e = {
      matrix: null,
      pmatrix: ["(", ")"],
      bmatrix: ["[", "]"],
      Bmatrix: ["\\{", "\\}"],
      vmatrix: ["|", "|"],
      Vmatrix: ["\\Vert", "\\Vert"]
    }[t.envName.replace("*", "")], n = "c", s = {
      hskipBeforeAndAfter: !1,
      cols: [{
        type: "align",
        align: n
      }]
    };
    if (t.envName.charAt(t.envName.length - 1) === "*") {
      var o = t.parser;
      if (o.consumeSpaces(), o.fetch().text === "[") {
        if (o.consume(), o.consumeSpaces(), n = o.fetch().text, !"lcr".includes(n))
          throw new re("Expected l or c or r", o.nextToken);
        o.consume(), o.consumeSpaces(), o.expect("]"), o.consume(), s.cols = [{
          type: "align",
          align: n
        }];
      }
    }
    var l = xi(t.parser, s, E1(t.envName)), c = Math.max(0, ...l.body.map((d) => d.length));
    return l.cols = new Array(c).fill({
      type: "align",
      align: n
    }), e ? {
      type: "leftright",
      mode: t.mode,
      body: [l],
      left: e[0],
      right: e[1],
      rightColor: void 0
      // \right uninfluenced by \color in array
    } : l;
  },
  htmlBuilder: un,
  mathmlBuilder: cn
});
ln({
  type: "array",
  names: ["smallmatrix"],
  props: {
    numArgs: 0
  },
  handler(t) {
    var e = {
      arraystretch: 0.5
    }, n = xi(t.parser, e, "script");
    return n.colSeparationType = "small", n;
  },
  htmlBuilder: un,
  mathmlBuilder: cn
});
ln({
  type: "array",
  names: ["subarray"],
  props: {
    numArgs: 1
  },
  handler(t, e) {
    var n = gl(e[0]), s = n ? [e[0]] : Be(e[0], "ordgroup").body, o = s.map(function(d) {
      var p = ml(d), g = p.text;
      if ("lc".includes(g))
        return {
          type: "align",
          align: g
        };
      throw new re("Unknown column alignment: " + g, d);
    });
    if (o.length > 1)
      throw new re("{subarray} can contain only one column");
    var l = {
      cols: o,
      hskipBeforeAndAfter: !1,
      arraystretch: 0.5
    }, c = xi(t.parser, l, "script");
    if (c.body.length > 0 && c.body[0].length > 1)
      throw new re("{subarray} can contain only one column");
    return c;
  },
  htmlBuilder: un,
  mathmlBuilder: cn
});
ln({
  type: "array",
  names: ["cases", "dcases", "rcases", "drcases"],
  props: {
    numArgs: 0
  },
  handler(t) {
    var e = {
      arraystretch: 1.2,
      cols: [{
        type: "align",
        align: "l",
        pregap: 0,
        // TODO(kevinb) get the current style.
        // For now we use the metrics for TEXT style which is what we were
        // doing before.  Before attempting to get the current style we
        // should look at TeX's behavior especially for \over and matrices.
        postgap: 1
        /* 1em quad */
      }, {
        type: "align",
        align: "l",
        pregap: 0,
        postgap: 0
      }]
    }, n = xi(t.parser, e, E1(t.envName));
    return {
      type: "leftright",
      mode: t.mode,
      body: [n],
      left: t.envName.includes("r") ? "." : "\\{",
      right: t.envName.includes("r") ? "\\}" : ".",
      rightColor: void 0
    };
  },
  htmlBuilder: un,
  mathmlBuilder: cn
});
ln({
  type: "array",
  names: ["align", "align*", "aligned", "split"],
  props: {
    numArgs: 0
  },
  handler: E3,
  htmlBuilder: un,
  mathmlBuilder: cn
});
ln({
  type: "array",
  names: ["gathered", "gather", "gather*"],
  props: {
    numArgs: 0
  },
  handler(t) {
    Gw.has(t.envName) && xl(t);
    var e = {
      cols: [{
        type: "align",
        align: "c"
      }],
      addJot: !0,
      colSeparationType: "gather",
      autoTag: A1(t.envName),
      emptySingleRow: !0,
      leqno: t.parser.settings.leqno
    };
    return xi(t.parser, e, "display");
  },
  htmlBuilder: un,
  mathmlBuilder: cn
});
ln({
  type: "array",
  names: ["alignat", "alignat*", "alignedat"],
  props: {
    numArgs: 1
  },
  handler: E3,
  htmlBuilder: un,
  mathmlBuilder: cn
});
ln({
  type: "array",
  names: ["equation", "equation*"],
  props: {
    numArgs: 0
  },
  handler(t) {
    xl(t);
    var e = {
      autoTag: A1(t.envName),
      emptySingleRow: !0,
      singleRow: !0,
      maxNumCols: 1,
      leqno: t.parser.settings.leqno
    };
    return xi(t.parser, e, "display");
  },
  htmlBuilder: un,
  mathmlBuilder: cn
});
ln({
  type: "array",
  names: ["CD"],
  props: {
    numArgs: 0
  },
  handler(t) {
    return xl(t), Pw(t.parser);
  },
  htmlBuilder: un,
  mathmlBuilder: cn
});
C("\\nonumber", "\\gdef\\@eqnsw{0}");
C("\\notag", "\\nonumber");
ue({
  type: "text",
  // Doesn't matter what this is.
  names: ["\\hline", "\\hdashline"],
  numArgs: 0,
  allowedInText: !0,
  allowedInMath: !0,
  handler(t, e) {
    throw new re(t.funcName + " valid only within array environment");
  }
});
var l4 = M3;
ue({
  type: "environment",
  names: ["\\begin", "\\end"],
  numArgs: 1,
  argTypes: ["text"],
  handler(t, e) {
    var n = t.parser, s = t.funcName, o = e[0];
    if (o.type !== "ordgroup")
      throw new re("Invalid environment name", o);
    var l = T1(o, "Environment name should contain only text characters and spaces", !0);
    if (s === "\\begin") {
      if (!Object.prototype.hasOwnProperty.call(l4, l))
        throw new re("No such environment: " + l, o);
      var c = l4[l], d = n.parseArguments("\\begin{" + l + "}", c), p = d.args, g = d.optArgs, y = {
        mode: n.mode,
        envName: l,
        parser: n
      }, w = c.handler(y, p, g);
      n.expect("\\end", !1);
      var S = n.nextToken, z = Be(n.parseFunction(), "environment");
      if (z.name !== l)
        throw new re("Mismatch: \\begin{" + l + "} matched by \\end{" + z.name + "}", S);
      return w;
    }
    return {
      type: "environment",
      mode: n.mode,
      name: l,
      nameGroup: o
    };
  }
});
var Kw = (t, e) => {
  var n = t.font, s = e.withFont(n);
  return We(t.body, s);
}, Xw = (t, e) => {
  var n = t.font, s = e.withFont(n);
  return Je(t.body, s);
}, u4 = {
  "\\Bbb": "\\mathbb",
  "\\bold": "\\mathbf",
  "\\frak": "\\mathfrak"
};
ue({
  type: "font",
  names: [
    // styles, except \boldsymbol defined below
    "\\mathrm",
    "\\mathit",
    "\\mathbf",
    "\\mathnormal",
    "\\mathsfit",
    // families
    "\\mathbb",
    "\\mathcal",
    "\\mathfrak",
    "\\mathscr",
    "\\mathsf",
    "\\mathtt",
    // aliases, except \bm defined below
    "\\Bbb",
    "\\bold",
    "\\frak"
  ],
  numArgs: 1,
  allowedInArgument: !0,
  handler: (t, e) => {
    var n = t.parser, s = t.funcName, o = to(e[0]), l = s in u4 ? u4[s] : s;
    return {
      type: "font",
      mode: n.mode,
      font: l.slice(1),
      body: o
    };
  },
  htmlBuilder: Kw,
  mathmlBuilder: Xw
});
ue({
  type: "mclass",
  names: ["\\boldsymbol", "\\bm"],
  numArgs: 1,
  handler: (t, e) => {
    var n = t.parser, s = e[0];
    return {
      type: "mclass",
      mode: n.mode,
      mclass: vl(s),
      body: [{
        type: "font",
        mode: n.mode,
        font: "boldsymbol",
        body: s
      }],
      isCharacterBox: Rn(s)
    };
  }
});
ue({
  type: "font",
  names: ["\\rm", "\\sf", "\\tt", "\\bf", "\\it", "\\cal"],
  numArgs: 0,
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.parser, s = t.funcName, o = t.breakOnTokenText, l = n.mode, c = n.parseExpression(!0, o);
    return {
      type: "font",
      mode: l,
      font: "math" + s.slice(1),
      body: {
        type: "ordgroup",
        mode: n.mode,
        body: c
      }
    };
  }
});
var Qw = (t, e) => {
  var n = e.style, s = n.fracNum(), o = n.fracDen(), l;
  l = e.havingStyle(s);
  var c = We(t.numer, l, e);
  if (t.continued) {
    var d = 8.5 / e.fontMetrics().ptPerEm, p = 3.5 / e.fontMetrics().ptPerEm;
    c.height = c.height < d ? d : c.height, c.depth = c.depth < p ? p : c.depth;
  }
  l = e.havingStyle(o);
  var g = We(t.denom, l, e), y, w, S;
  t.hasBarLine ? (t.barSize ? (w = pt(t.barSize, e), y = Os("frac-line", e, w)) : y = Os("frac-line", e), w = y.height, S = y.height) : (y = null, w = 0, S = e.fontMetrics().defaultRuleThickness);
  var z, A, P;
  n.size === Ee.DISPLAY.size ? (z = e.fontMetrics().num1, w > 0 ? A = 3 * S : A = 7 * S, P = e.fontMetrics().denom1) : (w > 0 ? (z = e.fontMetrics().num2, A = S) : (z = e.fontMetrics().num3, A = 3 * S), P = e.fontMetrics().denom2);
  var D;
  if (y) {
    var H = e.fontMetrics().axisHeight;
    z - c.depth - (H + 0.5 * w) < A && (z += A - (z - c.depth - (H + 0.5 * w))), H - 0.5 * w - (g.height - P) < A && (P += A - (H - 0.5 * w - (g.height - P)));
    var U = -(H - 0.5 * w);
    D = Ge({
      positionType: "individualShift",
      children: [{
        type: "elem",
        elem: g,
        shift: P
      }, {
        type: "elem",
        elem: y,
        shift: U
      }, {
        type: "elem",
        elem: c,
        shift: -z
      }]
    });
  } else {
    var q = z - c.depth - (g.height - P);
    q < A && (z += 0.5 * (A - q), P += 0.5 * (A - q)), D = Ge({
      positionType: "individualShift",
      children: [{
        type: "elem",
        elem: g,
        shift: P
      }, {
        type: "elem",
        elem: c,
        shift: -z
      }]
    });
  }
  l = e.havingStyle(n), D.height *= l.sizeMultiplier / e.sizeMultiplier, D.depth *= l.sizeMultiplier / e.sizeMultiplier;
  var _;
  n.size === Ee.DISPLAY.size ? _ = e.fontMetrics().delim1 : n.size === Ee.SCRIPTSCRIPT.size ? _ = e.havingStyle(Ee.SCRIPT).fontMetrics().delim2 : _ = e.fontMetrics().delim2;
  var Z, ee;
  return t.leftDelim == null ? Z = ro(e, ["mopen"]) : Z = Rd(t.leftDelim, _, !0, e.havingStyle(n), t.mode, ["mopen"]), t.continued ? ee = Q([]) : t.rightDelim == null ? ee = ro(e, ["mclose"]) : ee = Rd(t.rightDelim, _, !0, e.havingStyle(n), t.mode, ["mclose"]), Q(["mord"].concat(l.sizingClasses(e)), [Z, Q(["mfrac"], [D]), ee], e);
}, Zw = (t, e) => {
  var n = new ne("mfrac", [Je(t.numer, e), Je(t.denom, e)]);
  if (!t.hasBarLine)
    n.setAttribute("linethickness", "0px");
  else if (t.barSize) {
    var s = pt(t.barSize, e);
    n.setAttribute("linethickness", ae(s));
  }
  if (t.leftDelim != null || t.rightDelim != null) {
    var o = [];
    if (t.leftDelim != null) {
      var l = new ne("mo", [new bt(t.leftDelim.replace("\\", ""))]);
      l.setAttribute("fence", "true"), o.push(l);
    }
    if (o.push(n), t.rightDelim != null) {
      var c = new ne("mo", [new bt(t.rightDelim.replace("\\", ""))]);
      c.setAttribute("fence", "true"), o.push(c);
    }
    return C1(o);
  }
  return n;
}, D3 = (t, e) => {
  if (!e)
    return t;
  var n = {
    type: "styling",
    mode: t.mode,
    style: e,
    body: [t]
  };
  return n;
};
ue({
  type: "genfrac",
  names: [
    "\\cfrac",
    "\\dfrac",
    "\\frac",
    "\\tfrac",
    "\\dbinom",
    "\\binom",
    "\\tbinom",
    "\\\\atopfrac",
    // can’t be entered directly
    "\\\\bracefrac",
    "\\\\brackfrac"
    // ditto
  ],
  numArgs: 2,
  allowedInArgument: !0,
  handler: (t, e) => {
    var n = t.parser, s = t.funcName, o = e[0], l = e[1], c, d = null, p = null;
    switch (s) {
      case "\\cfrac":
      case "\\dfrac":
      case "\\frac":
      case "\\tfrac":
        c = !0;
        break;
      case "\\\\atopfrac":
        c = !1;
        break;
      case "\\dbinom":
      case "\\binom":
      case "\\tbinom":
        c = !1, d = "(", p = ")";
        break;
      case "\\\\bracefrac":
        c = !1, d = "\\{", p = "\\}";
        break;
      case "\\\\brackfrac":
        c = !1, d = "[", p = "]";
        break;
      default:
        throw new Error("Unrecognized genfrac command");
    }
    var g = s === "\\cfrac", y = null;
    return g || s.startsWith("\\d") ? y = "display" : s.startsWith("\\t") && (y = "text"), D3({
      type: "genfrac",
      mode: n.mode,
      numer: o,
      denom: l,
      continued: g,
      hasBarLine: c,
      leftDelim: d,
      rightDelim: p,
      barSize: null
    }, y);
  },
  htmlBuilder: Qw,
  mathmlBuilder: Zw
});
ue({
  type: "infix",
  names: ["\\over", "\\choose", "\\atop", "\\brace", "\\brack"],
  numArgs: 0,
  infix: !0,
  handler(t) {
    var e = t.parser, n = t.funcName, s = t.token, o;
    switch (n) {
      case "\\over":
        o = "\\frac";
        break;
      case "\\choose":
        o = "\\binom";
        break;
      case "\\atop":
        o = "\\\\atopfrac";
        break;
      case "\\brace":
        o = "\\\\bracefrac";
        break;
      case "\\brack":
        o = "\\\\brackfrac";
        break;
      default:
        throw new Error("Unrecognized infix genfrac command");
    }
    return {
      type: "infix",
      mode: e.mode,
      replaceWith: o,
      token: s
    };
  }
});
var c4 = ["display", "text", "script", "scriptscript"], d4 = function(e) {
  var n = null;
  return e.length > 0 && (n = e, n = n === "." ? null : n), n;
};
ue({
  type: "genfrac",
  names: ["\\genfrac"],
  numArgs: 6,
  allowedInArgument: !0,
  argTypes: ["math", "math", "size", "text", "math", "math"],
  handler(t, e) {
    var n = t.parser, s = e[4], o = e[5], l = to(e[0]), c = l.type === "atom" && l.family === "open" ? d4(l.text) : null, d = to(e[1]), p = d.type === "atom" && d.family === "close" ? d4(d.text) : null, g = Be(e[2], "size"), y, w = null;
    g.isBlank ? y = !0 : (w = g.value, y = w.number > 0);
    var S = null, z = e[3];
    if (z.type === "ordgroup") {
      if (z.body.length > 0) {
        var A = Be(z.body[0], "textord");
        S = c4[Number(A.text)];
      }
    } else
      z = Be(z, "textord"), S = c4[Number(z.text)];
    return D3({
      type: "genfrac",
      mode: n.mode,
      numer: s,
      denom: o,
      continued: !1,
      hasBarLine: y,
      barSize: w,
      leftDelim: c,
      rightDelim: p
    }, S);
  }
});
ue({
  type: "infix",
  names: ["\\above"],
  numArgs: 1,
  argTypes: ["size"],
  infix: !0,
  handler(t, e) {
    var n = t.parser;
    t.funcName;
    var s = t.token;
    return {
      type: "infix",
      mode: n.mode,
      replaceWith: "\\\\abovefrac",
      size: Be(e[0], "size").value,
      token: s
    };
  }
});
ue({
  type: "genfrac",
  names: ["\\\\abovefrac"],
  numArgs: 3,
  argTypes: ["math", "size", "math"],
  handler: (t, e) => {
    var n = t.parser;
    t.funcName;
    var s = e[0], o = Be(e[1], "infix").size;
    if (!o)
      throw new Error("\\\\abovefrac expected size, but got " + String(o));
    var l = e[2], c = o.number > 0;
    return {
      type: "genfrac",
      mode: n.mode,
      numer: s,
      denom: l,
      continued: !1,
      hasBarLine: c,
      barSize: o,
      leftDelim: null,
      rightDelim: null
    };
  }
});
var P3 = (t, e) => {
  var n = e.style, s, o;
  t.type === "supsub" ? (s = t.sup ? We(t.sup, e.havingStyle(n.sup()), e) : We(t.sub, e.havingStyle(n.sub()), e), o = Be(t.base, "horizBrace")) : o = Be(t, "horizBrace");
  var l = We(o.base, e.havingBaseStyle(Ee.DISPLAY)), c = pl(o, e), d;
  if (o.isOver ? d = Ge({
    positionType: "firstBaseline",
    children: [{
      type: "elem",
      elem: l
    }, {
      type: "kern",
      size: 0.1
    }, {
      type: "elem",
      elem: c,
      wrapperClasses: ["svg-align"]
    }]
  }) : d = Ge({
    positionType: "bottom",
    positionData: l.depth + 0.1 + c.height,
    children: [{
      type: "elem",
      elem: c,
      wrapperClasses: ["svg-align"]
    }, {
      type: "kern",
      size: 0.1
    }, {
      type: "elem",
      elem: l
    }]
  }), s) {
    var p = Q(["minner", o.isOver ? "mover" : "munder"], [d], e);
    o.isOver ? d = Ge({
      positionType: "firstBaseline",
      children: [{
        type: "elem",
        elem: p
      }, {
        type: "kern",
        size: 0.2
      }, {
        type: "elem",
        elem: s
      }]
    }) : d = Ge({
      positionType: "bottom",
      positionData: p.depth + 0.2 + s.height + s.depth,
      children: [{
        type: "elem",
        elem: s
      }, {
        type: "kern",
        size: 0.2
      }, {
        type: "elem",
        elem: p
      }]
    });
  }
  return Q(["minner", o.isOver ? "mover" : "munder"], [d], e);
}, Jw = (t, e) => {
  var n = fl(t.label);
  return new ne(t.isOver ? "mover" : "munder", [Je(t.base, e), n]);
};
ue({
  type: "horizBrace",
  names: ["\\overbrace", "\\underbrace", "\\overbracket", "\\underbracket"],
  numArgs: 1,
  handler(t, e) {
    var n = t.parser, s = t.funcName;
    return {
      type: "horizBrace",
      mode: n.mode,
      label: s,
      isOver: s.includes("\\over"),
      base: e[0]
    };
  },
  htmlBuilder: P3,
  mathmlBuilder: Jw
});
ue({
  type: "href",
  names: ["\\href"],
  numArgs: 2,
  argTypes: ["url", "original"],
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.parser, s = e[1], o = Be(e[0], "url").url;
    return n.settings.isTrusted({
      command: "\\href",
      url: o
    }) ? {
      type: "href",
      mode: n.mode,
      href: o,
      body: wt(s)
    } : n.formatUnsupportedCmd("\\href");
  },
  htmlBuilder: (t, e) => {
    var n = Dt(t.body, e, !1);
    return tw(t.href, [], n, e);
  },
  mathmlBuilder: (t, e) => {
    var n = vi(t.body, e);
    return n instanceof ne || (n = new ne("mrow", [n])), n.setAttribute("href", t.href), n;
  }
});
ue({
  type: "href",
  names: ["\\url"],
  numArgs: 1,
  argTypes: ["url"],
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.parser, s = Be(e[0], "url").url;
    if (!n.settings.isTrusted({
      command: "\\url",
      url: s
    }))
      return n.formatUnsupportedCmd("\\url");
    for (var o = [], l = 0; l < s.length; l++) {
      var c = s[l];
      c === "~" && (c = "\\textasciitilde"), o.push({
        type: "textord",
        mode: "text",
        text: c
      });
    }
    var d = {
      type: "text",
      mode: n.mode,
      font: "\\texttt",
      body: o
    };
    return {
      type: "href",
      mode: n.mode,
      href: s,
      body: wt(d)
    };
  }
});
ue({
  type: "hbox",
  names: ["\\hbox"],
  numArgs: 1,
  argTypes: ["text"],
  allowedInText: !0,
  primitive: !0,
  handler(t, e) {
    var n = t.parser;
    return {
      type: "hbox",
      mode: n.mode,
      body: wt(e[0])
    };
  },
  htmlBuilder(t, e) {
    var n = Dt(t.body, e.withFont(""), !1);
    return In(n);
  },
  mathmlBuilder(t, e) {
    return new ne("mrow", kr(t.body, e.withFont("")));
  }
});
ue({
  type: "html",
  names: ["\\htmlClass", "\\htmlId", "\\htmlStyle", "\\htmlData"],
  numArgs: 2,
  argTypes: ["raw", "original"],
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.parser, s = t.funcName;
    t.token;
    var o = Be(e[0], "raw").string, l = e[1];
    n.settings.strict && dr({
      strict: n.settings.strict,
      errorCode: "htmlExtension",
      errorMsg: "HTML extension is disabled on strict mode",
      report: !0
    });
    var c, d = {};
    switch (s) {
      case "\\htmlClass":
        d.class = o, c = {
          command: "\\htmlClass",
          class: o
        };
        break;
      case "\\htmlId":
        d.id = o, c = {
          command: "\\htmlId",
          id: o
        };
        break;
      case "\\htmlStyle":
        d.style = o, c = {
          command: "\\htmlStyle",
          style: o
        };
        break;
      case "\\htmlData": {
        for (var p = "{,}", g = [], y = "", w = 0; w < o.length; w++)
          o.startsWith(p, w) ? (y += ",", w += p.length - 1) : o[w] === "," ? (g.push(y), y = "") : y += o[w];
        g.push(y);
        for (var S = 0; S < g.length; S++) {
          var z = g[S], A = z.indexOf("=");
          if (A < 0)
            throw new re("\\htmlData key/value '" + z + "' missing equals sign");
          var P = z.slice(0, A), D = z.slice(A + 1);
          d["data-" + P.trim()] = D;
        }
        c = {
          command: "\\htmlData",
          attributes: d
        };
        break;
      }
      default:
        throw new Error("Unrecognized html command");
    }
    return n.settings.isTrusted(c) ? {
      type: "html",
      mode: n.mode,
      attributes: d,
      body: wt(l)
    } : n.formatUnsupportedCmd(s);
  },
  htmlBuilder: (t, e) => {
    var n = Dt(t.body, e, !1), s = ["enclosing"];
    t.attributes.class && s.push(...t.attributes.class.trim().split(/\s+/));
    var o = Q(s, n, e);
    for (var l of Object.entries(t.attributes)) {
      var c = l[0], d = l[1];
      c !== "class" && o.setAttribute(c, d);
    }
    return o;
  },
  mathmlBuilder: (t, e) => vi(t.body, e)
});
ue({
  type: "htmlmathml",
  names: ["\\html@mathml"],
  numArgs: 2,
  allowedInArgument: !0,
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.parser;
    return {
      type: "htmlmathml",
      mode: n.mode,
      html: wt(e[0]),
      mathml: wt(e[1])
    };
  },
  htmlBuilder: (t, e) => {
    var n = Dt(t.html, e, !1);
    return In(n);
  },
  mathmlBuilder: (t, e) => vi(t.mathml, e)
});
var Hc = function(e) {
  if (/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))
    return {
      number: +e,
      unit: "bp"
    };
  var n = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);
  if (!n)
    throw new re("Invalid size: '" + e + "' in \\includegraphics");
  var s = {
    number: +(n[1] + n[2]),
    // sign + magnitude, cast to number
    unit: n[3]
  };
  if (!e3(s))
    throw new re("Invalid unit: '" + s.unit + "' in \\includegraphics.");
  return s;
};
ue({
  type: "includegraphics",
  names: ["\\includegraphics"],
  numArgs: 1,
  numOptionalArgs: 1,
  argTypes: ["raw", "url"],
  allowedInText: !1,
  handler: (t, e, n) => {
    var s = t.parser, o = {
      number: 0,
      unit: "em"
    }, l = {
      number: 0.9,
      unit: "em"
    }, c = {
      number: 0,
      unit: "em"
    }, d = "";
    if (n[0])
      for (var p = Be(n[0], "raw").string, g = p.split(","), y = 0; y < g.length; y++) {
        var w = g[y].split("=");
        if (w.length === 2) {
          var S = w[1].trim();
          switch (w[0].trim()) {
            case "alt":
              d = S;
              break;
            case "width":
              o = Hc(S);
              break;
            case "height":
              l = Hc(S);
              break;
            case "totalheight":
              c = Hc(S);
              break;
            default:
              throw new re("Invalid key: '" + w[0] + "' in \\includegraphics.");
          }
        }
      }
    var z = Be(e[0], "url").url;
    return d === "" && (d = z, d = d.replace(/^.*[\\/]/, ""), d = d.substring(0, d.lastIndexOf("."))), s.settings.isTrusted({
      command: "\\includegraphics",
      url: z
    }) ? {
      type: "includegraphics",
      mode: s.mode,
      alt: d,
      width: o,
      height: l,
      totalheight: c,
      src: z
    } : s.formatUnsupportedCmd("\\includegraphics");
  },
  htmlBuilder: (t, e) => {
    var n = pt(t.height, e), s = 0;
    t.totalheight.number > 0 && (s = pt(t.totalheight, e) - n);
    var o = 0;
    t.width.number > 0 && (o = pt(t.width, e));
    var l = {
      height: ae(n + s)
    };
    o > 0 && (l.width = ae(o)), s > 0 && (l.verticalAlign = ae(-s));
    var c = new $x(t.src, t.alt, l);
    return c.height = n, c.depth = s, c;
  },
  mathmlBuilder: (t, e) => {
    var n = new ne("mglyph", []);
    n.setAttribute("alt", t.alt);
    var s = pt(t.height, e), o = 0;
    if (t.totalheight.number > 0 && (o = pt(t.totalheight, e) - s, n.setAttribute("valign", ae(-o))), n.setAttribute("height", ae(s + o)), t.width.number > 0) {
      var l = pt(t.width, e);
      n.setAttribute("width", ae(l));
    }
    return n.setAttribute("src", t.src), n;
  }
});
ue({
  type: "kern",
  names: ["\\kern", "\\mkern", "\\hskip", "\\mskip"],
  numArgs: 1,
  argTypes: ["size"],
  primitive: !0,
  allowedInText: !0,
  handler(t, e) {
    var n = t.parser, s = t.funcName, o = Be(e[0], "size");
    if (n.settings.strict) {
      var l = s[1] === "m", c = o.value.unit === "mu";
      l ? (c || dr({
        strict: n.settings.strict,
        errorCode: "mathVsTextUnits",
        errorMsg: "LaTeX's " + s + " supports only mu units, " + ("not " + o.value.unit + " units"),
        report: !0
      }), n.mode !== "math" && dr({
        strict: n.settings.strict,
        errorCode: "mathVsTextUnits",
        errorMsg: "LaTeX's " + s + " works only in math mode",
        report: !0
      })) : c && dr({
        strict: n.settings.strict,
        errorCode: "mathVsTextUnits",
        errorMsg: "LaTeX's " + s + " doesn't support mu units",
        report: !0
      });
    }
    return {
      type: "kern",
      mode: n.mode,
      dimension: o.value
    };
  },
  htmlBuilder(t, e) {
    return a3(t.dimension, e);
  },
  mathmlBuilder(t, e) {
    var n = pt(t.dimension, e);
    return new h3(n);
  }
});
ue({
  type: "lap",
  names: ["\\mathllap", "\\mathrlap", "\\mathclap"],
  numArgs: 1,
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.parser, s = t.funcName, o = e[0];
    return {
      type: "lap",
      mode: n.mode,
      alignment: s.slice(5),
      body: o
    };
  },
  htmlBuilder: (t, e) => {
    var n;
    t.alignment === "clap" ? (n = Q([], [We(t.body, e)]), n = Q(["katex-inner"], [n], e)) : n = Q(["katex-inner"], [We(t.body, e)]);
    var s = Q(["katex-fix"], []), o = Q([t.alignment], [n, s], e), l = Q(["katex-strut"]);
    return l.style.height = ae(o.height + o.depth), o.depth && (l.style.verticalAlign = ae(-o.depth)), o.children.unshift(l), o = Q(["katex-thinbox"], [o], e), Q(["mord", "katex-vbox"], [o], e);
  },
  mathmlBuilder: (t, e) => {
    var n = new ne("mpadded", [Je(t.body, e)]);
    if (t.alignment !== "rlap") {
      var s = t.alignment === "llap" ? "-1" : "-0.5";
      n.setAttribute("lspace", s + "width");
    }
    return n.setAttribute("width", "0px"), n;
  }
});
ue({
  type: "styling",
  names: ["\\(", "$"],
  numArgs: 0,
  allowedInText: !0,
  allowedInMath: !1,
  handler(t, e) {
    var n = t.funcName, s = t.parser, o = s.mode;
    s.switchMode("math");
    var l = n === "\\(" ? "\\)" : "$", c = s.parseExpression(!1, l);
    return s.expect(l), s.switchMode(o), {
      type: "styling",
      mode: s.mode,
      style: "text",
      resetFont: !0,
      body: c
    };
  }
});
ue({
  type: "text",
  // Doesn't matter what this is.
  names: ["\\)", "\\]"],
  numArgs: 0,
  allowedInText: !0,
  allowedInMath: !1,
  handler(t, e) {
    throw new re("Mismatched " + t.funcName);
  }
});
var h4 = (t, e) => {
  switch (e.style.size) {
    case Ee.DISPLAY.size:
      return t.display;
    case Ee.TEXT.size:
      return t.text;
    case Ee.SCRIPT.size:
      return t.script;
    case Ee.SCRIPTSCRIPT.size:
      return t.scriptscript;
    default:
      return t.text;
  }
};
ue({
  type: "mathchoice",
  names: ["\\mathchoice"],
  numArgs: 4,
  primitive: !0,
  handler: (t, e) => {
    var n = t.parser;
    return {
      type: "mathchoice",
      mode: n.mode,
      display: wt(e[0]),
      text: wt(e[1]),
      script: wt(e[2]),
      scriptscript: wt(e[3])
    };
  },
  htmlBuilder: (t, e) => {
    var n = h4(t, e), s = Dt(n, e, !1);
    return In(s);
  },
  mathmlBuilder: (t, e) => {
    var n = h4(t, e);
    return vi(n, e);
  }
});
var N3 = (t, e, n, s, o, l, c) => {
  t = Q([], [t]);
  var d = n && Rn(n), p, g;
  if (e) {
    var y = We(e, s.havingStyle(o.sup()), s);
    g = {
      elem: y,
      kern: Math.max(s.fontMetrics().bigOpSpacing1, s.fontMetrics().bigOpSpacing3 - y.depth)
    };
  }
  if (n) {
    var w = We(n, s.havingStyle(o.sub()), s);
    p = {
      elem: w,
      kern: Math.max(s.fontMetrics().bigOpSpacing2, s.fontMetrics().bigOpSpacing4 - w.height)
    };
  }
  var S;
  if (g && p) {
    var z = s.fontMetrics().bigOpSpacing5 + p.elem.height + p.elem.depth + p.kern + t.depth + c;
    S = Ge({
      positionType: "bottom",
      positionData: z,
      children: [{
        type: "kern",
        size: s.fontMetrics().bigOpSpacing5
      }, {
        type: "elem",
        elem: p.elem,
        marginLeft: ae(-l)
      }, {
        type: "kern",
        size: p.kern
      }, {
        type: "elem",
        elem: t
      }, {
        type: "kern",
        size: g.kern
      }, {
        type: "elem",
        elem: g.elem,
        marginLeft: ae(l)
      }, {
        type: "kern",
        size: s.fontMetrics().bigOpSpacing5
      }]
    });
  } else if (p) {
    var A = t.height - c;
    S = Ge({
      positionType: "top",
      positionData: A,
      children: [{
        type: "kern",
        size: s.fontMetrics().bigOpSpacing5
      }, {
        type: "elem",
        elem: p.elem,
        marginLeft: ae(-l)
      }, {
        type: "kern",
        size: p.kern
      }, {
        type: "elem",
        elem: t
      }]
    });
  } else if (g) {
    var P = t.depth + c;
    S = Ge({
      positionType: "bottom",
      positionData: P,
      children: [{
        type: "elem",
        elem: t
      }, {
        type: "kern",
        size: g.kern
      }, {
        type: "elem",
        elem: g.elem,
        marginLeft: ae(l)
      }, {
        type: "kern",
        size: s.fontMetrics().bigOpSpacing5
      }]
    });
  } else
    return t;
  var D = [S];
  if (p && l !== 0 && !d) {
    var q = Q(["mspace"], [], s);
    q.style.marginRight = ae(l), D.unshift(q);
  }
  return Q(["mop", "op-limits"], D, s);
}, j3 = /* @__PURE__ */ new Set(["\\smallint"]), R3 = (t, e) => {
  var n, s, o = !1, l;
  t.type === "supsub" ? (n = t.sup, s = t.sub, l = Be(t.base, "op"), o = !0) : l = Be(t, "op");
  var c = e.style, d = !1;
  c.size === Ee.DISPLAY.size && l.symbol && !j3.has(l.name) && (d = !0);
  var p, g;
  if (l.symbol) {
    var y = d ? "Size2-Regular" : "Size1-Regular", w = "";
    if ((l.name === "\\oiint" || l.name === "\\oiiint") && (w = l.name.slice(1), l.name = w === "oiint" ? "\\iint" : "\\iiint"), p = Xt(l.name, y, "math", e, ["mop", "op-symbol", d ? "large-op" : "small-op"]), g = p.italic, w.length > 0) {
      var S = l3(w + "Size" + (d ? "2" : "1"), e);
      p = Ge({
        positionType: "individualShift",
        children: [{
          type: "elem",
          elem: p,
          shift: 0
        }, {
          type: "elem",
          elem: S,
          shift: d ? 0.08 : 0
        }]
      }), l.name = "\\" + w, p.classes.unshift("mop"), p.italic = g;
    }
  } else if (l.body) {
    var z = Dt(l.body, e, !0);
    z.length === 1 && z[0] instanceof wr ? (p = z[0], p.classes[0] = "mop") : p = Q(["mop"], z, e);
  } else {
    for (var A = [], P = 1; P < l.name.length; P++)
      A.push(k1(l.name[P], l.mode, e));
    p = Q(["mop"], A, e);
  }
  var D = 0, q = 0;
  if ((p instanceof wr || l.name === "\\oiint" || l.name === "\\oiiint") && !l.suppressBaseShift) {
    var H;
    D = (p.height - p.depth) / 2 - e.fontMetrics().axisHeight, q = (H = p.italic) != null ? H : 0;
  }
  return o ? N3(p, n, s, e, c, q, D) : (D && (p.style.position = "relative", p.style.top = ae(D)), p);
}, eb = (t, e) => {
  var n;
  if (t.symbol)
    n = new ne("mo", [Ir(t.name, t.mode)]), j3.has(t.name) && n.setAttribute("largeop", "false");
  else if (t.body)
    n = new ne("mo", kr(t.body, e));
  else {
    n = new ne("mi", [new bt(t.name.slice(1))]);
    var s = new ne("mo", [Ir("⁡", "text")]);
    t.parentIsSupSub ? n = new ne("mrow", [n, s]) : n = d3([n, s]);
  }
  return n;
}, tb = {
  "∏": "\\prod",
  "∐": "\\coprod",
  "∑": "\\sum",
  "⋀": "\\bigwedge",
  "⋁": "\\bigvee",
  "⋂": "\\bigcap",
  "⋃": "\\bigcup",
  "⨀": "\\bigodot",
  "⨁": "\\bigoplus",
  "⨂": "\\bigotimes",
  "⨄": "\\biguplus",
  "⨆": "\\bigsqcup"
};
ue({
  type: "op",
  names: ["\\coprod", "\\bigvee", "\\bigwedge", "\\biguplus", "\\bigcap", "\\bigcup", "\\intop", "\\prod", "\\sum", "\\bigotimes", "\\bigoplus", "\\bigodot", "\\bigsqcup", "\\smallint", "∏", "∐", "∑", "⋀", "⋁", "⋂", "⋃", "⨀", "⨁", "⨂", "⨄", "⨆"],
  numArgs: 0,
  handler: (t, e) => {
    var n = t.parser, s = t.funcName, o = s;
    return o.length === 1 && (o = tb[o]), {
      type: "op",
      mode: n.mode,
      limits: !0,
      parentIsSupSub: !1,
      symbol: !0,
      name: o
    };
  },
  htmlBuilder: R3,
  mathmlBuilder: eb
});
ue({
  type: "op",
  names: ["\\mathop"],
  numArgs: 1,
  primitive: !0,
  handler: (t, e) => {
    var n = t.parser, s = e[0];
    return {
      type: "op",
      mode: n.mode,
      limits: !1,
      parentIsSupSub: !1,
      symbol: !1,
      body: wt(s)
    };
  }
});
var rb = {
  "∫": "\\int",
  "∬": "\\iint",
  "∭": "\\iiint",
  "∮": "\\oint",
  "∯": "\\oiint",
  "∰": "\\oiiint"
};
ue({
  type: "op",
  names: ["\\arcsin", "\\arccos", "\\arctan", "\\arctg", "\\arcctg", "\\arg", "\\ch", "\\cos", "\\cosec", "\\cosh", "\\cot", "\\cotg", "\\coth", "\\csc", "\\ctg", "\\cth", "\\deg", "\\dim", "\\exp", "\\hom", "\\ker", "\\lg", "\\ln", "\\log", "\\sec", "\\sin", "\\sinh", "\\sh", "\\tan", "\\tanh", "\\tg", "\\th"],
  numArgs: 0,
  handler(t) {
    var e = t.parser, n = t.funcName;
    return {
      type: "op",
      mode: e.mode,
      limits: !1,
      parentIsSupSub: !1,
      symbol: !1,
      name: n
    };
  }
});
ue({
  type: "op",
  names: ["\\det", "\\gcd", "\\inf", "\\lim", "\\max", "\\min", "\\Pr", "\\sup"],
  numArgs: 0,
  handler(t) {
    var e = t.parser, n = t.funcName;
    return {
      type: "op",
      mode: e.mode,
      limits: !0,
      parentIsSupSub: !1,
      symbol: !1,
      name: n
    };
  }
});
ue({
  type: "op",
  names: ["\\int", "\\iint", "\\iiint", "\\oint", "\\oiint", "\\oiiint", "∫", "∬", "∭", "∮", "∯", "∰"],
  numArgs: 0,
  allowedInArgument: !0,
  handler(t) {
    var e = t.parser, n = t.funcName, s = n;
    return s.length === 1 && (s = rb[s]), {
      type: "op",
      mode: e.mode,
      limits: !1,
      parentIsSupSub: !1,
      symbol: !0,
      name: s
    };
  }
});
var L3 = (t, e) => {
  var n, s, o = !1, l;
  t.type === "supsub" ? (n = t.sup, s = t.sub, l = Be(t.base, "operatorname"), o = !0) : l = Be(t, "operatorname");
  var c;
  if (l.body.length > 0) {
    for (var d = l.body.map((w) => {
      var S = "text" in w ? w.text : void 0;
      return typeof S == "string" ? {
        type: "textord",
        mode: w.mode,
        text: S
      } : w;
    }), p = Dt(d, e.withFont("mathrm"), !0), g = 0; g < p.length; g++) {
      var y = p[g];
      y instanceof wr && (y.text = y.text.replace(/\u2212/, "-").replace(/\u2217/, "*"));
    }
    c = Q(["mop"], p, e);
  } else
    c = Q(["mop"], [], e);
  return o ? N3(c, n, s, e, e.style, 0, 0) : c;
}, nb = (t, e) => {
  for (var n = kr(t.body, e.withFont("mathrm")), s = !0, o = 0; o < n.length; o++) {
    var l = n[o];
    if (!(l instanceof h3)) if (l instanceof ne)
      switch (l.type) {
        case "mi":
        case "mn":
        case "mspace":
        case "mtext":
          break;
        // Do nothing yet.
        case "mo": {
          var c = l.children[0];
          l.children.length === 1 && c instanceof bt ? c.text = c.text.replace(/\u2212/, "-").replace(/\u2217/, "*") : s = !1;
          break;
        }
        default:
          s = !1;
      }
    else
      s = !1;
  }
  if (s) {
    var d = n.map((y) => y.toText()).join("");
    n = [new bt(d)];
  }
  var p = new ne("mi", n);
  p.setAttribute("mathvariant", "normal");
  var g = new ne("mo", [Ir("⁡", "text")]);
  return t.parentIsSupSub ? new ne("mrow", [p, g]) : d3([p, g]);
};
ue({
  type: "operatorname",
  names: ["\\operatorname@", "\\operatornamewithlimits"],
  numArgs: 1,
  handler: (t, e) => {
    var n = t.parser, s = t.funcName, o = e[0];
    return {
      type: "operatorname",
      mode: n.mode,
      body: wt(o),
      alwaysHandleSupSub: s === "\\operatornamewithlimits",
      limits: !1,
      parentIsSupSub: !1
    };
  },
  htmlBuilder: L3,
  mathmlBuilder: nb
});
C("\\operatorname", "\\@ifstar\\operatornamewithlimits\\operatorname@");
Zi({
  type: "ordgroup",
  htmlBuilder(t, e) {
    return t.semisimple ? In(Dt(t.body, e, !1)) : Q(["mord"], Dt(t.body, e, !0), e);
  },
  mathmlBuilder(t, e) {
    return vi(t.body, e, !0);
  }
});
ue({
  type: "overline",
  names: ["\\overline"],
  numArgs: 1,
  handler(t, e) {
    var n = t.parser, s = e[0];
    return {
      type: "overline",
      mode: n.mode,
      body: s
    };
  },
  htmlBuilder(t, e) {
    var n = We(t.body, e.havingCrampedStyle()), s = Os("overline-line", e), o = e.fontMetrics().defaultRuleThickness, l = Ge({
      positionType: "firstBaseline",
      children: [{
        type: "elem",
        elem: n
      }, {
        type: "kern",
        size: 3 * o
      }, {
        type: "elem",
        elem: s
      }, {
        type: "kern",
        size: o
      }]
    });
    return Q(["mord", "katex-overline"], [l], e);
  },
  mathmlBuilder(t, e) {
    var n = new ne("mo", [new bt("‾")]);
    n.setAttribute("stretchy", "true");
    var s = new ne("mover", [Je(t.body, e), n]);
    return s.setAttribute("accent", "true"), s;
  }
});
ue({
  type: "phantom",
  names: ["\\phantom"],
  numArgs: 1,
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.parser, s = e[0];
    return {
      type: "phantom",
      mode: n.mode,
      body: wt(s)
    };
  },
  htmlBuilder: (t, e) => {
    var n = Dt(t.body, e.withPhantom(), !1);
    return In(n);
  },
  mathmlBuilder: (t, e) => {
    var n = kr(t.body, e);
    return new ne("mphantom", n);
  }
});
C("\\hphantom", "\\smash{\\phantom{#1}}");
ue({
  type: "vphantom",
  names: ["\\vphantom"],
  numArgs: 1,
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.parser, s = e[0];
    return {
      type: "vphantom",
      mode: n.mode,
      body: s
    };
  },
  htmlBuilder: (t, e) => {
    var n = Q(["katex-inner"], [We(t.body, e.withPhantom())]), s = Q(["katex-fix"], []);
    return Q(["mord", "rlap"], [n, s], e);
  },
  mathmlBuilder: (t, e) => {
    var n = kr(wt(t.body), e), s = new ne("mphantom", n), o = new ne("mpadded", [s]);
    return o.setAttribute("width", "0px"), o;
  }
});
ue({
  type: "raisebox",
  names: ["\\raisebox"],
  numArgs: 2,
  argTypes: ["size", "hbox"],
  allowedInText: !0,
  handler(t, e) {
    var n = t.parser, s = Be(e[0], "size").value, o = e[1];
    return {
      type: "raisebox",
      mode: n.mode,
      dy: s,
      body: o
    };
  },
  htmlBuilder(t, e) {
    var n = We(t.body, e), s = pt(t.dy, e);
    return Ge({
      positionType: "shift",
      positionData: -s,
      children: [{
        type: "elem",
        elem: n
      }]
    });
  },
  mathmlBuilder(t, e) {
    var n = new ne("mpadded", [Je(t.body, e)]), s = t.dy.number + t.dy.unit;
    return n.setAttribute("voffset", s), n;
  }
});
var I3 = (t, e) => {
  var n = t.parser;
  return {
    type: "reflectbox",
    mode: n.mode,
    body: e[0]
  };
};
ue({
  type: "reflectbox",
  names: ["\\reflectbox"],
  numArgs: 1,
  argTypes: ["hbox"],
  allowedInText: !0,
  handler: I3,
  htmlBuilder(t, e) {
    return Q(["mord", "reflectbox"], [We(t.body, e)], e);
  },
  mathmlBuilder(t, e) {
    return Je(t.body, e);
  }
});
ue({
  type: "reflectbox",
  names: ["\\mathreflectbox"],
  numArgs: 1,
  argTypes: ["math"],
  handler: I3
});
ue({
  type: "internal",
  names: ["\\relax"],
  numArgs: 0,
  allowedInText: !0,
  allowedInArgument: !0,
  handler(t) {
    var e = t.parser;
    return {
      type: "internal",
      mode: e.mode
    };
  }
});
ue({
  type: "rule",
  names: ["\\rule"],
  numArgs: 2,
  numOptionalArgs: 1,
  allowedInText: !0,
  allowedInMath: !0,
  argTypes: ["size", "size", "size"],
  handler(t, e, n) {
    var s = t.parser, o = n[0], l = Be(e[0], "size"), c = Be(e[1], "size");
    return {
      type: "rule",
      mode: s.mode,
      shift: o && Be(o, "size").value,
      width: l.value,
      height: c.value
    };
  },
  htmlBuilder(t, e) {
    var n = Q(["mord", "katex-rule"], [], e), s = pt(t.width, e), o = pt(t.height, e), l = t.shift ? pt(t.shift, e) : 0;
    return n.style.borderRightWidth = ae(s), n.style.borderTopWidth = ae(o), n.style.bottom = ae(l), n.width = s, n.height = o + l, n.depth = -l, n.maxFontSize = o * 1.125 * e.sizeMultiplier, n;
  },
  mathmlBuilder(t, e) {
    var n = pt(t.width, e), s = pt(t.height, e), o = t.shift ? pt(t.shift, e) : 0, l = e.color && e.getColor() || "black", c = new ne("mspace");
    c.setAttribute("mathbackground", l), c.setAttribute("width", ae(n)), c.setAttribute("height", ae(s));
    var d = new ne("mpadded", [c]);
    return o >= 0 ? d.setAttribute("height", ae(o)) : (d.setAttribute("height", ae(o)), d.setAttribute("depth", ae(-o))), d.setAttribute("voffset", ae(o)), d;
  }
});
function B3(t, e, n) {
  for (var s = Dt(t, e, !1), o = e.sizeMultiplier / n.sizeMultiplier, l = 0; l < s.length; l++) {
    var c = s[l].classes.indexOf("katex-sizing");
    c < 0 ? Array.prototype.push.apply(s[l].classes, e.sizingClasses(n)) : s[l].classes[c + 1] === "reset-size" + e.size && (s[l].classes[c + 1] = "reset-size" + n.size), s[l].height *= o, s[l].depth *= o;
  }
  return In(s);
}
var f4 = ["\\tiny", "\\sixptsize", "\\scriptsize", "\\footnotesize", "\\small", "\\normalsize", "\\large", "\\Large", "\\LARGE", "\\huge", "\\Huge"], ib = (t, e) => {
  var n = e.havingSize(t.size);
  return B3(t.body, n, e);
};
ue({
  type: "sizing",
  names: f4,
  numArgs: 0,
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.breakOnTokenText, s = t.funcName, o = t.parser, l = o.parseExpression(!1, n);
    return {
      type: "sizing",
      mode: o.mode,
      // Figure out what size to use based on the list of functions above
      size: f4.indexOf(s) + 1,
      body: l
    };
  },
  htmlBuilder: ib,
  mathmlBuilder: (t, e) => {
    var n = e.havingSize(t.size), s = kr(t.body, n), o = new ne("mstyle", s);
    return o.setAttribute("mathsize", ae(n.sizeMultiplier)), o;
  }
});
ue({
  type: "smash",
  names: ["\\smash"],
  numArgs: 1,
  numOptionalArgs: 1,
  allowedInText: !0,
  handler: (t, e, n) => {
    var s = t.parser, o = !1, l = !1, c = n[0] && Be(n[0], "ordgroup");
    if (c)
      for (var d, p = 0; p < c.body.length; ++p) {
        var g = c.body[p];
        if (d = ml(g).text, d === "t")
          o = !0;
        else if (d === "b")
          l = !0;
        else {
          o = !1, l = !1;
          break;
        }
      }
    else
      o = !0, l = !0;
    var y = e[0];
    return {
      type: "smash",
      mode: s.mode,
      body: y,
      smashHeight: o,
      smashDepth: l
    };
  },
  htmlBuilder: (t, e) => {
    var n = Q([], [We(t.body, e)]);
    if (!t.smashHeight && !t.smashDepth)
      return n;
    if (t.smashHeight && (n.height = 0), t.smashDepth && (n.depth = 0), t.smashHeight && t.smashDepth)
      return Q(["mord", "katex-smash"], [n], e);
    if (n.children)
      for (var s = 0; s < n.children.length; s++)
        t.smashHeight && (n.children[s].height = 0), t.smashDepth && (n.children[s].depth = 0);
    var o = Ge({
      positionType: "firstBaseline",
      children: [{
        type: "elem",
        elem: n
      }]
    });
    return Q(["mord"], [o], e);
  },
  mathmlBuilder: (t, e) => {
    var n = new ne("mpadded", [Je(t.body, e)]);
    return t.smashHeight && n.setAttribute("height", "0px"), t.smashDepth && n.setAttribute("depth", "0px"), n;
  }
});
ue({
  type: "sqrt",
  names: ["\\sqrt"],
  numArgs: 1,
  numOptionalArgs: 1,
  handler(t, e, n) {
    var s = t.parser, o = n[0], l = e[0];
    return {
      type: "sqrt",
      mode: s.mode,
      body: l,
      index: o
    };
  },
  htmlBuilder(t, e) {
    var n = We(t.body, e.havingCrampedStyle());
    n.height === 0 && (n.height = e.fontMetrics().xHeight), n = Fs(n, e);
    var s = e.fontMetrics(), o = s.defaultRuleThickness, l = o;
    e.style.id < Ee.TEXT.id && (l = e.fontMetrics().xHeight);
    var c = o + l / 4, d = n.height + n.depth + c + o, p = Fw(d, e), g = p.span, y = p.ruleWidth, w = p.advanceWidth, S = g.height - y;
    S > n.height + n.depth + c && (c = (c + S - n.height - n.depth) / 2);
    var z = g.height - n.height - c - y;
    n.style.paddingLeft = ae(w);
    var A = Ge({
      positionType: "firstBaseline",
      children: [{
        type: "elem",
        elem: n,
        wrapperClasses: ["svg-align"]
      }, {
        type: "kern",
        size: -(n.height + z)
      }, {
        type: "elem",
        elem: g
      }, {
        type: "kern",
        size: y
      }]
    });
    if (t.index) {
      var P = e.havingStyle(Ee.SCRIPTSCRIPT), D = We(t.index, P, e), q = 0.6 * (A.height - A.depth), H = Ge({
        positionType: "shift",
        positionData: -q,
        children: [{
          type: "elem",
          elem: D
        }]
      }), U = Q(["katex-root"], [H]);
      return Q(["mord", "sqrt"], [U, A], e);
    } else
      return Q(["mord", "sqrt"], [A], e);
  },
  mathmlBuilder(t, e) {
    var n = t.body, s = t.index;
    return s ? new ne("mroot", [Je(n, e), Je(s, e)]) : new ne("msqrt", [Je(n, e)]);
  }
});
var Ld = {
  display: Ee.DISPLAY,
  text: Ee.TEXT,
  script: Ee.SCRIPT,
  scriptscript: Ee.SCRIPTSCRIPT
};
function sb(t) {
  return t in Ld;
}
ue({
  type: "styling",
  names: ["\\displaystyle", "\\textstyle", "\\scriptstyle", "\\scriptscriptstyle"],
  numArgs: 0,
  allowedInText: !0,
  primitive: !0,
  handler(t, e) {
    var n = t.breakOnTokenText, s = t.funcName, o = t.parser, l = o.parseExpression(!0, n), c = s.slice(1, s.length - 5);
    if (!sb(c))
      throw new Error("Unknown style: " + c);
    return {
      type: "styling",
      mode: o.mode,
      // Figure out what style to use by pulling out the style from
      // the function name
      style: c,
      body: l
    };
  },
  htmlBuilder(t, e) {
    var n = Ld[t.style], s = e.havingStyle(n);
    return t.resetFont && (s = s.withFont("")), B3(t.body, s, e);
  },
  mathmlBuilder(t, e) {
    var n = Ld[t.style], s = e.havingStyle(n);
    t.resetFont && (s = s.withFont(""));
    var o = kr(t.body, s), l = new ne("mstyle", o), c = {
      display: ["0", "true"],
      text: ["0", "false"],
      script: ["1", "false"],
      scriptscript: ["2", "false"]
    }, d = c[t.style];
    return l.setAttribute("scriptlevel", d[0]), l.setAttribute("displaystyle", d[1]), l;
  }
});
var ab = function(e, n) {
  var s = e.base;
  if (s)
    if (s.type === "op") {
      var o = s.limits && (n.style.size === Ee.DISPLAY.size || s.alwaysHandleSupSub);
      return o ? R3 : null;
    } else if (s.type === "operatorname") {
      var l = s.alwaysHandleSupSub && (n.style.size === Ee.DISPLAY.size || s.limits);
      return l ? L3 : null;
    } else {
      if (s.type === "accent")
        return Rn(s.base) ? g3 : null;
      if (s.type === "horizBrace") {
        var c = !e.sub;
        return c === s.isOver ? P3 : null;
      } else
        return null;
    }
  else return null;
};
Zi({
  type: "supsub",
  htmlBuilder(t, e) {
    var n = ab(t, e);
    if (n)
      return n(t, e);
    var s = t.base, o = t.sup, l = t.sub, c = We(s, e), d, p, g = e.fontMetrics(), y = 0, w = 0, S = s && Rn(s);
    if (o) {
      var z = e.havingStyle(e.style.sup());
      d = We(o, z, e), S || (y = c.height - z.fontMetrics().supDrop * z.sizeMultiplier / e.sizeMultiplier);
    }
    if (l) {
      var A = e.havingStyle(e.style.sub());
      p = We(l, A, e), S || (w = c.depth + A.fontMetrics().subDrop * A.sizeMultiplier / e.sizeMultiplier);
    }
    var P;
    e.style === Ee.DISPLAY ? P = g.sup1 : e.style.cramped ? P = g.sup3 : P = g.sup2;
    var D = e.sizeMultiplier, q = ae(0.5 / g.ptPerEm / D), H = null;
    if (p) {
      var U = t.base && t.base.type === "op" && t.base.name && (t.base.name === "\\oiint" || t.base.name === "\\oiiint");
      if (c instanceof wr || U) {
        var _;
        H = ae(-((_ = c.italic) != null ? _ : 0));
      }
    }
    var Z;
    if (d && p) {
      y = Math.max(y, P, d.depth + 0.25 * g.xHeight), w = Math.max(w, g.sub2);
      var ee = g.defaultRuleThickness, L = 4 * ee;
      if (y - d.depth - (p.height - w) < L) {
        w = L - (y - d.depth) + p.height;
        var O = 0.8 * g.xHeight - (y - d.depth);
        O > 0 && (y += O, w -= O);
      }
      var se = [{
        type: "elem",
        elem: p,
        shift: w,
        marginRight: q,
        marginLeft: H
      }, {
        type: "elem",
        elem: d,
        shift: -y,
        marginRight: q
      }];
      Z = Ge({
        positionType: "individualShift",
        children: se
      });
    } else if (p) {
      w = Math.max(w, g.sub1, p.height - 0.8 * g.xHeight);
      var le = [{
        type: "elem",
        elem: p,
        marginLeft: H,
        marginRight: q
      }];
      Z = Ge({
        positionType: "shift",
        positionData: w,
        children: le
      });
    } else if (d)
      y = Math.max(y, P, d.depth + 0.25 * g.xHeight), Z = Ge({
        positionType: "shift",
        positionData: -y,
        children: [{
          type: "elem",
          elem: d,
          marginRight: q
        }]
      });
    else
      throw new Error("supsub must have either sup or sub.");
    var Pe = Dd(c, "right") || "mord";
    return Q([Pe], [c, Q(["msupsub"], [Z])], e);
  },
  mathmlBuilder(t, e) {
    var n = !1, s, o;
    t.base && t.base.type === "horizBrace" && (o = !!t.sup, o === t.base.isOver && (n = !0, s = t.base.isOver)), t.base && (t.base.type === "op" || t.base.type === "operatorname") && (t.base.parentIsSupSub = !0);
    var l = [Je(t.base, e)];
    t.sub && l.push(Je(t.sub, e)), t.sup && l.push(Je(t.sup, e));
    var c;
    if (n)
      c = s ? "mover" : "munder";
    else if (t.sub)
      if (t.sup) {
        var g = t.base;
        g && g.type === "op" && g.limits && e.style === Ee.DISPLAY || g && g.type === "operatorname" && g.alwaysHandleSupSub && (e.style === Ee.DISPLAY || g.limits) ? c = "munderover" : c = "msubsup";
      } else {
        var p = t.base;
        p && p.type === "op" && p.limits && (e.style === Ee.DISPLAY || p.alwaysHandleSupSub) || p && p.type === "operatorname" && p.alwaysHandleSupSub && (p.limits || e.style === Ee.DISPLAY) ? c = "munder" : c = "msub";
      }
    else {
      var d = t.base;
      d && d.type === "op" && d.limits && (e.style === Ee.DISPLAY || d.alwaysHandleSupSub) || d && d.type === "operatorname" && d.alwaysHandleSupSub && (d.limits || e.style === Ee.DISPLAY) ? c = "mover" : c = "msup";
    }
    return new ne(c, l);
  }
});
Zi({
  type: "atom",
  htmlBuilder(t, e) {
    return k1(t.text, t.mode, e, ["m" + t.family]);
  },
  mathmlBuilder(t, e) {
    var n = new ne("mo", [Ir(t.text, t.mode)]);
    if (t.family === "bin") {
      var s = z1(t, e);
      s === "bold-italic" && n.setAttribute("mathvariant", s);
    } else t.family === "punct" ? n.setAttribute("separator", "true") : (t.family === "open" || t.family === "close") && n.setAttribute("stretchy", "false");
    return n;
  }
});
var O3 = {
  mi: "italic",
  mn: "normal",
  mtext: "normal"
};
Zi({
  type: "mathord",
  htmlBuilder(t, e) {
    return hl(t, e);
  },
  mathmlBuilder(t, e) {
    var n = new ne("mi", [Ir(t.text, t.mode, e)]), s = z1(t, e) || "italic";
    return s !== O3[n.type] && n.setAttribute("mathvariant", s), n;
  }
});
Zi({
  type: "textord",
  htmlBuilder(t, e) {
    return hl(t, e);
  },
  mathmlBuilder(t, e) {
    var n = Ir(t.text, t.mode, e), s = z1(t, e) || "normal", o;
    return t.mode === "text" ? o = new ne("mtext", [n]) : /[0-9]/.test(t.text) ? o = new ne("mn", [n]) : t.text === "\\prime" ? o = new ne("mo", [n]) : o = new ne("mi", [n]), s !== O3[o.type] && o.setAttribute("mathvariant", s), o;
  }
});
var p4 = /* @__PURE__ */ new Map([["\\nobreak", "nobreak"], ["\\allowbreak", "allowbreak"]]), m4 = /* @__PURE__ */ new Map([[" ", {}], ["\\ ", {}], ["~", {
  className: "nobreak"
}], ["\\space", {}], ["\\nobreakspace", {
  className: "nobreak"
}]]);
Zi({
  type: "spacing",
  htmlBuilder(t, e) {
    var n = m4.get(t.text), s = p4.get(t.text);
    if (n) {
      var o = n.className || "";
      if (t.mode === "text") {
        var l = hl(t, e);
        return l.classes.push(o), l;
      } else
        return Q(["mspace", o], [k1(t.text, t.mode, e)], e);
    } else {
      if (s)
        return Q(["mspace", s], [], e);
      throw new re('Unknown type of space "' + t.text + '"');
    }
  },
  mathmlBuilder(t, e) {
    var n;
    if (m4.has(t.text))
      n = new ne("mtext", [new bt(" ")]);
    else {
      if (p4.has(t.text))
        return new ne("mspace");
      throw new re('Unknown type of space "' + t.text + '"');
    }
    return n;
  }
});
var g4 = () => {
  var t = new ne("mtd", []);
  return t.setAttribute("width", "50%"), t;
};
Zi({
  type: "tag",
  mathmlBuilder(t, e) {
    var n = new ne("mtable", [new ne("mtr", [g4(), new ne("mtd", [vi(t.body, e)]), g4(), new ne("mtd", [vi(t.tag, e)])])]);
    return n.setAttribute("width", "100%"), n;
  }
});
var v4 = {
  "\\text": void 0,
  "\\textrm": "textrm",
  "\\textsf": "textsf",
  "\\texttt": "texttt",
  "\\textnormal": "textrm"
}, y4 = {
  "\\textbf": "textbf",
  "\\textmd": "textmd"
}, ob = {
  "\\textit": "textit",
  "\\textup": "textup"
}, x4 = (t, e) => {
  var n = t.font;
  if (n) {
    if (v4[n])
      return e.withTextFontFamily(v4[n]);
    if (y4[n])
      return e.withTextFontWeight(y4[n]);
    if (n === "\\emph")
      return e.fontShape === "textit" ? e.withTextFontShape("textup") : e.withTextFontShape("textit");
  } else return e;
  return e.withTextFontShape(ob[n]);
};
ue({
  type: "text",
  names: [
    // Font families
    "\\text",
    "\\textrm",
    "\\textsf",
    "\\texttt",
    "\\textnormal",
    // Font weights
    "\\textbf",
    "\\textmd",
    // Font Shapes
    "\\textit",
    "\\textup",
    "\\emph"
  ],
  numArgs: 1,
  argTypes: ["text"],
  allowedInArgument: !0,
  allowedInText: !0,
  handler(t, e) {
    var n = t.parser, s = t.funcName, o = e[0];
    return {
      type: "text",
      mode: n.mode,
      body: wt(o),
      font: s
    };
  },
  htmlBuilder(t, e) {
    var n = x4(t, e), s = Dt(t.body, n, !0);
    return Q(["mord", "text"], s, n);
  },
  mathmlBuilder(t, e) {
    var n = x4(t, e);
    return vi(t.body, n);
  }
});
ue({
  type: "underline",
  names: ["\\underline"],
  numArgs: 1,
  allowedInText: !0,
  handler(t, e) {
    var n = t.parser;
    return {
      type: "underline",
      mode: n.mode,
      body: e[0]
    };
  },
  htmlBuilder(t, e) {
    var n = We(t.body, e), s = Os("underline-line", e), o = e.fontMetrics().defaultRuleThickness, l = Ge({
      positionType: "top",
      positionData: n.height,
      children: [{
        type: "kern",
        size: o
      }, {
        type: "elem",
        elem: s
      }, {
        type: "kern",
        size: 3 * o
      }, {
        type: "elem",
        elem: n
      }]
    });
    return Q(["mord", "katex-underline"], [l], e);
  },
  mathmlBuilder(t, e) {
    var n = new ne("mo", [new bt("‾")]);
    n.setAttribute("stretchy", "true");
    var s = new ne("munder", [Je(t.body, e), n]);
    return s.setAttribute("accentunder", "true"), s;
  }
});
ue({
  type: "vcenter",
  names: ["\\vcenter"],
  numArgs: 1,
  argTypes: ["original"],
  // In LaTeX, \vcenter can act only on a box.
  allowedInText: !1,
  handler(t, e) {
    var n = t.parser;
    return {
      type: "vcenter",
      mode: n.mode,
      body: e[0]
    };
  },
  htmlBuilder(t, e) {
    var n = We(t.body, e), s = e.fontMetrics().axisHeight, o = 0.5 * (n.height - s - (n.depth + s));
    return Ge({
      positionType: "shift",
      positionData: o,
      children: [{
        type: "elem",
        elem: n
      }]
    });
  },
  mathmlBuilder(t, e) {
    var n = new ne("mpadded", [Je(t.body, e)], ["vcenter"]);
    return new ne("mrow", [n]);
  }
});
ue({
  type: "verb",
  names: ["\\verb"],
  numArgs: 0,
  allowedInText: !0,
  handler(t, e, n) {
    throw new re("\\verb ended by end of line instead of matching delimiter");
  },
  htmlBuilder(t, e) {
    for (var n = w4(t), s = [], o = e.havingStyle(e.style.text()), l = 0; l < n.length; l++) {
      var c = n[l];
      c === "~" && (c = "\\textasciitilde"), s.push(Xt(c, "Typewriter-Regular", t.mode, o, ["mord", "texttt"]));
    }
    return Q(["mord", "text"].concat(o.sizingClasses(e)), s3(s), o);
  },
  mathmlBuilder(t, e) {
    var n = new bt(w4(t)), s = new ne("mtext", [n]);
    return s.setAttribute("mathvariant", "monospace"), s;
  }
});
var w4 = (t) => t.body.replace(/ /g, t.star ? "␣" : " "), di = u3, F3 = `[ \r
	]`, lb = "\\\\[a-zA-Z@]+", ub = "\\\\[^\uD800-\uDFFF]", cb = "(" + lb + ")" + F3 + "*", db = `\\\\(
|[ \r	]+
?)[ \r	]*`, Id = "[̀-ͯ]", hb = new RegExp(Id + "+$"), fb = "(" + F3 + "+)|" + // whitespace
(db + "|") + // \whitespace
"([!-\\[\\]-‧‪-퟿豈-￿]" + // single codepoint
(Id + "*") + // ...plus accents
"|[\uD800-\uDBFF][\uDC00-\uDFFF]" + // surrogate pair
(Id + "*") + // ...plus accents
"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5" + // \verb unstarred
("|" + cb) + // \macroName + spaces
("|" + ub + ")");
class b4 {
  constructor(e, n) {
    this.input = void 0, this.settings = void 0, this.tokenRegex = void 0, this.catcodes = void 0, this.input = e, this.settings = n, this.tokenRegex = new RegExp(fb, "g"), this.catcodes = {
      "%": 14,
      // comment character
      "~": 13
      // active character
    };
  }
  setCatcode(e, n) {
    this.catcodes[e] = n;
  }
  /**
   * This function lexes a single token.
   */
  lex() {
    var e = this.input, n = this.tokenRegex.lastIndex;
    if (n === e.length)
      return new xr("EOF", new cr(this, n, n));
    var s = this.tokenRegex.exec(e);
    if (s === null || s.index !== n)
      throw new re("Unexpected character: '" + e[n] + "'", new xr(e[n], new cr(this, n, n + 1)));
    var o = s[6] || s[3] || (s[2] ? "\\ " : " ");
    if (this.catcodes[o] === 14) {
      var l = e.indexOf(`
`, this.tokenRegex.lastIndex);
      return l === -1 ? (this.tokenRegex.lastIndex = e.length, dr({
        strict: this.settings.strict,
        errorCode: "commentAtEnd",
        errorMsg: "% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)",
        report: !0
      })) : this.tokenRegex.lastIndex = l + 1, this.lex();
    }
    return new xr(o, new cr(this, n, this.tokenRegex.lastIndex));
  }
}
class pb {
  /**
   * Both arguments are optional.  The first argument is an object of
   * built-in mappings which never change.  The second argument is an object
   * of initial (global-level) mappings, which will constantly change
   * according to any global/top-level `set`s done.
   */
  constructor(e, n) {
    e === void 0 && (e = {}), n === void 0 && (n = {}), this.current = void 0, this.builtins = void 0, this.undefStack = void 0, this.current = n, this.builtins = e, this.undefStack = [];
  }
  /**
   * Start a new nested group, affecting future local `set`s.
   */
  beginGroup() {
    this.undefStack.push({});
  }
  /**
   * End current nested group, restoring values before the group began.
   */
  endGroup() {
    if (this.undefStack.length === 0)
      throw new re("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");
    var e = this.undefStack.pop();
    for (var n of Object.keys(e))
      e[n] === void 0 ? delete this.current[n] : this.current[n] = e[n];
  }
  /**
   * Ends all currently nested groups (if any), restoring values before the
   * groups began.  Useful in case of an error in the middle of parsing.
   */
  endGroups() {
    for (; this.undefStack.length > 0; )
      this.endGroup();
  }
  /**
   * Detect whether `name` has a definition.  Equivalent to
   * `get(name) != null`.
   */
  has(e) {
    return Object.prototype.hasOwnProperty.call(this.current, e) || Object.prototype.hasOwnProperty.call(this.builtins, e);
  }
  /**
   * Get the current value of a name, or `undefined` if there is no value.
   *
   * Note: Do not use `if (namespace.get(...))` to detect whether a macro
   * is defined, as the definition may be the empty string which evaluates
   * to `false` in JavaScript.  Use `if (namespace.get(...) != null)` or
   * `if (namespace.has(...))`.
   */
  get(e) {
    return Object.prototype.hasOwnProperty.call(this.current, e) ? this.current[e] : Object.prototype.hasOwnProperty.call(this.builtins, e) ? this.builtins[e] : void 0;
  }
  /**
   * Set the current value of a name, and optionally set it globally too.
   * Local set() sets the current value and (when appropriate) adds an undo
   * operation to the undo stack.  Global set() may change the undo
   * operation at every level, so takes time linear in their number.
   * A value of undefined means to delete existing definitions.
   */
  set(e, n, s) {
    if (s === void 0 && (s = !1), s) {
      for (var o = 0; o < this.undefStack.length; o++)
        delete this.undefStack[o][e];
      this.undefStack.length > 0 && (this.undefStack[this.undefStack.length - 1][e] = n);
    } else {
      var l = this.undefStack[this.undefStack.length - 1];
      l && !Object.prototype.hasOwnProperty.call(l, e) && (l[e] = Object.prototype.hasOwnProperty.call(this.current, e) ? this.current[e] : void 0);
    }
    n == null ? delete this.current[e] : this.current[e] = n;
  }
}
var mb = A3;
C("\\noexpand", function(t) {
  var e = t.popToken();
  return t.isExpandable(e.text) && (e.noexpand = !0, e.treatAsRelax = !0), {
    tokens: [e],
    numArgs: 0
  };
});
C("\\expandafter", function(t) {
  var e = t.popToken();
  return t.expandOnce(!0), {
    tokens: [e],
    numArgs: 0
  };
});
C("\\@firstoftwo", function(t) {
  var e = t.consumeArgs(2);
  return {
    tokens: e[0],
    numArgs: 0
  };
});
C("\\@secondoftwo", function(t) {
  var e = t.consumeArgs(2);
  return {
    tokens: e[1],
    numArgs: 0
  };
});
C("\\@ifnextchar", function(t) {
  var e = t.consumeArgs(3);
  t.consumeSpaces();
  var n = t.future();
  return e[0].length === 1 && e[0][0].text === n.text ? {
    tokens: e[1],
    numArgs: 0
  } : {
    tokens: e[2],
    numArgs: 0
  };
});
C("\\@ifstar", "\\@ifnextchar *{\\@firstoftwo{#1}}");
C("\\TextOrMath", function(t) {
  var e = t.consumeArgs(2);
  return t.mode === "text" ? {
    tokens: e[0],
    numArgs: 0
  } : {
    tokens: e[1],
    numArgs: 0
  };
});
var k4 = {
  0: 0,
  1: 1,
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  6: 6,
  7: 7,
  8: 8,
  9: 9,
  a: 10,
  A: 10,
  b: 11,
  B: 11,
  c: 12,
  C: 12,
  d: 13,
  D: 13,
  e: 14,
  E: 14,
  f: 15,
  F: 15
};
C("\\char", function(t) {
  var e = t.popToken(), n, s = 0;
  if (e.text === "'")
    n = 8, e = t.popToken();
  else if (e.text === '"')
    n = 16, e = t.popToken();
  else if (e.text === "`")
    if (e = t.popToken(), e.text[0] === "\\")
      s = e.text.charCodeAt(1);
    else {
      if (e.text === "EOF")
        throw new re("\\char` missing argument");
      s = e.text.charCodeAt(0);
    }
  else
    n = 10;
  if (n) {
    if (s = k4[e.text], s == null || s >= n)
      throw new re("Invalid base-" + n + " digit " + e.text);
    for (var o; (o = k4[t.future().text]) != null && o < n; )
      s *= n, s += o, t.popToken();
  }
  return "\\@char{" + s + "}";
});
var D1 = (t, e, n, s) => {
  var o = t.consumeArg().tokens;
  if (o.length !== 1)
    throw new re("\\newcommand's first argument must be a macro name");
  var l = o[0].text, c = t.isDefined(l);
  if (c && !e)
    throw new re("\\newcommand{" + l + "} attempting to redefine " + (l + "; use \\renewcommand"));
  if (!c && !n)
    throw new re("\\renewcommand{" + l + "} when command " + l + " does not yet exist; use \\newcommand");
  var d = 0;
  if (o = t.consumeArg().tokens, o.length === 1 && o[0].text === "[") {
    for (var p = "", g = t.expandNextToken(); g.text !== "]" && g.text !== "EOF"; )
      p += g.text, g = t.expandNextToken();
    if (!p.match(/^\s*[0-9]+\s*$/))
      throw new re("Invalid number of arguments: " + p);
    d = parseInt(p), o = t.consumeArg().tokens;
  }
  return c && s || t.macros.set(l, {
    tokens: o,
    numArgs: d
  }), "";
};
C("\\newcommand", (t) => D1(t, !1, !0, !1));
C("\\renewcommand", (t) => D1(t, !0, !1, !1));
C("\\providecommand", (t) => D1(t, !0, !0, !0));
C("\\message", (t) => {
  var e = t.consumeArgs(1)[0];
  return console.log(e.reverse().map((n) => n.text).join("")), "";
});
C("\\errmessage", (t) => {
  var e = t.consumeArgs(1)[0];
  return console.error(e.reverse().map((n) => n.text).join("")), "";
});
C("\\show", (t) => {
  var e = t.popToken(), n = e.text;
  return console.log(e, t.macros.get(n), di[n], ut.math[n], ut.text[n]), "";
});
C("\\bgroup", "{");
C("\\egroup", "}");
C("~", "\\nobreakspace");
C("\\lq", "`");
C("\\rq", "'");
C("\\aa", "\\r a");
C("\\AA", "\\r A");
C("\\textcopyright", "\\html@mathml{\\textcircled{c}}{\\char`©}");
C("\\copyright", "\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");
C("\\textregistered", "\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}");
C("ℬ", "\\mathscr{B}");
C("ℰ", "\\mathscr{E}");
C("ℱ", "\\mathscr{F}");
C("ℋ", "\\mathscr{H}");
C("ℐ", "\\mathscr{I}");
C("ℒ", "\\mathscr{L}");
C("ℳ", "\\mathscr{M}");
C("ℛ", "\\mathscr{R}");
C("ℭ", "\\mathfrak{C}");
C("ℌ", "\\mathfrak{H}");
C("ℨ", "\\mathfrak{Z}");
C("\\Bbbk", "\\Bbb{k}");
C("\\llap", "\\mathllap{\\textrm{#1}}");
C("\\rlap", "\\mathrlap{\\textrm{#1}}");
C("\\clap", "\\mathclap{\\textrm{#1}}");
C("\\mathstrut", "\\vphantom{(}");
C("\\underbar", "\\underline{\\text{#1}}");
C("\\not", '\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}');
C("\\neq", "\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}");
C("\\ne", "\\neq");
C("≠", "\\neq");
C("\\notin", "\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}");
C("∉", "\\notin");
C("≘", "\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}");
C("≙", "\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}");
C("≚", "\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}");
C("≛", "\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}");
C("≝", "\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}");
C("≞", "\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}");
C("≟", "\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}");
C("⟂", "\\perp");
C("‼", "\\mathclose{!\\mkern-0.8mu!}");
C("∌", "\\notni");
C("⌜", "\\ulcorner");
C("⌝", "\\urcorner");
C("⌞", "\\llcorner");
C("⌟", "\\lrcorner");
C("©", "\\copyright");
C("®", "\\textregistered");
C("\\ulcorner", '\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');
C("\\urcorner", '\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');
C("\\llcorner", '\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');
C("\\lrcorner", '\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');
C("\\vdots", "{\\varvdots\\rule{0pt}{15pt}}");
C("⋮", "\\vdots");
C("\\varGamma", "\\mathit{\\Gamma}");
C("\\varDelta", "\\mathit{\\Delta}");
C("\\varTheta", "\\mathit{\\Theta}");
C("\\varLambda", "\\mathit{\\Lambda}");
C("\\varXi", "\\mathit{\\Xi}");
C("\\varPi", "\\mathit{\\Pi}");
C("\\varSigma", "\\mathit{\\Sigma}");
C("\\varUpsilon", "\\mathit{\\Upsilon}");
C("\\varPhi", "\\mathit{\\Phi}");
C("\\varPsi", "\\mathit{\\Psi}");
C("\\varOmega", "\\mathit{\\Omega}");
C("\\substack", "\\begin{subarray}{c}#1\\end{subarray}");
C("\\colon", "\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");
C("\\boxed", "\\fbox{$\\displaystyle{#1}$}");
C("\\iff", "\\DOTSB\\;\\Longleftrightarrow\\;");
C("\\implies", "\\DOTSB\\;\\Longrightarrow\\;");
C("\\impliedby", "\\DOTSB\\;\\Longleftarrow\\;");
C("\\dddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");
C("\\ddddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");
var S4 = {
  ",": "\\dotsc",
  "\\not": "\\dotsb",
  // \keybin@ checks for the following:
  "+": "\\dotsb",
  "=": "\\dotsb",
  "<": "\\dotsb",
  ">": "\\dotsb",
  "-": "\\dotsb",
  "*": "\\dotsb",
  ":": "\\dotsb",
  // Symbols whose definition starts with \DOTSB:
  "\\DOTSB": "\\dotsb",
  "\\coprod": "\\dotsb",
  "\\bigvee": "\\dotsb",
  "\\bigwedge": "\\dotsb",
  "\\biguplus": "\\dotsb",
  "\\bigcap": "\\dotsb",
  "\\bigcup": "\\dotsb",
  "\\prod": "\\dotsb",
  "\\sum": "\\dotsb",
  "\\bigotimes": "\\dotsb",
  "\\bigoplus": "\\dotsb",
  "\\bigodot": "\\dotsb",
  "\\bigsqcup": "\\dotsb",
  "\\And": "\\dotsb",
  "\\longrightarrow": "\\dotsb",
  "\\Longrightarrow": "\\dotsb",
  "\\longleftarrow": "\\dotsb",
  "\\Longleftarrow": "\\dotsb",
  "\\longleftrightarrow": "\\dotsb",
  "\\Longleftrightarrow": "\\dotsb",
  "\\mapsto": "\\dotsb",
  "\\longmapsto": "\\dotsb",
  "\\hookrightarrow": "\\dotsb",
  "\\doteq": "\\dotsb",
  // Symbols whose definition starts with \mathbin:
  "\\mathbin": "\\dotsb",
  // Symbols whose definition starts with \mathrel:
  "\\mathrel": "\\dotsb",
  "\\relbar": "\\dotsb",
  "\\Relbar": "\\dotsb",
  "\\xrightarrow": "\\dotsb",
  "\\xleftarrow": "\\dotsb",
  // Symbols whose definition starts with \DOTSI:
  "\\DOTSI": "\\dotsi",
  "\\int": "\\dotsi",
  "\\oint": "\\dotsi",
  "\\iint": "\\dotsi",
  "\\iiint": "\\dotsi",
  "\\iiiint": "\\dotsi",
  "\\idotsint": "\\dotsi",
  // Symbols whose definition starts with \DOTSX:
  "\\DOTSX": "\\dotsx"
}, gb = /* @__PURE__ */ new Set(["bin", "rel"]);
C("\\dots", function(t) {
  var e = "\\dotso", n = t.expandAfterFuture().text;
  return n in S4 ? e = S4[n] : (n.slice(0, 4) === "\\not" || n in ut.math && gb.has(ut.math[n].group)) && (e = "\\dotsb"), e;
});
var P1 = {
  // \rightdelim@ checks for the following:
  ")": !0,
  "]": !0,
  "\\rbrack": !0,
  "\\}": !0,
  "\\rbrace": !0,
  "\\rangle": !0,
  "\\rceil": !0,
  "\\rfloor": !0,
  "\\rgroup": !0,
  "\\rmoustache": !0,
  "\\right": !0,
  "\\bigr": !0,
  "\\biggr": !0,
  "\\Bigr": !0,
  "\\Biggr": !0,
  // \extra@ also tests for the following:
  $: !0,
  // \extrap@ checks for the following:
  ";": !0,
  ".": !0,
  ",": !0
};
C("\\dotso", function(t) {
  var e = t.future().text;
  return e in P1 ? "\\ldots\\," : "\\ldots";
});
C("\\dotsc", function(t) {
  var e = t.future().text;
  return e in P1 && e !== "," ? "\\ldots\\," : "\\ldots";
});
C("\\cdots", function(t) {
  var e = t.future().text;
  return e in P1 ? "\\@cdots\\," : "\\@cdots";
});
C("\\dotsb", "\\cdots");
C("\\dotsm", "\\cdots");
C("\\dotsi", "\\!\\cdots");
C("\\dotsx", "\\ldots\\,");
C("\\DOTSI", "\\relax");
C("\\DOTSB", "\\relax");
C("\\DOTSX", "\\relax");
C("\\tmspace", "\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");
C("\\,", "\\tmspace+{3mu}{.1667em}");
C("\\thinspace", "\\,");
C("\\>", "\\mskip{4mu}");
C("\\:", "\\tmspace+{4mu}{.2222em}");
C("\\medspace", "\\:");
C("\\;", "\\tmspace+{5mu}{.2777em}");
C("\\thickspace", "\\;");
C("\\!", "\\tmspace-{3mu}{.1667em}");
C("\\negthinspace", "\\!");
C("\\negmedspace", "\\tmspace-{4mu}{.2222em}");
C("\\negthickspace", "\\tmspace-{5mu}{.277em}");
C("\\enspace", "\\kern.5em ");
C("\\enskip", "\\hskip.5em\\relax");
C("\\quad", "\\hskip1em\\relax");
C("\\qquad", "\\hskip2em\\relax");
C("\\tag", "\\@ifstar\\tag@literal\\tag@paren");
C("\\tag@paren", "\\tag@literal{({#1})}");
C("\\tag@literal", (t) => {
  if (t.macros.get("\\df@tag"))
    throw new re("Multiple \\tag");
  return "\\gdef\\df@tag{\\text{#1}}";
});
C("\\bmod", "\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");
C("\\pod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");
C("\\pmod", "\\pod{{\\rm mod}\\mkern6mu#1}");
C("\\mod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");
C("\\newline", "\\\\\\relax");
C("\\TeX", "\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");
var V3 = ae(an["Main-Regular"][84][1] - 0.7 * an["Main-Regular"][65][1]);
C("\\LaTeX", "\\textrm{\\html@mathml{" + ("L\\kern-.36em\\raisebox{" + V3 + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{LaTeX}}");
C("\\KaTeX", "\\textrm{\\html@mathml{" + ("K\\kern-.17em\\raisebox{" + V3 + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{KaTeX}}");
C("\\hspace", "\\@ifstar\\@hspacer\\@hspace");
C("\\@hspace", "\\hskip #1\\relax");
C("\\@hspacer", "\\rule{0pt}{0pt}\\hskip #1\\relax");
C("\\ordinarycolon", ":");
C("\\vcentcolon", "\\mathrel{\\mathop\\ordinarycolon}");
C("\\dblcolon", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');
C("\\coloneqq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');
C("\\Coloneqq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');
C("\\coloneq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');
C("\\Coloneq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');
C("\\eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');
C("\\Eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');
C("\\eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');
C("\\Eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');
C("\\colonapprox", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');
C("\\Colonapprox", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');
C("\\colonsim", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');
C("\\Colonsim", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');
C("∷", "\\dblcolon");
C("∹", "\\eqcolon");
C("≔", "\\coloneqq");
C("≕", "\\eqqcolon");
C("⩴", "\\Coloneqq");
C("\\ratio", "\\vcentcolon");
C("\\coloncolon", "\\dblcolon");
C("\\colonequals", "\\coloneqq");
C("\\coloncolonequals", "\\Coloneqq");
C("\\equalscolon", "\\eqqcolon");
C("\\equalscoloncolon", "\\Eqqcolon");
C("\\colonminus", "\\coloneq");
C("\\coloncolonminus", "\\Coloneq");
C("\\minuscolon", "\\eqcolon");
C("\\minuscoloncolon", "\\Eqcolon");
C("\\coloncolonapprox", "\\Colonapprox");
C("\\coloncolonsim", "\\Colonsim");
C("\\simcolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");
C("\\simcoloncolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");
C("\\approxcolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");
C("\\approxcoloncolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");
C("\\notni", "\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}");
C("\\limsup", "\\DOTSB\\operatorname*{lim\\,sup}");
C("\\liminf", "\\DOTSB\\operatorname*{lim\\,inf}");
C("\\injlim", "\\DOTSB\\operatorname*{inj\\,lim}");
C("\\projlim", "\\DOTSB\\operatorname*{proj\\,lim}");
C("\\varlimsup", "\\DOTSB\\operatorname*{\\overline{lim}}");
C("\\varliminf", "\\DOTSB\\operatorname*{\\underline{lim}}");
C("\\varinjlim", "\\DOTSB\\operatorname*{\\underrightarrow{lim}}");
C("\\varprojlim", "\\DOTSB\\operatorname*{\\underleftarrow{lim}}");
C("\\gvertneqq", "\\html@mathml{\\@gvertneqq}{≩}");
C("\\lvertneqq", "\\html@mathml{\\@lvertneqq}{≨}");
C("\\ngeqq", "\\html@mathml{\\@ngeqq}{≱}");
C("\\ngeqslant", "\\html@mathml{\\@ngeqslant}{≱}");
C("\\nleqq", "\\html@mathml{\\@nleqq}{≰}");
C("\\nleqslant", "\\html@mathml{\\@nleqslant}{≰}");
C("\\nshortmid", "\\html@mathml{\\@nshortmid}{∤}");
C("\\nshortparallel", "\\html@mathml{\\@nshortparallel}{∦}");
C("\\nsubseteqq", "\\html@mathml{\\@nsubseteqq}{⊈}");
C("\\nsupseteqq", "\\html@mathml{\\@nsupseteqq}{⊉}");
C("\\varsubsetneq", "\\html@mathml{\\@varsubsetneq}{⊊}");
C("\\varsubsetneqq", "\\html@mathml{\\@varsubsetneqq}{⫋}");
C("\\varsupsetneq", "\\html@mathml{\\@varsupsetneq}{⊋}");
C("\\varsupsetneqq", "\\html@mathml{\\@varsupsetneqq}{⫌}");
C("\\imath", "\\html@mathml{\\@imath}{ı}");
C("\\jmath", "\\html@mathml{\\@jmath}{ȷ}");
C("\\llbracket", "\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}");
C("\\rrbracket", "\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}");
C("⟦", "\\llbracket");
C("⟧", "\\rrbracket");
C("\\lBrace", "\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}");
C("\\rBrace", "\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}");
C("↤", "\\mapsfrom");
C("\\mapsfrom", "\\html@mathml{\\mathrel{\\mathreflectbox{\\mapsto}}}{\\mathrel{\\char`↤}}");
C("⦃", "\\lBrace");
C("⦄", "\\rBrace");
C("\\minuso", "\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`⦵}}");
C("⦵", "\\minuso");
C("\\darr", "\\downarrow");
C("\\dArr", "\\Downarrow");
C("\\Darr", "\\Downarrow");
C("\\lang", "\\langle");
C("\\rang", "\\rangle");
C("\\uarr", "\\uparrow");
C("\\uArr", "\\Uparrow");
C("\\Uarr", "\\Uparrow");
C("\\N", "\\mathbb{N}");
C("\\R", "\\mathbb{R}");
C("\\Z", "\\mathbb{Z}");
C("\\alef", "\\aleph");
C("\\alefsym", "\\aleph");
C("\\Alpha", "\\mathrm{A}");
C("\\Beta", "\\mathrm{B}");
C("\\bull", "\\bullet");
C("\\Chi", "\\mathrm{X}");
C("\\clubs", "\\clubsuit");
C("\\cnums", "\\mathbb{C}");
C("\\Complex", "\\mathbb{C}");
C("\\Dagger", "\\ddagger");
C("\\diamonds", "\\diamondsuit");
C("\\empty", "\\emptyset");
C("\\Epsilon", "\\mathrm{E}");
C("\\Eta", "\\mathrm{H}");
C("\\exist", "\\exists");
C("\\harr", "\\leftrightarrow");
C("\\hArr", "\\Leftrightarrow");
C("\\Harr", "\\Leftrightarrow");
C("\\hearts", "\\heartsuit");
C("\\image", "\\Im");
C("\\infin", "\\infty");
C("\\Iota", "\\mathrm{I}");
C("\\isin", "\\in");
C("\\Kappa", "\\mathrm{K}");
C("\\larr", "\\leftarrow");
C("\\lArr", "\\Leftarrow");
C("\\Larr", "\\Leftarrow");
C("\\lrarr", "\\leftrightarrow");
C("\\lrArr", "\\Leftrightarrow");
C("\\Lrarr", "\\Leftrightarrow");
C("\\Mu", "\\mathrm{M}");
C("\\natnums", "\\mathbb{N}");
C("\\Nu", "\\mathrm{N}");
C("\\Omicron", "\\mathrm{O}");
C("\\plusmn", "\\pm");
C("\\rarr", "\\rightarrow");
C("\\rArr", "\\Rightarrow");
C("\\Rarr", "\\Rightarrow");
C("\\real", "\\Re");
C("\\reals", "\\mathbb{R}");
C("\\Reals", "\\mathbb{R}");
C("\\Rho", "\\mathrm{P}");
C("\\sdot", "\\cdot");
C("\\sect", "\\S");
C("\\spades", "\\spadesuit");
C("\\sub", "\\subset");
C("\\sube", "\\subseteq");
C("\\supe", "\\supseteq");
C("\\Tau", "\\mathrm{T}");
C("\\thetasym", "\\vartheta");
C("\\weierp", "\\wp");
C("\\Zeta", "\\mathrm{Z}");
C("\\argmin", "\\DOTSB\\operatorname*{arg\\,min}");
C("\\argmax", "\\DOTSB\\operatorname*{arg\\,max}");
C("\\plim", "\\DOTSB\\mathop{\\operatorname{plim}}\\limits");
C("\\bra", "\\mathinner{\\langle{#1}|}");
C("\\ket", "\\mathinner{|{#1}\\rangle}");
C("\\braket", "\\mathinner{\\langle{#1}\\rangle}");
C("\\Bra", "\\left\\langle#1\\right|");
C("\\Ket", "\\left|#1\\right\\rangle");
var q3 = (t) => (e) => {
  var n = e.consumeArg().tokens, s = e.consumeArg().tokens, o = e.consumeArg().tokens, l = e.consumeArg().tokens, c = e.macros.get("|"), d = e.macros.get("\\|");
  e.macros.beginGroup();
  var p = (w) => (S) => {
    t && (S.macros.set("|", c), o.length && S.macros.set("\\|", d));
    var z = w;
    if (!w && o.length) {
      var A = S.future();
      A.text === "|" && (S.popToken(), z = !0);
    }
    return {
      tokens: z ? o : s,
      numArgs: 0
    };
  };
  e.macros.set("|", p(!1)), o.length && e.macros.set("\\|", p(!0));
  var g = e.consumeArg().tokens, y = e.expandTokens([
    ...l,
    ...g,
    ...n
    // reversed
  ]);
  return e.macros.endGroup(), {
    tokens: y.reverse(),
    numArgs: 0
  };
};
C("\\bra@ket", q3(!1));
C("\\bra@set", q3(!0));
C("\\Braket", "\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");
C("\\Set", "\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");
C("\\set", "\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");
C("\\angln", "{\\angl n}");
C("\\blue", "\\textcolor{##6495ed}{#1}");
C("\\orange", "\\textcolor{##ffa500}{#1}");
C("\\pink", "\\textcolor{##ff00af}{#1}");
C("\\red", "\\textcolor{##df0030}{#1}");
C("\\green", "\\textcolor{##28ae7b}{#1}");
C("\\gray", "\\textcolor{gray}{#1}");
C("\\purple", "\\textcolor{##9d38bd}{#1}");
C("\\blueA", "\\textcolor{##ccfaff}{#1}");
C("\\blueB", "\\textcolor{##80f6ff}{#1}");
C("\\blueC", "\\textcolor{##63d9ea}{#1}");
C("\\blueD", "\\textcolor{##11accd}{#1}");
C("\\blueE", "\\textcolor{##0c7f99}{#1}");
C("\\tealA", "\\textcolor{##94fff5}{#1}");
C("\\tealB", "\\textcolor{##26edd5}{#1}");
C("\\tealC", "\\textcolor{##01d1c1}{#1}");
C("\\tealD", "\\textcolor{##01a995}{#1}");
C("\\tealE", "\\textcolor{##208170}{#1}");
C("\\greenA", "\\textcolor{##b6ffb0}{#1}");
C("\\greenB", "\\textcolor{##8af281}{#1}");
C("\\greenC", "\\textcolor{##74cf70}{#1}");
C("\\greenD", "\\textcolor{##1fab54}{#1}");
C("\\greenE", "\\textcolor{##0d923f}{#1}");
C("\\goldA", "\\textcolor{##ffd0a9}{#1}");
C("\\goldB", "\\textcolor{##ffbb71}{#1}");
C("\\goldC", "\\textcolor{##ff9c39}{#1}");
C("\\goldD", "\\textcolor{##e07d10}{#1}");
C("\\goldE", "\\textcolor{##a75a05}{#1}");
C("\\redA", "\\textcolor{##fca9a9}{#1}");
C("\\redB", "\\textcolor{##ff8482}{#1}");
C("\\redC", "\\textcolor{##f9685d}{#1}");
C("\\redD", "\\textcolor{##e84d39}{#1}");
C("\\redE", "\\textcolor{##bc2612}{#1}");
C("\\maroonA", "\\textcolor{##ffbde0}{#1}");
C("\\maroonB", "\\textcolor{##ff92c6}{#1}");
C("\\maroonC", "\\textcolor{##ed5fa6}{#1}");
C("\\maroonD", "\\textcolor{##ca337c}{#1}");
C("\\maroonE", "\\textcolor{##9e034e}{#1}");
C("\\purpleA", "\\textcolor{##ddd7ff}{#1}");
C("\\purpleB", "\\textcolor{##c6b9fc}{#1}");
C("\\purpleC", "\\textcolor{##aa87ff}{#1}");
C("\\purpleD", "\\textcolor{##7854ab}{#1}");
C("\\purpleE", "\\textcolor{##543b78}{#1}");
C("\\mintA", "\\textcolor{##f5f9e8}{#1}");
C("\\mintB", "\\textcolor{##edf2df}{#1}");
C("\\mintC", "\\textcolor{##e0e5cc}{#1}");
C("\\grayA", "\\textcolor{##f6f7f7}{#1}");
C("\\grayB", "\\textcolor{##f0f1f2}{#1}");
C("\\grayC", "\\textcolor{##e3e5e6}{#1}");
C("\\grayD", "\\textcolor{##d6d8da}{#1}");
C("\\grayE", "\\textcolor{##babec2}{#1}");
C("\\grayF", "\\textcolor{##888d93}{#1}");
C("\\grayG", "\\textcolor{##626569}{#1}");
C("\\grayH", "\\textcolor{##3b3e40}{#1}");
C("\\grayI", "\\textcolor{##21242c}{#1}");
C("\\kaBlue", "\\textcolor{##314453}{#1}");
C("\\kaGreen", "\\textcolor{##71B307}{#1}");
var H3 = {
  "^": !0,
  // Parser.js
  _: !0,
  // Parser.js
  "\\limits": !0,
  // Parser.js
  "\\nolimits": !0
  // Parser.js
};
class vb {
  constructor(e, n, s) {
    this.settings = void 0, this.expansionCount = void 0, this.lexer = void 0, this.macros = void 0, this.stack = void 0, this.mode = void 0, this.settings = n, this.expansionCount = 0, this.feed(e), this.macros = new pb(mb, n.macros), this.mode = s, this.stack = [];
  }
  /**
   * Feed a new input string to the same MacroExpander
   * (with existing macros etc.).
   */
  feed(e) {
    this.lexer = new b4(e, this.settings);
  }
  /**
   * Switches between "text" and "math" modes.
   */
  switchMode(e) {
    this.mode = e;
  }
  /**
   * Start a new group nesting within all namespaces.
   */
  beginGroup() {
    this.macros.beginGroup();
  }
  /**
   * End current group nesting within all namespaces.
   */
  endGroup() {
    this.macros.endGroup();
  }
  /**
   * Ends all currently nested groups (if any), restoring values before the
   * groups began.  Useful in case of an error in the middle of parsing.
   */
  endGroups() {
    this.macros.endGroups();
  }
  /**
   * Returns the topmost token on the stack, without expanding it.
   * Similar in behavior to TeX's `\futurelet`.
   */
  future() {
    return this.stack.length === 0 && this.pushToken(this.lexer.lex()), this.stack[this.stack.length - 1];
  }
  /**
   * Remove and return the next unexpanded token.
   */
  popToken() {
    return this.future(), this.stack.pop();
  }
  /**
   * Add a given token to the token stack.  In particular, this get be used
   * to put back a token returned from one of the other methods.
   */
  pushToken(e) {
    this.stack.push(e);
  }
  /**
   * Append an array of tokens to the token stack.
   */
  pushTokens(e) {
    this.stack.push(...e);
  }
  /**
   * Find an macro argument without expanding tokens and append the array of
   * tokens to the token stack. Uses Token as a container for the result.
   */
  scanArgument(e) {
    var n, s, o;
    if (e) {
      if (this.consumeSpaces(), this.future().text !== "[")
        return null;
      n = this.popToken();
      var l = this.consumeArg(["]"]);
      o = l.tokens, s = l.end;
    } else {
      var c = this.consumeArg();
      o = c.tokens, n = c.start, s = c.end;
    }
    return this.pushToken(new xr("EOF", s.loc)), this.pushTokens(o), new xr("", cr.range(n, s));
  }
  /**
   * Consume all following space tokens, without expansion.
   */
  consumeSpaces() {
    for (; ; ) {
      var e = this.future();
      if (e.text === " ")
        this.stack.pop();
      else
        break;
    }
  }
  /**
   * Consume an argument from the token stream, and return the resulting array
   * of tokens and start/end token.
   */
  consumeArg(e) {
    var n = [], s = e && e.length > 0;
    s || this.consumeSpaces();
    var o = this.future(), l, c = 0, d = 0;
    do {
      if (l = this.popToken(), n.push(l), l.text === "{")
        ++c;
      else if (l.text === "}") {
        if (--c, c === -1)
          throw new re("Extra }", l);
      } else if (l.text === "EOF")
        throw new re("Unexpected end of input in a macro argument, expected '" + (e && s ? e[d] : "}") + "'", l);
      if (e && s)
        if ((c === 0 || c === 1 && e[d] === "{") && l.text === e[d]) {
          if (++d, d === e.length) {
            n.splice(-d, d);
            break;
          }
        } else
          d = 0;
    } while (c !== 0 || s);
    return o.text === "{" && n[n.length - 1].text === "}" && (n.pop(), n.shift()), n.reverse(), {
      tokens: n,
      start: o,
      end: l
    };
  }
  /**
   * Consume the specified number of (delimited) arguments from the token
   * stream and return the resulting array of arguments.
   */
  consumeArgs(e, n) {
    if (n) {
      if (n.length !== e + 1)
        throw new re("The length of delimiters doesn't match the number of args!");
      for (var s = n[0], o = 0; o < s.length; o++) {
        var l = this.popToken();
        if (s[o] !== l.text)
          throw new re("Use of the macro doesn't match its definition", l);
      }
    }
    for (var c = [], d = 0; d < e; d++)
      c.push(this.consumeArg(n && n[d + 1]).tokens);
    return c;
  }
  /**
   * Increment `expansionCount` by the specified amount.
   * Throw an error if it exceeds `maxExpand`.
   */
  countExpansion(e) {
    if (this.expansionCount += e, this.expansionCount > this.settings.maxExpand)
      throw new re("Too many expansions: infinite loop or need to increase maxExpand setting");
  }
  /**
   * Expand the next token only once if possible.
   *
   * If the token is expanded, the resulting tokens will be pushed onto
   * the stack in reverse order, and the number of such tokens will be
   * returned.  This number might be zero or positive.
   *
   * If not, the return value is `false`, and the next token remains at the
   * top of the stack.
   *
   * In either case, the next token will be on the top of the stack,
   * or the stack will be empty (in case of empty expansion
   * and no other tokens).
   *
   * Used to implement `expandAfterFuture` and `expandNextToken`.
   *
   * If expandableOnly, only expandable tokens are expanded and
   * an undefined control sequence results in an error.
   */
  expandOnce(e) {
    var n = this.popToken(), s = n.text, o = n.noexpand ? null : this._getExpansion(s);
    if (o == null || e && o.unexpandable) {
      if (e && o == null && s[0] === "\\" && !this.isDefined(s))
        throw new re("Undefined control sequence: " + s);
      return this.pushToken(n), !1;
    }
    this.countExpansion(1);
    var l = o.tokens, c = this.consumeArgs(o.numArgs, o.delimiters);
    if (o.numArgs) {
      l = l.slice();
      for (var d = l.length - 1; d >= 0; --d) {
        var p = l[d];
        if (p.text === "#") {
          if (d === 0)
            throw new re("Incomplete placeholder at end of macro body", p);
          if (p = l[--d], p.text === "#")
            l.splice(d + 1, 1);
          else if (/^[1-9]$/.test(p.text))
            l.splice(d, 2, ...c[+p.text - 1]);
          else
            throw new re("Not a valid argument number", p);
        }
      }
    }
    return this.pushTokens(l), l.length;
  }
  /**
   * Expand the next token only once (if possible), and return the resulting
   * top token on the stack (without removing anything from the stack).
   * Similar in behavior to TeX's `\expandafter\futurelet`.
   * Equivalent to expandOnce() followed by future().
   */
  expandAfterFuture() {
    return this.expandOnce(), this.future();
  }
  /**
   * Recursively expand first token, then return first non-expandable token.
   */
  expandNextToken() {
    for (; ; )
      if (this.expandOnce() === !1) {
        var e = this.stack.pop();
        return e.treatAsRelax && (e.text = "\\relax"), e;
      }
  }
  /**
   * Fully expand the given macro name and return the resulting list of
   * tokens, or return `undefined` if no such macro is defined.
   */
  expandMacro(e) {
    return this.macros.has(e) ? this.expandTokens([new xr(e)]) : void 0;
  }
  /**
   * Fully expand the given token stream and return the resulting list of
   * tokens.  Note that the input tokens are in reverse order, but the
   * output tokens are in forward order.
   */
  expandTokens(e) {
    var n = [], s = this.stack.length;
    for (this.pushTokens(e); this.stack.length > s; )
      if (this.expandOnce(!0) === !1) {
        var o = this.stack.pop();
        o.treatAsRelax && (o.noexpand = !1, o.treatAsRelax = !1), n.push(o);
      }
    return this.countExpansion(n.length), n;
  }
  /**
   * Fully expand the given macro name and return the result as a string,
   * or return `undefined` if no such macro is defined.
   */
  expandMacroAsText(e) {
    var n = this.expandMacro(e);
    return n && n.map((s) => s.text).join("");
  }
  /**
   * Returns the expanded macro as a reversed array of tokens and a macro
   * argument count.  Or returns `null` if no such macro.
   */
  _getExpansion(e) {
    var n = this.macros.get(e);
    if (n == null)
      return n;
    if (e.length === 1) {
      var s = this.lexer.catcodes[e];
      if (s != null && s !== 13)
        return;
    }
    var o = typeof n == "function" ? n(this) : n;
    if (typeof o == "string") {
      var l = 0;
      if (o.includes("#"))
        for (var c = o.replace(/##/g, ""); c.includes("#" + (l + 1)); )
          ++l;
      for (var d = new b4(o, this.settings), p = [], g = d.lex(); g.text !== "EOF"; )
        p.push(g), g = d.lex();
      p.reverse();
      var y = {
        tokens: p,
        numArgs: l
      };
      return y;
    }
    return o;
  }
  /**
   * Determine whether a command is currently "defined" (has some
   * functionality), meaning that it's a macro (in the current group),
   * a function, a symbol, or one of the special commands listed in
   * `implicitCommands`.
   */
  isDefined(e) {
    return this.macros.has(e) || Object.prototype.hasOwnProperty.call(di, e) || Object.prototype.hasOwnProperty.call(ut.math, e) || Object.prototype.hasOwnProperty.call(ut.text, e) || Object.prototype.hasOwnProperty.call(H3, e);
  }
  /**
   * Determine whether a command is expandable.
   */
  isExpandable(e) {
    var n = this.macros.get(e);
    return n != null ? typeof n == "string" || typeof n == "function" || !n.unexpandable : Object.prototype.hasOwnProperty.call(di, e) && !di[e].primitive;
  }
}
var C4 = /^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/, A0 = Object.freeze({
  "₊": "+",
  "₋": "-",
  "₌": "=",
  "₍": "(",
  "₎": ")",
  "₀": "0",
  "₁": "1",
  "₂": "2",
  "₃": "3",
  "₄": "4",
  "₅": "5",
  "₆": "6",
  "₇": "7",
  "₈": "8",
  "₉": "9",
  "ₐ": "a",
  "ₑ": "e",
  "ₕ": "h",
  "ᵢ": "i",
  "ⱼ": "j",
  "ₖ": "k",
  "ₗ": "l",
  "ₘ": "m",
  "ₙ": "n",
  "ₒ": "o",
  "ₚ": "p",
  "ᵣ": "r",
  "ₛ": "s",
  "ₜ": "t",
  "ᵤ": "u",
  "ᵥ": "v",
  "ₓ": "x",
  "ᵦ": "β",
  "ᵧ": "γ",
  "ᵨ": "ρ",
  "ᵩ": "ϕ",
  "ᵪ": "χ",
  "⁺": "+",
  "⁻": "-",
  "⁼": "=",
  "⁽": "(",
  "⁾": ")",
  "⁰": "0",
  "¹": "1",
  "²": "2",
  "³": "3",
  "⁴": "4",
  "⁵": "5",
  "⁶": "6",
  "⁷": "7",
  "⁸": "8",
  "⁹": "9",
  "ᴬ": "A",
  "ᴮ": "B",
  "ᴰ": "D",
  "ᴱ": "E",
  "ᴳ": "G",
  "ᴴ": "H",
  "ᴵ": "I",
  "ᴶ": "J",
  "ᴷ": "K",
  "ᴸ": "L",
  "ᴹ": "M",
  "ᴺ": "N",
  "ᴼ": "O",
  "ᴾ": "P",
  "ᴿ": "R",
  "ᵀ": "T",
  "ᵁ": "U",
  "ⱽ": "V",
  "ᵂ": "W",
  "ᵃ": "a",
  "ᵇ": "b",
  "ᶜ": "c",
  "ᵈ": "d",
  "ᵉ": "e",
  "ᶠ": "f",
  "ᵍ": "g",
  ʰ: "h",
  "ⁱ": "i",
  ʲ: "j",
  "ᵏ": "k",
  ˡ: "l",
  "ᵐ": "m",
  ⁿ: "n",
  "ᵒ": "o",
  "ᵖ": "p",
  ʳ: "r",
  ˢ: "s",
  "ᵗ": "t",
  "ᵘ": "u",
  "ᵛ": "v",
  ʷ: "w",
  ˣ: "x",
  ʸ: "y",
  "ᶻ": "z",
  "ᵝ": "β",
  "ᵞ": "γ",
  "ᵟ": "δ",
  "ᵠ": "ϕ",
  "ᵡ": "χ",
  "ᶿ": "θ"
}), $c = {
  "́": {
    text: "\\'",
    math: "\\acute"
  },
  "̀": {
    text: "\\`",
    math: "\\grave"
  },
  "̈": {
    text: '\\"',
    math: "\\ddot"
  },
  "̃": {
    text: "\\~",
    math: "\\tilde"
  },
  "̄": {
    text: "\\=",
    math: "\\bar"
  },
  "̆": {
    text: "\\u",
    math: "\\breve"
  },
  "̌": {
    text: "\\v",
    math: "\\check"
  },
  "̂": {
    text: "\\^",
    math: "\\hat"
  },
  "̇": {
    text: "\\.",
    math: "\\dot"
  },
  "̊": {
    text: "\\r",
    math: "\\mathring"
  },
  "̋": {
    text: "\\H"
  },
  "̧": {
    text: "\\c"
  }
}, z4 = {
  á: "á",
  à: "à",
  ä: "ä",
  ǟ: "ǟ",
  ã: "ã",
  ā: "ā",
  ă: "ă",
  ắ: "ắ",
  ằ: "ằ",
  ẵ: "ẵ",
  ǎ: "ǎ",
  â: "â",
  ấ: "ấ",
  ầ: "ầ",
  ẫ: "ẫ",
  ȧ: "ȧ",
  ǡ: "ǡ",
  å: "å",
  ǻ: "ǻ",
  ḃ: "ḃ",
  ć: "ć",
  ḉ: "ḉ",
  č: "č",
  ĉ: "ĉ",
  ċ: "ċ",
  ç: "ç",
  ď: "ď",
  ḋ: "ḋ",
  ḑ: "ḑ",
  é: "é",
  è: "è",
  ë: "ë",
  ẽ: "ẽ",
  ē: "ē",
  ḗ: "ḗ",
  ḕ: "ḕ",
  ĕ: "ĕ",
  ḝ: "ḝ",
  ě: "ě",
  ê: "ê",
  ế: "ế",
  ề: "ề",
  ễ: "ễ",
  ė: "ė",
  ȩ: "ȩ",
  ḟ: "ḟ",
  ǵ: "ǵ",
  ḡ: "ḡ",
  ğ: "ğ",
  ǧ: "ǧ",
  ĝ: "ĝ",
  ġ: "ġ",
  ģ: "ģ",
  ḧ: "ḧ",
  ȟ: "ȟ",
  ĥ: "ĥ",
  ḣ: "ḣ",
  ḩ: "ḩ",
  í: "í",
  ì: "ì",
  ï: "ï",
  ḯ: "ḯ",
  ĩ: "ĩ",
  ī: "ī",
  ĭ: "ĭ",
  ǐ: "ǐ",
  î: "î",
  ǰ: "ǰ",
  ĵ: "ĵ",
  ḱ: "ḱ",
  ǩ: "ǩ",
  ķ: "ķ",
  ĺ: "ĺ",
  ľ: "ľ",
  ļ: "ļ",
  ḿ: "ḿ",
  ṁ: "ṁ",
  ń: "ń",
  ǹ: "ǹ",
  ñ: "ñ",
  ň: "ň",
  ṅ: "ṅ",
  ņ: "ņ",
  ó: "ó",
  ò: "ò",
  ö: "ö",
  ȫ: "ȫ",
  õ: "õ",
  ṍ: "ṍ",
  ṏ: "ṏ",
  ȭ: "ȭ",
  ō: "ō",
  ṓ: "ṓ",
  ṑ: "ṑ",
  ŏ: "ŏ",
  ǒ: "ǒ",
  ô: "ô",
  ố: "ố",
  ồ: "ồ",
  ỗ: "ỗ",
  ȯ: "ȯ",
  ȱ: "ȱ",
  ő: "ő",
  ṕ: "ṕ",
  ṗ: "ṗ",
  ŕ: "ŕ",
  ř: "ř",
  ṙ: "ṙ",
  ŗ: "ŗ",
  ś: "ś",
  ṥ: "ṥ",
  š: "š",
  ṧ: "ṧ",
  ŝ: "ŝ",
  ṡ: "ṡ",
  ş: "ş",
  ẗ: "ẗ",
  ť: "ť",
  ṫ: "ṫ",
  ţ: "ţ",
  ú: "ú",
  ù: "ù",
  ü: "ü",
  ǘ: "ǘ",
  ǜ: "ǜ",
  ǖ: "ǖ",
  ǚ: "ǚ",
  ũ: "ũ",
  ṹ: "ṹ",
  ū: "ū",
  ṻ: "ṻ",
  ŭ: "ŭ",
  ǔ: "ǔ",
  û: "û",
  ů: "ů",
  ű: "ű",
  ṽ: "ṽ",
  ẃ: "ẃ",
  ẁ: "ẁ",
  ẅ: "ẅ",
  ŵ: "ŵ",
  ẇ: "ẇ",
  ẘ: "ẘ",
  ẍ: "ẍ",
  ẋ: "ẋ",
  ý: "ý",
  ỳ: "ỳ",
  ÿ: "ÿ",
  ỹ: "ỹ",
  ȳ: "ȳ",
  ŷ: "ŷ",
  ẏ: "ẏ",
  ẙ: "ẙ",
  ź: "ź",
  ž: "ž",
  ẑ: "ẑ",
  ż: "ż",
  Á: "Á",
  À: "À",
  Ä: "Ä",
  Ǟ: "Ǟ",
  Ã: "Ã",
  Ā: "Ā",
  Ă: "Ă",
  Ắ: "Ắ",
  Ằ: "Ằ",
  Ẵ: "Ẵ",
  Ǎ: "Ǎ",
  Â: "Â",
  Ấ: "Ấ",
  Ầ: "Ầ",
  Ẫ: "Ẫ",
  Ȧ: "Ȧ",
  Ǡ: "Ǡ",
  Å: "Å",
  Ǻ: "Ǻ",
  Ḃ: "Ḃ",
  Ć: "Ć",
  Ḉ: "Ḉ",
  Č: "Č",
  Ĉ: "Ĉ",
  Ċ: "Ċ",
  Ç: "Ç",
  Ď: "Ď",
  Ḋ: "Ḋ",
  Ḑ: "Ḑ",
  É: "É",
  È: "È",
  Ë: "Ë",
  Ẽ: "Ẽ",
  Ē: "Ē",
  Ḗ: "Ḗ",
  Ḕ: "Ḕ",
  Ĕ: "Ĕ",
  Ḝ: "Ḝ",
  Ě: "Ě",
  Ê: "Ê",
  Ế: "Ế",
  Ề: "Ề",
  Ễ: "Ễ",
  Ė: "Ė",
  Ȩ: "Ȩ",
  Ḟ: "Ḟ",
  Ǵ: "Ǵ",
  Ḡ: "Ḡ",
  Ğ: "Ğ",
  Ǧ: "Ǧ",
  Ĝ: "Ĝ",
  Ġ: "Ġ",
  Ģ: "Ģ",
  Ḧ: "Ḧ",
  Ȟ: "Ȟ",
  Ĥ: "Ĥ",
  Ḣ: "Ḣ",
  Ḩ: "Ḩ",
  Í: "Í",
  Ì: "Ì",
  Ï: "Ï",
  Ḯ: "Ḯ",
  Ĩ: "Ĩ",
  Ī: "Ī",
  Ĭ: "Ĭ",
  Ǐ: "Ǐ",
  Î: "Î",
  İ: "İ",
  Ĵ: "Ĵ",
  Ḱ: "Ḱ",
  Ǩ: "Ǩ",
  Ķ: "Ķ",
  Ĺ: "Ĺ",
  Ľ: "Ľ",
  Ļ: "Ļ",
  Ḿ: "Ḿ",
  Ṁ: "Ṁ",
  Ń: "Ń",
  Ǹ: "Ǹ",
  Ñ: "Ñ",
  Ň: "Ň",
  Ṅ: "Ṅ",
  Ņ: "Ņ",
  Ó: "Ó",
  Ò: "Ò",
  Ö: "Ö",
  Ȫ: "Ȫ",
  Õ: "Õ",
  Ṍ: "Ṍ",
  Ṏ: "Ṏ",
  Ȭ: "Ȭ",
  Ō: "Ō",
  Ṓ: "Ṓ",
  Ṑ: "Ṑ",
  Ŏ: "Ŏ",
  Ǒ: "Ǒ",
  Ô: "Ô",
  Ố: "Ố",
  Ồ: "Ồ",
  Ỗ: "Ỗ",
  Ȯ: "Ȯ",
  Ȱ: "Ȱ",
  Ő: "Ő",
  Ṕ: "Ṕ",
  Ṗ: "Ṗ",
  Ŕ: "Ŕ",
  Ř: "Ř",
  Ṙ: "Ṙ",
  Ŗ: "Ŗ",
  Ś: "Ś",
  Ṥ: "Ṥ",
  Š: "Š",
  Ṧ: "Ṧ",
  Ŝ: "Ŝ",
  Ṡ: "Ṡ",
  Ş: "Ş",
  Ť: "Ť",
  Ṫ: "Ṫ",
  Ţ: "Ţ",
  Ú: "Ú",
  Ù: "Ù",
  Ü: "Ü",
  Ǘ: "Ǘ",
  Ǜ: "Ǜ",
  Ǖ: "Ǖ",
  Ǚ: "Ǚ",
  Ũ: "Ũ",
  Ṹ: "Ṹ",
  Ū: "Ū",
  Ṻ: "Ṻ",
  Ŭ: "Ŭ",
  Ǔ: "Ǔ",
  Û: "Û",
  Ů: "Ů",
  Ű: "Ű",
  Ṽ: "Ṽ",
  Ẃ: "Ẃ",
  Ẁ: "Ẁ",
  Ẅ: "Ẅ",
  Ŵ: "Ŵ",
  Ẇ: "Ẇ",
  Ẍ: "Ẍ",
  Ẋ: "Ẋ",
  Ý: "Ý",
  Ỳ: "Ỳ",
  Ÿ: "Ÿ",
  Ỹ: "Ỹ",
  Ȳ: "Ȳ",
  Ŷ: "Ŷ",
  Ẏ: "Ẏ",
  Ź: "Ź",
  Ž: "Ž",
  Ẑ: "Ẑ",
  Ż: "Ż",
  ά: "ά",
  ὰ: "ὰ",
  ᾱ: "ᾱ",
  ᾰ: "ᾰ",
  έ: "έ",
  ὲ: "ὲ",
  ή: "ή",
  ὴ: "ὴ",
  ί: "ί",
  ὶ: "ὶ",
  ϊ: "ϊ",
  ΐ: "ΐ",
  ῒ: "ῒ",
  ῑ: "ῑ",
  ῐ: "ῐ",
  ό: "ό",
  ὸ: "ὸ",
  ύ: "ύ",
  ὺ: "ὺ",
  ϋ: "ϋ",
  ΰ: "ΰ",
  ῢ: "ῢ",
  ῡ: "ῡ",
  ῠ: "ῠ",
  ώ: "ώ",
  ὼ: "ὼ",
  Ύ: "Ύ",
  Ὺ: "Ὺ",
  Ϋ: "Ϋ",
  Ῡ: "Ῡ",
  Ῠ: "Ῠ",
  Ώ: "Ώ",
  Ὼ: "Ὼ"
};
class wl {
  constructor(e, n) {
    this.mode = void 0, this.gullet = void 0, this.settings = void 0, this.leftrightDepth = void 0, this.nextToken = void 0, this.mode = "math", this.gullet = new vb(e, n, this.mode), this.settings = n, this.leftrightDepth = 0, this.nextToken = null;
  }
  /**
   * Checks a result to make sure it has the right type, and throws an
   * appropriate error otherwise.
   */
  expect(e, n) {
    if (n === void 0 && (n = !0), this.fetch().text !== e)
      throw new re("Expected '" + e + "', got '" + this.fetch().text + "'", this.fetch());
    n && this.consume();
  }
  /**
   * Discards the current lookahead token, considering it consumed.
   */
  consume() {
    this.nextToken = null;
  }
  /**
   * Return the current lookahead token, or if there isn't one (at the
   * beginning, or if the previous lookahead token was consume()d),
   * fetch the next token as the new lookahead token and return it.
   */
  fetch() {
    return this.nextToken == null && (this.nextToken = this.gullet.expandNextToken()), this.nextToken;
  }
  /**
   * Switches between "text" and "math" modes.
   */
  switchMode(e) {
    this.mode = e, this.gullet.switchMode(e);
  }
  /**
   * Main parsing function, which parses an entire input.
   */
  parse() {
    this.settings.globalGroup || this.gullet.beginGroup(), this.settings.colorIsTextColor && this.gullet.macros.set("\\color", "\\textcolor");
    try {
      var e = this.parseExpression(!1);
      return this.expect("EOF"), this.settings.globalGroup || this.gullet.endGroup(), e;
    } finally {
      this.gullet.endGroups();
    }
  }
  /**
   * Fully parse a separate sequence of tokens as a separate job.
   * Tokens should be specified in reverse order, as in a MacroDefinition.
   */
  subparse(e) {
    var n = this.nextToken;
    this.consume(), this.gullet.pushToken(new xr("}")), this.gullet.pushTokens(e);
    var s = this.parseExpression(!1);
    return this.expect("}"), this.nextToken = n, s;
  }
  /**
   * Parses an "expression", which is a list of atoms.
   *
   * `breakOnInfix`: Should the parsing stop when we hit infix nodes? This
   *                 happens when functions have higher precedence than infix
   *                 nodes in implicit parses.
   *
   * `breakOnTokenText`: The text of the token that the expression should end
   *                     with, or `null` if something else should end the
   *                     expression.
   */
  parseExpression(e, n) {
    for (var s = []; ; ) {
      this.mode === "math" && this.consumeSpaces();
      var o = this.fetch();
      if (wl.endOfExpression.has(o.text) || n && o.text === n || e && di[o.text] && di[o.text].infix)
        break;
      var l = this.parseAtom(n);
      if (l) {
        if (l.type === "internal")
          continue;
      } else break;
      s.push(l);
    }
    return this.mode === "text" && this.formLigatures(s), this.handleInfixNodes(s);
  }
  /**
   * Rewrites infix operators such as \over with corresponding commands such
   * as \frac.
   *
   * There can only be one infix operator per group.  If there's more than one
   * then the expression is ambiguous.  This can be resolved by adding {}.
   */
  handleInfixNodes(e) {
    for (var n = -1, s, o = 0; o < e.length; o++) {
      var l = e[o];
      if (l.type === "infix") {
        if (n !== -1)
          throw new re("only one infix operator per group", l.token);
        n = o, s = l.replaceWith;
      }
    }
    if (n !== -1 && s) {
      var c, d, p = e.slice(0, n), g = e.slice(n + 1);
      p.length === 1 && p[0].type === "ordgroup" ? c = p[0] : c = {
        type: "ordgroup",
        mode: this.mode,
        body: p
      }, g.length === 1 && g[0].type === "ordgroup" ? d = g[0] : d = {
        type: "ordgroup",
        mode: this.mode,
        body: g
      };
      var y;
      return s === "\\\\abovefrac" ? y = this.callFunction(s, [c, e[n], d], []) : y = this.callFunction(s, [c, d], []), [y];
    } else
      return e;
  }
  /**
   * Handle a subscript or superscript with nice errors.
   */
  handleSupSubscript(e) {
    var n = this.fetch(), s = n.text;
    this.consume(), this.consumeSpaces();
    var o;
    do {
      var l;
      o = this.parseGroup(e);
    } while (((l = o) == null ? void 0 : l.type) === "internal");
    if (!o)
      throw new re("Expected group after '" + s + "'", n);
    return o;
  }
  /**
   * Converts the textual input of an unsupported command into a text node
   * contained within a color node whose color is determined by errorColor
   */
  formatUnsupportedCmd(e) {
    for (var n = [], s = 0; s < e.length; s++)
      n.push({
        type: "textord",
        mode: "text",
        text: e[s]
      });
    var o = {
      type: "text",
      mode: this.mode,
      body: n
    }, l = {
      type: "color",
      mode: this.mode,
      color: this.settings.errorColor,
      body: [o]
    };
    return l;
  }
  /**
   * Parses a group with optional super/subscripts.
   */
  parseAtom(e) {
    var n = this.parseGroup("atom", e);
    if (n?.type === "internal" || this.mode === "text")
      return n;
    for (var s, o; ; ) {
      this.consumeSpaces();
      var l = this.fetch();
      if (l.text === "\\limits" || l.text === "\\nolimits") {
        if (n && n.type === "op")
          n.limits = l.text === "\\limits", n.alwaysHandleSupSub = !0;
        else if (n && n.type === "operatorname")
          n.alwaysHandleSupSub && (n.limits = l.text === "\\limits");
        else
          throw new re("Limit controls must follow a math operator", l);
        this.consume();
      } else if (l.text === "^") {
        if (s)
          throw new re("Double superscript", l);
        s = this.handleSupSubscript("superscript");
      } else if (l.text === "_") {
        if (o)
          throw new re("Double subscript", l);
        o = this.handleSupSubscript("subscript");
      } else if (l.text === "'") {
        if (s)
          throw new re("Double superscript", l);
        var c = {
          type: "textord",
          mode: this.mode,
          text: "\\prime"
        }, d = [c];
        for (this.consume(); this.fetch().text === "'"; )
          d.push(c), this.consume();
        this.fetch().text === "^" && d.push(this.handleSupSubscript("superscript")), s = {
          type: "ordgroup",
          mode: this.mode,
          body: d
        };
      } else if (A0[l.text]) {
        var p = C4.test(l.text), g = [];
        for (g.push(new xr(A0[l.text])), this.consume(); ; ) {
          var y = this.fetch().text;
          if (!A0[y] || C4.test(y) !== p)
            break;
          g.unshift(new xr(A0[y])), this.consume();
        }
        var w = this.subparse(g);
        p ? o = {
          type: "ordgroup",
          mode: "math",
          body: w
        } : s = {
          type: "ordgroup",
          mode: "math",
          body: w
        };
      } else
        break;
    }
    return s && o ? {
      type: "supsub",
      mode: this.mode,
      base: n,
      sup: s,
      sub: o
    } : s ? {
      type: "supsub",
      mode: this.mode,
      base: n,
      sup: s
    } : o ? {
      type: "supsub",
      mode: this.mode,
      base: n,
      sub: o
    } : n;
  }
  /**
   * Parses an entire function, including its base and all of its arguments.
   */
  parseFunction(e, n) {
    var s = this.fetch(), o = s.text, l = di[o];
    if (!l)
      return null;
    if (this.consume(), n && n !== "atom" && !l.allowedInArgument)
      throw new re("Got function '" + o + "' with no arguments" + (n ? " as " + n : ""), s);
    if (this.mode === "text" && !l.allowedInText)
      throw new re("Can't use function '" + o + "' in text mode", s);
    if (this.mode === "math" && l.allowedInMath === !1)
      throw new re("Can't use function '" + o + "' in math mode", s);
    var c = this.parseArguments(o, l), d = c.args, p = c.optArgs;
    return this.callFunction(o, d, p, s, e);
  }
  /**
   * Call a function handler with a suitable context and arguments.
   */
  callFunction(e, n, s, o, l) {
    var c = {
      funcName: e,
      parser: this,
      token: o,
      breakOnTokenText: l
    }, d = di[e];
    if (d && d.handler)
      return d.handler(c, n, s);
    throw new re("No function handler for " + e);
  }
  /**
   * Parses the arguments of a function or environment
   */
  parseArguments(e, n) {
    var s, o = (s = n.numOptionalArgs) != null ? s : 0, l = n.numArgs + o;
    if (l === 0)
      return {
        args: [],
        optArgs: []
      };
    for (var c = [], d = [], p = 0; p < l; p++) {
      var g, y = (g = n.argTypes) == null ? void 0 : g[p], w = p < o;
      ("primitive" in n && n.primitive && y == null || // \sqrt expands into primitive if optional argument doesn't exist
      n.type === "sqrt" && p === 1 && d[0] == null) && (y = "primitive");
      var S = this.parseGroupOfType("argument to '" + e + "'", y, w);
      if (w)
        d.push(S);
      else if (S != null)
        c.push(S);
      else
        throw new re("Null argument, please report this as a bug");
    }
    return {
      args: c,
      optArgs: d
    };
  }
  /**
   * Parses a group when the mode is changing.
   */
  parseGroupOfType(e, n, s) {
    switch (n) {
      case "color":
        return this.parseColorGroup(s);
      case "size":
        return this.parseSizeGroup(s);
      case "url":
        return this.parseUrlGroup(s);
      case "math":
      case "text":
        return this.parseArgumentGroup(s, n);
      case "hbox": {
        var o = this.parseArgumentGroup(s, "text");
        return o != null ? {
          type: "styling",
          mode: o.mode,
          body: [o],
          style: "text",
          // simulate \textstyle
          resetFont: !0
        } : null;
      }
      case "raw": {
        var l = this.parseStringGroup(s);
        return l != null ? {
          type: "raw",
          mode: "text",
          string: l.text
        } : null;
      }
      case "primitive": {
        if (s)
          throw new re("A primitive argument cannot be optional");
        var c = this.parseGroup(e);
        if (c == null)
          throw new re("Expected group as " + e, this.fetch());
        return c;
      }
      case "original":
      case void 0:
        return this.parseArgumentGroup(s);
      default:
        throw new re("Unknown group type as " + e, this.fetch());
    }
  }
  /**
   * Discard any space tokens, fetching the next non-space token.
   */
  consumeSpaces() {
    for (; this.fetch().text === " "; )
      this.consume();
  }
  /**
   * Parses a group, essentially returning the string formed by the
   * brace-enclosed tokens plus some position information.
   */
  parseStringGroup(e) {
    var n = this.gullet.scanArgument(e);
    if (n == null)
      return null;
    for (var s = "", o; (o = this.fetch()).text !== "EOF"; )
      s += o.text, this.consume();
    return this.consume(), n.text = s, n;
  }
  /**
   * Parses a regex-delimited group: the largest sequence of tokens
   * whose concatenated strings match `regex`. Returns the string
   * formed by the tokens plus some position information.
   */
  parseRegexGroup(e, n) {
    for (var s = this.fetch(), o = s, l = "", c; (c = this.fetch()).text !== "EOF" && e.test(l + c.text); )
      o = c, l += o.text, this.consume();
    if (l === "")
      throw new re("Invalid " + n + ": '" + s.text + "'", s);
    return s.range(o, l);
  }
  /**
   * Parses a color description.
   */
  parseColorGroup(e) {
    var n = this.parseStringGroup(e);
    if (n == null)
      return null;
    var s = /^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(n.text);
    if (!s)
      throw new re("Invalid color: '" + n.text + "'", n);
    var o = s[0];
    return /^[0-9a-f]{6}$/i.test(o) && (o = "#" + o), {
      type: "color-token",
      mode: this.mode,
      color: o
    };
  }
  /**
   * Parses a size specification, consisting of magnitude and unit.
   */
  parseSizeGroup(e) {
    var n, s = !1;
    if (this.gullet.consumeSpaces(), !e && this.gullet.future().text !== "{" ? n = this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/, "size") : n = this.parseStringGroup(e), !n)
      return null;
    !e && n.text.length === 0 && (n.text = "0pt", s = !0);
    var o = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(n.text);
    if (!o)
      throw new re("Invalid size: '" + n.text + "'", n);
    var l = {
      number: +(o[1] + o[2]),
      // sign + magnitude, cast to number
      unit: o[3]
    };
    if (!e3(l))
      throw new re("Invalid unit: '" + l.unit + "'", n);
    return {
      type: "size",
      mode: this.mode,
      value: l,
      isBlank: s
    };
  }
  /**
   * Parses an URL, checking escaped letters and allowed protocols,
   * and setting the catcode of % as an active character (as in \hyperref).
   */
  parseUrlGroup(e) {
    this.gullet.lexer.setCatcode("%", 13), this.gullet.lexer.setCatcode("~", 12);
    var n = this.parseStringGroup(e);
    if (this.gullet.lexer.setCatcode("%", 14), this.gullet.lexer.setCatcode("~", 13), n == null)
      return null;
    var s = n.text.replace(/\\([#$%&~_^{}])/g, "$1");
    return {
      type: "url",
      mode: this.mode,
      url: s
    };
  }
  /**
   * Parses an argument with the mode specified.
   */
  parseArgumentGroup(e, n) {
    var s = this.gullet.scanArgument(e);
    if (s == null)
      return null;
    var o = this.mode;
    n && this.switchMode(n), this.gullet.beginGroup();
    var l = this.parseExpression(!1, "EOF");
    this.expect("EOF"), this.gullet.endGroup();
    var c = {
      type: "ordgroup",
      mode: this.mode,
      loc: s.loc,
      body: l
    };
    return n && this.switchMode(o), c;
  }
  /**
   * Parses an ordinary group, which is either a single nucleus (like "x")
   * or an expression in braces (like "{x+y}") or an implicit group, a group
   * that starts at the current position, and ends right before a higher explicit
   * group ends, or at EOF.
   */
  parseGroup(e, n) {
    var s = this.fetch(), o = s.text, l;
    if (o === "{" || o === "\\begingroup") {
      this.consume();
      var c = o === "{" ? "}" : "\\endgroup";
      this.gullet.beginGroup();
      var d = this.parseExpression(!1, c), p = this.fetch();
      this.expect(c), this.gullet.endGroup(), l = {
        type: "ordgroup",
        mode: this.mode,
        loc: cr.range(s, p),
        body: d,
        // A group formed by \begingroup...\endgroup is a semi-simple group
        // which doesn't affect spacing in math mode, i.e., is transparent.
        // https://tex.stackexchange.com/questions/1930/when-should-one-
        // use-begingroup-instead-of-bgroup
        semisimple: o === "\\begingroup" || void 0
      };
    } else if (l = this.parseFunction(n, e) || this.parseSymbol(), l == null && o[0] === "\\" && !Object.prototype.hasOwnProperty.call(H3, o)) {
      if (this.settings.throwOnError)
        throw new re("Undefined control sequence: " + o, s);
      l = this.formatUnsupportedCmd(o), this.consume();
    }
    return l;
  }
  /**
   * Form ligature-like combinations of characters for text mode.
   * This includes inputs like "--", "---", "``" and "''".
   * The result will simply replace multiple textord nodes with a single
   * character in each value by a single textord node having multiple
   * characters in its value.  The representation is still ASCII source.
   * The group will be modified in place.
   */
  formLigatures(e) {
    for (var n = e.length - 1, s = 0; s < n; ++s) {
      var o = e[s];
      if (o.type === "textord") {
        var l = o.text, c = e[s + 1];
        if (!(!c || c.type !== "textord")) {
          if (l === "-" && c.text === "-") {
            var d = e[s + 2];
            s + 1 < n && d && d.type === "textord" && d.text === "-" ? (e.splice(s, 3, {
              type: "textord",
              mode: "text",
              loc: cr.range(o, d),
              text: "---"
            }), n -= 2) : (e.splice(s, 2, {
              type: "textord",
              mode: "text",
              loc: cr.range(o, c),
              text: "--"
            }), n -= 1);
          }
          (l === "'" || l === "`") && c.text === l && (e.splice(s, 2, {
            type: "textord",
            mode: "text",
            loc: cr.range(o, c),
            text: l + l
          }), n -= 1);
        }
      }
    }
  }
  /**
   * Parse a single symbol out of the string. Here, we handle single character
   * symbols and special functions like \verb.
   */
  parseSymbol() {
    var e = this.fetch(), n = e.text;
    if (/^\\verb[^a-zA-Z]/.test(n)) {
      this.consume();
      var s = n.slice(5), o = s.charAt(0) === "*";
      if (o && (s = s.slice(1)), s.length < 2 || s.charAt(0) !== s.slice(-1))
        throw new re(`\\verb assertion failed --
                    please report what input caused this bug`);
      return s = s.slice(1, -1), {
        type: "verb",
        mode: "text",
        body: s,
        star: o
      };
    }
    Object.prototype.hasOwnProperty.call(z4, n[0]) && !ut[this.mode][n[0]] && (this.settings.strict && this.mode === "math" && dr({
      strict: this.settings.strict,
      errorCode: "unicodeTextInMathMode",
      errorMsg: 'Accented Unicode text character "' + n[0] + '" used in math mode',
      report: !0,
      token: e
    }), n = z4[n[0]] + n.slice(1));
    var l = hb.exec(n);
    l && (n = n.substring(0, l.index), n === "i" ? n = "ı" : n === "j" && (n = "ȷ"));
    var c;
    if (ut[this.mode][n]) {
      this.settings.strict && this.mode === "math" && kd.includes(n) && dr({
        strict: this.settings.strict,
        errorCode: "unicodeTextInMathMode",
        errorMsg: 'Latin-1/Unicode text character "' + n[0] + '" used in math mode',
        report: !0,
        token: e
      });
      var d = ut[this.mode][n].group, p = cr.range(e), g;
      Sw(d) ? g = {
        type: "atom",
        mode: this.mode,
        family: d,
        loc: p,
        text: n
      } : g = {
        type: d,
        mode: this.mode,
        loc: p,
        text: n
      }, c = g;
    } else if (n.charCodeAt(0) >= 128)
      this.settings.strict && (J5(n.charCodeAt(0)) ? this.mode === "math" && dr({
        strict: this.settings.strict,
        errorCode: "unicodeTextInMathMode",
        errorMsg: 'Unicode text character "' + n[0] + '" used in math mode',
        report: !0,
        token: e
      }) : dr({
        strict: this.settings.strict,
        errorCode: "unknownSymbol",
        errorMsg: 'Unrecognized Unicode character "' + n[0] + '"' + (" (" + n.charCodeAt(0) + ")"),
        report: !0,
        token: e
      })), c = {
        type: "textord",
        mode: "text",
        loc: cr.range(e),
        text: n
      };
    else
      return null;
    if (this.consume(), l)
      for (var y = 0; y < l[0].length; y++) {
        var w = l[0][y];
        if (!$c[w])
          throw new re("Unknown accent ' " + w + "'", e);
        var S = $c[w][this.mode] || $c[w].text;
        if (!S)
          throw new re("Accent " + w + " unsupported in " + this.mode + " mode", e);
        c = {
          type: "accent",
          mode: this.mode,
          loc: cr.range(e),
          label: S,
          isStretchy: !1,
          isShifty: !0,
          base: c
        };
      }
    return c;
  }
}
wl.endOfExpression = /* @__PURE__ */ new Set(["}", "\\endgroup", "\\end", "\\right", "&"]);
var N1 = function(e, n) {
  if (!(typeof e == "string" || e instanceof String))
    throw new TypeError("KaTeX can only parse string typed expression");
  var s = new wl(e, n);
  delete s.gullet.macros.current["\\df@tag"];
  var o = s.parse();
  if (delete s.gullet.macros.current["\\current@color"], delete s.gullet.macros.current["\\color"], s.gullet.macros.get("\\df@tag")) {
    if (!n.displayMode)
      throw new re("\\tag works only in display equations");
    o = [{
      type: "tag",
      mode: "text",
      body: o,
      tag: s.subparse([new xr("\\df@tag")])
    }];
  }
  return o;
}, $3 = function(e, n, s) {
  n.textContent = "";
  var o = j1(e, s).toNode();
  n.appendChild(o);
};
typeof document < "u" && document.compatMode !== "CSS1Compat" && (typeof console < "u" && console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."), $3 = function() {
  throw new re("KaTeX doesn't work in quirks mode.");
});
var yb = function(e, n) {
  var s = j1(e, n).toMarkup();
  return s;
}, xb = function(e, n) {
  var s = new y1(n);
  return N1(e, s);
}, _3 = function(e, n, s) {
  if (s.throwOnError || !(e instanceof re))
    throw e;
  var o = Q(["katex-error"], [new wr(n)]);
  return o.setAttribute("title", e.toString()), o.setAttribute("style", "color:" + s.errorColor), o;
}, j1 = function(e, n) {
  var s = new y1(n);
  try {
    var o = N1(e, s);
    return fw(o, e, s);
  } catch (l) {
    return _3(l, e, s);
  }
}, wb = function(e, n) {
  var s = new y1(n);
  try {
    var o = N1(e, s);
    return pw(o, s);
  } catch (l) {
    return _3(l, e, s);
  }
}, bb = "0.19.0", kb = {
  Span: $s,
  Anchor: cl,
  SymbolNode: wr,
  SvgNode: Nn,
  PathNode: mi,
  LineNode: bd
}, Sb = {
  /**
   * Current KaTeX version
   */
  version: bb,
  /**
   * Renders the given LaTeX into an HTML+MathML combination, and adds
   * it as a child to the specified DOM node.
   */
  render: $3,
  /**
   * Renders the given LaTeX into an HTML+MathML combination string,
   * for sending to the client.
   */
  renderToString: yb,
  /**
   * KaTeX error, usually during parsing.
   */
  ParseError: re,
  /**
   * The schema of Settings
   */
  SETTINGS_SCHEMA: yd,
  /**
   * Parses the given LaTeX into KaTeX's internal parse tree structure,
   * without rendering to HTML or MathML.
   *
   * NOTE: This method is not currently recommended for public use.
   * The internal tree representation is unstable and is very likely
   * to change. Use at your own risk.
   */
  __parse: xb,
  /**
   * Renders the given LaTeX into an HTML+MathML internal DOM tree
   * representation, without flattening that representation to a string.
   *
   * NOTE: This method is not currently recommended for public use.
   * The internal tree representation is unstable and is very likely
   * to change. Use at your own risk.
   */
  __renderToDomTree: j1,
  /**
   * Renders the given LaTeX into an HTML internal DOM tree representation,
   * without MathML and without flattening that representation to a string.
   *
   * NOTE: This method is not currently recommended for public use.
   * The internal tree representation is unstable and is very likely
   * to change. Use at your own risk.
   */
  __renderToHTMLTree: wb,
  /**
   * extends internal font metrics object with a new object
   * each key in the new object represents a font name
  */
  __setFontMetrics: Yx,
  /**
   * adds a new symbol to builtin symbols table
   */
  __defineSymbol: f,
  /**
   * adds a new function to builtin function list,
   * which directly produce parse tree elements
   * and have their own html/mathml builders
   */
  __defineFunction: ue,
  /**
   * adds a new macro to builtin macro list
   */
  __defineMacro: C,
  /**
   * Expose the dom tree node types, which can be useful for type checking nodes.
   *
   * NOTE: These methods are not currently recommended for public use.
   * The internal tree representation is unstable and is very likely
   * to change. Use at your own risk.
   */
  __domTree: kb
};
function Cb(t) {
  return t === 100 ? "Perfect score. You have this topic completely mastered." : t >= 80 ? "Great work. Review the concepts you missed and you are set." : t >= 60 ? "Good effort. A quick revision will push you higher." : t >= 40 ? "Getting there. Revise the topic once more, then retry." : "Keep going. Study this topic again, then try the quiz.";
}
function zb({
  topic: t,
  questions: e,
  answers: n,
  onRetry: s,
  onBack: o
}) {
  const l = n.filter((y) => y.correct).length, c = n.filter(
    (y) => y.submitted && !y.correct
  ).length, d = e.length, p = l + c, g = p > 0 ? Math.round(l / p * 100) : 0;
  return /* @__PURE__ */ x.jsxs("div", { className: "quiz-results", children: [
    /* @__PURE__ */ x.jsxs("div", { className: "quiz-results-hero", children: [
      /* @__PURE__ */ x.jsx("div", { className: "quiz-results-icon", children: /* @__PURE__ */ x.jsx(dx, { size: 26 }) }),
      /* @__PURE__ */ x.jsx("h3", { className: "quiz-results-title", children: "Quiz Complete" }),
      /* @__PURE__ */ x.jsx("p", { className: "quiz-results-topic", children: t })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "quiz-score-card", children: [
      /* @__PURE__ */ x.jsx("span", { className: "quiz-score-label", children: "Score" }),
      /* @__PURE__ */ x.jsxs("span", { className: "quiz-score-value", children: [
        l,
        /* @__PURE__ */ x.jsxs("span", { className: "quiz-score-total", children: [
          " / ",
          d
        ] })
      ] }),
      /* @__PURE__ */ x.jsx(
        "div",
        {
          className: "quiz-progress",
          role: "progressbar",
          "aria-valuenow": g,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          children: /* @__PURE__ */ x.jsx(
            "div",
            {
              className: ur(
                "quiz-progress-fill",
                g >= 60 ? "good" : g >= 40 ? "average" : "low"
              ),
              style: { width: `${g}%` }
            }
          )
        }
      ),
      /* @__PURE__ */ x.jsxs("span", { className: "quiz-score-accuracy", children: [
        "Accuracy: ",
        g,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "quiz-stat-grid", children: [
      /* @__PURE__ */ x.jsxs("div", { className: "quiz-stat", children: [
        /* @__PURE__ */ x.jsx("div", { className: "quiz-stat-icon quiz-stat-icon-correct", children: /* @__PURE__ */ x.jsx(cx, { size: 16 }) }),
        /* @__PURE__ */ x.jsx("span", { className: "quiz-stat-value", children: l }),
        /* @__PURE__ */ x.jsx("span", { className: "quiz-stat-label", children: "Correct" })
      ] }),
      /* @__PURE__ */ x.jsxs("div", { className: "quiz-stat", children: [
        /* @__PURE__ */ x.jsx("div", { className: "quiz-stat-icon quiz-stat-icon-incorrect", children: /* @__PURE__ */ x.jsx(Z9, { size: 16 }) }),
        /* @__PURE__ */ x.jsx("span", { className: "quiz-stat-value", children: c }),
        /* @__PURE__ */ x.jsx("span", { className: "quiz-stat-label", children: "Incorrect" })
      ] })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "quiz-performance", children: [
      /* @__PURE__ */ x.jsx(Es, { size: 16 }),
      /* @__PURE__ */ x.jsx("span", { children: Cb(g) })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "quiz-actions", children: [
      /* @__PURE__ */ x.jsxs(
        "button",
        {
          type: "button",
          className: "quiz-primary-button",
          onClick: s,
          children: [
            /* @__PURE__ */ x.jsx(v1, { size: 16 }),
            "Retry Quiz"
          ]
        }
      ),
      /* @__PURE__ */ x.jsxs(
        "button",
        {
          type: "button",
          className: "quiz-ghost-button",
          onClick: o,
          children: [
            /* @__PURE__ */ x.jsx(ll, { size: 15 }),
            "Back to Study Mode"
          ]
        }
      )
    ] })
  ] });
}
const R1 = "<<<CAMPUSMATE_QUIZ_END>>>", el = 5, U3 = 4, Tb = 420, W3 = ["A", "B", "C", "D", "E", "F"];
function Mb(t) {
  return W3[t] ?? String(t + 1);
}
function Ab(t) {
  return [
    `Create a ${el}-question multiple-choice quiz about "${t}".`,
    "",
    "Reply with ONLY one JSON object inside a single ```json code block.",
    "Do not write anything before or after the code block.",
    "",
    "Use exactly this shape:",
    "{",
    '  "questions": [',
    "    {",
    '      "question": "the question text",',
    '      "options": ["option A", "option B", "option C", "option D"],',
    '      "answer": 0,',
    '      "explanation": "one or two sentences explaining why the answer is correct"',
    "    }",
    "  ]",
    "}",
    "",
    "Rules:",
    `- Exactly ${el} questions.`,
    `- Exactly ${U3} options per question.`,
    '- "answer" is the 0-based index of the single correct option.',
    "- Exactly one option is correct.",
    "- Keep questions and options short.",
    "- Cover different parts of the topic.",
    "",
    `After the code block, output this marker on its own line: ${R1}`
  ].join(`
`);
}
function Eb(t) {
  return t.split(R1).join("");
}
function Db(t) {
  const e = [];
  let n = 0, s = -1, o = !1, l = !1;
  for (let c = 0; c < t.length; c += 1) {
    const d = t[c];
    if (o) {
      l ? l = !1 : d === "\\" ? l = !0 : d === '"' && (o = !1);
      continue;
    }
    d === '"' ? o = !0 : d === "{" ? (n === 0 && (s = c), n += 1) : d === "}" && (n -= 1, n === 0 && s !== -1 && (e.push(t.slice(s, c + 1)), s = -1));
  }
  return e;
}
function Pb(t) {
  const e = /"questions"\s*:\s*\[/.exec(t);
  if (!e) return null;
  const n = e.index + e[0].length;
  let s = 1, o = !1, l = !1;
  for (let c = n; c < t.length; c += 1) {
    const d = t[c];
    if (o) {
      l ? l = !1 : d === "\\" ? l = !0 : d === '"' && (o = !1);
      continue;
    }
    if (d === '"') o = !0;
    else if (d === "[") s += 1;
    else if (d === "]" && (s -= 1, s === 0))
      return t.slice(n, c);
  }
  return t.slice(n);
}
function Nb(t) {
  if (typeof t == "string") return t.trim();
  if (t && typeof t == "object") {
    const e = t.text;
    if (typeof e == "string") return e.trim();
  }
  return "";
}
function jb(t, e) {
  if (typeof t == "number" && Number.isInteger(t))
    return t >= 0 && t < e.length ? t : null;
  if (typeof t == "string") {
    const n = t.trim();
    if (/^\d+$/.test(n)) {
      const l = Number.parseInt(n, 10);
      if (l >= 0 && l < e.length) return l;
    }
    const s = e.findIndex(
      (l) => l.toLowerCase() === n.toLowerCase()
    );
    if (s !== -1) return s;
    const o = W3.indexOf(
      n.replace(/[).:\s]/g, "").toUpperCase()
    );
    if (o !== -1 && o < e.length) return o;
  }
  return null;
}
function G3(t, e) {
  if (!t || typeof t != "object") return null;
  const n = t, s = typeof n.question == "string" ? n.question.trim() : "", l = (Array.isArray(n.options) ? n.options : []).map(Nb).filter((p) => p.length > 0).slice(0, U3);
  if (s.length === 0 || l.length < 2) return null;
  const c = jb(
    n.answer ?? n.correct ?? n.correctIndex,
    l
  );
  if (c === null) return null;
  const d = typeof n.explanation == "string" ? n.explanation.trim().slice(0, Tb) : "";
  return {
    id: `q${e + 1}`,
    text: s,
    options: l.map((p, g) => ({
      text: p,
      isCorrect: g === c
    })),
    explanation: d
  };
}
function Rb(t) {
  if (!Array.isArray(t)) return [];
  const e = [];
  return t.slice(0, el).forEach((n, s) => {
    const o = G3(n, s);
    o && e.push(o);
  }), e;
}
function Lb(t) {
  const e = t.indexOf("{"), n = t.lastIndexOf("}");
  if (e === -1 || n <= e) return [];
  try {
    const s = JSON.parse(t.slice(e, n + 1));
    return Rb(s?.questions);
  } catch {
    return [];
  }
}
function Ib(t) {
  const e = Pb(t);
  if (e === null) return [];
  const n = [];
  return Db(e).forEach((s, o) => {
    if (!(n.length >= el))
      try {
        const l = G3(JSON.parse(s), o);
        l && n.push(l);
      } catch {
      }
  }), n;
}
function Bb(t) {
  if (!t) return null;
  const e = Eb(t), n = [], s = /```(?:json)?\s*([\s\S]*?)```/i.exec(e);
  s?.[1] && n.push(s[1]), n.push(e);
  for (const o of n) {
    const l = Lb(o);
    if (l.length > 0) return l;
    const c = Ib(o);
    if (c.length > 0) return c;
  }
  return null;
}
function Ob({
  question: t,
  questionNumber: e,
  questionTotal: n,
  selectedIndex: s,
  submitted: o,
  isLast: l,
  onSelect: c,
  onSubmit: d,
  onNext: p,
  onBack: g
}) {
  const y = n > 0 ? e / n * 100 : 0, w = o && t.options[s ?? -1]?.isCorrect;
  return /* @__PURE__ */ x.jsxs("div", { className: "quiz-view", children: [
    /* @__PURE__ */ x.jsxs("div", { className: "quiz-progress-row", children: [
      /* @__PURE__ */ x.jsxs("span", { className: "quiz-counter", children: [
        "Question ",
        e,
        " of ",
        n
      ] }),
      /* @__PURE__ */ x.jsxs("span", { className: "quiz-counter-muted", children: [
        Math.round(y),
        "%"
      ] })
    ] }),
    /* @__PURE__ */ x.jsx(
      "div",
      {
        className: "quiz-progress",
        role: "progressbar",
        "aria-valuenow": e,
        "aria-valuemin": 1,
        "aria-valuemax": n,
        children: /* @__PURE__ */ x.jsx(
          "div",
          {
            className: "quiz-progress-fill",
            style: { width: `${y}%` }
          }
        )
      }
    ),
    /* @__PURE__ */ x.jsx("h3", { className: "quiz-question", children: t.text }),
    /* @__PURE__ */ x.jsx("div", { className: "quiz-options", children: t.options.map((S, z) => {
      const A = s === z, P = o && S.isCorrect, D = o && A && !S.isCorrect;
      return /* @__PURE__ */ x.jsxs(
        "button",
        {
          type: "button",
          className: ur(
            "quiz-option",
            A && "selected",
            P && "correct",
            D && "incorrect",
            o && "locked"
          ),
          onClick: () => c(z),
          disabled: o,
          children: [
            /* @__PURE__ */ x.jsx("span", { className: "quiz-option-letter", children: P ? /* @__PURE__ */ x.jsx(jm, { size: 14 }) : D ? /* @__PURE__ */ x.jsx(js, { size: 14 }) : Mb(z) }),
            /* @__PURE__ */ x.jsx("span", { className: "quiz-option-text", children: S.text })
          ]
        },
        S.text
      );
    }) }),
    o && /* @__PURE__ */ x.jsxs(
      "div",
      {
        className: ur(
          "quiz-feedback",
          w ? "correct" : "incorrect"
        ),
        children: [
          /* @__PURE__ */ x.jsxs("div", { className: "quiz-feedback-title", children: [
            w ? /* @__PURE__ */ x.jsx(Q9, { size: 16 }) : /* @__PURE__ */ x.jsx(G5, { size: 16 }),
            w ? "Correct" : "Not quite"
          ] }),
          !w && /* @__PURE__ */ x.jsxs("div", { className: "quiz-correct-answer", children: [
            "Correct answer:",
            " ",
            /* @__PURE__ */ x.jsx("strong", { children: t.options.find((S) => S.isCorrect)?.text })
          ] }),
          t.explanation && /* @__PURE__ */ x.jsx("p", { className: "quiz-explanation", children: t.explanation })
        ]
      }
    ),
    /* @__PURE__ */ x.jsxs("div", { className: "quiz-actions", children: [
      o ? /* @__PURE__ */ x.jsxs(
        "button",
        {
          type: "button",
          className: "quiz-primary-button",
          onClick: p,
          children: [
            l ? "See Results" : "Next Question",
            /* @__PURE__ */ x.jsx(Y9, { size: 16 })
          ]
        }
      ) : /* @__PURE__ */ x.jsxs(
        "button",
        {
          type: "button",
          className: "quiz-primary-button",
          onClick: d,
          disabled: s === null,
          children: [
            /* @__PURE__ */ x.jsx(jm, { size: 16 }),
            "Submit Answer"
          ]
        }
      ),
      /* @__PURE__ */ x.jsxs(
        "button",
        {
          type: "button",
          className: "quiz-ghost-button",
          onClick: g,
          children: [
            /* @__PURE__ */ x.jsx(ll, { size: 15 }),
            "Change activity"
          ]
        }
      )
    ] })
  ] });
}
function Fb({ topic: t, onBack: e }) {
  return /* @__PURE__ */ x.jsxs("div", { className: "quiz-status", children: [
    /* @__PURE__ */ x.jsx("div", { className: "quiz-status-icon", children: /* @__PURE__ */ x.jsx(ul, { size: 22 }) }),
    /* @__PURE__ */ x.jsx("h3", { className: "quiz-status-title", children: "Building your quiz" }),
    /* @__PURE__ */ x.jsxs("p", { className: "quiz-status-text", children: [
      "CampusMate is preparing 5 questions on ",
      t,
      ". This takes a few seconds."
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "quiz-status-pulse", children: [
      /* @__PURE__ */ x.jsx("span", {}),
      /* @__PURE__ */ x.jsx("span", {}),
      /* @__PURE__ */ x.jsx("span", {})
    ] }),
    /* @__PURE__ */ x.jsx("div", { className: "quiz-actions quiz-actions-center", children: /* @__PURE__ */ x.jsxs(
      "button",
      {
        type: "button",
        className: "quiz-ghost-button",
        onClick: e,
        children: [
          /* @__PURE__ */ x.jsx(ll, { size: 15 }),
          "Cancel"
        ]
      }
    ) })
  ] });
}
function Vb({
  topic: t,
  message: e,
  onRetry: n,
  onFallback: s,
  onBack: o
}) {
  return /* @__PURE__ */ x.jsxs("div", { className: "quiz-status", children: [
    /* @__PURE__ */ x.jsx("div", { className: "quiz-status-icon quiz-status-icon-error", children: /* @__PURE__ */ x.jsx(G5, { size: 22 }) }),
    /* @__PURE__ */ x.jsx("h3", { className: "quiz-status-title", children: "Quiz unavailable" }),
    /* @__PURE__ */ x.jsx("p", { className: "quiz-status-text", children: e }),
    /* @__PURE__ */ x.jsxs("div", { className: "quiz-actions quiz-actions-center", children: [
      /* @__PURE__ */ x.jsxs(
        "button",
        {
          type: "button",
          className: "quiz-primary-button",
          onClick: n,
          children: [
            /* @__PURE__ */ x.jsx(v1, { size: 16 }),
            "Try Again"
          ]
        }
      ),
      /* @__PURE__ */ x.jsxs(
        "button",
        {
          type: "button",
          className: "quiz-ghost-button",
          onClick: s,
          children: [
            /* @__PURE__ */ x.jsx(ul, { size: 15 }),
            "Chat-based quiz on ",
            t
          ]
        }
      ),
      /* @__PURE__ */ x.jsxs(
        "button",
        {
          type: "button",
          className: "quiz-ghost-button",
          onClick: o,
          children: [
            /* @__PURE__ */ x.jsx(ll, { size: 15 }),
            "Change activity"
          ]
        }
      )
    ] })
  ] });
}
const qb = {
  generating: "Preparing questions",
  active: "Answering",
  results: "Results",
  error: "Unavailable"
};
function Hb({
  quiz: t,
  onRetry: e,
  onFallback: n,
  onBack: s,
  onExit: o
}) {
  const l = t.phase === "active", c = t.phase === "results", d = l || c, p = l ? `question-${t.index}` : t.phase;
  return /* @__PURE__ */ x.jsxs(
    vr.div,
    {
      className: "quiz-fullscreen",
      initial: { opacity: 0, scale: 0.985 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.99 },
      transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
      role: "dialog",
      "aria-label": "CampusMate quiz",
      children: [
        /* @__PURE__ */ x.jsxs("header", { className: "quiz-fullscreen-header", children: [
          /* @__PURE__ */ x.jsxs("div", { className: "quiz-fullscreen-brand", children: [
            /* @__PURE__ */ x.jsx("span", { className: "quiz-fullscreen-mark", children: /* @__PURE__ */ x.jsx(ul, { size: 18 }) }),
            /* @__PURE__ */ x.jsxs("div", { className: "quiz-fullscreen-title", children: [
              /* @__PURE__ */ x.jsx("span", { className: "quiz-fullscreen-eyebrow", children: qb[t.phase] ?? "Quiz" }),
              /* @__PURE__ */ x.jsx("h2", { className: "quiz-fullscreen-topic", children: t.topic })
            ] })
          ] }),
          /* @__PURE__ */ x.jsxs("div", { className: "quiz-fullscreen-header-right", children: [
            d && t.total > 0 && /* @__PURE__ */ x.jsx(
              "div",
              {
                className: "quiz-steps",
                "aria-label": `${t.submittedCount} of ${t.total} answered`,
                children: Array.from({ length: t.total }, (g, y) => {
                  const w = t.answers[y]?.submitted === !0, S = l && y === t.index;
                  return /* @__PURE__ */ x.jsx(
                    "span",
                    {
                      className: ur(
                        "quiz-step",
                        w && "done",
                        S && "current"
                      )
                    },
                    y
                  );
                })
              }
            ),
            /* @__PURE__ */ x.jsx("span", { className: "quiz-fullscreen-counter", children: c ? `${t.correctCount} / ${t.total}` : l ? `${t.index + 1} / ${t.total}` : t.phase === "generating" ? "â€¦" : "" }),
            /* @__PURE__ */ x.jsx(
              "button",
              {
                className: "icon-button quiz-fullscreen-close",
                onClick: o,
                "aria-label": "Exit quiz",
                title: "Exit quiz",
                children: /* @__PURE__ */ x.jsx(js, { size: 18 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ x.jsx("div", { className: "quiz-fullscreen-body", children: /* @__PURE__ */ x.jsx("div", { className: "quiz-fullscreen-inner", children: /* @__PURE__ */ x.jsx(ci, { initial: !1, children: /* @__PURE__ */ x.jsx(
          vr.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -20, pointerEvents: "none" },
            transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
            children: t.phase === "generating" ? /* @__PURE__ */ x.jsx(
              Fb,
              {
                topic: t.topic,
                onBack: s
              }
            ) : t.phase === "error" ? /* @__PURE__ */ x.jsx(
              Vb,
              {
                topic: t.topic,
                message: t.error ?? "CampusMate could not build a quiz for this topic.",
                onRetry: e,
                onFallback: n,
                onBack: s
              }
            ) : t.phase === "results" ? /* @__PURE__ */ x.jsx(
              zb,
              {
                topic: t.topic,
                questions: t.questions,
                answers: t.answers,
                onRetry: e,
                onBack: s
              }
            ) : t.question ? /* @__PURE__ */ x.jsx(
              Ob,
              {
                question: t.question,
                questionNumber: t.index + 1,
                questionTotal: t.total,
                selectedIndex: t.selectedIndex,
                submitted: t.submitted,
                isLast: t.isLastQuestion,
                onSelect: t.select,
                onSubmit: t.submit,
                onNext: t.next,
                onBack: s
              }
            ) : null
          },
          p
        ) }) }) })
      ]
    }
  );
}
const $b = 6e4, T4 = "CampusMate could not build a quiz for this topic. Please try again.", M4 = {
  phase: "idle",
  topic: "",
  questions: [],
  index: 0,
  answers: [],
  error: null,
  baseline: 0
};
function _b(t) {
  return Array.from({ length: t }, () => ({
    selectedIndex: null,
    submitted: !1,
    correct: !1
  }));
}
function Ub(t, e) {
  for (let n = t.length - 1; n > e; n -= 1)
    if (t[n]?.role === "assistant") return t[n].content;
  return null;
}
function Wb(t) {
  const [e, n] = V.useState(M4), [s, o] = V.useState([]), l = V.useRef(e);
  l.current = e;
  const c = V.useRef(t);
  c.current = t;
  const d = V.useRef(null), p = V.useCallback((L) => {
    const O = Bb(L ?? "");
    return !O || O.length === 0 ? (n((se) => ({
      ...se,
      phase: "error",
      error: T4
    })), !1) : (n((se) => ({
      ...se,
      phase: "active",
      questions: O,
      answers: _b(O.length),
      index: 0,
      error: null
    })), !0);
  }, []), g = V.useCallback((L, O) => {
    d.current = null;
    const se = Ab(L);
    o(
      (le) => le.some((Pe) => Pe.baseline === O) ? le : [...le, { baseline: O, prompt: se }]
    ), n({
      phase: "generating",
      topic: L,
      questions: [],
      index: 0,
      answers: [],
      error: null,
      baseline: O
    }), c.current(se);
  }, []), y = V.useCallback(
    (L) => {
      const O = l.current;
      if (O.phase !== "generating") return;
      const se = Ub(
        L,
        O.baseline
      );
      se !== null && (d.current = se, se.includes(R1) && p(se));
    },
    [p]
  );
  V.useEffect(() => {
    if (e.phase !== "generating") return;
    const L = window.setTimeout(() => {
      if (l.current.phase === "generating") {
        if (d.current) {
          p(d.current);
          return;
        }
        n((O) => ({
          ...O,
          phase: "error",
          error: T4
        }));
      }
    }, $b);
    return () => window.clearTimeout(L);
  }, [e.phase, p]);
  const w = V.useCallback((L) => {
    n((O) => {
      if (O.phase !== "active") return O;
      const se = O.answers[O.index];
      if (!se || se.submitted) return O;
      const le = [...O.answers];
      return le[O.index] = { ...se, selectedIndex: L }, { ...O, answers: le };
    });
  }, []), S = V.useCallback(() => {
    n((L) => {
      if (L.phase !== "active") return L;
      const O = L.answers[L.index];
      if (!O || O.submitted || O.selectedIndex === null) return L;
      const se = L.questions[L.index], le = [...L.answers];
      return le[L.index] = {
        ...O,
        submitted: !0,
        correct: !!se?.options[O.selectedIndex]?.isCorrect
      }, { ...L, answers: le };
    });
  }, []), z = V.useCallback(() => {
    n((L) => L.phase !== "active" ? L : L.index >= L.questions.length - 1 ? { ...L, phase: "results" } : { ...L, index: L.index + 1 });
  }, []), A = V.useCallback((L) => {
    const { topic: O } = l.current;
    O && g(O, L);
  }, [g]), P = V.useCallback(() => {
    n((L) => ({
      ...L,
      phase: "idle",
      questions: [],
      answers: [],
      index: 0,
      error: null
    }));
  }, []), D = V.useCallback(() => {
    d.current = null, n(M4);
  }, []), q = V.useCallback(() => {
    o([]);
  }, []), H = e.questions[e.index] ?? null, U = e.answers[e.index] ?? null, _ = V.useMemo(
    () => e.answers.filter((L) => L.correct).length,
    [e.answers]
  ), Z = V.useMemo(
    () => e.answers.filter((L) => L.submitted && !L.correct).length,
    [e.answers]
  ), ee = _ + Z;
  return {
    phase: e.phase,
    topic: e.topic,
    questions: e.questions,
    answers: e.answers,
    question: H,
    index: e.index,
    total: e.questions.length,
    selectedIndex: U?.selectedIndex ?? null,
    submitted: U?.submitted ?? !1,
    submittedCount: ee,
    correctCount: _,
    incorrectCount: Z,
    error: e.error,
    isLastQuestion: e.index >= e.questions.length - 1,
    requests: s,
    startQuiz: g,
    sync: y,
    select: w,
    submit: S,
    next: z,
    retry: A,
    goBack: P,
    reset: D,
    clearRequests: q
  };
}
function Y3(t, e, n) {
  return e.some((s) => {
    if (n !== s.baseline && n !== s.baseline + 1)
      return !1;
    const o = t[s.baseline];
    return o !== void 0 && o.role === "user" && o.content === s.prompt;
  });
}
function Gb(t, e) {
  return e.length === 0 ? t : t.filter(
    (n, s) => !Y3(t, e, s)
  );
}
const Bd = 60 * 1e3, Od = 60 * Bd, A4 = 24 * Od;
function _c(t, e = 60) {
  const n = (t ?? "").replace(/\s+/g, " ").trim();
  return n.length <= e ? n : n.slice(0, e - 1).trimEnd() + "…";
}
function Yb(t, e) {
  const n = e.trim().toLowerCase();
  return n ? (t ?? "").toLowerCase().includes(n) : !0;
}
function Kb(t, e) {
  return e.trim() ? t.filter((n) => Yb(n.title, e)) : t;
}
function Xb(t, e) {
  if (!t || t <= 0) return "";
  const n = e - t;
  if (n < Bd) return "now";
  if (n < Od) return `${Math.floor(n / Bd)}m`;
  if (n < A4) return `${Math.floor(n / Od)}h`;
  const s = Math.floor(n / A4);
  if (s === 1) return "Yesterday";
  if (s < 7) return `${s}d`;
  const o = new Date(t);
  return o.getFullYear() === new Date(e).getFullYear() ? o.toLocaleDateString(void 0, {
    day: "numeric",
    month: "short"
  }) : o.toLocaleDateString(void 0, {
    day: "numeric",
    month: "short",
    year: "2-digit"
  });
}
function Qb({
  conversations: t,
  activeConversationId: e,
  search: n,
  now: s,
  locked: o,
  onOpen: l,
  onDelete: c
}) {
  const [d, p] = V.useState(null);
  return t.length === 0 ? /* @__PURE__ */ x.jsx("div", { className: "empty-history", children: n.trim() ? `No conversations match "${n.trim()}".` : "Your conversations will appear here." }) : /* @__PURE__ */ x.jsx("div", { className: "history-list", children: t.map((g) => {
    const y = g.id === e, w = d === g.id;
    return /* @__PURE__ */ x.jsxs(
      "div",
      {
        className: ur("history-row", y && "active"),
        children: [
          /* @__PURE__ */ x.jsxs(
            "button",
            {
              type: "button",
              className: ur(
                "history-item",
                y && "active"
              ),
              onClick: () => l(g.id),
              disabled: o,
              "aria-current": y ? "true" : void 0,
              title: _c(g.title, 80),
              children: [
                /* @__PURE__ */ x.jsx("span", { className: "history-item-title", children: _c(g.title) }),
                /* @__PURE__ */ x.jsxs("span", { className: "history-item-meta", children: [
                  /* @__PURE__ */ x.jsx(nx, { size: 11 }),
                  Xb(g.updatedAt, s),
                  g.preview ? /* @__PURE__ */ x.jsx("span", { className: "history-item-preview", children: g.preview }) : null
                ] })
              ]
            }
          ),
          /* @__PURE__ */ x.jsx(
            "button",
            {
              type: "button",
              className: "history-delete",
              "aria-label": `Delete ${_c(g.title, 80)}`,
              title: "Delete conversation",
              disabled: o,
              onClick: (S) => {
                S.stopPropagation(), p(g.id);
              },
              children: /* @__PURE__ */ x.jsx(vd, { size: 13 })
            }
          ),
          w ? /* @__PURE__ */ x.jsxs(
            "div",
            {
              className: "history-confirm",
              role: "alertdialog",
              "aria-label": "Confirm conversation deletion",
              children: [
                /* @__PURE__ */ x.jsx("p", { children: "Delete this chat?" }),
                /* @__PURE__ */ x.jsxs("div", { className: "clear-confirm-actions", children: [
                  /* @__PURE__ */ x.jsx(
                    "button",
                    {
                      type: "button",
                      className: "clear-confirm-cancel",
                      onClick: () => p(null),
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ x.jsx(
                    "button",
                    {
                      type: "button",
                      className: "clear-confirm-accept",
                      onClick: () => {
                        p(null), c(g.id);
                      },
                      children: "Delete"
                    }
                  )
                ] })
              ]
            }
          ) : null
        ]
      },
      g.id
    );
  }) });
}
function Zb({
  conversations: t,
  activeConversationId: e,
  search: n,
  now: s,
  locked: o,
  quizActive: l,
  setTriggerValue: c
}) {
  const d = V.useMemo(
    () => Kb(t, n),
    [t, n]
  ), p = V.useCallback(
    (S) => {
      o || !S || S === e || c("open_conversation", { id: S, quizActive: l });
    },
    [o, l, e, c]
  ), g = V.useCallback(() => {
    o || c("new_conversation", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      quizActive: l
    });
  }, [o, l, c]), y = V.useCallback(
    (S) => {
      o || !S || c("delete_conversation", { id: S, quizActive: l });
    },
    [o, l, c]
  ), w = V.useCallback(() => {
    o || c("clear_all_conversations", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      quizActive: l
    });
  }, [o, l, c]);
  return {
    visibleConversations: d,
    openConversation: p,
    startNewConversation: g,
    deleteConversation: y,
    clearAllConversations: w
  };
}
const Jb = [
  { label: "AI / ML", prompt: "Explain Machine Learning in simple terms" },
  { label: "Python", prompt: "Give me a simple Python program for binary search" },
  { label: "Exams", prompt: "Explain the OSI model in 5 marks exam POV" },
  { label: "Projects", prompt: "Help me improve my CampusMate AI project" }
], E4 = (t) => `Quiz me on ${t}. Give me one MCQ at a time, wait for my answer, then tell me whether I am correct and continue.`;
function E0(t) {
  return t.split(
    /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?!\$)[^\n$]+?\$)/g
  ).map((n, s) => {
    const o = n.startsWith("$$") && n.endsWith("$$") || n.startsWith("\\[") && n.endsWith("\\]");
    if (!(o || n.startsWith("$") && n.endsWith("$") && !n.startsWith("$$") || n.startsWith("\\(") && n.endsWith("\\)"))) return /* @__PURE__ */ x.jsx("span", { children: n }, s);
    const c = o ? n.slice(2, -2) : n.startsWith("$") ? n.slice(1, -1) : n.slice(2, -2);
    try {
      const d = Sb.renderToString(c.trim(), {
        displayMode: o,
        throwOnError: !1,
        strict: "ignore"
      });
      return /* @__PURE__ */ x.jsx(
        "span",
        {
          className: o ? "markdown-math-display" : "markdown-math",
          dangerouslySetInnerHTML: { __html: d }
        },
        s
      );
    } catch {
      return /* @__PURE__ */ x.jsx("span", { children: n }, s);
    }
  });
}
function Ms(t) {
  return t.split(
    /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?!\$)[^\n$]+?\$|\*\*[\s\S]+?\*\*|\*[\s\S]+?\*|`[^`]+`)/g
  ).map((n, s) => n.startsWith("$$") && n.endsWith("$$") || n.startsWith("\\[") && n.endsWith("\\]") || n.startsWith("\\(") && n.endsWith("\\)") || n.startsWith("$") && n.endsWith("$") && !n.startsWith("$$") ? /* @__PURE__ */ x.jsx("span", { children: E0(n) }, s) : n.startsWith("**") && n.endsWith("**") && n.length > 4 ? /* @__PURE__ */ x.jsx("strong", { children: E0(n.slice(2, -2)) }, s) : n.startsWith("*") && n.endsWith("*") && !n.startsWith("**") && n.length > 2 ? /* @__PURE__ */ x.jsx("em", { children: E0(n.slice(1, -1)) }, s) : n.startsWith("`") && n.endsWith("`") && n.length > 2 ? /* @__PURE__ */ x.jsx("code", { className: "inline-code", children: n.slice(1, -1) }, s) : /* @__PURE__ */ x.jsx("span", { children: E0(n) }, s));
}
function ek(t) {
  return t.split(/(```[\s\S]*?```)/g).map((n, s) => {
    if (n.startsWith("```")) {
      const l = n.replace(/^```\w*\n?/, "").replace(/```$/, "").trimEnd();
      return /* @__PURE__ */ x.jsxs("div", { className: "code-block-wrap", children: [
        /* @__PURE__ */ x.jsxs("div", { className: "code-block-header", children: [
          /* @__PURE__ */ x.jsx("span", { className: "code-block-label", children: "Code" }),
          /* @__PURE__ */ x.jsx(
            "button",
            {
              type: "button",
              className: "code-copy-button",
              onClick: async (c) => {
                const d = c.currentTarget;
                try {
                  await navigator.clipboard.writeText(l), d.dataset.copied = "true", window.setTimeout(() => {
                    delete d.dataset.copied;
                  }, 1500);
                } catch {
                  delete d.dataset.copied;
                }
              },
              "aria-label": "Copy code",
              children: "Copy"
            }
          )
        ] }),
        /* @__PURE__ */ x.jsx("pre", { className: "code-block", children: /* @__PURE__ */ x.jsx("code", { children: l }) })
      ] }, s);
    }
    const o = n.split(`
`);
    return /* @__PURE__ */ x.jsx("span", { children: o.map((l, c) => {
      const d = l.trim();
      if (d.startsWith("- ") || d.startsWith("* "))
        return /* @__PURE__ */ x.jsxs("span", { className: "markdown-list-item", children: [
          /* @__PURE__ */ x.jsx("span", { className: "markdown-bullet", children: "â€¢" }),
          Ms(d.slice(2)),
          c < o.length - 1 && /* @__PURE__ */ x.jsx("br", {})
        ] }, c);
      const p = d.match(/^(\d+)\.\s+(.*)$/);
      return p ? /* @__PURE__ */ x.jsxs("span", { className: "markdown-list-item", children: [
        /* @__PURE__ */ x.jsxs("span", { className: "markdown-number", children: [
          p[1],
          "."
        ] }),
        Ms(p[2]),
        c < o.length - 1 && /* @__PURE__ */ x.jsx("br", {})
      ] }, c) : d.startsWith("### ") ? /* @__PURE__ */ x.jsxs("span", { className: "markdown-heading markdown-heading-3", children: [
        /* @__PURE__ */ x.jsx("strong", { children: Ms(d.slice(4)) }),
        c < o.length - 1 && /* @__PURE__ */ x.jsx("br", {})
      ] }, c) : d.startsWith("## ") ? /* @__PURE__ */ x.jsxs("span", { className: "markdown-heading markdown-heading-2", children: [
        /* @__PURE__ */ x.jsx("strong", { children: Ms(d.slice(3)) }),
        c < o.length - 1 && /* @__PURE__ */ x.jsx("br", {})
      ] }, c) : d.startsWith("# ") ? /* @__PURE__ */ x.jsxs("span", { className: "markdown-heading markdown-heading-1", children: [
        /* @__PURE__ */ x.jsx("strong", { children: Ms(d.slice(2)) }),
        c < o.length - 1 && /* @__PURE__ */ x.jsx("br", {})
      ] }, c) : /* @__PURE__ */ x.jsxs("span", { children: [
        Ms(l),
        c < o.length - 1 && /* @__PURE__ */ x.jsx("br", {})
      ] }, c);
    }) }, s);
  });
}
const tk = 300, Ba = /* @__PURE__ */ new Map();
function rk(t) {
  const e = Ba.get(t);
  if (e) return e;
  const n = ek(t);
  if (Ba.set(t, n), Ba.size > tk) {
    const s = Ba.keys().next().value;
    s !== void 0 && Ba.delete(s);
  }
  return n;
}
function nk(t, e) {
  const s = e / 16e3, o = Math.max(1, Math.round(t.length / s)), l = new Int16Array(o);
  for (let g = 0; g < o; g += 1) {
    const y = Math.min(t.length - 1, Math.floor(g * s)), w = Math.max(-1, Math.min(1, t[y] || 0));
    l[g] = w < 0 ? w * 32768 : w * 32767;
  }
  const c = new Uint8Array(l.buffer);
  let d = "";
  const p = 32768;
  for (let g = 0; g < c.length; g += p)
    d += String.fromCharCode(...c.subarray(g, g + p));
  return btoa(d);
}
function ik(t) {
  const e = atob(t), n = new Uint8Array(e.length);
  for (let s = 0; s < e.length; s += 1)
    n[s] = e.charCodeAt(s);
  return n;
}
function D4(t, e) {
  for (const n of e) {
    try {
      n.stop();
    } catch {
    }
    try {
      n.disconnect();
    } catch {
    }
  }
  e.clear(), t && (t.suspend().catch(() => {
  }), t.resume().catch(() => {
  }));
}
const sk = ({
  messages: t,
  profileName: e,
  college: n,
  modelName: s,
  conversations: o,
  activeConversationId: l,
  pending: c,
  voiceClientSecret: d,
  voiceRequestId: p,
  setStateValue: g,
  setTriggerValue: y
}) => {
  const [w, S] = V.useState(!1), [z, A] = V.useState("dark"), [P, D] = V.useState(""), [q, H] = V.useState(null), [U, _] = V.useState(!1), [Z, ee] = V.useState(""), [L, O] = V.useState(!1), [se, le] = V.useState(!1), [Pe, Te] = V.useState(null), [Ne, qe] = V.useState(!1), [He, Ye] = V.useState(""), [Se, te] = V.useState(null), [me, oe] = V.useState(null), [I, W] = V.useState(null), [xe, Ae] = V.useState(!1), [Re, Oe] = V.useState(!1), [je, Me] = V.useState("idle"), [Fe, at] = V.useState(null), hr = V.useRef(null), dn = V.useRef(!1), er = V.useRef(!1), Sr = V.useRef(null), Bn = V.useRef(null), On = V.useRef(null), Ut = V.useRef(null), Kr = V.useRef(/* @__PURE__ */ new Set()), Br = V.useRef(0), Wt = V.useRef(null), Cr = V.useRef(null), [wi, Xr] = V.useState(!1), [bi, hn] = V.useState(!1), [ki, Si] = V.useState(() => Date.now()), zr = V.useRef(null), Or = V.useRef(null), Fn = V.useRef(null), Vn = V.useRef(null), oo = V.useRef(null), Us = V.useRef(
    l
  );
  Us.current = l;
  const vt = c || xe, Ji = V.useRef(!1);
  c && (Ji.current = !0), V.useEffect(() => {
    if (!xe) {
      Ji.current = !1;
      return;
    }
    if (c) return;
    const ge = t[t.length - 1]?.role === "assistant";
    !Ji.current && !ge || (Ji.current = !1, Ae(!1));
  }, [xe, c, t]);
  const Ws = (G) => {
    const Xe = Array.from(G.clipboardData.items).find((rr) => rr.kind === "file");
    if (!Xe) return;
    const $e = Xe.getAsFile();
    if (!$e) return;
    G.preventDefault();
    const De = 5 * 1024 * 1024;
    if ($e.size > De) {
      window.alert("Please choose a file smaller than 5 MB.");
      return;
    }
    const Rt = $e.name.toLowerCase(), Ve = $e.type === "application/pdf" || Rt.endsWith(".pdf"), Qr = $e.type === "text/plain" || Rt.endsWith(".txt"), tr = $e.type === "image/jpeg" || Rt.endsWith(".jpg") || Rt.endsWith(".jpeg"), mn = $e.type === "image/png" || Rt.endsWith(".png"), rt = $e.type === "image/webp" || Rt.endsWith(".webp");
    if (!Ve && !Qr && !(tr || mn || rt)) {
      window.alert("Please paste a PDF, TXT, JPG, PNG, or WEBP file.");
      return;
    }
    const Ke = new FileReader();
    Ke.onload = () => {
      const rr = Ke.result;
      if (typeof rr != "string") return;
      const St = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: $e.name || "Pasted file",
        data: rr,
        type: $e.type || (Ve ? "application/pdf" : Qr ? "text/plain" : tr ? "image/jpeg" : mn ? "image/png" : "image/webp")
      };
      H({
        name: St.name,
        data: St.data,
        type: St.type,
        size: $e.size
      }), g("uploaded_file", St), y("file_uploaded", St), _(!1), setTimeout(() => Or.current?.focus(), 0);
    }, Ke.readAsDataURL($e);
  }, Gs = () => {
    try {
      hr.current?.close(1e3, "user stopped");
    } catch {
    }
    try {
      On.current?.disconnect();
    } catch {
    }
    On.current = null, hr.current = null, Sr.current?.getTracks().forEach((G) => G.stop()), Sr.current = null;
    try {
      Bn.current?.close();
    } catch {
    }
    Bn.current = null, D4(
      Ut.current,
      Kr.current
    );
    try {
      Ut.current?.close();
    } catch {
    }
    Ut.current = null, Br.current = 0, Cr.current = null, er.current = !1, Wt.current = null, Oe(!1), Me("idle"), at(null);
  }, Ys = () => {
    if (vt || Re) return;
    _(!1), at(null), Me("connecting");
    try {
      const ge = new AudioContext({ sampleRate: 24e3 });
      Ut.current = ge, ge.resume();
    } catch {
    }
    Oe(!0);
    const G = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    Wt.current = G, y("voice_session_requested", { id: G });
  };
  V.useEffect(() => {
    if (!Re || Wt.current !== p) return;
    if (!d) {
      const Xe = window.setTimeout(() => {
        Wt.current === p && (at("Gemini Live could not be started. Please try Voice Mode again."), Me("idle"));
      }, 8e3);
      return () => window.clearTimeout(Xe);
    }
    if (Cr.current === d) return;
    let G = !1;
    return (async () => {
      try {
        Cr.current = d;
        const Xe = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: !0,
            noiseSuppression: !0,
            autoGainControl: !0
          }
        });
        if (G) {
          Xe.getTracks().forEach((rt) => rt.stop());
          return;
        }
        Sr.current = Xe;
        const $e = Ut.current ?? new AudioContext({ sampleRate: 24e3 });
        Ut.current = $e, await $e.resume();
        const De = new WebSocket(
          `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=${encodeURIComponent(d)}`
        );
        hr.current = De, De.onopen = () => {
          G || (dn.current = !1, er.current = !1, De.send(JSON.stringify({
            setup: {
              model: "models/gemini-3.8-live",
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: {
                      voiceName: "Kore"
                    }
                  }
                }
              },
              systemInstruction: {
                parts: [{
                  text: `You are CampusMate AI, a friendly college study buddy for ${e} at ${n}. Speak naturally, warmly, and concisely. Help with studying, programming, AI/ML, projects, exams, and college questions. This is a live voice conversation. Answer directly instead of describing what you would say. Do not mention internal system details or API details.`
                }]
              },
              inputAudioTranscription: {},
              outputAudioTranscription: {},
              realtimeInputConfig: {
                automaticActivityDetection: {
                  disabled: !1,
                  prefixPaddingMs: 120,
                  silenceDurationMs: 650
                }
              }
            }
          })));
        };
        let Rt = Promise.resolve();
        De.onmessage = (rt) => {
          Rt = Rt.then(async () => {
            let ot = rt.data;
            ot instanceof Blob ? ot = await ot.text() : ot instanceof ArrayBuffer && (ot = new TextDecoder().decode(ot));
            const Ke = JSON.parse(ot);
            if (Ke.setupComplete) {
              dn.current = !0, Me("thinking"), hr.current?.send(JSON.stringify({
                clientContent: {
                  turns: [{
                    role: "user",
                    parts: [{
                      text: "Say a brief friendly hello to the user."
                    }]
                  }],
                  turnComplete: !0
                }
              }));
              return;
            }
            const rr = Ke.serverContent;
            if (rr?.interrupted) {
              D4(
                Ut.current,
                Kr.current
              ), Br.current = 0, Me("listening");
              return;
            }
            if (rr?.modelTurn?.parts)
              for (const St of rr.modelTurn.parts) {
                const mo = St?.inlineData?.data;
                if (!mo) continue;
                const ta = ik(mo), ts = Math.floor(ta.byteLength / 2);
                if (ts <= 0) continue;
                const rs = new DataView(ta.buffer, ta.byteOffset, ts * 2), gn = Ut.current?.createBuffer(
                  1,
                  ts,
                  24e3
                );
                if (!gn) continue;
                const Ai = gn.getChannelData(0);
                for (let Ei = 0; Ei < ts; Ei += 1)
                  Ai[Ei] = rs.getInt16(Ei * 2, !0) / 32768;
                const vn = Ut.current;
                if (!vn) continue;
                const yn = vn.createBufferSource();
                yn.buffer = gn, yn.connect(vn.destination), Kr.current.add(yn);
                const zl = vn.currentTime, ns = Math.max(zl + 0.02, Br.current);
                yn.start(ns), Br.current = ns + gn.duration, Me("speaking"), yn.onended = () => {
                  Kr.current.delete(yn);
                  try {
                    yn.disconnect();
                  } catch {
                  }
                };
              }
            rr?.inputTranscription && Me("thinking"), rr?.turnComplete && (er.current = !0, Me("listening")), Ke.setupComplete && Me("listening"), Ke.error && (at(
              Ke.error.message || "Gemini Live returned an error."
            ), Me("idle"));
          }).catch((ot) => {
            const Ke = rt.data instanceof Blob ? "blob" : rt.data instanceof ArrayBuffer ? "arraybuffer" : typeof rt.data;
            console.warn("CampusMate voice: dropped malformed/unhandled frame", {
              frameType: Ke,
              error: ot instanceof Error ? ot.message : String(ot)
            });
          });
        }, De.onerror = (rt) => {
          G || (console.error("CampusMate Gemini Live WebSocket error:", rt), at("Gemini Live WebSocket error. Open Chrome DevTools â†’ Console for the exact error."), Me("idle"));
        }, De.onclose = (rt) => {
          G || (console.warn("CampusMate Gemini Live WebSocket closed:", rt.code, rt.reason), rt.code !== 1e3 && (at(
            rt.reason || `Gemini Live connection closed (${rt.code}).`
          ), Me("idle")));
        };
        const Ve = new AudioContext();
        Bn.current = Ve, await Ve.resume();
        const Qr = Ve.createMediaStreamSource(Xe), tr = Ve.createScriptProcessor(4096, 1, 1), mn = Ve.createGain();
        mn.gain.value = 0, tr.onaudioprocess = (rt) => {
          const ot = hr.current;
          if (!dn.current || !er.current || !ot || ot.readyState !== WebSocket.OPEN) return;
          const Ke = rt.inputBuffer.getChannelData(0), rr = nk(Ke, Ve.sampleRate);
          ot.send(JSON.stringify({
            realtimeInput: {
              audio: {
                data: rr,
                mimeType: "audio/pcm;rate=16000"
              }
            }
          }));
        }, Qr.connect(tr), tr.connect(mn), mn.connect(Ve.destination), On.current = tr;
      } catch (Xe) {
        if (G) return;
        console.error("CampusMate Gemini Live voice error:", Xe), at(
          Xe instanceof Error ? Xe.message : "Voice Mode could not start."
        ), Me("idle");
      }
    })(), () => {
      G = !0;
    };
  }, [d, Re, p, e, n]);
  const Tr = (G) => {
    const ge = G.trim();
    !ge && !q || vt || (D(""), Ae(!0), y("submitted_prompt", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      text: ge,
      file_name: q?.name ?? null,
      file_data: q?.data ?? null,
      file_type: q?.type ?? null,
      file_size: q?.size ?? null
    }), H(null), g("uploaded_file", null));
  }, et = Wb(Tr), fn = et.phase !== "idle", pn = V.useMemo(() => {
    const G = [];
    return t.forEach((ge, Xe) => {
      (t[Xe]?.kind === "quiz_internal" || Y3(t, et.requests, Xe)) && G.push(Xe);
    }), G;
  }, [t, et.requests]), qn = vt || fn, {
    visibleConversations: lo,
    openConversation: uo,
    startNewConversation: co,
    deleteConversation: Ks,
    clearAllConversations: Xs
  } = Zb({
    conversations: o,
    activeConversationId: l,
    search: Z,
    now: ki,
    locked: qn,
    quizActive: fn,
    // Streamlit types `setTriggerValue` against the entire state shape, which
    // is wider than the keys this hook writes, so a direct assignment fails
    // parameter-variance checking. Narrowed once here; the hook only ever
    // writes the names declared in `ConversationTriggerName`.
    setTriggerValue: y
  });
  V.useEffect(() => {
    zr.current?.scrollIntoView({ behavior: "smooth" });
  }, [t.length]), V.useEffect(() => {
    if (!vt) return;
    const G = window.setInterval(
      () => Si(Date.now()),
      3e4
    );
    return () => window.clearInterval(G);
  }, [vt]);
  const Qs = V.useRef(null);
  V.useEffect(() => {
    if (vt) return;
    const G = t[t.length - 1];
    !G || G.role !== "assistant" || !G.content.trim() || Qs.current !== G.content && (Qs.current = G.content, y("persist_signal", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      quizInternalIndices: pn
    }));
  }, [vt, t, pn, y]);
  const Hn = V.useRef("");
  V.useEffect(() => {
    const G = et.requests.map((ge) => ge.baseline).join(",");
    !G || G === Hn.current || (Hn.current = G, y("quiz_context", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      baselines: et.requests.map((ge) => ge.baseline)
    }));
  }, [et.requests, y]), V.useEffect(() => {
    Pe && P && !P.startsWith(`${Pe}: `) && D(`${Pe}: ${P}`);
  }, [Pe]);
  const Ci = (G) => {
    const ge = G.target.files?.[0];
    if (!ge) return;
    const Xe = 5 * 1024 * 1024;
    if (ge.size > Xe) {
      window.alert("Please choose a file smaller than 5 MB."), G.target.value = "";
      return;
    }
    const $e = ge.name.toLowerCase(), De = ge.type === "application/pdf" || $e.endsWith(".pdf"), Rt = ge.type === "text/plain" || $e.endsWith(".txt"), Ve = ge.type === "image/jpeg" || $e.endsWith(".jpg") || $e.endsWith(".jpeg"), Qr = ge.type === "image/png" || $e.endsWith(".png"), tr = ge.type === "image/webp" || $e.endsWith(".webp");
    if (!De && !Rt && !(Ve || Qr || tr)) {
      window.alert("Please choose a PDF, TXT, JPG, PNG, or WEBP file."), G.target.value = "";
      return;
    }
    const rt = new FileReader();
    rt.onload = () => {
      const ot = rt.result;
      if (typeof ot != "string") return;
      const Ke = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: ge.name,
        data: ot,
        type: ge.type || (De ? "application/pdf" : Rt ? "text/plain" : Ve ? "image/jpeg" : Qr ? "image/png" : "image/webp")
      };
      H({
        name: Ke.name,
        data: Ke.data,
        type: Ke.type,
        size: ge.size
      }), g("uploaded_file", Ke), y("file_uploaded", Ke);
    }, rt.readAsDataURL(ge), G.target.value = "", window.setTimeout(() => {
      Or.current?.focus();
    }, 0);
  }, zi = (G) => {
    G.preventDefault(), Tr(P);
  }, bl = () => {
    D(""), ee(""), Te(null), H(null), et.clearRequests();
    const G = Us.current;
    if (G) {
      Ks(G);
      return;
    }
    y(
      "clear_requested",
      `${Date.now()}-${Math.random().toString(36).slice(2)}`
    );
  }, Ti = () => {
    D(""), ee(""), Te(null), H(null), et.clearRequests(), Xs();
  }, Mi = () => {
    y("sign_out_requested", `${Date.now()}`);
  }, es = async (G, ge) => {
    try {
      await navigator.clipboard.writeText(G), oe(ge), window.setTimeout(() => oe(null), 1400);
    } catch {
      oe(null);
    }
  }, Zs = () => {
    window.speechSynthesis.cancel(), window.speechSynthesis.resume(), W(null);
  }, kl = (G, ge) => {
    if (!("speechSynthesis" in window)) {
      window.alert("Read Aloud is not supported in this browser.");
      return;
    }
    if (I === ge) {
      Zs();
      return;
    }
    window.speechSynthesis.cancel(), window.speechSynthesis.resume();
    const Xe = G.replace(/```[\s\S]*?```/g, " Code block omitted. ").replace(/`([^`]+)`/g, "$1").replace(/\$\$[\s\S]*?\$\$/g, " mathematical expression ").replace(/\\\[[\s\S]*?\\\]/g, " mathematical expression ").replace(/\\\([\s\S]*?\\\)/g, " mathematical expression ").replace(/\$[^$]+\$/g, " mathematical expression ").replace(/\*\*(.*?)\*\*/g, "$1").replace(/\*(.*?)\*/g, "$1").replace(/^#{1,6}\s+/gm, "").replace(/^\s*[-*]\s+/gm, "").replace(/^\s*\d+\.\s+/gm, "").replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u20E3]/gu, " ").replace(/([A-Za-z])\1{2,}/g, "$1").replace(/([!?.,])\1+/g, "$1").replace(/\s+/g, " ").trim();
    if (!Xe) return;
    const $e = new SpeechSynthesisUtterance(Xe), De = window.speechSynthesis.getVoices(), Rt = De.find((Ve) => /Aria.*Natural/i.test(Ve.name)) || De.find((Ve) => /Jenny.*Natural/i.test(Ve.name)) || De.find((Ve) => /Ava.*Natural/i.test(Ve.name)) || De.find((Ve) => /Microsoft.*Aria/i.test(Ve.name)) || De.find((Ve) => /Microsoft.*Jenny/i.test(Ve.name)) || De.find((Ve) => /Microsoft.*Ava/i.test(Ve.name)) || De.find((Ve) => /Google US English/i.test(Ve.name)) || De.find((Ve) => /^en[-_]US/i.test(Ve.lang)) || De.find((Ve) => /^en[-_]/i.test(Ve.lang));
    Rt && ($e.voice = Rt), $e.rate = 0.9, $e.pitch = 1.08, $e.volume = 0.85, $e.onstart = () => {
      W(ge);
    }, $e.onend = () => {
      W(null);
    }, $e.onerror = () => {
      W(null);
    }, W(ge), window.speechSynthesis.speak($e);
  }, Sl = (G) => {
    const ge = [...t.slice(0, G)].reverse().find((Xe) => Xe.role === "user");
    ge && Tr(ge.content);
  }, Js = V.useMemo(
    () => Gb(
      t.filter(
        (G) => G.kind !== "quiz_internal"
      ),
      et.requests
    ),
    [t, et.requests]
  );
  V.useEffect(() => {
    et.sync(t);
  }, [t, et.sync]);
  const Fr = () => {
    qe(!1), te(null), et.reset();
  }, ho = () => {
    et.topic && Ye(et.topic), et.goBack();
  }, fo = () => {
    const G = He.trim();
    if (!G || !Se || vt) return;
    const ge = Se, Xe = {
      Learn: `Teach me ${G} step-by-step in simple terms. Explain the concepts clearly and give examples.`,
      Practice: `Help me practice ${G}. Give me questions one at a time and wait for my answer before continuing.`,
      Quiz: E4(G),
      Revise: `Help me revise ${G}. Give me concise revision notes with key points, important terms, and exam-focused information.`
    };
    if (ge === "Quiz") {
      et.startQuiz(G, t.length);
      return;
    }
    qe(!1), Ye(""), te(null), Tr(Xe[ge]);
  }, Cl = () => {
    const G = et.topic || He.trim();
    et.reset(), qe(!1), te(null), Tr(E4(G));
  }, po = (G) => {
    Te(G), D(`${G}: `);
  }, ea = () => {
    const G = z === "dark" ? "light" : "dark";
    A(G), g("theme", G);
  };
  return V.useEffect(() => () => {
    window.speechSynthesis.cancel();
  }, []), /* @__PURE__ */ x.jsxs("div", { className: ur("campusmate-shell", z), children: [
    /* @__PURE__ */ x.jsx("style", { children: `
        /* CampusMate polish pass: restrained, product-like, not over-designed. */
        .campusmate-shell {
          --cm-accent: #8b5cf6;
          --cm-accent-soft: rgba(139, 92, 246, .12);
          --cm-drawer: rgba(13, 13, 18, .985);
          --cm-drawer-border: rgba(255,255,255,.09);
        }

        .campusmate-shell .sidebar-backdrop {
          position: fixed;
          inset: 0;
          z-index: 49;
          border: 0;
          padding: 0;
          background: rgba(0,0,0,.42);
          backdrop-filter: blur(3px);
          cursor: pointer;
        }

        .campusmate-shell .sidebar {
          position: fixed !important;
          inset: 0 auto 0 0;
          z-index: 50;
          width: min(330px, 88vw) !important;
          min-width: 0 !important;
          transform: translateX(0);
          background: var(--cm-drawer) !important;
          border-right: 1px solid var(--cm-drawer-border);
          box-shadow: 18px 0 55px rgba(0,0,0,.24);
          transition: transform .24s ease, box-shadow .24s ease;
          overflow: hidden;
        }

        .campusmate-shell .sidebar.sidebar-collapsed {
          width: min(330px, 88vw) !important;
          transform: translateX(-105%);
          min-width: 0 !important;
          border-right-color: transparent;
          box-shadow: none;
          overflow: hidden;
        }

        .campusmate-shell .main-panel {
          width: 100% !important;
          margin-left: 0 !important;
          min-width: 0;
        }

        .campusmate-shell .mobile-menu {
          display: inline-flex !important;
        }

        .campusmate-shell .topbar {
          padding-left: clamp(16px, 3vw, 30px);
          padding-right: clamp(16px, 3vw, 30px);
          border-bottom: 1px solid rgba(255,255,255,.055);
        }

        .campusmate-shell .topbar-left > span:first-of-type {
          font-weight: 650;
          letter-spacing: -.01em;
        }

        .campusmate-shell .icon-button,
        .campusmate-shell .attach-button {
          transition: background .18s ease, border-color .18s ease, transform .18s ease;
        }

        .campusmate-shell .icon-button:hover,
        .campusmate-shell .attach-button:hover {
          transform: translateY(-1px);
        }

        .campusmate-shell .sidebar-top {
          padding: 22px 18px 16px;
        }

        .campusmate-shell .new-chat {
          margin-left: 18px;
          margin-right: 18px;
          width: calc(100% - 36px);
          box-shadow: 0 8px 24px rgba(139,92,246,.12);
        }

        .campusmate-shell .search-box {
          margin-left: 18px;
          margin-right: 18px;
        }

        .campusmate-shell .side-section {
          padding-left: 18px;
          padding-right: 18px;
        }

        .campusmate-shell .section-label {
          letter-spacing: .12em;
          font-size: 10px;
          opacity: .55;
        }

        .campusmate-shell .side-link {
          border-radius: 10px;
          transition: background .18s ease, color .18s ease, transform .18s ease;
        }

        .campusmate-shell .side-link:hover {
          transform: translateX(2px);
          background: rgba(255,255,255,.045);
        }

        .campusmate-shell .side-link.active {
          background: var(--cm-accent-soft);
        }

        .campusmate-shell .message-row {
          max-width: 920px;
          margin-left: auto;
          margin-right: auto;
        }

        .campusmate-shell .message-actions {
          opacity: .72;
          transition: opacity .18s ease;
        }

        .campusmate-shell .message-row:hover .message-actions {
          opacity: 1;
        }

        .campusmate-shell .message-actions button {
          border-radius: 7px;
          transition: background .16s ease, color .16s ease;
        }

        .campusmate-shell .message-actions button:hover {
          background: rgba(139,92,246,.10);
          color: var(--cm-accent);
        }

        .campusmate-shell .welcome {
          max-width: 820px;
        }

        .campusmate-shell .example-card {
          transition: transform .18s ease, border-color .18s ease, background .18s ease;
        }

        .campusmate-shell .example-card:hover {
          transform: translateY(-2px);
          border-color: rgba(139,92,246,.28);
          background: rgba(139,92,246,.055);
        }

        .campusmate-shell .composer {
          border-color: rgba(255,255,255,.10);
          box-shadow: 0 12px 40px rgba(0,0,0,.16);
        }

        @media (max-width: 700px) {
          .campusmate-shell .sidebar {
            width: min(310px, 86vw) !important;
          }

          .campusmate-shell .model-pill {
            display: none;
          }

          .campusmate-shell .profile-pill {
            padding: 0;
            border: 0;
            background: transparent;
          }

          .campusmate-shell .profile-pill {
            font-size: 0;
          }

          .campusmate-shell .profile-pill .mini-avatar {
            font-size: 13px;
          }

          .campusmate-shell .message-row {
            max-width: none;
          }

          .campusmate-shell .message-actions {
            opacity: 1;
            flex-wrap: wrap;
          }

          .campusmate-shell .message-actions button {
            min-height: 30px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .campusmate-shell *,
          .campusmate-shell *::before,
          .campusmate-shell *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }
      ` }),
    /* @__PURE__ */ x.jsx(ci, { children: w && /* @__PURE__ */ x.jsx(
      vr.button,
      {
        type: "button",
        className: "sidebar-backdrop",
        "aria-label": "Close sidebar",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: () => S(!1)
      }
    ) }),
    /* @__PURE__ */ x.jsxs(
      "aside",
      {
        className: ur(
          "sidebar",
          !w && "sidebar-collapsed"
        ),
        children: [
          /* @__PURE__ */ x.jsxs("div", { className: "sidebar-top", children: [
            /* @__PURE__ */ x.jsx("div", { className: "brand-mark", children: /* @__PURE__ */ x.jsx(Es, { size: 18 }) }),
            w && /* @__PURE__ */ x.jsxs("div", { className: "brand-copy", children: [
              /* @__PURE__ */ x.jsx("strong", { children: "CampusMate" }),
              /* @__PURE__ */ x.jsx("span", { children: "AI study companion" })
            ] }),
            /* @__PURE__ */ x.jsx(
              "button",
              {
                className: "icon-button sidebar-toggle",
                onClick: () => S(!w),
                "aria-label": "Toggle sidebar",
                children: w ? /* @__PURE__ */ x.jsx(X9, { size: 17 }) : /* @__PURE__ */ x.jsx(Rm, { size: 17 })
              }
            )
          ] }),
          /* @__PURE__ */ x.jsxs(
            "button",
            {
              className: ur(
                "new-chat",
                !w && "icon-only"
              ),
              onClick: co,
              disabled: qn,
              children: [
                /* @__PURE__ */ x.jsx(ox, { size: 17 }),
                w && /* @__PURE__ */ x.jsx("span", { children: "New chat" })
              ]
            }
          ),
          w && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
            /* @__PURE__ */ x.jsxs("div", { className: "search-box", children: [
              /* @__PURE__ */ x.jsx(lx, { size: 15 }),
              /* @__PURE__ */ x.jsx(
                "input",
                {
                  value: Z,
                  onChange: (G) => ee(G.target.value),
                  placeholder: "Search conversations",
                  "aria-label": "Search conversations by title"
                }
              ),
              /* @__PURE__ */ x.jsx("span", { children: "Ctrl+K" })
            ] }),
            /* @__PURE__ */ x.jsxs("div", { className: "side-section", children: [
              /* @__PURE__ */ x.jsx("div", { className: "section-label", children: "Quick modes" }),
              /* @__PURE__ */ x.jsxs(
                "button",
                {
                  className: ur(
                    "side-link",
                    "study-mode-link",
                    Ne && "active"
                  ),
                  onClick: () => qe(!0),
                  children: [
                    /* @__PURE__ */ x.jsx(Es, { size: 16 }),
                    /* @__PURE__ */ x.jsx("span", { children: "Study Mode" })
                  ]
                }
              ),
              [
                [b0, "AI / ML"],
                [Pm, "Exam mode"],
                [Fm, "Viva mode"],
                [J9, "Projects"]
              ].map(([G, ge]) => /* @__PURE__ */ x.jsxs(
                "button",
                {
                  className: ur(
                    "side-link",
                    Pe === ge && "active"
                  ),
                  onClick: () => po(ge),
                  children: [
                    /* @__PURE__ */ x.jsx(G, { size: 16 }),
                    /* @__PURE__ */ x.jsx("span", { children: ge })
                  ]
                },
                ge
              ))
            ] }),
            /* @__PURE__ */ x.jsxs("div", { className: "side-section history-section", children: [
              /* @__PURE__ */ x.jsx("div", { className: "section-label", children: "Conversations" }),
              /* @__PURE__ */ x.jsx(
                Qb,
                {
                  conversations: lo,
                  activeConversationId: l,
                  search: Z,
                  now: ki,
                  locked: qn,
                  onOpen: uo,
                  onDelete: Ks
                }
              )
            ] }),
            /* @__PURE__ */ x.jsxs("div", { className: "sidebar-bottom", children: [
              /* @__PURE__ */ x.jsxs(
                "button",
                {
                  className: "profile-card profile-button",
                  onClick: () => le(!0),
                  children: [
                    /* @__PURE__ */ x.jsx("div", { className: "avatar", children: /* @__PURE__ */ x.jsx(Mc, { size: 18 }) }),
                    /* @__PURE__ */ x.jsxs("div", { className: "profile-copy", children: [
                      /* @__PURE__ */ x.jsx("strong", { children: e }),
                      /* @__PURE__ */ x.jsx("span", { children: n })
                    ] })
                  ]
                }
              ),
              wi ? /* @__PURE__ */ x.jsxs("div", { className: "clear-confirm", children: [
                /* @__PURE__ */ x.jsx("p", { children: "Delete this conversation? This cannot be undone." }),
                /* @__PURE__ */ x.jsxs("div", { className: "clear-confirm-actions", children: [
                  /* @__PURE__ */ x.jsx(
                    "button",
                    {
                      className: "clear-confirm-cancel",
                      onClick: () => Xr(!1),
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ x.jsx(
                    "button",
                    {
                      className: "clear-confirm-accept",
                      onClick: () => {
                        Xr(!1), bl();
                      },
                      children: "Delete"
                    }
                  )
                ] })
              ] }) : /* @__PURE__ */ x.jsxs(
                "button",
                {
                  className: "side-link",
                  onClick: () => Xr(!0),
                  disabled: qn,
                  children: [
                    /* @__PURE__ */ x.jsx(vd, { size: 16 }),
                    /* @__PURE__ */ x.jsx("span", { children: "Clear chat" })
                  ]
                }
              ),
              bi ? /* @__PURE__ */ x.jsxs("div", { className: "clear-confirm", children: [
                /* @__PURE__ */ x.jsx("p", { children: "Delete all conversations? Long-term memories are kept. This cannot be undone." }),
                /* @__PURE__ */ x.jsxs("div", { className: "clear-confirm-actions", children: [
                  /* @__PURE__ */ x.jsx(
                    "button",
                    {
                      className: "clear-confirm-cancel",
                      onClick: () => hn(!1),
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ x.jsx(
                    "button",
                    {
                      className: "clear-confirm-accept",
                      onClick: () => {
                        hn(!1), Ti();
                      },
                      children: "Delete all"
                    }
                  )
                ] })
              ] }) : /* @__PURE__ */ x.jsxs(
                "button",
                {
                  className: "side-link",
                  onClick: () => hn(!0),
                  disabled: qn || o.length === 0,
                  children: [
                    /* @__PURE__ */ x.jsx(vd, { size: 16 }),
                    /* @__PURE__ */ x.jsx("span", { children: "Delete all chats" })
                  ]
                }
              ),
              /* @__PURE__ */ x.jsxs(
                "button",
                {
                  className: "side-link",
                  onClick: () => O(!0),
                  children: [
                    /* @__PURE__ */ x.jsx(Bm, { size: 16 }),
                    /* @__PURE__ */ x.jsx("span", { children: "Settings" })
                  ]
                }
              ),
              /* @__PURE__ */ x.jsxs(
                "button",
                {
                  className: "side-link sign-out-link",
                  onClick: Mi,
                  "aria-label": "Sign out",
                  title: "Sign out",
                  children: [
                    /* @__PURE__ */ x.jsx(Lm, { size: 16 }),
                    /* @__PURE__ */ x.jsx("span", { children: "Sign out" })
                  ]
                }
              )
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ x.jsx(ci, { children: Ne && et.phase === "idle" && /* @__PURE__ */ x.jsx(
      vr.div,
      {
        className: "settings-overlay",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: Fr,
        children: /* @__PURE__ */ x.jsxs(
          vr.div,
          {
            className: "settings-panel study-mode-panel",
            initial: { opacity: 0, x: 30, scale: 0.98 },
            animate: { opacity: 1, x: 0, scale: 1 },
            exit: { opacity: 0, x: 30, scale: 0.98 },
            transition: { duration: 0.2 },
            onClick: (G) => G.stopPropagation(),
            children: [
              /* @__PURE__ */ x.jsxs("div", { className: "settings-header", children: [
                /* @__PURE__ */ x.jsxs("div", { children: [
                  /* @__PURE__ */ x.jsxs("div", { className: "settings-title-row", children: [
                    /* @__PURE__ */ x.jsx(Es, { size: 20 }),
                    /* @__PURE__ */ x.jsx("h2", { children: "Study Mode" })
                  ] }),
                  /* @__PURE__ */ x.jsx("p", { children: "Choose a topic and how you want to study it." })
                ] }),
                /* @__PURE__ */ x.jsx(
                  "button",
                  {
                    className: "icon-button",
                    onClick: Fr,
                    "aria-label": "Close Study Mode",
                    children: /* @__PURE__ */ x.jsx(js, { size: 18 })
                  }
                )
              ] }),
              /* @__PURE__ */ x.jsx("div", { className: "study-mode-content", children: /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
                /* @__PURE__ */ x.jsxs("div", { className: "study-mode-field", children: [
                  /* @__PURE__ */ x.jsx("label", { htmlFor: "study-topic", children: "What do you want to study?" }),
                  /* @__PURE__ */ x.jsx(
                    "input",
                    {
                      id: "study-topic",
                      className: "study-topic-input",
                      value: He,
                      onChange: (G) => Ye(G.target.value),
                      placeholder: "e.g. Decision Trees, OSI Model, Python...",
                      autoFocus: !0
                    }
                  )
                ] }),
                /* @__PURE__ */ x.jsxs("div", { className: "study-mode-field", children: [
                  /* @__PURE__ */ x.jsx("label", { children: "Choose your activity" }),
                  /* @__PURE__ */ x.jsx("div", { className: "study-activity-grid", children: [
                    [Pm, "Learn", "Understand the topic"],
                    [ax, "Practice", "Practice questions"],
                    [ul, "Quiz", "Test your knowledge"],
                    [v1, "Revise", "Quick revision"]
                  ].map(([G, ge, Xe]) => /* @__PURE__ */ x.jsxs(
                    "button",
                    {
                      type: "button",
                      className: ur(
                        "study-activity-card",
                        Se === ge && "active"
                      ),
                      onClick: () => te(ge),
                      children: [
                        /* @__PURE__ */ x.jsx("span", { className: "study-activity-icon", children: /* @__PURE__ */ x.jsx(G, { size: 20 }) }),
                        /* @__PURE__ */ x.jsx("strong", { children: ge }),
                        /* @__PURE__ */ x.jsx("span", { children: Xe })
                      ]
                    },
                    ge
                  )) })
                ] }),
                /* @__PURE__ */ x.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "study-start-button",
                    disabled: !He.trim() || !Se || vt,
                    onClick: fo,
                    children: [
                      /* @__PURE__ */ x.jsx(Es, { size: 17 }),
                      "Start Study Session"
                    ]
                  }
                )
              ] }) })
            ]
          }
        )
      }
    ) }),
    /* @__PURE__ */ x.jsx(ci, { children: Ne && et.phase !== "idle" && /* @__PURE__ */ x.jsx(
      Hb,
      {
        quiz: et,
        onRetry: () => et.retry(t.length),
        onFallback: Cl,
        onBack: ho,
        onExit: Fr
      }
    ) }),
    /* @__PURE__ */ x.jsx(ci, { children: L && /* @__PURE__ */ x.jsx(
      vr.div,
      {
        className: "settings-overlay",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: () => O(!1),
        children: /* @__PURE__ */ x.jsxs(
          vr.div,
          {
            className: "settings-panel",
            initial: {
              opacity: 0,
              x: 30,
              scale: 0.98
            },
            animate: {
              opacity: 1,
              x: 0,
              scale: 1
            },
            exit: {
              opacity: 0,
              x: 30,
              scale: 0.98
            },
            transition: { duration: 0.2 },
            onClick: (G) => G.stopPropagation(),
            children: [
              /* @__PURE__ */ x.jsxs("div", { className: "settings-header", children: [
                /* @__PURE__ */ x.jsxs("div", { children: [
                  /* @__PURE__ */ x.jsxs("div", { className: "settings-title-row", children: [
                    /* @__PURE__ */ x.jsx(Bm, { size: 20 }),
                    /* @__PURE__ */ x.jsx("h2", { children: "Settings" })
                  ] }),
                  /* @__PURE__ */ x.jsx("p", { children: "Customize your CampusMate experience." })
                ] }),
                /* @__PURE__ */ x.jsx(
                  "button",
                  {
                    className: "icon-button",
                    onClick: () => O(!1),
                    "aria-label": "Close settings",
                    children: /* @__PURE__ */ x.jsx(js, { size: 18 })
                  }
                )
              ] }),
              /* @__PURE__ */ x.jsxs("div", { className: "settings-section", children: [
                /* @__PURE__ */ x.jsx("div", { className: "settings-label", children: "Appearance" }),
                /* @__PURE__ */ x.jsxs(
                  "button",
                  {
                    className: "settings-option",
                    onClick: ea,
                    children: [
                      /* @__PURE__ */ x.jsxs("div", { className: "settings-option-info", children: [
                        /* @__PURE__ */ x.jsx("strong", { children: "Theme" }),
                        /* @__PURE__ */ x.jsx("span", { children: z === "dark" ? "Dark mode" : "Light mode" })
                      ] }),
                      /* @__PURE__ */ x.jsx("div", { className: "settings-option-icon", children: z === "dark" ? /* @__PURE__ */ x.jsx(Im, { size: 18 }) : /* @__PURE__ */ x.jsx(Om, { size: 18 }) })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ x.jsxs("div", { className: "settings-section", children: [
                /* @__PURE__ */ x.jsx("div", { className: "settings-label", children: "AI MODEL" }),
                /* @__PURE__ */ x.jsxs("div", { className: "settings-option", children: [
                  /* @__PURE__ */ x.jsxs("div", { className: "settings-option-info", children: [
                    /* @__PURE__ */ x.jsx("strong", { children: "Current model" }),
                    /* @__PURE__ */ x.jsx("span", { children: s })
                  ] }),
                  /* @__PURE__ */ x.jsx("div", { className: "settings-option-icon", children: /* @__PURE__ */ x.jsx(Nm, { size: 18 }) })
                ] })
              ] }),
              /* @__PURE__ */ x.jsxs("div", { className: "settings-section", children: [
                /* @__PURE__ */ x.jsx("div", { className: "settings-label", children: "PROFILE" }),
                /* @__PURE__ */ x.jsxs("div", { className: "settings-option", children: [
                  /* @__PURE__ */ x.jsxs("div", { className: "settings-option-info", children: [
                    /* @__PURE__ */ x.jsx("strong", { children: e }),
                    /* @__PURE__ */ x.jsx("span", { children: n })
                  ] }),
                  /* @__PURE__ */ x.jsx("div", { className: "settings-option-icon", children: /* @__PURE__ */ x.jsx(Mc, { size: 18 }) })
                ] })
              ] }),
              /* @__PURE__ */ x.jsxs("div", { className: "settings-section", children: [
                /* @__PURE__ */ x.jsx("div", { className: "settings-label", children: "ABOUT" }),
                /* @__PURE__ */ x.jsxs("div", { className: "settings-about", children: [
                  /* @__PURE__ */ x.jsx("div", { className: "settings-about-icon", children: /* @__PURE__ */ x.jsx(Es, { size: 20 }) }),
                  /* @__PURE__ */ x.jsxs("div", { children: [
                    /* @__PURE__ */ x.jsx("strong", { children: "CampusMate AI" }),
                    /* @__PURE__ */ x.jsx("span", { children: "Your personal college AI study companion." })
                  ] })
                ] })
              ] })
            ]
          }
        )
      }
    ) }),
    /* @__PURE__ */ x.jsx(ci, { children: se && /* @__PURE__ */ x.jsx(
      vr.div,
      {
        className: "settings-overlay",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: () => le(!1),
        children: /* @__PURE__ */ x.jsxs(
          vr.div,
          {
            className: "settings-panel profile-panel",
            initial: {
              opacity: 0,
              x: 30,
              scale: 0.98
            },
            animate: {
              opacity: 1,
              x: 0,
              scale: 1
            },
            exit: {
              opacity: 0,
              x: 30,
              scale: 0.98
            },
            transition: { duration: 0.2 },
            onClick: (G) => G.stopPropagation(),
            children: [
              /* @__PURE__ */ x.jsxs("div", { className: "settings-header", children: [
                /* @__PURE__ */ x.jsxs("div", { children: [
                  /* @__PURE__ */ x.jsxs("div", { className: "settings-title-row", children: [
                    /* @__PURE__ */ x.jsx(Mc, { size: 20 }),
                    /* @__PURE__ */ x.jsx("h2", { children: "Profile" })
                  ] }),
                  /* @__PURE__ */ x.jsx("p", { children: "Your CampusMate student profile." })
                ] }),
                /* @__PURE__ */ x.jsx(
                  "button",
                  {
                    className: "icon-button",
                    onClick: () => le(!1),
                    "aria-label": "Close profile",
                    children: /* @__PURE__ */ x.jsx(js, { size: 18 })
                  }
                )
              ] }),
              /* @__PURE__ */ x.jsxs("div", { className: "profile-details", children: [
                /* @__PURE__ */ x.jsxs("div", { className: "profile-hero", children: [
                  /* @__PURE__ */ x.jsx("div", { className: "profile-large-avatar", children: "S" }),
                  /* @__PURE__ */ x.jsxs("div", { children: [
                    /* @__PURE__ */ x.jsx("h3", { children: "Syed Sufiyaan" }),
                    /* @__PURE__ */ x.jsx("p", { children: "Computer Science Student Â· AI/ML Enthusiast" })
                  ] })
                ] }),
                /* @__PURE__ */ x.jsxs("div", { className: "profile-grid", children: [
                  /* @__PURE__ */ x.jsxs("div", { className: "profile-info-card", children: [
                    /* @__PURE__ */ x.jsx("span", { className: "profile-info-label", children: "College" }),
                    /* @__PURE__ */ x.jsx("strong", { children: "M.S. Ramaiah" })
                  ] }),
                  /* @__PURE__ */ x.jsxs("div", { className: "profile-info-card", children: [
                    /* @__PURE__ */ x.jsx("span", { className: "profile-info-label", children: "Course" }),
                    /* @__PURE__ */ x.jsx("strong", { children: "Diploma in Computer Science" })
                  ] }),
                  /* @__PURE__ */ x.jsxs("div", { className: "profile-info-card", children: [
                    /* @__PURE__ */ x.jsx("span", { className: "profile-info-label", children: "Year" }),
                    /* @__PURE__ */ x.jsx("strong", { children: "3rd Year" })
                  ] }),
                  /* @__PURE__ */ x.jsxs("div", { className: "profile-info-card", children: [
                    /* @__PURE__ */ x.jsx("span", { className: "profile-info-label", children: "Graduation" }),
                    /* @__PURE__ */ x.jsx("strong", { children: "2027" })
                  ] }),
                  /* @__PURE__ */ x.jsxs("div", { className: "profile-info-card", children: [
                    /* @__PURE__ */ x.jsx("span", { className: "profile-info-label", children: "CGPA" }),
                    /* @__PURE__ */ x.jsx("strong", { children: "8.43" })
                  ] }),
                  /* @__PURE__ */ x.jsxs("div", { className: "profile-info-card", children: [
                    /* @__PURE__ */ x.jsx("span", { className: "profile-info-label", children: "Career Goal" }),
                    /* @__PURE__ */ x.jsx("strong", { children: "AI/ML Engineer" })
                  ] })
                ] }),
                /* @__PURE__ */ x.jsxs("div", { className: "profile-section", children: [
                  /* @__PURE__ */ x.jsx("span", { className: "profile-section-title", children: "Skills" }),
                  /* @__PURE__ */ x.jsxs("div", { className: "profile-tags", children: [
                    /* @__PURE__ */ x.jsx("span", { children: "Python" }),
                    /* @__PURE__ */ x.jsx("span", { children: "HTML" }),
                    /* @__PURE__ */ x.jsx("span", { children: "MySQL" }),
                    /* @__PURE__ */ x.jsx("span", { children: "Jupyter Notebook" }),
                    /* @__PURE__ */ x.jsx("span", { children: "Google Colab" })
                  ] })
                ] }),
                /* @__PURE__ */ x.jsxs("div", { className: "profile-section", children: [
                  /* @__PURE__ */ x.jsx("span", { className: "profile-section-title", children: "Projects" }),
                  /* @__PURE__ */ x.jsxs("div", { className: "profile-project", children: [
                    /* @__PURE__ */ x.jsx("strong", { children: "CampusMate AI" }),
                    /* @__PURE__ */ x.jsx("span", { children: "College assistant & study buddy" })
                  ] }),
                  /* @__PURE__ */ x.jsxs("div", { className: "profile-project", children: [
                    /* @__PURE__ */ x.jsx("strong", { children: "Lyrics Sync" }),
                    /* @__PURE__ */ x.jsx("span", { children: "Python-based synchronized lyrics project" })
                  ] })
                ] }),
                /* @__PURE__ */ x.jsxs("div", { className: "profile-links", children: [
                  /* @__PURE__ */ x.jsx(
                    "a",
                    {
                      href: "https://github.com/syed-sufiyaan1207",
                      target: "_blank",
                      rel: "noreferrer",
                      className: "profile-link",
                      children: "GitHub â†—"
                    }
                  ),
                  /* @__PURE__ */ x.jsx(
                    "a",
                    {
                      href: "https://linkedin.com/in/syed-sufiyaan-609ab6436",
                      target: "_blank",
                      rel: "noreferrer",
                      className: "profile-link",
                      children: "LinkedIn â†—"
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      }
    ) }),
    /* @__PURE__ */ x.jsx(ci, { children: Re && /* @__PURE__ */ x.jsx(
      vr.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        style: {
          position: "fixed",
          inset: 0,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(7, 7, 10, 0.92)",
          backdropFilter: "blur(18px)"
        },
        children: /* @__PURE__ */ x.jsxs(
          "div",
          {
            style: {
              width: "min(92vw, 430px)",
              textAlign: "center",
              color: "white",
              padding: "32px 24px"
            },
            children: [
              /* @__PURE__ */ x.jsx(
                "div",
                {
                  style: {
                    width: 150,
                    height: 150,
                    margin: "0 auto 28px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle at 35% 30%, #c4b5fd, #7c3aed 45%, #312e81 75%, #111827)",
                    boxShadow: je === "speaking" ? "0 0 70px rgba(139,92,246,.65)" : "0 0 40px rgba(139,92,246,.35)",
                    transform: je === "listening" ? "scale(1.04)" : "scale(1)",
                    transition: "transform .25s ease, box-shadow .25s ease"
                  }
                }
              ),
              /* @__PURE__ */ x.jsx("div", { style: { fontSize: 25, fontWeight: 700, marginBottom: 8 }, children: "CampusMate Voice" }),
              /* @__PURE__ */ x.jsxs("div", { style: { opacity: 0.72, fontSize: 15, minHeight: 22 }, children: [
                je === "connecting" && "Connectingâ€¦",
                je === "listening" && "Listeningâ€¦",
                je === "thinking" && "Thinkingâ€¦",
                je === "speaking" && "Speakingâ€¦",
                je === "idle" && (Fe ? "Voice session stopped" : "Ready")
              ] }),
              Fe && /* @__PURE__ */ x.jsx("div", { style: { marginTop: 16, color: "#fca5a5", fontSize: 13, lineHeight: 1.5 }, children: Fe }),
              /* @__PURE__ */ x.jsx(
                "button",
                {
                  type: "button",
                  onClick: Gs,
                  style: {
                    marginTop: 30,
                    width: 62,
                    height: 62,
                    borderRadius: "50%",
                    border: "none",
                    background: "#ef4444",
                    color: "white",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 10px 30px rgba(239,68,68,.35)"
                  },
                  "aria-label": "Stop Voice Mode",
                  children: /* @__PURE__ */ x.jsx(js, { size: 25 })
                }
              )
            ]
          }
        )
      }
    ) }),
    /* @__PURE__ */ x.jsxs("main", { className: "main-panel", children: [
      /* @__PURE__ */ x.jsxs("header", { className: "topbar", children: [
        /* @__PURE__ */ x.jsxs("div", { className: "topbar-left", children: [
          /* @__PURE__ */ x.jsx(
            "button",
            {
              className: "icon-button mobile-menu",
              onClick: () => S(!w),
              "aria-label": "Open menu",
              children: /* @__PURE__ */ x.jsx(rx, { size: 18 })
            }
          ),
          /* @__PURE__ */ x.jsx("div", { className: "status-dot" }),
          /* @__PURE__ */ x.jsx("span", { children: "CampusMate AI" }),
          /* @__PURE__ */ x.jsx("span", { className: "model-pill", children: s })
        ] }),
        /* @__PURE__ */ x.jsxs("div", { className: "topbar-actions", children: [
          /* @__PURE__ */ x.jsx(
            "button",
            {
              className: "icon-button",
              onClick: ea,
              "aria-label": "Toggle theme",
              children: z === "dark" ? /* @__PURE__ */ x.jsx(Om, { size: 17 }) : /* @__PURE__ */ x.jsx(Im, { size: 17 })
            }
          ),
          /* @__PURE__ */ x.jsxs(
            "button",
            {
              className: "profile-pill",
              onClick: () => le(!0),
              children: [
                /* @__PURE__ */ x.jsx("span", { className: "mini-avatar", children: "S" }),
                e
              ]
            }
          ),
          /* @__PURE__ */ x.jsx(
            "button",
            {
              className: "icon-button",
              onClick: Mi,
              "aria-label": "Sign out",
              title: "Sign out",
              children: /* @__PURE__ */ x.jsx(Lm, { size: 17 })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ x.jsx(
        "section",
        {
          className: "chat-area",
          "aria-live": "polite",
          children: Js.length === 0 ? /* @__PURE__ */ x.jsxs(
            vr.div,
            {
              className: "welcome",
              initial: {
                opacity: 0,
                y: 14
              },
              animate: {
                opacity: 1,
                y: 0
              },
              transition: {
                duration: 0.45
              },
              children: [
                /* @__PURE__ */ x.jsx("div", { className: "hero-orb", children: /* @__PURE__ */ x.jsx(Nm, { size: 30 }) }),
                /* @__PURE__ */ x.jsxs("div", { className: "eyebrow", children: [
                  /* @__PURE__ */ x.jsx(b0, { size: 13 }),
                  "COLLEGE Ã— AI"
                ] }),
                /* @__PURE__ */ x.jsxs("h1", { children: [
                  "What are we building",
                  /* @__PURE__ */ x.jsx("br", {}),
                  /* @__PURE__ */ x.jsx("em", { children: "today, Sufi?" })
                ] }),
                /* @__PURE__ */ x.jsx("p", { children: "Your study buddy for code, exams, projects, AI/ML and everything CS." }),
                /* @__PURE__ */ x.jsx("div", { className: "example-grid", children: Jb.map((G) => /* @__PURE__ */ x.jsxs(
                  "button",
                  {
                    className: "example-card",
                    onClick: () => Tr(G.prompt),
                    disabled: vt,
                    children: [
                      /* @__PURE__ */ x.jsx("span", { className: "example-label", children: G.label }),
                      /* @__PURE__ */ x.jsx("span", { children: G.prompt }),
                      /* @__PURE__ */ x.jsx(Rm, { size: 15 })
                    ]
                  },
                  G.label
                )) })
              ]
            }
          ) : /* @__PURE__ */ x.jsxs("div", { className: "messages-wrap", children: [
            /* @__PURE__ */ x.jsx(ci, { initial: !1, children: Js.map((G, ge) => /* @__PURE__ */ x.jsxs(
              vr.div,
              {
                className: ur(
                  "message-row",
                  G.role
                ),
                initial: {
                  opacity: 0,
                  y: 8
                },
                animate: {
                  opacity: 1,
                  y: 0
                },
                transition: {
                  duration: 0.22
                },
                children: [
                  /* @__PURE__ */ x.jsx(
                    "div",
                    {
                      className: ur(
                        "message-avatar",
                        G.role === "assistant" ? "ai" : "user"
                      ),
                      children: G.role === "assistant" ? /* @__PURE__ */ x.jsx(b0, { size: 15 }) : "S"
                    }
                  ),
                  /* @__PURE__ */ x.jsxs("div", { className: "message-content", children: [
                    /* @__PURE__ */ x.jsx("div", { className: "message-meta", children: G.role === "assistant" ? "CampusMate" : e }),
                    /* @__PURE__ */ x.jsx("div", { className: "message-text", children: rk(G.content) }),
                    G.role === "assistant" && /* @__PURE__ */ x.jsxs("div", { className: "message-actions", children: [
                      /* @__PURE__ */ x.jsxs(
                        "button",
                        {
                          onClick: () => es(
                            G.content,
                            ge
                          ),
                          children: [
                            /* @__PURE__ */ x.jsx(ex, { size: 13 }),
                            me === ge ? "Copied" : "Copy"
                          ]
                        }
                      ),
                      /* @__PURE__ */ x.jsxs(
                        "button",
                        {
                          onClick: () => kl(G.content, ge),
                          "aria-label": I === ge ? "Stop reading aloud" : "Read response aloud",
                          title: I === ge ? "Stop reading aloud" : "Read aloud",
                          children: [
                            I === ge ? /* @__PURE__ */ x.jsx(fx, { size: 13 }) : /* @__PURE__ */ x.jsx(hx, { size: 13 }),
                            I === ge ? "Stop" : "Read aloud"
                          ]
                        }
                      ),
                      /* @__PURE__ */ x.jsxs(
                        "button",
                        {
                          onClick: () => Sl(ge),
                          disabled: vt,
                          children: [
                            /* @__PURE__ */ x.jsx(Fm, { size: 13 }),
                            "Regenerate"
                          ]
                        }
                      )
                    ] })
                  ] })
                ]
              },
              G.id ?? `legacy-${ge}-${G.role}`
            )) }),
            xe && /* @__PURE__ */ x.jsxs(
              vr.div,
              {
                className: "message-row assistant processing-row",
                initial: {
                  opacity: 0
                },
                animate: {
                  opacity: 1
                },
                children: [
                  /* @__PURE__ */ x.jsx("div", { className: "message-avatar ai", children: /* @__PURE__ */ x.jsx(b0, { size: 15 }) }),
                  /* @__PURE__ */ x.jsxs("div", { className: "message-content", children: [
                    /* @__PURE__ */ x.jsx("div", { className: "message-meta", children: "CampusMate" }),
                    /* @__PURE__ */ x.jsx("div", { className: "message-text", children: /* @__PURE__ */ x.jsxs("span", { className: "typing-indicator", children: [
                      "Thinking",
                      /* @__PURE__ */ x.jsx("span", { children: "." }),
                      /* @__PURE__ */ x.jsx("span", { children: "." }),
                      /* @__PURE__ */ x.jsx("span", { children: "." })
                    ] }) })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ x.jsx("div", { ref: zr })
          ] })
        }
      ),
      /* @__PURE__ */ x.jsxs("div", { className: "composer-zone", children: [
        /* @__PURE__ */ x.jsxs(
          "form",
          {
            className: "composer",
            onSubmit: zi,
            children: [
              /* @__PURE__ */ x.jsx(
                "input",
                {
                  id: "campusmate-file-input",
                  ref: Fn,
                  className: "campusmate-file-input",
                  type: "file",
                  accept: ".pdf,.txt,.jpg,.jpeg,.png,.webp,application/pdf,text/plain,image/jpeg,image/png,image/webp",
                  onChange: Ci,
                  "aria-label": "Choose a file"
                }
              ),
              /* @__PURE__ */ x.jsx(
                "input",
                {
                  ref: Vn,
                  id: "campusmate-image-input",
                  className: "campusmate-file-input",
                  type: "file",
                  accept: "image/*",
                  onChange: Ci,
                  "aria-label": "Choose an image"
                }
              ),
              /* @__PURE__ */ x.jsx(
                "input",
                {
                  ref: oo,
                  id: "campusmate-camera-input",
                  className: "campusmate-file-input",
                  type: "file",
                  accept: "image/*",
                  capture: "environment",
                  onChange: Ci,
                  "aria-label": "Take a photo"
                }
              ),
              q && /* @__PURE__ */ x.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 14px 0",
                    fontSize: "13px",
                    opacity: 0.9
                  },
                  children: [
                    /* @__PURE__ */ x.jsx(Ac, { size: 15 }),
                    /* @__PURE__ */ x.jsx("span", { children: q.name }),
                    /* @__PURE__ */ x.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          H(null), g("uploaded_file", null);
                        },
                        style: {
                          border: "none",
                          background: "transparent",
                          cursor: "pointer",
                          fontSize: "16px",
                          opacity: 0.7
                        },
                        "aria-label": "Remove attached file",
                        children: "Ã—"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ x.jsxs("div", { className: "composer-top", children: [
                /* @__PURE__ */ x.jsxs("div", { style: { position: "relative" }, children: [
                  /* @__PURE__ */ x.jsx(
                    "button",
                    {
                      type: "button",
                      className: "attach-button",
                      "aria-label": "Attach a file or image",
                      title: "Attach a file or image",
                      "aria-expanded": U,
                      onClick: () => {
                        vt || _((G) => !G);
                      },
                      disabled: vt,
                      children: /* @__PURE__ */ x.jsx(Ac, { size: 18 })
                    }
                  ),
                  U && /* @__PURE__ */ x.jsxs(
                    "div",
                    {
                      role: "menu",
                      "aria-label": "Attachment options",
                      style: {
                        position: "absolute",
                        left: 0,
                        bottom: "calc(100% + 10px)",
                        zIndex: 20,
                        minWidth: "190px",
                        padding: "6px",
                        borderRadius: "12px",
                        background: "var(--cm-surface, rgba(20, 20, 24, 0.98))",
                        border: "1px solid var(--cm-border, rgba(255, 255, 255, 0.12))",
                        boxShadow: "0 12px 30px rgba(0, 0, 0, 0.28)"
                      },
                      children: [
                        /* @__PURE__ */ x.jsxs(
                          "button",
                          {
                            type: "button",
                            role: "menuitem",
                            onClick: () => {
                              _(!1), oo.current?.click();
                            },
                            style: {
                              display: "flex",
                              width: "100%",
                              alignItems: "center",
                              gap: "10px",
                              border: "none",
                              background: "transparent",
                              color: "inherit",
                              padding: "9px 10px",
                              borderRadius: "8px",
                              cursor: "pointer",
                              textAlign: "left"
                            },
                            children: [
                              /* @__PURE__ */ x.jsx(K9, { size: 16, "aria-hidden": "true" }),
                              /* @__PURE__ */ x.jsx("span", { children: "Camera" })
                            ]
                          }
                        ),
                        /* @__PURE__ */ x.jsxs(
                          "button",
                          {
                            type: "button",
                            role: "menuitem",
                            onClick: () => {
                              _(!1), Vn.current?.click();
                            },
                            style: {
                              display: "flex",
                              width: "100%",
                              alignItems: "center",
                              gap: "10px",
                              border: "none",
                              background: "transparent",
                              color: "inherit",
                              padding: "9px 10px",
                              borderRadius: "8px",
                              cursor: "pointer",
                              textAlign: "left"
                            },
                            children: [
                              /* @__PURE__ */ x.jsx(tx, { size: 16, "aria-hidden": "true" }),
                              /* @__PURE__ */ x.jsx("span", { children: "Photos" })
                            ]
                          }
                        ),
                        /* @__PURE__ */ x.jsxs(
                          "button",
                          {
                            type: "button",
                            role: "menuitem",
                            onClick: () => {
                              _(!1), Fn.current?.click();
                            },
                            style: {
                              display: "flex",
                              width: "100%",
                              alignItems: "center",
                              gap: "10px",
                              border: "none",
                              background: "transparent",
                              color: "inherit",
                              padding: "9px 10px",
                              borderRadius: "8px",
                              cursor: "pointer",
                              textAlign: "left"
                            },
                            children: [
                              /* @__PURE__ */ x.jsx(Ac, { size: 16 }),
                              /* @__PURE__ */ x.jsx("span", { children: "Files" })
                            ]
                          }
                        )
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ x.jsx(
                  "button",
                  {
                    type: "button",
                    className: "attach-button",
                    onClick: Ys,
                    disabled: vt,
                    "aria-label": "Start CampusMate Voice Mode",
                    title: "CampusMate Voice Mode",
                    children: /* @__PURE__ */ x.jsx(ix, { size: 18 })
                  }
                ),
                /* @__PURE__ */ x.jsx(
                  "textarea",
                  {
                    ref: Or,
                    value: P,
                    onPaste: Ws,
                    onChange: (G) => D(G.target.value),
                    onKeyDown: (G) => {
                      G.key === "Enter" && !G.shiftKey && (G.preventDefault(), G.stopPropagation(), vt || Tr(P));
                    },
                    placeholder: vt ? "CampusMate is thinking..." : "Ask CampusMate anything...",
                    rows: 1,
                    disabled: vt,
                    "aria-label": "Message CampusMate"
                  }
                ),
                /* @__PURE__ */ x.jsx(
                  "button",
                  {
                    className: "send-button",
                    type: "button",
                    onClick: () => Tr(P),
                    disabled: !P.trim() && !q || vt,
                    "aria-label": "Send",
                    children: /* @__PURE__ */ x.jsx(ux, { size: 17 })
                  }
                )
              ] }),
              /* @__PURE__ */ x.jsxs("div", { className: "composer-bottom", children: [
                /* @__PURE__ */ x.jsxs("div", { className: "composer-hint", children: [
                  /* @__PURE__ */ x.jsx(sx, { size: 13 }),
                  "Shift + Enter for a new line"
                ] }),
                /* @__PURE__ */ x.jsxs("div", { className: "composer-hint", children: [
                  Js.length,
                  " messages Â· Gemini powered"
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ x.jsx("p", { className: "disclaimer", children: "CampusMate can make mistakes. Verify important academic or technical information." })
      ] })
    ] })
  ] });
}, ak = ':root{font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;color-scheme:dark;font-synthesis:none}*{box-sizing:border-box}button,input,textarea{font:inherit}button{border:0}.campusmate-shell{--bg: #090b10;--panel: rgba(14, 17, 24, .92);--panel-2: rgba(20, 24, 33, .86);--line: rgba(255,255,255,.08);--muted: #8c95a5;--text: #f3f5f8;--accent: #a78bfa;--accent-2: #67e8f9;--shadow: 0 24px 80px rgba(0,0,0,.32);display:flex;width:100%;min-height:720px;height:100vh;overflow:hidden;background:radial-gradient(circle at 68% 10%,rgba(124,58,237,.1),transparent 28%),radial-gradient(circle at 30% 90%,rgba(34,211,238,.06),transparent 26%),var(--bg);color:var(--text)}.campusmate-shell.light{--bg: #f6f7fb;--panel: rgba(255,255,255,.94);--panel-2: rgba(249,250,252,.96);--line: rgba(15,23,42,.09);--muted: #687386;--text: #151923;--accent: #6d28d9;--accent-2: #0891b2;--shadow: 0 24px 80px rgba(15,23,42,.1);color-scheme:light}.sidebar{width:268px;flex:0 0 268px;padding:16px 12px;border-right:1px solid var(--line);background:#0a0c11a3;-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px);display:flex;flex-direction:column;gap:10px;transition:width .25s ease,flex-basis .25s ease}.light .sidebar{background:#fafbfdcc}.sidebar-collapsed{width:72px;flex-basis:72px}.sidebar-top{display:flex;align-items:center;gap:10px;padding:4px 6px 14px}.brand-mark,.hero-orb{display:grid;place-items:center;background:linear-gradient(135deg,#a78bfa38,#67e8f929);border:1px solid rgba(167,139,250,.25);box-shadow:0 10px 30px #7c3aed24}.brand-mark{width:36px;height:36px;border-radius:11px;color:var(--accent)}.brand-copy{display:flex;flex-direction:column;min-width:0;flex:1}.brand-copy strong{font-size:18px;letter-spacing:-.02em}.brand-copy span{color:var(--muted);font-size:13px;margin-top:2px}.icon-button{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:var(--muted);background:transparent;cursor:pointer;transition:.18s ease}.icon-button:hover{background:var(--panel-2);color:var(--text)}.sidebar-toggle{margin-left:auto}.new-chat{display:flex;align-items:center;gap:9px;padding:10px 12px;border-radius:11px;background:var(--text);color:var(--bg);cursor:pointer;font-size:16px;font-weight:700;justify-content:center}.new-chat.icon-only{width:46px;margin:0 auto}.search-box{height:36px;border:1px solid var(--line);border-radius:10px;display:flex;align-items:center;gap:8px;padding:0 9px;color:var(--muted);background:#ffffff06}.search-box input{width:100%;min-width:0;border:0;outline:0;background:transparent;color:var(--text);font-size:14px}.search-box span{font-size:12px;padding:3px 5px;border:1px solid var(--line);border-radius:5px}.side-section{padding:7px 2px}.section-label{padding:5px 9px 7px;color:var(--muted);font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}.side-link,.history-item{width:100%;display:flex;align-items:center;gap:9px;padding:8px 9px;border-radius:9px;background:transparent;color:var(--muted);cursor:pointer;text-align:left;font-size:14px}.side-link:hover,.history-item:hover{background:var(--panel-2);color:var(--text)}.history-section{flex:1 1 auto;min-height:0;overflow:hidden;display:flex;flex-direction:column}.history-list{display:flex;flex-direction:column;gap:2px;flex:1 1 auto;min-height:0;max-height:none;overflow-y:auto;overflow-x:hidden}.history-item span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.empty-history{color:var(--muted);font-size:13px;line-height:1.5;padding:5px 9px}.history-row{position:relative}.history-item{flex-direction:column;align-items:stretch;gap:3px;padding:8px 10px;line-height:1.35}.history-item:disabled{opacity:.5;cursor:not-allowed}.history-item:disabled:hover{background:transparent;color:var(--muted)}.history-item.active{background:var(--panel-2);color:var(--text)}.history-item.active:before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:2px;border-radius:2px;background:var(--accent)}.history-item-title{font-size:14px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.history-item-meta{display:flex;align-items:center;gap:5px;color:var(--muted);font-size:11px;min-width:0}.history-item-preview{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.8}.history-item{padding-right:34px}.history-delete{position:absolute;top:7px;right:5px;width:24px;height:24px;border-radius:7px;display:grid;place-items:center;color:var(--muted);background:transparent;opacity:0;cursor:pointer;transition:opacity .15s ease,background .15s ease,color .15s ease}.history-row:hover .history-delete,.history-row:focus-within .history-delete{opacity:1}.history-delete:hover{background:#ef444424;color:#ef4444}.history-delete:disabled{opacity:.25;cursor:not-allowed}.history-confirm{margin:2px 0 6px;padding:9px;border:1px solid rgba(239,68,68,.35);border-radius:9px;background:#ef444414}.history-confirm p{margin:0 0 8px;color:var(--text);font-size:12px;line-height:1.45}@media(hover:none){.history-delete{opacity:.75}}.history-skeleton{display:flex;flex-direction:column;gap:6px;padding:9px 10px}.history-skeleton-line{display:block;height:9px;border-radius:5px;background:var(--panel-2)}.history-skeleton-line.short{width:55%}.clear-confirm{margin:2px 0 4px;padding:10px;border:1px solid rgba(239,68,68,.35);border-radius:10px;background:#ef444414}.clear-confirm p{margin:0 0 9px;color:var(--text);font-size:12px;line-height:1.5}.clear-confirm-actions{display:flex;gap:6px}.clear-confirm-cancel,.clear-confirm-accept{flex:1;padding:6px 8px;border-radius:7px;font-size:12px;font-weight:600;cursor:pointer}.clear-confirm-cancel{background:transparent;border:1px solid var(--line);color:var(--muted)}.clear-confirm-cancel:hover{color:var(--text);background:var(--panel-2)}.clear-confirm-accept{background:#ef4444;border:1px solid #ef4444;color:#fff}.clear-confirm-accept:hover{background:#dc2626}.sidebar-bottom{margin-top:auto;border-top:1px solid var(--line);padding-top:10px}.profile-card{display:flex;align-items:center;gap:9px;padding:8px;margin-bottom:3px}.avatar{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:var(--panel-2);border:1px solid var(--line);color:var(--accent)}.profile-copy{display:flex;flex-direction:column;min-width:0}.profile-copy strong{font-size:11px}.profile-copy span{font-size:9px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.main-panel{flex:1;min-width:0;display:flex;flex-direction:column;position:relative}.topbar{height:56px;flex:0 0 56px;display:flex;align-items:center;justify-content:space-between;padding:0 18px;border-bottom:1px solid var(--line);background:#090b1057;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px)}.light .topbar{background:#ffffff8c}.topbar-left,.topbar-actions{display:flex;align-items:center;gap:9px}.topbar-left>span{font-size:16px;font-weight:700}.status-dot{width:7px;height:7px;border-radius:50%;background:#34d399;box-shadow:0 0 12px #34d399b3}.model-pill{font-size:12px!important;color:var(--muted);padding:4px 7px;border:1px solid var(--line);border-radius:999px;font-weight:500!important}.profile-pill{display:flex;align-items:center;gap:7px;background:transparent;color:var(--text);font-size:10px;cursor:pointer}.mini-avatar{display:grid;place-items:center;width:25px;height:25px;border-radius:8px;background:linear-gradient(135deg,#7c3aed,#0891b2);color:#fff;font-size:10px;font-weight:800}.mobile-menu{display:none}.chat-area{flex:1;min-height:0;overflow:auto}.welcome{width:min(800px,calc(100% - 48px));margin:auto;padding:54px 0 120px}.hero-orb{width:58px;height:58px;border-radius:18px;color:var(--accent);margin-bottom:22px}.eyebrow{display:flex;align-items:center;gap:6px;color:var(--accent);font-size:12px;font-weight:900;letter-spacing:.16em}.welcome h1{font-size:clamp(35px,5vw,58px);line-height:.98;letter-spacing:-.055em;margin:11px 0 16px}.welcome h1 em{color:transparent;background:linear-gradient(90deg,var(--accent),var(--accent-2));-webkit-background-clip:text;background-clip:text;font-style:normal}.welcome p{max-width:560px;color:var(--muted);font-size:17px;line-height:1.65;margin:0 0 30px}.example-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.example-card{min-height:84px;position:relative;padding:14px;border-radius:14px;border:1px solid var(--line);background:linear-gradient(145deg,#ffffff0b,#ffffff04);color:var(--text);text-align:left;cursor:pointer;transition:.2s ease}.light .example-card{background:#fff}.example-card:hover{transform:translateY(-2px);border-color:#a78bfa59;box-shadow:var(--shadow)}.example-label{display:block;color:var(--accent);font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;margin-bottom:8px}.example-card>span:nth-child(2){display:block;width:calc(100% - 20px);color:var(--muted);font-size:14px;line-height:1.45}.example-card>svg{position:absolute;right:13px;bottom:13px;color:var(--muted)}.messages-wrap{width:min(900px,calc(100% - 48px));margin:auto;padding:30px 0 130px}.message-row{display:flex;gap:13px;padding:17px 0}.message-row.user{flex-direction:row-reverse}.message-avatar{width:31px;height:31px;flex:0 0 31px;border-radius:10px;display:grid;place-items:center;font-size:10px;font-weight:800}.message-avatar.ai{color:var(--accent);border:1px solid rgba(167,139,250,.2);background:#a78bfa14}.message-avatar.user{background:linear-gradient(135deg,#7c3aed,#0891b2);color:#fff}.message-content{max-width:78%;min-width:0}.user .message-content{text-align:right}.message-meta{color:var(--muted);font-size:12px;font-weight:800;margin:2px 0 7px;letter-spacing:.05em}.message-text{font-size:16px;line-height:1.7;color:var(--text)}.user .message-text{display:inline-block;text-align:left;background:var(--panel-2);border:1px solid var(--line);border-radius:14px 4px 14px 14px;padding:10px 13px}.code-block-wrap{position:relative;margin:12px 0;border-radius:12px;overflow:hidden}.code-block-header{display:flex;align-items:center;justify-content:space-between;padding:7px 10px;background:#ffffff0a;border-bottom:1px solid rgba(255,255,255,.08)}.code-block-label{font-size:16px;opacity:.65}.code-copy-button{border:0;border-radius:7px;padding:5px 9px;background:#ffffff14;color:inherit;font-size:16px;cursor:pointer}.code-copy-button:hover{background:#ffffff24}.code-block{overflow:auto;padding:12px;margin:10px 0;border:1px solid var(--line);border-radius:10px;background:#05070b;color:#e7edf7;font:14px/1.6 ui-monospace,SFMono-Regular,Menlo,monospace;text-align:left}.light .code-block{background:#10131a}.message-actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:10px}.message-actions button{display:inline-flex;align-items:center;justify-content:center;gap:6px;color:var(--muted);background:transparent;border:1px solid transparent;padding:6px 9px;border-radius:8px;cursor:pointer;font-size:12px;line-height:1;white-space:nowrap;transition:background .18s ease,color .18s ease,border-color .18s ease}.message-actions button:hover{color:var(--text);background:var(--panel-2);border-color:var(--line)}.composer-zone{width:min(900px,calc(100% - 48px));margin:0 auto;padding:0 0 15px}.composer{border:1px solid var(--line);border-radius:16px;background:#12151de0;box-shadow:0 18px 60px #0000002e;-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);overflow:visible}.light .composer{background:#ffffffeb}.composer-top{display:flex;align-items:flex-end;gap:8px;padding:12px 12px 6px}.composer textarea{flex:1;min-height:36px;max-height:130px;resize:none;border:0;outline:0;background:transparent;color:var(--text);font-size:16px;line-height:1.5;padding:7px 5px}.composer textarea::placeholder{color:#737d8e}.send-button{width:35px;height:35px;flex:0 0 35px;border-radius:10px;display:grid;place-items:center;background:var(--text);color:var(--bg);cursor:pointer;transition:.18s ease}.send-button:disabled{opacity:.25;cursor:not-allowed}.composer-bottom{display:flex;justify-content:space-between;padding:4px 12px 9px;color:var(--muted);font-size:10px}.composer-hint{display:flex;align-items:center;gap:5px}.disclaimer{text-align:center;color:var(--muted);opacity:.7;font-size:10px;margin:7px 0 0}@media(max-width:760px){.campusmate-shell{height:var(--cm-visual-vh, 100dvh);min-height:0}.main-panel{min-height:0}.sidebar{position:absolute;z-index:20;height:100%;width:240px;flex-basis:240px;max-width:82vw;padding:12px 10px;box-shadow:var(--shadow)}.sidebar-collapsed{transform:translate(-100%);width:240px;flex-basis:240px}.mobile-menu{display:grid}.topbar{padding:0 10px}.profile-pill{font-size:0}.welcome,.messages-wrap,.composer-zone{width:calc(100% - 24px)}.welcome{padding-top:36px}.welcome h1{font-size:38px}.example-grid{grid-template-columns:1fr}.message-content{max-width:84%}.chat-area{-webkit-overflow-scrolling:touch;overscroll-behavior:contain}.composer-zone{flex:0 0 auto;padding-bottom:max(15px,env(safe-area-inset-bottom))}.composer{position:relative;z-index:5}.composer-top{min-width:0}.composer textarea{min-width:0;-webkit-appearance:none}}@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}.settings-overlay{position:fixed;inset:0;z-index:1000;display:flex;justify-content:flex-end;padding:18px;background:#00000061;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}.settings-panel{width:min(420px,100%);height:100%;overflow-y:auto;padding:28px;border:1px solid rgba(255,255,255,.1);border-radius:22px;background:#14121ff5;box-shadow:0 24px 80px #00000073,0 0 40px #8b5cf614}.light .settings-panel{background:#fafafcf7;border-color:#00000014;box-shadow:0 24px 80px #00000029}.settings-header{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;margin-bottom:30px}.settings-title-row{display:flex;align-items:center;gap:10px}.settings-title-row svg{color:#a78bfa}.settings-header h2{margin:0;font-size:24px;font-weight:700;letter-spacing:-.02em}.settings-header p{margin:7px 0 0;color:#ffffff80;font-size:13px;line-height:1.5}.light .settings-header p{color:#00000080}.settings-section{margin-bottom:26px}.settings-label{margin-bottom:9px;color:#ffffff61;font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}.light .settings-label{color:#0000006b}.settings-option{width:100%;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:15px 16px;border:1px solid rgba(255,255,255,.08);border-radius:14px;background:#ffffff09;color:inherit;text-align:left;cursor:pointer;transition:background .16s ease,border-color .16s ease,transform .16s ease}.settings-option:hover{background:#ffffff12;border-color:#a78bfa4d;transform:translateY(-1px)}.light .settings-option{border-color:#00000014;background:#00000006}.light .settings-option:hover{background:#0000000b;border-color:#7c3aed38}.settings-option-info{display:flex;flex-direction:column;gap:5px;min-width:0}.settings-option-info strong{font-size:14px;font-weight:600}.settings-option-info span{overflow:hidden;color:#ffffff7a;font-size:12px;text-overflow:ellipsis;white-space:nowrap}.light .settings-option-info span{color:#00000080}.settings-option-icon{display:flex;align-items:center;justify-content:center;flex-shrink:0;color:#a78bfa}.settings-about{display:flex;align-items:center;gap:13px;padding:15px 16px;border:1px solid rgba(255,255,255,.08);border-radius:14px;background:#ffffff06}.light .settings-about{border-color:#00000014;background:#00000005}.settings-about-icon{display:flex;align-items:center;justify-content:center;width:38px;height:38px;flex-shrink:0;border-radius:11px;background:#8b5cf621;color:#a78bfa}.settings-about>div:last-child{display:flex;flex-direction:column;gap:4px}.settings-about strong{font-size:14px}.settings-about span{color:#ffffff7a;font-size:12px;line-height:1.4}.light .settings-about span{color:#00000080}@media(max-width:640px){.settings-overlay{padding:10px}.settings-panel{width:100%;padding:22px;border-radius:18px}}@media(prefers-reduced-motion:reduce){.settings-option{transition:none}.settings-option:hover{transform:none}}.profile-panel{max-height:90vh;overflow-y:auto}.profile-details{display:flex;flex-direction:column;gap:20px;margin-top:18px}.profile-hero{display:flex;align-items:center;gap:16px;padding:18px;border:1px solid var(--border);border-radius:18px;background:var(--surface)}.profile-large-avatar{width:58px;height:58px;border-radius:18px;display:grid;place-items:center;flex-shrink:0;font-size:22px;font-weight:800;color:#fff;background:linear-gradient(135deg,#7c3aed,#2563eb);box-shadow:0 8px 25px #7c3aed40}.profile-hero h3{margin:0 0 5px;font-size:18px}.profile-hero p{margin:0;color:var(--muted);font-size:13px}.profile-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.profile-info-card{padding:13px;border:1px solid var(--border);border-radius:14px;background:var(--surface);display:flex;flex-direction:column;gap:5px}.profile-info-label{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em}.profile-info-card strong{font-size:13px;line-height:1.35}.profile-section{display:flex;flex-direction:column;gap:10px}.profile-section-title{font-size:12px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.06em}.profile-tags{display:flex;flex-wrap:wrap;gap:7px}.profile-tags span{padding:7px 10px;border-radius:999px;border:1px solid var(--border);background:var(--surface);font-size:12px}.profile-project{padding:13px 15px;border:1px solid var(--border);border-radius:14px;background:var(--surface);display:flex;flex-direction:column;gap:4px}.profile-project strong{font-size:13px}.profile-project span{font-size:12px;color:var(--muted)}.profile-links{display:flex;gap:10px}.profile-link{flex:1;text-align:center;padding:11px;border-radius:12px;border:1px solid var(--border);color:inherit;text-decoration:none;font-size:13px;font-weight:600;transition:transform .2s ease,background .2s ease}.profile-link:hover{transform:translateY(-1px);background:var(--surface)}@media(max-width:640px){.profile-grid{grid-template-columns:1fr}}.composer{position:relative}.campusmate-file-input{position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none}.attach-button{width:35px;height:35px;flex:0 0 35px;border-radius:10px;display:grid;place-items:center;color:var(--text);cursor:pointer;transition:.18s ease}.attach-button:hover{background:#ffffff14}.code-copy-button[data-copied=true]{font-size:0!important}.code-copy-button[data-copied=true]:after{content:"Copied ✓";font-size:16px}.study-mode-panel{max-width:620px}.study-mode-content{display:flex;flex-direction:column;gap:24px}.study-mode-field{display:flex;flex-direction:column;gap:9px}.study-mode-field label{font-size:13px;font-weight:600;opacity:.8}.study-topic-input{width:100%;box-sizing:border-box;border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:12px 14px;background:#ffffff0d;color:inherit;outline:none;font:inherit}.study-topic-input:focus{border-color:#ffffff47}.study-activity-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.study-activity-card{display:flex;flex-direction:column;align-items:flex-start;gap:5px;padding:15px;border:1px solid rgba(255,255,255,.1);border-radius:12px;background:#ffffff09;color:inherit;text-align:left;cursor:pointer;transition:.18s ease}.study-activity-card:hover,.study-activity-card.active{border-color:#ffffff4d;background:#ffffff14}.study-activity-icon{font-size:20px}.study-activity-card strong{font-size:14px}.study-activity-card>span:last-child{font-size:12px;opacity:.6}.study-start-button{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;border:none;border-radius:10px;padding:12px 16px;background:#ffffff1f;color:inherit;font:inherit;font-weight:600;cursor:pointer;transition:.18s ease}.study-start-button:hover:not(:disabled){background:#ffffff2e}.study-start-button:disabled{opacity:.35;cursor:not-allowed}.study-mode-link{margin-bottom:6px}@media(max-width:600px){.study-activity-grid{grid-template-columns:1fr}}.light .study-topic-input{border-color:#0f172a24;background:#0f172a08}.light .study-topic-input:focus{border-color:#6d28d973;background:#ffffffe6}.light .study-topic-input::placeholder{color:#0f172a61}.light .study-activity-card{border-color:#0f172a1a;background:#0f172a06}.light .study-activity-card:hover{border-color:#0f172a33;background:#0f172a0d}.light .study-activity-card.active{border-color:#6d28d966;background:#6d28d912;box-shadow:0 0 0 1px #6d28d924}.light .study-activity-icon{color:#6d28d9}.light .study-activity-card>span:last-child{color:#0f172a8c;opacity:1}.light .study-start-button{background:linear-gradient(135deg,#6d28d9,#0891b2);color:#fff;box-shadow:0 10px 26px #6d28d938}.light .study-start-button:hover:not(:disabled){background:linear-gradient(135deg,#5b21b6,#0e7490)}.light .study-start-button:disabled{background:#0f172a14;color:#0f172a66;box-shadow:none}.quiz-view{display:flex;flex-direction:column;gap:16px}.quiz-progress-row{display:flex;align-items:center;justify-content:space-between;gap:12px}.quiz-counter{font-size:12px;font-weight:700;letter-spacing:.01em}.quiz-counter-muted{color:var(--muted);font-size:11px;font-variant-numeric:tabular-nums}.quiz-progress{height:5px;width:100%;border-radius:999px;overflow:hidden;background:var(--line)}.quiz-progress-fill{height:100%;border-radius:999px;background:linear-gradient(90deg,var(--accent),var(--accent-2));transition:width .3s ease}.quiz-progress-fill.average{background:linear-gradient(90deg,#f59e0b,#f97316)}.quiz-progress-fill.low{background:linear-gradient(90deg,#ef4444,#f97316)}.quiz-question{margin:0;font-size:16px;font-weight:700;line-height:1.45;letter-spacing:-.01em}.quiz-options{display:flex;flex-direction:column;gap:9px}.quiz-option{display:flex;align-items:flex-start;gap:11px;width:100%;padding:13px 14px;border:1px solid var(--line);border-radius:13px;background:var(--panel-2);color:inherit;font:inherit;font-size:13px;line-height:1.45;text-align:left;cursor:pointer;transition:border-color .16s ease,background .16s ease,transform .16s ease}.quiz-option:hover:not(:disabled){border-color:var(--accent);transform:translateY(-1px)}.quiz-option:disabled{cursor:default}.quiz-option-letter{display:grid;place-items:center;width:24px;height:24px;flex:0 0 24px;border-radius:8px;border:1px solid var(--line);color:var(--muted);font-size:11px;font-weight:800}.quiz-option-text{min-width:0;padding-top:1px}.quiz-option.selected{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent)}.quiz-option.selected .quiz-option-letter{border-color:var(--accent);color:var(--accent)}.quiz-option.correct{border-color:#34d399;background:color-mix(in srgb,#34d399 14%,transparent)}.quiz-option.correct .quiz-option-letter{border-color:#34d399;background:#34d399;color:#04110b}.quiz-option.incorrect{border-color:#f87171;background:color-mix(in srgb,#f87171 14%,transparent)}.quiz-option.incorrect .quiz-option-letter{border-color:#f87171;background:#f87171;color:#1a0505}.quiz-option.locked:not(.correct):not(.incorrect){opacity:.55}.quiz-feedback{display:flex;flex-direction:column;gap:8px;padding:14px 15px;border:1px solid var(--line);border-radius:14px;background:var(--panel-2)}.quiz-feedback.correct{border-color:color-mix(in srgb,#34d399 45%,transparent);background:color-mix(in srgb,#34d399 10%,transparent)}.quiz-feedback.incorrect{border-color:color-mix(in srgb,#f87171 45%,transparent);background:color-mix(in srgb,#f87171 10%,transparent)}.quiz-feedback-title{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:800}.quiz-feedback.correct .quiz-feedback-title{color:#34d399}.quiz-feedback.incorrect .quiz-feedback-title{color:#f87171}.quiz-correct-answer{font-size:12.5px;line-height:1.5}.quiz-explanation{margin:0;color:var(--muted);font-size:12.5px;line-height:1.6}.quiz-actions{display:flex;flex-direction:column;gap:9px}.quiz-actions-center{align-items:stretch}.quiz-primary-button{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;border:none;border-radius:11px;padding:12px 16px;background:linear-gradient(135deg,var(--accent),var(--accent-2));color:#fff;font:inherit;font-weight:700;cursor:pointer;transition:opacity .16s ease,transform .16s ease}.quiz-primary-button:hover:not(:disabled){transform:translateY(-1px);opacity:.92}.quiz-primary-button:disabled{opacity:.38;cursor:not-allowed}.quiz-ghost-button{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;border:1px solid var(--line);border-radius:11px;padding:11px 16px;background:transparent;color:var(--muted);font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;transition:background .16s ease,color .16s ease}.quiz-ghost-button:hover{background:var(--panel-2);color:var(--text)}.quiz-status{display:flex;flex-direction:column;align-items:center;gap:12px;padding:26px 8px 6px;text-align:center}.quiz-status-icon{display:grid;place-items:center;width:54px;height:54px;border-radius:17px;border:1px solid var(--line);background:color-mix(in srgb,var(--accent) 14%,transparent);color:var(--accent)}.quiz-status-icon-error{border-color:color-mix(in srgb,#f87171 40%,transparent);background:color-mix(in srgb,#f87171 12%,transparent);color:#f87171}.quiz-status-title{margin:0;font-size:17px;font-weight:700;letter-spacing:-.01em}.quiz-status-text{margin:0;max-width:340px;color:var(--muted);font-size:12.5px;line-height:1.6}.quiz-status-pulse{display:flex;gap:6px;padding:6px 0 2px}.quiz-status-pulse span{width:7px;height:7px;border-radius:50%;background:var(--accent);animation:quiz-pulse 1.1s ease-in-out infinite}.quiz-status-pulse span:nth-child(2){animation-delay:.16s}.quiz-status-pulse span:nth-child(3){animation-delay:.32s}@keyframes quiz-pulse{0%,to{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}.quiz-results{display:flex;flex-direction:column;gap:16px}.quiz-results-hero{display:flex;flex-direction:column;align-items:center;gap:7px;text-align:center}.quiz-results-icon{display:grid;place-items:center;width:58px;height:58px;border-radius:18px;background:linear-gradient(135deg,var(--accent),var(--accent-2));color:#fff;box-shadow:0 12px 30px color-mix(in srgb,var(--accent) 30%,transparent)}.quiz-results-title{margin:4px 0 0;font-size:22px;font-weight:800;letter-spacing:-.02em}.quiz-results-topic{margin:0;color:var(--muted);font-size:12.5px}.quiz-score-card{display:flex;flex-direction:column;gap:9px;padding:20px 18px;border:1px solid var(--line);border-radius:18px;background:var(--panel-2);text-align:center}.quiz-score-label{color:var(--muted);font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}.quiz-score-value{font-size:42px;font-weight:800;line-height:1;letter-spacing:-.03em;font-variant-numeric:tabular-nums}.quiz-score-total{color:var(--muted);font-size:20px;font-weight:700}.quiz-score-accuracy{color:var(--muted);font-size:12.5px;font-weight:600}.quiz-stat-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.quiz-stat{display:flex;flex-direction:column;align-items:center;gap:5px;padding:15px 12px;border:1px solid var(--line);border-radius:15px;background:var(--panel-2)}.quiz-stat-icon{display:grid;place-items:center;width:32px;height:32px;border-radius:10px}.quiz-stat-icon-correct{background:color-mix(in srgb,#34d399 16%,transparent);color:#34d399}.quiz-stat-icon-incorrect{background:color-mix(in srgb,#f87171 16%,transparent);color:#f87171}.quiz-stat-value{font-size:22px;font-weight:800;font-variant-numeric:tabular-nums}.quiz-stat-label{color:var(--muted);font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}.quiz-performance{display:flex;align-items:flex-start;gap:10px;padding:14px 15px;border:1px solid var(--line);border-radius:14px;background:color-mix(in srgb,var(--accent) 9%,transparent);color:var(--text);font-size:13px;line-height:1.55}.quiz-performance svg{flex:0 0 auto;margin-top:1px;color:var(--accent)}@media(max-width:600px){.quiz-stat-grid{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.quiz-status-pulse span{animation:none}}.quiz-fullscreen{position:fixed;inset:0;z-index:1000;display:flex;flex-direction:column;overflow:hidden;background:radial-gradient(circle at 68% 10%,rgba(124,58,237,.1),transparent 30%),radial-gradient(circle at 30% 90%,rgba(34,211,238,.06),transparent 28%),var(--bg);color:var(--text)}.quiz-fullscreen-header{flex:0 0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 26px;border-bottom:1px solid var(--line);background:color-mix(in srgb,var(--bg) 72%,transparent);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}.quiz-fullscreen-brand{display:flex;align-items:center;gap:12px;min-width:0}.quiz-fullscreen-mark{display:grid;place-items:center;width:36px;height:36px;flex:0 0 36px;border-radius:11px;border:1px solid var(--line);background:var(--panel-2);color:var(--accent)}.quiz-fullscreen-title{min-width:0}.quiz-fullscreen-eyebrow{display:block;font-size:9px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}.quiz-fullscreen-topic{margin:2px 0 0;font-size:15px;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.quiz-fullscreen-header-right{display:flex;align-items:center;gap:16px;flex:0 0 auto}.quiz-fullscreen-counter{font-size:12px;font-weight:700;color:var(--muted);font-variant-numeric:tabular-nums;min-width:44px;text-align:right}.quiz-fullscreen-close{border:1px solid var(--line);background:var(--panel-2);color:var(--muted)}.quiz-fullscreen-close:hover{color:var(--text);border-color:#f8717173;background:#f871711f}.quiz-steps{display:flex;align-items:center;gap:6px}.quiz-step{width:7px;height:7px;border-radius:999px;background:var(--line);transition:background .2s ease,transform .2s ease}.quiz-step.done{background:color-mix(in srgb,var(--accent) 62%,transparent)}.quiz-step.current{background:var(--accent);transform:scale(1.4);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 20%,transparent)}.quiz-fullscreen-body{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;justify-content:center;padding:40px 26px 72px}.quiz-fullscreen-inner{width:min(780px,100%);margin:0 auto;display:flex;flex-direction:column;gap:22px}.quiz-fullscreen .quiz-actions{position:sticky;bottom:-72px;padding:14px 0;background:linear-gradient(to top,var(--bg) 62%,transparent)}.quiz-fullscreen .quiz-question{font-size:26px;line-height:1.32}.quiz-fullscreen .quiz-options{gap:11px}.quiz-fullscreen .quiz-option{padding:15px 17px}.quiz-fullscreen .quiz-results-hero{padding-top:4px}.light .quiz-fullscreen{background:radial-gradient(circle at 68% 10%,rgba(109,40,217,.07),transparent 32%),radial-gradient(circle at 30% 90%,rgba(8,145,178,.05),transparent 30%),var(--bg)}.light .quiz-fullscreen-header{background:color-mix(in srgb,var(--bg) 78%,transparent)}@media(max-width:720px){.quiz-fullscreen-header{padding:12px 16px;gap:10px}.quiz-fullscreen-mark{display:none}.quiz-fullscreen-header-right{gap:10px}.quiz-steps{display:none}.quiz-fullscreen-body{padding:24px 16px 64px}.quiz-fullscreen .quiz-question{font-size:21px}}@media(prefers-reduced-motion:reduce){.quiz-step{transition:none}}', D0 = /* @__PURE__ */ new WeakMap();
let Uc = !1;
function ok() {
  if (Uc || typeof document > "u") return;
  if (document.querySelector("style[data-campusmate-ui]")) {
    Uc = !0;
    return;
  }
  const e = document.createElement("style");
  e.setAttribute("data-campusmate-ui", "true"), e.textContent = ak, document.head.appendChild(e), Uc = !0;
}
const uk = (t) => {
  const {
    data: e,
    parentElement: n,
    setStateValue: s,
    setTriggerValue: o
  } = t;
  ok();
  const l = n.querySelector(".react-root");
  if (!l)
    throw new Error("CampusMate: .react-root element not found");
  let c = D0.get(n);
  return c || (c = I7.createRoot(l), D0.set(n, c)), c.render(
    /* @__PURE__ */ x.jsx(V.StrictMode, { children: /* @__PURE__ */ x.jsx(
      sk,
      {
        ...e,
        setStateValue: s,
        setTriggerValue: o
      }
    ) })
  ), () => {
    const d = D0.get(n);
    d && (d.unmount(), D0.delete(n));
  };
};
export {
  uk as default
};
