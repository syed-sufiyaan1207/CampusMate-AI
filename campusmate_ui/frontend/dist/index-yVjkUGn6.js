function T7(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var nc = { exports: {} }, Ie = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var nm;
function M7() {
  if (nm) return Ie;
  nm = 1;
  var t = Symbol.for("react.element"), e = Symbol.for("react.portal"), n = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), o = Symbol.for("react.profiler"), l = Symbol.for("react.provider"), c = Symbol.for("react.context"), d = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), w = Symbol.iterator;
  function S(I) {
    return I === null || typeof I != "object" ? null : (I = w && I[w] || I["@@iterator"], typeof I == "function" ? I : null);
  }
  var E = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, M = Object.assign, z = {};
  function A(I, W, we) {
    this.props = I, this.context = W, this.refs = z, this.updater = we || E;
  }
  A.prototype.isReactComponent = {}, A.prototype.setState = function(I, W) {
    if (typeof I != "object" && typeof I != "function" && I != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, I, W, "setState");
  }, A.prototype.forceUpdate = function(I) {
    this.updater.enqueueForceUpdate(this, I, "forceUpdate");
  };
  function j() {
  }
  j.prototype = A.prototype;
  function q(I, W, we) {
    this.props = I, this.context = W, this.refs = z, this.updater = we || E;
  }
  var _ = q.prototype = new j();
  _.constructor = q, M(_, A.prototype), _.isPureReactComponent = !0;
  var H = Array.isArray, Z = Object.prototype.hasOwnProperty, ee = { current: null }, L = { key: !0, ref: !0, __self: !0, __source: !0 };
  function O(I, W, we) {
    var Re, Le = {}, Fe = null, Ne = null;
    if (W != null) for (Re in W.ref !== void 0 && (Ne = W.ref), W.key !== void 0 && (Fe = "" + W.key), W) Z.call(W, Re) && !L.hasOwnProperty(Re) && (Le[Re] = W[Re]);
    var Me = arguments.length - 2;
    if (Me === 1) Le.children = we;
    else if (1 < Me) {
      for (var Ve = Array(Me), it = 0; it < Me; it++) Ve[it] = arguments[it + 2];
      Le.children = Ve;
    }
    if (I && I.defaultProps) for (Re in Me = I.defaultProps, Me) Le[Re] === void 0 && (Le[Re] = Me[Re]);
    return { $$typeof: t, type: I, key: Fe, ref: Ne, props: Le, _owner: ee.current };
  }
  function ae(I, W) {
    return { $$typeof: t, type: I.type, key: W, ref: I.ref, props: I.props, _owner: I._owner };
  }
  function le(I) {
    return typeof I == "object" && I !== null && I.$$typeof === t;
  }
  function ze(I) {
    var W = { "=": "=0", ":": "=2" };
    return "$" + I.replace(/[=:]/g, function(we) {
      return W[we];
    });
  }
  var Te = /\/+/g;
  function De(I, W) {
    return typeof I == "object" && I !== null && I.key != null ? ze("" + I.key) : W.toString(36);
  }
  function je(I, W, we, Re, Le) {
    var Fe = typeof I;
    (Fe === "undefined" || Fe === "boolean") && (I = null);
    var Ne = !1;
    if (I === null) Ne = !0;
    else switch (Fe) {
      case "string":
      case "number":
        Ne = !0;
        break;
      case "object":
        switch (I.$$typeof) {
          case t:
          case e:
            Ne = !0;
        }
    }
    if (Ne) return Ne = I, Le = Le(Ne), I = Re === "" ? "." + De(Ne, 0) : Re, H(Le) ? (we = "", I != null && (we = I.replace(Te, "$&/") + "/"), je(Le, W, we, "", function(it) {
      return it;
    })) : Le != null && (le(Le) && (Le = ae(Le, we + (!Le.key || Ne && Ne.key === Le.key ? "" : ("" + Le.key).replace(Te, "$&/") + "/") + I)), W.push(Le)), 1;
    if (Ne = 0, Re = Re === "" ? "." : Re + ":", H(I)) for (var Me = 0; Me < I.length; Me++) {
      Fe = I[Me];
      var Ve = Re + De(Fe, Me);
      Ne += je(Fe, W, we, Ve, Le);
    }
    else if (Ve = S(I), typeof Ve == "function") for (I = Ve.call(I), Me = 0; !(Fe = I.next()).done; ) Fe = Fe.value, Ve = Re + De(Fe, Me++), Ne += je(Fe, W, we, Ve, Le);
    else if (Fe === "object") throw W = String(I), Error("Objects are not valid as a React child (found: " + (W === "[object Object]" ? "object with keys {" + Object.keys(I).join(", ") + "}" : W) + "). If you meant to render a collection of children, use an array instead.");
    return Ne;
  }
  function qe(I, W, we) {
    if (I == null) return I;
    var Re = [], Le = 0;
    return je(I, Re, "", "", function(Fe) {
      return W.call(we, Fe, Le++);
    }), Re;
  }
  function Ge(I) {
    if (I._status === -1) {
      var W = I._result;
      W = W(), W.then(function(we) {
        (I._status === 0 || I._status === -1) && (I._status = 1, I._result = we);
      }, function(we) {
        (I._status === 0 || I._status === -1) && (I._status = 2, I._result = we);
      }), I._status === -1 && (I._status = 0, I._result = W);
    }
    if (I._status === 1) return I._result.default;
    throw I._result;
  }
  var ke = { current: null }, te = { transition: null }, pe = { ReactCurrentDispatcher: ke, ReactCurrentBatchConfig: te, ReactCurrentOwner: ee };
  function oe() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ie.Children = { map: qe, forEach: function(I, W, we) {
    qe(I, function() {
      W.apply(this, arguments);
    }, we);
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
  } }, Ie.Component = A, Ie.Fragment = n, Ie.Profiler = o, Ie.PureComponent = q, Ie.StrictMode = a, Ie.Suspense = m, Ie.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = pe, Ie.act = oe, Ie.cloneElement = function(I, W, we) {
    if (I == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + I + ".");
    var Re = M({}, I.props), Le = I.key, Fe = I.ref, Ne = I._owner;
    if (W != null) {
      if (W.ref !== void 0 && (Fe = W.ref, Ne = ee.current), W.key !== void 0 && (Le = "" + W.key), I.type && I.type.defaultProps) var Me = I.type.defaultProps;
      for (Ve in W) Z.call(W, Ve) && !L.hasOwnProperty(Ve) && (Re[Ve] = W[Ve] === void 0 && Me !== void 0 ? Me[Ve] : W[Ve]);
    }
    var Ve = arguments.length - 2;
    if (Ve === 1) Re.children = we;
    else if (1 < Ve) {
      Me = Array(Ve);
      for (var it = 0; it < Ve; it++) Me[it] = arguments[it + 2];
      Re.children = Me;
    }
    return { $$typeof: t, type: I.type, key: Le, ref: Fe, props: Re, _owner: Ne };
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
    return { $$typeof: y, _payload: { _status: -1, _result: I }, _init: Ge };
  }, Ie.memo = function(I, W) {
    return { $$typeof: v, type: I, compare: W === void 0 ? null : W };
  }, Ie.startTransition = function(I) {
    var W = te.transition;
    te.transition = {};
    try {
      I();
    } finally {
      te.transition = W;
    }
  }, Ie.unstable_act = oe, Ie.useCallback = function(I, W) {
    return ke.current.useCallback(I, W);
  }, Ie.useContext = function(I) {
    return ke.current.useContext(I);
  }, Ie.useDebugValue = function() {
  }, Ie.useDeferredValue = function(I) {
    return ke.current.useDeferredValue(I);
  }, Ie.useEffect = function(I, W) {
    return ke.current.useEffect(I, W);
  }, Ie.useId = function() {
    return ke.current.useId();
  }, Ie.useImperativeHandle = function(I, W, we) {
    return ke.current.useImperativeHandle(I, W, we);
  }, Ie.useInsertionEffect = function(I, W) {
    return ke.current.useInsertionEffect(I, W);
  }, Ie.useLayoutEffect = function(I, W) {
    return ke.current.useLayoutEffect(I, W);
  }, Ie.useMemo = function(I, W) {
    return ke.current.useMemo(I, W);
  }, Ie.useReducer = function(I, W, we) {
    return ke.current.useReducer(I, W, we);
  }, Ie.useRef = function(I) {
    return ke.current.useRef(I);
  }, Ie.useState = function(I) {
    return ke.current.useState(I);
  }, Ie.useSyncExternalStore = function(I, W, we) {
    return ke.current.useSyncExternalStore(I, W, we);
  }, Ie.useTransition = function() {
    return ke.current.useTransition();
  }, Ie.version = "18.3.1", Ie;
}
var im;
function O1() {
  return im || (im = 1, nc.exports = M7()), nc.exports;
}
var V = O1();
const U = /* @__PURE__ */ T7(V);
var mo = {}, ic = { exports: {} }, ur = {}, ac = { exports: {} }, sc = {};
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
function R7() {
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
    function a(te) {
      if (te.length === 0) return null;
      var pe = te[0], oe = te.pop();
      if (oe !== pe) {
        te[0] = oe;
        e: for (var I = 0, W = te.length, we = W >>> 1; I < we; ) {
          var Re = 2 * (I + 1) - 1, Le = te[Re], Fe = Re + 1, Ne = te[Fe];
          if (0 > o(Le, oe)) Fe < W && 0 > o(Ne, Le) ? (te[I] = Ne, te[Fe] = oe, I = Fe) : (te[I] = Le, te[Re] = oe, I = Re);
          else if (Fe < W && 0 > o(Ne, oe)) te[I] = Ne, te[Fe] = oe, I = Fe;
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
    var m = [], v = [], y = 1, w = null, S = 3, E = !1, M = !1, z = !1, A = typeof setTimeout == "function" ? setTimeout : null, j = typeof clearTimeout == "function" ? clearTimeout : null, q = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function _(te) {
      for (var pe = n(v); pe !== null; ) {
        if (pe.callback === null) a(v);
        else if (pe.startTime <= te) a(v), pe.sortIndex = pe.expirationTime, e(m, pe);
        else break;
        pe = n(v);
      }
    }
    function H(te) {
      if (z = !1, _(te), !M) if (n(m) !== null) M = !0, Ge(Z);
      else {
        var pe = n(v);
        pe !== null && ke(H, pe.startTime - te);
      }
    }
    function Z(te, pe) {
      M = !1, z && (z = !1, j(O), O = -1), E = !0;
      var oe = S;
      try {
        for (_(pe), w = n(m); w !== null && (!(w.expirationTime > pe) || te && !ze()); ) {
          var I = w.callback;
          if (typeof I == "function") {
            w.callback = null, S = w.priorityLevel;
            var W = I(w.expirationTime <= pe);
            pe = t.unstable_now(), typeof W == "function" ? w.callback = W : w === n(m) && a(m), _(pe);
          } else a(m);
          w = n(m);
        }
        if (w !== null) var we = !0;
        else {
          var Re = n(v);
          Re !== null && ke(H, Re.startTime - pe), we = !1;
        }
        return we;
      } finally {
        w = null, S = oe, E = !1;
      }
    }
    var ee = !1, L = null, O = -1, ae = 5, le = -1;
    function ze() {
      return !(t.unstable_now() - le < ae);
    }
    function Te() {
      if (L !== null) {
        var te = t.unstable_now();
        le = te;
        var pe = !0;
        try {
          pe = L(!0, te);
        } finally {
          pe ? De() : (ee = !1, L = null);
        }
      } else ee = !1;
    }
    var De;
    if (typeof q == "function") De = function() {
      q(Te);
    };
    else if (typeof MessageChannel < "u") {
      var je = new MessageChannel(), qe = je.port2;
      je.port1.onmessage = Te, De = function() {
        qe.postMessage(null);
      };
    } else De = function() {
      A(Te, 0);
    };
    function Ge(te) {
      L = te, ee || (ee = !0, De());
    }
    function ke(te, pe) {
      O = A(function() {
        te(t.unstable_now());
      }, pe);
    }
    t.unstable_IdlePriority = 5, t.unstable_ImmediatePriority = 1, t.unstable_LowPriority = 4, t.unstable_NormalPriority = 3, t.unstable_Profiling = null, t.unstable_UserBlockingPriority = 2, t.unstable_cancelCallback = function(te) {
      te.callback = null;
    }, t.unstable_continueExecution = function() {
      M || E || (M = !0, Ge(Z));
    }, t.unstable_forceFrameRate = function(te) {
      0 > te || 125 < te ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ae = 0 < te ? Math.floor(1e3 / te) : 5;
    }, t.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, t.unstable_getFirstCallbackNode = function() {
      return n(m);
    }, t.unstable_next = function(te) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var pe = 3;
          break;
        default:
          pe = S;
      }
      var oe = S;
      S = pe;
      try {
        return te();
      } finally {
        S = oe;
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
      var oe = S;
      S = te;
      try {
        return pe();
      } finally {
        S = oe;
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
      return W = oe + W, te = { id: y++, callback: pe, priorityLevel: te, startTime: oe, expirationTime: W, sortIndex: -1 }, oe > I ? (te.sortIndex = oe, e(v, te), n(m) === null && te === n(v) && (z ? (j(O), O = -1) : z = !0, ke(H, oe - I))) : (te.sortIndex = W, e(m, te), M || E || (M = !0, Ge(Z))), te;
    }, t.unstable_shouldYield = ze, t.unstable_wrapCallback = function(te) {
      var pe = S;
      return function() {
        var oe = S;
        S = pe;
        try {
          return te.apply(this, arguments);
        } finally {
          S = oe;
        }
      };
    };
  })(sc)), sc;
}
var sm;
function A7() {
  return sm || (sm = 1, ac.exports = R7()), ac.exports;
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
var om;
function z7() {
  if (om) return ur;
  om = 1;
  var t = O1(), e = A7();
  function n(r) {
    for (var i = "https://reactjs.org/docs/error-decoder.html?invariant=" + r, s = 1; s < arguments.length; s++) i += "&args[]=" + encodeURIComponent(arguments[s]);
    return "Minified React error #" + r + "; visit " + i + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var a = /* @__PURE__ */ new Set(), o = {};
  function l(r, i) {
    c(r, i), c(r + "Capture", i);
  }
  function c(r, i) {
    for (o[r] = i, r = 0; r < i.length; r++) a.add(i[r]);
  }
  var d = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), m = Object.prototype.hasOwnProperty, v = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, y = {}, w = {};
  function S(r) {
    return m.call(w, r) ? !0 : m.call(y, r) ? !1 : v.test(r) ? w[r] = !0 : (y[r] = !0, !1);
  }
  function E(r, i, s, u) {
    if (s !== null && s.type === 0) return !1;
    switch (typeof i) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return u ? !1 : s !== null ? !s.acceptsBooleans : (r = r.toLowerCase().slice(0, 5), r !== "data-" && r !== "aria-");
      default:
        return !1;
    }
  }
  function M(r, i, s, u) {
    if (i === null || typeof i > "u" || E(r, i, s, u)) return !0;
    if (u) return !1;
    if (s !== null) switch (s.type) {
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
  function z(r, i, s, u, h, p, b) {
    this.acceptsBooleans = i === 2 || i === 3 || i === 4, this.attributeName = u, this.attributeNamespace = h, this.mustUseProperty = s, this.propertyName = r, this.type = i, this.sanitizeURL = p, this.removeEmptyString = b;
  }
  var A = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(r) {
    A[r] = new z(r, 0, !1, r, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(r) {
    var i = r[0];
    A[i] = new z(i, 1, !1, r[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(r) {
    A[r] = new z(r, 2, !1, r.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(r) {
    A[r] = new z(r, 2, !1, r, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(r) {
    A[r] = new z(r, 3, !1, r.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(r) {
    A[r] = new z(r, 3, !0, r, null, !1, !1);
  }), ["capture", "download"].forEach(function(r) {
    A[r] = new z(r, 4, !1, r, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(r) {
    A[r] = new z(r, 6, !1, r, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(r) {
    A[r] = new z(r, 5, !1, r.toLowerCase(), null, !1, !1);
  });
  var j = /[\-:]([a-z])/g;
  function q(r) {
    return r[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(r) {
    var i = r.replace(
      j,
      q
    );
    A[i] = new z(i, 1, !1, r, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(r) {
    var i = r.replace(j, q);
    A[i] = new z(i, 1, !1, r, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(r) {
    var i = r.replace(j, q);
    A[i] = new z(i, 1, !1, r, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(r) {
    A[r] = new z(r, 1, !1, r.toLowerCase(), null, !1, !1);
  }), A.xlinkHref = new z("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(r) {
    A[r] = new z(r, 1, !1, r.toLowerCase(), null, !0, !0);
  });
  function _(r, i, s, u) {
    var h = A.hasOwnProperty(i) ? A[i] : null;
    (h !== null ? h.type !== 0 : u || !(2 < i.length) || i[0] !== "o" && i[0] !== "O" || i[1] !== "n" && i[1] !== "N") && (M(i, s, h, u) && (s = null), u || h === null ? S(i) && (s === null ? r.removeAttribute(i) : r.setAttribute(i, "" + s)) : h.mustUseProperty ? r[h.propertyName] = s === null ? h.type === 3 ? !1 : "" : s : (i = h.attributeName, u = h.attributeNamespace, s === null ? r.removeAttribute(i) : (h = h.type, s = h === 3 || h === 4 && s === !0 ? "" : "" + s, u ? r.setAttributeNS(u, i, s) : r.setAttribute(i, s))));
  }
  var H = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Z = Symbol.for("react.element"), ee = Symbol.for("react.portal"), L = Symbol.for("react.fragment"), O = Symbol.for("react.strict_mode"), ae = Symbol.for("react.profiler"), le = Symbol.for("react.provider"), ze = Symbol.for("react.context"), Te = Symbol.for("react.forward_ref"), De = Symbol.for("react.suspense"), je = Symbol.for("react.suspense_list"), qe = Symbol.for("react.memo"), Ge = Symbol.for("react.lazy"), ke = Symbol.for("react.offscreen"), te = Symbol.iterator;
  function pe(r) {
    return r === null || typeof r != "object" ? null : (r = te && r[te] || r["@@iterator"], typeof r == "function" ? r : null);
  }
  var oe = Object.assign, I;
  function W(r) {
    if (I === void 0) try {
      throw Error();
    } catch (s) {
      var i = s.stack.trim().match(/\n( *(at )?)/);
      I = i && i[1] || "";
    }
    return `
` + I + r;
  }
  var we = !1;
  function Re(r, i) {
    if (!r || we) return "";
    we = !0;
    var s = Error.prepareStackTrace;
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
`), b = h.length - 1, C = p.length - 1; 1 <= b && 0 <= C && h[b] !== p[C]; ) C--;
        for (; 1 <= b && 0 <= C; b--, C--) if (h[b] !== p[C]) {
          if (b !== 1 || C !== 1)
            do
              if (b--, C--, 0 > C || h[b] !== p[C]) {
                var D = `
` + h[b].replace(" at new ", " at ");
                return r.displayName && D.includes("<anonymous>") && (D = D.replace("<anonymous>", r.displayName)), D;
              }
            while (1 <= b && 0 <= C);
          break;
        }
      }
    } finally {
      we = !1, Error.prepareStackTrace = s;
    }
    return (r = r ? r.displayName || r.name : "") ? W(r) : "";
  }
  function Le(r) {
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
        return r = Re(r.type, !1), r;
      case 11:
        return r = Re(r.type.render, !1), r;
      case 1:
        return r = Re(r.type, !0), r;
      default:
        return "";
    }
  }
  function Fe(r) {
    if (r == null) return null;
    if (typeof r == "function") return r.displayName || r.name || null;
    if (typeof r == "string") return r;
    switch (r) {
      case L:
        return "Fragment";
      case ee:
        return "Portal";
      case ae:
        return "Profiler";
      case O:
        return "StrictMode";
      case De:
        return "Suspense";
      case je:
        return "SuspenseList";
    }
    if (typeof r == "object") switch (r.$$typeof) {
      case ze:
        return (r.displayName || "Context") + ".Consumer";
      case le:
        return (r._context.displayName || "Context") + ".Provider";
      case Te:
        var i = r.render;
        return r = r.displayName, r || (r = i.displayName || i.name || "", r = r !== "" ? "ForwardRef(" + r + ")" : "ForwardRef"), r;
      case qe:
        return i = r.displayName || null, i !== null ? i : Fe(r.type) || "Memo";
      case Ge:
        i = r._payload, r = r._init;
        try {
          return Fe(r(i));
        } catch {
        }
    }
    return null;
  }
  function Ne(r) {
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
        return Fe(i);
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
  function Ve(r) {
    var i = r.type;
    return (r = r.nodeName) && r.toLowerCase() === "input" && (i === "checkbox" || i === "radio");
  }
  function it(r) {
    var i = Ve(r) ? "checked" : "value", s = Object.getOwnPropertyDescriptor(r.constructor.prototype, i), u = "" + r[i];
    if (!r.hasOwnProperty(i) && typeof s < "u" && typeof s.get == "function" && typeof s.set == "function") {
      var h = s.get, p = s.set;
      return Object.defineProperty(r, i, { configurable: !0, get: function() {
        return h.call(this);
      }, set: function(b) {
        u = "" + b, p.call(this, b);
      } }), Object.defineProperty(r, i, { enumerable: s.enumerable }), { getValue: function() {
        return u;
      }, setValue: function(b) {
        u = "" + b;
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
    var s = i.getValue(), u = "";
    return r && (u = Ve(r) ? r.checked ? "true" : "false" : r.value), r = u, r !== s ? (i.setValue(r), !0) : !1;
  }
  function tr(r) {
    if (r = r || (typeof document < "u" ? document : void 0), typeof r > "u") return null;
    try {
      return r.activeElement || r.body;
    } catch {
      return r.body;
    }
  }
  function Er(r, i) {
    var s = i.checked;
    return oe({}, i, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: s ?? r._wrapperState.initialChecked });
  }
  function Fn(r, i) {
    var s = i.defaultValue == null ? "" : i.defaultValue, u = i.checked != null ? i.checked : i.defaultChecked;
    s = Me(i.value != null ? i.value : s), r._wrapperState = { initialChecked: u, initialValue: s, controlled: i.type === "checkbox" || i.type === "radio" ? i.checked != null : i.value != null };
  }
  function Vn(r, i) {
    i = i.checked, i != null && _(r, "checked", i, !1);
  }
  function Wt(r, i) {
    Vn(r, i);
    var s = Me(i.value), u = i.type;
    if (s != null) u === "number" ? (s === 0 && r.value === "" || r.value != s) && (r.value = "" + s) : r.value !== "" + s && (r.value = "" + s);
    else if (u === "submit" || u === "reset") {
      r.removeAttribute("value");
      return;
    }
    i.hasOwnProperty("value") ? Vr(r, i.type, s) : i.hasOwnProperty("defaultValue") && Vr(r, i.type, Me(i.defaultValue)), i.checked == null && i.defaultChecked != null && (r.defaultChecked = !!i.defaultChecked);
  }
  function Zr(r, i, s) {
    if (i.hasOwnProperty("value") || i.hasOwnProperty("defaultValue")) {
      var u = i.type;
      if (!(u !== "submit" && u !== "reset" || i.value !== void 0 && i.value !== null)) return;
      i = "" + r._wrapperState.initialValue, s || i === r.value || (r.value = i), r.defaultValue = i;
    }
    s = r.name, s !== "" && (r.name = ""), r.defaultChecked = !!r._wrapperState.initialChecked, s !== "" && (r.name = s);
  }
  function Vr(r, i, s) {
    (i !== "number" || tr(r.ownerDocument) !== r) && (s == null ? r.defaultValue = "" + r._wrapperState.initialValue : r.defaultValue !== "" + s && (r.defaultValue = "" + s));
  }
  var Gt = Array.isArray;
  function Cr(r, i, s, u) {
    if (r = r.options, i) {
      i = {};
      for (var h = 0; h < s.length; h++) i["$" + s[h]] = !0;
      for (s = 0; s < r.length; s++) h = i.hasOwnProperty("$" + r[s].value), r[s].selected !== h && (r[s].selected = h), h && u && (r[s].defaultSelected = !0);
    } else {
      for (s = "" + Me(s), i = null, h = 0; h < r.length; h++) {
        if (r[h].value === s) {
          r[h].selected = !0, u && (r[h].defaultSelected = !0);
          return;
        }
        i !== null || r[h].disabled || (i = r[h]);
      }
      i !== null && (i.selected = !0);
    }
  }
  function bi(r, i) {
    if (i.dangerouslySetInnerHTML != null) throw Error(n(91));
    return oe({}, i, { value: void 0, defaultValue: void 0, children: "" + r._wrapperState.initialValue });
  }
  function Jr(r, i) {
    var s = i.value;
    if (s == null) {
      if (s = i.children, i = i.defaultValue, s != null) {
        if (i != null) throw Error(n(92));
        if (Gt(s)) {
          if (1 < s.length) throw Error(n(93));
          s = s[0];
        }
        i = s;
      }
      i == null && (i = ""), s = i;
    }
    r._wrapperState = { initialValue: Me(s) };
  }
  function Si(r, i) {
    var s = Me(i.value), u = Me(i.defaultValue);
    s != null && (s = "" + s, s !== r.value && (r.value = s), i.defaultValue == null && r.defaultValue !== s && (r.defaultValue = s)), u != null && (r.defaultValue = "" + u);
  }
  function mn(r) {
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
  function Ei(r, i) {
    return r == null || r === "http://www.w3.org/1999/xhtml" ? ki(i) : r === "http://www.w3.org/2000/svg" && i === "foreignObject" ? "http://www.w3.org/1999/xhtml" : r;
  }
  var Tr, jr = (function(r) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(i, s, u, h) {
      MSApp.execUnsafeLocalFunction(function() {
        return r(i, s, u, h);
      });
    } : r;
  })(function(r, i) {
    if (r.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in r) r.innerHTML = i;
    else {
      for (Tr = Tr || document.createElement("div"), Tr.innerHTML = "<svg>" + i.valueOf().toString() + "</svg>", i = Tr.firstChild; r.firstChild; ) r.removeChild(r.firstChild);
      for (; i.firstChild; ) r.appendChild(i.firstChild);
    }
  });
  function jn(r, i) {
    if (i) {
      var s = r.firstChild;
      if (s && s === r.lastChild && s.nodeType === 3) {
        s.nodeValue = i;
        return;
      }
    }
    r.textContent = i;
  }
  var qn = {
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
  }, o0 = ["Webkit", "ms", "Moz", "O"];
  Object.keys(qn).forEach(function(r) {
    o0.forEach(function(i) {
      i = i + r.charAt(0).toUpperCase() + r.substring(1), qn[i] = qn[r];
    });
  });
  function Ua(r, i, s) {
    return i == null || typeof i == "boolean" || i === "" ? "" : s || typeof i != "number" || i === 0 || qn.hasOwnProperty(r) && qn[r] ? ("" + i).trim() : i + "px";
  }
  function vt(r, i) {
    r = r.style;
    for (var s in i) if (i.hasOwnProperty(s)) {
      var u = s.indexOf("--") === 0, h = Ua(s, i[s], u);
      s === "float" && (s = "cssFloat"), u ? r.setProperty(s, h) : r[s] = h;
    }
  }
  var Ji = oe({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Wa(r, i) {
    if (i) {
      if (Ji[r] && (i.children != null || i.dangerouslySetInnerHTML != null)) throw Error(n(137, r));
      if (i.dangerouslySetInnerHTML != null) {
        if (i.children != null) throw Error(n(60));
        if (typeof i.dangerouslySetInnerHTML != "object" || !("__html" in i.dangerouslySetInnerHTML)) throw Error(n(61));
      }
      if (i.style != null && typeof i.style != "object") throw Error(n(62));
    }
  }
  function Ga(r, i) {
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
  var Ya = null;
  function Mr(r) {
    return r = r.target || r.srcElement || window, r.correspondingUseElement && (r = r.correspondingUseElement), r.nodeType === 3 ? r.parentNode : r;
  }
  var Ze = null, pn = null, vn = null;
  function $n(r) {
    if (r = ws(r)) {
      if (typeof Ze != "function") throw Error(n(280));
      var i = r.stateNode;
      i && (i = R0(i), Ze(r.stateNode, r.type, i));
    }
  }
  function l0(r) {
    pn ? vn ? vn.push(r) : vn = [r] : pn = r;
  }
  function u0() {
    if (pn) {
      var r = pn, i = vn;
      if (vn = pn = null, $n(r), i) for (r = 0; r < i.length; r++) $n(i[r]);
    }
  }
  function c0(r, i) {
    return r(i);
  }
  function Ka() {
  }
  var Xa = !1;
  function Qa(r, i, s) {
    if (Xa) return r(i, s);
    Xa = !0;
    try {
      return c0(r, i, s);
    } finally {
      Xa = !1, (pn !== null || vn !== null) && (Ka(), u0());
    }
  }
  function Hn(r, i) {
    var s = r.stateNode;
    if (s === null) return null;
    var u = R0(s);
    if (u === null) return null;
    s = u[i];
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
    if (s && typeof s != "function") throw Error(n(231, i, typeof s));
    return s;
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
  function wl(r, i, s, u, h, p, b, C, D) {
    var $ = Array.prototype.slice.call(arguments, 3);
    try {
      i.apply(s, $);
    } catch (X) {
      this.onError(X);
    }
  }
  var Mi = !1, ea = null, ta = !1, Za = null, xl = { onError: function(r) {
    Mi = !0, ea = r;
  } };
  function Ja(r, i, s, u, h, p, b, C, D) {
    Mi = !1, ea = null, wl.apply(xl, arguments);
  }
  function es(r, i, s, u, h, p, b, C, D) {
    if (Ja.apply(this, arguments), Mi) {
      if (Mi) {
        var $ = ea;
        Mi = !1, ea = null;
      } else throw Error(n(198));
      ta || (ta = !0, Za = $);
    }
  }
  function gn(r) {
    var i = r, s = r;
    if (r.alternate) for (; i.return; ) i = i.return;
    else {
      r = i;
      do
        i = r, (i.flags & 4098) !== 0 && (s = i.return), r = i.return;
      while (r);
    }
    return i.tag === 3 ? s : null;
  }
  function d0(r) {
    if (r.tag === 13) {
      var i = r.memoizedState;
      if (i === null && (r = r.alternate, r !== null && (i = r.memoizedState)), i !== null) return i.dehydrated;
    }
    return null;
  }
  function h0(r) {
    if (gn(r) !== r) throw Error(n(188));
  }
  function bl(r) {
    var i = r.alternate;
    if (!i) {
      if (i = gn(r), i === null) throw Error(n(188));
      return i !== r ? null : r;
    }
    for (var s = r, u = i; ; ) {
      var h = s.return;
      if (h === null) break;
      var p = h.alternate;
      if (p === null) {
        if (u = h.return, u !== null) {
          s = u;
          continue;
        }
        break;
      }
      if (h.child === p.child) {
        for (p = h.child; p; ) {
          if (p === s) return h0(h), r;
          if (p === u) return h0(h), i;
          p = p.sibling;
        }
        throw Error(n(188));
      }
      if (s.return !== u.return) s = h, u = p;
      else {
        for (var b = !1, C = h.child; C; ) {
          if (C === s) {
            b = !0, s = h, u = p;
            break;
          }
          if (C === u) {
            b = !0, u = h, s = p;
            break;
          }
          C = C.sibling;
        }
        if (!b) {
          for (C = p.child; C; ) {
            if (C === s) {
              b = !0, s = p, u = h;
              break;
            }
            if (C === u) {
              b = !0, u = p, s = h;
              break;
            }
            C = C.sibling;
          }
          if (!b) throw Error(n(189));
        }
      }
      if (s.alternate !== u) throw Error(n(190));
    }
    if (s.tag !== 3) throw Error(n(188));
    return s.stateNode.current === s ? r : i;
  }
  function ts(r) {
    return r = bl(r), r !== null ? G(r) : null;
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
  var ve = e.unstable_scheduleCallback, Ye = e.unstable_cancelCallback, $e = e.unstable_shouldYield, at = e.unstable_requestPaint, Pe = e.unstable_now, Je = e.unstable_getCurrentPriorityLevel, rr = e.unstable_ImmediatePriority, qr = e.unstable_UserBlockingPriority, ft = e.unstable_NormalPriority, At = e.unstable_LowPriority, nr = e.unstable_IdlePriority, zt = null, Dt = null;
  function $r(r) {
    if (Dt && typeof Dt.onCommitFiberRoot == "function") try {
      Dt.onCommitFiberRoot(zt, r, void 0, (r.current.flags & 128) === 128);
    } catch {
    }
  }
  var jt = Math.clz32 ? Math.clz32 : kl, Sl = Math.log, ra = Math.LN2;
  function kl(r) {
    return r >>>= 0, r === 0 ? 32 : 31 - (Sl(r) / ra | 0) | 0;
  }
  var yn = 64, Rr = 4194304;
  function Ri(r) {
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
  function Ai(r, i) {
    var s = r.pendingLanes;
    if (s === 0) return 0;
    var u = 0, h = r.suspendedLanes, p = r.pingedLanes, b = s & 268435455;
    if (b !== 0) {
      var C = b & ~h;
      C !== 0 ? u = Ri(C) : (p &= b, p !== 0 && (u = Ri(p)));
    } else b = s & ~h, b !== 0 ? u = Ri(b) : p !== 0 && (u = Ri(p));
    if (u === 0) return 0;
    if (i !== 0 && i !== u && (i & h) === 0 && (h = u & -u, p = i & -i, h >= p || h === 16 && (p & 4194240) !== 0)) return i;
    if ((u & 4) !== 0 && (u |= s & 16), i = r.entangledLanes, i !== 0) for (r = r.entanglements, i &= u; 0 < i; ) s = 31 - jt(i), h = 1 << s, u |= r[s], i &= ~h;
    return u;
  }
  function na(r, i) {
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
  function W3(r, i) {
    for (var s = r.suspendedLanes, u = r.pingedLanes, h = r.expirationTimes, p = r.pendingLanes; 0 < p; ) {
      var b = 31 - jt(p), C = 1 << b, D = h[b];
      D === -1 ? ((C & s) === 0 || (C & u) !== 0) && (h[b] = na(C, i)) : D <= i && (r.expiredLanes |= C), p &= ~C;
    }
  }
  function El(r) {
    return r = r.pendingLanes & -1073741825, r !== 0 ? r : r & 1073741824 ? 1073741824 : 0;
  }
  function Nd() {
    var r = yn;
    return yn <<= 1, (yn & 4194240) === 0 && (yn = 64), r;
  }
  function Cl(r) {
    for (var i = [], s = 0; 31 > s; s++) i.push(r);
    return i;
  }
  function rs(r, i, s) {
    r.pendingLanes |= i, i !== 536870912 && (r.suspendedLanes = 0, r.pingedLanes = 0), r = r.eventTimes, i = 31 - jt(i), r[i] = s;
  }
  function G3(r, i) {
    var s = r.pendingLanes & ~i;
    r.pendingLanes = i, r.suspendedLanes = 0, r.pingedLanes = 0, r.expiredLanes &= i, r.mutableReadLanes &= i, r.entangledLanes &= i, i = r.entanglements;
    var u = r.eventTimes;
    for (r = r.expirationTimes; 0 < s; ) {
      var h = 31 - jt(s), p = 1 << h;
      i[h] = 0, u[h] = -1, r[h] = -1, s &= ~p;
    }
  }
  function Tl(r, i) {
    var s = r.entangledLanes |= i;
    for (r = r.entanglements; s; ) {
      var u = 31 - jt(s), h = 1 << u;
      h & i | r[u] & i && (r[u] |= i), s &= ~h;
    }
  }
  var Ke = 0;
  function Ld(r) {
    return r &= -r, 1 < r ? 4 < r ? (r & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Id, Ml, Bd, Od, Fd, Rl = !1, f0 = [], _n = null, Un = null, Wn = null, ns = /* @__PURE__ */ new Map(), is = /* @__PURE__ */ new Map(), Gn = [], Y3 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Vd(r, i) {
    switch (r) {
      case "focusin":
      case "focusout":
        _n = null;
        break;
      case "dragenter":
      case "dragleave":
        Un = null;
        break;
      case "mouseover":
      case "mouseout":
        Wn = null;
        break;
      case "pointerover":
      case "pointerout":
        ns.delete(i.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        is.delete(i.pointerId);
    }
  }
  function as(r, i, s, u, h, p) {
    return r === null || r.nativeEvent !== p ? (r = { blockedOn: i, domEventName: s, eventSystemFlags: u, nativeEvent: p, targetContainers: [h] }, i !== null && (i = ws(i), i !== null && Ml(i)), r) : (r.eventSystemFlags |= u, i = r.targetContainers, h !== null && i.indexOf(h) === -1 && i.push(h), r);
  }
  function K3(r, i, s, u, h) {
    switch (i) {
      case "focusin":
        return _n = as(_n, r, i, s, u, h), !0;
      case "dragenter":
        return Un = as(Un, r, i, s, u, h), !0;
      case "mouseover":
        return Wn = as(Wn, r, i, s, u, h), !0;
      case "pointerover":
        var p = h.pointerId;
        return ns.set(p, as(ns.get(p) || null, r, i, s, u, h)), !0;
      case "gotpointercapture":
        return p = h.pointerId, is.set(p, as(is.get(p) || null, r, i, s, u, h)), !0;
    }
    return !1;
  }
  function jd(r) {
    var i = zi(r.target);
    if (i !== null) {
      var s = gn(i);
      if (s !== null) {
        if (i = s.tag, i === 13) {
          if (i = d0(s), i !== null) {
            r.blockedOn = i, Fd(r.priority, function() {
              Bd(s);
            });
            return;
          }
        } else if (i === 3 && s.stateNode.current.memoizedState.isDehydrated) {
          r.blockedOn = s.tag === 3 ? s.stateNode.containerInfo : null;
          return;
        }
      }
    }
    r.blockedOn = null;
  }
  function m0(r) {
    if (r.blockedOn !== null) return !1;
    for (var i = r.targetContainers; 0 < i.length; ) {
      var s = zl(r.domEventName, r.eventSystemFlags, i[0], r.nativeEvent);
      if (s === null) {
        s = r.nativeEvent;
        var u = new s.constructor(s.type, s);
        Ya = u, s.target.dispatchEvent(u), Ya = null;
      } else return i = ws(s), i !== null && Ml(i), r.blockedOn = s, !1;
      i.shift();
    }
    return !0;
  }
  function qd(r, i, s) {
    m0(r) && s.delete(i);
  }
  function X3() {
    Rl = !1, _n !== null && m0(_n) && (_n = null), Un !== null && m0(Un) && (Un = null), Wn !== null && m0(Wn) && (Wn = null), ns.forEach(qd), is.forEach(qd);
  }
  function ss(r, i) {
    r.blockedOn === i && (r.blockedOn = null, Rl || (Rl = !0, e.unstable_scheduleCallback(e.unstable_NormalPriority, X3)));
  }
  function os(r) {
    function i(h) {
      return ss(h, r);
    }
    if (0 < f0.length) {
      ss(f0[0], r);
      for (var s = 1; s < f0.length; s++) {
        var u = f0[s];
        u.blockedOn === r && (u.blockedOn = null);
      }
    }
    for (_n !== null && ss(_n, r), Un !== null && ss(Un, r), Wn !== null && ss(Wn, r), ns.forEach(i), is.forEach(i), s = 0; s < Gn.length; s++) u = Gn[s], u.blockedOn === r && (u.blockedOn = null);
    for (; 0 < Gn.length && (s = Gn[0], s.blockedOn === null); ) jd(s), s.blockedOn === null && Gn.shift();
  }
  var ia = H.ReactCurrentBatchConfig, p0 = !0;
  function Q3(r, i, s, u) {
    var h = Ke, p = ia.transition;
    ia.transition = null;
    try {
      Ke = 1, Al(r, i, s, u);
    } finally {
      Ke = h, ia.transition = p;
    }
  }
  function Z3(r, i, s, u) {
    var h = Ke, p = ia.transition;
    ia.transition = null;
    try {
      Ke = 4, Al(r, i, s, u);
    } finally {
      Ke = h, ia.transition = p;
    }
  }
  function Al(r, i, s, u) {
    if (p0) {
      var h = zl(r, i, s, u);
      if (h === null) Gl(r, i, u, v0, s), Vd(r, u);
      else if (K3(h, r, i, s, u)) u.stopPropagation();
      else if (Vd(r, u), i & 4 && -1 < Y3.indexOf(r)) {
        for (; h !== null; ) {
          var p = ws(h);
          if (p !== null && Id(p), p = zl(r, i, s, u), p === null && Gl(r, i, u, v0, s), p === h) break;
          h = p;
        }
        h !== null && u.stopPropagation();
      } else Gl(r, i, u, null, s);
    }
  }
  var v0 = null;
  function zl(r, i, s, u) {
    if (v0 = null, r = Mr(u), r = zi(r), r !== null) if (i = gn(r), i === null) r = null;
    else if (s = i.tag, s === 13) {
      if (r = d0(i), r !== null) return r;
      r = null;
    } else if (s === 3) {
      if (i.stateNode.current.memoizedState.isDehydrated) return i.tag === 3 ? i.stateNode.containerInfo : null;
      r = null;
    } else i !== r && (r = null);
    return v0 = r, null;
  }
  function $d(r) {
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
          case At:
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
  var Yn = null, Dl = null, g0 = null;
  function Hd() {
    if (g0) return g0;
    var r, i = Dl, s = i.length, u, h = "value" in Yn ? Yn.value : Yn.textContent, p = h.length;
    for (r = 0; r < s && i[r] === h[r]; r++) ;
    var b = s - r;
    for (u = 1; u <= b && i[s - u] === h[p - u]; u++) ;
    return g0 = h.slice(r, 1 < u ? 1 - u : void 0);
  }
  function y0(r) {
    var i = r.keyCode;
    return "charCode" in r ? (r = r.charCode, r === 0 && i === 13 && (r = 13)) : r = i, r === 10 && (r = 13), 32 <= r || r === 13 ? r : 0;
  }
  function w0() {
    return !0;
  }
  function _d() {
    return !1;
  }
  function mr(r) {
    function i(s, u, h, p, b) {
      this._reactName = s, this._targetInst = h, this.type = u, this.nativeEvent = p, this.target = b, this.currentTarget = null;
      for (var C in r) r.hasOwnProperty(C) && (s = r[C], this[C] = s ? s(p) : p[C]);
      return this.isDefaultPrevented = (p.defaultPrevented != null ? p.defaultPrevented : p.returnValue === !1) ? w0 : _d, this.isPropagationStopped = _d, this;
    }
    return oe(i.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var s = this.nativeEvent;
      s && (s.preventDefault ? s.preventDefault() : typeof s.returnValue != "unknown" && (s.returnValue = !1), this.isDefaultPrevented = w0);
    }, stopPropagation: function() {
      var s = this.nativeEvent;
      s && (s.stopPropagation ? s.stopPropagation() : typeof s.cancelBubble != "unknown" && (s.cancelBubble = !0), this.isPropagationStopped = w0);
    }, persist: function() {
    }, isPersistent: w0 }), i;
  }
  var aa = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(r) {
    return r.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Pl = mr(aa), ls = oe({}, aa, { view: 0, detail: 0 }), J3 = mr(ls), Nl, Ll, us, x0 = oe({}, ls, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Bl, button: 0, buttons: 0, relatedTarget: function(r) {
    return r.relatedTarget === void 0 ? r.fromElement === r.srcElement ? r.toElement : r.fromElement : r.relatedTarget;
  }, movementX: function(r) {
    return "movementX" in r ? r.movementX : (r !== us && (us && r.type === "mousemove" ? (Nl = r.screenX - us.screenX, Ll = r.screenY - us.screenY) : Ll = Nl = 0, us = r), Nl);
  }, movementY: function(r) {
    return "movementY" in r ? r.movementY : Ll;
  } }), Ud = mr(x0), e6 = oe({}, x0, { dataTransfer: 0 }), t6 = mr(e6), r6 = oe({}, ls, { relatedTarget: 0 }), Il = mr(r6), n6 = oe({}, aa, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), i6 = mr(n6), a6 = oe({}, aa, { clipboardData: function(r) {
    return "clipboardData" in r ? r.clipboardData : window.clipboardData;
  } }), s6 = mr(a6), o6 = oe({}, aa, { data: 0 }), Wd = mr(o6), l6 = {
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
  }, u6 = {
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
  }, c6 = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function d6(r) {
    var i = this.nativeEvent;
    return i.getModifierState ? i.getModifierState(r) : (r = c6[r]) ? !!i[r] : !1;
  }
  function Bl() {
    return d6;
  }
  var h6 = oe({}, ls, { key: function(r) {
    if (r.key) {
      var i = l6[r.key] || r.key;
      if (i !== "Unidentified") return i;
    }
    return r.type === "keypress" ? (r = y0(r), r === 13 ? "Enter" : String.fromCharCode(r)) : r.type === "keydown" || r.type === "keyup" ? u6[r.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Bl, charCode: function(r) {
    return r.type === "keypress" ? y0(r) : 0;
  }, keyCode: function(r) {
    return r.type === "keydown" || r.type === "keyup" ? r.keyCode : 0;
  }, which: function(r) {
    return r.type === "keypress" ? y0(r) : r.type === "keydown" || r.type === "keyup" ? r.keyCode : 0;
  } }), f6 = mr(h6), m6 = oe({}, x0, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Gd = mr(m6), p6 = oe({}, ls, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Bl }), v6 = mr(p6), g6 = oe({}, aa, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), y6 = mr(g6), w6 = oe({}, x0, {
    deltaX: function(r) {
      return "deltaX" in r ? r.deltaX : "wheelDeltaX" in r ? -r.wheelDeltaX : 0;
    },
    deltaY: function(r) {
      return "deltaY" in r ? r.deltaY : "wheelDeltaY" in r ? -r.wheelDeltaY : "wheelDelta" in r ? -r.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), x6 = mr(w6), b6 = [9, 13, 27, 32], Ol = d && "CompositionEvent" in window, cs = null;
  d && "documentMode" in document && (cs = document.documentMode);
  var S6 = d && "TextEvent" in window && !cs, Yd = d && (!Ol || cs && 8 < cs && 11 >= cs), Kd = " ", Xd = !1;
  function Qd(r, i) {
    switch (r) {
      case "keyup":
        return b6.indexOf(i.keyCode) !== -1;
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
  function Zd(r) {
    return r = r.detail, typeof r == "object" && "data" in r ? r.data : null;
  }
  var sa = !1;
  function k6(r, i) {
    switch (r) {
      case "compositionend":
        return Zd(i);
      case "keypress":
        return i.which !== 32 ? null : (Xd = !0, Kd);
      case "textInput":
        return r = i.data, r === Kd && Xd ? null : r;
      default:
        return null;
    }
  }
  function E6(r, i) {
    if (sa) return r === "compositionend" || !Ol && Qd(r, i) ? (r = Hd(), g0 = Dl = Yn = null, sa = !1, r) : null;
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
        return Yd && i.locale !== "ko" ? null : i.data;
      default:
        return null;
    }
  }
  var C6 = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Jd(r) {
    var i = r && r.nodeName && r.nodeName.toLowerCase();
    return i === "input" ? !!C6[r.type] : i === "textarea";
  }
  function eh(r, i, s, u) {
    l0(u), i = C0(i, "onChange"), 0 < i.length && (s = new Pl("onChange", "change", null, s, u), r.push({ event: s, listeners: i }));
  }
  var ds = null, hs = null;
  function T6(r) {
    yh(r, 0);
  }
  function b0(r) {
    var i = da(r);
    if (fn(i)) return r;
  }
  function M6(r, i) {
    if (r === "change") return i;
  }
  var th = !1;
  if (d) {
    var Fl;
    if (d) {
      var Vl = "oninput" in document;
      if (!Vl) {
        var rh = document.createElement("div");
        rh.setAttribute("oninput", "return;"), Vl = typeof rh.oninput == "function";
      }
      Fl = Vl;
    } else Fl = !1;
    th = Fl && (!document.documentMode || 9 < document.documentMode);
  }
  function nh() {
    ds && (ds.detachEvent("onpropertychange", ih), hs = ds = null);
  }
  function ih(r) {
    if (r.propertyName === "value" && b0(hs)) {
      var i = [];
      eh(i, hs, r, Mr(r)), Qa(T6, i);
    }
  }
  function R6(r, i, s) {
    r === "focusin" ? (nh(), ds = i, hs = s, ds.attachEvent("onpropertychange", ih)) : r === "focusout" && nh();
  }
  function A6(r) {
    if (r === "selectionchange" || r === "keyup" || r === "keydown") return b0(hs);
  }
  function z6(r, i) {
    if (r === "click") return b0(i);
  }
  function D6(r, i) {
    if (r === "input" || r === "change") return b0(i);
  }
  function P6(r, i) {
    return r === i && (r !== 0 || 1 / r === 1 / i) || r !== r && i !== i;
  }
  var Hr = typeof Object.is == "function" ? Object.is : P6;
  function fs(r, i) {
    if (Hr(r, i)) return !0;
    if (typeof r != "object" || r === null || typeof i != "object" || i === null) return !1;
    var s = Object.keys(r), u = Object.keys(i);
    if (s.length !== u.length) return !1;
    for (u = 0; u < s.length; u++) {
      var h = s[u];
      if (!m.call(i, h) || !Hr(r[h], i[h])) return !1;
    }
    return !0;
  }
  function ah(r) {
    for (; r && r.firstChild; ) r = r.firstChild;
    return r;
  }
  function sh(r, i) {
    var s = ah(r);
    r = 0;
    for (var u; s; ) {
      if (s.nodeType === 3) {
        if (u = r + s.textContent.length, r <= i && u >= i) return { node: s, offset: i - r };
        r = u;
      }
      e: {
        for (; s; ) {
          if (s.nextSibling) {
            s = s.nextSibling;
            break e;
          }
          s = s.parentNode;
        }
        s = void 0;
      }
      s = ah(s);
    }
  }
  function oh(r, i) {
    return r && i ? r === i ? !0 : r && r.nodeType === 3 ? !1 : i && i.nodeType === 3 ? oh(r, i.parentNode) : "contains" in r ? r.contains(i) : r.compareDocumentPosition ? !!(r.compareDocumentPosition(i) & 16) : !1 : !1;
  }
  function lh() {
    for (var r = window, i = tr(); i instanceof r.HTMLIFrameElement; ) {
      try {
        var s = typeof i.contentWindow.location.href == "string";
      } catch {
        s = !1;
      }
      if (s) r = i.contentWindow;
      else break;
      i = tr(r.document);
    }
    return i;
  }
  function jl(r) {
    var i = r && r.nodeName && r.nodeName.toLowerCase();
    return i && (i === "input" && (r.type === "text" || r.type === "search" || r.type === "tel" || r.type === "url" || r.type === "password") || i === "textarea" || r.contentEditable === "true");
  }
  function N6(r) {
    var i = lh(), s = r.focusedElem, u = r.selectionRange;
    if (i !== s && s && s.ownerDocument && oh(s.ownerDocument.documentElement, s)) {
      if (u !== null && jl(s)) {
        if (i = u.start, r = u.end, r === void 0 && (r = i), "selectionStart" in s) s.selectionStart = i, s.selectionEnd = Math.min(r, s.value.length);
        else if (r = (i = s.ownerDocument || document) && i.defaultView || window, r.getSelection) {
          r = r.getSelection();
          var h = s.textContent.length, p = Math.min(u.start, h);
          u = u.end === void 0 ? p : Math.min(u.end, h), !r.extend && p > u && (h = u, u = p, p = h), h = sh(s, p);
          var b = sh(
            s,
            u
          );
          h && b && (r.rangeCount !== 1 || r.anchorNode !== h.node || r.anchorOffset !== h.offset || r.focusNode !== b.node || r.focusOffset !== b.offset) && (i = i.createRange(), i.setStart(h.node, h.offset), r.removeAllRanges(), p > u ? (r.addRange(i), r.extend(b.node, b.offset)) : (i.setEnd(b.node, b.offset), r.addRange(i)));
        }
      }
      for (i = [], r = s; r = r.parentNode; ) r.nodeType === 1 && i.push({ element: r, left: r.scrollLeft, top: r.scrollTop });
      for (typeof s.focus == "function" && s.focus(), s = 0; s < i.length; s++) r = i[s], r.element.scrollLeft = r.left, r.element.scrollTop = r.top;
    }
  }
  var L6 = d && "documentMode" in document && 11 >= document.documentMode, oa = null, ql = null, ms = null, $l = !1;
  function uh(r, i, s) {
    var u = s.window === s ? s.document : s.nodeType === 9 ? s : s.ownerDocument;
    $l || oa == null || oa !== tr(u) || (u = oa, "selectionStart" in u && jl(u) ? u = { start: u.selectionStart, end: u.selectionEnd } : (u = (u.ownerDocument && u.ownerDocument.defaultView || window).getSelection(), u = { anchorNode: u.anchorNode, anchorOffset: u.anchorOffset, focusNode: u.focusNode, focusOffset: u.focusOffset }), ms && fs(ms, u) || (ms = u, u = C0(ql, "onSelect"), 0 < u.length && (i = new Pl("onSelect", "select", null, i, s), r.push({ event: i, listeners: u }), i.target = oa)));
  }
  function S0(r, i) {
    var s = {};
    return s[r.toLowerCase()] = i.toLowerCase(), s["Webkit" + r] = "webkit" + i, s["Moz" + r] = "moz" + i, s;
  }
  var la = { animationend: S0("Animation", "AnimationEnd"), animationiteration: S0("Animation", "AnimationIteration"), animationstart: S0("Animation", "AnimationStart"), transitionend: S0("Transition", "TransitionEnd") }, Hl = {}, ch = {};
  d && (ch = document.createElement("div").style, "AnimationEvent" in window || (delete la.animationend.animation, delete la.animationiteration.animation, delete la.animationstart.animation), "TransitionEvent" in window || delete la.transitionend.transition);
  function k0(r) {
    if (Hl[r]) return Hl[r];
    if (!la[r]) return r;
    var i = la[r], s;
    for (s in i) if (i.hasOwnProperty(s) && s in ch) return Hl[r] = i[s];
    return r;
  }
  var dh = k0("animationend"), hh = k0("animationiteration"), fh = k0("animationstart"), mh = k0("transitionend"), ph = /* @__PURE__ */ new Map(), vh = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Kn(r, i) {
    ph.set(r, i), l(i, [r]);
  }
  for (var _l = 0; _l < vh.length; _l++) {
    var Ul = vh[_l], I6 = Ul.toLowerCase(), B6 = Ul[0].toUpperCase() + Ul.slice(1);
    Kn(I6, "on" + B6);
  }
  Kn(dh, "onAnimationEnd"), Kn(hh, "onAnimationIteration"), Kn(fh, "onAnimationStart"), Kn("dblclick", "onDoubleClick"), Kn("focusin", "onFocus"), Kn("focusout", "onBlur"), Kn(mh, "onTransitionEnd"), c("onMouseEnter", ["mouseout", "mouseover"]), c("onMouseLeave", ["mouseout", "mouseover"]), c("onPointerEnter", ["pointerout", "pointerover"]), c("onPointerLeave", ["pointerout", "pointerover"]), l("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), l("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), l("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), l("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), l("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), l("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var ps = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), O6 = new Set("cancel close invalid load scroll toggle".split(" ").concat(ps));
  function gh(r, i, s) {
    var u = r.type || "unknown-event";
    r.currentTarget = s, es(u, i, void 0, r), r.currentTarget = null;
  }
  function yh(r, i) {
    i = (i & 4) !== 0;
    for (var s = 0; s < r.length; s++) {
      var u = r[s], h = u.event;
      u = u.listeners;
      e: {
        var p = void 0;
        if (i) for (var b = u.length - 1; 0 <= b; b--) {
          var C = u[b], D = C.instance, $ = C.currentTarget;
          if (C = C.listener, D !== p && h.isPropagationStopped()) break e;
          gh(h, C, $), p = D;
        }
        else for (b = 0; b < u.length; b++) {
          if (C = u[b], D = C.instance, $ = C.currentTarget, C = C.listener, D !== p && h.isPropagationStopped()) break e;
          gh(h, C, $), p = D;
        }
      }
    }
    if (ta) throw r = Za, ta = !1, Za = null, r;
  }
  function rt(r, i) {
    var s = i[Jl];
    s === void 0 && (s = i[Jl] = /* @__PURE__ */ new Set());
    var u = r + "__bubble";
    s.has(u) || (wh(i, r, 2, !1), s.add(u));
  }
  function Wl(r, i, s) {
    var u = 0;
    i && (u |= 4), wh(s, r, u, i);
  }
  var E0 = "_reactListening" + Math.random().toString(36).slice(2);
  function vs(r) {
    if (!r[E0]) {
      r[E0] = !0, a.forEach(function(s) {
        s !== "selectionchange" && (O6.has(s) || Wl(s, !1, r), Wl(s, !0, r));
      });
      var i = r.nodeType === 9 ? r : r.ownerDocument;
      i === null || i[E0] || (i[E0] = !0, Wl("selectionchange", !1, i));
    }
  }
  function wh(r, i, s, u) {
    switch ($d(i)) {
      case 1:
        var h = Q3;
        break;
      case 4:
        h = Z3;
        break;
      default:
        h = Al;
    }
    s = h.bind(null, i, s, r), h = void 0, !Ci || i !== "touchstart" && i !== "touchmove" && i !== "wheel" || (h = !0), u ? h !== void 0 ? r.addEventListener(i, s, { capture: !0, passive: h }) : r.addEventListener(i, s, !0) : h !== void 0 ? r.addEventListener(i, s, { passive: h }) : r.addEventListener(i, s, !1);
  }
  function Gl(r, i, s, u, h) {
    var p = u;
    if ((i & 1) === 0 && (i & 2) === 0 && u !== null) e: for (; ; ) {
      if (u === null) return;
      var b = u.tag;
      if (b === 3 || b === 4) {
        var C = u.stateNode.containerInfo;
        if (C === h || C.nodeType === 8 && C.parentNode === h) break;
        if (b === 4) for (b = u.return; b !== null; ) {
          var D = b.tag;
          if ((D === 3 || D === 4) && (D = b.stateNode.containerInfo, D === h || D.nodeType === 8 && D.parentNode === h)) return;
          b = b.return;
        }
        for (; C !== null; ) {
          if (b = zi(C), b === null) return;
          if (D = b.tag, D === 5 || D === 6) {
            u = p = b;
            continue e;
          }
          C = C.parentNode;
        }
      }
      u = u.return;
    }
    Qa(function() {
      var $ = p, X = Mr(s), J = [];
      e: {
        var K = ph.get(r);
        if (K !== void 0) {
          var ce = Pl, fe = r;
          switch (r) {
            case "keypress":
              if (y0(s) === 0) break e;
            case "keydown":
            case "keyup":
              ce = f6;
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
              if (s.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              ce = Ud;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ce = t6;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ce = v6;
              break;
            case dh:
            case hh:
            case fh:
              ce = i6;
              break;
            case mh:
              ce = y6;
              break;
            case "scroll":
              ce = J3;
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
              ce = Gd;
          }
          var ge = (i & 4) !== 0, gt = !ge && r === "scroll", B = ge ? K !== null ? K + "Capture" : null : K;
          ge = [];
          for (var N = $, F; N !== null; ) {
            F = N;
            var ie = F.stateNode;
            if (F.tag === 5 && ie !== null && (F = ie, B !== null && (ie = Hn(N, B), ie != null && ge.push(gs(N, ie, F)))), gt) break;
            N = N.return;
          }
          0 < ge.length && (K = new ce(K, fe, null, s, X), J.push({ event: K, listeners: ge }));
        }
      }
      if ((i & 7) === 0) {
        e: {
          if (K = r === "mouseover" || r === "pointerover", ce = r === "mouseout" || r === "pointerout", K && s !== Ya && (fe = s.relatedTarget || s.fromElement) && (zi(fe) || fe[wn])) break e;
          if ((ce || K) && (K = X.window === X ? X : (K = X.ownerDocument) ? K.defaultView || K.parentWindow : window, ce ? (fe = s.relatedTarget || s.toElement, ce = $, fe = fe ? zi(fe) : null, fe !== null && (gt = gn(fe), fe !== gt || fe.tag !== 5 && fe.tag !== 6) && (fe = null)) : (ce = null, fe = $), ce !== fe)) {
            if (ge = Ud, ie = "onMouseLeave", B = "onMouseEnter", N = "mouse", (r === "pointerout" || r === "pointerover") && (ge = Gd, ie = "onPointerLeave", B = "onPointerEnter", N = "pointer"), gt = ce == null ? K : da(ce), F = fe == null ? K : da(fe), K = new ge(ie, N + "leave", ce, s, X), K.target = gt, K.relatedTarget = F, ie = null, zi(X) === $ && (ge = new ge(B, N + "enter", fe, s, X), ge.target = F, ge.relatedTarget = gt, ie = ge), gt = ie, ce && fe) t: {
              for (ge = ce, B = fe, N = 0, F = ge; F; F = ua(F)) N++;
              for (F = 0, ie = B; ie; ie = ua(ie)) F++;
              for (; 0 < N - F; ) ge = ua(ge), N--;
              for (; 0 < F - N; ) B = ua(B), F--;
              for (; N--; ) {
                if (ge === B || B !== null && ge === B.alternate) break t;
                ge = ua(ge), B = ua(B);
              }
              ge = null;
            }
            else ge = null;
            ce !== null && xh(J, K, ce, ge, !1), fe !== null && gt !== null && xh(J, gt, fe, ge, !0);
          }
        }
        e: {
          if (K = $ ? da($) : window, ce = K.nodeName && K.nodeName.toLowerCase(), ce === "select" || ce === "input" && K.type === "file") var ye = M6;
          else if (Jd(K)) if (th) ye = D6;
          else {
            ye = A6;
            var xe = R6;
          }
          else (ce = K.nodeName) && ce.toLowerCase() === "input" && (K.type === "checkbox" || K.type === "radio") && (ye = z6);
          if (ye && (ye = ye(r, $))) {
            eh(J, ye, s, X);
            break e;
          }
          xe && xe(r, K, $), r === "focusout" && (xe = K._wrapperState) && xe.controlled && K.type === "number" && Vr(K, "number", K.value);
        }
        switch (xe = $ ? da($) : window, r) {
          case "focusin":
            (Jd(xe) || xe.contentEditable === "true") && (oa = xe, ql = $, ms = null);
            break;
          case "focusout":
            ms = ql = oa = null;
            break;
          case "mousedown":
            $l = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            $l = !1, uh(J, s, X);
            break;
          case "selectionchange":
            if (L6) break;
          case "keydown":
          case "keyup":
            uh(J, s, X);
        }
        var be;
        if (Ol) e: {
          switch (r) {
            case "compositionstart":
              var Ce = "onCompositionStart";
              break e;
            case "compositionend":
              Ce = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Ce = "onCompositionUpdate";
              break e;
          }
          Ce = void 0;
        }
        else sa ? Qd(r, s) && (Ce = "onCompositionEnd") : r === "keydown" && s.keyCode === 229 && (Ce = "onCompositionStart");
        Ce && (Yd && s.locale !== "ko" && (sa || Ce !== "onCompositionStart" ? Ce === "onCompositionEnd" && sa && (be = Hd()) : (Yn = X, Dl = "value" in Yn ? Yn.value : Yn.textContent, sa = !0)), xe = C0($, Ce), 0 < xe.length && (Ce = new Wd(Ce, r, null, s, X), J.push({ event: Ce, listeners: xe }), be ? Ce.data = be : (be = Zd(s), be !== null && (Ce.data = be)))), (be = S6 ? k6(r, s) : E6(r, s)) && ($ = C0($, "onBeforeInput"), 0 < $.length && (X = new Wd("onBeforeInput", "beforeinput", null, s, X), J.push({ event: X, listeners: $ }), X.data = be));
      }
      yh(J, i);
    });
  }
  function gs(r, i, s) {
    return { instance: r, listener: i, currentTarget: s };
  }
  function C0(r, i) {
    for (var s = i + "Capture", u = []; r !== null; ) {
      var h = r, p = h.stateNode;
      h.tag === 5 && p !== null && (h = p, p = Hn(r, s), p != null && u.unshift(gs(r, p, h)), p = Hn(r, i), p != null && u.push(gs(r, p, h))), r = r.return;
    }
    return u;
  }
  function ua(r) {
    if (r === null) return null;
    do
      r = r.return;
    while (r && r.tag !== 5);
    return r || null;
  }
  function xh(r, i, s, u, h) {
    for (var p = i._reactName, b = []; s !== null && s !== u; ) {
      var C = s, D = C.alternate, $ = C.stateNode;
      if (D !== null && D === u) break;
      C.tag === 5 && $ !== null && (C = $, h ? (D = Hn(s, p), D != null && b.unshift(gs(s, D, C))) : h || (D = Hn(s, p), D != null && b.push(gs(s, D, C)))), s = s.return;
    }
    b.length !== 0 && r.push({ event: i, listeners: b });
  }
  var F6 = /\r\n?/g, V6 = /\u0000|\uFFFD/g;
  function bh(r) {
    return (typeof r == "string" ? r : "" + r).replace(F6, `
`).replace(V6, "");
  }
  function T0(r, i, s) {
    if (i = bh(i), bh(r) !== i && s) throw Error(n(425));
  }
  function M0() {
  }
  var Yl = null, Kl = null;
  function Xl(r, i) {
    return r === "textarea" || r === "noscript" || typeof i.children == "string" || typeof i.children == "number" || typeof i.dangerouslySetInnerHTML == "object" && i.dangerouslySetInnerHTML !== null && i.dangerouslySetInnerHTML.__html != null;
  }
  var Ql = typeof setTimeout == "function" ? setTimeout : void 0, j6 = typeof clearTimeout == "function" ? clearTimeout : void 0, Sh = typeof Promise == "function" ? Promise : void 0, q6 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Sh < "u" ? function(r) {
    return Sh.resolve(null).then(r).catch($6);
  } : Ql;
  function $6(r) {
    setTimeout(function() {
      throw r;
    });
  }
  function Zl(r, i) {
    var s = i, u = 0;
    do {
      var h = s.nextSibling;
      if (r.removeChild(s), h && h.nodeType === 8) if (s = h.data, s === "/$") {
        if (u === 0) {
          r.removeChild(h), os(i);
          return;
        }
        u--;
      } else s !== "$" && s !== "$?" && s !== "$!" || u++;
      s = h;
    } while (s);
    os(i);
  }
  function Xn(r) {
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
  function kh(r) {
    r = r.previousSibling;
    for (var i = 0; r; ) {
      if (r.nodeType === 8) {
        var s = r.data;
        if (s === "$" || s === "$!" || s === "$?") {
          if (i === 0) return r;
          i--;
        } else s === "/$" && i++;
      }
      r = r.previousSibling;
    }
    return null;
  }
  var ca = Math.random().toString(36).slice(2), en = "__reactFiber$" + ca, ys = "__reactProps$" + ca, wn = "__reactContainer$" + ca, Jl = "__reactEvents$" + ca, H6 = "__reactListeners$" + ca, _6 = "__reactHandles$" + ca;
  function zi(r) {
    var i = r[en];
    if (i) return i;
    for (var s = r.parentNode; s; ) {
      if (i = s[wn] || s[en]) {
        if (s = i.alternate, i.child !== null || s !== null && s.child !== null) for (r = kh(r); r !== null; ) {
          if (s = r[en]) return s;
          r = kh(r);
        }
        return i;
      }
      r = s, s = r.parentNode;
    }
    return null;
  }
  function ws(r) {
    return r = r[en] || r[wn], !r || r.tag !== 5 && r.tag !== 6 && r.tag !== 13 && r.tag !== 3 ? null : r;
  }
  function da(r) {
    if (r.tag === 5 || r.tag === 6) return r.stateNode;
    throw Error(n(33));
  }
  function R0(r) {
    return r[ys] || null;
  }
  var eu = [], ha = -1;
  function Qn(r) {
    return { current: r };
  }
  function nt(r) {
    0 > ha || (r.current = eu[ha], eu[ha] = null, ha--);
  }
  function tt(r, i) {
    ha++, eu[ha] = r.current, r.current = i;
  }
  var Zn = {}, qt = Qn(Zn), ir = Qn(!1), Di = Zn;
  function fa(r, i) {
    var s = r.type.contextTypes;
    if (!s) return Zn;
    var u = r.stateNode;
    if (u && u.__reactInternalMemoizedUnmaskedChildContext === i) return u.__reactInternalMemoizedMaskedChildContext;
    var h = {}, p;
    for (p in s) h[p] = i[p];
    return u && (r = r.stateNode, r.__reactInternalMemoizedUnmaskedChildContext = i, r.__reactInternalMemoizedMaskedChildContext = h), h;
  }
  function ar(r) {
    return r = r.childContextTypes, r != null;
  }
  function A0() {
    nt(ir), nt(qt);
  }
  function Eh(r, i, s) {
    if (qt.current !== Zn) throw Error(n(168));
    tt(qt, i), tt(ir, s);
  }
  function Ch(r, i, s) {
    var u = r.stateNode;
    if (i = i.childContextTypes, typeof u.getChildContext != "function") return s;
    u = u.getChildContext();
    for (var h in u) if (!(h in i)) throw Error(n(108, Ne(r) || "Unknown", h));
    return oe({}, s, u);
  }
  function z0(r) {
    return r = (r = r.stateNode) && r.__reactInternalMemoizedMergedChildContext || Zn, Di = qt.current, tt(qt, r), tt(ir, ir.current), !0;
  }
  function Th(r, i, s) {
    var u = r.stateNode;
    if (!u) throw Error(n(169));
    s ? (r = Ch(r, i, Di), u.__reactInternalMemoizedMergedChildContext = r, nt(ir), nt(qt), tt(qt, r)) : nt(ir), tt(ir, s);
  }
  var xn = null, D0 = !1, tu = !1;
  function Mh(r) {
    xn === null ? xn = [r] : xn.push(r);
  }
  function U6(r) {
    D0 = !0, Mh(r);
  }
  function Jn() {
    if (!tu && xn !== null) {
      tu = !0;
      var r = 0, i = Ke;
      try {
        var s = xn;
        for (Ke = 1; r < s.length; r++) {
          var u = s[r];
          do
            u = u(!0);
          while (u !== null);
        }
        xn = null, D0 = !1;
      } catch (h) {
        throw xn !== null && (xn = xn.slice(r + 1)), ve(rr, Jn), h;
      } finally {
        Ke = i, tu = !1;
      }
    }
    return null;
  }
  var ma = [], pa = 0, P0 = null, N0 = 0, Ar = [], zr = 0, Pi = null, bn = 1, Sn = "";
  function Ni(r, i) {
    ma[pa++] = N0, ma[pa++] = P0, P0 = r, N0 = i;
  }
  function Rh(r, i, s) {
    Ar[zr++] = bn, Ar[zr++] = Sn, Ar[zr++] = Pi, Pi = r;
    var u = bn;
    r = Sn;
    var h = 32 - jt(u) - 1;
    u &= ~(1 << h), s += 1;
    var p = 32 - jt(i) + h;
    if (30 < p) {
      var b = h - h % 5;
      p = (u & (1 << b) - 1).toString(32), u >>= b, h -= b, bn = 1 << 32 - jt(i) + h | s << h | u, Sn = p + r;
    } else bn = 1 << p | s << h | u, Sn = r;
  }
  function ru(r) {
    r.return !== null && (Ni(r, 1), Rh(r, 1, 0));
  }
  function nu(r) {
    for (; r === P0; ) P0 = ma[--pa], ma[pa] = null, N0 = ma[--pa], ma[pa] = null;
    for (; r === Pi; ) Pi = Ar[--zr], Ar[zr] = null, Sn = Ar[--zr], Ar[zr] = null, bn = Ar[--zr], Ar[zr] = null;
  }
  var pr = null, vr = null, st = !1, _r = null;
  function Ah(r, i) {
    var s = Lr(5, null, null, 0);
    s.elementType = "DELETED", s.stateNode = i, s.return = r, i = r.deletions, i === null ? (r.deletions = [s], r.flags |= 16) : i.push(s);
  }
  function zh(r, i) {
    switch (r.tag) {
      case 5:
        var s = r.type;
        return i = i.nodeType !== 1 || s.toLowerCase() !== i.nodeName.toLowerCase() ? null : i, i !== null ? (r.stateNode = i, pr = r, vr = Xn(i.firstChild), !0) : !1;
      case 6:
        return i = r.pendingProps === "" || i.nodeType !== 3 ? null : i, i !== null ? (r.stateNode = i, pr = r, vr = null, !0) : !1;
      case 13:
        return i = i.nodeType !== 8 ? null : i, i !== null ? (s = Pi !== null ? { id: bn, overflow: Sn } : null, r.memoizedState = { dehydrated: i, treeContext: s, retryLane: 1073741824 }, s = Lr(18, null, null, 0), s.stateNode = i, s.return = r, r.child = s, pr = r, vr = null, !0) : !1;
      default:
        return !1;
    }
  }
  function iu(r) {
    return (r.mode & 1) !== 0 && (r.flags & 128) === 0;
  }
  function au(r) {
    if (st) {
      var i = vr;
      if (i) {
        var s = i;
        if (!zh(r, i)) {
          if (iu(r)) throw Error(n(418));
          i = Xn(s.nextSibling);
          var u = pr;
          i && zh(r, i) ? Ah(u, s) : (r.flags = r.flags & -4097 | 2, st = !1, pr = r);
        }
      } else {
        if (iu(r)) throw Error(n(418));
        r.flags = r.flags & -4097 | 2, st = !1, pr = r;
      }
    }
  }
  function Dh(r) {
    for (r = r.return; r !== null && r.tag !== 5 && r.tag !== 3 && r.tag !== 13; ) r = r.return;
    pr = r;
  }
  function L0(r) {
    if (r !== pr) return !1;
    if (!st) return Dh(r), st = !0, !1;
    var i;
    if ((i = r.tag !== 3) && !(i = r.tag !== 5) && (i = r.type, i = i !== "head" && i !== "body" && !Xl(r.type, r.memoizedProps)), i && (i = vr)) {
      if (iu(r)) throw Ph(), Error(n(418));
      for (; i; ) Ah(r, i), i = Xn(i.nextSibling);
    }
    if (Dh(r), r.tag === 13) {
      if (r = r.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(n(317));
      e: {
        for (r = r.nextSibling, i = 0; r; ) {
          if (r.nodeType === 8) {
            var s = r.data;
            if (s === "/$") {
              if (i === 0) {
                vr = Xn(r.nextSibling);
                break e;
              }
              i--;
            } else s !== "$" && s !== "$!" && s !== "$?" || i++;
          }
          r = r.nextSibling;
        }
        vr = null;
      }
    } else vr = pr ? Xn(r.stateNode.nextSibling) : null;
    return !0;
  }
  function Ph() {
    for (var r = vr; r; ) r = Xn(r.nextSibling);
  }
  function va() {
    vr = pr = null, st = !1;
  }
  function su(r) {
    _r === null ? _r = [r] : _r.push(r);
  }
  var W6 = H.ReactCurrentBatchConfig;
  function xs(r, i, s) {
    if (r = s.ref, r !== null && typeof r != "function" && typeof r != "object") {
      if (s._owner) {
        if (s = s._owner, s) {
          if (s.tag !== 1) throw Error(n(309));
          var u = s.stateNode;
        }
        if (!u) throw Error(n(147, r));
        var h = u, p = "" + r;
        return i !== null && i.ref !== null && typeof i.ref == "function" && i.ref._stringRef === p ? i.ref : (i = function(b) {
          var C = h.refs;
          b === null ? delete C[p] : C[p] = b;
        }, i._stringRef = p, i);
      }
      if (typeof r != "string") throw Error(n(284));
      if (!s._owner) throw Error(n(290, r));
    }
    return r;
  }
  function I0(r, i) {
    throw r = Object.prototype.toString.call(i), Error(n(31, r === "[object Object]" ? "object with keys {" + Object.keys(i).join(", ") + "}" : r));
  }
  function Nh(r) {
    var i = r._init;
    return i(r._payload);
  }
  function Lh(r) {
    function i(B, N) {
      if (r) {
        var F = B.deletions;
        F === null ? (B.deletions = [N], B.flags |= 16) : F.push(N);
      }
    }
    function s(B, N) {
      if (!r) return null;
      for (; N !== null; ) i(B, N), N = N.sibling;
      return null;
    }
    function u(B, N) {
      for (B = /* @__PURE__ */ new Map(); N !== null; ) N.key !== null ? B.set(N.key, N) : B.set(N.index, N), N = N.sibling;
      return B;
    }
    function h(B, N) {
      return B = oi(B, N), B.index = 0, B.sibling = null, B;
    }
    function p(B, N, F) {
      return B.index = F, r ? (F = B.alternate, F !== null ? (F = F.index, F < N ? (B.flags |= 2, N) : F) : (B.flags |= 2, N)) : (B.flags |= 1048576, N);
    }
    function b(B) {
      return r && B.alternate === null && (B.flags |= 2), B;
    }
    function C(B, N, F, ie) {
      return N === null || N.tag !== 6 ? (N = Qu(F, B.mode, ie), N.return = B, N) : (N = h(N, F), N.return = B, N);
    }
    function D(B, N, F, ie) {
      var ye = F.type;
      return ye === L ? X(B, N, F.props.children, ie, F.key) : N !== null && (N.elementType === ye || typeof ye == "object" && ye !== null && ye.$$typeof === Ge && Nh(ye) === N.type) ? (ie = h(N, F.props), ie.ref = xs(B, N, F), ie.return = B, ie) : (ie = ao(F.type, F.key, F.props, null, B.mode, ie), ie.ref = xs(B, N, F), ie.return = B, ie);
    }
    function $(B, N, F, ie) {
      return N === null || N.tag !== 4 || N.stateNode.containerInfo !== F.containerInfo || N.stateNode.implementation !== F.implementation ? (N = Zu(F, B.mode, ie), N.return = B, N) : (N = h(N, F.children || []), N.return = B, N);
    }
    function X(B, N, F, ie, ye) {
      return N === null || N.tag !== 7 ? (N = qi(F, B.mode, ie, ye), N.return = B, N) : (N = h(N, F), N.return = B, N);
    }
    function J(B, N, F) {
      if (typeof N == "string" && N !== "" || typeof N == "number") return N = Qu("" + N, B.mode, F), N.return = B, N;
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case Z:
            return F = ao(N.type, N.key, N.props, null, B.mode, F), F.ref = xs(B, null, N), F.return = B, F;
          case ee:
            return N = Zu(N, B.mode, F), N.return = B, N;
          case Ge:
            var ie = N._init;
            return J(B, ie(N._payload), F);
        }
        if (Gt(N) || pe(N)) return N = qi(N, B.mode, F, null), N.return = B, N;
        I0(B, N);
      }
      return null;
    }
    function K(B, N, F, ie) {
      var ye = N !== null ? N.key : null;
      if (typeof F == "string" && F !== "" || typeof F == "number") return ye !== null ? null : C(B, N, "" + F, ie);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case Z:
            return F.key === ye ? D(B, N, F, ie) : null;
          case ee:
            return F.key === ye ? $(B, N, F, ie) : null;
          case Ge:
            return ye = F._init, K(
              B,
              N,
              ye(F._payload),
              ie
            );
        }
        if (Gt(F) || pe(F)) return ye !== null ? null : X(B, N, F, ie, null);
        I0(B, F);
      }
      return null;
    }
    function ce(B, N, F, ie, ye) {
      if (typeof ie == "string" && ie !== "" || typeof ie == "number") return B = B.get(F) || null, C(N, B, "" + ie, ye);
      if (typeof ie == "object" && ie !== null) {
        switch (ie.$$typeof) {
          case Z:
            return B = B.get(ie.key === null ? F : ie.key) || null, D(N, B, ie, ye);
          case ee:
            return B = B.get(ie.key === null ? F : ie.key) || null, $(N, B, ie, ye);
          case Ge:
            var xe = ie._init;
            return ce(B, N, F, xe(ie._payload), ye);
        }
        if (Gt(ie) || pe(ie)) return B = B.get(F) || null, X(N, B, ie, ye, null);
        I0(N, ie);
      }
      return null;
    }
    function fe(B, N, F, ie) {
      for (var ye = null, xe = null, be = N, Ce = N = 0, Lt = null; be !== null && Ce < F.length; Ce++) {
        be.index > Ce ? (Lt = be, be = null) : Lt = be.sibling;
        var _e = K(B, be, F[Ce], ie);
        if (_e === null) {
          be === null && (be = Lt);
          break;
        }
        r && be && _e.alternate === null && i(B, be), N = p(_e, N, Ce), xe === null ? ye = _e : xe.sibling = _e, xe = _e, be = Lt;
      }
      if (Ce === F.length) return s(B, be), st && Ni(B, Ce), ye;
      if (be === null) {
        for (; Ce < F.length; Ce++) be = J(B, F[Ce], ie), be !== null && (N = p(be, N, Ce), xe === null ? ye = be : xe.sibling = be, xe = be);
        return st && Ni(B, Ce), ye;
      }
      for (be = u(B, be); Ce < F.length; Ce++) Lt = ce(be, B, Ce, F[Ce], ie), Lt !== null && (r && Lt.alternate !== null && be.delete(Lt.key === null ? Ce : Lt.key), N = p(Lt, N, Ce), xe === null ? ye = Lt : xe.sibling = Lt, xe = Lt);
      return r && be.forEach(function(li) {
        return i(B, li);
      }), st && Ni(B, Ce), ye;
    }
    function ge(B, N, F, ie) {
      var ye = pe(F);
      if (typeof ye != "function") throw Error(n(150));
      if (F = ye.call(F), F == null) throw Error(n(151));
      for (var xe = ye = null, be = N, Ce = N = 0, Lt = null, _e = F.next(); be !== null && !_e.done; Ce++, _e = F.next()) {
        be.index > Ce ? (Lt = be, be = null) : Lt = be.sibling;
        var li = K(B, be, _e.value, ie);
        if (li === null) {
          be === null && (be = Lt);
          break;
        }
        r && be && li.alternate === null && i(B, be), N = p(li, N, Ce), xe === null ? ye = li : xe.sibling = li, xe = li, be = Lt;
      }
      if (_e.done) return s(
        B,
        be
      ), st && Ni(B, Ce), ye;
      if (be === null) {
        for (; !_e.done; Ce++, _e = F.next()) _e = J(B, _e.value, ie), _e !== null && (N = p(_e, N, Ce), xe === null ? ye = _e : xe.sibling = _e, xe = _e);
        return st && Ni(B, Ce), ye;
      }
      for (be = u(B, be); !_e.done; Ce++, _e = F.next()) _e = ce(be, B, Ce, _e.value, ie), _e !== null && (r && _e.alternate !== null && be.delete(_e.key === null ? Ce : _e.key), N = p(_e, N, Ce), xe === null ? ye = _e : xe.sibling = _e, xe = _e);
      return r && be.forEach(function(C7) {
        return i(B, C7);
      }), st && Ni(B, Ce), ye;
    }
    function gt(B, N, F, ie) {
      if (typeof F == "object" && F !== null && F.type === L && F.key === null && (F = F.props.children), typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case Z:
            e: {
              for (var ye = F.key, xe = N; xe !== null; ) {
                if (xe.key === ye) {
                  if (ye = F.type, ye === L) {
                    if (xe.tag === 7) {
                      s(B, xe.sibling), N = h(xe, F.props.children), N.return = B, B = N;
                      break e;
                    }
                  } else if (xe.elementType === ye || typeof ye == "object" && ye !== null && ye.$$typeof === Ge && Nh(ye) === xe.type) {
                    s(B, xe.sibling), N = h(xe, F.props), N.ref = xs(B, xe, F), N.return = B, B = N;
                    break e;
                  }
                  s(B, xe);
                  break;
                } else i(B, xe);
                xe = xe.sibling;
              }
              F.type === L ? (N = qi(F.props.children, B.mode, ie, F.key), N.return = B, B = N) : (ie = ao(F.type, F.key, F.props, null, B.mode, ie), ie.ref = xs(B, N, F), ie.return = B, B = ie);
            }
            return b(B);
          case ee:
            e: {
              for (xe = F.key; N !== null; ) {
                if (N.key === xe) if (N.tag === 4 && N.stateNode.containerInfo === F.containerInfo && N.stateNode.implementation === F.implementation) {
                  s(B, N.sibling), N = h(N, F.children || []), N.return = B, B = N;
                  break e;
                } else {
                  s(B, N);
                  break;
                }
                else i(B, N);
                N = N.sibling;
              }
              N = Zu(F, B.mode, ie), N.return = B, B = N;
            }
            return b(B);
          case Ge:
            return xe = F._init, gt(B, N, xe(F._payload), ie);
        }
        if (Gt(F)) return fe(B, N, F, ie);
        if (pe(F)) return ge(B, N, F, ie);
        I0(B, F);
      }
      return typeof F == "string" && F !== "" || typeof F == "number" ? (F = "" + F, N !== null && N.tag === 6 ? (s(B, N.sibling), N = h(N, F), N.return = B, B = N) : (s(B, N), N = Qu(F, B.mode, ie), N.return = B, B = N), b(B)) : s(B, N);
    }
    return gt;
  }
  var ga = Lh(!0), Ih = Lh(!1), B0 = Qn(null), O0 = null, ya = null, ou = null;
  function lu() {
    ou = ya = O0 = null;
  }
  function uu(r) {
    var i = B0.current;
    nt(B0), r._currentValue = i;
  }
  function cu(r, i, s) {
    for (; r !== null; ) {
      var u = r.alternate;
      if ((r.childLanes & i) !== i ? (r.childLanes |= i, u !== null && (u.childLanes |= i)) : u !== null && (u.childLanes & i) !== i && (u.childLanes |= i), r === s) break;
      r = r.return;
    }
  }
  function wa(r, i) {
    O0 = r, ou = ya = null, r = r.dependencies, r !== null && r.firstContext !== null && ((r.lanes & i) !== 0 && (sr = !0), r.firstContext = null);
  }
  function Dr(r) {
    var i = r._currentValue;
    if (ou !== r) if (r = { context: r, memoizedValue: i, next: null }, ya === null) {
      if (O0 === null) throw Error(n(308));
      ya = r, O0.dependencies = { lanes: 0, firstContext: r };
    } else ya = ya.next = r;
    return i;
  }
  var Li = null;
  function du(r) {
    Li === null ? Li = [r] : Li.push(r);
  }
  function Bh(r, i, s, u) {
    var h = i.interleaved;
    return h === null ? (s.next = s, du(i)) : (s.next = h.next, h.next = s), i.interleaved = s, kn(r, u);
  }
  function kn(r, i) {
    r.lanes |= i;
    var s = r.alternate;
    for (s !== null && (s.lanes |= i), s = r, r = r.return; r !== null; ) r.childLanes |= i, s = r.alternate, s !== null && (s.childLanes |= i), s = r, r = r.return;
    return s.tag === 3 ? s.stateNode : null;
  }
  var ei = !1;
  function hu(r) {
    r.updateQueue = { baseState: r.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Oh(r, i) {
    r = r.updateQueue, i.updateQueue === r && (i.updateQueue = { baseState: r.baseState, firstBaseUpdate: r.firstBaseUpdate, lastBaseUpdate: r.lastBaseUpdate, shared: r.shared, effects: r.effects });
  }
  function En(r, i) {
    return { eventTime: r, lane: i, tag: 0, payload: null, callback: null, next: null };
  }
  function ti(r, i, s) {
    var u = r.updateQueue;
    if (u === null) return null;
    if (u = u.shared, (He & 2) !== 0) {
      var h = u.pending;
      return h === null ? i.next = i : (i.next = h.next, h.next = i), u.pending = i, kn(r, s);
    }
    return h = u.interleaved, h === null ? (i.next = i, du(u)) : (i.next = h.next, h.next = i), u.interleaved = i, kn(r, s);
  }
  function F0(r, i, s) {
    if (i = i.updateQueue, i !== null && (i = i.shared, (s & 4194240) !== 0)) {
      var u = i.lanes;
      u &= r.pendingLanes, s |= u, i.lanes = s, Tl(r, s);
    }
  }
  function Fh(r, i) {
    var s = r.updateQueue, u = r.alternate;
    if (u !== null && (u = u.updateQueue, s === u)) {
      var h = null, p = null;
      if (s = s.firstBaseUpdate, s !== null) {
        do {
          var b = { eventTime: s.eventTime, lane: s.lane, tag: s.tag, payload: s.payload, callback: s.callback, next: null };
          p === null ? h = p = b : p = p.next = b, s = s.next;
        } while (s !== null);
        p === null ? h = p = i : p = p.next = i;
      } else h = p = i;
      s = { baseState: u.baseState, firstBaseUpdate: h, lastBaseUpdate: p, shared: u.shared, effects: u.effects }, r.updateQueue = s;
      return;
    }
    r = s.lastBaseUpdate, r === null ? s.firstBaseUpdate = i : r.next = i, s.lastBaseUpdate = i;
  }
  function V0(r, i, s, u) {
    var h = r.updateQueue;
    ei = !1;
    var p = h.firstBaseUpdate, b = h.lastBaseUpdate, C = h.shared.pending;
    if (C !== null) {
      h.shared.pending = null;
      var D = C, $ = D.next;
      D.next = null, b === null ? p = $ : b.next = $, b = D;
      var X = r.alternate;
      X !== null && (X = X.updateQueue, C = X.lastBaseUpdate, C !== b && (C === null ? X.firstBaseUpdate = $ : C.next = $, X.lastBaseUpdate = D));
    }
    if (p !== null) {
      var J = h.baseState;
      b = 0, X = $ = D = null, C = p;
      do {
        var K = C.lane, ce = C.eventTime;
        if ((u & K) === K) {
          X !== null && (X = X.next = {
            eventTime: ce,
            lane: 0,
            tag: C.tag,
            payload: C.payload,
            callback: C.callback,
            next: null
          });
          e: {
            var fe = r, ge = C;
            switch (K = i, ce = s, ge.tag) {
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
                ei = !0;
            }
          }
          C.callback !== null && C.lane !== 0 && (r.flags |= 64, K = h.effects, K === null ? h.effects = [C] : K.push(C));
        } else ce = { eventTime: ce, lane: K, tag: C.tag, payload: C.payload, callback: C.callback, next: null }, X === null ? ($ = X = ce, D = J) : X = X.next = ce, b |= K;
        if (C = C.next, C === null) {
          if (C = h.shared.pending, C === null) break;
          K = C, C = K.next, K.next = null, h.lastBaseUpdate = K, h.shared.pending = null;
        }
      } while (!0);
      if (X === null && (D = J), h.baseState = D, h.firstBaseUpdate = $, h.lastBaseUpdate = X, i = h.shared.interleaved, i !== null) {
        h = i;
        do
          b |= h.lane, h = h.next;
        while (h !== i);
      } else p === null && (h.shared.lanes = 0);
      Oi |= b, r.lanes = b, r.memoizedState = J;
    }
  }
  function Vh(r, i, s) {
    if (r = i.effects, i.effects = null, r !== null) for (i = 0; i < r.length; i++) {
      var u = r[i], h = u.callback;
      if (h !== null) {
        if (u.callback = null, u = s, typeof h != "function") throw Error(n(191, h));
        h.call(u);
      }
    }
  }
  var bs = {}, tn = Qn(bs), Ss = Qn(bs), ks = Qn(bs);
  function Ii(r) {
    if (r === bs) throw Error(n(174));
    return r;
  }
  function fu(r, i) {
    switch (tt(ks, i), tt(Ss, r), tt(tn, bs), r = i.nodeType, r) {
      case 9:
      case 11:
        i = (i = i.documentElement) ? i.namespaceURI : Ei(null, "");
        break;
      default:
        r = r === 8 ? i.parentNode : i, i = r.namespaceURI || null, r = r.tagName, i = Ei(i, r);
    }
    nt(tn), tt(tn, i);
  }
  function xa() {
    nt(tn), nt(Ss), nt(ks);
  }
  function jh(r) {
    Ii(ks.current);
    var i = Ii(tn.current), s = Ei(i, r.type);
    i !== s && (tt(Ss, r), tt(tn, s));
  }
  function mu(r) {
    Ss.current === r && (nt(tn), nt(Ss));
  }
  var ut = Qn(0);
  function j0(r) {
    for (var i = r; i !== null; ) {
      if (i.tag === 13) {
        var s = i.memoizedState;
        if (s !== null && (s = s.dehydrated, s === null || s.data === "$?" || s.data === "$!")) return i;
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
  var pu = [];
  function vu() {
    for (var r = 0; r < pu.length; r++) pu[r]._workInProgressVersionPrimary = null;
    pu.length = 0;
  }
  var q0 = H.ReactCurrentDispatcher, gu = H.ReactCurrentBatchConfig, Bi = 0, ct = null, St = null, Pt = null, $0 = !1, Es = !1, Cs = 0, G6 = 0;
  function $t() {
    throw Error(n(321));
  }
  function yu(r, i) {
    if (i === null) return !1;
    for (var s = 0; s < i.length && s < r.length; s++) if (!Hr(r[s], i[s])) return !1;
    return !0;
  }
  function wu(r, i, s, u, h, p) {
    if (Bi = p, ct = i, i.memoizedState = null, i.updateQueue = null, i.lanes = 0, q0.current = r === null || r.memoizedState === null ? Q6 : Z6, r = s(u, h), Es) {
      p = 0;
      do {
        if (Es = !1, Cs = 0, 25 <= p) throw Error(n(301));
        p += 1, Pt = St = null, i.updateQueue = null, q0.current = J6, r = s(u, h);
      } while (Es);
    }
    if (q0.current = U0, i = St !== null && St.next !== null, Bi = 0, Pt = St = ct = null, $0 = !1, i) throw Error(n(300));
    return r;
  }
  function xu() {
    var r = Cs !== 0;
    return Cs = 0, r;
  }
  function rn() {
    var r = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Pt === null ? ct.memoizedState = Pt = r : Pt = Pt.next = r, Pt;
  }
  function Pr() {
    if (St === null) {
      var r = ct.alternate;
      r = r !== null ? r.memoizedState : null;
    } else r = St.next;
    var i = Pt === null ? ct.memoizedState : Pt.next;
    if (i !== null) Pt = i, St = r;
    else {
      if (r === null) throw Error(n(310));
      St = r, r = { memoizedState: St.memoizedState, baseState: St.baseState, baseQueue: St.baseQueue, queue: St.queue, next: null }, Pt === null ? ct.memoizedState = Pt = r : Pt = Pt.next = r;
    }
    return Pt;
  }
  function Ts(r, i) {
    return typeof i == "function" ? i(r) : i;
  }
  function bu(r) {
    var i = Pr(), s = i.queue;
    if (s === null) throw Error(n(311));
    s.lastRenderedReducer = r;
    var u = St, h = u.baseQueue, p = s.pending;
    if (p !== null) {
      if (h !== null) {
        var b = h.next;
        h.next = p.next, p.next = b;
      }
      u.baseQueue = h = p, s.pending = null;
    }
    if (h !== null) {
      p = h.next, u = u.baseState;
      var C = b = null, D = null, $ = p;
      do {
        var X = $.lane;
        if ((Bi & X) === X) D !== null && (D = D.next = { lane: 0, action: $.action, hasEagerState: $.hasEagerState, eagerState: $.eagerState, next: null }), u = $.hasEagerState ? $.eagerState : r(u, $.action);
        else {
          var J = {
            lane: X,
            action: $.action,
            hasEagerState: $.hasEagerState,
            eagerState: $.eagerState,
            next: null
          };
          D === null ? (C = D = J, b = u) : D = D.next = J, ct.lanes |= X, Oi |= X;
        }
        $ = $.next;
      } while ($ !== null && $ !== p);
      D === null ? b = u : D.next = C, Hr(u, i.memoizedState) || (sr = !0), i.memoizedState = u, i.baseState = b, i.baseQueue = D, s.lastRenderedState = u;
    }
    if (r = s.interleaved, r !== null) {
      h = r;
      do
        p = h.lane, ct.lanes |= p, Oi |= p, h = h.next;
      while (h !== r);
    } else h === null && (s.lanes = 0);
    return [i.memoizedState, s.dispatch];
  }
  function Su(r) {
    var i = Pr(), s = i.queue;
    if (s === null) throw Error(n(311));
    s.lastRenderedReducer = r;
    var u = s.dispatch, h = s.pending, p = i.memoizedState;
    if (h !== null) {
      s.pending = null;
      var b = h = h.next;
      do
        p = r(p, b.action), b = b.next;
      while (b !== h);
      Hr(p, i.memoizedState) || (sr = !0), i.memoizedState = p, i.baseQueue === null && (i.baseState = p), s.lastRenderedState = p;
    }
    return [p, u];
  }
  function qh() {
  }
  function $h(r, i) {
    var s = ct, u = Pr(), h = i(), p = !Hr(u.memoizedState, h);
    if (p && (u.memoizedState = h, sr = !0), u = u.queue, ku(Uh.bind(null, s, u, r), [r]), u.getSnapshot !== i || p || Pt !== null && Pt.memoizedState.tag & 1) {
      if (s.flags |= 2048, Ms(9, _h.bind(null, s, u, h, i), void 0, null), Nt === null) throw Error(n(349));
      (Bi & 30) !== 0 || Hh(s, i, h);
    }
    return h;
  }
  function Hh(r, i, s) {
    r.flags |= 16384, r = { getSnapshot: i, value: s }, i = ct.updateQueue, i === null ? (i = { lastEffect: null, stores: null }, ct.updateQueue = i, i.stores = [r]) : (s = i.stores, s === null ? i.stores = [r] : s.push(r));
  }
  function _h(r, i, s, u) {
    i.value = s, i.getSnapshot = u, Wh(i) && Gh(r);
  }
  function Uh(r, i, s) {
    return s(function() {
      Wh(i) && Gh(r);
    });
  }
  function Wh(r) {
    var i = r.getSnapshot;
    r = r.value;
    try {
      var s = i();
      return !Hr(r, s);
    } catch {
      return !0;
    }
  }
  function Gh(r) {
    var i = kn(r, 1);
    i !== null && Yr(i, r, 1, -1);
  }
  function Yh(r) {
    var i = rn();
    return typeof r == "function" && (r = r()), i.memoizedState = i.baseState = r, r = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ts, lastRenderedState: r }, i.queue = r, r = r.dispatch = X6.bind(null, ct, r), [i.memoizedState, r];
  }
  function Ms(r, i, s, u) {
    return r = { tag: r, create: i, destroy: s, deps: u, next: null }, i = ct.updateQueue, i === null ? (i = { lastEffect: null, stores: null }, ct.updateQueue = i, i.lastEffect = r.next = r) : (s = i.lastEffect, s === null ? i.lastEffect = r.next = r : (u = s.next, s.next = r, r.next = u, i.lastEffect = r)), r;
  }
  function Kh() {
    return Pr().memoizedState;
  }
  function H0(r, i, s, u) {
    var h = rn();
    ct.flags |= r, h.memoizedState = Ms(1 | i, s, void 0, u === void 0 ? null : u);
  }
  function _0(r, i, s, u) {
    var h = Pr();
    u = u === void 0 ? null : u;
    var p = void 0;
    if (St !== null) {
      var b = St.memoizedState;
      if (p = b.destroy, u !== null && yu(u, b.deps)) {
        h.memoizedState = Ms(i, s, p, u);
        return;
      }
    }
    ct.flags |= r, h.memoizedState = Ms(1 | i, s, p, u);
  }
  function Xh(r, i) {
    return H0(8390656, 8, r, i);
  }
  function ku(r, i) {
    return _0(2048, 8, r, i);
  }
  function Qh(r, i) {
    return _0(4, 2, r, i);
  }
  function Zh(r, i) {
    return _0(4, 4, r, i);
  }
  function Jh(r, i) {
    if (typeof i == "function") return r = r(), i(r), function() {
      i(null);
    };
    if (i != null) return r = r(), i.current = r, function() {
      i.current = null;
    };
  }
  function ef(r, i, s) {
    return s = s != null ? s.concat([r]) : null, _0(4, 4, Jh.bind(null, i, r), s);
  }
  function Eu() {
  }
  function tf(r, i) {
    var s = Pr();
    i = i === void 0 ? null : i;
    var u = s.memoizedState;
    return u !== null && i !== null && yu(i, u[1]) ? u[0] : (s.memoizedState = [r, i], r);
  }
  function rf(r, i) {
    var s = Pr();
    i = i === void 0 ? null : i;
    var u = s.memoizedState;
    return u !== null && i !== null && yu(i, u[1]) ? u[0] : (r = r(), s.memoizedState = [r, i], r);
  }
  function nf(r, i, s) {
    return (Bi & 21) === 0 ? (r.baseState && (r.baseState = !1, sr = !0), r.memoizedState = s) : (Hr(s, i) || (s = Nd(), ct.lanes |= s, Oi |= s, r.baseState = !0), i);
  }
  function Y6(r, i) {
    var s = Ke;
    Ke = s !== 0 && 4 > s ? s : 4, r(!0);
    var u = gu.transition;
    gu.transition = {};
    try {
      r(!1), i();
    } finally {
      Ke = s, gu.transition = u;
    }
  }
  function af() {
    return Pr().memoizedState;
  }
  function K6(r, i, s) {
    var u = ai(r);
    if (s = { lane: u, action: s, hasEagerState: !1, eagerState: null, next: null }, sf(r)) of(i, s);
    else if (s = Bh(r, i, s, u), s !== null) {
      var h = Kt();
      Yr(s, r, u, h), lf(s, i, u);
    }
  }
  function X6(r, i, s) {
    var u = ai(r), h = { lane: u, action: s, hasEagerState: !1, eagerState: null, next: null };
    if (sf(r)) of(i, h);
    else {
      var p = r.alternate;
      if (r.lanes === 0 && (p === null || p.lanes === 0) && (p = i.lastRenderedReducer, p !== null)) try {
        var b = i.lastRenderedState, C = p(b, s);
        if (h.hasEagerState = !0, h.eagerState = C, Hr(C, b)) {
          var D = i.interleaved;
          D === null ? (h.next = h, du(i)) : (h.next = D.next, D.next = h), i.interleaved = h;
          return;
        }
      } catch {
      } finally {
      }
      s = Bh(r, i, h, u), s !== null && (h = Kt(), Yr(s, r, u, h), lf(s, i, u));
    }
  }
  function sf(r) {
    var i = r.alternate;
    return r === ct || i !== null && i === ct;
  }
  function of(r, i) {
    Es = $0 = !0;
    var s = r.pending;
    s === null ? i.next = i : (i.next = s.next, s.next = i), r.pending = i;
  }
  function lf(r, i, s) {
    if ((s & 4194240) !== 0) {
      var u = i.lanes;
      u &= r.pendingLanes, s |= u, i.lanes = s, Tl(r, s);
    }
  }
  var U0 = { readContext: Dr, useCallback: $t, useContext: $t, useEffect: $t, useImperativeHandle: $t, useInsertionEffect: $t, useLayoutEffect: $t, useMemo: $t, useReducer: $t, useRef: $t, useState: $t, useDebugValue: $t, useDeferredValue: $t, useTransition: $t, useMutableSource: $t, useSyncExternalStore: $t, useId: $t, unstable_isNewReconciler: !1 }, Q6 = { readContext: Dr, useCallback: function(r, i) {
    return rn().memoizedState = [r, i === void 0 ? null : i], r;
  }, useContext: Dr, useEffect: Xh, useImperativeHandle: function(r, i, s) {
    return s = s != null ? s.concat([r]) : null, H0(
      4194308,
      4,
      Jh.bind(null, i, r),
      s
    );
  }, useLayoutEffect: function(r, i) {
    return H0(4194308, 4, r, i);
  }, useInsertionEffect: function(r, i) {
    return H0(4, 2, r, i);
  }, useMemo: function(r, i) {
    var s = rn();
    return i = i === void 0 ? null : i, r = r(), s.memoizedState = [r, i], r;
  }, useReducer: function(r, i, s) {
    var u = rn();
    return i = s !== void 0 ? s(i) : i, u.memoizedState = u.baseState = i, r = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: r, lastRenderedState: i }, u.queue = r, r = r.dispatch = K6.bind(null, ct, r), [u.memoizedState, r];
  }, useRef: function(r) {
    var i = rn();
    return r = { current: r }, i.memoizedState = r;
  }, useState: Yh, useDebugValue: Eu, useDeferredValue: function(r) {
    return rn().memoizedState = r;
  }, useTransition: function() {
    var r = Yh(!1), i = r[0];
    return r = Y6.bind(null, r[1]), rn().memoizedState = r, [i, r];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(r, i, s) {
    var u = ct, h = rn();
    if (st) {
      if (s === void 0) throw Error(n(407));
      s = s();
    } else {
      if (s = i(), Nt === null) throw Error(n(349));
      (Bi & 30) !== 0 || Hh(u, i, s);
    }
    h.memoizedState = s;
    var p = { value: s, getSnapshot: i };
    return h.queue = p, Xh(Uh.bind(
      null,
      u,
      p,
      r
    ), [r]), u.flags |= 2048, Ms(9, _h.bind(null, u, p, s, i), void 0, null), s;
  }, useId: function() {
    var r = rn(), i = Nt.identifierPrefix;
    if (st) {
      var s = Sn, u = bn;
      s = (u & ~(1 << 32 - jt(u) - 1)).toString(32) + s, i = ":" + i + "R" + s, s = Cs++, 0 < s && (i += "H" + s.toString(32)), i += ":";
    } else s = G6++, i = ":" + i + "r" + s.toString(32) + ":";
    return r.memoizedState = i;
  }, unstable_isNewReconciler: !1 }, Z6 = {
    readContext: Dr,
    useCallback: tf,
    useContext: Dr,
    useEffect: ku,
    useImperativeHandle: ef,
    useInsertionEffect: Qh,
    useLayoutEffect: Zh,
    useMemo: rf,
    useReducer: bu,
    useRef: Kh,
    useState: function() {
      return bu(Ts);
    },
    useDebugValue: Eu,
    useDeferredValue: function(r) {
      var i = Pr();
      return nf(i, St.memoizedState, r);
    },
    useTransition: function() {
      var r = bu(Ts)[0], i = Pr().memoizedState;
      return [r, i];
    },
    useMutableSource: qh,
    useSyncExternalStore: $h,
    useId: af,
    unstable_isNewReconciler: !1
  }, J6 = { readContext: Dr, useCallback: tf, useContext: Dr, useEffect: ku, useImperativeHandle: ef, useInsertionEffect: Qh, useLayoutEffect: Zh, useMemo: rf, useReducer: Su, useRef: Kh, useState: function() {
    return Su(Ts);
  }, useDebugValue: Eu, useDeferredValue: function(r) {
    var i = Pr();
    return St === null ? i.memoizedState = r : nf(i, St.memoizedState, r);
  }, useTransition: function() {
    var r = Su(Ts)[0], i = Pr().memoizedState;
    return [r, i];
  }, useMutableSource: qh, useSyncExternalStore: $h, useId: af, unstable_isNewReconciler: !1 };
  function Ur(r, i) {
    if (r && r.defaultProps) {
      i = oe({}, i), r = r.defaultProps;
      for (var s in r) i[s] === void 0 && (i[s] = r[s]);
      return i;
    }
    return i;
  }
  function Cu(r, i, s, u) {
    i = r.memoizedState, s = s(u, i), s = s == null ? i : oe({}, i, s), r.memoizedState = s, r.lanes === 0 && (r.updateQueue.baseState = s);
  }
  var W0 = { isMounted: function(r) {
    return (r = r._reactInternals) ? gn(r) === r : !1;
  }, enqueueSetState: function(r, i, s) {
    r = r._reactInternals;
    var u = Kt(), h = ai(r), p = En(u, h);
    p.payload = i, s != null && (p.callback = s), i = ti(r, p, h), i !== null && (Yr(i, r, h, u), F0(i, r, h));
  }, enqueueReplaceState: function(r, i, s) {
    r = r._reactInternals;
    var u = Kt(), h = ai(r), p = En(u, h);
    p.tag = 1, p.payload = i, s != null && (p.callback = s), i = ti(r, p, h), i !== null && (Yr(i, r, h, u), F0(i, r, h));
  }, enqueueForceUpdate: function(r, i) {
    r = r._reactInternals;
    var s = Kt(), u = ai(r), h = En(s, u);
    h.tag = 2, i != null && (h.callback = i), i = ti(r, h, u), i !== null && (Yr(i, r, u, s), F0(i, r, u));
  } };
  function uf(r, i, s, u, h, p, b) {
    return r = r.stateNode, typeof r.shouldComponentUpdate == "function" ? r.shouldComponentUpdate(u, p, b) : i.prototype && i.prototype.isPureReactComponent ? !fs(s, u) || !fs(h, p) : !0;
  }
  function cf(r, i, s) {
    var u = !1, h = Zn, p = i.contextType;
    return typeof p == "object" && p !== null ? p = Dr(p) : (h = ar(i) ? Di : qt.current, u = i.contextTypes, p = (u = u != null) ? fa(r, h) : Zn), i = new i(s, p), r.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = W0, r.stateNode = i, i._reactInternals = r, u && (r = r.stateNode, r.__reactInternalMemoizedUnmaskedChildContext = h, r.__reactInternalMemoizedMaskedChildContext = p), i;
  }
  function df(r, i, s, u) {
    r = i.state, typeof i.componentWillReceiveProps == "function" && i.componentWillReceiveProps(s, u), typeof i.UNSAFE_componentWillReceiveProps == "function" && i.UNSAFE_componentWillReceiveProps(s, u), i.state !== r && W0.enqueueReplaceState(i, i.state, null);
  }
  function Tu(r, i, s, u) {
    var h = r.stateNode;
    h.props = s, h.state = r.memoizedState, h.refs = {}, hu(r);
    var p = i.contextType;
    typeof p == "object" && p !== null ? h.context = Dr(p) : (p = ar(i) ? Di : qt.current, h.context = fa(r, p)), h.state = r.memoizedState, p = i.getDerivedStateFromProps, typeof p == "function" && (Cu(r, i, p, s), h.state = r.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof h.getSnapshotBeforeUpdate == "function" || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (i = h.state, typeof h.componentWillMount == "function" && h.componentWillMount(), typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount(), i !== h.state && W0.enqueueReplaceState(h, h.state, null), V0(r, s, h, u), h.state = r.memoizedState), typeof h.componentDidMount == "function" && (r.flags |= 4194308);
  }
  function ba(r, i) {
    try {
      var s = "", u = i;
      do
        s += Le(u), u = u.return;
      while (u);
      var h = s;
    } catch (p) {
      h = `
Error generating stack: ` + p.message + `
` + p.stack;
    }
    return { value: r, source: i, stack: h, digest: null };
  }
  function Mu(r, i, s) {
    return { value: r, source: null, stack: s ?? null, digest: i ?? null };
  }
  function Ru(r, i) {
    try {
      console.error(i.value);
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  var e7 = typeof WeakMap == "function" ? WeakMap : Map;
  function hf(r, i, s) {
    s = En(-1, s), s.tag = 3, s.payload = { element: null };
    var u = i.value;
    return s.callback = function() {
      J0 || (J0 = !0, Hu = u), Ru(r, i);
    }, s;
  }
  function ff(r, i, s) {
    s = En(-1, s), s.tag = 3;
    var u = r.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var h = i.value;
      s.payload = function() {
        return u(h);
      }, s.callback = function() {
        Ru(r, i);
      };
    }
    var p = r.stateNode;
    return p !== null && typeof p.componentDidCatch == "function" && (s.callback = function() {
      Ru(r, i), typeof u != "function" && (ni === null ? ni = /* @__PURE__ */ new Set([this]) : ni.add(this));
      var b = i.stack;
      this.componentDidCatch(i.value, { componentStack: b !== null ? b : "" });
    }), s;
  }
  function mf(r, i, s) {
    var u = r.pingCache;
    if (u === null) {
      u = r.pingCache = new e7();
      var h = /* @__PURE__ */ new Set();
      u.set(i, h);
    } else h = u.get(i), h === void 0 && (h = /* @__PURE__ */ new Set(), u.set(i, h));
    h.has(s) || (h.add(s), r = m7.bind(null, r, i, s), i.then(r, r));
  }
  function pf(r) {
    do {
      var i;
      if ((i = r.tag === 13) && (i = r.memoizedState, i = i !== null ? i.dehydrated !== null : !0), i) return r;
      r = r.return;
    } while (r !== null);
    return null;
  }
  function vf(r, i, s, u, h) {
    return (r.mode & 1) === 0 ? (r === i ? r.flags |= 65536 : (r.flags |= 128, s.flags |= 131072, s.flags &= -52805, s.tag === 1 && (s.alternate === null ? s.tag = 17 : (i = En(-1, 1), i.tag = 2, ti(s, i, 1))), s.lanes |= 1), r) : (r.flags |= 65536, r.lanes = h, r);
  }
  var t7 = H.ReactCurrentOwner, sr = !1;
  function Yt(r, i, s, u) {
    i.child = r === null ? Ih(i, null, s, u) : ga(i, r.child, s, u);
  }
  function gf(r, i, s, u, h) {
    s = s.render;
    var p = i.ref;
    return wa(i, h), u = wu(r, i, s, u, p, h), s = xu(), r !== null && !sr ? (i.updateQueue = r.updateQueue, i.flags &= -2053, r.lanes &= ~h, Cn(r, i, h)) : (st && s && ru(i), i.flags |= 1, Yt(r, i, u, h), i.child);
  }
  function yf(r, i, s, u, h) {
    if (r === null) {
      var p = s.type;
      return typeof p == "function" && !Xu(p) && p.defaultProps === void 0 && s.compare === null && s.defaultProps === void 0 ? (i.tag = 15, i.type = p, wf(r, i, p, u, h)) : (r = ao(s.type, null, u, i, i.mode, h), r.ref = i.ref, r.return = i, i.child = r);
    }
    if (p = r.child, (r.lanes & h) === 0) {
      var b = p.memoizedProps;
      if (s = s.compare, s = s !== null ? s : fs, s(b, u) && r.ref === i.ref) return Cn(r, i, h);
    }
    return i.flags |= 1, r = oi(p, u), r.ref = i.ref, r.return = i, i.child = r;
  }
  function wf(r, i, s, u, h) {
    if (r !== null) {
      var p = r.memoizedProps;
      if (fs(p, u) && r.ref === i.ref) if (sr = !1, i.pendingProps = u = p, (r.lanes & h) !== 0) (r.flags & 131072) !== 0 && (sr = !0);
      else return i.lanes = r.lanes, Cn(r, i, h);
    }
    return Au(r, i, s, u, h);
  }
  function xf(r, i, s) {
    var u = i.pendingProps, h = u.children, p = r !== null ? r.memoizedState : null;
    if (u.mode === "hidden") if ((i.mode & 1) === 0) i.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, tt(ka, gr), gr |= s;
    else {
      if ((s & 1073741824) === 0) return r = p !== null ? p.baseLanes | s : s, i.lanes = i.childLanes = 1073741824, i.memoizedState = { baseLanes: r, cachePool: null, transitions: null }, i.updateQueue = null, tt(ka, gr), gr |= r, null;
      i.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, u = p !== null ? p.baseLanes : s, tt(ka, gr), gr |= u;
    }
    else p !== null ? (u = p.baseLanes | s, i.memoizedState = null) : u = s, tt(ka, gr), gr |= u;
    return Yt(r, i, h, s), i.child;
  }
  function bf(r, i) {
    var s = i.ref;
    (r === null && s !== null || r !== null && r.ref !== s) && (i.flags |= 512, i.flags |= 2097152);
  }
  function Au(r, i, s, u, h) {
    var p = ar(s) ? Di : qt.current;
    return p = fa(i, p), wa(i, h), s = wu(r, i, s, u, p, h), u = xu(), r !== null && !sr ? (i.updateQueue = r.updateQueue, i.flags &= -2053, r.lanes &= ~h, Cn(r, i, h)) : (st && u && ru(i), i.flags |= 1, Yt(r, i, s, h), i.child);
  }
  function Sf(r, i, s, u, h) {
    if (ar(s)) {
      var p = !0;
      z0(i);
    } else p = !1;
    if (wa(i, h), i.stateNode === null) Y0(r, i), cf(i, s, u), Tu(i, s, u, h), u = !0;
    else if (r === null) {
      var b = i.stateNode, C = i.memoizedProps;
      b.props = C;
      var D = b.context, $ = s.contextType;
      typeof $ == "object" && $ !== null ? $ = Dr($) : ($ = ar(s) ? Di : qt.current, $ = fa(i, $));
      var X = s.getDerivedStateFromProps, J = typeof X == "function" || typeof b.getSnapshotBeforeUpdate == "function";
      J || typeof b.UNSAFE_componentWillReceiveProps != "function" && typeof b.componentWillReceiveProps != "function" || (C !== u || D !== $) && df(i, b, u, $), ei = !1;
      var K = i.memoizedState;
      b.state = K, V0(i, u, b, h), D = i.memoizedState, C !== u || K !== D || ir.current || ei ? (typeof X == "function" && (Cu(i, s, X, u), D = i.memoizedState), (C = ei || uf(i, s, C, u, K, D, $)) ? (J || typeof b.UNSAFE_componentWillMount != "function" && typeof b.componentWillMount != "function" || (typeof b.componentWillMount == "function" && b.componentWillMount(), typeof b.UNSAFE_componentWillMount == "function" && b.UNSAFE_componentWillMount()), typeof b.componentDidMount == "function" && (i.flags |= 4194308)) : (typeof b.componentDidMount == "function" && (i.flags |= 4194308), i.memoizedProps = u, i.memoizedState = D), b.props = u, b.state = D, b.context = $, u = C) : (typeof b.componentDidMount == "function" && (i.flags |= 4194308), u = !1);
    } else {
      b = i.stateNode, Oh(r, i), C = i.memoizedProps, $ = i.type === i.elementType ? C : Ur(i.type, C), b.props = $, J = i.pendingProps, K = b.context, D = s.contextType, typeof D == "object" && D !== null ? D = Dr(D) : (D = ar(s) ? Di : qt.current, D = fa(i, D));
      var ce = s.getDerivedStateFromProps;
      (X = typeof ce == "function" || typeof b.getSnapshotBeforeUpdate == "function") || typeof b.UNSAFE_componentWillReceiveProps != "function" && typeof b.componentWillReceiveProps != "function" || (C !== J || K !== D) && df(i, b, u, D), ei = !1, K = i.memoizedState, b.state = K, V0(i, u, b, h);
      var fe = i.memoizedState;
      C !== J || K !== fe || ir.current || ei ? (typeof ce == "function" && (Cu(i, s, ce, u), fe = i.memoizedState), ($ = ei || uf(i, s, $, u, K, fe, D) || !1) ? (X || typeof b.UNSAFE_componentWillUpdate != "function" && typeof b.componentWillUpdate != "function" || (typeof b.componentWillUpdate == "function" && b.componentWillUpdate(u, fe, D), typeof b.UNSAFE_componentWillUpdate == "function" && b.UNSAFE_componentWillUpdate(u, fe, D)), typeof b.componentDidUpdate == "function" && (i.flags |= 4), typeof b.getSnapshotBeforeUpdate == "function" && (i.flags |= 1024)) : (typeof b.componentDidUpdate != "function" || C === r.memoizedProps && K === r.memoizedState || (i.flags |= 4), typeof b.getSnapshotBeforeUpdate != "function" || C === r.memoizedProps && K === r.memoizedState || (i.flags |= 1024), i.memoizedProps = u, i.memoizedState = fe), b.props = u, b.state = fe, b.context = D, u = $) : (typeof b.componentDidUpdate != "function" || C === r.memoizedProps && K === r.memoizedState || (i.flags |= 4), typeof b.getSnapshotBeforeUpdate != "function" || C === r.memoizedProps && K === r.memoizedState || (i.flags |= 1024), u = !1);
    }
    return zu(r, i, s, u, p, h);
  }
  function zu(r, i, s, u, h, p) {
    bf(r, i);
    var b = (i.flags & 128) !== 0;
    if (!u && !b) return h && Th(i, s, !1), Cn(r, i, p);
    u = i.stateNode, t7.current = i;
    var C = b && typeof s.getDerivedStateFromError != "function" ? null : u.render();
    return i.flags |= 1, r !== null && b ? (i.child = ga(i, r.child, null, p), i.child = ga(i, null, C, p)) : Yt(r, i, C, p), i.memoizedState = u.state, h && Th(i, s, !0), i.child;
  }
  function kf(r) {
    var i = r.stateNode;
    i.pendingContext ? Eh(r, i.pendingContext, i.pendingContext !== i.context) : i.context && Eh(r, i.context, !1), fu(r, i.containerInfo);
  }
  function Ef(r, i, s, u, h) {
    return va(), su(h), i.flags |= 256, Yt(r, i, s, u), i.child;
  }
  var Du = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Pu(r) {
    return { baseLanes: r, cachePool: null, transitions: null };
  }
  function Cf(r, i, s) {
    var u = i.pendingProps, h = ut.current, p = !1, b = (i.flags & 128) !== 0, C;
    if ((C = b) || (C = r !== null && r.memoizedState === null ? !1 : (h & 2) !== 0), C ? (p = !0, i.flags &= -129) : (r === null || r.memoizedState !== null) && (h |= 1), tt(ut, h & 1), r === null)
      return au(i), r = i.memoizedState, r !== null && (r = r.dehydrated, r !== null) ? ((i.mode & 1) === 0 ? i.lanes = 1 : r.data === "$!" ? i.lanes = 8 : i.lanes = 1073741824, null) : (b = u.children, r = u.fallback, p ? (u = i.mode, p = i.child, b = { mode: "hidden", children: b }, (u & 1) === 0 && p !== null ? (p.childLanes = 0, p.pendingProps = b) : p = so(b, u, 0, null), r = qi(r, u, s, null), p.return = i, r.return = i, p.sibling = r, i.child = p, i.child.memoizedState = Pu(s), i.memoizedState = Du, r) : Nu(i, b));
    if (h = r.memoizedState, h !== null && (C = h.dehydrated, C !== null)) return r7(r, i, b, u, C, h, s);
    if (p) {
      p = u.fallback, b = i.mode, h = r.child, C = h.sibling;
      var D = { mode: "hidden", children: u.children };
      return (b & 1) === 0 && i.child !== h ? (u = i.child, u.childLanes = 0, u.pendingProps = D, i.deletions = null) : (u = oi(h, D), u.subtreeFlags = h.subtreeFlags & 14680064), C !== null ? p = oi(C, p) : (p = qi(p, b, s, null), p.flags |= 2), p.return = i, u.return = i, u.sibling = p, i.child = u, u = p, p = i.child, b = r.child.memoizedState, b = b === null ? Pu(s) : { baseLanes: b.baseLanes | s, cachePool: null, transitions: b.transitions }, p.memoizedState = b, p.childLanes = r.childLanes & ~s, i.memoizedState = Du, u;
    }
    return p = r.child, r = p.sibling, u = oi(p, { mode: "visible", children: u.children }), (i.mode & 1) === 0 && (u.lanes = s), u.return = i, u.sibling = null, r !== null && (s = i.deletions, s === null ? (i.deletions = [r], i.flags |= 16) : s.push(r)), i.child = u, i.memoizedState = null, u;
  }
  function Nu(r, i) {
    return i = so({ mode: "visible", children: i }, r.mode, 0, null), i.return = r, r.child = i;
  }
  function G0(r, i, s, u) {
    return u !== null && su(u), ga(i, r.child, null, s), r = Nu(i, i.pendingProps.children), r.flags |= 2, i.memoizedState = null, r;
  }
  function r7(r, i, s, u, h, p, b) {
    if (s)
      return i.flags & 256 ? (i.flags &= -257, u = Mu(Error(n(422))), G0(r, i, b, u)) : i.memoizedState !== null ? (i.child = r.child, i.flags |= 128, null) : (p = u.fallback, h = i.mode, u = so({ mode: "visible", children: u.children }, h, 0, null), p = qi(p, h, b, null), p.flags |= 2, u.return = i, p.return = i, u.sibling = p, i.child = u, (i.mode & 1) !== 0 && ga(i, r.child, null, b), i.child.memoizedState = Pu(b), i.memoizedState = Du, p);
    if ((i.mode & 1) === 0) return G0(r, i, b, null);
    if (h.data === "$!") {
      if (u = h.nextSibling && h.nextSibling.dataset, u) var C = u.dgst;
      return u = C, p = Error(n(419)), u = Mu(p, u, void 0), G0(r, i, b, u);
    }
    if (C = (b & r.childLanes) !== 0, sr || C) {
      if (u = Nt, u !== null) {
        switch (b & -b) {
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
        h = (h & (u.suspendedLanes | b)) !== 0 ? 0 : h, h !== 0 && h !== p.retryLane && (p.retryLane = h, kn(r, h), Yr(u, r, h, -1));
      }
      return Ku(), u = Mu(Error(n(421))), G0(r, i, b, u);
    }
    return h.data === "$?" ? (i.flags |= 128, i.child = r.child, i = p7.bind(null, r), h._reactRetry = i, null) : (r = p.treeContext, vr = Xn(h.nextSibling), pr = i, st = !0, _r = null, r !== null && (Ar[zr++] = bn, Ar[zr++] = Sn, Ar[zr++] = Pi, bn = r.id, Sn = r.overflow, Pi = i), i = Nu(i, u.children), i.flags |= 4096, i);
  }
  function Tf(r, i, s) {
    r.lanes |= i;
    var u = r.alternate;
    u !== null && (u.lanes |= i), cu(r.return, i, s);
  }
  function Lu(r, i, s, u, h) {
    var p = r.memoizedState;
    p === null ? r.memoizedState = { isBackwards: i, rendering: null, renderingStartTime: 0, last: u, tail: s, tailMode: h } : (p.isBackwards = i, p.rendering = null, p.renderingStartTime = 0, p.last = u, p.tail = s, p.tailMode = h);
  }
  function Mf(r, i, s) {
    var u = i.pendingProps, h = u.revealOrder, p = u.tail;
    if (Yt(r, i, u.children, s), u = ut.current, (u & 2) !== 0) u = u & 1 | 2, i.flags |= 128;
    else {
      if (r !== null && (r.flags & 128) !== 0) e: for (r = i.child; r !== null; ) {
        if (r.tag === 13) r.memoizedState !== null && Tf(r, s, i);
        else if (r.tag === 19) Tf(r, s, i);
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
        for (s = i.child, h = null; s !== null; ) r = s.alternate, r !== null && j0(r) === null && (h = s), s = s.sibling;
        s = h, s === null ? (h = i.child, i.child = null) : (h = s.sibling, s.sibling = null), Lu(i, !1, h, s, p);
        break;
      case "backwards":
        for (s = null, h = i.child, i.child = null; h !== null; ) {
          if (r = h.alternate, r !== null && j0(r) === null) {
            i.child = h;
            break;
          }
          r = h.sibling, h.sibling = s, s = h, h = r;
        }
        Lu(i, !0, s, null, p);
        break;
      case "together":
        Lu(i, !1, null, null, void 0);
        break;
      default:
        i.memoizedState = null;
    }
    return i.child;
  }
  function Y0(r, i) {
    (i.mode & 1) === 0 && r !== null && (r.alternate = null, i.alternate = null, i.flags |= 2);
  }
  function Cn(r, i, s) {
    if (r !== null && (i.dependencies = r.dependencies), Oi |= i.lanes, (s & i.childLanes) === 0) return null;
    if (r !== null && i.child !== r.child) throw Error(n(153));
    if (i.child !== null) {
      for (r = i.child, s = oi(r, r.pendingProps), i.child = s, s.return = i; r.sibling !== null; ) r = r.sibling, s = s.sibling = oi(r, r.pendingProps), s.return = i;
      s.sibling = null;
    }
    return i.child;
  }
  function n7(r, i, s) {
    switch (i.tag) {
      case 3:
        kf(i), va();
        break;
      case 5:
        jh(i);
        break;
      case 1:
        ar(i.type) && z0(i);
        break;
      case 4:
        fu(i, i.stateNode.containerInfo);
        break;
      case 10:
        var u = i.type._context, h = i.memoizedProps.value;
        tt(B0, u._currentValue), u._currentValue = h;
        break;
      case 13:
        if (u = i.memoizedState, u !== null)
          return u.dehydrated !== null ? (tt(ut, ut.current & 1), i.flags |= 128, null) : (s & i.child.childLanes) !== 0 ? Cf(r, i, s) : (tt(ut, ut.current & 1), r = Cn(r, i, s), r !== null ? r.sibling : null);
        tt(ut, ut.current & 1);
        break;
      case 19:
        if (u = (s & i.childLanes) !== 0, (r.flags & 128) !== 0) {
          if (u) return Mf(r, i, s);
          i.flags |= 128;
        }
        if (h = i.memoizedState, h !== null && (h.rendering = null, h.tail = null, h.lastEffect = null), tt(ut, ut.current), u) break;
        return null;
      case 22:
      case 23:
        return i.lanes = 0, xf(r, i, s);
    }
    return Cn(r, i, s);
  }
  var Rf, Iu, Af, zf;
  Rf = function(r, i) {
    for (var s = i.child; s !== null; ) {
      if (s.tag === 5 || s.tag === 6) r.appendChild(s.stateNode);
      else if (s.tag !== 4 && s.child !== null) {
        s.child.return = s, s = s.child;
        continue;
      }
      if (s === i) break;
      for (; s.sibling === null; ) {
        if (s.return === null || s.return === i) return;
        s = s.return;
      }
      s.sibling.return = s.return, s = s.sibling;
    }
  }, Iu = function() {
  }, Af = function(r, i, s, u) {
    var h = r.memoizedProps;
    if (h !== u) {
      r = i.stateNode, Ii(tn.current);
      var p = null;
      switch (s) {
        case "input":
          h = Er(r, h), u = Er(r, u), p = [];
          break;
        case "select":
          h = oe({}, h, { value: void 0 }), u = oe({}, u, { value: void 0 }), p = [];
          break;
        case "textarea":
          h = bi(r, h), u = bi(r, u), p = [];
          break;
        default:
          typeof h.onClick != "function" && typeof u.onClick == "function" && (r.onclick = M0);
      }
      Wa(s, u);
      var b;
      s = null;
      for ($ in h) if (!u.hasOwnProperty($) && h.hasOwnProperty($) && h[$] != null) if ($ === "style") {
        var C = h[$];
        for (b in C) C.hasOwnProperty(b) && (s || (s = {}), s[b] = "");
      } else $ !== "dangerouslySetInnerHTML" && $ !== "children" && $ !== "suppressContentEditableWarning" && $ !== "suppressHydrationWarning" && $ !== "autoFocus" && (o.hasOwnProperty($) ? p || (p = []) : (p = p || []).push($, null));
      for ($ in u) {
        var D = u[$];
        if (C = h?.[$], u.hasOwnProperty($) && D !== C && (D != null || C != null)) if ($ === "style") if (C) {
          for (b in C) !C.hasOwnProperty(b) || D && D.hasOwnProperty(b) || (s || (s = {}), s[b] = "");
          for (b in D) D.hasOwnProperty(b) && C[b] !== D[b] && (s || (s = {}), s[b] = D[b]);
        } else s || (p || (p = []), p.push(
          $,
          s
        )), s = D;
        else $ === "dangerouslySetInnerHTML" ? (D = D ? D.__html : void 0, C = C ? C.__html : void 0, D != null && C !== D && (p = p || []).push($, D)) : $ === "children" ? typeof D != "string" && typeof D != "number" || (p = p || []).push($, "" + D) : $ !== "suppressContentEditableWarning" && $ !== "suppressHydrationWarning" && (o.hasOwnProperty($) ? (D != null && $ === "onScroll" && rt("scroll", r), p || C === D || (p = [])) : (p = p || []).push($, D));
      }
      s && (p = p || []).push("style", s);
      var $ = p;
      (i.updateQueue = $) && (i.flags |= 4);
    }
  }, zf = function(r, i, s, u) {
    s !== u && (i.flags |= 4);
  };
  function Rs(r, i) {
    if (!st) switch (r.tailMode) {
      case "hidden":
        i = r.tail;
        for (var s = null; i !== null; ) i.alternate !== null && (s = i), i = i.sibling;
        s === null ? r.tail = null : s.sibling = null;
        break;
      case "collapsed":
        s = r.tail;
        for (var u = null; s !== null; ) s.alternate !== null && (u = s), s = s.sibling;
        u === null ? i || r.tail === null ? r.tail = null : r.tail.sibling = null : u.sibling = null;
    }
  }
  function Ht(r) {
    var i = r.alternate !== null && r.alternate.child === r.child, s = 0, u = 0;
    if (i) for (var h = r.child; h !== null; ) s |= h.lanes | h.childLanes, u |= h.subtreeFlags & 14680064, u |= h.flags & 14680064, h.return = r, h = h.sibling;
    else for (h = r.child; h !== null; ) s |= h.lanes | h.childLanes, u |= h.subtreeFlags, u |= h.flags, h.return = r, h = h.sibling;
    return r.subtreeFlags |= u, r.childLanes = s, i;
  }
  function i7(r, i, s) {
    var u = i.pendingProps;
    switch (nu(i), i.tag) {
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
        return ar(i.type) && A0(), Ht(i), null;
      case 3:
        return u = i.stateNode, xa(), nt(ir), nt(qt), vu(), u.pendingContext && (u.context = u.pendingContext, u.pendingContext = null), (r === null || r.child === null) && (L0(i) ? i.flags |= 4 : r === null || r.memoizedState.isDehydrated && (i.flags & 256) === 0 || (i.flags |= 1024, _r !== null && (Wu(_r), _r = null))), Iu(r, i), Ht(i), null;
      case 5:
        mu(i);
        var h = Ii(ks.current);
        if (s = i.type, r !== null && i.stateNode != null) Af(r, i, s, u, h), r.ref !== i.ref && (i.flags |= 512, i.flags |= 2097152);
        else {
          if (!u) {
            if (i.stateNode === null) throw Error(n(166));
            return Ht(i), null;
          }
          if (r = Ii(tn.current), L0(i)) {
            u = i.stateNode, s = i.type;
            var p = i.memoizedProps;
            switch (u[en] = i, u[ys] = p, r = (i.mode & 1) !== 0, s) {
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
                for (h = 0; h < ps.length; h++) rt(ps[h], u);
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
                Fn(u, p), rt("invalid", u);
                break;
              case "select":
                u._wrapperState = { wasMultiple: !!p.multiple }, rt("invalid", u);
                break;
              case "textarea":
                Jr(u, p), rt("invalid", u);
            }
            Wa(s, p), h = null;
            for (var b in p) if (p.hasOwnProperty(b)) {
              var C = p[b];
              b === "children" ? typeof C == "string" ? u.textContent !== C && (p.suppressHydrationWarning !== !0 && T0(u.textContent, C, r), h = ["children", C]) : typeof C == "number" && u.textContent !== "" + C && (p.suppressHydrationWarning !== !0 && T0(
                u.textContent,
                C,
                r
              ), h = ["children", "" + C]) : o.hasOwnProperty(b) && C != null && b === "onScroll" && rt("scroll", u);
            }
            switch (s) {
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
            b = h.nodeType === 9 ? h : h.ownerDocument, r === "http://www.w3.org/1999/xhtml" && (r = ki(s)), r === "http://www.w3.org/1999/xhtml" ? s === "script" ? (r = b.createElement("div"), r.innerHTML = "<script><\/script>", r = r.removeChild(r.firstChild)) : typeof u.is == "string" ? r = b.createElement(s, { is: u.is }) : (r = b.createElement(s), s === "select" && (b = r, u.multiple ? b.multiple = !0 : u.size && (b.size = u.size))) : r = b.createElementNS(r, s), r[en] = i, r[ys] = u, Rf(r, i, !1, !1), i.stateNode = r;
            e: {
              switch (b = Ga(s, u), s) {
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
                  for (h = 0; h < ps.length; h++) rt(ps[h], r);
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
                  Fn(r, u), h = Er(r, u), rt("invalid", r);
                  break;
                case "option":
                  h = u;
                  break;
                case "select":
                  r._wrapperState = { wasMultiple: !!u.multiple }, h = oe({}, u, { value: void 0 }), rt("invalid", r);
                  break;
                case "textarea":
                  Jr(r, u), h = bi(r, u), rt("invalid", r);
                  break;
                default:
                  h = u;
              }
              Wa(s, h), C = h;
              for (p in C) if (C.hasOwnProperty(p)) {
                var D = C[p];
                p === "style" ? vt(r, D) : p === "dangerouslySetInnerHTML" ? (D = D ? D.__html : void 0, D != null && jr(r, D)) : p === "children" ? typeof D == "string" ? (s !== "textarea" || D !== "") && jn(r, D) : typeof D == "number" && jn(r, "" + D) : p !== "suppressContentEditableWarning" && p !== "suppressHydrationWarning" && p !== "autoFocus" && (o.hasOwnProperty(p) ? D != null && p === "onScroll" && rt("scroll", r) : D != null && _(r, p, D, b));
              }
              switch (s) {
                case "input":
                  fr(r), Zr(r, u, !1);
                  break;
                case "textarea":
                  fr(r), mn(r);
                  break;
                case "option":
                  u.value != null && r.setAttribute("value", "" + Me(u.value));
                  break;
                case "select":
                  r.multiple = !!u.multiple, p = u.value, p != null ? Cr(r, !!u.multiple, p, !1) : u.defaultValue != null && Cr(
                    r,
                    !!u.multiple,
                    u.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof h.onClick == "function" && (r.onclick = M0);
              }
              switch (s) {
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
        if (r && i.stateNode != null) zf(r, i, r.memoizedProps, u);
        else {
          if (typeof u != "string" && i.stateNode === null) throw Error(n(166));
          if (s = Ii(ks.current), Ii(tn.current), L0(i)) {
            if (u = i.stateNode, s = i.memoizedProps, u[en] = i, (p = u.nodeValue !== s) && (r = pr, r !== null)) switch (r.tag) {
              case 3:
                T0(u.nodeValue, s, (r.mode & 1) !== 0);
                break;
              case 5:
                r.memoizedProps.suppressHydrationWarning !== !0 && T0(u.nodeValue, s, (r.mode & 1) !== 0);
            }
            p && (i.flags |= 4);
          } else u = (s.nodeType === 9 ? s : s.ownerDocument).createTextNode(u), u[en] = i, i.stateNode = u;
        }
        return Ht(i), null;
      case 13:
        if (nt(ut), u = i.memoizedState, r === null || r.memoizedState !== null && r.memoizedState.dehydrated !== null) {
          if (st && vr !== null && (i.mode & 1) !== 0 && (i.flags & 128) === 0) Ph(), va(), i.flags |= 98560, p = !1;
          else if (p = L0(i), u !== null && u.dehydrated !== null) {
            if (r === null) {
              if (!p) throw Error(n(318));
              if (p = i.memoizedState, p = p !== null ? p.dehydrated : null, !p) throw Error(n(317));
              p[en] = i;
            } else va(), (i.flags & 128) === 0 && (i.memoizedState = null), i.flags |= 4;
            Ht(i), p = !1;
          } else _r !== null && (Wu(_r), _r = null), p = !0;
          if (!p) return i.flags & 65536 ? i : null;
        }
        return (i.flags & 128) !== 0 ? (i.lanes = s, i) : (u = u !== null, u !== (r !== null && r.memoizedState !== null) && u && (i.child.flags |= 8192, (i.mode & 1) !== 0 && (r === null || (ut.current & 1) !== 0 ? kt === 0 && (kt = 3) : Ku())), i.updateQueue !== null && (i.flags |= 4), Ht(i), null);
      case 4:
        return xa(), Iu(r, i), r === null && vs(i.stateNode.containerInfo), Ht(i), null;
      case 10:
        return uu(i.type._context), Ht(i), null;
      case 17:
        return ar(i.type) && A0(), Ht(i), null;
      case 19:
        if (nt(ut), p = i.memoizedState, p === null) return Ht(i), null;
        if (u = (i.flags & 128) !== 0, b = p.rendering, b === null) if (u) Rs(p, !1);
        else {
          if (kt !== 0 || r !== null && (r.flags & 128) !== 0) for (r = i.child; r !== null; ) {
            if (b = j0(r), b !== null) {
              for (i.flags |= 128, Rs(p, !1), u = b.updateQueue, u !== null && (i.updateQueue = u, i.flags |= 4), i.subtreeFlags = 0, u = s, s = i.child; s !== null; ) p = s, r = u, p.flags &= 14680066, b = p.alternate, b === null ? (p.childLanes = 0, p.lanes = r, p.child = null, p.subtreeFlags = 0, p.memoizedProps = null, p.memoizedState = null, p.updateQueue = null, p.dependencies = null, p.stateNode = null) : (p.childLanes = b.childLanes, p.lanes = b.lanes, p.child = b.child, p.subtreeFlags = 0, p.deletions = null, p.memoizedProps = b.memoizedProps, p.memoizedState = b.memoizedState, p.updateQueue = b.updateQueue, p.type = b.type, r = b.dependencies, p.dependencies = r === null ? null : { lanes: r.lanes, firstContext: r.firstContext }), s = s.sibling;
              return tt(ut, ut.current & 1 | 2), i.child;
            }
            r = r.sibling;
          }
          p.tail !== null && Pe() > Ea && (i.flags |= 128, u = !0, Rs(p, !1), i.lanes = 4194304);
        }
        else {
          if (!u) if (r = j0(b), r !== null) {
            if (i.flags |= 128, u = !0, s = r.updateQueue, s !== null && (i.updateQueue = s, i.flags |= 4), Rs(p, !0), p.tail === null && p.tailMode === "hidden" && !b.alternate && !st) return Ht(i), null;
          } else 2 * Pe() - p.renderingStartTime > Ea && s !== 1073741824 && (i.flags |= 128, u = !0, Rs(p, !1), i.lanes = 4194304);
          p.isBackwards ? (b.sibling = i.child, i.child = b) : (s = p.last, s !== null ? s.sibling = b : i.child = b, p.last = b);
        }
        return p.tail !== null ? (i = p.tail, p.rendering = i, p.tail = i.sibling, p.renderingStartTime = Pe(), i.sibling = null, s = ut.current, tt(ut, u ? s & 1 | 2 : s & 1), i) : (Ht(i), null);
      case 22:
      case 23:
        return Yu(), u = i.memoizedState !== null, r !== null && r.memoizedState !== null !== u && (i.flags |= 8192), u && (i.mode & 1) !== 0 ? (gr & 1073741824) !== 0 && (Ht(i), i.subtreeFlags & 6 && (i.flags |= 8192)) : Ht(i), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(n(156, i.tag));
  }
  function a7(r, i) {
    switch (nu(i), i.tag) {
      case 1:
        return ar(i.type) && A0(), r = i.flags, r & 65536 ? (i.flags = r & -65537 | 128, i) : null;
      case 3:
        return xa(), nt(ir), nt(qt), vu(), r = i.flags, (r & 65536) !== 0 && (r & 128) === 0 ? (i.flags = r & -65537 | 128, i) : null;
      case 5:
        return mu(i), null;
      case 13:
        if (nt(ut), r = i.memoizedState, r !== null && r.dehydrated !== null) {
          if (i.alternate === null) throw Error(n(340));
          va();
        }
        return r = i.flags, r & 65536 ? (i.flags = r & -65537 | 128, i) : null;
      case 19:
        return nt(ut), null;
      case 4:
        return xa(), null;
      case 10:
        return uu(i.type._context), null;
      case 22:
      case 23:
        return Yu(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var K0 = !1, _t = !1, s7 = typeof WeakSet == "function" ? WeakSet : Set, he = null;
  function Sa(r, i) {
    var s = r.ref;
    if (s !== null) if (typeof s == "function") try {
      s(null);
    } catch (u) {
      mt(r, i, u);
    }
    else s.current = null;
  }
  function Bu(r, i, s) {
    try {
      s();
    } catch (u) {
      mt(r, i, u);
    }
  }
  var Df = !1;
  function o7(r, i) {
    if (Yl = p0, r = lh(), jl(r)) {
      if ("selectionStart" in r) var s = { start: r.selectionStart, end: r.selectionEnd };
      else e: {
        s = (s = r.ownerDocument) && s.defaultView || window;
        var u = s.getSelection && s.getSelection();
        if (u && u.rangeCount !== 0) {
          s = u.anchorNode;
          var h = u.anchorOffset, p = u.focusNode;
          u = u.focusOffset;
          try {
            s.nodeType, p.nodeType;
          } catch {
            s = null;
            break e;
          }
          var b = 0, C = -1, D = -1, $ = 0, X = 0, J = r, K = null;
          t: for (; ; ) {
            for (var ce; J !== s || h !== 0 && J.nodeType !== 3 || (C = b + h), J !== p || u !== 0 && J.nodeType !== 3 || (D = b + u), J.nodeType === 3 && (b += J.nodeValue.length), (ce = J.firstChild) !== null; )
              K = J, J = ce;
            for (; ; ) {
              if (J === r) break t;
              if (K === s && ++$ === h && (C = b), K === p && ++X === u && (D = b), (ce = J.nextSibling) !== null) break;
              J = K, K = J.parentNode;
            }
            J = ce;
          }
          s = C === -1 || D === -1 ? null : { start: C, end: D };
        } else s = null;
      }
      s = s || { start: 0, end: 0 };
    } else s = null;
    for (Kl = { focusedElem: r, selectionRange: s }, p0 = !1, he = i; he !== null; ) if (i = he, r = i.child, (i.subtreeFlags & 1028) !== 0 && r !== null) r.return = i, he = r;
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
              var ge = fe.memoizedProps, gt = fe.memoizedState, B = i.stateNode, N = B.getSnapshotBeforeUpdate(i.elementType === i.type ? ge : Ur(i.type, ge), gt);
              B.__reactInternalSnapshotBeforeUpdate = N;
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
  function As(r, i, s) {
    var u = i.updateQueue;
    if (u = u !== null ? u.lastEffect : null, u !== null) {
      var h = u = u.next;
      do {
        if ((h.tag & r) === r) {
          var p = h.destroy;
          h.destroy = void 0, p !== void 0 && Bu(i, s, p);
        }
        h = h.next;
      } while (h !== u);
    }
  }
  function X0(r, i) {
    if (i = i.updateQueue, i = i !== null ? i.lastEffect : null, i !== null) {
      var s = i = i.next;
      do {
        if ((s.tag & r) === r) {
          var u = s.create;
          s.destroy = u();
        }
        s = s.next;
      } while (s !== i);
    }
  }
  function Ou(r) {
    var i = r.ref;
    if (i !== null) {
      var s = r.stateNode;
      switch (r.tag) {
        case 5:
          r = s;
          break;
        default:
          r = s;
      }
      typeof i == "function" ? i(r) : i.current = r;
    }
  }
  function Pf(r) {
    var i = r.alternate;
    i !== null && (r.alternate = null, Pf(i)), r.child = null, r.deletions = null, r.sibling = null, r.tag === 5 && (i = r.stateNode, i !== null && (delete i[en], delete i[ys], delete i[Jl], delete i[H6], delete i[_6])), r.stateNode = null, r.return = null, r.dependencies = null, r.memoizedProps = null, r.memoizedState = null, r.pendingProps = null, r.stateNode = null, r.updateQueue = null;
  }
  function Nf(r) {
    return r.tag === 5 || r.tag === 3 || r.tag === 4;
  }
  function Lf(r) {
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
  function Fu(r, i, s) {
    var u = r.tag;
    if (u === 5 || u === 6) r = r.stateNode, i ? s.nodeType === 8 ? s.parentNode.insertBefore(r, i) : s.insertBefore(r, i) : (s.nodeType === 8 ? (i = s.parentNode, i.insertBefore(r, s)) : (i = s, i.appendChild(r)), s = s._reactRootContainer, s != null || i.onclick !== null || (i.onclick = M0));
    else if (u !== 4 && (r = r.child, r !== null)) for (Fu(r, i, s), r = r.sibling; r !== null; ) Fu(r, i, s), r = r.sibling;
  }
  function Vu(r, i, s) {
    var u = r.tag;
    if (u === 5 || u === 6) r = r.stateNode, i ? s.insertBefore(r, i) : s.appendChild(r);
    else if (u !== 4 && (r = r.child, r !== null)) for (Vu(r, i, s), r = r.sibling; r !== null; ) Vu(r, i, s), r = r.sibling;
  }
  var It = null, Wr = !1;
  function ri(r, i, s) {
    for (s = s.child; s !== null; ) If(r, i, s), s = s.sibling;
  }
  function If(r, i, s) {
    if (Dt && typeof Dt.onCommitFiberUnmount == "function") try {
      Dt.onCommitFiberUnmount(zt, s);
    } catch {
    }
    switch (s.tag) {
      case 5:
        _t || Sa(s, i);
      case 6:
        var u = It, h = Wr;
        It = null, ri(r, i, s), It = u, Wr = h, It !== null && (Wr ? (r = It, s = s.stateNode, r.nodeType === 8 ? r.parentNode.removeChild(s) : r.removeChild(s)) : It.removeChild(s.stateNode));
        break;
      case 18:
        It !== null && (Wr ? (r = It, s = s.stateNode, r.nodeType === 8 ? Zl(r.parentNode, s) : r.nodeType === 1 && Zl(r, s), os(r)) : Zl(It, s.stateNode));
        break;
      case 4:
        u = It, h = Wr, It = s.stateNode.containerInfo, Wr = !0, ri(r, i, s), It = u, Wr = h;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!_t && (u = s.updateQueue, u !== null && (u = u.lastEffect, u !== null))) {
          h = u = u.next;
          do {
            var p = h, b = p.destroy;
            p = p.tag, b !== void 0 && ((p & 2) !== 0 || (p & 4) !== 0) && Bu(s, i, b), h = h.next;
          } while (h !== u);
        }
        ri(r, i, s);
        break;
      case 1:
        if (!_t && (Sa(s, i), u = s.stateNode, typeof u.componentWillUnmount == "function")) try {
          u.props = s.memoizedProps, u.state = s.memoizedState, u.componentWillUnmount();
        } catch (C) {
          mt(s, i, C);
        }
        ri(r, i, s);
        break;
      case 21:
        ri(r, i, s);
        break;
      case 22:
        s.mode & 1 ? (_t = (u = _t) || s.memoizedState !== null, ri(r, i, s), _t = u) : ri(r, i, s);
        break;
      default:
        ri(r, i, s);
    }
  }
  function Bf(r) {
    var i = r.updateQueue;
    if (i !== null) {
      r.updateQueue = null;
      var s = r.stateNode;
      s === null && (s = r.stateNode = new s7()), i.forEach(function(u) {
        var h = v7.bind(null, r, u);
        s.has(u) || (s.add(u), u.then(h, h));
      });
    }
  }
  function Gr(r, i) {
    var s = i.deletions;
    if (s !== null) for (var u = 0; u < s.length; u++) {
      var h = s[u];
      try {
        var p = r, b = i, C = b;
        e: for (; C !== null; ) {
          switch (C.tag) {
            case 5:
              It = C.stateNode, Wr = !1;
              break e;
            case 3:
              It = C.stateNode.containerInfo, Wr = !0;
              break e;
            case 4:
              It = C.stateNode.containerInfo, Wr = !0;
              break e;
          }
          C = C.return;
        }
        if (It === null) throw Error(n(160));
        If(p, b, h), It = null, Wr = !1;
        var D = h.alternate;
        D !== null && (D.return = null), h.return = null;
      } catch ($) {
        mt(h, i, $);
      }
    }
    if (i.subtreeFlags & 12854) for (i = i.child; i !== null; ) Of(i, r), i = i.sibling;
  }
  function Of(r, i) {
    var s = r.alternate, u = r.flags;
    switch (r.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Gr(i, r), nn(r), u & 4) {
          try {
            As(3, r, r.return), X0(3, r);
          } catch (ge) {
            mt(r, r.return, ge);
          }
          try {
            As(5, r, r.return);
          } catch (ge) {
            mt(r, r.return, ge);
          }
        }
        break;
      case 1:
        Gr(i, r), nn(r), u & 512 && s !== null && Sa(s, s.return);
        break;
      case 5:
        if (Gr(i, r), nn(r), u & 512 && s !== null && Sa(s, s.return), r.flags & 32) {
          var h = r.stateNode;
          try {
            jn(h, "");
          } catch (ge) {
            mt(r, r.return, ge);
          }
        }
        if (u & 4 && (h = r.stateNode, h != null)) {
          var p = r.memoizedProps, b = s !== null ? s.memoizedProps : p, C = r.type, D = r.updateQueue;
          if (r.updateQueue = null, D !== null) try {
            C === "input" && p.type === "radio" && p.name != null && Vn(h, p), Ga(C, b);
            var $ = Ga(C, p);
            for (b = 0; b < D.length; b += 2) {
              var X = D[b], J = D[b + 1];
              X === "style" ? vt(h, J) : X === "dangerouslySetInnerHTML" ? jr(h, J) : X === "children" ? jn(h, J) : _(h, X, J, $);
            }
            switch (C) {
              case "input":
                Wt(h, p);
                break;
              case "textarea":
                Si(h, p);
                break;
              case "select":
                var K = h._wrapperState.wasMultiple;
                h._wrapperState.wasMultiple = !!p.multiple;
                var ce = p.value;
                ce != null ? Cr(h, !!p.multiple, ce, !1) : K !== !!p.multiple && (p.defaultValue != null ? Cr(
                  h,
                  !!p.multiple,
                  p.defaultValue,
                  !0
                ) : Cr(h, !!p.multiple, p.multiple ? [] : "", !1));
            }
            h[ys] = p;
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
        if (Gr(i, r), nn(r), u & 4 && s !== null && s.memoizedState.isDehydrated) try {
          os(i.containerInfo);
        } catch (ge) {
          mt(r, r.return, ge);
        }
        break;
      case 4:
        Gr(i, r), nn(r);
        break;
      case 13:
        Gr(i, r), nn(r), h = r.child, h.flags & 8192 && (p = h.memoizedState !== null, h.stateNode.isHidden = p, !p || h.alternate !== null && h.alternate.memoizedState !== null || ($u = Pe())), u & 4 && Bf(r);
        break;
      case 22:
        if (X = s !== null && s.memoizedState !== null, r.mode & 1 ? (_t = ($ = _t) || X, Gr(i, r), _t = $) : Gr(i, r), nn(r), u & 8192) {
          if ($ = r.memoizedState !== null, (r.stateNode.isHidden = $) && !X && (r.mode & 1) !== 0) for (he = r, X = r.child; X !== null; ) {
            for (J = he = X; he !== null; ) {
              switch (K = he, ce = K.child, K.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  As(4, K, K.return);
                  break;
                case 1:
                  Sa(K, K.return);
                  var fe = K.stateNode;
                  if (typeof fe.componentWillUnmount == "function") {
                    u = K, s = K.return;
                    try {
                      i = u, fe.props = i.memoizedProps, fe.state = i.memoizedState, fe.componentWillUnmount();
                    } catch (ge) {
                      mt(u, s, ge);
                    }
                  }
                  break;
                case 5:
                  Sa(K, K.return);
                  break;
                case 22:
                  if (K.memoizedState !== null) {
                    jf(J);
                    continue;
                  }
              }
              ce !== null ? (ce.return = K, he = ce) : jf(J);
            }
            X = X.sibling;
          }
          e: for (X = null, J = r; ; ) {
            if (J.tag === 5) {
              if (X === null) {
                X = J;
                try {
                  h = J.stateNode, $ ? (p = h.style, typeof p.setProperty == "function" ? p.setProperty("display", "none", "important") : p.display = "none") : (C = J.stateNode, D = J.memoizedProps.style, b = D != null && D.hasOwnProperty("display") ? D.display : null, C.style.display = Ua("display", b));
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
        Gr(i, r), nn(r), u & 4 && Bf(r);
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
          for (var s = r.return; s !== null; ) {
            if (Nf(s)) {
              var u = s;
              break e;
            }
            s = s.return;
          }
          throw Error(n(160));
        }
        switch (u.tag) {
          case 5:
            var h = u.stateNode;
            u.flags & 32 && (jn(h, ""), u.flags &= -33);
            var p = Lf(r);
            Vu(r, p, h);
            break;
          case 3:
          case 4:
            var b = u.stateNode.containerInfo, C = Lf(r);
            Fu(r, C, b);
            break;
          default:
            throw Error(n(161));
        }
      } catch (D) {
        mt(r, r.return, D);
      }
      r.flags &= -3;
    }
    i & 4096 && (r.flags &= -4097);
  }
  function l7(r, i, s) {
    he = r, Ff(r);
  }
  function Ff(r, i, s) {
    for (var u = (r.mode & 1) !== 0; he !== null; ) {
      var h = he, p = h.child;
      if (h.tag === 22 && u) {
        var b = h.memoizedState !== null || K0;
        if (!b) {
          var C = h.alternate, D = C !== null && C.memoizedState !== null || _t;
          C = K0;
          var $ = _t;
          if (K0 = b, (_t = D) && !$) for (he = h; he !== null; ) b = he, D = b.child, b.tag === 22 && b.memoizedState !== null ? qf(h) : D !== null ? (D.return = b, he = D) : qf(h);
          for (; p !== null; ) he = p, Ff(p), p = p.sibling;
          he = h, K0 = C, _t = $;
        }
        Vf(r);
      } else (h.subtreeFlags & 8772) !== 0 && p !== null ? (p.return = h, he = p) : Vf(r);
    }
  }
  function Vf(r) {
    for (; he !== null; ) {
      var i = he;
      if ((i.flags & 8772) !== 0) {
        var s = i.alternate;
        try {
          if ((i.flags & 8772) !== 0) switch (i.tag) {
            case 0:
            case 11:
            case 15:
              _t || X0(5, i);
              break;
            case 1:
              var u = i.stateNode;
              if (i.flags & 4 && !_t) if (s === null) u.componentDidMount();
              else {
                var h = i.elementType === i.type ? s.memoizedProps : Ur(i.type, s.memoizedProps);
                u.componentDidUpdate(h, s.memoizedState, u.__reactInternalSnapshotBeforeUpdate);
              }
              var p = i.updateQueue;
              p !== null && Vh(i, p, u);
              break;
            case 3:
              var b = i.updateQueue;
              if (b !== null) {
                if (s = null, i.child !== null) switch (i.child.tag) {
                  case 5:
                    s = i.child.stateNode;
                    break;
                  case 1:
                    s = i.child.stateNode;
                }
                Vh(i, b, s);
              }
              break;
            case 5:
              var C = i.stateNode;
              if (s === null && i.flags & 4) {
                s = C;
                var D = i.memoizedProps;
                switch (i.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    D.autoFocus && s.focus();
                    break;
                  case "img":
                    D.src && (s.src = D.src);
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
                    J !== null && os(J);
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
          _t || i.flags & 512 && Ou(i);
        } catch (K) {
          mt(i, i.return, K);
        }
      }
      if (i === r) {
        he = null;
        break;
      }
      if (s = i.sibling, s !== null) {
        s.return = i.return, he = s;
        break;
      }
      he = i.return;
    }
  }
  function jf(r) {
    for (; he !== null; ) {
      var i = he;
      if (i === r) {
        he = null;
        break;
      }
      var s = i.sibling;
      if (s !== null) {
        s.return = i.return, he = s;
        break;
      }
      he = i.return;
    }
  }
  function qf(r) {
    for (; he !== null; ) {
      var i = he;
      try {
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            var s = i.return;
            try {
              X0(4, i);
            } catch (D) {
              mt(i, s, D);
            }
            break;
          case 1:
            var u = i.stateNode;
            if (typeof u.componentDidMount == "function") {
              var h = i.return;
              try {
                u.componentDidMount();
              } catch (D) {
                mt(i, h, D);
              }
            }
            var p = i.return;
            try {
              Ou(i);
            } catch (D) {
              mt(i, p, D);
            }
            break;
          case 5:
            var b = i.return;
            try {
              Ou(i);
            } catch (D) {
              mt(i, b, D);
            }
        }
      } catch (D) {
        mt(i, i.return, D);
      }
      if (i === r) {
        he = null;
        break;
      }
      var C = i.sibling;
      if (C !== null) {
        C.return = i.return, he = C;
        break;
      }
      he = i.return;
    }
  }
  var u7 = Math.ceil, Q0 = H.ReactCurrentDispatcher, ju = H.ReactCurrentOwner, Nr = H.ReactCurrentBatchConfig, He = 0, Nt = null, yt = null, Bt = 0, gr = 0, ka = Qn(0), kt = 0, zs = null, Oi = 0, Z0 = 0, qu = 0, Ds = null, or = null, $u = 0, Ea = 1 / 0, Tn = null, J0 = !1, Hu = null, ni = null, eo = !1, ii = null, to = 0, Ps = 0, _u = null, ro = -1, no = 0;
  function Kt() {
    return (He & 6) !== 0 ? Pe() : ro !== -1 ? ro : ro = Pe();
  }
  function ai(r) {
    return (r.mode & 1) === 0 ? 1 : (He & 2) !== 0 && Bt !== 0 ? Bt & -Bt : W6.transition !== null ? (no === 0 && (no = Nd()), no) : (r = Ke, r !== 0 || (r = window.event, r = r === void 0 ? 16 : $d(r.type)), r);
  }
  function Yr(r, i, s, u) {
    if (50 < Ps) throw Ps = 0, _u = null, Error(n(185));
    rs(r, s, u), ((He & 2) === 0 || r !== Nt) && (r === Nt && ((He & 2) === 0 && (Z0 |= s), kt === 4 && si(r, Bt)), lr(r, u), s === 1 && He === 0 && (i.mode & 1) === 0 && (Ea = Pe() + 500, D0 && Jn()));
  }
  function lr(r, i) {
    var s = r.callbackNode;
    W3(r, i);
    var u = Ai(r, r === Nt ? Bt : 0);
    if (u === 0) s !== null && Ye(s), r.callbackNode = null, r.callbackPriority = 0;
    else if (i = u & -u, r.callbackPriority !== i) {
      if (s != null && Ye(s), i === 1) r.tag === 0 ? U6(Hf.bind(null, r)) : Mh(Hf.bind(null, r)), q6(function() {
        (He & 6) === 0 && Jn();
      }), s = null;
      else {
        switch (Ld(u)) {
          case 1:
            s = rr;
            break;
          case 4:
            s = qr;
            break;
          case 16:
            s = ft;
            break;
          case 536870912:
            s = nr;
            break;
          default:
            s = ft;
        }
        s = Qf(s, $f.bind(null, r));
      }
      r.callbackPriority = i, r.callbackNode = s;
    }
  }
  function $f(r, i) {
    if (ro = -1, no = 0, (He & 6) !== 0) throw Error(n(327));
    var s = r.callbackNode;
    if (Ca() && r.callbackNode !== s) return null;
    var u = Ai(r, r === Nt ? Bt : 0);
    if (u === 0) return null;
    if ((u & 30) !== 0 || (u & r.expiredLanes) !== 0 || i) i = io(r, u);
    else {
      i = u;
      var h = He;
      He |= 2;
      var p = Uf();
      (Nt !== r || Bt !== i) && (Tn = null, Ea = Pe() + 500, Vi(r, i));
      do
        try {
          h7();
          break;
        } catch (C) {
          _f(r, C);
        }
      while (!0);
      lu(), Q0.current = p, He = h, yt !== null ? i = 0 : (Nt = null, Bt = 0, i = kt);
    }
    if (i !== 0) {
      if (i === 2 && (h = El(r), h !== 0 && (u = h, i = Uu(r, h))), i === 1) throw s = zs, Vi(r, 0), si(r, u), lr(r, Pe()), s;
      if (i === 6) si(r, u);
      else {
        if (h = r.current.alternate, (u & 30) === 0 && !c7(h) && (i = io(r, u), i === 2 && (p = El(r), p !== 0 && (u = p, i = Uu(r, p))), i === 1)) throw s = zs, Vi(r, 0), si(r, u), lr(r, Pe()), s;
        switch (r.finishedWork = h, r.finishedLanes = u, i) {
          case 0:
          case 1:
            throw Error(n(345));
          case 2:
            ji(r, or, Tn);
            break;
          case 3:
            if (si(r, u), (u & 130023424) === u && (i = $u + 500 - Pe(), 10 < i)) {
              if (Ai(r, 0) !== 0) break;
              if (h = r.suspendedLanes, (h & u) !== u) {
                Kt(), r.pingedLanes |= r.suspendedLanes & h;
                break;
              }
              r.timeoutHandle = Ql(ji.bind(null, r, or, Tn), i);
              break;
            }
            ji(r, or, Tn);
            break;
          case 4:
            if (si(r, u), (u & 4194240) === u) break;
            for (i = r.eventTimes, h = -1; 0 < u; ) {
              var b = 31 - jt(u);
              p = 1 << b, b = i[b], b > h && (h = b), u &= ~p;
            }
            if (u = h, u = Pe() - u, u = (120 > u ? 120 : 480 > u ? 480 : 1080 > u ? 1080 : 1920 > u ? 1920 : 3e3 > u ? 3e3 : 4320 > u ? 4320 : 1960 * u7(u / 1960)) - u, 10 < u) {
              r.timeoutHandle = Ql(ji.bind(null, r, or, Tn), u);
              break;
            }
            ji(r, or, Tn);
            break;
          case 5:
            ji(r, or, Tn);
            break;
          default:
            throw Error(n(329));
        }
      }
    }
    return lr(r, Pe()), r.callbackNode === s ? $f.bind(null, r) : null;
  }
  function Uu(r, i) {
    var s = Ds;
    return r.current.memoizedState.isDehydrated && (Vi(r, i).flags |= 256), r = io(r, i), r !== 2 && (i = or, or = s, i !== null && Wu(i)), r;
  }
  function Wu(r) {
    or === null ? or = r : or.push.apply(or, r);
  }
  function c7(r) {
    for (var i = r; ; ) {
      if (i.flags & 16384) {
        var s = i.updateQueue;
        if (s !== null && (s = s.stores, s !== null)) for (var u = 0; u < s.length; u++) {
          var h = s[u], p = h.getSnapshot;
          h = h.value;
          try {
            if (!Hr(p(), h)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (s = i.child, i.subtreeFlags & 16384 && s !== null) s.return = i, i = s;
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
    for (i &= ~qu, i &= ~Z0, r.suspendedLanes |= i, r.pingedLanes &= ~i, r = r.expirationTimes; 0 < i; ) {
      var s = 31 - jt(i), u = 1 << s;
      r[s] = -1, i &= ~u;
    }
  }
  function Hf(r) {
    if ((He & 6) !== 0) throw Error(n(327));
    Ca();
    var i = Ai(r, 0);
    if ((i & 1) === 0) return lr(r, Pe()), null;
    var s = io(r, i);
    if (r.tag !== 0 && s === 2) {
      var u = El(r);
      u !== 0 && (i = u, s = Uu(r, u));
    }
    if (s === 1) throw s = zs, Vi(r, 0), si(r, i), lr(r, Pe()), s;
    if (s === 6) throw Error(n(345));
    return r.finishedWork = r.current.alternate, r.finishedLanes = i, ji(r, or, Tn), lr(r, Pe()), null;
  }
  function Gu(r, i) {
    var s = He;
    He |= 1;
    try {
      return r(i);
    } finally {
      He = s, He === 0 && (Ea = Pe() + 500, D0 && Jn());
    }
  }
  function Fi(r) {
    ii !== null && ii.tag === 0 && (He & 6) === 0 && Ca();
    var i = He;
    He |= 1;
    var s = Nr.transition, u = Ke;
    try {
      if (Nr.transition = null, Ke = 1, r) return r();
    } finally {
      Ke = u, Nr.transition = s, He = i, (He & 6) === 0 && Jn();
    }
  }
  function Yu() {
    gr = ka.current, nt(ka);
  }
  function Vi(r, i) {
    r.finishedWork = null, r.finishedLanes = 0;
    var s = r.timeoutHandle;
    if (s !== -1 && (r.timeoutHandle = -1, j6(s)), yt !== null) for (s = yt.return; s !== null; ) {
      var u = s;
      switch (nu(u), u.tag) {
        case 1:
          u = u.type.childContextTypes, u != null && A0();
          break;
        case 3:
          xa(), nt(ir), nt(qt), vu();
          break;
        case 5:
          mu(u);
          break;
        case 4:
          xa();
          break;
        case 13:
          nt(ut);
          break;
        case 19:
          nt(ut);
          break;
        case 10:
          uu(u.type._context);
          break;
        case 22:
        case 23:
          Yu();
      }
      s = s.return;
    }
    if (Nt = r, yt = r = oi(r.current, null), Bt = gr = i, kt = 0, zs = null, qu = Z0 = Oi = 0, or = Ds = null, Li !== null) {
      for (i = 0; i < Li.length; i++) if (s = Li[i], u = s.interleaved, u !== null) {
        s.interleaved = null;
        var h = u.next, p = s.pending;
        if (p !== null) {
          var b = p.next;
          p.next = h, u.next = b;
        }
        s.pending = u;
      }
      Li = null;
    }
    return r;
  }
  function _f(r, i) {
    do {
      var s = yt;
      try {
        if (lu(), q0.current = U0, $0) {
          for (var u = ct.memoizedState; u !== null; ) {
            var h = u.queue;
            h !== null && (h.pending = null), u = u.next;
          }
          $0 = !1;
        }
        if (Bi = 0, Pt = St = ct = null, Es = !1, Cs = 0, ju.current = null, s === null || s.return === null) {
          kt = 1, zs = i, yt = null;
          break;
        }
        e: {
          var p = r, b = s.return, C = s, D = i;
          if (i = Bt, C.flags |= 32768, D !== null && typeof D == "object" && typeof D.then == "function") {
            var $ = D, X = C, J = X.tag;
            if ((X.mode & 1) === 0 && (J === 0 || J === 11 || J === 15)) {
              var K = X.alternate;
              K ? (X.updateQueue = K.updateQueue, X.memoizedState = K.memoizedState, X.lanes = K.lanes) : (X.updateQueue = null, X.memoizedState = null);
            }
            var ce = pf(b);
            if (ce !== null) {
              ce.flags &= -257, vf(ce, b, C, p, i), ce.mode & 1 && mf(p, $, i), i = ce, D = $;
              var fe = i.updateQueue;
              if (fe === null) {
                var ge = /* @__PURE__ */ new Set();
                ge.add(D), i.updateQueue = ge;
              } else fe.add(D);
              break e;
            } else {
              if ((i & 1) === 0) {
                mf(p, $, i), Ku();
                break e;
              }
              D = Error(n(426));
            }
          } else if (st && C.mode & 1) {
            var gt = pf(b);
            if (gt !== null) {
              (gt.flags & 65536) === 0 && (gt.flags |= 256), vf(gt, b, C, p, i), su(ba(D, C));
              break e;
            }
          }
          p = D = ba(D, C), kt !== 4 && (kt = 2), Ds === null ? Ds = [p] : Ds.push(p), p = b;
          do {
            switch (p.tag) {
              case 3:
                p.flags |= 65536, i &= -i, p.lanes |= i;
                var B = hf(p, D, i);
                Fh(p, B);
                break e;
              case 1:
                C = D;
                var N = p.type, F = p.stateNode;
                if ((p.flags & 128) === 0 && (typeof N.getDerivedStateFromError == "function" || F !== null && typeof F.componentDidCatch == "function" && (ni === null || !ni.has(F)))) {
                  p.flags |= 65536, i &= -i, p.lanes |= i;
                  var ie = ff(p, C, i);
                  Fh(p, ie);
                  break e;
                }
            }
            p = p.return;
          } while (p !== null);
        }
        Gf(s);
      } catch (ye) {
        i = ye, yt === s && s !== null && (yt = s = s.return);
        continue;
      }
      break;
    } while (!0);
  }
  function Uf() {
    var r = Q0.current;
    return Q0.current = U0, r === null ? U0 : r;
  }
  function Ku() {
    (kt === 0 || kt === 3 || kt === 2) && (kt = 4), Nt === null || (Oi & 268435455) === 0 && (Z0 & 268435455) === 0 || si(Nt, Bt);
  }
  function io(r, i) {
    var s = He;
    He |= 2;
    var u = Uf();
    (Nt !== r || Bt !== i) && (Tn = null, Vi(r, i));
    do
      try {
        d7();
        break;
      } catch (h) {
        _f(r, h);
      }
    while (!0);
    if (lu(), He = s, Q0.current = u, yt !== null) throw Error(n(261));
    return Nt = null, Bt = 0, kt;
  }
  function d7() {
    for (; yt !== null; ) Wf(yt);
  }
  function h7() {
    for (; yt !== null && !$e(); ) Wf(yt);
  }
  function Wf(r) {
    var i = Xf(r.alternate, r, gr);
    r.memoizedProps = r.pendingProps, i === null ? Gf(r) : yt = i, ju.current = null;
  }
  function Gf(r) {
    var i = r;
    do {
      var s = i.alternate;
      if (r = i.return, (i.flags & 32768) === 0) {
        if (s = i7(s, i, gr), s !== null) {
          yt = s;
          return;
        }
      } else {
        if (s = a7(s, i), s !== null) {
          s.flags &= 32767, yt = s;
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
  function ji(r, i, s) {
    var u = Ke, h = Nr.transition;
    try {
      Nr.transition = null, Ke = 1, f7(r, i, s, u);
    } finally {
      Nr.transition = h, Ke = u;
    }
    return null;
  }
  function f7(r, i, s, u) {
    do
      Ca();
    while (ii !== null);
    if ((He & 6) !== 0) throw Error(n(327));
    s = r.finishedWork;
    var h = r.finishedLanes;
    if (s === null) return null;
    if (r.finishedWork = null, r.finishedLanes = 0, s === r.current) throw Error(n(177));
    r.callbackNode = null, r.callbackPriority = 0;
    var p = s.lanes | s.childLanes;
    if (G3(r, p), r === Nt && (yt = Nt = null, Bt = 0), (s.subtreeFlags & 2064) === 0 && (s.flags & 2064) === 0 || eo || (eo = !0, Qf(ft, function() {
      return Ca(), null;
    })), p = (s.flags & 15990) !== 0, (s.subtreeFlags & 15990) !== 0 || p) {
      p = Nr.transition, Nr.transition = null;
      var b = Ke;
      Ke = 1;
      var C = He;
      He |= 4, ju.current = null, o7(r, s), Of(s, r), N6(Kl), p0 = !!Yl, Kl = Yl = null, r.current = s, l7(s), at(), He = C, Ke = b, Nr.transition = p;
    } else r.current = s;
    if (eo && (eo = !1, ii = r, to = h), p = r.pendingLanes, p === 0 && (ni = null), $r(s.stateNode), lr(r, Pe()), i !== null) for (u = r.onRecoverableError, s = 0; s < i.length; s++) h = i[s], u(h.value, { componentStack: h.stack, digest: h.digest });
    if (J0) throw J0 = !1, r = Hu, Hu = null, r;
    return (to & 1) !== 0 && r.tag !== 0 && Ca(), p = r.pendingLanes, (p & 1) !== 0 ? r === _u ? Ps++ : (Ps = 0, _u = r) : Ps = 0, Jn(), null;
  }
  function Ca() {
    if (ii !== null) {
      var r = Ld(to), i = Nr.transition, s = Ke;
      try {
        if (Nr.transition = null, Ke = 16 > r ? 16 : r, ii === null) var u = !1;
        else {
          if (r = ii, ii = null, to = 0, (He & 6) !== 0) throw Error(n(331));
          var h = He;
          for (He |= 4, he = r.current; he !== null; ) {
            var p = he, b = p.child;
            if ((he.flags & 16) !== 0) {
              var C = p.deletions;
              if (C !== null) {
                for (var D = 0; D < C.length; D++) {
                  var $ = C[D];
                  for (he = $; he !== null; ) {
                    var X = he;
                    switch (X.tag) {
                      case 0:
                      case 11:
                      case 15:
                        As(8, X, p);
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
            if ((p.subtreeFlags & 2064) !== 0 && b !== null) b.return = p, he = b;
            else e: for (; he !== null; ) {
              if (p = he, (p.flags & 2048) !== 0) switch (p.tag) {
                case 0:
                case 11:
                case 15:
                  As(9, p, p.return);
              }
              var B = p.sibling;
              if (B !== null) {
                B.return = p.return, he = B;
                break e;
              }
              he = p.return;
            }
          }
          var N = r.current;
          for (he = N; he !== null; ) {
            b = he;
            var F = b.child;
            if ((b.subtreeFlags & 2064) !== 0 && F !== null) F.return = b, he = F;
            else e: for (b = N; he !== null; ) {
              if (C = he, (C.flags & 2048) !== 0) try {
                switch (C.tag) {
                  case 0:
                  case 11:
                  case 15:
                    X0(9, C);
                }
              } catch (ye) {
                mt(C, C.return, ye);
              }
              if (C === b) {
                he = null;
                break e;
              }
              var ie = C.sibling;
              if (ie !== null) {
                ie.return = C.return, he = ie;
                break e;
              }
              he = C.return;
            }
          }
          if (He = h, Jn(), Dt && typeof Dt.onPostCommitFiberRoot == "function") try {
            Dt.onPostCommitFiberRoot(zt, r);
          } catch {
          }
          u = !0;
        }
        return u;
      } finally {
        Ke = s, Nr.transition = i;
      }
    }
    return !1;
  }
  function Yf(r, i, s) {
    i = ba(s, i), i = hf(r, i, 1), r = ti(r, i, 1), i = Kt(), r !== null && (rs(r, 1, i), lr(r, i));
  }
  function mt(r, i, s) {
    if (r.tag === 3) Yf(r, r, s);
    else for (; i !== null; ) {
      if (i.tag === 3) {
        Yf(i, r, s);
        break;
      } else if (i.tag === 1) {
        var u = i.stateNode;
        if (typeof i.type.getDerivedStateFromError == "function" || typeof u.componentDidCatch == "function" && (ni === null || !ni.has(u))) {
          r = ba(s, r), r = ff(i, r, 1), i = ti(i, r, 1), r = Kt(), i !== null && (rs(i, 1, r), lr(i, r));
          break;
        }
      }
      i = i.return;
    }
  }
  function m7(r, i, s) {
    var u = r.pingCache;
    u !== null && u.delete(i), i = Kt(), r.pingedLanes |= r.suspendedLanes & s, Nt === r && (Bt & s) === s && (kt === 4 || kt === 3 && (Bt & 130023424) === Bt && 500 > Pe() - $u ? Vi(r, 0) : qu |= s), lr(r, i);
  }
  function Kf(r, i) {
    i === 0 && ((r.mode & 1) === 0 ? i = 1 : (i = Rr, Rr <<= 1, (Rr & 130023424) === 0 && (Rr = 4194304)));
    var s = Kt();
    r = kn(r, i), r !== null && (rs(r, i, s), lr(r, s));
  }
  function p7(r) {
    var i = r.memoizedState, s = 0;
    i !== null && (s = i.retryLane), Kf(r, s);
  }
  function v7(r, i) {
    var s = 0;
    switch (r.tag) {
      case 13:
        var u = r.stateNode, h = r.memoizedState;
        h !== null && (s = h.retryLane);
        break;
      case 19:
        u = r.stateNode;
        break;
      default:
        throw Error(n(314));
    }
    u !== null && u.delete(i), Kf(r, s);
  }
  var Xf;
  Xf = function(r, i, s) {
    if (r !== null) if (r.memoizedProps !== i.pendingProps || ir.current) sr = !0;
    else {
      if ((r.lanes & s) === 0 && (i.flags & 128) === 0) return sr = !1, n7(r, i, s);
      sr = (r.flags & 131072) !== 0;
    }
    else sr = !1, st && (i.flags & 1048576) !== 0 && Rh(i, N0, i.index);
    switch (i.lanes = 0, i.tag) {
      case 2:
        var u = i.type;
        Y0(r, i), r = i.pendingProps;
        var h = fa(i, qt.current);
        wa(i, s), h = wu(null, i, u, r, h, s);
        var p = xu();
        return i.flags |= 1, typeof h == "object" && h !== null && typeof h.render == "function" && h.$$typeof === void 0 ? (i.tag = 1, i.memoizedState = null, i.updateQueue = null, ar(u) ? (p = !0, z0(i)) : p = !1, i.memoizedState = h.state !== null && h.state !== void 0 ? h.state : null, hu(i), h.updater = W0, i.stateNode = h, h._reactInternals = i, Tu(i, u, r, s), i = zu(null, i, u, !0, p, s)) : (i.tag = 0, st && p && ru(i), Yt(null, i, h, s), i = i.child), i;
      case 16:
        u = i.elementType;
        e: {
          switch (Y0(r, i), r = i.pendingProps, h = u._init, u = h(u._payload), i.type = u, h = i.tag = y7(u), r = Ur(u, r), h) {
            case 0:
              i = Au(null, i, u, r, s);
              break e;
            case 1:
              i = Sf(null, i, u, r, s);
              break e;
            case 11:
              i = gf(null, i, u, r, s);
              break e;
            case 14:
              i = yf(null, i, u, Ur(u.type, r), s);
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
        return u = i.type, h = i.pendingProps, h = i.elementType === u ? h : Ur(u, h), Au(r, i, u, h, s);
      case 1:
        return u = i.type, h = i.pendingProps, h = i.elementType === u ? h : Ur(u, h), Sf(r, i, u, h, s);
      case 3:
        e: {
          if (kf(i), r === null) throw Error(n(387));
          u = i.pendingProps, p = i.memoizedState, h = p.element, Oh(r, i), V0(i, u, null, s);
          var b = i.memoizedState;
          if (u = b.element, p.isDehydrated) if (p = { element: u, isDehydrated: !1, cache: b.cache, pendingSuspenseBoundaries: b.pendingSuspenseBoundaries, transitions: b.transitions }, i.updateQueue.baseState = p, i.memoizedState = p, i.flags & 256) {
            h = ba(Error(n(423)), i), i = Ef(r, i, u, s, h);
            break e;
          } else if (u !== h) {
            h = ba(Error(n(424)), i), i = Ef(r, i, u, s, h);
            break e;
          } else for (vr = Xn(i.stateNode.containerInfo.firstChild), pr = i, st = !0, _r = null, s = Ih(i, null, u, s), i.child = s; s; ) s.flags = s.flags & -3 | 4096, s = s.sibling;
          else {
            if (va(), u === h) {
              i = Cn(r, i, s);
              break e;
            }
            Yt(r, i, u, s);
          }
          i = i.child;
        }
        return i;
      case 5:
        return jh(i), r === null && au(i), u = i.type, h = i.pendingProps, p = r !== null ? r.memoizedProps : null, b = h.children, Xl(u, h) ? b = null : p !== null && Xl(u, p) && (i.flags |= 32), bf(r, i), Yt(r, i, b, s), i.child;
      case 6:
        return r === null && au(i), null;
      case 13:
        return Cf(r, i, s);
      case 4:
        return fu(i, i.stateNode.containerInfo), u = i.pendingProps, r === null ? i.child = ga(i, null, u, s) : Yt(r, i, u, s), i.child;
      case 11:
        return u = i.type, h = i.pendingProps, h = i.elementType === u ? h : Ur(u, h), gf(r, i, u, h, s);
      case 7:
        return Yt(r, i, i.pendingProps, s), i.child;
      case 8:
        return Yt(r, i, i.pendingProps.children, s), i.child;
      case 12:
        return Yt(r, i, i.pendingProps.children, s), i.child;
      case 10:
        e: {
          if (u = i.type._context, h = i.pendingProps, p = i.memoizedProps, b = h.value, tt(B0, u._currentValue), u._currentValue = b, p !== null) if (Hr(p.value, b)) {
            if (p.children === h.children && !ir.current) {
              i = Cn(r, i, s);
              break e;
            }
          } else for (p = i.child, p !== null && (p.return = i); p !== null; ) {
            var C = p.dependencies;
            if (C !== null) {
              b = p.child;
              for (var D = C.firstContext; D !== null; ) {
                if (D.context === u) {
                  if (p.tag === 1) {
                    D = En(-1, s & -s), D.tag = 2;
                    var $ = p.updateQueue;
                    if ($ !== null) {
                      $ = $.shared;
                      var X = $.pending;
                      X === null ? D.next = D : (D.next = X.next, X.next = D), $.pending = D;
                    }
                  }
                  p.lanes |= s, D = p.alternate, D !== null && (D.lanes |= s), cu(
                    p.return,
                    s,
                    i
                  ), C.lanes |= s;
                  break;
                }
                D = D.next;
              }
            } else if (p.tag === 10) b = p.type === i.type ? null : p.child;
            else if (p.tag === 18) {
              if (b = p.return, b === null) throw Error(n(341));
              b.lanes |= s, C = b.alternate, C !== null && (C.lanes |= s), cu(b, s, i), b = p.sibling;
            } else b = p.child;
            if (b !== null) b.return = p;
            else for (b = p; b !== null; ) {
              if (b === i) {
                b = null;
                break;
              }
              if (p = b.sibling, p !== null) {
                p.return = b.return, b = p;
                break;
              }
              b = b.return;
            }
            p = b;
          }
          Yt(r, i, h.children, s), i = i.child;
        }
        return i;
      case 9:
        return h = i.type, u = i.pendingProps.children, wa(i, s), h = Dr(h), u = u(h), i.flags |= 1, Yt(r, i, u, s), i.child;
      case 14:
        return u = i.type, h = Ur(u, i.pendingProps), h = Ur(u.type, h), yf(r, i, u, h, s);
      case 15:
        return wf(r, i, i.type, i.pendingProps, s);
      case 17:
        return u = i.type, h = i.pendingProps, h = i.elementType === u ? h : Ur(u, h), Y0(r, i), i.tag = 1, ar(u) ? (r = !0, z0(i)) : r = !1, wa(i, s), cf(i, u, h), Tu(i, u, h, s), zu(null, i, u, !0, r, s);
      case 19:
        return Mf(r, i, s);
      case 22:
        return xf(r, i, s);
    }
    throw Error(n(156, i.tag));
  };
  function Qf(r, i) {
    return ve(r, i);
  }
  function g7(r, i, s, u) {
    this.tag = r, this.key = s, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = i, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = u, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Lr(r, i, s, u) {
    return new g7(r, i, s, u);
  }
  function Xu(r) {
    return r = r.prototype, !(!r || !r.isReactComponent);
  }
  function y7(r) {
    if (typeof r == "function") return Xu(r) ? 1 : 0;
    if (r != null) {
      if (r = r.$$typeof, r === Te) return 11;
      if (r === qe) return 14;
    }
    return 2;
  }
  function oi(r, i) {
    var s = r.alternate;
    return s === null ? (s = Lr(r.tag, i, r.key, r.mode), s.elementType = r.elementType, s.type = r.type, s.stateNode = r.stateNode, s.alternate = r, r.alternate = s) : (s.pendingProps = i, s.type = r.type, s.flags = 0, s.subtreeFlags = 0, s.deletions = null), s.flags = r.flags & 14680064, s.childLanes = r.childLanes, s.lanes = r.lanes, s.child = r.child, s.memoizedProps = r.memoizedProps, s.memoizedState = r.memoizedState, s.updateQueue = r.updateQueue, i = r.dependencies, s.dependencies = i === null ? null : { lanes: i.lanes, firstContext: i.firstContext }, s.sibling = r.sibling, s.index = r.index, s.ref = r.ref, s;
  }
  function ao(r, i, s, u, h, p) {
    var b = 2;
    if (u = r, typeof r == "function") Xu(r) && (b = 1);
    else if (typeof r == "string") b = 5;
    else e: switch (r) {
      case L:
        return qi(s.children, h, p, i);
      case O:
        b = 8, h |= 8;
        break;
      case ae:
        return r = Lr(12, s, i, h | 2), r.elementType = ae, r.lanes = p, r;
      case De:
        return r = Lr(13, s, i, h), r.elementType = De, r.lanes = p, r;
      case je:
        return r = Lr(19, s, i, h), r.elementType = je, r.lanes = p, r;
      case ke:
        return so(s, h, p, i);
      default:
        if (typeof r == "object" && r !== null) switch (r.$$typeof) {
          case le:
            b = 10;
            break e;
          case ze:
            b = 9;
            break e;
          case Te:
            b = 11;
            break e;
          case qe:
            b = 14;
            break e;
          case Ge:
            b = 16, u = null;
            break e;
        }
        throw Error(n(130, r == null ? r : typeof r, ""));
    }
    return i = Lr(b, s, i, h), i.elementType = r, i.type = u, i.lanes = p, i;
  }
  function qi(r, i, s, u) {
    return r = Lr(7, r, u, i), r.lanes = s, r;
  }
  function so(r, i, s, u) {
    return r = Lr(22, r, u, i), r.elementType = ke, r.lanes = s, r.stateNode = { isHidden: !1 }, r;
  }
  function Qu(r, i, s) {
    return r = Lr(6, r, null, i), r.lanes = s, r;
  }
  function Zu(r, i, s) {
    return i = Lr(4, r.children !== null ? r.children : [], r.key, i), i.lanes = s, i.stateNode = { containerInfo: r.containerInfo, pendingChildren: null, implementation: r.implementation }, i;
  }
  function w7(r, i, s, u, h) {
    this.tag = i, this.containerInfo = r, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Cl(0), this.expirationTimes = Cl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Cl(0), this.identifierPrefix = u, this.onRecoverableError = h, this.mutableSourceEagerHydrationData = null;
  }
  function Ju(r, i, s, u, h, p, b, C, D) {
    return r = new w7(r, i, s, C, D), i === 1 ? (i = 1, p === !0 && (i |= 8)) : i = 0, p = Lr(3, null, null, i), r.current = p, p.stateNode = r, p.memoizedState = { element: u, isDehydrated: s, cache: null, transitions: null, pendingSuspenseBoundaries: null }, hu(p), r;
  }
  function x7(r, i, s) {
    var u = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: ee, key: u == null ? null : "" + u, children: r, containerInfo: i, implementation: s };
  }
  function Zf(r) {
    if (!r) return Zn;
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
            if (ar(i.type)) {
              i = i.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        i = i.return;
      } while (i !== null);
      throw Error(n(171));
    }
    if (r.tag === 1) {
      var s = r.type;
      if (ar(s)) return Ch(r, s, i);
    }
    return i;
  }
  function Jf(r, i, s, u, h, p, b, C, D) {
    return r = Ju(s, u, !0, r, h, p, b, C, D), r.context = Zf(null), s = r.current, u = Kt(), h = ai(s), p = En(u, h), p.callback = i ?? null, ti(s, p, h), r.current.lanes = h, rs(r, h, u), lr(r, u), r;
  }
  function oo(r, i, s, u) {
    var h = i.current, p = Kt(), b = ai(h);
    return s = Zf(s), i.context === null ? i.context = s : i.pendingContext = s, i = En(p, b), i.payload = { element: r }, u = u === void 0 ? null : u, u !== null && (i.callback = u), r = ti(h, i, b), r !== null && (Yr(r, h, b, p), F0(r, h, b)), b;
  }
  function lo(r) {
    if (r = r.current, !r.child) return null;
    switch (r.child.tag) {
      case 5:
        return r.child.stateNode;
      default:
        return r.child.stateNode;
    }
  }
  function em(r, i) {
    if (r = r.memoizedState, r !== null && r.dehydrated !== null) {
      var s = r.retryLane;
      r.retryLane = s !== 0 && s < i ? s : i;
    }
  }
  function ec(r, i) {
    em(r, i), (r = r.alternate) && em(r, i);
  }
  function b7() {
    return null;
  }
  var tm = typeof reportError == "function" ? reportError : function(r) {
    console.error(r);
  };
  function tc(r) {
    this._internalRoot = r;
  }
  uo.prototype.render = tc.prototype.render = function(r) {
    var i = this._internalRoot;
    if (i === null) throw Error(n(409));
    oo(r, i, null, null);
  }, uo.prototype.unmount = tc.prototype.unmount = function() {
    var r = this._internalRoot;
    if (r !== null) {
      this._internalRoot = null;
      var i = r.containerInfo;
      Fi(function() {
        oo(null, r, null, null);
      }), i[wn] = null;
    }
  };
  function uo(r) {
    this._internalRoot = r;
  }
  uo.prototype.unstable_scheduleHydration = function(r) {
    if (r) {
      var i = Od();
      r = { blockedOn: null, target: r, priority: i };
      for (var s = 0; s < Gn.length && i !== 0 && i < Gn[s].priority; s++) ;
      Gn.splice(s, 0, r), s === 0 && jd(r);
    }
  };
  function rc(r) {
    return !(!r || r.nodeType !== 1 && r.nodeType !== 9 && r.nodeType !== 11);
  }
  function co(r) {
    return !(!r || r.nodeType !== 1 && r.nodeType !== 9 && r.nodeType !== 11 && (r.nodeType !== 8 || r.nodeValue !== " react-mount-point-unstable "));
  }
  function rm() {
  }
  function S7(r, i, s, u, h) {
    if (h) {
      if (typeof u == "function") {
        var p = u;
        u = function() {
          var $ = lo(b);
          p.call($);
        };
      }
      var b = Jf(i, u, r, 0, null, !1, !1, "", rm);
      return r._reactRootContainer = b, r[wn] = b.current, vs(r.nodeType === 8 ? r.parentNode : r), Fi(), b;
    }
    for (; h = r.lastChild; ) r.removeChild(h);
    if (typeof u == "function") {
      var C = u;
      u = function() {
        var $ = lo(D);
        C.call($);
      };
    }
    var D = Ju(r, 0, !1, null, null, !1, !1, "", rm);
    return r._reactRootContainer = D, r[wn] = D.current, vs(r.nodeType === 8 ? r.parentNode : r), Fi(function() {
      oo(i, D, s, u);
    }), D;
  }
  function ho(r, i, s, u, h) {
    var p = s._reactRootContainer;
    if (p) {
      var b = p;
      if (typeof h == "function") {
        var C = h;
        h = function() {
          var D = lo(b);
          C.call(D);
        };
      }
      oo(i, b, r, h);
    } else b = S7(s, i, r, h, u);
    return lo(b);
  }
  Id = function(r) {
    switch (r.tag) {
      case 3:
        var i = r.stateNode;
        if (i.current.memoizedState.isDehydrated) {
          var s = Ri(i.pendingLanes);
          s !== 0 && (Tl(i, s | 1), lr(i, Pe()), (He & 6) === 0 && (Ea = Pe() + 500, Jn()));
        }
        break;
      case 13:
        Fi(function() {
          var u = kn(r, 1);
          if (u !== null) {
            var h = Kt();
            Yr(u, r, 1, h);
          }
        }), ec(r, 1);
    }
  }, Ml = function(r) {
    if (r.tag === 13) {
      var i = kn(r, 134217728);
      if (i !== null) {
        var s = Kt();
        Yr(i, r, 134217728, s);
      }
      ec(r, 134217728);
    }
  }, Bd = function(r) {
    if (r.tag === 13) {
      var i = ai(r), s = kn(r, i);
      if (s !== null) {
        var u = Kt();
        Yr(s, r, i, u);
      }
      ec(r, i);
    }
  }, Od = function() {
    return Ke;
  }, Fd = function(r, i) {
    var s = Ke;
    try {
      return Ke = r, i();
    } finally {
      Ke = s;
    }
  }, Ze = function(r, i, s) {
    switch (i) {
      case "input":
        if (Wt(r, s), i = s.name, s.type === "radio" && i != null) {
          for (s = r; s.parentNode; ) s = s.parentNode;
          for (s = s.querySelectorAll("input[name=" + JSON.stringify("" + i) + '][type="radio"]'), i = 0; i < s.length; i++) {
            var u = s[i];
            if (u !== r && u.form === r.form) {
              var h = R0(u);
              if (!h) throw Error(n(90));
              fn(u), Wt(u, h);
            }
          }
        }
        break;
      case "textarea":
        Si(r, s);
        break;
      case "select":
        i = s.value, i != null && Cr(r, !!s.multiple, i, !1);
    }
  }, c0 = Gu, Ka = Fi;
  var k7 = { usingClientEntryPoint: !1, Events: [ws, da, R0, l0, u0, Gu] }, Ns = { findFiberByHostInstance: zi, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, E7 = { bundleType: Ns.bundleType, version: Ns.version, rendererPackageName: Ns.rendererPackageName, rendererConfig: Ns.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: H.ReactCurrentDispatcher, findHostInstanceByFiber: function(r) {
    return r = ts(r), r === null ? null : r.stateNode;
  }, findFiberByHostInstance: Ns.findFiberByHostInstance || b7, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var fo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!fo.isDisabled && fo.supportsFiber) try {
      zt = fo.inject(E7), Dt = fo;
    } catch {
    }
  }
  return ur.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = k7, ur.createPortal = function(r, i) {
    var s = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!rc(i)) throw Error(n(200));
    return x7(r, i, null, s);
  }, ur.createRoot = function(r, i) {
    if (!rc(r)) throw Error(n(299));
    var s = !1, u = "", h = tm;
    return i != null && (i.unstable_strictMode === !0 && (s = !0), i.identifierPrefix !== void 0 && (u = i.identifierPrefix), i.onRecoverableError !== void 0 && (h = i.onRecoverableError)), i = Ju(r, 1, !1, null, null, s, !1, u, h), r[wn] = i.current, vs(r.nodeType === 8 ? r.parentNode : r), new tc(i);
  }, ur.findDOMNode = function(r) {
    if (r == null) return null;
    if (r.nodeType === 1) return r;
    var i = r._reactInternals;
    if (i === void 0)
      throw typeof r.render == "function" ? Error(n(188)) : (r = Object.keys(r).join(","), Error(n(268, r)));
    return r = ts(i), r = r === null ? null : r.stateNode, r;
  }, ur.flushSync = function(r) {
    return Fi(r);
  }, ur.hydrate = function(r, i, s) {
    if (!co(i)) throw Error(n(200));
    return ho(null, r, i, !0, s);
  }, ur.hydrateRoot = function(r, i, s) {
    if (!rc(r)) throw Error(n(405));
    var u = s != null && s.hydratedSources || null, h = !1, p = "", b = tm;
    if (s != null && (s.unstable_strictMode === !0 && (h = !0), s.identifierPrefix !== void 0 && (p = s.identifierPrefix), s.onRecoverableError !== void 0 && (b = s.onRecoverableError)), i = Jf(i, null, r, 1, s ?? null, h, !1, p, b), r[wn] = i.current, vs(r), u) for (r = 0; r < u.length; r++) s = u[r], h = s._getVersion, h = h(s._source), i.mutableSourceEagerHydrationData == null ? i.mutableSourceEagerHydrationData = [s, h] : i.mutableSourceEagerHydrationData.push(
      s,
      h
    );
    return new uo(i);
  }, ur.render = function(r, i, s) {
    if (!co(i)) throw Error(n(200));
    return ho(null, r, i, !1, s);
  }, ur.unmountComponentAtNode = function(r) {
    if (!co(r)) throw Error(n(40));
    return r._reactRootContainer ? (Fi(function() {
      ho(null, null, r, !1, function() {
        r._reactRootContainer = null, r[wn] = null;
      });
    }), !0) : !1;
  }, ur.unstable_batchedUpdates = Gu, ur.unstable_renderSubtreeIntoContainer = function(r, i, s, u) {
    if (!co(s)) throw Error(n(200));
    if (r == null || r._reactInternals === void 0) throw Error(n(38));
    return ho(r, i, s, !1, u);
  }, ur.version = "18.3.1-next-f1338f8080-20240426", ur;
}
var lm;
function D7() {
  if (lm) return ic.exports;
  lm = 1;
  function t() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t);
      } catch (e) {
        console.error(e);
      }
  }
  return t(), ic.exports = z7(), ic.exports;
}
var um;
function P7() {
  if (um) return mo;
  um = 1;
  var t = D7();
  return mo.createRoot = t.createRoot, mo.hydrateRoot = t.hydrateRoot, mo;
}
var N7 = P7(), oc = { exports: {} }, Ls = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cm;
function L7() {
  if (cm) return Ls;
  cm = 1;
  var t = O1(), e = Symbol.for("react.element"), n = Symbol.for("react.fragment"), a = Object.prototype.hasOwnProperty, o = t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, l = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(d, m, v) {
    var y, w = {}, S = null, E = null;
    v !== void 0 && (S = "" + v), m.key !== void 0 && (S = "" + m.key), m.ref !== void 0 && (E = m.ref);
    for (y in m) a.call(m, y) && !l.hasOwnProperty(y) && (w[y] = m[y]);
    if (d && d.defaultProps) for (y in m = d.defaultProps, m) w[y] === void 0 && (w[y] = m[y]);
    return { $$typeof: e, type: d, key: S, ref: E, props: w, _owner: o.current };
  }
  return Ls.Fragment = n, Ls.jsx = c, Ls.jsxs = c, Ls;
}
var dm;
function I7() {
  return dm || (dm = 1, oc.exports = L7()), oc.exports;
}
var zn = I7();
const F1 = V.createContext({});
function V1(t) {
  const e = V.useRef(null);
  return e.current === null && (e.current = t()), e.current;
}
const B7 = typeof window < "u", _s = B7 ? V.useLayoutEffect : V.useEffect, Jo = /* @__PURE__ */ V.createContext(null);
function j1(t, e) {
  t.indexOf(e) === -1 && t.push(e);
}
function jo(t, e) {
  const n = t.indexOf(e);
  n > -1 && t.splice(n, 1);
}
const Ln = (t, e, n) => n > e ? e : n < t ? t : n;
let el = () => {
};
const Pn = {}, q1 = (t) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t), A4 = (t) => typeof t == "object" && t !== null, $1 = (t) => /^0[^.\s]+$/u.test(t);
// @__NO_SIDE_EFFECTS__
function z4(t) {
  let e;
  return () => (e === void 0 && (e = t()), e);
}
const Qr = /* @__NO_SIDE_EFFECTS__ */ (t) => t, n0 = (...t) => t.reduce((e, n) => (a) => n(e(a))), Us = /* @__NO_SIDE_EFFECTS__ */ (t, e, n) => {
  const a = e - t;
  return a ? (n - t) / a : 1;
};
class qo {
  constructor() {
    this.subscriptions = [];
  }
  add(e) {
    return j1(this.subscriptions, e), () => this.remove(e);
  }
  remove(e) {
    jo(this.subscriptions, e);
  }
  notify(e, n, a) {
    const o = this.subscriptions.length;
    if (o)
      if (o === 1)
        this.subscriptions[0](e, n, a);
      else
        for (let l = 0; l < o; l++) {
          const c = this.subscriptions[l];
          c && c(e, n, a);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const Or = /* @__NO_SIDE_EFFECTS__ */ (t) => t * 1e3, Ir = /* @__NO_SIDE_EFFECTS__ */ (t) => t / 1e3, D4 = /* @__NO_SIDE_EFFECTS__ */ (t, e) => e ? t * (1e3 / e) : 0, P4 = (t, e, n) => (((1 - 3 * n + 3 * e) * t + (3 * n - 6 * e)) * t + 3 * e) * t, O7 = 1e-7, F7 = 12;
function V7(t, e, n, a, o) {
  let l, c, d = 0;
  do
    c = e + (n - e) / 2, l = P4(c, a, o) - t, l > 0 ? n = c : e = c;
  while (Math.abs(l) > O7 && ++d < F7);
  return c;
}
// @__NO_SIDE_EFFECTS__
function i0(t, e, n, a) {
  if (t === e && n === a)
    return Qr;
  const o = (l) => V7(l, 0, 1, t, n);
  return (l) => l === 0 || l === 1 ? l : P4(o(l), e, a);
}
const N4 = /* @__NO_SIDE_EFFECTS__ */ (t) => (e) => e <= 0.5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2, L4 = /* @__NO_SIDE_EFFECTS__ */ (t) => (e) => 1 - t(1 - e), I4 = /* @__PURE__ */ i0(0.33, 1.53, 0.69, 0.99), H1 = /* @__PURE__ */ L4(I4), B4 = /* @__PURE__ */ N4(H1), O4 = (t) => t >= 1 ? 1 : (t *= 2) < 1 ? 0.5 * H1(t) : 0.5 * (2 - Math.pow(2, -10 * (t - 1))), _1 = (t) => 1 - Math.sin(Math.acos(t)), F4 = /* @__PURE__ */ L4(_1), V4 = /* @__PURE__ */ N4(_1), j7 = /* @__PURE__ */ i0(0.42, 0, 1, 1), q7 = /* @__PURE__ */ i0(0, 0, 0.58, 1), U1 = /* @__PURE__ */ i0(0.42, 0, 0.58, 1), $7 = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] != "number", j4 = /* @__NO_SIDE_EFFECTS__ */ (t) => Array.isArray(t) && typeof t[0] == "number", H7 = {
  linear: Qr,
  easeIn: j7,
  easeInOut: U1,
  easeOut: q7,
  circIn: _1,
  circInOut: V4,
  circOut: F4,
  backIn: H1,
  backInOut: B4,
  backOut: I4,
  anticipate: O4
}, _7 = (t) => typeof t == "string", hm = (t) => {
  if (/* @__PURE__ */ j4(t)) {
    el(t.length === 4);
    const [e, n, a, o] = t;
    return /* @__PURE__ */ i0(e, n, a, o);
  } else if (_7(t))
    return H7[t];
  return t;
}, Ct = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
};
let Ao;
function U7() {
  Ao = void 0;
}
const Ft = {
  now: () => (Ao === void 0 && Ft.set(Ct.isProcessing || Pn.useManualTiming ? Ct.timestamp : performance.now()), Ao),
  set: (t) => {
    Ao = t, queueMicrotask(U7);
  }
}, La = (t) => Math.round(t * 1e5) / 1e5, q4 = (t) => (e) => typeof e == "string" && e.startsWith(t), $4 = /* @__PURE__ */ q4("--"), W7 = /* @__PURE__ */ q4("var(--"), W1 = (t) => W7(t) ? G7.test(t.split("/*")[0].trim()) : !1, G7 = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function fm(t) {
  return typeof t != "string" ? !1 : t.split("/*")[0].includes("var(--");
}
const ja = {
  test: (t) => typeof t == "number",
  parse: parseFloat,
  transform: (t) => t
}, Ws = {
  ...ja,
  transform: (t) => Ln(0, 1, t)
}, po = {
  ...ja,
  default: 1
}, G1 = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function Y7(t) {
  return t == null;
}
const K7 = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, Y1 = (t, e) => (n) => !!(typeof n == "string" && K7.test(n) && n.startsWith(t) || e && !Y7(n) && Object.prototype.hasOwnProperty.call(n, e)), H4 = (t, e, n) => (a) => {
  if (typeof a != "string")
    return a;
  const [o, l, c, d] = a.match(G1);
  return {
    [t]: parseFloat(o),
    [e]: parseFloat(l),
    [n]: parseFloat(c),
    alpha: d !== void 0 ? parseFloat(d) : 1
  };
}, X7 = (t) => Ln(0, 255, t), lc = {
  ...ja,
  transform: (t) => Math.round(X7(t))
}, Gi = {
  test: /* @__PURE__ */ Y1("rgb", "red"),
  parse: /* @__PURE__ */ H4("red", "green", "blue"),
  transform: ({ red: t, green: e, blue: n, alpha: a = 1 }) => "rgba(" + lc.transform(t) + ", " + lc.transform(e) + ", " + lc.transform(n) + ", " + La(Ws.transform(a)) + ")"
};
function Q7(t) {
  let e = "", n = "", a = "", o = "";
  return t.length > 5 ? (e = t.substring(1, 3), n = t.substring(3, 5), a = t.substring(5, 7), o = t.substring(7, 9)) : (e = t.substring(1, 2), n = t.substring(2, 3), a = t.substring(3, 4), o = t.substring(4, 5), e += e, n += n, a += a, o += o), {
    red: parseInt(e, 16),
    green: parseInt(n, 16),
    blue: parseInt(a, 16),
    alpha: o ? parseInt(o, 16) / 255 : 1
  };
}
const _c = {
  test: /* @__PURE__ */ Y1("#"),
  parse: Q7,
  transform: Gi.transform
}, a0 = /* @__NO_SIDE_EFFECTS__ */ (t) => ({
  test: (e) => typeof e == "string" && e.endsWith(t) && e.split(" ").length === 1,
  parse: parseFloat,
  transform: (e) => `${e}${t}`
}), Rn = /* @__PURE__ */ a0("deg"), un = /* @__PURE__ */ a0("%"), me = /* @__PURE__ */ a0("px"), Z7 = /* @__PURE__ */ a0("vh"), J7 = /* @__PURE__ */ a0("vw"), mm = {
  ...un,
  parse: (t) => un.parse(t) / 100,
  transform: (t) => un.transform(t * 100)
}, za = {
  test: /* @__PURE__ */ Y1("hsl", "hue"),
  parse: /* @__PURE__ */ H4("hue", "saturation", "lightness"),
  transform: ({ hue: t, saturation: e, lightness: n, alpha: a = 1 }) => "hsla(" + Math.round(t) + ", " + un.transform(La(e)) + ", " + un.transform(La(n)) + ", " + La(Ws.transform(a)) + ")"
}, Mt = {
  test: (t) => Gi.test(t) || _c.test(t) || za.test(t),
  parse: (t) => Gi.test(t) ? Gi.parse(t) : za.test(t) ? za.parse(t) : _c.parse(t),
  transform: (t) => typeof t == "string" ? t : t.hasOwnProperty("red") ? Gi.transform(t) : za.transform(t),
  getAnimatableNone: (t) => {
    const e = Mt.parse(t);
    return e.alpha = 0, Mt.transform(e);
  }
}, ev = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, _4 = /* @__PURE__ */ new RegExp(G1.source), U4 = /* @__PURE__ */ new RegExp(ev.source, "i");
function tv(t) {
  return isNaN(t) && typeof t == "string" && (_4.test(t) || U4.test(t));
}
const W4 = "number", G4 = "color", rv = "var", nv = "var(", pm = "${}", iv = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function av(t) {
  const e = t.toString();
  return _4.test(e) || U4.test(e);
}
function Gs(t) {
  const e = t.toString(), n = [], a = {
    color: [],
    number: [],
    var: []
  }, o = [];
  let l = 0;
  const d = e.replace(iv, (m) => (Mt.test(m) ? (a.color.push(l), o.push(G4), n.push(Mt.parse(m))) : m.startsWith(nv) ? (a.var.push(l), o.push(rv), n.push(m)) : (a.number.push(l), o.push(W4), n.push(parseFloat(m))), ++l, pm)).split(pm);
  return { values: n, split: d, indexes: a, types: o };
}
function sv(t) {
  return Gs(t).values;
}
function Y4({ split: t, types: e }) {
  const n = t.length;
  return (a) => {
    let o = "";
    for (let l = 0; l < n; l++)
      if (o += t[l], a[l] !== void 0) {
        const c = e[l];
        c === W4 ? o += La(a[l]) : c === G4 ? o += Mt.transform(a[l]) : o += a[l];
      }
    return o;
  };
}
function ov(t) {
  return Y4(Gs(t));
}
const lv = (t) => typeof t == "number" ? 0 : Mt.test(t) ? Mt.getAnimatableNone(t) : t, uv = (t, e) => typeof t == "number" ? e?.trim().endsWith("/") ? t : 0 : lv(t);
function cv(t) {
  const e = Gs(t);
  return Y4(e)(e.values.map((a, o) => uv(a, e.split[o])));
}
const wr = {
  test: tv,
  parse: sv,
  createTransformer: ov,
  getAnimatableNone: cv
};
function uc(t, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + (e - t) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t;
}
function dv({ hue: t, saturation: e, lightness: n, alpha: a }) {
  t /= 360, e /= 100, n /= 100;
  let o = 0, l = 0, c = 0;
  if (!e)
    o = l = c = n;
  else {
    const d = n < 0.5 ? n * (1 + e) : n + e - n * e, m = 2 * n - d;
    o = uc(m, d, t + 1 / 3), l = uc(m, d, t), c = uc(m, d, t - 1 / 3);
  }
  return {
    red: Math.round(o * 255),
    green: Math.round(l * 255),
    blue: Math.round(c * 255),
    alpha: a
  };
}
function $o(t, e) {
  return (n) => n > 0 ? e : t;
}
const Xe = (t, e, n) => t + (e - t) * n, cc = (t, e, n) => {
  const a = t * t, o = n * (e * e - a) + a;
  return o < 0 ? 0 : Math.sqrt(o);
}, hv = [_c, Gi, za], fv = (t) => hv.find((e) => e.test(t));
function vm(t) {
  const e = fv(t);
  if (!e)
    return !1;
  let n = e.parse(t);
  return e === za && (n = dv(n)), n;
}
const gm = (t, e) => {
  const n = vm(t), a = vm(e);
  if (!n || !a)
    return $o(t, e);
  const o = { ...n };
  return (l) => (o.red = cc(n.red, a.red, l), o.green = cc(n.green, a.green, l), o.blue = cc(n.blue, a.blue, l), o.alpha = Xe(n.alpha, a.alpha, l), Gi.transform(o));
}, Uc = /* @__PURE__ */ new Set(["none", "hidden"]);
function mv(t, e) {
  return Uc.has(t) ? (n) => n <= 0 ? t : e : (n) => n >= 1 ? e : t;
}
function pv(t, e) {
  return (n) => Xe(t, e, n);
}
function K1(t) {
  return typeof t == "number" ? pv : typeof t == "string" ? W1(t) ? $o : Mt.test(t) ? gm : yv : Array.isArray(t) ? K4 : typeof t == "object" ? Mt.test(t) ? gm : vv : $o;
}
function K4(t, e) {
  const n = [...t], a = n.length, o = t.map((l, c) => K1(l)(l, e[c]));
  return (l) => {
    for (let c = 0; c < a; c++)
      n[c] = o[c](l);
    return n;
  };
}
function vv(t, e) {
  const n = { ...t, ...e }, a = {};
  for (const o in n)
    t[o] !== void 0 && e[o] !== void 0 && (a[o] = K1(t[o])(t[o], e[o]));
  return (o) => {
    for (const l in a)
      n[l] = a[l](o);
    return n;
  };
}
function gv(t, e) {
  const n = [], a = { color: 0, var: 0, number: 0 };
  for (let o = 0; o < e.values.length; o++) {
    const l = e.types[o], c = t.indexes[l][a[l]], d = t.values[c] ?? 0;
    n[o] = d, a[l]++;
  }
  return n;
}
const yv = (t, e) => {
  const n = wr.createTransformer(e), a = Gs(t), o = Gs(e);
  return a.indexes.var.length === o.indexes.var.length && a.indexes.color.length === o.indexes.color.length && a.indexes.number.length >= o.indexes.number.length ? Uc.has(t) && !o.values.length || Uc.has(e) && !a.values.length ? mv(t, e) : n0(K4(gv(a, o), o.values), n) : $o(t, e);
}, ym = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function wv(t, e) {
  const n = ym.exec(t);
  if (!n)
    return;
  const a = ym.exec(e);
  if (!a || n[2] !== a[2])
    return;
  const o = n[2], l = parseFloat(n[1]), c = parseFloat(a[1]);
  return (d) => La(Xe(l, c, d)) + o;
}
function X1(t, e, n) {
  if (typeof t == "number" && typeof e == "number" && typeof n == "number")
    return Xe(t, e, n);
  if (typeof t == "string" && typeof e == "string") {
    const o = wv(t, e);
    if (o)
      return o;
  }
  return K1(t)(t, e);
}
const vo = [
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
function xv(t) {
  let e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), a = !1, o = !1;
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
      const E = w && a ? e : n;
      return y && l.add(v), E.add(v), v;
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
      if (c = v, a) {
        o = !0;
        return;
      }
      a = !0;
      const y = e;
      e = n, n = y, e.forEach(d), e.clear(), a = !1, o && (o = !1, m.process(v));
    }
  };
  return m;
}
const bv = 40;
function X4(t, e, n = {
  delta: 0,
  timestamp: 0,
  isProcessing: !1
}) {
  let a = !1, o = !0;
  const l = () => a = !0, c = vo.reduce((_, H) => (_[H] = xv(l), _), {}), { setup: d, read: m, resolveKeyframes: v, preUpdate: y, update: w, preRender: S, render: E, postRender: M } = c, z = () => {
    const _ = Pn.useManualTiming, H = _ ? n.timestamp : performance.now();
    a = !1, _ || (n.delta = o ? 1e3 / 60 : Math.max(Math.min(H - n.timestamp, bv), 1)), n.timestamp = H, n.isProcessing = !0, d.process(n), m.process(n), v.process(n), y.process(n), w.process(n), S.process(n), E.process(n), M.process(n), n.isProcessing = !1, a && e && (o = !1, t(z));
  }, A = () => {
    a = !0, o = !0, n.isProcessing || t(z);
  };
  return { schedule: vo.reduce((_, H) => {
    const Z = c[H];
    return _[H] = (ee, L = !1, O = !1) => (a || A(), Z.schedule(ee, L, O)), _;
  }, {}), cancel: (_) => {
    for (let H = 0; H < vo.length; H++)
      c[vo[H]].cancel(_);
  }, state: n, steps: c };
}
const { schedule: et, cancel: mi, steps: dc } = /* @__PURE__ */ X4(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Qr, !0, Ct), Sv = (t) => {
  const e = ({ timestamp: n }) => t(n);
  return {
    start: (n = !0) => et.update(e, n),
    stop: () => mi(e),
    /**
     * If we're processing this frame we can use the
     * framelocked timestamp to keep things in sync.
     */
    now: () => Ct.isProcessing ? Ct.timestamp : Ft.now()
  };
}, Q4 = (t, e, n = 10) => {
  let a = "";
  const o = Math.max(Math.round(e / n), 2);
  for (let l = 0; l < o; l++)
    a += Math.round(t(l / (o - 1)) * 1e4) / 1e4 + ", ";
  return `linear(${a.substring(0, a.length - 2)})`;
}, Q1 = 2e4;
function Z1(t, e = 50, n = Q1, a) {
  let o = 0, l = t.next(o);
  for (; !l.done && o < n; )
    o += e, l = t.next(o);
  return o >= n ? 1 / 0 : o;
}
function kv(t, e = 100, n) {
  const a = n({ ...t, keyframes: [0, e] }), o = Math.min(Z1(a), Q1);
  return {
    type: "keyframes",
    ease: (l) => a.next(o * l).value / e,
    duration: /* @__PURE__ */ Ir(o)
  };
}
const Ot = {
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
}, Z4 = (t) => t < 0 ? 1 / Math.max(1 + t, Ot.minDamping) : Math.max(1 - t, Ot.minDamping);
function J4(t, e) {
  if (!(t > 1))
    return 1;
  const n = Math.sqrt(t * t - 1), a = t - n, o = t + n, l = 2 * n * Math.exp(-e) * (1 + e);
  return e2((c) => o * Math.exp(-a * c) - a * Math.exp(-o * c) - l, (c) => Math.exp(-o * c) - Math.exp(-a * c), e) / e;
}
function Wc(t, e) {
  return t * Math.sqrt(1 - e * e);
}
const Ev = 12;
function e2(t, e, n) {
  let a = n;
  for (let o = 1; o < Ev; o++)
    a = a - t(a) / e(a);
  return a;
}
const hc = 1e-3;
function Cv({ duration: t = Ot.duration, bounce: e = Ot.bounce }) {
  let n, a;
  const o = Z4(e);
  t = Ln(Ot.minDuration, Ot.maxDuration, /* @__PURE__ */ Ir(t)), o < 1 ? (n = (v) => {
    const y = v * o, w = y * t, S = Wc(v, o), E = Math.exp(-w);
    return hc - y / S * E;
  }, a = (v) => {
    const w = v * o * t, S = o * o * v * v * t, E = Math.exp(-w), M = Wc(v * v, o);
    return (-n(v) + hc > 0 ? -1 : 1) * -S * E / M;
  }) : (n = (v) => {
    const y = Math.exp(-v * t), w = v * t + 1;
    return -hc + y * w;
  }, a = (v) => {
    const y = Math.exp(-v * t), w = -v * (t * t);
    return y * w;
  });
  const l = 5 / t, c = e2(n, a, l), d = c * J4(o, c * t), m = d * d;
  return {
    stiffness: m,
    damping: o * 2 * Math.sqrt(m),
    duration: /* @__PURE__ */ Or(t)
  };
}
const Gc = (t, e) => (e ? t >= 0 : t > 0) && t < 1 / 0;
function fc(t, e) {
  if (Gc(t, e))
    return t;
}
function Tv(t) {
  const e = fc(t.stiffness), n = fc(t.damping, !0), a = fc(t.mass), o = {
    ...t,
    stiffness: e ?? Ot.stiffness,
    damping: n ?? Ot.damping,
    mass: a ?? Ot.mass,
    isResolvedFromDuration: !1,
    // stiffness/damping/mass overrides duration/bounce
    isTimeDefined: (e ?? n ?? a) === void 0 && (t.duration !== void 0 || t.bounce !== void 0)
  };
  if (o.isTimeDefined) {
    if (t.visualDuration) {
      const l = Z4(t.bounce || 0), c = 2 * Math.PI / (t.visualDuration * 1.2) * J4(l, 2 * Math.PI / 1.2);
      o.stiffness = c * c, o.damping = 2 * l * Math.sqrt(o.stiffness);
    } else
      Object.assign(o, Cv(o)), o.isResolvedFromDuration = !0;
    (!Gc(o.stiffness) || !Gc(o.damping, !0)) && (o.stiffness = Ot.stiffness, o.damping = Ot.damping);
  }
  return o;
}
function Ho(t = Ot.visualDuration, e = Ot.bounce) {
  const n = typeof t != "object" ? {
    visualDuration: t,
    keyframes: [0, 1],
    bounce: e
  } : t, a = n.keyframes[0], o = n.keyframes[n.keyframes.length - 1], l = { done: !1, value: a }, { stiffness: c, damping: d, mass: m, duration: v, isResolvedFromDuration: y, isTimeDefined: w } = Tv({ ...n }), S = (L) => w ? 0 : -/* @__PURE__ */ Ir(L), E = d / (2 * Math.sqrt(c * m)), M = /* @__PURE__ */ Ir(Math.sqrt(c / m)), z = E * M, A = {
    target: o,
    delta: o - a,
    velocity: S(n.velocity || 0) || 0,
    restSpeed: 0,
    restDelta: 0
  }, j = () => {
    const L = Math.abs(A.delta) < 5;
    A.restSpeed = n.restSpeed || (L ? Ot.restSpeed.granular : Ot.restSpeed.default), A.restDelta = n.restDelta || (L ? Ot.restDelta.granular : Ot.restDelta.default);
  };
  j();
  let q, _, H;
  if (E < 1) {
    const L = Wc(M, E), O = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
    H = () => {
      O.A = (A.velocity + z * A.delta) / L, O.sinC = z * O.A + A.delta * L, O.cosC = z * A.delta - O.A * L;
    };
    const ae = (le) => {
      le !== O.t && (O.t = le, O.env = Math.exp(-z * le), O.sin = Math.sin(L * le), O.cos = Math.cos(L * le));
    };
    q = (le) => (ae(le), A.target - O.env * (O.A * O.sin + A.delta * O.cos)), _ = (le) => (ae(le), O.env * (O.sinC * O.sin + O.cosC * O.cos));
  } else if (E === 1) {
    q = (O) => A.target - Math.exp(-M * O) * (A.delta + (A.velocity + M * A.delta) * O);
    const L = { C: 0 };
    H = () => {
      L.C = A.velocity + M * A.delta;
    }, _ = (O) => Math.exp(-M * O) * (M * L.C * O - A.velocity);
  } else {
    const L = M * Math.sqrt(E * E - 1), O = z - L, ae = z + L, le = w ? 1 / 0 : 300 / L, ze = (De, je) => Math.exp(je > le ? -De * le - z * (je - le) : -De * je), Te = { S: 0, F: 0 };
    H = () => {
      const De = (A.velocity + z * A.delta) / L;
      Te.S = (A.delta + De) / 2, Te.F = (A.delta - De) / 2;
    }, q = (De) => A.target - Te.S * ze(O, De) - Te.F * ze(ae, De), _ = (De) => O * Te.S * ze(O, De) + ae * Te.F * ze(ae, De);
  }
  H();
  const Z = y && v || null, ee = {
    calculatedDuration: Z,
    /**
     * Aim the spring at a new target from its current position and
     * velocity, reusing the resolved physics and closures.
     */
    retarget: (L, O) => {
      A.target = L[L.length - 1], A.delta = A.target - L[0], A.velocity = S(O), n.restSpeed && n.restDelta || j(), ee.calculatedDuration = Z, l.done = !1, H();
    },
    velocity: (L) => /* @__PURE__ */ Or(_(L)),
    next: (L) => {
      const O = q(L);
      if (y)
        l.done = L >= v;
      else {
        const ae = /* @__PURE__ */ Or(_(L));
        l.done = Math.abs(ae) <= A.restSpeed && Math.abs(A.target - O) <= A.restDelta;
      }
      return l.value = l.done ? A.target : O, l;
    },
    toString: () => {
      const L = Math.min(Z1(ee), Q1), O = Q4((ae) => ee.next(L * ae).value, L, 30);
      return L + "ms " + O;
    },
    toTransition: () => {
    }
  };
  return ee;
}
Ho.applyToOptions = (t) => {
  const e = kv(t, 100, Ho);
  return t.ease = e.ease, t.duration = /* @__PURE__ */ Or(e.duration), t.type = "keyframes", t;
};
function Yc({ keyframes: t, velocity: e = 0, power: n = 0.8, timeConstant: a = 325, bounceDamping: o = 10, bounceStiffness: l = 500, modifyTarget: c, min: d, max: m, restDelta: v = 0.5, restSpeed: y }) {
  const w = t[0], S = {
    done: !1,
    value: w
  }, E = (L) => L < d || L > m, M = (L) => d === void 0 ? m : m === void 0 || Math.abs(d - L) < Math.abs(m - L) ? d : m;
  let z = n * e;
  const A = w + z, j = c === void 0 ? A : c(A);
  j !== A && (z = j - w);
  const q = (L) => -z * Math.exp(-L / a), _ = (L) => {
    const O = q(L);
    S.done = Math.abs(O) <= v, S.value = S.done ? j : j + O;
  };
  let H, Z;
  const ee = (L) => {
    E(S.value) && (H = L, Z = Ho({
      keyframes: [S.value, M(S.value)],
      /**
       * The friction curve is target + calcDelta(t), so its exact
       * derivative is -calcDelta(t) / timeConstant in units/ms,
       * converted here to the units/second expected by spring.
       */
      velocity: -q(L) / a * 1e3,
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
      return !Z && H === void 0 && (O = !0, _(L), ee(L)), H !== void 0 && L >= H ? Z.next(L - H) : (!O && _(L), S);
    }
  };
}
function Mv(t, e, n) {
  const a = [], o = n || Pn.mix || X1, l = t.length - 1;
  for (let c = 0; c < l; c++) {
    let d = o(t[c], t[c + 1]);
    if (e) {
      const m = Array.isArray(e) ? e[c] || Qr : e;
      d = n0(m, d);
    }
    a.push(d);
  }
  return a;
}
function Rv(t, e, { clamp: n = !0, ease: a, mixer: o } = {}) {
  const l = t.length;
  if (el(l === e.length), l === 1)
    return () => e[0];
  if (l === 2 && e[0] === e[1])
    return () => e[1];
  const c = t[0] === t[1];
  t[0] > t[l - 1] && (t = [...t].reverse(), e = [...e].reverse());
  const d = Mv(e, a, o), m = d.length, v = (y) => {
    if (c && y < t[0])
      return e[0];
    let w = 0;
    if (m > 1)
      for (; w < t.length - 2 && !(y < t[w + 1]); w++)
        ;
    const S = /* @__PURE__ */ Us(t[w], t[w + 1], y);
    return d[w](S);
  };
  return n ? (y) => v(Ln(t[0], t[l - 1], y)) : v;
}
function Av(t, e) {
  const n = t[t.length - 1];
  for (let a = 1; a <= e; a++) {
    const o = /* @__PURE__ */ Us(0, e, a);
    t.push(Xe(n, 1, o));
  }
}
function zv(t) {
  const e = [0];
  return Av(e, t.length - 1), e;
}
function Dv(t, e) {
  return t.map((n) => n * e);
}
function Pv(t, e) {
  return t.map(() => e || U1).splice(0, t.length - 1);
}
function js({ duration: t = 300, keyframes: e, times: n, ease: a = "easeInOut" }) {
  const o = /* @__PURE__ */ $7(a) ? a.map(hm) : hm(a) || U1, l = {
    done: !1,
    value: e[0]
  };
  if (e.length === 2 && !Array.isArray(o) && (!n || n.length !== 2 || n[0] === 0 && n[1] === 1)) {
    const [m, v] = e, y = m === v ? void 0 : (Pn.mix || X1)(m, v);
    return {
      calculatedDuration: t,
      next: (w) => (l.value = y ? y(o(t > 0 ? Ln(0, 1, w / t) : 1)) : v, l.done = w >= t, l)
    };
  }
  const c = Dv(
    // Only use the provided offsets if they're the correct length
    // TODO Maybe we should warn here if there's a length mismatch
    n && n.length === e.length ? n : zv(e),
    t
  ), d = Rv(c, e, {
    ease: Array.isArray(o) ? o : Pv(e, o)
  });
  return {
    calculatedDuration: t,
    next: (m) => (l.value = d(m), l.done = m >= t, l)
  };
}
const Nv = 5;
function Lv(t, e, n) {
  const a = Math.max(e - Nv, 0);
  return /* @__PURE__ */ D4(n - t(a), e - a);
}
function Iv(t, e, n = 0) {
  return e <= 0 ? n : t.velocity ? t.velocity(e) : Lv((a) => t.next(a).value, e, t.next(e).value);
}
const Bv = (t) => t !== null;
function tl(t, { repeat: e, repeatType: n = "loop" }, a, o = 1) {
  const l = t.filter(Bv), d = o < 0 || e && n !== "loop" && e % 2 === 1 ? 0 : l.length - 1;
  return !d || a === void 0 ? l[d] : a;
}
const Ov = {
  decay: Yc,
  inertia: Yc,
  tween: js,
  keyframes: js,
  spring: Ho
};
function t2(t) {
  typeof t.type == "string" && (t.type = Ov[t.type]);
}
function r2(t, e) {
  return {
    kind: t,
    animation: e,
    timestamp: Ft.now(),
    frameTimestamp: Ct.timestamp,
    frameIsProcessing: Ct.isProcessing
  };
}
function n2(t, e, n) {
  const a = globalThis.__MOTION_INSPECT__;
  if (a)
    try {
      a({
        ...r2("animation-start", t),
        options: n ? { ...e, ...n } : e
      });
    } catch {
    }
}
function Fv(t, e) {
  const n = globalThis.__MOTION_INSPECT__;
  if (n)
    try {
      n({
        ...r2("layout-animation-start", t),
        node: e
      });
    } catch {
    }
}
class J1 {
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
const Vv = (t) => t / 100;
class _o extends J1 {
  constructor(e) {
    super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
      done: !1,
      value: void 0
    }, this.stop = () => {
      const { motionValue: n } = this.options;
      n && n.updatedAt !== Ft.now() && this.tick(Ft.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
    }, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause(), n2(this, this.options);
  }
  initAnimation() {
    const { options: e } = this;
    t2(e);
    const { type: n = js, repeat: a = 0, repeatDelay: o = 0, repeatType: l, velocity: c = 0 } = e;
    let { keyframes: d } = e;
    const m = n || js;
    m !== js && typeof d[0] != "number" && (this.mixKeyframes = n0(Vv, X1(d[0], d[1])), d = [0, 100]);
    const v = m(d === e.keyframes ? e : { ...e, keyframes: d });
    l === "mirror" && (this.mirroredGenerator = m({
      ...e,
      keyframes: [...d].reverse(),
      velocity: -c
    })), v.calculatedDuration === null && (v.calculatedDuration = Z1(v));
    const { calculatedDuration: y } = v;
    this.calculatedDuration = y, this.resolvedDuration = y + o, this.totalDuration = this.resolvedDuration * (a + 1) - o, this.generator = v;
  }
  updateTime(e) {
    const n = Math.round(e - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n;
  }
  tick(e, n = !1) {
    const { generator: a, totalDuration: o, mixKeyframes: l, mirroredGenerator: c, resolvedDuration: d, calculatedDuration: m } = this;
    if (this.startTime === null)
      return a.next(0);
    const { delay: v = 0, keyframes: y, repeat: w, repeatType: S, repeatDelay: E, type: M, onUpdate: z, finalKeyframe: A } = this.options;
    this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - o / this.speed, this.startTime)), n ? this.currentTime = e : this.updateTime(e);
    const j = this.currentTime - v * (this.playbackSpeed >= 0 ? 1 : -1), q = this.playbackSpeed >= 0 ? j < 0 : j > o;
    this.currentTime = Math.max(j, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = o);
    let _ = this.currentTime, H = a;
    if (w) {
      const O = Math.min(this.currentTime, o) / d;
      let ae = Math.floor(O), le = O % 1;
      !le && O >= 1 && (le = 1), le === 1 && ae--, ae = Math.min(ae, w + 1), !!(ae % 2) && (S === "reverse" ? (le = 1 - le, E && (le -= E / d)) : S === "mirror" && (H = c)), _ = Ln(0, 1, le) * d;
    }
    let Z;
    q ? (this.delayState.value = y[0], Z = this.delayState) : Z = H.next(_), l && !q && (Z.value = l(Z.value));
    let { done: ee } = Z;
    !q && m !== null && (ee = this.playbackSpeed >= 0 ? this.currentTime >= o : this.currentTime <= 0);
    const L = this.holdTime === null && (this.state === "finished" || this.state === "running" && ee);
    return L && M !== Yc && (Z.value = tl(y, this.options, A, this.speed)), z && z(Z.value), L && this.finish(), Z;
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
    return /* @__PURE__ */ Ir(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: e = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Ir(e);
  }
  get time() {
    return /* @__PURE__ */ Ir(this.currentTime);
  }
  set time(e) {
    e = /* @__PURE__ */ Or(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = e, this.tick(e));
  }
  /**
   * Returns the generator's velocity at the current time in units/second.
   * Uses the analytical derivative when available (springs), avoiding
   * the MotionValue's frame-dependent velocity estimation.
   */
  getGeneratorVelocity() {
    return Iv(this.generator, this.currentTime, this.options.velocity);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(e) {
    const n = this.playbackSpeed !== e;
    n && this.driver && this.updateTime(Ft.now()), this.playbackSpeed = e, n && this.driver && (this.time = /* @__PURE__ */ Ir(this.currentTime));
  }
  play() {
    if (this.isStopped)
      return;
    const { driver: e = Sv, startTime: n } = this.options;
    this.driver || (this.driver = e((o) => this.tick(o))), this.options.onPlay?.();
    const a = this.driver.now();
    this.state === "finished" ? (this.updateFinished(), this.startTime = a) : this.holdTime !== null ? this.startTime = a - this.holdTime : this.startTime || (this.startTime = n ?? a), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
  }
  pause() {
    this.state = "paused", this.updateTime(Ft.now()), this.holdTime = this.currentTime;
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
const jv = /* @__PURE__ */ new Set(["brightness", "contrast", "saturate", "opacity"]);
function qv(t) {
  const [e, n] = t.slice(0, -1).split("(");
  if (e === "drop-shadow")
    return t;
  const [a] = n.match(G1) || [];
  if (!a)
    return t;
  const o = n.replace(a, "");
  let l = jv.has(e) ? 1 : 0;
  return a !== n && (l *= 100), e + "(" + l + o + ")";
}
const $v = /\b([a-z-]*)\(.*?\)/gu, Kc = {
  ...wr,
  getAnimatableNone: (t) => {
    const e = t.match($v);
    return e ? e.map(qv).join(" ") : t;
  }
}, Xc = {
  ...wr,
  getAnimatableNone: (t) => {
    const e = wr.parse(t);
    return wr.createTransformer(t)(e.map((a) => typeof a == "number" ? 0 : typeof a == "object" ? { ...a, alpha: 1 } : a));
  }
}, wm = {
  ...ja,
  transform: Math.round
}, Hv = {
  rotate: Rn,
  /**
   * Internal channel for `transition.path` orientToPath. Composed onto
   * `rotate` at the transform-build sites so the user's `rotate` is
   * never read or overwritten. Not part of `transformPropOrder`.
   */
  pathRotation: Rn,
  rotateX: Rn,
  rotateY: Rn,
  rotateZ: Rn,
  scale: po,
  scaleX: po,
  scaleY: po,
  scaleZ: po,
  skew: Rn,
  skewX: Rn,
  skewY: Rn,
  distance: me,
  translateX: me,
  translateY: me,
  translateZ: me,
  x: me,
  y: me,
  z: me,
  perspective: me,
  transformPerspective: me,
  opacity: Ws,
  originX: mm,
  originY: mm,
  originZ: me
}, Uo = {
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
  ...Hv,
  zIndex: wm,
  // SVG
  fillOpacity: Ws,
  strokeOpacity: Ws,
  numOctaves: wm
}, _v = {
  ...Uo,
  // Color props
  color: Mt,
  backgroundColor: Mt,
  outlineColor: Mt,
  fill: Mt,
  stroke: Mt,
  // Border props
  borderColor: Mt,
  borderTopColor: Mt,
  borderRightColor: Mt,
  borderBottomColor: Mt,
  borderLeftColor: Mt,
  filter: Kc,
  WebkitFilter: Kc,
  mask: Xc,
  WebkitMask: Xc
}, i2 = (t) => _v[t], Uv = /* @__PURE__ */ new Set([Kc, Xc]);
function ed(t, e) {
  let n = i2(t);
  return Uv.has(n) || (n = wr), n.getAnimatableNone ? n.getAnimatableNone(e) : void 0;
}
function Wv(t) {
  for (let e = 1; e < t.length; e++)
    t[e] ?? (t[e] = t[e - 1]);
}
const Yi = (t) => t * 180 / Math.PI, Qc = (t) => {
  const e = Yi(Math.atan2(t[1], t[0]));
  return Zc(e);
}, Gv = {
  x: 4,
  y: 5,
  translateX: 4,
  translateY: 5,
  scaleX: 0,
  scaleY: 3,
  scale: (t) => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
  rotate: Qc,
  rotateZ: Qc,
  skewX: (t) => Yi(Math.atan(t[1])),
  skewY: (t) => Yi(Math.atan(t[2])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[2])) / 2
}, Zc = (t) => (t = t % 360, t < 0 && (t += 360), t), xm = Qc, bm = (t) => Math.sqrt(t[0] * t[0] + t[1] * t[1]), Sm = (t) => Math.sqrt(t[4] * t[4] + t[5] * t[5]), Yv = {
  x: 12,
  y: 13,
  z: 14,
  translateX: 12,
  translateY: 13,
  translateZ: 14,
  scaleX: bm,
  scaleY: Sm,
  scale: (t) => (bm(t) + Sm(t)) / 2,
  rotateX: (t) => Zc(Yi(Math.atan2(t[6], t[5]))),
  rotateY: (t) => Zc(Yi(Math.atan2(-t[2], t[0]))),
  rotateZ: xm,
  rotate: xm,
  skewX: (t) => Yi(Math.atan(t[4])),
  skewY: (t) => Yi(Math.atan(t[1])),
  skew: (t) => (Math.abs(t[1]) + Math.abs(t[4])) / 2
};
function Ys(t) {
  return t.includes("scale") ? 1 : 0;
}
function Jc(t, e) {
  if (!t || t === "none")
    return Ys(e);
  const n = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let a, o;
  if (n)
    a = Yv, o = n;
  else {
    const d = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    a = Gv, o = d;
  }
  if (!o)
    return Ys(e);
  const l = a[e], c = o[1].split(",").map(Xv);
  return typeof l == "function" ? l(c) : c[l];
}
const Kv = (t, e) => {
  const { transform: n = "none" } = getComputedStyle(t);
  return Jc(n, e);
};
function Xv(t) {
  return parseFloat(t.trim());
}
const qa = [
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
], fi = /* @__PURE__ */ new Set([...qa, "pathRotation"]), km = (t) => t === ja || t === me, Qv = /* @__PURE__ */ new Set(["x", "y", "z"]), Zv = qa.filter((t) => !Qv.has(t));
function Jv(t) {
  const e = [];
  return Zv.forEach((n) => {
    const a = t.getValue(n);
    if (a !== void 0) {
      const o = a.get(), l = n.startsWith("scale") ? 1 : 0;
      if (o === l)
        return;
      e.push([n, o]), a.set(l);
    }
  }), e;
}
const e8 = /* @__PURE__ */ new Set(["bottom", "right"]);
function Em(t, e, n, a, o, l) {
  const c = parseFloat(t);
  if (!isNaN(c))
    return c;
  const { min: d, max: m } = e()[n], v = m - d;
  return l === "border-box" ? v : v - parseFloat(a) - parseFloat(o);
}
const Ki = {
  // Dimensions
  width: ({ width: t, paddingLeft: e = "0", paddingRight: n = "0", boxSizing: a }, o) => Em(t, o, "x", e, n, a),
  height: ({ height: t, paddingTop: e = "0", paddingBottom: n = "0", boxSizing: a }, o) => Em(t, o, "y", e, n, a),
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
  x: ({ transform: t }) => Jc(t, "x"),
  y: ({ transform: t }) => Jc(t, "y")
};
Ki.translateX = Ki.x;
Ki.translateY = Ki.y;
const Xi = /* @__PURE__ */ new Set();
let e1 = !1, t1 = !1, r1 = !1;
function a2() {
  if (t1) {
    const t = [], e = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
    Xi.forEach((o) => {
      o.needsMeasurement && (t.push(o), e.add(o.element), e8.has(o.name) && n.add(o.element));
    });
    const a = /* @__PURE__ */ new Map();
    n.forEach((o) => {
      const l = Jv(o);
      l.length && (a.set(o, l), o.render());
    }), t.forEach((o) => o.measureInitialState()), e.forEach((o) => {
      o.render();
      const l = a.get(o);
      l && l.forEach(([c, d]) => {
        o.getValue(c)?.set(d);
      });
    }), t.forEach((o) => o.measureEndState()), t.forEach((o) => {
      o.suspendedScrollY !== void 0 && window.scrollTo(0, o.suspendedScrollY);
    });
  }
  t1 = !1, e1 = !1, Xi.forEach((t) => t.complete(r1)), Xi.clear();
}
function s2() {
  Xi.forEach((t) => {
    t.readKeyframes(), t.needsMeasurement && (t1 = !0);
  });
}
function t8() {
  r1 = !0, s2(), a2(), r1 = !1;
}
function r8(t, e, n) {
  if (typeof t == "string") {
    if (q1(t) || $1(t))
      return parseFloat(t);
    if (!wr.test(t) && wr.test(n))
      return ed(e, n);
  }
  return t ?? void 0;
}
class td {
  constructor(e, n, a, o, l, c = !1) {
    this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = n, this.name = a, this.motionValue = o, this.element = l, this.isAsync = c;
  }
  scheduleResolve() {
    this.state = "scheduled", this.isAsync ? (Xi.add(this), e1 || (e1 = !0, et.read(s2), et.resolveKeyframes(a2))) : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, name: n, element: a, motionValue: o } = this;
    if (e[0] === null) {
      const l = o?.get(), c = e[e.length - 1];
      if (l !== void 0)
        e[0] = l;
      else if (a && n) {
        const d = r8(a.readValue(n, c), n, c);
        d !== void 0 && (e[0] = d);
      }
      e[0] === void 0 && (e[0] = c), o && l === void 0 && o.set(e[0]);
    }
    Wv(e);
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
const n8 = (t) => t.startsWith("--");
function o2(t, e, n) {
  n8(e) ? t.style.setProperty(e, n) : t.style[e] = n;
}
const i8 = {};
function l2(t, e) {
  const n = /* @__PURE__ */ z4(t);
  return () => i8[e] ?? n();
}
const a8 = /* @__PURE__ */ l2(() => window.ScrollTimeline !== void 0, "scrollTimeline"), u2 = /* @__PURE__ */ l2(() => {
  try {
    document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
  } catch {
    return !1;
  }
  return !0;
}, "linearEasing"), Fs = ([t, e, n, a]) => `cubic-bezier(${t}, ${e}, ${n}, ${a})`, Cm = {
  linear: "linear",
  ease: "ease",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
  circIn: /* @__PURE__ */ Fs([0, 0.65, 0.55, 1]),
  circOut: /* @__PURE__ */ Fs([0.55, 0, 1, 0.45]),
  backIn: /* @__PURE__ */ Fs([0.31, 0.01, 0.66, -0.59]),
  backOut: /* @__PURE__ */ Fs([0.33, 1.53, 0.69, 0.99])
};
function c2(t, e) {
  if (t)
    return typeof t == "function" ? u2() ? Q4(t, e) : "ease-out" : /* @__PURE__ */ j4(t) ? Fs(t) : Array.isArray(t) ? t.map((n) => c2(n, e) || Cm.easeOut) : Cm[t];
}
function s8(t, e, n, { delay: a = 0, duration: o = 300, repeat: l = 0, repeatType: c = "loop", ease: d = "easeOut", times: m } = {}, v = void 0) {
  const y = {
    [e]: n
  };
  m && (y.offset = m);
  const w = c2(d, o);
  Array.isArray(w) && (y.easing = w);
  const S = {
    delay: a,
    duration: o,
    easing: Array.isArray(w) ? "linear" : w,
    fill: "both",
    iterations: l + 1,
    direction: c === "reverse" ? "alternate" : "normal"
  };
  return v && (S.pseudoElement = v), t.animate(y, S);
}
function d2(t) {
  return typeof t == "function" && "applyToOptions" in t;
}
function o8({ type: t, ...e }) {
  return d2(t) && u2() ? t.applyToOptions(e) : (e.duration ?? (e.duration = 300), e.ease ?? (e.ease = "easeOut"), e);
}
class h2 extends J1 {
  constructor(e) {
    if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e)
      return;
    const { element: n, name: a, keyframes: o, pseudoElement: l, allowFlatten: c = !1, finalKeyframe: d, onComplete: m } = e;
    this.isPseudoElement = !!l, this.allowFlatten = c, this.options = e, el(typeof e.type != "string");
    const v = o8(e);
    this.animation = s8(n, a, o, v, l), v.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
      if (this.finishedTime = this.time, !l) {
        const y = tl(o, this.options, d, this.speed);
        this.updateMotionValue && this.updateMotionValue(y), o2(n, a, y), this.animation.cancel();
      }
      m?.(), this.notifyFinished();
    }, n2(this, e, v);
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
    return /* @__PURE__ */ Ir(Number(e));
  }
  get iterationDuration() {
    const { delay: e = 0 } = this.options || {};
    return this.duration + /* @__PURE__ */ Ir(e);
  }
  get time() {
    return /* @__PURE__ */ Ir(Number(this.animation.currentTime) || 0);
  }
  set time(e) {
    const n = this.finishedTime !== null;
    this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ Or(e), n && this.animation.pause();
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
    observe: a,
    // Deprecated rangeStart/rangeEnd from framer-motion 13.0–13.4. Removed in v14.
    ...o
  }) {
    return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, e && a8() ? (this.animation.timeline = e, Object.assign(this.animation, o), n?.(this.animation), Qr) : a(this);
  }
}
const f2 = {
  anticipate: O4,
  backInOut: B4,
  circInOut: V4
};
function l8(t) {
  return t in f2;
}
function u8(t) {
  typeof t.ease == "string" && l8(t.ease) && (t.ease = f2[t.ease]);
}
const mc = 10;
class c8 extends h2 {
  constructor(e) {
    u8(e), t2(e), super(e), e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime), this.options = e;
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
    const { motionValue: n, onUpdate: a, onComplete: o, element: l, ...c } = this.options;
    if (!n)
      return;
    if (e !== void 0) {
      n.set(e);
      return;
    }
    const d = new _o({
      ...c,
      autoplay: !1
    }), m = Math.max(mc, Ft.now() - this.startTime), v = Ln(0, mc, m - mc), y = d.sample(m).value, { name: w } = this.options;
    l && w && o2(l, w, y), n.setWithVelocity(d.sample(Math.max(0, m - v)).value, y, v), d.stop();
  }
}
const Tm = (t, e) => e === "zIndex" ? !1 : !!(typeof t == "number" || Array.isArray(t) || typeof t == "string" && // It's animatable if we have a string
(wr.test(t) || t === "0") && // And it contains numbers and/or colors
!t.startsWith("url("));
function d8(t) {
  const e = t[0];
  if (t.length === 1)
    return !0;
  for (let n = 0; n < t.length; n++)
    if (t[n] !== e)
      return !0;
}
function h8(t, e, n, a) {
  const o = t[0];
  if (o === null)
    return !1;
  if (e === "display" || e === "visibility")
    return !0;
  const l = t[t.length - 1], c = Tm(o, e), d = Tm(l, e);
  return !c || !d ? !1 : d8(t) || (n === "spring" || d2(n)) && a;
}
function n1(t) {
  t.duration = 0, t.type = "keyframes";
}
const i1 = /* @__PURE__ */ new Set([
  "opacity",
  "clipPath",
  "filter",
  "transform",
  "backgroundColor"
]), f8 = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function m8(t) {
  for (let e = 0; e < t.length; e++)
    if (typeof t[e] == "string" && f8.test(t[e]))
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
]), p8 = /* @__PURE__ */ z4(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function v8(t) {
  const { motionValue: e, name: n, repeatDelay: a, repeatType: o, damping: l, type: c, keyframes: d } = t;
  if (!n || !(i1.has(n) || Mm.has(n)))
    return !1;
  const m = e?.owner?.current;
  if (!(m instanceof HTMLElement) && !(m instanceof SVGElement))
    return !1;
  const { onUpdate: v, transformTemplate: y } = e.owner.getProps();
  return p8() && /**
   * Force WAAPI for color properties with browser-only color formats
   * (oklch, oklab, lab, lch, etc.) that the JS animation path can't parse.
   */
  (i1.has(n) || Mm.has(n) && m8(d)) && (n !== "transform" || !y) && /**
   * If we're outputting values to onUpdate then we can't use WAAPI as there's
   * no way to read the value from WAAPI every frame.
   */
  !v && !a && o !== "mirror" && l !== 0 && c !== "inertia";
}
const g8 = 40;
class y8 extends J1 {
  constructor(e) {
    super(), this.stop = () => {
      this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
    }, this.createdAt = Ft.now();
    const { keyframes: n, name: a, motionValue: o, element: l } = e, c = e;
    c.autoplay ?? (c.autoplay = !0), c.delay ?? (c.delay = 0), c.type ?? (c.type = "keyframes"), c.repeat ?? (c.repeat = 0), c.repeatDelay ?? (c.repeatDelay = 0), c.repeatType ?? (c.repeatType = "loop");
    const d = l?.KeyframeResolver || td;
    this.keyframeResolver = new d(n, (m, v, y) => this.onKeyframesResolved(m, v, c, !y), a, o, l), this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(e, n, a, o) {
    this.keyframeResolver = void 0;
    const { name: l, type: c, velocity: d, delay: m, isHandoff: v, onUpdate: y } = a;
    this.resolvedAt = Ft.now();
    let w = !0;
    h8(e, l, c, d) || (w = !1, (Pn.instantAnimations || !m) && y?.(tl(e, a, n)), e[0] = e[e.length - 1], n1(a), a.repeat = 0);
    const S = o ? this.resolvedAt ? this.resolvedAt - this.createdAt > g8 ? this.resolvedAt : this.createdAt : this.createdAt : void 0, { onComplete: E } = a;
    a.startTime ?? (a.startTime = S), a.finalKeyframe = n, a.keyframes = e, a.onComplete = () => {
      E?.(), this.notifyFinished();
    };
    const M = w && !v && v8(a);
    let z;
    if (M) {
      a.element = a.motionValue?.owner?.current;
      try {
        z = new c8(a);
      } catch {
        z = new _o(a);
      }
    } else
      z = new _o(a);
    this.pendingTimeline && (this.stopTimeline = z.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = z;
  }
  get finished() {
    return this._animation ? this._animation.finished : super.finished;
  }
  then(e, n) {
    return this.finished.finally(e).then(() => {
    });
  }
  get animation() {
    return this._animation || (this.keyframeResolver?.resume(), t8()), this._animation;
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
function m2(t, e, n, a = 0, o = 1) {
  const l = Array.from(t).sort((v, y) => v.sortNodePosition(y)).indexOf(e), c = t.size, d = (c - 1) * a;
  return typeof n == "function" ? n(l, c) : o === 1 ? l * a : d - l * a;
}
const Rm = 30, w8 = (t) => !isNaN(parseFloat(t));
class x8 {
  /**
   * @param init - The initiating value
   * @param config - Optional configuration options
   *
   * -  `transformer`: A function to transform incoming values with.
   */
  constructor(e, n = {}) {
    this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (a) => {
      const o = Ft.now();
      if (this.updatedAt !== o && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(a), this.current !== this.prev && (this.notifyChange(), this.dependents))
        for (const l of this.dependents)
          l.dirty();
    }, this.hasAnimated = !1, this.setCurrent(e), this.owner = n.owner;
  }
  setCurrent(e) {
    this.current = e, this.updatedAt = Ft.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = w8(this.current));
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
    var a;
    return e === "change" ? this.onChangeSubscribe(n) : ((a = this.events)[e] || (a[e] = new qo())).add(n);
  }
  onChangeSubscribe(e) {
    const { events: n } = this;
    return !n.change && !this.changeSubscriber ? this.changeSubscriber = e : (n.change || (n.change = new qo(), n.change.add(this.changeSubscriber), this.changeSubscriber = void 0), n.change.add(e)), () => {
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
  setWithVelocity(e, n, a) {
    this.set(n), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - a;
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
    const e = Ft.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > Rm)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, Rm);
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
      let a = !1, o;
      o = e(() => {
        a = !0, this.events.animationComplete?.notify(), this.animation === o && this.clearAnimation(), n();
      }), a || (this.animation = o), this.events.animationStart?.notify();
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
function Ba(t, e) {
  return new x8(t, e);
}
function p2(t, e) {
  if (t?.inherit && e) {
    const { inherit: n, ...a } = t;
    return { ...e, ...a };
  }
  return t;
}
function rd(t, e) {
  const n = t?.[e] ?? t?.default ?? t;
  return n !== t ? p2(n, t) : n;
}
const b8 = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  restSpeed: 10
}, S8 = (t) => ({
  type: "spring",
  stiffness: 550,
  damping: t === 0 ? 2 * Math.sqrt(550) : 30,
  restSpeed: 10
}), k8 = {
  type: "keyframes",
  duration: 0.8
}, E8 = {
  type: "keyframes",
  ease: [0.25, 0.1, 0.35, 1],
  duration: 0.3
}, C8 = (t, { keyframes: e }) => e.length > 2 ? k8 : fi.has(t) ? t.startsWith("scale") ? S8(e[1]) : b8 : E8, T8 = /* @__PURE__ */ new Set([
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
function M8(t) {
  for (const e in t)
    if (!T8.has(e))
      return !0;
  return !1;
}
const nd = (t, e, n, a = {}, o, l) => (c) => {
  const d = rd(a, t) || {}, m = d.delay || a.delay || 0;
  let { elapsed: v = 0 } = a;
  v = v - /* @__PURE__ */ Or(m);
  const y = {
    keyframes: Array.isArray(n) ? n : [null, n],
    ease: "easeOut",
    velocity: e.getVelocity(),
    ...d,
    delay: -v,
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
  M8(d) || Object.assign(y, C8(t, y)), y.duration && (y.duration = /* @__PURE__ */ Or(y.duration)), y.repeatDelay && (y.repeatDelay = /* @__PURE__ */ Or(y.repeatDelay)), y.from !== void 0 && (y.keyframes[0] = y.from);
  let w = !1;
  if ((y.type === !1 || y.duration === 0 && !y.repeatDelay) && (n1(y), y.delay === 0 && (w = !0)), (Pn.instantAnimations || Pn.skipAnimations || o?.shouldSkipAnimations || d.skipAnimations) && (w = !0, n1(y), y.delay = 0), y.allowFlatten = !d.type && !d.ease, w && !l && e.get() !== void 0) {
    const S = tl(y.keyframes, d);
    if (S !== void 0) {
      et.update(() => {
        y.onUpdate(S), y.onComplete();
      });
      return;
    }
  }
  return d.isSync ? new _o(y) : new y8(y);
}, R8 = (
  // eslint-disable-next-line redos-detector/no-unsafe-regex -- false positive, as it can match a lot of words
  /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u
);
function A8(t) {
  const e = R8.exec(t);
  if (!e)
    return [,];
  const [, n, a, o] = e;
  return [`--${n ?? a}`, o];
}
function v2(t, e, n = 1) {
  const [a, o] = A8(t);
  if (!a)
    return;
  const l = window.getComputedStyle(e).getPropertyValue(a);
  if (l) {
    const c = l.trim();
    return q1(c) ? parseFloat(c) : c;
  }
  return W1(o) ? v2(o, e, n + 1) : o;
}
function z8(t) {
  const e = [{}, {}];
  return t?.values.forEach((n, a) => {
    e[0][a] = n.get(), e[1][a] = n.getVelocity();
  }), e;
}
function g2(t, e, n, a) {
  const o = (l) => typeof l == "function" ? l(n !== void 0 ? n : t.custom, ...z8(a)) : l;
  return e = o(e), typeof e == "string" && (e = t.variants && t.variants[e]), o(e);
}
function Qi(t, e, n) {
  return g2(t.getProps(), e, n, t);
}
const y2 = (t, e) => e === "exit" ? t.presenceContext?.custom : void 0, w2 = /* @__PURE__ */ new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  ...qa
]), D8 = (t) => Array.isArray(t);
function P8(t, e, n) {
  t.hasValue(e) ? t.getValue(e).set(n) : t.addValue(e, Ba(n));
}
function N8(t) {
  return D8(t) ? t[t.length - 1] || 0 : t;
}
function L8(t, e) {
  const n = Qi(t, e);
  let { transitionEnd: a = {}, transition: o = {}, ...l } = n || {};
  l = { ...l, ...a };
  for (const c in l) {
    const d = N8(l[c]);
    P8(t, c, d);
  }
}
const Vt = (t) => !!(t && t.getVelocity);
function I8(t) {
  return !!(Vt(t) && t.add);
}
function a1(t, e) {
  const n = t.getValue("willChange");
  if (I8(n))
    return n.add(e);
  if (!n && Pn.WillChange) {
    const a = new Pn.WillChange("auto");
    t.addValue("willChange", a), a.add(e);
  }
}
function id(t) {
  return t.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
const B8 = "framerAppearId", x2 = "data-" + id(B8);
function b2(t) {
  return t.props[x2];
}
const O8 = typeof window < "u";
function F8({ protectedKeys: t, needsAnimating: e }, n) {
  const a = n in t && !e[n];
  return e[n] = !1, a;
}
function S2(t, e, { delay: n = 0, transitionOverride: a, type: o } = {}) {
  let { transition: l, transitionEnd: c, ...d } = e;
  const m = t.getDefaultTransition();
  l = l ? p2(l, m) : m;
  const v = l?.reduceMotion, y = l?.skipAnimations;
  a && (l = a);
  const w = [], S = o && t.animationState?.getState()[o], E = l?.path;
  E && E.animateVisualElement(t, d, l, n, w);
  for (const M in d) {
    const z = t.getValue(M, t.latestValues[M] ?? null), A = d[M];
    if (A === void 0 || S && F8(S, M))
      continue;
    const j = {
      delay: n,
      ...rd(l || {}, M)
    };
    y && (j.skipAnimations = !0);
    const q = z.get();
    if (q !== void 0 && !z.isAnimating() && !Array.isArray(A) && A === q && !j.velocity) {
      et.update(() => z.set(A));
      continue;
    }
    let _ = !1;
    if (O8 && window.MotionHandoffAnimation) {
      const ee = b2(t);
      if (ee) {
        const L = window.MotionHandoffAnimation(ee, M, et);
        L !== null && (j.startTime = L, _ = !0);
      }
    }
    a1(t, M);
    const H = v ?? t.shouldReduceMotion;
    z.start(nd(M, z, A, H && w2.has(M) ? { type: !1 } : j, t, _));
    const Z = z.animation;
    Z && w.push(Z);
  }
  if (c) {
    const M = () => et.update(() => {
      c && L8(t, c);
    });
    w.length ? Promise.all(w).then(M) : M();
  }
  return w;
}
function s1(t, e, n = {}) {
  const a = Qi(t, e, y2(t, n.type)), o = n.transitionOverride || (a?.transition ?? (t.getDefaultTransition() || {})), l = () => Promise.all(a ? S2(t, a, n) : []), c = (m = 0) => {
    const { variantChildren: v } = t, { delayChildren: y = 0, staggerChildren: w, staggerDirection: S } = o, E = [];
    return v?.forEach((M) => {
      M.notify("AnimationStart", e), E.push(s1(M, e, {
        ...n,
        delay: m + (typeof y == "function" ? 0 : y) + m2(v, M, y, w, S)
      }).then(() => M.notify("AnimationComplete", e)));
    }), Promise.all(E);
  }, { when: d } = o;
  return d ? d === "beforeChildren" ? l().then(() => c()) : c().then(l) : Promise.all([l(), c(n.delay)]);
}
function V8(t, e, n = {}) {
  return t.notify("AnimationStart", e), (Array.isArray(e) ? Promise.all(e.map((o) => s1(t, o, n))) : typeof e == "string" ? s1(t, e, n) : Promise.all(S2(t, Qi(t, e, n.custom), n))).then(() => {
    t.notify("AnimationComplete", e);
  });
}
const j8 = {
  test: (t) => t === "auto",
  parse: (t) => t
}, q8 = (t) => (e) => e.test(t), $8 = [ja, me, un, Rn, J7, Z7, j8], Am = (t) => $8.find(q8(t));
function H8(t) {
  return typeof t == "number" ? t === 0 : t !== null ? t === "none" || t === "0" || $1(t) : !0;
}
const _8 = /* @__PURE__ */ new Set(["auto", "none", "0"]);
function U8(t, e, n) {
  let a = 0, o;
  for (; a < t.length && !o; ) {
    const l = t[a];
    typeof l == "string" && !_8.has(l) && av(l) && (o = t[a]), a++;
  }
  if (o && n)
    for (const l of e)
      t[l] !== o && (t[l] = ed(n, o));
}
class W8 extends td {
  constructor(e, n, a, o, l) {
    super(e, n, a, o, l, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: e, element: n, name: a } = this;
    if (!n || !n.current)
      return;
    super.readKeyframes();
    for (let y = 0; y < e.length; y++) {
      let w = e[y];
      if (typeof w == "string" && (w = w.trim(), W1(w))) {
        const S = v2(w, n.current);
        S !== void 0 && (e[y] = S), y === e.length - 1 && (this.finalKeyframe = w);
      }
    }
    if (this.resolveNoneKeyframes(), !w2.has(a) || e.length !== 2)
      return;
    const [o, l] = e;
    if (typeof o == "number" && typeof l == "number")
      return;
    const c = Am(o), d = Am(l), m = fm(o), v = fm(l);
    if (m !== v && Ki[a]) {
      this.needsMeasurement = !0;
      return;
    }
    if (c !== d)
      if (km(c) && km(d))
        for (let y = 0; y < e.length; y++) {
          const w = e[y];
          typeof w == "string" && (e[y] = parseFloat(w));
        }
      else Ki[a] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: e, name: n } = this, a = [];
    for (let o = 0; o < e.length; o++)
      (e[o] === null || H8(e[o])) && a.push(o);
    a.length && U8(e, a, n);
  }
  measure() {
    const { element: e, name: n } = this;
    return Ki[n](window.getComputedStyle(e.current), () => e.measureViewportBox());
  }
  measureInitialState() {
    const { element: e, unresolvedKeyframes: n, name: a } = this;
    if (!e || !e.current)
      return;
    a === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), n[0] = this.measuredOrigin;
    const o = n[n.length - 1];
    o !== void 0 && this.motionValue?.jump(o, !1);
  }
  measureEndState() {
    const { element: e, unresolvedKeyframes: n } = this;
    if (!e || !e.current)
      return;
    this.motionValue?.jump(this.measuredOrigin, !1);
    const a = n.length - 1, o = n[a];
    n[a] = this.measure(), o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o), this.removedTransforms?.length && this.removedTransforms.forEach(([l, c]) => {
      e.getValue(l).set(c);
    }), this.resolveNoneKeyframes();
  }
}
const ad = [
  "borderTopLeftRadius",
  "borderTopRightRadius",
  "borderBottomRightRadius",
  "borderBottomLeftRadius"
];
function zo(t) {
  return A4(t) && "offsetHeight" in t && !("ownerSVGElement" in t);
}
function sd(t) {
  return A4(t) && "ownerSVGElement" in t;
}
const o1 = (t, e) => e && typeof t == "number" ? e.transform(t) : t;
function k2(t, e, n) {
  if (t == null)
    return [];
  if (t instanceof EventTarget)
    return [t];
  if (typeof t == "string") {
    let a = document;
    const o = n?.[t] ?? a.querySelectorAll(t);
    return o ? Array.from(o) : [];
  }
  return Array.from(t).filter((a) => a != null);
}
const G8 = {
  x: "translateX",
  y: "translateY",
  z: "translateZ",
  transformPerspective: "perspective"
}, Y8 = qa.length;
function K8(t, e, n) {
  let a = "", o = !0;
  for (let c = 0; c < Y8; c++) {
    const d = qa[c], m = t[d];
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
      const y = o1(m, Uo[d]);
      if (!v) {
        o = !1;
        const w = G8[d] || d;
        a += `${w}(${y}) `;
      }
      n && (e[d] = y);
    }
  }
  const l = t.pathRotation;
  return l && (o = !1, a += `rotate(${o1(l, Uo.pathRotation)}) `), a = a.trim(), n ? a = n(e, o ? "" : a) : o && (a = "none"), a;
}
function od(t, e, n) {
  const { style: a, vars: o, transformOrigin: l } = t;
  let c = !1, d = !1;
  for (const m in e) {
    const v = e[m];
    if (fi.has(m)) {
      c = !0;
      continue;
    } else if ($4(m)) {
      o[m] = v;
      continue;
    } else {
      const y = o1(v, Uo[m]);
      m.startsWith("origin") ? (d = !0, l[m] = y) : a[m] = y;
    }
  }
  if (e.transform || (c || n ? a.transform = K8(e, t.transform, n) : a.transform && (a.transform = "none")), d) {
    const { originX: m = "50%", originY: v = "50%", originZ: y = 0 } = l;
    a.transformOrigin = `${m} ${v} ${y}`;
  }
}
const X8 = {
  offset: "stroke-dashoffset",
  array: "stroke-dasharray"
}, Q8 = {
  offset: "strokeDashoffset",
  array: "strokeDasharray"
};
function Z8(t, e, n = 1, a = 0, o = !0) {
  t.pathLength = 1;
  const l = o ? X8 : Q8;
  t[l.offset] = `${-a}`, t[l.array] = `${e} ${n}`;
}
const E2 = [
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
  attrScale: a,
  pathLength: o,
  pathSpacing: l = 1,
  pathOffset: c = 0,
  // This is object creation, which we try to avoid per-frame.
  ...d
}, m, v, y) {
  if (od(t, d, v), m) {
    t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
    return;
  }
  t.attrs = t.style, t.style = {};
  const { attrs: w, style: S } = t;
  for (const E of E2)
    w[E] !== void 0 && (S[E] = w[E], delete w[E]);
  (S.transform || w.transformOrigin) && (S.transformOrigin = w.transformOrigin ?? "50% 50%", delete w.transformOrigin), S.transform && (S.transformBox = y?.transformBox ?? "fill-box", delete w.transformBox), e !== void 0 && (w.x = e), n !== void 0 && (w.y = n), a !== void 0 && (w.scale = a), o !== void 0 && Z8(w, o, l, c, !1);
}
function T2({ top: t, left: e, right: n, bottom: a }) {
  return {
    x: { min: e, max: n },
    y: { min: t, max: a }
  };
}
function J8({ x: t, y: e }) {
  return { top: e.min, right: t.max, bottom: e.max, left: t.min };
}
function eg(t, e) {
  if (!e)
    return t;
  const n = e({ x: t.left, y: t.top }), a = e({ x: t.right, y: t.bottom });
  return {
    top: n.y,
    left: n.x,
    bottom: a.y,
    right: a.x
  };
}
function pc(t) {
  return t === void 0 || t === 1;
}
function l1({ scale: t, scaleX: e, scaleY: n }) {
  return !pc(t) || !pc(e) || !pc(n);
}
function Ui(t) {
  return l1(t) || M2(t) || t.z || t.rotate || t.rotateX || t.rotateY || t.skewX || t.skewY;
}
function M2(t) {
  return zm(t.x) || zm(t.y);
}
function zm(t) {
  return t && t !== "0%";
}
function Wo(t, e, n) {
  const a = t - n, o = e * a;
  return n + o;
}
function Dm(t, e, n, a, o) {
  return o !== void 0 && (t = Wo(t, o, a)), Wo(t, n, a) + e;
}
function u1(t, e = 0, n = 1, a, o) {
  t.min = Dm(t.min, e, n, a, o), t.max = Dm(t.max, e, n, a, o);
}
function R2(t, { x: e, y: n }) {
  u1(t.x, e.translate, e.scale, e.originPoint), u1(t.y, n.translate, n.scale, n.originPoint);
}
const Pm = 0.999999999999, Nm = 1.0000000000001;
function tg(t, e, n, a = !1) {
  const o = n.length;
  if (!o)
    return;
  e.x = e.y = 1;
  let l, c;
  for (let d = 0; d < o; d++) {
    l = n[d], c = l.projectionDelta;
    const { visualElement: m } = l.options;
    m && m.props.style && m.props.style.display === "contents" || (a && l.options.layoutScroll && l.scroll && l !== l.root && (sn(t.x, -l.scroll.offset.x), sn(t.y, -l.scroll.offset.y)), c && (e.x *= c.x.scale, e.y *= c.y.scale, R2(t, c)), a && Ui(l.latestValues) && Do(t, l.latestValues, l.layout?.layoutBox));
  }
  e.x < Nm && e.x > Pm && (e.x = 1), e.y < Nm && e.y > Pm && (e.y = 1);
}
function sn(t, e) {
  t.min += e, t.max += e;
}
function Lm(t, e, n, a, o = 0.5) {
  const l = Xe(t.min, t.max, o);
  u1(t, e, n, l, a);
}
function Im(t, e) {
  return typeof t == "string" ? parseFloat(t) / 100 * (e.max - e.min) : t;
}
function Do(t, e, n) {
  const a = n ?? t;
  Lm(t.x, Im(e.x, a.x), e.scaleX, e.scale, e.originX), Lm(t.y, Im(e.y, a.y), e.scaleY, e.scale, e.originY);
}
function A2(t, e) {
  return T2(eg(t.getBoundingClientRect(), e));
}
function rg(t, e, n) {
  const a = A2(t, n), { scroll: o } = e;
  return o && (sn(a.x, o.offset.x), sn(a.y, o.offset.y)), a;
}
const { schedule: ld } = /* @__PURE__ */ X4(queueMicrotask, !1), Xr = {
  x: !1,
  y: !1
};
function z2() {
  return Xr.x || Xr.y;
}
function ng(t) {
  return t === "x" || t === "y" ? Xr[t] ? null : (Xr[t] = !0, () => {
    Xr[t] = !1;
  }) : Xr.x || Xr.y ? null : (Xr.x = Xr.y = !0, () => {
    Xr.x = Xr.y = !1;
  });
}
function D2(t, e) {
  const n = k2(t), a = new AbortController(), o = {
    passive: !0,
    ...e,
    signal: a.signal
  };
  return [n, o, () => a.abort()];
}
function ig(t) {
  return !(t.pointerType === "touch" || z2());
}
function ag(t, e, n = {}) {
  const [a, o, l] = D2(t, n);
  return a.forEach((c) => {
    let d = !1, m = !1, v;
    const y = () => {
      c.removeEventListener("pointerleave", M);
    }, w = (A) => {
      v && (v(A), v = void 0), y();
    }, S = (A) => {
      d = !1, window.removeEventListener("pointerup", S), window.removeEventListener("pointercancel", S), m && (m = !1, w(A));
    }, E = () => {
      d = !0, window.addEventListener("pointerup", S, o), window.addEventListener("pointercancel", S, o);
    }, M = (A) => {
      if (A.pointerType !== "touch") {
        if (d) {
          m = !0;
          return;
        }
        w(A);
      }
    }, z = (A) => {
      if (!ig(A))
        return;
      m = !1;
      const j = e(c, A);
      typeof j == "function" && (v = j, c.addEventListener("pointerleave", M, o));
    };
    c.addEventListener("pointerenter", z, o), c.addEventListener("pointerdown", E, o);
  }), l;
}
const P2 = (t, e) => e ? t === e ? !0 : P2(t, e.parentElement) : !1, ud = (t) => t.pointerType === "mouse" ? typeof t.button != "number" || t.button <= 0 : t.isPrimary !== !1, sg = /* @__PURE__ */ new Set([
  "BUTTON",
  "INPUT",
  "SELECT",
  "TEXTAREA",
  "A"
]);
function og(t) {
  return sg.has(t.tagName) || t.isContentEditable === !0;
}
const lg = /* @__PURE__ */ new Set(["INPUT", "SELECT", "TEXTAREA"]);
function ug(t) {
  return lg.has(t.tagName) || t.isContentEditable === !0;
}
const Po = /* @__PURE__ */ new WeakSet();
function Bm(t) {
  return (e) => {
    e.key === "Enter" && t(e);
  };
}
function vc(t, e) {
  t.dispatchEvent(new PointerEvent("pointer" + e, { isPrimary: !0, bubbles: !0 }));
}
const cg = (t, e) => {
  const n = t.currentTarget;
  if (!n)
    return;
  const a = Bm(() => {
    if (Po.has(n))
      return;
    vc(n, "down");
    const o = Bm(() => {
      vc(n, "up");
    }), l = () => vc(n, "cancel");
    n.addEventListener("keyup", o, e), n.addEventListener("blur", l, e);
  });
  n.addEventListener("keydown", a, e), n.addEventListener("blur", () => n.removeEventListener("keydown", a), e);
};
function Om(t) {
  return ud(t) && !z2();
}
const Fm = /* @__PURE__ */ new WeakSet();
function dg(t, e, n = {}) {
  const [a, o, l] = D2(t, n), c = (d) => {
    const m = d.currentTarget;
    if (!Om(d) || Fm.has(d))
      return;
    Po.add(m), n.stopPropagation && Fm.add(d);
    const v = e(m, d), y = { ...o, capture: !0 }, w = (M, z) => {
      window.removeEventListener("pointerup", S, y), window.removeEventListener("pointercancel", E, y), Po.has(m) && Po.delete(m), Om(M) && typeof v == "function" && v(M, { success: z });
    }, S = (M) => {
      w(M, m === window || m === document || n.useGlobalTarget || P2(m, M.target));
    }, E = (M) => {
      w(M, !1);
    };
    window.addEventListener("pointerup", S, y), window.addEventListener("pointercancel", E, y);
  };
  return a.forEach((d) => {
    (n.useGlobalTarget ? window : d).addEventListener("pointerdown", c, o), zo(d) && (d.addEventListener("focus", (v) => cg(v, o)), !og(d) && !d.hasAttribute("tabindex") && (d.tabIndex = 0));
  }), l;
}
const No = /* @__PURE__ */ new WeakMap();
let Lo;
const N2 = (t, e, n) => (a, o) => o && o[0] ? o[0][t + "Size"] : sd(a) && "getBBox" in a ? a.getBBox()[e] : a[n], hg = /* @__PURE__ */ N2("inline", "width", "offsetWidth"), fg = /* @__PURE__ */ N2("block", "height", "offsetHeight");
function mg({ target: t, borderBoxSize: e }) {
  No.get(t)?.forEach((n) => {
    n(t, {
      get width() {
        return hg(t, e);
      },
      get height() {
        return fg(t, e);
      }
    });
  });
}
function pg(t) {
  t.forEach(mg);
}
function vg() {
  typeof ResizeObserver > "u" || (Lo = new ResizeObserver(pg));
}
function gg(t, e) {
  Lo || vg();
  const n = k2(t);
  return n.forEach((a) => {
    let o = No.get(a);
    o || (o = /* @__PURE__ */ new Set(), No.set(a, o)), o.add(e), Lo?.observe(a);
  }), () => {
    n.forEach((a) => {
      const o = No.get(a);
      o?.delete(e), o?.size || Lo?.unobserve(a);
    });
  };
}
const Io = /* @__PURE__ */ new Set();
let Da;
function yg() {
  Da = () => {
    const t = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      }
    };
    Io.forEach((e) => e(t));
  }, window.addEventListener("resize", Da);
}
function wg(t) {
  return Io.add(t), Da || yg(), () => {
    Io.delete(t), !Io.size && typeof Da == "function" && (window.removeEventListener("resize", Da), Da = void 0);
  };
}
function Vm(t, e) {
  return typeof t == "function" ? wg(t) : gg(t, e);
}
function xg(t) {
  return sd(t) && t.tagName === "svg";
}
const jm = (t) => typeof t == "number" ? t : parseFloat(t), qm = () => ({
  translate: 0,
  scale: 1,
  origin: 0,
  originPoint: 0
}), Pa = () => ({
  x: qm(),
  y: qm()
}), $m = () => ({ min: 0, max: 0 }), Et = () => ({
  x: $m(),
  y: $m()
}), bg = /* @__PURE__ */ new WeakMap();
function rl(t) {
  return t !== null && typeof t == "object" && typeof t.start == "function";
}
function Ks(t) {
  return typeof t == "string" || Array.isArray(t);
}
const cd = [
  "animate",
  "whileInView",
  "whileFocus",
  "whileHover",
  "whileTap",
  "whileDrag",
  "exit"
], Hm = ["initial", ...cd];
function nl(t) {
  if (rl(t.animate))
    return !0;
  for (let e = 0; e < Hm.length; e++)
    if (Ks(t[Hm[e]]))
      return !0;
  return !1;
}
function L2(t) {
  return !!(nl(t) || t.variants);
}
function Sg(t, e, n) {
  for (const a in e) {
    const o = e[a], l = n[a];
    if (Vt(o))
      t.addValue(a, o);
    else if (Vt(l))
      t.addValue(a, Ba(o, { owner: t }));
    else if (l !== o)
      if (t.hasValue(a)) {
        const c = t.getValue(a);
        c.liveStyle === !0 ? c.jump(o) : c.hasAnimated || c.set(o);
      } else {
        const c = t.getStaticValue(a);
        t.addValue(a, Ba(c !== void 0 ? c : o, { owner: t }));
      }
  }
  for (const a in n)
    e[a] === void 0 && t.removeValue(a);
  return e;
}
const c1 = { current: null }, I2 = { current: !1 }, kg = typeof window < "u";
function Eg() {
  if (I2.current = !0, !!kg)
    if (window.matchMedia) {
      const t = window.matchMedia("(prefers-reduced-motion)"), e = () => c1.current = t.matches;
      t.addEventListener("change", e), e();
    } else
      c1.current = !1;
}
const _m = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete"
];
let Go = {};
function B2(t) {
  Go = t;
}
function Cg() {
  return Go;
}
class Tg {
  /**
   * This method takes React props and returns found MotionValues. For example, HTML
   * MotionValues will be found within the style prop, whereas for Three.js within attribute arrays.
   *
   * This isn't an abstract method as it needs calling in the constructor, but it is
   * intended to be one.
   */
  scrapeMotionValuesFromProps(e, n, a) {
    return {};
  }
  constructor({ parent: e, props: n, presenceContext: a, reducedMotionConfig: o, skipAnimations: l, blockInitialAnimation: c, visualState: d }, m = {}) {
    this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = td, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
      this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
    }, this.renderScheduledAt = 0, this.scheduleRender = () => {
      const E = Ft.now();
      this.renderScheduledAt < E && (this.renderScheduledAt = E, et.render(this.render, !1, !0));
    };
    const { latestValues: v, renderState: y } = d;
    this.latestValues = v, this.baseTarget = { ...v }, this.initialValues = n.initial ? { ...v } : {}, this.renderState = y, this.parent = e, this.props = n, this.presenceContext = a, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = o, this.skipAnimationsConfig = l, this.options = m, this.blockInitialAnimation = !!c, this.isControllingVariants = nl(n), this.isVariantNode = L2(n), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
    const { willChange: w, ...S } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const E in S) {
      const M = S[E];
      v[E] !== void 0 && Vt(M) && M.set(v[E]);
    }
  }
  mount(e) {
    if (this.hasBeenMounted)
      for (const n in this.initialValues)
        this.values.get(n)?.jump(this.initialValues[n]), this.latestValues[n] = this.initialValues[n];
    if (this.current = e, bg.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.isVariantNode && !this.isControllingVariants) {
      let n = this;
      do
        n = n.props.inherit !== !1 && n.parent;
      while (n && !n.isVariantNode);
      if (n) {
        const { variantChildren: a } = n;
        a.add(this), this.removeFromVariantTree = () => a.delete(this);
      }
    }
    this.values.forEach((n, a) => this.bindToMotionValue(a, n)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (I2.current || Eg(), this.shouldReduceMotion = c1.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
  }
  unmount() {
    this.projection && this.projection.unmount(), mi(this.notifyUpdate), mi(this.render), this.valueSubscriptions.forEach((e) => e()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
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
    if (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(), n.accelerate && i1.has(e) && this.current instanceof HTMLElement) {
      const { factory: c, keyframes: d, times: m, ease: v, duration: y } = n.accelerate, w = new h2({
        element: this.current,
        name: e,
        keyframes: d,
        times: m,
        ease: v,
        duration: /* @__PURE__ */ Or(y)
      }), S = c(w);
      this.valueSubscriptions.set(e, () => {
        S(), w.cancel();
      });
      return;
    }
    const a = fi.has(e);
    a && this.onBindTransform && this.onBindTransform();
    const o = n.on("change", (c) => {
      this.latestValues[e] = c, this.props.onUpdate && et.preRender(this.notifyUpdate), a && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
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
    for (e in Go) {
      const n = Go[e];
      if (!n)
        continue;
      const { isEnabled: a, Feature: o } = n;
      if (!this.features[e] && o && a(this.props) && (this.features[e] = new o(this)), this.features[e]) {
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
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Et();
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
    for (let a = 0; a < _m.length; a++) {
      const o = _m[a];
      this.propEventSubscriptions[o] && (this.propEventSubscriptions[o](), delete this.propEventSubscriptions[o]);
      const l = "on" + o, c = e[l];
      c && (this.propEventSubscriptions[o] = this.on(o, c));
    }
    this.prevMotionValues = Sg(this, this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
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
    const a = this.values.get(e);
    if (n !== a) {
      a && this.removeValue(e), this.bindToMotionValue(e, n), this.values.set(e, n);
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
    let a = this.values.get(e);
    return a === void 0 && n !== void 0 && (a = Ba(n ?? this.getDefaultValue?.(e), {
      owner: this
    }), this.addValue(e, a)), a;
  }
  /**
   * If we're trying to animate to a previously unencountered value,
   * we need to check for it in our state and as a last resort read it
   * directly from the instance (which might have performance implications).
   */
  readValue(e, n) {
    let a = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
    return a != null && (typeof a == "string" && (q1(a) || $1(a)) ? a = parseFloat(a) : (
      /**
       * If the value as read isn't animatable (e.g. "none") but
       * the target is, derive an animatable none from the target.
       * A value is animatable if it's a number or contains a
       * number or color, which is cheaper to check than trying
       * every value type in turn.
       */
      typeof a != "number" && !wr.test(a) && wr.test(n) && (a = ed(e, n))
    ), this.setBaseTarget(e, Vt(a) ? a.get() : a)), Vt(a) ? a.get() : a;
  }
  /**
   * Set the base target to later animate back to. This is currently
   * only hydrated on creation and when we first read a value.
   */
  setBaseTarget(e, n) {
    this.baseTarget[e] = n;
  }
  on(e, n) {
    return this.events[e] || (this.events[e] = new qo()), this.events[e].add(n);
  }
  notify(e, ...n) {
    this.events[e] && this.events[e].notify(...n);
  }
  scheduleRenderMicrotask() {
    ld.render(this.render);
  }
}
class O2 extends Tg {
  constructor() {
    super(...arguments), this.KeyframeResolver = W8;
  }
  sortInstanceNodePosition(e, n) {
    return e.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(e, n) {
    const a = e.style;
    return a ? a[n] : void 0;
  }
  removeValueFromRenderState(e, { vars: n, style: a }) {
    delete n[e], delete a[e];
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: e } = this.props;
    Vt(e) && (this.childSubscription = e.on("change", (n) => {
      this.current && (this.current.textContent = `${n}`);
    }));
  }
}
class wi {
  constructor(e) {
    this.isMounted = !1, this.node = e;
  }
  update() {
  }
}
function F2(t, { style: e, vars: n }, a, o) {
  const l = t.style;
  let c;
  for (c in e)
    l[c] = e[c];
  o?.applyProjectionStyles(l, a);
  for (c in n)
    l.setProperty(c, n[c]);
}
const Xs = {};
function V2(t, { layout: e, layoutId: n }) {
  return fi.has(t) || t.startsWith("origin") || (e || n !== void 0) && (!!Xs[t] || t === "opacity");
}
function dd(t, e, n) {
  const a = t.style, o = e?.style, l = {};
  if (!a)
    return l;
  for (const c in a)
    (Vt(a[c]) || o && Vt(o[c]) || V2(c, t) || n?.getValue(c)?.liveStyle !== void 0) && (l[c] = a[c]);
  return l;
}
function Mg(t) {
  return window.getComputedStyle(t);
}
class Rg extends O2 {
  constructor() {
    super(...arguments), this.type = "html", this.renderInstance = F2;
  }
  mount(e) {
    el(!!e.style), super.mount(e);
  }
  readValueFromInstance(e, n) {
    if (fi.has(n))
      return this.projection?.isProjecting ? Ys(n) : Kv(e, n);
    {
      const a = Mg(e), o = ($4(n) ? a.getPropertyValue(n) : a[n]) || 0;
      return typeof o == "string" ? o.trim() : o;
    }
  }
  measureInstanceViewportBox(e, { transformPagePoint: n }) {
    return A2(e, n);
  }
  build(e, n, a) {
    od(e, n, a.transformTemplate);
  }
  scrapeMotionValuesFromProps(e, n, a) {
    return dd(e, n, a);
  }
}
const j2 = /* @__PURE__ */ new Set([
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
]), q2 = (t) => typeof t == "string" && t.toLowerCase() === "svg";
function Ag(t, e, n, a) {
  F2(t, e, void 0, a);
  for (const o in e.attrs)
    t.setAttribute(j2.has(o) ? o : id(o), e.attrs[o]);
}
function $2(t, e, n) {
  const a = dd(t, e, n);
  for (const o in t)
    if (Vt(t[o]) || Vt(e[o])) {
      const l = qa.indexOf(o) !== -1 ? "attr" + o.charAt(0).toUpperCase() + o.substring(1) : o;
      a[l] = t[o];
    }
  return a;
}
class zg extends O2 {
  constructor() {
    super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Et;
  }
  getBaseTargetFromProps(e, n) {
    return fi.has(n) ? super.getBaseTargetFromProps(e, n) ?? Ys(n) : e[n];
  }
  /**
   * An independent transform's origin is never read from the DOM, so it
   * starts from its latest or default value and renders on mount.
   */
  getDefaultValue(e) {
    return fi.has(e) ? this.latestValues[e] ?? Ys(e) : void 0;
  }
  readValueFromInstance(e, n) {
    if (fi.has(n)) {
      const a = i2(n);
      return a && a.default || 0;
    }
    if (E2.includes(n)) {
      const o = getComputedStyle(e)[n];
      if (typeof o == "string" && o)
        return o.trim();
    }
    return n = j2.has(n) ? n : id(n), e.getAttribute(n);
  }
  scrapeMotionValuesFromProps(e, n, a) {
    return $2(e, n, a);
  }
  build(e, n, a) {
    C2(e, n, this.isSVGTag, a.transformTemplate, a.style);
  }
  renderInstance(e, n, a, o) {
    Ag(e, n, a, o);
  }
  mount(e) {
    this.isSVGTag = q2(e.tagName), super.mount(e);
  }
}
function H2(t, e) {
  if (!Array.isArray(e))
    return !1;
  const n = e.length;
  if (n !== t.length)
    return !1;
  for (let a = 0; a < n; a++)
    if (e[a] !== t[a])
      return !1;
  return !0;
}
const Dg = [...cd].reverse();
function Pg(t) {
  let e = (d) => Promise.all(d.map(({ animation: m, options: v }) => V8(t, m, v))), n = Um(), a = !0, o = !1;
  function l(d) {
    const { props: m, parent: v, manuallyAnimateOnMount: y } = t, w = a || o, S = [], E = /* @__PURE__ */ new Set();
    let M = {}, z = 1 / 0, A = t;
    do
      A = A.props.inherit !== !1 && A.parent;
    while (A && !A.isControllingVariants);
    if (Dg.forEach((q, _) => {
      const H = n[q], Z = m[q], ee = A && A.props[q], L = Z !== void 0 ? Z : Ks(ee) || ee === !1 ? ee : void 0, O = Ks(L), ae = q === d ? H.isActive : null;
      ae === !1 && (z = _);
      const le = O && Z === void 0 && !(w && y);
      if (H.protectedKeys = { ...M }, !H.isActive && ae === null || !L && !H.prevProp || rl(L) || typeof L == "boolean")
        return;
      if (q === "exit" && H.isActive && ae !== !0) {
        M = {
          ...M,
          ...H.prevResolvedValues
        };
        return;
      }
      const ze = Ng(H.prevProp, L);
      let Te = ze || O && (ae && !le || _ > z), De = !1;
      const je = Array.isArray(L) ? L : [L];
      let qe = {};
      if (ae !== !1)
        for (const ke of je) {
          const { transition: te, transitionEnd: pe, ...oe } = Qi(t, ke, y2(t, q)) || {};
          qe = {
            ...qe,
            ...oe,
            ...pe
          };
        }
      const { prevResolvedValues: Ge } = H;
      for (const ke in { ...Ge, ...qe }) {
        if (ke in M)
          continue;
        const te = qe[ke], pe = Ge[ke], oe = Array.isArray(te) && Array.isArray(pe) ? !H2(te, pe) || ze : te !== pe;
        if (oe && te == null)
          E.add(ke);
        else if (oe || te !== void 0 && E.has(ke)) {
          Te = !0, E.delete(ke) && (De = !0), H.needsAnimating[ke] = !0;
          const I = t.getValue(ke);
          I && (I.liveStyle = !1);
        } else
          H.protectedKeys[ke] = !0;
      }
      if (H.prevProp = L, H.prevResolvedValues = qe, H.isActive && (M = { ...M, ...qe }), Te && (!(le && ze) || De))
        for (const ke of je) {
          const te = { type: q };
          if (typeof ke == "string" && w && y && v?.enteringChildren) {
            const pe = Qi(v, ke)?.transition?.delayChildren;
            te.delay = m2(v.enteringChildren, t, pe);
          }
          S.push({ animation: ke, options: te });
        }
    }), E.size) {
      const { initial: q } = m, _ = {}, H = typeof q != "boolean" && Qi(t, Array.isArray(q) ? q[0] : q, t.presenceContext?.custom);
      H && H.transition && (_.transition = H.transition), E.forEach((Z) => {
        const ee = t.getValue(Z);
        ee && (ee.liveStyle = !0);
        const L = H && !Array.isArray(q) ? H[Z] : void 0, O = t.getBaseTargetFromProps(m, Z);
        _[Z] = (L !== void 0 ? L : O !== void 0 && !Vt(O) ? O : t.initialValues[Z] === void 0 ? t.baseTarget[Z] : void 0) ?? null;
      }), S.push({ animation: _ });
    }
    const j = w && t.blockInitialAnimation || a && !y && (m.initial === !1 || m.initial === m.animate);
    return a = o = !1, !j && S.length ? e(S) : Promise.resolve();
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
      n = Um(), o = !0;
    }
  };
}
function Ng(t, e) {
  return typeof e == "string" ? e !== t : Array.isArray(e) ? !H2(e, t) : !1;
}
function Um() {
  const t = {};
  for (const e of cd)
    t[e] = {
      isActive: e === "animate",
      protectedKeys: {},
      needsAnimating: {},
      prevResolvedValues: {}
    };
  return t;
}
function d1(t, e) {
  t.min = e.min, t.max = e.max;
}
function Kr(t, e) {
  d1(t.x, e.x), d1(t.y, e.y);
}
function Wm(t, e) {
  t.translate = e.translate, t.scale = e.scale, t.originPoint = e.originPoint, t.origin = e.origin;
}
const _2 = 1e-4, Lg = 1 - _2, Ig = 1 + _2, U2 = 0.01, Bg = 0 - U2, Og = 0 + U2;
function Zt(t) {
  return t.max - t.min;
}
function Fg(t, e, n) {
  return Math.abs(t - e) <= n;
}
function Gm(t, e, n, a = 0.5) {
  t.origin = a, t.originPoint = Xe(e.min, e.max, t.origin), t.scale = Zt(n) / Zt(e), t.translate = Xe(n.min, n.max, t.origin) - t.originPoint, (t.scale >= Lg && t.scale <= Ig || isNaN(t.scale)) && (t.scale = 1), (t.translate >= Bg && t.translate <= Og || isNaN(t.translate)) && (t.translate = 0);
}
function qs(t, e, n, a) {
  Gm(t.x, e.x, n.x, a ? a.originX : void 0), Gm(t.y, e.y, n.y, a ? a.originY : void 0);
}
function Ym(t, e, n, a = 0) {
  const o = a ? Xe(n.min, n.max, a) : n.min;
  t.min = o + e.min, t.max = t.min + Zt(e);
}
function Vg(t, e, n, a) {
  Ym(t.x, e.x, n.x, a?.x), Ym(t.y, e.y, n.y, a?.y);
}
function Km(t, e, n, a = 0) {
  const o = a ? Xe(n.min, n.max, a) : n.min;
  t.min = e.min - o, t.max = t.min + Zt(e);
}
function Yo(t, e, n, a) {
  Km(t.x, e.x, n.x, a?.x), Km(t.y, e.y, n.y, a?.y);
}
function Xm(t, e, n, a, o) {
  return t -= e, t = Wo(t, 1 / n, a), o !== void 0 && (t = Wo(t, 1 / o, a)), t;
}
function jg(t, e = 0, n = 1, a = 0.5, o, l = t, c = t) {
  if (un.test(e) && (e = parseFloat(e), e = Xe(c.min, c.max, e / 100) - c.min), typeof e != "number")
    return;
  let d = Xe(l.min, l.max, a);
  t === l && (d -= e), t.min = Xm(t.min, e, n, d, o), t.max = Xm(t.max, e, n, d, o);
}
function Qm(t, e, [n, a, o], l, c) {
  jg(t, e[n], e[a], e[o], e.scale, l, c);
}
const qg = ["x", "scaleX", "originX"], $g = ["y", "scaleY", "originY"];
function Zm(t, e, n, a) {
  Qm(t.x, e, qg, n ? n.x : void 0, a ? a.x : void 0), Qm(t.y, e, $g, n ? n.y : void 0, a ? a.y : void 0);
}
function Jm(t) {
  return t.translate === 0 && t.scale === 1;
}
function W2(t) {
  return Jm(t.x) && Jm(t.y);
}
function ep(t, e) {
  return t.min === e.min && t.max === e.max;
}
function Hg(t, e) {
  return ep(t.x, e.x) && ep(t.y, e.y);
}
function tp(t, e) {
  return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max);
}
function G2(t, e) {
  return tp(t.x, e.x) && tp(t.y, e.y);
}
function rp(t) {
  return Zt(t.x) / Zt(t.y);
}
function np(t, e) {
  return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint;
}
function an(t) {
  return [t("x"), t("y")];
}
function ip(t, e) {
  return e.max === e.min ? 0 : t / (e.max - e.min) * 100;
}
const Is = {
  correct: (t, e) => {
    if (!e.target)
      return t;
    if (typeof t == "string")
      if (me.test(t))
        t = parseFloat(t);
      else
        return t;
    const n = ip(t, e.target.x), a = ip(t, e.target.y);
    return `${n}% ${a}%`;
  }
}, _g = {
  correct: (t, { treeScale: e, projectionDelta: n }) => {
    const a = t, o = wr.parse(t);
    if (o.length > 5)
      return a;
    const l = wr.createTransformer(t), c = typeof o[0] != "number" ? 1 : 0, d = n.x.scale * e.x, m = n.y.scale * e.y;
    o[0 + c] /= d, o[1 + c] /= m;
    const v = Xe(d, m, 0.5);
    return typeof o[2 + c] == "number" && (o[2 + c] /= v), typeof o[3 + c] == "number" && (o[3 + c] /= v), l(o);
  }
};
function Ug(t, e, n) {
  let a = "";
  const o = t.x.translate / e.x, l = t.y.translate / e.y, c = n?.z || 0;
  if ((o || l || c) && (a = `translate3d(${o}px, ${l}px, ${c}px) `), (e.x !== 1 || e.y !== 1) && (a += `scale(${1 / e.x}, ${1 / e.y}) `), n) {
    const { transformPerspective: v, rotate: y, pathRotation: w, rotateX: S, rotateY: E, skewX: M, skewY: z } = n;
    v && (a = `perspective(${v}px) ${a}`), y && (a += `rotate(${y}deg) `), w && (a += `rotate(${w}deg) `), S && (a += `rotateX(${S}deg) `), E && (a += `rotateY(${E}deg) `), M && (a += `skewX(${M}deg) `), z && (a += `skewY(${z}deg) `);
  }
  const d = t.x.scale * e.x, m = t.y.scale * e.y;
  return (d !== 1 || m !== 1) && (a += `scale(${d}, ${m})`), a || "none";
}
const Wg = ad.length, ap = (t) => typeof t == "number" || me.test(t);
function Gg(t, e, n, a, o, l) {
  o ? (t.opacity = Xe(0, n.opacity ?? 1, Yg(a)), t.opacityExit = Xe(e.opacity ?? 1, 0, Kg(a))) : l && (t.opacity = Xe(e.opacity ?? 1, n.opacity ?? 1, a));
  for (let c = 0; c < Wg; c++) {
    const d = ad[c];
    let m = sp(e, d), v = sp(n, d);
    if (m === void 0 && v === void 0)
      continue;
    m || (m = 0), v || (v = 0), m === 0 || v === 0 || ap(m) === ap(v) ? (t[d] = Math.max(Xe(jm(m), jm(v), a), 0), (un.test(v) || un.test(m)) && (t[d] += "%")) : t[d] = v;
  }
  (e.rotate || n.rotate) && (t.rotate = Xe(e.rotate || 0, n.rotate || 0, a));
}
function sp(t, e) {
  return t[e] !== void 0 ? t[e] : t.borderRadius;
}
const Yg = /* @__PURE__ */ Y2(0, 0.5, F4), Kg = /* @__PURE__ */ Y2(0.5, 0.95, Qr);
function Y2(t, e, n) {
  return (a) => a < t ? 0 : a > e ? 1 : n(/* @__PURE__ */ Us(t, e, a));
}
function Xg(t, e, n) {
  const a = Vt(t) ? t : Ba(t);
  return a.start(nd("", a, e, n)), a.animation;
}
function Qs(t, e, n, a = { passive: !0 }) {
  return t.addEventListener(e, n, a), () => t.removeEventListener(e, n, a);
}
const Qg = (t, e) => t.depth - e.depth;
class Zg {
  constructor() {
    this.children = [], this.isDirty = !1;
  }
  add(e) {
    j1(this.children, e), this.isDirty = !0;
  }
  remove(e) {
    jo(this.children, e), this.isDirty = !0;
  }
  forEach(e) {
    this.isDirty && this.children.sort(Qg), this.isDirty = !1, this.children.forEach(e);
  }
}
function Jg(t, e) {
  const n = Ft.now(), a = ({ timestamp: o }) => {
    const l = o - n;
    l >= e && (mi(a), t(l - e));
  };
  return et.setup(a, !0), () => mi(a);
}
function Bo(t) {
  return Vt(t) ? t.get() : t;
}
class ey {
  constructor() {
    this.members = [];
  }
  add(e) {
    j1(this.members, e);
    for (let n = this.members.length - 1; n >= 0; n--) {
      const a = this.members[n];
      if (a === e || a === this.lead || a === this.prevLead)
        continue;
      const o = a.instance;
      (!o || o.isConnected === !1) && !a.snapshot && (jo(this.members, a), a.unmount());
    }
    e.scheduleRender();
  }
  remove(e) {
    if (jo(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(e) {
    for (let n = this.members.indexOf(e) - 1; n >= 0; n--) {
      const a = this.members[n];
      if (a.isPresent !== !1 && a.instance?.isConnected !== !1)
        return this.promote(a), !0;
    }
    return !1;
  }
  promote(e, n) {
    const a = this.lead;
    if (e !== a && (this.prevLead = a, this.lead = e, e.show(), a)) {
      a.updateSnapshot(), e.scheduleRender();
      const { layoutDependency: o } = a.options, { layoutDependency: l } = e.options;
      (o === void 0 || o !== l) && (e.resumeFrom = a, n && (a.preserveOpacity = !0), a.snapshot && (e.snapshot = a.snapshot, e.snapshot.latestValues = a.animationValues || a.latestValues), e.root?.isUpdating && (e.isLayoutDirty = !0)), e.options.crossfade === !1 && a.hide();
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
const ty = {
  borderRadius: {
    ...Is,
    applyTo: [...ad]
  },
  borderTopLeftRadius: Is,
  borderTopRightRadius: Is,
  borderBottomLeftRadius: Is,
  borderBottomRightRadius: Is,
  boxShadow: _g
}, Oo = {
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
Object.assign(Xs, {
  ...ty,
  ...Xs
});
const gc = ["", "X", "Y", "Z"], ry = 1e3;
let ny = 0;
function yc(t, e, n, a) {
  const { latestValues: o } = e;
  o[t] && (n[t] = o[t], e.setStaticValue(t, 0), a && (a[t] = 0));
}
function K2(t) {
  if (t.hasCheckedOptimisedAppear = !0, t.root === t)
    return;
  const { visualElement: e } = t.options;
  if (!e)
    return;
  const n = b2(e);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: o, layoutId: l } = t.options;
    window.MotionCancelOptimisedAnimation(n, "transform", et, !(o || l));
  }
  const { parent: a } = t;
  a && !a.hasCheckedOptimisedAppear && K2(a);
}
function X2({ attachResizeListener: t, defaultParent: e, measureScroll: n, checkIsScrollRoot: a, resetTransform: o }) {
  return class {
    constructor(c = {}, d = e?.()) {
      this.id = ny++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = { x: 1, y: 1 }, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
        this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
      }, this.updateProjection = () => {
        this.projectionUpdateScheduled = !1, this.nodes.forEach(sy), this.nodes.forEach(fy), this.nodes.forEach(my), this.nodes.forEach(oy);
      }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = c, this.root = d ? d.root || d : this, this.path = d ? [...d.path, d] : [], this.parent = d, this.depth = d ? d.depth + 1 : 0;
      for (let m = 0; m < this.path.length; m++)
        this.path[m].shouldResetTransform = !0;
      this.root === this && (this.nodes = new Zg());
    }
    addEventListener(c, d) {
      return this.eventHandlers.has(c) || this.eventHandlers.set(c, new qo()), this.eventHandlers.get(c).add(d);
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
      this.isSVG = sd(c) && !xg(c), this.instance = c;
      const { layoutId: d, layout: m, visualElement: v } = this.options;
      if (v && !v.current && v.mount(c), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (m || d) && (this.isLayoutDirty = !0), t) {
        let y, w = 0;
        const S = () => this.root.updateBlockedByResize = !1;
        et.read(() => {
          w = window.innerWidth;
        }), t(c, () => {
          const E = window.innerWidth;
          E !== w && (w = E, this.root.updateBlockedByResize = !0, y && y(), y = Jg(S, 250), Oo.hasAnimatedSinceResize && (Oo.hasAnimatedSinceResize = !1, this.nodes.forEach(up)));
        });
      }
      d && this.root.registerSharedNode(d, this), this.options.animate !== !1 && v && (d || m) && this.addEventListener("didUpdate", ({ delta: y, hasLayoutChanged: w, hasRelativeLayoutChanged: S, layout: E }) => {
        if (this.isTreeAnimationBlocked()) {
          this.target = void 0, this.relativeTarget = void 0;
          return;
        }
        const M = this.options.transition || v.getDefaultTransition() || wy, { onLayoutAnimationStart: z, onLayoutAnimationComplete: A } = v.getProps(), j = !this.targetLayout || !G2(this.targetLayout, E), q = !w && S;
        if (this.options.layoutRoot || this.resumeFrom || q || w && (j || !this.currentAnimation)) {
          this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
          const _ = {
            ...rd(M, "layout"),
            onPlay: z,
            onComplete: A
          };
          (v.shouldReduceMotion || this.options.layoutRoot) && (_.delay = 0, _.type = !1), this.startAnimation(_), this.setAnimationOrigin(y, q, _.path);
        } else
          w || up(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
        this.targetLayout = E;
      });
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const c = this.getStack();
      c && c.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), mi(this.updateProjection);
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
      this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(py), this.animationId++);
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
      if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && K2(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty)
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
        this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), m && this.nodes.forEach(uy), this.nodes.forEach(op);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(lp);
        return;
      }
      this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(cy), this.nodes.forEach(dy), this.nodes.forEach(hy), this.nodes.forEach(iy), this.nodes.forEach(ay)) : this.nodes.forEach(lp), this.clearAllSnapshots();
      const d = Ft.now();
      Ct.delta = Ln(0, 1e3 / 60, d - Ct.timestamp), Ct.timestamp = d, Ct.isProcessing = !0, dc.update.process(Ct), dc.preRender.process(Ct), dc.render.process(Ct), Ct.isProcessing = !1;
    }
    didUpdate() {
      this.updateScheduled || (this.updateScheduled = !0, ld.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(ly), this.sharedNodes.forEach(vy);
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
      this.layout = this.measure(!1), this.layoutCorrected || (this.layoutCorrected = Et()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: d } = this.options;
      d && d.notify("LayoutMeasure", this.layout.layoutBox, c ? c.layoutBox : void 0);
    }
    updateScroll(c = "measure") {
      let d = !!(this.options.layoutScroll && this.instance);
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === c && (d = !1), d && this.instance) {
        const m = a(this.instance);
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
      const c = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, d = this.projectionDelta && !W2(this.projectionDelta), m = this.getTransformTemplate(), v = m ? m(this.latestValues, "") : void 0, y = v !== this.prevTransformTemplateValue;
      c && this.instance && (d || Ui(this.latestValues) || y) && (o(this.instance, v), this.shouldResetTransform = !1, this.scheduleRender());
    }
    measure(c = !0) {
      const d = this.measurePageBox();
      let m = this.removeElementScroll(d);
      return c && (m = this.removeTransform(m)), xy(m), {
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
        return Et();
      const d = c.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(by))) {
        const { scroll: v } = this.root;
        v && (sn(d.x, v.offset.x), sn(d.y, v.offset.y));
      }
      return d;
    }
    removeElementScroll(c) {
      const d = Et();
      if (Kr(d, c), this.scroll?.wasRoot)
        return d;
      for (let m = 0; m < this.path.length; m++) {
        const v = this.path[m], { scroll: y, options: w } = v;
        v !== this.root && y && w.layoutScroll && (y.wasRoot && Kr(d, c), sn(d.x, y.offset.x), sn(d.y, y.offset.y));
      }
      return d;
    }
    applyTransform(c, d = !1, m) {
      const v = m || Et();
      Kr(v, c);
      for (let y = 0; y < this.path.length; y++) {
        const w = this.path[y];
        !d && w.options.layoutScroll && w.scroll && w !== w.root && (sn(v.x, -w.scroll.offset.x), sn(v.y, -w.scroll.offset.y)), Ui(w.latestValues) && Do(v, w.latestValues, w.layout?.layoutBox);
      }
      return Ui(this.latestValues) && Do(v, this.latestValues, this.layout?.layoutBox), v;
    }
    removeTransform(c) {
      const d = Et();
      Kr(d, c);
      for (let m = 0; m < this.path.length; m++) {
        const v = this.path[m];
        if (!Ui(v.latestValues))
          continue;
        let y;
        v.instance && (l1(v.latestValues) && v.updateSnapshot(), y = Et(), Kr(y, v.measurePageBox())), Zm(d, v.latestValues, v.snapshot?.layoutBox, y);
      }
      return Ui(this.latestValues) && Zm(d, this.latestValues), d;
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
      this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Ct.timestamp && this.relativeParent.resolveTargetDelta(!0);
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
      this.resolvedRelativeTargetAt = Ct.timestamp;
      const S = this.getClosestProjectingParent();
      !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && S && S.layout ? this.createRelativeTarget(S, this.layout.layoutBox, S.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Et(), this.targetWithTransforms = Et()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), Vg(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : Kr(this.target, this.layout.layoutBox), R2(this.target, this.targetDelta)) : Kr(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && S && !!S.resumingFrom == !!this.resumingFrom && !S.options.layoutScroll && S.target && this.animationProgress !== 1 ? this.createRelativeTarget(S, this.target, S.target) : this.relativeParent = this.relativeTarget = void 0));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || l1(this.parent.latestValues) || M2(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
    }
    createRelativeTarget(c, d, m) {
      this.relativeParent = c, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Et(), this.relativeTargetOrigin = Et(), Yo(this.relativeTargetOrigin, d, m, this.options.layoutAnchor || void 0), Kr(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const c = this.getLead(), d = !!this.resumingFrom || this !== c;
      let m = !0;
      if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (m = !1), d && (this.isSharedProjectionDirty || this.isTransformDirty) && (m = !1), this.resolvedRelativeTargetAt === Ct.timestamp && (m = !1), m)
        return;
      const { layout: v, layoutId: y } = this.options;
      if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(v || y))
        return;
      Kr(this.layoutCorrected, this.layout.layoutBox);
      const w = this.treeScale.x, S = this.treeScale.y;
      tg(this.layoutCorrected, this.treeScale, this.path, d), c.layout && !c.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (c.target = c.layout.layoutBox, c.targetWithTransforms = Et());
      const { target: E } = c;
      if (!E) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Wm(this.prevProjectionDelta.x, this.projectionDelta.x), Wm(this.prevProjectionDelta.y, this.projectionDelta.y)), qs(this.projectionDelta, this.layoutCorrected, E, this.latestValues), (this.treeScale.x !== w || this.treeScale.y !== S || !np(this.projectionDelta.x, this.prevProjectionDelta.x) || !np(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", E));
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
      this.prevProjectionDelta = Pa(), this.projectionDelta = Pa(), this.projectionDeltaWithTransform = Pa();
    }
    setAnimationOrigin(c, d = !1, m) {
      const v = this.snapshot, y = v ? v.latestValues : {}, w = { ...this.latestValues }, S = Pa();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !d;
      const E = Et(), M = v ? v.source : void 0, z = this.layout ? this.layout.source : void 0, A = M !== z, j = this.getStack(), q = !j || j.members.length <= 1, _ = !!(A && !q && this.options.crossfade === !0 && !this.path.some(yy));
      this.animationProgress = 0;
      let H;
      const Z = m?.interpolateProjection(c);
      this.mixTargetDelta = (ee) => {
        const L = ee / 1e3, O = Z?.(L);
        O ? (S.x.translate = O.x, S.x.scale = Xe(c.x.scale, 1, L), S.x.origin = c.x.origin, S.x.originPoint = c.x.originPoint, S.y.translate = O.y, S.y.scale = Xe(c.y.scale, 1, L), S.y.origin = c.y.origin, S.y.originPoint = c.y.originPoint) : (cp(S.x, c.x, L), cp(S.y, c.y, L)), this.setTargetDelta(S), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Yo(E, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), gy(this.relativeTarget, this.relativeTargetOrigin, E, L), H && Hg(this.relativeTarget, H) && (this.isProjectionDirty = !1), H || (H = Et()), Kr(H, this.relativeTarget)), A && (this.animationValues = w, Gg(w, y, this.latestValues, L, _, q)), O && O.rotate !== void 0 && (this.animationValues || (this.animationValues = w), this.animationValues.pathRotation = O.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = L;
      }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(c) {
      this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (mi(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = et.update(() => {
        Oo.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = Ba(0)), this.motionValue.jump(0, !1), this.currentAnimation = Xg(this.motionValue, [0, 1e3], {
          ...c,
          velocity: 0,
          isSync: !0,
          onUpdate: (d) => {
            this.mixTargetDelta(d), c.onUpdate && c.onUpdate(d);
          },
          onComplete: () => {
            c.onComplete && c.onComplete(), this.completeAnimation();
          }
        }), Fv(this.currentAnimation, this), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
      });
    }
    completeAnimation() {
      this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
      const c = this.getStack();
      c && c.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(ry), this.currentAnimation.stop()), this.completeAnimation();
    }
    applyTransformsToTarget() {
      const c = this.getLead(), { targetWithTransforms: d, layout: m, latestValues: v } = c;
      let { target: y } = c;
      if (!(!d || !y || !m)) {
        if (this !== c && this.layout && m && Q2(this.options.animationType, this.layout.layoutBox, m.layoutBox)) {
          y = this.target || Et();
          const w = Zt(this.layout.layoutBox.x);
          y.x.min = c.target.x.min, y.x.max = y.x.min + w;
          const S = Zt(this.layout.layoutBox.y);
          y.y.min = c.target.y.min, y.y.max = y.y.min + S;
        }
        Kr(d, y), Do(d, v), qs(this.projectionDeltaWithTransform, this.layoutCorrected, d, v);
      }
    }
    registerSharedNode(c, d) {
      this.sharedNodes.has(c) || this.sharedNodes.set(c, new ey()), this.sharedNodes.get(c).add(d);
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
      m.z && yc("z", c, v, this.animationValues);
      for (let y = 0; y < gc.length; y++)
        yc(`rotate${gc[y]}`, c, v, this.animationValues), yc(`skew${gc[y]}`, c, v, this.animationValues);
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
        this.needsReset = !1, c.visibility = "", c.opacity = "", c.pointerEvents = Bo(d?.pointerEvents) || "", c.transform = m ? m(this.latestValues, "") : "none";
        return;
      }
      const v = this.getLead();
      if (!this.projectionDelta || !this.layout || !v.target) {
        this.options.layoutId && (c.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, c.pointerEvents = Bo(d?.pointerEvents) || ""), this.hasProjected && !Ui(this.latestValues) && (c.transform = m ? m({}, "") : "none", this.hasProjected = !1);
        return;
      }
      c.visibility = "";
      const y = v.animationValues || v.latestValues;
      this.applyTransformsToTarget();
      let w = Ug(this.projectionDeltaWithTransform, this.treeScale, y);
      m && (w = m(y, w)), c.transform = w;
      const { x: S, y: E } = this.projectionDelta;
      c.transformOrigin = `${S.origin * 100}% ${E.origin * 100}% 0`, v.animationValues ? c.opacity = v === this ? y.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit : c.opacity = v === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0;
      for (const M in Xs) {
        if (y[M] === void 0)
          continue;
        const { correct: z, applyTo: A, isCSSVariable: j } = Xs[M], q = w === "none" ? y[M] : z(y[M], v);
        if (A) {
          const _ = A.length;
          for (let H = 0; H < _; H++)
            c[A[H]] = q;
        } else
          j ? this.options.visualElement.renderState.vars[M] = q : c[M] = q;
      }
      this.options.layoutId && (c.pointerEvents = v === this ? Bo(d?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    // Only run on root
    resetTree() {
      this.root.nodes.forEach((c) => c.currentAnimation?.stop()), this.root.nodes.forEach(op), this.root.sharedNodes.clear();
    }
  };
}
function iy(t) {
  t.updateLayout();
}
function ay(t) {
  const e = t.resumeFrom?.snapshot || t.snapshot;
  if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
    const { layoutBox: n, measuredBox: a } = t.layout, { animationType: o } = t.options, l = e.source !== t.layout.source;
    if (o === "size")
      an((y) => {
        const w = l ? e.measuredBox[y] : e.layoutBox[y], S = Zt(w);
        w.min = n[y].min, w.max = w.min + S;
      });
    else if (o === "x" || o === "y") {
      const y = o === "x" ? "y" : "x";
      d1(l ? e.measuredBox[y] : e.layoutBox[y], n[y]);
    } else Q2(o, e.layoutBox, n) && an((y) => {
      const w = l ? e.measuredBox[y] : e.layoutBox[y], S = Zt(n[y]);
      w.max = w.min + S, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[y].max = t.relativeTarget[y].min + S);
    });
    const c = Pa();
    qs(c, n, e.layoutBox);
    const d = Pa();
    l ? qs(d, t.applyTransform(a, !0), e.measuredBox) : qs(d, n, e.layoutBox);
    const m = !W2(c);
    let v = !1;
    if (!t.resumeFrom) {
      const y = t.getClosestProjectingParent();
      if (y && !y.resumeFrom) {
        const { snapshot: w, layout: S } = y;
        if (w && S) {
          const E = t.options.layoutAnchor || void 0, M = Et();
          Yo(M, e.layoutBox, w.layoutBox, E);
          const z = Et();
          Yo(z, n, S.layoutBox, E), G2(M, z) || (v = !0), y.options.layoutRoot && (t.relativeTarget = z, t.relativeTargetOrigin = M, t.relativeParent = y);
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
function sy(t) {
  t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty));
}
function oy(t) {
  t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1;
}
function ly(t) {
  t.clearSnapshot();
}
function op(t) {
  t.clearMeasurements();
}
function uy(t) {
  t.isLayoutDirty = !0, t.updateLayout();
}
function lp(t) {
  t.isLayoutDirty = !1;
}
function cy(t) {
  t.isAnimationBlocked && t.layout && !t.isLayoutDirty && (t.snapshot = t.layout, t.isLayoutDirty = !0);
}
function dy(t) {
  t.relativeTarget && t.relativeParent?.isLayoutDirty && (t.currentAnimation ? t.isLayoutDirty = !0 : (t.targetDelta = void 0, t.removeRelativeTarget()));
}
function hy(t) {
  const { visualElement: e } = t.options;
  e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform();
}
function up(t) {
  t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0;
}
function fy(t) {
  t.resolveTargetDelta();
}
function my(t) {
  t.calcProjection();
}
function py(t) {
  t.resetSkewAndRotation();
}
function vy(t) {
  t.removeLeadSnapshot();
}
function cp(t, e, n) {
  t.translate = Xe(e.translate, 0, n), t.scale = Xe(e.scale, 1, n), t.origin = e.origin, t.originPoint = e.originPoint;
}
function dp(t, e, n, a) {
  t.min = Xe(e.min, n.min, a), t.max = Xe(e.max, n.max, a);
}
function gy(t, e, n, a) {
  dp(t.x, e.x, n.x, a), dp(t.y, e.y, n.y, a);
}
function yy(t) {
  return t.animationValues && t.animationValues.opacityExit !== void 0;
}
const wy = {
  duration: 0.45,
  ease: [0.4, 0, 0.1, 1]
}, hp = (t) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t), fp = hp("applewebkit/") && !hp("chrome/") ? Math.round : Qr;
function mp(t) {
  t.min = fp(t.min), t.max = fp(t.max);
}
function xy(t) {
  mp(t.x), mp(t.y);
}
function Q2(t, e, n) {
  return t === "position" || t === "preserve-aspect" && !Fg(rp(e), rp(n), 0.2);
}
function by(t) {
  return t !== t.root && t.scroll?.wasRoot;
}
const Sy = X2({
  attachResizeListener: (t, e) => Qs(t, "resize", e),
  measureScroll: () => ({
    x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
    y: document.documentElement.scrollTop || document.body?.scrollTop || 0
  }),
  checkIsScrollRoot: () => !0
}), wc = {
  current: void 0
}, Z2 = X2({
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
}), hd = V.createContext({
  transformPagePoint: (t) => t,
  isStatic: !1,
  reducedMotion: "never"
});
function pp(t, e) {
  if (typeof t == "function")
    return t(e);
  t != null && (t.current = e);
}
function ky(...t) {
  return (e) => {
    let n = !1;
    const a = t.map((o) => {
      const l = pp(o, e);
      return !n && typeof l == "function" && (n = !0), l;
    });
    if (n)
      return () => {
        for (let o = 0; o < a.length; o++) {
          const l = a[o];
          typeof l == "function" ? l() : pp(t[o], null);
        }
      };
  };
}
function Ey(...t) {
  return V.useCallback(ky(...t), t);
}
class Cy extends V.Component {
  getSnapshotBeforeUpdate(e) {
    const n = this.props.childRef.current;
    if (zo(n) && e.isPresent && !this.props.isPresent && this.props.pop !== !1) {
      const a = n.offsetParent, o = zo(a) && a.offsetWidth || 0, l = zo(a) && a.offsetHeight || 0, c = getComputedStyle(n), d = this.props.sizeRef.current;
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
function Ty({ children: t, isPresent: e, anchorX: n, anchorY: a, root: o, pop: l }) {
  const c = V.useId(), d = V.useRef(null), m = V.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: "ltr"
  }), { nonce: v } = V.useContext(hd), y = l !== !1 ? t.props?.ref ?? t?.ref : void 0, w = Ey(d, y);
  return V.useInsertionEffect(() => {
    const { width: S, height: E, top: M, left: z, right: A, bottom: j, direction: q } = m.current;
    if (e || l === !1 || !d.current || !S || !E)
      return;
    const _ = q === "rtl", H = n === "left" ? _ ? `right: ${A}` : `left: ${z}` : _ ? `left: ${z}` : `right: ${A}`, Z = a === "bottom" ? `bottom: ${j}` : `top: ${M}`;
    d.current.dataset.motionPopId = c;
    const ee = document.createElement("style");
    v && (ee.nonce = v);
    const L = o ?? document.head;
    return L.appendChild(ee), ee.sheet && ee.sheet.insertRule(`
          [data-motion-pop-id="${c}"] {
            position: absolute !important;
            width: ${S}px !important;
            height: ${E}px !important;
            ${H}px !important;
            ${Z}px !important;
          }
        `), () => {
      d.current?.removeAttribute("data-motion-pop-id"), L.contains(ee) && L.removeChild(ee);
    };
  }, [e]), zn.jsx(Cy, { isPresent: e, childRef: d, sizeRef: m, pop: l, children: l === !1 ? t : V.cloneElement(t, { ref: w }) });
}
const My = ({ children: t, initial: e, isPresent: n, onExitComplete: a, custom: o, presenceAffectsLayout: l, mode: c, anchorX: d, anchorY: m, root: v }) => {
  const y = V1(Ry), w = V.useId(), S = V.useRef(n), E = V.useRef(a);
  _s(() => {
    S.current = n, E.current = a;
  });
  let M = !0, z = V.useMemo(() => (M = !1, {
    id: w,
    initial: e,
    isPresent: n,
    custom: o,
    onExitComplete: (A) => {
      y.set(A, !0);
      for (const j of y.values())
        if (!j)
          return;
      a && a();
    },
    register: (A) => (y.set(A, !1), () => {
      y.delete(A), !S.current && !y.size && E.current?.();
    })
  }), [n, y, a]);
  return l && M && (z = { ...z }), V.useMemo(() => {
    y.forEach((A, j) => y.set(j, !1));
  }, [n]), V.useEffect(() => {
    !n && !y.size && a && a();
  }, [n]), t = zn.jsx(Ty, { pop: c === "popLayout", isPresent: n, anchorX: d, anchorY: m, root: v, children: t }), zn.jsx(Jo.Provider, { value: z, children: t });
};
function Ry() {
  return /* @__PURE__ */ new Map();
}
function J2(t = !0) {
  const e = V.useContext(Jo);
  if (e === null)
    return [!0, null];
  const { isPresent: n, onExitComplete: a, register: o } = e, l = V.useId();
  V.useEffect(() => {
    if (t)
      return o(l);
  }, [t]);
  const c = V.useCallback(() => t && a && a(l), [l, a, t]);
  return !n && a ? [!1, c] : [!0];
}
const Bs = (t) => t.key || "";
function vp(t) {
  const e = [];
  return V.Children.forEach(t, (n) => {
    V.isValidElement(n) && e.push(n);
  }), e;
}
const di = ({ children: t, custom: e, initial: n = !0, onExitComplete: a, presenceAffectsLayout: o = !0, mode: l = "sync", propagate: c = !1, anchorX: d = "left", anchorY: m = "top", root: v }) => {
  const [y, w] = J2(c), S = V.useMemo(() => vp(t), [t]), E = c && !y ? [] : S.map(Bs), M = V.useRef(!0), z = V1(() => /* @__PURE__ */ new Map()), A = V.useRef(/* @__PURE__ */ new Set()), [j, q] = V.useState(S), [_, H] = V.useState(S);
  _s(() => {
    c && !y && !_.length && w?.();
  }, [y, c, _.length, w]), _s(() => {
    M.current = !1;
    for (let L = 0; L < _.length; L++) {
      const O = Bs(_[L]);
      E.includes(O) ? (z.delete(O), A.current.delete(O)) : z.get(O) !== !0 && z.set(O, !1);
    }
  }, [_, E.length, E.join("-")]);
  const Z = [];
  if (S !== j) {
    let L = [...S], O = 0;
    for (const ae of _) {
      const le = E.indexOf(Bs(ae));
      le === -1 ? (L.splice(O++, 0, ae), Z.push(ae)) : O = le + Z.length + 1;
    }
    return Z.every((ae) => z.get(Bs(ae))) ? L = S : l === "wait" && (L = Z), H(vp(L)), q(S), null;
  }
  const { forceRender: ee } = V.useContext(F1);
  return zn.jsx(zn.Fragment, { children: _.map((L) => {
    const O = Bs(L), ae = c && !y ? !1 : S === _ || E.includes(O), le = () => {
      if (A.current.has(O))
        return;
      if (z.has(O))
        A.current.add(O), z.set(O, !0);
      else
        return;
      let ze = !0;
      z.forEach((Te) => {
        Te || (ze = !1);
      }), ze && (ee?.(), q([]), c && w?.(), a && a());
    };
    return zn.jsx(My, { isPresent: ae, initial: !M.current || n ? void 0 : !1, custom: e, presenceAffectsLayout: o, mode: l, root: v, onExitComplete: ae ? void 0 : le, anchorX: d, anchorY: m, children: L }, O);
  }) });
}, e5 = V.createContext({ strict: !1 }), gp = {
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
let yp = !1;
function Ay() {
  if (yp)
    return;
  const t = {};
  for (const e in gp)
    t[e] = {
      isEnabled: (n) => gp[e].some((a) => !!n[a])
    };
  B2(t), yp = !0;
}
function t5() {
  return Ay(), Cg();
}
function zy(t) {
  const e = t5();
  for (const n in t)
    e[n] = {
      ...e[n],
      ...t[n]
    };
  B2(e);
}
const il = /* @__PURE__ */ V.createContext({});
function Dy(t, e) {
  if (nl(t)) {
    const { initial: n, animate: a } = t;
    return {
      initial: n === !1 || Ks(n) ? n : void 0,
      animate: Ks(a) ? a : void 0
    };
  }
  return t.inherit !== !1 ? e : {};
}
function Py(t) {
  const { initial: e, animate: n } = Dy(t, V.useContext(il));
  return V.useMemo(() => ({ initial: e, animate: n }), [wp(e), wp(n)]);
}
function wp(t) {
  return Array.isArray(t) ? t.join(" ") : t;
}
const fd = () => ({
  style: {},
  transform: {},
  transformOrigin: {},
  vars: {}
});
function r5(t, e, n) {
  for (const a in e)
    !Vt(e[a]) && !V2(a, n) && (t[a] = e[a]);
}
function Ny({ transformTemplate: t }, e) {
  return V.useMemo(() => {
    const n = fd();
    return od(n, e, t), Object.assign({}, n.vars, n.style);
  }, [e]);
}
function Ly(t, e) {
  const n = t.style || {}, a = {};
  return r5(a, n, t), Object.assign(a, Ny(t, e)), a;
}
function Iy(t, e) {
  const n = {}, a = Ly(t, e);
  return t.drag && t.dragListener !== !1 && (n.draggable = !1, a.userSelect = a.WebkitUserSelect = a.WebkitTouchCallout = "none", a.touchAction = t.drag === !0 ? "none" : `pan-${t.drag === "x" ? "y" : "x"}`), t.tabIndex === void 0 && (t.onTap || t.onTapStart || t.whileTap) && (n.tabIndex = 0), n.style = a, n;
}
const n5 = () => ({
  ...fd(),
  attrs: {}
});
function By(t, e, n, a) {
  const o = V.useMemo(() => {
    const l = n5();
    return C2(l, e, q2(a), t.transformTemplate, t.style), {
      ...l.attrs,
      style: { ...l.style }
    };
  }, [e]);
  if (t.style) {
    const l = {};
    r5(l, t.style, t), o.style = { ...l, ...o.style };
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
function Ko(t) {
  return t.startsWith("while") || t.startsWith("drag") && t !== "draggable" || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || Oy.has(t);
}
function Fy(t, e) {
  return t.startsWith("on") ? !Ko(t) : e?.(t) ?? !Ko(t);
}
function Vy(t, e, n, a) {
  const o = {};
  for (const l in t)
    l === "values" && typeof t.values == "object" || Vt(t[l]) || (Fy(l, a) || n === !0 && Ko(l) || !e && !Ko(l) || // If trying to use native HTML drag events, forward drag listeners
    t.draggable && l.startsWith("onDrag")) && (o[l] = t[l]);
  return o;
}
const jy = [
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
function md(t) {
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
      !!(jy.indexOf(t) > -1 || /**
       * If it contains a capital letter, it's an SVG component
       */
      /[A-Z]/u.test(t))
    )
  );
}
function qy(t, e, n, { latestValues: a }, o, l = !1, c, d) {
  const v = (c ?? md(t) ? By : Iy)(e, a, o, t), y = Vy(e, typeof t == "string", l, d), w = t !== V.Fragment ? { ...y, ...v, ref: n } : {}, { children: S } = e, E = V.useMemo(() => Vt(S) ? S.get() : S, [S]);
  return V.createElement(t, {
    ...w,
    children: E
  });
}
function $y({ scrapeMotionValuesFromProps: t, createRenderState: e }, n, a, o) {
  return {
    latestValues: Hy(n, a, o, t),
    renderState: e()
  };
}
function Hy(t, e, n, a) {
  const o = {}, l = a(t, {});
  for (const S in l)
    o[S] = Bo(l[S]);
  let { initial: c, animate: d } = t;
  const m = nl(t), v = L2(t);
  e && v && !m && t.inherit !== !1 && (c === void 0 && (c = e.initial), d === void 0 && (d = e.animate));
  let y = n ? n.initial === !1 : !1;
  y = y || c === !1;
  const w = y ? d : c;
  if (w && typeof w != "boolean" && !rl(w)) {
    const S = Array.isArray(w) ? w : [w];
    for (let E = 0; E < S.length; E++) {
      const M = g2(t, S[E]);
      if (M) {
        const { transitionEnd: z, transition: A, ...j } = M;
        for (const q in j) {
          let _ = j[q];
          if (Array.isArray(_)) {
            const H = y ? _.length - 1 : 0;
            _ = _[H];
          }
          _ !== null && (o[q] = _);
        }
        for (const q in z)
          o[q] = z[q];
      }
    }
  }
  return o;
}
const i5 = (t) => (e, n) => {
  const a = V.useContext(il), o = V.useContext(Jo), l = () => $y(t, e, a, o);
  return n ? l() : V1(l);
}, _y = /* @__PURE__ */ i5({
  scrapeMotionValuesFromProps: dd,
  createRenderState: fd
}), Uy = /* @__PURE__ */ i5({
  scrapeMotionValuesFromProps: $2,
  createRenderState: n5
}), Wy = Symbol.for("motionComponentSymbol");
function Gy(t, e, n) {
  const a = V.useRef(n);
  V.useInsertionEffect(() => {
    a.current = n;
  });
  const o = V.useRef(null);
  return V.useCallback((l) => {
    l && t.onMount?.(l), e && (l ? e.mount(l) : e.unmount());
    const c = a.current;
    if (typeof c == "function")
      if (l) {
        const d = c(l);
        typeof d == "function" && (o.current = d);
      } else o.current ? (o.current(), o.current = null) : c(l);
    else c && (c.current = l);
  }, [e]);
}
const a5 = V.createContext({});
function Ra(t) {
  return t && typeof t == "object" && Object.prototype.hasOwnProperty.call(t, "current");
}
function Yy(t, e, n, a, o, l) {
  const { visualElement: c } = V.useContext(il), d = V.useContext(e5), m = V.useContext(Jo), v = V.useContext(hd), y = v.reducedMotion, w = v.skipAnimations, S = V.useRef(null), E = V.useRef(!1);
  a = a || d.renderer, !S.current && a && (S.current = a(t, {
    visualState: e,
    parent: c,
    props: n,
    presenceContext: m,
    blockInitialAnimation: m ? m.initial === !1 : !1,
    reducedMotionConfig: y,
    skipAnimations: w,
    isSVG: l
  }), E.current && S.current && (S.current.manuallyAnimateOnMount = !0));
  const M = S.current, z = V.useContext(a5);
  M && !M.projection && o && (M.type === "html" || M.type === "svg") && Ky(S.current, n, o, z);
  const A = V.useRef(!1);
  V.useInsertionEffect(() => {
    M && A.current && M.update(n, m);
  });
  const j = n[x2], q = V.useRef(!!j && typeof window < "u" && !window.MotionHandoffIsComplete?.(j) && window.MotionHasOptimisedAnimation?.(j));
  return _s(() => {
    !E.current || !M || (M.animationState?.animateChanges(), M.enteringChildren = void 0);
  }, []), _s(() => {
    E.current = !0, M && (A.current = !0, window.MotionIsMounted = !0, M.updateFeatures(), M.scheduleRenderMicrotask(), q.current && M.animationState && M.animationState.animateChanges());
  }), V.useEffect(() => {
    M && (!q.current && M.animationState && M.animationState.animateChanges(), q.current && (queueMicrotask(() => {
      window.MotionHandoffMarkAsComplete?.(j);
    }), q.current = !1), M.enteringChildren = void 0);
  }), M;
}
function Ky(t, e, n, a) {
  const { layoutId: o, layout: l, drag: c, dragConstraints: d, layoutScroll: m, layoutRoot: v, layoutAnchor: y, layoutCrossfade: w } = e;
  t.projection = new n(t.latestValues, e["data-framer-portal-id"] ? void 0 : s5(t.parent)), t.projection.setOptions({
    layoutId: o,
    layout: l,
    alwaysMeasureLayout: !!c || d && Ra(d),
    visualElement: t,
    /**
     * TODO: Update options in an effect. This could be tricky as it'll be too late
     * to update by the time layout animations run.
     * We also need to fix this safeToRemove by linking it up to the one returned by usePresence,
     * ensuring it gets called if there's no potential layout animations.
     *
     */
    animationType: typeof l == "string" ? l : "both",
    initialPromotionConfig: a,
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
function xc(t, { forwardMotionProps: e = !1, type: n } = {}, a, o) {
  a && zy(a);
  const l = n ? n === "svg" : md(t), c = l ? Uy : _y;
  function d(v, y) {
    let w;
    const S = {
      ...V.useContext(hd),
      ...v,
      layoutId: Xy(v)
    }, { isStatic: E, isValidProp: M } = S, z = Py(v), A = c(v, E);
    if (!E && typeof window < "u") {
      Qy();
      const j = Zy(S);
      w = j.MeasureLayout, z.visualElement = Yy(t, A, S, o, j.ProjectionNode, l);
    }
    return zn.jsxs(il.Provider, { value: z, children: [w && z.visualElement ? zn.jsx(w, { visualElement: z.visualElement, ...S }) : null, qy(t, v, Gy(A, z.visualElement, y), A, E, e, l, M)] });
  }
  d.displayName = `motion.${typeof t == "string" ? t : `create(${t.displayName ?? t.name ?? ""})`}`;
  const m = V.forwardRef(d);
  return m[Wy] = t, m;
}
function Xy({ layoutId: t }) {
  const e = V.useContext(F1).id;
  return e && t !== void 0 ? e + "-" + t : t;
}
function Qy(t, e) {
  V.useContext(e5).strict;
}
function Zy(t) {
  const e = t5(), { drag: n, layout: a } = e;
  if (!n && !a)
    return {};
  const o = { ...n, ...a };
  return {
    MeasureLayout: n?.isEnabled(t) || a?.isEnabled(t) ? o.MeasureLayout : void 0,
    ProjectionNode: o.ProjectionNode
  };
}
function Jy(t, e) {
  if (typeof Proxy > "u")
    return xc;
  const n = /* @__PURE__ */ new Map(), a = (l, c) => xc(l, c, t, e), o = (l, c) => a(l, c);
  return new Proxy(o, {
    /**
     * Called when `motion` is referenced with a prop: `motion.div`, `motion.input` etc.
     * The prop name is passed through as `key` and we can use that to generate a `motion`
     * DOM component with that name.
     */
    get: (l, c) => c === "create" ? a : (n.has(c) || n.set(c, xc(c, void 0, t, e)), n.get(c))
  });
}
const e9 = (t, e) => e.isSVG ?? md(t) ? new zg(e) : new Rg(e, {
  allowProjection: t !== V.Fragment
});
class t9 extends wi {
  /**
   * We dynamically generate the AnimationState manager as it contains a reference
   * to the underlying animation library. We only want to load that if we load this,
   * so people can optionally code split it out using the `m` component.
   */
  constructor(e) {
    super(e), e.animationState || (e.animationState = Pg(e));
  }
  updateAnimationControlsSubscription() {
    const { animate: e } = this.node.getProps();
    rl(e) && (this.unmountControls = e.subscribe(this.node));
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
let r9 = 0;
class n9 extends wi {
  constructor() {
    super(...arguments), this.id = r9++;
  }
  update() {
    const { presenceContext: e, prevPresenceContext: n, animationState: a } = this.node;
    if (!e || !a)
      return;
    const { isPresent: o, onExitComplete: l } = e, c = n?.isPresent;
    if (o === c)
      return;
    if (o && c === !1) {
      if (this.exit === !0) {
        const { initial: m } = this.node.getProps();
        if (m && !Array.isArray(m)) {
          const { transition: v, transitionEnd: y, ...w } = Qi(this.node, m) || {};
          for (const S in w)
            this.node.getValue(S)?.jump(w[S]);
        }
        this.node.blockInitialAnimation = !1, a.reset(), a.animateChanges();
      } else
        a.setActive("exit", !1);
      this.exit = void 0;
      return;
    }
    const d = this.exit = a.setActive("exit", !o);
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
const i9 = {
  animation: {
    Feature: t9
  },
  exit: {
    Feature: n9
  }
};
function al(t) {
  return {
    point: {
      x: t.pageX,
      y: t.pageY
    }
  };
}
const a9 = (t) => (e) => ud(e) && t(e, al(e));
function $s(t, e, n, a) {
  return Qs(t, e, a9(n), a);
}
const o5 = ({ current: t }) => t ? t.ownerDocument.defaultView : null, xp = (t, e) => Math.abs(t - e);
function s9(t, e) {
  const n = xp(t.x, e.x), a = xp(t.y, e.y);
  return Math.sqrt(n ** 2 + a ** 2);
}
const bp = /* @__PURE__ */ new Set(["auto", "scroll"]);
class l5 {
  constructor(e, n, { transformPagePoint: a, contextWindow: o = window, dragSnapToOrigin: l = !1, distanceThreshold: c = 3, element: d } = {}) {
    if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (M) => {
      this.handleScroll(M.target);
    }, this.onWindowScroll = () => {
      this.handleScroll(window);
    }, this.updatePoint = () => {
      if (!(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      this.hasPendingMove = !1, this.lastRawMoveEventInfo && (this.lastMoveEventInfo = go(this.lastRawMoveEventInfo, this.transformPagePoint));
      const M = bc(this.lastMoveEventInfo, this.history), z = this.startEvent !== null, A = s9(M.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
      if (!z && !A)
        return;
      const { point: j } = M;
      this.history.push({ ...j, timestamp: Ft.now() });
      const { onStart: q, onMove: _ } = this.handlers;
      z || (q && q(this.lastMoveEvent, M), this.startEvent = this.lastMoveEvent), _ && _(this.lastMoveEvent, M);
    }, this.handlePointerMove = (M, z) => {
      this.lastMoveEvent = M, this.lastRawMoveEventInfo = z, this.lastMoveEventInfo = go(z, this.transformPagePoint), this.hasPendingMove = !0, et.update(this.updatePoint, !0);
    }, this.handlePointerUp = (M, z) => {
      this.hasPendingMove && this.updatePoint(), this.end();
      const { onEnd: A, onSessionEnd: j, resumeAnimation: q } = this.handlers;
      if ((this.dragSnapToOrigin || !this.startEvent) && q && q(), !(this.lastMoveEvent && this.lastMoveEventInfo))
        return;
      const _ = bc(M.type === "pointercancel" ? this.lastMoveEventInfo : go(z, this.transformPagePoint), this.history);
      this.startEvent && A && A(M, _), j && j(M, _);
    }, !ud(e))
      return;
    this.dragSnapToOrigin = l, this.handlers = n, this.transformPagePoint = a, this.distanceThreshold = c, this.contextWindow = o || window;
    const m = al(e), v = go(m, this.transformPagePoint), { point: y } = v, { timestamp: w } = Ct;
    this.history = [{ ...y, timestamp: w }];
    const { onSessionStart: S } = n;
    S && S(e, bc(v, this.history));
    const E = { passive: !0, capture: !0 };
    this.removeListeners = n0($s(this.contextWindow, "pointermove", this.handlePointerMove, E), $s(this.contextWindow, "pointerup", this.handlePointerUp, E), $s(this.contextWindow, "pointercancel", this.handlePointerUp, E)), d && this.startScrollTracking(d);
  }
  /**
   * Start tracking scroll on ancestors and window.
   */
  startScrollTracking(e) {
    let n = e.parentElement;
    for (; n; ) {
      const a = getComputedStyle(n);
      (bp.has(a.overflowX) || bp.has(a.overflowY)) && this.scrollPositions.set(n, {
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
    const a = e === window, o = a ? { x: window.scrollX, y: window.scrollY } : {
      x: e.scrollLeft,
      y: e.scrollTop
    }, l = { x: o.x - n.x, y: o.y - n.y };
    l.x === 0 && l.y === 0 || (a ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += l.x, this.lastMoveEventInfo.point.y += l.y) : this.history.length > 0 && (this.history[0].x -= l.x, this.history[0].y -= l.y), this.scrollPositions.set(e, o), et.update(this.updatePoint, !0));
  }
  updateHandlers(e) {
    this.handlers = e;
  }
  end() {
    this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), mi(this.updatePoint);
  }
}
function go(t, e) {
  return e ? { point: e(t.point) } : t;
}
function Sp(t, e) {
  return { x: t.x - e.x, y: t.y - e.y };
}
function bc({ point: t }, e) {
  return {
    point: t,
    delta: Sp(t, u5(e)),
    offset: Sp(t, o9(e)),
    velocity: l9(e, 0.1)
  };
}
function o9(t) {
  return t[0];
}
function u5(t) {
  return t[t.length - 1];
}
function l9(t, e) {
  if (t.length < 2)
    return { x: 0, y: 0 };
  let n = t.length - 1, a = null;
  const o = u5(t);
  for (; n >= 0 && (a = t[n], !(o.timestamp - a.timestamp > /* @__PURE__ */ Or(e))); )
    n--;
  if (!a)
    return { x: 0, y: 0 };
  a === t[0] && t.length > 2 && o.timestamp - a.timestamp > /* @__PURE__ */ Or(e) * 2 && (a = t[1]);
  const l = /* @__PURE__ */ Ir(o.timestamp - a.timestamp);
  if (l === 0)
    return { x: 0, y: 0 };
  const c = {
    x: (o.x - a.x) / l,
    y: (o.y - a.y) / l
  };
  return c.x === 1 / 0 && (c.x = 0), c.y === 1 / 0 && (c.y = 0), c;
}
function u9(t, { min: e, max: n }, a) {
  return e !== void 0 && t < e ? t = a ? Xe(e, t, a.min) : Math.max(t, e) : n !== void 0 && t > n && (t = a ? Xe(n, t, a.max) : Math.min(t, n)), t;
}
function kp(t, e, n) {
  return {
    min: e !== void 0 ? t.min + e : void 0,
    max: n !== void 0 ? t.max + n - (t.max - t.min) : void 0
  };
}
function c9(t, { top: e, left: n, bottom: a, right: o }) {
  return {
    x: kp(t.x, n, o),
    y: kp(t.y, e, a)
  };
}
function Ep(t, e) {
  let n = e.min - t.min, a = e.max - t.max;
  return e.max - e.min < t.max - t.min && ([n, a] = [a, n]), { min: n, max: a };
}
function d9(t, e) {
  return {
    x: Ep(t.x, e.x),
    y: Ep(t.y, e.y)
  };
}
function h9(t, e) {
  let n = 0.5;
  const a = Zt(t), o = Zt(e);
  return o > a ? n = /* @__PURE__ */ Us(e.min, e.max - a, t.min) : a > o && (n = /* @__PURE__ */ Us(t.min, t.max - o, e.min)), Ln(0, 1, n);
}
function f9(t, e) {
  const n = {};
  return e.min !== void 0 && (n.min = e.min - t.min), e.max !== void 0 && (n.max = e.max - t.min), n;
}
const h1 = 0.35;
function m9(t = h1) {
  return t === !1 ? t = 0 : t === !0 && (t = h1), {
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
const p9 = /* @__PURE__ */ new WeakMap();
class v9 {
  constructor(e) {
    this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = { x: 0, y: 0 }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Et(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e;
  }
  start(e, { snapToCursor: n = !1, distanceThreshold: a } = {}) {
    const { presenceContext: o } = this.visualElement;
    if (o && o.isPresent === !1)
      return;
    const l = (w) => {
      n && this.snapToCursor(w), this.stopAnimation();
    }, c = (w, S) => {
      const { drag: E, dragPropagation: M, onDragStart: z } = this.getProps();
      if (E && !M && (this.openDragLock && this.openDragLock(), this.openDragLock = ng(E), !this.openDragLock))
        return;
      this.latestPointerEvent = w, this.latestPanInfo = S, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), an((j) => {
        let q = this.getAxisMotionValue(j).get() || 0;
        if (un.test(q)) {
          const { projection: _ } = this.visualElement;
          if (_ && _.layout) {
            const H = _.layout.layoutBox[j];
            H && (q = Zt(H) * (parseFloat(q) / 100));
          }
        }
        this.originPoint[j] = q;
      }), z && et.update(() => z(w, S), !1, !0), a1(this.visualElement, "transform");
      const { animationState: A } = this.visualElement;
      A && A.setActive("whileDrag", !0);
    }, d = (w, S) => {
      this.latestPointerEvent = w, this.latestPanInfo = S;
      const { dragPropagation: E, dragDirectionLock: M, onDirectionLock: z, onDrag: A } = this.getProps();
      if (!E && !this.openDragLock)
        return;
      const { offset: j } = S;
      if (M && this.currentDirection === null) {
        this.currentDirection = y9(j), this.currentDirection !== null && z && z(this.currentDirection);
        return;
      }
      this.updateAxis("x", S.point, j), this.updateAxis("y", S.point, j), this.visualElement.render(), A && et.update(() => A(w, S), !1, !0);
    }, m = (w, S) => {
      this.latestPointerEvent = w, this.latestPanInfo = S, this.stop(w, S), this.latestPointerEvent = null, this.latestPanInfo = null;
    }, v = () => {
      const { dragSnapToOrigin: w } = this.getProps();
      (w || this.constraints) && this.startAnimation({ x: 0, y: 0 });
    }, { dragSnapToOrigin: y } = this.getProps();
    this.panSession = new l5(e, {
      onSessionStart: l,
      onStart: c,
      onMove: d,
      onSessionEnd: m,
      resumeAnimation: v
    }, {
      transformPagePoint: this.visualElement.getTransformPagePoint(),
      dragSnapToOrigin: y,
      distanceThreshold: a,
      contextWindow: o5(this.visualElement),
      element: this.visualElement.current
    });
  }
  /**
   * @internal
   */
  stop(e, n) {
    const a = e || this.latestPointerEvent, o = n || this.latestPanInfo, l = this.isDragging;
    if (this.cancel(), !l || !o || !a)
      return;
    const { velocity: c } = o;
    this.startAnimation(c);
    const { onDragEnd: d } = this.getProps();
    d && et.postRender(() => d(a, o));
  }
  /**
   * @internal
   */
  cancel() {
    this.isDragging = !1;
    const { projection: e, animationState: n } = this.visualElement;
    e && (e.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: a } = this.getProps();
    !a && this.openDragLock && (this.openDragLock(), this.openDragLock = null), n && n.setActive("whileDrag", !1);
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
  updateAxis(e, n, a) {
    const { drag: o } = this.getProps();
    if (!a || !yo(e, o, this.currentDirection))
      return;
    const l = this.getAxisMotionValue(e);
    let c = this.originPoint[e] + a[e];
    this.constraints && this.constraints[e] && (c = u9(c, this.constraints[e], this.elastic[e])), l.set(c);
  }
  resolveConstraints() {
    const { dragConstraints: e, dragElastic: n } = this.getProps(), a = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, o = this.constraints;
    e && Ra(e) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : e && a ? this.constraints = c9(a.layoutBox, e) : this.constraints = !1, this.elastic = m9(n), o !== this.constraints && !Ra(e) && a && this.constraints && !this.hasMutatedConstraints && an((l) => {
      this.constraints !== !1 && this.getAxisMotionValue(l) && (this.constraints[l] = f9(a.layoutBox[l], this.constraints[l]));
    });
  }
  resolveRefConstraints() {
    const { dragConstraints: e, onMeasureDragConstraints: n } = this.getProps();
    if (!e || !Ra(e))
      return !1;
    const a = e.current, { projection: o } = this.visualElement;
    if (!o || !o.layout)
      return !1;
    o.root && (o.root.scroll = void 0, o.root.updateScroll());
    const l = rg(a, o.root, this.visualElement.getTransformPagePoint());
    let c = d9(o.layout.layoutBox, l);
    if (n) {
      const d = n(J8(c));
      this.hasMutatedConstraints = !!d, d && (c = T2(d));
    }
    return c;
  }
  startAnimation(e) {
    const { drag: n, dragMomentum: a, dragElastic: o, dragTransition: l, dragSnapToOrigin: c, onDragTransitionEnd: d } = this.getProps(), m = this.constraints || {}, v = an((y) => {
      if (!yo(y, n, this.currentDirection))
        return;
      let w = m && m[y] || {};
      (c === !0 || c === y) && (w = { min: 0, max: 0 });
      const S = o ? 200 : 1e6, E = o ? 40 : 1e7, M = {
        type: "inertia",
        velocity: a ? e[y] : 0,
        bounceStiffness: S,
        bounceDamping: E,
        timeConstant: 750,
        restDelta: 1,
        restSpeed: 10,
        ...l,
        ...w
      };
      return this.startAxisValueAnimation(y, M);
    });
    return Promise.all(v).then(d);
  }
  startAxisValueAnimation(e, n) {
    const a = this.getAxisMotionValue(e);
    return a1(this.visualElement, e), a.start(nd(e, a, 0, n, this.visualElement, !1));
  }
  stopAnimation() {
    an((e) => this.getAxisMotionValue(e).stop());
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
    const { drag: a } = this.getProps(), o = { x: e, y: n }, l = this.visualElement.getTransformPagePoint()?.(o) || o, c = this.visualElement.measureViewportBox();
    an((d) => {
      if (!yo(d, a, this.currentDirection))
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
    const { drag: e, dragConstraints: n } = this.getProps(), { projection: a } = this.visualElement;
    if (!Ra(n) || !a || !this.constraints)
      return;
    this.stopAnimation();
    const o = this.constraints, l = { x: 0, y: 0 };
    an((d) => {
      const m = this.getAxisMotionValue(d).get();
      l[d] = h9({ min: m, max: m }, o[d]);
    });
    const { transformTemplate: c } = this.visualElement.getProps();
    this.visualElement.current.style.transform = c ? c({}, "") : "none", a.root && a.root.updateScroll(), a.updateLayout(), this.constraints = !1, this.resolveConstraints(), an((d) => {
      const m = this.getAxisMotionValue(d);
      if (!yo(d, e, null) || !m.get())
        return;
      const { min: v, max: y } = this.constraints[d];
      m.set(Xe(v, y, l[d]));
    }), this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current)
      return;
    p9.set(this.visualElement, this);
    const e = this.visualElement.current, n = $s(e, "pointerdown", (v) => {
      const { drag: y, dragListener: w = !0 } = this.getProps(), S = v.target, E = S !== e && ug(S);
      y && w && !E && this.start(v);
    });
    let a;
    const o = () => {
      const { dragConstraints: v } = this.getProps();
      Ra(v) && v.current && (this.constraints = this.resolveRefConstraints(), a || (a = g9(e, v.current, () => this.scalePositionWithinConstraints())));
    }, { projection: l } = this.visualElement, c = l.addEventListener("measure", o);
    l && !l.layout && (l.root && l.root.updateScroll(), l.updateLayout()), et.read(o);
    const d = Qs(window, "resize", () => this.scalePositionWithinConstraints()), m = l.addEventListener("didUpdate", (({ delta: v, hasLayoutChanged: y }) => {
      this.isDragging && y && (an((w) => {
        const S = this.getAxisMotionValue(w);
        S && (this.originPoint[w] += v[w].translate, S.set(S.get() + v[w].translate));
      }), this.visualElement.render());
    }));
    return () => {
      d(), n(), c(), m && m(), a && a();
    };
  }
  getProps() {
    const e = this.visualElement.getProps(), { drag: n = !1, dragDirectionLock: a = !1, dragPropagation: o = !1, dragConstraints: l = !1, dragElastic: c = h1, dragMomentum: d = !0 } = e;
    return {
      ...e,
      drag: n,
      dragDirectionLock: a,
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
function g9(t, e, n) {
  const a = Vm(t, Mp(n)), o = Vm(e, Mp(n));
  return () => {
    a(), o();
  };
}
function yo(t, e, n) {
  return (e === !0 || e === t) && (n === null || n === t);
}
function y9(t, e = 10) {
  let n = null;
  return Math.abs(t.y) > e ? n = "y" : Math.abs(t.x) > e && (n = "x"), n;
}
class w9 extends wi {
  constructor(e) {
    super(e), this.removeGroupControls = Qr, this.removeListeners = Qr, this.controls = new v9(e);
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
const Sc = (t) => (e, n) => {
  t && et.update(() => t(e, n), !1, !0);
};
class x9 extends wi {
  constructor() {
    super(...arguments), this.removePointerDownListener = Qr;
  }
  onPointerDown(e) {
    this.session = new l5(e, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: o5(this.node)
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: e, onPanStart: n, onPan: a, onPanEnd: o } = this.node.getProps();
    return {
      onSessionStart: Sc(e),
      onStart: Sc(n),
      onMove: Sc(a),
      onEnd: (l, c) => {
        delete this.session, o && et.postRender(() => o(l, c));
      }
    };
  }
  mount() {
    this.removePointerDownListener = $s(this.node.current, "pointerdown", (e) => this.onPointerDown(e));
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let kc = !1;
class b9 extends V.Component {
  /**
   * This only mounts projection nodes for components that
   * need measuring, we might want to do it for all components
   * in order to incorporate transforms
   */
  componentDidMount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: a, layoutId: o } = this.props, { projection: l } = e;
    l && (n.group && n.group.add(l), a && a.register && o && a.register(l), kc && l.root.didUpdate(), l.addEventListener("animationComplete", () => {
      this.safeToRemove();
    }), l.setOptions({
      ...l.options,
      layoutDependency: this.props.layoutDependency,
      onExitComplete: () => this.safeToRemove()
    })), Oo.hasEverUpdated = !0;
  }
  getSnapshotBeforeUpdate(e) {
    const { layoutDependency: n, visualElement: a, drag: o, isPresent: l } = this.props, { projection: c } = a;
    return c && (c.isPresent = l, e.layoutDependency !== n && c.setOptions({
      ...c.options,
      layoutDependency: n
    }), kc = !0, o || e.layoutDependency !== n || n === void 0 || e.isPresent !== l ? c.willUpdate() : this.safeToRemove(), e.isPresent !== l && (l ? c.promote() : c.relegate() || et.postRender(() => {
      const d = c.getStack();
      (!d || !d.members.length) && this.safeToRemove();
    }))), null;
  }
  componentDidUpdate() {
    const { visualElement: e, layoutAnchor: n } = this.props, { projection: a } = e;
    a && (a.options.layoutAnchor = n, a.root.didUpdate(), ld.postRender(() => {
      !a.currentAnimation && a.isLead() && this.safeToRemove();
    }));
  }
  componentWillUnmount() {
    const { visualElement: e, layoutGroup: n, switchLayoutGroup: a } = this.props, { projection: o } = e;
    kc = !0, o && (o.scheduleCheckAfterUnmount(), n && n.group && n.group.remove(o), a && a.deregister && a.deregister(o));
  }
  safeToRemove() {
    const { safeToRemove: e } = this.props;
    e && e();
  }
  render() {
    return null;
  }
}
function c5(t) {
  const [e, n] = J2(), a = V.useContext(F1);
  return zn.jsx(b9, { ...t, layoutGroup: a, switchLayoutGroup: V.useContext(a5), isPresent: e, safeToRemove: n });
}
const S9 = {
  pan: {
    Feature: x9
  },
  drag: {
    Feature: w9,
    ProjectionNode: Z2,
    MeasureLayout: c5
  }
};
function Rp(t, e, n) {
  const { props: a } = t;
  t.animationState && a.whileHover && t.animationState.setActive("whileHover", n === "Start");
  const o = "onHover" + n, l = a[o];
  l && et.postRender(() => l(e, al(e)));
}
class k9 extends wi {
  mount() {
    const { current: e } = this.node;
    e && (this.unmount = ag(e, (n, a) => (Rp(this.node, a, "Start"), (o) => Rp(this.node, o, "End"))));
  }
  unmount() {
  }
}
class E9 extends wi {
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
    this.unmount = n0(Qs(this.node.current, "focus", () => this.onFocus()), Qs(this.node.current, "blur", () => this.onBlur()));
  }
  unmount() {
  }
}
function Ap(t, e, n) {
  const { props: a } = t;
  if (t.current instanceof HTMLButtonElement && t.current.disabled)
    return;
  t.animationState && a.whileTap && t.animationState.setActive("whileTap", n === "Start");
  const o = "onTap" + (n === "End" ? "" : n), l = a[o];
  l && et.postRender(() => l(e, al(e)));
}
class C9 extends wi {
  mount() {
    const { current: e } = this.node;
    if (!e)
      return;
    const { globalTapTarget: n, propagate: a } = this.node.props;
    this.unmount = dg(e, (o, l) => (Ap(this.node, l, "Start"), (c, { success: d }) => Ap(this.node, c, d ? "End" : "Cancel")), {
      useGlobalTarget: n,
      stopPropagation: a?.tap === !1
    });
  }
  unmount() {
  }
}
const f1 = /* @__PURE__ */ new WeakMap(), Ec = /* @__PURE__ */ new WeakMap(), T9 = (t) => {
  const e = f1.get(t.target);
  e && e(t);
}, M9 = (t) => {
  t.forEach(T9);
};
function R9({ root: t, ...e }) {
  const n = t || document;
  Ec.has(n) || Ec.set(n, {});
  const a = Ec.get(n), o = JSON.stringify(e);
  return a[o] || (a[o] = new IntersectionObserver(M9, { root: t, ...e })), a[o];
}
function A9(t, e, n) {
  const a = R9(e);
  return f1.set(t, n), a.observe(t), () => {
    f1.delete(t), a.unobserve(t);
  };
}
const z9 = {
  some: 0,
  all: 1
};
class D9 extends wi {
  constructor() {
    super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
  }
  startObserver() {
    this.stopObserver?.();
    const { viewport: e = {} } = this.node.getProps(), { root: n, margin: a, amount: o = "some", once: l } = e, c = {
      root: n ? n.current : void 0,
      rootMargin: a,
      threshold: typeof o == "number" ? o : z9[o]
    }, d = (m) => {
      const { isIntersecting: v } = m;
      if (this.isInView === v || (this.isInView = v, l && !v && this.hasEnteredView))
        return;
      v && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", v);
      const { onViewportEnter: y, onViewportLeave: w } = this.node.getProps(), S = v ? y : w;
      S && S(m);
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
    ["amount", "margin", "root"].some(P9(e, n)) && this.startObserver();
  }
  unmount() {
    this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
  }
}
function P9({ viewport: t = {} }, { viewport: e = {} } = {}) {
  return (n) => t[n] !== e[n];
}
const N9 = {
  inView: {
    Feature: D9
  },
  tap: {
    Feature: C9
  },
  focus: {
    Feature: E9
  },
  hover: {
    Feature: k9
  }
}, L9 = {
  layout: {
    ProjectionNode: Z2,
    MeasureLayout: c5
  }
}, I9 = {
  ...i9,
  ...N9,
  ...S9,
  ...L9
}, B9 = /* @__PURE__ */ Jy(I9, e9), yr = B9;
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
  for (const a of t) {
    if (a === "-" || a === "_" || a <= " ") {
      n = e.length > 0;
      continue;
    }
    e.length === 0 ? e += a.toLowerCase() : e += n ? a.toUpperCase() : a, n = !1;
  }
  return e;
};
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j9 = (t) => {
  const e = V9(t);
  return e.charAt(0).toUpperCase() + e.slice(1);
};
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m1 = (...t) => t.filter((e, n, a) => !!e && e.trim() !== "" && a.indexOf(e) === n).join(" ").trim();
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $i = {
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
function q9(t, e = {}) {
  const n = e.attributeNames ?? {}, a = (S) => n[S] ?? S, o = t.size ?? t.width ?? $i.width, l = t.size ?? t.height ?? $i.height, c = t.aliases?.filter((S) => typeof S == "string" && S.trim() !== "").map((S) => `lucide-${S}`) ?? [], d = [...t.name ? [`lucide-${t.name}`] : [], ...c], m = e.className?.split(" ").filter(Boolean) ?? [], v = e.includeDefaultClasses === !1 ? m1(...m) : m1("lucide", ...d, ...m), y = e.absoluteStrokeWidth ? Number(e.strokeWidth ?? $i["stroke-width"]) * Number(t.size ?? t.width ?? $i.width) / Number(e.size ?? e.width ?? $i.width) : e.strokeWidth ?? $i["stroke-width"];
  return [
    "svg",
    {
      ...Object.entries($i).reduce((S, [E, M]) => (S[a(E)] = M, S), {}),
      ..."color" in e && e.color && {
        [a("stroke")]: e.color
      },
      ..."size" in e && Cc(e.size) && {
        [a("width")]: e.size,
        [a("height")]: e.size
      },
      ..."width" in e && Cc(e.width) && {
        [a("width")]: e.width
      },
      ..."height" in e && Cc(e.height) && {
        [a("height")]: e.height
      },
      [a("stroke-width")]: y,
      ...v && {
        [a("class")]: v
      },
      [a("viewBox")]: `0 0 ${o} ${l}`,
      ...e.hasA11yProp === !1 ? {
        [a("aria-hidden")]: "true"
      } : {},
      ..."attributes" in e && e.attributes
    },
    t.node.map((S) => {
      const [E, M, z] = S, A = e.nonScalingStroke ? { [a("vector-effect")]: "non-scaling-stroke", ...M } : M;
      return z ? [E, A, z] : [E, A];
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
  return q9(t, {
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
const H9 = (t) => {
  for (const e in t)
    if (e.startsWith("aria-") || e === "role" || e === "title")
      return !0;
  return !1;
}, _9 = V.createContext({}), U9 = () => V.useContext(_9), W9 = V.forwardRef(
  ({
    color: t,
    size: e,
    width: n,
    height: a,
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
  }, S) => {
    const {
      size: E = 24,
      strokeWidth: M = 2,
      absoluteStrokeWidth: z = !1,
      nonScalingStroke: A = !1,
      color: j = "currentColor",
      className: q = ""
    } = U9() ?? {}, _ = !!m || H9(w), [H, Z, ee = []] = $9(y, {
      color: t ?? j,
      width: n ?? e ?? E,
      height: a ?? e ?? E,
      strokeWidth: o ?? M,
      absoluteStrokeWidth: l ?? z,
      nonScalingStroke: c ?? A,
      className: m1(q, d),
      hasA11yProp: _,
      attributes: w
    });
    return V.createElement(
      H,
      {
        ref: S,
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
function Oe(t, e = [], n = []) {
  const a = typeof t == "string" ? F9(t, e, n) : t, o = V.forwardRef(
    ({ className: l, ...c }, d) => V.createElement(W9, {
      ref: d,
      icon: a,
      className: l,
      ...c
    })
  );
  return a.name && (o.displayName = j9(a.name)), o;
}
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const d5 = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
d5.node;
const sl = Oe(d5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const h5 = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
h5.node;
const G9 = Oe(h5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const f5 = {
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
f5.node;
const zp = Oe(f5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m5 = {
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
m5.node;
const Dp = Oe(m5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p5 = {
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
p5.node;
const Y9 = Oe(p5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const v5 = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
v5.node;
const Pp = Oe(v5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const g5 = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
g5.node;
const K9 = Oe(g5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const y5 = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
y5.node;
const Np = Oe(y5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w5 = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
w5.node;
const X9 = Oe(w5);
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
const Tc = Oe(x5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b5 = {
  name: "circle-x",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "m9 9 6 6", key: "z0biqf" }]
  ],
  aliases: ["x-circle"]
};
b5.node;
const Q9 = Oe(b5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const S5 = {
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
S5.node;
const Z9 = Oe(S5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const k5 = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
k5.node;
const J9 = Oe(k5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const E5 = {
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
E5.node;
const Aa = Oe(E5);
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
const ew = Oe(C5);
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
const ol = Oe(T5);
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
const tw = Oe(M5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const R5 = {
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
R5.node;
const rw = Oe(R5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const A5 = {
  name: "mic",
  size: 24,
  node: [
    ["path", { d: "M12 19v3", key: "npa21l" }],
    ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
    ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }]
  ]
};
A5.node;
const nw = Oe(A5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z5 = {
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
z5.node;
const Lp = Oe(z5);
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
const iw = Oe(D5);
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
const Mc = Oe(P5);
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
const aw = Oe(N5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L5 = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
L5.node;
const sw = Oe(L5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const I5 = {
  name: "refresh-cw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]
};
I5.node;
const pd = Oe(I5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const B5 = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
B5.node;
const ow = Oe(B5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const O5 = {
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
O5.node;
const lw = Oe(O5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const F5 = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
F5.node;
const Ip = Oe(F5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const V5 = {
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
V5.node;
const wo = Oe(V5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j5 = {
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
j5.node;
const Bp = Oe(j5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const q5 = {
  name: "target",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]
};
q5.node;
const uw = Oe(q5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $5 = {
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
$5.node;
const p1 = Oe($5);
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
const _5 = Oe(H5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const U5 = {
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
U5.node;
const cw = Oe(U5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const W5 = {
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
W5.node;
const dw = Oe(W5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const G5 = {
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
G5.node;
const hw = Oe(G5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Y5 = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
Y5.node;
const Na = Oe(Y5);
/**
 * @license lucide-react v1.48.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const K5 = {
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
K5.node;
const Op = Oe(K5);
function cr(...t) {
  return t.filter(Boolean).join(" ");
}
class re extends Error {
  // The underlying error message without any context added.
  constructor(e, n) {
    var a = "KaTeX parse error: " + e, o, l, c = n && n.loc;
    if (c && c.start <= c.end) {
      var d = c.lexer.input;
      o = c.start, l = c.end, o === d.length ? a += " at end of input: " : a += " at position " + (o + 1) + ": ";
      var m = d.slice(o, l).replace(/[^]/g, "$&̲"), v;
      o > 15 ? v = "…" + d.slice(o - 15, o) : v = d.slice(0, o);
      var y;
      l + 15 < d.length ? y = d.slice(l, l + 15) + "…" : y = d.slice(l), a += v + m + y;
    }
    super(a), this.name = "ParseError", this.position = void 0, this.length = void 0, this.rawMessage = void 0, Object.setPrototypeOf(this, re.prototype), this.position = o, o != null && l != null && (this.length = l - o), this.rawMessage = e;
  }
}
var fw = /([A-Z])/g, mw = (t) => t.replace(fw, "-$1").toLowerCase(), pw = {
  "&": "&amp;",
  ">": "&gt;",
  "<": "&lt;",
  '"': "&quot;",
  "'": "&#x27;"
}, vw = /[&><"']/g, Ut = (t) => String(t).replace(vw, (e) => pw[e]), Fo = (t) => t.type === "ordgroup" || t.type === "color" ? t.body.length === 1 ? Fo(t.body[0]) : t : t.type === "font" ? Fo(t.body) : t, gw = /* @__PURE__ */ new Set(["mathord", "textord", "atom"]), In = (t) => gw.has(Fo(t).type), yw = (t) => {
  var e = /^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(t);
  return e ? e[2] !== ":" || !/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(e[1]) ? null : e[1].toLowerCase() : "_relative";
}, v1 = {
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
function ww(t) {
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
function xw(t) {
  if (Object.prototype.hasOwnProperty.call(t, "default") && t.default !== void 0)
    return t.default;
  var e = Array.isArray(t.type) ? t.type[0] : t.type;
  return ww(e);
}
function bw(t, e, n, a) {
  var o = Object.prototype.hasOwnProperty.call(n, e) ? n[e] : void 0, l = Object.prototype.hasOwnProperty.call(a, "processor") ? a.processor : void 0;
  t[e] = o !== void 0 ? l ? l(o) : o : xw(a);
}
class vd {
  constructor(e) {
    e === void 0 && (e = {}), this.displayMode = void 0, this.output = void 0, this.leqno = void 0, this.fleqn = void 0, this.throwOnError = void 0, this.errorColor = void 0, this.macros = void 0, this.minRuleThickness = void 0, this.colorIsTextColor = void 0, this.strict = void 0, this.trust = void 0, this.maxSize = void 0, this.maxExpand = void 0, this.globalGroup = void 0, e = e || {};
    for (var n of Object.keys(v1)) {
      var a = v1[n];
      a && bw(this, n, e, a);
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
      var n = yw(e.url);
      if (n == null)
        return !1;
      e.protocol = n;
    }
    var a = typeof this.trust == "function" ? this.trust(e) : this.trust;
    return !!a;
  }
}
class ui {
  constructor(e, n, a) {
    this.id = void 0, this.size = void 0, this.cramped = void 0, this.id = e, this.size = n, this.cramped = a;
  }
  /**
   * Get the style of a superscript given a base in the current style.
   */
  sup() {
    return on[Sw[this.id]];
  }
  /**
   * Get the style of a subscript given a base in the current style.
   */
  sub() {
    return on[kw[this.id]];
  }
  /**
   * Get the style of a fraction numerator given the fraction in the current
   * style.
   */
  fracNum() {
    return on[Ew[this.id]];
  }
  /**
   * Get the style of a fraction denominator given the fraction in the current
   * style.
   */
  fracDen() {
    return on[Cw[this.id]];
  }
  /**
   * Get the cramped version of a style (in particular, cramping a cramped style
   * doesn't change the style).
   */
  cramp() {
    return on[Tw[this.id]];
  }
  /**
   * Get a text or display version of this style.
   */
  text() {
    return on[Mw[this.id]];
  }
  /**
   * Return true if this style is tightly spaced (scriptstyle/scriptscriptstyle)
   */
  isTight() {
    return this.size >= 2;
  }
}
var gd = 0, Xo = 1, Ia = 2, Dn = 3, Zs = 4, Br = 5, Oa = 6, Jt = 7, on = [new ui(gd, 0, !1), new ui(Xo, 0, !0), new ui(Ia, 1, !1), new ui(Dn, 1, !0), new ui(Zs, 2, !1), new ui(Br, 2, !0), new ui(Oa, 3, !1), new ui(Jt, 3, !0)], Sw = [Zs, Br, Zs, Br, Oa, Jt, Oa, Jt], kw = [Br, Br, Br, Br, Jt, Jt, Jt, Jt], Ew = [Ia, Dn, Zs, Br, Oa, Jt, Oa, Jt], Cw = [Dn, Dn, Br, Br, Jt, Jt, Jt, Jt], Tw = [Xo, Xo, Dn, Dn, Br, Br, Jt, Jt], Mw = [gd, Xo, Ia, Dn, Ia, Dn, Ia, Dn], Ae = {
  DISPLAY: on[gd],
  TEXT: on[Ia],
  SCRIPT: on[Zs],
  SCRIPTSCRIPT: on[Oa]
}, g1 = [{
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
function Rw(t) {
  for (var e = 0; e < g1.length; e++)
    for (var n = g1[e], a = 0; a < n.blocks.length; a++) {
      var o = n.blocks[a];
      if (t >= o[0] && t <= o[1])
        return n.name;
    }
  return null;
}
var Vo = [];
g1.forEach((t) => t.blocks.forEach((e) => Vo.push(...e)));
function X5(t) {
  for (var e = 0; e < Vo.length; e += 2)
    if (t >= Vo[e] && t <= Vo[e + 1])
      return !0;
  return !1;
}
var Tt = (t) => t + " " + t, Ta = 80, Aw = function(e, n) {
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
}, zw = function(e, n) {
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
}, Dw = function(e, n) {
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
}, Pw = function(e, n) {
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
}, Nw = function(e, n) {
  return "M473," + (2713 + e + n) + `
c339.3,-1799.3,509.3,-2700,510,-2702 l` + e / 5.298 + " -" + e + `
c3.3,-7.3,9.3,-11,18,-11 H400000v` + (40 + e) + `H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM` + (1001 + e) + " " + n + "h400000v" + (40 + e) + "H1017.7z";
}, Lw = function(e) {
  var n = e / 2;
  return "M400000 " + e + " H0 L" + n + " 0 l65 45 L145 " + (e - 80) + " H400000z";
}, Iw = function(e, n, a) {
  var o = a - 54 - n - e;
  return "M702 " + (e + n) + "H400000" + (40 + e) + `
H742v` + o + `l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 ` + n + "H400000v" + (40 + e) + "H742z";
}, Bw = function(e, n, a) {
  n = 1e3 * n;
  var o = "";
  switch (e) {
    case "sqrtMain":
      o = Aw(n, Ta);
      break;
    case "sqrtSize1":
      o = zw(n, Ta);
      break;
    case "sqrtSize2":
      o = Dw(n, Ta);
      break;
    case "sqrtSize3":
      o = Pw(n, Ta);
      break;
    case "sqrtSize4":
      o = Nw(n, Ta);
      break;
    case "sqrtTall":
      o = Iw(n, Ta, a);
  }
  return o;
}, Ow = function(e, n) {
  switch (e) {
    case "⎜":
      return Tt("M291 0 H417 V" + n + " H291z");
    case "∣":
      return Tt("M145 0 H188 V" + n + " H145z");
    case "∥":
      return Tt("M145 0 H188 V" + n + " H145z") + Tt("M367 0 H410 V" + n + " H367z");
    case "⎟":
      return Tt("M457 0 H583 V" + n + " H457z");
    case "⎢":
      return Tt("M319 0 H403 V" + n + " H319z");
    case "⎥":
      return Tt("M263 0 H347 V" + n + " H263z");
    case "⎪":
      return Tt("M384 0 H504 V" + n + " H384z");
    case "⏐":
      return Tt("M312 0 H355 V" + n + " H312z");
    case "‖":
      return Tt("M257 0 H300 V" + n + " H257z") + Tt("M478 0 H521 V" + n + " H478z");
    default:
      return "";
  }
}, Fp = {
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
  leftlinesegment: Tt("M40 281 V428 H0 V94 H40 V241 H400000 v40z"),
  leftbracketunder: Tt("M0 0 h120 V290 H399995 v120 H0z"),
  leftbracketover: Tt("M0 440 h120 V150 H399995 v-120 H0z"),
  leftmapsto: Tt("M40 281 V448H0V74H40V241H400000v40z"),
  // tofrom is from glyph U+21C4 in font KaTeX AMS Regular
  leftToFrom: `M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,
  longequal: Tt("M0 50 h400000 v40H0z m0 194h40000v40H0z"),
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
  rightlinesegment: Tt("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"),
  rightbracketunder: Tt("M399995 0 h-120 V290 H0 v120 H400000z"),
  rightbracketover: Tt("M399995 440 h-120 V150 H0 v-120 H399995z"),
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
}, Fw = function(e, n) {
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
function Vw(t) {
  return "toText" in t;
}
class $a {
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
      if (Vw(e))
        return e.toText();
      throw new Error("Expected MathDomNode with toText, got " + e.constructor.name);
    }).join("");
  }
}
var y1 = {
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
}, jw = {
  ex: !0,
  em: !0,
  mu: !0
}, Q5 = function(e) {
  return typeof e != "string" && (e = e.unit), e in y1 || e in jw || e === "ex";
}, ht = function(e, n) {
  var a;
  if (e.unit in y1)
    a = y1[e.unit] / n.fontMetrics().ptPerEm / n.sizeMultiplier;
  else if (e.unit === "mu")
    a = n.fontMetrics().cssEmPerMu;
  else {
    var o;
    if (n.style.isTight() ? o = n.havingStyle(n.style.text()) : o = n, e.unit === "ex")
      a = o.fontMetrics().xHeight;
    else if (e.unit === "em")
      a = o.fontMetrics().quad;
    else
      throw new re("Invalid unit: '" + e.unit + "'");
    o !== n && (a *= o.sizeMultiplier / n.sizeMultiplier);
  }
  return Math.min(e.number * a, n.maxSize);
}, se = function(e) {
  return +e.toFixed(4) + "em";
}, pi = function(e) {
  return e.filter((n) => n).join(" ");
}, yd = function(e) {
  var n = "";
  for (var a of Object.keys(e)) {
    var o = e[a];
    o !== void 0 && (n += mw(a) + ":" + o + ";");
  }
  return n;
}, Z5 = function(e, n, a) {
  if (this.classes = e || [], this.attributes = {}, this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = a || {}, n) {
    n.style.isTight() && this.classes.push("mtight");
    var o = n.getColor();
    o && (this.style.color = o);
  }
}, J5 = function(e) {
  var n = document.createElement(e);
  n.className = pi(this.classes), Object.assign(n.style, this.style);
  for (var a of Object.keys(this.attributes))
    n.setAttribute(a, this.attributes[a]);
  for (var o = 0; o < this.children.length; o++)
    n.appendChild(this.children[o].toNode());
  return n;
}, qw = /[\s"'>/=\x00-\x1f]/, e3 = function(e) {
  var n = "<" + e;
  this.classes.length && (n += ' class="' + Ut(pi(this.classes)) + '"');
  var a = yd(this.style);
  a && (n += ' style="' + Ut(a) + '"');
  for (var o of Object.keys(this.attributes)) {
    if (qw.test(o))
      throw new re("Invalid attribute name '" + o + "'");
    n += " " + o + '="' + Ut(this.attributes[o]) + '"';
  }
  n += ">";
  for (var l = 0; l < this.children.length; l++)
    n += this.children[l].toMarkup();
  return n += "</" + e + ">", n;
};
class Ha {
  constructor(e, n, a, o) {
    this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.width = void 0, this.maxFontSize = void 0, this.style = void 0, this.italic = void 0, Z5.call(this, e, a, o), this.children = n || [];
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
    return J5.call(this, "span");
  }
  toMarkup() {
    return e3.call(this, "span");
  }
}
class ll {
  constructor(e, n, a, o) {
    this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, Z5.call(this, n, o), this.children = a || [], this.setAttribute("href", e);
  }
  setAttribute(e, n) {
    this.attributes[e] = n;
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    return J5.call(this, "a");
  }
  toMarkup() {
    return e3.call(this, "a");
  }
}
class $w {
  constructor(e, n, a) {
    this.src = void 0, this.alt = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.alt = n, this.src = e, this.classes = ["mord"], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = a;
  }
  hasClass(e) {
    return this.classes.includes(e);
  }
  toNode() {
    var e = document.createElement("img");
    return e.src = this.src, e.alt = this.alt, e.className = "mord", Object.assign(e.style, this.style), e;
  }
  toMarkup() {
    var e = '<img src="' + Ut(this.src) + '"' + (' alt="' + Ut(this.alt) + '"'), n = yd(this.style);
    return n && (e += ' style="' + Ut(n) + '"'), e += "'/>", e;
  }
}
var Hw = {
  î: "ı̂",
  ï: "ı̈",
  í: "ı́",
  // 'ī': '\u0131\u0304', // enable when we add Extended Latin
  ì: "ı̀"
};
class br {
  constructor(e, n, a, o, l, c, d, m) {
    this.text = void 0, this.height = void 0, this.depth = void 0, this.italic = void 0, this.skew = void 0, this.width = void 0, this.maxFontSize = void 0, this.classes = void 0, this.style = void 0, this.text = e, this.height = n || 0, this.depth = a || 0, this.italic = o || 0, this.skew = l || 0, this.width = c || 0, this.classes = d || [], this.style = m || {}, this.maxFontSize = 0;
    var v = Rw(this.text.charCodeAt(0));
    v && this.classes.push(v + "_fallback"), /[îïíì]/.test(this.text) && (this.text = Hw[this.text]);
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
    return this.italic > 0 && (n = document.createElement("span"), n.style.marginRight = se(this.italic)), this.classes.length > 0 && (n = n || document.createElement("span"), n.className = pi(this.classes)), Object.keys(this.style).length > 0 && (n = n || document.createElement("span"), Object.assign(n.style, this.style)), n ? (n.appendChild(e), n) : e;
  }
  /**
   * Creates markup for a symbol node.
   */
  toMarkup() {
    var e = !1, n = "<span";
    this.classes.length && (e = !0, n += ' class="', n += Ut(pi(this.classes)), n += '"');
    var a = "";
    this.italic > 0 && (a += "margin-right:" + se(this.italic) + ";"), a += yd(this.style), a && (e = !0, n += ' style="' + Ut(a) + '"');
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
    for (var a of Object.keys(this.attributes))
      n.setAttribute(a, this.attributes[a]);
    for (var o = 0; o < this.children.length; o++)
      n.appendChild(this.children[o].toNode());
    return n;
  }
  toMarkup() {
    var e = '<svg xmlns="http://www.w3.org/2000/svg"';
    for (var n of Object.keys(this.attributes))
      e += " " + n + '="' + Ut(this.attributes[n]) + '"';
    e += ">";
    for (var a = 0; a < this.children.length; a++)
      e += this.children[a].toMarkup();
    return e += "</svg>", e;
  }
}
class vi {
  constructor(e, n) {
    this.pathName = void 0, this.alternate = void 0, this.pathName = e, this.alternate = n;
  }
  toNode() {
    var e = "http://www.w3.org/2000/svg", n = document.createElementNS(e, "path");
    return this.alternate ? n.setAttribute("d", this.alternate) : n.setAttribute("d", Fp[this.pathName]), n;
  }
  toMarkup() {
    return this.alternate ? '<path d="' + Ut(this.alternate) + '"/>' : '<path d="' + Ut(Fp[this.pathName]) + '"/>';
  }
}
class w1 {
  constructor(e) {
    this.attributes = void 0, this.attributes = e || {};
  }
  toNode() {
    var e = "http://www.w3.org/2000/svg", n = document.createElementNS(e, "line");
    for (var a of Object.keys(this.attributes))
      n.setAttribute(a, this.attributes[a]);
    return n;
  }
  toMarkup() {
    var e = "<line";
    for (var n of Object.keys(this.attributes))
      e += " " + n + '="' + Ut(this.attributes[n]) + '"';
    return e += "/>", e;
  }
}
function _w(t) {
  if (t instanceof br)
    return t;
  throw new Error("Expected symbolNode but got " + String(t) + ".");
}
function Uw(t) {
  if (t instanceof Ha)
    return t;
  throw new Error("Expected span<HtmlDomNode> but got " + String(t) + ".");
}
var Ww = (t) => t instanceof Ha || t instanceof ll || t instanceof $a, ln = {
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
}, Rc = {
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
}, Vp = {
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
function Gw(t, e) {
  ln[t] = e;
}
function wd(t, e, n) {
  if (!ln[e])
    throw new Error("Font metrics not found for font: " + e + ".");
  var a = t.charCodeAt(0), o = ln[e][a];
  if (!o && t[0] in Vp && (a = Vp[t[0]].charCodeAt(0), o = ln[e][a]), !o && n === "text" && X5(a) && (o = ln[e][77]), o)
    return {
      depth: o[0],
      height: o[1],
      italic: o[2],
      skew: o[3],
      width: o[4]
    };
}
var Ac = {};
function Yw(t) {
  var e;
  if (t >= 5 ? e = 0 : t >= 3 ? e = 1 : e = 2, !Ac[e]) {
    var n = Ac[e] = {
      cssEmPerMu: Rc.quad[e] / 18
    };
    for (var a of Object.keys(Rc))
      n[a] = Rc[a][e];
  }
  return Ac[e];
}
var ot = {
  math: {},
  text: {}
};
function f(t, e, n, a, o, l) {
  ot[t][o] = {
    font: e,
    group: n,
    replace: a
  }, l && a && (ot[t][a] = ot[t][o]);
}
var g = "math", Y = "text", x = "main", T = "ams", lt = "accent-token", de = "bin", er = "close", _a = "inner", Se = "mathord", bt = "op-token", Sr = "open", s0 = "punct", R = "rel", Bn = "spacing", P = "textord";
f(g, x, R, "≡", "\\equiv", !0);
f(g, x, R, "≺", "\\prec", !0);
f(g, x, R, "≻", "\\succ", !0);
f(g, x, R, "∼", "\\sim", !0);
f(g, x, R, "⊥", "\\perp");
f(g, x, R, "⪯", "\\preceq", !0);
f(g, x, R, "⪰", "\\succeq", !0);
f(g, x, R, "≃", "\\simeq", !0);
f(g, x, R, "∣", "\\mid", !0);
f(g, x, R, "≪", "\\ll", !0);
f(g, x, R, "≫", "\\gg", !0);
f(g, x, R, "≍", "\\asymp", !0);
f(g, x, R, "∥", "\\parallel");
f(g, x, R, "⋈", "\\bowtie", !0);
f(g, x, R, "⌣", "\\smile", !0);
f(g, x, R, "⊑", "\\sqsubseteq", !0);
f(g, x, R, "⊒", "\\sqsupseteq", !0);
f(g, x, R, "≐", "\\doteq", !0);
f(g, x, R, "⌢", "\\frown", !0);
f(g, x, R, "∋", "\\ni", !0);
f(g, x, R, "∝", "\\propto", !0);
f(g, x, R, "⊢", "\\vdash", !0);
f(g, x, R, "⊣", "\\dashv", !0);
f(g, x, R, "∋", "\\owns");
f(g, x, s0, ".", "\\ldotp");
f(g, x, s0, "⋅", "\\cdotp");
f(g, x, s0, "⋅", "·");
f(Y, x, P, "⋅", "·");
f(g, x, P, "#", "\\#");
f(Y, x, P, "#", "\\#");
f(g, x, P, "&", "\\&");
f(Y, x, P, "&", "\\&");
f(g, x, P, "ℵ", "\\aleph", !0);
f(g, x, P, "∀", "\\forall", !0);
f(g, x, P, "ℏ", "\\hbar", !0);
f(g, x, P, "∃", "\\exists", !0);
f(g, x, P, "∇", "\\nabla", !0);
f(g, x, P, "♭", "\\flat", !0);
f(g, x, P, "ℓ", "\\ell", !0);
f(g, x, P, "♮", "\\natural", !0);
f(g, x, P, "♣", "\\clubsuit", !0);
f(g, x, P, "℘", "\\wp", !0);
f(g, x, P, "♯", "\\sharp", !0);
f(g, x, P, "♢", "\\diamondsuit", !0);
f(g, x, P, "ℜ", "\\Re", !0);
f(g, x, P, "♡", "\\heartsuit", !0);
f(g, x, P, "ℑ", "\\Im", !0);
f(g, x, P, "♠", "\\spadesuit", !0);
f(g, x, P, "§", "\\S", !0);
f(Y, x, P, "§", "\\S");
f(g, x, P, "¶", "\\P", !0);
f(Y, x, P, "¶", "\\P");
f(g, x, P, "†", "\\dag");
f(Y, x, P, "†", "\\dag");
f(Y, x, P, "†", "\\textdagger");
f(g, x, P, "‡", "\\ddag");
f(Y, x, P, "‡", "\\ddag");
f(Y, x, P, "‡", "\\textdaggerdbl");
f(g, x, er, "⎱", "\\rmoustache", !0);
f(g, x, Sr, "⎰", "\\lmoustache", !0);
f(g, x, er, "⟯", "\\rgroup", !0);
f(g, x, Sr, "⟮", "\\lgroup", !0);
f(g, x, de, "∓", "\\mp", !0);
f(g, x, de, "⊖", "\\ominus", !0);
f(g, x, de, "⊎", "\\uplus", !0);
f(g, x, de, "⊓", "\\sqcap", !0);
f(g, x, de, "∗", "\\ast");
f(g, x, de, "⊔", "\\sqcup", !0);
f(g, x, de, "◯", "\\bigcirc", !0);
f(g, x, de, "∙", "\\bullet", !0);
f(g, x, de, "‡", "\\ddagger");
f(g, x, de, "≀", "\\wr", !0);
f(g, x, de, "⨿", "\\amalg");
f(g, x, de, "&", "\\And");
f(g, x, R, "⟵", "\\longleftarrow", !0);
f(g, x, R, "⇐", "\\Leftarrow", !0);
f(g, x, R, "⟸", "\\Longleftarrow", !0);
f(g, x, R, "⟶", "\\longrightarrow", !0);
f(g, x, R, "⇒", "\\Rightarrow", !0);
f(g, x, R, "⟹", "\\Longrightarrow", !0);
f(g, x, R, "↔", "\\leftrightarrow", !0);
f(g, x, R, "⟷", "\\longleftrightarrow", !0);
f(g, x, R, "⇔", "\\Leftrightarrow", !0);
f(g, x, R, "⟺", "\\Longleftrightarrow", !0);
f(g, x, R, "↦", "\\mapsto", !0);
f(g, x, R, "⟼", "\\longmapsto", !0);
f(g, x, R, "↗", "\\nearrow", !0);
f(g, x, R, "↩", "\\hookleftarrow", !0);
f(g, x, R, "↪", "\\hookrightarrow", !0);
f(g, x, R, "↘", "\\searrow", !0);
f(g, x, R, "↼", "\\leftharpoonup", !0);
f(g, x, R, "⇀", "\\rightharpoonup", !0);
f(g, x, R, "↙", "\\swarrow", !0);
f(g, x, R, "↽", "\\leftharpoondown", !0);
f(g, x, R, "⇁", "\\rightharpoondown", !0);
f(g, x, R, "↖", "\\nwarrow", !0);
f(g, x, R, "⇌", "\\rightleftharpoons", !0);
f(g, T, R, "≮", "\\nless", !0);
f(g, T, R, "", "\\@nleqslant");
f(g, T, R, "", "\\@nleqq");
f(g, T, R, "⪇", "\\lneq", !0);
f(g, T, R, "≨", "\\lneqq", !0);
f(g, T, R, "", "\\@lvertneqq");
f(g, T, R, "⋦", "\\lnsim", !0);
f(g, T, R, "⪉", "\\lnapprox", !0);
f(g, T, R, "⊀", "\\nprec", !0);
f(g, T, R, "⋠", "\\npreceq", !0);
f(g, T, R, "⋨", "\\precnsim", !0);
f(g, T, R, "⪹", "\\precnapprox", !0);
f(g, T, R, "≁", "\\nsim", !0);
f(g, T, R, "", "\\@nshortmid");
f(g, T, R, "∤", "\\nmid", !0);
f(g, T, R, "⊬", "\\nvdash", !0);
f(g, T, R, "⊭", "\\nvDash", !0);
f(g, T, R, "⋪", "\\ntriangleleft");
f(g, T, R, "⋬", "\\ntrianglelefteq", !0);
f(g, T, R, "⊊", "\\subsetneq", !0);
f(g, T, R, "", "\\@varsubsetneq");
f(g, T, R, "⫋", "\\subsetneqq", !0);
f(g, T, R, "", "\\@varsubsetneqq");
f(g, T, R, "≯", "\\ngtr", !0);
f(g, T, R, "", "\\@ngeqslant");
f(g, T, R, "", "\\@ngeqq");
f(g, T, R, "⪈", "\\gneq", !0);
f(g, T, R, "≩", "\\gneqq", !0);
f(g, T, R, "", "\\@gvertneqq");
f(g, T, R, "⋧", "\\gnsim", !0);
f(g, T, R, "⪊", "\\gnapprox", !0);
f(g, T, R, "⊁", "\\nsucc", !0);
f(g, T, R, "⋡", "\\nsucceq", !0);
f(g, T, R, "⋩", "\\succnsim", !0);
f(g, T, R, "⪺", "\\succnapprox", !0);
f(g, T, R, "≆", "\\ncong", !0);
f(g, T, R, "", "\\@nshortparallel");
f(g, T, R, "∦", "\\nparallel", !0);
f(g, T, R, "⊯", "\\nVDash", !0);
f(g, T, R, "⋫", "\\ntriangleright");
f(g, T, R, "⋭", "\\ntrianglerighteq", !0);
f(g, T, R, "", "\\@nsupseteqq");
f(g, T, R, "⊋", "\\supsetneq", !0);
f(g, T, R, "", "\\@varsupsetneq");
f(g, T, R, "⫌", "\\supsetneqq", !0);
f(g, T, R, "", "\\@varsupsetneqq");
f(g, T, R, "⊮", "\\nVdash", !0);
f(g, T, R, "⪵", "\\precneqq", !0);
f(g, T, R, "⪶", "\\succneqq", !0);
f(g, T, R, "", "\\@nsubseteqq");
f(g, T, de, "⊴", "\\unlhd");
f(g, T, de, "⊵", "\\unrhd");
f(g, T, R, "↚", "\\nleftarrow", !0);
f(g, T, R, "↛", "\\nrightarrow", !0);
f(g, T, R, "⇍", "\\nLeftarrow", !0);
f(g, T, R, "⇏", "\\nRightarrow", !0);
f(g, T, R, "↮", "\\nleftrightarrow", !0);
f(g, T, R, "⇎", "\\nLeftrightarrow", !0);
f(g, T, R, "△", "\\vartriangle");
f(g, T, P, "ℏ", "\\hslash");
f(g, T, P, "▽", "\\triangledown");
f(g, T, P, "◊", "\\lozenge");
f(g, T, P, "Ⓢ", "\\circledS");
f(g, T, P, "®", "\\circledR");
f(Y, T, P, "®", "\\circledR");
f(g, T, P, "∡", "\\measuredangle", !0);
f(g, T, P, "∄", "\\nexists");
f(g, T, P, "℧", "\\mho");
f(g, T, P, "Ⅎ", "\\Finv", !0);
f(g, T, P, "⅁", "\\Game", !0);
f(g, T, P, "‵", "\\backprime");
f(g, T, P, "▲", "\\blacktriangle");
f(g, T, P, "▼", "\\blacktriangledown");
f(g, T, P, "■", "\\blacksquare");
f(g, T, P, "⧫", "\\blacklozenge");
f(g, T, P, "★", "\\bigstar");
f(g, T, P, "∢", "\\sphericalangle", !0);
f(g, T, P, "∁", "\\complement", !0);
f(g, T, P, "ð", "\\eth", !0);
f(Y, x, P, "ð", "ð");
f(g, T, P, "╱", "\\diagup");
f(g, T, P, "╲", "\\diagdown");
f(g, T, P, "□", "\\square");
f(g, T, P, "□", "\\Box");
f(g, T, P, "◊", "\\Diamond");
f(g, T, P, "¥", "\\yen", !0);
f(Y, T, P, "¥", "\\yen", !0);
f(g, T, P, "✓", "\\checkmark", !0);
f(Y, T, P, "✓", "\\checkmark");
f(g, T, P, "ℶ", "\\beth", !0);
f(g, T, P, "ℸ", "\\daleth", !0);
f(g, T, P, "ℷ", "\\gimel", !0);
f(g, T, P, "ϝ", "\\digamma", !0);
f(g, T, P, "ϰ", "\\varkappa");
f(g, T, Sr, "┌", "\\@ulcorner", !0);
f(g, T, er, "┐", "\\@urcorner", !0);
f(g, T, Sr, "└", "\\@llcorner", !0);
f(g, T, er, "┘", "\\@lrcorner", !0);
f(g, T, R, "≦", "\\leqq", !0);
f(g, T, R, "⩽", "\\leqslant", !0);
f(g, T, R, "⪕", "\\eqslantless", !0);
f(g, T, R, "≲", "\\lesssim", !0);
f(g, T, R, "⪅", "\\lessapprox", !0);
f(g, T, R, "≊", "\\approxeq", !0);
f(g, T, de, "⋖", "\\lessdot");
f(g, T, R, "⋘", "\\lll", !0);
f(g, T, R, "≶", "\\lessgtr", !0);
f(g, T, R, "⋚", "\\lesseqgtr", !0);
f(g, T, R, "⪋", "\\lesseqqgtr", !0);
f(g, T, R, "≑", "\\doteqdot");
f(g, T, R, "≓", "\\risingdotseq", !0);
f(g, T, R, "≒", "\\fallingdotseq", !0);
f(g, T, R, "∽", "\\backsim", !0);
f(g, T, R, "⋍", "\\backsimeq", !0);
f(g, T, R, "⫅", "\\subseteqq", !0);
f(g, T, R, "⋐", "\\Subset", !0);
f(g, T, R, "⊏", "\\sqsubset", !0);
f(g, T, R, "≼", "\\preccurlyeq", !0);
f(g, T, R, "⋞", "\\curlyeqprec", !0);
f(g, T, R, "≾", "\\precsim", !0);
f(g, T, R, "⪷", "\\precapprox", !0);
f(g, T, R, "⊲", "\\vartriangleleft");
f(g, T, R, "⊴", "\\trianglelefteq");
f(g, T, R, "⊨", "\\vDash", !0);
f(g, T, R, "⊪", "\\Vvdash", !0);
f(g, T, R, "⌣", "\\smallsmile");
f(g, T, R, "⌢", "\\smallfrown");
f(g, T, R, "≏", "\\bumpeq", !0);
f(g, T, R, "≎", "\\Bumpeq", !0);
f(g, T, R, "≧", "\\geqq", !0);
f(g, T, R, "⩾", "\\geqslant", !0);
f(g, T, R, "⪖", "\\eqslantgtr", !0);
f(g, T, R, "≳", "\\gtrsim", !0);
f(g, T, R, "⪆", "\\gtrapprox", !0);
f(g, T, de, "⋗", "\\gtrdot");
f(g, T, R, "⋙", "\\ggg", !0);
f(g, T, R, "≷", "\\gtrless", !0);
f(g, T, R, "⋛", "\\gtreqless", !0);
f(g, T, R, "⪌", "\\gtreqqless", !0);
f(g, T, R, "≖", "\\eqcirc", !0);
f(g, T, R, "≗", "\\circeq", !0);
f(g, T, R, "≜", "\\triangleq", !0);
f(g, T, R, "∼", "\\thicksim");
f(g, T, R, "≈", "\\thickapprox");
f(g, T, R, "⫆", "\\supseteqq", !0);
f(g, T, R, "⋑", "\\Supset", !0);
f(g, T, R, "⊐", "\\sqsupset", !0);
f(g, T, R, "≽", "\\succcurlyeq", !0);
f(g, T, R, "⋟", "\\curlyeqsucc", !0);
f(g, T, R, "≿", "\\succsim", !0);
f(g, T, R, "⪸", "\\succapprox", !0);
f(g, T, R, "⊳", "\\vartriangleright");
f(g, T, R, "⊵", "\\trianglerighteq");
f(g, T, R, "⊩", "\\Vdash", !0);
f(g, T, R, "∣", "\\shortmid");
f(g, T, R, "∥", "\\shortparallel");
f(g, T, R, "≬", "\\between", !0);
f(g, T, R, "⋔", "\\pitchfork", !0);
f(g, T, R, "∝", "\\varpropto");
f(g, T, R, "◀", "\\blacktriangleleft");
f(g, T, R, "∴", "\\therefore", !0);
f(g, T, R, "∍", "\\backepsilon");
f(g, T, R, "▶", "\\blacktriangleright");
f(g, T, R, "∵", "\\because", !0);
f(g, T, R, "⋘", "\\llless");
f(g, T, R, "⋙", "\\gggtr");
f(g, T, de, "⊲", "\\lhd");
f(g, T, de, "⊳", "\\rhd");
f(g, T, R, "≂", "\\eqsim", !0);
f(g, x, R, "⋈", "\\Join");
f(g, T, R, "≑", "\\Doteq", !0);
f(g, T, de, "∔", "\\dotplus", !0);
f(g, T, de, "∖", "\\smallsetminus");
f(g, T, de, "⋒", "\\Cap", !0);
f(g, T, de, "⋓", "\\Cup", !0);
f(g, T, de, "⩞", "\\doublebarwedge", !0);
f(g, T, de, "⊟", "\\boxminus", !0);
f(g, T, de, "⊞", "\\boxplus", !0);
f(g, T, de, "⋇", "\\divideontimes", !0);
f(g, T, de, "⋉", "\\ltimes", !0);
f(g, T, de, "⋊", "\\rtimes", !0);
f(g, T, de, "⋋", "\\leftthreetimes", !0);
f(g, T, de, "⋌", "\\rightthreetimes", !0);
f(g, T, de, "⋏", "\\curlywedge", !0);
f(g, T, de, "⋎", "\\curlyvee", !0);
f(g, T, de, "⊝", "\\circleddash", !0);
f(g, T, de, "⊛", "\\circledast", !0);
f(g, T, de, "⋅", "\\centerdot");
f(g, T, de, "⊺", "\\intercal", !0);
f(g, T, de, "⋒", "\\doublecap");
f(g, T, de, "⋓", "\\doublecup");
f(g, T, de, "⊠", "\\boxtimes", !0);
f(g, T, R, "⇢", "\\dashrightarrow", !0);
f(g, T, R, "⇠", "\\dashleftarrow", !0);
f(g, T, R, "⇇", "\\leftleftarrows", !0);
f(g, T, R, "⇆", "\\leftrightarrows", !0);
f(g, T, R, "⇚", "\\Lleftarrow", !0);
f(g, T, R, "↞", "\\twoheadleftarrow", !0);
f(g, T, R, "↢", "\\leftarrowtail", !0);
f(g, T, R, "↫", "\\looparrowleft", !0);
f(g, T, R, "⇋", "\\leftrightharpoons", !0);
f(g, T, R, "↶", "\\curvearrowleft", !0);
f(g, T, R, "↺", "\\circlearrowleft", !0);
f(g, T, R, "↰", "\\Lsh", !0);
f(g, T, R, "⇈", "\\upuparrows", !0);
f(g, T, R, "↿", "\\upharpoonleft", !0);
f(g, T, R, "⇃", "\\downharpoonleft", !0);
f(g, x, R, "⊶", "\\origof", !0);
f(g, x, R, "⊷", "\\imageof", !0);
f(g, T, R, "⊸", "\\multimap", !0);
f(g, T, R, "↭", "\\leftrightsquigarrow", !0);
f(g, T, R, "⇉", "\\rightrightarrows", !0);
f(g, T, R, "⇄", "\\rightleftarrows", !0);
f(g, T, R, "↠", "\\twoheadrightarrow", !0);
f(g, T, R, "↣", "\\rightarrowtail", !0);
f(g, T, R, "↬", "\\looparrowright", !0);
f(g, T, R, "↷", "\\curvearrowright", !0);
f(g, T, R, "↻", "\\circlearrowright", !0);
f(g, T, R, "↱", "\\Rsh", !0);
f(g, T, R, "⇊", "\\downdownarrows", !0);
f(g, T, R, "↾", "\\upharpoonright", !0);
f(g, T, R, "⇂", "\\downharpoonright", !0);
f(g, T, R, "⇝", "\\rightsquigarrow", !0);
f(g, T, R, "⇝", "\\leadsto");
f(g, T, R, "⇛", "\\Rrightarrow", !0);
f(g, T, R, "↾", "\\restriction");
f(g, x, P, "‘", "`");
f(g, x, P, "$", "\\$");
f(Y, x, P, "$", "\\$");
f(Y, x, P, "$", "\\textdollar");
f(g, x, P, "%", "\\%");
f(Y, x, P, "%", "\\%");
f(g, x, P, "_", "\\_");
f(Y, x, P, "_", "\\_");
f(Y, x, P, "_", "\\textunderscore");
f(g, x, P, "∠", "\\angle", !0);
f(g, x, P, "∞", "\\infty", !0);
f(g, x, P, "′", "\\prime");
f(g, x, P, "△", "\\triangle");
f(g, x, P, "Γ", "\\Gamma", !0);
f(g, x, P, "Δ", "\\Delta", !0);
f(g, x, P, "Θ", "\\Theta", !0);
f(g, x, P, "Λ", "\\Lambda", !0);
f(g, x, P, "Ξ", "\\Xi", !0);
f(g, x, P, "Π", "\\Pi", !0);
f(g, x, P, "Σ", "\\Sigma", !0);
f(g, x, P, "Υ", "\\Upsilon", !0);
f(g, x, P, "Φ", "\\Phi", !0);
f(g, x, P, "Ψ", "\\Psi", !0);
f(g, x, P, "Ω", "\\Omega", !0);
f(g, x, P, "A", "Α");
f(g, x, P, "B", "Β");
f(g, x, P, "E", "Ε");
f(g, x, P, "Z", "Ζ");
f(g, x, P, "H", "Η");
f(g, x, P, "I", "Ι");
f(g, x, P, "K", "Κ");
f(g, x, P, "M", "Μ");
f(g, x, P, "N", "Ν");
f(g, x, P, "O", "Ο");
f(g, x, P, "P", "Ρ");
f(g, x, P, "T", "Τ");
f(g, x, P, "X", "Χ");
f(g, x, P, "¬", "\\neg", !0);
f(g, x, P, "¬", "\\lnot");
f(g, x, P, "⊤", "\\top");
f(g, x, P, "⊥", "\\bot");
f(g, x, P, "∅", "\\emptyset");
f(g, T, P, "∅", "\\varnothing");
f(g, x, Se, "α", "\\alpha", !0);
f(g, x, Se, "β", "\\beta", !0);
f(g, x, Se, "γ", "\\gamma", !0);
f(g, x, Se, "δ", "\\delta", !0);
f(g, x, Se, "ϵ", "\\epsilon", !0);
f(g, x, Se, "ζ", "\\zeta", !0);
f(g, x, Se, "η", "\\eta", !0);
f(g, x, Se, "θ", "\\theta", !0);
f(g, x, Se, "ι", "\\iota", !0);
f(g, x, Se, "κ", "\\kappa", !0);
f(g, x, Se, "λ", "\\lambda", !0);
f(g, x, Se, "μ", "\\mu", !0);
f(g, x, Se, "ν", "\\nu", !0);
f(g, x, Se, "ξ", "\\xi", !0);
f(g, x, Se, "ο", "\\omicron", !0);
f(g, x, Se, "π", "\\pi", !0);
f(g, x, Se, "ρ", "\\rho", !0);
f(g, x, Se, "σ", "\\sigma", !0);
f(g, x, Se, "τ", "\\tau", !0);
f(g, x, Se, "υ", "\\upsilon", !0);
f(g, x, Se, "ϕ", "\\phi", !0);
f(g, x, Se, "χ", "\\chi", !0);
f(g, x, Se, "ψ", "\\psi", !0);
f(g, x, Se, "ω", "\\omega", !0);
f(g, x, Se, "ε", "\\varepsilon", !0);
f(g, x, Se, "ϑ", "\\vartheta", !0);
f(g, x, Se, "ϖ", "\\varpi", !0);
f(g, x, Se, "ϱ", "\\varrho", !0);
f(g, x, Se, "ς", "\\varsigma", !0);
f(g, x, Se, "φ", "\\varphi", !0);
f(g, x, de, "∗", "*", !0);
f(g, x, de, "+", "+");
f(g, x, de, "−", "-", !0);
f(g, x, de, "⋅", "\\cdot", !0);
f(g, x, de, "∘", "\\circ", !0);
f(g, x, de, "÷", "\\div", !0);
f(g, x, de, "±", "\\pm", !0);
f(g, x, de, "×", "\\times", !0);
f(g, x, de, "∩", "\\cap", !0);
f(g, x, de, "∪", "\\cup", !0);
f(g, x, de, "∖", "\\setminus", !0);
f(g, x, de, "∧", "\\land");
f(g, x, de, "∨", "\\lor");
f(g, x, de, "∧", "\\wedge", !0);
f(g, x, de, "∨", "\\vee", !0);
f(g, x, P, "√", "\\surd");
f(g, x, Sr, "⟨", "\\langle", !0);
f(g, x, Sr, "∣", "\\lvert");
f(g, x, Sr, "∥", "\\lVert");
f(g, x, er, "?", "?");
f(g, x, er, "!", "!");
f(g, x, er, "⟩", "\\rangle", !0);
f(g, x, er, "∣", "\\rvert");
f(g, x, er, "∥", "\\rVert");
f(g, x, R, "=", "=");
f(g, x, R, ":", ":");
f(g, x, R, "≈", "\\approx", !0);
f(g, x, R, "≅", "\\cong", !0);
f(g, x, R, "≥", "\\ge");
f(g, x, R, "≥", "\\geq", !0);
f(g, x, R, "←", "\\gets");
f(g, x, R, ">", "\\gt", !0);
f(g, x, R, "∈", "\\in", !0);
f(g, x, R, "", "\\@not");
f(g, x, R, "⊂", "\\subset", !0);
f(g, x, R, "⊃", "\\supset", !0);
f(g, x, R, "⊆", "\\subseteq", !0);
f(g, x, R, "⊇", "\\supseteq", !0);
f(g, T, R, "⊈", "\\nsubseteq", !0);
f(g, T, R, "⊉", "\\nsupseteq", !0);
f(g, x, R, "⊨", "\\models");
f(g, x, R, "←", "\\leftarrow", !0);
f(g, x, R, "≤", "\\le");
f(g, x, R, "≤", "\\leq", !0);
f(g, x, R, "<", "\\lt", !0);
f(g, x, R, "→", "\\rightarrow", !0);
f(g, x, R, "→", "\\to");
f(g, T, R, "≱", "\\ngeq", !0);
f(g, T, R, "≰", "\\nleq", !0);
f(g, x, Bn, " ", "\\ ");
f(g, x, Bn, " ", "\\space");
f(g, x, Bn, " ", "\\nobreakspace");
f(Y, x, Bn, " ", "\\ ");
f(Y, x, Bn, " ", " ");
f(Y, x, Bn, " ", "\\space");
f(Y, x, Bn, " ", "\\nobreakspace");
f(g, x, Bn, "", "\\nobreak");
f(g, x, Bn, "", "\\allowbreak");
f(g, x, s0, ",", ",");
f(g, x, s0, ";", ";");
f(g, T, de, "⊼", "\\barwedge", !0);
f(g, T, de, "⊻", "\\veebar", !0);
f(g, x, de, "⊙", "\\odot", !0);
f(g, x, de, "⊕", "\\oplus", !0);
f(g, x, de, "⊗", "\\otimes", !0);
f(g, x, P, "∂", "\\partial", !0);
f(g, x, de, "⊘", "\\oslash", !0);
f(g, T, de, "⊚", "\\circledcirc", !0);
f(g, T, de, "⊡", "\\boxdot", !0);
f(g, x, de, "△", "\\bigtriangleup");
f(g, x, de, "▽", "\\bigtriangledown");
f(g, x, de, "†", "\\dagger");
f(g, x, de, "⋄", "\\diamond");
f(g, x, de, "⋆", "\\star");
f(g, x, de, "◃", "\\triangleleft");
f(g, x, de, "▹", "\\triangleright");
f(g, x, Sr, "{", "\\{");
f(Y, x, P, "{", "\\{");
f(Y, x, P, "{", "\\textbraceleft");
f(g, x, er, "}", "\\}");
f(Y, x, P, "}", "\\}");
f(Y, x, P, "}", "\\textbraceright");
f(g, x, Sr, "{", "\\lbrace");
f(g, x, er, "}", "\\rbrace");
f(g, x, Sr, "[", "\\lbrack", !0);
f(Y, x, P, "[", "\\lbrack", !0);
f(g, x, er, "]", "\\rbrack", !0);
f(Y, x, P, "]", "\\rbrack", !0);
f(g, x, Sr, "(", "\\lparen", !0);
f(g, x, er, ")", "\\rparen", !0);
f(Y, x, P, "<", "\\textless", !0);
f(Y, x, P, ">", "\\textgreater", !0);
f(g, x, Sr, "⌊", "\\lfloor", !0);
f(g, x, er, "⌋", "\\rfloor", !0);
f(g, x, Sr, "⌈", "\\lceil", !0);
f(g, x, er, "⌉", "\\rceil", !0);
f(g, x, P, "\\", "\\backslash");
f(g, x, P, "∣", "|");
f(g, x, P, "∣", "\\vert");
f(Y, x, P, "|", "\\textbar", !0);
f(g, x, P, "∥", "\\|");
f(g, x, P, "∥", "\\Vert");
f(Y, x, P, "∥", "\\textbardbl");
f(Y, x, P, "~", "\\textasciitilde");
f(Y, x, P, "\\", "\\textbackslash");
f(Y, x, P, "^", "\\textasciicircum");
f(g, x, R, "↑", "\\uparrow", !0);
f(g, x, R, "⇑", "\\Uparrow", !0);
f(g, x, R, "↓", "\\downarrow", !0);
f(g, x, R, "⇓", "\\Downarrow", !0);
f(g, x, R, "↕", "\\updownarrow", !0);
f(g, x, R, "⇕", "\\Updownarrow", !0);
f(g, x, bt, "∐", "\\coprod");
f(g, x, bt, "⋁", "\\bigvee");
f(g, x, bt, "⋀", "\\bigwedge");
f(g, x, bt, "⨄", "\\biguplus");
f(g, x, bt, "⋂", "\\bigcap");
f(g, x, bt, "⋃", "\\bigcup");
f(g, x, bt, "∫", "\\int");
f(g, x, bt, "∫", "\\intop");
f(g, x, bt, "∬", "\\iint");
f(g, x, bt, "∭", "\\iiint");
f(g, x, bt, "∏", "\\prod");
f(g, x, bt, "∑", "\\sum");
f(g, x, bt, "⨂", "\\bigotimes");
f(g, x, bt, "⨁", "\\bigoplus");
f(g, x, bt, "⨀", "\\bigodot");
f(g, x, bt, "∮", "\\oint");
f(g, x, bt, "∯", "\\oiint");
f(g, x, bt, "∰", "\\oiiint");
f(g, x, bt, "⨆", "\\bigsqcup");
f(g, x, bt, "∫", "\\smallint");
f(Y, x, _a, "…", "\\textellipsis");
f(g, x, _a, "…", "\\mathellipsis");
f(Y, x, _a, "…", "\\ldots", !0);
f(g, x, _a, "…", "\\ldots", !0);
f(g, x, _a, "⋯", "\\@cdots", !0);
f(g, x, _a, "⋱", "\\ddots", !0);
f(g, x, P, "⋮", "\\varvdots");
f(Y, x, P, "⋮", "\\varvdots");
f(g, x, lt, "ˊ", "\\acute");
f(g, x, lt, "ˋ", "\\grave");
f(g, x, lt, "¨", "\\ddot");
f(g, x, lt, "~", "\\tilde");
f(g, x, lt, "ˉ", "\\bar");
f(g, x, lt, "˘", "\\breve");
f(g, x, lt, "ˇ", "\\check");
f(g, x, lt, "^", "\\hat");
f(g, x, lt, "⃗", "\\vec");
f(g, x, lt, "˙", "\\dot");
f(g, x, lt, "˚", "\\mathring");
f(g, x, Se, "", "\\@imath");
f(g, x, Se, "", "\\@jmath");
f(g, x, P, "ı", "ı");
f(g, x, P, "ȷ", "ȷ");
f(Y, x, P, "ı", "\\i", !0);
f(Y, x, P, "ȷ", "\\j", !0);
f(Y, x, P, "ß", "\\ss", !0);
f(Y, x, P, "æ", "\\ae", !0);
f(Y, x, P, "œ", "\\oe", !0);
f(Y, x, P, "ø", "\\o", !0);
f(Y, x, P, "Æ", "\\AE", !0);
f(Y, x, P, "Œ", "\\OE", !0);
f(Y, x, P, "Ø", "\\O", !0);
f(Y, x, lt, "ˊ", "\\'");
f(Y, x, lt, "ˋ", "\\`");
f(Y, x, lt, "ˆ", "\\^");
f(Y, x, lt, "˜", "\\~");
f(Y, x, lt, "ˉ", "\\=");
f(Y, x, lt, "˘", "\\u");
f(Y, x, lt, "˙", "\\.");
f(Y, x, lt, "¸", "\\c");
f(Y, x, lt, "˚", "\\r");
f(Y, x, lt, "ˇ", "\\v");
f(Y, x, lt, "¨", '\\"');
f(Y, x, lt, "˝", "\\H");
f(Y, x, lt, "◯", "\\textcircled");
var t3 = {
  "--": !0,
  "---": !0,
  "``": !0,
  "''": !0
};
f(Y, x, P, "–", "--", !0);
f(Y, x, P, "–", "\\textendash");
f(Y, x, P, "—", "---", !0);
f(Y, x, P, "—", "\\textemdash");
f(Y, x, P, "‘", "`", !0);
f(Y, x, P, "‘", "\\textquoteleft");
f(Y, x, P, "’", "'", !0);
f(Y, x, P, "’", "\\textquoteright");
f(Y, x, P, "“", "``", !0);
f(Y, x, P, "“", "\\textquotedblleft");
f(Y, x, P, "”", "''", !0);
f(Y, x, P, "”", "\\textquotedblright");
f(g, x, P, "°", "\\degree", !0);
f(Y, x, P, "°", "\\degree");
f(Y, x, P, "°", "\\textdegree", !0);
f(g, x, P, "£", "\\pounds");
f(g, x, P, "£", "\\mathsterling", !0);
f(Y, x, P, "£", "\\pounds");
f(Y, x, P, "£", "\\textsterling", !0);
f(g, T, P, "✠", "\\maltese");
f(Y, T, P, "✠", "\\maltese");
var jp = '0123456789/@."';
for (var zc = 0; zc < jp.length; zc++) {
  var qp = jp.charAt(zc);
  f(g, x, P, qp, qp);
}
var $p = '0123456789!@*()-=+";:?/.,';
for (var Dc = 0; Dc < $p.length; Dc++) {
  var Hp = $p.charAt(Dc);
  f(Y, x, P, Hp, Hp);
}
var Qo = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
for (var Pc = 0; Pc < Qo.length; Pc++) {
  var xo = Qo.charAt(Pc);
  f(g, x, Se, xo, xo), f(Y, x, P, xo, xo);
}
f(g, T, P, "C", "ℂ");
f(Y, T, P, "C", "ℂ");
f(g, T, P, "H", "ℍ");
f(Y, T, P, "H", "ℍ");
f(g, T, P, "N", "ℕ");
f(Y, T, P, "N", "ℕ");
f(g, T, P, "P", "ℙ");
f(Y, T, P, "P", "ℙ");
f(g, T, P, "Q", "ℚ");
f(Y, T, P, "Q", "ℚ");
f(g, T, P, "R", "ℝ");
f(Y, T, P, "R", "ℝ");
f(g, T, P, "Z", "ℤ");
f(Y, T, P, "Z", "ℤ");
f(g, x, Se, "h", "ℎ");
f(Y, x, Se, "h", "ℎ");
var Ee;
for (var Xt = 0; Xt < Qo.length; Xt++) {
  var pt = Qo.charAt(Xt);
  Ee = String.fromCharCode(55349, 56320 + Xt), f(g, x, Se, pt, Ee), f(Y, x, P, pt, Ee), Ee = String.fromCharCode(55349, 56372 + Xt), f(g, x, Se, pt, Ee), f(Y, x, P, pt, Ee), Ee = String.fromCharCode(55349, 56424 + Xt), f(g, x, Se, pt, Ee), f(Y, x, P, pt, Ee), Ee = String.fromCharCode(55349, 56580 + Xt), f(g, x, Se, pt, Ee), f(Y, x, P, pt, Ee), Ee = String.fromCharCode(55349, 56684 + Xt), f(g, x, Se, pt, Ee), f(Y, x, P, pt, Ee), Ee = String.fromCharCode(55349, 56736 + Xt), f(g, x, Se, pt, Ee), f(Y, x, P, pt, Ee), Ee = String.fromCharCode(55349, 56788 + Xt), f(g, x, Se, pt, Ee), f(Y, x, P, pt, Ee), Ee = String.fromCharCode(55349, 56840 + Xt), f(g, x, Se, pt, Ee), f(Y, x, P, pt, Ee), Ee = String.fromCharCode(55349, 56944 + Xt), f(g, x, Se, pt, Ee), f(Y, x, P, pt, Ee), Xt < 26 && (Ee = String.fromCharCode(55349, 56632 + Xt), f(g, x, Se, pt, Ee), f(Y, x, P, pt, Ee), Ee = String.fromCharCode(55349, 56476 + Xt), f(g, x, Se, pt, Ee), f(Y, x, P, pt, Ee));
}
Ee = "𝕜";
f(g, x, Se, "k", Ee);
f(Y, x, P, "k", Ee);
for (var Hi = 0; Hi < 10; Hi++) {
  var ci = Hi.toString();
  Ee = String.fromCharCode(55349, 57294 + Hi), f(g, x, Se, ci, Ee), f(Y, x, P, ci, Ee), Ee = String.fromCharCode(55349, 57314 + Hi), f(g, x, Se, ci, Ee), f(Y, x, P, ci, Ee), Ee = String.fromCharCode(55349, 57324 + Hi), f(g, x, Se, ci, Ee), f(Y, x, P, ci, Ee), Ee = String.fromCharCode(55349, 57334 + Hi), f(g, x, Se, ci, Ee), f(Y, x, P, ci, Ee);
}
var x1 = "ÐÞþ";
for (var Nc = 0; Nc < x1.length; Nc++) {
  var bo = x1.charAt(Nc);
  f(g, x, Se, bo, bo), f(Y, x, P, bo, bo);
}
var b1 = {
  mathClass: "mathbf",
  textClass: "textbf",
  font: "Main-Bold"
}, _p = {
  mathClass: "mathnormal",
  textClass: "textit",
  font: "Math-Italic"
}, Up = {
  mathClass: "boldsymbol",
  textClass: "boldsymbol",
  font: "Main-BoldItalic"
}, Kw = {
  mathClass: "mathscr",
  textClass: "textscr",
  font: "Script-Regular"
}, Wi = {
  mathClass: "",
  textClass: "",
  font: ""
}, Wp = {
  mathClass: "mathfrak",
  textClass: "textfrak",
  font: "Fraktur-Regular"
}, Gp = {
  mathClass: "mathbb",
  textClass: "textbb",
  font: "AMS-Regular"
}, Yp = {
  mathClass: "mathboldfrak",
  textClass: "textboldfrak",
  font: "Fraktur-Regular"
}, S1 = {
  mathClass: "mathsf",
  textClass: "textsf",
  font: "SansSerif-Regular"
}, k1 = {
  mathClass: "mathboldsf",
  textClass: "textboldsf",
  font: "SansSerif-Bold"
}, Kp = {
  mathClass: "mathitsf",
  textClass: "textitsf",
  font: "SansSerif-Italic"
}, E1 = {
  mathClass: "mathtt",
  textClass: "texttt",
  font: "Typewriter-Regular"
}, Xp = [
  b1,
  b1,
  // A-Z, a-z
  _p,
  _p,
  // A-Z, a-z
  Up,
  Up,
  // A-Z, a-z
  // Map fancy A-Z letters to script, not calligraphic.
  // This aligns with unicode-math and math fonts (except Cambria Math).
  Kw,
  Wi,
  // A-Z script, a-z — no font
  Wi,
  Wi,
  // A-Z bold script, a-z bold script — no font
  Wp,
  Wp,
  // A-Z, a-z
  Gp,
  Gp,
  // A-Z double-struck, k double-struck
  // Note that we are using a bold font, but font metrics for regular Fraktur.
  Yp,
  Yp,
  // A-Z, a-z
  S1,
  S1,
  // A-Z, a-z
  k1,
  k1,
  // A-Z, a-z
  Kp,
  Kp,
  // A-Z, a-z
  Wi,
  Wi,
  // A-Z bold italic sans, a-z bold italic sans - no font
  E1,
  E1
  // A-Z, a-z
], Xw = [
  b1,
  // 0-9
  Wi,
  // 0-9 double-struck. No KaTeX font.
  S1,
  // 0-9
  k1,
  // 0-9
  E1
  // 0-9
], Qw = (t) => {
  var e = t.charCodeAt(0), n = t.charCodeAt(1), a = (e - 55296) * 1024 + (n - 56320) + 65536;
  if (119808 <= a && a < 120484) {
    var o = Math.floor((a - 119808) / 26);
    return Xp[o];
  } else if (120782 <= a && a <= 120831) {
    var l = Math.floor((a - 120782) / 10);
    return Xw[l];
  } else {
    if (a === 120485 || a === 120486)
      return Xp[0];
    if (120486 < a && a < 120782)
      return Wi;
    throw new re("Unsupported character: " + t);
  }
};
function hr(t) {
  var e = t.strict, n = t.errorCode, a = t.errorMsg, o = t.token, l = t.report, c = e;
  if (typeof e == "function")
    if (l)
      c = e(n, a, o);
    else
      try {
        c = e(n, a, o);
      } catch {
        c = "error";
      }
  switch (c) {
    case !0:
    case "error":
      if (l)
        throw new re("LaTeX-incompatible input and strict mode is set to 'error': " + (a + " [" + n + "]"), o);
      return !0;
    case !1:
    case "ignore":
      if (!l)
        return !1;
      break;
    case "warn":
    default:
      if (typeof console < "u" && console.warn("LaTeX-incompatible input and strict mode is set to 'warn': " + (a + " [" + n + "]")), !l)
        return !1;
      break;
  }
}
var ul = function(e, n, a) {
  if (ot[a][e]) {
    var o = ot[a][e].replace;
    o && (e = o);
  }
  return {
    value: e,
    metrics: wd(e, n, a)
  };
}, Qt = function(e, n, a, o, l) {
  var c = ul(e, n, a), d = c.metrics;
  e = c.value;
  var m;
  if (d) {
    var v = d.italic;
    (a === "text" || o && o.font === "mathit") && (v = 0), m = new br(e, d.height, d.depth, v, d.skew, d.width, l);
  } else
    hr({
      strict: o.strict,
      errorCode: "symbolNotInFont",
      errorMsg: "No character metrics for '" + e + "' in style '" + n + "' and mode '" + a + "'",
      report: !0
    }), m = new br(e, 0, 0, 0, 0, 0, l);
  m.maxFontSize = o.sizeMultiplier, o.style.isTight() && m.classes.push("mtight");
  var y = o.getColor();
  return y && (m.style.color = y), m;
}, xd = function(e, n, a, o) {
  return o === void 0 && (o = []), a.font === "boldsymbol" && ul(e, "Main-Bold", n).metrics ? Qt(e, "Main-Bold", n, a, o.concat(["mathbf"])) : e === "\\" || ot[n][e].font === "main" ? Qt(e, "Main-Regular", n, a, o) : Qt(e, "AMS-Regular", n, a, o.concat(["amsrm"]));
}, Zw = function(e, n, a) {
  return a !== "textord" && ul(e, "Math-BoldItalic", n).metrics ? {
    fontName: "Math-BoldItalic",
    fontClass: "boldsymbol"
  } : {
    fontName: "Main-Bold",
    fontClass: "mathbf"
  };
}, cl = function(e, n) {
  var a = e.type === "mathord" ? "mathord" : "textord", o = e.mode, l = e.text, c = ["mord"], d = n.font, m = n.fontFamily, v = n.fontWeight, y = n.fontShape, w = o === "math" || o === "text" && !!d, S = w ? d : m, E = "", M = "";
  if (l.charCodeAt(0) === 55349) {
    var z = Qw(l);
    E = z.font, M = z[o + "Class"];
  }
  if (E)
    return Qt(l, E, o, n, c.concat(M));
  if (S) {
    var A, j;
    if (S === "boldsymbol") {
      var q = Zw(l, o, a);
      A = q.fontName, j = [q.fontClass];
    } else w ? (A = C1[d].fontName, j = [d]) : (A = So(m, v, y), j = [m, v, y]);
    if (ul(l, A, o).metrics)
      return Qt(l, A, o, n, c.concat(j));
    if (Object.prototype.hasOwnProperty.call(t3, l) && A.slice(0, 10) === "Typewriter") {
      for (var _ = [], H = 0; H < l.length; H++)
        _.push(Qt(l[H], A, o, n, c.concat(j)));
      return On(_);
    }
  }
  if (a === "mathord")
    return Qt(l, "Math-Italic", o, n, c.concat(["mathnormal"]));
  if (a === "textord") {
    var Z = ot[o][l] && ot[o][l].font;
    if (Z === "ams") {
      var ee = So("amsrm", v, y);
      return Qt(l, ee, o, n, c.concat("amsrm", v, y));
    } else if (Z === "main" || !Z) {
      var L = So("textrm", v, y);
      return Qt(l, L, o, n, c.concat(v, y));
    } else {
      var O = So(Z, v, y);
      return Qt(l, O, o, n, c.concat(O, v, y));
    }
  } else
    throw new Error("unexpected type: " + a + " in makeOrd");
}, Jw = (t, e) => {
  if (pi(t.classes) !== pi(e.classes) || t.skew !== e.skew || t.maxFontSize !== e.maxFontSize || t.italic !== 0 && t.hasClass("mathnormal"))
    return !1;
  if (t.classes.length === 1) {
    var n = t.classes[0];
    if (n === "mbin" || n === "mord")
      return !1;
  }
  for (var a of Object.keys(t.style))
    if (t.style[a] !== e.style[a])
      return !1;
  for (var o of Object.keys(e.style))
    if (t.style[o] !== e.style[o])
      return !1;
  return !0;
}, r3 = (t) => {
  for (var e = 0; e < t.length - 1; e++) {
    var n = t[e], a = t[e + 1];
    n instanceof br && a instanceof br && Jw(n, a) && (n.text += a.text, n.height = Math.max(n.height, a.height), n.depth = Math.max(n.depth, a.depth), n.italic = a.italic, t.splice(e + 1, 1), e--);
  }
  return t;
}, bd = function(e) {
  for (var n = 0, a = 0, o = 0, l = 0; l < e.children.length; l++) {
    var c = e.children[l];
    c.height > n && (n = c.height), c.depth > a && (a = c.depth), c.maxFontSize > o && (o = c.maxFontSize);
  }
  e.height = n, e.depth = a, e.maxFontSize = o;
}, Q = function(e, n, a, o) {
  var l = new Ha(e, n, a, o);
  return bd(l), l;
}, gi = (t, e, n, a) => new Ha(t, e, n, a), Fa = function(e, n, a) {
  var o = Q([e], [], n);
  return o.height = Math.max(a || n.fontMetrics().defaultRuleThickness, n.minRuleThickness), o.style.borderBottomWidth = se(o.height), o.maxFontSize = 1, o;
}, ex = function(e, n, a, o) {
  var l = new ll(e, n, a, o);
  return bd(l), l;
}, On = function(e) {
  var n = new $a(e);
  return bd(n), n;
}, Va = function(e, n) {
  return e instanceof $a ? Q([], [e], n) : e;
}, tx = function(e) {
  if (e.positionType === "individualShift") {
    for (var n = e.children, a = [n[0]], o = -n[0].shift - n[0].elem.depth, l = o, c = 1; c < n.length; c++) {
      var d = -n[c].shift - l - n[c].elem.depth, m = d - (n[c - 1].elem.height + n[c - 1].elem.depth);
      l = l + d, a.push({
        type: "kern",
        size: m
      }), a.push(n[c]);
    }
    return {
      children: a,
      depth: o
    };
  }
  var v;
  if (e.positionType === "top") {
    for (var y = e.positionData, w = 0; w < e.children.length; w++) {
      var S = e.children[w];
      y -= S.type === "kern" ? S.size : S.elem.height + S.elem.depth;
    }
    v = y;
  } else if (e.positionType === "bottom")
    v = -e.positionData;
  else {
    var E = e.children[0];
    if (E.type !== "elem")
      throw new Error('First child must have type "elem".');
    if (e.positionType === "shift")
      v = -E.elem.depth - e.positionData;
    else if (e.positionType === "firstBaseline")
      v = -E.elem.depth;
    else
      throw new Error("Invalid positionType " + e.positionType + ".");
  }
  return {
    children: e.children,
    depth: v
  };
}, We = function(e, n) {
  for (var a = tx(e), o = a.children, l = a.depth, c = 0, d = 0; d < o.length; d++) {
    var m = o[d];
    if (m.type === "elem") {
      var v = m.elem;
      c = Math.max(c, v.maxFontSize, v.height);
    }
  }
  c += 2;
  var y = Q(["pstrut"], []);
  y.style.height = se(c);
  for (var w = [], S = l, E = l, M = l, z = 0; z < o.length; z++) {
    var A = o[z];
    if (A.type === "kern")
      M += A.size;
    else {
      var j = A.elem, q = A.wrapperClasses || [], _ = A.wrapperStyle || {}, H = Q(q, [y, j], void 0, _);
      H.style.top = se(-c - M - j.depth), A.marginLeft && (H.style.marginLeft = A.marginLeft), A.marginRight && (H.style.marginRight = A.marginRight), w.push(H), M += j.height + j.depth;
    }
    S = Math.min(S, M), E = Math.max(E, M);
  }
  var Z = Q(["vlist"], w);
  Z.style.height = se(E);
  var ee;
  if (S < 0) {
    var L = Q([], []), O = Q(["vlist"], [L]);
    O.style.height = se(-S);
    var ae = Q(["vlist-s"], [new br("​")]);
    ee = [Q(["vlist-r"], [Z, ae]), Q(["vlist-r"], [O])];
  } else
    ee = [Q(["vlist-r"], [Z])];
  var le = Q(["vlist-t"], ee);
  return ee.length === 2 && le.classes.push("vlist-t2"), le.height = E, le.depth = -S, le;
}, n3 = (t, e) => {
  var n = Q(["mspace"], [], e), a = ht(t, e);
  return n.style.marginRight = se(a), n;
}, So = (t, e, n) => {
  var a, o;
  switch (t) {
    case "amsrm":
      a = "AMS";
      break;
    case "textrm":
      a = "Main";
      break;
    case "textsf":
      a = "SansSerif";
      break;
    case "texttt":
      a = "Typewriter";
      break;
    default:
      a = t;
  }
  return e === "textbf" && n === "textit" ? o = "BoldItalic" : e === "textbf" ? o = "Bold" : n === "textit" ? o = "Italic" : o = "Regular", a + "-" + o;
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
}, i3 = {
  //   path, width, height
  vec: ["vec", 0.471, 0.714],
  // values from the font glyph
  oiintSize1: ["oiintSize1", 0.957, 0.499],
  // oval to overlay the integrand
  oiintSize2: ["oiintSize2", 1.472, 0.659],
  oiiintSize1: ["oiiintSize1", 1.304, 0.499],
  oiiintSize2: ["oiiintSize2", 1.98, 0.659]
}, a3 = function(e, n) {
  var a = i3[e], o = a[0], l = a[1], c = a[2], d = new vi(o), m = new Nn([d], {
    width: se(l),
    height: se(c),
    // Override CSS rule `.katex svg { width: 100% }`
    style: "width:" + se(l),
    viewBox: "0 0 " + 1e3 * l + " " + 1e3 * c,
    preserveAspectRatio: "xMinYMin"
  }), v = gi(["katex-overlay"], [m], n);
  return v.height = c, v.style.height = se(c), v.style.width = se(l), v;
}, dt = {
  number: 3,
  unit: "mu"
}, _i = {
  number: 4,
  unit: "mu"
}, Mn = {
  number: 5,
  unit: "mu"
}, rx = {
  mord: {
    mop: dt,
    mbin: _i,
    mrel: Mn,
    minner: dt
  },
  mop: {
    mord: dt,
    mop: dt,
    mrel: Mn,
    minner: dt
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
    mop: dt,
    mbin: _i,
    mrel: Mn,
    minner: dt
  },
  mpunct: {
    mord: dt,
    mop: dt,
    mrel: Mn,
    mopen: dt,
    mclose: dt,
    mpunct: dt,
    minner: dt
  },
  minner: {
    mord: dt,
    mop: dt,
    mbin: _i,
    mrel: Mn,
    mopen: dt,
    mpunct: dt,
    minner: dt
  }
}, nx = {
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
}, s3 = {}, Js = {}, e0 = {};
function ue(t) {
  for (var e = t.type, n = t.names, a = t.htmlBuilder, o = t.mathmlBuilder, l = 0; l < n.length; ++l)
    s3[n[l]] = t;
  e && (a && (Js[e] = a), o && (e0[e] = o));
}
function Zi(t) {
  var e = t.type, n = t.htmlBuilder, a = t.mathmlBuilder;
  n && (Js[e] = n), a && (e0[e] = a);
}
var t0 = function(e) {
  return e.type === "ordgroup" && e.body.length === 1 ? e.body[0] : e;
}, wt = function(e) {
  return e.type === "ordgroup" ? e.body : [e];
}, ix = /* @__PURE__ */ new Set(["leftmost", "mbin", "mopen", "mrel", "mop", "mpunct"]), ax = /* @__PURE__ */ new Set(["rightmost", "mrel", "mclose", "mpunct"]), sx = {
  display: Ae.DISPLAY,
  text: Ae.TEXT,
  script: Ae.SCRIPT,
  scriptscript: Ae.SCRIPTSCRIPT
}, ox = {
  mord: "mord",
  mop: "mop",
  mbin: "mbin",
  mrel: "mrel",
  mopen: "mopen",
  mclose: "mclose",
  mpunct: "mpunct",
  minner: "minner"
}, Rt = function(e, n, a, o) {
  o === void 0 && (o = [null, null]);
  for (var l = [], c = 0; c < e.length; c++) {
    var d = Ue(e[c], n);
    if (d instanceof $a) {
      var m = d.children;
      l.push(...m);
    } else
      l.push(d);
  }
  if (r3(l), !a)
    return l;
  var v = n;
  if (e.length === 1) {
    var y = e[0];
    y.type === "sizing" ? v = n.havingSize(y.size) : y.type === "styling" && (v = n.havingStyle(sx[y.style]));
  }
  var w = Q([o[0] || "leftmost"], [], n), S = Q([o[1] || "rightmost"], [], n), E = a === "root";
  return T1(l, (M, z) => {
    var A = z.classes[0], j = M.classes[0];
    A === "mbin" && ax.has(j) ? z.classes[0] = "mord" : j === "mbin" && ix.has(A) && (M.classes[0] = "mord");
  }, {
    node: w
  }, S, E), T1(l, (M, z) => {
    var A, j, q = R1(z), _ = R1(M), H = q && _ ? M.hasClass("mtight") ? (A = nx[q]) == null ? void 0 : A[_] : (j = rx[q]) == null ? void 0 : j[_] : null;
    if (H)
      return n3(H, v);
  }, {
    node: w
  }, S, E), l;
}, T1 = function(e, n, a, o, l) {
  o && e.push(o);
  for (var c = 0; c < e.length; c++) {
    var d = e[c], m = o3(d);
    if (m) {
      T1(m.children, n, a, null, l);
      continue;
    }
    var v = !d.hasClass("mspace");
    if (v) {
      var y = n(d, a.node);
      y && (a.insertAfter ? a.insertAfter(y) : (e.unshift(y), c++));
    }
    v ? a.node = d : l && d.hasClass("katex-newline") && (a.node = Q(["leftmost"])), a.insertAfter = /* @__PURE__ */ ((w) => (S) => {
      e.splice(w + 1, 0, S), c++;
    })(c);
  }
  o && e.pop();
}, o3 = function(e) {
  return e instanceof $a || e instanceof ll || e instanceof Ha && e.hasClass("enclosing") ? e : null;
}, M1 = function(e, n) {
  var a = o3(e);
  if (a) {
    var o = a.children;
    if (o.length) {
      if (n === "right")
        return M1(o[o.length - 1], "right");
      if (n === "left")
        return M1(o[0], "left");
    }
  }
  return e;
}, R1 = function(e, n) {
  if (!e)
    return null;
  n && (e = M1(e, n));
  var a = e.classes[0];
  return ox[a] || null;
}, r0 = function(e, n) {
  var a = ["nulldelimiter"].concat(e.baseSizingClasses());
  return Q(n.concat(a));
}, Ue = function(e, n, a) {
  if (!e)
    return Q();
  if (Js[e.type]) {
    var o = Js[e.type](e, n);
    if (a && n.size !== a.size) {
      o = Q(n.sizingClasses(a), [o], n);
      var l = n.sizeMultiplier / a.sizeMultiplier;
      o.height *= l, o.depth *= l;
    }
    return o;
  } else
    throw new re("Got group of unknown type: '" + e.type + "'");
};
function ko(t, e) {
  var n = Q(["katex-base"], t, e), a = Q(["katex-strut"]);
  return a.style.height = se(n.height + n.depth), n.depth && (a.style.verticalAlign = se(-n.depth)), n.children.unshift(a), n;
}
function A1(t, e) {
  var n = null;
  t.length === 1 && t[0].type === "tag" && (n = t[0].tag, t = t[0].body);
  var a = Rt(t, e, "root"), o;
  a.length === 2 && a[1].hasClass("katex-tag") && (o = a.pop());
  for (var l = [], c = [], d = 0; d < a.length; d++)
    if (c.push(a[d]), a[d].hasClass("mbin") || a[d].hasClass("mrel") || a[d].hasClass("allowbreak")) {
      for (var m = !1; d < a.length - 1 && a[d + 1].hasClass("mspace") && !a[d + 1].hasClass("katex-newline"); )
        d++, c.push(a[d]), a[d].hasClass("nobreak") && (m = !0);
      m || (l.push(ko(c, e)), c = []);
    } else a[d].hasClass("katex-newline") && (c.pop(), c.length > 0 && (l.push(ko(c, e)), c = []), l.push(a[d]));
  c.length > 0 && l.push(ko(c, e));
  var v;
  n ? (v = ko(Rt(n, e, !0), e), v.classes = ["katex-tag"], l.push(v)) : o && l.push(o);
  var y = Q(["katex-html"], l);
  if (y.setAttribute("aria-hidden", "true"), v) {
    var w = v.children[0];
    w.style.height = se(y.height + y.depth), y.depth && (w.style.verticalAlign = se(-y.depth));
  }
  return y;
}
function l3(t) {
  return new $a(t);
}
class ne {
  constructor(e, n, a) {
    this.type = void 0, this.attributes = void 0, this.children = void 0, this.classes = void 0, this.type = e, this.attributes = {}, this.children = n || [], this.classes = a || [];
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
      var a = n[0], o = n[1];
      e.setAttribute(a, o);
    }
    this.classes.length > 0 && (e.className = pi(this.classes));
    for (var l = 0; l < this.children.length; l++)
      if (this.children[l] instanceof xt && this.children[l + 1] instanceof xt) {
        for (var c = this.children[l].toText() + this.children[++l].toText(); this.children[l + 1] instanceof xt; )
          c += this.children[++l].toText();
        e.appendChild(new xt(c).toNode());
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
      var a = n[0], o = n[1];
      e += " " + a + '="', e += Ut(o), e += '"';
    }
    this.classes.length > 0 && (e += ' class ="' + Ut(pi(this.classes)) + '"'), e += ">";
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
class xt {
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
class u3 {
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
    return e.setAttribute("width", se(this.width)), e;
  }
  /**
   * Converts the math node into an HTML markup string.
   */
  toMarkup() {
    return this.character ? "<mtext>" + this.character + "</mtext>" : '<mspace width="' + se(this.width) + '"/>';
  }
  /**
   * Converts the math node into a string, similar to innerText.
   */
  toText() {
    return this.character ? this.character : " ";
  }
}
var lx = /* @__PURE__ */ new Set(["\\imath", "\\jmath"]), ux = /* @__PURE__ */ new Set(["mrow", "mtable"]), Fr = function(e, n, a) {
  var o, l;
  return ot[n][e] && ot[n][e].replace && e.charCodeAt(0) !== 55349 && !(Object.prototype.hasOwnProperty.call(t3, e) && ((a == null || (o = a.fontFamily) == null ? void 0 : o.slice(4, 6)) === "tt" || (a == null || (l = a.font) == null ? void 0 : l.slice(4, 6)) === "tt")) && (e = ot[n][e].replace), new xt(e);
}, Sd = function(e) {
  return e.length === 1 ? e[0] : new ne("mrow", e);
}, cx = {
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
}, kd = (t, e) => {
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
  var a = t.mode, o = cx[n];
  if (o)
    return typeof o == "function" ? o(t) : o;
  var l = t.text;
  if (lx.has(l))
    return null;
  if (ot[a][l]) {
    var c = ot[a][l].replace;
    c && (l = c);
  }
  var d = C1[n].fontName;
  return wd(l, d, a) ? C1[n].variant : null;
};
function Lc(t) {
  if (!t)
    return !1;
  if (t.type === "mi" && t.children.length === 1) {
    var e = t.children[0];
    return e instanceof xt && e.text === ".";
  } else if (t.type === "mo" && t.children.length === 1 && t.getAttribute("separator") === "true" && t.getAttribute("lspace") === "0em" && t.getAttribute("rspace") === "0em") {
    var n = t.children[0];
    return n instanceof xt && n.text === ",";
  } else
    return !1;
}
var kr = function(e, n, a) {
  if (e.length === 1) {
    var o = Qe(e[0], n);
    return a && o instanceof ne && o.type === "mo" && (o.setAttribute("lspace", "0em"), o.setAttribute("rspace", "0em")), [o];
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
      } else if (Lc(m) && c.type === "mn") {
        c.children.push(...m.children);
        continue;
      } else if (m.type === "mn" && Lc(c))
        m.children = [...c.children, ...m.children], l.pop();
      else if ((m.type === "msup" || m.type === "msub") && m.children.length >= 1 && (c.type === "mn" || Lc(c))) {
        var v = m.children[0];
        v instanceof ne && v.type === "mn" && (v.children = [...c.children, ...v.children], l.pop());
      } else if (c.type === "mi" && c.children.length === 1) {
        var y = c.children[0];
        if (y instanceof xt && y.text === "̸" && (m.type === "mo" || m.type === "mi" || m.type === "mn")) {
          var w = m.children[0];
          w instanceof xt && w.text.length > 0 && (w.text = w.text.slice(0, 1) + "̸" + w.text.slice(1), l.pop());
        }
      }
    }
    l.push(m), c = m;
  }
  return l;
}, yi = function(e, n, a) {
  return Sd(kr(e, n, a));
}, Qe = function(e, n) {
  if (!e)
    return new ne("mrow");
  if (e0[e.type])
    return e0[e.type](e, n);
  throw new re("Got group of unknown type: '" + e.type + "'");
};
function Qp(t, e, n, a, o) {
  var l = kr(t, n), c;
  l.length === 1 && l[0] instanceof ne && ux.has(l[0].type) ? c = l[0] : c = new ne("mrow", l);
  var d = new ne("annotation", [new xt(e)]);
  d.setAttribute("encoding", "application/x-tex");
  var m = new ne("semantics", [c, d]), v = new ne("math", [m]);
  v.setAttribute("xmlns", "http://www.w3.org/1998/Math/MathML"), a && v.setAttribute("display", "block");
  var y = o ? "katex" : "katex-mathml";
  return Q([y], [v]);
}
var dx = [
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
], Zp = [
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
], Jp = function(e, n) {
  return n.size < 2 ? e : dx[e - 1][n.size - 1];
};
class An {
  constructor(e) {
    this.style = void 0, this.color = void 0, this.size = void 0, this.textSize = void 0, this.phantom = void 0, this.font = void 0, this.fontFamily = void 0, this.fontWeight = void 0, this.fontShape = void 0, this.sizeMultiplier = void 0, this.maxSize = void 0, this.minRuleThickness = void 0, this._fontMetrics = void 0, this.strict = void 0, this.style = e.style, this.color = e.color, this.size = e.size || An.BASESIZE, this.textSize = e.textSize || this.size, this.phantom = !!e.phantom, this.font = e.font || "", this.fontFamily = e.fontFamily || "", this.fontWeight = e.fontWeight || "", this.fontShape = e.fontShape || "", this.sizeMultiplier = Zp[this.size - 1], this.maxSize = e.maxSize, this.minRuleThickness = e.minRuleThickness, this.strict = e.strict, this._fontMetrics = void 0;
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
    return Object.assign(n, e), new An(n);
  }
  /**
   * Return an options object with the given style. If `this.style === style`,
   * returns `this`.
   */
  havingStyle(e) {
    return this.style === e ? this : this.extend({
      style: e,
      size: Jp(this.textSize, e)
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
      sizeMultiplier: Zp[e - 1]
    });
  }
  /**
   * Like `this.havingSize(BASESIZE).havingStyle(style)`. If `style` is omitted,
   * changes to at least `\textstyle`.
   */
  havingBaseStyle(e) {
    e = e || this.style.text();
    var n = Jp(An.BASESIZE, e);
    return this.size === n && this.textSize === An.BASESIZE && this.style === e ? this : this.extend({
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
    return this.size !== An.BASESIZE ? ["katex-sizing", "reset-size" + this.size, "size" + An.BASESIZE] : [];
  }
  /**
   * Return the font metrics for this size.
   */
  fontMetrics() {
    return this._fontMetrics || (this._fontMetrics = Yw(this.size)), this._fontMetrics;
  }
  /**
   * Gets the CSS color of the current options object
   */
  getColor() {
    return this.phantom ? "transparent" : this.color;
  }
}
An.BASESIZE = 6;
var c3 = (t) => new An({
  style: t.displayMode ? Ae.DISPLAY : Ae.TEXT,
  maxSize: t.maxSize,
  minRuleThickness: t.minRuleThickness,
  strict: t.strict
}), d3 = function(e, n) {
  if (n.displayMode) {
    var a = ["katex-display"];
    n.leqno && a.push("leqno"), n.fleqn && a.push("fleqn"), e = Q(a, [e]);
  }
  return e;
}, hx = function(e, n, a) {
  var o = c3(a), l;
  if (a.output === "mathml")
    return Qp(e, n, o, a.displayMode, !0);
  if (a.output === "html") {
    var c = A1(e, o);
    l = Q(["katex"], [c]);
  } else {
    var d = Qp(e, n, o, a.displayMode, !1), m = A1(e, o);
    l = Q(["katex"], [d, m]);
  }
  return d3(l, a);
}, fx = function(e, n) {
  var a = c3(n), o = A1(e, a), l = Q(["katex"], [o]);
  return d3(l, n);
}, mx = {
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
}, dl = function(e) {
  var n = new ne("mo", [new xt(mx[e.replace(/^\\/, "")])]);
  return n.setAttribute("stretchy", "true"), n;
}, px = {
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
}, vx = /* @__PURE__ */ new Set(["widehat", "widecheck", "widetilde", "utilde"]), hl = function(e, n) {
  function a() {
    var m = 4e5, v = e.label.slice(1);
    if (vx.has(v) && "base" in e) {
      var y = e.base.type === "ordgroup" ? e.base.body.length : 1, w, S, E;
      if (y > 5)
        v === "widehat" || v === "widecheck" ? (w = 420, m = 2364, E = 0.42, S = v + "4") : (w = 312, m = 2340, E = 0.34, S = "tilde4");
      else {
        var M = [1, 1, 2, 2, 3, 3][y];
        v === "widehat" || v === "widecheck" ? (m = [0, 1062, 2364, 2364, 2364][M], w = [0, 239, 300, 360, 420][M], E = [0, 0.24, 0.3, 0.3, 0.36, 0.42][M], S = v + M) : (m = [0, 600, 1033, 2339, 2340][M], w = [0, 260, 286, 306, 312][M], E = [0, 0.26, 0.286, 0.3, 0.306, 0.34][M], S = "tilde" + M);
      }
      var z = new vi(S), A = new Nn([z], {
        width: "100%",
        height: se(E),
        viewBox: "0 0 " + m + " " + w,
        preserveAspectRatio: "none"
      });
      return {
        span: gi([], [A], n),
        minWidth: 0,
        height: E
      };
    } else {
      var j = [], q = px[v];
      if (!q)
        throw new Error('No SVG data for "' + v + '".');
      var _ = q[0], H = q[1], Z = q[2], ee = Z / 1e3, L = _.length, O, ae;
      if (L === 1) {
        if (q.length !== 4)
          throw new Error('Expected 4-tuple for single-path SVG data "' + v + '".');
        O = ["hide-tail"], ae = [q[3]];
      } else if (L === 2)
        O = ["halfarrow-left", "halfarrow-right"], ae = ["xMinYMin", "xMaxYMin"];
      else if (L === 3)
        O = ["brace-left", "brace-center", "brace-right"], ae = ["xMinYMin", "xMidYMin", "xMaxYMin"];
      else
        throw new Error(`Correct katexImagesData or update code here to support
                    ` + L + " children.");
      for (var le = 0; le < L; le++) {
        var ze = new vi(_[le]), Te = new Nn([ze], {
          width: "400em",
          height: se(ee),
          viewBox: "0 0 " + m + " " + Z,
          preserveAspectRatio: ae[le] + " slice"
        }), De = gi([O[le]], [Te], n);
        if (L === 1)
          return {
            span: De,
            minWidth: H,
            height: ee
          };
        De.style.height = se(ee), j.push(De);
      }
      return {
        span: Q(["katex-stretchy"], j, n),
        minWidth: H,
        height: ee
      };
    }
  }
  var o = a(), l = o.span, c = o.minWidth, d = o.height;
  return l.height = d, l.style.height = se(d), c > 0 && (l.style.minWidth = se(c)), l;
}, gx = function(e, n, a, o, l) {
  var c, d = e.height + e.depth + a + o;
  if (/fbox|color|angl/.test(n)) {
    if (c = Q(["katex-stretchy", n], [], l), n === "fbox") {
      var m = l.color && l.getColor();
      m && (c.style.borderColor = m);
    }
  } else {
    var v = [];
    /^[bx]cancel$/.test(n) && v.push(new w1({
      x1: "0",
      y1: "0",
      x2: "100%",
      y2: "100%",
      "stroke-width": "0.046em"
    })), /^x?cancel$/.test(n) && v.push(new w1({
      x1: "0",
      y1: "100%",
      x2: "100%",
      y2: "0",
      "stroke-width": "0.046em"
    }));
    var y = new Nn(v, {
      width: "100%",
      height: se(d)
    });
    c = gi([], [y], l);
  }
  return c.height = d, c.style.height = se(d), c;
}, yx = ["bin", "close", "inner", "open", "punct", "rel"], wx = ["accent-token", "mathord", "op-token", "spacing", "textord"], xx = new Set(yx), bx = new Set(wx);
function Sx(t) {
  return xx.has(t);
}
function Be(t, e) {
  if (!t || t.type !== e)
    throw new Error("Expected node of type " + e + ", but got " + (t ? "node of type " + t.type : String(t)));
  return t;
}
function fl(t) {
  var e = ml(t);
  if (!e)
    throw new Error("Expected node of symbol group type, but got " + (t ? "node of type " + t.type : String(t)));
  return e;
}
function ml(t) {
  return t.type === "atom" || bx.has(t.type) ? t : null;
}
function Ed(t, e, n) {
  var a = "";
  for (var o of t.body)
    if (o.type === "textord")
      a += o.text;
    else if (n && o.type === "spacing" && o.text === " ")
      a += " ";
    else
      throw new re(e, t);
  return a;
}
var h3 = (t) => {
  if (t instanceof br)
    return t;
  if (Ww(t) && t.children.length === 1)
    return h3(t.children[0]);
}, f3 = (t, e) => {
  var n, a, o;
  t && t.type === "supsub" ? (a = Be(t.base, "accent"), n = a.base, t.base = n, o = Uw(Ue(t, e)), t.base = a) : (a = Be(t, "accent"), n = a.base);
  var l = Ue(n, e.havingCrampedStyle()), c = a.isShifty && In(n), d = 0;
  if (c) {
    var m, v;
    d = (m = (v = h3(l)) == null ? void 0 : v.skew) != null ? m : 0;
  }
  var y = a.label === "\\c", w = y ? l.height + l.depth : Math.min(l.height, e.fontMetrics().xHeight), S;
  if (a.isStretchy)
    S = hl(a, e), S = We({
      positionType: "firstBaseline",
      children: [{
        type: "elem",
        elem: l
      }, {
        type: "elem",
        elem: S,
        wrapperClasses: ["svg-align"],
        wrapperStyle: d > 0 ? {
          width: "calc(100% - " + se(2 * d) + ")",
          marginLeft: se(2 * d)
        } : void 0
      }]
    });
  else {
    var E, M;
    a.label === "\\vec" ? (E = a3("vec", e), M = i3.vec[1]) : (E = cl({
      type: "textord",
      mode: a.mode,
      text: a.label
    }, e), E = _w(E), E.italic = 0, M = E.width, y && (w += E.depth)), S = Q(["accent-body"], [E]);
    var z = a.label === "\\textcircled";
    z && (S.classes.push("accent-full"), w = l.height);
    var A = d;
    z || (A -= M / 2), S.style.left = se(A), a.label === "\\textcircled" && (S.style.top = ".2em"), S = We({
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
  var j = Q(["mord", "katex-accent"], [S], e);
  return o ? (o.children[0] = j, o.height = Math.max(j.height, o.height), o.classes[0] = "mord", o) : j;
}, kx = (t, e) => {
  var n = t.isStretchy ? dl(t.label) : new ne("mo", [Fr(t.label, t.mode)]), a = new ne("mover", [Qe(t.base, e), n]);
  return a.setAttribute("accent", "true"), a;
}, Ex = new RegExp(["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring"].map((t) => "\\" + t).join("|"));
ue({
  type: "accent",
  names: ["\\acute", "\\grave", "\\ddot", "\\tilde", "\\bar", "\\breve", "\\check", "\\hat", "\\vec", "\\dot", "\\mathring", "\\widecheck", "\\widehat", "\\widetilde", "\\overrightarrow", "\\overleftarrow", "\\Overrightarrow", "\\overleftrightarrow", "\\overgroup", "\\overlinesegment", "\\overleftharpoon", "\\overrightharpoon"],
  numArgs: 1,
  handler: (t, e) => {
    var n = t0(e[0]), a = !Ex.test(t.funcName), o = !a || t.funcName === "\\widehat" || t.funcName === "\\widetilde" || t.funcName === "\\widecheck";
    return {
      type: "accent",
      mode: t.parser.mode,
      label: t.funcName,
      isStretchy: a,
      isShifty: o,
      base: n
    };
  },
  htmlBuilder: f3,
  mathmlBuilder: kx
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
    var n = e[0], a = t.parser.mode;
    return a === "math" && (hr({
      strict: t.parser.settings.strict,
      errorCode: "mathVsTextAccents",
      errorMsg: "LaTeX's accent " + t.funcName + " works only in text mode",
      report: !0
    }), a = "text"), {
      type: "accent",
      mode: a,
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
    var n = t.parser, a = t.funcName, o = e[0];
    return {
      type: "accentUnder",
      mode: n.mode,
      label: a,
      base: o
    };
  },
  htmlBuilder: (t, e) => {
    var n = Ue(t.base, e), a = hl(t, e), o = t.label === "\\utilde" ? 0.12 : 0, l = We({
      positionType: "top",
      positionData: n.height,
      children: [{
        type: "elem",
        elem: a,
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
    var n = dl(t.label), a = new ne("munder", [Qe(t.base, e), n]);
    return a.setAttribute("accentunder", "true"), a;
  }
});
var Eo = (t) => {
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
    var a = t.parser, o = t.funcName;
    return {
      type: "xArrow",
      mode: a.mode,
      label: o,
      body: e[0],
      below: n[0]
    };
  },
  htmlBuilder(t, e) {
    var n = e.style, a = e.havingStyle(n.sup()), o = Va(Ue(t.body, a, e), e), l = t.label.slice(0, 2) === "\\x" ? "x" : "cd";
    o.classes.push(l + "-arrow-pad");
    var c;
    t.below && (a = e.havingStyle(n.sub()), c = Va(Ue(t.below, a, e), e), c.classes.push(l + "-arrow-pad"));
    var d = hl(t, e), m = -e.fontMetrics().axisHeight + 0.5 * d.height, v = -e.fontMetrics().axisHeight - 0.5 * d.height - 0.111;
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
    var n = dl(t.label);
    n.setAttribute("minsize", t.label.charAt(0) === "x" ? "1.75em" : "3.0em");
    var a;
    if (t.body) {
      var o = Eo(Qe(t.body, e));
      if (t.below) {
        var l = Eo(Qe(t.below, e));
        a = new ne("munderover", [n, l, o]);
      } else
        a = new ne("mover", [n, o]);
    } else if (t.below) {
      var c = Eo(Qe(t.below, e));
      a = new ne("munder", [n, c]);
    } else
      a = Eo(), a = new ne("mover", [n, a]);
    return a;
  }
});
function Cx(t, e) {
  var n = Rt(t.body, e, !0);
  return Q([t.mclass], n, e);
}
function Tx(t, e) {
  var n, a = kr(t.body, e);
  return t.mclass === "minner" ? n = new ne("mpadded", a) : t.mclass === "mord" ? t.isCharacterBox ? (n = a[0], n.type = "mi") : n = new ne("mi", a) : (t.isCharacterBox ? (n = a[0], n.type = "mo") : n = new ne("mo", a), t.mclass === "mbin" ? (n.attributes.lspace = "0.22em", n.attributes.rspace = "0.22em") : t.mclass === "mpunct" ? (n.attributes.lspace = "0em", n.attributes.rspace = "0.17em") : (t.mclass === "mopen" || t.mclass === "mclose") && (n.attributes.lspace = "0em", n.attributes.rspace = "0em")), n;
}
ue({
  type: "mclass",
  names: ["\\mathord", "\\mathbin", "\\mathrel", "\\mathopen", "\\mathclose", "\\mathpunct", "\\mathinner"],
  numArgs: 1,
  primitive: !0,
  handler(t, e) {
    var n = t.parser, a = t.funcName, o = e[0];
    return {
      type: "mclass",
      mode: n.mode,
      mclass: "m" + a.slice(5),
      body: wt(o),
      isCharacterBox: In(o)
    };
  },
  htmlBuilder: Cx,
  mathmlBuilder: Tx
});
var pl = (t) => {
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
      mclass: pl(e[0]),
      body: wt(e[1]),
      isCharacterBox: In(e[1])
    };
  }
});
ue({
  type: "mclass",
  names: ["\\stackrel", "\\overset", "\\underset"],
  numArgs: 2,
  handler(t, e) {
    var n = t.parser, a = t.funcName, o = e[1], l = e[0], c;
    a !== "\\stackrel" ? c = pl(o) : c = "mrel";
    var d = {
      type: "op",
      mode: o.mode,
      limits: !0,
      alwaysHandleSupSub: !0,
      parentIsSupSub: !1,
      symbol: !1,
      suppressBaseShift: a !== "\\stackrel",
      body: wt(o)
    }, m = a === "\\underset" ? {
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
      isCharacterBox: In(m)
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
      mclass: pl(e[0]),
      body: wt(e[0])
    };
  },
  htmlBuilder(t, e) {
    var n = Rt(t.body, e, !0), a = Q([t.mclass], n, e);
    return a.style.textShadow = "0.02em 0.01em 0.04px", a;
  },
  mathmlBuilder(t, e) {
    var n = kr(t.body, e), a = new ne("mstyle", n);
    return a.setAttribute("style", "text-shadow: 0.02em 0.01em 0.04px"), a;
  }
});
var Mx = {
  ">": "\\\\cdrightarrow",
  "<": "\\\\cdleftarrow",
  "=": "\\\\cdlongequal",
  A: "\\uparrow",
  V: "\\downarrow",
  "|": "\\Vert",
  ".": "no arrow"
}, e4 = () => ({
  type: "styling",
  body: [],
  mode: "math",
  style: "display",
  resetFont: !0
}), t4 = (t) => t.type === "textord" && t.text === "@", Rx = (t, e) => (t.type === "mathord" || t.type === "atom") && t.text === e;
function Ax(t, e, n) {
  var a = Mx[t];
  switch (a) {
    case "\\\\cdrightarrow":
    case "\\\\cdleftarrow":
      return n.callFunction(a, [e[0]], [e[1]]);
    case "\\uparrow":
    case "\\downarrow": {
      var o = n.callFunction("\\\\cdleft", [e[0]], []), l = {
        type: "atom",
        text: a,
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
function zx(t) {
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
  for (var a = [], o = [a], l = 0; l < e.length; l++) {
    for (var c = e[l], d = e4(), m = 0; m < c.length; m++)
      if (!t4(c[m]))
        d.body.push(c[m]);
      else {
        a.push(d), m += 1;
        var v = fl(c[m]).text, y = new Array(2);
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
            for (var S = !0, E = m + 1; E < c.length; E++) {
              if (Rx(c[E], v)) {
                S = !1, m = E;
                break;
              }
              if (t4(c[E]))
                throw new re("Missing a " + v + " character to complete a CD arrow.", c[E]);
              y[w].body.push(c[E]);
            }
            if (S)
              throw new re("Missing a " + v + " character to complete a CD arrow.", c[m]);
          }
        else
          throw new re('Expected one of "<>AV=|." after @', c[m]);
        var M = Ax(v, y, t), z = {
          type: "styling",
          body: [M],
          mode: "math",
          style: "display",
          // CD is always displaystyle.
          resetFont: !0
        };
        a.push(z), d = e4();
      }
    l % 2 === 0 ? a.push(d) : a.shift(), a = [], o.push(a);
  }
  t.gullet.endGroup(), t.gullet.endGroup();
  var A = new Array(o[0].length).fill({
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
    cols: A,
    colSeparationType: "CD",
    hLinesBeforeRow: new Array(o.length + 1).fill([])
  };
}
ue({
  type: "cdlabel",
  names: ["\\\\cdleft", "\\\\cdright"],
  numArgs: 1,
  handler(t, e) {
    var n = t.parser, a = t.funcName;
    return {
      type: "cdlabel",
      mode: n.mode,
      side: a.slice(4),
      label: e[0]
    };
  },
  htmlBuilder(t, e) {
    var n = e.havingStyle(e.style.sup()), a = Va(Ue(t.label, n, e), e);
    return a.classes.push("cd-label-" + t.side), a.style.bottom = se(0.8 - a.depth), a.height = 0, a.depth = 0, a;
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
    var n = Va(Ue(t.fragment, e), e);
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
    var n = t.parser, a = Be(e[0], "ordgroup"), o = Ed(a, "\\@char has non-numeric argument"), l = parseInt(o), c;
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
var Dx = (t, e) => {
  var n = Rt(t.body, e.withColor(t.color), !1);
  return On(n);
}, Px = (t, e) => {
  var n = kr(t.body, e.withColor(t.color)), a = new ne("mstyle", n);
  return a.setAttribute("mathcolor", t.color), a;
};
ue({
  type: "color",
  names: ["\\textcolor"],
  numArgs: 2,
  allowedInText: !0,
  argTypes: ["color", "original"],
  handler(t, e) {
    var n = t.parser, a = Be(e[0], "color-token").color, o = e[1];
    return {
      type: "color",
      mode: n.mode,
      color: a,
      body: wt(o)
    };
  },
  htmlBuilder: Dx,
  mathmlBuilder: Px
});
ue({
  type: "color",
  names: ["\\color"],
  numArgs: 1,
  allowedInText: !0,
  argTypes: ["color"],
  handler(t, e) {
    var n = t.parser, a = t.breakOnTokenText, o = Be(e[0], "color-token").color;
    n.gullet.macros.set("\\current@color", o);
    var l = n.parseExpression(!0, a);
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
    var e = t.parser, n = e.gullet.future().text === "[" ? e.parseSizeGroup(!0) : null, a = !e.settings.displayMode || !hr({
      strict: e.settings.strict,
      errorCode: "newLineInDisplayMode",
      errorMsg: "In LaTeX, \\\\ or \\newline does nothing in display mode",
      report: !1
    });
    return {
      type: "cr",
      mode: e.mode,
      newLine: a,
      size: n && Be(n, "size").value
    };
  },
  // The following builders are called only at the top level,
  // not within tabular/array environments.
  htmlBuilder(t, e) {
    var n = Q(["mspace"], [], e);
    return t.newLine && (n.classes.push("katex-newline"), t.size && (n.style.marginTop = se(ht(t.size, e)))), n;
  },
  mathmlBuilder(t, e) {
    var n = new ne("mspace");
    return t.newLine && (n.setAttribute("linebreak", "newline"), t.size && n.setAttribute("height", se(ht(t.size, e)))), n;
  }
});
var z1 = {
  "\\global": "\\global",
  "\\long": "\\\\globallong",
  "\\\\globallong": "\\\\globallong",
  "\\def": "\\gdef",
  "\\gdef": "\\gdef",
  "\\edef": "\\xdef",
  "\\xdef": "\\xdef",
  "\\let": "\\\\globallet",
  "\\futurelet": "\\\\globalfuture"
}, m3 = (t) => {
  var e = t.text;
  if (/^(?:[\\{}$&#^_]|EOF)$/.test(e))
    throw new re("Expected a control sequence", t);
  return e;
}, Nx = (t) => {
  var e = t.gullet.popToken();
  return e.text === "=" && (e = t.gullet.popToken(), e.text === " " && (e = t.gullet.popToken())), e;
}, p3 = (t, e, n, a) => {
  var o = t.gullet.macros.get(n.text);
  o == null && (n.noexpand = !0, o = {
    tokens: [n],
    numArgs: 0,
    // reproduce the same behavior in expansion
    unexpandable: !t.gullet.isExpandable(n.text)
  }), t.gullet.macros.set(e, o, a);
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
    var a = e.fetch();
    if (z1[a.text])
      return (n === "\\global" || n === "\\\\globallong") && (a.text = z1[a.text]), Be(e.parseFunction(), "internal");
    throw new re("Invalid token after macro prefix", a);
  }
});
ue({
  type: "internal",
  names: ["\\def", "\\gdef", "\\edef", "\\xdef"],
  numArgs: 0,
  allowedInText: !0,
  primitive: !0,
  handler(t) {
    var e = t.parser, n = t.funcName, a = e.gullet.popToken(), o = a.text;
    if (/^(?:[\\{}$&#^_]|EOF)$/.test(o))
      throw new re("Expected a control sequence", a);
    for (var l = 0, c, d = [[]]; e.gullet.future().text !== "{"; )
      if (a = e.gullet.popToken(), a.text === "#") {
        if (e.gullet.future().text === "{") {
          c = e.gullet.future(), d[l].push("{");
          break;
        }
        if (a = e.gullet.popToken(), !/^[1-9]$/.test(a.text))
          throw new re('Invalid argument number "' + a.text + '"');
        if (parseInt(a.text) !== l + 1)
          throw new re('Argument number "' + a.text + '" out of order');
        l++, d.push([]);
      } else {
        if (a.text === "EOF")
          throw new re("Expected a macro definition");
        d[l].push(a.text);
      }
    var m = e.gullet.consumeArg(), v = m.tokens;
    return c && v.unshift(c), (n === "\\edef" || n === "\\xdef") && (v = e.gullet.expandTokens(v), v.reverse()), e.gullet.macros.set(o, {
      tokens: v,
      numArgs: l,
      delimiters: d
    }, n === z1[n]), {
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
    var e = t.parser, n = t.funcName, a = m3(e.gullet.popToken());
    e.gullet.consumeSpaces();
    var o = Nx(e);
    return p3(e, a, o, n === "\\\\globallet"), {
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
    var e = t.parser, n = t.funcName, a = m3(e.gullet.popToken()), o = e.gullet.popToken(), l = e.gullet.popToken();
    return p3(e, a, l, n === "\\\\globalfuture"), e.gullet.pushToken(l), e.gullet.pushToken(o), {
      type: "internal",
      mode: e.mode
    };
  }
});
var Vs = function(e, n, a) {
  var o = ot.math[e] && ot.math[e].replace, l = wd(o || e, n, a);
  if (!l)
    throw new Error("Unsupported symbol " + e + " and font size " + n + ".");
  return l;
}, Cd = function(e, n, a, o) {
  var l = a.havingBaseStyle(n), c = Q(o.concat(l.sizingClasses(a)), [e], a), d = l.sizeMultiplier / a.sizeMultiplier;
  return c.height *= d, c.depth *= d, c.maxFontSize = l.sizeMultiplier, c;
}, v3 = function(e, n, a) {
  var o = n.havingBaseStyle(a), l = (1 - n.sizeMultiplier / o.sizeMultiplier) * n.fontMetrics().axisHeight;
  e.classes.push("delimcenter"), e.style.top = se(l), e.height -= l, e.depth += l;
}, Lx = function(e, n, a, o, l, c) {
  var d = Qt(e, "Main-Regular", l, o), m = Cd(d, n, o, c);
  return v3(m, o, n), m;
}, Ix = function(e, n, a, o) {
  return Qt(e, "Size" + n + "-Regular", a, o);
}, g3 = function(e, n, a, o, l, c) {
  var d = Ix(e, n, l, o), m = Cd(Q(["delimsizing", "size" + n], [d], o), Ae.TEXT, o, c);
  return a && v3(m, o, Ae.TEXT), m;
}, Ic = function(e, n, a, o) {
  var l;
  n === "Size1-Regular" ? l = "delim-size1" : l = "delim-size4";
  var c = Q(["delimsizinginner", l], [Q([], [Qt(e, n, a, o)])]);
  return {
    type: "elem",
    elem: c
  };
}, Bc = function(e, n, a) {
  var o = ln["Size4-Regular"][e.charCodeAt(0)] ? ln["Size4-Regular"][e.charCodeAt(0)][4] : ln["Size1-Regular"][e.charCodeAt(0)][4], l = new vi("inner", Ow(e, Math.round(1e3 * n))), c = new Nn([l], {
    width: se(o),
    height: se(n),
    // Override CSS rule `.katex svg { width: 100% }`
    style: "width:" + se(o),
    viewBox: "0 0 " + 1e3 * o + " " + Math.round(1e3 * n),
    preserveAspectRatio: "xMinYMin"
  }), d = gi([], [c], a);
  return d.height = n, d.style.height = se(n), d.style.width = se(o), {
    type: "elem",
    elem: d
  };
}, D1 = 8e-3, Co = {
  type: "kern",
  size: -1 * D1
}, Bx = /* @__PURE__ */ new Set(["|", "\\lvert", "\\rvert", "\\vert"]), Ox = /* @__PURE__ */ new Set(["\\|", "\\lVert", "\\rVert", "\\Vert"]), y3 = function(e, n, a, o, l, c) {
  var d, m, v, y, w = "", S = 0;
  d = v = y = e, m = null;
  var E = "Size1-Regular";
  e === "\\uparrow" ? v = y = "⏐" : e === "\\Uparrow" ? v = y = "‖" : e === "\\downarrow" ? d = v = "⏐" : e === "\\Downarrow" ? d = v = "‖" : e === "\\updownarrow" ? (d = "\\uparrow", v = "⏐", y = "\\downarrow") : e === "\\Updownarrow" ? (d = "\\Uparrow", v = "‖", y = "\\Downarrow") : Bx.has(e) ? (v = "∣", w = "vert", S = 333) : Ox.has(e) ? (v = "∥", w = "doublevert", S = 556) : e === "[" || e === "\\lbrack" ? (d = "⎡", v = "⎢", y = "⎣", E = "Size4-Regular", w = "lbrack", S = 667) : e === "]" || e === "\\rbrack" ? (d = "⎤", v = "⎥", y = "⎦", E = "Size4-Regular", w = "rbrack", S = 667) : e === "\\lfloor" || e === "⌊" ? (v = d = "⎢", y = "⎣", E = "Size4-Regular", w = "lfloor", S = 667) : e === "\\lceil" || e === "⌈" ? (d = "⎡", v = y = "⎢", E = "Size4-Regular", w = "lceil", S = 667) : e === "\\rfloor" || e === "⌋" ? (v = d = "⎥", y = "⎦", E = "Size4-Regular", w = "rfloor", S = 667) : e === "\\rceil" || e === "⌉" ? (d = "⎤", v = y = "⎥", E = "Size4-Regular", w = "rceil", S = 667) : e === "(" || e === "\\lparen" ? (d = "⎛", v = "⎜", y = "⎝", E = "Size4-Regular", w = "lparen", S = 875) : e === ")" || e === "\\rparen" ? (d = "⎞", v = "⎟", y = "⎠", E = "Size4-Regular", w = "rparen", S = 875) : e === "\\{" || e === "\\lbrace" ? (d = "⎧", m = "⎨", y = "⎩", v = "⎪", E = "Size4-Regular") : e === "\\}" || e === "\\rbrace" ? (d = "⎫", m = "⎬", y = "⎭", v = "⎪", E = "Size4-Regular") : e === "\\lgroup" || e === "⟮" ? (d = "⎧", y = "⎩", v = "⎪", E = "Size4-Regular") : e === "\\rgroup" || e === "⟯" ? (d = "⎫", y = "⎭", v = "⎪", E = "Size4-Regular") : e === "\\lmoustache" || e === "⎰" ? (d = "⎧", y = "⎭", v = "⎪", E = "Size4-Regular") : (e === "\\rmoustache" || e === "⎱") && (d = "⎫", y = "⎩", v = "⎪", E = "Size4-Regular");
  var M = Vs(d, E, l), z = M.height + M.depth, A = Vs(v, E, l), j = A.height + A.depth, q = Vs(y, E, l), _ = q.height + q.depth, H = 0, Z = 1;
  if (m !== null) {
    var ee = Vs(m, E, l);
    H = ee.height + ee.depth, Z = 2;
  }
  var L = z + _ + H, O = Math.max(0, Math.ceil((n - L) / (Z * j))), ae = L + O * Z * j, le = o.fontMetrics().axisHeight;
  a && (le *= o.sizeMultiplier);
  var ze = ae / 2 - le, Te = [];
  if (w.length > 0) {
    var De = ae - z - _, je = Math.round(ae * 1e3), qe = Fw(w, Math.round(De * 1e3)), Ge = new vi(w, qe), ke = se(S / 1e3), te = se(je / 1e3), pe = new Nn([Ge], {
      width: ke,
      height: te,
      viewBox: "0 0 " + S + " " + je
    }), oe = gi([], [pe], o);
    oe.height = je / 1e3, oe.style.width = ke, oe.style.height = te, Te.push({
      type: "elem",
      elem: oe
    });
  } else {
    if (Te.push(Ic(y, E, l, o)), Te.push(Co), m === null) {
      var I = ae - z - _ + 2 * D1;
      Te.push(Bc(v, I, o));
    } else {
      var W = (ae - z - _ - H) / 2 + 2 * D1;
      Te.push(Bc(v, W, o)), Te.push(Co), Te.push(Ic(m, E, l, o)), Te.push(Co), Te.push(Bc(v, W, o));
    }
    Te.push(Co), Te.push(Ic(d, E, l, o));
  }
  var we = o.havingBaseStyle(Ae.TEXT), Re = We({
    positionType: "bottom",
    positionData: ze,
    children: Te
  });
  return Cd(Q(["delimsizing", "mult"], [Re], we), Ae.TEXT, o, c);
}, Oc = 80, Fc = 0.08, Vc = function(e, n, a, o, l) {
  var c = Bw(e, o, a), d = new vi(e, c), m = new Nn([d], {
    // Note: 1000:1 ratio of viewBox to document em width.
    width: "400em",
    height: se(n),
    viewBox: "0 0 400000 " + a,
    preserveAspectRatio: "xMinYMin slice"
  });
  return gi(["hide-tail"], [m], l);
}, Fx = function(e, n) {
  var a = n.havingBaseSizing(), o = k3("\\surd", e * a.sizeMultiplier, S3, a), l = a.sizeMultiplier, c = Math.max(0, n.minRuleThickness - n.fontMetrics().sqrtRuleThickness), d, m, v, y, w;
  return o.type === "small" ? (y = 1e3 + 1e3 * c + Oc, e < 1 ? l = 1 : e < 1.4 && (l = 0.7), m = (1 + c + Fc) / l, v = (1 + c) / l, d = Vc("sqrtMain", m, y, c, n), d.style.minWidth = "0.853em", w = 0.833 / l) : o.type === "large" ? (y = (1e3 + Oc) * Hs[o.size], v = (Hs[o.size] + c) / l, m = (Hs[o.size] + c + Fc) / l, d = Vc("sqrtSize" + o.size, m, y, c, n), d.style.minWidth = "1.02em", w = 1 / l) : (m = e + c + Fc, v = e + c, y = Math.floor(1e3 * e + c) + Oc, d = Vc("sqrtTall", m, y, c, n), d.style.minWidth = "0.742em", w = 1.056), d.height = v, d.style.height = se(m), {
    span: d,
    advanceWidth: w,
    // Calculate the actual line width.
    // This actually should depend on the chosen font -- e.g. \boldmath
    // should use the thicker surd symbols from e.g. KaTeX_Main-Bold, and
    // have thicker rules.
    ruleWidth: (n.fontMetrics().sqrtRuleThickness + c) * l
  };
}, w3 = /* @__PURE__ */ new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "⌊", "⌋", "\\lceil", "\\rceil", "⌈", "⌉", "\\surd"]), Vx = /* @__PURE__ */ new Set(["\\uparrow", "\\downarrow", "\\updownarrow", "\\Uparrow", "\\Downarrow", "\\Updownarrow", "|", "\\|", "\\vert", "\\Vert", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "⟮", "⟯", "\\lmoustache", "\\rmoustache", "⎰", "⎱"]), x3 = /* @__PURE__ */ new Set(["<", ">", "\\langle", "\\rangle", "/", "\\backslash", "\\lt", "\\gt"]), Hs = [0, 1.2, 1.8, 2.4, 3], b3 = function(e, n, a, o, l) {
  if (e === "<" || e === "\\lt" || e === "⟨" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "⟩") && (e = "\\rangle"), w3.has(e) || x3.has(e))
    return g3(e, n, !1, a, o, l);
  if (Vx.has(e))
    return y3(e, Hs[n], !1, a, o, l);
  throw new re("Illegal delimiter: '" + e + "'");
}, jx = [{
  type: "small",
  style: Ae.SCRIPTSCRIPT
}, {
  type: "small",
  style: Ae.SCRIPT
}, {
  type: "small",
  style: Ae.TEXT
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
}], qx = [{
  type: "small",
  style: Ae.SCRIPTSCRIPT
}, {
  type: "small",
  style: Ae.SCRIPT
}, {
  type: "small",
  style: Ae.TEXT
}, {
  type: "stack"
}], S3 = [{
  type: "small",
  style: Ae.SCRIPTSCRIPT
}, {
  type: "small",
  style: Ae.SCRIPT
}, {
  type: "small",
  style: Ae.TEXT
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
}], $x = function(e) {
  if (e.type === "small")
    return "Main-Regular";
  if (e.type === "large")
    return "Size" + e.size + "-Regular";
  if (e.type === "stack")
    return "Size4-Regular";
  var n = e.type;
  throw new Error("Add support for delim type '" + n + "' here.");
}, k3 = function(e, n, a, o) {
  for (var l = Math.min(2, 3 - o.style.size), c = l; c < a.length; c++) {
    var d = a[c];
    if (d.type === "stack")
      break;
    var m = Vs(e, $x(d), "math"), v = m.height + m.depth;
    if (d.type === "small") {
      var y = o.havingBaseStyle(d.style);
      v *= y.sizeMultiplier;
    }
    if (v > n)
      return d;
  }
  return a[a.length - 1];
}, P1 = function(e, n, a, o, l, c) {
  e === "<" || e === "\\lt" || e === "⟨" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "⟩") && (e = "\\rangle");
  var d;
  x3.has(e) ? d = jx : w3.has(e) ? d = S3 : d = qx;
  var m = k3(e, n, d, o);
  return m.type === "small" ? Lx(e, m.style, a, o, l, c) : m.type === "large" ? g3(e, m.size, a, o, l, c) : y3(e, n, a, o, l, c);
}, jc = function(e, n, a, o, l, c) {
  var d = o.fontMetrics().axisHeight * o.sizeMultiplier, m = 901, v = 5 / o.fontMetrics().ptPerEm, y = Math.max(n - d, a + d), w = Math.max(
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
}, r4 = {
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
}, Hx = /* @__PURE__ */ new Set(["(", "\\lparen", ")", "\\rparen", "[", "\\lbrack", "]", "\\rbrack", "\\{", "\\lbrace", "\\}", "\\rbrace", "\\lfloor", "\\rfloor", "⌊", "⌋", "\\lceil", "\\rceil", "⌈", "⌉", "<", ">", "\\langle", "⟨", "\\rangle", "⟩", "\\lt", "\\gt", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\lgroup", "\\rgroup", "⟮", "⟯", "\\lmoustache", "\\rmoustache", "⎰", "⎱", "/", "\\backslash", "|", "\\vert", "\\|", "\\Vert", "\\uparrow", "\\Uparrow", "\\downarrow", "\\Downarrow", "\\updownarrow", "\\Updownarrow", "."]);
function n4(t) {
  return "isMiddle" in t;
}
function vl(t, e) {
  var n = ml(t);
  if (n && Hx.has(n.text))
    return n;
  throw n ? new re("Invalid delimiter '" + n.text + "' after '" + e.funcName + "'", t) : new re("Invalid delimiter type '" + t.type + "'", t);
}
ue({
  type: "delimsizing",
  names: ["\\bigl", "\\Bigl", "\\biggl", "\\Biggl", "\\bigr", "\\Bigr", "\\biggr", "\\Biggr", "\\bigm", "\\Bigm", "\\biggm", "\\Biggm", "\\big", "\\Big", "\\bigg", "\\Bigg"],
  numArgs: 1,
  argTypes: ["primitive"],
  handler: (t, e) => {
    var n = vl(t0(e[0]), t);
    return {
      type: "delimsizing",
      mode: t.parser.mode,
      size: r4[t.funcName].size,
      mclass: r4[t.funcName].mclass,
      delim: n.text
    };
  },
  htmlBuilder: (t, e) => t.delim === "." ? Q([t.mclass]) : b3(t.delim, t.size, e, t.mode, [t.mclass]),
  mathmlBuilder: (t) => {
    var e = [];
    t.delim !== "." && e.push(Fr(t.delim, t.mode));
    var n = new ne("mo", e);
    t.mclass === "mopen" || t.mclass === "mclose" ? n.setAttribute("fence", "true") : n.setAttribute("fence", "false"), n.setAttribute("stretchy", "true");
    var a = se(Hs[t.size]);
    return n.setAttribute("minsize", a), n.setAttribute("maxsize", a), n;
  }
});
function i4(t) {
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
      delim: vl(e[0], t).text,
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
    var n = vl(e[0], t), a = t.parser;
    ++a.leftrightDepth;
    var o = a.parseExpression(!1);
    --a.leftrightDepth, a.expect("\\right", !1);
    var l = Be(a.parseFunction(), "leftright-right");
    return {
      type: "leftright",
      mode: a.mode,
      body: o,
      left: n.text,
      right: l.delim,
      rightColor: l.color
    };
  },
  htmlBuilder: (t, e) => {
    i4(t);
    for (var n = Rt(t.body, e, !0, ["mopen", "mclose"]), a = 0, o = 0, l = !1, c = 0; c < n.length; c++) {
      var d = n[c];
      n4(d) ? l = !0 : (a = Math.max(n[c].height, a), o = Math.max(n[c].depth, o));
    }
    a *= e.sizeMultiplier, o *= e.sizeMultiplier;
    var m;
    if (t.left === "." ? m = r0(e, ["mopen"]) : m = jc(t.left, a, o, e, t.mode, ["mopen"]), n.unshift(m), l)
      for (var v = 1; v < n.length; v++) {
        var y = n[v];
        if (n4(y)) {
          var w = y.isMiddle;
          n[v] = jc(w.delim, a, o, w.options, t.mode, []);
        }
      }
    var S;
    if (t.right === ".")
      S = r0(e, ["mclose"]);
    else {
      var E = t.rightColor ? e.withColor(t.rightColor) : e;
      S = jc(t.right, a, o, E, t.mode, ["mclose"]);
    }
    return n.push(S), Q(["minner"], n, e);
  },
  mathmlBuilder: (t, e) => {
    i4(t);
    var n = kr(t.body, e);
    if (t.left !== ".") {
      var a = new ne("mo", [Fr(t.left, t.mode)]);
      a.setAttribute("fence", "true"), n.unshift(a);
    }
    if (t.right !== ".") {
      var o = new ne("mo", [Fr(t.right, t.mode)]);
      o.setAttribute("fence", "true"), t.rightColor && o.setAttribute("mathcolor", t.rightColor), n.push(o);
    }
    return Sd(n);
  }
});
ue({
  type: "middle",
  names: ["\\middle"],
  numArgs: 1,
  primitive: !0,
  handler: (t, e) => {
    var n = vl(e[0], t);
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
    return t.delim === "." ? n = r0(e, []) : (n = b3(t.delim, 1, e, t.mode, []), n.isMiddle = {
      delim: t.delim,
      options: e
    }), n;
  },
  mathmlBuilder: (t, e) => {
    var n = t.delim === "\\vert" || t.delim === "|" ? Fr("|", "text") : Fr(t.delim, t.mode), a = new ne("mo", [n]);
    return a.setAttribute("fence", "true"), a.setAttribute("lspace", "0.05em"), a.setAttribute("rspace", "0.05em"), a;
  }
});
var _x = (t, e) => {
  var n = Va(Ue(t.body, e), e), a = t.label.slice(1), o = e.sizeMultiplier, l, c, d = In(t.body);
  if (a === "sout")
    l = Q(["katex-stretchy", "katex-sout"]), l.height = e.fontMetrics().defaultRuleThickness / o, c = -0.5 * e.fontMetrics().xHeight;
  else if (a === "phase") {
    var m = ht({
      number: 0.6,
      unit: "pt"
    }, e), v = ht({
      number: 0.35,
      unit: "ex"
    }, e), y = e.havingBaseSizing();
    o = o / y.sizeMultiplier;
    var w = n.height + n.depth + m + v;
    n.style.paddingLeft = se(w / 2 + m);
    var S = Math.floor(1e3 * w * o), E = Lw(S), M = new Nn([new vi("phase", E)], {
      width: "400em",
      height: se(S / 1e3),
      viewBox: "0 0 400000 " + S,
      preserveAspectRatio: "xMinYMin slice"
    });
    l = gi(["hide-tail"], [M], e), l.style.height = se(w), c = n.depth + m + v;
  } else {
    /cancel/.test(a) ? d || n.classes.push("cancel-pad") : a === "angl" ? n.classes.push("anglpad") : n.classes.push("boxpad");
    var z, A, j = 0;
    /box/.test(a) ? (j = Math.max(
      e.fontMetrics().fboxrule,
      // default
      e.minRuleThickness
    ), z = e.fontMetrics().fboxsep + (a === "colorbox" ? 0 : j), A = z) : a === "angl" ? (j = Math.max(e.fontMetrics().defaultRuleThickness, e.minRuleThickness), z = 4 * j, A = Math.max(0, 0.25 - n.depth)) : (z = d ? 0.2 : 0, A = z), l = gx(n, a, z, A, e), /fbox|boxed|fcolorbox/.test(a) ? (l.style.borderStyle = "solid", l.style.borderWidth = se(j)) : a === "angl" && j !== 0.049 && (l.style.borderTopWidth = se(j), l.style.borderRightWidth = se(j)), c = n.depth + A, t.backgroundColor && (l.style.backgroundColor = t.backgroundColor, t.borderColor && (l.style.borderColor = t.borderColor));
  }
  var q;
  if (t.backgroundColor)
    q = We({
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
    var _ = /cancel|phase/.test(a) ? ["svg-align"] : [];
    q = We({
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
          wrapperClasses: _
        }
      ]
    });
  }
  return /cancel/.test(a) && (q.height = n.height, q.depth = n.depth), /cancel/.test(a) && !d ? Q(["mord", "cancel-lap"], [q], e) : Q(["mord"], [q], e);
}, Ux = (t, e) => {
  var n, a = new ne(t.label.includes("colorbox") ? "mpadded" : "menclose", [Qe(t.body, e)]);
  switch (t.label) {
    case "\\cancel":
      a.setAttribute("notation", "updiagonalstrike");
      break;
    case "\\bcancel":
      a.setAttribute("notation", "downdiagonalstrike");
      break;
    case "\\phase":
      a.setAttribute("notation", "phasorangle");
      break;
    case "\\sout":
      a.setAttribute("notation", "horizontalstrike");
      break;
    case "\\fbox":
      a.setAttribute("notation", "box");
      break;
    case "\\angl":
      a.setAttribute("notation", "actuarial");
      break;
    case "\\fcolorbox":
    case "\\colorbox":
      if (n = e.fontMetrics().fboxsep * e.fontMetrics().ptPerEm, a.setAttribute("width", "+" + 2 * n + "pt"), a.setAttribute("height", "+" + 2 * n + "pt"), a.setAttribute("lspace", n + "pt"), a.setAttribute("voffset", n + "pt"), t.label === "\\fcolorbox") {
        var o = Math.max(
          e.fontMetrics().fboxrule,
          // default
          e.minRuleThickness
        );
        a.setAttribute("style", "border: " + se(o) + " solid " + t.borderColor);
      }
      break;
    case "\\xcancel":
      a.setAttribute("notation", "updiagonalstrike downdiagonalstrike");
      break;
  }
  return t.backgroundColor && a.setAttribute("mathbackground", t.backgroundColor), a;
};
ue({
  type: "enclose",
  names: ["\\colorbox"],
  numArgs: 2,
  allowedInText: !0,
  argTypes: ["color", "hbox"],
  handler(t, e, n) {
    var a = t.parser, o = t.funcName, l = Be(e[0], "color-token").color, c = e[1];
    return {
      type: "enclose",
      mode: a.mode,
      label: o,
      backgroundColor: l,
      body: c
    };
  },
  htmlBuilder: _x,
  mathmlBuilder: Ux
});
ue({
  type: "enclose",
  names: ["\\fcolorbox"],
  numArgs: 3,
  allowedInText: !0,
  argTypes: ["color", "color", "hbox"],
  handler(t, e, n) {
    var a = t.parser, o = t.funcName, l = Be(e[0], "color-token").color, c = Be(e[1], "color-token").color, d = e[2];
    return {
      type: "enclose",
      mode: a.mode,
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
    var n = t.parser, a = t.funcName, o = e[0];
    return {
      type: "enclose",
      mode: n.mode,
      label: a,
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
    var n = t.parser, a = t.funcName;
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
      label: a,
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
var E3 = {};
function cn(t) {
  for (var e = t.type, n = t.names, a = t.props, o = t.handler, l = t.htmlBuilder, c = t.mathmlBuilder, d = {
    type: e,
    numArgs: a.numArgs || 0,
    allowedInText: !1,
    numOptionalArgs: 0,
    handler: o
  }, m = 0; m < n.length; ++m)
    E3[n[m]] = d;
  l && (Js[e] = l), c && (e0[e] = c);
}
var C3 = {};
function k(t, e) {
  C3[t] = e;
}
class dr {
  // End offset, zero-based exclusive.
  constructor(e, n, a) {
    this.lexer = void 0, this.start = void 0, this.end = void 0, this.lexer = e, this.start = n, this.end = a;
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
    return new xr(n, dr.range(this, e));
  }
}
function a4(t) {
  var e = [];
  t.consumeSpaces();
  var n = t.fetch().text;
  for (n === "\\relax" && (t.consume(), t.consumeSpaces(), n = t.fetch().text); n === "\\hline" || n === "\\hdashline"; )
    t.consume(), e.push(n === "\\hdashline"), t.consumeSpaces(), n = t.fetch().text;
  return e;
}
var gl = (t) => {
  var e = t.parser.settings;
  if (!e.displayMode)
    throw new re("{" + t.envName + "} can be used only in display mode.");
}, Wx = /* @__PURE__ */ new Set(["gather", "gather*"]);
function Td(t) {
  if (!t.includes("ed"))
    return !t.includes("*");
}
function xi(t, e, n) {
  var a = e.hskipBeforeAndAfter, o = e.addJot, l = e.cols, c = e.arraystretch, d = e.colSeparationType, m = e.autoTag, v = e.singleRow, y = e.emptySingleRow, w = e.maxNumCols, S = e.leqno;
  if (t.gullet.beginGroup(), v || t.gullet.macros.set("\\cr", "\\\\\\relax"), !c) {
    var E = t.gullet.expandMacroAsText("\\arraystretch");
    if (E == null)
      c = 1;
    else if (c = parseFloat(E), !c || c < 0)
      throw new re("Invalid \\arraystretch: " + E);
  }
  t.gullet.beginGroup();
  var M = [], z = [M], A = [], j = [], q = m != null ? [] : void 0;
  function _() {
    m && t.gullet.macros.set("\\@eqnsw", "1", !0);
  }
  function H() {
    q && (t.gullet.macros.get("\\df@tag") ? (q.push(t.subparse([new xr("\\df@tag")])), t.gullet.macros.set("\\df@tag", void 0, !0)) : q.push(!!m && t.gullet.macros.get("\\@eqnsw") === "1"));
  }
  for (_(), j.push(a4(t)); ; ) {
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
    }), M.push(ee);
    var L = t.fetch().text;
    if (L === "&") {
      if (w && M.length === w) {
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
      H(), M.length === 1 && ee.type === "styling" && ee.body.length === 1 && ee.body[0].type === "ordgroup" && ee.body[0].body.length === 0 && (z.length > 1 || !y) && !Array.isArray(q?.[q.length - 1]) && !(m && q?.[q.length - 1] === !0) && z.pop(), j.length < z.length + 1 && j.push([]);
      break;
    } else if (L === "\\\\") {
      t.consume();
      var O = void 0;
      t.gullet.future().text !== " " && (O = t.parseSizeGroup(!0)), A.push(O ? O.value : null), H(), j.push(a4(t)), M = [], z.push(M), _();
    } else
      throw new re("Expected & or \\\\ or \\cr or \\end", t.nextToken);
  }
  return t.gullet.endGroup(), t.gullet.endGroup(), {
    type: "array",
    mode: t.mode,
    addJot: o,
    arraystretch: c,
    body: z,
    cols: l,
    rowGaps: A,
    hskipBeforeAndAfter: a,
    hLinesBeforeRow: j,
    colSeparationType: d,
    tags: q,
    leqno: S
  };
}
function Md(t) {
  return t.slice(0, 1) === "d" ? "display" : "text";
}
var dn = function(e, n) {
  var a, o, l = e.body.length, c = e.hLinesBeforeRow, d = 0, m = new Array(l), v = [], y = Math.max(
    // From LaTeX \showthe\arrayrulewidth. Equals 0.04 em.
    n.fontMetrics().arrayRuleWidth,
    n.minRuleThickness
  ), w = 1 / n.fontMetrics().ptPerEm, S = 5 * w;
  if (e.colSeparationType && e.colSeparationType === "small") {
    var E = n.havingStyle(Ae.SCRIPT).sizeMultiplier;
    S = 0.2778 * (E / n.sizeMultiplier);
  }
  var M = e.colSeparationType === "CD" ? ht({
    number: 3,
    unit: "ex"
  }, n) : 12 * w, z = 3 * w, A = e.arraystretch * M, j = 0.7 * A, q = 0.3 * A, _ = 0;
  function H(Tr) {
    for (var jr = 0; jr < Tr.length; ++jr)
      jr > 0 && (_ += 0.25), v.push({
        pos: _,
        isDashed: Tr[jr]
      });
  }
  for (H(c[0]), a = 0; a < e.body.length; ++a) {
    var Z = e.body[a], ee = j, L = q;
    d < Z.length && (d = Z.length);
    var O = {
      cells: new Array(Z.length),
      height: 0,
      depth: 0,
      pos: 0
    };
    for (o = 0; o < Z.length; ++o) {
      var ae = Ue(Z[o], n);
      L < ae.depth && (L = ae.depth), ee < ae.height && (ee = ae.height), O.cells[o] = ae;
    }
    var le = e.rowGaps[a], ze = 0;
    le && (ze = ht(le, n), ze > 0 && (ze += q, L < ze && (L = ze), ze = 0)), e.addJot && a < e.body.length - 1 && (L += z), O.height = ee, O.depth = L, _ += ee, O.pos = _, _ += L + ze, m[a] = O, H(c[a + 1]);
  }
  var Te = _ / 2 + n.fontMetrics().axisHeight, De = e.cols || [], je = [], qe, Ge, ke = [];
  if (e.tags && e.tags.some((Tr) => Tr))
    for (a = 0; a < l; ++a) {
      var te = m[a], pe = te.pos - Te, oe = e.tags[a], I = void 0;
      oe === !0 ? I = Q(["eqn-num"], [], n) : oe === !1 ? I = Q([], [], n) : I = Q([], Rt(oe, n, !0), n), I.depth = te.depth, I.height = te.height, ke.push({
        type: "elem",
        elem: I,
        shift: pe
      });
    }
  for (
    o = 0, Ge = 0;
    // Continue while either there are more columns or more column
    // descriptions, so trailing separators don't get lost.
    o < d || Ge < De.length;
    ++o, ++Ge
  ) {
    for (var W, we = De[Ge], Re = !0; ((Le = we) == null ? void 0 : Le.type) === "separator"; ) {
      var Le;
      if (Re || (qe = Q(["arraycolsep"], []), qe.style.width = se(n.fontMetrics().doubleRuleSep), je.push(qe)), we.separator === "|" || we.separator === ":") {
        var Fe = we.separator === "|" ? "solid" : "dashed", Ne = Q(["vertical-separator"], [], n);
        Ne.style.height = se(_), Ne.style.borderRightWidth = se(y), Ne.style.borderRightStyle = Fe, Ne.style.margin = "0 " + se(-y / 2);
        var Me = _ - Te;
        Me && (Ne.style.verticalAlign = se(-Me)), je.push(Ne);
      } else
        throw new re("Invalid separator type: " + we.separator);
      Ge++, we = De[Ge], Re = !1;
    }
    if (!(o >= d)) {
      var Ve = void 0;
      if (o > 0 || e.hskipBeforeAndAfter) {
        var it, fr;
        Ve = (it = (fr = we) == null ? void 0 : fr.pregap) != null ? it : S, Ve !== 0 && (qe = Q(["arraycolsep"], []), qe.style.width = se(Ve), je.push(qe));
      }
      var fn = [];
      for (a = 0; a < l; ++a) {
        var tr = m[a], Er = tr.cells[o];
        if (Er) {
          var Fn = tr.pos - Te;
          Er.depth = tr.depth, Er.height = tr.height, fn.push({
            type: "elem",
            elem: Er,
            shift: Fn
          });
        }
      }
      var Vn = We({
        positionType: "individualShift",
        children: fn
      }), Wt = Q(["col-align-" + (((W = we) == null ? void 0 : W.align) || "c")], [Vn]);
      if (je.push(Wt), o < d - 1 || e.hskipBeforeAndAfter) {
        var Zr, Vr;
        Ve = (Zr = (Vr = we) == null ? void 0 : Vr.postgap) != null ? Zr : S, Ve !== 0 && (qe = Q(["arraycolsep"], []), qe.style.width = se(Ve), je.push(qe));
      }
    }
  }
  var Gt = Q(["mtable"], je);
  if (v.length > 0) {
    for (var Cr = Fa("katex-hline", n, y), bi = Fa("katex-hdashline", n, y), Jr = [{
      type: "elem",
      elem: Gt,
      shift: 0
    }]; v.length > 0; ) {
      var Si = v.pop(), mn = Si.pos - Te;
      Si.isDashed ? Jr.push({
        type: "elem",
        elem: bi,
        shift: mn
      }) : Jr.push({
        type: "elem",
        elem: Cr,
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
  var ki = We({
    positionType: "individualShift",
    children: ke
  }), Ei = Q(["katex-tag"], [ki], n);
  return On([Gt, Ei]);
}, Gx = {
  c: "center ",
  l: "left ",
  r: "right "
}, hn = function(e, n) {
  for (var a = [], o = new ne("mtd", [], ["mtr-glue"]), l = new ne("mtd", [], ["mml-eqn-num"]), c = 0; c < e.body.length; c++) {
    for (var d = e.body[c], m = [], v = 0; v < d.length; v++)
      m.push(new ne("mtd", [Qe(d[v], n)]));
    e.tags && e.tags[c] && (m.unshift(o), m.push(o), e.leqno ? m.unshift(l) : m.push(l)), a.push(new ne("mtr", m));
  }
  var y = new ne("mtable", a), w = e.arraystretch === 0.5 ? 0.1 : 0.16 + e.arraystretch - 1 + (e.addJot ? 0.09 : 0);
  y.setAttribute("rowspacing", se(w));
  var S = "", E = "";
  if (e.cols && e.cols.length > 0) {
    var M = e.cols, z = "", A = !1, j = 0, q = M.length;
    M[0].type === "separator" && (S += "top ", j = 1), M[M.length - 1].type === "separator" && (S += "bottom ", q -= 1);
    for (var _ = j; _ < q; _++) {
      var H = M[_];
      H.type === "align" ? (E += Gx[H.align], A && (z += "none "), A = !0) : H.type === "separator" && A && (z += H.separator === "|" ? "solid " : "dashed ", A = !1);
    }
    y.setAttribute("columnalign", E.trim()), /[sd]/.test(z) && y.setAttribute("columnlines", z.trim());
  }
  if (e.colSeparationType === "align") {
    for (var Z = e.cols || [], ee = "", L = 1; L < Z.length; L++)
      ee += L % 2 ? "0em " : "1em ";
    y.setAttribute("columnspacing", ee.trim());
  } else e.colSeparationType === "alignat" || e.colSeparationType === "gather" ? y.setAttribute("columnspacing", "0em") : e.colSeparationType === "small" ? y.setAttribute("columnspacing", "0.2778em") : e.colSeparationType === "CD" ? y.setAttribute("columnspacing", "0.5em") : y.setAttribute("columnspacing", "1em");
  var O = "", ae = e.hLinesBeforeRow;
  S += ae[0].length > 0 ? "left " : "", S += ae[ae.length - 1].length > 0 ? "right " : "";
  for (var le = 1; le < ae.length - 1; le++)
    O += ae[le].length === 0 ? "none " : ae[le][0] ? "dashed " : "solid ";
  return /[sd]/.test(O) && y.setAttribute("rowlines", O.trim()), S !== "" && (y = new ne("menclose", [y]), y.setAttribute("notation", S.trim())), e.arraystretch && e.arraystretch < 1 && (y = new ne("mstyle", [y]), y.setAttribute("scriptlevel", "1")), y;
}, T3 = function(e, n) {
  e.envName.includes("ed") || gl(e);
  var a = [], o = e.envName === "split", l = xi(e.parser, {
    cols: a,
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
    var v = "Number of columns should be a positive integer", y = Ed(n[0], v);
    if (!/^[0-9]+$/.test(y) || Number(y) < 1)
      throw new re(v, n[0]);
    c = Number(y), d = c * 2;
  }
  var w = !d;
  l.body.forEach(function(z) {
    for (var A = 1; A < z.length; A += 2) {
      var j = Be(z[A], "styling"), q = Be(j.body[0], "ordgroup");
      q.body.unshift(m);
    }
    if (w)
      d < z.length && (d = z.length);
    else {
      var _ = z.length / 2;
      if (c < _)
        throw new re("Too many math in a row: " + ("expected " + c + ", but got " + _), z[0]);
    }
  });
  for (var S = 0; S < d; ++S) {
    var E = "r", M = 0;
    S % 2 === 1 ? E = "l" : S > 0 && w && (M = 1), a[S] = {
      type: "align",
      align: E,
      pregap: M,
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
    var n = ml(e[0]), a = n ? [e[0]] : Be(e[0], "ordgroup").body, o = a.map(function(c) {
      var d = fl(c), m = d.text;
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
    }[t.envName.replace("*", "")], n = "c", a = {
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
        o.consume(), o.consumeSpaces(), o.expect("]"), o.consume(), a.cols = [{
          type: "align",
          align: n
        }];
      }
    }
    var l = xi(t.parser, a, Md(t.envName)), c = Math.max(0, ...l.body.map((d) => d.length));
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
    var n = ml(e[0]), a = n ? [e[0]] : Be(e[0], "ordgroup").body, o = a.map(function(d) {
      var m = fl(d), v = m.text;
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
    Wx.has(t.envName) && gl(t);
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
    gl(t);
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
    return gl(t), zx(t.parser);
  },
  htmlBuilder: dn,
  mathmlBuilder: hn
});
k("\\nonumber", "\\gdef\\@eqnsw{0}");
k("\\notag", "\\nonumber");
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
var s4 = E3;
ue({
  type: "environment",
  names: ["\\begin", "\\end"],
  numArgs: 1,
  argTypes: ["text"],
  handler(t, e) {
    var n = t.parser, a = t.funcName, o = e[0];
    if (o.type !== "ordgroup")
      throw new re("Invalid environment name", o);
    var l = Ed(o, "Environment name should contain only text characters and spaces", !0);
    if (a === "\\begin") {
      if (!Object.prototype.hasOwnProperty.call(s4, l))
        throw new re("No such environment: " + l, o);
      var c = s4[l], d = n.parseArguments("\\begin{" + l + "}", c), m = d.args, v = d.optArgs, y = {
        mode: n.mode,
        envName: l,
        parser: n
      }, w = c.handler(y, m, v);
      n.expect("\\end", !1);
      var S = n.nextToken, E = Be(n.parseFunction(), "environment");
      if (E.name !== l)
        throw new re("Mismatch: \\begin{" + l + "} matched by \\end{" + E.name + "}", S);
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
var Yx = (t, e) => {
  var n = t.font, a = e.withFont(n);
  return Ue(t.body, a);
}, Kx = (t, e) => {
  var n = t.font, a = e.withFont(n);
  return Qe(t.body, a);
}, o4 = {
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
    var n = t.parser, a = t.funcName, o = t0(e[0]), l = a in o4 ? o4[a] : a;
    return {
      type: "font",
      mode: n.mode,
      font: l.slice(1),
      body: o
    };
  },
  htmlBuilder: Yx,
  mathmlBuilder: Kx
});
ue({
  type: "mclass",
  names: ["\\boldsymbol", "\\bm"],
  numArgs: 1,
  handler: (t, e) => {
    var n = t.parser, a = e[0];
    return {
      type: "mclass",
      mode: n.mode,
      mclass: pl(a),
      body: [{
        type: "font",
        mode: n.mode,
        font: "boldsymbol",
        body: a
      }],
      isCharacterBox: In(a)
    };
  }
});
ue({
  type: "font",
  names: ["\\rm", "\\sf", "\\tt", "\\bf", "\\it", "\\cal"],
  numArgs: 0,
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.parser, a = t.funcName, o = t.breakOnTokenText, l = n.mode, c = n.parseExpression(!0, o);
    return {
      type: "font",
      mode: l,
      font: "math" + a.slice(1),
      body: {
        type: "ordgroup",
        mode: n.mode,
        body: c
      }
    };
  }
});
var Xx = (t, e) => {
  var n = e.style, a = n.fracNum(), o = n.fracDen(), l;
  l = e.havingStyle(a);
  var c = Ue(t.numer, l, e);
  if (t.continued) {
    var d = 8.5 / e.fontMetrics().ptPerEm, m = 3.5 / e.fontMetrics().ptPerEm;
    c.height = c.height < d ? d : c.height, c.depth = c.depth < m ? m : c.depth;
  }
  l = e.havingStyle(o);
  var v = Ue(t.denom, l, e), y, w, S;
  t.hasBarLine ? (t.barSize ? (w = ht(t.barSize, e), y = Fa("frac-line", e, w)) : y = Fa("frac-line", e), w = y.height, S = y.height) : (y = null, w = 0, S = e.fontMetrics().defaultRuleThickness);
  var E, M, z;
  n.size === Ae.DISPLAY.size ? (E = e.fontMetrics().num1, w > 0 ? M = 3 * S : M = 7 * S, z = e.fontMetrics().denom1) : (w > 0 ? (E = e.fontMetrics().num2, M = S) : (E = e.fontMetrics().num3, M = 3 * S), z = e.fontMetrics().denom2);
  var A;
  if (y) {
    var q = e.fontMetrics().axisHeight;
    E - c.depth - (q + 0.5 * w) < M && (E += M - (E - c.depth - (q + 0.5 * w))), q - 0.5 * w - (v.height - z) < M && (z += M - (q - 0.5 * w - (v.height - z)));
    var _ = -(q - 0.5 * w);
    A = We({
      positionType: "individualShift",
      children: [{
        type: "elem",
        elem: v,
        shift: z
      }, {
        type: "elem",
        elem: y,
        shift: _
      }, {
        type: "elem",
        elem: c,
        shift: -E
      }]
    });
  } else {
    var j = E - c.depth - (v.height - z);
    j < M && (E += 0.5 * (M - j), z += 0.5 * (M - j)), A = We({
      positionType: "individualShift",
      children: [{
        type: "elem",
        elem: v,
        shift: z
      }, {
        type: "elem",
        elem: c,
        shift: -E
      }]
    });
  }
  l = e.havingStyle(n), A.height *= l.sizeMultiplier / e.sizeMultiplier, A.depth *= l.sizeMultiplier / e.sizeMultiplier;
  var H;
  n.size === Ae.DISPLAY.size ? H = e.fontMetrics().delim1 : n.size === Ae.SCRIPTSCRIPT.size ? H = e.havingStyle(Ae.SCRIPT).fontMetrics().delim2 : H = e.fontMetrics().delim2;
  var Z, ee;
  return t.leftDelim == null ? Z = r0(e, ["mopen"]) : Z = P1(t.leftDelim, H, !0, e.havingStyle(n), t.mode, ["mopen"]), t.continued ? ee = Q([]) : t.rightDelim == null ? ee = r0(e, ["mclose"]) : ee = P1(t.rightDelim, H, !0, e.havingStyle(n), t.mode, ["mclose"]), Q(["mord"].concat(l.sizingClasses(e)), [Z, Q(["mfrac"], [A]), ee], e);
}, Qx = (t, e) => {
  var n = new ne("mfrac", [Qe(t.numer, e), Qe(t.denom, e)]);
  if (!t.hasBarLine)
    n.setAttribute("linethickness", "0px");
  else if (t.barSize) {
    var a = ht(t.barSize, e);
    n.setAttribute("linethickness", se(a));
  }
  if (t.leftDelim != null || t.rightDelim != null) {
    var o = [];
    if (t.leftDelim != null) {
      var l = new ne("mo", [new xt(t.leftDelim.replace("\\", ""))]);
      l.setAttribute("fence", "true"), o.push(l);
    }
    if (o.push(n), t.rightDelim != null) {
      var c = new ne("mo", [new xt(t.rightDelim.replace("\\", ""))]);
      c.setAttribute("fence", "true"), o.push(c);
    }
    return Sd(o);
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
    var n = t.parser, a = t.funcName, o = e[0], l = e[1], c, d = null, m = null;
    switch (a) {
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
    var v = a === "\\cfrac", y = null;
    return v || a.startsWith("\\d") ? y = "display" : a.startsWith("\\t") && (y = "text"), M3({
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
  htmlBuilder: Xx,
  mathmlBuilder: Qx
});
ue({
  type: "infix",
  names: ["\\over", "\\choose", "\\atop", "\\brace", "\\brack"],
  numArgs: 0,
  infix: !0,
  handler(t) {
    var e = t.parser, n = t.funcName, a = t.token, o;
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
      token: a
    };
  }
});
var l4 = ["display", "text", "script", "scriptscript"], u4 = function(e) {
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
    var n = t.parser, a = e[4], o = e[5], l = t0(e[0]), c = l.type === "atom" && l.family === "open" ? u4(l.text) : null, d = t0(e[1]), m = d.type === "atom" && d.family === "close" ? u4(d.text) : null, v = Be(e[2], "size"), y, w = null;
    v.isBlank ? y = !0 : (w = v.value, y = w.number > 0);
    var S = null, E = e[3];
    if (E.type === "ordgroup") {
      if (E.body.length > 0) {
        var M = Be(E.body[0], "textord");
        S = l4[Number(M.text)];
      }
    } else
      E = Be(E, "textord"), S = l4[Number(E.text)];
    return M3({
      type: "genfrac",
      mode: n.mode,
      numer: a,
      denom: o,
      continued: !1,
      hasBarLine: y,
      barSize: w,
      leftDelim: c,
      rightDelim: m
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
    var a = t.token;
    return {
      type: "infix",
      mode: n.mode,
      replaceWith: "\\\\abovefrac",
      size: Be(e[0], "size").value,
      token: a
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
    var a = e[0], o = Be(e[1], "infix").size;
    if (!o)
      throw new Error("\\\\abovefrac expected size, but got " + String(o));
    var l = e[2], c = o.number > 0;
    return {
      type: "genfrac",
      mode: n.mode,
      numer: a,
      denom: l,
      continued: !1,
      hasBarLine: c,
      barSize: o,
      leftDelim: null,
      rightDelim: null
    };
  }
});
var R3 = (t, e) => {
  var n = e.style, a, o;
  t.type === "supsub" ? (a = t.sup ? Ue(t.sup, e.havingStyle(n.sup()), e) : Ue(t.sub, e.havingStyle(n.sub()), e), o = Be(t.base, "horizBrace")) : o = Be(t, "horizBrace");
  var l = Ue(o.base, e.havingBaseStyle(Ae.DISPLAY)), c = hl(o, e), d;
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
  }), a) {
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
        elem: a
      }]
    }) : d = We({
      positionType: "bottom",
      positionData: m.depth + 0.2 + a.height + a.depth,
      children: [{
        type: "elem",
        elem: a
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
}, Zx = (t, e) => {
  var n = dl(t.label);
  return new ne(t.isOver ? "mover" : "munder", [Qe(t.base, e), n]);
};
ue({
  type: "horizBrace",
  names: ["\\overbrace", "\\underbrace", "\\overbracket", "\\underbracket"],
  numArgs: 1,
  handler(t, e) {
    var n = t.parser, a = t.funcName;
    return {
      type: "horizBrace",
      mode: n.mode,
      label: a,
      isOver: a.includes("\\over"),
      base: e[0]
    };
  },
  htmlBuilder: R3,
  mathmlBuilder: Zx
});
ue({
  type: "href",
  names: ["\\href"],
  numArgs: 2,
  argTypes: ["url", "original"],
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.parser, a = e[1], o = Be(e[0], "url").url;
    return n.settings.isTrusted({
      command: "\\href",
      url: o
    }) ? {
      type: "href",
      mode: n.mode,
      href: o,
      body: wt(a)
    } : n.formatUnsupportedCmd("\\href");
  },
  htmlBuilder: (t, e) => {
    var n = Rt(t.body, e, !1);
    return ex(t.href, [], n, e);
  },
  mathmlBuilder: (t, e) => {
    var n = yi(t.body, e);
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
    var n = t.parser, a = Be(e[0], "url").url;
    if (!n.settings.isTrusted({
      command: "\\url",
      url: a
    }))
      return n.formatUnsupportedCmd("\\url");
    for (var o = [], l = 0; l < a.length; l++) {
      var c = a[l];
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
      href: a,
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
    var n = Rt(t.body, e.withFont(""), !1);
    return On(n);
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
    var n = t.parser, a = t.funcName;
    t.token;
    var o = Be(e[0], "raw").string, l = e[1];
    n.settings.strict && hr({
      strict: n.settings.strict,
      errorCode: "htmlExtension",
      errorMsg: "HTML extension is disabled on strict mode",
      report: !0
    });
    var c, d = {};
    switch (a) {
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
        for (var S = 0; S < v.length; S++) {
          var E = v[S], M = E.indexOf("=");
          if (M < 0)
            throw new re("\\htmlData key/value '" + E + "' missing equals sign");
          var z = E.slice(0, M), A = E.slice(M + 1);
          d["data-" + z.trim()] = A;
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
    } : n.formatUnsupportedCmd(a);
  },
  htmlBuilder: (t, e) => {
    var n = Rt(t.body, e, !1), a = ["enclosing"];
    t.attributes.class && a.push(...t.attributes.class.trim().split(/\s+/));
    var o = Q(a, n, e);
    for (var l of Object.entries(t.attributes)) {
      var c = l[0], d = l[1];
      c !== "class" && o.setAttribute(c, d);
    }
    return o;
  },
  mathmlBuilder: (t, e) => yi(t.body, e)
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
    var n = Rt(t.html, e, !1);
    return On(n);
  },
  mathmlBuilder: (t, e) => yi(t.mathml, e)
});
var qc = function(e) {
  if (/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e))
    return {
      number: +e,
      unit: "bp"
    };
  var n = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);
  if (!n)
    throw new re("Invalid size: '" + e + "' in \\includegraphics");
  var a = {
    number: +(n[1] + n[2]),
    // sign + magnitude, cast to number
    unit: n[3]
  };
  if (!Q5(a))
    throw new re("Invalid unit: '" + a.unit + "' in \\includegraphics.");
  return a;
};
ue({
  type: "includegraphics",
  names: ["\\includegraphics"],
  numArgs: 1,
  numOptionalArgs: 1,
  argTypes: ["raw", "url"],
  allowedInText: !1,
  handler: (t, e, n) => {
    var a = t.parser, o = {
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
      for (var m = Be(n[0], "raw").string, v = m.split(","), y = 0; y < v.length; y++) {
        var w = v[y].split("=");
        if (w.length === 2) {
          var S = w[1].trim();
          switch (w[0].trim()) {
            case "alt":
              d = S;
              break;
            case "width":
              o = qc(S);
              break;
            case "height":
              l = qc(S);
              break;
            case "totalheight":
              c = qc(S);
              break;
            default:
              throw new re("Invalid key: '" + w[0] + "' in \\includegraphics.");
          }
        }
      }
    var E = Be(e[0], "url").url;
    return d === "" && (d = E, d = d.replace(/^.*[\\/]/, ""), d = d.substring(0, d.lastIndexOf("."))), a.settings.isTrusted({
      command: "\\includegraphics",
      url: E
    }) ? {
      type: "includegraphics",
      mode: a.mode,
      alt: d,
      width: o,
      height: l,
      totalheight: c,
      src: E
    } : a.formatUnsupportedCmd("\\includegraphics");
  },
  htmlBuilder: (t, e) => {
    var n = ht(t.height, e), a = 0;
    t.totalheight.number > 0 && (a = ht(t.totalheight, e) - n);
    var o = 0;
    t.width.number > 0 && (o = ht(t.width, e));
    var l = {
      height: se(n + a)
    };
    o > 0 && (l.width = se(o)), a > 0 && (l.verticalAlign = se(-a));
    var c = new $w(t.src, t.alt, l);
    return c.height = n, c.depth = a, c;
  },
  mathmlBuilder: (t, e) => {
    var n = new ne("mglyph", []);
    n.setAttribute("alt", t.alt);
    var a = ht(t.height, e), o = 0;
    if (t.totalheight.number > 0 && (o = ht(t.totalheight, e) - a, n.setAttribute("valign", se(-o))), n.setAttribute("height", se(a + o)), t.width.number > 0) {
      var l = ht(t.width, e);
      n.setAttribute("width", se(l));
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
    var n = t.parser, a = t.funcName, o = Be(e[0], "size");
    if (n.settings.strict) {
      var l = a[1] === "m", c = o.value.unit === "mu";
      l ? (c || hr({
        strict: n.settings.strict,
        errorCode: "mathVsTextUnits",
        errorMsg: "LaTeX's " + a + " supports only mu units, " + ("not " + o.value.unit + " units"),
        report: !0
      }), n.mode !== "math" && hr({
        strict: n.settings.strict,
        errorCode: "mathVsTextUnits",
        errorMsg: "LaTeX's " + a + " works only in math mode",
        report: !0
      })) : c && hr({
        strict: n.settings.strict,
        errorCode: "mathVsTextUnits",
        errorMsg: "LaTeX's " + a + " doesn't support mu units",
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
    return n3(t.dimension, e);
  },
  mathmlBuilder(t, e) {
    var n = ht(t.dimension, e);
    return new u3(n);
  }
});
ue({
  type: "lap",
  names: ["\\mathllap", "\\mathrlap", "\\mathclap"],
  numArgs: 1,
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.parser, a = t.funcName, o = e[0];
    return {
      type: "lap",
      mode: n.mode,
      alignment: a.slice(5),
      body: o
    };
  },
  htmlBuilder: (t, e) => {
    var n;
    t.alignment === "clap" ? (n = Q([], [Ue(t.body, e)]), n = Q(["katex-inner"], [n], e)) : n = Q(["katex-inner"], [Ue(t.body, e)]);
    var a = Q(["katex-fix"], []), o = Q([t.alignment], [n, a], e), l = Q(["katex-strut"]);
    return l.style.height = se(o.height + o.depth), o.depth && (l.style.verticalAlign = se(-o.depth)), o.children.unshift(l), o = Q(["katex-thinbox"], [o], e), Q(["mord", "katex-vbox"], [o], e);
  },
  mathmlBuilder: (t, e) => {
    var n = new ne("mpadded", [Qe(t.body, e)]);
    if (t.alignment !== "rlap") {
      var a = t.alignment === "llap" ? "-1" : "-0.5";
      n.setAttribute("lspace", a + "width");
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
    var n = t.funcName, a = t.parser, o = a.mode;
    a.switchMode("math");
    var l = n === "\\(" ? "\\)" : "$", c = a.parseExpression(!1, l);
    return a.expect(l), a.switchMode(o), {
      type: "styling",
      mode: a.mode,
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
var c4 = (t, e) => {
  switch (e.style.size) {
    case Ae.DISPLAY.size:
      return t.display;
    case Ae.TEXT.size:
      return t.text;
    case Ae.SCRIPT.size:
      return t.script;
    case Ae.SCRIPTSCRIPT.size:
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
    var n = c4(t, e), a = Rt(n, e, !1);
    return On(a);
  },
  mathmlBuilder: (t, e) => {
    var n = c4(t, e);
    return yi(n, e);
  }
});
var A3 = (t, e, n, a, o, l, c) => {
  t = Q([], [t]);
  var d = n && In(n), m, v;
  if (e) {
    var y = Ue(e, a.havingStyle(o.sup()), a);
    v = {
      elem: y,
      kern: Math.max(a.fontMetrics().bigOpSpacing1, a.fontMetrics().bigOpSpacing3 - y.depth)
    };
  }
  if (n) {
    var w = Ue(n, a.havingStyle(o.sub()), a);
    m = {
      elem: w,
      kern: Math.max(a.fontMetrics().bigOpSpacing2, a.fontMetrics().bigOpSpacing4 - w.height)
    };
  }
  var S;
  if (v && m) {
    var E = a.fontMetrics().bigOpSpacing5 + m.elem.height + m.elem.depth + m.kern + t.depth + c;
    S = We({
      positionType: "bottom",
      positionData: E,
      children: [{
        type: "kern",
        size: a.fontMetrics().bigOpSpacing5
      }, {
        type: "elem",
        elem: m.elem,
        marginLeft: se(-l)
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
        marginLeft: se(l)
      }, {
        type: "kern",
        size: a.fontMetrics().bigOpSpacing5
      }]
    });
  } else if (m) {
    var M = t.height - c;
    S = We({
      positionType: "top",
      positionData: M,
      children: [{
        type: "kern",
        size: a.fontMetrics().bigOpSpacing5
      }, {
        type: "elem",
        elem: m.elem,
        marginLeft: se(-l)
      }, {
        type: "kern",
        size: m.kern
      }, {
        type: "elem",
        elem: t
      }]
    });
  } else if (v) {
    var z = t.depth + c;
    S = We({
      positionType: "bottom",
      positionData: z,
      children: [{
        type: "elem",
        elem: t
      }, {
        type: "kern",
        size: v.kern
      }, {
        type: "elem",
        elem: v.elem,
        marginLeft: se(l)
      }, {
        type: "kern",
        size: a.fontMetrics().bigOpSpacing5
      }]
    });
  } else
    return t;
  var A = [S];
  if (m && l !== 0 && !d) {
    var j = Q(["mspace"], [], a);
    j.style.marginRight = se(l), A.unshift(j);
  }
  return Q(["mop", "op-limits"], A, a);
}, z3 = /* @__PURE__ */ new Set(["\\smallint"]), D3 = (t, e) => {
  var n, a, o = !1, l;
  t.type === "supsub" ? (n = t.sup, a = t.sub, l = Be(t.base, "op"), o = !0) : l = Be(t, "op");
  var c = e.style, d = !1;
  c.size === Ae.DISPLAY.size && l.symbol && !z3.has(l.name) && (d = !0);
  var m, v;
  if (l.symbol) {
    var y = d ? "Size2-Regular" : "Size1-Regular", w = "";
    if ((l.name === "\\oiint" || l.name === "\\oiiint") && (w = l.name.slice(1), l.name = w === "oiint" ? "\\iint" : "\\iiint"), m = Qt(l.name, y, "math", e, ["mop", "op-symbol", d ? "large-op" : "small-op"]), v = m.italic, w.length > 0) {
      var S = a3(w + "Size" + (d ? "2" : "1"), e);
      m = We({
        positionType: "individualShift",
        children: [{
          type: "elem",
          elem: m,
          shift: 0
        }, {
          type: "elem",
          elem: S,
          shift: d ? 0.08 : 0
        }]
      }), l.name = "\\" + w, m.classes.unshift("mop"), m.italic = v;
    }
  } else if (l.body) {
    var E = Rt(l.body, e, !0);
    E.length === 1 && E[0] instanceof br ? (m = E[0], m.classes[0] = "mop") : m = Q(["mop"], E, e);
  } else {
    for (var M = [], z = 1; z < l.name.length; z++)
      M.push(xd(l.name[z], l.mode, e));
    m = Q(["mop"], M, e);
  }
  var A = 0, j = 0;
  if ((m instanceof br || l.name === "\\oiint" || l.name === "\\oiiint") && !l.suppressBaseShift) {
    var q;
    A = (m.height - m.depth) / 2 - e.fontMetrics().axisHeight, j = (q = m.italic) != null ? q : 0;
  }
  return o ? A3(m, n, a, e, c, j, A) : (A && (m.style.position = "relative", m.style.top = se(A)), m);
}, Jx = (t, e) => {
  var n;
  if (t.symbol)
    n = new ne("mo", [Fr(t.name, t.mode)]), z3.has(t.name) && n.setAttribute("largeop", "false");
  else if (t.body)
    n = new ne("mo", kr(t.body, e));
  else {
    n = new ne("mi", [new xt(t.name.slice(1))]);
    var a = new ne("mo", [Fr("⁡", "text")]);
    t.parentIsSupSub ? n = new ne("mrow", [n, a]) : n = l3([n, a]);
  }
  return n;
}, eb = {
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
    var n = t.parser, a = t.funcName, o = a;
    return o.length === 1 && (o = eb[o]), {
      type: "op",
      mode: n.mode,
      limits: !0,
      parentIsSupSub: !1,
      symbol: !0,
      name: o
    };
  },
  htmlBuilder: D3,
  mathmlBuilder: Jx
});
ue({
  type: "op",
  names: ["\\mathop"],
  numArgs: 1,
  primitive: !0,
  handler: (t, e) => {
    var n = t.parser, a = e[0];
    return {
      type: "op",
      mode: n.mode,
      limits: !1,
      parentIsSupSub: !1,
      symbol: !1,
      body: wt(a)
    };
  }
});
var tb = {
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
    var e = t.parser, n = t.funcName, a = n;
    return a.length === 1 && (a = tb[a]), {
      type: "op",
      mode: e.mode,
      limits: !1,
      parentIsSupSub: !1,
      symbol: !0,
      name: a
    };
  }
});
var P3 = (t, e) => {
  var n, a, o = !1, l;
  t.type === "supsub" ? (n = t.sup, a = t.sub, l = Be(t.base, "operatorname"), o = !0) : l = Be(t, "operatorname");
  var c;
  if (l.body.length > 0) {
    for (var d = l.body.map((w) => {
      var S = "text" in w ? w.text : void 0;
      return typeof S == "string" ? {
        type: "textord",
        mode: w.mode,
        text: S
      } : w;
    }), m = Rt(d, e.withFont("mathrm"), !0), v = 0; v < m.length; v++) {
      var y = m[v];
      y instanceof br && (y.text = y.text.replace(/\u2212/, "-").replace(/\u2217/, "*"));
    }
    c = Q(["mop"], m, e);
  } else
    c = Q(["mop"], [], e);
  return o ? A3(c, n, a, e, e.style, 0, 0) : c;
}, rb = (t, e) => {
  for (var n = kr(t.body, e.withFont("mathrm")), a = !0, o = 0; o < n.length; o++) {
    var l = n[o];
    if (!(l instanceof u3)) if (l instanceof ne)
      switch (l.type) {
        case "mi":
        case "mn":
        case "mspace":
        case "mtext":
          break;
        // Do nothing yet.
        case "mo": {
          var c = l.children[0];
          l.children.length === 1 && c instanceof xt ? c.text = c.text.replace(/\u2212/, "-").replace(/\u2217/, "*") : a = !1;
          break;
        }
        default:
          a = !1;
      }
    else
      a = !1;
  }
  if (a) {
    var d = n.map((y) => y.toText()).join("");
    n = [new xt(d)];
  }
  var m = new ne("mi", n);
  m.setAttribute("mathvariant", "normal");
  var v = new ne("mo", [Fr("⁡", "text")]);
  return t.parentIsSupSub ? new ne("mrow", [m, v]) : l3([m, v]);
};
ue({
  type: "operatorname",
  names: ["\\operatorname@", "\\operatornamewithlimits"],
  numArgs: 1,
  handler: (t, e) => {
    var n = t.parser, a = t.funcName, o = e[0];
    return {
      type: "operatorname",
      mode: n.mode,
      body: wt(o),
      alwaysHandleSupSub: a === "\\operatornamewithlimits",
      limits: !1,
      parentIsSupSub: !1
    };
  },
  htmlBuilder: P3,
  mathmlBuilder: rb
});
k("\\operatorname", "\\@ifstar\\operatornamewithlimits\\operatorname@");
Zi({
  type: "ordgroup",
  htmlBuilder(t, e) {
    return t.semisimple ? On(Rt(t.body, e, !1)) : Q(["mord"], Rt(t.body, e, !0), e);
  },
  mathmlBuilder(t, e) {
    return yi(t.body, e, !0);
  }
});
ue({
  type: "overline",
  names: ["\\overline"],
  numArgs: 1,
  handler(t, e) {
    var n = t.parser, a = e[0];
    return {
      type: "overline",
      mode: n.mode,
      body: a
    };
  },
  htmlBuilder(t, e) {
    var n = Ue(t.body, e.havingCrampedStyle()), a = Fa("overline-line", e), o = e.fontMetrics().defaultRuleThickness, l = We({
      positionType: "firstBaseline",
      children: [{
        type: "elem",
        elem: n
      }, {
        type: "kern",
        size: 3 * o
      }, {
        type: "elem",
        elem: a
      }, {
        type: "kern",
        size: o
      }]
    });
    return Q(["mord", "katex-overline"], [l], e);
  },
  mathmlBuilder(t, e) {
    var n = new ne("mo", [new xt("‾")]);
    n.setAttribute("stretchy", "true");
    var a = new ne("mover", [Qe(t.body, e), n]);
    return a.setAttribute("accent", "true"), a;
  }
});
ue({
  type: "phantom",
  names: ["\\phantom"],
  numArgs: 1,
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.parser, a = e[0];
    return {
      type: "phantom",
      mode: n.mode,
      body: wt(a)
    };
  },
  htmlBuilder: (t, e) => {
    var n = Rt(t.body, e.withPhantom(), !1);
    return On(n);
  },
  mathmlBuilder: (t, e) => {
    var n = kr(t.body, e);
    return new ne("mphantom", n);
  }
});
k("\\hphantom", "\\smash{\\phantom{#1}}");
ue({
  type: "vphantom",
  names: ["\\vphantom"],
  numArgs: 1,
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.parser, a = e[0];
    return {
      type: "vphantom",
      mode: n.mode,
      body: a
    };
  },
  htmlBuilder: (t, e) => {
    var n = Q(["katex-inner"], [Ue(t.body, e.withPhantom())]), a = Q(["katex-fix"], []);
    return Q(["mord", "rlap"], [n, a], e);
  },
  mathmlBuilder: (t, e) => {
    var n = kr(wt(t.body), e), a = new ne("mphantom", n), o = new ne("mpadded", [a]);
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
    var n = t.parser, a = Be(e[0], "size").value, o = e[1];
    return {
      type: "raisebox",
      mode: n.mode,
      dy: a,
      body: o
    };
  },
  htmlBuilder(t, e) {
    var n = Ue(t.body, e), a = ht(t.dy, e);
    return We({
      positionType: "shift",
      positionData: -a,
      children: [{
        type: "elem",
        elem: n
      }]
    });
  },
  mathmlBuilder(t, e) {
    var n = new ne("mpadded", [Qe(t.body, e)]), a = t.dy.number + t.dy.unit;
    return n.setAttribute("voffset", a), n;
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
    var a = t.parser, o = n[0], l = Be(e[0], "size"), c = Be(e[1], "size");
    return {
      type: "rule",
      mode: a.mode,
      shift: o && Be(o, "size").value,
      width: l.value,
      height: c.value
    };
  },
  htmlBuilder(t, e) {
    var n = Q(["mord", "katex-rule"], [], e), a = ht(t.width, e), o = ht(t.height, e), l = t.shift ? ht(t.shift, e) : 0;
    return n.style.borderRightWidth = se(a), n.style.borderTopWidth = se(o), n.style.bottom = se(l), n.width = a, n.height = o + l, n.depth = -l, n.maxFontSize = o * 1.125 * e.sizeMultiplier, n;
  },
  mathmlBuilder(t, e) {
    var n = ht(t.width, e), a = ht(t.height, e), o = t.shift ? ht(t.shift, e) : 0, l = e.color && e.getColor() || "black", c = new ne("mspace");
    c.setAttribute("mathbackground", l), c.setAttribute("width", se(n)), c.setAttribute("height", se(a));
    var d = new ne("mpadded", [c]);
    return o >= 0 ? d.setAttribute("height", se(o)) : (d.setAttribute("height", se(o)), d.setAttribute("depth", se(-o))), d.setAttribute("voffset", se(o)), d;
  }
});
function L3(t, e, n) {
  for (var a = Rt(t, e, !1), o = e.sizeMultiplier / n.sizeMultiplier, l = 0; l < a.length; l++) {
    var c = a[l].classes.indexOf("katex-sizing");
    c < 0 ? Array.prototype.push.apply(a[l].classes, e.sizingClasses(n)) : a[l].classes[c + 1] === "reset-size" + e.size && (a[l].classes[c + 1] = "reset-size" + n.size), a[l].height *= o, a[l].depth *= o;
  }
  return On(a);
}
var d4 = ["\\tiny", "\\sixptsize", "\\scriptsize", "\\footnotesize", "\\small", "\\normalsize", "\\large", "\\Large", "\\LARGE", "\\huge", "\\Huge"], nb = (t, e) => {
  var n = e.havingSize(t.size);
  return L3(t.body, n, e);
};
ue({
  type: "sizing",
  names: d4,
  numArgs: 0,
  allowedInText: !0,
  handler: (t, e) => {
    var n = t.breakOnTokenText, a = t.funcName, o = t.parser, l = o.parseExpression(!1, n);
    return {
      type: "sizing",
      mode: o.mode,
      // Figure out what size to use based on the list of functions above
      size: d4.indexOf(a) + 1,
      body: l
    };
  },
  htmlBuilder: nb,
  mathmlBuilder: (t, e) => {
    var n = e.havingSize(t.size), a = kr(t.body, n), o = new ne("mstyle", a);
    return o.setAttribute("mathsize", se(n.sizeMultiplier)), o;
  }
});
ue({
  type: "smash",
  names: ["\\smash"],
  numArgs: 1,
  numOptionalArgs: 1,
  allowedInText: !0,
  handler: (t, e, n) => {
    var a = t.parser, o = !1, l = !1, c = n[0] && Be(n[0], "ordgroup");
    if (c)
      for (var d, m = 0; m < c.body.length; ++m) {
        var v = c.body[m];
        if (d = fl(v).text, d === "t")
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
      mode: a.mode,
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
      for (var a = 0; a < n.children.length; a++)
        t.smashHeight && (n.children[a].height = 0), t.smashDepth && (n.children[a].depth = 0);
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
    var a = t.parser, o = n[0], l = e[0];
    return {
      type: "sqrt",
      mode: a.mode,
      body: l,
      index: o
    };
  },
  htmlBuilder(t, e) {
    var n = Ue(t.body, e.havingCrampedStyle());
    n.height === 0 && (n.height = e.fontMetrics().xHeight), n = Va(n, e);
    var a = e.fontMetrics(), o = a.defaultRuleThickness, l = o;
    e.style.id < Ae.TEXT.id && (l = e.fontMetrics().xHeight);
    var c = o + l / 4, d = n.height + n.depth + c + o, m = Fx(d, e), v = m.span, y = m.ruleWidth, w = m.advanceWidth, S = v.height - y;
    S > n.height + n.depth + c && (c = (c + S - n.height - n.depth) / 2);
    var E = v.height - n.height - c - y;
    n.style.paddingLeft = se(w);
    var M = We({
      positionType: "firstBaseline",
      children: [{
        type: "elem",
        elem: n,
        wrapperClasses: ["svg-align"]
      }, {
        type: "kern",
        size: -(n.height + E)
      }, {
        type: "elem",
        elem: v
      }, {
        type: "kern",
        size: y
      }]
    });
    if (t.index) {
      var z = e.havingStyle(Ae.SCRIPTSCRIPT), A = Ue(t.index, z, e), j = 0.6 * (M.height - M.depth), q = We({
        positionType: "shift",
        positionData: -j,
        children: [{
          type: "elem",
          elem: A
        }]
      }), _ = Q(["katex-root"], [q]);
      return Q(["mord", "sqrt"], [_, M], e);
    } else
      return Q(["mord", "sqrt"], [M], e);
  },
  mathmlBuilder(t, e) {
    var n = t.body, a = t.index;
    return a ? new ne("mroot", [Qe(n, e), Qe(a, e)]) : new ne("msqrt", [Qe(n, e)]);
  }
});
var N1 = {
  display: Ae.DISPLAY,
  text: Ae.TEXT,
  script: Ae.SCRIPT,
  scriptscript: Ae.SCRIPTSCRIPT
};
function ib(t) {
  return t in N1;
}
ue({
  type: "styling",
  names: ["\\displaystyle", "\\textstyle", "\\scriptstyle", "\\scriptscriptstyle"],
  numArgs: 0,
  allowedInText: !0,
  primitive: !0,
  handler(t, e) {
    var n = t.breakOnTokenText, a = t.funcName, o = t.parser, l = o.parseExpression(!0, n), c = a.slice(1, a.length - 5);
    if (!ib(c))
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
    var n = N1[t.style], a = e.havingStyle(n);
    return t.resetFont && (a = a.withFont("")), L3(t.body, a, e);
  },
  mathmlBuilder(t, e) {
    var n = N1[t.style], a = e.havingStyle(n);
    t.resetFont && (a = a.withFont(""));
    var o = kr(t.body, a), l = new ne("mstyle", o), c = {
      display: ["0", "true"],
      text: ["0", "false"],
      script: ["1", "false"],
      scriptscript: ["2", "false"]
    }, d = c[t.style];
    return l.setAttribute("scriptlevel", d[0]), l.setAttribute("displaystyle", d[1]), l;
  }
});
var ab = function(e, n) {
  var a = e.base;
  if (a)
    if (a.type === "op") {
      var o = a.limits && (n.style.size === Ae.DISPLAY.size || a.alwaysHandleSupSub);
      return o ? D3 : null;
    } else if (a.type === "operatorname") {
      var l = a.alwaysHandleSupSub && (n.style.size === Ae.DISPLAY.size || a.limits);
      return l ? P3 : null;
    } else {
      if (a.type === "accent")
        return In(a.base) ? f3 : null;
      if (a.type === "horizBrace") {
        var c = !e.sub;
        return c === a.isOver ? R3 : null;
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
    var a = t.base, o = t.sup, l = t.sub, c = Ue(a, e), d, m, v = e.fontMetrics(), y = 0, w = 0, S = a && In(a);
    if (o) {
      var E = e.havingStyle(e.style.sup());
      d = Ue(o, E, e), S || (y = c.height - E.fontMetrics().supDrop * E.sizeMultiplier / e.sizeMultiplier);
    }
    if (l) {
      var M = e.havingStyle(e.style.sub());
      m = Ue(l, M, e), S || (w = c.depth + M.fontMetrics().subDrop * M.sizeMultiplier / e.sizeMultiplier);
    }
    var z;
    e.style === Ae.DISPLAY ? z = v.sup1 : e.style.cramped ? z = v.sup3 : z = v.sup2;
    var A = e.sizeMultiplier, j = se(0.5 / v.ptPerEm / A), q = null;
    if (m) {
      var _ = t.base && t.base.type === "op" && t.base.name && (t.base.name === "\\oiint" || t.base.name === "\\oiiint");
      if (c instanceof br || _) {
        var H;
        q = se(-((H = c.italic) != null ? H : 0));
      }
    }
    var Z;
    if (d && m) {
      y = Math.max(y, z, d.depth + 0.25 * v.xHeight), w = Math.max(w, v.sub2);
      var ee = v.defaultRuleThickness, L = 4 * ee;
      if (y - d.depth - (m.height - w) < L) {
        w = L - (y - d.depth) + m.height;
        var O = 0.8 * v.xHeight - (y - d.depth);
        O > 0 && (y += O, w -= O);
      }
      var ae = [{
        type: "elem",
        elem: m,
        shift: w,
        marginRight: j,
        marginLeft: q
      }, {
        type: "elem",
        elem: d,
        shift: -y,
        marginRight: j
      }];
      Z = We({
        positionType: "individualShift",
        children: ae
      });
    } else if (m) {
      w = Math.max(w, v.sub1, m.height - 0.8 * v.xHeight);
      var le = [{
        type: "elem",
        elem: m,
        marginLeft: q,
        marginRight: j
      }];
      Z = We({
        positionType: "shift",
        positionData: w,
        children: le
      });
    } else if (d)
      y = Math.max(y, z, d.depth + 0.25 * v.xHeight), Z = We({
        positionType: "shift",
        positionData: -y,
        children: [{
          type: "elem",
          elem: d,
          marginRight: j
        }]
      });
    else
      throw new Error("supsub must have either sup or sub.");
    var ze = R1(c, "right") || "mord";
    return Q([ze], [c, Q(["msupsub"], [Z])], e);
  },
  mathmlBuilder(t, e) {
    var n = !1, a, o;
    t.base && t.base.type === "horizBrace" && (o = !!t.sup, o === t.base.isOver && (n = !0, a = t.base.isOver)), t.base && (t.base.type === "op" || t.base.type === "operatorname") && (t.base.parentIsSupSub = !0);
    var l = [Qe(t.base, e)];
    t.sub && l.push(Qe(t.sub, e)), t.sup && l.push(Qe(t.sup, e));
    var c;
    if (n)
      c = a ? "mover" : "munder";
    else if (t.sub)
      if (t.sup) {
        var v = t.base;
        v && v.type === "op" && v.limits && e.style === Ae.DISPLAY || v && v.type === "operatorname" && v.alwaysHandleSupSub && (e.style === Ae.DISPLAY || v.limits) ? c = "munderover" : c = "msubsup";
      } else {
        var m = t.base;
        m && m.type === "op" && m.limits && (e.style === Ae.DISPLAY || m.alwaysHandleSupSub) || m && m.type === "operatorname" && m.alwaysHandleSupSub && (m.limits || e.style === Ae.DISPLAY) ? c = "munder" : c = "msub";
      }
    else {
      var d = t.base;
      d && d.type === "op" && d.limits && (e.style === Ae.DISPLAY || d.alwaysHandleSupSub) || d && d.type === "operatorname" && d.alwaysHandleSupSub && (d.limits || e.style === Ae.DISPLAY) ? c = "mover" : c = "msup";
    }
    return new ne(c, l);
  }
});
Zi({
  type: "atom",
  htmlBuilder(t, e) {
    return xd(t.text, t.mode, e, ["m" + t.family]);
  },
  mathmlBuilder(t, e) {
    var n = new ne("mo", [Fr(t.text, t.mode)]);
    if (t.family === "bin") {
      var a = kd(t, e);
      a === "bold-italic" && n.setAttribute("mathvariant", a);
    } else t.family === "punct" ? n.setAttribute("separator", "true") : (t.family === "open" || t.family === "close") && n.setAttribute("stretchy", "false");
    return n;
  }
});
var I3 = {
  mi: "italic",
  mn: "normal",
  mtext: "normal"
};
Zi({
  type: "mathord",
  htmlBuilder(t, e) {
    return cl(t, e);
  },
  mathmlBuilder(t, e) {
    var n = new ne("mi", [Fr(t.text, t.mode, e)]), a = kd(t, e) || "italic";
    return a !== I3[n.type] && n.setAttribute("mathvariant", a), n;
  }
});
Zi({
  type: "textord",
  htmlBuilder(t, e) {
    return cl(t, e);
  },
  mathmlBuilder(t, e) {
    var n = Fr(t.text, t.mode, e), a = kd(t, e) || "normal", o;
    return t.mode === "text" ? o = new ne("mtext", [n]) : /[0-9]/.test(t.text) ? o = new ne("mn", [n]) : t.text === "\\prime" ? o = new ne("mo", [n]) : o = new ne("mi", [n]), a !== I3[o.type] && o.setAttribute("mathvariant", a), o;
  }
});
var h4 = /* @__PURE__ */ new Map([["\\nobreak", "nobreak"], ["\\allowbreak", "allowbreak"]]), f4 = /* @__PURE__ */ new Map([[" ", {}], ["\\ ", {}], ["~", {
  className: "nobreak"
}], ["\\space", {}], ["\\nobreakspace", {
  className: "nobreak"
}]]);
Zi({
  type: "spacing",
  htmlBuilder(t, e) {
    var n = f4.get(t.text), a = h4.get(t.text);
    if (n) {
      var o = n.className || "";
      if (t.mode === "text") {
        var l = cl(t, e);
        return l.classes.push(o), l;
      } else
        return Q(["mspace", o], [xd(t.text, t.mode, e)], e);
    } else {
      if (a)
        return Q(["mspace", a], [], e);
      throw new re('Unknown type of space "' + t.text + '"');
    }
  },
  mathmlBuilder(t, e) {
    var n;
    if (f4.has(t.text))
      n = new ne("mtext", [new xt(" ")]);
    else {
      if (h4.has(t.text))
        return new ne("mspace");
      throw new re('Unknown type of space "' + t.text + '"');
    }
    return n;
  }
});
var m4 = () => {
  var t = new ne("mtd", []);
  return t.setAttribute("width", "50%"), t;
};
Zi({
  type: "tag",
  mathmlBuilder(t, e) {
    var n = new ne("mtable", [new ne("mtr", [m4(), new ne("mtd", [yi(t.body, e)]), m4(), new ne("mtd", [yi(t.tag, e)])])]);
    return n.setAttribute("width", "100%"), n;
  }
});
var p4 = {
  "\\text": void 0,
  "\\textrm": "textrm",
  "\\textsf": "textsf",
  "\\texttt": "texttt",
  "\\textnormal": "textrm"
}, v4 = {
  "\\textbf": "textbf",
  "\\textmd": "textmd"
}, sb = {
  "\\textit": "textit",
  "\\textup": "textup"
}, g4 = (t, e) => {
  var n = t.font;
  if (n) {
    if (p4[n])
      return e.withTextFontFamily(p4[n]);
    if (v4[n])
      return e.withTextFontWeight(v4[n]);
    if (n === "\\emph")
      return e.fontShape === "textit" ? e.withTextFontShape("textup") : e.withTextFontShape("textit");
  } else return e;
  return e.withTextFontShape(sb[n]);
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
    var n = t.parser, a = t.funcName, o = e[0];
    return {
      type: "text",
      mode: n.mode,
      body: wt(o),
      font: a
    };
  },
  htmlBuilder(t, e) {
    var n = g4(t, e), a = Rt(t.body, n, !0);
    return Q(["mord", "text"], a, n);
  },
  mathmlBuilder(t, e) {
    var n = g4(t, e);
    return yi(t.body, n);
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
    var n = Ue(t.body, e), a = Fa("underline-line", e), o = e.fontMetrics().defaultRuleThickness, l = We({
      positionType: "top",
      positionData: n.height,
      children: [{
        type: "kern",
        size: o
      }, {
        type: "elem",
        elem: a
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
    var n = new ne("mo", [new xt("‾")]);
    n.setAttribute("stretchy", "true");
    var a = new ne("munder", [Qe(t.body, e), n]);
    return a.setAttribute("accentunder", "true"), a;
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
    var n = Ue(t.body, e), a = e.fontMetrics().axisHeight, o = 0.5 * (n.height - a - (n.depth + a));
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
    for (var n = y4(t), a = [], o = e.havingStyle(e.style.text()), l = 0; l < n.length; l++) {
      var c = n[l];
      c === "~" && (c = "\\textasciitilde"), a.push(Qt(c, "Typewriter-Regular", t.mode, o, ["mord", "texttt"]));
    }
    return Q(["mord", "text"].concat(o.sizingClasses(e)), r3(a), o);
  },
  mathmlBuilder(t, e) {
    var n = new xt(y4(t)), a = new ne("mtext", [n]);
    return a.setAttribute("mathvariant", "monospace"), a;
  }
});
var y4 = (t) => t.body.replace(/ /g, t.star ? "␣" : " "), hi = s3, B3 = `[ \r
	]`, ob = "\\\\[a-zA-Z@]+", lb = "\\\\[^\uD800-\uDFFF]", ub = "(" + ob + ")" + B3 + "*", cb = `\\\\(
|[ \r	]+
?)[ \r	]*`, L1 = "[̀-ͯ]", db = new RegExp(L1 + "+$"), hb = "(" + B3 + "+)|" + // whitespace
(cb + "|") + // \whitespace
"([!-\\[\\]-‧‪-퟿豈-￿]" + // single codepoint
(L1 + "*") + // ...plus accents
"|[\uD800-\uDBFF][\uDC00-\uDFFF]" + // surrogate pair
(L1 + "*") + // ...plus accents
"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5" + // \verb unstarred
("|" + ub) + // \macroName + spaces
("|" + lb + ")");
class w4 {
  constructor(e, n) {
    this.input = void 0, this.settings = void 0, this.tokenRegex = void 0, this.catcodes = void 0, this.input = e, this.settings = n, this.tokenRegex = new RegExp(hb, "g"), this.catcodes = {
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
      return new xr("EOF", new dr(this, n, n));
    var a = this.tokenRegex.exec(e);
    if (a === null || a.index !== n)
      throw new re("Unexpected character: '" + e[n] + "'", new xr(e[n], new dr(this, n, n + 1)));
    var o = a[6] || a[3] || (a[2] ? "\\ " : " ");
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
    return new xr(o, new dr(this, n, this.tokenRegex.lastIndex));
  }
}
class fb {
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
  set(e, n, a) {
    if (a === void 0 && (a = !1), a) {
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
var mb = C3;
k("\\noexpand", function(t) {
  var e = t.popToken();
  return t.isExpandable(e.text) && (e.noexpand = !0, e.treatAsRelax = !0), {
    tokens: [e],
    numArgs: 0
  };
});
k("\\expandafter", function(t) {
  var e = t.popToken();
  return t.expandOnce(!0), {
    tokens: [e],
    numArgs: 0
  };
});
k("\\@firstoftwo", function(t) {
  var e = t.consumeArgs(2);
  return {
    tokens: e[0],
    numArgs: 0
  };
});
k("\\@secondoftwo", function(t) {
  var e = t.consumeArgs(2);
  return {
    tokens: e[1],
    numArgs: 0
  };
});
k("\\@ifnextchar", function(t) {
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
k("\\@ifstar", "\\@ifnextchar *{\\@firstoftwo{#1}}");
k("\\TextOrMath", function(t) {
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
k("\\char", function(t) {
  var e = t.popToken(), n, a = 0;
  if (e.text === "'")
    n = 8, e = t.popToken();
  else if (e.text === '"')
    n = 16, e = t.popToken();
  else if (e.text === "`")
    if (e = t.popToken(), e.text[0] === "\\")
      a = e.text.charCodeAt(1);
    else {
      if (e.text === "EOF")
        throw new re("\\char` missing argument");
      a = e.text.charCodeAt(0);
    }
  else
    n = 10;
  if (n) {
    if (a = x4[e.text], a == null || a >= n)
      throw new re("Invalid base-" + n + " digit " + e.text);
    for (var o; (o = x4[t.future().text]) != null && o < n; )
      a *= n, a += o, t.popToken();
  }
  return "\\@char{" + a + "}";
});
var Rd = (t, e, n, a) => {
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
  return c && a || t.macros.set(l, {
    tokens: o,
    numArgs: d
  }), "";
};
k("\\newcommand", (t) => Rd(t, !1, !0, !1));
k("\\renewcommand", (t) => Rd(t, !0, !1, !1));
k("\\providecommand", (t) => Rd(t, !0, !0, !0));
k("\\message", (t) => {
  var e = t.consumeArgs(1)[0];
  return console.log(e.reverse().map((n) => n.text).join("")), "";
});
k("\\errmessage", (t) => {
  var e = t.consumeArgs(1)[0];
  return console.error(e.reverse().map((n) => n.text).join("")), "";
});
k("\\show", (t) => {
  var e = t.popToken(), n = e.text;
  return console.log(e, t.macros.get(n), hi[n], ot.math[n], ot.text[n]), "";
});
k("\\bgroup", "{");
k("\\egroup", "}");
k("~", "\\nobreakspace");
k("\\lq", "`");
k("\\rq", "'");
k("\\aa", "\\r a");
k("\\AA", "\\r A");
k("\\textcopyright", "\\html@mathml{\\textcircled{c}}{\\char`©}");
k("\\copyright", "\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");
k("\\textregistered", "\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}");
k("ℬ", "\\mathscr{B}");
k("ℰ", "\\mathscr{E}");
k("ℱ", "\\mathscr{F}");
k("ℋ", "\\mathscr{H}");
k("ℐ", "\\mathscr{I}");
k("ℒ", "\\mathscr{L}");
k("ℳ", "\\mathscr{M}");
k("ℛ", "\\mathscr{R}");
k("ℭ", "\\mathfrak{C}");
k("ℌ", "\\mathfrak{H}");
k("ℨ", "\\mathfrak{Z}");
k("\\Bbbk", "\\Bbb{k}");
k("\\llap", "\\mathllap{\\textrm{#1}}");
k("\\rlap", "\\mathrlap{\\textrm{#1}}");
k("\\clap", "\\mathclap{\\textrm{#1}}");
k("\\mathstrut", "\\vphantom{(}");
k("\\underbar", "\\underline{\\text{#1}}");
k("\\not", '\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}');
k("\\neq", "\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}");
k("\\ne", "\\neq");
k("≠", "\\neq");
k("\\notin", "\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}");
k("∉", "\\notin");
k("≘", "\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}");
k("≙", "\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}");
k("≚", "\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}");
k("≛", "\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}");
k("≝", "\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}");
k("≞", "\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}");
k("≟", "\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}");
k("⟂", "\\perp");
k("‼", "\\mathclose{!\\mkern-0.8mu!}");
k("∌", "\\notni");
k("⌜", "\\ulcorner");
k("⌝", "\\urcorner");
k("⌞", "\\llcorner");
k("⌟", "\\lrcorner");
k("©", "\\copyright");
k("®", "\\textregistered");
k("\\ulcorner", '\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');
k("\\urcorner", '\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');
k("\\llcorner", '\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');
k("\\lrcorner", '\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');
k("\\vdots", "{\\varvdots\\rule{0pt}{15pt}}");
k("⋮", "\\vdots");
k("\\varGamma", "\\mathit{\\Gamma}");
k("\\varDelta", "\\mathit{\\Delta}");
k("\\varTheta", "\\mathit{\\Theta}");
k("\\varLambda", "\\mathit{\\Lambda}");
k("\\varXi", "\\mathit{\\Xi}");
k("\\varPi", "\\mathit{\\Pi}");
k("\\varSigma", "\\mathit{\\Sigma}");
k("\\varUpsilon", "\\mathit{\\Upsilon}");
k("\\varPhi", "\\mathit{\\Phi}");
k("\\varPsi", "\\mathit{\\Psi}");
k("\\varOmega", "\\mathit{\\Omega}");
k("\\substack", "\\begin{subarray}{c}#1\\end{subarray}");
k("\\colon", "\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");
k("\\boxed", "\\fbox{$\\displaystyle{#1}$}");
k("\\iff", "\\DOTSB\\;\\Longleftrightarrow\\;");
k("\\implies", "\\DOTSB\\;\\Longrightarrow\\;");
k("\\impliedby", "\\DOTSB\\;\\Longleftarrow\\;");
k("\\dddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");
k("\\ddddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");
var b4 = {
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
}, pb = /* @__PURE__ */ new Set(["bin", "rel"]);
k("\\dots", function(t) {
  var e = "\\dotso", n = t.expandAfterFuture().text;
  return n in b4 ? e = b4[n] : (n.slice(0, 4) === "\\not" || n in ot.math && pb.has(ot.math[n].group)) && (e = "\\dotsb"), e;
});
var Ad = {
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
k("\\dotso", function(t) {
  var e = t.future().text;
  return e in Ad ? "\\ldots\\," : "\\ldots";
});
k("\\dotsc", function(t) {
  var e = t.future().text;
  return e in Ad && e !== "," ? "\\ldots\\," : "\\ldots";
});
k("\\cdots", function(t) {
  var e = t.future().text;
  return e in Ad ? "\\@cdots\\," : "\\@cdots";
});
k("\\dotsb", "\\cdots");
k("\\dotsm", "\\cdots");
k("\\dotsi", "\\!\\cdots");
k("\\dotsx", "\\ldots\\,");
k("\\DOTSI", "\\relax");
k("\\DOTSB", "\\relax");
k("\\DOTSX", "\\relax");
k("\\tmspace", "\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");
k("\\,", "\\tmspace+{3mu}{.1667em}");
k("\\thinspace", "\\,");
k("\\>", "\\mskip{4mu}");
k("\\:", "\\tmspace+{4mu}{.2222em}");
k("\\medspace", "\\:");
k("\\;", "\\tmspace+{5mu}{.2777em}");
k("\\thickspace", "\\;");
k("\\!", "\\tmspace-{3mu}{.1667em}");
k("\\negthinspace", "\\!");
k("\\negmedspace", "\\tmspace-{4mu}{.2222em}");
k("\\negthickspace", "\\tmspace-{5mu}{.277em}");
k("\\enspace", "\\kern.5em ");
k("\\enskip", "\\hskip.5em\\relax");
k("\\quad", "\\hskip1em\\relax");
k("\\qquad", "\\hskip2em\\relax");
k("\\tag", "\\@ifstar\\tag@literal\\tag@paren");
k("\\tag@paren", "\\tag@literal{({#1})}");
k("\\tag@literal", (t) => {
  if (t.macros.get("\\df@tag"))
    throw new re("Multiple \\tag");
  return "\\gdef\\df@tag{\\text{#1}}";
});
k("\\bmod", "\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");
k("\\pod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");
k("\\pmod", "\\pod{{\\rm mod}\\mkern6mu#1}");
k("\\mod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");
k("\\newline", "\\\\\\relax");
k("\\TeX", "\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");
var O3 = se(ln["Main-Regular"][84][1] - 0.7 * ln["Main-Regular"][65][1]);
k("\\LaTeX", "\\textrm{\\html@mathml{" + ("L\\kern-.36em\\raisebox{" + O3 + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{LaTeX}}");
k("\\KaTeX", "\\textrm{\\html@mathml{" + ("K\\kern-.17em\\raisebox{" + O3 + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{KaTeX}}");
k("\\hspace", "\\@ifstar\\@hspacer\\@hspace");
k("\\@hspace", "\\hskip #1\\relax");
k("\\@hspacer", "\\rule{0pt}{0pt}\\hskip #1\\relax");
k("\\ordinarycolon", ":");
k("\\vcentcolon", "\\mathrel{\\mathop\\ordinarycolon}");
k("\\dblcolon", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');
k("\\coloneqq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');
k("\\Coloneqq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');
k("\\coloneq", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');
k("\\Coloneq", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');
k("\\eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');
k("\\Eqqcolon", '\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');
k("\\eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');
k("\\Eqcolon", '\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');
k("\\colonapprox", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');
k("\\Colonapprox", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');
k("\\colonsim", '\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');
k("\\Colonsim", '\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');
k("∷", "\\dblcolon");
k("∹", "\\eqcolon");
k("≔", "\\coloneqq");
k("≕", "\\eqqcolon");
k("⩴", "\\Coloneqq");
k("\\ratio", "\\vcentcolon");
k("\\coloncolon", "\\dblcolon");
k("\\colonequals", "\\coloneqq");
k("\\coloncolonequals", "\\Coloneqq");
k("\\equalscolon", "\\eqqcolon");
k("\\equalscoloncolon", "\\Eqqcolon");
k("\\colonminus", "\\coloneq");
k("\\coloncolonminus", "\\Coloneq");
k("\\minuscolon", "\\eqcolon");
k("\\minuscoloncolon", "\\Eqcolon");
k("\\coloncolonapprox", "\\Colonapprox");
k("\\coloncolonsim", "\\Colonsim");
k("\\simcolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");
k("\\simcoloncolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");
k("\\approxcolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");
k("\\approxcoloncolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");
k("\\notni", "\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}");
k("\\limsup", "\\DOTSB\\operatorname*{lim\\,sup}");
k("\\liminf", "\\DOTSB\\operatorname*{lim\\,inf}");
k("\\injlim", "\\DOTSB\\operatorname*{inj\\,lim}");
k("\\projlim", "\\DOTSB\\operatorname*{proj\\,lim}");
k("\\varlimsup", "\\DOTSB\\operatorname*{\\overline{lim}}");
k("\\varliminf", "\\DOTSB\\operatorname*{\\underline{lim}}");
k("\\varinjlim", "\\DOTSB\\operatorname*{\\underrightarrow{lim}}");
k("\\varprojlim", "\\DOTSB\\operatorname*{\\underleftarrow{lim}}");
k("\\gvertneqq", "\\html@mathml{\\@gvertneqq}{≩}");
k("\\lvertneqq", "\\html@mathml{\\@lvertneqq}{≨}");
k("\\ngeqq", "\\html@mathml{\\@ngeqq}{≱}");
k("\\ngeqslant", "\\html@mathml{\\@ngeqslant}{≱}");
k("\\nleqq", "\\html@mathml{\\@nleqq}{≰}");
k("\\nleqslant", "\\html@mathml{\\@nleqslant}{≰}");
k("\\nshortmid", "\\html@mathml{\\@nshortmid}{∤}");
k("\\nshortparallel", "\\html@mathml{\\@nshortparallel}{∦}");
k("\\nsubseteqq", "\\html@mathml{\\@nsubseteqq}{⊈}");
k("\\nsupseteqq", "\\html@mathml{\\@nsupseteqq}{⊉}");
k("\\varsubsetneq", "\\html@mathml{\\@varsubsetneq}{⊊}");
k("\\varsubsetneqq", "\\html@mathml{\\@varsubsetneqq}{⫋}");
k("\\varsupsetneq", "\\html@mathml{\\@varsupsetneq}{⊋}");
k("\\varsupsetneqq", "\\html@mathml{\\@varsupsetneqq}{⫌}");
k("\\imath", "\\html@mathml{\\@imath}{ı}");
k("\\jmath", "\\html@mathml{\\@jmath}{ȷ}");
k("\\llbracket", "\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}");
k("\\rrbracket", "\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}");
k("⟦", "\\llbracket");
k("⟧", "\\rrbracket");
k("\\lBrace", "\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}");
k("\\rBrace", "\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}");
k("↤", "\\mapsfrom");
k("\\mapsfrom", "\\html@mathml{\\mathrel{\\mathreflectbox{\\mapsto}}}{\\mathrel{\\char`↤}}");
k("⦃", "\\lBrace");
k("⦄", "\\rBrace");
k("\\minuso", "\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`⦵}}");
k("⦵", "\\minuso");
k("\\darr", "\\downarrow");
k("\\dArr", "\\Downarrow");
k("\\Darr", "\\Downarrow");
k("\\lang", "\\langle");
k("\\rang", "\\rangle");
k("\\uarr", "\\uparrow");
k("\\uArr", "\\Uparrow");
k("\\Uarr", "\\Uparrow");
k("\\N", "\\mathbb{N}");
k("\\R", "\\mathbb{R}");
k("\\Z", "\\mathbb{Z}");
k("\\alef", "\\aleph");
k("\\alefsym", "\\aleph");
k("\\Alpha", "\\mathrm{A}");
k("\\Beta", "\\mathrm{B}");
k("\\bull", "\\bullet");
k("\\Chi", "\\mathrm{X}");
k("\\clubs", "\\clubsuit");
k("\\cnums", "\\mathbb{C}");
k("\\Complex", "\\mathbb{C}");
k("\\Dagger", "\\ddagger");
k("\\diamonds", "\\diamondsuit");
k("\\empty", "\\emptyset");
k("\\Epsilon", "\\mathrm{E}");
k("\\Eta", "\\mathrm{H}");
k("\\exist", "\\exists");
k("\\harr", "\\leftrightarrow");
k("\\hArr", "\\Leftrightarrow");
k("\\Harr", "\\Leftrightarrow");
k("\\hearts", "\\heartsuit");
k("\\image", "\\Im");
k("\\infin", "\\infty");
k("\\Iota", "\\mathrm{I}");
k("\\isin", "\\in");
k("\\Kappa", "\\mathrm{K}");
k("\\larr", "\\leftarrow");
k("\\lArr", "\\Leftarrow");
k("\\Larr", "\\Leftarrow");
k("\\lrarr", "\\leftrightarrow");
k("\\lrArr", "\\Leftrightarrow");
k("\\Lrarr", "\\Leftrightarrow");
k("\\Mu", "\\mathrm{M}");
k("\\natnums", "\\mathbb{N}");
k("\\Nu", "\\mathrm{N}");
k("\\Omicron", "\\mathrm{O}");
k("\\plusmn", "\\pm");
k("\\rarr", "\\rightarrow");
k("\\rArr", "\\Rightarrow");
k("\\Rarr", "\\Rightarrow");
k("\\real", "\\Re");
k("\\reals", "\\mathbb{R}");
k("\\Reals", "\\mathbb{R}");
k("\\Rho", "\\mathrm{P}");
k("\\sdot", "\\cdot");
k("\\sect", "\\S");
k("\\spades", "\\spadesuit");
k("\\sub", "\\subset");
k("\\sube", "\\subseteq");
k("\\supe", "\\supseteq");
k("\\Tau", "\\mathrm{T}");
k("\\thetasym", "\\vartheta");
k("\\weierp", "\\wp");
k("\\Zeta", "\\mathrm{Z}");
k("\\argmin", "\\DOTSB\\operatorname*{arg\\,min}");
k("\\argmax", "\\DOTSB\\operatorname*{arg\\,max}");
k("\\plim", "\\DOTSB\\mathop{\\operatorname{plim}}\\limits");
k("\\bra", "\\mathinner{\\langle{#1}|}");
k("\\ket", "\\mathinner{|{#1}\\rangle}");
k("\\braket", "\\mathinner{\\langle{#1}\\rangle}");
k("\\Bra", "\\left\\langle#1\\right|");
k("\\Ket", "\\left|#1\\right\\rangle");
var F3 = (t) => (e) => {
  var n = e.consumeArg().tokens, a = e.consumeArg().tokens, o = e.consumeArg().tokens, l = e.consumeArg().tokens, c = e.macros.get("|"), d = e.macros.get("\\|");
  e.macros.beginGroup();
  var m = (w) => (S) => {
    t && (S.macros.set("|", c), o.length && S.macros.set("\\|", d));
    var E = w;
    if (!w && o.length) {
      var M = S.future();
      M.text === "|" && (S.popToken(), E = !0);
    }
    return {
      tokens: E ? o : a,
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
k("\\bra@ket", F3(!1));
k("\\bra@set", F3(!0));
k("\\Braket", "\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");
k("\\Set", "\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");
k("\\set", "\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");
k("\\angln", "{\\angl n}");
k("\\blue", "\\textcolor{##6495ed}{#1}");
k("\\orange", "\\textcolor{##ffa500}{#1}");
k("\\pink", "\\textcolor{##ff00af}{#1}");
k("\\red", "\\textcolor{##df0030}{#1}");
k("\\green", "\\textcolor{##28ae7b}{#1}");
k("\\gray", "\\textcolor{gray}{#1}");
k("\\purple", "\\textcolor{##9d38bd}{#1}");
k("\\blueA", "\\textcolor{##ccfaff}{#1}");
k("\\blueB", "\\textcolor{##80f6ff}{#1}");
k("\\blueC", "\\textcolor{##63d9ea}{#1}");
k("\\blueD", "\\textcolor{##11accd}{#1}");
k("\\blueE", "\\textcolor{##0c7f99}{#1}");
k("\\tealA", "\\textcolor{##94fff5}{#1}");
k("\\tealB", "\\textcolor{##26edd5}{#1}");
k("\\tealC", "\\textcolor{##01d1c1}{#1}");
k("\\tealD", "\\textcolor{##01a995}{#1}");
k("\\tealE", "\\textcolor{##208170}{#1}");
k("\\greenA", "\\textcolor{##b6ffb0}{#1}");
k("\\greenB", "\\textcolor{##8af281}{#1}");
k("\\greenC", "\\textcolor{##74cf70}{#1}");
k("\\greenD", "\\textcolor{##1fab54}{#1}");
k("\\greenE", "\\textcolor{##0d923f}{#1}");
k("\\goldA", "\\textcolor{##ffd0a9}{#1}");
k("\\goldB", "\\textcolor{##ffbb71}{#1}");
k("\\goldC", "\\textcolor{##ff9c39}{#1}");
k("\\goldD", "\\textcolor{##e07d10}{#1}");
k("\\goldE", "\\textcolor{##a75a05}{#1}");
k("\\redA", "\\textcolor{##fca9a9}{#1}");
k("\\redB", "\\textcolor{##ff8482}{#1}");
k("\\redC", "\\textcolor{##f9685d}{#1}");
k("\\redD", "\\textcolor{##e84d39}{#1}");
k("\\redE", "\\textcolor{##bc2612}{#1}");
k("\\maroonA", "\\textcolor{##ffbde0}{#1}");
k("\\maroonB", "\\textcolor{##ff92c6}{#1}");
k("\\maroonC", "\\textcolor{##ed5fa6}{#1}");
k("\\maroonD", "\\textcolor{##ca337c}{#1}");
k("\\maroonE", "\\textcolor{##9e034e}{#1}");
k("\\purpleA", "\\textcolor{##ddd7ff}{#1}");
k("\\purpleB", "\\textcolor{##c6b9fc}{#1}");
k("\\purpleC", "\\textcolor{##aa87ff}{#1}");
k("\\purpleD", "\\textcolor{##7854ab}{#1}");
k("\\purpleE", "\\textcolor{##543b78}{#1}");
k("\\mintA", "\\textcolor{##f5f9e8}{#1}");
k("\\mintB", "\\textcolor{##edf2df}{#1}");
k("\\mintC", "\\textcolor{##e0e5cc}{#1}");
k("\\grayA", "\\textcolor{##f6f7f7}{#1}");
k("\\grayB", "\\textcolor{##f0f1f2}{#1}");
k("\\grayC", "\\textcolor{##e3e5e6}{#1}");
k("\\grayD", "\\textcolor{##d6d8da}{#1}");
k("\\grayE", "\\textcolor{##babec2}{#1}");
k("\\grayF", "\\textcolor{##888d93}{#1}");
k("\\grayG", "\\textcolor{##626569}{#1}");
k("\\grayH", "\\textcolor{##3b3e40}{#1}");
k("\\grayI", "\\textcolor{##21242c}{#1}");
k("\\kaBlue", "\\textcolor{##314453}{#1}");
k("\\kaGreen", "\\textcolor{##71B307}{#1}");
var V3 = {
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
  constructor(e, n, a) {
    this.settings = void 0, this.expansionCount = void 0, this.lexer = void 0, this.macros = void 0, this.stack = void 0, this.mode = void 0, this.settings = n, this.expansionCount = 0, this.feed(e), this.macros = new fb(mb, n.macros), this.mode = a, this.stack = [];
  }
  /**
   * Feed a new input string to the same MacroExpander
   * (with existing macros etc.).
   */
  feed(e) {
    this.lexer = new w4(e, this.settings);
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
    var n, a, o;
    if (e) {
      if (this.consumeSpaces(), this.future().text !== "[")
        return null;
      n = this.popToken();
      var l = this.consumeArg(["]"]);
      o = l.tokens, a = l.end;
    } else {
      var c = this.consumeArg();
      o = c.tokens, n = c.start, a = c.end;
    }
    return this.pushToken(new xr("EOF", a.loc)), this.pushTokens(o), new xr("", dr.range(n, a));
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
    var n = [], a = e && e.length > 0;
    a || this.consumeSpaces();
    var o = this.future(), l, c = 0, d = 0;
    do {
      if (l = this.popToken(), n.push(l), l.text === "{")
        ++c;
      else if (l.text === "}") {
        if (--c, c === -1)
          throw new re("Extra }", l);
      } else if (l.text === "EOF")
        throw new re("Unexpected end of input in a macro argument, expected '" + (e && a ? e[d] : "}") + "'", l);
      if (e && a)
        if ((c === 0 || c === 1 && e[d] === "{") && l.text === e[d]) {
          if (++d, d === e.length) {
            n.splice(-d, d);
            break;
          }
        } else
          d = 0;
    } while (c !== 0 || a);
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
      for (var a = n[0], o = 0; o < a.length; o++) {
        var l = this.popToken();
        if (a[o] !== l.text)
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
    var n = this.popToken(), a = n.text, o = n.noexpand ? null : this._getExpansion(a);
    if (o == null || e && o.unexpandable) {
      if (e && o == null && a[0] === "\\" && !this.isDefined(a))
        throw new re("Undefined control sequence: " + a);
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
    return this.macros.has(e) ? this.expandTokens([new xr(e)]) : void 0;
  }
  /**
   * Fully expand the given token stream and return the resulting list of
   * tokens.  Note that the input tokens are in reverse order, but the
   * output tokens are in forward order.
   */
  expandTokens(e) {
    var n = [], a = this.stack.length;
    for (this.pushTokens(e); this.stack.length > a; )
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
    return n && n.map((a) => a.text).join("");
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
      var a = this.lexer.catcodes[e];
      if (a != null && a !== 13)
        return;
    }
    var o = typeof n == "function" ? n(this) : n;
    if (typeof o == "string") {
      var l = 0;
      if (o.includes("#"))
        for (var c = o.replace(/##/g, ""); c.includes("#" + (l + 1)); )
          ++l;
      for (var d = new w4(o, this.settings), m = [], v = d.lex(); v.text !== "EOF"; )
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
    return this.macros.has(e) || Object.prototype.hasOwnProperty.call(hi, e) || Object.prototype.hasOwnProperty.call(ot.math, e) || Object.prototype.hasOwnProperty.call(ot.text, e) || Object.prototype.hasOwnProperty.call(V3, e);
  }
  /**
   * Determine whether a command is expandable.
   */
  isExpandable(e) {
    var n = this.macros.get(e);
    return n != null ? typeof n == "string" || typeof n == "function" || !n.unexpandable : Object.prototype.hasOwnProperty.call(hi, e) && !hi[e].primitive;
  }
}
var S4 = /^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/, To = Object.freeze({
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
}, k4 = {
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
class yl {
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
    var a = this.parseExpression(!1);
    return this.expect("}"), this.nextToken = n, a;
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
    for (var a = []; ; ) {
      this.mode === "math" && this.consumeSpaces();
      var o = this.fetch();
      if (yl.endOfExpression.has(o.text) || n && o.text === n || e && hi[o.text] && hi[o.text].infix)
        break;
      var l = this.parseAtom(n);
      if (l) {
        if (l.type === "internal")
          continue;
      } else break;
      a.push(l);
    }
    return this.mode === "text" && this.formLigatures(a), this.handleInfixNodes(a);
  }
  /**
   * Rewrites infix operators such as \over with corresponding commands such
   * as \frac.
   *
   * There can only be one infix operator per group.  If there's more than one
   * then the expression is ambiguous.  This can be resolved by adding {}.
   */
  handleInfixNodes(e) {
    for (var n = -1, a, o = 0; o < e.length; o++) {
      var l = e[o];
      if (l.type === "infix") {
        if (n !== -1)
          throw new re("only one infix operator per group", l.token);
        n = o, a = l.replaceWith;
      }
    }
    if (n !== -1 && a) {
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
      return a === "\\\\abovefrac" ? y = this.callFunction(a, [c, e[n], d], []) : y = this.callFunction(a, [c, d], []), [y];
    } else
      return e;
  }
  /**
   * Handle a subscript or superscript with nice errors.
   */
  handleSupSubscript(e) {
    var n = this.fetch(), a = n.text;
    this.consume(), this.consumeSpaces();
    var o;
    do {
      var l;
      o = this.parseGroup(e);
    } while (((l = o) == null ? void 0 : l.type) === "internal");
    if (!o)
      throw new re("Expected group after '" + a + "'", n);
    return o;
  }
  /**
   * Converts the textual input of an unsupported command into a text node
   * contained within a color node whose color is determined by errorColor
   */
  formatUnsupportedCmd(e) {
    for (var n = [], a = 0; a < e.length; a++)
      n.push({
        type: "textord",
        mode: "text",
        text: e[a]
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
    for (var a, o; ; ) {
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
        if (a)
          throw new re("Double superscript", l);
        a = this.handleSupSubscript("superscript");
      } else if (l.text === "_") {
        if (o)
          throw new re("Double subscript", l);
        o = this.handleSupSubscript("subscript");
      } else if (l.text === "'") {
        if (a)
          throw new re("Double superscript", l);
        var c = {
          type: "textord",
          mode: this.mode,
          text: "\\prime"
        }, d = [c];
        for (this.consume(); this.fetch().text === "'"; )
          d.push(c), this.consume();
        this.fetch().text === "^" && d.push(this.handleSupSubscript("superscript")), a = {
          type: "ordgroup",
          mode: this.mode,
          body: d
        };
      } else if (To[l.text]) {
        var m = S4.test(l.text), v = [];
        for (v.push(new xr(To[l.text])), this.consume(); ; ) {
          var y = this.fetch().text;
          if (!To[y] || S4.test(y) !== m)
            break;
          v.unshift(new xr(To[y])), this.consume();
        }
        var w = this.subparse(v);
        m ? o = {
          type: "ordgroup",
          mode: "math",
          body: w
        } : a = {
          type: "ordgroup",
          mode: "math",
          body: w
        };
      } else
        break;
    }
    return a && o ? {
      type: "supsub",
      mode: this.mode,
      base: n,
      sup: a,
      sub: o
    } : a ? {
      type: "supsub",
      mode: this.mode,
      base: n,
      sup: a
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
    var a = this.fetch(), o = a.text, l = hi[o];
    if (!l)
      return null;
    if (this.consume(), n && n !== "atom" && !l.allowedInArgument)
      throw new re("Got function '" + o + "' with no arguments" + (n ? " as " + n : ""), a);
    if (this.mode === "text" && !l.allowedInText)
      throw new re("Can't use function '" + o + "' in text mode", a);
    if (this.mode === "math" && l.allowedInMath === !1)
      throw new re("Can't use function '" + o + "' in math mode", a);
    var c = this.parseArguments(o, l), d = c.args, m = c.optArgs;
    return this.callFunction(o, d, m, a, e);
  }
  /**
   * Call a function handler with a suitable context and arguments.
   */
  callFunction(e, n, a, o, l) {
    var c = {
      funcName: e,
      parser: this,
      token: o,
      breakOnTokenText: l
    }, d = hi[e];
    if (d && d.handler)
      return d.handler(c, n, a);
    throw new re("No function handler for " + e);
  }
  /**
   * Parses the arguments of a function or environment
   */
  parseArguments(e, n) {
    var a, o = (a = n.numOptionalArgs) != null ? a : 0, l = n.numArgs + o;
    if (l === 0)
      return {
        args: [],
        optArgs: []
      };
    for (var c = [], d = [], m = 0; m < l; m++) {
      var v, y = (v = n.argTypes) == null ? void 0 : v[m], w = m < o;
      ("primitive" in n && n.primitive && y == null || // \sqrt expands into primitive if optional argument doesn't exist
      n.type === "sqrt" && m === 1 && d[0] == null) && (y = "primitive");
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
  parseGroupOfType(e, n, a) {
    switch (n) {
      case "color":
        return this.parseColorGroup(a);
      case "size":
        return this.parseSizeGroup(a);
      case "url":
        return this.parseUrlGroup(a);
      case "math":
      case "text":
        return this.parseArgumentGroup(a, n);
      case "hbox": {
        var o = this.parseArgumentGroup(a, "text");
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
        var l = this.parseStringGroup(a);
        return l != null ? {
          type: "raw",
          mode: "text",
          string: l.text
        } : null;
      }
      case "primitive": {
        if (a)
          throw new re("A primitive argument cannot be optional");
        var c = this.parseGroup(e);
        if (c == null)
          throw new re("Expected group as " + e, this.fetch());
        return c;
      }
      case "original":
      case void 0:
        return this.parseArgumentGroup(a);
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
    for (var a = "", o; (o = this.fetch()).text !== "EOF"; )
      a += o.text, this.consume();
    return this.consume(), n.text = a, n;
  }
  /**
   * Parses a regex-delimited group: the largest sequence of tokens
   * whose concatenated strings match `regex`. Returns the string
   * formed by the tokens plus some position information.
   */
  parseRegexGroup(e, n) {
    for (var a = this.fetch(), o = a, l = "", c; (c = this.fetch()).text !== "EOF" && e.test(l + c.text); )
      o = c, l += o.text, this.consume();
    if (l === "")
      throw new re("Invalid " + n + ": '" + a.text + "'", a);
    return a.range(o, l);
  }
  /**
   * Parses a color description.
   */
  parseColorGroup(e) {
    var n = this.parseStringGroup(e);
    if (n == null)
      return null;
    var a = /^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(n.text);
    if (!a)
      throw new re("Invalid color: '" + n.text + "'", n);
    var o = a[0];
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
    var n, a = !1;
    if (this.gullet.consumeSpaces(), !e && this.gullet.future().text !== "{" ? n = this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/, "size") : n = this.parseStringGroup(e), !n)
      return null;
    !e && n.text.length === 0 && (n.text = "0pt", a = !0);
    var o = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(n.text);
    if (!o)
      throw new re("Invalid size: '" + n.text + "'", n);
    var l = {
      number: +(o[1] + o[2]),
      // sign + magnitude, cast to number
      unit: o[3]
    };
    if (!Q5(l))
      throw new re("Invalid unit: '" + l.unit + "'", n);
    return {
      type: "size",
      mode: this.mode,
      value: l,
      isBlank: a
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
    var a = n.text.replace(/\\([#$%&~_^{}])/g, "$1");
    return {
      type: "url",
      mode: this.mode,
      url: a
    };
  }
  /**
   * Parses an argument with the mode specified.
   */
  parseArgumentGroup(e, n) {
    var a = this.gullet.scanArgument(e);
    if (a == null)
      return null;
    var o = this.mode;
    n && this.switchMode(n), this.gullet.beginGroup();
    var l = this.parseExpression(!1, "EOF");
    this.expect("EOF"), this.gullet.endGroup();
    var c = {
      type: "ordgroup",
      mode: this.mode,
      loc: a.loc,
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
    var a = this.fetch(), o = a.text, l;
    if (o === "{" || o === "\\begingroup") {
      this.consume();
      var c = o === "{" ? "}" : "\\endgroup";
      this.gullet.beginGroup();
      var d = this.parseExpression(!1, c), m = this.fetch();
      this.expect(c), this.gullet.endGroup(), l = {
        type: "ordgroup",
        mode: this.mode,
        loc: dr.range(a, m),
        body: d,
        // A group formed by \begingroup...\endgroup is a semi-simple group
        // which doesn't affect spacing in math mode, i.e., is transparent.
        // https://tex.stackexchange.com/questions/1930/when-should-one-
        // use-begingroup-instead-of-bgroup
        semisimple: o === "\\begingroup" || void 0
      };
    } else if (l = this.parseFunction(n, e) || this.parseSymbol(), l == null && o[0] === "\\" && !Object.prototype.hasOwnProperty.call(V3, o)) {
      if (this.settings.throwOnError)
        throw new re("Undefined control sequence: " + o, a);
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
    for (var n = e.length - 1, a = 0; a < n; ++a) {
      var o = e[a];
      if (o.type === "textord") {
        var l = o.text, c = e[a + 1];
        if (!(!c || c.type !== "textord")) {
          if (l === "-" && c.text === "-") {
            var d = e[a + 2];
            a + 1 < n && d && d.type === "textord" && d.text === "-" ? (e.splice(a, 3, {
              type: "textord",
              mode: "text",
              loc: dr.range(o, d),
              text: "---"
            }), n -= 2) : (e.splice(a, 2, {
              type: "textord",
              mode: "text",
              loc: dr.range(o, c),
              text: "--"
            }), n -= 1);
          }
          (l === "'" || l === "`") && c.text === l && (e.splice(a, 2, {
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
      var a = n.slice(5), o = a.charAt(0) === "*";
      if (o && (a = a.slice(1)), a.length < 2 || a.charAt(0) !== a.slice(-1))
        throw new re(`\\verb assertion failed --
                    please report what input caused this bug`);
      return a = a.slice(1, -1), {
        type: "verb",
        mode: "text",
        body: a,
        star: o
      };
    }
    Object.prototype.hasOwnProperty.call(k4, n[0]) && !ot[this.mode][n[0]] && (this.settings.strict && this.mode === "math" && hr({
      strict: this.settings.strict,
      errorCode: "unicodeTextInMathMode",
      errorMsg: 'Accented Unicode text character "' + n[0] + '" used in math mode',
      report: !0,
      token: e
    }), n = k4[n[0]] + n.slice(1));
    var l = db.exec(n);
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
      Sx(d) ? v = {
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
      this.settings.strict && (X5(n.charCodeAt(0)) ? this.mode === "math" && hr({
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
        if (!$c[w])
          throw new re("Unknown accent ' " + w + "'", e);
        var S = $c[w][this.mode] || $c[w].text;
        if (!S)
          throw new re("Accent " + w + " unsupported in " + this.mode + " mode", e);
        c = {
          type: "accent",
          mode: this.mode,
          loc: dr.range(e),
          label: S,
          isStretchy: !1,
          isShifty: !0,
          base: c
        };
      }
    return c;
  }
}
yl.endOfExpression = /* @__PURE__ */ new Set(["}", "\\endgroup", "\\end", "\\right", "&"]);
var zd = function(e, n) {
  if (!(typeof e == "string" || e instanceof String))
    throw new TypeError("KaTeX can only parse string typed expression");
  var a = new yl(e, n);
  delete a.gullet.macros.current["\\df@tag"];
  var o = a.parse();
  if (delete a.gullet.macros.current["\\current@color"], delete a.gullet.macros.current["\\color"], a.gullet.macros.get("\\df@tag")) {
    if (!n.displayMode)
      throw new re("\\tag works only in display equations");
    o = [{
      type: "tag",
      mode: "text",
      body: o,
      tag: a.subparse([new xr("\\df@tag")])
    }];
  }
  return o;
}, j3 = function(e, n, a) {
  n.textContent = "";
  var o = Dd(e, a).toNode();
  n.appendChild(o);
};
typeof document < "u" && document.compatMode !== "CSS1Compat" && (typeof console < "u" && console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."), j3 = function() {
  throw new re("KaTeX doesn't work in quirks mode.");
});
var gb = function(e, n) {
  var a = Dd(e, n).toMarkup();
  return a;
}, yb = function(e, n) {
  var a = new vd(n);
  return zd(e, a);
}, q3 = function(e, n, a) {
  if (a.throwOnError || !(e instanceof re))
    throw e;
  var o = Q(["katex-error"], [new br(n)]);
  return o.setAttribute("title", e.toString()), o.setAttribute("style", "color:" + a.errorColor), o;
}, Dd = function(e, n) {
  var a = new vd(n);
  try {
    var o = zd(e, a);
    return hx(o, e, a);
  } catch (l) {
    return q3(l, e, a);
  }
}, wb = function(e, n) {
  var a = new vd(n);
  try {
    var o = zd(e, a);
    return fx(o, a);
  } catch (l) {
    return q3(l, e, a);
  }
}, xb = "0.19.0", bb = {
  Span: Ha,
  Anchor: ll,
  SymbolNode: br,
  SvgNode: Nn,
  PathNode: vi,
  LineNode: w1
}, Sb = {
  /**
   * Current KaTeX version
   */
  version: xb,
  /**
   * Renders the given LaTeX into an HTML+MathML combination, and adds
   * it as a child to the specified DOM node.
   */
  render: j3,
  /**
   * Renders the given LaTeX into an HTML+MathML combination string,
   * for sending to the client.
   */
  renderToString: gb,
  /**
   * KaTeX error, usually during parsing.
   */
  ParseError: re,
  /**
   * The schema of Settings
   */
  SETTINGS_SCHEMA: v1,
  /**
   * Parses the given LaTeX into KaTeX's internal parse tree structure,
   * without rendering to HTML or MathML.
   *
   * NOTE: This method is not currently recommended for public use.
   * The internal tree representation is unstable and is very likely
   * to change. Use at your own risk.
   */
  __parse: yb,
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
  __renderToHTMLTree: wb,
  /**
   * extends internal font metrics object with a new object
   * each key in the new object represents a font name
  */
  __setFontMetrics: Gw,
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
  __defineMacro: k,
  /**
   * Expose the dom tree node types, which can be useful for type checking nodes.
   *
   * NOTE: These methods are not currently recommended for public use.
   * The internal tree representation is unstable and is very likely
   * to change. Use at your own risk.
   */
  __domTree: bb
};
function kb(t) {
  return t === 100 ? "Perfect score. You have this topic completely mastered." : t >= 80 ? "Great work. Review the concepts you missed and you are set." : t >= 60 ? "Good effort. A quick revision will push you higher." : t >= 40 ? "Getting there. Revise the topic once more, then retry." : "Keep going. Study this topic again, then try the quiz.";
}
function Eb({
  topic: t,
  questions: e,
  answers: n,
  onRetry: a,
  onBack: o
}) {
  const l = n.filter((y) => y.correct).length, c = n.filter(
    (y) => y.submitted && !y.correct
  ).length, d = e.length, m = l + c, v = m > 0 ? Math.round(l / m * 100) : 0;
  return /* @__PURE__ */ U.createElement("div", { className: "quiz-results" }, /* @__PURE__ */ U.createElement("div", { className: "quiz-results-hero" }, /* @__PURE__ */ U.createElement("div", { className: "quiz-results-icon" }, /* @__PURE__ */ U.createElement(cw, { size: 26 })), /* @__PURE__ */ U.createElement("h3", { className: "quiz-results-title" }, "Quiz Complete"), /* @__PURE__ */ U.createElement("p", { className: "quiz-results-topic" }, t)), /* @__PURE__ */ U.createElement("div", { className: "quiz-score-card" }, /* @__PURE__ */ U.createElement("span", { className: "quiz-score-label" }, "Score"), /* @__PURE__ */ U.createElement("span", { className: "quiz-score-value" }, l, /* @__PURE__ */ U.createElement("span", { className: "quiz-score-total" }, " / ", d)), /* @__PURE__ */ U.createElement(
    "div",
    {
      className: "quiz-progress",
      role: "progressbar",
      "aria-valuenow": v,
      "aria-valuemin": 0,
      "aria-valuemax": 100
    },
    /* @__PURE__ */ U.createElement(
      "div",
      {
        className: cr(
          "quiz-progress-fill",
          v >= 60 ? "good" : v >= 40 ? "average" : "low"
        ),
        style: { width: `${v}%` }
      }
    )
  ), /* @__PURE__ */ U.createElement("span", { className: "quiz-score-accuracy" }, "Accuracy: ", v, "%")), /* @__PURE__ */ U.createElement("div", { className: "quiz-stat-grid" }, /* @__PURE__ */ U.createElement("div", { className: "quiz-stat" }, /* @__PURE__ */ U.createElement("div", { className: "quiz-stat-icon quiz-stat-icon-correct" }, /* @__PURE__ */ U.createElement(uw, { size: 16 })), /* @__PURE__ */ U.createElement("span", { className: "quiz-stat-value" }, l), /* @__PURE__ */ U.createElement("span", { className: "quiz-stat-label" }, "Correct")), /* @__PURE__ */ U.createElement("div", { className: "quiz-stat" }, /* @__PURE__ */ U.createElement("div", { className: "quiz-stat-icon quiz-stat-icon-incorrect" }, /* @__PURE__ */ U.createElement(Q9, { size: 16 })), /* @__PURE__ */ U.createElement("span", { className: "quiz-stat-value" }, c), /* @__PURE__ */ U.createElement("span", { className: "quiz-stat-label" }, "Incorrect"))), /* @__PURE__ */ U.createElement("div", { className: "quiz-performance" }, /* @__PURE__ */ U.createElement(Aa, { size: 16 }), /* @__PURE__ */ U.createElement("span", null, kb(v))), /* @__PURE__ */ U.createElement("div", { className: "quiz-actions" }, /* @__PURE__ */ U.createElement(
    "button",
    {
      type: "button",
      className: "quiz-primary-button",
      onClick: a
    },
    /* @__PURE__ */ U.createElement(pd, { size: 16 }),
    "Retry Quiz"
  ), /* @__PURE__ */ U.createElement(
    "button",
    {
      type: "button",
      className: "quiz-ghost-button",
      onClick: o
    },
    /* @__PURE__ */ U.createElement(sl, { size: 15 }),
    "Back to Study Mode"
  )));
}
const Pd = "<<<CAMPUSMATE_QUIZ_END>>>", Zo = 5, $3 = 4, Cb = 420, H3 = ["A", "B", "C", "D", "E", "F"];
function Tb(t) {
  return H3[t] ?? String(t + 1);
}
function Mb(t) {
  return [
    `Create a ${Zo}-question multiple-choice quiz about "${t}".`,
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
    `- Exactly ${Zo} questions.`,
    `- Exactly ${$3} options per question.`,
    '- "answer" is the 0-based index of the single correct option.',
    "- Exactly one option is correct.",
    "- Keep questions and options short.",
    "- Cover different parts of the topic.",
    "",
    `After the code block, output this marker on its own line: ${Pd}`
  ].join(`
`);
}
function Rb(t) {
  return t.split(Pd).join("");
}
function Ab(t) {
  const e = [];
  let n = 0, a = -1, o = !1, l = !1;
  for (let c = 0; c < t.length; c += 1) {
    const d = t[c];
    if (o) {
      l ? l = !1 : d === "\\" ? l = !0 : d === '"' && (o = !1);
      continue;
    }
    d === '"' ? o = !0 : d === "{" ? (n === 0 && (a = c), n += 1) : d === "}" && (n -= 1, n === 0 && a !== -1 && (e.push(t.slice(a, c + 1)), a = -1));
  }
  return e;
}
function zb(t) {
  const e = /"questions"\s*:\s*\[/.exec(t);
  if (!e) return null;
  const n = e.index + e[0].length;
  let a = 1, o = !1, l = !1;
  for (let c = n; c < t.length; c += 1) {
    const d = t[c];
    if (o) {
      l ? l = !1 : d === "\\" ? l = !0 : d === '"' && (o = !1);
      continue;
    }
    if (d === '"') o = !0;
    else if (d === "[") a += 1;
    else if (d === "]" && (a -= 1, a === 0))
      return t.slice(n, c);
  }
  return t.slice(n);
}
function Db(t) {
  if (typeof t == "string") return t.trim();
  if (t && typeof t == "object") {
    const e = t.text;
    if (typeof e == "string") return e.trim();
  }
  return "";
}
function Pb(t, e) {
  if (typeof t == "number" && Number.isInteger(t))
    return t >= 0 && t < e.length ? t : null;
  if (typeof t == "string") {
    const n = t.trim();
    if (/^\d+$/.test(n)) {
      const l = Number.parseInt(n, 10);
      if (l >= 0 && l < e.length) return l;
    }
    const a = e.findIndex(
      (l) => l.toLowerCase() === n.toLowerCase()
    );
    if (a !== -1) return a;
    const o = H3.indexOf(
      n.replace(/[).:\s]/g, "").toUpperCase()
    );
    if (o !== -1 && o < e.length) return o;
  }
  return null;
}
function _3(t, e) {
  if (!t || typeof t != "object") return null;
  const n = t, a = typeof n.question == "string" ? n.question.trim() : "", l = (Array.isArray(n.options) ? n.options : []).map(Db).filter((m) => m.length > 0).slice(0, $3);
  if (a.length === 0 || l.length < 2) return null;
  const c = Pb(
    n.answer ?? n.correct ?? n.correctIndex,
    l
  );
  if (c === null) return null;
  const d = typeof n.explanation == "string" ? n.explanation.trim().slice(0, Cb) : "";
  return {
    id: `q${e + 1}`,
    text: a,
    options: l.map((m, v) => ({
      text: m,
      isCorrect: v === c
    })),
    explanation: d
  };
}
function Nb(t) {
  if (!Array.isArray(t)) return [];
  const e = [];
  return t.slice(0, Zo).forEach((n, a) => {
    const o = _3(n, a);
    o && e.push(o);
  }), e;
}
function Lb(t) {
  const e = t.indexOf("{"), n = t.lastIndexOf("}");
  if (e === -1 || n <= e) return [];
  try {
    const a = JSON.parse(t.slice(e, n + 1));
    return Nb(a?.questions);
  } catch {
    return [];
  }
}
function Ib(t) {
  const e = zb(t);
  if (e === null) return [];
  const n = [];
  return Ab(e).forEach((a, o) => {
    if (!(n.length >= Zo))
      try {
        const l = _3(JSON.parse(a), o);
        l && n.push(l);
      } catch {
      }
  }), n;
}
function Bb(t) {
  if (!t) return null;
  const e = Rb(t), n = [], a = /```(?:json)?\s*([\s\S]*?)```/i.exec(e);
  a?.[1] && n.push(a[1]), n.push(e);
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
  selectedIndex: a,
  submitted: o,
  isLast: l,
  onSelect: c,
  onSubmit: d,
  onNext: m,
  onBack: v
}) {
  const y = n > 0 ? e / n * 100 : 0, w = o && t.options[a ?? -1]?.isCorrect;
  return /* @__PURE__ */ U.createElement("div", { className: "quiz-view" }, /* @__PURE__ */ U.createElement("div", { className: "quiz-progress-row" }, /* @__PURE__ */ U.createElement("span", { className: "quiz-counter" }, "Question ", e, " of ", n), /* @__PURE__ */ U.createElement("span", { className: "quiz-counter-muted" }, Math.round(y), "%")), /* @__PURE__ */ U.createElement(
    "div",
    {
      className: "quiz-progress",
      role: "progressbar",
      "aria-valuenow": e,
      "aria-valuemin": 1,
      "aria-valuemax": n
    },
    /* @__PURE__ */ U.createElement(
      "div",
      {
        className: "quiz-progress-fill",
        style: { width: `${y}%` }
      }
    )
  ), /* @__PURE__ */ U.createElement("h3", { className: "quiz-question" }, t.text), /* @__PURE__ */ U.createElement("div", { className: "quiz-options" }, t.options.map((S, E) => {
    const M = a === E, z = o && S.isCorrect, A = o && M && !S.isCorrect;
    return /* @__PURE__ */ U.createElement(
      "button",
      {
        key: S.text,
        type: "button",
        className: cr(
          "quiz-option",
          M && "selected",
          z && "correct",
          A && "incorrect",
          o && "locked"
        ),
        onClick: () => c(E),
        disabled: o
      },
      /* @__PURE__ */ U.createElement("span", { className: "quiz-option-letter" }, z ? /* @__PURE__ */ U.createElement(Pp, { size: 14 }) : A ? /* @__PURE__ */ U.createElement(Na, { size: 14 }) : Tb(E)),
      /* @__PURE__ */ U.createElement("span", { className: "quiz-option-text" }, S.text)
    );
  })), o && /* @__PURE__ */ U.createElement(
    "div",
    {
      className: cr(
        "quiz-feedback",
        w ? "correct" : "incorrect"
      )
    },
    /* @__PURE__ */ U.createElement("div", { className: "quiz-feedback-title" }, w ? /* @__PURE__ */ U.createElement(X9, { size: 16 }) : /* @__PURE__ */ U.createElement(_5, { size: 16 }), w ? "Correct" : "Not quite"),
    !w && /* @__PURE__ */ U.createElement("div", { className: "quiz-correct-answer" }, "Correct answer:", " ", /* @__PURE__ */ U.createElement("strong", null, t.options.find((S) => S.isCorrect)?.text)),
    t.explanation && /* @__PURE__ */ U.createElement("p", { className: "quiz-explanation" }, t.explanation)
  ), /* @__PURE__ */ U.createElement("div", { className: "quiz-actions" }, o ? /* @__PURE__ */ U.createElement(
    "button",
    {
      type: "button",
      className: "quiz-primary-button",
      onClick: m
    },
    l ? "See Results" : "Next Question",
    /* @__PURE__ */ U.createElement(G9, { size: 16 })
  ) : /* @__PURE__ */ U.createElement(
    "button",
    {
      type: "button",
      className: "quiz-primary-button",
      onClick: d,
      disabled: a === null
    },
    /* @__PURE__ */ U.createElement(Pp, { size: 16 }),
    "Submit Answer"
  ), /* @__PURE__ */ U.createElement(
    "button",
    {
      type: "button",
      className: "quiz-ghost-button",
      onClick: v
    },
    /* @__PURE__ */ U.createElement(sl, { size: 15 }),
    "Change activity"
  )));
}
function Fb({ topic: t, onBack: e }) {
  return /* @__PURE__ */ U.createElement("div", { className: "quiz-status" }, /* @__PURE__ */ U.createElement("div", { className: "quiz-status-icon" }, /* @__PURE__ */ U.createElement(ol, { size: 22 })), /* @__PURE__ */ U.createElement("h3", { className: "quiz-status-title" }, "Building your quiz"), /* @__PURE__ */ U.createElement("p", { className: "quiz-status-text" }, "CampusMate is preparing 5 questions on ", t, ". This takes a few seconds."), /* @__PURE__ */ U.createElement("div", { className: "quiz-status-pulse" }, /* @__PURE__ */ U.createElement("span", null), /* @__PURE__ */ U.createElement("span", null), /* @__PURE__ */ U.createElement("span", null)), /* @__PURE__ */ U.createElement("div", { className: "quiz-actions quiz-actions-center" }, /* @__PURE__ */ U.createElement(
    "button",
    {
      type: "button",
      className: "quiz-ghost-button",
      onClick: e
    },
    /* @__PURE__ */ U.createElement(sl, { size: 15 }),
    "Cancel"
  )));
}
function Vb({
  topic: t,
  message: e,
  onRetry: n,
  onFallback: a,
  onBack: o
}) {
  return /* @__PURE__ */ U.createElement("div", { className: "quiz-status" }, /* @__PURE__ */ U.createElement("div", { className: "quiz-status-icon quiz-status-icon-error" }, /* @__PURE__ */ U.createElement(_5, { size: 22 })), /* @__PURE__ */ U.createElement("h3", { className: "quiz-status-title" }, "Quiz unavailable"), /* @__PURE__ */ U.createElement("p", { className: "quiz-status-text" }, e), /* @__PURE__ */ U.createElement("div", { className: "quiz-actions quiz-actions-center" }, /* @__PURE__ */ U.createElement(
    "button",
    {
      type: "button",
      className: "quiz-primary-button",
      onClick: n
    },
    /* @__PURE__ */ U.createElement(pd, { size: 16 }),
    "Try Again"
  ), /* @__PURE__ */ U.createElement(
    "button",
    {
      type: "button",
      className: "quiz-ghost-button",
      onClick: a
    },
    /* @__PURE__ */ U.createElement(ol, { size: 15 }),
    "Chat-based quiz on ",
    t
  ), /* @__PURE__ */ U.createElement(
    "button",
    {
      type: "button",
      className: "quiz-ghost-button",
      onClick: o
    },
    /* @__PURE__ */ U.createElement(sl, { size: 15 }),
    "Change activity"
  )));
}
const jb = {
  generating: "Preparing questions",
  active: "Answering",
  results: "Results",
  error: "Unavailable"
};
function qb({
  quiz: t,
  onRetry: e,
  onFallback: n,
  onBack: a,
  onExit: o
}) {
  const l = t.phase === "active", c = t.phase === "results", d = l || c, m = l ? `question-${t.index}` : t.phase;
  return /* @__PURE__ */ U.createElement(
    yr.div,
    {
      className: "quiz-fullscreen",
      initial: { opacity: 0, scale: 0.985 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.99 },
      transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
      role: "dialog",
      "aria-label": "CampusMate quiz"
    },
    /* @__PURE__ */ U.createElement("header", { className: "quiz-fullscreen-header" }, /* @__PURE__ */ U.createElement("div", { className: "quiz-fullscreen-brand" }, /* @__PURE__ */ U.createElement("span", { className: "quiz-fullscreen-mark" }, /* @__PURE__ */ U.createElement(ol, { size: 18 })), /* @__PURE__ */ U.createElement("div", { className: "quiz-fullscreen-title" }, /* @__PURE__ */ U.createElement("span", { className: "quiz-fullscreen-eyebrow" }, jb[t.phase] ?? "Quiz"), /* @__PURE__ */ U.createElement("h2", { className: "quiz-fullscreen-topic" }, t.topic))), /* @__PURE__ */ U.createElement("div", { className: "quiz-fullscreen-header-right" }, d && t.total > 0 && /* @__PURE__ */ U.createElement(
      "div",
      {
        className: "quiz-steps",
        "aria-label": `${t.submittedCount} of ${t.total} answered`
      },
      Array.from({ length: t.total }, (v, y) => {
        const w = t.answers[y]?.submitted === !0, S = l && y === t.index;
        return /* @__PURE__ */ U.createElement(
          "span",
          {
            key: y,
            className: cr(
              "quiz-step",
              w && "done",
              S && "current"
            )
          }
        );
      })
    ), /* @__PURE__ */ U.createElement("span", { className: "quiz-fullscreen-counter" }, c ? `${t.correctCount} / ${t.total}` : l ? `${t.index + 1} / ${t.total}` : t.phase === "generating" ? "â€¦" : ""), /* @__PURE__ */ U.createElement(
      "button",
      {
        className: "icon-button quiz-fullscreen-close",
        onClick: o,
        "aria-label": "Exit quiz",
        title: "Exit quiz"
      },
      /* @__PURE__ */ U.createElement(Na, { size: 18 })
    ))),
    /* @__PURE__ */ U.createElement("div", { className: "quiz-fullscreen-body" }, /* @__PURE__ */ U.createElement("div", { className: "quiz-fullscreen-inner" }, /* @__PURE__ */ U.createElement(di, { initial: !1 }, /* @__PURE__ */ U.createElement(
      yr.div,
      {
        key: m,
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20, pointerEvents: "none" },
        transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] }
      },
      t.phase === "generating" ? /* @__PURE__ */ U.createElement(
        Fb,
        {
          topic: t.topic,
          onBack: a
        }
      ) : t.phase === "error" ? /* @__PURE__ */ U.createElement(
        Vb,
        {
          topic: t.topic,
          message: t.error ?? "CampusMate could not build a quiz for this topic.",
          onRetry: e,
          onFallback: n,
          onBack: a
        }
      ) : t.phase === "results" ? /* @__PURE__ */ U.createElement(
        Eb,
        {
          topic: t.topic,
          questions: t.questions,
          answers: t.answers,
          onRetry: e,
          onBack: a
        }
      ) : t.question ? /* @__PURE__ */ U.createElement(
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
          onBack: a
        }
      ) : null
    ))))
  );
}
const $b = 6e4, E4 = "CampusMate could not build a quiz for this topic. Please try again.", C4 = {
  phase: "idle",
  topic: "",
  questions: [],
  index: 0,
  answers: [],
  error: null,
  baseline: 0
};
function Hb(t) {
  return Array.from({ length: t }, () => ({
    selectedIndex: null,
    submitted: !1,
    correct: !1
  }));
}
function _b(t, e) {
  for (let n = t.length - 1; n > e; n -= 1)
    if (t[n]?.role === "assistant") return t[n].content;
  return null;
}
function Ub(t) {
  const [e, n] = V.useState(C4), [a, o] = V.useState([]), l = V.useRef(e);
  l.current = e;
  const c = V.useRef(t);
  c.current = t;
  const d = V.useRef(null), m = V.useCallback((L) => {
    const O = Bb(L ?? "");
    return !O || O.length === 0 ? (n((ae) => ({
      ...ae,
      phase: "error",
      error: E4
    })), !1) : (n((ae) => ({
      ...ae,
      phase: "active",
      questions: O,
      answers: Hb(O.length),
      index: 0,
      error: null
    })), !0);
  }, []), v = V.useCallback((L, O) => {
    d.current = null;
    const ae = Mb(L);
    o(
      (le) => le.some((ze) => ze.baseline === O) ? le : [...le, { baseline: O, prompt: ae }]
    ), n({
      phase: "generating",
      topic: L,
      questions: [],
      index: 0,
      answers: [],
      error: null,
      baseline: O
    }), c.current(ae);
  }, []), y = V.useCallback(
    (L) => {
      const O = l.current;
      if (O.phase !== "generating") return;
      const ae = _b(
        L,
        O.baseline
      );
      ae !== null && (d.current = ae, ae.includes(Pd) && m(ae));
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
          error: E4
        }));
      }
    }, $b);
    return () => window.clearTimeout(L);
  }, [e.phase, m]);
  const w = V.useCallback((L) => {
    n((O) => {
      if (O.phase !== "active") return O;
      const ae = O.answers[O.index];
      if (!ae || ae.submitted) return O;
      const le = [...O.answers];
      return le[O.index] = { ...ae, selectedIndex: L }, { ...O, answers: le };
    });
  }, []), S = V.useCallback(() => {
    n((L) => {
      if (L.phase !== "active") return L;
      const O = L.answers[L.index];
      if (!O || O.submitted || O.selectedIndex === null) return L;
      const ae = L.questions[L.index], le = [...L.answers];
      return le[L.index] = {
        ...O,
        submitted: !0,
        correct: !!ae?.options[O.selectedIndex]?.isCorrect
      }, { ...L, answers: le };
    });
  }, []), E = V.useCallback(() => {
    n((L) => L.phase !== "active" ? L : L.index >= L.questions.length - 1 ? { ...L, phase: "results" } : { ...L, index: L.index + 1 });
  }, []), M = V.useCallback((L) => {
    const { topic: O } = l.current;
    O && v(O, L);
  }, [v]), z = V.useCallback(() => {
    n((L) => ({
      ...L,
      phase: "idle",
      questions: [],
      answers: [],
      index: 0,
      error: null
    }));
  }, []), A = V.useCallback(() => {
    d.current = null, n(C4);
  }, []), j = V.useCallback(() => {
    o([]);
  }, []), q = e.questions[e.index] ?? null, _ = e.answers[e.index] ?? null, H = V.useMemo(
    () => e.answers.filter((L) => L.correct).length,
    [e.answers]
  ), Z = V.useMemo(
    () => e.answers.filter((L) => L.submitted && !L.correct).length,
    [e.answers]
  ), ee = H + Z;
  return {
    phase: e.phase,
    topic: e.topic,
    questions: e.questions,
    answers: e.answers,
    question: q,
    index: e.index,
    total: e.questions.length,
    selectedIndex: _?.selectedIndex ?? null,
    submitted: _?.submitted ?? !1,
    submittedCount: ee,
    correctCount: H,
    incorrectCount: Z,
    error: e.error,
    isLastQuestion: e.index >= e.questions.length - 1,
    requests: a,
    startQuiz: v,
    sync: y,
    select: w,
    submit: S,
    next: E,
    retry: M,
    goBack: z,
    reset: A,
    clearRequests: j
  };
}
function U3(t, e, n) {
  return e.some((a) => {
    if (n !== a.baseline && n !== a.baseline + 1)
      return !1;
    const o = t[a.baseline];
    return o !== void 0 && o.role === "user" && o.content === a.prompt;
  });
}
function Wb(t, e) {
  return e.length === 0 ? t : t.filter(
    (n, a) => !U3(t, e, a)
  );
}
const I1 = 60 * 1e3, B1 = 60 * I1, T4 = 24 * B1;
function Hc(t, e = 60) {
  const n = (t ?? "").replace(/\s+/g, " ").trim();
  return n.length <= e ? n : n.slice(0, e - 1).trimEnd() + "…";
}
function Gb(t, e) {
  const n = e.trim().toLowerCase();
  return n ? (t ?? "").toLowerCase().includes(n) : !0;
}
function Yb(t, e) {
  return e.trim() ? t.filter((n) => Gb(n.title, e)) : t;
}
function Kb(t, e) {
  if (!t || t <= 0) return "";
  const n = e - t;
  if (n < I1) return "now";
  if (n < B1) return `${Math.floor(n / I1)}m`;
  if (n < T4) return `${Math.floor(n / B1)}h`;
  const a = Math.floor(n / T4);
  if (a === 1) return "Yesterday";
  if (a < 7) return `${a}d`;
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
function Xb({
  conversations: t,
  activeConversationId: e,
  search: n,
  now: a,
  locked: o,
  onOpen: l,
  onDelete: c
}) {
  const [d, m] = V.useState(null);
  return t.length === 0 ? /* @__PURE__ */ U.createElement("div", { className: "empty-history" }, n.trim() ? `No conversations match "${n.trim()}".` : "Your conversations will appear here.") : /* @__PURE__ */ U.createElement("div", { className: "history-list" }, t.map((v) => {
    const y = v.id === e, w = d === v.id;
    return /* @__PURE__ */ U.createElement(
      "div",
      {
        key: v.id,
        className: cr("history-row", y && "active")
      },
      /* @__PURE__ */ U.createElement(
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
          title: Hc(v.title, 80)
        },
        /* @__PURE__ */ U.createElement("span", { className: "history-item-title" }, Hc(v.title)),
        /* @__PURE__ */ U.createElement("span", { className: "history-item-meta" }, /* @__PURE__ */ U.createElement(rw, { size: 11 }), Kb(v.updatedAt, a), v.preview ? /* @__PURE__ */ U.createElement("span", { className: "history-item-preview" }, v.preview) : null)
      ),
      /* @__PURE__ */ U.createElement(
        "button",
        {
          type: "button",
          className: "history-delete",
          "aria-label": `Delete ${Hc(v.title, 80)}`,
          title: "Delete conversation",
          disabled: o,
          onClick: (S) => {
            S.stopPropagation(), m(v.id);
          }
        },
        /* @__PURE__ */ U.createElement(p1, { size: 13 })
      ),
      w ? /* @__PURE__ */ U.createElement(
        "div",
        {
          className: "history-confirm",
          role: "alertdialog",
          "aria-label": "Confirm conversation deletion"
        },
        /* @__PURE__ */ U.createElement("p", null, "Delete this chat?"),
        /* @__PURE__ */ U.createElement("div", { className: "clear-confirm-actions" }, /* @__PURE__ */ U.createElement(
          "button",
          {
            type: "button",
            className: "clear-confirm-cancel",
            onClick: () => m(null)
          },
          "Cancel"
        ), /* @__PURE__ */ U.createElement(
          "button",
          {
            type: "button",
            className: "clear-confirm-accept",
            onClick: () => {
              m(null), c(v.id);
            }
          },
          "Delete"
        ))
      ) : null
    );
  }));
}
function Qb({
  conversations: t,
  activeConversationId: e,
  search: n,
  now: a,
  locked: o,
  quizActive: l,
  setTriggerValue: c
}) {
  const d = V.useMemo(
    () => Yb(t, n),
    [t, n]
  ), m = V.useCallback(
    (S) => {
      o || !S || S === e || c("open_conversation", { id: S, quizActive: l });
    },
    [o, l, e, c]
  ), v = V.useCallback(() => {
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
    openConversation: m,
    startNewConversation: v,
    deleteConversation: y,
    clearAllConversations: w
  };
}
const Zb = [
  { label: "AI / ML", prompt: "Explain Machine Learning in simple terms" },
  { label: "Python", prompt: "Give me a simple Python program for binary search" },
  { label: "Exams", prompt: "Explain the OSI model in 5 marks exam POV" },
  { label: "Projects", prompt: "Help me improve my CampusMate AI project" }
], M4 = (t) => `Quiz me on ${t}. Give me one MCQ at a time, wait for my answer, then tell me whether I am correct and continue.`;
function Mo(t) {
  return t.split(
    /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?!\$)[^\n$]+?\$)/g
  ).map((n, a) => {
    const o = n.startsWith("$$") && n.endsWith("$$") || n.startsWith("\\[") && n.endsWith("\\]");
    if (!(o || n.startsWith("$") && n.endsWith("$") && !n.startsWith("$$") || n.startsWith("\\(") && n.endsWith("\\)"))) return /* @__PURE__ */ React.createElement("span", { key: a }, n);
    const c = o ? n.slice(2, -2) : n.startsWith("$") ? n.slice(1, -1) : n.slice(2, -2);
    try {
      const d = Sb.renderToString(c.trim(), {
        displayMode: o,
        throwOnError: !1,
        strict: "ignore"
      });
      return /* @__PURE__ */ React.createElement(
        "span",
        {
          key: a,
          className: o ? "markdown-math-display" : "markdown-math",
          dangerouslySetInnerHTML: { __html: d }
        }
      );
    } catch {
      return /* @__PURE__ */ React.createElement("span", { key: a }, n);
    }
  });
}
function Ma(t) {
  return t.split(
    /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?!\$)[^\n$]+?\$|\*\*[\s\S]+?\*\*|\*[\s\S]+?\*|`[^`]+`)/g
  ).map((n, a) => n.startsWith("$$") && n.endsWith("$$") || n.startsWith("\\[") && n.endsWith("\\]") || n.startsWith("\\(") && n.endsWith("\\)") || n.startsWith("$") && n.endsWith("$") && !n.startsWith("$$") ? /* @__PURE__ */ React.createElement("span", { key: a }, Mo(n)) : n.startsWith("**") && n.endsWith("**") && n.length > 4 ? /* @__PURE__ */ React.createElement("strong", { key: a }, Mo(n.slice(2, -2))) : n.startsWith("*") && n.endsWith("*") && !n.startsWith("**") && n.length > 2 ? /* @__PURE__ */ React.createElement("em", { key: a }, Mo(n.slice(1, -1))) : n.startsWith("`") && n.endsWith("`") && n.length > 2 ? /* @__PURE__ */ React.createElement("code", { className: "inline-code", key: a }, n.slice(1, -1)) : /* @__PURE__ */ React.createElement("span", { key: a }, Mo(n)));
}
function Jb(t) {
  return t.split(/(```[\s\S]*?```)/g).map((n, a) => {
    if (n.startsWith("```")) {
      const l = n.replace(/^```\w*\n?/, "").replace(/```$/, "").trimEnd();
      return /* @__PURE__ */ React.createElement("div", { className: "code-block-wrap", key: a }, /* @__PURE__ */ React.createElement("div", { className: "code-block-header" }, /* @__PURE__ */ React.createElement("span", { className: "code-block-label" }, "Code"), /* @__PURE__ */ React.createElement(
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
          "aria-label": "Copy code"
        },
        "Copy"
      )), /* @__PURE__ */ React.createElement("pre", { className: "code-block" }, /* @__PURE__ */ React.createElement("code", null, l)));
    }
    const o = n.split(`
`);
    return /* @__PURE__ */ React.createElement("span", { key: a }, o.map((l, c) => {
      const d = l.trim();
      if (d.startsWith("- ") || d.startsWith("* "))
        return /* @__PURE__ */ React.createElement("span", { className: "markdown-list-item", key: c }, /* @__PURE__ */ React.createElement("span", { className: "markdown-bullet" }, "•"), Ma(d.slice(2)), c < o.length - 1 && /* @__PURE__ */ React.createElement("br", null));
      const m = d.match(/^(\d+)\.\s+(.*)$/);
      return m ? /* @__PURE__ */ React.createElement("span", { className: "markdown-list-item", key: c }, /* @__PURE__ */ React.createElement("span", { className: "markdown-number" }, m[1], "."), Ma(m[2]), c < o.length - 1 && /* @__PURE__ */ React.createElement("br", null)) : d.startsWith("### ") ? /* @__PURE__ */ React.createElement("span", { className: "markdown-heading markdown-heading-3", key: c }, /* @__PURE__ */ React.createElement("strong", null, Ma(d.slice(4))), c < o.length - 1 && /* @__PURE__ */ React.createElement("br", null)) : d.startsWith("## ") ? /* @__PURE__ */ React.createElement("span", { className: "markdown-heading markdown-heading-2", key: c }, /* @__PURE__ */ React.createElement("strong", null, Ma(d.slice(3))), c < o.length - 1 && /* @__PURE__ */ React.createElement("br", null)) : d.startsWith("# ") ? /* @__PURE__ */ React.createElement("span", { className: "markdown-heading markdown-heading-1", key: c }, /* @__PURE__ */ React.createElement("strong", null, Ma(d.slice(2))), c < o.length - 1 && /* @__PURE__ */ React.createElement("br", null)) : /* @__PURE__ */ React.createElement("span", { key: c }, Ma(l), c < o.length - 1 && /* @__PURE__ */ React.createElement("br", null));
    }));
  });
}
const eS = 300, Os = /* @__PURE__ */ new Map();
function tS(t) {
  const e = Os.get(t);
  if (e) return e;
  const n = Jb(t);
  if (Os.set(t, n), Os.size > eS) {
    const a = Os.keys().next().value;
    a !== void 0 && Os.delete(a);
  }
  return n;
}
function rS(t, e) {
  const a = e / 16e3, o = Math.max(1, Math.round(t.length / a)), l = new Int16Array(o);
  for (let v = 0; v < o; v += 1) {
    const y = Math.min(t.length - 1, Math.floor(v * a)), w = Math.max(-1, Math.min(1, t[y] || 0));
    l[v] = w < 0 ? w * 32768 : w * 32767;
  }
  const c = new Uint8Array(l.buffer);
  let d = "";
  const m = 32768;
  for (let v = 0; v < c.length; v += m)
    d += String.fromCharCode(...c.subarray(v, v + m));
  return btoa(d);
}
function nS(t) {
  const e = atob(t), n = new Uint8Array(e.length);
  for (let a = 0; a < e.length; a += 1)
    n[a] = e.charCodeAt(a);
  return n;
}
function R4(t, e) {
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
const iS = ({
  messages: t,
  profileName: e,
  college: n,
  modelName: a,
  conversations: o,
  activeConversationId: l,
  pending: c,
  voiceClientSecret: d,
  voiceRequestId: m,
  setStateValue: v,
  setTriggerValue: y
}) => {
  const [w, S] = V.useState(!1), [E, M] = V.useState("dark"), [z, A] = V.useState(""), [j, q] = V.useState(null), [_, H] = V.useState(!1), [Z, ee] = V.useState(""), [L, O] = V.useState(!1), [ae, le] = V.useState(!1), [ze, Te] = V.useState(null), [De, je] = V.useState(!1), [qe, Ge] = V.useState(""), [ke, te] = V.useState(null), [pe, oe] = V.useState(null), [I, W] = V.useState(null), [we, Re] = V.useState(!1), [Le, Fe] = V.useState(!1), [Ne, Me] = V.useState("idle"), [Ve, it] = V.useState(null), fr = V.useRef(null), fn = V.useRef(!1), tr = V.useRef(!1), Er = V.useRef(null), Fn = V.useRef(null), Vn = V.useRef(null), Wt = V.useRef(null), Zr = V.useRef(/* @__PURE__ */ new Set()), Vr = V.useRef(0), Gt = V.useRef(null), Cr = V.useRef(null), [bi, Jr] = V.useState(!1), [Si, mn] = V.useState(!1), [ki, Ei] = V.useState(() => Date.now()), Tr = V.useRef(null), jr = V.useRef(null), jn = V.useRef(null), qn = V.useRef(null), o0 = V.useRef(null), Ua = V.useRef(
    l
  );
  Ua.current = l;
  const vt = c || we, Ji = V.useRef(!1);
  c && (Ji.current = !0), V.useEffect(() => {
    if (!we) {
      Ji.current = !1;
      return;
    }
    if (c) return;
    const ve = t[t.length - 1]?.role === "assistant";
    !Ji.current && !ve || (Ji.current = !1, Re(!1));
  }, [we, c, t]);
  const Wa = (G) => {
    const Ye = Array.from(G.clipboardData.items).find((Dt) => Dt.kind === "file");
    if (!Ye) return;
    const $e = Ye.getAsFile();
    if (!$e) return;
    G.preventDefault();
    const at = 5 * 1024 * 1024;
    if ($e.size > at) {
      window.alert("Please choose a file smaller than 5 MB.");
      return;
    }
    const Pe = $e.name.toLowerCase(), Je = $e.type === "application/pdf" || Pe.endsWith(".pdf"), rr = $e.type === "text/plain" || Pe.endsWith(".txt"), qr = $e.type === "image/jpeg" || Pe.endsWith(".jpg") || Pe.endsWith(".jpeg"), ft = $e.type === "image/png" || Pe.endsWith(".png"), At = $e.type === "image/webp" || Pe.endsWith(".webp");
    if (!Je && !rr && !(qr || ft || At)) {
      window.alert("Please paste a PDF, TXT, JPG, PNG, or WEBP file.");
      return;
    }
    const zt = new FileReader();
    zt.onload = () => {
      const Dt = zt.result;
      if (typeof Dt != "string") return;
      const $r = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: $e.name || "Pasted file",
        data: Dt,
        type: $e.type || (Je ? "application/pdf" : rr ? "text/plain" : qr ? "image/jpeg" : ft ? "image/png" : "image/webp")
      };
      q({
        name: $r.name,
        data: $r.data,
        type: $r.type,
        size: $e.size
      }), v("uploaded_file", $r), y("file_uploaded", $r), H(!1), setTimeout(() => jr.current?.focus(), 0);
    }, zt.readAsDataURL($e);
  }, Ga = () => {
    try {
      fr.current?.close(1e3, "user stopped");
    } catch {
    }
    try {
      Vn.current?.disconnect();
    } catch {
    }
    Vn.current = null, fr.current = null, Er.current?.getTracks().forEach((G) => G.stop()), Er.current = null;
    try {
      Fn.current?.close();
    } catch {
    }
    Fn.current = null, R4(
      Wt.current,
      Zr.current
    );
    try {
      Wt.current?.close();
    } catch {
    }
    Wt.current = null, Vr.current = 0, Cr.current = null, tr.current = !1, Gt.current = null, Fe(!1), Me("idle"), it(null);
  }, Ya = () => {
    if (vt || Le) return;
    H(!1), it(null), Me("connecting");
    try {
      const ve = new AudioContext({ sampleRate: 24e3 });
      Wt.current = ve, ve.resume();
    } catch {
    }
    Fe(!0);
    const G = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    Gt.current = G, y("voice_session_requested", { id: G });
  };
  V.useEffect(() => {
    if (!Le || Gt.current !== m) return;
    if (!d) {
      const Ye = window.setTimeout(() => {
        Gt.current === m && (it("Gemini Live could not be started. Please try Voice Mode again."), Me("idle"));
      }, 8e3);
      return () => window.clearTimeout(Ye);
    }
    if (Cr.current === d) return;
    let G = !1;
    return (async () => {
      try {
        Cr.current = d;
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
        Er.current = Ye;
        const $e = Wt.current ?? new AudioContext({ sampleRate: 24e3 });
        Wt.current = $e, await $e.resume();
        const at = new WebSocket(
          `wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=${encodeURIComponent(d)}`
        );
        fr.current = at, at.onopen = () => {
          G || (fn.current = !1, tr.current = !1, at.send(JSON.stringify({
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
        }, at.onmessage = (ft) => {
          try {
            const At = JSON.parse(ft.data);
            if (At.setupComplete) {
              fn.current = !0, Me("thinking"), fr.current?.send(JSON.stringify({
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
            const nr = At.serverContent;
            if (nr?.interrupted) {
              R4(
                Wt.current,
                Zr.current
              ), Vr.current = 0, Me("listening");
              return;
            }
            if (nr?.modelTurn?.parts)
              for (const zt of nr.modelTurn.parts) {
                const Dt = zt?.inlineData?.data;
                if (!Dt) continue;
                const $r = nS(Dt), jt = Math.floor($r.byteLength / 2);
                if (jt <= 0) continue;
                const Sl = new DataView($r.buffer, $r.byteOffset, jt * 2), ra = Wt.current?.createBuffer(
                  1,
                  jt,
                  24e3
                );
                if (!ra) continue;
                const kl = ra.getChannelData(0);
                for (let na = 0; na < jt; na += 1)
                  kl[na] = Sl.getInt16(na * 2, !0) / 32768;
                const yn = Wt.current;
                if (!yn) continue;
                const Rr = yn.createBufferSource();
                Rr.buffer = ra, Rr.connect(yn.destination), Zr.current.add(Rr);
                const Ri = yn.currentTime, Ai = Math.max(Ri + 0.02, Vr.current);
                Rr.start(Ai), Vr.current = Ai + ra.duration, Me("speaking"), Rr.onended = () => {
                  Zr.current.delete(Rr);
                  try {
                    Rr.disconnect();
                  } catch {
                  }
                };
              }
            nr?.inputTranscription && Me("thinking"), nr?.turnComplete && (tr.current = !0, Me("listening")), At.setupComplete && Me("listening"), At.error && (it(
              At.error.message || "Gemini Live returned an error."
            ), Me("idle"));
          } catch {
          }
        }, at.onerror = (ft) => {
          G || (console.error("CampusMate Gemini Live WebSocket error:", ft), it("Gemini Live WebSocket error. Open Chrome DevTools → Console for the exact error."), Me("idle"));
        }, at.onclose = (ft) => {
          G || (console.warn("CampusMate Gemini Live WebSocket closed:", ft.code, ft.reason), ft.code !== 1e3 && (it(
            ft.reason || `Gemini Live connection closed (${ft.code}).`
          ), Me("idle")));
        };
        const Pe = new AudioContext();
        Fn.current = Pe, await Pe.resume();
        const Je = Pe.createMediaStreamSource(Ye), rr = Pe.createScriptProcessor(4096, 1, 1), qr = Pe.createGain();
        qr.gain.value = 0, rr.onaudioprocess = (ft) => {
          const At = fr.current;
          if (!fn.current || !tr.current || !At || At.readyState !== WebSocket.OPEN) return;
          const nr = ft.inputBuffer.getChannelData(0), zt = rS(nr, Pe.sampleRate);
          At.send(JSON.stringify({
            realtimeInput: {
              audio: {
                data: zt,
                mimeType: "audio/pcm;rate=16000"
              }
            }
          }));
        }, Je.connect(rr), rr.connect(qr), qr.connect(Pe.destination), Vn.current = rr;
      } catch (Ye) {
        if (G) return;
        console.error("CampusMate Gemini Live voice error:", Ye), it(
          Ye instanceof Error ? Ye.message : "Voice Mode could not start."
        ), Me("idle");
      }
    })(), () => {
      G = !0;
    };
  }, [d, Le, m, e, n]);
  const Mr = (G) => {
    const ve = G.trim();
    !ve && !j || vt || (A(""), Re(!0), y("submitted_prompt", {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      text: ve,
      file_name: j?.name ?? null,
      file_data: j?.data ?? null,
      file_type: j?.type ?? null,
      file_size: j?.size ?? null
    }), q(null), v("uploaded_file", null));
  }, Ze = Ub(Mr), pn = Ze.phase !== "idle", vn = V.useMemo(() => {
    const G = [];
    return t.forEach((ve, Ye) => {
      (t[Ye]?.kind === "quiz_internal" || U3(t, Ze.requests, Ye)) && G.push(Ye);
    }), G;
  }, [t, Ze.requests]), $n = vt || pn, {
    visibleConversations: l0,
    openConversation: u0,
    startNewConversation: c0,
    deleteConversation: Ka,
    clearAllConversations: Xa
  } = Qb({
    conversations: o,
    activeConversationId: l,
    search: Z,
    now: ki,
    locked: $n,
    quizActive: pn,
    // Streamlit types `setTriggerValue` against the entire state shape, which
    // is wider than the keys this hook writes, so a direct assignment fails
    // parameter-variance checking. Narrowed once here; the hook only ever
    // writes the names declared in `ConversationTriggerName`.
    setTriggerValue: y
  });
  V.useEffect(() => {
    Tr.current?.scrollIntoView({ behavior: "smooth" });
  }, [t.length]), V.useEffect(() => {
    if (!vt) return;
    const G = window.setInterval(
      () => Ei(Date.now()),
      3e4
    );
    return () => window.clearInterval(G);
  }, [vt]);
  const Qa = V.useRef(null);
  V.useEffect(() => {
    if (vt) return;
    const G = t[t.length - 1];
    !G || G.role !== "assistant" || !G.content.trim() || Qa.current !== G.content && (Qa.current = G.content, y("persist_signal", {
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
    ze && z && !z.startsWith(`${ze}: `) && A(`${ze}: ${z}`);
  }, [ze]);
  const Ci = (G) => {
    const ve = G.target.files?.[0];
    if (!ve) return;
    const Ye = 5 * 1024 * 1024;
    if (ve.size > Ye) {
      window.alert("Please choose a file smaller than 5 MB."), G.target.value = "";
      return;
    }
    const $e = ve.name.toLowerCase(), at = ve.type === "application/pdf" || $e.endsWith(".pdf"), Pe = ve.type === "text/plain" || $e.endsWith(".txt"), Je = ve.type === "image/jpeg" || $e.endsWith(".jpg") || $e.endsWith(".jpeg"), rr = ve.type === "image/png" || $e.endsWith(".png"), qr = ve.type === "image/webp" || $e.endsWith(".webp");
    if (!at && !Pe && !(Je || rr || qr)) {
      window.alert("Please choose a PDF, TXT, JPG, PNG, or WEBP file."), G.target.value = "";
      return;
    }
    const At = new FileReader();
    At.onload = () => {
      const nr = At.result;
      if (typeof nr != "string") return;
      const zt = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: ve.name,
        data: nr,
        type: ve.type || (at ? "application/pdf" : Pe ? "text/plain" : Je ? "image/jpeg" : rr ? "image/png" : "image/webp")
      };
      q({
        name: zt.name,
        data: zt.data,
        type: zt.type,
        size: ve.size
      }), v("uploaded_file", zt), y("file_uploaded", zt);
    }, At.readAsDataURL(ve), G.target.value = "", window.setTimeout(() => {
      jr.current?.focus();
    }, 0);
  }, Ti = (G) => {
    G.preventDefault(), Mr(z);
  }, wl = () => {
    A(""), ee(""), Te(null), q(null), Ze.clearRequests();
    const G = Ua.current;
    if (G) {
      Ka(G);
      return;
    }
    y(
      "clear_requested",
      `${Date.now()}-${Math.random().toString(36).slice(2)}`
    );
  }, Mi = () => {
    A(""), ee(""), Te(null), q(null), Ze.clearRequests(), Xa();
  }, ea = async (G, ve) => {
    try {
      await navigator.clipboard.writeText(G), oe(ve), window.setTimeout(() => oe(null), 1400);
    } catch {
      oe(null);
    }
  }, ta = () => {
    window.speechSynthesis.cancel(), window.speechSynthesis.resume(), W(null);
  }, Za = (G, ve) => {
    if (!("speechSynthesis" in window)) {
      window.alert("Read Aloud is not supported in this browser.");
      return;
    }
    if (I === ve) {
      ta();
      return;
    }
    window.speechSynthesis.cancel(), window.speechSynthesis.resume();
    const Ye = G.replace(/```[\s\S]*?```/g, " Code block omitted. ").replace(/`([^`]+)`/g, "$1").replace(/\$\$[\s\S]*?\$\$/g, " mathematical expression ").replace(/\\\[[\s\S]*?\\\]/g, " mathematical expression ").replace(/\\\([\s\S]*?\\\)/g, " mathematical expression ").replace(/\$[^$]+\$/g, " mathematical expression ").replace(/\*\*(.*?)\*\*/g, "$1").replace(/\*(.*?)\*/g, "$1").replace(/^#{1,6}\s+/gm, "").replace(/^\s*[-*]\s+/gm, "").replace(/^\s*\d+\.\s+/gm, "").replace(/[\p{Extended_Pictographic}\uFE0F\u200D\u20E3]/gu, " ").replace(/([A-Za-z])\1{2,}/g, "$1").replace(/([!?.,])\1+/g, "$1").replace(/\s+/g, " ").trim();
    if (!Ye) return;
    const $e = new SpeechSynthesisUtterance(Ye), at = window.speechSynthesis.getVoices(), Pe = at.find((Je) => /Aria.*Natural/i.test(Je.name)) || at.find((Je) => /Jenny.*Natural/i.test(Je.name)) || at.find((Je) => /Ava.*Natural/i.test(Je.name)) || at.find((Je) => /Microsoft.*Aria/i.test(Je.name)) || at.find((Je) => /Microsoft.*Jenny/i.test(Je.name)) || at.find((Je) => /Microsoft.*Ava/i.test(Je.name)) || at.find((Je) => /Google US English/i.test(Je.name)) || at.find((Je) => /^en[-_]US/i.test(Je.lang)) || at.find((Je) => /^en[-_]/i.test(Je.lang));
    Pe && ($e.voice = Pe), $e.rate = 0.9, $e.pitch = 1.08, $e.volume = 0.85, $e.onstart = () => {
      W(ve);
    }, $e.onend = () => {
      W(null);
    }, $e.onerror = () => {
      W(null);
    }, W(ve), window.speechSynthesis.speak($e);
  }, xl = (G) => {
    const ve = [...t.slice(0, G)].reverse().find((Ye) => Ye.role === "user");
    ve && Mr(ve.content);
  }, Ja = V.useMemo(
    () => Wb(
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
  const es = () => {
    je(!1), te(null), Ze.reset();
  }, gn = () => {
    Ze.topic && Ge(Ze.topic), Ze.goBack();
  }, d0 = () => {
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
    je(!1), Ge(""), te(null), Mr(Ye[ve]);
  }, h0 = () => {
    const G = Ze.topic || qe.trim();
    Ze.reset(), je(!1), te(null), Mr(M4(G));
  }, bl = (G) => {
    Te(G), A(`${G}: `);
  }, ts = () => {
    const G = E === "dark" ? "light" : "dark";
    M(G), v("theme", G);
  };
  return V.useEffect(() => () => {
    window.speechSynthesis.cancel();
  }, []), /* @__PURE__ */ React.createElement("div", { className: cr("campusmate-shell", E) }, /* @__PURE__ */ React.createElement("style", null, `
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
      `), /* @__PURE__ */ React.createElement(di, null, w && /* @__PURE__ */ React.createElement(
    yr.button,
    {
      type: "button",
      className: "sidebar-backdrop",
      "aria-label": "Close sidebar",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      onClick: () => S(!1)
    }
  )), /* @__PURE__ */ React.createElement(
    "aside",
    {
      className: cr(
        "sidebar",
        !w && "sidebar-collapsed"
      )
    },
    /* @__PURE__ */ React.createElement("div", { className: "sidebar-top" }, /* @__PURE__ */ React.createElement("div", { className: "brand-mark" }, /* @__PURE__ */ React.createElement(Aa, { size: 18 })), w && /* @__PURE__ */ React.createElement("div", { className: "brand-copy" }, /* @__PURE__ */ React.createElement("strong", null, "CampusMate"), /* @__PURE__ */ React.createElement("span", null, "AI study companion")), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "icon-button sidebar-toggle",
        onClick: () => S(!w),
        "aria-label": "Toggle sidebar"
      },
      w ? /* @__PURE__ */ React.createElement(K9, { size: 17 }) : /* @__PURE__ */ React.createElement(Np, { size: 17 })
    )),
    /* @__PURE__ */ React.createElement(
      "button",
      {
        className: cr(
          "new-chat",
          !w && "icon-only"
        ),
        onClick: c0,
        disabled: $n
      },
      /* @__PURE__ */ React.createElement(sw, { size: 17 }),
      w && /* @__PURE__ */ React.createElement("span", null, "New chat")
    ),
    w && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "search-box" }, /* @__PURE__ */ React.createElement(ow, { size: 15 }), /* @__PURE__ */ React.createElement(
      "input",
      {
        value: Z,
        onChange: (G) => ee(G.target.value),
        placeholder: "Search conversations",
        "aria-label": "Search conversations by title"
      }
    ), /* @__PURE__ */ React.createElement("span", null, "Ctrl+K")), /* @__PURE__ */ React.createElement("div", { className: "side-section" }, /* @__PURE__ */ React.createElement("div", { className: "section-label" }, "Quick modes"), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: cr(
          "side-link",
          "study-mode-link",
          De && "active"
        ),
        onClick: () => je(!0)
      },
      /* @__PURE__ */ React.createElement(Aa, { size: 16 }),
      /* @__PURE__ */ React.createElement("span", null, "Study Mode")
    ), [
      [wo, "AI / ML"],
      [zp, "Exam mode"],
      [Op, "Viva mode"],
      [Z9, "Projects"]
    ].map(([G, ve]) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: ve,
        className: cr(
          "side-link",
          ze === ve && "active"
        ),
        onClick: () => bl(ve)
      },
      /* @__PURE__ */ React.createElement(G, { size: 16 }),
      /* @__PURE__ */ React.createElement("span", null, ve)
    ))), /* @__PURE__ */ React.createElement("div", { className: "side-section history-section" }, /* @__PURE__ */ React.createElement("div", { className: "section-label" }, "Conversations"), /* @__PURE__ */ React.createElement(
      Xb,
      {
        conversations: l0,
        activeConversationId: l,
        search: Z,
        now: ki,
        locked: $n,
        onOpen: u0,
        onDelete: Ka
      }
    )), /* @__PURE__ */ React.createElement("div", { className: "sidebar-bottom" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "profile-card profile-button",
        onClick: () => le(!0)
      },
      /* @__PURE__ */ React.createElement("div", { className: "avatar" }, /* @__PURE__ */ React.createElement(Tc, { size: 18 })),
      /* @__PURE__ */ React.createElement("div", { className: "profile-copy" }, /* @__PURE__ */ React.createElement("strong", null, e), /* @__PURE__ */ React.createElement("span", null, n))
    ), bi ? /* @__PURE__ */ React.createElement("div", { className: "clear-confirm" }, /* @__PURE__ */ React.createElement("p", null, "Delete this conversation? This cannot be undone."), /* @__PURE__ */ React.createElement("div", { className: "clear-confirm-actions" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "clear-confirm-cancel",
        onClick: () => Jr(!1)
      },
      "Cancel"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "clear-confirm-accept",
        onClick: () => {
          Jr(!1), wl();
        }
      },
      "Delete"
    ))) : /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "side-link",
        onClick: () => Jr(!0),
        disabled: $n
      },
      /* @__PURE__ */ React.createElement(p1, { size: 16 }),
      /* @__PURE__ */ React.createElement("span", null, "Clear chat")
    ), Si ? /* @__PURE__ */ React.createElement("div", { className: "clear-confirm" }, /* @__PURE__ */ React.createElement("p", null, "Delete all conversations? Long-term memories are kept. This cannot be undone."), /* @__PURE__ */ React.createElement("div", { className: "clear-confirm-actions" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "clear-confirm-cancel",
        onClick: () => mn(!1)
      },
      "Cancel"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "clear-confirm-accept",
        onClick: () => {
          mn(!1), Mi();
        }
      },
      "Delete all"
    ))) : /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "side-link",
        onClick: () => mn(!0),
        disabled: $n || o.length === 0
      },
      /* @__PURE__ */ React.createElement(p1, { size: 16 }),
      /* @__PURE__ */ React.createElement("span", null, "Delete all chats")
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "side-link",
        onClick: () => O(!0)
      },
      /* @__PURE__ */ React.createElement(Ip, { size: 16 }),
      /* @__PURE__ */ React.createElement("span", null, "Settings")
    )))
  ), /* @__PURE__ */ React.createElement(di, null, De && Ze.phase === "idle" && /* @__PURE__ */ React.createElement(
    yr.div,
    {
      className: "settings-overlay",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      onClick: es
    },
    /* @__PURE__ */ React.createElement(
      yr.div,
      {
        className: "settings-panel study-mode-panel",
        initial: { opacity: 0, x: 30, scale: 0.98 },
        animate: { opacity: 1, x: 0, scale: 1 },
        exit: { opacity: 0, x: 30, scale: 0.98 },
        transition: { duration: 0.2 },
        onClick: (G) => G.stopPropagation()
      },
      /* @__PURE__ */ React.createElement("div", { className: "settings-header" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "settings-title-row" }, /* @__PURE__ */ React.createElement(Aa, { size: 20 }), /* @__PURE__ */ React.createElement("h2", null, "Study Mode")), /* @__PURE__ */ React.createElement("p", null, "Choose a topic and how you want to study it.")), /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "icon-button",
          onClick: es,
          "aria-label": "Close Study Mode"
        },
        /* @__PURE__ */ React.createElement(Na, { size: 18 })
      )),
      /* @__PURE__ */ React.createElement("div", { className: "study-mode-content" }, /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "study-mode-field" }, /* @__PURE__ */ React.createElement("label", { htmlFor: "study-topic" }, "What do you want to study?"), /* @__PURE__ */ React.createElement(
        "input",
        {
          id: "study-topic",
          className: "study-topic-input",
          value: qe,
          onChange: (G) => Ge(G.target.value),
          placeholder: "e.g. Decision Trees, OSI Model, Python...",
          autoFocus: !0
        }
      )), /* @__PURE__ */ React.createElement("div", { className: "study-mode-field" }, /* @__PURE__ */ React.createElement("label", null, "Choose your activity"), /* @__PURE__ */ React.createElement("div", { className: "study-activity-grid" }, [
        [zp, "Learn", "Understand the topic"],
        [aw, "Practice", "Practice questions"],
        [ol, "Quiz", "Test your knowledge"],
        [pd, "Revise", "Quick revision"]
      ].map(([G, ve, Ye]) => /* @__PURE__ */ React.createElement(
        "button",
        {
          key: ve,
          type: "button",
          className: cr(
            "study-activity-card",
            ke === ve && "active"
          ),
          onClick: () => te(ve)
        },
        /* @__PURE__ */ React.createElement("span", { className: "study-activity-icon" }, /* @__PURE__ */ React.createElement(G, { size: 20 })),
        /* @__PURE__ */ React.createElement("strong", null, ve),
        /* @__PURE__ */ React.createElement("span", null, Ye)
      )))), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "study-start-button",
          disabled: !qe.trim() || !ke || vt,
          onClick: d0
        },
        /* @__PURE__ */ React.createElement(Aa, { size: 17 }),
        "Start Study Session"
      )))
    )
  )), /* @__PURE__ */ React.createElement(di, null, De && Ze.phase !== "idle" && /* @__PURE__ */ React.createElement(
    qb,
    {
      quiz: Ze,
      onRetry: () => Ze.retry(t.length),
      onFallback: h0,
      onBack: gn,
      onExit: es
    }
  )), /* @__PURE__ */ React.createElement(di, null, L && /* @__PURE__ */ React.createElement(
    yr.div,
    {
      className: "settings-overlay",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      onClick: () => O(!1)
    },
    /* @__PURE__ */ React.createElement(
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
        onClick: (G) => G.stopPropagation()
      },
      /* @__PURE__ */ React.createElement("div", { className: "settings-header" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "settings-title-row" }, /* @__PURE__ */ React.createElement(Ip, { size: 20 }), /* @__PURE__ */ React.createElement("h2", null, "Settings")), /* @__PURE__ */ React.createElement("p", null, "Customize your CampusMate experience.")), /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "icon-button",
          onClick: () => O(!1),
          "aria-label": "Close settings"
        },
        /* @__PURE__ */ React.createElement(Na, { size: 18 })
      )),
      /* @__PURE__ */ React.createElement("div", { className: "settings-section" }, /* @__PURE__ */ React.createElement("div", { className: "settings-label" }, "Appearance"), /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "settings-option",
          onClick: ts
        },
        /* @__PURE__ */ React.createElement("div", { className: "settings-option-info" }, /* @__PURE__ */ React.createElement("strong", null, "Theme"), /* @__PURE__ */ React.createElement("span", null, E === "dark" ? "Dark mode" : "Light mode")),
        /* @__PURE__ */ React.createElement("div", { className: "settings-option-icon" }, E === "dark" ? /* @__PURE__ */ React.createElement(Lp, { size: 18 }) : /* @__PURE__ */ React.createElement(Bp, { size: 18 }))
      )),
      /* @__PURE__ */ React.createElement("div", { className: "settings-section" }, /* @__PURE__ */ React.createElement("div", { className: "settings-label" }, "AI MODEL"), /* @__PURE__ */ React.createElement("div", { className: "settings-option" }, /* @__PURE__ */ React.createElement("div", { className: "settings-option-info" }, /* @__PURE__ */ React.createElement("strong", null, "Current model"), /* @__PURE__ */ React.createElement("span", null, a)), /* @__PURE__ */ React.createElement("div", { className: "settings-option-icon" }, /* @__PURE__ */ React.createElement(Dp, { size: 18 })))),
      /* @__PURE__ */ React.createElement("div", { className: "settings-section" }, /* @__PURE__ */ React.createElement("div", { className: "settings-label" }, "PROFILE"), /* @__PURE__ */ React.createElement("div", { className: "settings-option" }, /* @__PURE__ */ React.createElement("div", { className: "settings-option-info" }, /* @__PURE__ */ React.createElement("strong", null, e), /* @__PURE__ */ React.createElement("span", null, n)), /* @__PURE__ */ React.createElement("div", { className: "settings-option-icon" }, /* @__PURE__ */ React.createElement(Tc, { size: 18 })))),
      /* @__PURE__ */ React.createElement("div", { className: "settings-section" }, /* @__PURE__ */ React.createElement("div", { className: "settings-label" }, "ABOUT"), /* @__PURE__ */ React.createElement("div", { className: "settings-about" }, /* @__PURE__ */ React.createElement("div", { className: "settings-about-icon" }, /* @__PURE__ */ React.createElement(Aa, { size: 20 })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("strong", null, "CampusMate AI"), /* @__PURE__ */ React.createElement("span", null, "Your personal college AI study companion."))))
    )
  )), /* @__PURE__ */ React.createElement(di, null, ae && /* @__PURE__ */ React.createElement(
    yr.div,
    {
      className: "settings-overlay",
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      onClick: () => le(!1)
    },
    /* @__PURE__ */ React.createElement(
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
        onClick: (G) => G.stopPropagation()
      },
      /* @__PURE__ */ React.createElement("div", { className: "settings-header" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "settings-title-row" }, /* @__PURE__ */ React.createElement(Tc, { size: 20 }), /* @__PURE__ */ React.createElement("h2", null, "Profile")), /* @__PURE__ */ React.createElement("p", null, "Your CampusMate student profile.")), /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "icon-button",
          onClick: () => le(!1),
          "aria-label": "Close profile"
        },
        /* @__PURE__ */ React.createElement(Na, { size: 18 })
      )),
      /* @__PURE__ */ React.createElement("div", { className: "profile-details" }, /* @__PURE__ */ React.createElement("div", { className: "profile-hero" }, /* @__PURE__ */ React.createElement("div", { className: "profile-large-avatar" }, "S"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", null, "Syed Sufiyaan"), /* @__PURE__ */ React.createElement("p", null, "Computer Science Student · AI/ML Enthusiast"))), /* @__PURE__ */ React.createElement("div", { className: "profile-grid" }, /* @__PURE__ */ React.createElement("div", { className: "profile-info-card" }, /* @__PURE__ */ React.createElement("span", { className: "profile-info-label" }, "College"), /* @__PURE__ */ React.createElement("strong", null, "M.S. Ramaiah")), /* @__PURE__ */ React.createElement("div", { className: "profile-info-card" }, /* @__PURE__ */ React.createElement("span", { className: "profile-info-label" }, "Course"), /* @__PURE__ */ React.createElement("strong", null, "Diploma in Computer Science")), /* @__PURE__ */ React.createElement("div", { className: "profile-info-card" }, /* @__PURE__ */ React.createElement("span", { className: "profile-info-label" }, "Year"), /* @__PURE__ */ React.createElement("strong", null, "3rd Year")), /* @__PURE__ */ React.createElement("div", { className: "profile-info-card" }, /* @__PURE__ */ React.createElement("span", { className: "profile-info-label" }, "Graduation"), /* @__PURE__ */ React.createElement("strong", null, "2027")), /* @__PURE__ */ React.createElement("div", { className: "profile-info-card" }, /* @__PURE__ */ React.createElement("span", { className: "profile-info-label" }, "CGPA"), /* @__PURE__ */ React.createElement("strong", null, "8.43")), /* @__PURE__ */ React.createElement("div", { className: "profile-info-card" }, /* @__PURE__ */ React.createElement("span", { className: "profile-info-label" }, "Career Goal"), /* @__PURE__ */ React.createElement("strong", null, "AI/ML Engineer"))), /* @__PURE__ */ React.createElement("div", { className: "profile-section" }, /* @__PURE__ */ React.createElement("span", { className: "profile-section-title" }, "Skills"), /* @__PURE__ */ React.createElement("div", { className: "profile-tags" }, /* @__PURE__ */ React.createElement("span", null, "Python"), /* @__PURE__ */ React.createElement("span", null, "HTML"), /* @__PURE__ */ React.createElement("span", null, "MySQL"), /* @__PURE__ */ React.createElement("span", null, "Jupyter Notebook"), /* @__PURE__ */ React.createElement("span", null, "Google Colab"))), /* @__PURE__ */ React.createElement("div", { className: "profile-section" }, /* @__PURE__ */ React.createElement("span", { className: "profile-section-title" }, "Projects"), /* @__PURE__ */ React.createElement("div", { className: "profile-project" }, /* @__PURE__ */ React.createElement("strong", null, "CampusMate AI"), /* @__PURE__ */ React.createElement("span", null, "College assistant & study buddy")), /* @__PURE__ */ React.createElement("div", { className: "profile-project" }, /* @__PURE__ */ React.createElement("strong", null, "Lyrics Sync"), /* @__PURE__ */ React.createElement("span", null, "Python-based synchronized lyrics project"))), /* @__PURE__ */ React.createElement("div", { className: "profile-links" }, /* @__PURE__ */ React.createElement(
        "a",
        {
          href: "https://github.com/syed-sufiyaan1207",
          target: "_blank",
          rel: "noreferrer",
          className: "profile-link"
        },
        "GitHub ↗"
      ), /* @__PURE__ */ React.createElement(
        "a",
        {
          href: "https://linkedin.com/in/syed-sufiyaan-609ab6436",
          target: "_blank",
          rel: "noreferrer",
          className: "profile-link"
        },
        "LinkedIn ↗"
      )))
    )
  )), /* @__PURE__ */ React.createElement(di, null, Le && /* @__PURE__ */ React.createElement(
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
      }
    },
    /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          width: "min(92vw, 430px)",
          textAlign: "center",
          color: "white",
          padding: "32px 24px"
        }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          style: {
            width: 150,
            height: 150,
            margin: "0 auto 28px",
            borderRadius: "50%",
            background: "radial-gradient(circle at 35% 30%, #c4b5fd, #7c3aed 45%, #312e81 75%, #111827)",
            boxShadow: Ne === "speaking" ? "0 0 70px rgba(139,92,246,.65)" : "0 0 40px rgba(139,92,246,.35)",
            transform: Ne === "listening" ? "scale(1.04)" : "scale(1)",
            transition: "transform .25s ease, box-shadow .25s ease"
          }
        }
      ),
      /* @__PURE__ */ React.createElement("div", { style: { fontSize: 25, fontWeight: 700, marginBottom: 8 } }, "CampusMate Voice"),
      /* @__PURE__ */ React.createElement("div", { style: { opacity: 0.72, fontSize: 15, minHeight: 22 } }, Ne === "connecting" && "Connecting…", Ne === "listening" && "Listening…", Ne === "thinking" && "Thinking…", Ne === "speaking" && "Speaking…", Ne === "idle" && (Ve ? "Voice session stopped" : "Ready")),
      Ve && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 16, color: "#fca5a5", fontSize: 13, lineHeight: 1.5 } }, Ve),
      /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          onClick: Ga,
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
          "aria-label": "Stop Voice Mode"
        },
        /* @__PURE__ */ React.createElement(Na, { size: 25 })
      )
    )
  )), /* @__PURE__ */ React.createElement("main", { className: "main-panel" }, /* @__PURE__ */ React.createElement("header", { className: "topbar" }, /* @__PURE__ */ React.createElement("div", { className: "topbar-left" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      className: "icon-button mobile-menu",
      onClick: () => S(!w),
      "aria-label": "Open menu"
    },
    /* @__PURE__ */ React.createElement(tw, { size: 18 })
  ), /* @__PURE__ */ React.createElement("div", { className: "status-dot" }), /* @__PURE__ */ React.createElement("span", null, "CampusMate AI"), /* @__PURE__ */ React.createElement("span", { className: "model-pill" }, a)), /* @__PURE__ */ React.createElement("div", { className: "topbar-actions" }, /* @__PURE__ */ React.createElement(
    "button",
    {
      className: "icon-button",
      onClick: ts,
      "aria-label": "Toggle theme"
    },
    E === "dark" ? /* @__PURE__ */ React.createElement(Bp, { size: 17 }) : /* @__PURE__ */ React.createElement(Lp, { size: 17 })
  ), /* @__PURE__ */ React.createElement(
    "button",
    {
      className: "profile-pill",
      onClick: () => le(!0)
    },
    /* @__PURE__ */ React.createElement("span", { className: "mini-avatar" }, "S"),
    e
  ))), /* @__PURE__ */ React.createElement(
    "section",
    {
      className: "chat-area",
      "aria-live": "polite"
    },
    Ja.length === 0 ? /* @__PURE__ */ React.createElement(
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
        }
      },
      /* @__PURE__ */ React.createElement("div", { className: "hero-orb" }, /* @__PURE__ */ React.createElement(Dp, { size: 30 })),
      /* @__PURE__ */ React.createElement("div", { className: "eyebrow" }, /* @__PURE__ */ React.createElement(wo, { size: 13 }), "COLLEGE × AI"),
      /* @__PURE__ */ React.createElement("h1", null, "What are we building", /* @__PURE__ */ React.createElement("br", null), /* @__PURE__ */ React.createElement("em", null, "today, Sufi?")),
      /* @__PURE__ */ React.createElement("p", null, "Your study buddy for code, exams, projects, AI/ML and everything CS."),
      /* @__PURE__ */ React.createElement("div", { className: "example-grid" }, Zb.map((G) => /* @__PURE__ */ React.createElement(
        "button",
        {
          key: G.label,
          className: "example-card",
          onClick: () => Mr(G.prompt),
          disabled: vt
        },
        /* @__PURE__ */ React.createElement("span", { className: "example-label" }, G.label),
        /* @__PURE__ */ React.createElement("span", null, G.prompt),
        /* @__PURE__ */ React.createElement(Np, { size: 15 })
      )))
    ) : /* @__PURE__ */ React.createElement("div", { className: "messages-wrap" }, /* @__PURE__ */ React.createElement(di, { initial: !1 }, Ja.map((G, ve) => /* @__PURE__ */ React.createElement(
      yr.div,
      {
        key: G.id ?? `legacy-${ve}-${G.role}`,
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
        }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: cr(
            "message-avatar",
            G.role === "assistant" ? "ai" : "user"
          )
        },
        G.role === "assistant" ? /* @__PURE__ */ React.createElement(wo, { size: 15 }) : "S"
      ),
      /* @__PURE__ */ React.createElement("div", { className: "message-content" }, /* @__PURE__ */ React.createElement("div", { className: "message-meta" }, G.role === "assistant" ? "CampusMate" : e), /* @__PURE__ */ React.createElement("div", { className: "message-text" }, tS(G.content)), G.role === "assistant" && /* @__PURE__ */ React.createElement("div", { className: "message-actions" }, /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => ea(
            G.content,
            ve
          )
        },
        /* @__PURE__ */ React.createElement(J9, { size: 13 }),
        pe === ve ? "Copied" : "Copy"
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => Za(G.content, ve),
          "aria-label": I === ve ? "Stop reading aloud" : "Read response aloud",
          title: I === ve ? "Stop reading aloud" : "Read aloud"
        },
        I === ve ? /* @__PURE__ */ React.createElement(hw, { size: 13 }) : /* @__PURE__ */ React.createElement(dw, { size: 13 }),
        I === ve ? "Stop" : "Read aloud"
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          onClick: () => xl(ve),
          disabled: vt
        },
        /* @__PURE__ */ React.createElement(Op, { size: 13 }),
        "Regenerate"
      )))
    ))), we && /* @__PURE__ */ React.createElement(
      yr.div,
      {
        className: "message-row assistant processing-row",
        initial: {
          opacity: 0
        },
        animate: {
          opacity: 1
        }
      },
      /* @__PURE__ */ React.createElement("div", { className: "message-avatar ai" }, /* @__PURE__ */ React.createElement(wo, { size: 15 })),
      /* @__PURE__ */ React.createElement("div", { className: "message-content" }, /* @__PURE__ */ React.createElement("div", { className: "message-meta" }, "CampusMate"), /* @__PURE__ */ React.createElement("div", { className: "message-text" }, /* @__PURE__ */ React.createElement("span", { className: "typing-indicator" }, "Thinking", /* @__PURE__ */ React.createElement("span", null, "."), /* @__PURE__ */ React.createElement("span", null, "."), /* @__PURE__ */ React.createElement("span", null, "."))))
    ), /* @__PURE__ */ React.createElement("div", { ref: Tr }))
  ), /* @__PURE__ */ React.createElement("div", { className: "composer-zone" }, /* @__PURE__ */ React.createElement(
    "form",
    {
      className: "composer",
      onSubmit: Ti
    },
    /* @__PURE__ */ React.createElement(
      "input",
      {
        id: "campusmate-file-input",
        ref: jn,
        className: "campusmate-file-input",
        type: "file",
        accept: ".pdf,.txt,.jpg,.jpeg,.png,.webp,application/pdf,text/plain,image/jpeg,image/png,image/webp",
        onChange: Ci,
        "aria-label": "Choose a file"
      }
    ),
    /* @__PURE__ */ React.createElement(
      "input",
      {
        ref: qn,
        id: "campusmate-image-input",
        className: "campusmate-file-input",
        type: "file",
        accept: "image/*",
        onChange: Ci,
        "aria-label": "Choose an image"
      }
    ),
    /* @__PURE__ */ React.createElement(
      "input",
      {
        ref: o0,
        id: "campusmate-camera-input",
        className: "campusmate-file-input",
        type: "file",
        accept: "image/*",
        capture: "environment",
        onChange: Ci,
        "aria-label": "Take a photo"
      }
    ),
    j && /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "8px 14px 0",
          fontSize: "13px",
          opacity: 0.9
        }
      },
      /* @__PURE__ */ React.createElement(Mc, { size: 15 }),
      /* @__PURE__ */ React.createElement("span", null, j.name),
      /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          onClick: () => {
            q(null), v("uploaded_file", null);
          },
          style: {
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontSize: "16px",
            opacity: 0.7
          },
          "aria-label": "Remove attached file"
        },
        "×"
      )
    ),
    /* @__PURE__ */ React.createElement("div", { className: "composer-top" }, /* @__PURE__ */ React.createElement("div", { style: { position: "relative" } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "attach-button",
        "aria-label": "Attach a file or image",
        title: "Attach a file or image",
        "aria-expanded": _,
        onClick: () => {
          vt || H((G) => !G);
        },
        disabled: vt
      },
      /* @__PURE__ */ React.createElement(Mc, { size: 18 })
    ), _ && /* @__PURE__ */ React.createElement(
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
        }
      },
      /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          role: "menuitem",
          onClick: () => {
            H(!1), o0.current?.click();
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
          }
        },
        /* @__PURE__ */ React.createElement(Y9, { size: 16, "aria-hidden": "true" }),
        /* @__PURE__ */ React.createElement("span", null, "Camera")
      ),
      /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          role: "menuitem",
          onClick: () => {
            H(!1), qn.current?.click();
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
          }
        },
        /* @__PURE__ */ React.createElement(ew, { size: 16, "aria-hidden": "true" }),
        /* @__PURE__ */ React.createElement("span", null, "Photos")
      ),
      /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          role: "menuitem",
          onClick: () => {
            H(!1), jn.current?.click();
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
          }
        },
        /* @__PURE__ */ React.createElement(Mc, { size: 16 }),
        /* @__PURE__ */ React.createElement("span", null, "Files")
      )
    )), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "attach-button",
        onClick: Ya,
        disabled: vt,
        "aria-label": "Start CampusMate Voice Mode",
        title: "CampusMate Voice Mode"
      },
      /* @__PURE__ */ React.createElement(nw, { size: 18 })
    ), /* @__PURE__ */ React.createElement(
      "textarea",
      {
        ref: jr,
        value: z,
        onPaste: Wa,
        onChange: (G) => A(G.target.value),
        onKeyDown: (G) => {
          G.key === "Enter" && !G.shiftKey && (G.preventDefault(), G.stopPropagation(), vt || Mr(z));
        },
        placeholder: vt ? "CampusMate is thinking..." : "Ask CampusMate anything...",
        rows: 1,
        disabled: vt,
        "aria-label": "Message CampusMate"
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "send-button",
        type: "button",
        onClick: () => Mr(z),
        disabled: !z.trim() && !j || vt,
        "aria-label": "Send"
      },
      /* @__PURE__ */ React.createElement(lw, { size: 17 })
    )),
    /* @__PURE__ */ React.createElement("div", { className: "composer-bottom" }, /* @__PURE__ */ React.createElement("div", { className: "composer-hint" }, /* @__PURE__ */ React.createElement(iw, { size: 13 }), "Shift + Enter for a new line"), /* @__PURE__ */ React.createElement("div", { className: "composer-hint" }, Ja.length, " messages · Gemini powered"))
  ), /* @__PURE__ */ React.createElement("p", { className: "disclaimer" }, "CampusMate can make mistakes. Verify important academic or technical information."))));
}, aS = iS````, Ro = /* @__PURE__ */ new WeakMap(), oS = (t) => {
  const {
    data: e,
    parentElement: n,
    setStateValue: a,
    setTriggerValue: o
  } = t, l = n.querySelector(".react-root");
  if (!l)
    throw new Error("CampusMate: .react-root element not found");
  let c = Ro.get(n);
  return c || (c = N7.createRoot(l), Ro.set(n, c)), c.render(
    /* @__PURE__ */ React.createElement(V.StrictMode, null, /* @__PURE__ */ React.createElement(
      aS,
      {
        ...e,
        setStateValue: a,
        setTriggerValue: o
      }
    ))
  ), () => {
    const d = Ro.get(n);
    d && (d.unmount(), Ro.delete(n));
  };
};
export {
  oS as default
};
