var rc = { exports: {} }, ja = {}, nc = { exports: {} }, Le = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var rm;
function T7() {
  if (rm) return Le;
  rm = 1;
  var t = Symbol.for("react.element"), e = Symbol.for("react.portal"), n = Symbol.for("react.fragment"), s = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), l = Symbol.for("react.provider"), c = Symbol.for("react.context"), d = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), w = Symbol.iterator;
  function k(I) {
    return I === null || typeof I != "object" ? null : (I = w && I[w] || I["@@iterator"], typeof I == "function" ? I : null);
  }
  var T = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, z = Object.assign, P = {};
  function D(I, W, xe) {
    this.props = I, this.context = W, this.refs = P, this.updater = xe || T;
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
    this.props = I, this.context = W, this.refs = P, this.updater = xe || T;
  }
  var U = H.prototype = new q();
  U.constructor = H, z(U, D.prototype), U.isPureReactComponent = !0;
  var _ = Array.isArray, Z = Object.prototype.hasOwnProperty, ee = { current: null }, L = { key: !0, ref: !0, __self: !0, __source: !0 };
  function O(I, W, xe) {
    var ze, Re = {}, Oe = null, je = null;
    if (W != null) for (ze in W.ref !== void 0 && (je = W.ref), W.key !== void 0 && (Oe = "" + W.key), W) Z.call(W, ze) && !L.hasOwnProperty(ze) && (Re[ze] = W[ze]);
    var Ae = arguments.length - 2;
    if (Ae === 1) Re.children = xe;
    else if (1 < Ae) {
      for (var Fe = Array(Ae), it = 0; it < Ae; it++) Fe[it] = arguments[it + 2];
      Re.children = Fe;
    }
    if (I && I.defaultProps) for (ze in Ae = I.defaultProps, Ae) Re[ze] === void 0 && (Re[ze] = Ae[ze]);
    return { $$typeof: t, type: I, key: Oe, ref: je, props: Re, _owner: ee.current };
  }
  function se(I, W) {
    return { $$typeof: t, type: I.type, key: W, ref: I.ref, props: I.props, _owner: I._owner };
  }
  function le(I) {
    return typeof I == "object" && I !== null && I.$$typeof === t;
  }
  function De(I) {
    var W = { "=": "=0", ":": "=2" };
    return "$" + I.replace(/[=:]/g, function(xe) {
      return W[xe];
    });
  }
  var Me = /\/+/g;
  function Pe(I, W) {
    return typeof I == "object" && I !== null && I.key != null ? De("" + I.key) : W.toString(36);
  }
  function Ve(I, W, xe, ze, Re) {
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
    if (je) return je = I, Re = Re(je), I = ze === "" ? "." + Pe(je, 0) : ze, _(Re) ? (xe = "", I != null && (xe = I.replace(Me, "$&/") + "/"), Ve(Re, W, xe, "", function(it) {
      return it;
    })) : Re != null && (le(Re) && (Re = se(Re, xe + (!Re.key || je && je.key === Re.key ? "" : ("" + Re.key).replace(Me, "$&/") + "/") + I)), W.push(Re)), 1;
    if (je = 0, ze = ze === "" ? "." : ze + ":", _(I)) for (var Ae = 0; Ae < I.length; Ae++) {
      Oe = I[Ae];
      var Fe = ze + Pe(Oe, Ae);
      je += Ve(Oe, W, xe, Fe, Re);
    }
    else if (Fe = k(I), typeof Fe == "function") for (I = Fe.call(I), Ae = 0; !(Oe = I.next()).done; ) Oe = Oe.value, Fe = ze + Pe(Oe, Ae++), je += Ve(Oe, W, xe, Fe, Re);
    else if (Oe === "object") throw W = String(I), Error("Objects are not valid as a React child (found: " + (W === "[object Object]" ? "object with keys {" + Object.keys(I).join(", ") + "}" : W) + "). If you meant to render a collection of children, use an array instead.");
    return je;
  }
  function qe(I, W, xe) {
    if (I == null) return I;
    var ze = [], Re = 0;
    return Ve(I, ze, "", "", function(Oe) {
      return W.call(xe, Oe, Re++);
    }), ze;
  }
  function Ge(I) {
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
  var ke = { current: null }, te = { transition: null }, pe = { ReactCurrentDispatcher: ke, ReactCurrentBatchConfig: te, ReactCurrentOwner: ee };
  function oe() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Le.Children = { map: qe, forEach: function(I, W, xe) {
    qe(I, function() {
      W.apply(this, arguments);
    }, xe);
  }, count: function(I) {
    var W = 0;
    return qe(I, function() {
      W++;
    }), W;
  }, toArray: function(I) {
    return qe(I, function(W) {
      return W;
    }) || [];
  }, only: function(I) {
    if (!le(I)) throw Error("React.Children.only expected to receive a single React element child.");
    return I;
  } }, Le.Component = D, Le.Fragment = n, Le.Profiler = o, Le.PureComponent = H, Le.StrictMode = s, Le.Suspense = m, Le.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = pe, Le.act = oe, Le.cloneElement = function(I, W, xe) {
    if (I == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + I + ".");
    var ze = z({}, I.props), Re = I.key, Oe = I.ref, je = I._owner;
    if (W != null) {
      if (W.ref !== void 0 && (Oe = W.ref, je = ee.current), W.key !== void 0 && (Re = "" + W.key), I.type && I.type.defaultProps) var Ae = I.type.defaultProps;
      for (Fe in W) Z.call(W, Fe) && !L.hasOwnProperty(Fe) && (ze[Fe] = W[Fe] === void 0 && Ae !== void 0 ? Ae[Fe] : W[Fe]);
    }
    var Fe = arguments.length - 2;
    if (Fe === 1) ze.children = xe;
    else if (1 < Fe) {
      Ae = Array(Fe);
      for (var it = 0; it < Fe; it++) Ae[it] = arguments[it + 2];
      ze.children = Ae;
    }
    return { $$typeof: t, type: I.type, key: Re, ref: Oe, props: ze, _owner: je };
  }, Le.createContext = function(I) {
    return I = { $$typeof: c, _currentValue: I, _currentValue2: I, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, I.Provider = { $$typeof: l, _context: I }, I.Consumer = I;
  }, Le.createElement = O, Le.createFactory = function(I) {
    var W = O.bind(null, I);
    return W.type = I, W;
  }, Le.createRef = function() {
    return { current: null };
  }, Le.forwardRef = function(I) {
    return { $$typeof: d, render: I };
  }, Le.isValidElement = le, Le.lazy = function(I) {
    return { $$typeof: y, _payload: { _status: -1, _result: I }, _init: Ge };
  }, Le.memo = function(I, W) {
    return { $$typeof: v, type: I, compare: W === void 0 ? null : W };
  }, Le.startTransition = function(I) {
    var W = te.transition;
    te.transition = {};
    try {
      I();
    } finally {
      te.transition = W;
    }
  }, Le.unstable_act = oe, Le.useCallback = function(I, W) {
    return ke.current.useCallback(I, W);
  }, Le.useContext = function(I) {
    return ke.current.useContext(I);
  }, Le.useDebugValue = function() {
  }, Le.useDeferredValue = function(I) {
    return ke.current.useDeferredValue(I);
  }, Le.useEffect = function(I, W) {
    return ke.current.useEffect(I, W);
  }, Le.useId = function() {
    return ke.current.useId();
  }, Le.useImperativeHandle = function(I, W, xe) {
    return ke.current.useImperativeHandle(I, W, xe);
  }, Le.useInsertionEffect = function(I, W) {
    return ke.current.useInsertionEffect(I, W);
  }, Le.useLayoutEffect = function(I, W) {
    return ke.current.useLayoutEffect(I, W);
  }, Le.useMemo = function(I, W) {
    return ke.current.useMemo(I, W);
  }, Le.useReducer = function(I, W, xe) {
    return ke.current.useReducer(I, W, xe);
  }, Le.useRef = function(I) {
    return ke.current.useRef(I);
  }, Le.useState = function(I) {
    return ke.current.useState(I);
  }, Le.useSyncExternalStore = function(I, W, xe) {
    return ke.current.useSyncExternalStore(I, W, xe);
  }, Le.useTransition = function() {
    return ke.current.useTransition();
  }, Le.version = "18.3.1", Le;
}
var nm;
function I1() {
  return nm || (nm = 1, nc.exports = T7()), nc.exports;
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
var im;
function M7() {
  if (im) return ja;
  im = 1;
  var t = I1(), e = Symbol.for("react.element"), n = Symbol.for("react.fragment"), s = Object.prototype.hasOwnProperty, o = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, l = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(d, m, v) {
    var y, w = {}, k = null, T = null;
    v !== void 0 && (k = "" + v), m.key !== void 0 && (k = "" + m.key), m.ref !== void 0 && (T = m.ref);
    for (y in m) s.call(m, y) && !l.hasOwnProperty(y) && (w[y] = m[y]);
    if (d && d.defaultProps) for (y in m = d.defaultProps, m) w[y] === void 0 && (w[y] = m[y]);
    return { $$typeof: e, type: d, key: k, ref: T, props: w, _owner: o.current };
  }
  return ja.Fragment = n, ja.jsx = c, ja.jsxs = c, ja;
}
var sm;
function A7() {
  return sm || (sm = 1, rc.exports = M7()), rc.exports;
}
var x = A7(), V = I1(), fo = {}, ic = { exports: {} }, ur = {}, sc = { exports: {} }, ac = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var am;
function z7() {
  return am || (am = 1, (function(t) {
    function e(te, pe) {
      var oe = te.length;
      te.push(pe);
      e: for (; 0 < oe; ) {
        var I = oe - 1 >>> 1, W = te[I];
        if (0 < o(W, pe)) te[I] = pe, te[oe] = W, oe = I;
        else break e;
      }
    }
    function n(te) {
      return te.length === 0 ? null : te[0];
    }
    function s(te) {
      if (te.length === 0) return null;
      var pe = te[0], oe = te.pop();
      if (oe !== pe) {
        te[0] = oe;
        e: for (var I = 0, W = te.length, xe = W >>> 1; I < xe; ) {
          var ze = 2 * (I + 1) - 1, Re = te[ze], Oe = ze + 1, je = te[Oe];
          if (0 > o(Re, oe)) Oe < W && 0 > o(je, Re) ? (te[I] = je, te[Oe] = oe, I = Oe) : (te[I] = Re, te[ze] = oe, I = ze);
          else if (Oe < W && 0 > o(je, oe)) te[I] = je, te[Oe] = oe, I = Oe;
          else break e;
        }
      }
      return pe;
    }
    function o(te, pe) {
      var oe = te.sortIndex - pe.sortIndex;
      return oe !== 0 ? oe : te.id - pe.id;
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
    var m = [], v = [], y = 1, w = null, k = 3, T = !1, z = !1, P = !1, D = typeof setTimeout == "function" ? setTimeout : null, q = typeof clearTimeout == "function" ? clearTimeout : null, H = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function U(te) {
      for (var pe = n(v); pe !== null; ) {
        if (pe.callback === null) s(v);
        else if (pe.startTime <= te) s(v), pe.sortIndex = pe.expirationTime, e(m, pe);
        else break;
        pe = n(v);
      }
    }
    function _(te) {
      if (P = !1, U(te), !z) if (n(m) !== null) z = !0, Ge(Z);
      else {
        var pe = n(v);
        pe !== null && ke(_, pe.startTime - te);
      }
    }
    function Z(te, pe) {
      z = !1, P && (P = !1, q(O), O = -1), T = !0;
      var oe = k;
      try {
        for (U(pe), w = n(m); w !== null && (!(w.expirationTime > pe) || te && !De()); ) {
          var I = w.callback;
          if (typeof I == "function") {
            w.callback = null, k = w.priorityLevel;
            var W = I(w.expirationTime <= pe);
            pe = t.unstable_now(), typeof W == "function" ? w.callback = W : w === n(m) && s(m), U(pe);
          } else s(m);
          w = n(m);
        }
        if (w !== null) var xe = !0;
        else {
          var ze = n(v);
          ze !== null && ke(_, ze.startTime - pe), xe = !1;
        }
        return xe;
      } finally {
        w = null, k = oe, T = !1;
      }
    }
    var ee = !1, L = null, O = -1, se = 5, le = -1;
    function De() {
      return !(t.unstable_now() - le < se);
    }
    function Me() {
      if (L !== null) {
        var te = t.unstable_now();
        le = te;
        var pe = !0;
        try {
          pe = L(!0, te);
        } finally {
          pe ? Pe() : (ee = !1, L = null);
        }
      } else ee = !1;
    }
    var Pe;
    if (typeof H == "function") Pe = function() {
      H(Me);
    };
    else if (typeof MessageChannel < "u") {
      var Ve = new MessageChannel(), qe = Ve.port2;
      Ve.port1.onmessage = Me, Pe = function() {
        qe.postMessage(null);
      };
    } else Pe = function() {
      D(Me, 0);
    };
    function Ge(te) {
      L = te, ee || (ee = !0, Pe());
    }
    function ke(te, pe) {
      O = D(function() {
        te(t.unstable_now());
      }, pe);
    }
    t.unstable_IdlePriority = 5, t.unstable_ImmediatePriority = 1, t.unstable_LowPriority = 4, t.unstable_NormalPriority = 3, t.unstable_Profiling = null, t.unstable_UserBlockingPriority = 2, t.unstable_cancelCallback = function(te) {
      te.callback = null;
    }, t.unstable_continueExecution = function() {
      z || T || (z = !0, Ge(Z));
    }, t.unstable_forceFrameRate = function(te) {
      0 > te || 125 < te ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : se = 0 < te ? Math.floor(1e3 / te) : 5;
    }, t.unstable_getCurrentPriorityLevel = function() {
      return k;
    }, t.unstable_getFirstCallbackNode = function() {
      return n(m);
    }, t.unstable_next = function(te) {
      switch (k) {
        case 1:
        case 2:
        case 3:
          var pe = 3;
          break;
        default:
          pe = k;
      }
      var oe = k;
      k = pe;
      try {
        return te();
      } finally {
        k = oe;
      }
    }, t.unstable_pauseExecution = function() {
    }, t.unstable_requestPaint = function() {
    }, t.unstable_runWithPriority = function(te, pe) {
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
      var oe = k;
      k = te;
      try {
        return pe();
      } finally {
        k = oe;
      }
    }, t.unstable_scheduleCallback = function(te, pe, oe) {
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
      return W = oe + W, te = { id: y++, callback: pe, priorityLevel: te, startTime: oe, expirationTime: W, sortIndex: -1 }, oe > I ? (te.sortIndex = oe, e(v, te), n(m) === null && te === n(v) && (P ? (q(O), O = -1) : P = !0, ke(_, oe - I))) : (te.sortIndex = W, e(m, te), z || T || (z = !0, Ge(Z))), te;
    }, t.unstable_shouldYield = De, t.unstable_wrapCallback = function(te) {
      var pe = k;
      return function() {
        var oe = k;
        k = pe;
        try {
          return te.apply(this, arguments);
        } finally {
          k = oe;
        }
      };
    };
  })(ac)), ac;
}
var om;
function E7() {
  return om || (om = 1, sc.exports = z7()), sc.exports;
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
var lm;
function D7() {
  if (lm) return ur;
  lm = 1;
  var t = I1(), e = E7();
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
  var d = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), m = Object.prototype.hasOwnProperty, v = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, y = {}, w = {};
  function k(r) {
    return m.call(w, r) ? !0 : m.call(y, r) ? !1 : v.test(r) ? w[r] = !0 : (y[r] = !0, !1);
  }
  function T(r, i, a, u) {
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
  function z(r, i, a, u) {
    if (i === null || typeof i > "u" || T(r, i, a, u)) return !0;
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
  function P(r, i, a, u, h, p, S) {
    this.acceptsBooleans = i === 2 || i === 3 || i === 4, this.attributeName = u, this.attributeNamespace = h, this.mustUseProperty = a, this.propertyName = r, this.type = i, this.sanitizeURL = p, this.removeEmptyString = S;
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
    (h !== null ? h.type !== 0 : u || !(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N") && (z(i, a, h, u) && (a = null), u || h === null ? k(i) && (a === null ? r.removeAttribute(i) : r.setAttribute(i, "" + a)) : h.mustUseProperty ? r[h.propertyName] = a === null ? h.type === 3 ? !1 : "" : a : (i = h.attributeName, u = h.attributeNamespace, a === null ? r.removeAttribute(i) : (h = h.type, a = h === 3 || h === 4 && a === !0 ? "" : "" + a, u ? r.setAttributeNS(u, i, a) : r.setAttribute(i, a))));
  }
  var _ = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Z = Symbol.for("react.element"), ee = Symbol.for("react.portal"), L = Symbol.for("react.fragment"), O = Symbol.for("react.strict_mode"), se = Symbol.for("react.profiler"), le = Symbol.for("react.provider"), De = Symbol.for("react.context"), Me = Symbol.for("react.forward_ref"), Pe = Symbol.for("react.suspense"), Ve = Symbol.for("react.suspense_list"), qe = Symbol.for("react.memo"), Ge = Symbol.for("react.lazy"), ke = Symbol.for("react.offscreen"), te = Symbol.iterator;
  function pe(r) {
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
  function ze(r, i) {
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
`), p = u.stack.split(`
`), S = h.length - 1, M = p.length - 1; 1 <= S && 0 <= M && h[S] !== p[M]; ) M--;
        for (; 1 <= S && 0 <= M; S--, M--) if (h[S] !== p[M]) {
          if (S !== 1 || M !== 1)
            do
              if (S--, M--, 0 > M || h[S] !== p[M]) {
                var N = `
` + h[S].replace(" at new ", " at ");
                return r.displayName && N.includes("<anonymous>") && (N = N.replace("<anonymous>", r.displayName)), N;
              }
            while (1 <= S && 0 <= M);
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
        return r = ze(r.type, !1), r;
      case 11:
        return r = ze(r.type.render, !1), r;
      case 1:
        return r = ze(r.type, !0), r;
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
      case Pe:
        return "Suspense";
      case Ve:
        return "SuspenseList";
    }
    if (typeof r == "object") switch (r.$$typeof) {
      case De:
        return (r.displayName || "Context") + ".Consumer";
      case le:
        return (r._context.displayName || "Context") + ".Provider";
      case Me:
        var i = r.render;
        return r = r.displayName, r || (r = i.displayName || i.name || "", r = r !== "" ? "ForwardRef(" + r + ")" : "ForwardRef"), r;
      case qe:
        return i = r.displayName || null, i !== null ? i : Oe(r.type) || "Memo";
      case Ge:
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
  function Ae(r) {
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
  function it(r) {
    var i = Fe(r) ? "checked" : "value", a = Object.getOwnPropertyDescriptor(r.constructor.prototype, i), u = "" + r[i];
    if (!r.hasOwnProperty(i) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var h = a.get, p = a.set;
      return Object.defineProperty(r, i, { configurable: !0, get: function() {
        return h.call(this);
      }, set: function(S) {
        u = "" + S, p.call(this, S);
      } }), Object.defineProperty(r, i, { enumerable: a.enumerable }), { getValue: function() {
        return u;
      }, setValue: function(S) {
        u = "" + S;
      }, stopTracking: function() {
        r._valueTracker = null, delete r[i];
      } };
    }
  }
  function fr(r) {
    r._valueTracker || (r._valueTracker = it(r));
  }
  function fn(r) {
    if (!r) return !1;
    var i = r._valueTracker;
    if (!i) return !0;
    var a = i.getValue(), u = "";
    return r && (u = Fe(r) ? r.checked ? "true" : "false" : r.value), r = u, r !== a ? (i.setValue(r), !0) : !1;
  }
  function tr(r) {
    if (r = r || (typeof document < "u" ? document : void 0), typeof r > "u") return null;
    try {
      return r.activeElement || r.body;
    } catch {
      return r.body;
    }
  }
  function Cr(r, i) {
    var a = i.checked;
    return oe({}, i, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: a ?? r._wrapperState.initialChecked });
  }
  function Bn(r, i) {
    var a = i.defaultValue == null ? "" : i.defaultValue, u = i.checked != null ? i.checked : i.defaultChecked;
    a = Ae(i.value != null ? i.value : a), r._wrapperState = { initialChecked: u, initialValue: a, controlled: i.type === "checkbox" || i.type === "radio" ? i.checked != null : i.value != null };
  }
  function On(r, i) {
    i = i.checked, i != null && U(r, "checked", i, !1);
  }
  function Wt(r, i) {
    On(r, i);
    var a = Ae(i.value), u = i.type;
    if (a != null) u === "number" ? (a === 0 && r.value === "" || r.value != a) && (r.value = "" + a) : r.value !== "" + a && (r.value = "" + a);
    else if (u === "submit" || u === "reset") {
      r.removeAttribute("value");
      return;
    }
    i.hasOwnProperty("value") ? Fr(r, i.type, a) : i.hasOwnProperty("defaultValue") && Fr(r, i.type, Ae(i.defaultValue)), i.checked == null && i.defaultChecked != null && (r.defaultChecked = !!i.defaultChecked);
  }
  function Zr(r, i, a) {
    if (i.hasOwnProperty("value") || i.hasOwnProperty("defaultValue")) {
      var u = i.type;
      if (!(u !== "submit" && u !== "reset" || i.value !== void 0 && i.value !== null)) return;
      i = "" + r._wrapperState.initialValue, a || i === r.value || (r.value = i), r.defaultValue = i;
    }
    a = r.name, a !== "" && (r.name = ""), r.defaultChecked = !!r._wrapperState.initialChecked, a !== "" && (r.name = a);
  }
  function Fr(r, i, a) {
    (i !== "number" || tr(r.ownerDocument) !== r) && (a == null ? r.defaultValue = "" + r._wrapperState.initialValue : r.defaultValue !== "" + a && (r.defaultValue = "" + a));
  }
  var Gt = Array.isArray;
  function Tr(r, i, a, u) {
    if (r = r.options, i) {
      i = {};
      for (var h = 0; h < a.length; h++) i["$" + a[h]] = !0;
      for (a = 0; a < r.length; a++) h = i.hasOwnProperty("$" + r[a].value), r[a].selected !== h && (r[a].selected = h), h && u && (r[a].defaultSelected = !0);
    } else {
      for (a = "" + Ae(a), i = null, h = 0; h < r.length; h++) {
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
  function Jr(r, i) {
    var a = i.value;
    if (a == null) {
      if (a = i.children, i = i.defaultValue, a != null) {
        if (i != null) throw Error(n(92));
        if (Gt(a)) {
          if (1 < a.length) throw Error(n(93));
          a = a[0];
        }
        i = a;
      }
      i == null && (i = ""), a = i;
    }
    r._wrapperState = { initialValue: Ae(a) };
  }
  function bi(r, i) {
    var a = Ae(i.value), u = Ae(i.defaultValue);
    a != null && (a = "" + a, a !== r.value && (r.value = a), i.defaultValue == null && r.defaultValue !== a && (r.defaultValue = a)), u != null && (r.defaultValue = "" + u);
  }
  function mn(r) {
    var i = r.textContent;
    i === r._wrapperState.initialValue && i !== "" && i !== null && (r.value = i);
  }
  function Si(r) {
    switch (r) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ki(r, i) {
    return r == null || r === "http://www.w3.org/1999/xhtml" ? Si(i) : r === "http://www.w3.org/2000/svg" && i === "foreignObject" ? "http://www.w3.org/1999/xhtml" : r;
  }
  var Mr, Vr = (function(r) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(i, a, u, h) {
      MSApp.execUnsafeLocalFunction(function() {
        return r(i, a, u, h);
      });
    } : r;
  })(function(r, i) {
    if (r.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in r) r.innerHTML = i;
    else {
      for (Mr = Mr || document.createElement("div"), Mr.innerHTML = "<svg>" + i.valueOf().toString() + "</svg>", i = Mr.firstChild; r.firstChild; ) r.removeChild(r.firstChild);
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
  }, a0 = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Vn).forEach(function(r) {
    a0.forEach(function(i) {
      i = i + r.charAt(0).toUpperCase() + r.substring(1), Vn[i] = Vn[r];
    });
  });
  function _s(r, i, a) {
    return i == null || typeof i == "boolean" || i === "" ? "" : a || typeof i != "number" || i === 0 || Vn.hasOwnProperty(r) && Vn[r] ? ("" + i).trim() : i + "px";
  }
  function vt(r, i) {
    r = r.style;
    for (var a in i) if (i.hasOwnProperty(a)) {
      var u = a.indexOf("--") === 0, h = _s(a, i[a], u);
      a === "float" && (a = "cssFloat"), u ? r.setProperty(a, h) : r[a] = h;
    }
  }
  var Zi = oe({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Us(r, i) {
    if (i) {
      if (Zi[r] && (i.children != null || i.dangerouslySetInnerHTML != null)) throw Error(n(137, r));
      if (i.dangerouslySetInnerHTML != null) {
        if (i.children != null) throw Error(n(60));
        if (typeof i.dangerouslySetInnerHTML != "object" || !("__html" in i.dangerouslySetInnerHTML)) throw Error(n(61));
      }
      if (i.style != null && typeof i.style != "object") throw Error(n(62));
    }
  }
  function Ws(r, i) {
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
  var Gs = null;
  function Ar(r) {
    return r = r.target || r.srcElement || window, r.correspondingUseElement && (r = r.correspondingUseElement), r.nodeType === 3 ? r.parentNode : r;
  }
  var Ze = null, pn = null, vn = null;
  function qn(r) {
    if (r = ya(r)) {
      if (typeof Ze != "function") throw Error(n(280));
      var i = r.stateNode;
      i && (i = A0(i), Ze(r.stateNode, r.type, i));
    }
  }
  function o0(r) {
    pn ? vn ? vn.push(r) : vn = [r] : pn = r;
  }
  function l0() {
    if (pn) {
      var r = pn, i = vn;
      if (vn = pn = null, qn(r), i) for (r = 0; r < i.length; r++) qn(i[r]);
    }
  }
  function u0(r, i) {
    return r(i);
  }
  function Ys() {
  }
  var Ks = !1;
  function Xs(r, i, a) {
    if (Ks) return r(i, a);
    Ks = !0;
    try {
      return u0(r, i, a);
    } finally {
      Ks = !1, (pn !== null || vn !== null) && (Ys(), l0());
    }
  }
  function Hn(r, i) {
    var a = r.stateNode;
    if (a === null) return null;
    var u = A0(a);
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
    var Ti = {};
    Object.defineProperty(Ti, "passive", { get: function() {
      Ci = !0;
    } }), window.addEventListener("test", Ti, Ti), window.removeEventListener("test", Ti, Ti);
  } catch {
    Ci = !1;
  }
  function yl(r, i, a, u, h, p, S, M, N) {
    var $ = Array.prototype.slice.call(arguments, 3);
    try {
      i.apply(a, $);
    } catch (X) {
      this.onError(X);
    }
  }
  var Mi = !1, Ji = null, es = !1, Qs = null, xl = { onError: function(r) {
    Mi = !0, Ji = r;
  } };
  function Zs(r, i, a, u, h, p, S, M, N) {
    Mi = !1, Ji = null, yl.apply(xl, arguments);
  }
  function Js(r, i, a, u, h, p, S, M, N) {
    if (Zs.apply(this, arguments), Mi) {
      if (Mi) {
        var $ = Ji;
        Mi = !1, Ji = null;
      } else throw Error(n(198));
      es || (es = !0, Qs = $);
    }
  }
  function gn(r) {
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
  function c0(r) {
    if (r.tag === 13) {
      var i = r.memoizedState;
      if (i === null && (r = r.alternate, r !== null && (i = r.memoizedState)), i !== null) return i.dehydrated;
    }
    return null;
  }
  function d0(r) {
    if (gn(r) !== r) throw Error(n(188));
  }
  function wl(r) {
    var i = r.alternate;
    if (!i) {
      if (i = gn(r), i === null) throw Error(n(188));
      return i !== r ? null : r;
    }
    for (var a = r, u = i; ; ) {
      var h = a.return;
      if (h === null) break;
      var p = h.alternate;
      if (p === null) {
        if (u = h.return, u !== null) {
          a = u;
          continue;
        }
        break;
      }
      if (h.child === p.child) {
        for (p = h.child; p; ) {
          if (p === a) return d0(h), r;
          if (p === u) return d0(h), i;
          p = p.sibling;
        }
        throw Error(n(188));
      }
      if (a.return !== u.return) a = h, u = p;
      else {
        for (var S = !1, M = h.child; M; ) {
          if (M === a) {
            S = !0, a = h, u = p;
            break;
          }
          if (M === u) {
            S = !0, u = h, a = p;
            break;
          }
          M = M.sibling;
        }
        if (!S) {
          for (M = p.child; M; ) {
            if (M === a) {
              S = !0, a = p, u = h;
              break;
            }
            if (M === u) {
              S = !0, u = p, a = h;
              break;
            }
            M = M.sibling;
          }
          if (!S) throw Error(n(189));
        }
      }
      if (a.alternate !== u) throw Error(n(190));
    }
    if (a.tag !== 3) throw Error(n(188));
    return a.stateNode.current === a ? r : i;
  }
  function ea(r) {
    return r = wl(r), r !== null ? G(r) : null;
  }
  function G(r) {
    if (r.tag === 5 || r.tag === 6) return r;
    for (r = r.child; r !== null; ) {
      var i = G(r);
      if (i !== null) return i;
      r = r.sibling;
    }
    return null;
  }
  var ve = e.unstable_scheduleCallback, Ye = e.unstable_cancelCallback, He = e.unstable_shouldYield, st = e.unstable_requestPaint, Ne = e.unstable_now, Je = e.unstable_getCurrentPriorityLevel, rr = e.unstable_ImmediatePriority, qr = e.unstable_UserBlockingPriority, ft = e.unstable_NormalPriority, Et = e.unstable_LowPriority, nr = e.unstable_IdlePriority, Dt = null, Pt = null;
  function Hr(r) {
    if (Pt && typeof Pt.onCommitFiberRoot == "function") try {
      Pt.onCommitFiberRoot(Dt, r, void 0, (r.current.flags & 128) === 128);
    } catch {
    }
  }
  var Vt = Math.clz32 ? Math.clz32 : Sl, bl = Math.log, ts = Math.LN2;
  function Sl(r) {
    return r >>>= 0, r === 0 ? 32 : 31 - (bl(r) / ts | 0) | 0;
  }
  var yn = 64, zr = 4194304;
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
  function zi(r, i) {
    var a = r.pendingLanes;
    if (a === 0) return 0;
    var u = 0, h = r.suspendedLanes, p = r.pingedLanes, S = a & 268435455;
    if (S !== 0) {
      var M = S & ~h;
      M !== 0 ? u = Ai(M) : (p &= S, p !== 0 && (u = Ai(p)));
    } else S = a & ~h, S !== 0 ? u = Ai(S) : p !== 0 && (u = Ai(p));
    if (u === 0) return 0;
    if (i !== 0 && i !== u && (i & h) === 0 && (h = u & -u, p = i & -i, h >= p || h === 16 && (p & 4194240) !== 0)) return i;
    if ((u & 4) !== 0 && (u |= a & 16), i = r.entangledLanes, i !== 0) for (r = r.entanglements, i &= u; 0 < i; ) a = 31 - Vt(i), h = 1 << a, u |= r[a], i &= ~h;
    return u;
  }
  function rs(r, i) {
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
  function U3(r, i) {
    for (var a = r.suspendedLanes, u = r.pingedLanes, h = r.expirationTimes, p = r.pendingLanes; 0 < p; ) {
      var S = 31 - Vt(p), M = 1 << S, N = h[S];
      N === -1 ? ((M & a) === 0 || (M & u) !== 0) && (h[S] = rs(M, i)) : N <= i && (r.expiredLanes |= M), p &= ~M;
    }
  }
  function kl(r) {
    return r = r.pendingLanes & -1073741825, r !== 0 ? r : r & 1073741824 ? 1073741824 : 0;
  }
  function Nd() {
    var r = yn;
    return yn <<= 1, (yn & 4194240) === 0 && (yn = 64), r;
  }
  function Cl(r) {
    for (var i = [], a = 0; 31 > a; a++) i.push(r);
    return i;
  }
  function ta(r, i, a) {
    r.pendingLanes |= i, i !== 536870912 && (r.suspendedLanes = 0, r.pingedLanes = 0), r = r.eventTimes, i = 31 - Vt(i), r[i] = a;
  }
  function W3(r, i) {
    var a = r.pendingLanes & ~i;
    r.pendingLanes = i, r.suspendedLanes = 0, r.pingedLanes = 0, r.expiredLanes &= i, r.mutableReadLanes &= i, r.entangledLanes &= i, i = r.entanglements;
    var u = r.eventTimes;
    for (r = r.expirationTimes; 0 < a; ) {
      var h = 31 - Vt(a), p = 1 << h;
      i[h] = 0, u[h] = -1, r[h] = -1, a &= ~p;
    }
  }
  function Tl(r, i) {
    var a = r.entangledLanes |= i;
    for (r = r.entanglements; a; ) {
      var u = 31 - Vt(a), h = 1 << u;
      h & i | r[u] & i && (r[u] |= i), a &= ~h;
    }
  }
  var Ke = 0;
  function jd(r) {
    return r &= -r, 1 < r ? 4 < r ? (r & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Rd, Ml, Ld, Id, Bd, Al = !1, h0 = [], $n = null, _n = null, Un = null, ra = /* @__PURE__ */ new Map(), na = /* @__PURE__ */ new Map(), Wn = [], G3 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Od(r, i) {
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
        ra.delete(i.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        na.delete(i.pointerId);
    }
  }
  function ia(r, i, a, u, h, p) {
    return r === null || r.nativeEvent !== p ? (r = { blockedOn: i, domEventName: a, eventSystemFlags: u, nativeEvent: p, targetContainers: [h] }, i !== null && (i = ya(i), i !== null && Ml(i)), r) : (r.eventSystemFlags |= u, i = r.targetContainers, h !== null && i.indexOf(h) === -1 && i.push(h), r);
  }
  function Y3(r, i, a, u, h) {
    switch (i) {
      case "focusin":
        return $n = ia($n, r, i, a, u, h), !0;
      case "dragenter":
        return _n = ia(_n, r, i, a, u, h), !0;
      case "mouseover":
        return Un = ia(Un, r, i, a, u, h), !0;
      case "pointerover":
        var p = h.pointerId;
        return ra.set(p, ia(ra.get(p) || null, r, i, a, u, h)), !0;
      case "gotpointercapture":
        return p = h.pointerId, na.set(p, ia(na.get(p) || null, r, i, a, u, h)), !0;
    }
    return !1;
  }
  function Fd(r) {
    var i = Ei(r.target);
    if (i !== null) {
      var a = gn(i);
      if (a !== null) {
        if (i = a.tag, i === 13) {
          if (i = c0(a), i !== null) {
            r.blockedOn = i, Bd(r.priority, function() {
              Ld(a);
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
  function f0(r) {
    if (r.blockedOn !== null) return !1;
    for (var i = r.targetContainers; 0 < i.length; ) {
      var a = El(r.domEventName, r.eventSystemFlags, i[0], r.nativeEvent);
      if (a === null) {
        a = r.nativeEvent;
        var u = new a.constructor(a.type, a);
        Gs = u, a.target.dispatchEvent(u), Gs = null;
      } else return i = ya(a), i !== null && Ml(i), r.blockedOn = a, !1;
      i.shift();
    }
    return !0;
  }
  function Vd(r, i, a) {
    f0(r) && a.delete(i);
  }
  function K3() {
    Al = !1, $n !== null && f0($n) && ($n = null), _n !== null && f0(_n) && (_n = null), Un !== null && f0(Un) && (Un = null), ra.forEach(Vd), na.forEach(Vd);
  }
  function sa(r, i) {
    r.blockedOn === i && (r.blockedOn = null, Al || (Al = !0, e.unstable_scheduleCallback(e.unstable_NormalPriority, K3)));
  }
  function aa(r) {
    function i(h) {
      return sa(h, r);
    }
    if (0 < h0.length) {
      sa(h0[0], r);
      for (var a = 1; a < h0.length; a++) {
        var u = h0[a];
        u.blockedOn === r && (u.blockedOn = null);
      }
    }
    for ($n !== null && sa($n, r), _n !== null && sa(_n, r), Un !== null && sa(Un, r), ra.forEach(i), na.forEach(i), a = 0; a < Wn.length; a++) u = Wn[a], u.blockedOn === r && (u.blockedOn = null);
    for (; 0 < Wn.length && (a = Wn[0], a.blockedOn === null); ) Fd(a), a.blockedOn === null && Wn.shift();
  }
  var ns = _.ReactCurrentBatchConfig, m0 = !0;
  function X3(r, i, a, u) {
    var h = Ke, p = ns.transition;
    ns.transition = null;
    try {
      Ke = 1, zl(r, i, a, u);
    } finally {
      Ke = h, ns.transition = p;
    }
  }
  function Q3(r, i, a, u) {
    var h = Ke, p = ns.transition;
    ns.transition = null;
    try {
      Ke = 4, zl(r, i, a, u);
    } finally {
      Ke = h, ns.transition = p;
    }
  }
  function zl(r, i, a, u) {
    if (m0) {
      var h = El(r, i, a, u);
      if (h === null) Wl(r, i, u, p0, a), Od(r, u);
      else if (Y3(h, r, i, a, u)) u.stopPropagation();
      else if (Od(r, u), i & 4 && -1 < G3.indexOf(r)) {
        for (; h !== null; ) {
          var p = ya(h);
          if (p !== null && Rd(p), p = El(r, i, a, u), p === null && Wl(r, i, u, p0, a), p === h) break;
          h = p;
        }
        h !== null && u.stopPropagation();
      } else Wl(r, i, u, null, a);
    }
  }
  var p0 = null;
  function El(r, i, a, u) {
    if (p0 = null, r = Ar(u), r = Ei(r), r !== null) if (i = gn(r), i === null) r = null;
    else if (a = i.tag, a === 13) {
      if (r = c0(i), r !== null) return r;
      r = null;
    } else if (a === 3) {
      if (i.stateNode.current.memoizedState.isDehydrated) return i.tag === 3 ? i.stateNode.containerInfo : null;
      r = null;
    } else i !== r && (r = null);
    return p0 = r, null;
  }
  function qd(r) {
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
        switch (Je()) {
          case rr:
            return 1;
          case qr:
            return 4;
          case ft:
          case Et:
            return 16;
          case nr:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Gn = null, Dl = null, v0 = null;
  function Hd() {
    if (v0) return v0;
    var r, i = Dl, a = i.length, u, h = "value" in Gn ? Gn.value : Gn.textContent, p = h.length;
    for (r = 0; r < a && i[r] === h[r]; r++) ;
    var S = a - r;
    for (u = 1; u <= S && i[a - u] === h[p - u]; u++) ;
    return v0 = h.slice(r, 1 < u ? 1 - u : void 0);
  }
  function g0(r) {
    var i = r.keyCode;
    return "charCode" in r ? (r = r.charCode, r === 0 && i === 13 && (r = 13)) : r = i, r === 10 && (r = 13), 32 <= r || r === 13 ? r : 0;
  }
  function y0() {
    return !0;
  }
  function $d() {
    return !1;
  }
  function mr(r) {
    function i(a, u, h, p, S) {
      this._reactName = a, this._targetInst = h, this.type = u, this.nativeEvent = p, this.target = S, this.currentTarget = null;
      for (var M in r) r.hasOwnProperty(M) && (a = r[M], this[M] = a ? a(p) : p[M]);
      return this.isDefaultPrevented = (p.defaultPrevented != null ? p.defaultPrevented : p.returnValue === !1) ? y0 : $d, this.isPropagationStopped = $d, this;
    }
    return oe(i.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var a = this.nativeEvent;
      a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = y0);
    }, stopPropagation: function() {
      var a = this.nativeEvent;
      a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = y0);
    }, persist: function() {
    }, isPersistent: y0 }), i;
  }
  var is = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(r) {
    return r.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Pl = mr(is), oa = oe({}, is, { view: 0, detail: 0 }), Z3 = mr(oa), Nl, jl, la, x0 = oe({}, oa, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ll, button: 0, buttons: 0, relatedTarget: function(r) {
    return r.relatedTarget === void 0 ? r.fromElement === r.srcElement ? r.toElement : r.fromElement : r.relatedTarget;
  }, movementX: function(r) {
    return "movementX" in r ? r.movementX : (r !== la && (la && r.type === "mousemove" ? (Nl = r.screenX - la.screenX, jl = r.screenY - la.screenY) : jl = Nl = 0, la = r), Nl);
  }, movementY: function(r) {
    return "movementY" in r ? r.movementY : jl;
  } }), _d = mr(x0), J3 = oe({}, x0, { dataTransfer: 0 }), e6 = mr(J3), t6 = oe({}, oa, { relatedTarget: 0 }), Rl = mr(t6), r6 = oe({}, is, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), n6 = mr(r6), i6 = oe({}, is, { clipboardData: function(r) {
    return "clipboardData" in r ? r.clipboardData : window.clipboardData;
  } }), s6 = mr(i6), a6 = oe({}, is, { data: 0 }), Ud = mr(a6), o6 = {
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
  }, l6 = {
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
  }, u6 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function c6(r) {
    var i = this.nativeEvent;
    return i.getModifierState ? i.getModifierState(r) : (r = u6[r]) ? !!i[r] : !1;
  }
  function Ll() {
    return c6;
  }
  var d6 = oe({}, oa, { key: function(r) {
    if (r.key) {
      var i = o6[r.key] || r.key;
      if (i !== "Unidentified") return i;
    }
    return r.type === "keypress" ? (r = g0(r), r === 13 ? "Enter" : String.fromCharCode(r)) : r.type === "keydown" || r.type === "keyup" ? l6[r.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ll, charCode: function(r) {
    return r.type === "keypress" ? g0(r) : 0;
  }, keyCode: function(r) {
    return r.type === "keydown" || r.type === "keyup" ? r.keyCode : 0;
  }, which: function(r) {
    return r.type === "keypress" ? g0(r) : r.type === "keydown" || r.type === "keyup" ? r.keyCode : 0;
  } }), h6 = mr(d6), f6 = oe({}, x0, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Wd = mr(f6), m6 = oe({}, oa, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ll }), p6 = mr(m6), v6 = oe({}, is, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), g6 = mr(v6), y6 = oe({}, x0, {
    deltaX: function(r) {
      return "deltaX" in r ? r.deltaX : "wheelDeltaX" in r ? -r.wheelDeltaX : 0;
    },
    deltaY: function(r) {
      return "deltaY" in r ? r.deltaY : "wheelDeltaY" in r ? -r.wheelDeltaY : "wheelDelta" in r ? -r.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), x6 = mr(y6), w6 = [9, 13, 27, 32], Il = d && "CompositionEvent" in window, ua = null;
  d && "documentMode" in document && (ua = document.documentMode);
  var b6 = d && "TextEvent" in window && !ua, Gd = d && (!Il || ua && 8 < ua && 11 >= ua), Yd = " ", Kd = !1;
  function Xd(r, i) {
    switch (r) {
      case "keyup":
        return w6.indexOf(i.keyCode) !== -1;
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
  function Qd(r) {
    return r = r.detail, typeof r == "object" && "data" in r ? r.data : null;
  }
  var ss = !1;
  function S6(r, i) {
    switch (r) {
      case "compositionend":
        return Qd(i);
      case "keypress":
        return i.which !== 32 ? null : (Kd = !0, Yd);
      case "textInput":
        return r = i.data, r === Yd && Kd ? null : r;
      default:
        return null;
    }
  }
  function k6(r, i) {
    if (ss) return r === "compositionend" || !Il && Xd(r, i) ? (r = Hd(), v0 = Dl = Gn = null, ss = !1, r) : null;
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
        return Gd && i.locale !== "ko" ? null : i.data;
      default:
        return null;
    }
  }
  var C6 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Zd(r) {
    var i = r && r.nodeName && r.nodeName.toLowerCase();
    return i === "input" ? !!C6[r.type] : i === "textarea";
  }
  function Jd(r, i, a, u) {
    o0(u), i = C0(i, "onChange"), 0 < i.length && (a = new Pl("onChange", "change", null, a, u), r.push({ event: a, listeners: i }));
  }
  var ca = null, da = null;
  function T6(r) {
    gh(r, 0);
  }
  function w0(r) {
    var i = cs(r);
    if (fn(i)) return r;
  }
  function M6(r, i) {
    if (r === "change") return i;
  }
  var eh = !1;
  if (d) {
    var Bl;
    if (d) {
      var Ol = "oninput" in document;
      if (!Ol) {
        var th = document.createElement("div");
        th.setAttribute("oninput", "return;"), Ol = typeof th.oninput == "function";
      }
      Bl = Ol;
    } else Bl = !1;
    eh = Bl && (!document.documentMode || 9 < document.documentMode);
  }
  function rh() {
    ca && (ca.detachEvent("onpropertychange", nh), da = ca = null);
  }
  function nh(r) {
    if (r.propertyName === "value" && w0(da)) {
      var i = [];
      Jd(i, da, r, Ar(r)), Xs(T6, i);
    }
  }
  function A6(r, i, a) {
    r === "focusin" ? (rh(), ca = i, da = a, ca.attachEvent("onpropertychange", nh)) : r === "focusout" && rh();
  }
  function z6(r) {
    if (r === "selectionchange" || r === "keyup" || r === "keydown") return w0(da);
  }
  function E6(r, i) {
    if (r === "click") return w0(i);
  }
  function D6(r, i) {
    if (r === "input" || r === "change") return w0(i);
  }
  function P6(r, i) {
    return r === i && (r !== 0 || 1 / r === 1 / i) || r !== r && i !== i;
  }
  var $r = typeof Object.is == "function" ? Object.is : P6;
  function ha(r, i) {
    if ($r(r, i)) return !0;
    if (typeof r != "object" || r === null || typeof i != "object" || i === null) return !1;
    var a = Object.keys(r), u = Object.keys(i);
    if (a.length !== u.length) return !1;
    for (u = 0; u < a.length; u++) {
      var h = a[u];
      if (!m.call(i, h) || !$r(r[h], i[h])) return !1;
    }
    return !0;
  }
  function ih(r) {
    for (; r && r.firstChild; ) r = r.firstChild;
    return r;
  }
  function sh(r, i) {
    var a = ih(r);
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
      a = ih(a);
    }
  }
  function ah(r, i) {
    return r && i ? r === i ? !0 : r && r.nodeType === 3 ? !1 : i && i.nodeType === 3 ? ah(r, i.parentNode) : "contains" in r ? r.contains(i) : r.compareDocumentPosition ? !!(r.compareDocumentPosition(i) & 16) : !1 : !1;
  }
  function oh() {
    for (var r = window, i = tr(); i instanceof r.HTMLIFrameElement; ) {
      try {
        var a = typeof i.contentWindow.location.href == "string";
      } catch {
        a = !1;
      }
      if (a) r = i.contentWindow;
      else break;
      i = tr(r.document);
    }
    return i;
  }
  function Fl(r) {
    var i = r && r.nodeName && r.nodeName.toLowerCase();
    return i && (i === "input" && (r.type === "text" || r.type === "search" || r.type === "tel" || r.type === "url" || r.type === "password") || i === "textarea" || r.contentEditable === "true");
  }
  function N6(r) {
    var i = oh(), a = r.focusedElem, u = r.selectionRange;
    if (i !== a && a && a.ownerDocument && ah(a.ownerDocument.documentElement, a)) {
      if (u !== null && Fl(a)) {
        if (i = u.start, r = u.end, r === void 0 && (r = i), "selectionStart" in a) a.selectionStart = i, a.selectionEnd = Math.min(r, a.value.length);
        else if (r = (i = a.ownerDocument || document) && i.defaultView || window, r.getSelection) {
          r = r.getSelection();
          var h = a.textContent.length, p = Math.min(u.start, h);
          u = u.end === void 0 ? p : Math.min(u.end, h), !r.extend && p > u && (h = u, u = p, p = h), h = sh(a, p);
          var S = sh(
            a,
            u
          );
          h && S && (r.rangeCount !== 1 || r.anchorNode !== h.node || r.anchorOffset !== h.offset || r.focusNode !== S.node || r.focusOffset !== S.offset) && (i = i.createRange(), i.setStart(h.node, h.offset), r.removeAllRanges(), p > u ? (r.addRange(i), r.extend(S.node, S.offset)) : (i.setEnd(S.node, S.offset), r.addRange(i)));
        }
      }
      for (i = [], r = a; r = r.parentNode; ) r.nodeType === 1 && i.push({ element: r, left: r.scrollLeft, top: r.scrollTop });
      for (typeof a.focus == "function" && a.focus(), a = 0; a < i.length; a++) r = i[a], r.element.scrollLeft = r.left, r.element.scrollTop = r.top;
    }
  }
  var j6 = d && "documentMode" in document && 11 >= document.documentMode, as = null, Vl = null, fa = null, ql = !1;
  function lh(r, i, a) {
    var u = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
    ql || as == null || as !== tr(u) || (u = as, "selectionStart" in u && Fl(u) ? u = { start: u.selectionStart, end: u.selectionEnd } : (u = (u.ownerDocument && u.ownerDocument.defaultView || window).getSelection(), u = { anchorNode: u.anchorNode, anchorOffset: u.anchorOffset, focusNode: u.focusNode, focusOffset: u.focusOffset }), fa && ha(fa, u) || (fa = u, u = C0(Vl, "onSelect"), 0 < u.length && (i = new Pl("onSelect", "select", null, i, a), r.push({ event: i, listeners: u }), i.target = as)));
  }
  function b0(r, i) {
    var a = {};
    return a[r.toLowerCase()] = i.toLowerCase(), a["Webkit" + r] = "webkit" + i, a["Moz" + r] = "moz" + i, a;
  }
  var os = { animationend: b0("Animation", "AnimationEnd"), animationiteration: b0("Animation", "AnimationIteration"), animationstart: b0("Animation", "AnimationStart"), transitionend: b0("Transition", "TransitionEnd") }, Hl = {}, uh = {};
  d && (uh = document.createElement("div").style, "AnimationEvent" in window || (delete os.animationend.animation, delete os.animationiteration.animation, delete os.animationstart.animation), "TransitionEvent" in window || delete os.transitionend.transition);
  function S0(r) {
    if (Hl[r]) return Hl[r];
    if (!os[r]) return r;
    var i = os[r], a;
    for (a in i) if (i.hasOwnProperty(a) && a in uh) return Hl[r] = i[a];
    return r;
  }
  var ch = S0("animationend"), dh = S0("animationiteration"), hh = S0("animationstart"), fh = S0("transitionend"), mh = /* @__PURE__ */ new Map(), ph = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Yn(r, i) {
    mh.set(r, i), l(i, [r]);
  }
  for (var $l = 0; $l < ph.length; $l++) {
    var _l = ph[$l], R6 = _l.toLowerCase(), L6 = _l[0].toUpperCase() + _l.slice(1);
    Yn(R6, "on" + L6);
  }
  Yn(ch, "onAnimationEnd"), Yn(dh, "onAnimationIteration"), Yn(hh, "onAnimationStart"), Yn("dblclick", "onDoubleClick"), Yn("focusin", "onFocus"), Yn("focusout", "onBlur"), Yn(fh, "onTransitionEnd"), c("onMouseEnter", ["mouseout", "mouseover"]), c("onMouseLeave", ["mouseout", "mouseover"]), c("onPointerEnter", ["pointerout", "pointerover"]), c("onPointerLeave", ["pointerout", "pointerover"]), l("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), l("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), l("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), l("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), l("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), l("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var ma = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), I6 = new Set("cancel close invalid load scroll toggle".split(" ").concat(ma));
  function vh(r, i, a) {
    var u = r.type || "unknown-event";
    r.currentTarget = a, Js(u, i, void 0, r), r.currentTarget = null;
  }
  function gh(r, i) {
    i = (i & 4) !== 0;
    for (var a = 0; a < r.length; a++) {
      var u = r[a], h = u.event;
      u = u.listeners;
      e: {
        var p = void 0;
        if (i) for (var S = u.length - 1; 0 <= S; S--) {
          var M = u[S], N = M.instance, $ = M.currentTarget;
          if (M = M.listener, N !== p && h.isPropagationStopped()) break e;
          vh(h, M, $), p = N;
        }
        else for (S = 0; S < u.length; S++) {
          if (M = u[S], N = M.instance, $ = M.currentTarget, M = M.listener, N !== p && h.isPropagationStopped()) break e;
          vh(h, M, $), p = N;
        }
      }
    }
    if (es) throw r = Qs, es = !1, Qs = null, r;
  }
  function rt(r, i) {
    var a = i[Zl];
    a === void 0 && (a = i[Zl] = /* @__PURE__ */ new Set());
    var u = r + "__bubble";
    a.has(u) || (yh(i, r, 2, !1), a.add(u));
  }
  function Ul(r, i, a) {
    var u = 0;
    i && (u |= 4), yh(a, r, u, i);
  }
  var k0 = "_reactListening" + Math.random().toString(36).slice(2);
  function pa(r) {
    if (!r[k0]) {
      r[k0] = !0, s.forEach(function(a) {
        a !== "selectionchange" && (I6.has(a) || Ul(a, !1, r), Ul(a, !0, r));
      });
      var i = r.nodeType === 9 ? r : r.ownerDocument;
      i === null || i[k0] || (i[k0] = !0, Ul("selectionchange", !1, i));
    }
  }
  function yh(r, i, a, u) {
    switch (qd(i)) {
      case 1:
        var h = X3;
        break;
      case 4:
        h = Q3;
        break;
      default:
        h = zl;
    }
    a = h.bind(null, i, a, r), h = void 0, !Ci || i !== "touchstart" && i !== "touchmove" && i !== "wheel" || (h = !0), u ? h !== void 0 ? r.addEventListener(i, a, { capture: !0, passive: h }) : r.addEventListener(i, a, !0) : h !== void 0 ? r.addEventListener(i, a, { passive: h }) : r.addEventListener(i, a, !1);
  }
  function Wl(r, i, a, u, h) {
    var p = u;
    if ((i & 1) === 0 && (i & 2) === 0 && u !== null) e: for (; ; ) {
      if (u === null) return;
      var S = u.tag;
      if (S === 3 || S === 4) {
        var M = u.stateNode.containerInfo;
        if (M === h || M.nodeType === 8 && M.parentNode === h) break;
        if (S === 4) for (S = u.return; S !== null; ) {
          var N = S.tag;
          if ((N === 3 || N === 4) && (N = S.stateNode.containerInfo, N === h || N.nodeType === 8 && N.parentNode === h)) return;
          S = S.return;
        }
        for (; M !== null; ) {
          if (S = Ei(M), S === null) return;
          if (N = S.tag, N === 5 || N === 6) {
            u = p = S;
            continue e;
          }
          M = M.parentNode;
        }
      }
      u = u.return;
    }
    Xs(function() {
      var $ = p, X = Ar(a), J = [];
      e: {
        var K = mh.get(r);
        if (K !== void 0) {
          var ce = Pl, fe = r;
          switch (r) {
            case "keypress":
              if (g0(a) === 0) break e;
            case "keydown":
            case "keyup":
              ce = h6;
              break;
            case "focusin":
              fe = "focus", ce = Rl;
              break;
            case "focusout":
              fe = "blur", ce = Rl;
              break;
            case "beforeblur":
            case "afterblur":
              ce = Rl;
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
              ce = _d;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ce = e6;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ce = p6;
              break;
            case ch:
            case dh:
            case hh:
              ce = n6;
              break;
            case fh:
              ce = g6;
              break;
            case "scroll":
              ce = Z3;
              break;
            case "wheel":
              ce = x6;
              break;
            case "copy":
            case "cut":
            case "paste":
              ce = s6;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ce = Wd;
          }
          var ge = (i & 4) !== 0, gt = !ge && r === "scroll", B = ge ? K !== null ? K + "Capture" : null : K;
          ge = [];
          for (var R = $, F; R !== null; ) {
            F = R;
            var ie = F.stateNode;
            if (F.tag === 5 && ie !== null && (F = ie, B !== null && (ie = Hn(R, B), ie != null && ge.push(va(R, ie, F)))), gt) break;
            R = R.return;
          }
          0 < ge.length && (K = new ce(K, fe, null, a, X), J.push({ event: K, listeners: ge }));
        }
      }
      if ((i & 7) === 0) {
        e: {
          if (K = r === "mouseover" || r === "pointerover", ce = r === "mouseout" || r === "pointerout", K && a !== Gs && (fe = a.relatedTarget || a.fromElement) && (Ei(fe) || fe[xn])) break e;
          if ((ce || K) && (K = X.window === X ? X : (K = X.ownerDocument) ? K.defaultView || K.parentWindow : window, ce ? (fe = a.relatedTarget || a.toElement, ce = $, fe = fe ? Ei(fe) : null, fe !== null && (gt = gn(fe), fe !== gt || fe.tag !== 5 && fe.tag !== 6) && (fe = null)) : (ce = null, fe = $), ce !== fe)) {
            if (ge = _d, ie = "onMouseLeave", B = "onMouseEnter", R = "mouse", (r === "pointerout" || r === "pointerover") && (ge = Wd, ie = "onPointerLeave", B = "onPointerEnter", R = "pointer"), gt = ce == null ? K : cs(ce), F = fe == null ? K : cs(fe), K = new ge(ie, R + "leave", ce, a, X), K.target = gt, K.relatedTarget = F, ie = null, Ei(X) === $ && (ge = new ge(B, R + "enter", fe, a, X), ge.target = F, ge.relatedTarget = gt, ie = ge), gt = ie, ce && fe) t: {
              for (ge = ce, B = fe, R = 0, F = ge; F; F = ls(F)) R++;
              for (F = 0, ie = B; ie; ie = ls(ie)) F++;
              for (; 0 < R - F; ) ge = ls(ge), R--;
              for (; 0 < F - R; ) B = ls(B), F--;
              for (; R--; ) {
                if (ge === B || B !== null && ge === B.alternate) break t;
                ge = ls(ge), B = ls(B);
              }
              ge = null;
            }
            else ge = null;
            ce !== null && xh(J, K, ce, ge, !1), fe !== null && gt !== null && xh(J, gt, fe, ge, !0);
          }
        }
        e: {
          if (K = $ ? cs($) : window, ce = K.nodeName && K.nodeName.toLowerCase(), ce === "select" || ce === "input" && K.type === "file") var ye = M6;
          else if (Zd(K)) if (eh) ye = D6;
          else {
            ye = z6;
            var we = A6;
          }
          else (ce = K.nodeName) && ce.toLowerCase() === "input" && (K.type === "checkbox" || K.type === "radio") && (ye = E6);
          if (ye && (ye = ye(r, $))) {
            Jd(J, ye, a, X);
            break e;
          }
          we && we(r, K, $), r === "focusout" && (we = K._wrapperState) && we.controlled && K.type === "number" && Fr(K, "number", K.value);
        }
        switch (we = $ ? cs($) : window, r) {
          case "focusin":
            (Zd(we) || we.contentEditable === "true") && (as = we, Vl = $, fa = null);
            break;
          case "focusout":
            fa = Vl = as = null;
            break;
          case "mousedown":
            ql = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ql = !1, lh(J, a, X);
            break;
          case "selectionchange":
            if (j6) break;
          case "keydown":
          case "keyup":
            lh(J, a, X);
        }
        var be;
        if (Il) e: {
          switch (r) {
            case "compositionstart":
              var Te = "onCompositionStart";
              break e;
            case "compositionend":
              Te = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Te = "onCompositionUpdate";
              break e;
          }
          Te = void 0;
        }
        else ss ? Xd(r, a) && (Te = "onCompositionEnd") : r === "keydown" && a.keyCode === 229 && (Te = "onCompositionStart");
        Te && (Gd && a.locale !== "ko" && (ss || Te !== "onCompositionStart" ? Te === "onCompositionEnd" && ss && (be = Hd()) : (Gn = X, Dl = "value" in Gn ? Gn.value : Gn.textContent, ss = !0)), we = C0($, Te), 0 < we.length && (Te = new Ud(Te, r, null, a, X), J.push({ event: Te, listeners: we }), be ? Te.data = be : (be = Qd(a), be !== null && (Te.data = be)))), (be = b6 ? S6(r, a) : k6(r, a)) && ($ = C0($, "onBeforeInput"), 0 < $.length && (X = new Ud("onBeforeInput", "beforeinput", null, a, X), J.push({ event: X, listeners: $ }), X.data = be));
      }
      gh(J, i);
    });
  }
  function va(r, i, a) {
    return { instance: r, listener: i, currentTarget: a };
  }
  function C0(r, i) {
    for (var a = i + "Capture", u = []; r !== null; ) {
      var h = r, p = h.stateNode;
      h.tag === 5 && p !== null && (h = p, p = Hn(r, a), p != null && u.unshift(va(r, p, h)), p = Hn(r, i), p != null && u.push(va(r, p, h))), r = r.return;
    }
    return u;
  }
  function ls(r) {
    if (r === null) return null;
    do
      r = r.return;
    while (r && r.tag !== 5);
    return r || null;
  }
  function xh(r, i, a, u, h) {
    for (var p = i._reactName, S = []; a !== null && a !== u; ) {
      var M = a, N = M.alternate, $ = M.stateNode;
      if (N !== null && N === u) break;
      M.tag === 5 && $ !== null && (M = $, h ? (N = Hn(a, p), N != null && S.unshift(va(a, N, M))) : h || (N = Hn(a, p), N != null && S.push(va(a, N, M)))), a = a.return;
    }
    S.length !== 0 && r.push({ event: i, listeners: S });
  }
  var B6 = /\r\n?/g, O6 = /\u0000|\uFFFD/g;
  function wh(r) {
    return (typeof r == "string" ? r : "" + r).replace(B6, `
`).replace(O6, "");
  }
  function T0(r, i, a) {
    if (i = wh(i), wh(r) !== i && a) throw Error(n(425));
  }
  function M0() {
  }
  var Gl = null, Yl = null;
  function Kl(r, i) {
    return r === "textarea" || r === "noscript" || typeof i.children == "string" || typeof i.children == "number" || typeof i.dangerouslySetInnerHTML == "object" && i.dangerouslySetInnerHTML !== null && i.dangerouslySetInnerHTML.__html != null;
  }
  var Xl = typeof setTimeout == "function" ? setTimeout : void 0, F6 = typeof clearTimeout == "function" ? clearTimeout : void 0, bh = typeof Promise == "function" ? Promise : void 0, V6 = typeof queueMicrotask == "function" ? queueMicrotask : typeof bh < "u" ? function(r) {
    return bh.resolve(null).then(r).catch(q6);
  } : Xl;
  function q6(r) {
    setTimeout(function() {
      throw r;
    });
  }
  function Ql(r, i) {
    var a = i, u = 0;
    do {
      var h = a.nextSibling;
      if (r.removeChild(a), h && h.nodeType === 8) if (a = h.data, a === "/$") {
        if (u === 0) {
          r.removeChild(h), aa(i);
          return;
        }
        u--;
      } else a !== "$" && a !== "$?" && a !== "$!" || u++;
      a = h;
    } while (a);
    aa(i);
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
  function Sh(r) {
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
  var us = Math.random().toString(36).slice(2), en = "__reactFiber$" + us, ga = "__reactProps$" + us, xn = "__reactContainer$" + us, Zl = "__reactEvents$" + us, H6 = "__reactListeners$" + us, $6 = "__reactHandles$" + us;
  function Ei(r) {
    var i = r[en];
    if (i) return i;
    for (var a = r.parentNode; a; ) {
      if (i = a[xn] || a[en]) {
        if (a = i.alternate, i.child !== null || a !== null && a.child !== null) for (r = Sh(r); r !== null; ) {
          if (a = r[en]) return a;
          r = Sh(r);
        }
        return i;
      }
      r = a, a = r.parentNode;
    }
    return null;
  }
  function ya(r) {
    return r = r[en] || r[xn], !r || r.tag !== 5 && r.tag !== 6 && r.tag !== 13 && r.tag !== 3 ? null : r;
  }
  function cs(r) {
    if (r.tag === 5 || r.tag === 6) return r.stateNode;
    throw Error(n(33));
  }
  function A0(r) {
    return r[ga] || null;
  }
  var Jl = [], ds = -1;
  function Xn(r) {
    return { current: r };
  }
  function nt(r) {
    0 > ds || (r.current = Jl[ds], Jl[ds] = null, ds--);
  }
  function tt(r, i) {
    ds++, Jl[ds] = r.current, r.current = i;
  }
  var Qn = {}, qt = Xn(Qn), ir = Xn(!1), Di = Qn;
  function hs(r, i) {
    var a = r.type.contextTypes;
    if (!a) return Qn;
    var u = r.stateNode;
    if (u && u.__reactInternalMemoizedUnmaskedChildContext === i) return u.__reactInternalMemoizedMaskedChildContext;
    var h = {}, p;
    for (p in a) h[p] = i[p];
    return u && (r = r.stateNode, r.__reactInternalMemoizedUnmaskedChildContext = i, r.__reactInternalMemoizedMaskedChildContext = h), h;
  }
  function sr(r) {
    return r = r.childContextTypes, r != null;
  }
  function z0() {
    nt(ir), nt(qt);
  }
  function kh(r, i, a) {
    if (qt.current !== Qn) throw Error(n(168));
    tt(qt, i), tt(ir, a);
  }
  function Ch(r, i, a) {
    var u = r.stateNode;
    if (i = i.childContextTypes, typeof u.getChildContext != "function") return a;
    u = u.getChildContext();
    for (var h in u) if (!(h in i)) throw Error(n(108, je(r) || "Unknown", h));
    return oe({}, a, u);
  }
  function E0(r) {
    return r = (r = r.stateNode) && r.__reactInternalMemoizedMergedChildContext || Qn, Di = qt.current, tt(qt, r), tt(ir, ir.current), !0;
  }
  function Th(r, i, a) {
    var u = r.stateNode;
    if (!u) throw Error(n(169));
    a ? (r = Ch(r, i, Di), u.__reactInternalMemoizedMergedChildContext = r, nt(ir), nt(qt), tt(qt, r)) : nt(ir), tt(ir, a);
  }
  var wn = null, D0 = !1, eu = !1;
  function Mh(r) {
    wn === null ? wn = [r] : wn.push(r);
  }
  function _6(r) {
    D0 = !0, Mh(r);
  }
  function Zn() {
    if (!eu && wn !== null) {
      eu = !0;
      var r = 0, i = Ke;
      try {
        var a = wn;
        for (Ke = 1; r < a.length; r++) {
          var u = a[r];
          do
            u = u(!0);
          while (u !== null);
        }
        wn = null, D0 = !1;
      } catch (h) {
        throw wn !== null && (wn = wn.slice(r + 1)), ve(rr, Zn), h;
      } finally {
        Ke = i, eu = !1;
      }
    }
    return null;
  }
  var fs = [], ms = 0, P0 = null, N0 = 0, Er = [], Dr = 0, Pi = null, bn = 1, Sn = "";
  function Ni(r, i) {
    fs[ms++] = N0, fs[ms++] = P0, P0 = r, N0 = i;
  }
  function Ah(r, i, a) {
    Er[Dr++] = bn, Er[Dr++] = Sn, Er[Dr++] = Pi, Pi = r;
    var u = bn;
    r = Sn;
    var h = 32 - Vt(u) - 1;
    u &= ~(1 << h), a += 1;
    var p = 32 - Vt(i) + h;
    if (30 < p) {
      var S = h - h % 5;
      p = (u & (1 << S) - 1).toString(32), u >>= S, h -= S, bn = 1 << 32 - Vt(i) + h | a << h | u, Sn = p + r;
    } else bn = 1 << p | a << h | u, Sn = r;
  }
  function tu(r) {
    r.return !== null && (Ni(r, 1), Ah(r, 1, 0));
  }
  function ru(r) {
    for (; r === P0; ) P0 = fs[--ms], fs[ms] = null, N0 = fs[--ms], fs[ms] = null;
    for (; r === Pi; ) Pi = Er[--Dr], Er[Dr] = null, Sn = Er[--Dr], Er[Dr] = null, bn = Er[--Dr], Er[Dr] = null;
  }
  var pr = null, vr = null, at = !1, _r = null;
  function zh(r, i) {
    var a = Rr(5, null, null, 0);
    a.elementType = "DELETED", a.stateNode = i, a.return = r, i = r.deletions, i === null ? (r.deletions = [a], r.flags |= 16) : i.push(a);
  }
  function Eh(r, i) {
    switch (r.tag) {
      case 5:
        var a = r.type;
        return i = i.nodeType !== 1 || a.toLowerCase() !== i.nodeName.toLowerCase() ? null : i, i !== null ? (r.stateNode = i, pr = r, vr = Kn(i.firstChild), !0) : !1;
      case 6:
        return i = r.pendingProps === "" || i.nodeType !== 3 ? null : i, i !== null ? (r.stateNode = i, pr = r, vr = null, !0) : !1;
      case 13:
        return i = i.nodeType !== 8 ? null : i, i !== null ? (a = Pi !== null ? { id: bn, overflow: Sn } : null, r.memoizedState = { dehydrated: i, treeContext: a, retryLane: 1073741824 }, a = Rr(18, null, null, 0), a.stateNode = i, a.return = r, r.child = a, pr = r, vr = null, !0) : !1;
      default:
        return !1;
    }
  }
  function nu(r) {
    return (r.mode & 1) !== 0 && (r.flags & 128) === 0;
  }
  function iu(r) {
    if (at) {
      var i = vr;
      if (i) {
        var a = i;
        if (!Eh(r, i)) {
          if (nu(r)) throw Error(n(418));
          i = Kn(a.nextSibling);
          var u = pr;
          i && Eh(r, i) ? zh(u, a) : (r.flags = r.flags & -4097 | 2, at = !1, pr = r);
        }
      } else {
        if (nu(r)) throw Error(n(418));
        r.flags = r.flags & -4097 | 2, at = !1, pr = r;
      }
    }
  }
  function Dh(r) {
    for (r = r.return; r !== null && r.tag !== 5 && r.tag !== 3 && r.tag !== 13; ) r = r.return;
    pr = r;
  }
  function j0(r) {
    if (r !== pr) return !1;
    if (!at) return Dh(r), at = !0, !1;
    var i;
    if ((i = r.tag !== 3) && !(i = r.tag !== 5) && (i = r.type, i = i !== "head" && i !== "body" && !Kl(r.type, r.memoizedProps)), i && (i = vr)) {
      if (nu(r)) throw Ph(), Error(n(418));
      for (; i; ) zh(r, i), i = Kn(i.nextSibling);
    }
    if (Dh(r), r.tag === 13) {
      if (r = r.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(n(317));
      e: {
        for (r = r.nextSibling, i = 0; r; ) {
          if (r.nodeType === 8) {
            var a = r.data;
            if (a === "/$") {
              if (i === 0) {
                vr = Kn(r.nextSibling);
                break e;
              }
              i--;
            } else a !== "$" && a !== "$!" && a !== "$?" || i++;
          }
          r = r.nextSibling;
        }
        vr = null;
      }
    } else vr = pr ? Kn(r.stateNode.nextSibling) : null;
    return !0;
  }
  function Ph() {
    for (var r = vr; r; ) r = Kn(r.nextSibling);
  }
  function ps() {
    vr = pr = null, at = !1;
  }
  function su(r) {
    _r === null ? _r = [r] : _r.push(r);
  }
  var U6 = _.ReactCurrentBatchConfig;
  function xa(r, i, a) {
    if (r = a.ref, r !== null && typeof r != "function" && typeof r != "object") {
      if (a._owner) {
        if (a = a._owner, a) {
          if (a.tag !== 1) throw Error(n(309));
          var u = a.stateNode;
        }
        if (!u) throw Error(n(147, r));
        var h = u, p = "" + r;
        return i !== null && i.ref !== null && typeof i.ref == "function" && i.ref._stringRef === p ? i.ref : (i = function(S) {
          var M = h.refs;
          S === null ? delete M[p] : M[p] = S;
        }, i._stringRef = p, i);
      }
      if (typeof r != "string") throw Error(n(284));
      if (!a._owner) throw Error(n(290, r));
    }
    return r;
  }
  function R0(r, i) {
    throw r = Object.prototype.toString.call(i), Error(n(31, r === "[object Object]" ? "object with keys {" + Object.keys(i).join(", ") + "}" : r));
  }
  function Nh(r) {
    var i = r._init;
    return i(r._payload);
  }
  function jh(r) {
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
    function p(B, R, F) {
      return B.index = F, r ? (F = B.alternate, F !== null ? (F = F.index, F < R ? (B.flags |= 2, R) : F) : (B.flags |= 2, R)) : (B.flags |= 1048576, R);
    }
    function S(B) {
      return r && B.alternate === null && (B.flags |= 2), B;
    }
    function M(B, R, F, ie) {
      return R === null || R.tag !== 6 ? (R = Xu(F, B.mode, ie), R.return = B, R) : (R = h(R, F), R.return = B, R);
    }
    function N(B, R, F, ie) {
      var ye = F.type;
      return ye === L ? X(B, R, F.props.children, ie, F.key) : R !== null && (R.elementType === ye || typeof ye == "object" && ye !== null && ye.$$typeof === Ge && Nh(ye) === R.type) ? (ie = h(R, F.props), ie.ref = xa(B, R, F), ie.return = B, ie) : (ie = io(F.type, F.key, F.props, null, B.mode, ie), ie.ref = xa(B, R, F), ie.return = B, ie);
    }
    function $(B, R, F, ie) {
      return R === null || R.tag !== 4 || R.stateNode.containerInfo !== F.containerInfo || R.stateNode.implementation !== F.implementation ? (R = Qu(F, B.mode, ie), R.return = B, R) : (R = h(R, F.children || []), R.return = B, R);
    }
    function X(B, R, F, ie, ye) {
      return R === null || R.tag !== 7 ? (R = Vi(F, B.mode, ie, ye), R.return = B, R) : (R = h(R, F), R.return = B, R);
    }
    function J(B, R, F) {
      if (typeof R == "string" && R !== "" || typeof R == "number") return R = Xu("" + R, B.mode, F), R.return = B, R;
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case Z:
            return F = io(R.type, R.key, R.props, null, B.mode, F), F.ref = xa(B, null, R), F.return = B, F;
          case ee:
            return R = Qu(R, B.mode, F), R.return = B, R;
          case Ge:
            var ie = R._init;
            return J(B, ie(R._payload), F);
        }
        if (Gt(R) || pe(R)) return R = Vi(R, B.mode, F, null), R.return = B, R;
        R0(B, R);
      }
      return null;
    }
    function K(B, R, F, ie) {
      var ye = R !== null ? R.key : null;
      if (typeof F == "string" && F !== "" || typeof F == "number") return ye !== null ? null : M(B, R, "" + F, ie);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case Z:
            return F.key === ye ? N(B, R, F, ie) : null;
          case ee:
            return F.key === ye ? $(B, R, F, ie) : null;
          case Ge:
            return ye = F._init, K(
              B,
              R,
              ye(F._payload),
              ie
            );
        }
        if (Gt(F) || pe(F)) return ye !== null ? null : X(B, R, F, ie, null);
        R0(B, F);
      }
      return null;
    }
    function ce(B, R, F, ie, ye) {
      if (typeof ie == "string" && ie !== "" || typeof ie == "number") return B = B.get(F) || null, M(R, B, "" + ie, ye);
      if (typeof ie == "object" && ie !== null) {
        switch (ie.$$typeof) {
          case Z:
            return B = B.get(ie.key === null ? F : ie.key) || null, N(R, B, ie, ye);
          case ee:
            return B = B.get(ie.key === null ? F : ie.key) || null, $(R, B, ie, ye);
          case Ge:
            var we = ie._init;
            return ce(B, R, F, we(ie._payload), ye);
        }
        if (Gt(ie) || pe(ie)) return B = B.get(F) || null, X(R, B, ie, ye, null);
        R0(R, ie);
      }
      return null;
    }
    function fe(B, R, F, ie) {
      for (var ye = null, we = null, be = R, Te = R = 0, Rt = null; be !== null && Te < F.length; Te++) {
        be.index > Te ? (Rt = be, be = null) : Rt = be.sibling;
        var _e = K(B, be, F[Te], ie);
        if (_e === null) {
          be === null && (be = Rt);
          break;
        }
        r && be && _e.alternate === null && i(B, be), R = p(_e, R, Te), we === null ? ye = _e : we.sibling = _e, we = _e, be = Rt;
      }
      if (Te === F.length) return a(B, be), at && Ni(B, Te), ye;
      if (be === null) {
        for (; Te < F.length; Te++) be = J(B, F[Te], ie), be !== null && (R = p(be, R, Te), we === null ? ye = be : we.sibling = be, we = be);
        return at && Ni(B, Te), ye;
      }
      for (be = u(B, be); Te < F.length; Te++) Rt = ce(be, B, Te, F[Te], ie), Rt !== null && (r && Rt.alternate !== null && be.delete(Rt.key === null ? Te : Rt.key), R = p(Rt, R, Te), we === null ? ye = Rt : we.sibling = Rt, we = Rt);
      return r && be.forEach(function(oi) {
        return i(B, oi);
      }), at && Ni(B, Te), ye;
    }
    function ge(B, R, F, ie) {
      var ye = pe(F);
      if (typeof ye != "function") throw Error(n(150));
      if (F = ye.call(F), F == null) throw Error(n(151));
      for (var we = ye = null, be = R, Te = R = 0, Rt = null, _e = F.next(); be !== null && !_e.done; Te++, _e = F.next()) {
        be.index > Te ? (Rt = be, be = null) : Rt = be.sibling;
        var oi = K(B, be, _e.value, ie);
        if (oi === null) {
          be === null && (be = Rt);
          break;
        }
        r && be && oi.alternate === null && i(B, be), R = p(oi, R, Te), we === null ? ye = oi : we.sibling = oi, we = oi, be = Rt;
      }
      if (_e.done) return a(
        B,
        be
      ), at && Ni(B, Te), ye;
      if (be === null) {
        for (; !_e.done; Te++, _e = F.next()) _e = J(B, _e.value, ie), _e !== null && (R = p(_e, R, Te), we === null ? ye = _e : we.sibling = _e, we = _e);
        return at && Ni(B, Te), ye;
      }
      for (be = u(B, be); !_e.done; Te++, _e = F.next()) _e = ce(be, B, Te, _e.value, ie), _e !== null && (r && _e.alternate !== null && be.delete(_e.key === null ? Te : _e.key), R = p(_e, R, Te), we === null ? ye = _e : we.sibling = _e, we = _e);
      return r && be.forEach(function(C7) {
        return i(B, C7);
      }), at && Ni(B, Te), ye;
    }
    function gt(B, R, F, ie) {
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
                  } else if (we.elementType === ye || typeof ye == "object" && ye !== null && ye.$$typeof === Ge && Nh(ye) === we.type) {
                    a(B, we.sibling), R = h(we, F.props), R.ref = xa(B, we, F), R.return = B, B = R;
                    break e;
                  }
                  a(B, we);
                  break;
                } else i(B, we);
                we = we.sibling;
              }
              F.type === L ? (R = Vi(F.props.children, B.mode, ie, F.key), R.return = B, B = R) : (ie = io(F.type, F.key, F.props, null, B.mode, ie), ie.ref = xa(B, R, F), ie.return = B, B = ie);
            }
            return S(B);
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
              R = Qu(F, B.mode, ie), R.return = B, B = R;
            }
            return S(B);
          case Ge:
            return we = F._init, gt(B, R, we(F._payload), ie);
        }
        if (Gt(F)) return fe(B, R, F, ie);
        if (pe(F)) return ge(B, R, F, ie);
        R0(B, F);
      }
      return typeof F == "string" && F !== "" || typeof F == "number" ? (F = "" + F, R !== null && R.tag === 6 ? (a(B, R.sibling), R = h(R, F), R.return = B, B = R) : (a(B, R), R = Xu(F, B.mode, ie), R.return = B, B = R), S(B)) : a(B, R);
    }
    return gt;
  }
  var vs = jh(!0), Rh = jh(!1), L0 = Xn(null), I0 = null, gs = null, au = null;
  function ou() {
    au = gs = I0 = null;
  }
  function lu(r) {
    var i = L0.current;
    nt(L0), r._currentValue = i;
  }
  function uu(r, i, a) {
    for (; r !== null; ) {
      var u = r.alternate;
      if ((r.childLanes & i) !== i ? (r.childLanes |= i, u !== null && (u.childLanes |= i)) : u !== null && (u.childLanes & i) !== i && (u.childLanes |= i), r === a) break;
      r = r.return;
    }
  }
  function ys(r, i) {
    I0 = r, au = gs = null, r = r.dependencies, r !== null && r.firstContext !== null && ((r.lanes & i) !== 0 && (ar = !0), r.firstContext = null);
  }
  function Pr(r) {
    var i = r._currentValue;
    if (au !== r) if (r = { context: r, memoizedValue: i, next: null }, gs === null) {
      if (I0 === null) throw Error(n(308));
      gs = r, I0.dependencies = { lanes: 0, firstContext: r };
    } else gs = gs.next = r;
    return i;
  }
  var ji = null;
  function cu(r) {
    ji === null ? ji = [r] : ji.push(r);
  }
  function Lh(r, i, a, u) {
    var h = i.interleaved;
    return h === null ? (a.next = a, cu(i)) : (a.next = h.next, h.next = a), i.interleaved = a, kn(r, u);
  }
  function kn(r, i) {
    r.lanes |= i;
    var a = r.alternate;
    for (a !== null && (a.lanes |= i), a = r, r = r.return; r !== null; ) r.childLanes |= i, a = r.alternate, a !== null && (a.childLanes |= i), a = r, r = r.return;
    return a.tag === 3 ? a.stateNode : null;
  }
  var Jn = !1;
  function du(r) {
    r.updateQueue = { baseState: r.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Ih(r, i) {
    r = r.updateQueue, i.updateQueue === r && (i.updateQueue = { baseState: r.baseState, firstBaseUpdate: r.firstBaseUpdate, lastBaseUpdate: r.lastBaseUpdate, shared: r.shared, effects: r.effects });
  }
  function Cn(r, i) {
    return { eventTime: r, lane: i, tag: 0, payload: null, callback: null, next: null };
  }
  function ei(r, i, a) {
    var u = r.updateQueue;
    if (u === null) return null;
    if (u = u.shared, ($e & 2) !== 0) {
      var h = u.pending;
      return h === null ? i.next = i : (i.next = h.next, h.next = i), u.pending = i, kn(r, a);
    }
    return h = u.interleaved, h === null ? (i.next = i, cu(u)) : (i.next = h.next, h.next = i), u.interleaved = i, kn(r, a);
  }
  function B0(r, i, a) {
    if (i = i.updateQueue, i !== null && (i = i.shared, (a & 4194240) !== 0)) {
      var u = i.lanes;
      u &= r.pendingLanes, a |= u, i.lanes = a, Tl(r, a);
    }
  }
  function Bh(r, i) {
    var a = r.updateQueue, u = r.alternate;
    if (u !== null && (u = u.updateQueue, a === u)) {
      var h = null, p = null;
      if (a = a.firstBaseUpdate, a !== null) {
        do {
          var S = { eventTime: a.eventTime, lane: a.lane, tag: a.tag, payload: a.payload, callback: a.callback, next: null };
          p === null ? h = p = S : p = p.next = S, a = a.next;
        } while (a !== null);
        p === null ? h = p = i : p = p.next = i;
      } else h = p = i;
      a = { baseState: u.baseState, firstBaseUpdate: h, lastBaseUpdate: p, shared: u.shared, effects: u.effects }, r.updateQueue = a;
      return;
    }
    r = a.lastBaseUpdate, r === null ? a.firstBaseUpdate = i : r.next = i, a.lastBaseUpdate = i;
  }
  function O0(r, i, a, u) {
    var h = r.updateQueue;
    Jn = !1;
    var p = h.firstBaseUpdate, S = h.lastBaseUpdate, M = h.shared.pending;
    if (M !== null) {
      h.shared.pending = null;
      var N = M, $ = N.next;
      N.next = null, S === null ? p = $ : S.next = $, S = N;
      var X = r.alternate;
      X !== null && (X = X.updateQueue, M = X.lastBaseUpdate, M !== S && (M === null ? X.firstBaseUpdate = $ : M.next = $, X.lastBaseUpdate = N));
    }
    if (p !== null) {
      var J = h.baseState;
      S = 0, X = $ = N = null, M = p;
      do {
        var K = M.lane, ce = M.eventTime;
        if ((u & K) === K) {
          X !== null && (X = X.next = {
            eventTime: ce,
            lane: 0,
            tag: M.tag,
            payload: M.payload,
            callback: M.callback,
            next: null
          });
          e: {
            var fe = r, ge = M;
            switch (K = i, ce = a, ge.tag) {
              case 1:
                if (fe = ge.payload, typeof fe == "function") {
                  J = fe.call(ce, J, K);
                  break e;
                }
                J = fe;
                break e;
              case 3:
                fe.flags = fe.flags & -65537 | 128;
              case 0:
                if (fe = ge.payload, K = typeof fe == "function" ? fe.call(ce, J, K) : fe, K == null) break e;
                J = oe({}, J, K);
                break e;
              case 2:
                Jn = !0;
            }
          }
          M.callback !== null && M.lane !== 0 && (r.flags |= 64, K = h.effects, K === null ? h.effects = [M] : K.push(M));
        } else ce = { eventTime: ce, lane: K, tag: M.tag, payload: M.payload, callback: M.callback, next: null }, X === null ? ($ = X = ce, N = J) : X = X.next = ce, S |= K;
        if (M = M.next, M === null) {
          if (M = h.shared.pending, M === null) break;
          K = M, M = K.next, K.next = null, h.lastBaseUpdate = K, h.shared.pending = null;
        }
      } while (!0);
      if (X === null && (N = J), h.baseState = N, h.firstBaseUpdate = $, h.lastBaseUpdate = X, i = h.shared.interleaved, i !== null) {
        h = i;
        do
          S |= h.lane, h = h.next;
        while (h !== i);
      } else p === null && (h.shared.lanes = 0);
      Ii |= S, r.lanes = S, r.memoizedState = J;
    }
  }
  function Oh(r, i, a) {
    if (r = i.effects, i.effects = null, r !== null) for (i = 0; i < r.length; i++) {
      var u = r[i], h = u.callback;
      if (h !== null) {
        if (u.callback = null, u = a, typeof h != "function") throw Error(n(191, h));
        h.call(u);
      }
    }
  }
  var wa = {}, tn = Xn(wa), ba = Xn(wa), Sa = Xn(wa);
  function Ri(r) {
    if (r === wa) throw Error(n(174));
    return r;
  }
  function hu(r, i) {
    switch (tt(Sa, i), tt(ba, r), tt(tn, wa), r = i.nodeType, r) {
      case 9:
      case 11:
        i = (i = i.documentElement) ? i.namespaceURI : ki(null, "");
        break;
      default:
        r = r === 8 ? i.parentNode : i, i = r.namespaceURI || null, r = r.tagName, i = ki(i, r);
    }
    nt(tn), tt(tn, i);
  }
  function xs() {
    nt(tn), nt(ba), nt(Sa);
  }
  function Fh(r) {
    Ri(Sa.current);
    var i = Ri(tn.current), a = ki(i, r.type);
    i !== a && (tt(ba, r), tt(tn, a));
  }
  function fu(r) {
    ba.current === r && (nt(tn), nt(ba));
  }
  var ut = Xn(0);
  function F0(r) {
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
  var mu = [];
  function pu() {
    for (var r = 0; r < mu.length; r++) mu[r]._workInProgressVersionPrimary = null;
    mu.length = 0;
  }
  var V0 = _.ReactCurrentDispatcher, vu = _.ReactCurrentBatchConfig, Li = 0, ct = null, St = null, Nt = null, q0 = !1, ka = !1, Ca = 0, W6 = 0;
  function Ht() {
    throw Error(n(321));
  }
  function gu(r, i) {
    if (i === null) return !1;
    for (var a = 0; a < i.length && a < r.length; a++) if (!$r(r[a], i[a])) return !1;
    return !0;
  }
  function yu(r, i, a, u, h, p) {
    if (Li = p, ct = i, i.memoizedState = null, i.updateQueue = null, i.lanes = 0, V0.current = r === null || r.memoizedState === null ? X6 : Q6, r = a(u, h), ka) {
      p = 0;
      do {
        if (ka = !1, Ca = 0, 25 <= p) throw Error(n(301));
        p += 1, Nt = St = null, i.updateQueue = null, V0.current = Z6, r = a(u, h);
      } while (ka);
    }
    if (V0.current = _0, i = St !== null && St.next !== null, Li = 0, Nt = St = ct = null, q0 = !1, i) throw Error(n(300));
    return r;
  }
  function xu() {
    var r = Ca !== 0;
    return Ca = 0, r;
  }
  function rn() {
    var r = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Nt === null ? ct.memoizedState = Nt = r : Nt = Nt.next = r, Nt;
  }
  function Nr() {
    if (St === null) {
      var r = ct.alternate;
      r = r !== null ? r.memoizedState : null;
    } else r = St.next;
    var i = Nt === null ? ct.memoizedState : Nt.next;
    if (i !== null) Nt = i, St = r;
    else {
      if (r === null) throw Error(n(310));
      St = r, r = { memoizedState: St.memoizedState, baseState: St.baseState, baseQueue: St.baseQueue, queue: St.queue, next: null }, Nt === null ? ct.memoizedState = Nt = r : Nt = Nt.next = r;
    }
    return Nt;
  }
  function Ta(r, i) {
    return typeof i == "function" ? i(r) : i;
  }
  function wu(r) {
    var i = Nr(), a = i.queue;
    if (a === null) throw Error(n(311));
    a.lastRenderedReducer = r;
    var u = St, h = u.baseQueue, p = a.pending;
    if (p !== null) {
      if (h !== null) {
        var S = h.next;
        h.next = p.next, p.next = S;
      }
      u.baseQueue = h = p, a.pending = null;
    }
    if (h !== null) {
      p = h.next, u = u.baseState;
      var M = S = null, N = null, $ = p;
      do {
        var X = $.lane;
        if ((Li & X) === X) N !== null && (N = N.next = { lane: 0, action: $.action, hasEagerState: $.hasEagerState, eagerState: $.eagerState, next: null }), u = $.hasEagerState ? $.eagerState : r(u, $.action);
        else {
          var J = {
            lane: X,
            action: $.action,
            hasEagerState: $.hasEagerState,
            eagerState: $.eagerState,
            next: null
          };
          N === null ? (M = N = J, S = u) : N = N.next = J, ct.lanes |= X, Ii |= X;
        }
        $ = $.next;
      } while ($ !== null && $ !== p);
      N === null ? S = u : N.next = M, $r(u, i.memoizedState) || (ar = !0), i.memoizedState = u, i.baseState = S, i.baseQueue = N, a.lastRenderedState = u;
    }
    if (r = a.interleaved, r !== null) {
      h = r;
      do
        p = h.lane, ct.lanes |= p, Ii |= p, h = h.next;
      while (h !== r);
    } else h === null && (a.lanes = 0);
    return [i.memoizedState, a.dispatch];
  }
  function bu(r) {
    var i = Nr(), a = i.queue;
    if (a === null) throw Error(n(311));
    a.lastRenderedReducer = r;
    var u = a.dispatch, h = a.pending, p = i.memoizedState;
    if (h !== null) {
      a.pending = null;
      var S = h = h.next;
      do
        p = r(p, S.action), S = S.next;
      while (S !== h);
      $r(p, i.memoizedState) || (ar = !0), i.memoizedState = p, i.baseQueue === null && (i.baseState = p), a.lastRenderedState = p;
    }
    return [p, u];
  }
  function Vh() {
  }
  function qh(r, i) {
    var a = ct, u = Nr(), h = i(), p = !$r(u.memoizedState, h);
    if (p && (u.memoizedState = h, ar = !0), u = u.queue, Su(_h.bind(null, a, u, r), [r]), u.getSnapshot !== i || p || Nt !== null && Nt.memoizedState.tag & 1) {
      if (a.flags |= 2048, Ma(9, $h.bind(null, a, u, h, i), void 0, null), jt === null) throw Error(n(349));
      (Li & 30) !== 0 || Hh(a, i, h);
    }
    return h;
  }
  function Hh(r, i, a) {
    r.flags |= 16384, r = { getSnapshot: i, value: a }, i = ct.updateQueue, i === null ? (i = { lastEffect: null, stores: null }, ct.updateQueue = i, i.stores = [r]) : (a = i.stores, a === null ? i.stores = [r] : a.push(r));
  }
  function $h(r, i, a, u) {
    i.value = a, i.getSnapshot = u, Uh(i) && Wh(r);
  }
  function _h(r, i, a) {
    return a(function() {
      Uh(i) && Wh(r);
    });
  }
  function Uh(r) {
    var i = r.getSnapshot;
    r = r.value;
    try {
      var a = i();
      return !$r(r, a);
    } catch {
      return !0;
    }
  }
  function Wh(r) {
    var i = kn(r, 1);
    i !== null && Yr(i, r, 1, -1);
  }
  function Gh(r) {
    var i = rn();
    return typeof r == "function" && (r = r()), i.memoizedState = i.baseState = r, r = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ta, lastRenderedState: r }, i.queue = r, r = r.dispatch = K6.bind(null, ct, r), [i.memoizedState, r];
  }
  function Ma(r, i, a, u) {
    return r = { tag: r, create: i, destroy: a, deps: u, next: null }, i = ct.updateQueue, i === null ? (i = { lastEffect: null, stores: null }, ct.updateQueue = i, i.lastEffect = r.next = r) : (a = i.lastEffect, a === null ? i.lastEffect = r.next = r : (u = a.next, a.next = r, r.next = u, i.lastEffect = r)), r;
  }
  function Yh() {
    return Nr().memoizedState;
  }
  function H0(r, i, a, u) {
    var h = rn();
    ct.flags |= r, h.memoizedState = Ma(1 | i, a, void 0, u === void 0 ? null : u);
  }
  function $0(r, i, a, u) {
    var h = Nr();
    u = u === void 0 ? null : u;
    var p = void 0;
    if (St !== null) {
      var S = St.memoizedState;
      if (p = S.destroy, u !== null && gu(u, S.deps)) {
        h.memoizedState = Ma(i, a, p, u);
        return;
      }
    }
    ct.flags |= r, h.memoizedState = Ma(1 | i, a, p, u);
  }
  function Kh(r, i) {
    return H0(8390656, 8, r, i);
  }
  function Su(r, i) {
    return $0(2048, 8, r, i);
  }
  function Xh(r, i) {
    return $0(4, 2, r, i);
  }
  function Qh(r, i) {
    return $0(4, 4, r, i);
  }
  function Zh(r, i) {
    if (typeof i == "function") return r = r(), i(r), function() {
      i(null);
    };
    if (i != null) return r = r(), i.current = r, function() {
      i.current = null;
    };
  }
  function Jh(r, i, a) {
    return a = a != null ? a.concat([r]) : null, $0(4, 4, Zh.bind(null, i, r), a);
  }
  function ku() {
  }
  function ef(r, i) {
    var a = Nr();
    i = i === void 0 ? null : i;
    var u = a.memoizedState;
    return u !== null && i !== null && gu(i, u[1]) ? u[0] : (a.memoizedState = [r, i], r);
  }
  function tf(r, i) {
    var a = Nr();
    i = i === void 0 ? null : i;
    var u = a.memoizedState;
    return u !== null && i !== null && gu(i, u[1]) ? u[0] : (r = r(), a.memoizedState = [r, i], r);
  }
  function rf(r, i, a) {
    return (Li & 21) === 0 ? (r.baseState && (r.baseState = !1, ar = !0), r.memoizedState = a) : ($r(a, i) || (a = Nd(), ct.lanes |= a, Ii |= a, r.baseState = !0), i);
  }
  function G6(r, i) {
    var a = Ke;
    Ke = a !== 0 && 4 > a ? a : 4, r(!0);
    var u = vu.transition;
    vu.transition = {};
    try {
      r(!1), i();
    } finally {
      Ke = a, vu.transition = u;
    }
  }
  function nf() {
    return Nr().memoizedState;
  }
  function Y6(r, i, a) {
    var u = ii(r);
    if (a = { lane: u, action: a, hasEagerState: !1, eagerState: null, next: null }, sf(r)) af(i, a);
    else if (a = Lh(r, i, a, u), a !== null) {
      var h = Kt();
      Yr(a, r, u, h), of(a, i, u);
    }
  }
  function K6(r, i, a) {
    var u = ii(r), h = { lane: u, action: a, hasEagerState: !1, eagerState: null, next: null };
    if (sf(r)) af(i, h);
    else {
      var p = r.alternate;
      if (r.lanes === 0 && (p === null || p.lanes === 0) && (p = i.lastRenderedReducer, p !== null)) try {
        var S = i.lastRenderedState, M = p(S, a);
        if (h.hasEagerState = !0, h.eagerState = M, $r(M, S)) {
          var N = i.interleaved;
          N === null ? (h.next = h, cu(i)) : (h.next = N.next, N.next = h), i.interleaved = h;
          return;
        }
      } catch {
      } finally {
      }
      a = Lh(r, i, h, u), a !== null && (h = Kt(), Yr(a, r, u, h), of(a, i, u));
    }
  }
  function sf(r) {
    var i = r.alternate;
    return r === ct || i !== null && i === ct;
  }
  function af(r, i) {
    ka = q0 = !0;
    var a = r.pending;
    a === null ? i.next = i : (i.next = a.next, a.next = i), r.pending = i;
  }
  function of(r, i, a) {
    if ((a & 4194240) !== 0) {
      var u = i.lanes;
      u &= r.pendingLanes, a |= u, i.lanes = a, Tl(r, a);
    }
  }
  var _0 = { readContext: Pr, useCallback: Ht, useContext: Ht, useEffect: Ht, useImperativeHandle: Ht, useInsertionEffect: Ht, useLayoutEffect: Ht, useMemo: Ht, useReducer: Ht, useRef: Ht, useState: Ht, useDebugValue: Ht, useDeferredValue: Ht, useTransition: Ht, useMutableSource: Ht, useSyncExternalStore: Ht, useId: Ht, unstable_isNewReconciler: !1 }, X6 = { readContext: Pr, useCallback: function(r, i) {
    return rn().memoizedState = [r, i === void 0 ? null : i], r;
  }, useContext: Pr, useEffect: Kh, useImperativeHandle: function(r, i, a) {
    return a = a != null ? a.concat([r]) : null, H0(
      4194308,
      4,
      Zh.bind(null, i, r),
      a
    );
  }, useLayoutEffect: function(r, i) {
    return H0(4194308, 4, r, i);
  }, useInsertionEffect: function(r, i) {
    return H0(4, 2, r, i);
  }, useMemo: function(r, i) {
    var a = rn();
    return i = i === void 0 ? null : i, r = r(), a.memoizedState = [r, i], r;
  }, useReducer: function(r, i, a) {
    var u = rn();
    return i = a !== void 0 ? a(i) : i, u.memoizedState = u.baseState = i, r = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: r, lastRenderedState: i }, u.queue = r, r = r.dispatch = Y6.bind(null, ct, r), [u.memoizedState, r];
  }, useRef: function(r) {
    var i = rn();
    return r = { current: r }, i.memoizedState = r;
  }, useState: Gh, useDebugValue: ku, useDeferredValue: function(r) {
    return rn().memoizedState = r;
  }, useTransition: function() {
    var r = Gh(!1), i = r[0];
    return r = G6.bind(null, r[1]), rn().memoizedState = r, [i, r];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(r, i, a) {
    var u = ct, h = rn();
    if (at) {
      if (a === void 0) throw Error(n(407));
      a = a();
    } else {
      if (a = i(), jt === null) throw Error(n(349));
      (Li & 30) !== 0 || Hh(u, i, a);
    }
    h.memoizedState = a;
    var p = { value: a, getSnapshot: i };
    return h.queue = p, Kh(_h.bind(
      null,
      u,
      p,
      r
    ), [r]), u.flags |= 2048, Ma(9, $h.bind(null, u, p, a, i), void 0, null), a;
  }, useId: function() {
    var r = rn(), i = jt.identifierPrefix;
    if (at) {
      var a = Sn, u = bn;
      a = (u & ~(1 << 32 - Vt(u) - 1)).toString(32) + a, i = ":" + i + "R" + a, a = Ca++, 0 < a && (i += "H" + a.toString(32)), i += ":";
    } else a = W6++, i = ":" + i + "r" + a.toString(32) + ":";
    return r.memoizedState = i;
  }, unstable_isNewReconciler: !1 }, Q6 = {
    readContext: Pr,
    useCallback: ef,
    useContext: Pr,
    useEffect: Su,
    useImperativeHandle: Jh,
    useInsertionEffect: Xh,
    useLayoutEffect: Qh,
    useMemo: tf,
    useReducer: wu,
    useRef: Yh,
    useState: function() {
      return wu(Ta);
    },
    useDebugValue: ku,
    useDeferredValue: function(r) {
      var i = Nr();
      return rf(i, St.memoizedState, r);
    },
    useTransition: function() {
      var r = wu(Ta)[0], i = Nr().memoizedState;
      return [r, i];
    },
    useMutableSource: Vh,
    useSyncExternalStore: qh,
    useId: nf,
    unstable_isNewReconciler: !1
  }, Z6 = { readContext: Pr, useCallback: ef, useContext: Pr, useEffect: Su, useImperativeHandle: Jh, useInsertionEffect: Xh, useLayoutEffect: Qh, useMemo: tf, useReducer: bu, useRef: Yh, useState: function() {
    return bu(Ta);
  }, useDebugValue: ku, useDeferredValue: function(r) {
    var i = Nr();
    return St === null ? i.memoizedState = r : rf(i, St.memoizedState, r);
  }, useTransition: function() {
    var r = bu(Ta)[0], i = Nr().memoizedState;
    return [r, i];
  }, useMutableSource: Vh, useSyncExternalStore: qh, useId: nf, unstable_isNewReconciler: !1 };
  function Ur(r, i) {
    if (r && r.defaultProps) {
      i = oe({}, i), r = r.defaultProps;
      for (var a in r) i[a] === void 0 && (i[a] = r[a]);
      return i;
    }
    return i;
  }
  function Cu(r, i, a, u) {
    i = r.memoizedState, a = a(u, i), a = a == null ? i : oe({}, i, a), r.memoizedState = a, r.lanes === 0 && (r.updateQueue.baseState = a);
  }
  var U0 = { isMounted: function(r) {
    return (r = r._reactInternals) ? gn(r) === r : !1;
  }, enqueueSetState: function(r, i, a) {
    r = r._reactInternals;
    var u = Kt(), h = ii(r), p = Cn(u, h);
    p.payload = i, a != null && (p.callback = a), i = ei(r, p, h), i !== null && (Yr(i, r, h, u), B0(i, r, h));
  }, enqueueReplaceState: function(r, i, a) {
    r = r._reactInternals;
    var u = Kt(), h = ii(r), p = Cn(u, h);
    p.tag = 1, p.payload = i, a != null && (p.callback = a), i = ei(r, p, h), i !== null && (Yr(i, r, h, u), B0(i, r, h));
  }, enqueueForceUpdate: function(r, i) {
    r = r._reactInternals;
    var a = Kt(), u = ii(r), h = Cn(a, u);
    h.tag = 2, i != null && (h.callback = i), i = ei(r, h, u), i !== null && (Yr(i, r, u, a), B0(i, r, u));
  } };
  function lf(r, i, a, u, h, p, S) {
    return r = r.stateNode, typeof r.shouldComponentUpdate == "function" ? r.shouldComponentUpdate(u, p, S) : i.prototype && i.prototype.isPureReactComponent ? !ha(a, u) || !ha(h, p) : !0;
  }
  function uf(r, i, a) {
    var u = !1, h = Qn, p = i.contextType;
    return typeof p == "object" && p !== null ? p = Pr(p) : (h = sr(i) ? Di : qt.current, u = i.contextTypes, p = (u = u != null) ? hs(r, h) : Qn), i = new i(a, p), r.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = U0, r.stateNode = i, i._reactInternals = r, u && (r = r.stateNode, r.__reactInternalMemoizedUnmaskedChildContext = h, r.__reactInternalMemoizedMaskedChildContext = p), i;
  }
  function cf(r, i, a, u) {
    r = i.state, typeof i.componentWillReceiveProps == "function" && i.componentWillReceiveProps(a, u), typeof i.UNSAFE_componentWillReceiveProps == "function" && i.UNSAFE_componentWillReceiveProps(a, u), i.state !== r && U0.enqueueReplaceState(i, i.state, null);
  }
  function Tu(r, i, a, u) {
    var h = r.stateNode;
    h.props = a, h.state = r.memoizedState, h.refs = {}, du(r);
    var p = i.contextType;
    typeof p == "object" && p !== null ? h.context = Pr(p) : (p = sr(i) ? Di : qt.current, h.context = hs(r, p)), h.state = r.memoizedState, p = i.getDerivedStateFromProps, typeof p == "function" && (Cu(r, i, p, a), h.state = r.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof h.getSnapshotBeforeUpdate == "function" || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (i = h.state, typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount(), i !== h.state && U0.enqueueReplaceState(h, h.state, null), O0(r, a, h, u), h.state = r.memoizedState), typeof h.componentDidMount == "function" && (r.flags |= 4194308);
  }
  function ws(r, i) {
    try {
      var a = "", u = i;
      do
        a += Re(u), u = u.return;
      while (u);
      var h = a;
    } catch (p) {
      h = `
Error generating stack: ` + p.message + `
` + p.stack;
    }
    return { value: r, source: i, stack: h, digest: null };
  }
  function Mu(r, i, a) {
    return { value: r, source: null, stack: a ?? null, digest: i ?? null };
  }
  function Au(r, i) {
    try {
      console.error(i.value);
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  var J6 = typeof WeakMap == "function" ? WeakMap : Map;
  function df(r, i, a) {
    a = Cn(-1, a), a.tag = 3, a.payload = { element: null };
    var u = i.value;
    return a.callback = function() {
      Z0 || (Z0 = !0, Hu = u), Au(r, i);
    }, a;
  }
  function hf(r, i, a) {
    a = Cn(-1, a), a.tag = 3;
    var u = r.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var h = i.value;
      a.payload = function() {
        return u(h);
      }, a.callback = function() {
        Au(r, i);
      };
    }
    var p = r.stateNode;
    return p !== null && typeof p.componentDidCatch == "function" && (a.callback = function() {
      Au(r, i), typeof u != "function" && (ri === null ? ri = /* @__PURE__ */ new Set([this]) : ri.add(this));
      var S = i.stack;
      this.componentDidCatch(i.value, { componentStack: S !== null ? S : "" });
    }), a;
  }
  function ff(r, i, a) {
    var u = r.pingCache;
    if (u === null) {
      u = r.pingCache = new J6();
      var h = /* @__PURE__ */ new Set();
      u.set(i, h);
    } else h = u.get(i), h === void 0 && (h = /* @__PURE__ */ new Set(), u.set(i, h));
    h.has(a) || (h.add(a), r = f7.bind(null, r, i, a), i.then(r, r));
  }
  function mf(r) {
    do {
      var i;
      if ((i = r.tag === 13) && (i = r.memoizedState, i = i !== null ? i.dehydrated !== null : !0), i) return r;
      r = r.return;
    } while (r !== null);
    return null;
  }
  function pf(r, i, a, u, h) {
    return (r.mode & 1) === 0 ? (r === i ? r.flags |= 65536 : (r.flags |= 128, a.flags |= 131072, a.flags &= -52805, a.tag === 1 && (a.alternate === null ? a.tag = 17 : (i = Cn(-1, 1), i.tag = 2, ei(a, i, 1))), a.lanes |= 1), r) : (r.flags |= 65536, r.lanes = h, r);
  }
  var e7 = _.ReactCurrentOwner, ar = !1;
  function Yt(r, i, a, u) {
    i.child = r === null ? Rh(i, null, a, u) : vs(i, r.child, a, u);
  }
  function vf(r, i, a, u, h) {
    a = a.render;
    var p = i.ref;
    return ys(i, h), u = yu(r, i, a, u, p, h), a = xu(), r !== null && !ar ? (i.updateQueue = r.updateQueue, i.flags &= -2053, r.lanes &= ~h, Tn(r, i, h)) : (at && a && tu(i), i.flags |= 1, Yt(r, i, u, h), i.child);
  }
  function gf(r, i, a, u, h) {
    if (r === null) {
      var p = a.type;
      return typeof p == "function" && !Ku(p) && p.defaultProps === void 0 && a.compare === null && a.defaultProps === void 0 ? (i.tag = 15, i.type = p, yf(r, i, p, u, h)) : (r = io(a.type, null, u, i, i.mode, h), r.ref = i.ref, r.return = i, i.child = r);
    }
    if (p = r.child, (r.lanes & h) === 0) {
      var S = p.memoizedProps;
      if (a = a.compare, a = a !== null ? a : ha, a(S, u) && r.ref === i.ref) return Tn(r, i, h);
    }
    return i.flags |= 1, r = ai(p, u), r.ref = i.ref, r.return = i, i.child = r;
  }
  function yf(r, i, a, u, h) {
    if (r !== null) {
      var p = r.memoizedProps;
      if (ha(p, u) && r.ref === i.ref) if (ar = !1, i.pendingProps = u = p, (r.lanes & h) !== 0) (r.flags & 131072) !== 0 && (ar = !0);
      else return i.lanes = r.lanes, Tn(r, i, h);
    }
    return zu(r, i, a, u, h);
  }
  function xf(r, i, a) {
    var u = i.pendingProps, h = u.children, p = r !== null ? r.memoizedState : null;
    if (u.mode === "hidden") if ((i.mode & 1) === 0) i.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, tt(Ss, gr), gr |= a;
    else {
      if ((a & 1073741824) === 0) return r = p !== null ? p.baseLanes | a : a, i.lanes = i.childLanes = 1073741824, i.memoizedState = { baseLanes: r, cachePool: null, transitions: null }, i.updateQueue = null, tt(Ss, gr), gr |= r, null;
      i.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, u = p !== null ? p.baseLanes : a, tt(Ss, gr), gr |= u;
    }
    else p !== null ? (u = p.baseLanes | a, i.memoizedState = null) : u = a, tt(Ss, gr), gr |= u;
    return Yt(r, i, h, a), i.child;
  }
  function wf(r, i) {
    var a = i.ref;
    (r === null && a !== null || r !== null && r.ref !== a) && (i.flags |= 512, i.flags |= 2097152);
  }
  function zu(r, i, a, u, h) {
    var p = sr(a) ? Di : qt.current;
    return p = hs(i, p), ys(i, h), a = yu(r, i, a, u, p, h), u = xu(), r !== null && !ar ? (i.updateQueue = r.updateQueue, i.flags &= -2053, r.lanes &= ~h, Tn(r, i, h)) : (at && u && tu(i), i.flags |= 1, Yt(r, i, a, h), i.child);
  }
  function bf(r, i, a, u, h) {
    if (sr(a)) {
      var p = !0;
      E0(i);
    } else p = !1;
    if (ys(i, h), i.stateNode === null) G0(r, i), uf(i, a, u), Tu(i, a, u, h), u = !0;
    else if (r === null) {
      var S = i.stateNode, M = i.memoizedProps;
      S.props = M;
      var N = S.context, $ = a.contextType;
      typeof $ == "object" && $ !== null ? $ = Pr($) : ($ = sr(a) ? Di : qt.current, $ = hs(i, $));
      var X = a.getDerivedStateFromProps, J = typeof X == "function" || typeof S.getSnapshotBeforeUpdate == "function";
      J || typeof S.UNSAFE_componentWillReceiveProps != "function" && typeof S.componentWillReceiveProps != "function" || (M !== u || N !== $) && cf(i, S, u, $), Jn = !1;
      var K = i.memoizedState;
      S.state = K, O0(i, u, S, h), N = i.memoizedState, M !== u || K !== N || ir.current || Jn ? (typeof X == "function" && (Cu(i, a, X, u), N = i.memoizedState), (M = Jn || lf(i, a, M, u, K, N, $)) ? (J || typeof S.UNSAFE_componentWillMount != "function" && typeof S.componentWillMount != "function" || (typeof S.componentWillMount == "function" && S.componentWillMount(), typeof S.UNSAFE_componentWillMount == "function" && S.UNSAFE_componentWillMount()), typeof S.componentDidMount == "function" && (i.flags |= 4194308)) : (typeof S.componentDidMount == "function" && (i.flags |= 4194308), i.memoizedProps = u, i.memoizedState = N), S.props = u, S.state = N, S.context = $, u = M) : (typeof S.componentDidMount == "function" && (i.flags |= 4194308), u = !1);
    } else {
      S = i.stateNode, Ih(r, i), M = i.memoizedProps, $ = i.type === i.elementType ? M : Ur(i.type, M), S.props = $, J = i.pendingProps, K = S.context, N = a.contextType, typeof N == "object" && N !== null ? N = Pr(N) : (N = sr(a) ? Di : qt.current, N = hs(i, N));
      var ce = a.getDerivedStateFromProps;
      (X = typeof ce == "function" || typeof S.getSnapshotBeforeUpdate == "function") || typeof S.UNSAFE_componentWillReceiveProps != "function" && typeof S.componentWillReceiveProps != "function" || (M !== J || K !== N) && cf(i, S, u, N), Jn = !1, K = i.memoizedState, S.state = K, O0(i, u, S, h);
      var fe = i.memoizedState;
      M !== J || K !== fe || ir.current || Jn ? (typeof ce == "function" && (Cu(i, a, ce, u), fe = i.memoizedState), ($ = Jn || lf(i, a, $, u, K, fe, N) || !1) ? (X || typeof S.UNSAFE_componentWillUpdate != "function" && typeof S.componentWillUpdate != "function" || (typeof S.componentWillUpdate == "function" && S.componentWillUpdate(u, fe, N), typeof S.UNSAFE_componentWillUpdate == "function" && S.UNSAFE_componentWillUpdate(u, fe, N)), typeof S.componentDidUpdate == "function" && (i.flags |= 4), typeof S.getSnapshotBeforeUpdate == "function" && (i.flags |= 1024)) : (typeof S.componentDidUpdate != "function" || M === r.memoizedProps && K === r.memoizedState || (i.flags |= 4), typeof S.getSnapshotBeforeUpdate != "function" || M === r.memoizedProps && K === r.memoizedState || (i.flags |= 1024), i.memoizedProps = u, i.memoizedState = fe), S.props = u, S.state = fe, S.context = N, u = $) : (typeof S.componentDidUpdate != "function" || M === r.memoizedProps && K === r.memoizedState || (i.flags |= 4), typeof S.getSnapshotBeforeUpdate != "function" || M === r.memoizedProps && K === r.memoizedState || (i.flags |= 1024), u = !1);
    }
    return Eu(r, i, a, u, p, h);
  }
  function Eu(r, i, a, u, h, p) {
    wf(r, i);
    var S = (i.flags & 128) !== 0;
    if (!u && !S) return h && Th(i, a, !1), Tn(r, i, p);
    u = i.stateNode, e7.current = i;
    var M = S && typeof a.getDerivedStateFromError != "function" ? null : u.render();
    return i.flags |= 1, r !== null && S ? (i.child = vs(i, r.child, null, p), i.child = vs(i, null, M, p)) : Yt(r, i, M, p), i.memoizedState = u.state, h && Th(i, a, !0), i.child;
  }
  function Sf(r) {
    var i = r.stateNode;
    i.pendingContext ? kh(r, i.pendingContext, i.pendingContext !== i.context) : i.context && kh(r, i.context, !1), hu(r, i.containerInfo);
  }
  function kf(r, i, a, u, h) {
    return ps(), su(h), i.flags |= 256, Yt(r, i, a, u), i.child;
  }
  var Du = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Pu(r) {
    return { baseLanes: r, cachePool: null, transitions: null };
  }
  function Cf(r, i, a) {
    var u = i.pendingProps, h = ut.current, p = !1, S = (i.flags & 128) !== 0, M;
    if ((M = S) || (M = r !== null && r.memoizedState === null ? !1 : (h & 2) !== 0), M ? (p = !0, i.flags &= -129) : (r === null || r.memoizedState !== null) && (h |= 1), tt(ut, h & 1), r === null)
      return iu(i), r = i.memoizedState, r !== null && (r = r.dehydrated, r !== null) ? ((i.mode & 1) === 0 ? i.lanes = 1 : r.data === "$!" ? i.lanes = 8 : i.lanes = 1073741824, null) : (S = u.children, r = u.fallback, p ? (u = i.mode, p = i.child, S = { mode: "hidden", children: S }, (u & 1) === 0 && p !== null ? (p.childLanes = 0, p.pendingProps = S) : p = so(S, u, 0, null), r = Vi(r, u, a, null), p.return = i, r.return = i, p.sibling = r, i.child = p, i.child.memoizedState = Pu(a), i.memoizedState = Du, r) : Nu(i, S));
    if (h = r.memoizedState, h !== null && (M = h.dehydrated, M !== null)) return t7(r, i, S, u, M, h, a);
    if (p) {
      p = u.fallback, S = i.mode, h = r.child, M = h.sibling;
      var N = { mode: "hidden", children: u.children };
      return (S & 1) === 0 && i.child !== h ? (u = i.child, u.childLanes = 0, u.pendingProps = N, i.deletions = null) : (u = ai(h, N), u.subtreeFlags = h.subtreeFlags & 14680064), M !== null ? p = ai(M, p) : (p = Vi(p, S, a, null), p.flags |= 2), p.return = i, u.return = i, u.sibling = p, i.child = u, u = p, p = i.child, S = r.child.memoizedState, S = S === null ? Pu(a) : { baseLanes: S.baseLanes | a, cachePool: null, transitions: S.transitions }, p.memoizedState = S, p.childLanes = r.childLanes & ~a, i.memoizedState = Du, u;
    }
    return p = r.child, r = p.sibling, u = ai(p, { mode: "visible", children: u.children }), (i.mode & 1) === 0 && (u.lanes = a), u.return = i, u.sibling = null, r !== null && (a = i.deletions, a === null ? (i.deletions = [r], i.flags |= 16) : a.push(r)), i.child = u, i.memoizedState = null, u;
  }
  function Nu(r, i) {
    return i = so({ mode: "visible", children: i }, r.mode, 0, null), i.return = r, r.child = i;
  }
  function W0(r, i, a, u) {
    return u !== null && su(u), vs(i, r.child, null, a), r = Nu(i, i.pendingProps.children), r.flags |= 2, i.memoizedState = null, r;
  }
  function t7(r, i, a, u, h, p, S) {
    if (a)
      return i.flags & 256 ? (i.flags &= -257, u = Mu(Error(n(422))), W0(r, i, S, u)) : i.memoizedState !== null ? (i.child = r.child, i.flags |= 128, null) : (p = u.fallback, h = i.mode, u = so({ mode: "visible", children: u.children }, h, 0, null), p = Vi(p, h, S, null), p.flags |= 2, u.return = i, p.return = i, u.sibling = p, i.child = u, (i.mode & 1) !== 0 && vs(i, r.child, null, S), i.child.memoizedState = Pu(S), i.memoizedState = Du, p);
    if ((i.mode & 1) === 0) return W0(r, i, S, null);
    if (h.data === "$!") {
      if (u = h.nextSibling && h.nextSibling.dataset, u) var M = u.dgst;
      return u = M, p = Error(n(419)), u = Mu(p, u, void 0), W0(r, i, S, u);
    }
    if (M = (S & r.childLanes) !== 0, ar || M) {
      if (u = jt, u !== null) {
        switch (S & -S) {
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
        h = (h & (u.suspendedLanes | S)) !== 0 ? 0 : h, h !== 0 && h !== p.retryLane && (p.retryLane = h, kn(r, h), Yr(u, r, h, -1));
      }
      return Yu(), u = Mu(Error(n(421))), W0(r, i, S, u);
    }
    return h.data === "$?" ? (i.flags |= 128, i.child = r.child, i = m7.bind(null, r), h._reactRetry = i, null) : (r = p.treeContext, vr = Kn(h.nextSibling), pr = i, at = !0, _r = null, r !== null && (Er[Dr++] = bn, Er[Dr++] = Sn, Er[Dr++] = Pi, bn = r.id, Sn = r.overflow, Pi = i), i = Nu(i, u.children), i.flags |= 4096, i);
  }
  function Tf(r, i, a) {
    r.lanes |= i;
    var u = r.alternate;
    u !== null && (u.lanes |= i), uu(r.return, i, a);
  }
  function ju(r, i, a, u, h) {
    var p = r.memoizedState;
    p === null ? r.memoizedState = { isBackwards: i, rendering: null, renderingStartTime: 0, last: u, tail: a, tailMode: h } : (p.isBackwards = i, p.rendering = null, p.renderingStartTime = 0, p.last = u, p.tail = a, p.tailMode = h);
  }
  function Mf(r, i, a) {
    var u = i.pendingProps, h = u.revealOrder, p = u.tail;
    if (Yt(r, i, u.children, a), u = ut.current, (u & 2) !== 0) u = u & 1 | 2, i.flags |= 128;
    else {
      if (r !== null && (r.flags & 128) !== 0) e: for (r = i.child; r !== null; ) {
        if (r.tag === 13) r.memoizedState !== null && Tf(r, a, i);
        else if (r.tag === 19) Tf(r, a, i);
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
    if (tt(ut, u), (i.mode & 1) === 0) i.memoizedState = null;
    else switch (h) {
      case "forwards":
        for (a = i.child, h = null; a !== null; ) r = a.alternate, r !== null && F0(r) === null && (h = a), a = a.sibling;
        a = h, a === null ? (h = i.child, i.child = null) : (h = a.sibling, a.sibling = null), ju(i, !1, h, a, p);
        break;
      case "backwards":
        for (a = null, h = i.child, i.child = null; h !== null; ) {
          if (r = h.alternate, r !== null && F0(r) === null) {
            i.child = h;
            break;
          }
          r = h.sibling, h.sibling = a, a = h, h = r;
        }
        ju(i, !0, a, null, p);
        break;
      case "together":
        ju(i, !1, null, null, void 0);
        break;
      default:
        i.memoizedState = null;
    }
    return i.child;
  }
  function G0(r, i) {
    (i.mode & 1) === 0 && r !== null && (r.alternate = null, i.alternate = null, i.flags |= 2);
  }
  function Tn(r, i, a) {
    if (r !== null && (i.dependencies = r.dependencies), Ii |= i.lanes, (a & i.childLanes) === 0) return null;
    if (r !== null && i.child !== r.child) throw Error(n(153));
    if (i.child !== null) {
      for (r = i.child, a = ai(r, r.pendingProps), i.child = a, a.return = i; r.sibling !== null; ) r = r.sibling, a = a.sibling = ai(r, r.pendingProps), a.return = i;
      a.sibling = null;
    }
    return i.child;
  }
  function r7(r, i, a) {
    switch (i.tag) {
      case 3:
        Sf(i), ps();
        break;
      case 5:
        Fh(i);
        break;
      case 1:
        sr(i.type) && E0(i);
        break;
      case 4:
        hu(i, i.stateNode.containerInfo);
        break;
      case 10:
        var u = i.type._context, h = i.memoizedProps.value;
        tt(L0, u._currentValue), u._currentValue = h;
        break;
      case 13:
        if (u = i.memoizedState, u !== null)
          return u.dehydrated !== null ? (tt(ut, ut.current & 1), i.flags |= 128, null) : (a & i.child.childLanes) !== 0 ? Cf(r, i, a) : (tt(ut, ut.current & 1), r = Tn(r, i, a), r !== null ? r.sibling : null);
        tt(ut, ut.current & 1);
        break;
      case 19:
        if (u = (a & i.childLanes) !== 0, (r.flags & 128) !== 0) {
          if (u) return Mf(r, i, a);
          i.flags |= 128;
        }
        if (h = i.memoizedState, h !== null && (h.rendering = null, h.tail = null, h.lastEffect = null), tt(ut, ut.current), u) break;
        return null;
      case 22:
      case 23:
        return i.lanes = 0, xf(r, i, a);
    }
    return Tn(r, i, a);
  }
  var Af, Ru, zf, Ef;
  Af = function(r, i) {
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
  }, Ru = function() {
  }, zf = function(r, i, a, u) {
    var h = r.memoizedProps;
    if (h !== u) {
      r = i.stateNode, Ri(tn.current);
      var p = null;
      switch (a) {
        case "input":
          h = Cr(r, h), u = Cr(r, u), p = [];
          break;
        case "select":
          h = oe({}, h, { value: void 0 }), u = oe({}, u, { value: void 0 }), p = [];
          break;
        case "textarea":
          h = wi(r, h), u = wi(r, u), p = [];
          break;
        default:
          typeof h.onClick != "function" && typeof u.onClick == "function" && (r.onclick = M0);
      }
      Us(a, u);
      var S;
      a = null;
      for ($ in h) if (!u.hasOwnProperty($) && h.hasOwnProperty($) && h[$] != null) if ($ === "style") {
        var M = h[$];
        for (S in M) M.hasOwnProperty(S) && (a || (a = {}), a[S] = "");
      } else $ !== "dangerouslySetInnerHTML" && $ !== "children" && $ !== "suppressContentEditableWarning" && $ !== "suppressHydrationWarning" && $ !== "autoFocus" && (o.hasOwnProperty($) ? p || (p = []) : (p = p || []).push($, null));
      for ($ in u) {
        var N = u[$];
        if (M = h?.[$], u.hasOwnProperty($) && N !== M && (N != null || M != null)) if ($ === "style") if (M) {
          for (S in M) !M.hasOwnProperty(S) || N && N.hasOwnProperty(S) || (a || (a = {}), a[S] = "");
          for (S in N) N.hasOwnProperty(S) && M[S] !== N[S] && (a || (a = {}), a[S] = N[S]);
        } else a || (p || (p = []), p.push(
          $,
          a
        )), a = N;
        else $ === "dangerouslySetInnerHTML" ? (N = N ? N.__html : void 0, M = M ? M.__html : void 0, N != null && M !== N && (p = p || []).push($, N)) : $ === "children" ? typeof N != "string" && typeof N != "number" || (p = p || []).push($, "" + N) : $ !== "suppressContentEditableWarning" && $ !== "suppressHydrationWarning" && (o.hasOwnProperty($) ? (N != null && $ === "onScroll" && rt("scroll", r), p || M === N || (p = [])) : (p = p || []).push($, N));
      }
      a && (p = p || []).push("style", a);
      var $ = p;
      (i.updateQueue = $) && (i.flags |= 4);
    }
  }, Ef = function(r, i, a, u) {
    a !== u && (i.flags |= 4);
  };
  function Aa(r, i) {
    if (!at) switch (r.tailMode) {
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
  function $t(r) {
    var i = r.alternate !== null && r.alternate.child === r.child, a = 0, u = 0;
    if (i) for (var h = r.child; h !== null; ) a |= h.lanes | h.childLanes, u |= h.subtreeFlags & 14680064, u |= h.flags & 14680064, h.return = r, h = h.sibling;
    else for (h = r.child; h !== null; ) a |= h.lanes | h.childLanes, u |= h.subtreeFlags, u |= h.flags, h.return = r, h = h.sibling;
    return r.subtreeFlags |= u, r.childLanes = a, i;
  }
  function n7(r, i, a) {
    var u = i.pendingProps;
    switch (ru(i), i.tag) {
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
        return $t(i), null;
      case 1:
        return sr(i.type) && z0(), $t(i), null;
      case 3:
        return u = i.stateNode, xs(), nt(ir), nt(qt), pu(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (r === null || r.child === null) && (j0(i) ? i.flags |= 4 : r === null || r.memoizedState.isDehydrated && (i.flags & 256) === 0 || (i.flags |= 1024, _r !== null && (Uu(_r), _r = null))), Ru(r, i), $t(i), null;
      case 5:
        fu(i);
        var h = Ri(Sa.current);
        if (a = i.type, r !== null && i.stateNode != null) zf(r, i, a, u, h), r.ref !== i.ref && (i.flags |= 512, i.flags |= 2097152);
        else {
          if (!u) {
            if (i.stateNode === null) throw Error(n(166));
            return $t(i), null;
          }
          if (r = Ri(tn.current), j0(i)) {
            u = i.stateNode, a = i.type;
            var p = i.memoizedProps;
            switch (u[en] = i, u[ga] = p, r = (i.mode & 1) !== 0, a) {
              case "dialog":
                rt("cancel", u), rt("close", u);
                break;
              case "iframe":
              case "object":
              case "embed":
                rt("load", u);
                break;
              case "video":
              case "audio":
                for (h = 0; h < ma.length; h++) rt(ma[h], u);
                break;
              case "source":
                rt("error", u);
                break;
              case "img":
              case "image":
              case "link":
                rt(
                  "error",
                  u
                ), rt("load", u);
                break;
              case "details":
                rt("toggle", u);
                break;
              case "input":
                Bn(u, p), rt("invalid", u);
                break;
              case "select":
                u._wrapperState = { wasMultiple: !!p.multiple }, rt("invalid", u);
                break;
              case "textarea":
                Jr(u, p), rt("invalid", u);
            }
            Us(a, p), h = null;
            for (var S in p) if (p.hasOwnProperty(S)) {
              var M = p[S];
              S === "children" ? typeof M == "string" ? u.textContent !== M && (p.suppressHydrationWarning !== !0 && T0(u.textContent, M, r), h = ["children", M]) : typeof M == "number" && u.textContent !== "" + M && (p.suppressHydrationWarning !== !0 && T0(
                u.textContent,
                M,
                r
              ), h = ["children", "" + M]) : o.hasOwnProperty(S) && M != null && S === "onScroll" && rt("scroll", u);
            }
            switch (a) {
              case "input":
                fr(u), Zr(u, p, !0);
                break;
              case "textarea":
                fr(u), mn(u);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof p.onClick == "function" && (u.onclick = M0);
            }
            u = h, i.updateQueue = u, u !== null && (i.flags |= 4);
          } else {
            S = h.nodeType === 9 ? h : h.ownerDocument, r === "http://www.w3.org/1999/xhtml" && (r = Si(a)), r === "http://www.w3.org/1999/xhtml" ? a === "script" ? (r = S.createElement("div"), r.innerHTML = "<script><\/script>", r = r.removeChild(r.firstChild)) : typeof u.is == "string" ? r = S.createElement(a, { is: u.is }) : (r = S.createElement(a), a === "select" && (S = r, u.multiple ? S.multiple = !0 : u.size && (S.size = u.size))) : r = S.createElementNS(r, a), r[en] = i, r[ga] = u, Af(r, i, !1, !1), i.stateNode = r;
            e: {
              switch (S = Ws(a, u), a) {
                case "dialog":
                  rt("cancel", r), rt("close", r), h = u;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  rt("load", r), h = u;
                  break;
                case "video":
                case "audio":
                  for (h = 0; h < ma.length; h++) rt(ma[h], r);
                  h = u;
                  break;
                case "source":
                  rt("error", r), h = u;
                  break;
                case "img":
                case "image":
                case "link":
                  rt(
                    "error",
                    r
                  ), rt("load", r), h = u;
                  break;
                case "details":
                  rt("toggle", r), h = u;
                  break;
                case "input":
                  Bn(r, u), h = Cr(r, u), rt("invalid", r);
                  break;
                case "option":
                  h = u;
                  break;
                case "select":
                  r._wrapperState = { wasMultiple: !!u.multiple }, h = oe({}, u, { value: void 0 }), rt("invalid", r);
                  break;
                case "textarea":
                  Jr(r, u), h = wi(r, u), rt("invalid", r);
                  break;
                default:
                  h = u;
              }
              Us(a, h), M = h;
              for (p in M) if (M.hasOwnProperty(p)) {
                var N = M[p];
                p === "style" ? vt(r, N) : p === "dangerouslySetInnerHTML" ? (N = N ? N.__html : void 0, N != null && Vr(r, N)) : p === "children" ? typeof N == "string" ? (a !== "textarea" || N !== "") && Fn(r, N) : typeof N == "number" && Fn(r, "" + N) : p !== "suppressContentEditableWarning" && p !== "suppressHydrationWarning" && p !== "autoFocus" && (o.hasOwnProperty(p) ? N != null && p === "onScroll" && rt("scroll", r) : N != null && U(r, p, N, S));
              }
              switch (a) {
                case "input":
                  fr(r), Zr(r, u, !1);
                  break;
                case "textarea":
                  fr(r), mn(r);
                  break;
                case "option":
                  u.value != null && r.setAttribute("value", "" + Ae(u.value));
                  break;
                case "select":
                  r.multiple = !!u.multiple, p = u.value, p != null ? Tr(r, !!u.multiple, p, !1) : u.defaultValue != null && Tr(
                    r,
                    !!u.multiple,
                    u.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof h.onClick == "function" && (r.onclick = M0);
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
        return $t(i), null;
      case 6:
        if (r && i.stateNode != null) Ef(r, i, r.memoizedProps, u);
        else {
          if (typeof u != "string" && i.stateNode === null) throw Error(n(166));
          if (a = Ri(Sa.current), Ri(tn.current), j0(i)) {
            if (u = i.stateNode, a = i.memoizedProps, u[en] = i, (p = u.nodeValue !== a) && (r = pr, r !== null)) switch (r.tag) {
              case 3:
                T0(u.nodeValue, a, (r.mode & 1) !== 0);
                break;
              case 5:
                r.memoizedProps.suppressHydrationWarning !== !0 && T0(u.nodeValue, a, (r.mode & 1) !== 0);
            }
            p && (i.flags |= 4);
          } else u = (a.nodeType === 9 ? a : a.ownerDocument).createTextNode(u), u[en] = i, i.stateNode = u;
        }
        return $t(i), null;
      case 13:
        if (nt(ut), u = i.memoizedState, r === null || r.memoizedState !== null && r.memoizedState.dehydrated !== null) {
          if (at && vr !== null && (i.mode & 1) !== 0 && (i.flags & 128) === 0) Ph(), ps(), i.flags |= 98560, p = !1;
          else if (p = j0(i), u !== null && u.dehydrated !== null) {
            if (r === null) {
              if (!p) throw Error(n(318));
              if (p = i.memoizedState, p = p !== null ? p.dehydrated : null, !p) throw Error(n(317));
              p[en] = i;
            } else ps(), (i.flags & 128) === 0 && (i.memoizedState = null), i.flags |= 4;
            $t(i), p = !1;
          } else _r !== null && (Uu(_r), _r = null), p = !0;
          if (!p) return i.flags & 65536 ? i : null;
        }
        return (i.flags & 128) !== 0 ? (i.lanes = a, i) : (u = u !== null, u !== (r !== null && r.memoizedState !== null) && u && (i.child.flags |= 8192, (i.mode & 1) !== 0 && (r === null || (ut.current & 1) !== 0 ? kt === 0 && (kt = 3) : Yu())), i.updateQueue !== null && (i.flags |= 4), $t(i), null);
      case 4:
        return xs(), Ru(r, i), r === null && pa(i.stateNode.containerInfo), $t(i), null;
      case 10:
        return lu(i.type._context), $t(i), null;
      case 17:
        return sr(i.type) && z0(), $t(i), null;
      case 19:
        if (nt(ut), p = i.memoizedState, p === null) return $t(i), null;
        if (u = (i.flags & 128) !== 0, S = p.rendering, S === null) if (u) Aa(p, !1);
        else {
          if (kt !== 0 || r !== null && (r.flags & 128) !== 0) for (r = i.child; r !== null; ) {
            if (S = F0(r), S !== null) {
              for (i.flags |= 128, Aa(p, !1), u = S.updateQueue, u !== null && (i.updateQueue = u, i.flags |= 4), i.subtreeFlags = 0, u = a, a = i.child; a !== null; ) p = a, r = u, p.flags &= 14680066, S = p.alternate, S === null ? (p.childLanes = 0, p.lanes = r, p.child = null, p.subtreeFlags = 0, p.memoizedProps = null, p.memoizedState = null, p.updateQueue = null, p.dependencies = null, p.stateNode = null) : (p.childLanes = S.childLanes, p.lanes = S.lanes, p.child = S.child, p.subtreeFlags = 0, p.deletions = null, p.memoizedProps = S.memoizedProps, p.memoizedState = S.memoizedState, p.updateQueue = S.updateQueue, p.type = S.type, r = S.dependencies, p.dependencies = r === null ? null : { lanes: r.lanes, firstContext: r.firstContext }), a = a.sibling;
              return tt(ut, ut.current & 1 | 2), i.child;
            }
            r = r.sibling;
          }
          p.tail !== null && Ne() > ks && (i.flags |= 128, u = !0, Aa(p, !1), i.lanes = 4194304);
        }
        else {
          if (!u) if (r = F0(S), r !== null) {
            if (i.flags |= 128, u = !0, a = r.updateQueue, a !== null && (i.updateQueue = a, i.flags |= 4), Aa(p, !0), p.tail === null && p.tailMode === "hidden" && !S.alternate && !at) return $t(i), null;
          } else 2 * Ne() - p.renderingStartTime > ks && a !== 1073741824 && (i.flags |= 128, u = !0, Aa(p, !1), i.lanes = 4194304);
          p.isBackwards ? (S.sibling = i.child, i.child = S) : (a = p.last, a !== null ? a.sibling = S : i.child = S, p.last = S);
        }
        return p.tail !== null ? (i = p.tail, p.rendering = i, p.tail = i.sibling, p.renderingStartTime = Ne(), i.sibling = null, a = ut.current, tt(ut, u ? a & 1 | 2 : a & 1), i) : ($t(i), null);
      case 22:
      case 23:
        return Gu(), u = i.memoizedState !== null, r !== null && r.memoizedState !== null !== u && (i.flags |= 8192), u && (i.mode & 1) !== 0 ? (gr & 1073741824) !== 0 && ($t(i), i.subtreeFlags & 6 && (i.flags |= 8192)) : $t(i), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(n(156, i.tag));
  }
  function i7(r, i) {
    switch (ru(i), i.tag) {
      case 1:
        return sr(i.type) && z0(), r = i.flags, r & 65536 ? (i.flags = r & -65537 | 128, i) : null;
      case 3:
        return xs(), nt(ir), nt(qt), pu(), r = i.flags, (r & 65536) !== 0 && (r & 128) === 0 ? (i.flags = r & -65537 | 128, i) : null;
      case 5:
        return fu(i), null;
      case 13:
        if (nt(ut), r = i.memoizedState, r !== null && r.dehydrated !== null) {
          if (i.alternate === null) throw Error(n(340));
          ps();
        }
        return r = i.flags, r & 65536 ? (i.flags = r & -65537 | 128, i) : null;
      case 19:
        return nt(ut), null;
      case 4:
        return xs(), null;
      case 10:
        return lu(i.type._context), null;
      case 22:
      case 23:
        return Gu(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Y0 = !1, _t = !1, s7 = typeof WeakSet == "function" ? WeakSet : Set, he = null;
  function bs(r, i) {
    var a = r.ref;
    if (a !== null) if (typeof a == "function") try {
      a(null);
    } catch (u) {
      mt(r, i, u);
    }
    else a.current = null;
  }
  function Lu(r, i, a) {
    try {
      a();
    } catch (u) {
      mt(r, i, u);
    }
  }
  var Df = !1;
  function a7(r, i) {
    if (Gl = m0, r = oh(), Fl(r)) {
      if ("selectionStart" in r) var a = { start: r.selectionStart, end: r.selectionEnd };
      else e: {
        a = (a = r.ownerDocument) && a.defaultView || window;
        var u = a.getSelection && a.getSelection();
        if (u && u.rangeCount !== 0) {
          a = u.anchorNode;
          var h = u.anchorOffset, p = u.focusNode;
          u = u.focusOffset;
          try {
            a.nodeType, p.nodeType;
          } catch {
            a = null;
            break e;
          }
          var S = 0, M = -1, N = -1, $ = 0, X = 0, J = r, K = null;
          t: for (; ; ) {
            for (var ce; J !== a || h !== 0 && J.nodeType !== 3 || (M = S + h), J !== p || u !== 0 && J.nodeType !== 3 || (N = S + u), J.nodeType === 3 && (S += J.nodeValue.length), (ce = J.firstChild) !== null; )
              K = J, J = ce;
            for (; ; ) {
              if (J === r) break t;
              if (K === a && ++$ === h && (M = S), K === p && ++X === u && (N = S), (ce = J.nextSibling) !== null) break;
              J = K, K = J.parentNode;
            }
            J = ce;
          }
          a = M === -1 || N === -1 ? null : { start: M, end: N };
        } else a = null;
      }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Yl = { focusedElem: r, selectionRange: a }, m0 = !1, he = i; he !== null; ) if (i = he, r = i.child, (i.subtreeFlags & 1028) !== 0 && r !== null) r.return = i, he = r;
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
              var ge = fe.memoizedProps, gt = fe.memoizedState, B = i.stateNode, R = B.getSnapshotBeforeUpdate(i.elementType === i.type ? ge : Ur(i.type, ge), gt);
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
    return fe = Df, Df = !1, fe;
  }
  function za(r, i, a) {
    var u = i.updateQueue;
    if (u = u !== null ? u.lastEffect : null, u !== null) {
      var h = u = u.next;
      do {
        if ((h.tag & r) === r) {
          var p = h.destroy;
          h.destroy = void 0, p !== void 0 && Lu(i, a, p);
        }
        h = h.next;
      } while (h !== u);
    }
  }
  function K0(r, i) {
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
  function Iu(r) {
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
  function Pf(r) {
    var i = r.alternate;
    i !== null && (r.alternate = null, Pf(i)), r.child = null, r.deletions = null, r.sibling = null, r.tag === 5 && (i = r.stateNode, i !== null && (delete i[en], delete i[ga], delete i[Zl], delete i[H6], delete i[$6])), r.stateNode = null, r.return = null, r.dependencies = null, r.memoizedProps = null, r.memoizedState = null, r.pendingProps = null, r.stateNode = null, r.updateQueue = null;
  }
  function Nf(r) {
    return r.tag === 5 || r.tag === 3 || r.tag === 4;
  }
  function jf(r) {
    e: for (; ; ) {
      for (; r.sibling === null; ) {
        if (r.return === null || Nf(r.return)) return null;
        r = r.return;
      }
      for (r.sibling.return = r.return, r = r.sibling; r.tag !== 5 && r.tag !== 6 && r.tag !== 18; ) {
        if (r.flags & 2 || r.child === null || r.tag === 4) continue e;
        r.child.return = r, r = r.child;
      }
      if (!(r.flags & 2)) return r.stateNode;
    }
  }
  function Bu(r, i, a) {
    var u = r.tag;
    if (u === 5 || u === 6) r = r.stateNode, i ? a.nodeType === 8 ? a.parentNode.insertBefore(r, i) : a.insertBefore(r, i) : (a.nodeType === 8 ? (i = a.parentNode, i.insertBefore(r, a)) : (i = a, i.appendChild(r)), a = a._reactRootContainer, a != null || i.onclick !== null || (i.onclick = M0));
    else if (u !== 4 && (r = r.child, r !== null)) for (Bu(r, i, a), r = r.sibling; r !== null; ) Bu(r, i, a), r = r.sibling;
  }
  function Ou(r, i, a) {
    var u = r.tag;
    if (u === 5 || u === 6) r = r.stateNode, i ? a.insertBefore(r, i) : a.appendChild(r);
    else if (u !== 4 && (r = r.child, r !== null)) for (Ou(r, i, a), r = r.sibling; r !== null; ) Ou(r, i, a), r = r.sibling;
  }
  var Lt = null, Wr = !1;
  function ti(r, i, a) {
    for (a = a.child; a !== null; ) Rf(r, i, a), a = a.sibling;
  }
  function Rf(r, i, a) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function") try {
      Pt.onCommitFiberUnmount(Dt, a);
    } catch {
    }
    switch (a.tag) {
      case 5:
        _t || bs(a, i);
      case 6:
        var u = Lt, h = Wr;
        Lt = null, ti(r, i, a), Lt = u, Wr = h, Lt !== null && (Wr ? (r = Lt, a = a.stateNode, r.nodeType === 8 ? r.parentNode.removeChild(a) : r.removeChild(a)) : Lt.removeChild(a.stateNode));
        break;
      case 18:
        Lt !== null && (Wr ? (r = Lt, a = a.stateNode, r.nodeType === 8 ? Ql(r.parentNode, a) : r.nodeType === 1 && Ql(r, a), aa(r)) : Ql(Lt, a.stateNode));
        break;
      case 4:
        u = Lt, h = Wr, Lt = a.stateNode.containerInfo, Wr = !0, ti(r, i, a), Lt = u, Wr = h;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!_t && (u = a.updateQueue, u !== null && (u = u.lastEffect, u !== null))) {
          h = u = u.next;
          do {
            var p = h, S = p.destroy;
            p = p.tag, S !== void 0 && ((p & 2) !== 0 || (p & 4) !== 0) && Lu(a, i, S), h = h.next;
          } while (h !== u);
        }
        ti(r, i, a);
        break;
      case 1:
        if (!_t && (bs(a, i), u = a.stateNode, typeof u.componentWillUnmount == "function")) try {
          u.props = a.memoizedProps, u.state = a.memoizedState, u.componentWillUnmount();
        } catch (M) {
          mt(a, i, M);
        }
        ti(r, i, a);
        break;
      case 21:
        ti(r, i, a);
        break;
      case 22:
        a.mode & 1 ? (_t = (u = _t) || a.memoizedState !== null, ti(r, i, a), _t = u) : ti(r, i, a);
        break;
      default:
        ti(r, i, a);
    }
  }
  function Lf(r) {
    var i = r.updateQueue;
    if (i !== null) {
      r.updateQueue = null;
      var a = r.stateNode;
      a === null && (a = r.stateNode = new s7()), i.forEach(function(u) {
        var h = p7.bind(null, r, u);
        a.has(u) || (a.add(u), u.then(h, h));
      });
    }
  }
  function Gr(r, i) {
    var a = i.deletions;
    if (a !== null) for (var u = 0; u < a.length; u++) {
      var h = a[u];
      try {
        var p = r, S = i, M = S;
        e: for (; M !== null; ) {
          switch (M.tag) {
            case 5:
              Lt = M.stateNode, Wr = !1;
              break e;
            case 3:
              Lt = M.stateNode.containerInfo, Wr = !0;
              break e;
            case 4:
              Lt = M.stateNode.containerInfo, Wr = !0;
              break e;
          }
          M = M.return;
        }
        if (Lt === null) throw Error(n(160));
        Rf(p, S, h), Lt = null, Wr = !1;
        var N = h.alternate;
        N !== null && (N.return = null), h.return = null;
      } catch ($) {
        mt(h, i, $);
      }
    }
    if (i.subtreeFlags & 12854) for (i = i.child; i !== null; ) If(i, r), i = i.sibling;
  }
  function If(r, i) {
    var a = r.alternate, u = r.flags;
    switch (r.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Gr(i, r), nn(r), u & 4) {
          try {
            za(3, r, r.return), K0(3, r);
          } catch (ge) {
            mt(r, r.return, ge);
          }
          try {
            za(5, r, r.return);
          } catch (ge) {
            mt(r, r.return, ge);
          }
        }
        break;
      case 1:
        Gr(i, r), nn(r), u & 512 && a !== null && bs(a, a.return);
        break;
      case 5:
        if (Gr(i, r), nn(r), u & 512 && a !== null && bs(a, a.return), r.flags & 32) {
          var h = r.stateNode;
          try {
            Fn(h, "");
          } catch (ge) {
            mt(r, r.return, ge);
          }
        }
        if (u & 4 && (h = r.stateNode, h != null)) {
          var p = r.memoizedProps, S = a !== null ? a.memoizedProps : p, M = r.type, N = r.updateQueue;
          if (r.updateQueue = null, N !== null) try {
            M === "input" && p.type === "radio" && p.name != null && On(h, p), Ws(M, S);
            var $ = Ws(M, p);
            for (S = 0; S < N.length; S += 2) {
              var X = N[S], J = N[S + 1];
              X === "style" ? vt(h, J) : X === "dangerouslySetInnerHTML" ? Vr(h, J) : X === "children" ? Fn(h, J) : U(h, X, J, $);
            }
            switch (M) {
              case "input":
                Wt(h, p);
                break;
              case "textarea":
                bi(h, p);
                break;
              case "select":
                var K = h._wrapperState.wasMultiple;
                h._wrapperState.wasMultiple = !!p.multiple;
                var ce = p.value;
                ce != null ? Tr(h, !!p.multiple, ce, !1) : K !== !!p.multiple && (p.defaultValue != null ? Tr(
                  h,
                  !!p.multiple,
                  p.defaultValue,
                  !0
                ) : Tr(h, !!p.multiple, p.multiple ? [] : "", !1));
            }
            h[ga] = p;
          } catch (ge) {
            mt(r, r.return, ge);
          }
        }
        break;
      case 6:
        if (Gr(i, r), nn(r), u & 4) {
          if (r.stateNode === null) throw Error(n(162));
          h = r.stateNode, p = r.memoizedProps;
          try {
            h.nodeValue = p;
          } catch (ge) {
            mt(r, r.return, ge);
          }
        }
        break;
      case 3:
        if (Gr(i, r), nn(r), u & 4 && a !== null && a.memoizedState.isDehydrated) try {
          aa(i.containerInfo);
        } catch (ge) {
          mt(r, r.return, ge);
        }
        break;
      case 4:
        Gr(i, r), nn(r);
        break;
      case 13:
        Gr(i, r), nn(r), h = r.child, h.flags & 8192 && (p = h.memoizedState !== null, h.stateNode.isHidden = p, !p || h.alternate !== null && h.alternate.memoizedState !== null || (qu = Ne())), u & 4 && Lf(r);
        break;
      case 22:
        if (X = a !== null && a.memoizedState !== null, r.mode & 1 ? (_t = ($ = _t) || X, Gr(i, r), _t = $) : Gr(i, r), nn(r), u & 8192) {
          if ($ = r.memoizedState !== null, (r.stateNode.isHidden = $) && !X && (r.mode & 1) !== 0) for (he = r, X = r.child; X !== null; ) {
            for (J = he = X; he !== null; ) {
              switch (K = he, ce = K.child, K.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  za(4, K, K.return);
                  break;
                case 1:
                  bs(K, K.return);
                  var fe = K.stateNode;
                  if (typeof fe.componentWillUnmount == "function") {
                    u = K, a = K.return;
                    try {
                      i = u, fe.props = i.memoizedProps, fe.state = i.memoizedState, fe.componentWillUnmount();
                    } catch (ge) {
                      mt(u, a, ge);
                    }
                  }
                  break;
                case 5:
                  bs(K, K.return);
                  break;
                case 22:
                  if (K.memoizedState !== null) {
                    Ff(J);
                    continue;
                  }
              }
              ce !== null ? (ce.return = K, he = ce) : Ff(J);
            }
            X = X.sibling;
          }
          e: for (X = null, J = r; ; ) {
            if (J.tag === 5) {
              if (X === null) {
                X = J;
                try {
                  h = J.stateNode, $ ? (p = h.style, typeof p.setProperty == "function" ? p.setProperty("display", "none", "important") : p.display = "none") : (M = J.stateNode, N = J.memoizedProps.style, S = N != null && N.hasOwnProperty("display") ? N.display : null, M.style.display = _s("display", S));
                } catch (ge) {
                  mt(r, r.return, ge);
                }
              }
            } else if (J.tag === 6) {
              if (X === null) try {
                J.stateNode.nodeValue = $ ? "" : J.memoizedProps;
              } catch (ge) {
                mt(r, r.return, ge);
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
        Gr(i, r), nn(r), u & 4 && Lf(r);
        break;
      case 21:
        break;
      default:
        Gr(
          i,
          r
        ), nn(r);
    }
  }
  function nn(r) {
    var i = r.flags;
    if (i & 2) {
      try {
        e: {
          for (var a = r.return; a !== null; ) {
            if (Nf(a)) {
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
            var p = jf(r);
            Ou(r, p, h);
            break;
          case 3:
          case 4:
            var S = u.stateNode.containerInfo, M = jf(r);
            Bu(r, M, S);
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
  function o7(r, i, a) {
    he = r, Bf(r);
  }
  function Bf(r, i, a) {
    for (var u = (r.mode & 1) !== 0; he !== null; ) {
      var h = he, p = h.child;
      if (h.tag === 22 && u) {
        var S = h.memoizedState !== null || Y0;
        if (!S) {
          var M = h.alternate, N = M !== null && M.memoizedState !== null || _t;
          M = Y0;
          var $ = _t;
          if (Y0 = S, (_t = N) && !$) for (he = h; he !== null; ) S = he, N = S.child, S.tag === 22 && S.memoizedState !== null ? Vf(h) : N !== null ? (N.return = S, he = N) : Vf(h);
          for (; p !== null; ) he = p, Bf(p), p = p.sibling;
          he = h, Y0 = M, _t = $;
        }
        Of(r);
      } else (h.subtreeFlags & 8772) !== 0 && p !== null ? (p.return = h, he = p) : Of(r);
    }
  }
  function Of(r) {
    for (; he !== null; ) {
      var i = he;
      if ((i.flags & 8772) !== 0) {
        var a = i.alternate;
        try {
          if ((i.flags & 8772) !== 0) switch (i.tag) {
            case 0:
            case 11:
            case 15:
              _t || K0(5, i);
              break;
            case 1:
              var u = i.stateNode;
              if (i.flags & 4 && !_t) if (a === null) u.componentDidMount();
              else {
                var h = i.elementType === i.type ? a.memoizedProps : Ur(i.type, a.memoizedProps);
                u.componentDidUpdate(h, a.memoizedState, u.__reactInternalSnapshotBeforeUpdate);
              }
              var p = i.updateQueue;
              p !== null && Oh(i, p, u);
              break;
            case 3:
              var S = i.updateQueue;
              if (S !== null) {
                if (a = null, i.child !== null) switch (i.child.tag) {
                  case 5:
                    a = i.child.stateNode;
                    break;
                  case 1:
                    a = i.child.stateNode;
                }
                Oh(i, S, a);
              }
              break;
            case 5:
              var M = i.stateNode;
              if (a === null && i.flags & 4) {
                a = M;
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
                    J !== null && aa(J);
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
          _t || i.flags & 512 && Iu(i);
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
  function Ff(r) {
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
  function Vf(r) {
    for (; he !== null; ) {
      var i = he;
      try {
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            var a = i.return;
            try {
              K0(4, i);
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
            var p = i.return;
            try {
              Iu(i);
            } catch (N) {
              mt(i, p, N);
            }
            break;
          case 5:
            var S = i.return;
            try {
              Iu(i);
            } catch (N) {
              mt(i, S, N);
            }
        }
      } catch (N) {
        mt(i, i.return, N);
      }
      if (i === r) {
        he = null;
        break;
      }
      var M = i.sibling;
      if (M !== null) {
        M.return = i.return, he = M;
        break;
      }
      he = i.return;
    }
  }
  var l7 = Math.ceil, X0 = _.ReactCurrentDispatcher, Fu = _.ReactCurrentOwner, jr = _.ReactCurrentBatchConfig, $e = 0, jt = null, yt = null, It = 0, gr = 0, Ss = Xn(0), kt = 0, Ea = null, Ii = 0, Q0 = 0, Vu = 0, Da = null, or = null, qu = 0, ks = 1 / 0, Mn = null, Z0 = !1, Hu = null, ri = null, J0 = !1, ni = null, eo = 0, Pa = 0, $u = null, to = -1, ro = 0;
  function Kt() {
    return ($e & 6) !== 0 ? Ne() : to !== -1 ? to : to = Ne();
  }
  function ii(r) {
    return (r.mode & 1) === 0 ? 1 : ($e & 2) !== 0 && It !== 0 ? It & -It : U6.transition !== null ? (ro === 0 && (ro = Nd()), ro) : (r = Ke, r !== 0 || (r = window.event, r = r === void 0 ? 16 : qd(r.type)), r);
  }
  function Yr(r, i, a, u) {
    if (50 < Pa) throw Pa = 0, $u = null, Error(n(185));
    ta(r, a, u), (($e & 2) === 0 || r !== jt) && (r === jt && (($e & 2) === 0 && (Q0 |= a), kt === 4 && si(r, It)), lr(r, u), a === 1 && $e === 0 && (i.mode & 1) === 0 && (ks = Ne() + 500, D0 && Zn()));
  }
  function lr(r, i) {
    var a = r.callbackNode;
    U3(r, i);
    var u = zi(r, r === jt ? It : 0);
    if (u === 0) a !== null && Ye(a), r.callbackNode = null, r.callbackPriority = 0;
    else if (i = u & -u, r.callbackPriority !== i) {
      if (a != null && Ye(a), i === 1) r.tag === 0 ? _6(Hf.bind(null, r)) : Mh(Hf.bind(null, r)), V6(function() {
        ($e & 6) === 0 && Zn();
      }), a = null;
      else {
        switch (jd(u)) {
          case 1:
            a = rr;
            break;
          case 4:
            a = qr;
            break;
          case 16:
            a = ft;
            break;
          case 536870912:
            a = nr;
            break;
          default:
            a = ft;
        }
        a = Xf(a, qf.bind(null, r));
      }
      r.callbackPriority = i, r.callbackNode = a;
    }
  }
  function qf(r, i) {
    if (to = -1, ro = 0, ($e & 6) !== 0) throw Error(n(327));
    var a = r.callbackNode;
    if (Cs() && r.callbackNode !== a) return null;
    var u = zi(r, r === jt ? It : 0);
    if (u === 0) return null;
    if ((u & 30) !== 0 || (u & r.expiredLanes) !== 0 || i) i = no(r, u);
    else {
      i = u;
      var h = $e;
      $e |= 2;
      var p = _f();
      (jt !== r || It !== i) && (Mn = null, ks = Ne() + 500, Oi(r, i));
      do
        try {
          d7();
          break;
        } catch (M) {
          $f(r, M);
        }
      while (!0);
      ou(), X0.current = p, $e = h, yt !== null ? i = 0 : (jt = null, It = 0, i = kt);
    }
    if (i !== 0) {
      if (i === 2 && (h = kl(r), h !== 0 && (u = h, i = _u(r, h))), i === 1) throw a = Ea, Oi(r, 0), si(r, u), lr(r, Ne()), a;
      if (i === 6) si(r, u);
      else {
        if (h = r.current.alternate, (u & 30) === 0 && !u7(h) && (i = no(r, u), i === 2 && (p = kl(r), p !== 0 && (u = p, i = _u(r, p))), i === 1)) throw a = Ea, Oi(r, 0), si(r, u), lr(r, Ne()), a;
        switch (r.finishedWork = h, r.finishedLanes = u, i) {
          case 0:
          case 1:
            throw Error(n(345));
          case 2:
            Fi(r, or, Mn);
            break;
          case 3:
            if (si(r, u), (u & 130023424) === u && (i = qu + 500 - Ne(), 10 < i)) {
              if (zi(r, 0) !== 0) break;
              if (h = r.suspendedLanes, (h & u) !== u) {
                Kt(), r.pingedLanes |= r.suspendedLanes & h;
                break;
              }
              r.timeoutHandle = Xl(Fi.bind(null, r, or, Mn), i);
              break;
            }
            Fi(r, or, Mn);
            break;
          case 4:
            if (si(r, u), (u & 4194240) === u) break;
            for (i = r.eventTimes, h = -1; 0 < u; ) {
              var S = 31 - Vt(u);
              p = 1 << S, S = i[S], S > h && (h = S), u &= ~p;
            }
            if (u = h, u = Ne() - u, u = (120 > u ? 120 : 480 > u ? 480 : 1080 > u ? 1080 : 1920 > u ? 1920 : 3e3 > u ? 3e3 : 4320 > u ? 4320 : 1960 * l7(u / 1960)) - u, 10 < u) {
              r.timeoutHandle = Xl(Fi.bind(null, r, or, Mn), u);
              break;
            }
            Fi(r, or, Mn);
            break;
          case 5:
            Fi(r, or, Mn);
            break;
          default:
            throw Error(n(329));
        }
      }
    }
    return lr(r, Ne()), r.callbackNode === a ? qf.bind(null, r) : null;
  }
  function _u(r, i) {
    var a = Da;
    return r.current.memoizedState.isDehydrated && (Oi(r, i).flags |= 256), r = no(r, i), r !== 2 && (i = or, or = a, i !== null && Uu(i)), r;
  }
  function Uu(r) {
    or === null ? or = r : or.push.apply(or, r);
  }
  function u7(r) {
    for (var i = r; ; ) {
      if (i.flags & 16384) {
        var a = i.updateQueue;
        if (a !== null && (a = a.stores, a !== null)) for (var u = 0; u < a.length; u++) {
          var h = a[u], p = h.getSnapshot;
          h = h.value;
          try {
            if (!$r(p(), h)) return !1;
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
    for (i &= ~Vu, i &= ~Q0, r.suspendedLanes |= i, r.pingedLanes &= ~i, r = r.expirationTimes; 0 < i; ) {
      var a = 31 - Vt(i), u = 1 << a;
      r[a] = -1, i &= ~u;
    }
  }
  function Hf(r) {
    if (($e & 6) !== 0) throw Error(n(327));
    Cs();
    var i = zi(r, 0);
    if ((i & 1) === 0) return lr(r, Ne()), null;
    var a = no(r, i);
    if (r.tag !== 0 && a === 2) {
      var u = kl(r);
      u !== 0 && (i = u, a = _u(r, u));
    }
    if (a === 1) throw a = Ea, Oi(r, 0), si(r, i), lr(r, Ne()), a;
    if (a === 6) throw Error(n(345));
    return r.finishedWork = r.current.alternate, r.finishedLanes = i, Fi(r, or, Mn), lr(r, Ne()), null;
  }
  function Wu(r, i) {
    var a = $e;
    $e |= 1;
    try {
      return r(i);
    } finally {
      $e = a, $e === 0 && (ks = Ne() + 500, D0 && Zn());
    }
  }
  function Bi(r) {
    ni !== null && ni.tag === 0 && ($e & 6) === 0 && Cs();
    var i = $e;
    $e |= 1;
    var a = jr.transition, u = Ke;
    try {
      if (jr.transition = null, Ke = 1, r) return r();
    } finally {
      Ke = u, jr.transition = a, $e = i, ($e & 6) === 0 && Zn();
    }
  }
  function Gu() {
    gr = Ss.current, nt(Ss);
  }
  function Oi(r, i) {
    r.finishedWork = null, r.finishedLanes = 0;
    var a = r.timeoutHandle;
    if (a !== -1 && (r.timeoutHandle = -1, F6(a)), yt !== null) for (a = yt.return; a !== null; ) {
      var u = a;
      switch (ru(u), u.tag) {
        case 1:
          u = u.type.childContextTypes, u != null && z0();
          break;
        case 3:
          xs(), nt(ir), nt(qt), pu();
          break;
        case 5:
          fu(u);
          break;
        case 4:
          xs();
          break;
        case 13:
          nt(ut);
          break;
        case 19:
          nt(ut);
          break;
        case 10:
          lu(u.type._context);
          break;
        case 22:
        case 23:
          Gu();
      }
      a = a.return;
    }
    if (jt = r, yt = r = ai(r.current, null), It = gr = i, kt = 0, Ea = null, Vu = Q0 = Ii = 0, or = Da = null, ji !== null) {
      for (i = 0; i < ji.length; i++) if (a = ji[i], u = a.interleaved, u !== null) {
        a.interleaved = null;
        var h = u.next, p = a.pending;
        if (p !== null) {
          var S = p.next;
          p.next = h, u.next = S;
        }
        a.pending = u;
      }
      ji = null;
    }
    return r;
  }
  function $f(r, i) {
    do {
      var a = yt;
      try {
        if (ou(), V0.current = _0, q0) {
          for (var u = ct.memoizedState; u !== null; ) {
            var h = u.queue;
            h !== null && (h.pending = null), u = u.next;
          }
          q0 = !1;
        }
        if (Li = 0, Nt = St = ct = null, ka = !1, Ca = 0, Fu.current = null, a === null || a.return === null) {
          kt = 1, Ea = i, yt = null;
          break;
        }
        e: {
          var p = r, S = a.return, M = a, N = i;
          if (i = It, M.flags |= 32768, N !== null && typeof N == "object" && typeof N.then == "function") {
            var $ = N, X = M, J = X.tag;
            if ((X.mode & 1) === 0 && (J === 0 || J === 11 || J === 15)) {
              var K = X.alternate;
              K ? (X.updateQueue = K.updateQueue, X.memoizedState = K.memoizedState, X.lanes = K.lanes) : (X.updateQueue = null, X.memoizedState = null);
            }
            var ce = mf(S);
            if (ce !== null) {
              ce.flags &= -257, pf(ce, S, M, p, i), ce.mode & 1 && ff(p, $, i), i = ce, N = $;
              var fe = i.updateQueue;
              if (fe === null) {
                var ge = /* @__PURE__ */ new Set();
                ge.add(N), i.updateQueue = ge;
              } else fe.add(N);
              break e;
            } else {
              if ((i & 1) === 0) {
                ff(p, $, i), Yu();
                break e;
              }
              N = Error(n(426));
            }
          } else if (at && M.mode & 1) {
            var gt = mf(S);
            if (gt !== null) {
              (gt.flags & 65536) === 0 && (gt.flags |= 256), pf(gt, S, M, p, i), su(ws(N, M));
              break e;
            }
          }
          p = N = ws(N, M), kt !== 4 && (kt = 2), Da === null ? Da = [p] : Da.push(p), p = S;
          do {
            switch (p.tag) {
              case 3:
                p.flags |= 65536, i &= -i, p.lanes |= i;
                var B = df(p, N, i);
                Bh(p, B);
                break e;
              case 1:
                M = N;
                var R = p.type, F = p.stateNode;
                if ((p.flags & 128) === 0 && (typeof R.getDerivedStateFromError == "function" || F !== null && typeof F.componentDidCatch == "function" && (ri === null || !ri.has(F)))) {
                  p.flags |= 65536, i &= -i, p.lanes |= i;
                  var ie = hf(p, M, i);
                  Bh(p, ie);
                  break e;
                }
            }
            p = p.return;
          } while (p !== null);
        }
        Wf(a);
      } catch (ye) {
        i = ye, yt === a && a !== null && (yt = a = a.return);
        continue;
      }
      break;
    } while (!0);
  }
  function _f() {
    var r = X0.current;
    return X0.current = _0, r === null ? _0 : r;
  }
  function Yu() {
    (kt === 0 || kt === 3 || kt === 2) && (kt = 4), jt === null || (Ii & 268435455) === 0 && (Q0 & 268435455) === 0 || si(jt, It);
  }
  function no(r, i) {
    var a = $e;
    $e |= 2;
    var u = _f();
    (jt !== r || It !== i) && (Mn = null, Oi(r, i));
    do
      try {
        c7();
        break;
      } catch (h) {
        $f(r, h);
      }
    while (!0);
    if (ou(), $e = a, X0.current = u, yt !== null) throw Error(n(261));
    return jt = null, It = 0, kt;
  }
  function c7() {
    for (; yt !== null; ) Uf(yt);
  }
  function d7() {
    for (; yt !== null && !He(); ) Uf(yt);
  }
  function Uf(r) {
    var i = Kf(r.alternate, r, gr);
    r.memoizedProps = r.pendingProps, i === null ? Wf(r) : yt = i, Fu.current = null;
  }
  function Wf(r) {
    var i = r;
    do {
      var a = i.alternate;
      if (r = i.return, (i.flags & 32768) === 0) {
        if (a = n7(a, i, gr), a !== null) {
          yt = a;
          return;
        }
      } else {
        if (a = i7(a, i), a !== null) {
          a.flags &= 32767, yt = a;
          return;
        }
        if (r !== null) r.flags |= 32768, r.subtreeFlags = 0, r.deletions = null;
        else {
          kt = 6, yt = null;
          return;
        }
      }
      if (i = i.sibling, i !== null) {
        yt = i;
        return;
      }
      yt = i = r;
    } while (i !== null);
    kt === 0 && (kt = 5);
  }
  function Fi(r, i, a) {
    var u = Ke, h = jr.transition;
    try {
      jr.transition = null, Ke = 1, h7(r, i, a, u);
    } finally {
      jr.transition = h, Ke = u;
    }
    return null;
  }
  function h7(r, i, a, u) {
    do
      Cs();
    while (ni !== null);
    if (($e & 6) !== 0) throw Error(n(327));
    a = r.finishedWork;
    var h = r.finishedLanes;
    if (a === null) return null;
    if (r.finishedWork = null, r.finishedLanes = 0, a === r.current) throw Error(n(177));
    r.callbackNode = null, r.callbackPriority = 0;
    var p = a.lanes | a.childLanes;
    if (W3(r, p), r === jt && (yt = jt = null, It = 0), (a.subtreeFlags & 2064) === 0 && (a.flags & 2064) === 0 || J0 || (J0 = !0, Xf(ft, function() {
      return Cs(), null;
    })), p = (a.flags & 15990) !== 0, (a.subtreeFlags & 15990) !== 0 || p) {
      p = jr.transition, jr.transition = null;
      var S = Ke;
      Ke = 1;
      var M = $e;
      $e |= 4, Fu.current = null, a7(r, a), If(a, r), N6(Yl), m0 = !!Gl, Yl = Gl = null, r.current = a, o7(a), st(), $e = M, Ke = S, jr.transition = p;
    } else r.current = a;
    if (J0 && (J0 = !1, ni = r, eo = h), p = r.pendingLanes, p === 0 && (ri = null), Hr(a.stateNode), lr(r, Ne()), i !== null) for (u = r.onRecoverableError, a = 0; a < i.length; a++) h = i[a], u(h.value, { componentStack: h.stack, digest: h.digest });
    if (Z0) throw Z0 = !1, r = Hu, Hu = null, r;
    return (eo & 1) !== 0 && r.tag !== 0 && Cs(), p = r.pendingLanes, (p & 1) !== 0 ? r === $u ? Pa++ : (Pa = 0, $u = r) : Pa = 0, Zn(), null;
  }
  function Cs() {
    if (ni !== null) {
      var r = jd(eo), i = jr.transition, a = Ke;
      try {
        if (jr.transition = null, Ke = 16 > r ? 16 : r, ni === null) var u = !1;
        else {
          if (r = ni, ni = null, eo = 0, ($e & 6) !== 0) throw Error(n(331));
          var h = $e;
          for ($e |= 4, he = r.current; he !== null; ) {
            var p = he, S = p.child;
            if ((he.flags & 16) !== 0) {
              var M = p.deletions;
              if (M !== null) {
                for (var N = 0; N < M.length; N++) {
                  var $ = M[N];
                  for (he = $; he !== null; ) {
                    var X = he;
                    switch (X.tag) {
                      case 0:
                      case 11:
                      case 15:
                        za(8, X, p);
                    }
                    var J = X.child;
                    if (J !== null) J.return = X, he = J;
                    else for (; he !== null; ) {
                      X = he;
                      var K = X.sibling, ce = X.return;
                      if (Pf(X), X === $) {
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
                var fe = p.alternate;
                if (fe !== null) {
                  var ge = fe.child;
                  if (ge !== null) {
                    fe.child = null;
                    do {
                      var gt = ge.sibling;
                      ge.sibling = null, ge = gt;
                    } while (ge !== null);
                  }
                }
                he = p;
              }
            }
            if ((p.subtreeFlags & 2064) !== 0 && S !== null) S.return = p, he = S;
            else e: for (; he !== null; ) {
              if (p = he, (p.flags & 2048) !== 0) switch (p.tag) {
                case 0:
                case 11:
                case 15:
                  za(9, p, p.return);
              }
              var B = p.sibling;
              if (B !== null) {
                B.return = p.return, he = B;
                break e;
              }
              he = p.return;
            }
          }
          var R = r.current;
          for (he = R; he !== null; ) {
            S = he;
            var F = S.child;
            if ((S.subtreeFlags & 2064) !== 0 && F !== null) F.return = S, he = F;
            else e: for (S = R; he !== null; ) {
              if (M = he, (M.flags & 2048) !== 0) try {
                switch (M.tag) {
                  case 0:
                  case 11:
                  case 15:
                    K0(9, M);
                }
              } catch (ye) {
                mt(M, M.return, ye);
              }
              if (M === S) {
                he = null;
                break e;
              }
              var ie = M.sibling;
              if (ie !== null) {
                ie.return = M.return, he = ie;
                break e;
              }
              he = M.return;
            }
          }
          if ($e = h, Zn(), Pt && typeof Pt.onPostCommitFiberRoot == "function") try {
            Pt.onPostCommitFiberRoot(Dt, r);
          } catch {
          }
          u = !0;
        }
        return u;
      } finally {
        Ke = a, jr.transition = i;
      }
    }
    return !1;
  }
  function Gf(r, i, a) {
    i = ws(a, i), i = df(r, i, 1), r = ei(r, i, 1), i = Kt(), r !== null && (ta(r, 1, i), lr(r, i));
  }
  function mt(r, i, a) {
    if (r.tag === 3) Gf(r, r, a);
    else for (; i !== null; ) {
      if (i.tag === 3) {
        Gf(i, r, a);
        break;
      } else if (i.tag === 1) {
        var u = i.stateNode;
        if (typeof i.type.getDerivedStateFromError == "function" || typeof u.componentDidCatch == "function" && (ri === null || !ri.has(u))) {
          r = ws(a, r), r = hf(i, r, 1), i = ei(i, r, 1), r = Kt(), i !== null && (ta(i, 1, r), lr(i, r));
          break;
        }
      }
      i = i.return;
    }
  }
  function f7(r, i, a) {
    var u = r.pingCache;
    u !== null && u.delete(i), i = Kt(), r.pingedLanes |= r.suspendedLanes & a, jt === r && (It & a) === a && (kt === 4 || kt === 3 && (It & 130023424) === It && 500 > Ne() - qu ? Oi(r, 0) : Vu |= a), lr(r, i);
  }
  function Yf(r, i) {
    i === 0 && ((r.mode & 1) === 0 ? i = 1 : (i = zr, zr <<= 1, (zr & 130023424) === 0 && (zr = 4194304)));
    var a = Kt();
    r = kn(r, i), r !== null && (ta(r, i, a), lr(r, a));
  }
  function m7(r) {
    var i = r.memoizedState, a = 0;
    i !== null && (a = i.retryLane), Yf(r, a);
  }
  function p7(r, i) {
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
    u !== null && u.delete(i), Yf(r, a);
  }
  var Kf;
  Kf = function(r, i, a) {
    if (r !== null) if (r.memoizedProps !== i.pendingProps || ir.current) ar = !0;
    else {
      if ((r.lanes & a) === 0 && (i.flags & 128) === 0) return ar = !1, r7(r, i, a);
      ar = (r.flags & 131072) !== 0;
    }
    else ar = !1, at && (i.flags & 1048576) !== 0 && Ah(i, N0, i.index);
    switch (i.lanes = 0, i.tag) {
      case 2:
        var u = i.type;
        G0(r, i), r = i.pendingProps;
        var h = hs(i, qt.current);
        ys(i, a), h = yu(null, i, u, r, h, a);
        var p = xu();
        return i.flags |= 1, typeof h == "object" && h !== null && typeof h.render == "function" && h.$$typeof === void 0 ? (i.tag = 1, i.memoizedState = null, i.updateQueue = null, sr(u) ? (p = !0, E0(i)) : p = !1, i.memoizedState = h.state !== null && h.state !== void 0 ? h.state : null, du(i), h.updater = U0, i.stateNode = h, h._reactInternals = i, Tu(i, u, r, a), i = Eu(null, i, u, !0, p, a)) : (i.tag = 0, at && p && tu(i), Yt(null, i, h, a), i = i.child), i;
      case 16:
        u = i.elementType;
        e: {
          switch (G0(r, i), r = i.pendingProps, h = u._init, u = h(u._payload), i.type = u, h = i.tag = g7(u), r = Ur(u, r), h) {
            case 0:
              i = zu(null, i, u, r, a);
              break e;
            case 1:
              i = bf(null, i, u, r, a);
              break e;
            case 11:
              i = vf(null, i, u, r, a);
              break e;
            case 14:
              i = gf(null, i, u, Ur(u.type, r), a);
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
        return u = i.type, h = i.pendingProps, h = i.elementType === u ? h : Ur(u, h), zu(r, i, u, h, a);
      case 1:
        return u = i.type, h = i.pendingProps, h = i.elementType === u ? h : Ur(u, h), bf(r, i, u, h, a);
      case 3:
        e: {
          if (Sf(i), r === null) throw Error(n(387));
          u = i.pendingProps, p = i.memoizedState, h = p.element, Ih(r, i), O0(i, u, null, a);
          var S = i.memoizedState;
          if (u = S.element, p.isDehydrated) if (p = { element: u, isDehydrated: !1, cache: S.cache, pendingSuspenseBoundaries: S.pendingSuspenseBoundaries, transitions: S.transitions }, i.updateQueue.baseState = p, i.memoizedState = p, i.flags & 256) {
            h = ws(Error(n(423)), i), i = kf(r, i, u, a, h);
            break e;
          } else if (u !== h) {
            h = ws(Error(n(424)), i), i = kf(r, i, u, a, h);
            break e;
          } else for (vr = Kn(i.stateNode.containerInfo.firstChild), pr = i, at = !0, _r = null, a = Rh(i, null, u, a), i.child = a; a; ) a.flags = a.flags & -3 | 4096, a = a.sibling;
          else {
            if (ps(), u === h) {
              i = Tn(r, i, a);
              break e;
            }
            Yt(r, i, u, a);
          }
          i = i.child;
        }
        return i;
      case 5:
        return Fh(i), r === null && iu(i), u = i.type, h = i.pendingProps, p = r !== null ? r.memoizedProps : null, S = h.children, Kl(u, h) ? S = null : p !== null && Kl(u, p) && (i.flags |= 32), wf(r, i), Yt(r, i, S, a), i.child;
      case 6:
        return r === null && iu(i), null;
      case 13:
        return Cf(r, i, a);
      case 4:
        return hu(i, i.stateNode.containerInfo), u = i.pendingProps, r === null ? i.child = vs(i, null, u, a) : Yt(r, i, u, a), i.child;
      case 11:
        return u = i.type, h = i.pendingProps, h = i.elementType === u ? h : Ur(u, h), vf(r, i, u, h, a);
      case 7:
        return Yt(r, i, i.pendingProps, a), i.child;
      case 8:
        return Yt(r, i, i.pendingProps.children, a), i.child;
      case 12:
        return Yt(r, i, i.pendingProps.children, a), i.child;
      case 10:
        e: {
          if (u = i.type._context, h = i.pendingProps, p = i.memoizedProps, S = h.value, tt(L0, u._currentValue), u._currentValue = S, p !== null) if ($r(p.value, S)) {
            if (p.children === h.children && !ir.current) {
              i = Tn(r, i, a);
              break e;
            }
          } else for (p = i.child, p !== null && (p.return = i); p !== null; ) {
            var M = p.dependencies;
            if (M !== null) {
              S = p.child;
              for (var N = M.firstContext; N !== null; ) {
                if (N.context === u) {
                  if (p.tag === 1) {
                    N = Cn(-1, a & -a), N.tag = 2;
                    var $ = p.updateQueue;
                    if ($ !== null) {
                      $ = $.shared;
                      var X = $.pending;
                      X === null ? N.next = N : (N.next = X.next, X.next = N), $.pending = N;
                    }
                  }
                  p.lanes |= a, N = p.alternate, N !== null && (N.lanes |= a), uu(
                    p.return,
                    a,
                    i
                  ), M.lanes |= a;
                  break;
                }
                N = N.next;
              }
            } else if (p.tag === 10) S = p.type === i.type ? null : p.child;
            else if (p.tag === 18) {
              if (S = p.return, S === null) throw Error(n(341));
              S.lanes |= a, M = S.alternate, M !== null && (M.lanes |= a), uu(S, a, i), S = p.sibling;
            } else S = p.child;
            if (S !== null) S.return = p;
            else for (S = p; S !== null; ) {
              if (S === i) {
                S = null;
                break;
              }
              if (p = S.sibling, p !== null) {
                p.return = S.return, S = p;
                break;
              }
              S = S.return;
            }
            p = S;
          }
          Yt(r, i, h.children, a), i = i.child;
        }
        return i;
      case 9:
        return h = i.type, u = i.pendingProps.children, ys(i, a), h = Pr(h), u = u(h), i.flags |= 1, Yt(r, i, u, a), i.child;
      case 14:
        return u = i.type, h = Ur(u, i.pendingProps), h = Ur(u.type, h), gf(r, i, u, h, a);
      case 15:
        return yf(r, i, i.type, i.pendingProps, a);
      case 17:
        return u = i.type, h = i.pendingProps, h = i.elementType === u ? h : Ur(u, h), G0(r, i), i.tag = 1, sr(u) ? (r = !0, E0(i)) : r = !1, ys(i, a), uf(i, u, h), Tu(i, u, h, a), Eu(null, i, u, !0, r, a);
      case 19:
        return Mf(r, i, a);
      case 22:
        return xf(r, i, a);
    }
    throw Error(n(156, i.tag));
  };
  function Xf(r, i) {
    return ve(r, i);
  }
  function v7(r, i, a, u) {
    this.tag = r, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = i, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = u, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Rr(r, i, a, u) {
    return new v7(r, i, a, u);
  }
  function Ku(r) {
    return r = r.prototype, !(!r || !r.isReactComponent);
  }
  function g7(r) {
    if (typeof r == "function") return Ku(r) ? 1 : 0;
    if (r != null) {
      if (r = r.$$typeof, r === Me) return 11;
      if (r === qe) return 14;
    }
    return 2;
  }
  function ai(r, i) {
    var a = r.alternate;
    return a === null ? (a = Rr(r.tag, i, r.key, r.mode), a.elementType = r.elementType, a.type = r.type, a.stateNode = r.stateNode, a.alternate = r, r.alternate = a) : (a.pendingProps = i, a.type = r.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = r.flags & 14680064, a.childLanes = r.childLanes, a.lanes = r.lanes, a.child = r.child, a.memoizedProps = r.memoizedProps, a.memoizedState = r.memoizedState, a.updateQueue = r.updateQueue, i = r.dependencies, a.dependencies = i === null ? null : { lanes: i.lanes, firstContext: i.firstContext }, a.sibling = r.sibling, a.index = r.index, a.ref = r.ref, a;
  }
  function io(r, i, a, u, h, p) {
    var S = 2;
    if (u = r, typeof r == "function") Ku(r) && (S = 1);
    else if (typeof r == "string") S = 5;
    else e: switch (r) {
      case L:
        return Vi(a.children, h, p, i);
      case O:
        S = 8, h |= 8;
        break;
      case se:
        return r = Rr(12, a, i, h | 2), r.elementType = se, r.lanes = p, r;
      case Pe:
        return r = Rr(13, a, i, h), r.elementType = Pe, r.lanes = p, r;
      case Ve:
        return r = Rr(19, a, i, h), r.elementType = Ve, r.lanes = p, r;
      case ke:
        return so(a, h, p, i);
      default:
        if (typeof r == "object" && r !== null) switch (r.$$typeof) {
          case le:
            S = 10;
            break e;
          case De:
            S = 9;
            break e;
          case Me:
            S = 11;
            break e;
          case qe:
            S = 14;
            break e;
          case Ge:
            S = 16, u = null;
            break e;
        }
        throw Error(n(130, r == null ? r : typeof r, ""));
    }
    return i = Rr(S, a, i, h), i.elementType = r, i.type = u, i.lanes = p, i;
  }
  function Vi(r, i, a, u) {
    return r = Rr(7, r, u, i), r.lanes = a, r;
  }
  function so(r, i, a, u) {
    return r = Rr(22, r, u, i), r.elementType = ke, r.lanes = a, r.stateNode = { isHidden: !1 }, r;
  }
  function Xu(r, i, a) {
    return r = Rr(6, r, null, i), r.lanes = a, r;
  }
  function Qu(r, i, a) {
    return i = Rr(4, r.children !== null ? r.children : [], r.key, i), i.lanes = a, i.stateNode = { containerInfo: r.containerInfo, pendingChildren: null, implementation: r.implementation }, i;
  }
  function y7(r, i, a, u, h) {
    this.tag = i, this.containerInfo = r, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Cl(0), this.expirationTimes = Cl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Cl(0), this.identifierPrefix = u, this.onRecoverableError = h, this.mutableSourceEagerHydrationData = null;
  }
  function Zu(r, i, a, u, h, p, S, M, N) {
    return r = new y7(r, i, a, M, N), i === 1 ? (i = 1, p === !0 && (i |= 8)) : i = 0, p = Rr(3, null, null, i), r.current = p, p.stateNode = r, p.memoizedState = { element: u, isDehydrated: a, cache: null, transitions: null, pendingSuspenseBoundaries: null }, du(p), r;
  }
  function x7(r, i, a) {
    var u = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: ee, key: u == null ? null : "" + u, children: r, containerInfo: i, implementation: a };
  }
  function Qf(r) {
    if (!r) return Qn;
    r = r._reactInternals;
    e: {
      if (gn(r) !== r || r.tag !== 1) throw Error(n(170));
      var i = r;
      do {
        switch (i.tag) {
          case 3:
            i = i.stateNode.context;
            break e;
          case 1:
            if (sr(i.type)) {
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
      if (sr(a)) return Ch(r, a, i);
    }
    return i;
  }
  function Zf(r, i, a, u, h, p, S, M, N) {
    return r = Zu(a, u, !0, r, h, p, S, M, N), r.context = Qf(null), a = r.current, u = Kt(), h = ii(a), p = Cn(u, h), p.callback = i ?? null, ei(a, p, h), r.current.lanes = h, ta(r, h, u), lr(r, u), r;
  }
  function ao(r, i, a, u) {
    var h = i.current, p = Kt(), S = ii(h);
    return a = Qf(a), i.context === null ? i.context = a : i.pendingContext = a, i = Cn(p, S), i.payload = { element: r }, u = u === void 0 ? null : u, u !== null && (i.callback = u), r = ei(h, i, S), r !== null && (Yr(r, h, S, p), B0(r, h, S)), S;
  }
  function oo(r) {
    if (r = r.current, !r.child) return null;
    switch (r.child.tag) {
      case 5:
        return r.child.stateNode;
      default:
        return r.child.stateNode;
    }
  }
  function Jf(r, i) {
    if (r = r.memoizedState, r !== null && r.dehydrated !== null) {
      var a = r.retryLane;
      r.retryLane = a !== 0 && a < i ? a : i;
    }
  }
  function Ju(r, i) {
    Jf(r, i), (r = r.alternate) && Jf(r, i);
  }
  function w7() {
    return null;
  }
  var em = typeof reportError == "function" ? reportError : function(r) {
    console.error(r);
  };
  function ec(r) {
    this._internalRoot = r;
  }
  lo.prototype.render = ec.prototype.render = function(r) {
    var i = this._internalRoot;
    if (i === null) throw Error(n(409));
    ao(r, i, null, null);
  }, lo.prototype.unmount = ec.prototype.unmount = function() {
    var r = this._internalRoot;
    if (r !== null) {
      this._internalRoot = null;
      var i = r.containerInfo;
      Bi(function() {
        ao(null, r, null, null);
      }), i[xn] = null;
    }
  };
  function lo(r) {
    this._internalRoot = r;
  }
  lo.prototype.unstable_scheduleHydration = function(r) {
    if (r) {
      var i = Id();
      r = { blockedOn: null, target: r, priority: i };
      for (var a = 0; a < Wn.length && i !== 0 && i < Wn[a].priority; a++) ;
      Wn.splice(a, 0, r), a === 0 && Fd(r);
    }
  };
  function tc(r) {
    return !(!r || r.nodeType !== 1 && r.nodeType !== 9 && r.nodeType !== 11);
  }
  function uo(r) {
    return !(!r || r.nodeType !== 1 && r.nodeType !== 9 && r.nodeType !== 11 && (r.nodeType !== 8 || r.nodeValue !== " react-mount-point-unstable "));
  }
  function tm() {
  }
  function b7(r, i, a, u, h) {
    if (h) {
      if (typeof u == "function") {
        var p = u;
        u = function() {
          var $ = oo(S);
          p.call($);
        };
      }
      var S = Zf(i, u, r, 0, null, !1, !1, "", tm);
      return r._reactRootContainer = S, r[xn] = S.current, pa(r.nodeType === 8 ? r.parentNode : r), Bi(), S;
    }
    for (; h = r.lastChild; ) r.removeChild(h);
    if (typeof u == "function") {
      var M = u;
      u = function() {
        var $ = oo(N);
        M.call($);
      };
    }
    var N = Zu(r, 0, !1, null, null, !1, !1, "", tm);
    return r._reactRootContainer = N, r[xn] = N.current, pa(r.nodeType === 8 ? r.parentNode : r), Bi(function() {
      ao(i, N, a, u);
    }), N;
  }
  function co(r, i, a, u, h) {
    var p = a._reactRootContainer;
    if (p) {
      var S = p;
      if (typeof h == "function") {
        var M = h;
        h = function() {
          var N = oo(S);
          M.call(N);
        };
      }
      ao(i, S, r, h);
    } else S = b7(a, i, r, h, u);
    return oo(S);
  }
  Rd = function(r) {
    switch (r.tag) {
      case 3:
        var i = r.stateNode;
        if (i.current.memoizedState.isDehydrated) {
          var a = Ai(i.pendingLanes);
          a !== 0 && (Tl(i, a | 1), lr(i, Ne()), ($e & 6) === 0 && (ks = Ne() + 500, Zn()));
        }
        break;
      case 13:
        Bi(function() {
          var u = kn(r, 1);
          if (u !== null) {
            var h = Kt();
            Yr(u, r, 1, h);
          }
        }), Ju(r, 1);
    }
  }, Ml = function(r) {
    if (r.tag === 13) {
      var i = kn(r, 134217728);
      if (i !== null) {
        var a = Kt();
        Yr(i, r, 134217728, a);
      }
      Ju(r, 134217728);
    }
  }, Ld = function(r) {
    if (r.tag === 13) {
      var i = ii(r), a = kn(r, i);
      if (a !== null) {
        var u = Kt();
        Yr(a, r, i, u);
      }
      Ju(r, i);
    }
  }, Id = function() {
    return Ke;
  }, Bd = function(r, i) {
    var a = Ke;
    try {
      return Ke = r, i();
    } finally {
      Ke = a;
    }
  }, Ze = function(r, i, a) {
    switch (i) {
      case "input":
        if (Wt(r, a), i = a.name, a.type === "radio" && i != null) {
          for (a = r; a.parentNode; ) a = a.parentNode;
          for (a = a.querySelectorAll("input[name=" + JSON.stringify("" + i) + '][type="radio"]'), i = 0; i < a.length; i++) {
            var u = a[i];
            if (u !== r && u.form === r.form) {
              var h = A0(u);
              if (!h) throw Error(n(90));
              fn(u), Wt(u, h);
            }
          }
        }
        break;
      case "textarea":
        bi(r, a);
        break;
      case "select":
        i = a.value, i != null && Tr(r, !!a.multiple, i, !1);
    }
  }, u0 = Wu, Ys = Bi;
  var S7 = { usingClientEntryPoint: !1, Events: [ya, cs, A0, o0, l0, Wu] }, Na = { findFiberByHostInstance: Ei, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, k7 = { bundleType: Na.bundleType, version: Na.version, rendererPackageName: Na.rendererPackageName, rendererConfig: Na.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: _.ReactCurrentDispatcher, findHostInstanceByFiber: function(r) {
    return r = ea(r), r === null ? null : r.stateNode;
  }, findFiberByHostInstance: Na.findFiberByHostInstance || w7, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ho = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ho.isDisabled && ho.supportsFiber) try {
      Dt = ho.inject(k7), Pt = ho;
    } catch {
    }
  }
  return ur.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = S7, ur.createPortal = function(r, i) {
    var a = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!tc(i)) throw Error(n(200));
    return x7(r, i, null, a);
  }, ur.createRoot = function(r, i) {
    if (!tc(r)) throw Error(n(299));
    var a = !1, u = "", h = em;
    return i != null && (i.unstable_strictMode === !0 && (a = !0), i.identifierPrefix !== void 0 && (u = i.identifierPrefix), i.onRecoverableError !== void 0 && (h = i.onRecoverableError)), i = Zu(r, 1, !1, null, null, a, !1, u, h), r[xn] = i.current, pa(r.nodeType === 8 ? r.parentNode : r), new ec(i);
  }, ur.findDOMNode = function(r) {
    if (r == null) return null;
    if (r.nodeType === 1) return r;
    var i = r._reactInternals;
    if (i === void 0)
      throw typeof r.render == "function" ? Error(n(188)) : (r = Object.keys(r).join(","), Error(n(268, r)));
    return r = ea(i), r = r === null ? null : r.stateNode, r;
  }, ur.flushSync = function(r) {
    return Bi(r);
  }, ur.hydrate = function(r, i, a) {
    if (!uo(i)) throw Error(n(200));
    return co(null, r, i, !0, a);
  }, ur.hydrateRoot = function(r, i, a) {
    if (!tc(r)) throw Error(n(405));
    var u = a != null && a.hydratedSources || null, h = !1, p = "", S = em;
    if (a != null && (a.unstable_strictMode === !0 && (h = !0), a.identifierPrefix !== void 0 && (p = a.identifierPrefix), a.onRecoverableError !== void 0 && (S = a.onRecoverableError)), i = Zf(i, null, r, 1, a ?? null, h, !1, p, S), r[xn] = i.current, pa(r), u) for (r = 0; r < u.length; r++) a = u[r], h = a._getVersion, h = h(a._source), i.mutableSourceEagerHydrationData == null ? i.mutableSourceEagerHydrationData = [a, h] : i.mutableSourceEagerHydrationData.push(
      a,
      h
    );
    return new lo(i);
  }, ur.render = function(r, i, a) {
    if (!uo(i)) throw Error(n(200));
    return co(null, r, i, !1, a);
  }, ur.unmountComponentAtNode = function(r) {
    if (!uo(r)) throw Error(n(40));
    return r._reactRootContainer ? (Bi(function() {
      co(null, null, r, !1, function() {
        r._reactRootContainer = null, r[xn] = null;
      });
    }), !0) : !1;
  }, ur.unstable_batchedUpdates = Wu, ur.unstable_renderSubtreeIntoContainer = function(r, i, a, u) {
    if (!uo(a)) throw Error(n(200));
    if (r == null || r._reactInternals === void 0) throw Error(n(38));
    return co(r, i, a, !1, u);
  }, ur.version = "18.3.1-next-f1338f8080-20240426", ur;
}
var um;
function P7() {
  if (um) return ic.exports;
  um = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (e) {
        console.error(e);
      }
  }
  return t(), ic.exports = D7(), ic.exports;
}
var cm;
function N7() {
  if (cm) return fo;
  cm = 1;
  var t = P7();
  return fo.createRoot = t.createRoot, fo.hydrateRoot = t.hydrateRoot, fo;
}
var j7 = N7();
const B1 = V.createContext({});
function O1(t) {
  const e = V.useRef(null);
  return e.current === null && (e.current = t()), e.current;
}
const R7 = typeof window < "u", $a = R7 ? V.useLayoutEffect : V.useEffect, Zo = /* @__PURE__ */ V.createContext(null);
function F1(t, e) {
  t.indexOf(e) === -1 && t.push(e);
}
function Fo(t, e) {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}
const jn = (t, e, n) => n > e ? e : n < t ? t : n;
let Jo = () => {
};
const Pn = {}, V1 = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t), z4 = (t) => typeof t == "object" && t !== null, q1 = (t) => /^0[^.\s]+$/u.test(t);
// @__NO_SIDE_EFFECTS__
function E4(t) {
  let e;
  return () => (e === void 0 && (e = t()), e);
}
const Qr = /* @__NO_SIDE_EFFECTS__ */ (t) => t, r0 = (...t) => t.reduce((e, n) => (s) => n(e(s))), _a = /* @__NO_SIDE_EFFECTS__ */ (t, e, n) => {
  const s = e - t;
  return s ? (n - t) / s : 1;
};
class Vo {
  constructor() {
    this.subscriptions = [];
  }
  add(e) {
    return F1(this.subscriptions, e), () => this.remove(e);
  }
  remove(e) {
    Fo(this.subscriptions, e);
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
const Br = /* @__NO_SIDE_EFFECTS__ */ (t) => t * 1e3, Lr = /* @__NO_SIDE_EFFECTS__ */ (t) => t / 1e3, D4 = /* @__NO_SIDE_EFFECTS__ */ (t, e) => e ? t * (1e3 / e) : 0, P4 = (t, e, n) => (((1 - 3 * n + 3 * e) * t + (3 * n - 6 * e)) * t + 3 * e) * t, L7 = 1e-7, I7 = 12;
function B7(t, e, n, s, o) {
  let l, c, d = 0;
  do
    c = e + (n - e) / 2, l = P4(c, s, o) - t, l > 0 ? n = c : e = c;
  while (Math.abs(l) > L7 && ++d < I7);
  return c;
}
// @__NO_SIDE_EFFECTS__
function n0(t, e, n, s) {
  if (t === e && n === s)
    return Qr;
  const o = (l) => B7(l, 0, 1, t, n);
  return (l) => l === 0 || l === 1 ? l : P4(o(l), e, s);
}
const N4 = /* @__NO_SIDE_EFFECTS__ */ (t) => (e) => e <= 0.5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2, j4 = /* @__NO_SIDE_EFFECTS__ */ (t) => (e) => 1 - t(1 - e), R4 = /* @__PURE__ */ n0(0.33, 1.53, 0.69, 0.99), H1 = /* @__PURE__ */ j4(R4), L4 = /* @__PURE__ */ N4(H1), I4 = (t) => t >= 1 ? 1 : (t *= 2) < 1 ? 0.5 * H1(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))), $1 = (t) => 1 - Math.sin(Math.acos(t)), B4 = /* @__PURE__ */ j4($1), O4 = /* @__PURE__ */ N4($1), O7 = /* @__PURE__ */ n0(0.42, 0, 1, 1), F7 = /* @__PURE__ */ n0(0, 0, 0.58, 1), _1 = /* @__PURE__ */ n0(0.42, 0, 0.58, 1), V7 = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] != "number", F4 = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] == "number", q7 = {
  linear: Qr,
  easeIn: O7,
  easeInOut: _1,
  easeOut: F7,
  circIn: $1,
  circInOut: O4,
  circOut: B4,
  backIn: H1,
  backInOut: L4,
  backOut: R4,
  anticipate: I4
}, H7 = (t) => typeof t == "string", dm = (t) => {
  if (/* @__PURE__ */ F4(t)) {
    Jo(t.length === 4);
    const [e, n, s, o] = t;
    return /* @__PURE__ */ n0(e, n, s, o);
  } else if (H7(t))
    return q7[t];
  return t;
}, Tt = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
};
let zo;
function $7() {
  zo = void 0;
}
const Ot = {
  now: () => (zo === void 0 && Ot.set(Tt.isProcessing || Pn.useManualTiming ? Tt.timestamp : performance.now()), zo),
  set: (t) => {
    zo = t, queueMicrotask($7);
  }
}, js = (t) => Math.round(t * 1e5) / 1e5, V4 = (t) => (e) => typeof e == "string" && e.startsWith(t), q4 = /* @__PURE__ */ V4("--"), _7 = /* @__PURE__ */ V4("var(--"), U1 = (t) => _7(t) ? U7.test(t.split("/*")[0].trim()) : !1, U7 = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function hm(t) {
  return typeof t != "string" ? !1 : t.split("/*")[0].includes("var(--");
}
const Fs = {
  test: (t) => typeof t == "number",
  parse: parseFloat,
  transform: (t) => t
}, Ua = {
  ...Fs,
  transform: (t) => jn(0, 1, t)
}, mo = {
  ...Fs,
  default: 1
}, W1 = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function W7(t) {
  return t == null;
}
const G7 = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, G1 = (t, e) => (n) => !!(typeof n == "string" && G7.test(n) && n.startsWith(t) || e && !W7(n) && Object.prototype.hasOwnProperty.call(n, e)), H4 = (t, e, n) => (s) => {
  if (typeof s != "string")
    return s;
  const [o, l, c, d] = s.match(W1);
  return {
    [t]: parseFloat(o),
    [e]: parseFloat(l),
    [n]: parseFloat(c),
    alpha: d !== void 0 ? parseFloat(d) : 1
  };
}, Y7 = (t) => jn(0, 255, t), oc = {
  ...Fs,
  transform: (t) => Math.round(Y7(t))
}, Wi = {
  test: /* @__PURE__ */ G1("rgb", "red"),
  parse: /* @__PURE__ */ H4("red", "green", "blue"),
  transform: ({ red: t, green: e, blue: n, alpha: s = 1 }) => "rgba(" + oc.transform(t) + ", " + oc.transform(e) + ", " + oc.transform(n) + ", " + js(Ua.transform(s)) + ")"
};
function K7(t) {
  let e = "", n = "", s = "", o = "";
  return t.length > 5 ? (e = t.substring(1, 3), n = t.substring(3, 5), s = t.substring(5, 7), o = t.substring(7, 9)) : (e = t.substring(1, 2), n = t.substring(2, 3), s = t.substring(3, 4), o = t.substring(4, 5), e += e, n += n, s += s, o += o), {
    red: parseInt(e, 16),
    green: parseInt(n, 16),
    blue: parseInt(s, 16),
    alpha: o ? parseInt(o, 16) / 255 : 1
  };
}
const $c = {
  test: /* @__PURE__ */ G1("#"),
  parse: K7,
  transform: Wi.transform
}, i0 = /* @__NO_SIDE_EFFECTS__ */ (t) => ({
  test: (e) => typeof e == "string" && e.endsWith(t) && e.split(" ").length === 1,
  parse: parseFloat,
  transform: (e) => `${e}${t}`
}), zn = /* @__PURE__ */ i0("deg"), un = /* @__PURE__ */ i0("%"), me = /* @__PURE__ */ i0("px"), X7 = /* @__PURE__ */ i0("vh"), Q7 = /* @__PURE__ */ i0("vw"), fm = {
  ...un,
  parse: (t) => un.parse(t) / 100,
  transform: (t) => un.transform(t * 100)
}, Es = {
  test: /* @__PURE__ */ G1("hsl", "hue"),
  parse: /* @__PURE__ */ H4("hue", "saturation", "lightness"),
  transform: ({ hue: t, saturation: e, lightness: n, alpha: s = 1 }) => "hsla(" + Math.round(t) + ", " + un.transform(js(e)) + ", " + un.transform(js(n)) + ", " + js(Ua.transform(s)) + ")"
}, At = {
  test: (t) => Wi.test(t) || $c.test(t) || Es.test(t),
  parse: (t) => Wi.test(t) ? Wi.parse(t) : Es.test(t) ? Es.parse(t) : $c.parse(t),
  transform: (t) => typeof t == "string" ? t : t.hasOwnProperty("red") ? Wi.transform(t) : Es.transform(t),
  getAnimatableNone: (t) => {
    const e = At.parse(t);
    return e.alpha = 0, At.transform(e);
  }
}, Z7 = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, $4 = /* @__PURE__ */ new RegExp(W1.source), _4 = /* @__PURE__ */ new RegExp(Z7.source, "i");
function J7(t) {
  return isNaN(t) && typeof t == "string" && ($4.test(t) || _4.test(t));
}
const U4 = "number", W4 = "color", ev = "var", tv = "var(", mm = "${}", rv = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function nv(t) {
  const e = t.toString();
  return $4.test(e) || _4.test(e);
}
function Wa(t) {
  const e = t.toString(), n = [], s = {
    color: [],
    number: [],
    var: []
  }, o = [];
  let l = 0;
  const d = e.replace(rv, (m) => (At.test(m) ? (s.color.push(l), o.push(W4), n.push(At.parse(m))) : m.startsWith(tv) ? (s.var.push(l), o.push(ev), n.push(m)) : (s.number.push(l), o.push(U4), n.push(parseFloat(m))), ++l, mm)).split(mm);
  return { values: n, split: d, indexes: s, types: o };
}
function iv(t) {
  return Wa(t).values;
}
function G4({ split: t, types: e }) {
  const n = t.length;
  return (s) => {
    let o = "";
    for (let l = 0; l < n; l++)
      if (o += t[l], s[l] !== void 0) {
        const c = e[l];
        c === U4 ? o += js(s[l]) : c === W4 ? o += At.transform(s[l]) : o += s[l];
      }
    return o;
  };
}
function sv(t) {
  return G4(Wa(t));
}
const av = (t) => typeof t == "number" ? 0 : At.test(t) ? At.getAnimatableNone(t) : t, ov = (t, e) => typeof t == "number" ? e?.trim().endsWith("/") ? t : 0 : av(t);
function lv(t) {
  const e = Wa(t);
  return G4(e)(e.values.map((s, o) => ov(s, e.split[o])));
}
const xr = {
  test: J7,
  parse: iv,
  createTransformer: sv,
  getAnimatableNone: lv
};
function lc(t, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + (e - t) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t;
}
function uv({ hue: t, saturation: e, lightness: n, alpha: s }) {
  t /= 360, e /= 100, n /= 100;
  let o = 0, l = 0, c = 0;
  if (!e)
    o = l = c = n;
  else {
    const d = n < 0.5 ? n * (1 + e) : n + e - n * e, m = 2 * n - d;
    o = lc(m, d, t + 1 / 3), l = lc(m, d, t), c = lc(m, d, t - 1 / 3);
  }
  return {
    red: Math.round(o * 255),
    green: Math.round(l * 255),
    blue: Math.round(c * 255),
    alpha: s
  };
}
function qo(t, e) {
  return (n) => n > 0 ? e : t;
}
const Xe = (t, e, n) => t + (e - t) * n, uc = (t, e, n) => {
  const s = t * t, o = n * (e * e - s) + s;
  return o < 0 ? 0 : Math.sqrt(o);
}, cv = [$c, Wi, Es], dv = (t) => cv.find((e) => e.test(t));
function pm(t) {
  const e = dv(t);
  if (!e)
    return !1;
  let n = e.parse(t);
  return e === Es && (n = uv(n)), n;
}
const vm = (t, e) => {
  const n = pm(t), s = pm(e);
  if (!n || !s)
    return qo(t, e);
  const o = { ...n };
  return (l) => (o.red = uc(n.red, s.red, l), o.green = uc(n.green, s.green, l), o.blue = uc(n.blue, s.blue, l), o.alpha = Xe(n.alpha, s.alpha, l), Wi.transform(o));
}, _c = /* @__PURE__ */ new Set(["none", "hidden"]);
function hv(t, e) {
  return _c.has(t) ? (n) => n <= 0 ? t : e : (n) => n >= 1 ? e : t;
}
function fv(t, e) {
  return (n) => Xe(t, e, n);
}
function Y1(t) {
  return typeof t == "number" ? fv : typeof t == "string" ? U1(t) ? qo : At.test(t) ? vm : vv : Array.isArray(t) ? Y4 : typeof t == "object" ? At.test(t) ? vm : mv : qo;
}
function Y4(t, e) {
  const n = [...t], s = n.length, o = t.map((l, c) => Y1(l)(l, e[c]));
  return (l) => {
    for (let c = 0; c < s; c++)
      n[c] = o[c](l);
    return n;
  };
}
function mv(t, e) {
  const n = { ...t, ...e }, s = {};
  for (const o in n)
    t[o] !== void 0 && e[o] !== void 0 && (s[o] = Y1(t[o])(t[o], e[o]));
  return (o) => {
    for (const l in s)
      n[l] = s[l](o);
    return n;
  };
}
function pv(t, e) {
  const n = [], s = { color: 0, var: 0, number: 0 };
  for (let o = 0; o < e.values.length; o++) {
    const l = e.types[o], c = t.indexes[l][s[l]], d = t.values[c] ?? 0;
    n[o] = d, s[l]++;
  }
  return n;
}
const vv = (t, e) => {
  const n = xr.createTransformer(e), s = Wa(t), o = Wa(e);
  return s.indexes.var.length === o.indexes.var.length && s.indexes.color.length === o.indexes.color.length && s.indexes.number.length >= o.indexes.number.length ? _c.has(t) && !o.values.length || _c.has(e) && !s.values.length ? hv(t, e) : r0(Y4(pv(s, o), o.values), n) : qo(t, e);
}, gm = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function gv(t, e) {
  const n = gm.exec(t);
  if (!n)
    return;
  const s = gm.exec(e);
  if (!s || n[2] !== s[2])
    return;
  const o = n[2], l = parseFloat(n[1]), c = parseFloat(s[1]);
  return (d) => js(Xe(l, c, d)) + o;
}
function K1(t, e, n) {
  if (typeof t == "number" && typeof e == "number" && typeof n == "number")
    return Xe(t, e, n);
  if (typeof t == "string" && typeof e == "string") {
    const o = gv(t, e);
    if (o)
      return o;
  }
  return Y1(t)(t, e);
}
const po = [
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
function yv(t) {
  let e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), s = !1, o = !1;
  const l = /* @__PURE__ */ new Set();
  let c = {
    delta: 0,
    timestamp: 0,
    isProcessing: !1
  };
  function d(v) {
    l.has(v) && (n.add(v), t()), v(c);
  }
  const m = {
    /**
     * Schedule a process to run on the next frame.
     */
    schedule: (v, y = !1, w = !1) => {
      const T = w && s ? e : n;
      return y && l.add(v), T.add(v), v;
    },
    /**
     * Cancel the provided callback from running on the next frame.
     */
    cancel: (v) => {
      n.delete(v), l.delete(v);
    },
    /**
     * Execute all schedule callbacks.
     */
    process: (v) => {
      if (c = v, s) {
        o = !0;
        return;
      }
      s = !0;
      const y = e;
      e = n, n = y, e.forEach(d), e.clear(), s = !1, o && (o = !1, m.process(v));
    }
  };
  return m;
}
const xv = 40;
function K4(t, e, n = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
}) {
  let s = !1, o = !0;
  const l = () => s = !0, c = po.reduce((U, _) => (U[_] = yv(l), U), {}), { setup: d, read: m, resolveKeyframes: v, preUpdate: y, update: w, preRender: k, render: T, postRender: z } = c, P = () => {
    const U = Pn.useManualTiming, _ = U ? n.timestamp : performance.now();
    s = !1, U || (n.delta = o ? 1e3 / 60 : Math.max(Math.min(_ - n.timestamp, xv), 1)), n.timestamp = _, n.isProcessing = !0, d.process(n), m.process(n), v.process(n), y.process(n), w.process(n), k.process(n), T.process(n), z.process(n), n.isProcessing = !1, s && e && (o = !1, t(P));
  }, D = () => {
    s = !0, o = !0, n.isProcessing || t(P);
  };
  return { schedule: po.reduce((U, _) => {
    const Z = c[_];
    return U[_] = (ee, L = !1, O = !1) => (s || D(), Z.schedule(ee, L, O)), U;
  }, {}), cancel: (U) => {
    for (let _ = 0; _ < po.length; _++)
      c[po[_]].cancel(U);
  }, state: n, steps: c };
}
const { schedule: et, cancel: fi, steps: cc } = /* @__PURE__ */ K4(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Qr, !0, Tt), wv = (t) => {
  const e = ({ timestamp: n }) => t(n);
  return {
    start: (n = !0) => et.update(e, n),
    stop: () => fi(e),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => Tt.isProcessing ? Tt.timestamp : Ot.now()
  };
}, X4 = (t, e, n = 10) => {
  let s = "";
  const o = Math.max(Math.round(e / n), 2);
  for (let l = 0; l < o; l++)
    s += Math.round(t(l / (o - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${s.substring(0, s.length - 2)})`;
}, X1 = 2e4;
function Q1(t, e = 50, n = X1, s) {
  let o = 0, l = t.next(o);
  for (; !l.done && o < n; )
    o += e, l = t.next(o);
  return o >= n ? 1 / 0 : o;
}
function bv(t, e = 100, n) {
  const s = n({ ...t, keyframes: [0, e] }), o = Math.min(Q1(s), X1);
  return {
    type: "keyframes",
    ease: (l) => s.next(o * l).value / e,
    duration: /* @__PURE__ */ Lr(o)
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
}, Q4 = (t) => t < 0 ? 1 / Math.max(1 + t, Bt.minDamping) : Math.max(1 - t, Bt.minDamping);
function Z4(t, e) {
  if (!(t > 1))
    return 1;
  const n = Math.sqrt(t * t - 1), s = t - n, o = t + n, l = 2 * n * Math.exp(-e) * (1 + e);
  return J4((c) => o * Math.exp(-s * c) - s * Math.exp(-o * c) - l, (c) => Math.exp(-o * c) - Math.exp(-s * c), e) / e;
}
function Uc(t, e) {
  return t * Math.sqrt(1 - e * e);
}
const Sv = 12;
function J4(t, e, n) {
  let s = n;
  for (let o = 1; o < Sv; o++)
    s = s - t(s) / e(s);
  return s;
}
const dc = 1e-3;
function kv({ duration: t = Bt.duration, bounce: e = Bt.bounce }) {
  let n, s;
  const o = Q4(e);
  t = jn(Bt.minDuration, Bt.maxDuration, /* @__PURE__ */ Lr(t)), o < 1 ? (n = (v) => {
    const y = v * o, w = y * t, k = Uc(v, o), T = Math.exp(-w);
    return dc - y / k * T;
  }, s = (v) => {
    const w = v * o * t, k = o * o * v * v * t, T = Math.exp(-w), z = Uc(v * v, o);
    return (-n(v) + dc > 0 ? -1 : 1) * -k * T / z;
  }) : (n = (v) => {
    const y = Math.exp(-v * t), w = v * t + 1;
    return -dc + y * w;
  }, s = (v) => {
    const y = Math.exp(-v * t), w = -v * (t * t);
    return y * w;
  });
  const l = 5 / t, c = J4(n, s, l), d = c * Z4(o, c * t), m = d * d;
  return {
    stiffness: m,
    damping: o * 2 * Math.sqrt(m),
    duration: /* @__PURE__ */ Br(t)
  };
}
const Wc = (t, e) => (e ? t >= 0 : t > 0) && t < 1 / 0;
function hc(t, e) {
  if (Wc(t, e))
    return t;
}
function Cv(t) {
  const e = hc(t.stiffness), n = hc(t.damping, !0), s = hc(t.mass), o = {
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
      const l = Q4(t.bounce || 0), c = 2 * Math.PI / (t.visualDuration * 1.2) * Z4(l, 2 * Math.PI / 1.2);
      o.stiffness = c * c, o.damping = 2 * l * Math.sqrt(o.stiffness);
    } else
      Object.assign(o, kv(o)), o.isResolvedFromDuration = !0;
    (!Wc(o.stiffness) || !Wc(o.damping, !0)) && (o.stiffness = Bt.stiffness, o.damping = Bt.damping);
  }
  return o;
}
function Ho(t = Bt.visualDuration, e = Bt.bounce) {
  const n = typeof t != "object" ? {
    visualDuration: t,
    keyframes: [0, 1],
    bounce: e
  } : t, s = n.keyframes[0], o = n.keyframes[n.keyframes.length - 1], l = { done: !1, value: s }, { stiffness: c, damping: d, mass: m, duration: v, isResolvedFromDuration: y, isTimeDefined: w } = Cv({ ...n }), k = (L) => w ? 0 : -/* @__PURE__ */ Lr(L), T = d / (2 * Math.sqrt(c * m)), z = /* @__PURE__ */ Lr(Math.sqrt(c / m)), P = T * z, D = {
    target: o,
    delta: o - s,
    velocity: k(n.velocity || 0) || 0,
    restSpeed: 0,
    restDelta: 0
  }, q = () => {
    const L = Math.abs(D.delta) < 5;
    D.restSpeed = n.restSpeed || (L ? Bt.restSpeed.granular : Bt.restSpeed.default), D.restDelta = n.restDelta || (L ? Bt.restDelta.granular : Bt.restDelta.default);
  };
  q();
  let H, U, _;
  if (T < 1) {
    const L = Uc(z, T), O = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
    _ = () => {
      O.A = (D.velocity + P * D.delta) / L, O.sinC = P * O.A + D.delta * L, O.cosC = P * D.delta - O.A * L;
    };
    const se = (le) => {
      le !== O.t && (O.t = le, O.env = Math.exp(-P * le), O.sin = Math.sin(L * le), O.cos = Math.cos(L * le));
    };
    H = (le) => (se(le), D.target - O.env * (O.A * O.sin + D.delta * O.cos)), U = (le) => (se(le), O.env * (O.sinC * O.sin + O.cosC * O.cos));
  } else if (T === 1) {
    H = (O) => D.target - Math.exp(-z * O) * (D.delta + (D.velocity + z * D.delta) * O);
    const L = { C: 0 };
    _ = () => {
      L.C = D.velocity + z * D.delta;
    }, U = (O) => Math.exp(-z * O) * (z * L.C * O - D.velocity);
  } else {
    const L = z * Math.sqrt(T * T - 1), O = P - L, se = P + L, le = w ? 1 / 0 : 300 / L, De = (Pe, Ve) => Math.exp(Ve > le ? -Pe * le - P * (Ve - le) : -Pe * Ve), Me = { S: 0, F: 0 };
    _ = () => {
      const Pe = (D.velocity + P * D.delta) / L;
      Me.S = (D.delta + Pe) / 2, Me.F = (D.delta - Pe) / 2;
    }, H = (Pe) => D.target - Me.S * De(O, Pe) - Me.F * De(se, Pe), U = (Pe) => O * Me.S * De(O, Pe) + se * Me.F * De(se, Pe);
  }
  _();
  const Z = y && v || null, ee = {
    calculatedDuration: Z,
    /**
     * Aim the spring at a new target from its current position and
     * velocity, reusing the resolved physics and closures.
     */
    retarget: (L, O) => {
      D.target = L[L.length - 1], D.delta = D.target - L[0], D.velocity = k(O), n.restSpeed && n.restDelta || q(), ee.calculatedDuration = Z, l.done = !1, _();
    },
    velocity: (L) => /* @__PURE__ */ Br(U(L)),
    next: (L) => {
      const O = H(L);
      if (y)
        l.done = L >= v;
      else {
        const se = /* @__PURE__ */ Br(U(L));
        l.done = Math.abs(se) <= D.restSpeed && Math.abs(D.target - O) <= D.restDelta;
      }
      return l.value = l.done ? D.target : O, l;
    },
    toString: () => {
      const L = Math.min(Q1(ee), X1), O = X4((se) => ee.next(L * se).value, L, 30);
      return L + "ms " + O;
    },
    toTransition: () => {
    }
  };
  return ee;
}
Ho.applyToOptions = (t) => {
  const e = bv(t, 100, Ho);
  return t.ease = e.ease, t.duration = /* @__PURE__ */ Br(e.duration), t.type = "keyframes", t;
};
function Gc({ keyframes: t, velocity: e = 0, power: n = 0.8, timeConstant: s = 325, bounceDamping: o = 10, bounceStiffness: l = 500, modifyTarget: c, min: d, max: m, restDelta: v = 0.5, restSpeed: y }) {
  const w = t[0], k = {
    done: !1,
    value: w
  }, T = (L) => L < d || L > m, z = (L) => d === void 0 ? m : m === void 0 || Math.abs(d - L) < Math.abs(m - L) ? d : m;
  let P = n * e;
  const D = w + P, q = c === void 0 ? D : c(D);
  q !== D && (P = q - w);
  const H = (L) => -P * Math.exp(-L / s), U = (L) => {
    const O = H(L);
    k.done = Math.abs(O) <= v, k.value = k.done ? q : q + O;
  };
  let _, Z;
  const ee = (L) => {
    T(k.value) && (_ = L, Z = Ho({
      keyframes: [k.value, z(k.value)],
      /**
       * The friction curve is target + calcDelta(t), so its exact
       * derivative is -calcDelta(t) / timeConstant in units/ms,
       * converted here to the units/second expected by spring.
       */
      velocity: -H(L) / s * 1e3,
      damping: o,
      stiffness: l,
      restDelta: v,
      restSpeed: y
    }));
  };
  return ee(0), {
    calculatedDuration: null,
    next: (L) => {
      let O = !1;
      return !Z && _ === void 0 && (O = !0, U(L), ee(L)), _ !== void 0 && L >= _ ? Z.next(L - _) : (!O && U(L), k);
    }
  };
}
function Tv(t, e, n) {
  const s = [], o = n || Pn.mix || K1, l = t.length - 1;
  for (let c = 0; c < l; c++) {
    let d = o(t[c], t[c + 1]);
    if (e) {
      const m = Array.isArray(e) ? e[c] || Qr : e;
      d = r0(m, d);
    }
    s.push(d);
  }
  return s;
}
function Mv(t, e, { clamp: n = !0, ease: s, mixer: o } = {}) {
  const l = t.length;
  if (Jo(l === e.length), l === 1)
    return () => e[0];
  if (l === 2 && e[0] === e[1])
    return () => e[1];
  const c = t[0] === t[1];
  t[0] > t[l - 1] && (t = [...t].reverse(), e = [...e].reverse());
  const d = Tv(e, s, o), m = d.length, v = (y) => {
    if (c && y < t[0])
      return e[0];
    let w = 0;
    if (m > 1)
      for (; w < t.length - 2 && !(y < t[w + 1]); w++)
        ;
    const k = /* @__PURE__ */ _a(t[w], t[w + 1], y);
    return d[w](k);
  };
  return n ? (y) => v(jn(t[0], t[l - 1], y)) : v;
}
function Av(t, e) {
  const n = t[t.length - 1];
  for (let s = 1; s <= e; s++) {
    const o = /* @__PURE__ */ _a(0, e, s);
    t.push(Xe(n, 1, o));
  }
}
function zv(t) {
  const e = [0];
  return Av(e, t.length - 1), e;
}
function Ev(t, e) {
  return t.map((n) => n * e);
}
function Dv(t, e) {
  return t.map(() => e || _1).splice(0, t.length - 1);
}
function Fa({ duration: t = 300, keyframes: e, times: n, ease: s = "easeInOut" }) {
  const o = /* @__PURE__ */ V7(s) ? s.map(dm) : dm(s) || _1, l = {
    done: !1,
    value: e[0]
  };
  if (e.length === 2 && !Array.isArray(o) && (!n || n.length !== 2 || n[0] === 0 && n[1] === 1)) {
    const [m, v] = e, y = m === v ? void 0 : (Pn.mix || K1)(m, v);
    return {
      calculatedDuration: t,
      next: (w) => (l.value = y ? y(o(t > 0 ? jn(0, 1, w / t) : 1)) : v, l.done = w >= t, l)
    };
  }
  const c = Ev(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === e.length ? n : zv(e),
    t
  ), d = Mv(c, e, {
    ease: Array.isArray(o) ? o : Dv(e, o)
  });
  return {
    calculatedDuration: t,
    next: (m) => (l.value = d(m), l.done = m >= t, l)
  };
}
const Pv = 5;
function Nv(t, e, n) {
  const s = Math.max(e - Pv, 0);
  return /* @__PURE__ */ D4(n - t(s), e - s);
}
function jv(t, e, n = 0) {
  return e <= 0 ? n : t.velocity ? t.velocity(e) : Nv((s) => t.next(s).value, e, t.next(e).value);
}
const Rv = (t) => t !== null;
function el(t, { repeat: e, repeatType: n = "loop" }, s, o = 1) {
  const l = t.filter(Rv), d = o < 0 || e && n !== "loop" && e % 2 === 1 ? 0 : l.length - 1;
  return !d || s === void 0 ? l[d] : s;
}
const Lv = {
  decay: Gc,
  inertia: Gc,
  tween: Fa,
  keyframes: Fa,
  spring: Ho
};
function e2(t) {
  typeof t.type == "string" && (t.type = Lv[t.type]);
}
function t2(t, e) {
  return {
    kind: t,
    animation: e,
    timestamp: Ot.now(),
    frameTimestamp: Tt.timestamp,
    frameIsProcessing: Tt.isProcessing
  };
}
function r2(t, e, n) {
  const s = globalThis.__MOTION_INSPECT__;
  if (s)
    try {
      s({
        ...t2("animation-start", t),
        options: n ? { ...e, ...n } : e
      });
    } catch {
    }
}
function Iv(t, e) {
  const n = globalThis.__MOTION_INSPECT__;
  if (n)
    try {
      n({
        ...t2("layout-animation-start", t),
        node: e
      });
    } catch {
    }
}
class Z1 {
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
const Bv = (t) => t / 100;
class $o extends Z1 {
  constructor(e) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      const { motionValue: n } = this.options;
      n && n.updatedAt !== Ot.now() && this.tick(Ot.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
    }, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause(), r2(this, this.options);
  }
  initAnimation() {
    const { options: e } = this;
    e2(e);
    const { type: n = Fa, repeat: s = 0, repeatDelay: o = 0, repeatType: l, velocity: c = 0 } = e;
    let { keyframes: d } = e;
    const m = n || Fa;
    m !== Fa && typeof d[0] != "number" && (this.mixKeyframes = r0(Bv, K1(d[0], d[1])), d = [0, 100]);
    const v = m(d === e.keyframes ? e : { ...e, keyframes: d });
    l === "mirror" && (this.mirroredGenerator = m({
      ...e,
      keyframes: [...d].reverse(),
      velocity: -c
    })), v.calculatedDuration === null && (v.calculatedDuration = Q1(v));
    const { calculatedDuration: y } = v;
    this.calculatedDuration = y, this.resolvedDuration = y + o, this.totalDuration = this.resolvedDuration * (s + 1) - o, this.generator = v;
  }
  updateTime(e) {
    const n = Math.round(e - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n;
  }
  tick(e, n = !1) {
    const { generator: s, totalDuration: o, mixKeyframes: l, mirroredGenerator: c, resolvedDuration: d, calculatedDuration: m } = this;
    if (this.startTime === null)
      return s.next(0);
    const { delay: v = 0, keyframes: y, repeat: w, repeatType: k, repeatDelay: T, type: z, onUpdate: P, finalKeyframe: D } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - o / this.speed, this.startTime)), n ? this.currentTime = e : this.updateTime(e);
    const q = this.currentTime - v * (this.playbackSpeed >= 0 ? 1 : -1), H = this.playbackSpeed >= 0 ? q < 0 : q > o;
    this.currentTime = Math.max(q, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = o);
    let U = this.currentTime, _ = s;
    if (w) {
      const O = Math.min(this.currentTime, o) / d;
      let se = Math.floor(O), le = O % 1;
      !le && O >= 1 && (le = 1), le === 1 && se--, se = Math.min(se, w + 1), !!(se % 2) && (k === "reverse" ? (le = 1 - le, T && (le -= T / d)) : k === "mirror" && (_ = c)), U = jn(0, 1, le) * d;
    }
    let Z;
    H ? (this.delayState.value = y[0], Z = this.delayState) : Z = _.next(U), l && !H && (Z.value = l(Z.value));
    let { done: ee } = Z;
    !H && m !== null && (ee = this.playbackSpeed >= 0 ? this.currentTime >= o : this.currentTime <= 0);
    const L = this.holdTime === null && (this.state === "finished" || this.state === "running" && ee);
    return L && z !== Gc && (Z.value = el(y, this.options, D, this.speed)), P && P(Z.value), L && this.finish(), Z;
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
    return /* @__PURE__ */ Lr(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: e = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Lr(e);
  }
  get time() {
    return /* @__PURE__ */ Lr(this.currentTime);
  }
  set time(e) {
    e = /* @__PURE__ */ Br(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = e, this.tick(e));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    return jv(this.generator, this.currentTime, this.options.velocity);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(e) {
    const n = this.playbackSpeed !== e;
    n && this.driver && this.updateTime(Ot.now()), this.playbackSpeed = e, n && this.driver && (this.time = /* @__PURE__ */ Lr(this.currentTime));
  }
  play() {
    if (this.isStopped)
      return;
    const { driver: e = wv, startTime: n } = this.options;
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
const Ov = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function Fv(t) {
  const [e, n] = t.slice(0, -1).split("(");
  if (e === "drop-shadow")
    return t;
  const [s] = n.match(W1) || [];
  if (!s)
    return t;
  const o = n.replace(s, "");
  let l = Ov.has(e) ? 1 : 0;
  return s !== n && (l *= 100), e + "(" + l + o + ")";
}
const Vv = /\b([a-z-]*)\(.*?\)/gu, Yc = {
  ...xr,
  getAnimatableNone: (t) => {
    const e = t.match(Vv);
    return e ? e.map(Fv).join(" ") : t;
  }
}, Kc = {
  ...xr,
  getAnimatableNone: (t) => {
    const e = xr.parse(t);
    return xr.createTransformer(t)(e.map((s) => typeof s == "number" ? 0 : typeof s == "object" ? { ...s, alpha: 1 } : s));
  }
}, ym = {
  ...Fs,
  transform: Math.round
}, qv = {
  rotate: zn,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: zn,
  rotateX: zn,
  rotateY: zn,
  rotateZ: zn,
  scale: mo,
  scaleX: mo,
  scaleY: mo,
  scaleZ: mo,
  skew: zn,
  skewX: zn,
  skewY: zn,
  distance: me,
  translateX: me,
  translateY: me,
  translateZ: me,
  x: me,
  y: me,
  z: me,
  perspective: me,
  transformPerspective: me,
  opacity: Ua,
  originX: fm,
  originY: fm,
  originZ: me
}, _o = {
  // Border props
  borderWidth: me,
  borderTopWidth: me,
  borderRightWidth: me,
  borderBottomWidth: me,
  borderLeftWidth: me,
  borderRadius: me,
  borderTopLeftRadius: me,
  borderTopRightRadius: me,
  borderBottomRightRadius: me,
  borderBottomLeftRadius: me,
  // Positioning props
  width: me,
  maxWidth: me,
  height: me,
  maxHeight: me,
  top: me,
  right: me,
  bottom: me,
  left: me,
  inset: me,
  insetBlock: me,
  insetBlockStart: me,
  insetBlockEnd: me,
  insetInline: me,
  insetInlineStart: me,
  insetInlineEnd: me,
  // Spacing props
  padding: me,
  paddingTop: me,
  paddingRight: me,
  paddingBottom: me,
  paddingLeft: me,
  paddingBlock: me,
  paddingBlockStart: me,
  paddingBlockEnd: me,
  paddingInline: me,
  paddingInlineStart: me,
  paddingInlineEnd: me,
  margin: me,
  marginTop: me,
  marginRight: me,
  marginBottom: me,
  marginLeft: me,
  marginBlock: me,
  marginBlockStart: me,
  marginBlockEnd: me,
  marginInline: me,
  marginInlineStart: me,
  marginInlineEnd: me,
  // Typography
  fontSize: me,
  // Misc
  backgroundPositionX: me,
  backgroundPositionY: me,
  ...qv,
  zIndex: ym,
  // SVG
  fillOpacity: Ua,
  strokeOpacity: Ua,
  numOctaves: ym
}, Hv = {
  ..._o,
  // Color props
  color: At,
  backgroundColor: At,
  outlineColor: At,
  fill: At,
  stroke: At,
  // Border props
  borderColor: At,
  borderTopColor: At,
  borderRightColor: At,
  borderBottomColor: At,
  borderLeftColor: At,
  filter: Yc,
  WebkitFilter: Yc,
  mask: Kc,
  WebkitMask: Kc
}, n2 = (t) => Hv[t], $v = /* @__PURE__ */ new Set([Yc, Kc]);
function J1(t, e) {
  let n = n2(t);
  return $v.has(n) || (n = xr), n.getAnimatableNone ? n.getAnimatableNone(e) : void 0;
}
function _v(t) {
  for (let e = 1; e < t.length; e++)
    t[e] ?? (t[e] = t[e - 1]);
}
const Gi = (t) => t * 180 / Math.PI, Xc = (t) => {
  const e = Gi(Math.atan2(t[1], t[0]));
  return Qc(e);
}, Uv = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
  rotate: Xc,
  rotateZ: Xc,
  skewX: (t) => Gi(Math.atan(t[1])),
  skewY: (t) => Gi(Math.atan(t[2])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2
}, Qc = (t) => (t = t % 360, t < 0 && (t += 360), t), xm = Xc, wm = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]), bm = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]), Wv = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: wm,
  scaleY: bm,
  scale: (t) => (wm(t) + bm(t)) / 2,
  rotateX: (t) => Qc(Gi(Math.atan2(t[6], t[5]))),
  rotateY: (t) => Qc(Gi(Math.atan2(-t[2], t[0]))),
  rotateZ: xm,
  rotate: xm,
  skewX: (t) => Gi(Math.atan(t[4])),
  skewY: (t) => Gi(Math.atan(t[1])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2
};
function Ga(t) {
  return t.includes("scale") ? 1 : 0;
}
function Zc(t, e) {
  if (!t || t === "none")
    return Ga(e);
  const n = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let s, o;
  if (n)
    s = Wv, o = n;
  else {
    const d = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    s = Uv, o = d;
  }
  if (!o)
    return Ga(e);
  const l = s[e], c = o[1].split(",").map(Yv);
  return typeof l == "function" ? l(c) : c[l];
}
const Gv = (t, e) => {
  const { transform: n = "none" } = getComputedStyle(t);
  return Zc(n, e);
};
function Yv(t) {
  return parseFloat(t.trim());
}
const Vs = [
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
], hi = /* @__PURE__ */ new Set([...Vs, "pathRotation"]), Sm = (t) => t === Fs || t === me, Kv = /* @__PURE__ */ new Set(["x", "y", "z"]), Xv = Vs.filter((t) => !Kv.has(t));
function Qv(t) {
  const e = [];
  return Xv.forEach((n) => {
    const s = t.getValue(n);
    if (s !== void 0) {
      const o = s.get(), l = n.startsWith("scale") ? 1 : 0;
      if (o === l)
        return;
      e.push([n, o]), s.set(l);
    }
  }), e;
}
const Zv = /* @__PURE__ */ new Set(["bottom", "right"]);
function km(t, e, n, s, o, l) {
  const c = parseFloat(t);
  if (!isNaN(c))
    return c;
  const { min: d, max: m } = e()[n], v = m - d;
  return l === "border-box" ? v : v - parseFloat(s) - parseFloat(o);
}
const Yi = {
  // Dimensions
  width: ({ width: t, paddingLeft: e = "0", paddingRight: n = "0", boxSizing: s }, o) => km(t, o, "x", e, n, s),
  height: ({ height: t, paddingTop: e = "0", paddingBottom: n = "0", boxSizing: s }, o) => km(t, o, "y", e, n, s),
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
  x: ({ transform: t }) => Zc(t, "x"),
  y: ({ transform: t }) => Zc(t, "y")
};
Yi.translateX = Yi.x;
Yi.translateY = Yi.y;
const Ki = /* @__PURE__ */ new Set();
let Jc = !1, e1 = !1, t1 = !1;
function i2() {
  if (e1) {
    const t = [], e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
    Ki.forEach((o) => {
      o.needsMeasurement && (t.push(o), e.add(o.element), Zv.has(o.name) && n.add(o.element));
    });
    const s = /* @__PURE__ */ new Map();
    n.forEach((o) => {
      const l = Qv(o);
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
  e1 = !1, Jc = !1, Ki.forEach((t) => t.complete(t1)), Ki.clear();
}
function s2() {
  Ki.forEach((t) => {
    t.readKeyframes(), t.needsMeasurement && (e1 = !0);
  });
}
function Jv() {
  t1 = !0, s2(), i2(), t1 = !1;
}
function e8(t, e, n) {
  if (typeof t == "string") {
    if (V1(t) || q1(t))
      return parseFloat(t);
    if (!xr.test(t) && xr.test(n))
      return J1(e, n);
  }
  return t ?? void 0;
}
class ed {
  constructor(e, n, s, o, l, c = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = n, this.name = s, this.motionValue = o, this.element = l, this.isAsync = c;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Ki.add(this), Jc || (Jc = !0, et.read(s2), et.resolveKeyframes(i2))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, name: n, element: s, motionValue: o } = this;
    if (e[0] === null) {
      const l = o?.get(), c = e[e.length - 1];
      if (l !== void 0)
        e[0] = l;
      else if (s && n) {
        const d = e8(s.readValue(n, c), n, c);
        d !== void 0 && (e[0] = d);
      }
      e[0] === void 0 && (e[0] = c), o && l === void 0 && o.set(e[0]);
    }
    _v(e);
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
    this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), Ki.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (Ki.delete(this), this.state = "pending");
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const t8 = (t) => t.startsWith("--");
function a2(t, e, n) {
  t8(e) ? t.style.setProperty(e, n) : t.style[e] = n;
}
const r8 = {};
function o2(t, e) {
  const n = /* @__PURE__ */ E4(t);
  return () => r8[e] ?? n();
}
const n8 = /* @__PURE__ */ o2(() => window.ScrollTimeline !== void 0, "scrollTimeline"), l2 = /* @__PURE__ */ o2(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Ba = ([t, e, n, s]) => `cubic-bezier(${t}, ${e}, ${n}, ${s})`, Cm = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Ba([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Ba([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Ba([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Ba([0.33, 1.53, 0.69, 0.99])
};
function u2(t, e) {
  if (t)
    return typeof t == "function" ? l2() ? X4(t, e) : "ease-out" : /* @__PURE__ */ F4(t) ? Ba(t) : Array.isArray(t) ? t.map((n) => u2(n, e) || Cm.easeOut) : Cm[t];
}
function i8(t, e, n, { delay: s = 0, duration: o = 300, repeat: l = 0, repeatType: c = "loop", ease: d = "easeOut", times: m } = {}, v = void 0) {
  const y = {
    [e]: n
  };
  m && (y.offset = m);
  const w = u2(d, o);
  Array.isArray(w) && (y.easing = w);
  const k = {
    delay: s,
    duration: o,
    easing: Array.isArray(w) ? "linear" : w,
    fill: "both",
    iterations: l + 1,
    direction: c === "reverse" ? "alternate" : "normal"
  };
  return v && (k.pseudoElement = v), t.animate(y, k);
}
function c2(t) {
  return typeof t == "function" && "applyToOptions" in t;
}
function s8({ type: t, ...e }) {
  return c2(t) && l2() ? t.applyToOptions(e) : (e.duration ?? (e.duration = 300), e.ease ?? (e.ease = "easeOut"), e);
}
class d2 extends Z1 {
  constructor(e) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e)
      return;
    const { element: n, name: s, keyframes: o, pseudoElement: l, allowFlatten: c = !1, finalKeyframe: d, onComplete: m } = e;
    this.isPseudoElement = !!l, this.allowFlatten = c, this.options = e, Jo(typeof e.type != "string");
    const v = s8(e);
    this.animation = i8(n, s, o, v, l), v.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !l) {
        const y = el(o, this.options, d, this.speed);
        this.updateMotionValue && this.updateMotionValue(y), a2(n, s, y), this.animation.cancel();
      }
      m?.(), this.notifyFinished();
    }, r2(this, e, v);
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
    return /* @__PURE__ */ Lr(Number(e));
  }
  get iterationDuration() {
    const { delay: e = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Lr(e);
  }
  get time() {
    return /* @__PURE__ */ Lr(Number(this.animation.currentTime) || 0);
  }
  set time(e) {
    const n = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ Br(e), n && this.animation.pause();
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
    return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, e && n8() ? (this.animation.timeline = e, Object.assign(this.animation, o), n?.(this.animation), Qr) : s(this);
  }
}
const h2 = {
  anticipate: I4,
  backInOut: L4,
  circInOut: O4
};
function a8(t) {
  return t in h2;
}
function o8(t) {
  typeof t.ease == "string" && a8(t.ease) && (t.ease = h2[t.ease]);
}
const fc = 10;
class l8 extends d2 {
  constructor(e) {
    o8(e), e2(e), super(e), e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime), this.options = e;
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
    const d = new $o({
      ...c,
      autoplay: !1
    }), m = Math.max(fc, Ot.now() - this.startTime), v = jn(0, fc, m - fc), y = d.sample(m).value, { name: w } = this.options;
    l && w && a2(l, w, y), n.setWithVelocity(d.sample(Math.max(0, m - v)).value, y, v), d.stop();
  }
}
const Tm = (t, e) => e === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && // It's animatable if we have a string
(xr.test(t) || t === "0") && // And it contains numbers and/or colors
!t.startsWith("url("));
function u8(t) {
  const e = t[0];
  if (t.length === 1)
    return !0;
  for (let n = 0; n < t.length; n++)
    if (t[n] !== e)
      return !0;
}
function c8(t, e, n, s) {
  const o = t[0];
  if (o === null)
    return !1;
  if (e === "display" || e === "visibility")
    return !0;
  const l = t[t.length - 1], c = Tm(o, e), d = Tm(l, e);
  return !c || !d ? !1 : u8(t) || (n === "spring" || c2(n)) && s;
}
function r1(t) {
  t.duration = 0, t.type = "keyframes";
}
const n1 = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), d8 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function h8(t) {
  for (let e = 0; e < t.length; e++)
    if (typeof t[e] == "string" && d8.test(t[e]))
      return !0;
  return !1;
}
const Mm = /* @__PURE__ */ new Set([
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
]), f8 = /* @__PURE__ */ E4(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function m8(t) {
  const { motionValue: e, name: n, repeatDelay: s, repeatType: o, damping: l, type: c, keyframes: d } = t;
  if (!n || !(n1.has(n) || Mm.has(n)))
    return !1;
  const m = e?.owner?.current;
  if (!(m instanceof HTMLElement) && !(m instanceof SVGElement))
    return !1;
  const { onUpdate: v, transformTemplate: y } = e.owner.getProps();
  return f8() && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (n1.has(n) || Mm.has(n) && h8(d)) && (n !== "transform" || !y) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !v && !s && o !== "mirror" && l !== 0 && c !== "inertia";
}
const p8 = 40;
class v8 extends Z1 {
  constructor(e) {
    super(), this.stop = () => {
      this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
    }, this.createdAt = Ot.now();
    const { keyframes: n, name: s, motionValue: o, element: l } = e, c = e;
    c.autoplay ?? (c.autoplay = !0), c.delay ?? (c.delay = 0), c.type ?? (c.type = "keyframes"), c.repeat ?? (c.repeat = 0), c.repeatDelay ?? (c.repeatDelay = 0), c.repeatType ?? (c.repeatType = "loop");
    const d = l?.KeyframeResolver || ed;
    this.keyframeResolver = new d(n, (m, v, y) => this.onKeyframesResolved(m, v, c, !y), s, o, l), this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(e, n, s, o) {
    this.keyframeResolver = void 0;
    const { name: l, type: c, velocity: d, delay: m, isHandoff: v, onUpdate: y } = s;
    this.resolvedAt = Ot.now();
    let w = !0;
    c8(e, l, c, d) || (w = !1, (Pn.instantAnimations || !m) && y?.(el(e, s, n)), e[0] = e[e.length - 1], r1(s), s.repeat = 0);
    const k = o ? this.resolvedAt ? this.resolvedAt - this.createdAt > p8 ? this.resolvedAt : this.createdAt : this.createdAt : void 0, { onComplete: T } = s;
    s.startTime ?? (s.startTime = k), s.finalKeyframe = n, s.keyframes = e, s.onComplete = () => {
      T?.(), this.notifyFinished();
    };
    const z = w && !v && m8(s);
    let P;
    if (z) {
      s.element = s.motionValue?.owner?.current;
      try {
        P = new l8(s);
      } catch {
        P = new $o(s);
      }
    } else
      P = new $o(s);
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
    return this._animation || (this.keyframeResolver?.resume(), Jv()), this._animation;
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
function f2(t, e, n, s = 0, o = 1) {
  const l = Array.from(t).sort((v, y) => v.sortNodePosition(y)).indexOf(e), c = t.size, d = (c - 1) * s;
  return typeof n == "function" ? n(l, c) : o === 1 ? l * s : d - l * s;
}
const Am = 30, g8 = (t) => !isNaN(parseFloat(t));
class y8 {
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
    this.current = e, this.updatedAt = Ot.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = g8(this.current));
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
    return e === "change" ? this.onChangeSubscribe(n) : ((s = this.events)[e] || (s[e] = new Vo())).add(n);
  }
  onChangeSubscribe(e) {
    const { events: n } = this;
    return !n.change && !this.changeSubscriber ? this.changeSubscriber = e : (n.change || (n.change = new Vo(), n.change.add(this.changeSubscriber), this.changeSubscriber = void 0), n.change.add(e)), () => {
      this.changeSubscriber === e ? this.changeSubscriber = void 0 : n.change?.remove(e), this.stopIfUnobserved();
    };
  }
  /**
   * If we have no more change listeners by the start
   * of the next frame, stop active animations.
   */
  stopIfUnobserved() {
    et.read(() => {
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
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > Am)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, Am);
    return /* @__PURE__ */ D4(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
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
function Ls(t, e) {
  return new y8(t, e);
}
function m2(t, e) {
  if (t?.inherit && e) {
    const { inherit: n, ...s } = t;
    return { ...e, ...s };
  }
  return t;
}
function td(t, e) {
  const n = t?.[e] ?? t?.default ?? t;
  return n !== t ? m2(n, t) : n;
}
const x8 = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, w8 = (t) => ({
  type: "spring",
  stiffness: 550,
  damping: t === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), b8 = {
  type: "keyframes",
  duration: 0.8
}, S8 = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, k8 = (t, { keyframes: e }) => e.length > 2 ? b8 : hi.has(t) ? t.startsWith("scale") ? w8(e[1]) : x8 : S8, C8 = /* @__PURE__ */ new Set([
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
function T8(t) {
  for (const e in t)
    if (!C8.has(e))
      return !0;
  return !1;
}
const rd = (t, e, n, s = {}, o, l) => (c) => {
  const d = td(s, t) || {}, m = d.delay || s.delay || 0;
  let { elapsed: v = 0 } = s;
  v = v - /* @__PURE__ */ Br(m);
  const y = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: e.getVelocity(),
    ...d,
    delay: -v,
    onUpdate: (k) => {
      e.set(k), d.onUpdate && d.onUpdate(k);
    },
    onComplete: () => {
      c(), d.onComplete && d.onComplete();
    },
    name: t,
    motionValue: e,
    element: l ? void 0 : o
  };
  T8(d) || Object.assign(y, k8(t, y)), y.duration && (y.duration = /* @__PURE__ */ Br(y.duration)), y.repeatDelay && (y.repeatDelay = /* @__PURE__ */ Br(y.repeatDelay)), y.from !== void 0 && (y.keyframes[0] = y.from);
  let w = !1;
  if ((y.type === !1 || y.duration === 0 && !y.repeatDelay) && (r1(y), y.delay === 0 && (w = !0)), (Pn.instantAnimations || Pn.skipAnimations || o?.shouldSkipAnimations || d.skipAnimations) && (w = !0, r1(y), y.delay = 0), y.allowFlatten = !d.type && !d.ease, w && !l && e.get() !== void 0) {
    const k = el(y.keyframes, d);
    if (k !== void 0) {
      et.update(() => {
        y.onUpdate(k), y.onComplete();
      });
      return;
    }
  }
  return d.isSync ? new $o(y) : new v8(y);
}, M8 = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function A8(t) {
  const e = M8.exec(t);
  if (!e)
    return [,];
  const [, n, s, o] = e;
  return [`--${n ?? s}`, o];
}
function p2(t, e, n = 1) {
  const [s, o] = A8(t);
  if (!s)
    return;
  const l = window.getComputedStyle(e).getPropertyValue(s);
  if (l) {
    const c = l.trim();
    return V1(c) ? parseFloat(c) : c;
  }
  return U1(o) ? p2(o, e, n + 1) : o;
}
function z8(t) {
  const e = [{}, {}];
  return t?.values.forEach((n, s) => {
    e[0][s] = n.get(), e[1][s] = n.getVelocity();
  }), e;
}
function v2(t, e, n, s) {
  const o = (l) => typeof l == "function" ? l(n !== void 0 ? n : t.custom, ...z8(s)) : l;
  return e = o(e), typeof e == "string" && (e = t.variants && t.variants[e]), o(e);
}
function Xi(t, e, n) {
  return v2(t.getProps(), e, n, t);
}
const g2 = (t, e) => e === "exit" ? t.presenceContext?.custom : void 0, y2 = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...Vs
]), E8 = (t) => Array.isArray(t);
function D8(t, e, n) {
  t.hasValue(e) ? t.getValue(e).set(n) : t.addValue(e, Ls(n));
}
function P8(t) {
  return E8(t) ? t[t.length - 1] || 0 : t;
}
function N8(t, e) {
  const n = Xi(t, e);
  let { transitionEnd: s = {}, transition: o = {}, ...l } = n || {};
  l = { ...l, ...s };
  for (const c in l) {
    const d = P8(l[c]);
    D8(t, c, d);
  }
}
const Ft = (t) => !!(t && t.getVelocity);
function j8(t) {
  return !!(Ft(t) && t.add);
}
function i1(t, e) {
  const n = t.getValue("willChange");
  if (j8(n))
    return n.add(e);
  if (!n && Pn.WillChange) {
    const s = new Pn.WillChange("auto");
    t.addValue("willChange", s), s.add(e);
  }
}
function nd(t) {
  return t.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
const R8 = "framerAppearId", x2 = "data-" + nd(R8);
function w2(t) {
  return t.props[x2];
}
const L8 = typeof window < "u";
function I8({ protectedKeys: t, needsAnimating: e }, n) {
  const s = n in t && !e[n];
  return e[n] = !1, s;
}
function b2(t, e, { delay: n = 0, transitionOverride: s, type: o } = {}) {
  let { transition: l, transitionEnd: c, ...d } = e;
  const m = t.getDefaultTransition();
  l = l ? m2(l, m) : m;
  const v = l?.reduceMotion, y = l?.skipAnimations;
  s && (l = s);
  const w = [], k = o && t.animationState?.getState()[o], T = l?.path;
  T && T.animateVisualElement(t, d, l, n, w);
  for (const z in d) {
    const P = t.getValue(z, t.latestValues[z] ?? null), D = d[z];
    if (D === void 0 || k && I8(k, z))
      continue;
    const q = {
      delay: n,
      ...td(l || {}, z)
    };
    y && (q.skipAnimations = !0);
    const H = P.get();
    if (H !== void 0 && !P.isAnimating() && !Array.isArray(D) && D === H && !q.velocity) {
      et.update(() => P.set(D));
      continue;
    }
    let U = !1;
    if (L8 && window.MotionHandoffAnimation) {
      const ee = w2(t);
      if (ee) {
        const L = window.MotionHandoffAnimation(ee, z, et);
        L !== null && (q.startTime = L, U = !0);
      }
    }
    i1(t, z);
    const _ = v ?? t.shouldReduceMotion;
    P.start(rd(z, P, D, _ && y2.has(z) ? { type: !1 } : q, t, U));
    const Z = P.animation;
    Z && w.push(Z);
  }
  if (c) {
    const z = () => et.update(() => {
      c && N8(t, c);
    });
    w.length ? Promise.all(w).then(z) : z();
  }
  return w;
}
function s1(t, e, n = {}) {
  const s = Xi(t, e, g2(t, n.type)), o = n.transitionOverride || (s?.transition ?? (t.getDefaultTransition() || {})), l = () => Promise.all(s ? b2(t, s, n) : []), c = (m = 0) => {
    const { variantChildren: v } = t, { delayChildren: y = 0, staggerChildren: w, staggerDirection: k } = o, T = [];
    return v?.forEach((z) => {
      z.notify("AnimationStart", e), T.push(s1(z, e, {
        ...n,
        delay: m + (typeof y == "function" ? 0 : y) + f2(v, z, y, w, k)
      }).then(() => z.notify("AnimationComplete", e)));
    }), Promise.all(T);
  }, { when: d } = o;
  return d ? d === "beforeChildren" ? l().then(() => c()) : c().then(l) : Promise.all([l(), c(n.delay)]);
}
function B8(t, e, n = {}) {
  return t.notify("AnimationStart", e), (Array.isArray(e) ? Promise.all(e.map((o) => s1(t, o, n))) : typeof e == "string" ? s1(t, e, n) : Promise.all(b2(t, Xi(t, e, n.custom), n))).then(() => {
    t.notify("AnimationComplete", e);
  });
}
const O8 = {
  test: (t) => t === "auto",
  parse: (t) => t
}, F8 = (t) => (e) => e.test(t), V8 = [Fs, me, un, zn, Q7, X7, O8], zm = (t) => V8.find(F8(t));
function q8(t) {
  return typeof t == "number" ? t === 0 : t !== null ? t === "none" || t === "0" || q1(t) : !0;
}
const H8 = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function $8(t, e, n) {
  let s = 0, o;
  for (; s < t.length && !o; ) {
    const l = t[s];
    typeof l == "string" && !H8.has(l) && nv(l) && (o = t[s]), s++;
  }
  if (o && n)
    for (const l of e)
      t[l] !== o && (t[l] = J1(n, o));
}
class _8 extends ed {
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
      if (typeof w == "string" && (w = w.trim(), U1(w))) {
        const k = p2(w, n.current);
        k !== void 0 && (e[y] = k), y === e.length - 1 && (this.finalKeyframe = w);
      }
    }
    if (this.resolveNoneKeyframes(), !y2.has(s) || e.length !== 2)
      return;
    const [o, l] = e;
    if (typeof o == "number" && typeof l == "number")
      return;
    const c = zm(o), d = zm(l), m = hm(o), v = hm(l);
    if (m !== v && Yi[s]) {
      this.needsMeasurement = !0;
      return;
    }
    if (c !== d)
      if (Sm(c) && Sm(d))
        for (let y = 0; y < e.length; y++) {
          const w = e[y];
          typeof w == "string" && (e[y] = parseFloat(w));
        }
      else Yi[s] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: e, name: n } = this, s = [];
    for (let o = 0; o < e.length; o++)
      (e[o] === null || q8(e[o])) && s.push(o);
    s.length && $8(e, s, n);
  }
  measure() {
    const { element: e, name: n } = this;
    return Yi[n](window.getComputedStyle(e.current), () => e.measureViewportBox());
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
const id = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function Eo(t) {
  return z4(t) && "offsetHeight" in t && !("ownerSVGElement" in t);
}
function sd(t) {
  return z4(t) && "ownerSVGElement" in t;
}
const a1 = (t, e) => e && typeof t == "number" ? e.transform(t) : t;
function S2(t, e, n) {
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
const U8 = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, W8 = Vs.length;
function G8(t, e, n) {
  let s = "", o = !0;
  for (let c = 0; c < W8; c++) {
    const d = Vs[c], m = t[d];
    if (m === void 0)
      continue;
    let v = !0;
    if (typeof m == "number")
      v = m === (d.startsWith("scale") ? 1 : 0);
    else {
      const y = parseFloat(m);
      v = d.startsWith("scale") ? y === 1 : y === 0;
    }
    if (!v || n) {
      const y = a1(m, _o[d]);
      if (!v) {
        o = !1;
        const w = U8[d] || d;
        s += `${w}(${y}) `;
      }
      n && (e[d] = y);
    }
  }
  const l = t.pathRotation;
  return l && (o = !1, s += `rotate(${a1(l, _o.pathRotation)}) `), s = s.trim(), n ? s = n(e, o ? "" : s) : o && (s = "none"), s;
}
function ad(t, e, n) {
  const { style: s, vars: o, transformOrigin: l } = t;
  let c = !1, d = !1;
  for (const m in e) {
    const v = e[m];
    if (hi.has(m)) {
      c = !0;
      continue;
    } else if (q4(m)) {
      o[m] = v;
      continue;
    } else {
      const y = a1(v, _o[m]);
      m.startsWith("origin") ? (d = !0, l[m] = y) : s[m] = y;
    }
  }
  if (e.transform || (c || n ? s.transform = G8(e, t.transform, n) : s.transform && (s.transform = "none")), d) {
    const { originX: m = "50%", originY: v = "50%", originZ: y = 0 } = l;
    s.transformOrigin = `${m} ${v} ${y}`;
  }
}
const Y8 = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, K8 = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function X8(t, e, n = 1, s = 0, o = !0) {
  t.pathLength = 1;
  const l = o ? Y8 : K8;
  t[l.offset] = `${-s}`, t[l.array] = `${e} ${n}`;
}
const k2 = [
  "transform",
  "opacity",
  "offsetDistance",
  "offsetPath",
  "offsetRotate",
  "offsetAnchor"
];
function C2(t, {
  attrX: e,
  attrY: n,
  attrScale: s,
  pathLength: o,
  pathSpacing: l = 1,
  pathOffset: c = 0,
  // This is object creation, which we try to avoid per-frame.
  ...d
}, m, v, y) {
  if (ad(t, d, v), m) {
    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
    return;
  }
  t.attrs = t.style, t.style = {};
  const { attrs: w, style: k } = t;
  for (const T of k2)
    w[T] !== void 0 && (k[T] = w[T], delete w[T]);
  (k.transform || w.transformOrigin) && (k.transformOrigin = w.transformOrigin ?? "50% 50%", delete w.transformOrigin), k.transform && (k.transformBox = y?.transformBox ?? "fill-box", delete w.transformBox), e !== void 0 && (w.x = e), n !== void 0 && (w.y = n), s !== void 0 && (w.scale = s), o !== void 0 && X8(w, o, l, c, !1);
}
function T2({ top: t, left: e, right: n, bottom: s }) {
  return {
    x: { min: e, max: n },
    y: { min: t, max: s }
  };
}
function Q8({ x: t, y: e }) {
  return { top: e.min, right: t.max, bottom: e.max, left: t.min };
}
function Z8(t, e) {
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
function mc(t) {
  return t === void 0 || t === 1;
}
function o1({ scale: t, scaleX: e, scaleY: n }) {
  return !mc(t) || !mc(e) || !mc(n);
}
function _i(t) {
  return o1(t) || M2(t) || t.z || t.rotate || t.rotateX || t.rotateY || t.skewX || t.skewY;
}
function M2(t) {
  return Em(t.x) || Em(t.y);
}
function Em(t) {
  return t && t !== "0%";
}
function Uo(t, e, n) {
  const s = t - n, o = e * s;
  return n + o;
}
function Dm(t, e, n, s, o) {
  return o !== void 0 && (t = Uo(t, o, s)), Uo(t, n, s) + e;
}
function l1(t, e = 0, n = 1, s, o) {
  t.min = Dm(t.min, e, n, s, o), t.max = Dm(t.max, e, n, s, o);
}
function A2(t, { x: e, y: n }) {
  l1(t.x, e.translate, e.scale, e.originPoint), l1(t.y, n.translate, n.scale, n.originPoint);
}
const Pm = 0.999999999999, Nm = 1.0000000000001;
function J8(t, e, n, s = !1) {
  const o = n.length;
  if (!o)
    return;
  e.x = e.y = 1;
  let l, c;
  for (let d = 0; d < o; d++) {
    l = n[d], c = l.projectionDelta;
    const { visualElement: m } = l.options;
    m && m.props.style && m.props.style.display === "contents" || (s && l.options.layoutScroll && l.scroll && l !== l.root && (an(t.x, -l.scroll.offset.x), an(t.y, -l.scroll.offset.y)), c && (e.x *= c.x.scale, e.y *= c.y.scale, A2(t, c)), s && _i(l.latestValues) && Do(t, l.latestValues, l.layout?.layoutBox));
  }
  e.x < Nm && e.x > Pm && (e.x = 1), e.y < Nm && e.y > Pm && (e.y = 1);
}
function an(t, e) {
  t.min += e, t.max += e;
}
function jm(t, e, n, s, o = 0.5) {
  const l = Xe(t.min, t.max, o);
  l1(t, e, n, l, s);
}
function Rm(t, e) {
  return typeof t == "string" ? parseFloat(t) / 100 * (e.max - e.min) : t;
}
function Do(t, e, n) {
  const s = n ?? t;
  jm(t.x, Rm(e.x, s.x), e.scaleX, e.scale, e.originX), jm(t.y, Rm(e.y, s.y), e.scaleY, e.scale, e.originY);
}
function z2(t, e) {
  return T2(Z8(t.getBoundingClientRect(), e));
}
function eg(t, e, n) {
  const s = z2(t, n), { scroll: o } = e;
  return o && (an(s.x, o.offset.x), an(s.y, o.offset.y)), s;
}
const { schedule: od } = /* @__PURE__ */ K4(queueMicrotask, !1), Xr = {
  x: !1,
  y: !1
};
function E2() {
  return Xr.x || Xr.y;
}
function tg(t) {
  return t === "x" || t === "y" ? Xr[t] ? null : (Xr[t] = !0, () => {
    Xr[t] = !1;
  }) : Xr.x || Xr.y ? null : (Xr.x = Xr.y = !0, () => {
    Xr.x = Xr.y = !1;
  });
}
function D2(t, e) {
  const n = S2(t), s = new AbortController(), o = {
    passive: !0,
    ...e,
    signal: s.signal
  };
  return [n, o, () => s.abort()];
}
function rg(t) {
  return !(t.pointerType === "touch" || E2());
}
function ng(t, e, n = {}) {
  const [s, o, l] = D2(t, n);
  return s.forEach((c) => {
    let d = !1, m = !1, v;
    const y = () => {
      c.removeEventListener("pointerleave", z);
    }, w = (D) => {
      v && (v(D), v = void 0), y();
    }, k = (D) => {
      d = !1, window.removeEventListener("pointerup", k), window.removeEventListener("pointercancel", k), m && (m = !1, w(D));
    }, T = () => {
      d = !0, window.addEventListener("pointerup", k, o), window.addEventListener("pointercancel", k, o);
    }, z = (D) => {
      if (D.pointerType !== "touch") {
        if (d) {
          m = !0;
          return;
        }
        w(D);
      }
    }, P = (D) => {
      if (!rg(D))
        return;
      m = !1;
      const q = e(c, D);
      typeof q == "function" && (v = q, c.addEventListener("pointerleave", z, o));
    };
    c.addEventListener("pointerenter", P, o), c.addEventListener("pointerdown", T, o);
  }), l;
}
const P2 = (t, e) => e ? t === e ? !0 : P2(t, e.parentElement) : !1, ld = (t) => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1, ig = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function sg(t) {
  return ig.has(t.tagName) || t.isContentEditable === !0;
}
const ag = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function og(t) {
  return ag.has(t.tagName) || t.isContentEditable === !0;
}
const Po = /* @__PURE__ */ new WeakSet();
function Lm(t) {
  return (e) => {
    e.key === "Enter" && t(e);
  };
}
function pc(t, e) {
  t.dispatchEvent(new PointerEvent("pointer" + e, { isPrimary: !0, bubbles: !0 }));
}
const lg = (t, e) => {
  const n = t.currentTarget;
  if (!n)
    return;
  const s = Lm(() => {
    if (Po.has(n))
      return;
    pc(n, "down");
    const o = Lm(() => {
      pc(n, "up");
    }), l = () => pc(n, "cancel");
    n.addEventListener("keyup", o, e), n.addEventListener("blur", l, e);
  });
  n.addEventListener("keydown", s, e), n.addEventListener("blur", () => n.removeEventListener("keydown", s), e);
};
function Im(t) {
  return ld(t) && !E2();
}
const Bm = /* @__PURE__ */ new WeakSet();
function ug(t, e, n = {}) {
  const [s, o, l] = D2(t, n), c = (d) => {
    const m = d.currentTarget;
    if (!Im(d) || Bm.has(d))
      return;
    Po.add(m), n.stopPropagation && Bm.add(d);
    const v = e(m, d), y = { ...o, capture: !0 }, w = (z, P) => {
      window.removeEventListener("pointerup", k, y), window.removeEventListener("pointercancel", T, y), Po.has(m) && Po.delete(m), Im(z) && typeof v == "function" && v(z, { success: P });
    }, k = (z) => {
      w(z, m === window || m === document || n.useGlobalTarget || P2(m, z.target));
    }, T = (z) => {
      w(z, !1);
    };
    window.addEventListener("pointerup", k, y), window.addEventListener("pointercancel", T, y);
  };
  return s.forEach((d) => {
    (n.useGlobalTarget ? window : d).addEventListener("pointerdown", c, o), Eo(d) && (d.addEventListener("focus", (v) => lg(v, o)), !sg(d) && !d.hasAttribute("tabindex") && (d.tabIndex = 0));
  }), l;
}
const No = /* @__PURE__ */ new WeakMap();
let jo;
const N2 = (t, e, n) => (s, o) => o && o[0] ? o[0][t + "Size"] : sd(s) && "getBBox" in s ? s.getBBox()[e] : s[n], cg = /* @__PURE__ */ N2("inline", "width", "offsetWidth"), dg = /* @__PURE__ */ N2("block", "height", "offsetHeight");
function hg({ target: t, borderBoxSize: e }) {
  No.get(t)?.forEach((n) => {
    n(t, {
      get width() {
        return cg(t, e);
      },
      get height() {
        return dg(t, e);
      }
    });
  });
}
function fg(t) {
  t.forEach(hg);
}
function mg() {
  typeof ResizeObserver > "u" || (jo = new ResizeObserver(fg));
}
function pg(t, e) {
  jo || mg();
  const n = S2(t);
  return n.forEach((s) => {
    let o = No.get(s);
    o || (o = /* @__PURE__ */ new Set(), No.set(s, o)), o.add(e), jo?.observe(s);
  }), () => {
    n.forEach((s) => {
      const o = No.get(s);
      o?.delete(e), o?.size || jo?.unobserve(s);
    });
  };
}
const Ro = /* @__PURE__ */ new Set();
let Ds;
function vg() {
  Ds = () => {
    const t = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Ro.forEach((e) => e(t));
  }, window.addEventListener("resize", Ds);
}
function gg(t) {
  return Ro.add(t), Ds || vg(), () => {
    Ro.delete(t), !Ro.size && typeof Ds == "function" && (window.removeEventListener("resize", Ds), Ds = void 0);
  };
}
function Om(t, e) {
  return typeof t == "function" ? gg(t) : pg(t, e);
}
function yg(t) {
  return sd(t) && t.tagName === "svg";
}
const Fm = (t) => typeof t == "number" ? t : parseFloat(t), Vm = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Ps = () => ({
  x: Vm(),
  y: Vm()
}), qm = () => ({ min: 0, max: 0 }), Ct = () => ({
  x: qm(),
  y: qm()
}), xg = /* @__PURE__ */ new WeakMap();
function tl(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
function Ya(t) {
  return typeof t == "string" || Array.isArray(t);
}
const ud = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], Hm = ["initial", ...ud];
function rl(t) {
  if (tl(t.animate))
    return !0;
  for (let e = 0; e < Hm.length; e++)
    if (Ya(t[Hm[e]]))
      return !0;
  return !1;
}
function j2(t) {
  return !!(rl(t) || t.variants);
}
function wg(t, e, n) {
  for (const s in e) {
    const o = e[s], l = n[s];
    if (Ft(o))
      t.addValue(s, o);
    else if (Ft(l))
      t.addValue(s, Ls(o, { owner: t }));
    else if (l !== o)
      if (t.hasValue(s)) {
        const c = t.getValue(s);
        c.liveStyle === !0 ? c.jump(o) : c.hasAnimated || c.set(o);
      } else {
        const c = t.getStaticValue(s);
        t.addValue(s, Ls(c !== void 0 ? c : o, { owner: t }));
      }
  }
  for (const s in n)
    e[s] === void 0 && t.removeValue(s);
  return e;
}
const u1 = { current: null }, R2 = { current: !1 }, bg = typeof window < "u";
function Sg() {
  if (R2.current = !0, !!bg)
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"), e = () => u1.current = t.matches;
      t.addEventListener("change", e), e();
    } else
      u1.current = !1;
}
const $m = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let Wo = {};
function L2(t) {
  Wo = t;
}
function kg() {
  return Wo;
}
class Cg {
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
  constructor({ parent: e, props: n, presenceContext: s, reducedMotionConfig: o, skipAnimations: l, blockInitialAnimation: c, visualState: d }, m = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = ed, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const T = Ot.now();
      this.renderScheduledAt < T && (this.renderScheduledAt = T, et.render(this.render, !1, !0));
    };
    const { latestValues: v, renderState: y } = d;
    this.latestValues = v, this.baseTarget = { ...v }, this.initialValues = n.initial ? { ...v } : {}, this.renderState = y, this.parent = e, this.props = n, this.presenceContext = s, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = o, this.skipAnimationsConfig = l, this.options = m, this.blockInitialAnimation = !!c, this.isControllingVariants = rl(n), this.isVariantNode = j2(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
    const { willChange: w, ...k } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const T in k) {
      const z = k[T];
      v[T] !== void 0 && Ft(z) && z.set(v[T]);
    }
  }
  mount(e) {
    if (this.hasBeenMounted)
      for (const n in this.initialValues)
        this.values.get(n)?.jump(this.initialValues[n]), this.latestValues[n] = this.initialValues[n];
    if (this.current = e, xg.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.isVariantNode && !this.isControllingVariants) {
      let n = this;
      do
        n = n.props.inherit !== !1 && n.parent;
      while (n && !n.isVariantNode);
      if (n) {
        const { variantChildren: s } = n;
        s.add(this), this.removeFromVariantTree = () => s.delete(this);
      }
    }
    this.values.forEach((n, s) => this.bindToMotionValue(s, n)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (R2.current || Sg(), this.shouldReduceMotion = u1.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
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
    if (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(), n.accelerate && n1.has(e) && this.current instanceof HTMLElement) {
      const { factory: c, keyframes: d, times: m, ease: v, duration: y } = n.accelerate, w = new d2({
        element: this.current,
        name: e,
        keyframes: d,
        times: m,
        ease: v,
        duration: /* @__PURE__ */ Br(y)
      }), k = c(w);
      this.valueSubscriptions.set(e, () => {
        k(), w.cancel();
      });
      return;
    }
    const s = hi.has(e);
    s && this.onBindTransform && this.onBindTransform();
    const o = n.on("change", (c) => {
      this.latestValues[e] = c, this.props.onUpdate && et.preRender(this.notifyUpdate), s && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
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
    for (e in Wo) {
      const n = Wo[e];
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
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Ct();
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
    for (let s = 0; s < $m.length; s++) {
      const o = $m[s];
      this.propEventSubscriptions[o] && (this.propEventSubscriptions[o](), delete this.propEventSubscriptions[o]);
      const l = "on" + o, c = e[l];
      c && (this.propEventSubscriptions[o] = this.on(o, c));
    }
    this.prevMotionValues = wg(this, this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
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
    return s === void 0 && n !== void 0 && (s = Ls(n ?? this.getDefaultValue?.(e), {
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
    return s != null && (typeof s == "string" && (V1(s) || q1(s)) ? s = parseFloat(s) : (
      /**
       * If the value as read isn't animatable (e.g. "none") but
       * the target is, derive an animatable none from the target.
       * A value is animatable if it's a number or contains a
       * number or color, which is cheaper to check than trying
       * every value type in turn.
       */
      typeof s != "number" && !xr.test(s) && xr.test(n) && (s = J1(e, n))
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
    return this.events[e] || (this.events[e] = new Vo()), this.events[e].add(n);
  }
  notify(e, ...n) {
    this.events[e] && this.events[e].notify(...n);
  }
  scheduleRenderMicrotask() {
    od.render(this.render);
  }
}
class I2 extends Cg {
  constructor() {
    super(...arguments), this.KeyframeResolver = _8;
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
function B2(t, { style: e, vars: n }, s, o) {
  const l = t.style;
  let c;
  for (c in e)
    l[c] = e[c];
  o?.applyProjectionStyles(l, s);
  for (c in n)
    l.setProperty(c, n[c]);
}
const Ka = {};
function O2(t, { layout: e, layoutId: n }) {
  return hi.has(t) || t.startsWith("origin") || (e || n !== void 0) && (!!Ka[t] || t === "opacity");
}
function cd(t, e, n) {
  const s = t.style, o = e?.style, l = {};
  if (!s)
    return l;
  for (const c in s)
    (Ft(s[c]) || o && Ft(o[c]) || O2(c, t) || n?.getValue(c)?.liveStyle !== void 0) && (l[c] = s[c]);
  return l;
}
function Tg(t) {
  return window.getComputedStyle(t);
}
class Mg extends I2 {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = B2;
  }
  mount(e) {
    Jo(!!e.style), super.mount(e);
  }
  readValueFromInstance(e, n) {
    if (hi.has(n))
      return this.projection?.isProjecting ? Ga(n) : Gv(e, n);
    {
      const s = Tg(e), o = (q4(n) ? s.getPropertyValue(n) : s[n]) || 0;
      return typeof o == "string" ? o.trim() : o;
    }
  }
  measureInstanceViewportBox(e, { transformPagePoint: n }) {
    return z2(e, n);
  }
  build(e, n, s) {
    ad(e, n, s.transformTemplate);
  }
  scrapeMotionValuesFromProps(e, n, s) {
    return cd(e, n, s);
  }
}
const F2 = /* @__PURE__ */ new Set([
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
]), V2 = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function Ag(t, e, n, s) {
  B2(t, e, void 0, s);
  for (const o in e.attrs)
    t.setAttribute(F2.has(o) ? o : nd(o), e.attrs[o]);
}
function q2(t, e, n) {
  const s = cd(t, e, n);
  for (const o in t)
    if (Ft(t[o]) || Ft(e[o])) {
      const l = Vs.indexOf(o) !== -1 ? "attr" + o.charAt(0).toUpperCase() + o.substring(1) : o;
      s[l] = t[o];
    }
  return s;
}
class zg extends I2 {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Ct;
  }
  getBaseTargetFromProps(e, n) {
    return hi.has(n) ? super.getBaseTargetFromProps(e, n) ?? Ga(n) : e[n];
  }
  /**
   * An independent transform's origin is never read from the DOM, so it
   * starts from its latest or default value and renders on mount.
   */
  getDefaultValue(e) {
    return hi.has(e) ? this.latestValues[e] ?? Ga(e) : void 0;
  }
  readValueFromInstance(e, n) {
    if (hi.has(n)) {
      const s = n2(n);
      return s && s.default || 0;
    }
    if (k2.includes(n)) {
      const o = getComputedStyle(e)[n];
      if (typeof o == "string" && o)
        return o.trim();
    }
    return n = F2.has(n) ? n : nd(n), e.getAttribute(n);
  }
  scrapeMotionValuesFromProps(e, n, s) {
    return q2(e, n, s);
  }
  build(e, n, s) {
    C2(e, n, this.isSVGTag, s.transformTemplate, s.style);
  }
  renderInstance(e, n, s, o) {
    Ag(e, n, s, o);
  }
  mount(e) {
    this.isSVGTag = V2(e.tagName), super.mount(e);
  }
}
function H2(t, e) {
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
const Eg = [...ud].reverse();
function Dg(t) {
  let e = (d) => Promise.all(d.map(({ animation: m, options: v }) => B8(t, m, v))), n = _m(), s = !0, o = !1;
  function l(d) {
    const { props: m, parent: v, manuallyAnimateOnMount: y } = t, w = s || o, k = [], T = /* @__PURE__ */ new Set();
    let z = {}, P = 1 / 0, D = t;
    do
      D = D.props.inherit !== !1 && D.parent;
    while (D && !D.isControllingVariants);
    if (Eg.forEach((H, U) => {
      const _ = n[H], Z = m[H], ee = D && D.props[H], L = Z !== void 0 ? Z : Ya(ee) || ee === !1 ? ee : void 0, O = Ya(L), se = H === d ? _.isActive : null;
      se === !1 && (P = U);
      const le = O && Z === void 0 && !(w && y);
      if (_.protectedKeys = { ...z }, !_.isActive && se === null || !L && !_.prevProp || tl(L) || typeof L == "boolean")
        return;
      if (H === "exit" && _.isActive && se !== !0) {
        z = {
          ...z,
          ..._.prevResolvedValues
        };
        return;
      }
      const De = Pg(_.prevProp, L);
      let Me = De || O && (se && !le || U > P), Pe = !1;
      const Ve = Array.isArray(L) ? L : [L];
      let qe = {};
      if (se !== !1)
        for (const ke of Ve) {
          const { transition: te, transitionEnd: pe, ...oe } = Xi(t, ke, g2(t, H)) || {};
          qe = {
            ...qe,
            ...oe,
            ...pe
          };
        }
      const { prevResolvedValues: Ge } = _;
      for (const ke in { ...Ge, ...qe }) {
        if (ke in z)
          continue;
        const te = qe[ke], pe = Ge[ke], oe = Array.isArray(te) && Array.isArray(pe) ? !H2(te, pe) || De : te !== pe;
        if (oe && te == null)
          T.add(ke);
        else if (oe || te !== void 0 && T.has(ke)) {
          Me = !0, T.delete(ke) && (Pe = !0), _.needsAnimating[ke] = !0;
          const I = t.getValue(ke);
          I && (I.liveStyle = !1);
        } else
          _.protectedKeys[ke] = !0;
      }
      if (_.prevProp = L, _.prevResolvedValues = qe, _.isActive && (z = { ...z, ...qe }), Me && (!(le && De) || Pe))
        for (const ke of Ve) {
          const te = { type: H };
          if (typeof ke == "string" && w && y && v?.enteringChildren) {
            const pe = Xi(v, ke)?.transition?.delayChildren;
            te.delay = f2(v.enteringChildren, t, pe);
          }
          k.push({ animation: ke, options: te });
        }
    }), T.size) {
      const { initial: H } = m, U = {}, _ = typeof H != "boolean" && Xi(t, Array.isArray(H) ? H[0] : H, t.presenceContext?.custom);
      _ && _.transition && (U.transition = _.transition), T.forEach((Z) => {
        const ee = t.getValue(Z);
        ee && (ee.liveStyle = !0);
        const L = _ && !Array.isArray(H) ? _[Z] : void 0, O = t.getBaseTargetFromProps(m, Z);
        U[Z] = (L !== void 0 ? L : O !== void 0 && !Ft(O) ? O : t.initialValues[Z] === void 0 ? t.baseTarget[Z] : void 0) ?? null;
      }), k.push({ animation: U });
    }
    const q = w && t.blockInitialAnimation || s && !y && (m.initial === !1 || m.initial === m.animate);
    return s = o = !1, !q && k.length ? e(k) : Promise.resolve();
  }
  function c(d, m) {
    if (n[d].isActive === m)
      return Promise.resolve();
    t.variantChildren?.forEach((y) => y.animationState?.setActive(d, m)), n[d].isActive = m;
    const v = l(d);
    for (const y in n)
      n[y].protectedKeys = {};
    return v;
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
      n = _m(), o = !0;
    }
  };
}
function Pg(t, e) {
  return typeof e == "string" ? e !== t : Array.isArray(e) ? !H2(e, t) : !1;
}
function _m() {
  const t = {};
  for (const e of ud)
    t[e] = {
      isActive: e === "animate",
      protectedKeys: {},
      needsAnimating: {},
      prevResolvedValues: {}
    };
  return t;
}
function c1(t, e) {
  t.min = e.min, t.max = e.max;
}
function Kr(t, e) {
  c1(t.x, e.x), c1(t.y, e.y);
}
function Um(t, e) {
  t.translate = e.translate, t.scale = e.scale, t.originPoint = e.originPoint, t.origin = e.origin;
}
const $2 = 1e-4, Ng = 1 - $2, jg = 1 + $2, _2 = 0.01, Rg = 0 - _2, Lg = 0 + _2;
function Zt(t) {
  return t.max - t.min;
}
function Ig(t, e, n) {
  return Math.abs(t - e) <= n;
}
function Wm(t, e, n, s = 0.5) {
  t.origin = s, t.originPoint = Xe(e.min, e.max, t.origin), t.scale = Zt(n) / Zt(e), t.translate = Xe(n.min, n.max, t.origin) - t.originPoint, (t.scale >= Ng && t.scale <= jg || isNaN(t.scale)) && (t.scale = 1), (t.translate >= Rg && t.translate <= Lg || isNaN(t.translate)) && (t.translate = 0);
}
function Va(t, e, n, s) {
  Wm(t.x, e.x, n.x, s ? s.originX : void 0), Wm(t.y, e.y, n.y, s ? s.originY : void 0);
}
function Gm(t, e, n, s = 0) {
  const o = s ? Xe(n.min, n.max, s) : n.min;
  t.min = o + e.min, t.max = t.min + Zt(e);
}
function Bg(t, e, n, s) {
  Gm(t.x, e.x, n.x, s?.x), Gm(t.y, e.y, n.y, s?.y);
}
function Ym(t, e, n, s = 0) {
  const o = s ? Xe(n.min, n.max, s) : n.min;
  t.min = e.min - o, t.max = t.min + Zt(e);
}
function Go(t, e, n, s) {
  Ym(t.x, e.x, n.x, s?.x), Ym(t.y, e.y, n.y, s?.y);
}
function Km(t, e, n, s, o) {
  return t -= e, t = Uo(t, 1 / n, s), o !== void 0 && (t = Uo(t, 1 / o, s)), t;
}
function Og(t, e = 0, n = 1, s = 0.5, o, l = t, c = t) {
  if (un.test(e) && (e = parseFloat(e), e = Xe(c.min, c.max, e / 100) - c.min), typeof e != "number")
    return;
  let d = Xe(l.min, l.max, s);
  t === l && (d -= e), t.min = Km(t.min, e, n, d, o), t.max = Km(t.max, e, n, d, o);
}
function Xm(t, e, [n, s, o], l, c) {
  Og(t, e[n], e[s], e[o], e.scale, l, c);
}
const Fg = ["x", "scaleX", "originX"], Vg = ["y", "scaleY", "originY"];
function Qm(t, e, n, s) {
  Xm(t.x, e, Fg, n ? n.x : void 0, s ? s.x : void 0), Xm(t.y, e, Vg, n ? n.y : void 0, s ? s.y : void 0);
}
function Zm(t) {
  return t.translate === 0 && t.scale === 1;
}
function U2(t) {
  return Zm(t.x) && Zm(t.y);
}
function Jm(t, e) {
  return t.min === e.min && t.max === e.max;
}
function qg(t, e) {
  return Jm(t.x, e.x) && Jm(t.y, e.y);
}
function ep(t, e) {
  return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max);
}
function W2(t, e) {
  return ep(t.x, e.x) && ep(t.y, e.y);
}
function tp(t) {
  return Zt(t.x) / Zt(t.y);
}
function rp(t, e) {
  return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint;
}
function sn(t) {
  return [t("x"), t("y")];
}
function np(t, e) {
  return e.max === e.min ? 0 : t / (e.max - e.min) * 100;
}
const Ra = {
  correct: (t, e) => {
    if (!e.target)
      return t;
    if (typeof t == "string")
      if (me.test(t))
        t = parseFloat(t);
      else
        return t;
    const n = np(t, e.target.x), s = np(t, e.target.y);
    return `${n}% ${s}%`;
  }
}, Hg = {
  correct: (t, { treeScale: e, projectionDelta: n }) => {
    const s = t, o = xr.parse(t);
    if (o.length > 5)
      return s;
    const l = xr.createTransformer(t), c = typeof o[0] != "number" ? 1 : 0, d = n.x.scale * e.x, m = n.y.scale * e.y;
    o[0 + c] /= d, o[1 + c] /= m;
    const v = Xe(d, m, 0.5);
    return typeof o[2 + c] == "number" && (o[2 + c] /= v), typeof o[3 + c] == "number" && (o[3 + c] /= v), l(o);
  }
};
function $g(t, e, n) {
  let s = "";
  const o = t.x.translate / e.x, l = t.y.translate / e.y, c = n?.z || 0;
  if ((o || l || c) && (s = `translate3d(${o}px, ${l}px, ${c}px) `), (e.x !== 1 || e.y !== 1) && (s += `scale(${1 / e.x}, ${1 / e.y}) `), n) {
    const { transformPerspective: v, rotate: y, pathRotation: w, rotateX: k, rotateY: T, skewX: z, skewY: P } = n;
    v && (s = `perspective(${v}px) ${s}`), y && (s += `rotate(${y}deg) `), w && (s += `rotate(${w}deg) `), k && (s += `rotateX(${k}deg) `), T && (s += `rotateY(${T}deg) `), z && (s += `skewX(${z}deg) `), P && (s += `skewY(${P}deg) `);
  }
  const d = t.x.scale * e.x, m = t.y.scale * e.y;
  return (d !== 1 || m !== 1) && (s += `scale(${d}, ${m})`), s || "none";
}
const _g = id.length, ip = (t) => typeof t == "number" || me.test(t);
function Ug(t, e, n, s, o, l) {
  o ? (t.opacity = Xe(0, n.opacity ?? 1, Wg(s)), t.opacityExit = Xe(e.opacity ?? 1, 0, Gg(s))) : l && (t.opacity = Xe(e.opacity ?? 1, n.opacity ?? 1, s));
  for (let c = 0; c < _g; c++) {
    const d = id[c];
    let m = sp(e, d), v = sp(n, d);
    if (m === void 0 && v === void 0)
      continue;
    m || (m = 0), v || (v = 0), m === 0 || v === 0 || ip(m) === ip(v) ? (t[d] = Math.max(Xe(Fm(m), Fm(v), s), 0), (un.test(v) || un.test(m)) && (t[d] += "%")) : t[d] = v;
  }
  (e.rotate || n.rotate) && (t.rotate = Xe(e.rotate || 0, n.rotate || 0, s));
}
function sp(t, e) {
  return t[e] !== void 0 ? t[e] : t.borderRadius;
}
const Wg = /* @__PURE__ */ G2(0, 0.5, B4), Gg = /* @__PURE__ */ G2(0.5, 0.95, Qr);
function G2(t, e, n) {
  return (s) => s < t ? 0 : s > e ? 1 : n(/* @__PURE__ */ _a(t, e, s));
}
function Yg(t, e, n) {
  const s = Ft(t) ? t : Ls(t);
  return s.start(rd("", s, e, n)), s.animation;
}
function Xa(t, e, n, s = { passive: !0 }) {
  return t.addEventListener(e, n, s), () => t.removeEventListener(e, n, s);
}
const Kg = (t, e) => t.depth - e.depth;
class Xg {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(e) {
    F1(this.children, e), this.isDirty = !0;
  }
  remove(e) {
    Fo(this.children, e), this.isDirty = !0;
  }
  forEach(e) {
    this.isDirty && this.children.sort(Kg), this.isDirty = !1, this.children.forEach(e);
  }
}
function Qg(t, e) {
  const n = Ot.now(), s = ({ timestamp: o }) => {
    const l = o - n;
    l >= e && (fi(s), t(l - e));
  };
  return et.setup(s, !0), () => fi(s);
}
function Lo(t) {
  return Ft(t) ? t.get() : t;
}
class Zg {
  constructor() {
    this.members = [];
  }
  add(e) {
    F1(this.members, e);
    for (let n = this.members.length - 1; n >= 0; n--) {
      const s = this.members[n];
      if (s === e || s === this.lead || s === this.prevLead)
        continue;
      const o = s.instance;
      (!o || o.isConnected === !1) && !s.snapshot && (Fo(this.members, s), s.unmount());
    }
    e.scheduleRender();
  }
  remove(e) {
    if (Fo(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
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
const Jg = {
  borderRadius: {
    ...Ra,
    applyTo: [...id]
  },
  borderTopLeftRadius: Ra,
  borderTopRightRadius: Ra,
  borderBottomLeftRadius: Ra,
  borderBottomRightRadius: Ra,
  boxShadow: Hg
}, Io = {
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
Object.assign(Ka, {
  ...Jg,
  ...Ka
});
const vc = ["", "X", "Y", "Z"], ey = 1e3;
let ty = 0;
function gc(t, e, n, s) {
  const { latestValues: o } = e;
  o[t] && (n[t] = o[t], e.setStaticValue(t, 0), s && (s[t] = 0));
}
function Y2(t) {
  if (t.hasCheckedOptimisedAppear = !0, t.root === t)
    return;
  const { visualElement: e } = t.options;
  if (!e)
    return;
  const n = w2(e);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: o, layoutId: l } = t.options;
    window.MotionCancelOptimisedAnimation(n, "transform", et, !(o || l));
  }
  const { parent: s } = t;
  s && !s.hasCheckedOptimisedAppear && Y2(s);
}
function K2({ attachResizeListener: t, defaultParent: e, measureScroll: n, checkIsScrollRoot: s, resetTransform: o }) {
  return class {
    constructor(c = {}, d = e?.()) {
      this.id = ty++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(iy), this.nodes.forEach(dy), this.nodes.forEach(hy), this.nodes.forEach(sy);
      }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = c, this.root = d ? d.root || d : this, this.path = d ? [...d.path, d] : [], this.parent = d, this.depth = d ? d.depth + 1 : 0;
      for (let m = 0; m < this.path.length; m++)
        this.path[m].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Xg());
    }
    addEventListener(c, d) {
      return this.eventHandlers.has(c) || this.eventHandlers.set(c, new Vo()), this.eventHandlers.get(c).add(d);
    }
    notifyListeners(c, ...d) {
      const m = this.eventHandlers.get(c);
      m && m.notify(...d);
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
      this.isSVG = sd(c) && !yg(c), this.instance = c;
      const { layoutId: d, layout: m, visualElement: v } = this.options;
      if (v && !v.current && v.mount(c), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (m || d) && (this.isLayoutDirty = !0), t) {
        let y, w = 0;
        const k = () => this.root.updateBlockedByResize = !1;
        et.read(() => {
          w = window.innerWidth;
        }), t(c, () => {
          const T = window.innerWidth;
          T !== w && (w = T, this.root.updateBlockedByResize = !0, y && y(), y = Qg(k, 250), Io.hasAnimatedSinceResize && (Io.hasAnimatedSinceResize = !1, this.nodes.forEach(lp)));
        });
      }
      d && this.root.registerSharedNode(d, this), this.options.animate !== !1 && v && (d || m) && this.addEventListener("didUpdate", ({ delta: y, hasLayoutChanged: w, hasRelativeLayoutChanged: k, layout: T }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const z = this.options.transition || v.getDefaultTransition() || gy, { onLayoutAnimationStart: P, onLayoutAnimationComplete: D } = v.getProps(), q = !this.targetLayout || !W2(this.targetLayout, T), H = !w && k;
        if (this.options.layoutRoot || this.resumeFrom || H || w && (q || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const U = {
            ...td(z, "layout"),
            onPlay: P,
            onComplete: D
          };
          (v.shouldReduceMotion || this.options.layoutRoot) && (U.delay = 0, U.type = !1), this.startAnimation(U), this.setAnimationOrigin(y, H, U.path);
        } else
          w || lp(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = T;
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(fy), this.animationId++);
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
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && Y2(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
        return;
      this.isLayoutDirty = !0;
      for (let y = 0; y < this.path.length; y++) {
        const w = this.path[y];
        w.shouldResetTransform = !0, (typeof w.latestValues.x == "string" || typeof w.latestValues.y == "string") && (w.isLayoutDirty = !0), w.updateScroll("snapshot"), w.options.layoutRoot && w.willUpdate(!1);
      }
      const { layoutId: d, layout: m } = this.options;
      if (d === void 0 && !m)
        return;
      const v = this.getTransformTemplate();
      this.prevTransformTemplateValue = v ? v(this.latestValues, "") : void 0, this.updateSnapshot(), c && this.notifyListeners("willUpdate");
    }
    update() {
      if (this.updateScheduled = !1, this.isUpdateBlocked()) {
        const m = this.updateBlockedByResize;
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), m && this.nodes.forEach(oy), this.nodes.forEach(ap);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(op);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(ly), this.nodes.forEach(uy), this.nodes.forEach(cy), this.nodes.forEach(ry), this.nodes.forEach(ny)) : this.nodes.forEach(op), this.clearAllSnapshots();
      const d = Ot.now();
      Tt.delta = jn(0, 1e3 / 60, d - Tt.timestamp), Tt.timestamp = d, Tt.isProcessing = !0, cc.update.process(Tt), cc.preRender.process(Tt), cc.render.process(Tt), Tt.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, od.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(ay), this.sharedNodes.forEach(my);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, et.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      et.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    /**
     * Update measurements
     */
    updateSnapshot() {
      this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !Zt(this.snapshot.measuredBox.x) && !Zt(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let m = 0; m < this.path.length; m++)
          this.path[m].updateScroll();
      const c = this.layout;
      this.layout = this.measure(!1), this.layoutCorrected || (this.layoutCorrected = Ct()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: d } = this.options;
      d && d.notify("LayoutMeasure", this.layout.layoutBox, c ? c.layoutBox : void 0);
    }
    updateScroll(c = "measure") {
      let d = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === c && (d = !1), d && this.instance) {
        const m = s(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: c,
          isRoot: m,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : m
        };
      }
    }
    resetTransform() {
      if (!o)
        return;
      const c = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, d = this.projectionDelta && !U2(this.projectionDelta), m = this.getTransformTemplate(), v = m ? m(this.latestValues, "") : void 0, y = v !== this.prevTransformTemplateValue;
      c && this.instance && (d || _i(this.latestValues) || y) && (o(this.instance, v), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(c = !0) {
      const d = this.measurePageBox();
      let m = this.removeElementScroll(d);
      return c && (m = this.removeTransform(m)), yy(m), {
        animationId: this.root.animationId,
        measuredBox: d,
        layoutBox: m,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      const { visualElement: c } = this.options;
      if (!c)
        return Ct();
      const d = c.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(xy))) {
        const { scroll: v } = this.root;
        v && (an(d.x, v.offset.x), an(d.y, v.offset.y));
      }
      return d;
    }
    removeElementScroll(c) {
      const d = Ct();
      if (Kr(d, c), this.scroll?.wasRoot)
        return d;
      for (let m = 0; m < this.path.length; m++) {
        const v = this.path[m], { scroll: y, options: w } = v;
        v !== this.root && y && w.layoutScroll && (y.wasRoot && Kr(d, c), an(d.x, y.offset.x), an(d.y, y.offset.y));
      }
      return d;
    }
    applyTransform(c, d = !1, m) {
      const v = m || Ct();
      Kr(v, c);
      for (let y = 0; y < this.path.length; y++) {
        const w = this.path[y];
        !d && w.options.layoutScroll && w.scroll && w !== w.root && (an(v.x, -w.scroll.offset.x), an(v.y, -w.scroll.offset.y)), _i(w.latestValues) && Do(v, w.latestValues, w.layout?.layoutBox);
      }
      return _i(this.latestValues) && Do(v, this.latestValues, this.layout?.layoutBox), v;
    }
    removeTransform(c) {
      const d = Ct();
      Kr(d, c);
      for (let m = 0; m < this.path.length; m++) {
        const v = this.path[m];
        if (!_i(v.latestValues))
          continue;
        let y;
        v.instance && (o1(v.latestValues) && v.updateSnapshot(), y = Ct(), Kr(y, v.measurePageBox())), Qm(d, v.latestValues, v.snapshot?.layoutBox, y);
      }
      return _i(this.latestValues) && Qm(d, this.latestValues), d;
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
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Tt.timestamp && this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(c = !1) {
      const d = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = d.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = d.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = d.isSharedProjectionDirty);
      const m = !!this.resumingFrom || this !== d;
      if (!(c || m && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
        return;
      const { layout: y, layoutId: w } = this.options;
      if (!this.layout || !(y || w))
        return;
      this.resolvedRelativeTargetAt = Tt.timestamp;
      const k = this.getClosestProjectingParent();
      !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && k && k.layout ? this.createRelativeTarget(k, this.layout.layoutBox, k.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Ct(), this.targetWithTransforms = Ct()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Bg(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : Kr(this.target, this.layout.layoutBox), A2(this.target, this.targetDelta)) : Kr(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && k && !!k.resumingFrom == !!this.resumingFrom && !k.options.layoutScroll && k.target && this.animationProgress !== 1 ? this.createRelativeTarget(k, this.target, k.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || o1(this.parent.latestValues) || M2(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(c, d, m) {
      this.relativeParent = c, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Ct(), this.relativeTargetOrigin = Ct(), Go(this.relativeTargetOrigin, d, m, this.options.layoutAnchor || void 0), Kr(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const c = this.getLead(), d = !!this.resumingFrom || this !== c;
      let m = !0;
      if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (m = !1), d && (this.isSharedProjectionDirty || this.isTransformDirty) && (m = !1), this.resolvedRelativeTargetAt === Tt.timestamp && (m = !1), m)
        return;
      const { layout: v, layoutId: y } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(v || y))
        return;
      Kr(this.layoutCorrected, this.layout.layoutBox);
      const w = this.treeScale.x, k = this.treeScale.y;
      J8(this.layoutCorrected, this.treeScale, this.path, d), c.layout && !c.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (c.target = c.layout.layoutBox, c.targetWithTransforms = Ct());
      const { target: T } = c;
      if (!T) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Um(this.prevProjectionDelta.x, this.projectionDelta.x), Um(this.prevProjectionDelta.y, this.projectionDelta.y)), Va(this.projectionDelta, this.layoutCorrected, T, this.latestValues), (this.treeScale.x !== w || this.treeScale.y !== k || !rp(this.projectionDelta.x, this.prevProjectionDelta.x) || !rp(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", T));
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
      this.prevProjectionDelta = Ps(), this.projectionDelta = Ps(), this.projectionDeltaWithTransform = Ps();
    }
    setAnimationOrigin(c, d = !1, m) {
      const v = this.snapshot, y = v ? v.latestValues : {}, w = { ...this.latestValues }, k = Ps();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !d;
      const T = Ct(), z = v ? v.source : void 0, P = this.layout ? this.layout.source : void 0, D = z !== P, q = this.getStack(), H = !q || q.members.length <= 1, U = !!(D && !H && this.options.crossfade === !0 && !this.path.some(vy));
      this.animationProgress = 0;
      let _;
      const Z = m?.interpolateProjection(c);
      this.mixTargetDelta = (ee) => {
        const L = ee / 1e3, O = Z?.(L);
        O ? (k.x.translate = O.x, k.x.scale = Xe(c.x.scale, 1, L), k.x.origin = c.x.origin, k.x.originPoint = c.x.originPoint, k.y.translate = O.y, k.y.scale = Xe(c.y.scale, 1, L), k.y.origin = c.y.origin, k.y.originPoint = c.y.originPoint) : (up(k.x, c.x, L), up(k.y, c.y, L)), this.setTargetDelta(k), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Go(T, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), py(this.relativeTarget, this.relativeTargetOrigin, T, L), _ && qg(this.relativeTarget, _) && (this.isProjectionDirty = !1), _ || (_ = Ct()), Kr(_, this.relativeTarget)), D && (this.animationValues = w, Ug(w, y, this.latestValues, L, U, H)), O && O.rotate !== void 0 && (this.animationValues || (this.animationValues = w), this.animationValues.pathRotation = O.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = L;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(c) {
      this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (fi(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = et.update(() => {
        Io.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = Ls(0)), this.motionValue.jump(0, !1), this.currentAnimation = Yg(this.motionValue, [0, 1e3], {
          ...c,
          velocity: 0,
          isSync: !0,
          onUpdate: (d) => {
            this.mixTargetDelta(d), c.onUpdate && c.onUpdate(d);
          },
          onComplete: () => {
            c.onComplete && c.onComplete(), this.completeAnimation();
          }
        }), Iv(this.currentAnimation, this), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const c = this.getStack();
      c && c.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(ey), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const c = this.getLead(), { targetWithTransforms: d, layout: m, latestValues: v } = c;
      let { target: y } = c;
      if (!(!d || !y || !m)) {
        if (this !== c && this.layout && m && X2(this.options.animationType, this.layout.layoutBox, m.layoutBox)) {
          y = this.target || Ct();
          const w = Zt(this.layout.layoutBox.x);
          y.x.min = c.target.x.min, y.x.max = y.x.min + w;
          const k = Zt(this.layout.layoutBox.y);
          y.y.min = c.target.y.min, y.y.max = y.y.min + k;
        }
        Kr(d, y), Do(d, v), Va(this.projectionDeltaWithTransform, this.layoutCorrected, d, v);
      }
    }
    registerSharedNode(c, d) {
      this.sharedNodes.has(c) || this.sharedNodes.set(c, new Zg()), this.sharedNodes.get(c).add(d);
      const v = d.options.initialPromotionConfig;
      d.promote({
        transition: v ? v.transition : void 0,
        preserveFollowOpacity: v && v.shouldPreserveFollowOpacity ? v.shouldPreserveFollowOpacity(d) : void 0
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
    promote({ needsReset: c, transition: d, preserveFollowOpacity: m } = {}) {
      const v = this.getStack();
      v && v.promote(this, m), c && (this.projectionDelta = void 0, this.needsReset = !0), d && this.setOptions({ transition: d });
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
      const { latestValues: m } = c;
      if ((m.z || m.rotate || m.rotateX || m.rotateY || m.rotateZ || m.skewX || m.skewY) && (d = !0), !d)
        return;
      const v = {};
      m.z && gc("z", c, v, this.animationValues);
      for (let y = 0; y < vc.length; y++)
        gc(`rotate${vc[y]}`, c, v, this.animationValues), gc(`skew${vc[y]}`, c, v, this.animationValues);
      c.render();
      for (const y in v)
        c.setStaticValue(y, v[y]), this.animationValues && (this.animationValues[y] = v[y]);
      c.scheduleRender();
    }
    applyProjectionStyles(c, d) {
      if (!this.instance || this.isSVG)
        return;
      if (!this.isVisible) {
        c.visibility = "hidden";
        return;
      }
      const m = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = !1, c.visibility = "", c.opacity = "", c.pointerEvents = Lo(d?.pointerEvents) || "", c.transform = m ? m(this.latestValues, "") : "none";
        return;
      }
      const v = this.getLead();
      if (!this.projectionDelta || !this.layout || !v.target) {
        this.options.layoutId && (c.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, c.pointerEvents = Lo(d?.pointerEvents) || ""), this.hasProjected && !_i(this.latestValues) && (c.transform = m ? m({}, "") : "none", this.hasProjected = !1);
        return;
      }
      c.visibility = "";
      const y = v.animationValues || v.latestValues;
      this.applyTransformsToTarget();
      let w = $g(this.projectionDeltaWithTransform, this.treeScale, y);
      m && (w = m(y, w)), c.transform = w;
      const { x: k, y: T } = this.projectionDelta;
      c.transformOrigin = `${k.origin * 100}% ${T.origin * 100}% 0`, v.animationValues ? c.opacity = v === this ? y.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit : c.opacity = v === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0;
      for (const z in Ka) {
        if (y[z] === void 0)
          continue;
        const { correct: P, applyTo: D, isCSSVariable: q } = Ka[z], H = w === "none" ? y[z] : P(y[z], v);
        if (D) {
          const U = D.length;
          for (let _ = 0; _ < U; _++)
            c[D[_]] = H;
        } else
          q ? this.options.visualElement.renderState.vars[z] = H : c[z] = H;
      }
      this.options.layoutId && (c.pointerEvents = v === this ? Lo(d?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((c) => c.currentAnimation?.stop()), this.root.nodes.forEach(ap), this.root.sharedNodes.clear();
    }
  };
}
function ry(t) {
  t.updateLayout();
}
function ny(t) {
  const e = t.resumeFrom?.snapshot || t.snapshot;
  if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
    const { layoutBox: n, measuredBox: s } = t.layout, { animationType: o } = t.options, l = e.source !== t.layout.source;
    if (o === "size")
      sn((y) => {
        const w = l ? e.measuredBox[y] : e.layoutBox[y], k = Zt(w);
        w.min = n[y].min, w.max = w.min + k;
      });
    else if (o === "x" || o === "y") {
      const y = o === "x" ? "y" : "x";
      c1(l ? e.measuredBox[y] : e.layoutBox[y], n[y]);
    } else X2(o, e.layoutBox, n) && sn((y) => {
      const w = l ? e.measuredBox[y] : e.layoutBox[y], k = Zt(n[y]);
      w.max = w.min + k, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[y].max = t.relativeTarget[y].min + k);
    });
    const c = Ps();
    Va(c, n, e.layoutBox);
    const d = Ps();
    l ? Va(d, t.applyTransform(s, !0), e.measuredBox) : Va(d, n, e.layoutBox);
    const m = !U2(c);
    let v = !1;
    if (!t.resumeFrom) {
      const y = t.getClosestProjectingParent();
      if (y && !y.resumeFrom) {
        const { snapshot: w, layout: k } = y;
        if (w && k) {
          const T = t.options.layoutAnchor || void 0, z = Ct();
          Go(z, e.layoutBox, w.layoutBox, T);
          const P = Ct();
          Go(P, n, k.layoutBox, T), W2(z, P) || (v = !0), y.options.layoutRoot && (t.relativeTarget = P, t.relativeTargetOrigin = z, t.relativeParent = y);
        }
      }
    }
    t.notifyListeners("didUpdate", {
      layout: n,
      snapshot: e,
      delta: d,
      layoutDelta: c,
      hasLayoutChanged: m,
      hasRelativeLayoutChanged: v
    });
  } else if (t.isLead()) {
    const { onExitComplete: n } = t.options;
    n && n();
  }
  t.options.transition = void 0;
}
function iy(t) {
  t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
}
function sy(t) {
  t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function ay(t) {
  t.clearSnapshot();
}
function ap(t) {
  t.clearMeasurements();
}
function oy(t) {
  t.isLayoutDirty = !0, t.updateLayout();
}
function op(t) {
  t.isLayoutDirty = !1;
}
function ly(t) {
  t.isAnimationBlocked && t.layout && !t.isLayoutDirty && (t.snapshot = t.layout, t.isLayoutDirty = !0);
}
function uy(t) {
  t.relativeTarget && t.relativeParent?.isLayoutDirty && (t.currentAnimation ? t.isLayoutDirty = !0 : (t.targetDelta = void 0, t.removeRelativeTarget()));
}
function cy(t) {
  const { visualElement: e } = t.options;
  e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform();
}
function lp(t) {
  t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0;
}
function dy(t) {
  t.resolveTargetDelta();
}
function hy(t) {
  t.calcProjection();
}
function fy(t) {
  t.resetSkewAndRotation();
}
function my(t) {
  t.removeLeadSnapshot();
}
function up(t, e, n) {
  t.translate = Xe(e.translate, 0, n), t.scale = Xe(e.scale, 1, n), t.origin = e.origin, t.originPoint = e.originPoint;
}
function cp(t, e, n, s) {
  t.min = Xe(e.min, n.min, s), t.max = Xe(e.max, n.max, s);
}
function py(t, e, n, s) {
  cp(t.x, e.x, n.x, s), cp(t.y, e.y, n.y, s);
}
function vy(t) {
  return t.animationValues && t.animationValues.opacityExit !== void 0;
}
const gy = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, dp = (t) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t), hp = dp("applewebkit/") && !dp("chrome/") ? Math.round : Qr;
function fp(t) {
  t.min = hp(t.min), t.max = hp(t.max);
}
function yy(t) {
  fp(t.x), fp(t.y);
}
function X2(t, e, n) {
  return t === "position" || t === "preserve-aspect" && !Ig(tp(e), tp(n), 0.2);
}
function xy(t) {
  return t !== t.root && t.scroll?.wasRoot;
}
const wy = K2({
  attachResizeListener: (t, e) => Xa(t, "resize", e),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
    y: document.documentElement.scrollTop || document.body?.scrollTop || 0
  }),
  checkIsScrollRoot: () => !0
}), yc = {
  current: void 0
}, Q2 = K2({
  measureScroll: (t) => ({
    x: t.scrollLeft,
    y: t.scrollTop
  }),
  defaultParent: () => {
    if (!yc.current) {
      const t = new wy({});
      t.mount(window), t.setOptions({ layoutScroll: !0 }), yc.current = t;
    }
    return yc.current;
  },
  resetTransform: (t, e) => {
    t.style.transform = e !== void 0 ? e : "none";
  },
  checkIsScrollRoot: (t) => window.getComputedStyle(t).position === "fixed"
}), dd = V.createContext({
  transformPagePoint: (t) => t,
  isStatic: !1,
  reducedMotion: "never"
});
function mp(t, e) {
  if (typeof t == "function")
    return t(e);
  t != null && (t.current = e);
}
function by(...t) {
  return (e) => {
    let n = !1;
    const s = t.map((o) => {
      const l = mp(o, e);
      return !n && typeof l == "function" && (n = !0), l;
    });
    if (n)
      return () => {
        for (let o = 0; o < s.length; o++) {
          const l = s[o];
          typeof l == "function" ? l() : mp(t[o], null);
        }
      };
  };
}
function Sy(...t) {
  return V.useCallback(by(...t), t);
}
class ky extends V.Component {
  getSnapshotBeforeUpdate(e) {
    const n = this.props.childRef.current;
    if (Eo(n) && e.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const s = n.offsetParent, o = Eo(s) && s.offsetWidth || 0, l = Eo(s) && s.offsetHeight || 0, c = getComputedStyle(n), d = this.props.sizeRef.current;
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
function Cy({ children: t, isPresent: e, anchorX: n, anchorY: s, root: o, pop: l }) {
  const c = V.useId(), d = V.useRef(null), m = V.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: v } = V.useContext(dd), y = l !== !1 ? t.props?.ref ?? t?.ref : void 0, w = Sy(d, y);
  return V.useInsertionEffect(() => {
    const { width: k, height: T, top: z, left: P, right: D, bottom: q, direction: H } = m.current;
    if (e || l === !1 || !d.current || !k || !T)
      return;
    const U = H === "rtl", _ = n === "left" ? U ? `right: ${D}` : `left: ${P}` : U ? `left: ${P}` : `right: ${D}`, Z = s === "bottom" ? `bottom: ${q}` : `top: ${z}`;
    d.current.dataset.motionPopId = c;
    const ee = document.createElement("style");
    v && (ee.nonce = v);
    const L = o ?? document.head;
    return L.appendChild(ee), ee.sheet && ee.sheet.insertRule(`
          [data-motion-pop-id="${c}"] {
            position: absolute !important;
            width: ${k}px !important;
            height: ${T}px !important;
            ${_}px !important;
            ${Z}px !important;
          }
        `), () => {
      d.current?.removeAttribute("data-motion-pop-id"), L.contains(ee) && L.removeChild(ee);
    };
  }, [e]), x.jsx(ky, { isPresent: e, childRef: d, sizeRef: m, pop: l, children: l === !1 ? t : V.cloneElement(t, { ref: w }) });
}
const Ty = ({ children: t, initial: e, isPresent: n, onExitComplete: s, custom: o, presenceAffectsLayout: l, mode: c, anchorX: d, anchorY: m, root: v }) => {
  const y = O1(My), w = V.useId(), k = V.useRef(n), T = V.useRef(s);
  $a(() => {
    k.current = n, T.current = s;
  });
  let z = !0, P = V.useMemo(() => (z = !1, {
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
      y.delete(D), !k.current && !y.size && T.current?.();
    })
  }), [n, y, s]);
  return l && z && (P = { ...P }), V.useMemo(() => {
    y.forEach((D, q) => y.set(q, !1));
  }, [n]), V.useEffect(() => {
    !n && !y.size && s && s();
  }, [n]), t = x.jsx(Cy, { pop: c === "popLayout", isPresent: n, anchorX: d, anchorY: m, root: v, children: t }), x.jsx(Zo.Provider, { value: P, children: t });
};
function My() {
  return /* @__PURE__ */ new Map();
}
function Z2(t = !0) {
  const e = V.useContext(Zo);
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
const La = (t) => t.key || "";
function pp(t) {
  const e = [];
  return V.Children.forEach(t, (n) => {
    V.isValidElement(n) && e.push(n);
  }), e;
}
const ci = ({ children: t, custom: e, initial: n = !0, onExitComplete: s, presenceAffectsLayout: o = !0, mode: l = "sync", propagate: c = !1, anchorX: d = "left", anchorY: m = "top", root: v }) => {
  const [y, w] = Z2(c), k = V.useMemo(() => pp(t), [t]), T = c && !y ? [] : k.map(La), z = V.useRef(!0), P = O1(() => /* @__PURE__ */ new Map()), D = V.useRef(/* @__PURE__ */ new Set()), [q, H] = V.useState(k), [U, _] = V.useState(k);
  $a(() => {
    c && !y && !U.length && w?.();
  }, [y, c, U.length, w]), $a(() => {
    z.current = !1;
    for (let L = 0; L < U.length; L++) {
      const O = La(U[L]);
      T.includes(O) ? (P.delete(O), D.current.delete(O)) : P.get(O) !== !0 && P.set(O, !1);
    }
  }, [U, T.length, T.join("-")]);
  const Z = [];
  if (k !== q) {
    let L = [...k], O = 0;
    for (const se of U) {
      const le = T.indexOf(La(se));
      le === -1 ? (L.splice(O++, 0, se), Z.push(se)) : O = le + Z.length + 1;
    }
    return Z.every((se) => P.get(La(se))) ? L = k : l === "wait" && (L = Z), _(pp(L)), H(k), null;
  }
  const { forceRender: ee } = V.useContext(B1);
  return x.jsx(x.Fragment, { children: U.map((L) => {
    const O = La(L), se = c && !y ? !1 : k === U || T.includes(O), le = () => {
      if (D.current.has(O))
        return;
      if (P.has(O))
        D.current.add(O), P.set(O, !0);
      else
        return;
      let De = !0;
      P.forEach((Me) => {
        Me || (De = !1);
      }), De && (ee?.(), H([]), c && w?.(), s && s());
    };
    return x.jsx(Ty, { isPresent: se, initial: !z.current || n ? void 0 : !1, custom: e, presenceAffectsLayout: o, mode: l, root: v, onExitComplete: se ? void 0 : le, anchorX: d, anchorY: m, children: L }, O);
  }) });
}, J2 = V.createContext({ strict: !1 }), vp = {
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
let gp = !1;
function Ay() {
  if (gp)
    return;
  const t = {};
  for (const e in vp)
    t[e] = {
      isEnabled: (n) => vp[e].some((s) => !!n[s])
    };
  L2(t), gp = !0;
}
function e5() {
  return Ay(), kg();
}
function zy(t) {
  const e = e5();
  for (const n in t)
    e[n] = {
      ...e[n],
      ...t[n]
    };
  L2(e);
}
const nl = /* @__PURE__ */ V.createContext({});
function Ey(t, e) {
  if (rl(t)) {
    const { initial: n, animate: s } = t;
    return {
      initial: n === !1 || Ya(n) ? n : void 0,
      animate: Ya(s) ? s : void 0
    };
  }
  return t.inherit !== !1 ? e : {};
}
function Dy(t) {
  const { initial: e, animate: n } = Ey(t, V.useContext(nl));
  return V.useMemo(() => ({ initial: e, animate: n }), [yp(e), yp(n)]);
}
function yp(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const hd = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function t5(t, e, n) {
  for (const s in e)
    !Ft(e[s]) && !O2(s, n) && (t[s] = e[s]);
}
function Py({ transformTemplate: t }, e) {
  return V.useMemo(() => {
    const n = hd();
    return ad(n, e, t), Object.assign({}, n.vars, n.style);
  }, [e]);
}
function Ny(t, e) {
  const n = t.style || {}, s = {};
  return t5(s, n, t), Object.assign(s, Py(t, e)), s;
}
function jy(t, e) {
  const n = {}, s = Ny(t, e);
  return t.drag && t.dragListener !== !1 && (n.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`), t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (n.tabIndex = 0), n.style = s, n;
}
const r5 = () => ({
  ...hd(),
  attrs: {}
});
function Ry(t, e, n, s) {
  const o = V.useMemo(() => {
    const l = r5();
    return C2(l, e, V2(s), t.transformTemplate, t.style), {
      ...l.attrs,
      style: { ...l.style }
    };
  }, [e]);
  if (t.style) {
    const l = {};
    t5(l, t.style, t), o.style = { ...l, ...o.style };
  }
  return o;
}
const Ly = /* @__PURE__ */ new Set([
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
function Yo(t) {
  return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || Ly.has(t);
}
function Iy(t, e) {
  return t.startsWith("on") ? !Yo(t) : e?.(t) ?? !Yo(t);
}
function By(t, e, n, s) {
  const o = {};
  for (const l in t)
    l === "values" && typeof t.values == "object" || Ft(t[l]) || (Iy(l, s) || n === !0 && Yo(l) || !e && !Yo(l) || // If trying to use native HTML drag events, forward drag listeners
    t.draggable && l.startsWith("onDrag")) && (o[l] = t[l]);
  return o;
}
const Oy = [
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
function fd(t) {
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
      !!(Oy.indexOf(t) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(t))
    )
  );
}
function Fy(t, e, n, { latestValues: s }, o, l = !1, c, d) {
  const v = (c ?? fd(t) ? Ry : jy)(e, s, o, t), y = By(e, typeof t == "string", l, d), w = t !== V.Fragment ? { ...y, ...v, ref: n } : {}, { children: k } = e, T = V.useMemo(() => Ft(k) ? k.get() : k, [k]);
  return V.createElement(t, {
    ...w,
    children: T
  });
}
function Vy({ scrapeMotionValuesFromProps: t, createRenderState: e }, n, s, o) {
  return {
    latestValues: qy(n, s, o, t),
    renderState: e()
  };
}
function qy(t, e, n, s) {
  const o = {}, l = s(t, {});
  for (const k in l)
    o[k] = Lo(l[k]);
  let { initial: c, animate: d } = t;
  const m = rl(t), v = j2(t);
  e && v && !m && t.inherit !== !1 && (c === void 0 && (c = e.initial), d === void 0 && (d = e.animate));
  let y = n ? n.initial === !1 : !1;
  y = y || c === !1;
  const w = y ? d : c;
  if (w && typeof w != "boolean" && !tl(w)) {
    const k = Array.isArray(w) ? w : [w];
    for (let T = 0; T < k.length; T++) {
      const z = v2(t, k[T]);
      if (z) {
        const { transitionEnd: P, transition: D, ...q } = z;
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
const n5 = (t) => (e, n) => {
  const s = V.useContext(nl), o = V.useContext(Zo), l = () => Vy(t, e, s, o);
  return n ? l() : O1(l);
}, Hy = /* @__PURE__ */ n5({
  scrapeMotionValuesFromProps: cd,
  createRenderState: hd
}), $y = /* @__PURE__ */ n5({
  scrapeMotionValuesFromProps: q2,
  createRenderState: r5
}), _y = Symbol.for("motionComponentSymbol");
function Uy(t, e, n) {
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
const i5 = V.createContext({});
function As(t) {
  return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current");
}
function Wy(t, e, n, s, o, l) {
  const { visualElement: c } = V.useContext(nl), d = V.useContext(J2), m = V.useContext(Zo), v = V.useContext(dd), y = v.reducedMotion, w = v.skipAnimations, k = V.useRef(null), T = V.useRef(!1);
  s = s || d.renderer, !k.current && s && (k.current = s(t, {
    visualState: e,
    parent: c,
    props: n,
    presenceContext: m,
    blockInitialAnimation: m ? m.initial === !1 : !1,
    reducedMotionConfig: y,
    skipAnimations: w,
    isSVG: l
  }), T.current && k.current && (k.current.manuallyAnimateOnMount = !0));
  const z = k.current, P = V.useContext(i5);
  z && !z.projection && o && (z.type === "html" || z.type === "svg") && Gy(k.current, n, o, P);
  const D = V.useRef(!1);
  V.useInsertionEffect(() => {
    z && D.current && z.update(n, m);
  });
  const q = n[x2], H = V.useRef(!!q && typeof window < "u" && !window.MotionHandoffIsComplete?.(q) && window.MotionHasOptimisedAnimation?.(q));
  return $a(() => {
    !T.current || !z || (z.animationState?.animateChanges(), z.enteringChildren = void 0);
  }, []), $a(() => {
    T.current = !0, z && (D.current = !0, window.MotionIsMounted = !0, z.updateFeatures(), z.scheduleRenderMicrotask(), H.current && z.animationState && z.animationState.animateChanges());
  }), V.useEffect(() => {
    z && (!H.current && z.animationState && z.animationState.animateChanges(), H.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(q);
    }), H.current = !1), z.enteringChildren = void 0);
  }), z;
}
function Gy(t, e, n, s) {
  const { layoutId: o, layout: l, drag: c, dragConstraints: d, layoutScroll: m, layoutRoot: v, layoutAnchor: y, layoutCrossfade: w } = e;
  t.projection = new n(t.latestValues, e["data-framer-portal-id"] ? void 0 : s5(t.parent)), t.projection.setOptions({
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
    layoutScroll: m,
    layoutRoot: v,
    layoutAnchor: y
  });
}
function s5(t) {
  if (t)
    return t.options.allowProjection !== !1 ? t.projection : s5(t.parent);
}
function xc(t, { forwardMotionProps: e = !1, type: n } = {}, s, o) {
  s && zy(s);
  const l = n ? n === "svg" : fd(t), c = l ? $y : Hy;
  function d(v, y) {
    let w;
    const k = {
      ...V.useContext(dd),
      ...v,
      layoutId: Yy(v)
    }, { isStatic: T, isValidProp: z } = k, P = Dy(v), D = c(v, T);
    if (!T && typeof window < "u") {
      Ky();
      const q = Xy(k);
      w = q.MeasureLayout, P.visualElement = Wy(t, D, k, o, q.ProjectionNode, l);
    }
    return x.jsxs(nl.Provider, { value: P, children: [w && P.visualElement ? x.jsx(w, { visualElement: P.visualElement, ...k }) : null, Fy(t, v, Uy(D, P.visualElement, y), D, T, e, l, z)] });
  }
  d.displayName = `motion.${typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`}`;
  const m = V.forwardRef(d);
  return m[_y] = t, m;
}
function Yy({ layoutId: t }) {
  const e = V.useContext(B1).id;
  return e && t !== void 0 ? e + "-" + t : t;
}
function Ky(t, e) {
  V.useContext(J2).strict;
}
function Xy(t) {
  const e = e5(), { drag: n, layout: s } = e;
  if (!n && !s)
    return {};
  const o = { ...n, ...s };
  return {
    MeasureLayout: n?.isEnabled(t) || s?.isEnabled(t) ? o.MeasureLayout : void 0,
    ProjectionNode: o.ProjectionNode
  };
}
function Qy(t, e) {
  if (typeof Proxy > "u")
    return xc;
  const n = /* @__PURE__ */ new Map(), s = (l, c) => xc(l, c, t, e), o = (l, c) => s(l, c);
  return new Proxy(o, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (l, c) => c === "create" ? s : (n.has(c) || n.set(c, xc(c, void 0, t, e)), n.get(c))
  });
}
const Zy = (t, e) => e.isSVG ?? fd(t) ? new zg(e) : new Mg(e, {
  allowProjection: t !== V.Fragment
});
class Jy extends yi {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(e) {
    super(e), e.animationState || (e.animationState = Dg(e));
  }
  updateAnimationControlsSubscription() {
    const { animate: e } = this.node.getProps();
    tl(e) && (this.unmountControls = e.subscribe(this.node));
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
let e9 = 0;
class t9 extends yi {
  constructor() {
    super(...arguments), this.id = e9++;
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
        const { initial: m } = this.node.getProps();
        if (m && !Array.isArray(m)) {
          const { transition: v, transitionEnd: y, ...w } = Xi(this.node, m) || {};
          for (const k in w)
            this.node.getValue(k)?.jump(w[k]);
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
const r9 = {
  animation: {
    Feature: Jy
  },
  exit: {
    Feature: t9
  }
};
function il(t) {
  return {
    point: {
      x: t.pageX,
      y: t.pageY
    }
  };
}
const n9 = (t) => (e) => ld(e) && t(e, il(e));
function qa(t, e, n, s) {
  return Xa(t, e, n9(n), s);
}
const a5 = ({ current: t }) => t ? t.ownerDocument.defaultView : null, xp = (t, e) => Math.abs(t - e);
function i9(t, e) {
  const n = xp(t.x, e.x), s = xp(t.y, e.y);
  return Math.sqrt(n ** 2 + s ** 2);
}
const wp = /* @__PURE__ */ new Set(["auto", "scroll"]);
class o5 {
  constructor(e, n, { transformPagePoint: s, contextWindow: o = window, dragSnapToOrigin: l = !1, distanceThreshold: c = 3, element: d } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (z) => {
      this.handleScroll(z.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.hasPendingMove = !1, this.lastRawMoveEventInfo && (this.lastMoveEventInfo = vo(this.lastRawMoveEventInfo, this.transformPagePoint));
      const z = wc(this.lastMoveEventInfo, this.history), P = this.startEvent !== null, D = i9(z.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!P && !D)
        return;
      const { point: q } = z;
      this.history.push({ ...q, timestamp: Ot.now() });
      const { onStart: H, onMove: U } = this.handlers;
      P || (H && H(this.lastMoveEvent, z), this.startEvent = this.lastMoveEvent), U && U(this.lastMoveEvent, z);
    }, this.handlePointerMove = (z, P) => {
      this.lastMoveEvent = z, this.lastRawMoveEventInfo = P, this.lastMoveEventInfo = vo(P, this.transformPagePoint), this.hasPendingMove = !0, et.update(this.updatePoint, !0);
    }, this.handlePointerUp = (z, P) => {
      this.hasPendingMove && this.updatePoint(), this.end();
      const { onEnd: D, onSessionEnd: q, resumeAnimation: H } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && H && H(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const U = wc(z.type === "pointercancel" ? this.lastMoveEventInfo : vo(P, this.transformPagePoint), this.history);
      this.startEvent && D && D(z, U), q && q(z, U);
    }, !ld(e))
      return;
    this.dragSnapToOrigin = l, this.handlers = n, this.transformPagePoint = s, this.distanceThreshold = c, this.contextWindow = o || window;
    const m = il(e), v = vo(m, this.transformPagePoint), { point: y } = v, { timestamp: w } = Tt;
    this.history = [{ ...y, timestamp: w }];
    const { onSessionStart: k } = n;
    k && k(e, wc(v, this.history));
    const T = { passive: !0, capture: !0 };
    this.removeListeners = r0(qa(this.contextWindow, "pointermove", this.handlePointerMove, T), qa(this.contextWindow, "pointerup", this.handlePointerUp, T), qa(this.contextWindow, "pointercancel", this.handlePointerUp, T)), d && this.startScrollTracking(d);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(e) {
    let n = e.parentElement;
    for (; n; ) {
      const s = getComputedStyle(n);
      (wp.has(s.overflowX) || wp.has(s.overflowY)) && this.scrollPositions.set(n, {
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
    l.x === 0 && l.y === 0 || (s ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += l.x, this.lastMoveEventInfo.point.y += l.y) : this.history.length > 0 && (this.history[0].x -= l.x, this.history[0].y -= l.y), this.scrollPositions.set(e, o), et.update(this.updatePoint, !0));
  }
  updateHandlers(e) {
    this.handlers = e;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), fi(this.updatePoint);
  }
}
function vo(t, e) {
  return e ? { point: e(t.point) } : t;
}
function bp(t, e) {
  return { x: t.x - e.x, y: t.y - e.y };
}
function wc({ point: t }, e) {
  return {
    point: t,
    delta: bp(t, l5(e)),
    offset: bp(t, s9(e)),
    velocity: a9(e, 0.1)
  };
}
function s9(t) {
  return t[0];
}
function l5(t) {
  return t[t.length - 1];
}
function a9(t, e) {
  if (t.length < 2)
    return { x: 0, y: 0 };
  let n = t.length - 1, s = null;
  const o = l5(t);
  for (; n >= 0 && (s = t[n], !(o.timestamp - s.timestamp > /* @__PURE__ */ Br(e))); )
    n--;
  if (!s)
    return { x: 0, y: 0 };
  s === t[0] && t.length > 2 && o.timestamp - s.timestamp > /* @__PURE__ */ Br(e) * 2 && (s = t[1]);
  const l = /* @__PURE__ */ Lr(o.timestamp - s.timestamp);
  if (l === 0)
    return { x: 0, y: 0 };
  const c = {
    x: (o.x - s.x) / l,
    y: (o.y - s.y) / l
  };
  return c.x === 1 / 0 && (c.x = 0), c.y === 1 / 0 && (c.y = 0), c;
}
function o9(t, { min: e, max: n }, s) {
  return e !== void 0 && t < e ? t = s ? Xe(e, t, s.min) : Math.max(t, e) : n !== void 0 && t > n && (t = s ? Xe(n, t, s.max) : Math.min(t, n)), t;
}
function Sp(t, e, n) {
  return {
    min: e !== void 0 ? t.min + e : void 0,
    max: n !== void 0 ? t.max + n - (t.max - t.min) : void 0
  };
}
function l9(t, { top: e, left: n, bottom: s, right: o }) {
  return {
    x: Sp(t.x, n, o),
    y: Sp(t.y, e, s)
  };
}
function kp(t, e) {
  let n = e.min - t.min, s = e.max - t.max;
  return e.max - e.min < t.max - t.min && ([n, s] = [s, n]), { min: n, max: s };
}
function u9(t, e) {
  return {
    x: kp(t.x, e.x),
    y: kp(t.y, e.y)
  };
}
function c9(t, e) {
  let n = 0.5;
  const s = Zt(t), o = Zt(e);
  return o > s ? n = /* @__PURE__ */ _a(e.min, e.max - s, t.min) : s > o && (n = /* @__PURE__ */ _a(t.min, t.max - o, e.min)), jn(0, 1, n);
}
function d9(t, e) {
  const n = {};
  return e.min !== void 0 && (n.min = e.min - t.min), e.max !== void 0 && (n.max = e.max - t.min), n;
}
const d1 = 0.35;
function h9(t = d1) {
  return t === !1 ? t = 0 : t === !0 && (t = d1), {
    x: Cp(t, "left", "right"),
    y: Cp(t, "top", "bottom")
  };
}
function Cp(t, e, n) {
  return {
    min: Tp(t, e),
    max: Tp(t, n)
  };
}
function Tp(t, e) {
  return typeof t == "number" ? t : t[e] || 0;
}
const f9 = /* @__PURE__ */ new WeakMap();
class m9 {
  constructor(e) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Ct(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e;
  }
  start(e, { snapToCursor: n = !1, distanceThreshold: s } = {}) {
    const { presenceContext: o } = this.visualElement;
    if (o && o.isPresent === !1)
      return;
    const l = (w) => {
      n && this.snapToCursor(w), this.stopAnimation();
    }, c = (w, k) => {
      const { drag: T, dragPropagation: z, onDragStart: P } = this.getProps();
      if (T && !z && (this.openDragLock && this.openDragLock(), this.openDragLock = tg(T), !this.openDragLock))
        return;
      this.latestPointerEvent = w, this.latestPanInfo = k, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), sn((q) => {
        let H = this.getAxisMotionValue(q).get() || 0;
        if (un.test(H)) {
          const { projection: U } = this.visualElement;
          if (U && U.layout) {
            const _ = U.layout.layoutBox[q];
            _ && (H = Zt(_) * (parseFloat(H) / 100));
          }
        }
        this.originPoint[q] = H;
      }), P && et.update(() => P(w, k), !1, !0), i1(this.visualElement, "transform");
      const { animationState: D } = this.visualElement;
      D && D.setActive("whileDrag", !0);
    }, d = (w, k) => {
      this.latestPointerEvent = w, this.latestPanInfo = k;
      const { dragPropagation: T, dragDirectionLock: z, onDirectionLock: P, onDrag: D } = this.getProps();
      if (!T && !this.openDragLock)
        return;
      const { offset: q } = k;
      if (z && this.currentDirection === null) {
        this.currentDirection = v9(q), this.currentDirection !== null && P && P(this.currentDirection);
        return;
      }
      this.updateAxis("x", k.point, q), this.updateAxis("y", k.point, q), this.visualElement.render(), D && et.update(() => D(w, k), !1, !0);
    }, m = (w, k) => {
      this.latestPointerEvent = w, this.latestPanInfo = k, this.stop(w, k), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, v = () => {
      const { dragSnapToOrigin: w } = this.getProps();
      (w || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: y } = this.getProps();
    this.panSession = new o5(e, {
      onSessionStart: l,
      onStart: c,
      onMove: d,
      onSessionEnd: m,
      resumeAnimation: v
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: y,
      distanceThreshold: s,
      contextWindow: a5(this.visualElement),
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
    d && et.postRender(() => d(s, o));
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
    if (!s || !go(e, o, this.currentDirection))
      return;
    const l = this.getAxisMotionValue(e);
    let c = this.originPoint[e] + s[e];
    this.constraints && this.constraints[e] && (c = o9(c, this.constraints[e], this.elastic[e])), l.set(c);
  }
  resolveConstraints() {
    const { dragConstraints: e, dragElastic: n } = this.getProps(), s = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, o = this.constraints;
    e && As(e) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : e && s ? this.constraints = l9(s.layoutBox, e) : this.constraints = !1, this.elastic = h9(n), o !== this.constraints && !As(e) && s && this.constraints && !this.hasMutatedConstraints && sn((l) => {
      this.constraints !== !1 && this.getAxisMotionValue(l) && (this.constraints[l] = d9(s.layoutBox[l], this.constraints[l]));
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
    const l = eg(s, o.root, this.visualElement.getTransformPagePoint());
    let c = u9(o.layout.layoutBox, l);
    if (n) {
      const d = n(Q8(c));
      this.hasMutatedConstraints = !!d, d && (c = T2(d));
    }
    return c;
  }
  startAnimation(e) {
    const { drag: n, dragMomentum: s, dragElastic: o, dragTransition: l, dragSnapToOrigin: c, onDragTransitionEnd: d } = this.getProps(), m = this.constraints || {}, v = sn((y) => {
      if (!go(y, n, this.currentDirection))
        return;
      let w = m && m[y] || {};
      (c === !0 || c === y) && (w = { min: 0, max: 0 });
      const k = o ? 200 : 1e6, T = o ? 40 : 1e7, z = {
        type: "inertia",
        velocity: s ? e[y] : 0,
        bounceStiffness: k,
        bounceDamping: T,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...l,
        ...w
      };
      return this.startAxisValueAnimation(y, z);
    });
    return Promise.all(v).then(d);
  }
  startAxisValueAnimation(e, n) {
    const s = this.getAxisMotionValue(e);
    return i1(this.visualElement, e), s.start(rd(e, s, 0, n, this.visualElement, !1));
  }
  stopAnimation() {
    sn((e) => this.getAxisMotionValue(e).stop());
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
    sn((d) => {
      if (!go(d, s, this.currentDirection))
        return;
      const m = this.getAxisMotionValue(d), { min: v, max: y } = c[d];
      m.set((m.get() || 0) + l[d] - Xe(v, y, 0.5));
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
    sn((d) => {
      const m = this.getAxisMotionValue(d).get();
      l[d] = c9({ min: m, max: m }, o[d]);
    });
    const { transformTemplate: c } = this.visualElement.getProps();
    this.visualElement.current.style.transform = c ? c({}, "") : "none", s.root && s.root.updateScroll(), s.updateLayout(), this.constraints = !1, this.resolveConstraints(), sn((d) => {
      const m = this.getAxisMotionValue(d);
      if (!go(d, e, null) || !m.get())
        return;
      const { min: v, max: y } = this.constraints[d];
      m.set(Xe(v, y, l[d]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    f9.set(this.visualElement, this);
    const e = this.visualElement.current, n = qa(e, "pointerdown", (v) => {
      const { drag: y, dragListener: w = !0 } = this.getProps(), k = v.target, T = k !== e && og(k);
      y && w && !T && this.start(v);
    });
    let s;
    const o = () => {
      const { dragConstraints: v } = this.getProps();
      As(v) && v.current && (this.constraints = this.resolveRefConstraints(), s || (s = p9(e, v.current, () => this.scalePositionWithinConstraints())));
    }, { projection: l } = this.visualElement, c = l.addEventListener("measure", o);
    l && !l.layout && (l.root && l.root.updateScroll(), l.updateLayout()), et.read(o);
    const d = Xa(window, "resize", () => this.scalePositionWithinConstraints()), m = l.addEventListener("didUpdate", (({ delta: v, hasLayoutChanged: y }) => {
      this.isDragging && y && (sn((w) => {
        const k = this.getAxisMotionValue(w);
        k && (this.originPoint[w] += v[w].translate, k.set(k.get() + v[w].translate));
      }), this.visualElement.render());
    }));
    return () => {
      d(), n(), c(), m && m(), s && s();
    };
  }
  getProps() {
    const e = this.visualElement.getProps(), { drag: n = !1, dragDirectionLock: s = !1, dragPropagation: o = !1, dragConstraints: l = !1, dragElastic: c = d1, dragMomentum: d = !0 } = e;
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
function Mp(t) {
  let e = !0;
  return () => {
    if (e) {
      e = !1;
      return;
    }
    t();
  };
}
function p9(t, e, n) {
  const s = Om(t, Mp(n)), o = Om(e, Mp(n));
  return () => {
    s(), o();
  };
}
function go(t, e, n) {
  return (e === !0 || e === t) && (n === null || n === t);
}
function v9(t, e = 10) {
  let n = null;
  return Math.abs(t.y) > e ? n = "y" : Math.abs(t.x) > e && (n = "x"), n;
}
class g9 extends yi {
  constructor(e) {
    super(e), this.removeGroupControls = Qr, this.removeListeners = Qr, this.controls = new m9(e);
  }
  mount() {
    const { dragControls: e } = this.node.getProps();
    e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Qr;
  }
  update() {
    const { dragControls: e } = this.node.getProps(), { dragControls: n } = this.node.prevProps || {};
    e !== n && (this.removeGroupControls(), e && (this.removeGroupControls = e.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
  }
}
const bc = (t) => (e, n) => {
  t && et.update(() => t(e, n), !1, !0);
};
class y9 extends yi {
  constructor() {
    super(...arguments), this.removePointerDownListener = Qr;
  }
  onPointerDown(e) {
    this.session = new o5(e, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: a5(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: e, onPanStart: n, onPan: s, onPanEnd: o } = this.node.getProps();
    return {
      onSessionStart: bc(e),
      onStart: bc(n),
      onMove: bc(s),
      onEnd: (l, c) => {
        delete this.session, o && et.postRender(() => o(l, c));
      }
    };
  }
  mount() {
    this.removePointerDownListener = qa(this.node.current, "pointerdown", (e) => this.onPointerDown(e));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let Sc = !1;
class x9 extends V.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: s, layoutId: o } = this.props, { projection: l } = e;
    l && (n.group && n.group.add(l), s && s.register && o && s.register(l), Sc && l.root.didUpdate(), l.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), l.setOptions({
      ...l.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Io.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(e) {
    const { layoutDependency: n, visualElement: s, drag: o, isPresent: l } = this.props, { projection: c } = s;
    return c && (c.isPresent = l, e.layoutDependency !== n && c.setOptions({
      ...c.options,
      layoutDependency: n
    }), Sc = !0, o || e.layoutDependency !== n || n === void 0 || e.isPresent !== l ? c.willUpdate() : this.safeToRemove(), e.isPresent !== l && (l ? c.promote() : c.relegate() || et.postRender(() => {
      const d = c.getStack();
      (!d || !d.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: e, layoutAnchor: n } = this.props, { projection: s } = e;
    s && (s.options.layoutAnchor = n, s.root.didUpdate(), od.postRender(() => {
      !s.currentAnimation && s.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: s } = this.props, { projection: o } = e;
    Sc = !0, o && (o.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(o), s && s.deregister && s.deregister(o));
  }
  safeToRemove() {
    const { safeToRemove: e } = this.props;
    e && e();
  }
  render() {
    return null;
  }
}
function u5(t) {
  const [e, n] = Z2(), s = V.useContext(B1);
  return x.jsx(x9, { ...t, layoutGroup: s, switchLayoutGroup: V.useContext(i5), isPresent: e, safeToRemove: n });
}
const w9 = {
  pan: {
    Feature: y9
  },
  drag: {
    Feature: g9,
    ProjectionNode: Q2,
    MeasureLayout: u5
  }
};
function Ap(t, e, n) {
  const { props: s } = t;
  t.animationState && s.whileHover && t.animationState.setActive("whileHover", n === "Start");
  const o = "onHover" + n, l = s[o];
  l && et.postRender(() => l(e, il(e)));
}
class b9 extends yi {
  mount() {
    const { current: e } = this.node;
    e && (this.unmount = ng(e, (n, s) => (Ap(this.node, s, "Start"), (o) => Ap(this.node, o, "End"))));
  }
  unmount() {
  }
}
class S9 extends yi {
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
    this.unmount = r0(Xa(this.node.current, "focus", () => this.onFocus()), Xa(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function zp(t, e, n) {
  const { props: s } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled)
    return;
  t.animationState && s.whileTap && t.animationState.setActive("whileTap", n === "Start");
  const o = "onTap" + (n === "End" ? "" : n), l = s[o];
  l && et.postRender(() => l(e, il(e)));
}
class k9 extends yi {
  mount() {
    const { current: e } = this.node;
    if (!e)
      return;
    const { globalTapTarget: n, propagate: s } = this.node.props;
    this.unmount = ug(e, (o, l) => (zp(this.node, l, "Start"), (c, { success: d }) => zp(this.node, c, d ? "End" : "Cancel")), {
      useGlobalTarget: n,
      stopPropagation: s?.tap === !1
    });
  }
  unmount() {
  }
}
const h1 = /* @__PURE__ */ new WeakMap(), kc = /* @__PURE__ */ new WeakMap(), C9 = (t) => {
  const e = h1.get(t.target);
  e && e(t);
}, T9 = (t) => {
  t.forEach(C9);
};
function M9({ root: t, ...e }) {
  const n = t || document;
  kc.has(n) || kc.set(n, {});
  const s = kc.get(n), o = JSON.stringify(e);
  return s[o] || (s[o] = new IntersectionObserver(T9, { root: t, ...e })), s[o];
}
function A9(t, e, n) {
  const s = M9(e);
  return h1.set(t, n), s.observe(t), () => {
    h1.delete(t), s.unobserve(t);
  };
}
const z9 = {
  some: 0,
  all: 1
};
class E9 extends yi {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.stopObserver?.();
    const { viewport: e = {} } = this.node.getProps(), { root: n, margin: s, amount: o = "some", once: l } = e, c = {
      root: n ? n.current : void 0,
      rootMargin: s,
      threshold: typeof o == "number" ? o : z9[o]
    }, d = (m) => {
      const { isIntersecting: v } = m;
      if (this.isInView === v || (this.isInView = v, l && !v && this.hasEnteredView))
        return;
      v && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", v);
      const { onViewportEnter: y, onViewportLeave: w } = this.node.getProps(), k = v ? y : w;
      k && k(m);
    };
    this.stopObserver = A9(this.node.current, c, d);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u")
      return;
    const { props: e, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(D9(e, n)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function D9({ viewport: t = {} }, { viewport: e = {} } = {}) {
  return (n) => t[n] !== e[n];
}
const P9 = {
  inView: {
    Feature: E9
  },
  tap: {
    Feature: k9
  },
  focus: {
    Feature: S9
  },
  hover: {
    Feature: b9
  }
}, N9 = {
  layout: {
    ProjectionNode: Q2,
    MeasureLayout: u5
  }
}, j9 = {
  ...r9,
  ...P9,
  ...w9,
  ...N9
}, R9 = /* @__PURE__ */ Qy(j9, Zy), yr = R9;
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L9 = (t) => t?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
function I9(t, e, n = []) {
  if (e == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: L9(t),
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
const B9 = (t) => {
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
const O9 = (t) => {
  const e = B9(t);
  return e.charAt(0).toUpperCase() + e.slice(1);
};
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const f1 = (...t) => t.filter((e, n, s) => !!e && e.trim() !== "" && s.indexOf(e) === n).join(" ").trim();
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qi = {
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
function Cc(t) {
  return t != null;
}
function F9(t, e = {}) {
  const n = e.attributeNames ?? {}, s = (k) => n[k] ?? k, o = t.size ?? t.width ?? qi.width, l = t.size ?? t.height ?? qi.height, c = t.aliases?.filter((k) => typeof k == "string" && k.trim() !== "").map((k) => `lucide-${k}`) ?? [], d = [...t.name ? [`lucide-${t.name}`] : [], ...c], m = e.className?.split(" ").filter(Boolean) ?? [], v = e.includeDefaultClasses === !1 ? f1(...m) : f1("lucide", ...d, ...m), y = e.absoluteStrokeWidth ? Number(e.strokeWidth ?? qi["stroke-width"]) * Number(t.size ?? t.width ?? qi.width) / Number(e.size ?? e.width ?? qi.width) : e.strokeWidth ?? qi["stroke-width"];
  return [
    "svg",
    {
      ...Object.entries(qi).reduce((k, [T, z]) => (k[s(T)] = z, k), {}),
      ..."color" in e && e.color && {
        [s("stroke")]: e.color
      },
      ..."size" in e && Cc(e.size) && {
        [s("width")]: e.size,
        [s("height")]: e.size
      },
      ..."width" in e && Cc(e.width) && {
        [s("width")]: e.width
      },
      ..."height" in e && Cc(e.height) && {
        [s("height")]: e.height
      },
      [s("stroke-width")]: y,
      ...v && {
        [s("class")]: v
      },
      [s("viewBox")]: `0 0 ${o} ${l}`,
      ...e.hasA11yProp === !1 ? {
        [s("aria-hidden")]: "true"
      } : {},
      ..."attributes" in e && e.attributes
    },
    t.node.map((k) => {
      const [T, z, P] = k, D = e.nonScalingStroke ? { [s("vector-effect")]: "non-scaling-stroke", ...z } : z;
      return P ? [T, D, P] : [T, D];
    })
  ];
}
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
function V9(t, e = {}) {
  return F9(t, {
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
const q9 = (t) => {
  for (const e in t)
    if (e.startsWith("aria-") || e === "role" || e === "title")
      return !0;
  return !1;
}, H9 = V.createContext({}), $9 = () => V.useContext(H9), _9 = V.forwardRef(
  ({
    color: t,
    size: e,
    width: n,
    height: s,
    strokeWidth: o,
    absoluteStrokeWidth: l,
    nonScalingStroke: c,
    className: d = "",
    children: m,
    iconNode: v = [],
    icon: y = {
      node: v,
      aliases: [],
      size: 24
    },
    ...w
  }, k) => {
    const {
      size: T = 24,
      strokeWidth: z = 2,
      absoluteStrokeWidth: P = !1,
      nonScalingStroke: D = !1,
      color: q = "currentColor",
      className: H = ""
    } = $9() ?? {}, U = !!m || q9(w), [_, Z, ee = []] = V9(y, {
      color: t ?? q,
      width: n ?? e ?? T,
      height: s ?? e ?? T,
      strokeWidth: o ?? z,
      absoluteStrokeWidth: l ?? P,
      nonScalingStroke: c ?? D,
      className: f1(H, d),
      hasA11yProp: U,
      attributes: w
    });
    return V.createElement(
      _,
      {
        ref: k,
        ...Z
      },
      [
        ...ee.map(([L, O]) => V.createElement(L, O)),
        ...Array.isArray(m) ? m : [m]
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
function Be(t, e = [], n = []) {
  const s = typeof t == "string" ? I9(t, e, n) : t, o = V.forwardRef(
    ({ className: l, ...c }, d) => V.createElement(_9, {
      ref: d,
      icon: s,
      className: l,
      ...c
    })
  );
  return s.name && (o.displayName = O9(s.name)), o;
}
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c5 = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
c5.node;
const sl = Be(c5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const d5 = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
d5.node;
const U9 = Be(d5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const h5 = {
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
h5.node;
const Ep = Be(h5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const f5 = {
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
f5.node;
const Dp = Be(f5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m5 = {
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
m5.node;
const W9 = Be(m5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p5 = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
p5.node;
const Pp = Be(p5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const v5 = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
v5.node;
const G9 = Be(v5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const g5 = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
g5.node;
const Np = Be(g5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const y5 = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
y5.node;
const Y9 = Be(y5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const x5 = {
  name: "circle-user-round",
  size: 24,
  node: [
    ["path", { d: "M17.925 20.056a6 6 0 0 0-11.851.001", key: "z69sun" }],
    ["circle", { cx: "12", cy: "11", r: "4", key: "1gt34v" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ],
  aliases: ["user-circle-2"]
};
x5.node;
const Tc = Be(x5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w5 = {
  name: "circle-x",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "m9 9 6 6", key: "z0biqf" }]
  ],
  aliases: ["x-circle"]
};
w5.node;
const K9 = Be(w5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b5 = {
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
b5.node;
const X9 = Be(b5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const S5 = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
S5.node;
const Q9 = Be(S5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const k5 = {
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
k5.node;
const zs = Be(k5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const C5 = {
  name: "image",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
    ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
  ]
};
C5.node;
const Z9 = Be(C5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const T5 = {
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
T5.node;
const al = Be(T5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const M5 = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
M5.node;
const J9 = Be(M5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const A5 = {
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
A5.node;
const ex = Be(A5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z5 = {
  name: "mic",
  size: 24,
  node: [
    ["path", { d: "M12 19v3", key: "npa21l" }],
    ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
    ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }]
  ]
};
z5.node;
const tx = Be(z5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const E5 = {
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
E5.node;
const jp = Be(E5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const D5 = {
  name: "panel-left",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }]
  ],
  aliases: ["sidebar"]
};
D5.node;
const rx = Be(D5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const P5 = {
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
P5.node;
const Mc = Be(P5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const N5 = {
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
N5.node;
const nx = Be(N5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j5 = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
j5.node;
const ix = Be(j5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const R5 = {
  name: "refresh-cw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]
};
R5.node;
const md = Be(R5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L5 = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
L5.node;
const sx = Be(L5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const I5 = {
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
I5.node;
const ax = Be(I5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const B5 = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
B5.node;
const Rp = Be(B5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const O5 = {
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
O5.node;
const yo = Be(O5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const F5 = {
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
F5.node;
const Lp = Be(F5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const V5 = {
  name: "target",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]
};
V5.node;
const ox = Be(V5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const q5 = {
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
q5.node;
const m1 = Be(q5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const H5 = {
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
H5.node;
const $5 = Be(H5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _5 = {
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
_5.node;
const lx = Be(_5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const U5 = {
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
U5.node;
const ux = Be(U5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const W5 = {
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
W5.node;
const cx = Be(W5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const G5 = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
G5.node;
const Ns = Be(G5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Y5 = {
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
Y5.node;
const Ip = Be(Y5);
function cr(...t) {
  return t.filter(Boolean).join(" ");
}
class re extends Error {
  // The underlying error message without any context added.
  constructor(e, n) {
    var s = "KaTeX parse error: " + e, o, l, c = n && n.loc;
    if (c && c.start <= c.end) {
      var d = c.lexer.input;
      o = c.start, l = c.end, o === d.length ? s += " at end of input: " : s += " at position " + (o + 1) + ": ";
      var m = d.slice(o, l).replace(/[^]/g, "$&̲"), v;
      o > 15 ? v = "…" + d.slice(o - 15, o) : v = d.slice(0, o);
      var y;
      l + 15 < d.length ? y = d.slice(l, l + 15) + "…" : y = d.slice(l), s += v + m + y;
    }
    super(s), this.name = "ParseError", this.position = void 0, this.length = void 0, this.rawMessage = void 0, Object.setPrototypeOf(this, re.prototype), this.position = o, o != null && l != null && (this.length = l - o), this.rawMessage = e;
  }
}
var dx = /([A-Z])/g, hx = (t) => t.replace(dx, "-$1").toLowerCase(), fx = {
  "&": "&amp;",
  ">": "&gt;",
  "<": "&lt;",
  '"': "&quot;",
  "'": "&#x27;"
}, mx = /[&><"']/g, Ut = (t) => String(t).replace(mx, (e) => fx[e]), Bo = (t) => t.type === "ordgroup" || t.type === "color" ? t.body.length === 1 ? Bo(t.body[0]) : t : t.type === "font" ? Bo(t.body) : t, px = /* @__PURE__ */ new Set(["mathord", "textord", "atom"]), Rn = (t) => px.has(Bo(t).type), vx = (t) => {
  var e = /^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(t);
  return e ? e[2] !== ":" || !/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(e[1]) ? null : e[1].toLowerCase() : "_relative";
}, p1 = {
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
function gx(t) {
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
function yx(t) {
  if (Object.prototype.hasOwnProperty.call(t, "default") && t.default !== void 0)
    return t.default;
  var e = Array.isArray(t.type) ? t.type[0] : t.type;
  return gx(e);
}
function xx(t, e, n, s) {
  var o = Object.prototype.hasOwnProperty.call(n, e) ? n[e] : void 0, l = Object.prototype.hasOwnProperty.call(s, "processor") ? s.processor : void 0;
  t[e] = o !== void 0 ? l ? l(o) : o : yx(s);
}
class pd {
  constructor(e) {
    e === void 0 && (e = {}), this.displayMode = void 0, this.output = void 0, this.leqno = void 0, this.fleqn = void 0, this.throwOnError = void 0, this.errorColor = void 0, this.macros = void 0, this.minRuleThickness = void 0, this.colorIsTextColor = void 0, this.strict = void 0, this.trust = void 0, this.maxSize = void 0, this.maxExpand = void 0, this.globalGroup = void 0, e = e || {};
    for (var n of Object.keys(p1)) {
      var s = p1[n];
      s && xx(this, n, e, s);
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
      var n = vx(e.url);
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
    return on[wx[this.id]];
  }
  /**
   * Get the style of a subscript given a base in the current style.
   */
  sub() {
    return on[bx[this.id]];
  }
  /**
   * Get the style of a fraction numerator given the fraction in the current
   * style.
   */
  fracNum() {
    return on[Sx[this.id]];
  }
  /**
   * Get the style of a fraction denominator given the fraction in the current
   * style.
   */
  fracDen() {
    return on[kx[this.id]];
  }
  /**
   * Get the cramped version of a style (in particular, cramping a cramped style
   * doesn't change the style).
   */
  cramp() {
    return on[Cx[this.id]];
  }
  /**
   * Get a text or display version of this style.
   */
  text() {
    return on[Tx[this.id]];
  }
  /**
   * Return true if this style is tightly spaced (scriptstyle/scriptscriptstyle)
   */
  isTight() {
    return this.size >= 2;
  }
}
var vd = 0, Ko = 1, Rs = 2, Dn = 3, Qa = 4, Ir = 5, Is = 6, Jt = 7, on = [new li(vd, 0, !1), new li(Ko, 0, !0), new li(Rs, 1, !1), new li(Dn, 1, !0), new li(Qa, 2, !1), new li(Ir, 2, !0), new li(Is, 3, !1), new li(Jt, 3, !0)], wx = [Qa, Ir, Qa, Ir, Is, Jt, Is, Jt], bx = [Ir, Ir, Ir, Ir, Jt, Jt, Jt, Jt], Sx = [Rs, Dn, Qa, Ir, Is, Jt, Is, Jt], kx = [Dn, Dn, Ir, Ir, Jt, Jt, Jt, Jt], Cx = [Ko, Ko, Dn, Dn, Ir, Ir, Jt, Jt], Tx = [vd, Ko, Rs, Dn, Rs, Dn, Rs, Dn], Ee = {
  DISPLAY: on[vd],
  TEXT: on[Rs],
  SCRIPT: on[Qa],
  SCRIPTSCRIPT: on[Is]
}, v1 = [{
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
function Mx(t) {
  for (var e = 0; e < v1.length; e++)
    for (var n = v1[e], s = 0; s < n.blocks.length; s++) {
      var o = n.blocks[s];
      if (t >= o[0] && t <= o[1])
        return n.name;
    }
  return null;
}
var Oo = [];
v1.forEach((t) => t.blocks.forEach((e) => Oo.push(...e)));
function K5(t) {
  for (var e = 0; e < Oo.length; e += 2)
    if (t >= Oo[e] && t <= Oo[e + 1])
      return !0;
  return !1;
}
var Mt = (t) => t + " " + t, Ts = 80, Ax = function(e, n) {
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
}, zx = function(e, n) {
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
}, Ex = function(e, n) {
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
}, Dx = function(e, n) {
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
}, Px = function(e, n) {
  return "M473," + (2713 + e + n) + `
c339.3,-1799.3,509.3,-2700,510,-2702 l` + e / 5.298 + " -" + e + `
c3.3,-7.3,9.3,-11,18,-11 H400000v` + (40 + e) + `H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM` + (1001 + e) + " " + n + "h400000v" + (40 + e) + "H1017.7z";
}, Nx = function(e) {
  var n = e / 2;
  return "M400000 " + e + " H0 L" + n + " 0 l65 45 L145 " + (e - 80) + " H400000z";
}, jx = function(e, n, s) {
  var o = s - 54 - n - e;
  return "M702 " + (e + n) + "H400000" + (40 + e) + `
H742v` + o + `l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 ` + n + "H400000v" + (40 + e) + "H742z";
}, Rx = function(e, n, s) {
  n = 1e3 * n;
  var o = "";
  switch (e) {
    case "sqrtMain":
      o = Ax(n, Ts);
      break;
    case "sqrtSize1":
      o = zx(n, Ts);
      break;
    case "sqrtSize2":
      o = Ex(n, Ts);
      break;
    case "sqrtSize3":
      o = Dx(n, Ts);
      break;
    case "sqrtSize4":
      o = Px(n, Ts);
      break;
    case "sqrtTall":
      o = jx(n, Ts, s);
  }
  return o;
}, Lx = function(e, n) {
  switch (e) {
    case "⎜":
      return Mt("M291 0 H417 V" + n + " H291z");
    case "∣":
      return Mt("M145 0 H188 V" + n + " H145z");
    case "∥":
      return Mt("M145 0 H188 V" + n + " H145z") + Mt("M367 0 H410 V" + n + " H367z");
    case "⎟":
      return Mt("M457 0 H583 V" + n + " H457z");
    case "⎢":
      return Mt("M319 0 H403 V" + n + " H319z");
    case "⎥":
      return Mt("M263 0 H347 V" + n + " H263z");
    case "⎪":
      return Mt("M384 0 H504 V" + n + " H384z");
    case "⏐":
      return Mt("M312 0 H355 V" + n + " H312z");
    case "‖":
      return Mt("M257 0 H300 V" + n + " H257z") + Mt("M478 0 H521 V" + n + " H478z");
    default:
      return "";
  }
}, Bp = {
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
  leftlinesegment: Mt("M40 281 V428 H0 V94 H40 V241 H400000 v40z"),
  leftbracketunder: Mt("M0 0 h120 V290 H399995 v120 H0z"),
  leftbracketover: Mt("M0 440 h120 V150 H399995 v-120 H0z"),
  leftmapsto: Mt("M40 281 V448H0V74H40V241H400000v40z"),
  // tofrom is from glyph U+21C4 in font KaTeX AMS Regular
  leftToFrom: `M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,
  longequal: Mt("M0 50 h400000 v40H0z m0 194h40000v40H0z"),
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
  rightlinesegment: Mt("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"),
  rightbracketunder: Mt("M399995 0 h-120 V290 H0 v120 H400000z"),
  rightbracketover: Mt("M399995 440 h-120 V150 H0 v-120 H399995z"),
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
}, Ix = function(e, n) {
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
function Bx(t) {
  return "toText" in t;
}
class qs {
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
      if (Bx(e))
        return e.toText();
      throw new Error("Expected MathDomNode with toText, got " + e.constructor.name);
    }).join("");
  }
}
var g1 = {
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
}, Ox = {
  ex: !0,
  em: !0,
  mu: !0
}, X5 = function(e) {
  return typeof e != "string" && (e = e.unit), e in g1 || e in Ox || e === "ex";
}, ht = function(e, n) {
  var s;
  if (e.unit in g1)
    s = g1[e.unit] / n.fontMetrics().ptPerEm / n.sizeMultiplier;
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
}, mi = function(e) {
  return e.filter((n) => n).join(" ");
}, gd = function(e) {
  var n = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o !== void 0 && (n += hx(s) + ":" + o + ";");
  }
  return n;
}, Q5 = function(e, n, s) {
  if (this.classes = e || [], this.attributes = {}, this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = s || {}, n) {
    n.style.isTight() && this.classes.push("mtight");
    var o = n.getColor();
    o && (this.style.color = o);
  }
}, Z5 = function(e) {
  var n = document.createElement(e);
  n.className = mi(this.classes), Object.assign(n.style, this.style);
  for (var s of Object.keys(this.attributes))
    n.setAttribute(s, this.attributes[s]);
  for (var o = 0; o < this.children.length; o++)
    n.appendChild(this.children[o].toNode());
  return n;
}, Fx = /[\s"'>/=\x00-\x1f]/, J5 = function(e) {
  var n = "<" + e;
  this.classes.length && (n += ' class="' + Ut(mi(this.classes)) + '"');
  var s = gd(this.style);
  s && (n += ' style="' + Ut(s) + '"');
  for (var o of Object.keys(this.attributes)) {
    if (Fx.test(o))
      throw new re("Invalid attribute name '" + o + "'");
    n += " " + o + '="' + Ut(this.attributes[o]) + '"';
  }
  n += ">";
  for (var l = 0; l < this.children.length; l++)
    n += this.children[l].toMarkup();
  return n += "</" + e + ">", n;
};
class Hs {
  constructor(e, n, s, o) {
    this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.width = void 0, this.maxFontSize = void 0, this.style = void 0, this.italic = void 0, Q5.call(this, e, s, o), this.children = n || [];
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
    return Z5.call(this, "span");
  }
  toMarkup() {
    return J5.call(this, "span");
  }
}
class ol {
  constructor(e, n, s, o) {
    this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, Q5.call(this, n, o), this.children = s || [], this.setAttribute("href", e);
  }
  setAttribute(e, n) {
    this.attributes[e] = n;
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    return Z5.call(this, "a");
  }
  toMarkup() {
    return J5.call(this, "a");
  }
}
class Vx {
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
    var e = '<img src="' + Ut(this.src) + '"' + (' alt="' + Ut(this.alt) + '"'), n = gd(this.style);
    return n && (e += ' style="' + Ut(n) + '"'), e += "'/>", e;
  }
}
var qx = {
  î: "ı̂",
  ï: "ı̈",
  í: "ı́",
  // 'ī': '\u0131\u0304', // enable when we add Extended Latin
  ì: "ı̀"
};
class br {
  constructor(e, n, s, o, l, c, d, m) {
    this.text = void 0, this.height = void 0, this.depth = void 0, this.italic = void 0, this.skew = void 0, this.width = void 0, this.maxFontSize = void 0, this.classes = void 0, this.style = void 0, this.text = e, this.height = n || 0, this.depth = s || 0, this.italic = o || 0, this.skew = l || 0, this.width = c || 0, this.classes = d || [], this.style = m || {}, this.maxFontSize = 0;
    var v = Mx(this.text.charCodeAt(0));
    v && this.classes.push(v + "_fallback"), /[îïíì]/.test(this.text) && (this.text = qx[this.text]);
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
    return this.italic > 0 && (n = document.createElement("span"), n.style.marginRight = ae(this.italic)), this.classes.length > 0 && (n = n || document.createElement("span"), n.className = mi(this.classes)), Object.keys(this.style).length > 0 && (n = n || document.createElement("span"), Object.assign(n.style, this.style)), n ? (n.appendChild(e), n) : e;
  }
  /**
   * Creates markup for a symbol node.
   */
  toMarkup() {
    var e = !1, n = "<span";
    this.classes.length && (e = !0, n += ' class="', n += Ut(mi(this.classes)), n += '"');
    var s = "";
    this.italic > 0 && (s += "margin-right:" + ae(this.italic) + ";"), s += gd(this.style), s && (e = !0, n += ' style="' + Ut(s) + '"');
    var o = Ut(this.text);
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
      e += " " + n + '="' + Ut(this.attributes[n]) + '"';
    e += ">";
    for (var s = 0; s < this.children.length; s++)
      e += this.children[s].toMarkup();
    return e += "</svg>", e;
  }
}
class pi {
  constructor(e, n) {
    this.pathName = void 0, this.alternate = void 0, this.pathName = e, this.alternate = n;
  }
  toNode() {
    var e = "http://www.w3.org/2000/svg", n = document.createElementNS(e, "path");
    return this.alternate ? n.setAttribute("d", this.alternate) : n.setAttribute("d", Bp[this.pathName]), n;
  }
  toMarkup() {
    return this.alternate ? '<path d="' + Ut(this.alternate) + '"/>' : '<path d="' + Ut(Bp[this.pathName]) + '"/>';
  }
}
class y1 {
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
      e += " " + n + '="' + Ut(this.attributes[n]) + '"';
    return e += "/>", e;
  }
}
function Hx(t) {
  if (t instanceof br)
    return t;
  throw new Error("Expected symbolNode but got " + String(t) + ".");
}
function $x(t) {
  if (t instanceof Hs)
    return t;
  throw new Error("Expected span<HtmlDomNode> but got " + String(t) + ".");
}
var _x = (t) => t instanceof Hs || t instanceof ol || t instanceof qs, ln = {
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
}, Ac = {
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
}, Op = {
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
function Ux(t, e) {
  ln[t] = e;
}
function yd(t, e, n) {
  if (!ln[e])
    throw new Error("Font metrics not found for font: " + e + ".");
  var s = t.charCodeAt(0), o = ln[e][s];
  if (!o && t[0] in Op && (s = Op[t[0]].charCodeAt(0), o = ln[e][s]), !o && n === "text" && K5(s) && (o = ln[e][77]), o)
    return {
      depth: o[0],
      height: o[1],
      italic: o[2],
      skew: o[3],
      width: o[4]
    };
}
var zc = {};
function Wx(t) {
  var e;
  if (t >= 5 ? e = 0 : t >= 3 ? e = 1 : e = 2, !zc[e]) {
    var n = zc[e] = {
      cssEmPerMu: Ac.quad[e] / 18
    };
    for (var s of Object.keys(Ac))
      n[s] = Ac[s][e];
  }
  return zc[e];
}
var ot = {
  math: {},
  text: {}
};
function f(t, e, n, s, o, l) {
  ot[t][o] = {
    font: e,
    group: n,
    replace: s
  }, l && s && (ot[t][s] = ot[t][o]);
}
var g = "math", Y = "text", b = "main", A = "ams", lt = "accent-token", de = "bin", er = "close", $s = "inner", Se = "mathord", bt = "op-token", Sr = "open", s0 = "punct", E = "rel", Ln = "spacing", j = "textord";
f(g, b, E, "≡", "\\equiv", !0);
f(g, b, E, "≺", "\\prec", !0);
f(g, b, E, "≻", "\\succ", !0);
f(g, b, E, "∼", "\\sim", !0);
f(g, b, E, "⊥", "\\perp");
f(g, b, E, "⪯", "\\preceq", !0);
f(g, b, E, "⪰", "\\succeq", !0);
f(g, b, E, "≃", "\\simeq", !0);
f(g, b, E, "∣", "\\mid", !0);
f(g, b, E, "≪", "\\ll", !0);
f(g, b, E, "≫", "\\gg", !0);
f(g, b, E, "≍", "\\asymp", !0);
f(g, b, E, "∥", "\\parallel");
f(g, b, E, "⋈", "\\bowtie", !0);
f(g, b, E, "⌣", "\\smile", !0);
f(g, b, E, "⊑", "\\sqsubseteq", !0);
f(g, b, E, "⊒", "\\sqsupseteq", !0);
f(g, b, E, "≐", "\\doteq", !0);
f(g, b, E, "⌢", "\\frown", !0);
f(g, b, E, "∋", "\\ni", !0);
f(g, b, E, "∝", "\\propto", !0);
f(g, b, E, "⊢", "\\vdash", !0);
f(g, b, E, "⊣", "\\dashv", !0);
f(g, b, E, "∋", "\\owns");
f(g, b, s0, ".", "\\ldotp");
f(g, b, s0, "⋅", "\\cdotp");
f(g, b, s0, "⋅", "·");
f(Y, b, j, "⋅", "·");
f(g, b, j, "#", "\\#");
f(Y, b, j, "#", "\\#");
f(g, b, j, "&", "\\&");
f(Y, b, j, "&", "\\&");
f(g, b, j, "ℵ", "\\aleph", !0);
f(g, b, j, "∀", "\\forall", !0);
f(g, b, j, "ℏ", "\\hbar", !0);
f(g, b, j, "∃", "\\exists", !0);
f(g, b, j, "∇", "\\nabla", !0);
f(g, b, j, "♭", "\\flat", !0);
f(g, b, j, "ℓ", "\\ell", !0);
f(g, b, j, "♮", "\\natural", !0);
f(g, b, j, "♣", "\\clubsuit", !0);
f(g, b, j, "℘", "\\wp", !0);
f(g, b, j, "♯", "\\sharp", !0);
f(g, b, j, "♢", "\\diamondsuit", !0);
f(g, b, j, "ℜ", "\\Re", !0);
f(g, b, j, "♡", "\\heartsuit", !0);
f(g, b, j, "ℑ", "\\Im", !0);
f(g, b, j, "♠", "\\spadesuit", !0);
f(g, b, j, "§", "\\S", !0);
f(Y, b, j, "§", "\\S");
f(g, b, j, "¶", "\\P", !0);
f(Y, b, j, "¶", "\\P");
f(g, b, j, "†", "\\dag");
f(Y, b, j, "†", "\\dag");
f(Y, b, j, "†", "\\textdagger");
f(g, b, j, "‡", "\\ddag");
f(Y, b, j, "‡", "\\ddag");
f(Y, b, j, "‡", "\\textdaggerdbl");
f(g, b, er, "⎱", "\\rmoustache", !0);
f(g, b, Sr, "⎰", "\\lmoustache", !0);
f(g, b, er, "⟯", "\\rgroup", !0);
f(g, b, Sr, "⟮", "\\lgroup", !0);
f(g, b, de, "∓", "\\mp", !0);
f(g, b, de, "⊖", "\\ominus", !0);
f(g, b, de, "⊎", "\\uplus", !0);
f(g, b, de, "⊓", "\\sqcap", !0);
f(g, b, de, "∗", "\\ast");
f(g, b, de, "⊔", "\\sqcup", !0);
f(g, b, de, "◯", "\\bigcirc", !0);
f(g, b, de, "∙", "\\bullet", !0);
f(g, b, de, "‡", "\\ddagger");
f(g, b, de, "≀", "\\wr", !0);
f(g, b, de, "⨿", "\\amalg");
f(g, b, de, "&", "\\And");
f(g, b, E, "⟵", "\\longleftarrow", !0);
f(g, b, E, "⇐", "\\Leftarrow", !0);
f(g, b, E, "⟸", "\\Longleftarrow", !0);
f(g, b, E, "⟶", "\\longrightarrow", !0);
f(g, b, E, "⇒", "\\Rightarrow", !0);
f(g, b, E, "⟹", "\\Longrightarrow", !0);
f(g, b, E, "↔", "\\leftrightarrow", !0);
f(g, b, E, "⟷", "\\longleftrightarrow", !0);
f(g, b, E, "⇔", "\\Leftrightarrow", !0);
f(g, b, E, "⟺", "\\Longleftrightarrow", !0);
f(g, b, E, "↦", "\\mapsto", !0);
f(g, b, E, "⟼", "\\longmapsto", !0);
f(g, b, E, "↗", "\\nearrow", !0);
f(g, b, E, "↩", "\\hookleftarrow", !0);
f(g, b, E, "↪", "\\hookrightarrow", !0);
f(g, b, E, "↘", "\\searrow", !0);
f(g, b, E, "↼", "\\leftharpoonup", !0);
f(g, b, E, "⇀", "\\rightharpoonup", !0);
f(g, b, E, "↙", "\\swarrow", !0);
f(g, b, E, "↽", "\\leftharpoondown", !0);
f(g, b, E, "⇁", "\\rightharpoondown", !0);
f(g, b, E, "↖", "\\nwarrow", !0);
f(g, b, E, "⇌", "\\rightleftharpoons", !0);
f(g, A, E, "≮", "\\nless", !0);
f(g, A, E, "", "\\@nleqslant");
f(g, A, E, "", "\\@nleqq");
f(g, A, E, "⪇", "\\lneq", !0);
f(g, A, E, "≨", "\\lneqq", !0);
f(g, A, E, "", "\\@lvertneqq");
f(g, A, E, "⋦", "\\lnsim", !0);
f(g, A, E, "⪉", "\\lnapprox", !0);
f(g, A, E, "⊀", "\\nprec", !0);
f(g, A, E, "⋠", "\\npreceq", !0);
f(g, A, E, "⋨", "\\precnsim", !0);
f(g, A, E, "⪹", "\\precnapprox", !0);
f(g, A, E, "≁", "\\nsim", !0);
f(g, A, E, "", "\\@nshortmid");
f(g, A, E, "∤", "\\nmid", !0);
f(g, A, E, "⊬", "\\nvdash", !0);
f(g, A, E, "⊭", "\\nvDash", !0);
f(g, A, E, "⋪", "\\ntriangleleft");
f(g, A, E, "⋬", "\\ntrianglelefteq", !0);
f(g, A, E, "⊊", "\\subsetneq", !0);
f(g, A, E, "", "\\@varsubsetneq");
f(g, A, E, "⫋", "\\subsetneqq", !0);
f(g, A, E, "", "\\@varsubsetneqq");
f(g, A, E, "≯", "\\ngtr", !0);
f(g, A, E, "", "\\@ngeqslant");
f(g, A, E, "", "\\@ngeqq");
f(g, A, E, "⪈", "\\gneq", !0);
f(g, A, E, "≩", "\\gneqq", !0);
f(g, A, E, "", "\\@gvertneqq");
f(g, A, E, "⋧", "\\gnsim", !0);
f(g, A, E, "⪊", "\\gnapprox", !0);
f(g, A, E, "⊁", "\\nsucc", !0);
f(g, A, E, "⋡", "\\nsucceq", !0);
f(g, A, E, "⋩", "\\succnsim", !0);
f(g, A, E, "⪺", "\\succnapprox", !0);
f(g, A, E, "≆", "\\ncong", !0);
f(g, A, E, "", "\\@nshortparallel");
f(g, A, E, "∦", "\\nparallel", !0);
f(g, A, E, "⊯", "\\nVDash", !0);
f(g, A, E, "⋫", "\\ntriangleright");
f(g, A, E, "⋭", "\\ntrianglerighteq", !0);
f(g, A, E, "", "\\@nsupseteqq");
f(g, A, E, "⊋", "\\supsetneq", !0);
f(g, A, E, "", "\\@varsupsetneq");
f(g, A, E, "⫌", "\\supsetneqq", !0);
f(g, A, E, "", "\\@varsupsetneqq");
f(g, A, E, "⊮", "\\nVdash", !0);
f(g, A, E, "⪵", "\\precneqq", !0);
f(g, A, E, "⪶", "\\succneqq", !0);
f(g, A, E, "", "\\@nsubseteqq");
f(g, A, de, "⊴", "\\unlhd");
f(g, A, de, "⊵", "\\unrhd");
f(g, A, E, "↚", "\\nleftarrow", !0);
f(g, A, E, "↛", "\\nrightarrow", !0);
f(g, A, E, "⇍", "\\nLeftarrow", !0);
f(g, A, E, "⇏", "\\nRightarrow", !0);
f(g, A, E, "↮", "\\nleftrightarrow", !0);
f(g, A, E, "⇎", "\\nLeftrightarrow", !0);
f(g, A, E, "△", "\\vartriangle");
f(g, A, j, "ℏ", "\\hslash");
f(g, A, j, "▽", "\\triangledown");
f(g, A, j, "◊", "\\lozenge");
f(g, A, j, "Ⓢ", "\\circledS");
f(g, A, j, "®", "\\circledR");
f(Y, A, j, "®", "\\circledR");
f(g, A, j, "∡", "\\measuredangle", !0);
f(g, A, j, "∄", "\\nexists");
f(g, A, j, "℧", "\\mho");
f(g, A, j, "Ⅎ", "\\Finv", !0);
f(g, A, j, "⅁", "\\Game", !0);
f(g, A, j, "‵", "\\backprime");
f(g, A, j, "▲", "\\blacktriangle");
f(g, A, j, "▼", "\\blacktriangledown");
f(g, A, j, "■", "\\blacksquare");
f(g, A, j, "⧫", "\\blacklozenge");
f(g, A, j, "★", "\\bigstar");
f(g, A, j, "∢", "\\sphericalangle", !0);
f(g, A, j, "∁", "\\complement", !0);
f(g, A, j, "ð", "\\eth", !0);
f(Y, b, j, "ð", "ð");
f(g, A, j, "╱", "\\diagup");
f(g, A, j, "╲", "\\diagdown");
f(g, A, j, "□", "\\square");
f(g, A, j, "□", "\\Box");
f(g, A, j, "◊", "\\Diamond");
f(g, A, j, "¥", "\\yen", !0);
f(Y, A, j, "¥", "\\yen", !0);
f(g, A, j, "✓", "\\checkmark", !0);
f(Y, A, j, "✓", "\\checkmark");
f(g, A, j, "ℶ", "\\beth", !0);
f(g, A, j, "ℸ", "\\daleth", !0);
f(g, A, j, "ℷ", "\\gimel", !0);
f(g, A, j, "ϝ", "\\digamma", !0);
f(g, A, j, "ϰ", "\\varkappa");
f(g, A, Sr, "┌", "\\@ulcorner", !0);
f(g, A, er, "┐", "\\@urcorner", !0);
f(g, A, Sr, "└", "\\@llcorner", !0);
f(g, A, er, "┘", "\\@lrcorner", !0);
f(g, A, E, "≦", "\\leqq", !0);
f(g, A, E, "⩽", "\\leqslant", !0);
f(g, A, E, "⪕", "\\eqslantless", !0);
f(g, A, E, "≲", "\\lesssim", !0);
f(g, A, E, "⪅", "\\lessapprox", !0);
f(g, A, E, "≊", "\\approxeq", !0);
f(g, A, de, "⋖", "\\lessdot");
f(g, A, E, "⋘", "\\lll", !0);
f(g, A, E, "≶", "\\lessgtr", !0);
f(g, A, E, "⋚", "\\lesseqgtr", !0);
f(g, A, E, "⪋", "\\lesseqqgtr", !0);
f(g, A, E, "≑", "\\doteqdot");
f(g, A, E, "≓", "\\risingdotseq", !0);
f(g, A, E, "≒", "\\fallingdotseq", !0);
f(g, A, E, "∽", "\\backsim", !0);
f(g, A, E, "⋍", "\\backsimeq", !0);
f(g, A, E, "⫅", "\\subseteqq", !0);
f(g, A, E, "⋐", "\\Subset", !0);
f(g, A, E, "⊏", "\\sqsubset", !0);
f(g, A, E, "≼", "\\preccurlyeq", !0);
f(g, A, E, "⋞", "\\curlyeqprec", !0);
f(g, A, E, "≾", "\\precsim", !0);
f(g, A, E, "⪷", "\\precapprox", !0);
f(g, A, E, "⊲", "\\vartriangleleft");
f(g, A, E, "⊴", "\\trianglelefteq");
f(g, A, E, "⊨", "\\vDash", !0);
f(g, A, E, "⊪", "\\Vvdash", !0);
f(g, A, E, "⌣", "\\smallsmile");
f(g, A, E, "⌢", "\\smallfrown");
f(g, A, E, "≏", "\\bumpeq", !0);
f(g, A, E, "≎", "\\Bumpeq", !0);
f(g, A, E, "≧", "\\geqq", !0);
f(g, A, E, "⩾", "\\geqslant", !0);
f(g, A, E, "⪖", "\\eqslantgtr", !0);
f(g, A, E, "≳", "\\gtrsim", !0);
f(g, A, E, "⪆", "\\gtrapprox", !0);
f(g, A, de, "⋗", "\\gtrdot");
f(g, A, E, "⋙", "\\ggg", !0);
f(g, A, E, "≷", "\\gtrless", !0);
f(g, A, E, "⋛", "\\gtreqless", !0);
f(g, A, E, "⪌", "\\gtreqqless", !0);
f(g, A, E, "≖", "\\eqcirc", !0);
f(g, A, E, "≗", "\\circeq", !0);
f(g, A, E, "≜", "\\triangleq", !0);
f(g, A, E, "∼", "\\thicksim");
f(g, A, E, "≈", "\\thickapprox");
f(g, A, E, "⫆", "\\supseteqq", !0);
f(g, A, E, "⋑", "\\Supset", !0);
f(g, A, E, "⊐", "\\sqsupset", !0);
f(g, A, E, "≽", "\\succcurlyeq", !0);
f(g, A, E, "⋟", "\\curlyeqsucc", !0);
f(g, A, E, "≿", "\\succsim", !0);
f(g, A, E, "⪸", "\\succapprox", !0);
f(g, A, E, "⊳", "\\vartriangleright");
f(g, A, E, "⊵", "\\trianglerighteq");
f(g, A, E, "⊩", "\\Vdash", !0);
f(g, A, E, "∣", "\\shortmid");
f(g, A, E, "∥", "\\shortparallel");
f(g, A, E, "≬", "\\between", !0);
f(g, A, E, "⋔", "\\pitchfork", !0);
f(g, A, E, "∝", "\\varpropto");
f(g, A, E, "◀", "\\blacktriangleleft");
f(g, A, E, "∴", "\\therefore", !0);
f(g, A, E, "∍", "\\backepsilon");
f(g, A, E, "▶", "\\blacktriangleright");
f(g, A, E, "∵", "\\because", !0);
f(g, A, E, "⋘", "\\llless");
f(g, A, E, "⋙", "\\gggtr");
f(g, A, de, "⊲", "\\lhd");
f(g, A, de, "⊳", "\\rhd");
f(g, A, E, "≂", "\\eqsim", !0);
f(g, b, E, "⋈", "\\Join");
f(g, A, E, "≑", "\\Doteq", !0);
f(g, A, de, "∔", "\\dotplus", !0);
f(g, A, de, "∖", "\\smallsetminus");
f(g, A, de, "⋒", "\\Cap", !0);
f(g, A, de, "⋓", "\\Cup", !0);
f(g, A, de, "⩞", "\\doublebarwedge", !0);
f(g, A, de, "⊟", "\\boxminus", !0);
f(g, A, de, "⊞", "\\boxplus", !0);
f(g, A, de, "⋇", "\\divideontimes", !0);
f(g, A, de, "⋉", "\\ltimes", !0);
f(g, A, de, "⋊", "\\rtimes", !0);
f(g, A, de, "⋋", "\\leftthreetimes", !0);
f(g, A, de, "⋌", "\\rightthreetimes", !0);
f(g, A, de, "⋏", "\\curlywedge", !0);
f(g, A, de, "⋎", "\\curlyvee", !0);
f(g, A, de, "⊝", "\\circleddash", !0);
f(g, A, de, "⊛", "\\circledast", !0);
f(g, A, de, "⋅", "\\centerdot");
f(g, A, de, "⊺", "\\intercal", !0);
f(g, A, de, "⋒", "\\doublecap");
f(g, A, de, "⋓", "\\doublecup");
f(g, A, de, "⊠", "\\boxtimes", !0);
f(g, A, E, "⇢", "\\dashrightarrow", !0);
f(g, A, E, "⇠", "\\dashleftarrow", !0);
f(g, A, E, "⇇", "\\leftleftarrows", !0);
f(g, A, E, "⇆", "\\leftrightarrows", !0);
f(g, A, E, "⇚", "\\Lleftarrow", !0);
f(g, A, E, "↞", "\\twoheadleftarrow", !0);
f(g, A, E, "↢", "\\leftarrowtail", !0);
f(g, A, E, "↫", "\\looparrowleft", !0);
f(g, A, E, "⇋", "\\leftrightharpoons", !0);
f(g, A, E, "↶", "\\curvearrowleft", !0);
f(g, A, E, "↺", "\\circlearrowleft", !0);
f(g, A, E, "↰", "\\Lsh", !0);
f(g, A, E, "⇈", "\\upuparrows", !0);
f(g, A, E, "↿", "\\upharpoonleft", !0);
f(g, A, E, "⇃", "\\downharpoonleft", !0);
f(g, b, E, "⊶", "\\origof", !0);
f(g, b, E, "⊷", "\\imageof", !0);
f(g, A, E, "⊸", "\\multimap", !0);
f(g, A, E, "↭", "\\leftrightsquigarrow", !0);
f(g, A, E, "⇉", "\\rightrightarrows", !0);
f(g, A, E, "⇄", "\\rightleftarrows", !0);
f(g, A, E, "↠", "\\twoheadrightarrow", !0);
f(g, A, E, "↣", "\\rightarrowtail", !0);
f(g, A, E, "↬", "\\looparrowright", !0);
f(g, A, E, "↷", "\\curvearrowright", !0);
f(g, A, E, "↻", "\\circlearrowright", !0);
f(g, A, E, "↱", "\\Rsh", !0);
f(g, A, E, "⇊", "\\downdownarrows", !0);
f(g, A, E, "↾", "\\upharpoonright", !0);
f(g, A, E, "⇂", "\\downharpoonright", !0);
f(g, A, E, "⇝", "\\rightsquigarrow", !0);
f(g, A, E, "⇝", "\\leadsto");
f(g, A, E, "⇛", "\\Rrightarrow", !0);
f(g, A, E, "↾", "\\restriction");
f(g, b, j, "‘", "`");
f(g, b, j, "$", "\\$");
f(Y, b, j, "$", "\\$");
f(Y, b, j, "$", "\\textdollar");
f(g, b, j, "%", "\\%");
f(Y, b, j, "%", "\\%");
f(g, b, j, "_", "\\_");
f(Y, b, j, "_", "\\_");
f(Y, b, j, "_", "\\textunderscore");
f(g, b, j, "∠", "\\angle", !0);
f(g, b, j, "∞", "\\infty", !0);
f(g, b, j, "′", "\\prime");
f(g, b, j, "△", "\\triangle");
f(g, b, j, "Γ", "\\Gamma", !0);
f(g, b, j, "Δ", "\\Delta", !0);
f(g, b, j, "Θ", "\\Theta", !0);
f(g, b, j, "Λ", "\\Lambda", !0);
f(g, b, j, "Ξ", "\\Xi", !0);
f(g, b, j, "Π", "\\Pi", !0);
f(g, b, j, "Σ", "\\Sigma", !0);
f(g, b, j, "Υ", "\\Upsilon", !0);
f(g, b, j, "Φ", "\\Phi", !0);
f(g, b, j, "Ψ", "\\Psi", !0);
f(g, b, j, "Ω", "\\Omega", !0);
f(g, b, j, "A", "Α");
f(g, b, j, "B", "Β");
f(g, b, j, "E", "Ε");
f(g, b, j, "Z", "Ζ");
f(g, b, j, "H", "Η");
f(g, b, j, "I", "Ι");
f(g, b, j, "K", "Κ");
f(g, b, j, "M", "Μ");
f(g, b, j, "N", "Ν");
f(g, b, j, "O", "Ο");
f(g, b, j, "P", "Ρ");
f(g, b, j, "T", "Τ");
f(g, b, j, "X", "Χ");
f(g, b, j, "¬", "\\neg", !0);
f(g, b, j, "¬", "\\lnot");
f(g, b, j, "⊤", "\\top");
f(g, b, j, "⊥", "\\bot");
f(g, b, j, "∅", "\\emptyset");
f(g, A, j, "∅", "\\varnothing");
f(g, b, Se, "α", "\\alpha", !0);
f(g, b, Se, "β", "\\beta", !0);
f(g, b, Se, "γ", "\\gamma", !0);
f(g, b, Se, "δ", "\\delta", !0);
f(g, b, Se, "ϵ", "\\epsilon", !0);
f(g, b, Se, "ζ", "\\zeta", !0);
f(g, b, Se, "η", "\\eta", !0);
f(g, b, Se, "θ", "\\theta", !0);
f(g, b, Se, "ι", "\\iota", !0);
f(g, b, Se, "κ", "\\kappa", !0);
f(g, b, Se, "λ", "\\lambda", !0);
f(g, b, Se, "μ", "\\mu", !0);
f(g, b, Se, "ν", "\\nu", !0);
f(g, b, Se, "ξ", "\\xi", !0);
f(g, b, Se, "ο", "\\omicron", !0);
f(g, b, Se, "π", "\\pi", !0);
f(g, b, Se, "ρ", "\\rho", !0);
f(g, b, Se, "σ", "\\sigma", !0);
f(g, b, Se, "τ", "\\tau", !0);
f(g, b, Se, "υ", "\\upsilon", !0);
f(g, b, Se, "ϕ", "\\phi", !0);
f(g, b, Se, "χ", "\\chi", !0);
f(g, b, Se, "ψ", "\\psi", !0);
f(g, b, Se, "ω", "\\omega", !0);
f(g, b, Se, "ε", "\\varepsilon", !0);
f(g, b, Se, "ϑ", "\\vartheta", !0);
f(g, b, Se, "ϖ", "\\varpi", !0);
f(g, b, Se, "ϱ", "\\varrho", !0);
f(g, b, Se, "ς", "\\varsigma", !0);
f(g, b, Se, "φ", "\\varphi", !0);
f(g, b, de, "∗", "*", !0);
f(g, b, de, "+", "+");
f(g, b, de, "−", "-", !0);
f(g, b, de, "⋅", "\\cdot", !0);
f(g, b, de, "∘", "\\circ", !0);
f(g, b, de, "÷", "\\div", !0);
f(g, b, de, "±", "\\pm", !0);
f(g, b, de, "×", "\\times", !0);
f(g, b, de, "∩", "\\cap", !0);
f(g, b, de, "∪", "\\cup", !0);
f(g, b, de, "∖", "\\setminus", !0);
f(g, b, de, "∧", "\\land");
f(g, b, de, "∨", "\\lor");
f(g, b, de, "∧", "\\wedge", !0);
f(g, b, de, "∨", "\\vee", !0);
f(g, b, j, "√", "\\surd");
f(g, b, Sr, "⟨", "\\langle", !0);
f(g, b, Sr, "∣", "\\lvert");
f(g, b, Sr, "∥", "\\lVert");
f(g, b, er, "?", "?");
f(g, b, er, "!", "!");
f(g, b, er, "⟩", "\\rangle", !0);
f(g, b, er, "∣", "\\rvert");
f(g, b, er, "∥", "\\rVert");
f(g, b, E, "=", "=");
f(g, b, E, ":", ":");
f(g, b, E, "≈", "\\approx", !0);
f(g, b, E, "≅", "\\cong", !0);
f(g, b, E, "≥", "\\ge");
f(g, b, E, "≥", "\\geq", !0);
f(g, b, E, "←", "\\gets");
f(g, b, E, ">", "\\gt", !0);
f(g, b, E, "∈", "\\in", !0);
f(g, b, E, "", "\\@not");
f(g, b, E, "⊂", "\\subset", !0);
f(g, b, E, "⊃", "\\supset", !0);
f(g, b, E, "⊆", "\\subseteq", !0);
f(g, b, E, "⊇", "\\supseteq", !0);
f(g, A, E, "⊈", "\\nsubseteq", !0);
f(g, A, E, "⊉", "\\nsupseteq", !0);
f(g, b, E, "⊨", "\\models");
f(g, b, E, "←", "\\leftarrow", !0);
f(g, b, E, "≤", "\\le");
f(g, b, E, "≤", "\\leq", !0);
f(g, b, E, "<", "\\lt", !0);
f(g, b, E, "→", "\\rightarrow", !0);
f(g, b, E, "→", "\\to");
f(g, A, E, "≱", "\\ngeq", !0);
f(g, A, E, "≰", "\\nleq", !0);
f(g, b, Ln, " ", "\\ ");
f(g, b, Ln, " ", "\\space");
f(g, b, Ln, " ", "\\nobreakspace");
f(Y, b, Ln, " ", "\\ ");
f(Y, b, Ln, " ", " ");
f(Y, b, Ln, " ", "\\space");
f(Y, b, Ln, " ", "\\nobreakspace");
f(g, b, Ln, "", "\\nobreak");
f(g, b, Ln, "", "\\allowbreak");
f(g, b, s0, ",", ",");
f(g, b, s0, ";", ";");
f(g, A, de, "⊼", "\\barwedge", !0);
f(g, A, de, "⊻", "\\veebar", !0);
f(g, b, de, "⊙", "\\odot", !0);
f(g, b, de, "⊕", "\\oplus", !0);
f(g, b, de, "⊗", "\\otimes", !0);
f(g, b, j, "∂", "\\partial", !0);
f(g, b, de, "⊘", "\\oslash", !0);
f(g, A, de, "⊚", "\\circledcirc", !0);
f(g, A, de, "⊡", "\\boxdot", !0);
f(g, b, de, "△", "\\bigtriangleup");
f(g, b, de, "▽", "\\bigtriangledown");
f(g, b, de, "†", "\\dagger");
f(g, b, de, "⋄", "\\diamond");
f(g, b, de, "⋆", "\\star");
f(g, b, de, "◃", "\\triangleleft");
f(g, b, de, "▹", "\\triangleright");
f(g, b, Sr, "{", "\\{");
f(Y, b, j, "{", "\\{");
f(Y, b, j, "{", "\\textbraceleft");
f(g, b, er, "}", "\\}");
f(Y, b, j, "}", "\\}");
f(Y, b, j, "}", "\\textbraceright");
f(g, b, Sr, "{", "\\lbrace");
f(g, b, er, "}", "\\rbrace");
f(g, b, Sr, "[", "\\lbrack", !0);
f(Y, b, j, "[", "\\lbrack", !0);
f(g, b, er, "]", "\\rbrack", !0);
f(Y, b, j, "]", "\\rbrack", !0);
f(g, b, Sr, "(", "\\lparen", !0);
f(g, b, er, ")", "\\rparen", !0);
f(Y, b, j, "<", "\\textless", !0);
f(Y, b, j, ">", "\\textgreater", !0);
f(g, b, Sr, "⌊", "\\lfloor", !0);
f(g, b, er, "⌋", "\\rfloor", !0);
f(g, b, Sr, "⌈", "\\lceil", !0);
f(g, b, er, "⌉", "\\rceil", !0);
f(g, b, j, "\\", "\\backslash");
f(g, b, j, "∣", "|");
f(g, b, j, "∣", "\\vert");
f(Y, b, j, "|", "\\textbar", !0);
f(g, b, j, "∥", "\\|");
f(g, b, j, "∥", "\\Vert");
f(Y, b, j, "∥", "\\textbardbl");
f(Y, b, j, "~", "\\textasciitilde");
f(Y, b, j, "\\", "\\textbackslash");
f(Y, b, j, "^", "\\textasciicircum");
f(g, b, E, "↑", "\\uparrow", !0);
f(g, b, E, "⇑", "\\Uparrow", !0);
f(g, b, E, "↓", "\\downarrow", !0);
f(g, b, E, "⇓", "\\Downarrow", !0);
f(g, b, E, "↕", "\\updownarrow", !0);
f(g, b, E, "⇕", "\\Updownarrow", !0);
f(g, b, bt, "∐", "\\coprod");
f(g, b, bt, "⋁", "\\bigvee");
f(g, b, bt, "⋀", "\\bigwedge");
f(g, b, bt, "⨄", "\\biguplus");
f(g, b, bt, "⋂", "\\bigcap");
f(g, b, bt, "⋃", "\\bigcup");
f(g, b, bt, "∫", "\\int");
f(g, b, bt, "∫", "\\intop");
f(g, b, bt, "∬", "\\iint");
f(g, b, bt, "∭", "\\iiint");
f(g, b, bt, "∏", "\\prod");
f(g, b, bt, "∑", "\\sum");
f(g, b, bt, "⨂", "\\bigotimes");
f(g, b, bt, "⨁", "\\bigoplus");
f(g, b, bt, "⨀", "\\bigodot");
f(g, b, bt, "∮", "\\oint");
f(g, b, bt, "∯", "\\oiint");
f(g, b, bt, "∰", "\\oiiint");
f(g, b, bt, "⨆", "\\bigsqcup");
f(g, b, bt, "∫", "\\smallint");
f(Y, b, $s, "…", "\\textellipsis");
f(g, b, $s, "…", "\\mathellipsis");
f(Y, b, $s, "…", "\\ldots", !0);
f(g, b, $s, "…", "\\ldots", !0);
f(g, b, $s, "⋯", "\\@cdots", !0);
f(g, b, $s, "⋱", "\\ddots", !0);
f(g, b, j, "⋮", "\\varvdots");
f(Y, b, j, "⋮", "\\varvdots");
f(g, b, lt, "ˊ", "\\acute");
f(g, b, lt, "ˋ", "\\grave");
f(g, b, lt, "¨", "\\ddot");
f(g, b, lt, "~", "\\tilde");
f(g, b, lt, "ˉ", "\\bar");
f(g, b, lt, "˘", "\\breve");
f(g, b, lt, "ˇ", "\\check");
f(g, b, lt, "^", "\\hat");
f(g, b, lt, "⃗", "\\vec");
f(g, b, lt, "˙", "\\dot");
f(g, b, lt, "˚", "\\mathring");
f(g, b, Se, "", "\\@imath");
f(g, b, Se, "", "\\@jmath");
f(g, b, j, "ı", "ı");
f(g, b, j, "ȷ", "ȷ");
f(Y, b, j, "ı", "\\i", !0);
f(Y, b, j, "ȷ", "\\j", !0);
f(Y, b, j, "ß", "\\ss", !0);
f(Y, b, j, "æ", "\\ae", !0);
f(Y, b, j, "œ", "\\oe", !0);
f(Y, b, j, "ø", "\\o", !0);
f(Y, b, j, "Æ", "\\AE", !0);
f(Y, b, j, "Œ", "\\OE", !0);
f(Y, b, j, "Ø", "\\O", !0);
f(Y, b, lt, "ˊ", "\\'");
f(Y, b, lt, "ˋ", "\\`");
f(Y, b, lt, "ˆ", "\\^");
f(Y, b, lt, "˜", "\\~");
f(Y, b, lt, "ˉ", "\\=");
f(Y, b, lt, "˘", "\\u");
f(Y, b, lt, "˙", "\\.");
f(Y, b, lt, "¸", "\\c");
f(Y, b, lt, "˚", "\\r");
f(Y, b, lt, "ˇ", "\\v");
f(Y, b, lt, "¨", '\\"');
f(Y, b, lt, "˝", "\\H");
f(Y, b, lt, "◯", "\\textcircled");
var e3 = {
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
f(g, b, j, "°", "\\degree", !0);
f(Y, b, j, "°", "\\degree");
f(Y, b, j, "°", "\\textdegree", !0);
f(g, b, j, "£", "\\pounds");
f(g, b, j, "£", "\\mathsterling", !0);
f(Y, b, j, "£", "\\pounds");
f(Y, b, j, "£", "\\textsterling", !0);
f(g, A, j, "✠", "\\maltese");
f(Y, A, j, "✠", "\\maltese");
var Fp = '0123456789/@."';
for (var Ec = 0; Ec < Fp.length; Ec++) {
  var Vp = Fp.charAt(Ec);
  f(g, b, j, Vp, Vp);
}
var qp = '0123456789!@*()-=+";:?/.,';
for (var Dc = 0; Dc < qp.length; Dc++) {
  var Hp = qp.charAt(Dc);
  f(Y, b, j, Hp, Hp);
}
var Xo = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
for (var Pc = 0; Pc < Xo.length; Pc++) {
  var xo = Xo.charAt(Pc);
  f(g, b, Se, xo, xo), f(Y, b, j, xo, xo);
}
f(g, A, j, "C", "ℂ");
f(Y, A, j, "C", "ℂ");
f(g, A, j, "H", "ℍ");
f(Y, A, j, "H", "ℍ");
f(g, A, j, "N", "ℕ");
f(Y, A, j, "N", "ℕ");
f(g, A, j, "P", "ℙ");
f(Y, A, j, "P", "ℙ");
f(g, A, j, "Q", "ℚ");
f(Y, A, j, "Q", "ℚ");
f(g, A, j, "R", "ℝ");
f(Y, A, j, "R", "ℝ");
f(g, A, j, "Z", "ℤ");
f(Y, A, j, "Z", "ℤ");
f(g, b, Se, "h", "ℎ");
f(Y, b, Se, "h", "ℎ");
var Ce;
for (var Xt = 0; Xt < Xo.length; Xt++) {
  var pt = Xo.charAt(Xt);
  Ce = String.fromCharCode(55349, 56320 + Xt), f(g, b, Se, pt, Ce), f(Y, b, j, pt, Ce), Ce = String.fromCharCode(55349, 56372 + Xt), f(g, b, Se, pt, Ce), f(Y, b, j, pt, Ce), Ce = String.fromCharCode(55349, 56424 + Xt), f(g, b, Se, pt, Ce), f(Y, b, j, pt, Ce), Ce = String.fromCharCode(55349, 56580 + Xt), f(g, b, Se, pt, Ce), f(Y, b, j, pt, Ce), Ce = String.fromCharCode(55349, 56684 + Xt), f(g, b, Se, pt, Ce), f(Y, b, j, pt, Ce), Ce = String.fromCharCode(55349, 56736 + Xt), f(g, b, Se, pt, Ce), f(Y, b, j, pt, Ce), Ce = String.fromCharCode(55349, 56788 + Xt), f(g, b, Se, pt, Ce), f(Y, b, j, pt, Ce), Ce = String.fromCharCode(55349, 56840 + Xt), f(g, b, Se, pt, Ce), f(Y, b, j, pt, Ce), Ce = String.fromCharCode(55349, 56944 + Xt), f(g, b, Se, pt, Ce), f(Y, b, j, pt, Ce), Xt < 26 && (Ce = String.fromCharCode(55349, 56632 + Xt), f(g, b, Se, pt, Ce), f(Y, b, j, pt, Ce), Ce = String.fromCharCode(55349, 56476 + Xt), f(g, b, Se, pt, Ce), f(Y, b, j, pt, Ce));
}
Ce = "𝕜";
f(g, b, Se, "k", Ce);
f(Y, b, j, "k", Ce);
for (var Hi = 0; Hi < 10; Hi++) {
  var ui = Hi.toString();
  Ce = String.fromCharCode(55349, 57294 + Hi), f(g, b, Se, ui, Ce), f(Y, b, j, ui, Ce), Ce = String.fromCharCode(55349, 57314 + Hi), f(g, b, Se, ui, Ce), f(Y, b, j, ui, Ce), Ce = String.fromCharCode(55349, 57324 + Hi), f(g, b, Se, ui, Ce), f(Y, b, j, ui, Ce), Ce = String.fromCharCode(55349, 57334 + Hi), f(g, b, Se, ui, Ce), f(Y, b, j, ui, Ce);
}
var x1 = "ÐÞþ";
for (var Nc = 0; Nc < x1.length; Nc++) {
  var wo = x1.charAt(Nc);
  f(g, b, Se, wo, wo), f(Y, b, j, wo, wo);
}
var w1 = {
  mathClass: "mathbf",
  textClass: "textbf",
  font: "Main-Bold"
}, $p = {
  mathClass: "mathnormal",
  textClass: "textit",
  font: "Math-Italic"
}, _p = {
  mathClass: "boldsymbol",
  textClass: "boldsymbol",
  font: "Main-BoldItalic"
}, Gx = {
  mathClass: "mathscr",
  textClass: "textscr",
  font: "Script-Regular"
}, Ui = {
  mathClass: "",
  textClass: "",
  font: ""
}, Up = {
  mathClass: "mathfrak",
  textClass: "textfrak",
  font: "Fraktur-Regular"
}, Wp = {
  mathClass: "mathbb",
  textClass: "textbb",
  font: "AMS-Regular"
}, Gp = {
  mathClass: "mathboldfrak",
  textClass: "textboldfrak",
  font: "Fraktur-Regular"
}, b1 = {
  mathClass: "mathsf",
  textClass: "textsf",
  font: "SansSerif-Regular"
}, S1 = {
  mathClass: "mathboldsf",
  textClass: "textboldsf",
  font: "SansSerif-Bold"
}, Yp = {
  mathClass: "mathitsf",
  textClass: "textitsf",
  font: "SansSerif-Italic"
}, k1 = {
  mathClass: "mathtt",
  textClass: "texttt",
  font: "Typewriter-Regular"
}, Kp = [
  w1,
  w1,
  // A-Z, a-z
  $p,
  $p,
  // A-Z, a-z
  _p,
  _p,
  // A-Z, a-z
  // Map fancy A-Z letters to script, not calligraphic.
  // This aligns with unicode-math and math fonts (except Cambria Math).
  Gx,
  Ui,
  // A-Z script, a-z — no font
  Ui,
  Ui,
  // A-Z bold script, a-z bold script — no font
  Up,
  Up,
  // A-Z, a-z
  Wp,
  Wp,
  // A-Z double-struck, k double-struck
  // Note that we are using a bold font, but font metrics for regular Fraktur.
  Gp,
  Gp,
  // A-Z, a-z
  b1,
  b1,
  // A-Z, a-z
  S1,
  S1,
  // A-Z, a-z
  Yp,
  Yp,
  // A-Z, a-z
  Ui,
  Ui,
  // A-Z bold italic sans, a-z bold italic sans - no font
  k1,
  k1
  // A-Z, a-z
], Yx = [
  w1,
  // 0-9
  Ui,
  // 0-9 double-struck. No KaTeX font.
  b1,
  // 0-9
  S1,
  // 0-9
  k1
  // 0-9
], Kx = (t) => {
  var e = t.charCodeAt(0), n = t.charCodeAt(1), s = (e - 55296) * 1024 + (n - 56320) + 65536;
  if (119808 <= s && s < 120484) {
    var o = Math.floor((s - 119808) / 26);
    return Kp[o];
  } else if (120782 <= s && s <= 120831) {
    var l = Math.floor((s - 120782) / 10);
    return Yx[l];
  } else {
    if (s === 120485 || s === 120486)
      return Kp[0];
    if (120486 < s && s < 120782)
      return Ui;
    throw new re("Unsupported character: " + t);
  }
};
function hr(t) {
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
var ll = function(e, n, s) {
  if (ot[s][e]) {
    var o = ot[s][e].replace;
    o && (e = o);
  }
  return {
    value: e,
    metrics: yd(e, n, s)
  };
}, Qt = function(e, n, s, o, l) {
  var c = ll(e, n, s), d = c.metrics;
  e = c.value;
  var m;
  if (d) {
    var v = d.italic;
    (s === "text" || o && o.font === "mathit") && (v = 0), m = new br(e, d.height, d.depth, v, d.skew, d.width, l);
  } else
    hr({
      strict: o.strict,
      errorCode: "symbolNotInFont",
      errorMsg: "No character metrics for '" + e + "' in style '" + n + "' and mode '" + s + "'",
      report: !0
    }), m = new br(e, 0, 0, 0, 0, 0, l);
  m.maxFontSize = o.sizeMultiplier, o.style.isTight() && m.classes.push("mtight");
  var y = o.getColor();
  return y && (m.style.color = y), m;
}, xd = function(e, n, s, o) {
  return o === void 0 && (o = []), s.font === "boldsymbol" && ll(e, "Main-Bold", n).metrics ? Qt(e, "Main-Bold", n, s, o.concat(["mathbf"])) : e === "\\" || ot[n][e].font === "main" ? Qt(e, "Main-Regular", n, s, o) : Qt(e, "AMS-Regular", n, s, o.concat(["amsrm"]));
}, Xx = function(e, n, s) {
  return s !== "textord" && ll(e, "Math-BoldItalic", n).metrics ? {
    fontName: "Math-BoldItalic",
    fontClass: "boldsymbol"
  } : {
    fontName: "Main-Bold",
    fontClass: "mathbf"
  };
}, ul = function(e, n) {
  var s = e.type === "mathord" ? "mathord" : "textord", o = e.mode, l = e.text, c = ["mord"], d = n.font, m = n.fontFamily, v = n.fontWeight, y = n.fontShape, w = o === "math" || o === "text" && !!d, k = w ? d : m, T = "", z = "";
  if (l.charCodeAt(0) === 55349) {
    var P = Kx(l);
    T = P.font, z = P[o + "Class"];
  }
  if (T)
    return Qt(l, T, o, n, c.concat(z));
  if (k) {
    var D, q;
    if (k === "boldsymbol") {
      var H = Xx(l, o, s);
      D = H.fontName, q = [H.fontClass];
    } else w ? (D = C1[d].fontName, q = [d]) : (D = bo(m, v, y), q = [m, v, y]);
    if (ll(l, D, o).metrics)
      return Qt(l, D, o, n, c.concat(q));
    if (Object.prototype.hasOwnProperty.call(e3, l) && D.slice(0, 10) === "Typewriter") {
      for (var U = [], _ = 0; _ < l.length; _++)
        U.push(Qt(l[_], D, o, n, c.concat(q)));
      return In(U);
    }
  }
  if (s === "mathord")
    return Qt(l, "Math-Italic", o, n, c.concat(["mathnormal"]));
  if (s === "textord") {
    var Z = ot[o][l] && ot[o][l].font;
    if (Z === "ams") {
      var ee = bo("amsrm", v, y);
      return Qt(l, ee, o, n, c.concat("amsrm", v, y));
    } else if (Z === "main" || !Z) {
      var L = bo("textrm", v, y);
      return Qt(l, L, o, n, c.concat(v, y));
    } else {
      var O = bo(Z, v, y);
      return Qt(l, O, o, n, c.concat(O, v, y));
    }
  } else
    throw new Error("unexpected type: " + s + " in makeOrd");
}, Qx = (t, e) => {
  if (mi(t.classes) !== mi(e.classes) || t.skew !== e.skew || t.maxFontSize !== e.maxFontSize || t.italic !== 0 && t.hasClass("mathnormal"))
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
}, t3 = (t) => {
  for (var e = 0; e < t.length - 1; e++) {
    var n = t[e], s = t[e + 1];
    n instanceof br && s instanceof br && Qx(n, s) && (n.text += s.text, n.height = Math.max(n.height, s.height), n.depth = Math.max(n.depth, s.depth), n.italic = s.italic, t.splice(e + 1, 1), e--);
  }
  return t;
}, wd = function(e) {
  for (var n = 0, s = 0, o = 0, l = 0; l < e.children.length; l++) {
    var c = e.children[l];
    c.height > n && (n = c.height), c.depth > s && (s = c.depth), c.maxFontSize > o && (o = c.maxFontSize);
  }
  e.height = n, e.depth = s, e.maxFontSize = o;
}, Q = function(e, n, s, o) {
  var l = new Hs(e, n, s, o);
  return wd(l), l;
}, vi = (t, e, n, s) => new Hs(t, e, n, s), Bs = function(e, n, s) {
  var o = Q([e], [], n);
  return o.height = Math.max(s || n.fontMetrics().defaultRuleThickness, n.minRuleThickness), o.style.borderBottomWidth = ae(o.height), o.maxFontSize = 1, o;
}, Zx = function(e, n, s, o) {
  var l = new ol(e, n, s, o);
  return wd(l), l;
}, In = function(e) {
  var n = new qs(e);
  return wd(n), n;
}, Os = function(e, n) {
  return e instanceof qs ? Q([], [e], n) : e;
}, Jx = function(e) {
  if (e.positionType === "individualShift") {
    for (var n = e.children, s = [n[0]], o = -n[0].shift - n[0].elem.depth, l = o, c = 1; c < n.length; c++) {
      var d = -n[c].shift - l - n[c].elem.depth, m = d - (n[c - 1].elem.height + n[c - 1].elem.depth);
      l = l + d, s.push({
        type: "kern",
        size: m
      }), s.push(n[c]);
    }
    return {
      children: s,
      depth: o
    };
  }
  var v;
  if (e.positionType === "top") {
    for (var y = e.positionData, w = 0; w < e.children.length; w++) {
      var k = e.children[w];
      y -= k.type === "kern" ? k.size : k.elem.height + k.elem.depth;
    }
    v = y;
  } else if (e.positionType === "bottom")
    v = -e.positionData;
  else {
    var T = e.children[0];
    if (T.type !== "elem")
      throw new Error('First child must have type "elem".');
    if (e.positionType === "shift")
      v = -T.elem.depth - e.positionData;
    else if (e.positionType === "firstBaseline")
      v = -T.elem.depth;
    else
      throw new Error("Invalid positionType " + e.positionType + ".");
  }
  return {
    children: e.children,
    depth: v
  };
}, We = function(e, n) {
  for (var s = Jx(e), o = s.children, l = s.depth, c = 0, d = 0; d < o.length; d++) {
    var m = o[d];
    if (m.type === "elem") {
      var v = m.elem;
      c = Math.max(c, v.maxFontSize, v.height);
    }
  }
  c += 2;
  var y = Q(["pstrut"], []);
  y.style.height = ae(c);
  for (var w = [], k = l, T = l, z = l, P = 0; P < o.length; P++) {
    var D = o[P];
    if (D.type === "kern")
      z += D.size;
    else {
      var q = D.elem, H = D.wrapperClasses || [], U = D.wrapperStyle || {}, _ = Q(H, [y, q], void 0, U);
      _.style.top = ae(-c - z - q.depth), D.marginLeft && (_.style.marginLeft = D.marginLeft), D.marginRight && (_.style.marginRight = D.marginRight), w.push(_), z += q.height + q.depth;
    }
    k = Math.min(k, z), T = Math.max(T, z);
  }
  var Z = Q(["vlist"], w);
  Z.style.height = ae(T);
  var ee;
  if (k < 0) {
    var L = Q([], []), O = Q(["vlist"], [L]);
    O.style.height = ae(-k);
    var se = Q(["vlist-s"], [new br("​")]);
    ee = [Q(["vlist-r"], [Z, se]), Q(["vlist-r"], [O])];
  } else
    ee = [Q(["vlist-r"], [Z])];
  var le = Q(["vlist-t"], ee);
  return ee.length === 2 && le.classes.push("vlist-t2"), le.height = T, le.depth = -k, le;
}, r3 = (t, e) => {
  var n = Q(["mspace"], [], e), s = ht(t, e);
  return n.style.marginRight = ae(s), n;
}, bo = (t, e, n) => {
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
}, C1 = {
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
}, n3 = {
  //   path, width, height
  vec: ["vec", 0.471, 0.714],
  // values from the font glyph
  oiintSize1: ["oiintSize1", 0.957, 0.499],
  // oval to overlay the integrand
  oiintSize2: ["oiintSize2", 1.472, 0.659],
  oiiintSize1: ["oiiintSize1", 1.304, 0.499],
  oiiintSize2: ["oiiintSize2", 1.98, 0.659]
}, i3 = function(e, n) {
  var s = n3[e], o = s[0], l = s[1], c = s[2], d = new pi(o), m = new Nn([d], {
    width: ae(l),
    height: ae(c),
    // Override CSS rule `.katex svg { width: 100% }`
    style: "width:" + ae(l),
    viewBox: "0 0 " + 1e3 * l + " " + 1e3 * c,
    preserveAspectRatio: "xMinYMin"
  }), v = vi(["katex-overlay"], [m], n);
  return v.height = c, v.style.height = ae(c), v.style.width = ae(l), v;
}, dt = {
  number: 3,
  unit: "mu"
}, $i = {
  number: 4,
  unit: "mu"
}, An = {
  number: 5,
  unit: "mu"
}, ew = {
  mord: {
    mop: dt,
    mbin: $i,
    mrel: An,
    minner: dt
  },
  mop: {
    mord: dt,
    mop: dt,
    mrel: An,
    minner: dt
  },
  mbin: {
    mord: $i,
    mop: $i,
    mopen: $i,
    minner: $i
  },
  mrel: {
    mord: An,
    mop: An,
    mopen: An,
    minner: An
  },
  mopen: {},
  mclose: {
    mop: dt,
    mbin: $i,
    mrel: An,
    minner: dt
  },
  mpunct: {
    mord: dt,
    mop: dt,
    mrel: An,
    mopen: dt,
    mclose: dt,
    mpunct: dt,
    minner: dt
  },
  minner: {
    mord: dt,
    mop: dt,
    mbin: $i,
    mrel: An,
    mopen: dt,
    mpunct: dt,
    minner: dt
  }
}, tw = {
  mord: {
    mop: dt
  },
  mop: {
    mord: dt,
    mop: dt
  },
  mbin: {},
  mrel: {},
  mopen: {},
  mclose: {
    mop: dt
  },
  mpunct: {},
  minner: {
    mop: dt
  }
}, s3 = {}, Za = {}, Ja = {};
function ue(t) {
  for (var e = t.type, n = t.names, s = t.htmlBuilder, o = t.mathmlBuilder, l = 0; l < n.length; ++l)
    s3[n[l]] = t;
  e && (s && (Za[e] = s), o && (Ja[e] = o));
}
function Qi(t) {
  var e = t.type, n = t.htmlBuilder, s = t.mathmlBuilder;
  n && (Za[e] = n), s && (Ja[e] = s);
}
var e0 = function(e) {
  return e.type === "ordgroup" && e.body.length === 1 ? e.body[0] : e;
}, xt = function(e) {
  return e.type === "ordgroup" ? e.body : [e];
}, rw = /* @__PURE__ */ new Set(["leftmost", "mbin", "mopen", "mrel", "mop", "mpunct"]), nw = /* @__PURE__ */ new Set(["rightmost", "mrel", "mclose", "mpunct"]), iw = {
  display: Ee.DISPLAY,
  text: Ee.TEXT,
  script: Ee.SCRIPT,
  scriptscript: Ee.SCRIPTSCRIPT
}, sw = {
  mord: "mord",
  mop: "mop",
  mbin: "mbin",
  mrel: "mrel",
  mopen: "mopen",
  mclose: "mclose",
  mpunct: "mpunct",
  minner: "minner"
}, zt = function(e, n, s, o) {
  o === void 0 && (o = [null, null]);
  for (var l = [], c = 0; c < e.length; c++) {
    var d = Ue(e[c], n);
    if (d instanceof qs) {
      var m = d.children;
      l.push(...m);
    } else
      l.push(d);
  }
  if (t3(l), !s)
    return l;
  var v = n;
  if (e.length === 1) {
    var y = e[0];
    y.type === "sizing" ? v = n.havingSize(y.size) : y.type === "styling" && (v = n.havingStyle(iw[y.style]));
  }
  var w = Q([o[0] || "leftmost"], [], n), k = Q([o[1] || "rightmost"], [], n), T = s === "root";
  return T1(l, (z, P) => {
    var D = P.classes[0], q = z.classes[0];
    D === "mbin" && nw.has(q) ? P.classes[0] = "mord" : q === "mbin" && rw.has(D) && (z.classes[0] = "mord");
  }, {
    node: w
  }, k, T), T1(l, (z, P) => {
    var D, q, H = A1(P), U = A1(z), _ = H && U ? z.hasClass("mtight") ? (D = tw[H]) == null ? void 0 : D[U] : (q = ew[H]) == null ? void 0 : q[U] : null;
    if (_)
      return r3(_, v);
  }, {
    node: w
  }, k, T), l;
}, T1 = function(e, n, s, o, l) {
  o && e.push(o);
  for (var c = 0; c < e.length; c++) {
    var d = e[c], m = a3(d);
    if (m) {
      T1(m.children, n, s, null, l);
      continue;
    }
    var v = !d.hasClass("mspace");
    if (v) {
      var y = n(d, s.node);
      y && (s.insertAfter ? s.insertAfter(y) : (e.unshift(y), c++));
    }
    v ? s.node = d : l && d.hasClass("katex-newline") && (s.node = Q(["leftmost"])), s.insertAfter = /* @__PURE__ */ ((w) => (k) => {
      e.splice(w + 1, 0, k), c++;
    })(c);
  }
  o && e.pop();
}, a3 = function(e) {
  return e instanceof qs || e instanceof ol || e instanceof Hs && e.hasClass("enclosing") ? e : null;
}, M1 = function(e, n) {
  var s = a3(e);
  if (s) {
    var o = s.children;
    if (o.length) {
      if (n === "right")
        return M1(o[o.length - 1], "right");
      if (n === "left")
        return M1(o[0], "left");
    }
  }
  return e;
}, A1 = function(e, n) {
  if (!e)
    return null;
  n && (e = M1(e, n));
  var s = e.classes[0];
  return sw[s] || null;
}, t0 = function(e, n) {
  var s = ["nulldelimiter"].concat(e.baseSizingClasses());
  return Q(n.concat(s));
}, Ue = function(e, n, s) {
  if (!e)
    return Q();
  if (Za[e.type]) {
    var o = Za[e.type](e, n);
    if (s && n.size !== s.size) {
      o = Q(n.sizingClasses(s), [o], n);
      var l = n.sizeMultiplier / s.sizeMultiplier;
      o.height *= l, o.depth *= l;
    }
    return o;
  } else
    throw new re("Got group of unknown type: '" + e.type + "'");
};
function So(t, e) {
  var n = Q(["katex-base"], t, e), s = Q(["katex-strut"]);
  return s.style.height = ae(n.height + n.depth), n.depth && (s.style.verticalAlign = ae(-n.depth)), n.children.unshift(s), n;
}
function z1(t, e) {
  var n = null;
  t.length === 1 && t[0].type === "tag" && (n = t[0].tag, t = t[0].body);
  var s = zt(t, e, "root"), o;
  s.length === 2 && s[1].hasClass("katex-tag") && (o = s.pop());
  for (var l = [], c = [], d = 0; d < s.length; d++)
    if (c.push(s[d]), s[d].hasClass("mbin") || s[d].hasClass("mrel") || s[d].hasClass("allowbreak")) {
      for (var m = !1; d < s.length - 1 && s[d + 1].hasClass("mspace") && !s[d + 1].hasClass("katex-newline"); )
        d++, c.push(s[d]), s[d].hasClass("nobreak") && (m = !0);
      m || (l.push(So(c, e)), c = []);
    } else s[d].hasClass("katex-newline") && (c.pop(), c.length > 0 && (l.push(So(c, e)), c = []), l.push(s[d]));
  c.length > 0 && l.push(So(c, e));
  var v;
  n ? (v = So(zt(n, e, !0), e), v.classes = ["katex-tag"], l.push(v)) : o && l.push(o);
  var y = Q(["katex-html"], l);
  if (y.setAttribute("aria-hidden", "true"), v) {
    var w = v.children[0];
    w.style.height = ae(y.height + y.depth), y.depth && (w.style.verticalAlign = ae(-y.depth));
  }
  return y;
}
function o3(t) {
  return new qs(t);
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
    this.classes.length > 0 && (e.className = mi(this.classes));
    for (var l = 0; l < this.children.length; l++)
      if (this.children[l] instanceof wt && this.children[l + 1] instanceof wt) {
        for (var c = this.children[l].toText() + this.children[++l].toText(); this.children[l + 1] instanceof wt; )
          c += this.children[++l].toText();
        e.appendChild(new wt(c).toNode());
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
      e += " " + s + '="', e += Ut(o), e += '"';
    }
    this.classes.length > 0 && (e += ' class ="' + Ut(mi(this.classes)) + '"'), e += ">";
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
class wt {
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
    return Ut(this.toText());
  }
  /**
   * Converts the text node into a string
   * (representing the text itself).
   */
  toText() {
    return this.text;
  }
}
class l3 {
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
var aw = /* @__PURE__ */ new Set(["\\imath", "\\jmath"]), ow = /* @__PURE__ */ new Set(["mrow", "mtable"]), Or = function(e, n, s) {
  var o, l;
  return ot[n][e] && ot[n][e].replace && e.charCodeAt(0) !== 55349 && !(Object.prototype.hasOwnProperty.call(e3, e) && ((s == null || (o = s.fontFamily) == null ? void 0 : o.slice(4, 6)) === "tt" || (s == null || (l = s.font) == null ? void 0 : l.slice(4, 6)) === "tt")) && (e = ot[n][e].replace), new wt(e);
}, bd = function(e) {
  return e.length === 1 ? e[0] : new ne("mrow", e);
}, lw = {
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
}, Sd = (t, e) => {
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
  var s = t.mode, o = lw[n];
  if (o)
    return typeof o == "function" ? o(t) : o;
  var l = t.text;
  if (aw.has(l))
    return null;
  if (ot[s][l]) {
    var c = ot[s][l].replace;
    c && (l = c);
  }
  var d = C1[n].fontName;
  return yd(l, d, s) ? C1[n].variant : null;
};
function jc(t) {
  if (!t)
    return !1;
  if (t.type === "mi" && t.children.length === 1) {
    var e = t.children[0];
    return e instanceof wt && e.text === ".";
  } else if (t.type === "mo" && t.children.length === 1 && t.getAttribute("separator") === "true" && t.getAttribute("lspace") === "0em" && t.getAttribute("rspace") === "0em") {
    var n = t.children[0];
    return n instanceof wt && n.text === ",";
  } else
    return !1;
}
var kr = function(e, n, s) {
  if (e.length === 1) {
    var o = Qe(e[0], n);
    return s && o instanceof ne && o.type === "mo" && (o.setAttribute("lspace", "0em"), o.setAttribute("rspace", "0em")), [o];
  }
  for (var l = [], c, d = 0; d < e.length; d++) {
    var m = Qe(e[d], n);
    if (m instanceof ne && c instanceof ne) {
      if (m.type === "mtext" && c.type === "mtext" && m.getAttribute("mathvariant") === c.getAttribute("mathvariant")) {
        c.children.push(...m.children);
        continue;
      } else if (m.type === "mn" && c.type === "mn") {
        c.children.push(...m.children);
        continue;
      } else if (jc(m) && c.type === "mn") {
        c.children.push(...m.children);
        continue;
      } else if (m.type === "mn" && jc(c))
        m.children = [...c.children, ...m.children], l.pop();
      else if ((m.type === "msup" || m.type === "msub") && m.children.length >= 1 && (c.type === "mn" || jc(c))) {
        var v = m.children[0];
        v instanceof ne && v.type === "mn" && (v.children = [...c.children, ...v.children], l.pop());
      } else if (c.type === "mi" && c.children.length === 1) {
        var y = c.children[0];
        if (y instanceof wt && y.text === "̸" && (m.type === "mo" || m.type === "mi" || m.type === "mn")) {
          var w = m.children[0];
          w instanceof wt && w.text.length > 0 && (w.text = w.text.slice(0, 1) + "̸" + w.text.slice(1), l.pop());
        }
      }
    }
    l.push(m), c = m;
  }
  return l;
}, gi = function(e, n, s) {
  return bd(kr(e, n, s));
}, Qe = function(e, n) {
  if (!e)
    return new ne("mrow");
  if (Ja[e.type])
    return Ja[e.type](e, n);
  throw new re("Got group of unknown type: '" + e.type + "'");
};
function Xp(t, e, n, s, o) {
  var l = kr(t, n), c;
  l.length === 1 && l[0] instanceof ne && ow.has(l[0].type) ? c = l[0] : c = new ne("mrow", l);
  var d = new ne("annotation", [new wt(e)]);
  d.setAttribute("encoding", "application/x-tex");
  var m = new ne("semantics", [c, d]), v = new ne("math", [m]);
  v.setAttribute("xmlns", "http://www.w3.org/1998/Math/MathML"), s && v.setAttribute("display", "block");
  var y = o ? "katex" : "katex-mathml";
  return Q([y], [v]);
}
var uw = [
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
], Qp = [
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
], Zp = function(e, n) {
  return n.size < 2 ? e : uw[e - 1][n.size - 1];
};
class En {
  constructor(e) {
    this.style = void 0, this.color = void 0, this.size = void 0, this.textSize = void 0, this.phantom = void 0, this.font = void 0, this.fontFamily = void 0, this.fontWeight = void 0, this.fontShape = void 0, this.sizeMultiplier = void 0, this.maxSize = void 0, this.minRuleThickness = void 0, this._fontMetrics = void 0, this.strict = void 0, this.style = e.style, this.color = e.color, this.size = e.size || En.BASESIZE, this.textSize = e.textSize || this.size, this.phantom = !!e.phantom, this.font = e.font || "", this.fontFamily = e.fontFamily || "", this.fontWeight = e.fontWeight || "", this.fontShape = e.fontShape || "", this.sizeMultiplier = Qp[this.size - 1], this.maxSize = e.maxSize, this.minRuleThickness = e.minRuleThickness, this.strict = e.strict, this._fontMetrics = void 0;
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
      size: Zp(this.textSize, e)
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
      sizeMultiplier: Qp[e - 1]
    });
  }
  /**
   * Like `this.havingSize(BASESIZE).havingStyle(style)`. If `style` is omitted,
   * changes to at least `\textstyle`.
   */
  havingBaseStyle(e) {
    e = e || this.style.text();
    var n = Zp(En.BASESIZE, e);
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
    return this._fontMetrics || (this._fontMetrics = Wx(this.size)), this._fontMetrics;
  }
  /**
   * Gets the CSS color of the current options object
   */
  getColor() {
    return this.phantom ? "transparent" : this.color;
  }
}
En.BASESIZE = 6;
var u3 = (t) => new En({
  style: t.displayMode ? Ee.DISPLAY : Ee.TEXT,
  maxSize: t.maxSize,
  minRuleThickness: t.minRuleThickness,
  strict: t.strict
}), c3 = function(e, n) {
  if (n.displayMode) {
    var s = ["katex-display"];
    n.leqno && s.push("leqno"), n.fleqn && s.push("fleqn"), e = Q(s, [e]);
  }
  return e;
}, cw = function(e, n, s) {
  var o = u3(s), l;
  if (s.output === "mathml")
    return Xp(e, n, o, s.displayMode, !0);
  if (s.output === "html") {
    var c = z1(e, o);
    l = Q(["katex"], [c]);
  } else {
    var d = Xp(e, n, o, s.displayMode, !1), m = z1(e, o);
    l = Q(["katex"], [d, m]);
  }
  return c3(l, s);
}, dw = function(e, n) {
  var s = u3(n), o = z1(e, s), l = Q(["katex"], [o]);
  return c3(l, n);
}, hw = {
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
}, cl = function(e) {
  var n = new ne("mo", [new wt(hw[e.replace(/^\\/, "")])]);
  return n.setAttribute("stretchy", "true"), n;
}, fw = {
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
}, mw = /* @__PURE__ */ new Set(["widehat", "widecheck", "widetilde", "utilde"]), dl = function(e, n) {
  function s() {
    var m = 4e5, v = e.label.slice(1);
    if (mw.has(v) && "base" in e) {
      var y = e.base.type === "ordgroup" ? e.base.body.length : 1, w, k, T;
      if (y > 5)
        v === "widehat" || v === "widecheck" ? (w = 420, m = 2364, T = 0.42, k = v + "4") : (w = 312, m = 2340, T = 0.34, k = "tilde4");
      else {
        var z = [1, 1, 2, 2, 3, 3][y];
        v === "widehat" || v === "widecheck" ? (m = [0, 1062, 2364, 2364, 2364][z], w = [0, 239, 300, 360, 420][z], T = [0, 0.24, 0.3, 0.3, 0.36, 0.42][z], k = v + z) : (m = [0, 600, 1033, 2339, 2340][z], w = [0, 260, 286, 306, 312][z], T = [0, 0.26, 0.286, 0.3, 0.306, 0.34][z], k = "tilde" + z);
      }
      var P = new pi(k), D = new Nn([P], {
        width: "100%",
        height: ae(T),
        viewBox: "0 0 " + m + " " + w,
        preserveAspectRatio: "none"
      });
      return {
        span: vi([], [D], n),
        minWidth: 0,
        height: T
      };
    } else {
      var q = [], H = fw[v];
      if (!H)
        throw new Error('No SVG data for "' + v + '".');
      var U = H[0], _ = H[1], Z = H[2], ee = Z / 1e3, L = U.length, O, se;
      if (L === 1) {
        if (H.length !== 4)
          throw new Error('Expected 4-tuple for single-path SVG data "' + v + '".');
        O = ["hide-tail"], se = [H[3]];
      } else if (L === 2)
        O = ["halfarrow-left", "halfarrow-right"], se = ["xMinYMin", "xMaxYMin"];
      else if (L === 3)
        O = ["brace-left", "brace-center", "brace-right"], se = ["xMinYMin", "xMidYMin", "xMaxYMin"];
      else
        throw new Error(`Correct katexImagesData or update code here to support
                    ` + L + " children.");
      for (var le = 0; le < L; le++) {
        var De = new pi(U[le]), Me = new Nn([De], {
          width: "400em",
          height: ae(ee),
          viewBox: "0 0 " + m + " " + Z,
          preserveAspectRatio: se[le] + " slice"
        }), Pe = vi([O[le]], [Me], n);
        if (L === 1)
          return {
            span: Pe,
            minWidth: _,
            height: ee
          };
        Pe.style.height = ae(ee), q.push(Pe);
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
}, pw = function(e, n, s, o, l) {
  var c, d = e.height + e.depth + s + o;
  if (/fbox|color|angl/.test(n)) {
    if (c = Q(["katex-stretchy", n], [], l), n === "fbox") {
      var m = l.color && l.getColor();
      m && (c.style.borderColor = m);
    }
  } else {
    var v = [];
    /^[bx]cancel$/.test(n) && v.push(new y1({
      x1: "0",
      y1: "0",
      x2: "100%",
      y2: "100%",
      "stroke-width": "0.046em"
    })), /^x?cancel$/.test(n) && v.push(new y1({
      x1: "0",
      y1: "100%",
      x2: "100%",
      y2: "0",
      "stroke-width": "0.046em"
    }));
    var y = new Nn(v, {
      width: "100%",
      height: ae(d)
    });
    c = vi([], [y], l);
  }
  return c.height = d, c.style.height = ae(d), c;
}, vw = ["bin", "close", "inner", "open", "punct", "rel"], gw = ["accent-token", "mathord", "op-token", "spacing", "textord"], yw = new Set(vw), xw = new Set(gw);
function ww(t) {
  return yw.has(t);
}
function Ie(t, e) {
  if (!t || t.type !== e)
    throw new Error("Expected node of type " + e + ", but got " + (t ? "node of type " + t.type : String(t)));
  return t;
}
function hl(t) {
  var e = fl(t);
  if (!e)
    throw new Error("Expected node of symbol group type, but got " + (t ? "node of type " + t.type : String(t)));
  return e;
}
function fl(t) {
  return t.type === "atom" || xw.has(t.type) ? t : null;
}
function kd(t, e, n) {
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
var d3 = (t) => {
  if (t instanceof br)
    return t;
  if (_x(t) && t.children.length === 1)
    return d3(t.children[0]);
}, h3 = (t, e) => {
  var n, s, o;
  t && t.type === "supsub" ? (s = Ie(t.base, "accent"), n = s.base, t.base = n, o = $x(Ue(t, e)), t.base = s) : (s = Ie(t, "accent"), n = s.base);
  var l = Ue(n, e.havingCrampedStyle()), c = s.isShifty && Rn(n), d = 0;
  if (c) {
    var m, v;
    d = (m = (v = d3(l)) == null ? void 0 : v.skew) != null ? m : 0;
  }
  var y = s.label === "\\c", w = y ? l.height + l.depth : Math.min(l.height, e.fontMetrics().xHeight), k;
  if (s.isStretchy)
    k = dl(s, e), k = We({
      positionType: "firstBaseline",
      children: [{
        type: "elem",
        elem: l
      }, {
        type: "elem",
        elem: k,
        wrapperClasses: ["svg-align"],
        wrapperStyle: d > 0 ? {
          width: "calc(100% - " + ae(2 * d) + ")",
          marginLeft: ae(2 * d)
        } : void 0
      }]
    });
  else {
    var T, z;
    s.label === "\\vec" ? (T = i3("vec", e), z = n3.vec[1]) : (T = ul({
      type: "textord",
      mode: s.mode,
      text: s.label
    }, e), T = Hx(T), T.italic = 0, z = T.width, y && (w += T.depth)), k = Q(["accent-body"], [T]);
    var P = s.label === "\\textcircled";
    P && (k.classes.push("accent-full"), w = l.height);
    var D = d;
    P || (D -= z / 2), k.style.left = ae(D), s.label === "\\textcircled" && (k.style.top = ".2em"), k = We({
      positionType: "firstBaseline",
      children: [{
        type: "elem",
        elem: l
      }, {
        type: "kern",
        size: -w
      }, {
        type: "elem",
        elem: k
      }]
    });
  }
  var q = Q(["mord", "katex-accent"], [k], e);
  return o ? (o.children[0] = q, o.height = Math.max(q.height, o.height), o.classes[0] = "mord", o) : q;
}, bw = (t, e) => {
  var n = t.isStretchy ? cl(t.label) : new ne("mo", [Or(t.label, t.mode)]), s = new ne("mover", [Qe(t.base, e), n]);
  return s.setAttribute("accent", "true"), s;
}, Sw = new RegExp(["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring"].map((t) => "\\" + t).join("|"));
ue({
  type: "accent",
  names: ["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring", "\\widecheck", "\\widehat", "\\widetilde", "\\overrightarrow", "\\overleftarrow", "\\Overrightarrow", "\\overleftrightarrow", "\\overgroup", "\\overlinesegment", "\\overleftharpoon", "\\overrightharpoon"],
  numArgs: 1,
  handler: (t, e) => {
    var n = e0(e[0]), s = !Sw.test(t.funcName), o = !s || t.funcName === "\\widehat" || t.funcName === "\\widetilde" || t.funcName === "\\widecheck";
    return {
      type: "accent",
      mode: t.parser.mode,
      label: t.funcName,
      isStretchy: s,
      isShifty: o,
      base: n
    };
  },
  htmlBuilder: h3,
  mathmlBuilder: bw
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
    return s === "math" && (hr({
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
    var n = Ue(t.base, e), s = dl(t, e), o = t.label === "\\utilde" ? 0.12 : 0, l = We({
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
    var n = cl(t.label), s = new ne("munder", [Qe(t.base, e), n]);
    return s.setAttribute("accentunder", "true"), s;
  }
});
var ko = (t) => {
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
    var n = e.style, s = e.havingStyle(n.sup()), o = Os(Ue(t.body, s, e), e), l = t.label.slice(0, 2) === "\\x" ? "x" : "cd";
    o.classes.push(l + "-arrow-pad");
    var c;
    t.below && (s = e.havingStyle(n.sub()), c = Os(Ue(t.below, s, e), e), c.classes.push(l + "-arrow-pad"));
    var d = dl(t, e), m = -e.fontMetrics().axisHeight + 0.5 * d.height, v = -e.fontMetrics().axisHeight - 0.5 * d.height - 0.111;
    (o.depth > 0.25 || t.label === "\\xleftequilibrium") && (v -= o.depth);
    var y;
    if (c) {
      var w = -e.fontMetrics().axisHeight + c.height + 0.5 * d.height + 0.111;
      y = We({
        positionType: "individualShift",
        children: [{
          type: "elem",
          elem: o,
          shift: v
        }, {
          type: "elem",
          elem: d,
          shift: m,
          wrapperClasses: ["svg-align"]
        }, {
          type: "elem",
          elem: c,
          shift: w
        }]
      });
    } else
      y = We({
        positionType: "individualShift",
        children: [{
          type: "elem",
          elem: o,
          shift: v
        }, {
          type: "elem",
          elem: d,
          shift: m,
          wrapperClasses: ["svg-align"]
        }]
      });
    return Q(["mrel", "x-arrow"], [y], e);
  },
  mathmlBuilder(t, e) {
    var n = cl(t.label);
    n.setAttribute("minsize", t.label.charAt(0) === "x" ? "1.75em" : "3.0em");
    var s;
    if (t.body) {
      var o = ko(Qe(t.body, e));
      if (t.below) {
        var l = ko(Qe(t.below, e));
        s = new ne("munderover", [n, l, o]);
      } else
        s = new ne("mover", [n, o]);
    } else if (t.below) {
      var c = ko(Qe(t.below, e));
      s = new ne("munder", [n, c]);
    } else
      s = ko(), s = new ne("mover", [n, s]);
    return s;
  }
});
function kw(t, e) {
  var n = zt(t.body, e, !0);
  return Q([t.mclass], n, e);
}
function Cw(t, e) {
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
      body: xt(o),
      isCharacterBox: Rn(o)
    };
  },
  htmlBuilder: kw,
  mathmlBuilder: Cw
});
var ml = (t) => {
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
      mclass: ml(e[0]),
      body: xt(e[1]),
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
    s !== "\\stackrel" ? c = ml(o) : c = "mrel";
    var d = {
      type: "op",
      mode: o.mode,
      limits: !0,
      alwaysHandleSupSub: !0,
      parentIsSupSub: !1,
      symbol: !1,
      suppressBaseShift: s !== "\\stackrel",
      body: xt(o)
    }, m = s === "\\underset" ? {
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
      body: [m],
      isCharacterBox: Rn(m)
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
      mclass: ml(e[0]),
      body: xt(e[0])
    };
  },
  htmlBuilder(t, e) {
    var n = zt(t.body, e, !0), s = Q([t.mclass], n, e);
    return s.style.textShadow = "0.02em 0.01em 0.04px", s;
  },
  mathmlBuilder(t, e) {
    var n = kr(t.body, e), s = new ne("mstyle", n);
    return s.setAttribute("style", "text-shadow: 0.02em 0.01em 0.04px"), s;
  }
});
var Tw = {
  ">": "\\\\cdrightarrow",
  "<": "\\\\cdleftarrow",
  "=": "\\\\cdlongequal",
  A: "\\uparrow",
  V: "\\downarrow",
  "|": "\\Vert",
  ".": "no arrow"
}, Jp = () => ({
  type: "styling",
  body: [],
  mode: "math",
  style: "display",
  resetFont: !0
}), e4 = (t) => t.type === "textord" && t.text === "@", Mw = (t, e) => (t.type === "mathord" || t.type === "atom") && t.text === e;
function Aw(t, e, n) {
  var s = Tw[t];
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
      }, c = n.callFunction("\\Big", [l], []), d = n.callFunction("\\\\cdright", [e[1]], []), m = {
        type: "ordgroup",
        mode: "math",
        body: [o, c, d]
      };
      return n.callFunction("\\\\cdparent", [m], []);
    }
    case "\\\\cdlongequal":
      return n.callFunction("\\\\cdlongequal", [], []);
    case "\\Vert": {
      var v = {
        type: "textord",
        text: "\\Vert",
        mode: "math"
      };
      return n.callFunction("\\Big", [v], []);
    }
    default:
      return {
        type: "textord",
        text: " ",
        mode: "math"
      };
  }
}
function zw(t) {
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
    for (var c = e[l], d = Jp(), m = 0; m < c.length; m++)
      if (!e4(c[m]))
        d.body.push(c[m]);
      else {
        s.push(d), m += 1;
        var v = hl(c[m]).text, y = new Array(2);
        if (y[0] = {
          type: "ordgroup",
          mode: "math",
          body: []
        }, y[1] = {
          type: "ordgroup",
          mode: "math",
          body: []
        }, !"=|.".includes(v)) if ("<>AV".includes(v))
          for (var w = 0; w < 2; w++) {
            for (var k = !0, T = m + 1; T < c.length; T++) {
              if (Mw(c[T], v)) {
                k = !1, m = T;
                break;
              }
              if (e4(c[T]))
                throw new re("Missing a " + v + " character to complete a CD arrow.", c[T]);
              y[w].body.push(c[T]);
            }
            if (k)
              throw new re("Missing a " + v + " character to complete a CD arrow.", c[m]);
          }
        else
          throw new re('Expected one of "<>AV=|." after @', c[m]);
        var z = Aw(v, y, t), P = {
          type: "styling",
          body: [z],
          mode: "math",
          style: "display",
          // CD is always displaystyle.
          resetFont: !0
        };
        s.push(P), d = Jp();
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
    var n = e.havingStyle(e.style.sup()), s = Os(Ue(t.label, n, e), e);
    return s.classes.push("cd-label-" + t.side), s.style.bottom = ae(0.8 - s.depth), s.height = 0, s.depth = 0, s;
  },
  mathmlBuilder(t, e) {
    var n = new ne("mrow", [Qe(t.label, e)]);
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
    var n = Os(Ue(t.fragment, e), e);
    return n.classes.push("cd-vert-arrow"), n;
  },
  mathmlBuilder(t, e) {
    return new ne("mrow", [Qe(t.fragment, e)]);
  }
});
ue({
  type: "textord",
  names: ["\\@char"],
  numArgs: 1,
  allowedInText: !0,
  handler(t, e) {
    var n = t.parser, s = Ie(e[0], "ordgroup"), o = kd(s, "\\@char has non-numeric argument"), l = parseInt(o), c;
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
var Ew = (t, e) => {
  var n = zt(t.body, e.withColor(t.color), !1);
  return In(n);
}, Dw = (t, e) => {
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
    var n = t.parser, s = Ie(e[0], "color-token").color, o = e[1];
    return {
      type: "color",
      mode: n.mode,
      color: s,
      body: xt(o)
    };
  },
  htmlBuilder: Ew,
  mathmlBuilder: Dw
});
ue({
  type: "color",
  names: ["\\color"],
  numArgs: 1,
  allowedInText: !0,
  argTypes: ["color"],
  handler(t, e) {
    var n = t.parser, s = t.breakOnTokenText, o = Ie(e[0], "color-token").color;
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
    var e = t.parser, n = e.gullet.future().text === "[" ? e.parseSizeGroup(!0) : null, s = !e.settings.displayMode || !hr({
      strict: e.settings.strict,
      errorCode: "newLineInDisplayMode",
      errorMsg: "In LaTeX, \\\\ or \\newline does nothing in display mode",
      report: !1
    });
    return {
      type: "cr",
      mode: e.mode,
      newLine: s,
      size: n && Ie(n, "size").value
    };
  },
  // The following builders are called only at the top level,
  // not within tabular/array environments.
  htmlBuilder(t, e) {
    var n = Q(["mspace"], [], e);
    return t.newLine && (n.classes.push("katex-newline"), t.size && (n.style.marginTop = ae(ht(t.size, e)))), n;
  },
  mathmlBuilder(t, e) {
    var n = new ne("mspace");
    return t.newLine && (n.setAttribute("linebreak", "newline"), t.size && n.setAttribute("height", ae(ht(t.size, e)))), n;
  }
});
var E1 = {
  "\\global": "\\global",
  "\\long": "\\\\globallong",
  "\\\\globallong": "\\\\globallong",
  "\\def": "\\gdef",
  "\\gdef": "\\gdef",
  "\\edef": "\\xdef",
  "\\xdef": "\\xdef",
  "\\let": "\\\\globallet",
  "\\futurelet": "\\\\globalfuture"
}, f3 = (t) => {
  var e = t.text;
  if (/^(?:[\\{}$&#^_]|EOF)$/.test(e))
    throw new re("Expected a control sequence", t);
  return e;
}, Pw = (t) => {
  var e = t.gullet.popToken();
  return e.text === "=" && (e = t.gullet.popToken(), e.text === " " && (e = t.gullet.popToken())), e;
}, m3 = (t, e, n, s) => {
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
    if (E1[s.text])
      return (n === "\\global" || n === "\\\\globallong") && (s.text = E1[s.text]), Ie(e.parseFunction(), "internal");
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
    var m = e.gullet.consumeArg(), v = m.tokens;
    return c && v.unshift(c), (n === "\\edef" || n === "\\xdef") && (v = e.gullet.expandTokens(v), v.reverse()), e.gullet.macros.set(o, {
      tokens: v,
      numArgs: l,
      delimiters: d
    }, n === E1[n]), {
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
    var e = t.parser, n = t.funcName, s = f3(e.gullet.popToken());
    e.gullet.consumeSpaces();
    var o = Pw(e);
    return m3(e, s, o, n === "\\\\globallet"), {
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
    var e = t.parser, n = t.funcName, s = f3(e.gullet.popToken()), o = e.gullet.popToken(), l = e.gullet.popToken();
    return m3(e, s, l, n === "\\\\globalfuture"), e.gullet.pushToken(l), e.gullet.pushToken(o), {
      type: "internal",
      mode: e.mode
    };
  }
});
var Oa = function(e, n, s) {
  var o = ot.math[e] && ot.math[e].replace, l = yd(o || e, n, s);
  if (!l)
    throw new Error("Unsupported symbol " + e + " and font size " + n + ".");
  return l;
}, Cd = function(e, n, s, o) {
  var l = s.havingBaseStyle(n), c = Q(o.concat(l.sizingClasses(s)), [e], s), d = l.sizeMultiplier / s.sizeMultiplier;
  return c.height *= d, c.depth *= d, c.maxFontSize = l.sizeMultiplier, c;
}, p3 = function(e, n, s) {
  var o = n.havingBaseStyle(s), l = (1 - n.sizeMultiplier / o.sizeMultiplier) * n.fontMetrics().axisHeight;
  e.classes.push("delimcenter"), e.style.top = ae(l), e.height -= l, e.depth += l;
}, Nw = function(e, n, s, o, l, c) {
  var d = Qt(e, "Main-Regular", l, o), m = Cd(d, n, o, c);
  return p3(m, o, n), m;
}, jw = function(e, n, s, o) {
  return Qt(e, "Size" + n + "-Regular", s, o);
}, v3 = function(e, n, s, o, l, c) {
  var d = jw(e, n, l, o), m = Cd(Q(["delimsizing", "size" + n], [d], o), Ee.TEXT, o, c);
  return s && p3(m, o, Ee.TEXT), m;
}, Rc = function(e, n, s, o) {
  var l;
  n === "Size1-Regular" ? l = "delim-size1" : l = "delim-size4";
  var c = Q(["delimsizinginner", l], [Q([], [Qt(e, n, s, o)])]);
  return {
    type: "elem",
    elem: c
  };
}, Lc = function(e, n, s) {
  var o = ln["Size4-Regular"][e.charCodeAt(0)] ? ln["Size4-Regular"][e.charCodeAt(0)][4] : ln["Size1-Regular"][e.charCodeAt(0)][4], l = new pi("inner", Lx(e, Math.round(1e3 * n))), c = new Nn([l], {
    width: ae(o),
    height: ae(n),
    // Override CSS rule `.katex svg { width: 100% }`
    style: "width:" + ae(o),
    viewBox: "0 0 " + 1e3 * o + " " + Math.round(1e3 * n),
    preserveAspectRatio: "xMinYMin"
  }), d = vi([], [c], s);
  return d.height = n, d.style.height = ae(n), d.style.width = ae(o), {
    type: "elem",
    elem: d
  };
}, D1 = 8e-3, Co = {
  type: "kern",
  size: -1 * D1
}, Rw = /* @__PURE__ */ new Set(["|", "\\lvert", "\\rvert", "\\vert"]), Lw = /* @__PURE__ */ new Set(["\\|", "\\lVert", "\\rVert", "\\Vert"]), g3 = function(e, n, s, o, l, c) {
  var d, m, v, y, w = "", k = 0;
  d = v = y = e, m = null;
  var T = "Size1-Regular";
  e === "\\uparrow" ? v = y = "⏐" : e === "\\Uparrow" ? v = y = "‖" : e === "\\downarrow" ? d = v = "⏐" : e === "\\Downarrow" ? d = v = "‖" : e === "\\updownarrow" ? (d = "\\uparrow", v = "⏐", y = "\\downarrow") : e === "\\Updownarrow" ? (d = "\\Uparrow", v = "‖", y = "\\Downarrow") : Rw.has(e) ? (v = "∣", w = "vert", k = 333) : Lw.has(e) ? (v = "∥", w = "doublevert", k = 556) : e === "[" || e === "\\lbrack" ? (d = "⎡", v = "⎢", y = "⎣", T = "Size4-Regular", w = "lbrack", k = 667) : e === "]" || e === "\\rbrack" ? (d = "⎤", v = "⎥", y = "⎦", T = "Size4-Regular", w = "rbrack", k = 667) : e === "\\lfloor" || e === "⌊" ? (v = d = "⎢", y = "⎣", T = "Size4-Regular", w = "lfloor", k = 667) : e === "\\lceil" || e === "⌈" ? (d = "⎡", v = y = "⎢", T = "Size4-Regular", w = "lceil", k = 667) : e === "\\rfloor" || e === "⌋" ? (v = d = "⎥", y = "⎦", T = "Size4-Regular", w = "rfloor", k = 667) : e === "\\rceil" || e === "⌉" ? (d = "⎤", v = y = "⎥", T = "Size4-Regular", w = "rceil", k = 667) : e === "(" || e === "\\lparen" ? (d = "⎛", v = "⎜", y = "⎝", T = "Size4-Regular", w = "lparen", k = 875) : e === ")" || e === "\\rparen" ? (d = "⎞", v = "⎟", y = "⎠", T = "Size4-Regular", w = "rparen", k = 875) : e === "\\{" || e === "\\lbrace" ? (d = "⎧", m = "⎨", y = "⎩", v = "⎪", T = "Size4-Regular") : e === "\\}" || e === "\\rbrace" ? (d = "⎫", m = "⎬", y = "⎭", v = "⎪", T = "Size4-Regular") : e === "\\lgroup" || e === "⟮" ? (d = "⎧", y = "⎩", v = "⎪", T = "Size4-Regular") : e === "\\rgroup" || e === "⟯" ? (d = "⎫", y = "⎭", v = "⎪", T = "Size4-Regular") : e === "\\lmoustache" || e === "⎰" ? (d = "⎧", y = "⎭", v = "⎪", T = "Size4-Regular") : (e === "\\rmoustache" || e === "⎱") && (d = "⎫", y = "⎩", v = "⎪", T = "Size4-Regular");
  var z = Oa(d, T, l), P = z.height + z.depth, D = Oa(v, T, l), q = D.height + D.depth, H = Oa(y, T, l), U = H.height + H.depth, _ = 0, Z = 1;
  if (m !== null) {
    var ee = Oa(m, T, l);
    _ = ee.height + ee.depth, Z = 2;
  }
  var L = P + U + _, O = Math.max(0, Math.ceil((n - L) / (Z * q))), se = L + O * Z * q, le = o.fontMetrics().axisHeight;
  s && (le *= o.sizeMultiplier);
  var De = se / 2 - le, Me = [];
  if (w.length > 0) {
    var Pe = se - P - U, Ve = Math.round(se * 1e3), qe = Ix(w, Math.round(Pe * 1e3)), Ge = new pi(w, qe), ke = ae(k / 1e3), te = ae(Ve / 1e3), pe = new Nn([Ge], {
      width: ke,
      height: te,
      viewBox: "0 0 " + k + " " + Ve
    }), oe = vi([], [pe], o);
    oe.height = Ve / 1e3, oe.style.width = ke, oe.style.height = te, Me.push({
      type: "elem",
      elem: oe
    });
  } else {
    if (Me.push(Rc(y, T, l, o)), Me.push(Co), m === null) {
      var I = se - P - U + 2 * D1;
      Me.push(Lc(v, I, o));
    } else {
      var W = (se - P - U - _) / 2 + 2 * D1;
      Me.push(Lc(v, W, o)), Me.push(Co), Me.push(Rc(m, T, l, o)), Me.push(Co), Me.push(Lc(v, W, o));
    }
    Me.push(Co), Me.push(Rc(d, T, l, o));
  }
  var xe = o.havingBaseStyle(Ee.TEXT), ze = We({
    positionType: "bottom",
    positionData: De,
    children: Me
  });
  return Cd(Q(["delimsizing", "mult"], [ze], xe), Ee.TEXT, o, c);
}, Ic = 80, Bc = 0.08, Oc = function(e, n, s, o, l) {
  var c = Rx(e, o, s), d = new pi(e, c), m = new Nn([d], {
    // Note: 1000:1 ratio of viewBox to document em width.
    width: "400em",
    height: ae(n),
    viewBox: "0 0 400000 " + s,
    preserveAspectRatio: "xMinYMin slice"
  });
  return vi(["hide-tail"], [m], l);
}, Iw = function(e, n) {
  var s = n.havingBaseSizing(), o = S3("\\surd", e * s.sizeMultiplier, b3, s), l = s.sizeMultiplier, c = Math.max(0, n.minRuleThickness - n.fontMetrics().sqrtRuleThickness), d, m, v, y, w;
  return o.type === "small" ? (y = 1e3 + 1e3 * c + Ic, e < 1 ? l = 1 : e < 1.4 && (l = 0.7), m = (1 + c + Bc) / l, v = (1 + c) / l, d = Oc("sqrtMain", m, y, c, n), d.style.minWidth = "0.853em", w = 0.833 / l) : o.type === "large" ? (y = (1e3 + Ic) * Ha[o.size], v = (Ha[o.size] + c) / l, m = (Ha[o.size] + c + Bc) / l, d = Oc("sqrtSize" + o.size, m, y, c, n), d.style.minWidth = "1.02em", w = 1 / l) : (m = e + c + Bc, v = e + c, y = Math.floor(1e3 * e + c) + Ic, d = Oc("sqrtTall", m, y, c, n), d.style.minWidth = "0.742em", w = 1.056), d.height = v, d.style.height = ae(m), {
    span: d,
    advanceWidth: w,
    // Calculate the actual line width.
    // This actually should depend on the chosen font -- e.g. \boldmath
    // should use the thicker surd symbols from e.g. KaTeX_Main-Bold, and
    // have thicker rules.
    ruleWidth: (n.fontMetrics().sqrtRuleThickness + c) * l
  };
}, y3 = /* @__PURE__ */ new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "⌊", "⌋", "\\lceil", "\\rceil", "⌈", "⌉", "\\surd"]), Bw = /* @__PURE__ */ new Set(["\\uparrow", "\\downarrow", "\\updownarrow", "\\Uparrow", "\\Downarrow", "\\Updownarrow", "|", "\\|", "\\vert", "\\Vert", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "⟮", "⟯", "\\lmoustache", "\\rmoustache", "⎰", "⎱"]), x3 = /* @__PURE__ */ new Set(["<", ">", "\\langle", "\\rangle", "/", "\\backslash", "\\lt", "\\gt"]), Ha = [0, 1.2, 1.8, 2.4, 3], w3 = function(e, n, s, o, l) {
  if (e === "<" || e === "\\lt" || e === "⟨" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "⟩") && (e = "\\rangle"), y3.has(e) || x3.has(e))
    return v3(e, n, !1, s, o, l);
  if (Bw.has(e))
    return g3(e, Ha[n], !1, s, o, l);
  throw new re("Illegal delimiter: '" + e + "'");
}, Ow = [{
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
}], Fw = [{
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
}], b3 = [{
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
}], Vw = function(e) {
  if (e.type === "small")
    return "Main-Regular";
  if (e.type === "large")
    return "Size" + e.size + "-Regular";
  if (e.type === "stack")
    return "Size4-Regular";
  var n = e.type;
  throw new Error("Add support for delim type '" + n + "' here.");
}, S3 = function(e, n, s, o) {
  for (var l = Math.min(2, 3 - o.style.size), c = l; c < s.length; c++) {
    var d = s[c];
    if (d.type === "stack")
      break;
    var m = Oa(e, Vw(d), "math"), v = m.height + m.depth;
    if (d.type === "small") {
      var y = o.havingBaseStyle(d.style);
      v *= y.sizeMultiplier;
    }
    if (v > n)
      return d;
  }
  return s[s.length - 1];
}, P1 = function(e, n, s, o, l, c) {
  e === "<" || e === "\\lt" || e === "⟨" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "⟩") && (e = "\\rangle");
  var d;
  x3.has(e) ? d = Ow : y3.has(e) ? d = b3 : d = Fw;
  var m = S3(e, n, d, o);
  return m.type === "small" ? Nw(e, m.style, s, o, l, c) : m.type === "large" ? v3(e, m.size, s, o, l, c) : g3(e, n, s, o, l, c);
}, Fc = function(e, n, s, o, l, c) {
  var d = o.fontMetrics().axisHeight * o.sizeMultiplier, m = 901, v = 5 / o.fontMetrics().ptPerEm, y = Math.max(n - d, s + d), w = Math.max(
    // In real TeX, calculations are done using integral values which are
    // 65536 per pt, or 655360 per em. So, the division here truncates in
    // TeX but doesn't here, producing different results. If we wanted to
    // exactly match TeX's calculation, we could do
    //   Math.floor(655360 * maxDistFromAxis / 500) *
    //    delimiterFactor / 655360
    // (To see the difference, compare
    //    x^{x^{\left(\rule{0.1em}{0.68em}\right)}}
    // in TeX and KaTeX)
    y / 500 * m,
    2 * y - v
  );
  return P1(e, w, !0, o, l, c);
}, t4 = {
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
}, qw = /* @__PURE__ */ new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "⌊", "⌋", "\\lceil", "\\rceil", "⌈", "⌉", "<", ">", "\\langle", "⟨", "\\rangle", "⟩", "\\lt", "\\gt", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "⟮", "⟯", "\\lmoustache", "\\rmoustache", "⎰", "⎱", "/", "\\backslash", "|", "\\vert", "\\|", "\\Vert", "\\uparrow", "\\Uparrow", "\\downarrow", "\\Downarrow", "\\updownarrow", "\\Updownarrow", "."]);
function r4(t) {
  return "isMiddle" in t;
}
function pl(t, e) {
  var n = fl(t);
  if (n && qw.has(n.text))
    return n;
  throw n ? new re("Invalid delimiter '" + n.text + "' after '" + e.funcName + "'", t) : new re("Invalid delimiter type '" + t.type + "'", t);
}
ue({
  type: "delimsizing",
  names: ["\\bigl", "\\Bigl", "\\biggl", "\\Biggl", "\\bigr", "\\Bigr", "\\biggr", "\\Biggr", "\\bigm", "\\Bigm", "\\biggm", "\\Biggm", "\\big", "\\Big", "\\bigg", "\\Bigg"],
  numArgs: 1,
  argTypes: ["primitive"],
  handler: (t, e) => {
    var n = pl(e0(e[0]), t);
    return {
      type: "delimsizing",
      mode: t.parser.mode,
      size: t4[t.funcName].size,
      mclass: t4[t.funcName].mclass,
      delim: n.text
    };
  },
  htmlBuilder: (t, e) => t.delim === "." ? Q([t.mclass]) : w3(t.delim, t.size, e, t.mode, [t.mclass]),
  mathmlBuilder: (t) => {
    var e = [];
    t.delim !== "." && e.push(Or(t.delim, t.mode));
    var n = new ne("mo", e);
    t.mclass === "mopen" || t.mclass === "mclose" ? n.setAttribute("fence", "true") : n.setAttribute("fence", "false"), n.setAttribute("stretchy", "true");
    var s = ae(Ha[t.size]);
    return n.setAttribute("minsize", s), n.setAttribute("maxsize", s), n;
  }
});
function n4(t) {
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
      delim: pl(e[0], t).text,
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
    var n = pl(e[0], t), s = t.parser;
    ++s.leftrightDepth;
    var o = s.parseExpression(!1);
    --s.leftrightDepth, s.expect("\\right", !1);
    var l = Ie(s.parseFunction(), "leftright-right");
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
    n4(t);
    for (var n = zt(t.body, e, !0, ["mopen", "mclose"]), s = 0, o = 0, l = !1, c = 0; c < n.length; c++) {
      var d = n[c];
      r4(d) ? l = !0 : (s = Math.max(n[c].height, s), o = Math.max(n[c].depth, o));
    }
    s *= e.sizeMultiplier, o *= e.sizeMultiplier;
    var m;
    if (t.left === "." ? m = t0(e, ["mopen"]) : m = Fc(t.left, s, o, e, t.mode, ["mopen"]), n.unshift(m), l)
      for (var v = 1; v < n.length; v++) {
        var y = n[v];
        if (r4(y)) {
          var w = y.isMiddle;
          n[v] = Fc(w.delim, s, o, w.options, t.mode, []);
        }
      }
    var k;
    if (t.right === ".")
      k = t0(e, ["mclose"]);
    else {
      var T = t.rightColor ? e.withColor(t.rightColor) : e;
      k = Fc(t.right, s, o, T, t.mode, ["mclose"]);
    }
    return n.push(k), Q(["minner"], n, e);
  },
  mathmlBuilder: (t, e) => {
    n4(t);
    var n = kr(t.body, e);
    if (t.left !== ".") {
      var s = new ne("mo", [Or(t.left, t.mode)]);
      s.setAttribute("fence", "true"), n.unshift(s);
    }
    if (t.right !== ".") {
      var o = new ne("mo", [Or(t.right, t.mode)]);
      o.setAttribute("fence", "true"), t.rightColor && o.setAttribute("mathcolor", t.rightColor), n.push(o);
    }
    return bd(n);
  }
});
ue({
  type: "middle",
  names: ["\\middle"],
  numArgs: 1,
  primitive: !0,
  handler: (t, e) => {
    var n = pl(e[0], t);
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
    return t.delim === "." ? n = t0(e, []) : (n = w3(t.delim, 1, e, t.mode, []), n.isMiddle = {
      delim: t.delim,
      options: e
    }), n;
  },
  mathmlBuilder: (t, e) => {
    var n = t.delim === "\\vert" || t.delim === "|" ? Or("|", "text") : Or(t.delim, t.mode), s = new ne("mo", [n]);
    return s.setAttribute("fence", "true"), s.setAttribute("lspace", "0.05em"), s.setAttribute("rspace", "0.05em"), s;
  }
});
var Hw = (t, e) => {
  var n = Os(Ue(t.body, e), e), s = t.label.slice(1), o = e.sizeMultiplier, l, c, d = Rn(t.body);
  if (s === "sout")
    l = Q(["katex-stretchy", "katex-sout"]), l.height = e.fontMetrics().defaultRuleThickness / o, c = -0.5 * e.fontMetrics().xHeight;
  else if (s === "phase") {
    var m = ht({
      number: 0.6,
      unit: "pt"
    }, e), v = ht({
      number: 0.35,
      unit: "ex"
    }, e), y = e.havingBaseSizing();
    o = o / y.sizeMultiplier;
    var w = n.height + n.depth + m + v;
    n.style.paddingLeft = ae(w / 2 + m);
    var k = Math.floor(1e3 * w * o), T = Nx(k), z = new Nn([new pi("phase", T)], {
      width: "400em",
      height: ae(k / 1e3),
      viewBox: "0 0 400000 " + k,
      preserveAspectRatio: "xMinYMin slice"
    });
    l = vi(["hide-tail"], [z], e), l.style.height = ae(w), c = n.depth + m + v;
  } else {
    /cancel/.test(s) ? d || n.classes.push("cancel-pad") : s === "angl" ? n.classes.push("anglpad") : n.classes.push("boxpad");
    var P, D, q = 0;
    /box/.test(s) ? (q = Math.max(
      e.fontMetrics().fboxrule,
      // default
      e.minRuleThickness
    ), P = e.fontMetrics().fboxsep + (s === "colorbox" ? 0 : q), D = P) : s === "angl" ? (q = Math.max(e.fontMetrics().defaultRuleThickness, e.minRuleThickness), P = 4 * q, D = Math.max(0, 0.25 - n.depth)) : (P = d ? 0.2 : 0, D = P), l = pw(n, s, P, D, e), /fbox|boxed|fcolorbox/.test(s) ? (l.style.borderStyle = "solid", l.style.borderWidth = ae(q)) : s === "angl" && q !== 0.049 && (l.style.borderTopWidth = ae(q), l.style.borderRightWidth = ae(q)), c = n.depth + D, t.backgroundColor && (l.style.backgroundColor = t.backgroundColor, t.borderColor && (l.style.borderColor = t.borderColor));
  }
  var H;
  if (t.backgroundColor)
    H = We({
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
    H = We({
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
}, $w = (t, e) => {
  var n, s = new ne(t.label.includes("colorbox") ? "mpadded" : "menclose", [Qe(t.body, e)]);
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
    var s = t.parser, o = t.funcName, l = Ie(e[0], "color-token").color, c = e[1];
    return {
      type: "enclose",
      mode: s.mode,
      label: o,
      backgroundColor: l,
      body: c
    };
  },
  htmlBuilder: Hw,
  mathmlBuilder: $w
});
ue({
  type: "enclose",
  names: ["\\fcolorbox"],
  numArgs: 3,
  allowedInText: !0,
  argTypes: ["color", "color", "hbox"],
  handler(t, e, n) {
    var s = t.parser, o = t.funcName, l = Ie(e[0], "color-token").color, c = Ie(e[1], "color-token").color, d = e[2];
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
    n.mode === "math" && hr({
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
var k3 = {};
function cn(t) {
  for (var e = t.type, n = t.names, s = t.props, o = t.handler, l = t.htmlBuilder, c = t.mathmlBuilder, d = {
    type: e,
    numArgs: s.numArgs || 0,
    allowedInText: !1,
    numOptionalArgs: 0,
    handler: o
  }, m = 0; m < n.length; ++m)
    k3[n[m]] = d;
  l && (Za[e] = l), c && (Ja[e] = c);
}
var C3 = {};
function C(t, e) {
  C3[t] = e;
}
class dr {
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
    return n ? !e || !e.loc || !n.loc || e.loc.lexer !== n.loc.lexer ? null : new dr(e.loc.lexer, e.loc.start, n.loc.end) : e && e.loc;
  }
}
class wr {
  // used in \noexpand
  constructor(e, n) {
    this.text = void 0, this.loc = void 0, this.noexpand = void 0, this.treatAsRelax = void 0, this.text = e, this.loc = n;
  }
  /**
   * Given a pair of tokens (this and endToken), compute a `Token` encompassing
   * the whole input range enclosed by these two.
   */
  range(e, n) {
    return new wr(n, dr.range(this, e));
  }
}
function i4(t) {
  var e = [];
  t.consumeSpaces();
  var n = t.fetch().text;
  for (n === "\\relax" && (t.consume(), t.consumeSpaces(), n = t.fetch().text); n === "\\hline" || n === "\\hdashline"; )
    t.consume(), e.push(n === "\\hdashline"), t.consumeSpaces(), n = t.fetch().text;
  return e;
}
var vl = (t) => {
  var e = t.parser.settings;
  if (!e.displayMode)
    throw new re("{" + t.envName + "} can be used only in display mode.");
}, _w = /* @__PURE__ */ new Set(["gather", "gather*"]);
function Td(t) {
  if (!t.includes("ed"))
    return !t.includes("*");
}
function xi(t, e, n) {
  var s = e.hskipBeforeAndAfter, o = e.addJot, l = e.cols, c = e.arraystretch, d = e.colSeparationType, m = e.autoTag, v = e.singleRow, y = e.emptySingleRow, w = e.maxNumCols, k = e.leqno;
  if (t.gullet.beginGroup(), v || t.gullet.macros.set("\\cr", "\\\\\\relax"), !c) {
    var T = t.gullet.expandMacroAsText("\\arraystretch");
    if (T == null)
      c = 1;
    else if (c = parseFloat(T), !c || c < 0)
      throw new re("Invalid \\arraystretch: " + T);
  }
  t.gullet.beginGroup();
  var z = [], P = [z], D = [], q = [], H = m != null ? [] : void 0;
  function U() {
    m && t.gullet.macros.set("\\@eqnsw", "1", !0);
  }
  function _() {
    H && (t.gullet.macros.get("\\df@tag") ? (H.push(t.subparse([new wr("\\df@tag")])), t.gullet.macros.set("\\df@tag", void 0, !0)) : H.push(!!m && t.gullet.macros.get("\\@eqnsw") === "1"));
  }
  for (U(), q.push(i4(t)); ; ) {
    var Z = t.parseExpression(!1, v ? "\\end" : "\\\\");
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
    }), z.push(ee);
    var L = t.fetch().text;
    if (L === "&") {
      if (w && z.length === w) {
        if (v || d)
          throw new re("Too many tab characters: &", t.nextToken);
        hr({
          strict: t.settings.strict,
          errorCode: "textEnv",
          errorMsg: "Too few columns specified in the {array} column argument.",
          report: !0
        });
      }
      t.consume();
    } else if (L === "\\end") {
      _(), z.length === 1 && ee.type === "styling" && ee.body.length === 1 && ee.body[0].type === "ordgroup" && ee.body[0].body.length === 0 && (P.length > 1 || !y) && !Array.isArray(H?.[H.length - 1]) && !(m && H?.[H.length - 1] === !0) && P.pop(), q.length < P.length + 1 && q.push([]);
      break;
    } else if (L === "\\\\") {
      t.consume();
      var O = void 0;
      t.gullet.future().text !== " " && (O = t.parseSizeGroup(!0)), D.push(O ? O.value : null), _(), q.push(i4(t)), z = [], P.push(z), U();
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
    leqno: k
  };
}
function Md(t) {
  return t.slice(0, 1) === "d" ? "display" : "text";
}
var dn = function(e, n) {
  var s, o, l = e.body.length, c = e.hLinesBeforeRow, d = 0, m = new Array(l), v = [], y = Math.max(
    // From LaTeX \showthe\arrayrulewidth. Equals 0.04 em.
    n.fontMetrics().arrayRuleWidth,
    n.minRuleThickness
  ), w = 1 / n.fontMetrics().ptPerEm, k = 5 * w;
  if (e.colSeparationType && e.colSeparationType === "small") {
    var T = n.havingStyle(Ee.SCRIPT).sizeMultiplier;
    k = 0.2778 * (T / n.sizeMultiplier);
  }
  var z = e.colSeparationType === "CD" ? ht({
    number: 3,
    unit: "ex"
  }, n) : 12 * w, P = 3 * w, D = e.arraystretch * z, q = 0.7 * D, H = 0.3 * D, U = 0;
  function _(Mr) {
    for (var Vr = 0; Vr < Mr.length; ++Vr)
      Vr > 0 && (U += 0.25), v.push({
        pos: U,
        isDashed: Mr[Vr]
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
      var se = Ue(Z[o], n);
      L < se.depth && (L = se.depth), ee < se.height && (ee = se.height), O.cells[o] = se;
    }
    var le = e.rowGaps[s], De = 0;
    le && (De = ht(le, n), De > 0 && (De += H, L < De && (L = De), De = 0)), e.addJot && s < e.body.length - 1 && (L += P), O.height = ee, O.depth = L, U += ee, O.pos = U, U += L + De, m[s] = O, _(c[s + 1]);
  }
  var Me = U / 2 + n.fontMetrics().axisHeight, Pe = e.cols || [], Ve = [], qe, Ge, ke = [];
  if (e.tags && e.tags.some((Mr) => Mr))
    for (s = 0; s < l; ++s) {
      var te = m[s], pe = te.pos - Me, oe = e.tags[s], I = void 0;
      oe === !0 ? I = Q(["eqn-num"], [], n) : oe === !1 ? I = Q([], [], n) : I = Q([], zt(oe, n, !0), n), I.depth = te.depth, I.height = te.height, ke.push({
        type: "elem",
        elem: I,
        shift: pe
      });
    }
  for (
    o = 0, Ge = 0;
    // Continue while either there are more columns or more column
    // descriptions, so trailing separators don't get lost.
    o < d || Ge < Pe.length;
    ++o, ++Ge
  ) {
    for (var W, xe = Pe[Ge], ze = !0; ((Re = xe) == null ? void 0 : Re.type) === "separator"; ) {
      var Re;
      if (ze || (qe = Q(["arraycolsep"], []), qe.style.width = ae(n.fontMetrics().doubleRuleSep), Ve.push(qe)), xe.separator === "|" || xe.separator === ":") {
        var Oe = xe.separator === "|" ? "solid" : "dashed", je = Q(["vertical-separator"], [], n);
        je.style.height = ae(U), je.style.borderRightWidth = ae(y), je.style.borderRightStyle = Oe, je.style.margin = "0 " + ae(-y / 2);
        var Ae = U - Me;
        Ae && (je.style.verticalAlign = ae(-Ae)), Ve.push(je);
      } else
        throw new re("Invalid separator type: " + xe.separator);
      Ge++, xe = Pe[Ge], ze = !1;
    }
    if (!(o >= d)) {
      var Fe = void 0;
      if (o > 0 || e.hskipBeforeAndAfter) {
        var it, fr;
        Fe = (it = (fr = xe) == null ? void 0 : fr.pregap) != null ? it : k, Fe !== 0 && (qe = Q(["arraycolsep"], []), qe.style.width = ae(Fe), Ve.push(qe));
      }
      var fn = [];
      for (s = 0; s < l; ++s) {
        var tr = m[s], Cr = tr.cells[o];
        if (Cr) {
          var Bn = tr.pos - Me;
          Cr.depth = tr.depth, Cr.height = tr.height, fn.push({
            type: "elem",
            elem: Cr,
            shift: Bn
          });
        }
      }
      var On = We({
        positionType: "individualShift",
        children: fn
      }), Wt = Q(["col-align-" + (((W = xe) == null ? void 0 : W.align) || "c")], [On]);
      if (Ve.push(Wt), o < d - 1 || e.hskipBeforeAndAfter) {
        var Zr, Fr;
        Fe = (Zr = (Fr = xe) == null ? void 0 : Fr.postgap) != null ? Zr : k, Fe !== 0 && (qe = Q(["arraycolsep"], []), qe.style.width = ae(Fe), Ve.push(qe));
      }
    }
  }
  var Gt = Q(["mtable"], Ve);
  if (v.length > 0) {
    for (var Tr = Bs("katex-hline", n, y), wi = Bs("katex-hdashline", n, y), Jr = [{
      type: "elem",
      elem: Gt,
      shift: 0
    }]; v.length > 0; ) {
      var bi = v.pop(), mn = bi.pos - Me;
      bi.isDashed ? Jr.push({
        type: "elem",
        elem: wi,
        shift: mn
      }) : Jr.push({
        type: "elem",
        elem: Tr,
        shift: mn
      });
    }
    Gt = We({
      positionType: "individualShift",
      children: Jr
    });
  }
  if (ke.length === 0)
    return Q(["mord"], [Gt], n);
  var Si = We({
    positionType: "individualShift",
    children: ke
  }), ki = Q(["katex-tag"], [Si], n);
  return In([Gt, ki]);
}, Uw = {
  c: "center ",
  l: "left ",
  r: "right "
}, hn = function(e, n) {
  for (var s = [], o = new ne("mtd", [], ["mtr-glue"]), l = new ne("mtd", [], ["mml-eqn-num"]), c = 0; c < e.body.length; c++) {
    for (var d = e.body[c], m = [], v = 0; v < d.length; v++)
      m.push(new ne("mtd", [Qe(d[v], n)]));
    e.tags && e.tags[c] && (m.unshift(o), m.push(o), e.leqno ? m.unshift(l) : m.push(l)), s.push(new ne("mtr", m));
  }
  var y = new ne("mtable", s), w = e.arraystretch === 0.5 ? 0.1 : 0.16 + e.arraystretch - 1 + (e.addJot ? 0.09 : 0);
  y.setAttribute("rowspacing", ae(w));
  var k = "", T = "";
  if (e.cols && e.cols.length > 0) {
    var z = e.cols, P = "", D = !1, q = 0, H = z.length;
    z[0].type === "separator" && (k += "top ", q = 1), z[z.length - 1].type === "separator" && (k += "bottom ", H -= 1);
    for (var U = q; U < H; U++) {
      var _ = z[U];
      _.type === "align" ? (T += Uw[_.align], D && (P += "none "), D = !0) : _.type === "separator" && D && (P += _.separator === "|" ? "solid " : "dashed ", D = !1);
    }
    y.setAttribute("columnalign", T.trim()), /[sd]/.test(P) && y.setAttribute("columnlines", P.trim());
  }
  if (e.colSeparationType === "align") {
    for (var Z = e.cols || [], ee = "", L = 1; L < Z.length; L++)
      ee += L % 2 ? "0em " : "1em ";
    y.setAttribute("columnspacing", ee.trim());
  } else e.colSeparationType === "alignat" || e.colSeparationType === "gather" ? y.setAttribute("columnspacing", "0em") : e.colSeparationType === "small" ? y.setAttribute("columnspacing", "0.2778em") : e.colSeparationType === "CD" ? y.setAttribute("columnspacing", "0.5em") : y.setAttribute("columnspacing", "1em");
  var O = "", se = e.hLinesBeforeRow;
  k += se[0].length > 0 ? "left " : "", k += se[se.length - 1].length > 0 ? "right " : "";
  for (var le = 1; le < se.length - 1; le++)
    O += se[le].length === 0 ? "none " : se[le][0] ? "dashed " : "solid ";
  return /[sd]/.test(O) && y.setAttribute("rowlines", O.trim()), k !== "" && (y = new ne("menclose", [y]), y.setAttribute("notation", k.trim())), e.arraystretch && e.arraystretch < 1 && (y = new ne("mstyle", [y]), y.setAttribute("scriptlevel", "1")), y;
}, T3 = function(e, n) {
  e.envName.includes("ed") || vl(e);
  var s = [], o = e.envName === "split", l = xi(e.parser, {
    cols: s,
    addJot: !0,
    autoTag: o ? void 0 : Td(e.envName),
    emptySingleRow: !0,
    colSeparationType: e.envName.includes("at") ? "alignat" : "align",
    maxNumCols: o ? 2 : void 0,
    leqno: e.parser.settings.leqno
  }, "display"), c = 0, d = 0, m = {
    type: "ordgroup",
    mode: e.mode,
    body: []
  };
  if (n[0] && n[0].type === "ordgroup") {
    var v = "Number of columns should be a positive integer", y = kd(n[0], v);
    if (!/^[0-9]+$/.test(y) || Number(y) < 1)
      throw new re(v, n[0]);
    c = Number(y), d = c * 2;
  }
  var w = !d;
  l.body.forEach(function(P) {
    for (var D = 1; D < P.length; D += 2) {
      var q = Ie(P[D], "styling"), H = Ie(q.body[0], "ordgroup");
      H.body.unshift(m);
    }
    if (w)
      d < P.length && (d = P.length);
    else {
      var U = P.length / 2;
      if (c < U)
        throw new re("Too many math in a row: " + ("expected " + c + ", but got " + U), P[0]);
    }
  });
  for (var k = 0; k < d; ++k) {
    var T = "r", z = 0;
    k % 2 === 1 ? T = "l" : k > 0 && w && (z = 1), s[k] = {
      type: "align",
      align: T,
      pregap: z,
      postgap: 0
    };
  }
  return l.colSeparationType = w ? "align" : "alignat", l;
};
cn({
  type: "array",
  names: ["array", "darray"],
  props: {
    numArgs: 1
  },
  handler(t, e) {
    var n = fl(e[0]), s = n ? [e[0]] : Ie(e[0], "ordgroup").body, o = s.map(function(c) {
      var d = hl(c), m = d.text;
      if ("lcr".includes(m))
        return {
          type: "align",
          align: m
        };
      if (m === "|")
        return {
          type: "separator",
          separator: "|"
        };
      if (m === ":")
        return {
          type: "separator",
          separator: ":"
        };
      throw new re("Unknown column alignment: " + m, c);
    }), l = {
      cols: o,
      hskipBeforeAndAfter: !0,
      // \@preamble in lttab.dtx
      maxNumCols: o.length
    };
    return xi(t.parser, l, Md(t.envName));
  },
  htmlBuilder: dn,
  mathmlBuilder: hn
});
cn({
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
    var l = xi(t.parser, s, Md(t.envName)), c = Math.max(0, ...l.body.map((d) => d.length));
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
  htmlBuilder: dn,
  mathmlBuilder: hn
});
cn({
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
  htmlBuilder: dn,
  mathmlBuilder: hn
});
cn({
  type: "array",
  names: ["subarray"],
  props: {
    numArgs: 1
  },
  handler(t, e) {
    var n = fl(e[0]), s = n ? [e[0]] : Ie(e[0], "ordgroup").body, o = s.map(function(d) {
      var m = hl(d), v = m.text;
      if ("lc".includes(v))
        return {
          type: "align",
          align: v
        };
      throw new re("Unknown column alignment: " + v, d);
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
  htmlBuilder: dn,
  mathmlBuilder: hn
});
cn({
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
    }, n = xi(t.parser, e, Md(t.envName));
    return {
      type: "leftright",
      mode: t.mode,
      body: [n],
      left: t.envName.includes("r") ? "." : "\\{",
      right: t.envName.includes("r") ? "\\}" : ".",
      rightColor: void 0
    };
  },
  htmlBuilder: dn,
  mathmlBuilder: hn
});
cn({
  type: "array",
  names: ["align", "align*", "aligned", "split"],
  props: {
    numArgs: 0
  },
  handler: T3,
  htmlBuilder: dn,
  mathmlBuilder: hn
});
cn({
  type: "array",
  names: ["gathered", "gather", "gather*"],
  props: {
    numArgs: 0
  },
  handler(t) {
    _w.has(t.envName) && vl(t);
    var e = {
      cols: [{
        type: "align",
        align: "c"
      }],
      addJot: !0,
      colSeparationType: "gather",
      autoTag: Td(t.envName),
      emptySingleRow: !0,
      leqno: t.parser.settings.leqno
    };
    return xi(t.parser, e, "display");
  },
  htmlBuilder: dn,
  mathmlBuilder: hn
});
cn({
  type: "array",
  names: ["alignat", "alignat*", "alignedat"],
  props: {
    numArgs: 1
  },
  handler: T3,
  htmlBuilder: dn,
  mathmlBuilder: hn
});
cn({
  type: "array",
  names: ["equation", "equation*"],
  props: {
    numArgs: 0
  },
  handler(t) {
    vl(t);
    var e = {
      autoTag: Td(t.envName),
      emptySingleRow: !0,
      singleRow: !0,
      maxNumCols: 1,
      leqno: t.parser.settings.leqno
    };
    return xi(t.parser, e, "display");
  },
  htmlBuilder: dn,
  mathmlBuilder: hn
});
cn({
  type: "array",
  names: ["CD"],
  props: {
    numArgs: 0
  },
  handler(t) {
    return vl(t), zw(t.parser);
  },
  htmlBuilder: dn,
  mathmlBuilder: hn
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
var s4 = k3;
ue({
  type: "environment",
  names: ["\\begin", "\\end"],
  numArgs: 1,
  argTypes: ["text"],
  handler(t, e) {
    var n = t.parser, s = t.funcName, o = e[0];
    if (o.type !== "ordgroup")
      throw new re("Invalid environment name", o);
    var l = kd(o, "Environment name should contain only text characters and spaces", !0);
    if (s === "\\begin") {
      if (!Object.prototype.hasOwnProperty.call(s4, l))
        throw new re("No such environment: " + l, o);
      var c = s4[l], d = n.parseArguments("\\begin{" + l + "}", c), m = d.args, v = d.optArgs, y = {
        mode: n.mode,
        envName: l,
        parser: n
      }, w = c.handler(y, m, v);
      n.expect("\\end", !1);
      var k = n.nextToken, T = Ie(n.parseFunction(), "environment");
      if (T.name !== l)
        throw new re("Mismatch: \\begin{" + l + "} matched by \\end{" + T.name + "}", k);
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
var Ww = (t, e) => {
  var n = t.font, s = e.withFont(n);
  return Ue(t.body, s);
}, Gw = (t, e) => {
  var n = t.font, s = e.withFont(n);
  return Qe(t.body, s);
}, a4 = {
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
    var n = t.parser, s = t.funcName, o = e0(e[0]), l = s in a4 ? a4[s] : s;
    return {
      type: "font",
      mode: n.mode,
      font: l.slice(1),
      body: o
    };
  },
  htmlBuilder: Ww,
  mathmlBuilder: Gw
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
      mclass: ml(s),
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
var Yw = (t, e) => {
  var n = e.style, s = n.fracNum(), o = n.fracDen(), l;
  l = e.havingStyle(s);
  var c = Ue(t.numer, l, e);
  if (t.continued) {
    var d = 8.5 / e.fontMetrics().ptPerEm, m = 3.5 / e.fontMetrics().ptPerEm;
    c.height = c.height < d ? d : c.height, c.depth = c.depth < m ? m : c.depth;
  }
  l = e.havingStyle(o);
  var v = Ue(t.denom, l, e), y, w, k;
  t.hasBarLine ? (t.barSize ? (w = ht(t.barSize, e), y = Bs("frac-line", e, w)) : y = Bs("frac-line", e), w = y.height, k = y.height) : (y = null, w = 0, k = e.fontMetrics().defaultRuleThickness);
  var T, z, P;
  n.size === Ee.DISPLAY.size ? (T = e.fontMetrics().num1, w > 0 ? z = 3 * k : z = 7 * k, P = e.fontMetrics().denom1) : (w > 0 ? (T = e.fontMetrics().num2, z = k) : (T = e.fontMetrics().num3, z = 3 * k), P = e.fontMetrics().denom2);
  var D;
  if (y) {
    var H = e.fontMetrics().axisHeight;
    T - c.depth - (H + 0.5 * w) < z && (T += z - (T - c.depth - (H + 0.5 * w))), H - 0.5 * w - (v.height - P) < z && (P += z - (H - 0.5 * w - (v.height - P)));
    var U = -(H - 0.5 * w);
    D = We({
      positionType: "individualShift",
      children: [{
        type: "elem",
        elem: v,
        shift: P
      }, {
        type: "elem",
        elem: y,
        shift: U
      }, {
        type: "elem",
        elem: c,
        shift: -T
      }]
    });
  } else {
    var q = T - c.depth - (v.height - P);
    q < z && (T += 0.5 * (z - q), P += 0.5 * (z - q)), D = We({
      positionType: "individualShift",
      children: [{
        type: "elem",
        elem: v,
        shift: P
      }, {
        type: "elem",
        elem: c,
        shift: -T
      }]
    });
  }
  l = e.havingStyle(n), D.height *= l.sizeMultiplier / e.sizeMultiplier, D.depth *= l.sizeMultiplier / e.sizeMultiplier;
  var _;
  n.size === Ee.DISPLAY.size ? _ = e.fontMetrics().delim1 : n.size === Ee.SCRIPTSCRIPT.size ? _ = e.havingStyle(Ee.SCRIPT).fontMetrics().delim2 : _ = e.fontMetrics().delim2;
  var Z, ee;
  return t.leftDelim == null ? Z = t0(e, ["mopen"]) : Z = P1(t.leftDelim, _, !0, e.havingStyle(n), t.mode, ["mopen"]), t.continued ? ee = Q([]) : t.rightDelim == null ? ee = t0(e, ["mclose"]) : ee = P1(t.rightDelim, _, !0, e.havingStyle(n), t.mode, ["mclose"]), Q(["mord"].concat(l.sizingClasses(e)), [Z, Q(["mfrac"], [D]), ee], e);
}, Kw = (t, e) => {
  var n = new ne("mfrac", [Qe(t.numer, e), Qe(t.denom, e)]);
  if (!t.hasBarLine)
    n.setAttribute("linethickness", "0px");
  else if (t.barSize) {
    var s = ht(t.barSize, e);
    n.setAttribute("linethickness", ae(s));
  }
  if (t.leftDelim != null || t.rightDelim != null) {
    var o = [];
    if (t.leftDelim != null) {
      var l = new ne("mo", [new wt(t.leftDelim.replace("\\", ""))]);
      l.setAttribute("fence", "true"), o.push(l);
    }
    if (o.push(n), t.rightDelim != null) {
      var c = new ne("mo", [new wt(t.rightDelim.replace("\\", ""))]);
      c.setAttribute("fence", "true"), o.push(c);
    }
    return bd(o);
  }
  return n;
}, M3 = (t, e) => {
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
    var n = t.parser, s = t.funcName, o = e[0], l = e[1], c, d = null, m = null;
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
        c = !1, d = "(", m = ")";
        break;
      case "\\\\bracefrac":
        c = !1, d = "\\{", m = "\\}";
        break;
      case "\\\\brackfrac":
        c = !1, d = "[", m = "]";
        break;
      default:
        throw new Error("Unrecognized genfrac command");
    }
    var v = s === "\\cfrac", y = null;
    return v || s.startsWith("\\d") ? y = "display" : s.startsWith("\\t") && (y = "text"), M3({
      type: "genfrac",
      mode: n.mode,
      numer: o,
      denom: l,
      continued: v,
      hasBarLine: c,
      leftDelim: d,
      rightDelim: m,
      barSize: null
    }, y);
  },
  htmlBuilder: Yw,
  mathmlBuilder: Kw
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
var o4 = ["display", "text", "script", "scriptscript"], l4 = function(e) {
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
    var n = t.parser, s = e[4], o = e[5], l = e0(e[0]), c = l.type === "atom" && l.family === "open" ? l4(l.text) : null, d = e0(e[1]), m = d.type === "atom" && d.family === "close" ? l4(d.text) : null, v = Ie(e[2], "size"), y, w = null;
    v.isBlank ? y = !0 : (w = v.value, y = w.number > 0);
    var k = null, T = e[3];
    if (T.type === "ordgroup") {
      if (T.body.length > 0) {
        var z = Ie(T.body[0], "textord");
        k = o4[Number(z.text)];
      }
    } else
      T = Ie(T, "textord"), k = o4[Number(T.text)];
    return M3({
      type: "genfrac",
      mode: n.mode,
      numer: s,
      denom: o,
      continued: !1,
      hasBarLine: y,
      barSize: w,
      leftDelim: c,
      rightDelim: m
    }, k);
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
      size: Ie(e[0], "size").value,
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
    var s = e[0], o = Ie(e[1], "infix").size;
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
var A3 = (t, e) => {
  var n = e.style, s, o;
  t.type === "supsub" ? (s = t.sup ? Ue(t.sup, e.havingStyle(n.sup()), e) : Ue(t.sub, e.havingStyle(n.sub()), e), o = Ie(t.base, "horizBrace")) : o = Ie(t, "horizBrace");
  var l = Ue(o.base, e.havingBaseStyle(Ee.DISPLAY)), c = dl(o, e), d;
  if (o.isOver ? d = We({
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
  }) : d = We({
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
    var m = Q(["minner", o.isOver ? "mover" : "munder"], [d], e);
    o.isOver ? d = We({
      positionType: "firstBaseline",
      children: [{
        type: "elem",
        elem: m
      }, {
        type: "kern",
        size: 0.2
      }, {
        type: "elem",
        elem: s
      }]
    }) : d = We({
      positionType: "bottom",
      positionData: m.depth + 0.2 + s.height + s.depth,
      children: [{
        type: "elem",
        elem: s
      }, {
        type: "kern",
        size: 0.2
      }, {
        type: "elem",
        elem: m
      }]
    });
  }
  return Q(["minner", o.isOver ? "mover" : "munder"], [d], e);
}, Xw = (t, e) => {
  var n = cl(t.label);
  return new ne(t.isOver ? "mover" : "munder", [Qe(t.base, e), n]);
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
  htmlBuilder: A3,
  mathmlBuilder: Xw
});
ue({
  type: "href",
  names: ["\\href"],
  numArgs: 2,
  argTypes: ["url", "original"],
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.parser, s = e[1], o = Ie(e[0], "url").url;
    return n.settings.isTrusted({
      command: "\\href",
      url: o
    }) ? {
      type: "href",
      mode: n.mode,
      href: o,
      body: xt(s)
    } : n.formatUnsupportedCmd("\\href");
  },
  htmlBuilder: (t, e) => {
    var n = zt(t.body, e, !1);
    return Zx(t.href, [], n, e);
  },
  mathmlBuilder: (t, e) => {
    var n = gi(t.body, e);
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
    var n = t.parser, s = Ie(e[0], "url").url;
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
      body: xt(d)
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
      body: xt(e[0])
    };
  },
  htmlBuilder(t, e) {
    var n = zt(t.body, e.withFont(""), !1);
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
    var o = Ie(e[0], "raw").string, l = e[1];
    n.settings.strict && hr({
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
        for (var m = "{,}", v = [], y = "", w = 0; w < o.length; w++)
          o.startsWith(m, w) ? (y += ",", w += m.length - 1) : o[w] === "," ? (v.push(y), y = "") : y += o[w];
        v.push(y);
        for (var k = 0; k < v.length; k++) {
          var T = v[k], z = T.indexOf("=");
          if (z < 0)
            throw new re("\\htmlData key/value '" + T + "' missing equals sign");
          var P = T.slice(0, z), D = T.slice(z + 1);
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
      body: xt(l)
    } : n.formatUnsupportedCmd(s);
  },
  htmlBuilder: (t, e) => {
    var n = zt(t.body, e, !1), s = ["enclosing"];
    t.attributes.class && s.push(...t.attributes.class.trim().split(/\s+/));
    var o = Q(s, n, e);
    for (var l of Object.entries(t.attributes)) {
      var c = l[0], d = l[1];
      c !== "class" && o.setAttribute(c, d);
    }
    return o;
  },
  mathmlBuilder: (t, e) => gi(t.body, e)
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
      html: xt(e[0]),
      mathml: xt(e[1])
    };
  },
  htmlBuilder: (t, e) => {
    var n = zt(t.html, e, !1);
    return In(n);
  },
  mathmlBuilder: (t, e) => gi(t.mathml, e)
});
var Vc = function(e) {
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
  if (!X5(s))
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
      for (var m = Ie(n[0], "raw").string, v = m.split(","), y = 0; y < v.length; y++) {
        var w = v[y].split("=");
        if (w.length === 2) {
          var k = w[1].trim();
          switch (w[0].trim()) {
            case "alt":
              d = k;
              break;
            case "width":
              o = Vc(k);
              break;
            case "height":
              l = Vc(k);
              break;
            case "totalheight":
              c = Vc(k);
              break;
            default:
              throw new re("Invalid key: '" + w[0] + "' in \\includegraphics.");
          }
        }
      }
    var T = Ie(e[0], "url").url;
    return d === "" && (d = T, d = d.replace(/^.*[\\/]/, ""), d = d.substring(0, d.lastIndexOf("."))), s.settings.isTrusted({
      command: "\\includegraphics",
      url: T
    }) ? {
      type: "includegraphics",
      mode: s.mode,
      alt: d,
      width: o,
      height: l,
      totalheight: c,
      src: T
    } : s.formatUnsupportedCmd("\\includegraphics");
  },
  htmlBuilder: (t, e) => {
    var n = ht(t.height, e), s = 0;
    t.totalheight.number > 0 && (s = ht(t.totalheight, e) - n);
    var o = 0;
    t.width.number > 0 && (o = ht(t.width, e));
    var l = {
      height: ae(n + s)
    };
    o > 0 && (l.width = ae(o)), s > 0 && (l.verticalAlign = ae(-s));
    var c = new Vx(t.src, t.alt, l);
    return c.height = n, c.depth = s, c;
  },
  mathmlBuilder: (t, e) => {
    var n = new ne("mglyph", []);
    n.setAttribute("alt", t.alt);
    var s = ht(t.height, e), o = 0;
    if (t.totalheight.number > 0 && (o = ht(t.totalheight, e) - s, n.setAttribute("valign", ae(-o))), n.setAttribute("height", ae(s + o)), t.width.number > 0) {
      var l = ht(t.width, e);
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
    var n = t.parser, s = t.funcName, o = Ie(e[0], "size");
    if (n.settings.strict) {
      var l = s[1] === "m", c = o.value.unit === "mu";
      l ? (c || hr({
        strict: n.settings.strict,
        errorCode: "mathVsTextUnits",
        errorMsg: "LaTeX's " + s + " supports only mu units, " + ("not " + o.value.unit + " units"),
        report: !0
      }), n.mode !== "math" && hr({
        strict: n.settings.strict,
        errorCode: "mathVsTextUnits",
        errorMsg: "LaTeX's " + s + " works only in math mode",
        report: !0
      })) : c && hr({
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
    return r3(t.dimension, e);
  },
  mathmlBuilder(t, e) {
    var n = ht(t.dimension, e);
    return new l3(n);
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
    t.alignment === "clap" ? (n = Q([], [Ue(t.body, e)]), n = Q(["katex-inner"], [n], e)) : n = Q(["katex-inner"], [Ue(t.body, e)]);
    var s = Q(["katex-fix"], []), o = Q([t.alignment], [n, s], e), l = Q(["katex-strut"]);
    return l.style.height = ae(o.height + o.depth), o.depth && (l.style.verticalAlign = ae(-o.depth)), o.children.unshift(l), o = Q(["katex-thinbox"], [o], e), Q(["mord", "katex-vbox"], [o], e);
  },
  mathmlBuilder: (t, e) => {
    var n = new ne("mpadded", [Qe(t.body, e)]);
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
var u4 = (t, e) => {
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
      display: xt(e[0]),
      text: xt(e[1]),
      script: xt(e[2]),
      scriptscript: xt(e[3])
    };
  },
  htmlBuilder: (t, e) => {
    var n = u4(t, e), s = zt(n, e, !1);
    return In(s);
  },
  mathmlBuilder: (t, e) => {
    var n = u4(t, e);
    return gi(n, e);
  }
});
var z3 = (t, e, n, s, o, l, c) => {
  t = Q([], [t]);
  var d = n && Rn(n), m, v;
  if (e) {
    var y = Ue(e, s.havingStyle(o.sup()), s);
    v = {
      elem: y,
      kern: Math.max(s.fontMetrics().bigOpSpacing1, s.fontMetrics().bigOpSpacing3 - y.depth)
    };
  }
  if (n) {
    var w = Ue(n, s.havingStyle(o.sub()), s);
    m = {
      elem: w,
      kern: Math.max(s.fontMetrics().bigOpSpacing2, s.fontMetrics().bigOpSpacing4 - w.height)
    };
  }
  var k;
  if (v && m) {
    var T = s.fontMetrics().bigOpSpacing5 + m.elem.height + m.elem.depth + m.kern + t.depth + c;
    k = We({
      positionType: "bottom",
      positionData: T,
      children: [{
        type: "kern",
        size: s.fontMetrics().bigOpSpacing5
      }, {
        type: "elem",
        elem: m.elem,
        marginLeft: ae(-l)
      }, {
        type: "kern",
        size: m.kern
      }, {
        type: "elem",
        elem: t
      }, {
        type: "kern",
        size: v.kern
      }, {
        type: "elem",
        elem: v.elem,
        marginLeft: ae(l)
      }, {
        type: "kern",
        size: s.fontMetrics().bigOpSpacing5
      }]
    });
  } else if (m) {
    var z = t.height - c;
    k = We({
      positionType: "top",
      positionData: z,
      children: [{
        type: "kern",
        size: s.fontMetrics().bigOpSpacing5
      }, {
        type: "elem",
        elem: m.elem,
        marginLeft: ae(-l)
      }, {
        type: "kern",
        size: m.kern
      }, {
        type: "elem",
        elem: t
      }]
    });
  } else if (v) {
    var P = t.depth + c;
    k = We({
      positionType: "bottom",
      positionData: P,
      children: [{
        type: "elem",
        elem: t
      }, {
        type: "kern",
        size: v.kern
      }, {
        type: "elem",
        elem: v.elem,
        marginLeft: ae(l)
      }, {
        type: "kern",
        size: s.fontMetrics().bigOpSpacing5
      }]
    });
  } else
    return t;
  var D = [k];
  if (m && l !== 0 && !d) {
    var q = Q(["mspace"], [], s);
    q.style.marginRight = ae(l), D.unshift(q);
  }
  return Q(["mop", "op-limits"], D, s);
}, E3 = /* @__PURE__ */ new Set(["\\smallint"]), D3 = (t, e) => {
  var n, s, o = !1, l;
  t.type === "supsub" ? (n = t.sup, s = t.sub, l = Ie(t.base, "op"), o = !0) : l = Ie(t, "op");
  var c = e.style, d = !1;
  c.size === Ee.DISPLAY.size && l.symbol && !E3.has(l.name) && (d = !0);
  var m, v;
  if (l.symbol) {
    var y = d ? "Size2-Regular" : "Size1-Regular", w = "";
    if ((l.name === "\\oiint" || l.name === "\\oiiint") && (w = l.name.slice(1), l.name = w === "oiint" ? "\\iint" : "\\iiint"), m = Qt(l.name, y, "math", e, ["mop", "op-symbol", d ? "large-op" : "small-op"]), v = m.italic, w.length > 0) {
      var k = i3(w + "Size" + (d ? "2" : "1"), e);
      m = We({
        positionType: "individualShift",
        children: [{
          type: "elem",
          elem: m,
          shift: 0
        }, {
          type: "elem",
          elem: k,
          shift: d ? 0.08 : 0
        }]
      }), l.name = "\\" + w, m.classes.unshift("mop"), m.italic = v;
    }
  } else if (l.body) {
    var T = zt(l.body, e, !0);
    T.length === 1 && T[0] instanceof br ? (m = T[0], m.classes[0] = "mop") : m = Q(["mop"], T, e);
  } else {
    for (var z = [], P = 1; P < l.name.length; P++)
      z.push(xd(l.name[P], l.mode, e));
    m = Q(["mop"], z, e);
  }
  var D = 0, q = 0;
  if ((m instanceof br || l.name === "\\oiint" || l.name === "\\oiiint") && !l.suppressBaseShift) {
    var H;
    D = (m.height - m.depth) / 2 - e.fontMetrics().axisHeight, q = (H = m.italic) != null ? H : 0;
  }
  return o ? z3(m, n, s, e, c, q, D) : (D && (m.style.position = "relative", m.style.top = ae(D)), m);
}, Qw = (t, e) => {
  var n;
  if (t.symbol)
    n = new ne("mo", [Or(t.name, t.mode)]), E3.has(t.name) && n.setAttribute("largeop", "false");
  else if (t.body)
    n = new ne("mo", kr(t.body, e));
  else {
    n = new ne("mi", [new wt(t.name.slice(1))]);
    var s = new ne("mo", [Or("⁡", "text")]);
    t.parentIsSupSub ? n = new ne("mrow", [n, s]) : n = o3([n, s]);
  }
  return n;
}, Zw = {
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
    return o.length === 1 && (o = Zw[o]), {
      type: "op",
      mode: n.mode,
      limits: !0,
      parentIsSupSub: !1,
      symbol: !0,
      name: o
    };
  },
  htmlBuilder: D3,
  mathmlBuilder: Qw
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
      body: xt(s)
    };
  }
});
var Jw = {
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
    return s.length === 1 && (s = Jw[s]), {
      type: "op",
      mode: e.mode,
      limits: !1,
      parentIsSupSub: !1,
      symbol: !0,
      name: s
    };
  }
});
var P3 = (t, e) => {
  var n, s, o = !1, l;
  t.type === "supsub" ? (n = t.sup, s = t.sub, l = Ie(t.base, "operatorname"), o = !0) : l = Ie(t, "operatorname");
  var c;
  if (l.body.length > 0) {
    for (var d = l.body.map((w) => {
      var k = "text" in w ? w.text : void 0;
      return typeof k == "string" ? {
        type: "textord",
        mode: w.mode,
        text: k
      } : w;
    }), m = zt(d, e.withFont("mathrm"), !0), v = 0; v < m.length; v++) {
      var y = m[v];
      y instanceof br && (y.text = y.text.replace(/\u2212/, "-").replace(/\u2217/, "*"));
    }
    c = Q(["mop"], m, e);
  } else
    c = Q(["mop"], [], e);
  return o ? z3(c, n, s, e, e.style, 0, 0) : c;
}, eb = (t, e) => {
  for (var n = kr(t.body, e.withFont("mathrm")), s = !0, o = 0; o < n.length; o++) {
    var l = n[o];
    if (!(l instanceof l3)) if (l instanceof ne)
      switch (l.type) {
        case "mi":
        case "mn":
        case "mspace":
        case "mtext":
          break;
        // Do nothing yet.
        case "mo": {
          var c = l.children[0];
          l.children.length === 1 && c instanceof wt ? c.text = c.text.replace(/\u2212/, "-").replace(/\u2217/, "*") : s = !1;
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
    n = [new wt(d)];
  }
  var m = new ne("mi", n);
  m.setAttribute("mathvariant", "normal");
  var v = new ne("mo", [Or("⁡", "text")]);
  return t.parentIsSupSub ? new ne("mrow", [m, v]) : o3([m, v]);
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
      body: xt(o),
      alwaysHandleSupSub: s === "\\operatornamewithlimits",
      limits: !1,
      parentIsSupSub: !1
    };
  },
  htmlBuilder: P3,
  mathmlBuilder: eb
});
C("\\operatorname", "\\@ifstar\\operatornamewithlimits\\operatorname@");
Qi({
  type: "ordgroup",
  htmlBuilder(t, e) {
    return t.semisimple ? In(zt(t.body, e, !1)) : Q(["mord"], zt(t.body, e, !0), e);
  },
  mathmlBuilder(t, e) {
    return gi(t.body, e, !0);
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
    var n = Ue(t.body, e.havingCrampedStyle()), s = Bs("overline-line", e), o = e.fontMetrics().defaultRuleThickness, l = We({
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
    var n = new ne("mo", [new wt("‾")]);
    n.setAttribute("stretchy", "true");
    var s = new ne("mover", [Qe(t.body, e), n]);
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
      body: xt(s)
    };
  },
  htmlBuilder: (t, e) => {
    var n = zt(t.body, e.withPhantom(), !1);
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
    var n = Q(["katex-inner"], [Ue(t.body, e.withPhantom())]), s = Q(["katex-fix"], []);
    return Q(["mord", "rlap"], [n, s], e);
  },
  mathmlBuilder: (t, e) => {
    var n = kr(xt(t.body), e), s = new ne("mphantom", n), o = new ne("mpadded", [s]);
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
    var n = t.parser, s = Ie(e[0], "size").value, o = e[1];
    return {
      type: "raisebox",
      mode: n.mode,
      dy: s,
      body: o
    };
  },
  htmlBuilder(t, e) {
    var n = Ue(t.body, e), s = ht(t.dy, e);
    return We({
      positionType: "shift",
      positionData: -s,
      children: [{
        type: "elem",
        elem: n
      }]
    });
  },
  mathmlBuilder(t, e) {
    var n = new ne("mpadded", [Qe(t.body, e)]), s = t.dy.number + t.dy.unit;
    return n.setAttribute("voffset", s), n;
  }
});
var N3 = (t, e) => {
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
  handler: N3,
  htmlBuilder(t, e) {
    return Q(["mord", "reflectbox"], [Ue(t.body, e)], e);
  },
  mathmlBuilder(t, e) {
    return Qe(t.body, e);
  }
});
ue({
  type: "reflectbox",
  names: ["\\mathreflectbox"],
  numArgs: 1,
  argTypes: ["math"],
  handler: N3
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
    var s = t.parser, o = n[0], l = Ie(e[0], "size"), c = Ie(e[1], "size");
    return {
      type: "rule",
      mode: s.mode,
      shift: o && Ie(o, "size").value,
      width: l.value,
      height: c.value
    };
  },
  htmlBuilder(t, e) {
    var n = Q(["mord", "katex-rule"], [], e), s = ht(t.width, e), o = ht(t.height, e), l = t.shift ? ht(t.shift, e) : 0;
    return n.style.borderRightWidth = ae(s), n.style.borderTopWidth = ae(o), n.style.bottom = ae(l), n.width = s, n.height = o + l, n.depth = -l, n.maxFontSize = o * 1.125 * e.sizeMultiplier, n;
  },
  mathmlBuilder(t, e) {
    var n = ht(t.width, e), s = ht(t.height, e), o = t.shift ? ht(t.shift, e) : 0, l = e.color && e.getColor() || "black", c = new ne("mspace");
    c.setAttribute("mathbackground", l), c.setAttribute("width", ae(n)), c.setAttribute("height", ae(s));
    var d = new ne("mpadded", [c]);
    return o >= 0 ? d.setAttribute("height", ae(o)) : (d.setAttribute("height", ae(o)), d.setAttribute("depth", ae(-o))), d.setAttribute("voffset", ae(o)), d;
  }
});
function j3(t, e, n) {
  for (var s = zt(t, e, !1), o = e.sizeMultiplier / n.sizeMultiplier, l = 0; l < s.length; l++) {
    var c = s[l].classes.indexOf("katex-sizing");
    c < 0 ? Array.prototype.push.apply(s[l].classes, e.sizingClasses(n)) : s[l].classes[c + 1] === "reset-size" + e.size && (s[l].classes[c + 1] = "reset-size" + n.size), s[l].height *= o, s[l].depth *= o;
  }
  return In(s);
}
var c4 = ["\\tiny", "\\sixptsize", "\\scriptsize", "\\footnotesize", "\\small", "\\normalsize", "\\large", "\\Large", "\\LARGE", "\\huge", "\\Huge"], tb = (t, e) => {
  var n = e.havingSize(t.size);
  return j3(t.body, n, e);
};
ue({
  type: "sizing",
  names: c4,
  numArgs: 0,
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.breakOnTokenText, s = t.funcName, o = t.parser, l = o.parseExpression(!1, n);
    return {
      type: "sizing",
      mode: o.mode,
      // Figure out what size to use based on the list of functions above
      size: c4.indexOf(s) + 1,
      body: l
    };
  },
  htmlBuilder: tb,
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
    var s = t.parser, o = !1, l = !1, c = n[0] && Ie(n[0], "ordgroup");
    if (c)
      for (var d, m = 0; m < c.body.length; ++m) {
        var v = c.body[m];
        if (d = hl(v).text, d === "t")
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
    var n = Q([], [Ue(t.body, e)]);
    if (!t.smashHeight && !t.smashDepth)
      return n;
    if (t.smashHeight && (n.height = 0), t.smashDepth && (n.depth = 0), t.smashHeight && t.smashDepth)
      return Q(["mord", "katex-smash"], [n], e);
    if (n.children)
      for (var s = 0; s < n.children.length; s++)
        t.smashHeight && (n.children[s].height = 0), t.smashDepth && (n.children[s].depth = 0);
    var o = We({
      positionType: "firstBaseline",
      children: [{
        type: "elem",
        elem: n
      }]
    });
    return Q(["mord"], [o], e);
  },
  mathmlBuilder: (t, e) => {
    var n = new ne("mpadded", [Qe(t.body, e)]);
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
    var n = Ue(t.body, e.havingCrampedStyle());
    n.height === 0 && (n.height = e.fontMetrics().xHeight), n = Os(n, e);
    var s = e.fontMetrics(), o = s.defaultRuleThickness, l = o;
    e.style.id < Ee.TEXT.id && (l = e.fontMetrics().xHeight);
    var c = o + l / 4, d = n.height + n.depth + c + o, m = Iw(d, e), v = m.span, y = m.ruleWidth, w = m.advanceWidth, k = v.height - y;
    k > n.height + n.depth + c && (c = (c + k - n.height - n.depth) / 2);
    var T = v.height - n.height - c - y;
    n.style.paddingLeft = ae(w);
    var z = We({
      positionType: "firstBaseline",
      children: [{
        type: "elem",
        elem: n,
        wrapperClasses: ["svg-align"]
      }, {
        type: "kern",
        size: -(n.height + T)
      }, {
        type: "elem",
        elem: v
      }, {
        type: "kern",
        size: y
      }]
    });
    if (t.index) {
      var P = e.havingStyle(Ee.SCRIPTSCRIPT), D = Ue(t.index, P, e), q = 0.6 * (z.height - z.depth), H = We({
        positionType: "shift",
        positionData: -q,
        children: [{
          type: "elem",
          elem: D
        }]
      }), U = Q(["katex-root"], [H]);
      return Q(["mord", "sqrt"], [U, z], e);
    } else
      return Q(["mord", "sqrt"], [z], e);
  },
  mathmlBuilder(t, e) {
    var n = t.body, s = t.index;
    return s ? new ne("mroot", [Qe(n, e), Qe(s, e)]) : new ne("msqrt", [Qe(n, e)]);
  }
});
var N1 = {
  display: Ee.DISPLAY,
  text: Ee.TEXT,
  script: Ee.SCRIPT,
  scriptscript: Ee.SCRIPTSCRIPT
};
function rb(t) {
  return t in N1;
}
ue({
  type: "styling",
  names: ["\\displaystyle", "\\textstyle", "\\scriptstyle", "\\scriptscriptstyle"],
  numArgs: 0,
  allowedInText: !0,
  primitive: !0,
  handler(t, e) {
    var n = t.breakOnTokenText, s = t.funcName, o = t.parser, l = o.parseExpression(!0, n), c = s.slice(1, s.length - 5);
    if (!rb(c))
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
    var n = N1[t.style], s = e.havingStyle(n);
    return t.resetFont && (s = s.withFont("")), j3(t.body, s, e);
  },
  mathmlBuilder(t, e) {
    var n = N1[t.style], s = e.havingStyle(n);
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
var nb = function(e, n) {
  var s = e.base;
  if (s)
    if (s.type === "op") {
      var o = s.limits && (n.style.size === Ee.DISPLAY.size || s.alwaysHandleSupSub);
      return o ? D3 : null;
    } else if (s.type === "operatorname") {
      var l = s.alwaysHandleSupSub && (n.style.size === Ee.DISPLAY.size || s.limits);
      return l ? P3 : null;
    } else {
      if (s.type === "accent")
        return Rn(s.base) ? h3 : null;
      if (s.type === "horizBrace") {
        var c = !e.sub;
        return c === s.isOver ? A3 : null;
      } else
        return null;
    }
  else return null;
};
Qi({
  type: "supsub",
  htmlBuilder(t, e) {
    var n = nb(t, e);
    if (n)
      return n(t, e);
    var s = t.base, o = t.sup, l = t.sub, c = Ue(s, e), d, m, v = e.fontMetrics(), y = 0, w = 0, k = s && Rn(s);
    if (o) {
      var T = e.havingStyle(e.style.sup());
      d = Ue(o, T, e), k || (y = c.height - T.fontMetrics().supDrop * T.sizeMultiplier / e.sizeMultiplier);
    }
    if (l) {
      var z = e.havingStyle(e.style.sub());
      m = Ue(l, z, e), k || (w = c.depth + z.fontMetrics().subDrop * z.sizeMultiplier / e.sizeMultiplier);
    }
    var P;
    e.style === Ee.DISPLAY ? P = v.sup1 : e.style.cramped ? P = v.sup3 : P = v.sup2;
    var D = e.sizeMultiplier, q = ae(0.5 / v.ptPerEm / D), H = null;
    if (m) {
      var U = t.base && t.base.type === "op" && t.base.name && (t.base.name === "\\oiint" || t.base.name === "\\oiiint");
      if (c instanceof br || U) {
        var _;
        H = ae(-((_ = c.italic) != null ? _ : 0));
      }
    }
    var Z;
    if (d && m) {
      y = Math.max(y, P, d.depth + 0.25 * v.xHeight), w = Math.max(w, v.sub2);
      var ee = v.defaultRuleThickness, L = 4 * ee;
      if (y - d.depth - (m.height - w) < L) {
        w = L - (y - d.depth) + m.height;
        var O = 0.8 * v.xHeight - (y - d.depth);
        O > 0 && (y += O, w -= O);
      }
      var se = [{
        type: "elem",
        elem: m,
        shift: w,
        marginRight: q,
        marginLeft: H
      }, {
        type: "elem",
        elem: d,
        shift: -y,
        marginRight: q
      }];
      Z = We({
        positionType: "individualShift",
        children: se
      });
    } else if (m) {
      w = Math.max(w, v.sub1, m.height - 0.8 * v.xHeight);
      var le = [{
        type: "elem",
        elem: m,
        marginLeft: H,
        marginRight: q
      }];
      Z = We({
        positionType: "shift",
        positionData: w,
        children: le
      });
    } else if (d)
      y = Math.max(y, P, d.depth + 0.25 * v.xHeight), Z = We({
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
    var De = A1(c, "right") || "mord";
    return Q([De], [c, Q(["msupsub"], [Z])], e);
  },
  mathmlBuilder(t, e) {
    var n = !1, s, o;
    t.base && t.base.type === "horizBrace" && (o = !!t.sup, o === t.base.isOver && (n = !0, s = t.base.isOver)), t.base && (t.base.type === "op" || t.base.type === "operatorname") && (t.base.parentIsSupSub = !0);
    var l = [Qe(t.base, e)];
    t.sub && l.push(Qe(t.sub, e)), t.sup && l.push(Qe(t.sup, e));
    var c;
    if (n)
      c = s ? "mover" : "munder";
    else if (t.sub)
      if (t.sup) {
        var v = t.base;
        v && v.type === "op" && v.limits && e.style === Ee.DISPLAY || v && v.type === "operatorname" && v.alwaysHandleSupSub && (e.style === Ee.DISPLAY || v.limits) ? c = "munderover" : c = "msubsup";
      } else {
        var m = t.base;
        m && m.type === "op" && m.limits && (e.style === Ee.DISPLAY || m.alwaysHandleSupSub) || m && m.type === "operatorname" && m.alwaysHandleSupSub && (m.limits || e.style === Ee.DISPLAY) ? c = "munder" : c = "msub";
      }
    else {
      var d = t.base;
      d && d.type === "op" && d.limits && (e.style === Ee.DISPLAY || d.alwaysHandleSupSub) || d && d.type === "operatorname" && d.alwaysHandleSupSub && (d.limits || e.style === Ee.DISPLAY) ? c = "mover" : c = "msup";
    }
    return new ne(c, l);
  }
});
Qi({
  type: "atom",
  htmlBuilder(t, e) {
    return xd(t.text, t.mode, e, ["m" + t.family]);
  },
  mathmlBuilder(t, e) {
    var n = new ne("mo", [Or(t.text, t.mode)]);
    if (t.family === "bin") {
      var s = Sd(t, e);
      s === "bold-italic" && n.setAttribute("mathvariant", s);
    } else t.family === "punct" ? n.setAttribute("separator", "true") : (t.family === "open" || t.family === "close") && n.setAttribute("stretchy", "false");
    return n;
  }
});
var R3 = {
  mi: "italic",
  mn: "normal",
  mtext: "normal"
};
Qi({
  type: "mathord",
  htmlBuilder(t, e) {
    return ul(t, e);
  },
  mathmlBuilder(t, e) {
    var n = new ne("mi", [Or(t.text, t.mode, e)]), s = Sd(t, e) || "italic";
    return s !== R3[n.type] && n.setAttribute("mathvariant", s), n;
  }
});
Qi({
  type: "textord",
  htmlBuilder(t, e) {
    return ul(t, e);
  },
  mathmlBuilder(t, e) {
    var n = Or(t.text, t.mode, e), s = Sd(t, e) || "normal", o;
    return t.mode === "text" ? o = new ne("mtext", [n]) : /[0-9]/.test(t.text) ? o = new ne("mn", [n]) : t.text === "\\prime" ? o = new ne("mo", [n]) : o = new ne("mi", [n]), s !== R3[o.type] && o.setAttribute("mathvariant", s), o;
  }
});
var d4 = /* @__PURE__ */ new Map([["\\nobreak", "nobreak"], ["\\allowbreak", "allowbreak"]]), h4 = /* @__PURE__ */ new Map([[" ", {}], ["\\ ", {}], ["~", {
  className: "nobreak"
}], ["\\space", {}], ["\\nobreakspace", {
  className: "nobreak"
}]]);
Qi({
  type: "spacing",
  htmlBuilder(t, e) {
    var n = h4.get(t.text), s = d4.get(t.text);
    if (n) {
      var o = n.className || "";
      if (t.mode === "text") {
        var l = ul(t, e);
        return l.classes.push(o), l;
      } else
        return Q(["mspace", o], [xd(t.text, t.mode, e)], e);
    } else {
      if (s)
        return Q(["mspace", s], [], e);
      throw new re('Unknown type of space "' + t.text + '"');
    }
  },
  mathmlBuilder(t, e) {
    var n;
    if (h4.has(t.text))
      n = new ne("mtext", [new wt(" ")]);
    else {
      if (d4.has(t.text))
        return new ne("mspace");
      throw new re('Unknown type of space "' + t.text + '"');
    }
    return n;
  }
});
var f4 = () => {
  var t = new ne("mtd", []);
  return t.setAttribute("width", "50%"), t;
};
Qi({
  type: "tag",
  mathmlBuilder(t, e) {
    var n = new ne("mtable", [new ne("mtr", [f4(), new ne("mtd", [gi(t.body, e)]), f4(), new ne("mtd", [gi(t.tag, e)])])]);
    return n.setAttribute("width", "100%"), n;
  }
});
var m4 = {
  "\\text": void 0,
  "\\textrm": "textrm",
  "\\textsf": "textsf",
  "\\texttt": "texttt",
  "\\textnormal": "textrm"
}, p4 = {
  "\\textbf": "textbf",
  "\\textmd": "textmd"
}, ib = {
  "\\textit": "textit",
  "\\textup": "textup"
}, v4 = (t, e) => {
  var n = t.font;
  if (n) {
    if (m4[n])
      return e.withTextFontFamily(m4[n]);
    if (p4[n])
      return e.withTextFontWeight(p4[n]);
    if (n === "\\emph")
      return e.fontShape === "textit" ? e.withTextFontShape("textup") : e.withTextFontShape("textit");
  } else return e;
  return e.withTextFontShape(ib[n]);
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
      body: xt(o),
      font: s
    };
  },
  htmlBuilder(t, e) {
    var n = v4(t, e), s = zt(t.body, n, !0);
    return Q(["mord", "text"], s, n);
  },
  mathmlBuilder(t, e) {
    var n = v4(t, e);
    return gi(t.body, n);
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
    var n = Ue(t.body, e), s = Bs("underline-line", e), o = e.fontMetrics().defaultRuleThickness, l = We({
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
    var n = new ne("mo", [new wt("‾")]);
    n.setAttribute("stretchy", "true");
    var s = new ne("munder", [Qe(t.body, e), n]);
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
    var n = Ue(t.body, e), s = e.fontMetrics().axisHeight, o = 0.5 * (n.height - s - (n.depth + s));
    return We({
      positionType: "shift",
      positionData: o,
      children: [{
        type: "elem",
        elem: n
      }]
    });
  },
  mathmlBuilder(t, e) {
    var n = new ne("mpadded", [Qe(t.body, e)], ["vcenter"]);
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
    for (var n = g4(t), s = [], o = e.havingStyle(e.style.text()), l = 0; l < n.length; l++) {
      var c = n[l];
      c === "~" && (c = "\\textasciitilde"), s.push(Qt(c, "Typewriter-Regular", t.mode, o, ["mord", "texttt"]));
    }
    return Q(["mord", "text"].concat(o.sizingClasses(e)), t3(s), o);
  },
  mathmlBuilder(t, e) {
    var n = new wt(g4(t)), s = new ne("mtext", [n]);
    return s.setAttribute("mathvariant", "monospace"), s;
  }
});
var g4 = (t) => t.body.replace(/ /g, t.star ? "␣" : " "), di = s3, L3 = `[ \r
	]`, sb = "\\\\[a-zA-Z@]+", ab = "\\\\[^\uD800-\uDFFF]", ob = "(" + sb + ")" + L3 + "*", lb = `\\\\(
|[ \r	]+
?)[ \r	]*`, j1 = "[̀-ͯ]", ub = new RegExp(j1 + "+$"), cb = "(" + L3 + "+)|" + // whitespace
(lb + "|") + // \whitespace
"([!-\\[\\]-‧‪-퟿豈-￿]" + // single codepoint
(j1 + "*") + // ...plus accents
"|[\uD800-\uDBFF][\uDC00-\uDFFF]" + // surrogate pair
(j1 + "*") + // ...plus accents
"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5" + // \verb unstarred
("|" + ob) + // \macroName + spaces
("|" + ab + ")");
class y4 {
  constructor(e, n) {
    this.input = void 0, this.settings = void 0, this.tokenRegex = void 0, this.catcodes = void 0, this.input = e, this.settings = n, this.tokenRegex = new RegExp(cb, "g"), this.catcodes = {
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
      return new wr("EOF", new dr(this, n, n));
    var s = this.tokenRegex.exec(e);
    if (s === null || s.index !== n)
      throw new re("Unexpected character: '" + e[n] + "'", new wr(e[n], new dr(this, n, n + 1)));
    var o = s[6] || s[3] || (s[2] ? "\\ " : " ");
    if (this.catcodes[o] === 14) {
      var l = e.indexOf(`
`, this.tokenRegex.lastIndex);
      return l === -1 ? (this.tokenRegex.lastIndex = e.length, hr({
        strict: this.settings.strict,
        errorCode: "commentAtEnd",
        errorMsg: "% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)",
        report: !0
      })) : this.tokenRegex.lastIndex = l + 1, this.lex();
    }
    return new wr(o, new dr(this, n, this.tokenRegex.lastIndex));
  }
}
class db {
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
var hb = C3;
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
var x4 = {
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
    if (s = x4[e.text], s == null || s >= n)
      throw new re("Invalid base-" + n + " digit " + e.text);
    for (var o; (o = x4[t.future().text]) != null && o < n; )
      s *= n, s += o, t.popToken();
  }
  return "\\@char{" + s + "}";
});
var Ad = (t, e, n, s) => {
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
    for (var m = "", v = t.expandNextToken(); v.text !== "]" && v.text !== "EOF"; )
      m += v.text, v = t.expandNextToken();
    if (!m.match(/^\s*[0-9]+\s*$/))
      throw new re("Invalid number of arguments: " + m);
    d = parseInt(m), o = t.consumeArg().tokens;
  }
  return c && s || t.macros.set(l, {
    tokens: o,
    numArgs: d
  }), "";
};
C("\\newcommand", (t) => Ad(t, !1, !0, !1));
C("\\renewcommand", (t) => Ad(t, !0, !1, !1));
C("\\providecommand", (t) => Ad(t, !0, !0, !0));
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
  return console.log(e, t.macros.get(n), di[n], ot.math[n], ot.text[n]), "";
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
var w4 = {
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
}, fb = /* @__PURE__ */ new Set(["bin", "rel"]);
C("\\dots", function(t) {
  var e = "\\dotso", n = t.expandAfterFuture().text;
  return n in w4 ? e = w4[n] : (n.slice(0, 4) === "\\not" || n in ot.math && fb.has(ot.math[n].group)) && (e = "\\dotsb"), e;
});
var zd = {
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
  return e in zd ? "\\ldots\\," : "\\ldots";
});
C("\\dotsc", function(t) {
  var e = t.future().text;
  return e in zd && e !== "," ? "\\ldots\\," : "\\ldots";
});
C("\\cdots", function(t) {
  var e = t.future().text;
  return e in zd ? "\\@cdots\\," : "\\@cdots";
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
var I3 = ae(ln["Main-Regular"][84][1] - 0.7 * ln["Main-Regular"][65][1]);
C("\\LaTeX", "\\textrm{\\html@mathml{" + ("L\\kern-.36em\\raisebox{" + I3 + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{LaTeX}}");
C("\\KaTeX", "\\textrm{\\html@mathml{" + ("K\\kern-.17em\\raisebox{" + I3 + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{KaTeX}}");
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
var B3 = (t) => (e) => {
  var n = e.consumeArg().tokens, s = e.consumeArg().tokens, o = e.consumeArg().tokens, l = e.consumeArg().tokens, c = e.macros.get("|"), d = e.macros.get("\\|");
  e.macros.beginGroup();
  var m = (w) => (k) => {
    t && (k.macros.set("|", c), o.length && k.macros.set("\\|", d));
    var T = w;
    if (!w && o.length) {
      var z = k.future();
      z.text === "|" && (k.popToken(), T = !0);
    }
    return {
      tokens: T ? o : s,
      numArgs: 0
    };
  };
  e.macros.set("|", m(!1)), o.length && e.macros.set("\\|", m(!0));
  var v = e.consumeArg().tokens, y = e.expandTokens([
    ...l,
    ...v,
    ...n
    // reversed
  ]);
  return e.macros.endGroup(), {
    tokens: y.reverse(),
    numArgs: 0
  };
};
C("\\bra@ket", B3(!1));
C("\\bra@set", B3(!0));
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
var O3 = {
  "^": !0,
  // Parser.js
  _: !0,
  // Parser.js
  "\\limits": !0,
  // Parser.js
  "\\nolimits": !0
  // Parser.js
};
class mb {
  constructor(e, n, s) {
    this.settings = void 0, this.expansionCount = void 0, this.lexer = void 0, this.macros = void 0, this.stack = void 0, this.mode = void 0, this.settings = n, this.expansionCount = 0, this.feed(e), this.macros = new db(hb, n.macros), this.mode = s, this.stack = [];
  }
  /**
   * Feed a new input string to the same MacroExpander
   * (with existing macros etc.).
   */
  feed(e) {
    this.lexer = new y4(e, this.settings);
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
    return this.pushToken(new wr("EOF", s.loc)), this.pushTokens(o), new wr("", dr.range(n, s));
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
        var m = l[d];
        if (m.text === "#") {
          if (d === 0)
            throw new re("Incomplete placeholder at end of macro body", m);
          if (m = l[--d], m.text === "#")
            l.splice(d + 1, 1);
          else if (/^[1-9]$/.test(m.text))
            l.splice(d, 2, ...c[+m.text - 1]);
          else
            throw new re("Not a valid argument number", m);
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
    return this.macros.has(e) ? this.expandTokens([new wr(e)]) : void 0;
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
      for (var d = new y4(o, this.settings), m = [], v = d.lex(); v.text !== "EOF"; )
        m.push(v), v = d.lex();
      m.reverse();
      var y = {
        tokens: m,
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
    return this.macros.has(e) || Object.prototype.hasOwnProperty.call(di, e) || Object.prototype.hasOwnProperty.call(ot.math, e) || Object.prototype.hasOwnProperty.call(ot.text, e) || Object.prototype.hasOwnProperty.call(O3, e);
  }
  /**
   * Determine whether a command is expandable.
   */
  isExpandable(e) {
    var n = this.macros.get(e);
    return n != null ? typeof n == "string" || typeof n == "function" || !n.unexpandable : Object.prototype.hasOwnProperty.call(di, e) && !di[e].primitive;
  }
}
var b4 = /^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/, To = Object.freeze({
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
}), qc = {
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
}, S4 = {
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
class gl {
  constructor(e, n) {
    this.mode = void 0, this.gullet = void 0, this.settings = void 0, this.leftrightDepth = void 0, this.nextToken = void 0, this.mode = "math", this.gullet = new mb(e, n, this.mode), this.settings = n, this.leftrightDepth = 0, this.nextToken = null;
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
    this.consume(), this.gullet.pushToken(new wr("}")), this.gullet.pushTokens(e);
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
      if (gl.endOfExpression.has(o.text) || n && o.text === n || e && di[o.text] && di[o.text].infix)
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
      var c, d, m = e.slice(0, n), v = e.slice(n + 1);
      m.length === 1 && m[0].type === "ordgroup" ? c = m[0] : c = {
        type: "ordgroup",
        mode: this.mode,
        body: m
      }, v.length === 1 && v[0].type === "ordgroup" ? d = v[0] : d = {
        type: "ordgroup",
        mode: this.mode,
        body: v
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
      } else if (To[l.text]) {
        var m = b4.test(l.text), v = [];
        for (v.push(new wr(To[l.text])), this.consume(); ; ) {
          var y = this.fetch().text;
          if (!To[y] || b4.test(y) !== m)
            break;
          v.unshift(new wr(To[y])), this.consume();
        }
        var w = this.subparse(v);
        m ? o = {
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
    var c = this.parseArguments(o, l), d = c.args, m = c.optArgs;
    return this.callFunction(o, d, m, s, e);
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
    for (var c = [], d = [], m = 0; m < l; m++) {
      var v, y = (v = n.argTypes) == null ? void 0 : v[m], w = m < o;
      ("primitive" in n && n.primitive && y == null || // \sqrt expands into primitive if optional argument doesn't exist
      n.type === "sqrt" && m === 1 && d[0] == null) && (y = "primitive");
      var k = this.parseGroupOfType("argument to '" + e + "'", y, w);
      if (w)
        d.push(k);
      else if (k != null)
        c.push(k);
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
    if (!X5(l))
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
      var d = this.parseExpression(!1, c), m = this.fetch();
      this.expect(c), this.gullet.endGroup(), l = {
        type: "ordgroup",
        mode: this.mode,
        loc: dr.range(s, m),
        body: d,
        // A group formed by \begingroup...\endgroup is a semi-simple group
        // which doesn't affect spacing in math mode, i.e., is transparent.
        // https://tex.stackexchange.com/questions/1930/when-should-one-
        // use-begingroup-instead-of-bgroup
        semisimple: o === "\\begingroup" || void 0
      };
    } else if (l = this.parseFunction(n, e) || this.parseSymbol(), l == null && o[0] === "\\" && !Object.prototype.hasOwnProperty.call(O3, o)) {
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
              loc: dr.range(o, d),
              text: "---"
            }), n -= 2) : (e.splice(s, 2, {
              type: "textord",
              mode: "text",
              loc: dr.range(o, c),
              text: "--"
            }), n -= 1);
          }
          (l === "'" || l === "`") && c.text === l && (e.splice(s, 2, {
            type: "textord",
            mode: "text",
            loc: dr.range(o, c),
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
    Object.prototype.hasOwnProperty.call(S4, n[0]) && !ot[this.mode][n[0]] && (this.settings.strict && this.mode === "math" && hr({
      strict: this.settings.strict,
      errorCode: "unicodeTextInMathMode",
      errorMsg: 'Accented Unicode text character "' + n[0] + '" used in math mode',
      report: !0,
      token: e
    }), n = S4[n[0]] + n.slice(1));
    var l = ub.exec(n);
    l && (n = n.substring(0, l.index), n === "i" ? n = "ı" : n === "j" && (n = "ȷ"));
    var c;
    if (ot[this.mode][n]) {
      this.settings.strict && this.mode === "math" && x1.includes(n) && hr({
        strict: this.settings.strict,
        errorCode: "unicodeTextInMathMode",
        errorMsg: 'Latin-1/Unicode text character "' + n[0] + '" used in math mode',
        report: !0,
        token: e
      });
      var d = ot[this.mode][n].group, m = dr.range(e), v;
      ww(d) ? v = {
        type: "atom",
        mode: this.mode,
        family: d,
        loc: m,
        text: n
      } : v = {
        type: d,
        mode: this.mode,
        loc: m,
        text: n
      }, c = v;
    } else if (n.charCodeAt(0) >= 128)
      this.settings.strict && (K5(n.charCodeAt(0)) ? this.mode === "math" && hr({
        strict: this.settings.strict,
        errorCode: "unicodeTextInMathMode",
        errorMsg: 'Unicode text character "' + n[0] + '" used in math mode',
        report: !0,
        token: e
      }) : hr({
        strict: this.settings.strict,
        errorCode: "unknownSymbol",
        errorMsg: 'Unrecognized Unicode character "' + n[0] + '"' + (" (" + n.charCodeAt(0) + ")"),
        report: !0,
        token: e
      })), c = {
        type: "textord",
        mode: "text",
        loc: dr.range(e),
        text: n
      };
    else
      return null;
    if (this.consume(), l)
      for (var y = 0; y < l[0].length; y++) {
        var w = l[0][y];
        if (!qc[w])
          throw new re("Unknown accent ' " + w + "'", e);
        var k = qc[w][this.mode] || qc[w].text;
        if (!k)
          throw new re("Accent " + w + " unsupported in " + this.mode + " mode", e);
        c = {
          type: "accent",
          mode: this.mode,
          loc: dr.range(e),
          label: k,
          isStretchy: !1,
          isShifty: !0,
          base: c
        };
      }
    return c;
  }
}
gl.endOfExpression = /* @__PURE__ */ new Set(["}", "\\endgroup", "\\end", "\\right", "&"]);
var Ed = function(e, n) {
  if (!(typeof e == "string" || e instanceof String))
    throw new TypeError("KaTeX can only parse string typed expression");
  var s = new gl(e, n);
  delete s.gullet.macros.current["\\df@tag"];
  var o = s.parse();
  if (delete s.gullet.macros.current["\\current@color"], delete s.gullet.macros.current["\\color"], s.gullet.macros.get("\\df@tag")) {
    if (!n.displayMode)
      throw new re("\\tag works only in display equations");
    o = [{
      type: "tag",
      mode: "text",
      body: o,
      tag: s.subparse([new wr("\\df@tag")])
    }];
  }
  return o;
}, F3 = function(e, n, s) {
  n.textContent = "";
  var o = Dd(e, s).toNode();
  n.appendChild(o);
};
typeof document < "u" && document.compatMode !== "CSS1Compat" && (typeof console < "u" && console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."), F3 = function() {
  throw new re("KaTeX doesn't work in quirks mode.");
});
var pb = function(e, n) {
  var s = Dd(e, n).toMarkup();
  return s;
}, vb = function(e, n) {
  var s = new pd(n);
  return Ed(e, s);
}, V3 = function(e, n, s) {
  if (s.throwOnError || !(e instanceof re))
    throw e;
  var o = Q(["katex-error"], [new br(n)]);
  return o.setAttribute("title", e.toString()), o.setAttribute("style", "color:" + s.errorColor), o;
}, Dd = function(e, n) {
  var s = new pd(n);
  try {
    var o = Ed(e, s);
    return cw(o, e, s);
  } catch (l) {
    return V3(l, e, s);
  }
}, gb = function(e, n) {
  var s = new pd(n);
  try {
    var o = Ed(e, s);
    return dw(o, s);
  } catch (l) {
    return V3(l, e, s);
  }
}, yb = "0.19.0", xb = {
  Span: Hs,
  Anchor: ol,
  SymbolNode: br,
  SvgNode: Nn,
  PathNode: pi,
  LineNode: y1
}, wb = {
  /**
   * Current KaTeX version
   */
  version: yb,
  /**
   * Renders the given LaTeX into an HTML+MathML combination, and adds
   * it as a child to the specified DOM node.
   */
  render: F3,
  /**
   * Renders the given LaTeX into an HTML+MathML combination string,
   * for sending to the client.
   */
  renderToString: pb,
  /**
   * KaTeX error, usually during parsing.
   */
  ParseError: re,
  /**
   * The schema of Settings
   */
  SETTINGS_SCHEMA: p1,
  /**
   * Parses the given LaTeX into KaTeX's internal parse tree structure,
   * without rendering to HTML or MathML.
   *
   * NOTE: This method is not currently recommended for public use.
   * The internal tree representation is unstable and is very likely
   * to change. Use at your own risk.
   */
  __parse: vb,
  /**
   * Renders the given LaTeX into an HTML+MathML internal DOM tree
   * representation, without flattening that representation to a string.
   *
   * NOTE: This method is not currently recommended for public use.
   * The internal tree representation is unstable and is very likely
   * to change. Use at your own risk.
   */
  __renderToDomTree: Dd,
  /**
   * Renders the given LaTeX into an HTML internal DOM tree representation,
   * without MathML and without flattening that representation to a string.
   *
   * NOTE: This method is not currently recommended for public use.
   * The internal tree representation is unstable and is very likely
   * to change. Use at your own risk.
   */
  __renderToHTMLTree: gb,
  /**
   * extends internal font metrics object with a new object
   * each key in the new object represents a font name
  */
  __setFontMetrics: Ux,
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
  __domTree: xb
};
function bb(t) {
  return t === 100 ? "Perfect score. You have this topic completely mastered." : t >= 80 ? "Great work. Review the concepts you missed and you are set." : t >= 60 ? "Good effort. A quick revision will push you higher." : t >= 40 ? "Getting there. Revise the topic once more, then retry." : "Keep going. Study this topic again, then try the quiz.";
}
function Sb({
  topic: t,
  questions: e,
  answers: n,
  onRetry: s,
  onBack: o
}) {
  const l = n.filter((y) => y.correct).length, c = n.filter(
    (y) => y.submitted && !y.correct
  ).length, d = e.length, m = l + c, v = m > 0 ? Math.round(l / m * 100) : 0;
  return /* @__PURE__ */ x.jsxs("div", { className: "quiz-results", children: [
    /* @__PURE__ */ x.jsxs("div", { className: "quiz-results-hero", children: [
      /* @__PURE__ */ x.jsx("div", { className: "quiz-results-icon", children: /* @__PURE__ */ x.jsx(lx, { size: 26 }) }),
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
          "aria-valuenow": v,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          children: /* @__PURE__ */ x.jsx(
            "div",
            {
              className: cr(
                "quiz-progress-fill",
                v >= 60 ? "good" : v >= 40 ? "average" : "low"
              ),
              style: { width: `${v}%` }
            }
          )
        }
      ),
      /* @__PURE__ */ x.jsxs("span", { className: "quiz-score-accuracy", children: [
        "Accuracy: ",
        v,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "quiz-stat-grid", children: [
      /* @__PURE__ */ x.jsxs("div", { className: "quiz-stat", children: [
        /* @__PURE__ */ x.jsx("div", { className: "quiz-stat-icon quiz-stat-icon-correct", children: /* @__PURE__ */ x.jsx(ox, { size: 16 }) }),
        /* @__PURE__ */ x.jsx("span", { className: "quiz-stat-value", children: l }),
        /* @__PURE__ */ x.jsx("span", { className: "quiz-stat-label", children: "Correct" })
      ] }),
      /* @__PURE__ */ x.jsxs("div", { className: "quiz-stat", children: [
        /* @__PURE__ */ x.jsx("div", { className: "quiz-stat-icon quiz-stat-icon-incorrect", children: /* @__PURE__ */ x.jsx(K9, { size: 16 }) }),
        /* @__PURE__ */ x.jsx("span", { className: "quiz-stat-value", children: c }),
        /* @__PURE__ */ x.jsx("span", { className: "quiz-stat-label", children: "Incorrect" })
      ] })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "quiz-performance", children: [
      /* @__PURE__ */ x.jsx(zs, { size: 16 }),
      /* @__PURE__ */ x.jsx("span", { children: bb(v) })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "quiz-actions", children: [
      /* @__PURE__ */ x.jsxs(
        "button",
        {
          type: "button",
          className: "quiz-primary-button",
          onClick: s,
          children: [
            /* @__PURE__ */ x.jsx(md, { size: 16 }),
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
            /* @__PURE__ */ x.jsx(sl, { size: 15 }),
            "Back to Study Mode"
          ]
        }
      )
    ] })
  ] });
}
const Pd = "<<<CAMPUSMATE_QUIZ_END>>>", Qo = 5, q3 = 4, kb = 420, H3 = ["A", "B", "C", "D", "E", "F"];
function Cb(t) {
  return H3[t] ?? String(t + 1);
}
function Tb(t) {
  return [
    `Create a ${Qo}-question multiple-choice quiz about "${t}".`,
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
    `- Exactly ${Qo} questions.`,
    `- Exactly ${q3} options per question.`,
    '- "answer" is the 0-based index of the single correct option.',
    "- Exactly one option is correct.",
    "- Keep questions and options short.",
    "- Cover different parts of the topic.",
    "",
    `After the code block, output this marker on its own line: ${Pd}`
  ].join(`
`);
}
function Mb(t) {
  return t.split(Pd).join("");
}
function Ab(t) {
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
function zb(t) {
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
function Eb(t) {
  if (typeof t == "string") return t.trim();
  if (t && typeof t == "object") {
    const e = t.text;
    if (typeof e == "string") return e.trim();
  }
  return "";
}
function Db(t, e) {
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
    const o = H3.indexOf(
      n.replace(/[).:\s]/g, "").toUpperCase()
    );
    if (o !== -1 && o < e.length) return o;
  }
  return null;
}
function $3(t, e) {
  if (!t || typeof t != "object") return null;
  const n = t, s = typeof n.question == "string" ? n.question.trim() : "", l = (Array.isArray(n.options) ? n.options : []).map(Eb).filter((m) => m.length > 0).slice(0, q3);
  if (s.length === 0 || l.length < 2) return null;
  const c = Db(
    n.answer ?? n.correct ?? n.correctIndex,
    l
  );
  if (c === null) return null;
  const d = typeof n.explanation == "string" ? n.explanation.trim().slice(0, kb) : "";
  return {
    id: `q${e + 1}`,
    text: s,
    options: l.map((m, v) => ({
      text: m,
      isCorrect: v === c
    })),
    explanation: d
  };
}
function Pb(t) {
  if (!Array.isArray(t)) return [];
  const e = [];
  return t.slice(0, Qo).forEach((n, s) => {
    const o = $3(n, s);
    o && e.push(o);
  }), e;
}
function Nb(t) {
  const e = t.indexOf("{"), n = t.lastIndexOf("}");
  if (e === -1 || n <= e) return [];
  try {
    const s = JSON.parse(t.slice(e, n + 1));
    return Pb(s?.questions);
  } catch {
    return [];
  }
}
function jb(t) {
  const e = zb(t);
  if (e === null) return [];
  const n = [];
  return Ab(e).forEach((s, o) => {
    if (!(n.length >= Qo))
      try {
        const l = $3(JSON.parse(s), o);
        l && n.push(l);
      } catch {
      }
  }), n;
}
function Rb(t) {
  if (!t) return null;
  const e = Mb(t), n = [], s = /```(?:json)?\s*([\s\S]*?)```/i.exec(e);
  s?.[1] && n.push(s[1]), n.push(e);
  for (const o of n) {
    const l = Nb(o);
    if (l.length > 0) return l;
    const c = jb(o);
    if (c.length > 0) return c;
  }
  return null;
}
function Lb({
  question: t,
  questionNumber: e,
  questionTotal: n,
  selectedIndex: s,
  submitted: o,
  isLast: l,
  onSelect: c,
  onSubmit: d,
  onNext: m,
  onBack: v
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
    /* @__PURE__ */ x.jsx("div", { className: "quiz-options", children: t.options.map((k, T) => {
      const z = s === T, P = o && k.isCorrect, D = o && z && !k.isCorrect;
      return /* @__PURE__ */ x.jsxs(
        "button",
        {
          type: "button",
          className: cr(
            "quiz-option",
            z && "selected",
            P && "correct",
            D && "incorrect",
            o && "locked"
          ),
          onClick: () => c(T),
          disabled: o,
          children: [
            /* @__PURE__ */ x.jsx("span", { className: "quiz-option-letter", children: P ? /* @__PURE__ */ x.jsx(Pp, { size: 14 }) : D ? /* @__PURE__ */ x.jsx(Ns, { size: 14 }) : Cb(T) }),
            /* @__PURE__ */ x.jsx("span", { className: "quiz-option-text", children: k.text })
          ]
        },
        k.text
      );
    }) }),
    o && /* @__PURE__ */ x.jsxs(
      "div",
      {
        className: cr(
          "quiz-feedback",
          w ? "correct" : "incorrect"
        ),
        children: [
          /* @__PURE__ */ x.jsxs("div", { className: "quiz-feedback-title", children: [
            w ? /* @__PURE__ */ x.jsx(Y9, { size: 16 }) : /* @__PURE__ */ x.jsx($5, { size: 16 }),
            w ? "Correct" : "Not quite"
          ] }),
          !w && /* @__PURE__ */ x.jsxs("div", { className: "quiz-correct-answer", children: [
            "Correct answer:",
            " ",
            /* @__PURE__ */ x.jsx("strong", { children: t.options.find((k) => k.isCorrect)?.text })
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
          onClick: m,
          children: [
            l ? "See Results" : "Next Question",
            /* @__PURE__ */ x.jsx(U9, { size: 16 })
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
            /* @__PURE__ */ x.jsx(Pp, { size: 16 }),
            "Submit Answer"
          ]
        }
      ),
      /* @__PURE__ */ x.jsxs(
        "button",
        {
          type: "button",
          className: "quiz-ghost-button",
          onClick: v,
          children: [
            /* @__PURE__ */ x.jsx(sl, { size: 15 }),
            "Change activity"
          ]
        }
      )
    ] })
  ] });
}
function Ib({ topic: t, onBack: e }) {
  return /* @__PURE__ */ x.jsxs("div", { className: "quiz-status", children: [
    /* @__PURE__ */ x.jsx("div", { className: "quiz-status-icon", children: /* @__PURE__ */ x.jsx(al, { size: 22 }) }),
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
          /* @__PURE__ */ x.jsx(sl, { size: 15 }),
          "Cancel"
        ]
      }
    ) })
  ] });
}
function Bb({
  topic: t,
  message: e,
  onRetry: n,
  onFallback: s,
  onBack: o
}) {
  return /* @__PURE__ */ x.jsxs("div", { className: "quiz-status", children: [
    /* @__PURE__ */ x.jsx("div", { className: "quiz-status-icon quiz-status-icon-error", children: /* @__PURE__ */ x.jsx($5, { size: 22 }) }),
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
            /* @__PURE__ */ x.jsx(md, { size: 16 }),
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
            /* @__PURE__ */ x.jsx(al, { size: 15 }),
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
            /* @__PURE__ */ x.jsx(sl, { size: 15 }),
            "Change activity"
          ]
        }
      )
    ] })
  ] });
}
const Ob = {
  generating: "Preparing questions",
  active: "Answering",
  results: "Results",
  error: "Unavailable"
};
function Fb({
  quiz: t,
  onRetry: e,
  onFallback: n,
  onBack: s,
  onExit: o
}) {
  const l = t.phase === "active", c = t.phase === "results", d = l || c, m = l ? `question-${t.index}` : t.phase;
  return /* @__PURE__ */ x.jsxs(
    yr.div,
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
            /* @__PURE__ */ x.jsx("span", { className: "quiz-fullscreen-mark", children: /* @__PURE__ */ x.jsx(al, { size: 18 }) }),
            /* @__PURE__ */ x.jsxs("div", { className: "quiz-fullscreen-title", children: [
              /* @__PURE__ */ x.jsx("span", { className: "quiz-fullscreen-eyebrow", children: Ob[t.phase] ?? "Quiz" }),
              /* @__PURE__ */ x.jsx("h2", { className: "quiz-fullscreen-topic", children: t.topic })
            ] })
          ] }),
          /* @__PURE__ */ x.jsxs("div", { className: "quiz-fullscreen-header-right", children: [
            d && t.total > 0 && /* @__PURE__ */ x.jsx(
              "div",
              {
                className: "quiz-steps",
                "aria-label": `${t.submittedCount} of ${t.total} answered`,
                children: Array.from({ length: t.total }, (v, y) => {
                  const w = t.answers[y]?.submitted === !0, k = l && y === t.index;
                  return /* @__PURE__ */ x.jsx(
                    "span",
                    {
                      className: cr(
                        "quiz-step",
                        w && "done",
                        k && "current"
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
                children: /* @__PURE__ */ x.jsx(Ns, { size: 18 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ x.jsx("div", { className: "quiz-fullscreen-body", children: /* @__PURE__ */ x.jsx("div", { className: "quiz-fullscreen-inner", children: /* @__PURE__ */ x.jsx(ci, { initial: !1, children: /* @__PURE__ */ x.jsx(
          yr.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -20, pointerEvents: "none" },
            transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
            children: t.phase === "generating" ? /* @__PURE__ */ x.jsx(
              Ib,
              {
                topic: t.topic,
                onBack: s
              }
            ) : t.phase === "error" ? /* @__PURE__ */ x.jsx(
              Bb,
              {
                topic: t.topic,
                message: t.error ?? "CampusMate could not build a quiz for this topic.",
                onRetry: e,
                onFallback: n,
                onBack: s
              }
            ) : t.phase === "results" ? /* @__PURE__ */ x.jsx(
              Sb,
              {
                topic: t.topic,
                questions: t.questions,
                answers: t.answers,
                onRetry: e,
                onBack: s
              }
            ) : t.question ? /* @__PURE__ */ x.jsx(
              Lb,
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
          m
        ) }) }) })
      ]
    }
  );
}
const Vb = 6e4, k4 = "CampusMate could not build a quiz for this topic. Please try again.", C4 = {
  phase: "idle",
  topic: "",
  questions: [],
  index: 0,
  answers: [],
  error: null,
  baseline: 0
};
function qb(t) {
  return Array.from({ length: t }, () => ({
    selectedIndex: null,
    submitted: !1,
    correct: !1
  }));
}
function Hb(t, e) {
  for (let n = t.length - 1; n > e; n -= 1)
    if (t[n]?.role === "assistant") return t[n].content;
  return null;
}
function $b(t) {
  const [e, n] = V.useState(C4), [s, o] = V.useState([]), l = V.useRef(e);
  l.current = e;
  const c = V.useRef(t);
  c.current = t;
  const d = V.useRef(null), m = V.useCallback((L) => {
    const O = Rb(L ?? "");
    return !O || O.length === 0 ? (n((se) => ({
      ...se,
      phase: "error",
      error: k4
    })), !1) : (n((se) => ({
      ...se,
      phase: "active",
      questions: O,
      answers: qb(O.length),
      index: 0,
      error: null
    })), !0);
  }, []), v = V.useCallback((L, O) => {
    d.current = null;
    const se = Tb(L);
    o(
      (le) => le.some((De) => De.baseline === O) ? le : [...le, { baseline: O, prompt: se }]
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
      const se = Hb(
        L,
        O.baseline
      );
      se !== null && (d.current = se, se.includes(Pd) && m(se));
    },
    [m]
  );
  V.useEffect(() => {
    if (e.phase !== "generating") return;
    const L = window.setTimeout(() => {
      if (l.current.phase === "generating") {
        if (d.current) {
          m(d.current);
          return;
        }
        n((O) => ({
          ...O,
          phase: "error",
          error: k4
        }));
      }
    }, Vb);
    return () => window.clearTimeout(L);
  }, [e.phase, m]);
  const w = V.useCallback((L) => {
    n((O) => {
      if (O.phase !== "active") return O;
      const se = O.answers[O.index];
      if (!se || se.submitted) return O;
      const le = [...O.answers];
      return le[O.index] = { ...se, selectedIndex: L }, { ...O, answers: le };
    });
  }, []), k = V.useCallback(() => {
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
  }, []), T = V.useCallback(() => {
    n((L) => L.phase !== "active" ? L : L.index >= L.questions.length - 1 ? { ...L, phase: "results" } : { ...L, index: L.index + 1 });
  }, []), z = V.useCallback((L) => {
    const { topic: O } = l.current;
    O && v(O, L);
  }, [v]), P = V.useCallback(() => {
    n((L) => ({
      ...L,
      phase: "idle",
      questions: [],
      answers: [],
      index: 0,
      error: null
    }));
  }, []), D = V.useCallback(() => {
    d.current = null, n(C4);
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
    startQuiz: v,
    sync: y,
    select: w,
    submit: k,
    next: T,
    retry: z,
    goBack: P,
    reset: D,
    clearRequests: q
  };
}
function _3(t, e, n) {
  return e.some((s) => {
    if (n !== s.baseline && n !== s.baseline + 1)
      return !1;
    const o = t[s.baseline];
    return o !== void 0 && o.role === "user" && o.content === s.prompt;
  });
}
function _b(t, e) {
  return e.length === 0 ? t : t.filter(
    (n, s) => !_3(t, e, s)
  );
}
const R1 = 60 * 1e3, L1 = 60 * R1, T4 = 24 * L1;
function Hc(t, e = 60) {
  const n = (t ?? "").replace(/\s+/g, " ").trim();
  return n.length <= e ? n : n.slice(0, e - 1).trimEnd() + "…";
}
function Ub(t, e) {
  const n = e.trim().toLowerCase();
  return n ? (t ?? "").toLowerCase().includes(n) : !0;
}
function Wb(t, e) {
  return e.trim() ? t.filter((n) => Ub(n.title, e)) : t;
}
function Gb(t, e) {
  if (!t || t <= 0) return "";
  const n = e - t;
  if (n < R1) return "now";
  if (n < L1) return `${Math.floor(n / R1)}m`;
  if (n < T4) return `${Math.floor(n / L1)}h`;
  const s = Math.floor(n / T4);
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
function Yb({
  conversations: t,
  activeConversationId: e,
  search: n,
  now: s,
  locked: o,
  onOpen: l,
  onDelete: c
}) {
  const [d, m] = V.useState(null);
  return t.length === 0 ? /* @__PURE__ */ x.jsx("div", { className: "empty-history", children: n.trim() ? `No conversations match "${n.trim()}".` : "Your conversations will appear here." }) : /* @__PURE__ */ x.jsx("div", { className: "history-list", children: t.map((v) => {
    const y = v.id === e, w = d === v.id;
    return /* @__PURE__ */ x.jsxs(
      "div",
      {
        className: cr("history-row", y && "active"),
        children: [
          /* @__PURE__ */ x.jsxs(
            "button",
            {
              type: "button",
              className: cr(
                "history-item",
                y && "active"
              ),
              onClick: () => l(v.id),
              disabled: o,
              "aria-current": y ? "true" : void 0,
              title: Hc(v.title, 80),
              children: [
                /* @__PURE__ */ x.jsx("span", { className: "history-item-title", children: Hc(v.title) }),
                /* @__PURE__ */ x.jsxs("span", { className: "history-item-meta", children: [
                  /* @__PURE__ */ x.jsx(ex, { size: 11 }),
                  Gb(v.updatedAt, s),
                  v.preview ? /* @__PURE__ */ x.jsx("span", { className: "history-item-preview", children: v.preview }) : null
                ] })
              ]
            }
          ),
          /* @__PURE__ */ x.jsx(
            "button",
            {
              type: "button",
              className: "history-delete",
              "aria-label": `Delete ${Hc(v.title, 80)}`,
              title: "Delete conversation",
              disabled: o,
              onClick: (k) => {
                k.stopPropagation(), m(v.id);
              },
              children: /* @__PURE__ */ x.jsx(m1, { size: 13 })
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
                      onClick: () => m(null),
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ x.jsx(
                    "button",
                    {
                      type: "button",
                      className: "clear-confirm-accept",
                      onClick: () => {
                        m(null), c(v.id);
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
      v.id
    );
  }) });
}
function Kb({
  conversations: t,
  activeConversationId: e,
  search: n,
  now: s,
  locked: o,
  quizActive: l,
  setTriggerValue: c
}) {
  const d = V.useMemo(
    () => Wb(t, n),
    [t, n]
  ), m = V.useCallback(
    (k) => {
      o || !k || k === e || c("open_conversation", { id: k, quizActive: l });
    },
    [o, l, e, c]
  ), v = V.useCallback(() => {
    o || c("new_conversation", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      quizActive: l
    });
  }, [o, l, c]), y = V.useCallback(
    (k) => {
      o || !k || c("delete_conversation", { id: k, quizActive: l });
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
    openConversation: m,
    startNewConversation: v,
    deleteConversation: y,
    clearAllConversations: w
  };
}
const Xb = [
  { label: "AI / ML", prompt: "Explain Machine Learning in simple terms" },
  { label: "Python", prompt: "Give me a simple Python program for binary search" },
  { label: "Exams", prompt: "Explain the OSI model in 5 marks exam POV" },
  { label: "Projects", prompt: "Help me improve my CampusMate AI project" }
], M4 = (t) => `Quiz me on ${t}. Give me one MCQ at a time, wait for my answer, then tell me whether I am correct and continue.`;
function Mo(t) {
  return t.split(
    /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?!\$)[^\n$]+?\$)/g
  ).map((n, s) => {
    const o = n.startsWith("$$") && n.endsWith("$$") || n.startsWith("\\[") && n.endsWith("\\]");
    if (!(o || n.startsWith("$") && n.endsWith("$") && !n.startsWith("$$") || n.startsWith("\\(") && n.endsWith("\\)"))) return /* @__PURE__ */ x.jsx("span", { children: n }, s);
    const c = o ? n.slice(2, -2) : n.startsWith("$") ? n.slice(1, -1) : n.slice(2, -2);
    try {
      const d = wb.renderToString(c.trim(), {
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
  ).map((n, s) => n.startsWith("$$") && n.endsWith("$$") || n.startsWith("\\[") && n.endsWith("\\]") || n.startsWith("\\(") && n.endsWith("\\)") || n.startsWith("$") && n.endsWith("$") && !n.startsWith("$$") ? /* @__PURE__ */ x.jsx("span", { children: Mo(n) }, s) : n.startsWith("**") && n.endsWith("**") && n.length > 4 ? /* @__PURE__ */ x.jsx("strong", { children: Mo(n.slice(2, -2)) }, s) : n.startsWith("*") && n.endsWith("*") && !n.startsWith("**") && n.length > 2 ? /* @__PURE__ */ x.jsx("em", { children: Mo(n.slice(1, -1)) }, s) : n.startsWith("`") && n.endsWith("`") && n.length > 2 ? /* @__PURE__ */ x.jsx("code", { className: "inline-code", children: n.slice(1, -1) }, s) : /* @__PURE__ */ x.jsx("span", { children: Mo(n) }, s));
}
function Qb(t) {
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
      const m = d.match(/^(\d+)\.\s+(.*)$/);
      return m ? /* @__PURE__ */ x.jsxs("span", { className: "markdown-list-item", children: [
        /* @__PURE__ */ x.jsxs("span", { className: "markdown-number", children: [
          m[1],
          "."
        ] }),
        Ms(m[2]),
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
const Zb = 300, Ia = /* @__PURE__ */ new Map();
function Jb(t) {
  const e = Ia.get(t);
  if (e) return e;
  const n = Qb(t);
  if (Ia.set(t, n), Ia.size > Zb) {
    const s = Ia.keys().next().value;
    s !== void 0 && Ia.delete(s);
  }
  return n;
}
function eS(t, e) {
  const s = e / 16e3, o = Math.max(1, Math.round(t.length / s)), l = new Int16Array(o);
  for (let v = 0; v < o; v += 1) {
    const y = Math.min(t.length - 1, Math.floor(v * s)), w = Math.max(-1, Math.min(1, t[y] || 0));
    l[v] = w < 0 ? w * 32768 : w * 32767;
  }
  const c = new Uint8Array(l.buffer);
  let d = "";
  const m = 32768;
  for (let v = 0; v < c.length; v += m)
    d += String.fromCharCode(...c.subarray(v, v + m));
  return btoa(d);
}
function tS(t) {
  const e = atob(t), n = new Uint8Array(e.length);
  for (let s = 0; s < e.length; s += 1)
    n[s] = e.charCodeAt(s);
  return n;
}
function A4(t, e) {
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
const rS = ({
  messages: t,
  profileName: e,
  college: n,
  modelName: s,
  conversations: o,
  activeConversationId: l,
  pending: c,
  voiceClientSecret: d,
  voiceRequestId: m,
  setStateValue: v,
  setTriggerValue: y
}) => {
  const [w, k] = V.useState(!1), [T, z] = V.useState("dark"), [P, D] = V.useState(""), [q, H] = V.useState(null), [U, _] = V.useState(!1), [Z, ee] = V.useState(""), [L, O] = V.useState(!1), [se, le] = V.useState(!1), [De, Me] = V.useState(null), [Pe, Ve] = V.useState(!1), [qe, Ge] = V.useState(""), [ke, te] = V.useState(null), [pe, oe] = V.useState(null), [I, W] = V.useState(null), [xe, ze] = V.useState(!1), [Re, Oe] = V.useState(!1), [je, Ae] = V.useState("idle"), [Fe, it] = V.useState(null), fr = V.useRef(null), fn = V.useRef(!1), tr = V.useRef(!1), Cr = V.useRef(null), Bn = V.useRef(null), On = V.useRef(null), Wt = V.useRef(null), Zr = V.useRef(/* @__PURE__ */ new Set()), Fr = V.useRef(0), Gt = V.useRef(null), Tr = V.useRef(null), [wi, Jr] = V.useState(!1), [bi, mn] = V.useState(!1), [Si, ki] = V.useState(() => Date.now()), Mr = V.useRef(null), Vr = V.useRef(null), Fn = V.useRef(null), Vn = V.useRef(null), a0 = V.useRef(null), _s = V.useRef(
    l
  );
  _s.current = l;
  const vt = c || xe, Zi = V.useRef(!1);
  c && (Zi.current = !0), V.useEffect(() => {
    if (!xe) {
      Zi.current = !1;
      return;
    }
    if (c) return;
    const ve = t[t.length - 1]?.role === "assistant";
    !Zi.current && !ve || (Zi.current = !1, ze(!1));
  }, [xe, c, t]);
  const Us = (G) => {
    const Ye = Array.from(G.clipboardData.items).find((Pt) => Pt.kind === "file");
    if (!Ye) return;
    const He = Ye.getAsFile();
    if (!He) return;
    G.preventDefault();
    const st = 5 * 1024 * 1024;
    if (He.size > st) {
      window.alert("Please choose a file smaller than 5 MB.");
      return;
    }
    const Ne = He.name.toLowerCase(), Je = He.type === "application/pdf" || Ne.endsWith(".pdf"), rr = He.type === "text/plain" || Ne.endsWith(".txt"), qr = He.type === "image/jpeg" || Ne.endsWith(".jpg") || Ne.endsWith(".jpeg"), ft = He.type === "image/png" || Ne.endsWith(".png"), Et = He.type === "image/webp" || Ne.endsWith(".webp");
    if (!Je && !rr && !(qr || ft || Et)) {
      window.alert("Please paste a PDF, TXT, JPG, PNG, or WEBP file.");
      return;
    }
    const Dt = new FileReader();
    Dt.onload = () => {
      const Pt = Dt.result;
      if (typeof Pt != "string") return;
      const Hr = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: He.name || "Pasted file",
        data: Pt,
        type: He.type || (Je ? "application/pdf" : rr ? "text/plain" : qr ? "image/jpeg" : ft ? "image/png" : "image/webp")
      };
      H({
        name: Hr.name,
        data: Hr.data,
        type: Hr.type,
        size: He.size
      }), v("uploaded_file", Hr), y("file_uploaded", Hr), _(!1), setTimeout(() => Vr.current?.focus(), 0);
    }, Dt.readAsDataURL(He);
  }, Ws = () => {
    try {
      fr.current?.close(1e3, "user stopped");
    } catch {
    }
    try {
      On.current?.disconnect();
    } catch {
    }
    On.current = null, fr.current = null, Cr.current?.getTracks().forEach((G) => G.stop()), Cr.current = null;
    try {
      Bn.current?.close();
    } catch {
    }
    Bn.current = null, A4(
      Wt.current,
      Zr.current
    );
    try {
      Wt.current?.close();
    } catch {
    }
    Wt.current = null, Fr.current = 0, Tr.current = null, tr.current = !1, Gt.current = null, Oe(!1), Ae("idle"), it(null);
  }, Gs = () => {
    if (vt || Re) return;
    _(!1), it(null), Ae("connecting");
    try {
      const ve = new AudioContext({ sampleRate: 24e3 });
      Wt.current = ve, ve.resume();
    } catch {
    }
    Oe(!0);
    const G = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    Gt.current = G, y("voice_session_requested", { id: G });
  };
  V.useEffect(() => {
    if (!Re || Gt.current !== m) return;
    if (!d) {
      const Ye = window.setTimeout(() => {
        Gt.current === m && (it("Gemini Live could not be started. Please try Voice Mode again."), Ae("idle"));
      }, 8e3);
      return () => window.clearTimeout(Ye);
    }
    if (Tr.current === d) return;
    let G = !1;
    return (async () => {
      try {
        Tr.current = d;
        const Ye = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: !0,
            noiseSuppression: !0,
            autoGainControl: !0
          }
        });
        if (G) {
          Ye.getTracks().forEach((ft) => ft.stop());
          return;
        }
        Cr.current = Ye;
        const He = Wt.current ?? new AudioContext({ sampleRate: 24e3 });
        Wt.current = He, await He.resume();
        const st = new WebSocket(
          `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=${encodeURIComponent(d)}`
        );
        fr.current = st, st.onopen = () => {
          G || (fn.current = !1, tr.current = !1, st.send(JSON.stringify({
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
        }, st.onmessage = (ft) => {
          try {
            const Et = JSON.parse(ft.data);
            if (Et.setupComplete) {
              fn.current = !0, Ae("thinking"), fr.current?.send(JSON.stringify({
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
            const nr = Et.serverContent;
            if (nr?.interrupted) {
              A4(
                Wt.current,
                Zr.current
              ), Fr.current = 0, Ae("listening");
              return;
            }
            if (nr?.modelTurn?.parts)
              for (const Dt of nr.modelTurn.parts) {
                const Pt = Dt?.inlineData?.data;
                if (!Pt) continue;
                const Hr = tS(Pt), Vt = Math.floor(Hr.byteLength / 2);
                if (Vt <= 0) continue;
                const bl = new DataView(Hr.buffer, Hr.byteOffset, Vt * 2), ts = Wt.current?.createBuffer(
                  1,
                  Vt,
                  24e3
                );
                if (!ts) continue;
                const Sl = ts.getChannelData(0);
                for (let rs = 0; rs < Vt; rs += 1)
                  Sl[rs] = bl.getInt16(rs * 2, !0) / 32768;
                const yn = Wt.current;
                if (!yn) continue;
                const zr = yn.createBufferSource();
                zr.buffer = ts, zr.connect(yn.destination), Zr.current.add(zr);
                const Ai = yn.currentTime, zi = Math.max(Ai + 0.02, Fr.current);
                zr.start(zi), Fr.current = zi + ts.duration, Ae("speaking"), zr.onended = () => {
                  Zr.current.delete(zr);
                  try {
                    zr.disconnect();
                  } catch {
                  }
                };
              }
            nr?.inputTranscription && Ae("thinking"), nr?.turnComplete && (tr.current = !0, Ae("listening")), Et.setupComplete && Ae("listening"), Et.error && (it(
              Et.error.message || "Gemini Live returned an error."
            ), Ae("idle"));
          } catch {
          }
        }, st.onerror = (ft) => {
          G || (console.error("CampusMate Gemini Live WebSocket error:", ft), it("Gemini Live WebSocket error. Open Chrome DevTools â†’ Console for the exact error."), Ae("idle"));
        }, st.onclose = (ft) => {
          G || (console.warn("CampusMate Gemini Live WebSocket closed:", ft.code, ft.reason), ft.code !== 1e3 && (it(
            ft.reason || `Gemini Live connection closed (${ft.code}).`
          ), Ae("idle")));
        };
        const Ne = new AudioContext();
        Bn.current = Ne, await Ne.resume();
        const Je = Ne.createMediaStreamSource(Ye), rr = Ne.createScriptProcessor(4096, 1, 1), qr = Ne.createGain();
        qr.gain.value = 0, rr.onaudioprocess = (ft) => {
          const Et = fr.current;
          if (!fn.current || !tr.current || !Et || Et.readyState !== WebSocket.OPEN) return;
          const nr = ft.inputBuffer.getChannelData(0), Dt = eS(nr, Ne.sampleRate);
          Et.send(JSON.stringify({
            realtimeInput: {
              audio: {
                data: Dt,
                mimeType: "audio/pcm;rate=16000"
              }
            }
          }));
        }, Je.connect(rr), rr.connect(qr), qr.connect(Ne.destination), On.current = rr;
      } catch (Ye) {
        if (G) return;
        console.error("CampusMate Gemini Live voice error:", Ye), it(
          Ye instanceof Error ? Ye.message : "Voice Mode could not start."
        ), Ae("idle");
      }
    })(), () => {
      G = !0;
    };
  }, [d, Re, m, e, n]);
  const Ar = (G) => {
    const ve = G.trim();
    !ve && !q || vt || (D(""), ze(!0), y("submitted_prompt", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      text: ve,
      file_name: q?.name ?? null,
      file_data: q?.data ?? null,
      file_type: q?.type ?? null,
      file_size: q?.size ?? null
    }), H(null), v("uploaded_file", null));
  }, Ze = $b(Ar), pn = Ze.phase !== "idle", vn = V.useMemo(() => {
    const G = [];
    return t.forEach((ve, Ye) => {
      (t[Ye]?.kind === "quiz_internal" || _3(t, Ze.requests, Ye)) && G.push(Ye);
    }), G;
  }, [t, Ze.requests]), qn = vt || pn, {
    visibleConversations: o0,
    openConversation: l0,
    startNewConversation: u0,
    deleteConversation: Ys,
    clearAllConversations: Ks
  } = Kb({
    conversations: o,
    activeConversationId: l,
    search: Z,
    now: Si,
    locked: qn,
    quizActive: pn,
    // Streamlit types `setTriggerValue` against the entire state shape, which
    // is wider than the keys this hook writes, so a direct assignment fails
    // parameter-variance checking. Narrowed once here; the hook only ever
    // writes the names declared in `ConversationTriggerName`.
    setTriggerValue: y
  });
  V.useEffect(() => {
    Mr.current?.scrollIntoView({ behavior: "smooth" });
  }, [t.length]), V.useEffect(() => {
    if (!vt) return;
    const G = window.setInterval(
      () => ki(Date.now()),
      3e4
    );
    return () => window.clearInterval(G);
  }, [vt]);
  const Xs = V.useRef(null);
  V.useEffect(() => {
    if (vt) return;
    const G = t[t.length - 1];
    !G || G.role !== "assistant" || !G.content.trim() || Xs.current !== G.content && (Xs.current = G.content, y("persist_signal", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      quizInternalIndices: vn
    }));
  }, [vt, t, vn, y]);
  const Hn = V.useRef("");
  V.useEffect(() => {
    const G = Ze.requests.map((ve) => ve.baseline).join(",");
    !G || G === Hn.current || (Hn.current = G, y("quiz_context", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      baselines: Ze.requests.map((ve) => ve.baseline)
    }));
  }, [Ze.requests, y]), V.useEffect(() => {
    De && P && !P.startsWith(`${De}: `) && D(`${De}: ${P}`);
  }, [De]);
  const Ci = (G) => {
    const ve = G.target.files?.[0];
    if (!ve) return;
    const Ye = 5 * 1024 * 1024;
    if (ve.size > Ye) {
      window.alert("Please choose a file smaller than 5 MB."), G.target.value = "";
      return;
    }
    const He = ve.name.toLowerCase(), st = ve.type === "application/pdf" || He.endsWith(".pdf"), Ne = ve.type === "text/plain" || He.endsWith(".txt"), Je = ve.type === "image/jpeg" || He.endsWith(".jpg") || He.endsWith(".jpeg"), rr = ve.type === "image/png" || He.endsWith(".png"), qr = ve.type === "image/webp" || He.endsWith(".webp");
    if (!st && !Ne && !(Je || rr || qr)) {
      window.alert("Please choose a PDF, TXT, JPG, PNG, or WEBP file."), G.target.value = "";
      return;
    }
    const Et = new FileReader();
    Et.onload = () => {
      const nr = Et.result;
      if (typeof nr != "string") return;
      const Dt = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: ve.name,
        data: nr,
        type: ve.type || (st ? "application/pdf" : Ne ? "text/plain" : Je ? "image/jpeg" : rr ? "image/png" : "image/webp")
      };
      H({
        name: Dt.name,
        data: Dt.data,
        type: Dt.type,
        size: ve.size
      }), v("uploaded_file", Dt), y("file_uploaded", Dt);
    }, Et.readAsDataURL(ve), G.target.value = "", window.setTimeout(() => {
      Vr.current?.focus();
    }, 0);
  }, Ti = (G) => {
    G.preventDefault(), Ar(P);
  }, yl = () => {
    D(""), ee(""), Me(null), H(null), Ze.clearRequests();
    const G = _s.current;
    if (G) {
      Ys(G);
      return;
    }
    y(
      "clear_requested",
      `${Date.now()}-${Math.random().toString(36).slice(2)}`
    );
  }, Mi = () => {
    D(""), ee(""), Me(null), H(null), Ze.clearRequests(), Ks();
  }, Ji = async (G, ve) => {
    try {
      await navigator.clipboard.writeText(G), oe(ve), window.setTimeout(() => oe(null), 1400);
    } catch {
      oe(null);
    }
  }, es = () => {
    window.speechSynthesis.cancel(), window.speechSynthesis.resume(), W(null);
  }, Qs = (G, ve) => {
    if (!("speechSynthesis" in window)) {
      window.alert("Read Aloud is not supported in this browser.");
      return;
    }
    if (I === ve) {
      es();
      return;
    }
    window.speechSynthesis.cancel(), window.speechSynthesis.resume();
    const Ye = G.replace(/```[\s\S]*?```/g, " Code block omitted. ").replace(/`([^`]+)`/g, "$1").replace(/\$\$[\s\S]*?\$\$/g, " mathematical expression ").replace(/\\\[[\s\S]*?\\\]/g, " mathematical expression ").replace(/\\\([\s\S]*?\\\)/g, " mathematical expression ").replace(/\$[^$]+\$/g, " mathematical expression ").replace(/\*\*(.*?)\*\*/g, "$1").replace(/\*(.*?)\*/g, "$1").replace(/^#{1,6}\s+/gm, "").replace(/^\s*[-*]\s+/gm, "").replace(/^\s*\d+\.\s+/gm, "").replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u20E3]/gu, " ").replace(/([A-Za-z])\1{2,}/g, "$1").replace(/([!?.,])\1+/g, "$1").replace(/\s+/g, " ").trim();
    if (!Ye) return;
    const He = new SpeechSynthesisUtterance(Ye), st = window.speechSynthesis.getVoices(), Ne = st.find((Je) => /Aria.*Natural/i.test(Je.name)) || st.find((Je) => /Jenny.*Natural/i.test(Je.name)) || st.find((Je) => /Ava.*Natural/i.test(Je.name)) || st.find((Je) => /Microsoft.*Aria/i.test(Je.name)) || st.find((Je) => /Microsoft.*Jenny/i.test(Je.name)) || st.find((Je) => /Microsoft.*Ava/i.test(Je.name)) || st.find((Je) => /Google US English/i.test(Je.name)) || st.find((Je) => /^en[-_]US/i.test(Je.lang)) || st.find((Je) => /^en[-_]/i.test(Je.lang));
    Ne && (He.voice = Ne), He.rate = 0.9, He.pitch = 1.08, He.volume = 0.85, He.onstart = () => {
      W(ve);
    }, He.onend = () => {
      W(null);
    }, He.onerror = () => {
      W(null);
    }, W(ve), window.speechSynthesis.speak(He);
  }, xl = (G) => {
    const ve = [...t.slice(0, G)].reverse().find((Ye) => Ye.role === "user");
    ve && Ar(ve.content);
  }, Zs = V.useMemo(
    () => _b(
      t.filter(
        (G) => G.kind !== "quiz_internal"
      ),
      Ze.requests
    ),
    [t, Ze.requests]
  );
  V.useEffect(() => {
    Ze.sync(t);
  }, [t, Ze.sync]);
  const Js = () => {
    Ve(!1), te(null), Ze.reset();
  }, gn = () => {
    Ze.topic && Ge(Ze.topic), Ze.goBack();
  }, c0 = () => {
    const G = qe.trim();
    if (!G || !ke || vt) return;
    const ve = ke, Ye = {
      Learn: `Teach me ${G} step-by-step in simple terms. Explain the concepts clearly and give examples.`,
      Practice: `Help me practice ${G}. Give me questions one at a time and wait for my answer before continuing.`,
      Quiz: M4(G),
      Revise: `Help me revise ${G}. Give me concise revision notes with key points, important terms, and exam-focused information.`
    };
    if (ve === "Quiz") {
      Ze.startQuiz(G, t.length);
      return;
    }
    Ve(!1), Ge(""), te(null), Ar(Ye[ve]);
  }, d0 = () => {
    const G = Ze.topic || qe.trim();
    Ze.reset(), Ve(!1), te(null), Ar(M4(G));
  }, wl = (G) => {
    Me(G), D(`${G}: `);
  }, ea = () => {
    const G = T === "dark" ? "light" : "dark";
    z(G), v("theme", G);
  };
  return V.useEffect(() => () => {
    window.speechSynthesis.cancel();
  }, []), /* @__PURE__ */ x.jsxs("div", { className: cr("campusmate-shell", T), children: [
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
      yr.button,
      {
        type: "button",
        className: "sidebar-backdrop",
        "aria-label": "Close sidebar",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: () => k(!1)
      }
    ) }),
    /* @__PURE__ */ x.jsxs(
      "aside",
      {
        className: cr(
          "sidebar",
          !w && "sidebar-collapsed"
        ),
        children: [
          /* @__PURE__ */ x.jsxs("div", { className: "sidebar-top", children: [
            /* @__PURE__ */ x.jsx("div", { className: "brand-mark", children: /* @__PURE__ */ x.jsx(zs, { size: 18 }) }),
            w && /* @__PURE__ */ x.jsxs("div", { className: "brand-copy", children: [
              /* @__PURE__ */ x.jsx("strong", { children: "CampusMate" }),
              /* @__PURE__ */ x.jsx("span", { children: "AI study companion" })
            ] }),
            /* @__PURE__ */ x.jsx(
              "button",
              {
                className: "icon-button sidebar-toggle",
                onClick: () => k(!w),
                "aria-label": "Toggle sidebar",
                children: w ? /* @__PURE__ */ x.jsx(G9, { size: 17 }) : /* @__PURE__ */ x.jsx(Np, { size: 17 })
              }
            )
          ] }),
          /* @__PURE__ */ x.jsxs(
            "button",
            {
              className: cr(
                "new-chat",
                !w && "icon-only"
              ),
              onClick: u0,
              disabled: qn,
              children: [
                /* @__PURE__ */ x.jsx(ix, { size: 17 }),
                w && /* @__PURE__ */ x.jsx("span", { children: "New chat" })
              ]
            }
          ),
          w && /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
            /* @__PURE__ */ x.jsxs("div", { className: "search-box", children: [
              /* @__PURE__ */ x.jsx(sx, { size: 15 }),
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
                  className: cr(
                    "side-link",
                    "study-mode-link",
                    Pe && "active"
                  ),
                  onClick: () => Ve(!0),
                  children: [
                    /* @__PURE__ */ x.jsx(zs, { size: 16 }),
                    /* @__PURE__ */ x.jsx("span", { children: "Study Mode" })
                  ]
                }
              ),
              [
                [yo, "AI / ML"],
                [Ep, "Exam mode"],
                [Ip, "Viva mode"],
                [X9, "Projects"]
              ].map(([G, ve]) => /* @__PURE__ */ x.jsxs(
                "button",
                {
                  className: cr(
                    "side-link",
                    De === ve && "active"
                  ),
                  onClick: () => wl(ve),
                  children: [
                    /* @__PURE__ */ x.jsx(G, { size: 16 }),
                    /* @__PURE__ */ x.jsx("span", { children: ve })
                  ]
                },
                ve
              ))
            ] }),
            /* @__PURE__ */ x.jsxs("div", { className: "side-section history-section", children: [
              /* @__PURE__ */ x.jsx("div", { className: "section-label", children: "Conversations" }),
              /* @__PURE__ */ x.jsx(
                Yb,
                {
                  conversations: o0,
                  activeConversationId: l,
                  search: Z,
                  now: Si,
                  locked: qn,
                  onOpen: l0,
                  onDelete: Ys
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
                    /* @__PURE__ */ x.jsx("div", { className: "avatar", children: /* @__PURE__ */ x.jsx(Tc, { size: 18 }) }),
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
                      onClick: () => Jr(!1),
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ x.jsx(
                    "button",
                    {
                      className: "clear-confirm-accept",
                      onClick: () => {
                        Jr(!1), yl();
                      },
                      children: "Delete"
                    }
                  )
                ] })
              ] }) : /* @__PURE__ */ x.jsxs(
                "button",
                {
                  className: "side-link",
                  onClick: () => Jr(!0),
                  disabled: qn,
                  children: [
                    /* @__PURE__ */ x.jsx(m1, { size: 16 }),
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
                      onClick: () => mn(!1),
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ x.jsx(
                    "button",
                    {
                      className: "clear-confirm-accept",
                      onClick: () => {
                        mn(!1), Mi();
                      },
                      children: "Delete all"
                    }
                  )
                ] })
              ] }) : /* @__PURE__ */ x.jsxs(
                "button",
                {
                  className: "side-link",
                  onClick: () => mn(!0),
                  disabled: qn || o.length === 0,
                  children: [
                    /* @__PURE__ */ x.jsx(m1, { size: 16 }),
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
                    /* @__PURE__ */ x.jsx(Rp, { size: 16 }),
                    /* @__PURE__ */ x.jsx("span", { children: "Settings" })
                  ]
                }
              )
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ x.jsx(ci, { children: Pe && Ze.phase === "idle" && /* @__PURE__ */ x.jsx(
      yr.div,
      {
        className: "settings-overlay",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: Js,
        children: /* @__PURE__ */ x.jsxs(
          yr.div,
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
                    /* @__PURE__ */ x.jsx(zs, { size: 20 }),
                    /* @__PURE__ */ x.jsx("h2", { children: "Study Mode" })
                  ] }),
                  /* @__PURE__ */ x.jsx("p", { children: "Choose a topic and how you want to study it." })
                ] }),
                /* @__PURE__ */ x.jsx(
                  "button",
                  {
                    className: "icon-button",
                    onClick: Js,
                    "aria-label": "Close Study Mode",
                    children: /* @__PURE__ */ x.jsx(Ns, { size: 18 })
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
                      value: qe,
                      onChange: (G) => Ge(G.target.value),
                      placeholder: "e.g. Decision Trees, OSI Model, Python...",
                      autoFocus: !0
                    }
                  )
                ] }),
                /* @__PURE__ */ x.jsxs("div", { className: "study-mode-field", children: [
                  /* @__PURE__ */ x.jsx("label", { children: "Choose your activity" }),
                  /* @__PURE__ */ x.jsx("div", { className: "study-activity-grid", children: [
                    [Ep, "Learn", "Understand the topic"],
                    [nx, "Practice", "Practice questions"],
                    [al, "Quiz", "Test your knowledge"],
                    [md, "Revise", "Quick revision"]
                  ].map(([G, ve, Ye]) => /* @__PURE__ */ x.jsxs(
                    "button",
                    {
                      type: "button",
                      className: cr(
                        "study-activity-card",
                        ke === ve && "active"
                      ),
                      onClick: () => te(ve),
                      children: [
                        /* @__PURE__ */ x.jsx("span", { className: "study-activity-icon", children: /* @__PURE__ */ x.jsx(G, { size: 20 }) }),
                        /* @__PURE__ */ x.jsx("strong", { children: ve }),
                        /* @__PURE__ */ x.jsx("span", { children: Ye })
                      ]
                    },
                    ve
                  )) })
                ] }),
                /* @__PURE__ */ x.jsxs(
                  "button",
                  {
                    type: "button",
                    className: "study-start-button",
                    disabled: !qe.trim() || !ke || vt,
                    onClick: c0,
                    children: [
                      /* @__PURE__ */ x.jsx(zs, { size: 17 }),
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
    /* @__PURE__ */ x.jsx(ci, { children: Pe && Ze.phase !== "idle" && /* @__PURE__ */ x.jsx(
      Fb,
      {
        quiz: Ze,
        onRetry: () => Ze.retry(t.length),
        onFallback: d0,
        onBack: gn,
        onExit: Js
      }
    ) }),
    /* @__PURE__ */ x.jsx(ci, { children: L && /* @__PURE__ */ x.jsx(
      yr.div,
      {
        className: "settings-overlay",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: () => O(!1),
        children: /* @__PURE__ */ x.jsxs(
          yr.div,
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
                    /* @__PURE__ */ x.jsx(Rp, { size: 20 }),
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
                    children: /* @__PURE__ */ x.jsx(Ns, { size: 18 })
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
                        /* @__PURE__ */ x.jsx("span", { children: T === "dark" ? "Dark mode" : "Light mode" })
                      ] }),
                      /* @__PURE__ */ x.jsx("div", { className: "settings-option-icon", children: T === "dark" ? /* @__PURE__ */ x.jsx(jp, { size: 18 }) : /* @__PURE__ */ x.jsx(Lp, { size: 18 }) })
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
                  /* @__PURE__ */ x.jsx("div", { className: "settings-option-icon", children: /* @__PURE__ */ x.jsx(Dp, { size: 18 }) })
                ] })
              ] }),
              /* @__PURE__ */ x.jsxs("div", { className: "settings-section", children: [
                /* @__PURE__ */ x.jsx("div", { className: "settings-label", children: "PROFILE" }),
                /* @__PURE__ */ x.jsxs("div", { className: "settings-option", children: [
                  /* @__PURE__ */ x.jsxs("div", { className: "settings-option-info", children: [
                    /* @__PURE__ */ x.jsx("strong", { children: e }),
                    /* @__PURE__ */ x.jsx("span", { children: n })
                  ] }),
                  /* @__PURE__ */ x.jsx("div", { className: "settings-option-icon", children: /* @__PURE__ */ x.jsx(Tc, { size: 18 }) })
                ] })
              ] }),
              /* @__PURE__ */ x.jsxs("div", { className: "settings-section", children: [
                /* @__PURE__ */ x.jsx("div", { className: "settings-label", children: "ABOUT" }),
                /* @__PURE__ */ x.jsxs("div", { className: "settings-about", children: [
                  /* @__PURE__ */ x.jsx("div", { className: "settings-about-icon", children: /* @__PURE__ */ x.jsx(zs, { size: 20 }) }),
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
      yr.div,
      {
        className: "settings-overlay",
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: () => le(!1),
        children: /* @__PURE__ */ x.jsxs(
          yr.div,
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
                    /* @__PURE__ */ x.jsx(Tc, { size: 20 }),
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
                    children: /* @__PURE__ */ x.jsx(Ns, { size: 18 })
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
      yr.div,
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
                  onClick: Ws,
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
                  children: /* @__PURE__ */ x.jsx(Ns, { size: 25 })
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
              onClick: () => k(!w),
              "aria-label": "Open menu",
              children: /* @__PURE__ */ x.jsx(J9, { size: 18 })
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
              children: T === "dark" ? /* @__PURE__ */ x.jsx(Lp, { size: 17 }) : /* @__PURE__ */ x.jsx(jp, { size: 17 })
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
          )
        ] })
      ] }),
      /* @__PURE__ */ x.jsx(
        "section",
        {
          className: "chat-area",
          "aria-live": "polite",
          children: Zs.length === 0 ? /* @__PURE__ */ x.jsxs(
            yr.div,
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
                /* @__PURE__ */ x.jsx("div", { className: "hero-orb", children: /* @__PURE__ */ x.jsx(Dp, { size: 30 }) }),
                /* @__PURE__ */ x.jsxs("div", { className: "eyebrow", children: [
                  /* @__PURE__ */ x.jsx(yo, { size: 13 }),
                  "COLLEGE Ã— AI"
                ] }),
                /* @__PURE__ */ x.jsxs("h1", { children: [
                  "What are we building",
                  /* @__PURE__ */ x.jsx("br", {}),
                  /* @__PURE__ */ x.jsx("em", { children: "today, Sufi?" })
                ] }),
                /* @__PURE__ */ x.jsx("p", { children: "Your study buddy for code, exams, projects, AI/ML and everything CS." }),
                /* @__PURE__ */ x.jsx("div", { className: "example-grid", children: Xb.map((G) => /* @__PURE__ */ x.jsxs(
                  "button",
                  {
                    className: "example-card",
                    onClick: () => Ar(G.prompt),
                    disabled: vt,
                    children: [
                      /* @__PURE__ */ x.jsx("span", { className: "example-label", children: G.label }),
                      /* @__PURE__ */ x.jsx("span", { children: G.prompt }),
                      /* @__PURE__ */ x.jsx(Np, { size: 15 })
                    ]
                  },
                  G.label
                )) })
              ]
            }
          ) : /* @__PURE__ */ x.jsxs("div", { className: "messages-wrap", children: [
            /* @__PURE__ */ x.jsx(ci, { initial: !1, children: Zs.map((G, ve) => /* @__PURE__ */ x.jsxs(
              yr.div,
              {
                className: cr(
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
                      className: cr(
                        "message-avatar",
                        G.role === "assistant" ? "ai" : "user"
                      ),
                      children: G.role === "assistant" ? /* @__PURE__ */ x.jsx(yo, { size: 15 }) : "S"
                    }
                  ),
                  /* @__PURE__ */ x.jsxs("div", { className: "message-content", children: [
                    /* @__PURE__ */ x.jsx("div", { className: "message-meta", children: G.role === "assistant" ? "CampusMate" : e }),
                    /* @__PURE__ */ x.jsx("div", { className: "message-text", children: Jb(G.content) }),
                    G.role === "assistant" && /* @__PURE__ */ x.jsxs("div", { className: "message-actions", children: [
                      /* @__PURE__ */ x.jsxs(
                        "button",
                        {
                          onClick: () => Ji(
                            G.content,
                            ve
                          ),
                          children: [
                            /* @__PURE__ */ x.jsx(Q9, { size: 13 }),
                            pe === ve ? "Copied" : "Copy"
                          ]
                        }
                      ),
                      /* @__PURE__ */ x.jsxs(
                        "button",
                        {
                          onClick: () => Qs(G.content, ve),
                          "aria-label": I === ve ? "Stop reading aloud" : "Read response aloud",
                          title: I === ve ? "Stop reading aloud" : "Read aloud",
                          children: [
                            I === ve ? /* @__PURE__ */ x.jsx(cx, { size: 13 }) : /* @__PURE__ */ x.jsx(ux, { size: 13 }),
                            I === ve ? "Stop" : "Read aloud"
                          ]
                        }
                      ),
                      /* @__PURE__ */ x.jsxs(
                        "button",
                        {
                          onClick: () => xl(ve),
                          disabled: vt,
                          children: [
                            /* @__PURE__ */ x.jsx(Ip, { size: 13 }),
                            "Regenerate"
                          ]
                        }
                      )
                    ] })
                  ] })
                ]
              },
              G.id ?? `legacy-${ve}-${G.role}`
            )) }),
            xe && /* @__PURE__ */ x.jsxs(
              yr.div,
              {
                className: "message-row assistant processing-row",
                initial: {
                  opacity: 0
                },
                animate: {
                  opacity: 1
                },
                children: [
                  /* @__PURE__ */ x.jsx("div", { className: "message-avatar ai", children: /* @__PURE__ */ x.jsx(yo, { size: 15 }) }),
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
            /* @__PURE__ */ x.jsx("div", { ref: Mr })
          ] })
        }
      ),
      /* @__PURE__ */ x.jsxs("div", { className: "composer-zone", children: [
        /* @__PURE__ */ x.jsxs(
          "form",
          {
            className: "composer",
            onSubmit: Ti,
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
                  ref: a0,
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
                    /* @__PURE__ */ x.jsx(Mc, { size: 15 }),
                    /* @__PURE__ */ x.jsx("span", { children: q.name }),
                    /* @__PURE__ */ x.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          H(null), v("uploaded_file", null);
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
                      children: /* @__PURE__ */ x.jsx(Mc, { size: 18 })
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
                              _(!1), a0.current?.click();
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
                              /* @__PURE__ */ x.jsx(W9, { size: 16, "aria-hidden": "true" }),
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
                              /* @__PURE__ */ x.jsx(Z9, { size: 16, "aria-hidden": "true" }),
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
                              /* @__PURE__ */ x.jsx(Mc, { size: 16 }),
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
                    onClick: Gs,
                    disabled: vt,
                    "aria-label": "Start CampusMate Voice Mode",
                    title: "CampusMate Voice Mode",
                    children: /* @__PURE__ */ x.jsx(tx, { size: 18 })
                  }
                ),
                /* @__PURE__ */ x.jsx(
                  "textarea",
                  {
                    ref: Vr,
                    value: P,
                    onPaste: Us,
                    onChange: (G) => D(G.target.value),
                    onKeyDown: (G) => {
                      G.key === "Enter" && !G.shiftKey && (G.preventDefault(), G.stopPropagation(), vt || Ar(P));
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
                    onClick: () => Ar(P),
                    disabled: !P.trim() && !q || vt,
                    "aria-label": "Send",
                    children: /* @__PURE__ */ x.jsx(ax, { size: 17 })
                  }
                )
              ] }),
              /* @__PURE__ */ x.jsxs("div", { className: "composer-bottom", children: [
                /* @__PURE__ */ x.jsxs("div", { className: "composer-hint", children: [
                  /* @__PURE__ */ x.jsx(rx, { size: 13 }),
                  "Shift + Enter for a new line"
                ] }),
                /* @__PURE__ */ x.jsxs("div", { className: "composer-hint", children: [
                  Zs.length,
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
}, Ao = /* @__PURE__ */ new WeakMap(), iS = (t) => {
  const {
    data: e,
    parentElement: n,
    setStateValue: s,
    setTriggerValue: o
  } = t, l = n.querySelector(".react-root");
  if (!l)
    throw new Error("CampusMate: .react-root element not found");
  let c = Ao.get(n);
  return c || (c = j7.createRoot(l), Ao.set(n, c)), c.render(
    /* @__PURE__ */ x.jsx(V.StrictMode, { children: /* @__PURE__ */ x.jsx(
      rS,
      {
        ...e,
        setStateValue: s,
        setTriggerValue: o
      }
    ) })
  ), () => {
    const d = Ao.get(n);
    d && (d.unmount(), Ao.delete(n));
  };
};
export {
  iS as default
};
