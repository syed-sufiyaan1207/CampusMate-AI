//#region \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n)), l = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.for("react.view_transition"), m = Symbol.iterator;
	function h(e) {
		return typeof e != "object" || !e ? null : (e = m && e[m] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var g = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, _ = Object.assign, v = {};
	function y(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, y.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function b() {}
	b.prototype = y.prototype;
	function x(e, t, n) {
		this.props = e, this.context = t, this.refs = v, this.updater = n || g;
	}
	var S = x.prototype = new b();
	S.constructor = x, _(S, y.prototype), S.isPureReactComponent = !0;
	var C = Array.isArray;
	function ee() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function E(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function te(e, t) {
		return E(e.type, t, e.props);
	}
	function ne(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function re(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var ie = /\/+/g;
	function ae(e, t) {
		return typeof e == "object" && e && e.key != null ? re("" + e.key) : t.toString(36);
	}
	function oe(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(ee, ee) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function se(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, se(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + ae(e, 0) : a, C(o) ? (i = "", c != null && (i = c.replace(ie, "$&/") + "/"), se(o, r, i, "", function(e) {
			return e;
		})) : o != null && (ne(o) && (o = te(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(ie, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (C(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + ae(a, u), c += se(a, r, i, s, o);
		else if (u = h(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + ae(a, u++), c += se(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return se(oe(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function ce(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return se(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function le(e) {
		if (e._status === -1) {
			var t = e._result, n = t();
			n.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t, n.status === void 0 && (n.status = "fulfilled", n.value = t));
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t, n.status === void 0 && (n.status = "rejected", n.reason = t));
			}), e._status === -1 && (e._status = 0, e._result = n);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var ue = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	};
	function de(e) {
		var t = w.T, n = {};
		n.types = t === null ? null : t.types, w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(ee, ue);
		} catch (e) {
			ue(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}
	function fe(e) {
		var t = w.T;
		if (t !== null) {
			var n = t.types;
			n === null ? t.types = [e] : n.indexOf(e) === -1 && n.push(e);
		} else de(fe.bind(null, e));
	}
	var pe = {
		map: ce,
		forEach: function(e, t, n) {
			ce(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return ce(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return ce(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!ne(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = pe, e.Component = y, e.Fragment = r, e.Profiler = a, e.PureComponent = x, e.StrictMode = i, e.Suspense = l, e.ViewTransition = p, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.addTransitionType = fe, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = _({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return E(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return E(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = ne, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: le
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = de, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.3.0";
})), u = /* @__PURE__ */ o(((e, t) => {
	t.exports = l();
})), d = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, te());
			else {
				var t = n(l);
				t !== null && ie(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, ee = 5, w = -1;
	function T() {
		return g ? !0 : !(e.unstable_now() - w < ee);
	}
	function E() {
		if (g = !1, S) {
			var t = e.unstable_now();
			w = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && T());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && ie(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? te() : S = !1;
			}
		}
	}
	var te;
	if (typeof y == "function") te = function() {
		y(E);
	};
	else if (typeof MessageChannel < "u") {
		var ne = new MessageChannel(), re = ne.port2;
		ne.port1.onmessage = E, te = function() {
			re.postMessage(null);
		};
	} else te = function() {
		_(E, 0);
	};
	function ie(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : ee = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, ie(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, te()))), r;
	}, e.unstable_shouldYield = T, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), f = /* @__PURE__ */ o(((e, t) => {
	t.exports = d();
})), p = /* @__PURE__ */ o(((e) => {
	var t = u();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal"), o = Symbol.for("react.recoverable"), s = Symbol.for("react.optimistic_key");
	function c(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : r === s ? s : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var l = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function d(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.browser = function(e) {
		return {
			$$typeof: o,
			_reason: e
		};
	}, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return c(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = l.T, n = i.p;
		try {
			if (l.T = null, i.p = 2, e) return e();
		} finally {
			l.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = d(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = d(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0,
						fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = d(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = d(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0,
					nonce: typeof t.nonce == "string" ? t.nonce : void 0,
					fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return l.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return l.H.useHostTransitionStatus();
	}, e.version = "19.3.0";
})), m = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = p();
})), h = /* @__PURE__ */ o(((e) => {
	var t = f(), n = u(), r = m();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		for (var t = e, n = t; n && !n.alternate;) t = n, t.flags & 4098 && (e = t.return), n = t.return;
		for (; t.return;) t = t.return;
		return t.tag === 3 ? e : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function d(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function p(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = p(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	function h(e, t, n, r, i, a) {
		for (; e !== null;) {
			if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, r, i, a) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(e.child, t, n, r, i, a)) return !0;
			e = e.sibling;
		}
		return !1;
	}
	function g(e) {
		for (e = e.return; e !== null;) {
			if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
			e = e.return;
		}
		return null;
	}
	function _(e) {
		var t = !1;
		for (e = e.return; e !== null && (e.tag === 4 && (t = !0), e.tag !== 3 && e.tag !== 5 && e.tag !== 27);) e = e.return;
		return t;
	}
	function v(e) {
		var t = [null, null], n = g(e);
		return n === null || y(t, e, n.child, { foundSelf: !1 }), t;
	}
	function y(e, t, n, r) {
		for (; n !== null;) {
			if (n === t) r.foundSelf = !0;
			else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
				if (r.foundSelf) return e[1] = n, !0;
				e[0] = n;
			} else if ((n.tag !== 22 || n.memoizedState === null) && y(e, t, n.child, r)) return !0;
			n = n.sibling;
		}
		return !1;
	}
	function b(e) {
		switch (e.tag) {
			case 5:
			case 27:
			case 6: return e.stateNode;
			case 3: return e.stateNode.containerInfo;
			default: throw Error(i(559));
		}
	}
	var x = null, S = null;
	function C(e, t, n) {
		return e === n || e === t && (x = e, !0);
	}
	function ee(e, t, n) {
		return e === n ? (S = e, !1) : e === t && (S !== null && (x = e), !0);
	}
	function w(e) {
		if (e === null) return null;
		do
			e = e === null ? null : e.return;
		while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
		return e || null;
	}
	function T(e, t, n) {
		for (var r = 0, i = e; i; i = n(i)) r++;
		i = 0;
		for (var a = t; a; a = n(a)) i++;
		for (; 0 < r - i;) e = n(e), r--;
		for (; 0 < i - r;) t = n(t), i--;
		for (; r--;) {
			if (e === t || t !== null && e === t.alternate) return e;
			e = n(e), t = n(t);
		}
		return null;
	}
	var E = Object.assign, te = Symbol.for("react.element"), ne = Symbol.for("react.transitional.element"), re = Symbol.for("react.portal"), ie = Symbol.for("react.fragment"), ae = Symbol.for("react.strict_mode"), oe = Symbol.for("react.profiler"), se = Symbol.for("react.consumer"), ce = Symbol.for("react.context"), le = Symbol.for("react.forward_ref"), ue = Symbol.for("react.suspense"), de = Symbol.for("react.suspense_list"), fe = Symbol.for("react.memo"), pe = Symbol.for("react.lazy"), me = Symbol.for("react.activity"), he = Symbol.for("react.legacy_hidden"), ge = Symbol.for("react.memo_cache_sentinel"), _e = Symbol.for("react.view_transition"), ve = Symbol.for("react.recoverable"), ye = Symbol.iterator;
	function be(e) {
		return typeof e != "object" || !e ? null : (e = ye && e[ye] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var xe = Symbol.for("react.client.reference");
	function Se(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === xe ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case ie: return "Fragment";
			case oe: return "Profiler";
			case ae: return "StrictMode";
			case ue: return "Suspense";
			case de: return "SuspenseList";
			case me: return "Activity";
			case _e: return "ViewTransition";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case re: return "Portal";
			case ce: return e.displayName || "Context";
			case se: return (e._context.displayName || "Context") + ".Consumer";
			case le:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case fe: return t = e.displayName || null, t === null ? Se(e.type) || "Memo" : t;
			case pe:
				t = e._payload, e = e._init;
				try {
					return Se(e(t));
				} catch {}
		}
		return null;
	}
	var Ce = Array.isArray, D = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, O = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, we = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, Te = [], Ee = -1;
	function De(e) {
		return { current: e };
	}
	function Oe(e) {
		0 > Ee || (e.current = Te[Ee], Te[Ee] = null, Ee--);
	}
	function ke(e, t) {
		Ee++, Te[Ee] = e.current, e.current = t;
	}
	var Ae = De(null), je = De(null), Me = De(null), Ne = De(null);
	function Pe(e, t) {
		switch (ke(Me, t), ke(je, e), ke(Ae, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Tp(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Tp(t), e = Ep(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		Oe(Ae), ke(Ae, e);
	}
	function Fe() {
		Oe(Ae), Oe(je), Oe(Me);
	}
	function Ie(e) {
		var t = e.memoizedState;
		t !== null && (uh._currentValue = t.memoizedState, ke(Ne, e)), t = Ae.current;
		var n = Ep(t, e.type);
		t !== n && (ke(je, e), ke(Ae, n));
	}
	function Le(e) {
		je.current === e && (Oe(Ae), Oe(je)), Ne.current === e && (Oe(Ne), uh._currentValue = we);
	}
	var Re, ze;
	function Be(e) {
		if (Re === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			Re = t && t[1] || "", ze = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + Re + e + ze;
	}
	var Ve = !1;
	function He(e, t) {
		if (!e || Ve) return "";
		Ve = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							n = !1;
							try {
								var i = Object.getOwnPropertyDescriptor(e.prototype, "props");
								Object.defineProperty(e.prototype, "props", {
									configurable: !0,
									set: function() {
										throw Error();
									}
								}), n = !0, new e();
							} finally {
								n && (i === void 0 ? delete e.prototype.props : Object.defineProperty(e.prototype, "props", i));
							}
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			Ve = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? Be(n) : "";
	}
	function Ue(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return Be(e.type);
			case 16: return Be("Lazy");
			case 13: return e.child !== t && t !== null ? Be("Suspense Fallback") : Be("Suspense");
			case 19: return Be("SuspenseList");
			case 0:
			case 15: return He(e.type, !1);
			case 11: return He(e.type.render, !1);
			case 1: return He(e.type, !0);
			case 31: return Be("Activity");
			case 30: return Be("ViewTransition");
			default: return "";
		}
	}
	function We(e) {
		try {
			var t = "", n = null;
			do
				t += Ue(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Ge = Object.prototype.hasOwnProperty, Ke = t.unstable_scheduleCallback, qe = t.unstable_cancelCallback, Je = t.unstable_shouldYield, Ye = t.unstable_requestPaint, Xe = t.unstable_now, Ze = t.unstable_getCurrentPriorityLevel, Qe = t.unstable_ImmediatePriority, $e = t.unstable_UserBlockingPriority, et = t.unstable_NormalPriority, tt = t.unstable_LowPriority, nt = t.unstable_IdlePriority, rt = t.log, it = t.unstable_setDisableYieldValue, at = null, ot = null;
	function st(e) {
		if (typeof rt == "function" && it(e), ot && typeof ot.setStrictMode == "function") try {
			ot.setStrictMode(at, e);
		} catch {}
	}
	var ct = Math.clz32 ? Math.clz32 : dt, lt = Math.log, ut = Math.LN2;
	function dt(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (lt(e) / ut | 0) | 0;
	}
	var k = 256, ft = 262144, pt = 4194304;
	function mt(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & -e;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function ht(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = mt(n))) : i = mt(o) : i = mt(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = mt(n))) : i = mt(o)) : i = mt(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function gt(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function _t(e, t) {
		t & 8 && (t |= t & 32);
		var n = e.entangledLanes;
		if (n !== 0) for (e = e.entanglements, n &= t; 0 < n;) {
			var r = 31 - ct(n), i = 1 << r;
			t |= e[r], n &= ~i;
		}
		return t;
	}
	function vt(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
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
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function yt() {
		var e = pt;
		return pt <<= 1, !(pt & 62914560) && (pt = 4194304), e;
	}
	function bt(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function xt(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function St(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - ct(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && Ct(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function Ct(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - ct(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function wt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - ct(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Tt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : Et(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function Et(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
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
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function Dt(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function Ot() {
		var e = O.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : Th(e.type)) : e;
	}
	function kt(e, t) {
		var n = O.p;
		try {
			return O.p = e, t();
		} finally {
			O.p = n;
		}
	}
	var At = Math.random().toString(36).slice(2), jt = "__reactFiber$" + At, Mt = "__reactProps$" + At, Nt = "__reactContainer$" + At, Pt = "__reactEvents$" + At, Ft = "__reactListeners$" + At, It = "__reactHandles$" + At, Lt = "__reactResources$" + At, Rt = "__reactMarker$" + At, zt = "__reactLoad$" + At;
	function Bt(e) {
		delete e[jt], delete e[Mt], delete e[Ft], delete e[It];
	}
	function Vt(e) {
		var t;
		if (t = e[jt]) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[Nt] || n[jt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = _m(e); e !== null;) {
					if (n = e[jt]) return n;
					e = _m(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function Ht(e) {
		if (e = e[jt] || e[Nt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function Ut(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function Wt(e) {
		var t = e[Lt];
		return t ||= e[Lt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function Gt(e) {
		e[Rt] = !0;
	}
	function Kt(e) {
		e[zt] = void 0;
	}
	var qt = /* @__PURE__ */ new Set(), Jt = {};
	function Yt(e, t) {
		Xt(e, t), Xt(e + "Capture", t);
	}
	function Xt(e, t) {
		for (Jt[e] = t, e = 0; e < t.length; e++) qt.add(t[e]);
	}
	var Zt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Qt = {}, $t = {};
	function en(e) {
		return Ge.call($t, e) ? !0 : Ge.call(Qt, e) ? !1 : Zt.test(e) ? $t[e] = !0 : (Qt[e] = !0, !1);
	}
	var tn = !1;
	function nn() {
		var e = tn;
		return tn = !1, e;
	}
	function rn(e, t, n) {
		if (en(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, n);
			}
		}
	}
	function an(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, n);
		}
	}
	function on(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, r);
		}
	}
	function sn(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function cn(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function ln(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function un(e) {
		if (!e._valueTracker) {
			var t = cn(e) ? "checked" : "value";
			e._valueTracker = ln(e, t, "" + e[t]);
		}
	}
	function dn(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = cn(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	var fn = /[\n"\\]/g;
	function pn(e) {
		return e.replace(fn, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function mn(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + sn(t)) : e.value !== "" + sn(t) && (e.value = "" + sn(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : gn(e, sn(n)) : o === "number" && e.value == t ? gn(e, sn(e.value)) : gn(e, sn(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + sn(s) : e.removeAttribute("name");
	}
	function hn(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				un(e);
				return;
			}
			n = n == null ? "" : "" + sn(n), t = t == null ? n : "" + sn(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), un(e);
	}
	function gn(e, t) {
		e.defaultValue !== "" + t && (e.defaultValue = "" + t);
	}
	function _n(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + sn(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function vn(e, t, n) {
		if (t != null && (t = "" + sn(t), t !== e.value && (e.value = t), n == null)) {
			e.defaultValue !== t && (e.defaultValue = t);
			return;
		}
		e.defaultValue = n == null ? "" : "" + sn(n);
	}
	function yn(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (Ce(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = sn(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), un(e);
	}
	function bn(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var xn = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Sn(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || xn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function Cn(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "", tn = !0);
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && (Sn(e, a, r), tn = !0);
		} else for (var o in t) t.hasOwnProperty(o) && Sn(e, o, t[o]);
	}
	function wn(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var Tn = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["maskType", "mask-type"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), En = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function Dn(e) {
		return En.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function On() {}
	var kn = null;
	function An(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var jn = null, Mn = null;
	function Nn(e) {
		var t = Ht(e);
		if (t && (e = t.stateNode)) {
			var n = e[Mt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (mn(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + pn("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[Mt] || null;
								if (!a) throw Error(i(90));
								mn(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && dn(r);
					}
					break a;
				case "textarea":
					vn(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && _n(e, !!n.multiple, t, !1);
			}
		}
	}
	var Pn = !1;
	function Fn(e, t, n) {
		if (Pn) return e(t, n);
		Pn = !0;
		try {
			return e(t);
		} finally {
			if (Pn = !1, (jn !== null || Mn !== null) && (tf(), jn && (t = jn, e = Mn, Mn = jn = null, Nn(t), e))) for (t = 0; t < e.length; t++) Nn(e[t]);
		}
	}
	function In(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[Mt] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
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
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var Ln = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Rn = !1;
	if (Ln) try {
		var zn = {};
		Object.defineProperty(zn, "passive", { get: function() {
			Rn = !0;
		} }), window.addEventListener("test", zn, zn), window.removeEventListener("test", zn, zn);
	} catch {
		Rn = !1;
	}
	var Bn = null, Vn = null, Hn = null;
	function Un() {
		if (Hn) return Hn;
		var e, t = Vn, n = t.length, r, i = "value" in Bn ? Bn.value : Bn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return Hn = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function Wn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function Gn() {
		return !0;
	}
	function Kn() {
		return !1;
	}
	function qn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? Gn : Kn, this.isPropagationStopped = Kn, this;
		}
		return E(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Gn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Gn);
			},
			persist: function() {},
			isPersistent: Gn
		}), t;
	}
	var Jn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, Yn = qn(Jn), Xn = E({}, Jn, {
		view: 0,
		detail: 0
	}), Zn = qn(Xn), Qn, $n, er, tr = E({}, Xn, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: fr,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== er && (er && e.type === "mousemove" ? (Qn = e.screenX - er.screenX, $n = e.screenY - er.screenY) : $n = Qn = 0, er = e), Qn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : $n;
		}
	}), nr = qn(tr), rr = qn(E({}, tr, { dataTransfer: 0 })), ir = qn(E({}, Xn, { relatedTarget: 0 })), ar = qn(E({}, Jn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), or = qn(E({}, Jn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), sr = qn(E({}, Jn, { data: 0 })), cr = {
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
	}, lr = {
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
	}, ur = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function dr(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = ur[e]) ? !!t[e] : !1;
	}
	function fr() {
		return dr;
	}
	var pr = qn(E({}, Xn, {
		key: function(e) {
			if (e.key) {
				var t = cr[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = Wn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? lr[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: fr,
		charCode: function(e) {
			return e.type === "keypress" ? Wn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? Wn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), mr = qn(E({}, tr, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), hr = qn(E({}, Jn, { submitter: 0 })), gr = qn(E({}, Xn, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: fr
	})), _r = qn(E({}, Jn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), vr = qn(E({}, tr, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), yr = qn(E({}, Jn, {
		newState: 0,
		oldState: 0,
		source: 0
	})), br = [
		9,
		13,
		27,
		32
	], xr = Ln && "CompositionEvent" in window, Sr = null;
	Ln && "documentMode" in document && (Sr = document.documentMode);
	var Cr = Ln && "TextEvent" in window && !Sr, wr = Ln && (!xr || Sr && 8 < Sr && 11 >= Sr), Tr = " ", Er = !1;
	function Dr(e, t) {
		switch (e) {
			case "keyup": return br.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function Or(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var kr = !1;
	function Ar(e, t) {
		switch (e) {
			case "compositionend": return Or(t);
			case "keypress": return t.which === 32 ? (Er = !0, Tr) : null;
			case "textInput": return e = t.data, e === Tr && Er ? null : e;
			default: return null;
		}
	}
	function jr(e, t) {
		if (kr) return e === "compositionend" || !xr && Dr(e, t) ? (e = Un(), Hn = Vn = Bn = null, kr = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return wr && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Mr = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function Nr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Mr[e.type] : t === "textarea";
	}
	function Pr(e, t, n, r) {
		jn ? Mn ? Mn.push(r) : Mn = [r] : jn = r, t = up(t, "onChange"), 0 < t.length && (n = new Yn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var Fr = null, Ir = null;
	function Lr(e) {
		np(e, 0);
	}
	function Rr(e) {
		if (dn(Ut(e))) return e;
	}
	function zr(e, t) {
		if (e === "change") return t;
	}
	var Br = !1;
	if (Ln) {
		var Vr;
		if (Ln) {
			var Hr = "oninput" in document;
			if (!Hr) {
				var Ur = document.createElement("div");
				Ur.setAttribute("oninput", "return;"), Hr = typeof Ur.oninput == "function";
			}
			Vr = Hr;
		} else Vr = !1;
		Br = Vr && (!document.documentMode || 9 < document.documentMode);
	}
	function Wr() {
		Fr && (Fr.detachEvent("onpropertychange", Gr), Ir = Fr = null);
	}
	function Gr(e) {
		if (e.propertyName === "value" && Rr(Ir)) {
			var t = [];
			Pr(t, Ir, e, An(e)), Fn(Lr, t);
		}
	}
	function Kr(e, t, n) {
		e === "focusin" ? (Wr(), Fr = t, Ir = n, Fr.attachEvent("onpropertychange", Gr)) : e === "focusout" && Wr();
	}
	function qr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return Rr(Ir);
	}
	function Jr(e, t) {
		if (e === "click") return Rr(t);
	}
	function Yr(e, t) {
		if (e === "input" || e === "change") return Rr(t);
	}
	function Xr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var Zr = typeof Object.is == "function" ? Object.is : Xr;
	function Qr(e, t) {
		if (Zr(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Ge.call(t, i) || !Zr(e[i], t[i])) return !1;
		}
		return !0;
	}
	function $r(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	function ei(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function ti(e, t) {
		var n = ei(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = ei(n);
		}
	}
	function ni(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? ni(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function ri(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = $r(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = $r(e.document);
		}
		return t;
	}
	function ii(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var ai = Ln && "documentMode" in document && 11 >= document.documentMode, oi = null, si = null, ci = null, li = !1;
	function ui(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		li || oi == null || oi !== $r(r) || (r = oi, "selectionStart" in r && ii(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), ci && Qr(ci, r) || (ci = r, r = up(si, "onSelect"), 0 < r.length && (t = new Yn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = oi)));
	}
	function di(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var fi = {
		animationend: di("Animation", "AnimationEnd"),
		animationiteration: di("Animation", "AnimationIteration"),
		animationstart: di("Animation", "AnimationStart"),
		transitionrun: di("Transition", "TransitionRun"),
		transitionstart: di("Transition", "TransitionStart"),
		transitioncancel: di("Transition", "TransitionCancel"),
		transitionend: di("Transition", "TransitionEnd")
	}, pi = {}, mi = {};
	Ln && (mi = document.createElement("div").style, "AnimationEvent" in window || (delete fi.animationend.animation, delete fi.animationiteration.animation, delete fi.animationstart.animation), "TransitionEvent" in window || delete fi.transitionend.transition);
	function hi(e) {
		if (pi[e]) return pi[e];
		if (!fi[e]) return e;
		var t = fi[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in mi) return pi[e] = t[n];
		return e;
	}
	var gi = hi("animationend"), _i = hi("animationiteration"), vi = hi("animationstart"), yi = hi("transitionrun"), bi = hi("transitionstart"), xi = hi("transitioncancel"), Si = hi("transitionend"), Ci = /* @__PURE__ */ new Map(), wi = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	wi.push("scrollEnd");
	function Ti(e, t) {
		Ci.set(e, t), Yt(t, [e]);
	}
	var Ei = 0;
	function Di(e, t) {
		if (e.name != null && e.name !== "auto") return e.name;
		if (t.autoName !== null) return t.autoName;
		e = Id.identifierPrefix;
		var n = Ei++;
		return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
	}
	function Oi(e) {
		if (e == null || typeof e == "string") return e;
		var t = null, n = Wd;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = e[n[r]];
			if (i != null) {
				if (i === "none") return "none";
				t = t == null ? i : t + (" " + i);
			}
		}
		return t ?? e.default;
	}
	function ki(e, t) {
		return e = Oi(e), t = Oi(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
	}
	var Ai = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, ji = [], Mi = 0, Ni = 0;
	function Pi() {
		for (var e = Mi, t = Ni = Mi = 0; t < e;) {
			var n = ji[t];
			ji[t++] = null;
			var r = ji[t];
			ji[t++] = null;
			var i = ji[t];
			ji[t++] = null;
			var a = ji[t];
			if (ji[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && Ri(n, i, a);
		}
	}
	function Fi(e, t, n, r) {
		ji[Mi++] = e, ji[Mi++] = t, ji[Mi++] = n, ji[Mi++] = r, Ni |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Ii(e, t, n, r) {
		return Fi(e, t, n, r), zi(e);
	}
	function Li(e, t) {
		return Fi(e, null, null, t), zi(e);
	}
	function Ri(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - ct(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function zi(e) {
		if (50 < Gd) throw Gd = 0, Kd = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var Bi = {};
	function Vi(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function Hi(e, t, n, r) {
		return new Vi(e, t, n, r);
	}
	function Ui(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function Wi(e, t) {
		var n = e.alternate;
		return n === null ? (n = Hi(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function Gi(e, t) {
		e.flags &= 1206910978;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function Ki(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof r == "function") Ui(r) && (s = 1);
		else if (typeof r == "string") s = Zm(e, n, Ae.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (r) {
			case me: return e = Hi(31, n, t, a), e.elementType = me, e.lanes = o, e;
			case ie: return qi(n.children, a, o, t);
			case ae:
				s = 8, a |= 24;
				break;
			case oe: return e = Hi(12, n, t, a | 2), e.elementType = oe, e.lanes = o, e;
			case ue: return e = Hi(13, n, t, a), e.elementType = ue, e.lanes = o, e;
			case de: return e = Hi(19, n, t, a), e.elementType = de, e.lanes = o, e;
			case he:
			case _e: return e = a | 32, e = Hi(30, n, t, e), e.elementType = _e, e.lanes = o, e.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}, e;
			default:
				if (typeof r == "object" && r) switch (r.$$typeof) {
					case ce:
						s = 10;
						break a;
					case se:
						s = 9;
						break a;
					case le:
						s = 11;
						break a;
					case fe:
						s = 14;
						break a;
					case pe:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = Hi(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function qi(e, t, n, r) {
		return e = Hi(7, e, r, t), e.lanes = n, e;
	}
	function Ji(e, t, n) {
		return e = Hi(6, e, null, t), e.lanes = n, e;
	}
	function Yi(e) {
		var t = Hi(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function Xi(e, t, n) {
		return t = Hi(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var Zi = /* @__PURE__ */ new WeakMap();
	function Qi(e, t) {
		if (typeof e == "object" && e) {
			var n = Zi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: We(t)
			}, Zi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: We(t)
		};
	}
	var $i = [], ea = 0, ta = null, na = 0, ra = [], ia = 0, aa = null, oa = 1, sa = "";
	function ca(e, t) {
		$i[ea++] = na, $i[ea++] = ta, ta = e, na = t;
	}
	function la(e, t, n) {
		ra[ia++] = oa, ra[ia++] = sa, ra[ia++] = aa, aa = e;
		var r = oa;
		e = sa;
		var i = 32 - ct(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - ct(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, oa = 1 << 32 - ct(t) + i | n << i | r, sa = a + e;
		} else oa = 1 << a | n << i | r, sa = e;
	}
	function ua(e) {
		e.return !== null && (ca(e, 1), la(e, 1, 0));
	}
	function da(e) {
		for (; e === ta;) ta = $i[--ea], $i[ea] = null, na = $i[--ea], $i[ea] = null;
		for (; e === aa;) aa = ra[--ia], ra[ia] = null, sa = ra[--ia], ra[ia] = null, oa = ra[--ia], ra[ia] = null;
	}
	function fa(e, t) {
		ra[ia++] = oa, ra[ia++] = sa, ra[ia++] = aa, oa = t.id, sa = t.overflow, aa = e;
	}
	var pa = null, ma = null, A = !1, ha = null, ga = !1, _a = Error(i(519));
	function va(e) {
		throw wa(Qi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), _a;
	}
	function ya(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[jt] = e, t[Mt] = r, n) {
			case "dialog":
				rp("cancel", t), rp("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				rp("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < ep.length; n++) rp(ep[n], t);
				break;
			case "source":
				rp("error", t);
				break;
			case "img":
			case "image":
			case "link":
				rp("error", t), rp("load", t);
				break;
			case "details":
				rp("toggle", t);
				break;
			case "input":
				rp("invalid", t), hn(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				rp("invalid", t);
				break;
			case "textarea": rp("invalid", t), yn(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || gp(t.textContent, n) ? (r.popover != null && (rp("beforetoggle", t), rp("toggle", t)), r.onScroll != null && rp("scroll", t), r.onScrollEnd != null && rp("scrollend", t), r.onClick != null && (t.onclick = On), t = !0) : t = !1, t || va(e, !0);
	}
	function ba(e) {
		for (pa = e.return; pa;) switch (pa.tag) {
			case 5:
			case 31:
			case 13:
				ga = !1;
				return;
			case 27:
			case 3:
				ga = !0;
				return;
			default: pa = pa.return;
		}
	}
	function xa(e) {
		if (e !== pa) return !1;
		if (!A) return ba(e), A = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || Op(e.type, e.memoizedProps)), n = !n), n && ma && va(e), ba(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			ma = gm(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			ma = gm(e);
		} else t === 27 ? (t = ma, Lp(e.type) ? (e = hm, hm = null, ma = e) : ma = t) : ma = pa ? mm(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Sa() {
		ma = pa = null, A = !1;
	}
	function Ca() {
		var e = ha;
		return e !== null && (Od === null ? Od = e : Od.push.apply(Od, e), ha = null), e;
	}
	function wa(e) {
		ha === null ? ha = [e] : ha.push(e);
	}
	var Ta = De(null), Ea = null, Da = null;
	function Oa(e, t, n) {
		ke(Ta, t._currentValue), t._currentValue = n;
	}
	function ka(e) {
		e._currentValue = Ta.current, Oe(Ta);
	}
	function Aa(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function ja(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Aa(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Aa(s, n, e), s = null;
			} else a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= n, s = a.alternate, s !== null && (s.lanes |= n), Aa(a.return, n, e), s = a.child, s = s === null ? null : s.sibling) : s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function Ma(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					Zr(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === Ne.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [uh] : e.push(uh));
			}
			a = a.return;
		}
		return e !== null && ja(t, e, n, r), t.flags |= 262144, e !== null;
	}
	function Na(e) {
		for (e = e.firstContext; e !== null;) {
			if (!Zr(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Pa(e) {
		Ea = e, Da = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Fa(e) {
		return La(Ea, e);
	}
	function Ia(e, t) {
		return Ea === null && Pa(e), La(e, t);
	}
	function La(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Da === null) {
			if (e === null) throw Error(i(308));
			Da = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Da = Da.next = t;
		return n;
	}
	var Ra = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, za = t.unstable_scheduleCallback, Ba = t.unstable_NormalPriority, Va = {
		$$typeof: ce,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function Ha() {
		return {
			controller: new Ra(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function Ua(e) {
		e.refCount--, e.refCount === 0 && za(Ba, function() {
			e.controller.abort();
		});
	}
	function Wa(e, t) {
		if (e.pendingLanes & 4194048) {
			var n = e.transitionTypes;
			for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
				var r = t[e];
				n.indexOf(r) === -1 && n.push(r);
			}
		}
	}
	var Ga = null;
	function Ka(e) {
		var t = e.transitionTypes;
		return e.transitionTypes = null, t;
	}
	var qa = null, Ja = 0, Ya = 0, Xa = null;
	function Za(e, t) {
		if (qa === null) {
			var n = qa = [];
			Ja = 0, Ya = Yf(), Xa = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return Ja++, t.then(Qa, Qa), t;
	}
	function Qa() {
		if (--Ja === 0 && (Ga = null, qa !== null)) {
			Xa !== null && (Xa.status = "fulfilled");
			var e = qa;
			qa = null, Ya = 0, Xa = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function $a(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var eo = D.S;
	D.S = function(e, t) {
		if (jd = Xe(), typeof t == "object" && t && typeof t.then == "function" && Za(e, t), Ga !== null) for (var n = If; n !== null;) Wa(n, Ga), n = n.next;
		if (n = e.types, n !== null) {
			for (var r = If; r !== null;) Wa(r, n), r = r.next;
			if (Ya !== 0) {
				r = Ga, r === null && (r = Ga = []);
				for (var i = 0; i < n.length; i++) {
					var a = n[i];
					r.indexOf(a) === -1 && r.push(a);
				}
			}
		}
		eo !== null && eo(e, t);
	};
	var to = De(null);
	function no() {
		var e = to.current;
		return e === null ? pd.pooledCache : e;
	}
	function ro(e, t) {
		t === null ? ke(to, to.current) : ke(to, t.pool);
	}
	function io() {
		var e = no();
		return e === null ? null : {
			parent: Va._currentValue,
			pool: e
		};
	}
	var ao = Error(i(460)), oo = Error(i(474)), so = Error(i(542)), co = { then: function() {} };
	function lo(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function uo(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(On, On), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, ho(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
			default:
				if (typeof t.status == "string") t.then(On, On);
				else {
					if (e = pd, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, ho(e), e;
				}
				throw po = t, ao;
		}
	}
	function fo(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (po = e, ao) : e;
		}
	}
	var po = null;
	function mo() {
		if (po === null) throw Error(i(459));
		var e = po;
		return po = null, e;
	}
	function ho(e) {
		if (e === ao || e === so) throw Error(i(483));
	}
	var go = null, _o = 0;
	function vo(e) {
		var t = _o;
		return _o += 1, go === null && (go = []), uo(go, e, t);
	}
	function yo(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function bo(e, t) {
		throw t.$$typeof === te ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function xo(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = Wi(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 134217730, n) : (r = r.index, r < n ? (t.flags |= 2, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 134217730), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = Ji(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === ie ? (e = d(e, t, n.props.children, r, n.key), yo(e, n), e) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === pe && fo(i) === t.type) ? (t = a(t, n.props), yo(t, n), t.return = e, t) : (t = Ki(n.type, n.key, n.props, null, e.mode, r), yo(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = Xi(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = qi(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = Ji("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case ne: return n = Ki(t.type, t.key, t.props, null, e.mode, n), yo(n, t), n.return = e, n;
					case re: return t = Xi(t, e.mode, n), t.return = e, t;
					case pe: return t = fo(t), f(e, t, n);
				}
				if (Ce(t) || be(t)) return t = qi(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, vo(t), n);
				if (t.$$typeof === ce) return f(e, Ia(e, t), n);
				bo(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case ne: return n.key === i ? l(e, t, n, r) : null;
					case re: return n.key === i ? u(e, t, n, r) : null;
					case pe: return n = fo(n), p(e, t, n, r);
				}
				if (Ce(n) || be(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, vo(n), r);
				if (n.$$typeof === ce) return p(e, t, Ia(e, n), r);
				bo(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case ne: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case re: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case pe: return r = fo(r), m(e, t, n, r, i);
				}
				if (Ce(r) || be(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, vo(r), i);
				if (r.$$typeof === ce) return m(e, t, n, Ia(t, r), i);
				bo(t, r);
			}
			return null;
		}
		function h(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), A && ca(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return A && ca(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && (_ = g.alternate, _ !== null && d.delete(_.key === null ? h : _.key)), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), A && ca(i, h), l;
		}
		function g(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), A && ca(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return A && ca(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && (_ = v.alternate, _ !== null && h.delete(_.key === null ? g : _.key)), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), A && ca(a, g), u;
		}
		function _(e, r, o, c) {
			if (typeof o == "object" && o && o.type === ie && o.key === null && o.props.ref === void 0 && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case ne:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === ie) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), yo(c, o), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === pe && fo(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), yo(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === ie ? (c = qi(o.props.children, e.mode, c, o.key), yo(c, o), c.return = e, e = c) : (c = Ki(o.type, o.key, o.props, null, e.mode, c), yo(c, o), c.return = e, e = c);
						}
						return s(e);
					case re:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = Xi(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case pe: return o = fo(o), _(e, r, o, c);
				}
				if (Ce(o)) return h(e, r, o, c);
				if (be(o)) {
					if (l = be(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), g(e, r, o, c);
				}
				if (typeof o.then == "function") return _(e, r, vo(o), c);
				if (o.$$typeof === ce) return _(e, r, Ia(e, o), c);
				bo(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = Ji(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				_o = 0;
				var i = _(e, t, n, r);
				return go = null, i;
			} catch (t) {
				if (t === ao || t === so) throw t;
				var a = Hi(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var So = xo(!0), Co = xo(!1), wo = !1;
	function To(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function Eo(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Do(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function Oo(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, fd & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = zi(e), Ri(e, null, n), t;
		}
		return Fi(e, r, t, n), zi(e);
	}
	function ko(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, wt(e, n);
		}
	}
	function Ao(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
			return;
		}
		e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var jo = !1;
	function Mo() {
		if (jo) {
			var e = Xa;
			if (e !== null) throw e;
		}
	}
	function No(e, t, n, r) {
		jo = !1;
		var i = e.updateQueue;
		wo = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, p = f !== s.lane;
				if (p ? (md & f) === f : (r & f) === f) {
					f !== 0 && f === Ya && (jo = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var m = e, h = s;
						f = t;
						var g = n;
						switch (h.tag) {
							case 1:
								if (m = h.payload, typeof m == "function") {
									d = m.call(g, d, f);
									break a;
								}
								d = m;
								break a;
							case 3: m.flags = m.flags & -65537 | 128;
							case 0:
								if (m = h.payload, f = typeof m == "function" ? m.call(g, d, f) : m, f == null) break a;
								d = E({}, d, f);
								break a;
							case 2: wo = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f));
				} else p = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Sd |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Po(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function Fo(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Po(n[e], t);
	}
	var Io = De(null), Lo = De(0);
	function Ro(e, t) {
		e = bd, ke(Lo, e), ke(Io, t), bd = e | t.baseLanes;
	}
	function zo() {
		ke(Lo, bd), ke(Io, Io.current);
	}
	function Bo() {
		bd = Lo.current, Oe(Io), Oe(Lo);
	}
	var Vo = De(null), Ho = null;
	function Uo(e) {
		var t = e.alternate;
		ke(Jo, Jo.current & 1), ke(Vo, e), Ho === null && (t === null || Io.current !== null || t.memoizedState !== null) && (Ho = e);
	}
	function Wo(e) {
		ke(Jo, Jo.current), ke(Vo, e), Ho === null && (Ho = e);
	}
	function Go(e) {
		e.tag === 22 ? (ke(Jo, Jo.current), ke(Vo, e), Ho === null && (Ho = e)) : Ko();
	}
	function Ko() {
		ke(Jo, Jo.current), ke(Vo, Vo.current);
	}
	function qo(e) {
		Oe(Vo), Ho === e && (Ho = null), Oe(Jo);
	}
	var Jo = De(0);
	function Yo(e, t) {
		ke(Vo, Vo.current), ke(Jo, t);
	}
	function Xo(e) {
		Oe(Jo), Oe(Vo), Ho === e && (Ho = null);
	}
	function Zo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || dm(n) || fm(n))) return t;
			} else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var Qo = 0, j = null, $o = null, es = null, ts = !1, ns = !1, rs = !1, is = 0, as = 0, os = null, ss = 0;
	function cs() {
		throw Error(i(321));
	}
	function ls(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!Zr(e[n], t[n])) return !1;
		return !0;
	}
	function us(e, t, n, r, i, a) {
		return Qo = a, j = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, D.H = e === null || e.memoizedState === null ? Dc : Oc, rs = !1, a = n(r, i), rs = !1, ns && (a = fs(t, n, r, i)), ds(e), a;
	}
	function ds(e) {
		D.H = Ec;
		var t = $o !== null && $o.next !== null;
		if (Qo = 0, es = $o = j = null, ts = !1, as = 0, os = null, t) throw Error(i(300));
		e === null || Wc || (e = e.dependencies, e !== null && Na(e) && (Wc = !0));
	}
	function fs(e, t, n, r) {
		j = e;
		var a = 0;
		do {
			if (ns && (os = null), as = 0, ns = !1, 25 <= a) throw Error(i(301));
			if (a += 1, es = $o = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			D.H = kc, o = t(n, r);
		} while (ns);
		return o;
	}
	function ps() {
		var e = D.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? bs(t) : t, e = e.useState()[0], ($o === null ? null : $o.memoizedState) !== e && (j.flags |= 1024), t;
	}
	function ms() {
		var e = is !== 0;
		return is = 0, e;
	}
	function hs(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function gs(e) {
		if (ts) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			ts = !1;
		}
		Qo = 0, es = $o = j = null, ns = !1, as = is = 0, os = null;
	}
	function _s() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return es === null ? j.memoizedState = es = e : es = es.next = e, es;
	}
	function vs() {
		if ($o === null) {
			var e = j.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = $o.next;
		var t = es === null ? j.memoizedState : es.next;
		if (t !== null) es = t, $o = e;
		else {
			if (e === null) throw j.alternate === null ? Error(i(467)) : Error(i(310));
			$o = e, e = {
				memoizedState: $o.memoizedState,
				baseState: $o.baseState,
				baseQueue: $o.baseQueue,
				queue: $o.queue,
				next: null
			}, es === null ? j.memoizedState = es = e : es = es.next = e;
		}
		return es;
	}
	function ys() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function bs(e) {
		var t = as;
		return as += 1, os === null && (os = []), e = uo(os, e, t), t = j, (es === null ? t.memoizedState : es.next) === null && (t = t.alternate, D.H = t === null || t.memoizedState === null ? Dc : Oc), e;
	}
	function xs(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return bs(e);
			if (e.$$typeof === ve) return;
			if (e.$$typeof === ce) return Fa(e);
		}
		throw Error(i(438, String(e)));
	}
	function Ss(e) {
		var t = null, n = j.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = j.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = ys(), j.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ge;
		return t.index++, n;
	}
	function Cs(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function ws(e) {
		return Ts(vs(), $o, e);
	}
	function Ts(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (Qo & f) === f : (md & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === Ya && (d = !0);
					else if ((Qo & p) === p) {
						u = u.next, p === Ya && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, j.lanes |= p, Sd |= p;
					f = u.action, rs && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, j.lanes |= f, Sd |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !Zr(o, e.memoizedState) && (Wc = !0, d && (n = Xa, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Es(e) {
		var t = vs(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			Zr(o, t.memoizedState) || (Wc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Ds(e, t, n) {
		var r = j, a = vs(), o = A;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !Zr(($o || a).memoizedState, n);
		if (s && (a.memoizedState = n, Wc = !0), a = a.queue, Qs(As.bind(null, r, a, e), [e]), e = a.getSnapshot !== t || s || es !== null && !!(es.memoizedState.tag & 1), qs(e ? 9 : 8, { destroy: void 0 }, ks.bind(null, r, a, n, t), null), e) {
			if (r.flags |= 2048, pd === null) throw Error(i(349));
			o || Qo & 127 || Os(r, t, n);
		}
		return n;
	}
	function Os(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = j.updateQueue, t === null ? (t = ys(), j.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function ks(e, t, n, r) {
		t.value = n, t.getSnapshot = r, js(t) && Ms(e);
	}
	function As(e, t, n) {
		return n(function() {
			js(t) && Ms(e);
		});
	}
	function js(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !Zr(e, n);
		} catch {
			return !0;
		}
	}
	function Ms(e) {
		var t = Li(e, 2);
		t !== null && Xd(t, e, 2);
	}
	function Ns(e) {
		var t = _s();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), rs) {
				st(!0);
				try {
					n();
				} finally {
					st(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Cs,
			lastRenderedState: e
		}, t;
	}
	function Ps(e, t, n, r) {
		return e.baseState = n, Ts(e, $o, typeof r == "function" ? r : Cs);
	}
	function Fs(e, t, n, r, a) {
		if (Cc(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			D.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Is(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Is(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = D.T, o = {};
			o.types = a === null ? null : a.types, D.T = o;
			try {
				var s = n(i, r), c = D.S;
				c !== null && c(o, s), Ls(e, t, s);
			} catch (n) {
				zs(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), D.T = a;
			}
		} else try {
			a = n(i, r), Ls(e, t, a);
		} catch (n) {
			zs(e, t, n);
		}
	}
	function Ls(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Rs(e, t, n);
		}, function(n) {
			return zs(e, t, n);
		}) : Rs(e, t, n);
	}
	function Rs(e, t, n) {
		t.status = "fulfilled", t.value = n, Bs(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Is(e, n)));
	}
	function zs(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Bs(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Bs(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Vs(e, t) {
		return t;
	}
	function Hs(e, t) {
		if (A) {
			var n = pd.formState;
			if (n !== null) {
				a: {
					var r = j;
					if (A) {
						if (ma) {
							b: {
								for (var i = ma, a = ga; i.nodeType !== 8;) {
									if (!a) {
										i = null;
										break b;
									}
									if (i = mm(i.nextSibling), i === null) {
										i = null;
										break b;
									}
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								ma = mm(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						va(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = _s(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Vs,
			lastRenderedState: t
		}, n.queue = r, n = bc.bind(null, j, r), r.dispatch = n, r = Ns(!1), a = Sc.bind(null, j, !1, r.queue), r = _s(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Fs.bind(null, j, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Us(e) {
		return Ws(vs(), $o, e);
	}
	function Ws(e, t, n) {
		if (t = Ts(e, t, Vs)[0], e = ws(Cs)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = bs(t);
		} catch (e) {
			throw e === ao ? so : e;
		}
		else r = t;
		t = vs();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (j.flags |= 2048, qs(9, { destroy: void 0 }, Gs.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function Gs(e, t) {
		e.action = t;
	}
	function Ks(e) {
		var t = vs(), n = $o;
		if (n !== null) return Ws(t, n, e);
		vs(), t = t.memoizedState, n = vs();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function qs(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = j.updateQueue, t === null && (t = ys(), j.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function Js() {
		return vs().memoizedState;
	}
	function Ys(e, t, n, r) {
		var i = _s();
		j.flags |= e, i.memoizedState = qs(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function Xs(e, t, n, r) {
		var i = vs();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		$o !== null && r !== null && ls(r, $o.memoizedState.deps) ? i.memoizedState = qs(t, a, n, r) : (j.flags |= e, i.memoizedState = qs(1 | t, a, n, r));
	}
	function Zs(e, t) {
		Ys(8390656, 8, e, t);
	}
	function Qs(e, t) {
		Xs(2048, 8, e, t);
	}
	function $s(e) {
		j.flags |= 4;
		var t = j.updateQueue;
		if (t === null) t = ys(), j.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function ec(e) {
		var t = vs().memoizedState;
		return $s({
			ref: t,
			nextImpl: e
		}), function() {
			if (fd & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function tc(e, t) {
		return Xs(4, 2, e, t);
	}
	function nc(e, t) {
		return Xs(4, 4, e, t);
	}
	function rc(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function ic(e, t, n) {
		n = n == null ? null : n.concat([e]), Xs(4, 4, rc.bind(null, t, e), n);
	}
	function ac() {}
	function oc(e, t) {
		var n = vs();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && ls(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function sc(e, t) {
		var n = vs();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && ls(t, r[1])) return r[0];
		if (r = e(), rs) {
			st(!0);
			try {
				e();
			} finally {
				st(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function cc(e, t, n) {
		return n === void 0 || Qo & 1073741824 && !(md & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = Jd(), j.lanes |= e, Sd |= e, n);
	}
	function lc(e, t, n, r) {
		return Zr(n, t) ? n : Io.current === null ? !(Qo & 106) || Qo & 1073741824 && !(md & 261930) ? (Wc = !0, e.memoizedState = n) : (e = Jd(), j.lanes |= e, Sd |= e, t) : (e = cc(e, n, r), Zr(e, t) || (Wc = !0), e);
	}
	function uc(e, t, n, r, i) {
		var a = O.p;
		O.p = a !== 0 && 8 > a ? a : 8;
		var o = D.T, s = {};
		s.types = o === null ? null : o.types, D.T = s, Sc(e, !1, t, n);
		try {
			var c = i(), l = D.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? xc(e, t, $a(c, r), qd(e)) : xc(e, t, r, qd(e));
		} catch (n) {
			xc(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, qd());
		} finally {
			O.p = a, o !== null && s.types !== null && (o.types = s.types), D.T = o;
		}
	}
	function dc() {}
	function fc(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = pc(e).queue;
		uc(e, a, t, we, n === null ? dc : function() {
			return mc(e), n(r);
		});
	}
	function pc(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: we,
			baseState: we,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Cs,
				lastRenderedState: we
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Cs,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function mc(e) {
		var t = pc(e);
		t.next === null && (t = e.alternate.memoizedState), xc(e, t.next.queue, {}, qd());
	}
	function hc() {
		return Fa(uh);
	}
	function gc() {
		return vs().memoizedState;
	}
	function _c() {
		return vs().memoizedState;
	}
	function vc(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = qd();
					e = Do(n);
					var r = Oo(t, e, n);
					r !== null && (Xd(r, t, n), ko(r, t, n)), t = { cache: Ha() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function yc(e, t, n) {
		var r = qd();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Cc(e) ? wc(t, n) : (n = Ii(e, t, n, r), n !== null && (Xd(n, e, r), Tc(n, t, r)));
	}
	function bc(e, t, n) {
		xc(e, t, n, qd());
	}
	function xc(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Cc(e)) wc(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, Zr(s, o)) return Fi(e, t, i, 0), pd === null && Pi(), !1;
			} catch {}
			if (n = Ii(e, t, i, r), n !== null) return Xd(n, e, r), Tc(n, t, r), !0;
		}
		return !1;
	}
	function Sc(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: Yf(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Cc(e)) {
			if (t) throw Error(i(479));
		} else t = Ii(e, n, r, 2), t !== null && Xd(t, e, 2);
	}
	function Cc(e) {
		var t = e.alternate;
		return e === j || t !== null && t === j;
	}
	function wc(e, t) {
		ns = ts = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Tc(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, wt(e, n);
		}
	}
	var Ec = {
		readContext: Fa,
		use: xs,
		useCallback: cs,
		useContext: cs,
		useEffect: cs,
		useImperativeHandle: cs,
		useLayoutEffect: cs,
		useInsertionEffect: cs,
		useMemo: cs,
		useReducer: cs,
		useRef: cs,
		useState: cs,
		useDebugValue: cs,
		useDeferredValue: cs,
		useTransition: cs,
		useSyncExternalStore: cs,
		useId: cs,
		useHostTransitionStatus: cs,
		useFormState: cs,
		useActionState: cs,
		useOptimistic: cs,
		useMemoCache: cs,
		useCacheRefresh: cs,
		useEffectEvent: cs
	}, Dc = {
		readContext: Fa,
		use: xs,
		useCallback: function(e, t) {
			return _s().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Fa,
		useEffect: Zs,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), Ys(4194308, 4, rc.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return Ys(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			Ys(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = _s();
			t = t === void 0 ? null : t;
			var r = e();
			if (rs) {
				st(!0);
				try {
					e();
				} finally {
					st(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = _s();
			if (n !== void 0) {
				var i = n(t);
				if (rs) {
					st(!0);
					try {
						n(t);
					} finally {
						st(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = yc.bind(null, j, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = _s();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Ns(e);
			var t = e.queue, n = bc.bind(null, j, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: ac,
		useDeferredValue: function(e, t) {
			return cc(_s(), e, t);
		},
		useTransition: function() {
			var e = Ns(!1);
			return e = uc.bind(null, j, e.queue, !0, !1), _s().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = j, a = _s();
			if (A) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), pd === null) throw Error(i(349));
				md & 127 || Os(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, Zs(As.bind(null, r, o, e), [e]), r.flags |= 2048, qs(9, { destroy: void 0 }, ks.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = _s(), t = pd.identifierPrefix;
			if (A) {
				var n = sa, r = oa;
				n = (r & ~(1 << 32 - ct(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = is++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = ss++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: hc,
		useFormState: Hs,
		useActionState: Hs,
		useOptimistic: function(e) {
			var t = _s();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Sc.bind(null, j, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Ss,
		useCacheRefresh: function() {
			return _s().memoizedState = vc.bind(null, j);
		},
		useEffectEvent: function(e) {
			var t = _s(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (fd & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Oc = {
		readContext: Fa,
		use: xs,
		useCallback: oc,
		useContext: Fa,
		useEffect: Qs,
		useImperativeHandle: ic,
		useInsertionEffect: tc,
		useLayoutEffect: nc,
		useMemo: sc,
		useReducer: ws,
		useRef: Js,
		useState: function() {
			return ws(Cs);
		},
		useDebugValue: ac,
		useDeferredValue: function(e, t) {
			return lc(vs(), $o.memoizedState, e, t);
		},
		useTransition: function() {
			var e = ws(Cs)[0], t = vs().memoizedState;
			return [typeof e == "boolean" ? e : bs(e), t];
		},
		useSyncExternalStore: Ds,
		useId: gc,
		useHostTransitionStatus: hc,
		useFormState: Us,
		useActionState: Us,
		useOptimistic: function(e, t) {
			return Ps(vs(), $o, e, t);
		},
		useMemoCache: Ss,
		useCacheRefresh: _c,
		useEffectEvent: ec
	}, kc = {
		readContext: Fa,
		use: xs,
		useCallback: oc,
		useContext: Fa,
		useEffect: Qs,
		useImperativeHandle: ic,
		useInsertionEffect: tc,
		useLayoutEffect: nc,
		useMemo: sc,
		useReducer: Es,
		useRef: Js,
		useState: function() {
			return Es(Cs);
		},
		useDebugValue: ac,
		useDeferredValue: function(e, t) {
			var n = vs();
			return $o === null ? cc(n, e, t) : lc(n, $o.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Es(Cs)[0], t = vs().memoizedState;
			return [typeof e == "boolean" ? e : bs(e), t];
		},
		useSyncExternalStore: Ds,
		useId: gc,
		useHostTransitionStatus: hc,
		useFormState: Ks,
		useActionState: Ks,
		useOptimistic: function(e, t) {
			var n = vs();
			return $o === null ? (n.baseState = e, [e, n.queue.dispatch]) : Ps(n, $o, e, t);
		},
		useMemoCache: Ss,
		useCacheRefresh: _c,
		useEffectEvent: ec
	};
	function Ac(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : E({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var jc = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = qd(), i = Do(r);
			i.payload = t, n != null && (i.callback = n), t = Oo(e, i, r), t !== null && (Xd(t, e, r), ko(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = qd(), i = Do(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Oo(e, i, r), t !== null && (Xd(t, e, r), ko(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = qd(), r = Do(n);
			r.tag = 2, t != null && (r.callback = t), t = Oo(e, r, n), t !== null && (Xd(t, e, n), ko(t, e, n));
		}
	};
	function Mc(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !Qr(n, r) || !Qr(i, a) : !0;
	}
	function Nc(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && jc.enqueueReplaceState(t, t.state, null);
	}
	function Pc(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = E({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Fc(e) {
		Ai(e);
	}
	function Ic(e) {
		console.error(e);
	}
	function Lc(e) {
		Ai(e);
	}
	function Rc(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function zc(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Bc(e, t, n) {
		return n = Do(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Rc(e, t);
		}, n;
	}
	function M(e) {
		return e = Do(e), e.tag = 3, e;
	}
	function Vc(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				zc(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			zc(t, n, r), typeof i != "function" && (Pd === null ? Pd = /* @__PURE__ */ new Set([this]) : Pd.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Hc(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && Ma(t, n, a, !0), n = Vo.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13:
					case 19: return Ho === null ? lf() : n.alternate === null && xd === 0 && (xd = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === co ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Af(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === co ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), Af(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return Af(e, r, a), lf(), !1;
		}
		if (A) return t = Vo.current, t === null ? (r !== _a && (t = Error(i(423), { cause: r }), wa(Qi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = Qi(r, n), a = Bc(e.stateNode, r, a), Ao(e, a), xd !== 4 && (xd = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== _a && (e = Error(i(422), { cause: r }), wa(Qi(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = Qi(o, n), Dd === null ? Dd = [o] : Dd.push(o), xd !== 4 && (xd = 2), t === null) return !0;
		r = Qi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Bc(n.stateNode, r, e), Ao(n, e), !1;
				case 1:
					if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (Pd === null || !Pd.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = M(a), Vc(a, e, n, r), Ao(n, a), !1;
					break;
				case 22: if (n.memoizedState !== null) return n.flags |= 65536, !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var Uc = Error(i(461)), Wc = !1;
	function Gc(e, t, n, r) {
		t.child = e === null ? Co(t, null, n, r) : So(t, e.child, n, r);
	}
	function Kc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Pa(t), r = us(e, t, n, o, a, i), s = ms(), e !== null && !Wc ? (hs(e, t, i), bl(e, t, i)) : (A && s && ua(t), t.flags |= 1, Gc(e, t, r, i), t.child);
	}
	function qc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !Ui(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, Jc(e, t, a, r, i)) : (e = Ki(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !xl(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? Qr : n, n(o, r) && e.ref === t.ref) return bl(e, t, i);
		}
		return t.flags |= 1, e = Wi(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function Jc(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (Qr(a, r) && e.ref === t.ref) {
				if (Wc = !1, t.pendingProps = r = a, xl(e, i)) e.flags & 131072 && (Wc = !0);
				else return t.lanes = e.lanes, bl(e, t, i);
			}
		}
		return nl(e, t, n, r, i);
	}
	function Yc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return Zc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && ro(t, a === null ? null : a.cachePool), a === null ? zo() : Ro(t, a), Go(t);
			else return r = t.lanes = 536870912, Zc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && ro(t, null), zo(), Ko()) : (ro(t, a.cachePool), Ro(t, a), Ko(), t.memoizedState = null);
		return Gc(e, t, i, n), t.child;
	}
	function Xc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function Zc(e, t, n, r, i) {
		var a = no();
		return a = a === null ? null : {
			parent: Va._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && ro(t, null), zo(), Go(t), e !== null && Ma(e, t, r, !0), t.childLanes = i, null;
	}
	function Qc(e, t) {
		return t = dl({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function $c(e, t, n) {
		return So(t, e.child, null, n), e = Qc(t, t.pendingProps), e.flags |= 2, qo(t), t.memoizedState = null, e;
	}
	function el(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (A) {
				if (r.mode === "hidden") return e = Qc(t, r), t.lanes = 536870912, e.memoizedState = {
					baseLanes: 0,
					cachePool: null
				}, Xc(null, e);
				if (Wo(t), (e = ma) ? (e = um(e, ga), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: aa === null ? null : {
						id: oa,
						overflow: sa
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Yi(e), n.return = t, t.child = n, pa = t, ma = null)) : e = null, e === null) throw va(t);
				return t.lanes = 536870912, null;
			}
			return Qc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (Wo(t), a) {
				if (t.flags & 256) t.flags &= -257, t = $c(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (Wc || Ma(e, t, n, !1), a = (n & e.childLanes) !== 0, Wc || a) {
				if (Io.current === null) {
					if (r = pd, r !== null && (s = Tt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Li(e, s), Xd(r, e, s), Uc;
					lf();
				}
				t = $c(e, t, n);
			} else e = o.treeContext, ma = mm(s.nextSibling), pa = t, A = !0, ha = null, ga = !1, e !== null && fa(t, e), t = Qc(t, r), t.flags |= 134221824;
			return t;
		}
		return e = Wi(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function tl(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function nl(e, t, n, r, i) {
		return Pa(t), n = us(e, t, n, r, void 0, i), r = ms(), e !== null && !Wc ? (hs(e, t, i), bl(e, t, i)) : (A && r && ua(t), t.flags |= 1, Gc(e, t, n, i), t.child);
	}
	function rl(e, t, n, r, i, a) {
		return Pa(t), t.updateQueue = null, n = fs(t, r, n, i), ds(e), r = ms(), e !== null && !Wc ? (hs(e, t, a), bl(e, t, a)) : (A && r && ua(t), t.flags |= 1, Gc(e, t, n, a), t.child);
	}
	function il(e, t, n, r, i) {
		if (Pa(t), t.stateNode === null) {
			var a = Bi, o = n.contextType;
			typeof o == "object" && o && (a = Fa(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = jc, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, To(t), o = n.contextType, a.context = typeof o == "object" && o ? Fa(o) : Bi, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Ac(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && jc.enqueueReplaceState(a, a.state, null), No(t, r, a, i), Mo(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Pc(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = Bi, typeof u == "object" && u && (o = Fa(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Nc(t, a, r, o), wo = !1;
			var f = t.memoizedState;
			a.state = f, No(t, r, a, i), Mo(), l = t.memoizedState, s || f !== l || wo ? (typeof d == "function" && (Ac(t, n, d, r), l = t.memoizedState), (c = wo || Mc(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, Eo(e, t), o = t.memoizedProps, u = Pc(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Bi, typeof l == "object" && l && (c = Fa(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Nc(t, a, r, c), wo = !1, f = t.memoizedState, a.state = f, No(t, r, a, i), Mo();
			var p = t.memoizedState;
			o !== d || f !== p || wo || e !== null && e.dependencies !== null && Na(e.dependencies) ? (typeof s == "function" && (Ac(t, n, s, r), p = t.memoizedState), (u = wo || Mc(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Na(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, tl(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = So(t, e.child, null, i), t.child = So(t, null, n, i)) : Gc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = bl(e, t, i), e;
	}
	function al(e, t, n, r) {
		return Sa(), t.flags |= 256, Gc(e, t, n, r), t.child;
	}
	var ol = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function sl(e) {
		return {
			baseLanes: e,
			cachePool: io()
		};
	}
	function cl(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Td), e;
	}
	function ll(e, t, n) {
		var r = t.pendingProps, i = !1, a = !!(t.flags & 128), o;
		if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : !!(Jo.current & 2)), o && (i = !0, t.flags &= -129), o = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (A) {
				if (i ? Uo(t) : Ko(), (e = ma) ? (e = um(e, ga), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: aa === null ? null : {
						id: oa,
						overflow: sa
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = Yi(e), n.return = t, t.child = n, pa = t, ma = null)) : e = null, e === null) throw va(t);
				return t.lanes = fm(e) ? 32 : 536870912, null;
			}
			return a = r.children, r = r.fallback, i ? (Ko(), i = t.mode, a = dl({
				mode: "hidden",
				children: a
			}, i), r = qi(r, i, n, null), a.return = t, r.return = t, a.sibling = r, t.child = a, r = t.child, r.memoizedState = sl(n), r.childLanes = cl(e, o, n), t.memoizedState = ol, Xc(null, r)) : (Uo(t), ul(t, a));
		}
		var s = e.memoizedState;
		if (s !== null) {
			var c = s.dehydrated;
			if (c !== null) return pl(e, t, a, o, r, c, s, n);
		}
		return i ? (Ko(), i = r.fallback, a = t.mode, s = e.child, c = s.sibling, r = Wi(s, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = s.subtreeFlags & 1206910976, c === null ? (i = qi(i, a, n, null), i.flags |= 2) : i = Wi(c, i), i.return = t, r.return = t, r.sibling = i, t.child = r, Xc(null, r), r = t.child, i = e.child.memoizedState, i === null ? i = sl(n) : (a = i.cachePool, a === null ? a = io() : (s = Va._currentValue, a = a.parent === s ? a : {
			parent: s,
			pool: s
		}), i = {
			baseLanes: i.baseLanes | n,
			cachePool: a
		}), r.memoizedState = i, r.childLanes = cl(e, o, n), t.memoizedState = ol, Xc(e.child, r)) : (Uo(t), n = e.child, e = n.sibling, n = Wi(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function ul(e, t) {
		return t = dl({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function dl(e, t) {
		return e = Hi(22, e, null, t), e.lanes = 0, e;
	}
	function fl(e, t, n) {
		return So(t, e.child, null, n), e = ul(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function pl(e, t, n, r, a, o, s, c) {
		if (n) return t.flags & 256 ? (Uo(t), t.flags &= -257, fl(e, t, c)) : t.memoizedState === null ? (Ko(), o = a.fallback, s = t.mode, a = dl({
			mode: "visible",
			children: a.children
		}, s), o = qi(o, s, c, null), o.flags |= 2, a.return = t, o.return = t, a.sibling = o, t.child = a, So(t, e.child, null, c), a = t.child, a.memoizedState = sl(c), a.childLanes = cl(e, r, c), t.memoizedState = ol, Xc(null, a)) : (Ko(), t.child = e.child, t.flags |= 128, null);
		if (Uo(t), fm(o)) {
			if (r = o.nextSibling && o.nextSibling.dataset, r) var l = r.dgst;
			return r = l, r !== "" && (a = Error(i(419)), a.stack = "", a.digest = r, wa({
				value: a,
				source: null,
				stack: null
			})), fl(e, t, c);
		}
		if (Wc || Ma(e, t, c, !1), r = (c & e.childLanes) !== 0, Wc || r) {
			if (Io.current !== null) return fl(e, t, c);
			if (r = pd, r !== null && (a = Tt(r, c), a !== 0 && a !== s.retryLane)) throw s.retryLane = a, Li(e, a), Xd(r, e, a), Uc;
			return dm(o) || lf(), fl(e, t, c);
		}
		return dm(o) ? (t.flags |= 192, t.child = e.child, null) : (e = s.treeContext, ma = mm(o.nextSibling), pa = t, A = !0, ha = null, ga = !1, e !== null && fa(t, e), t = ul(t, a.children), t.flags |= 134221824, t);
	}
	function ml(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Aa(e.return, t, n);
	}
	function hl(e) {
		for (var t = null; e !== null;) {
			var n = e.alternate;
			n !== null && Zo(n) === null && (t = e), e = e.sibling;
		}
		return t;
	}
	function gl(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function _l(e) {
		var t = e.child;
		for (e.child = null; t !== null;) {
			var n = t.sibling;
			t.sibling = e.child, e.child = t, t = n;
		}
	}
	function vl(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = Jo.current;
		if (t.flags & 128) return Yo(t, o), null;
		var s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, Yo(t, o), i === "backwards" && e !== null ? (_l(e), Gc(e, t, r, n), _l(e)) : Gc(e, t, r, n), r = A ? na : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && ml(e, n, t);
			else if (e.tag === 19) ml(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "backwards":
				n = hl(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null, _l(t)), gl(t, !0, i, null, a, r);
				break;
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && Zo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				gl(t, !0, n, null, a, r);
				break;
			case "together":
				gl(t, !1, null, null, void 0, r);
				break;
			case "independent":
				t.memoizedState = null;
				break;
			default: n = hl(t.child), n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), gl(t, !1, i, n, a, r);
		}
		return t.child;
	}
	function yl(e, t, n) {
		var r = t.pendingProps;
		return Oa(t, t.type, r.value), Gc(e, t, r.children, n), t.child;
	}
	function bl(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Sd |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (Ma(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = Wi(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = Wi(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function xl(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Na(e)));
	}
	function Sl(e, t, n) {
		switch (t.tag) {
			case 3:
				Pe(t, t.stateNode.containerInfo), Oa(t, Va, e.memoizedState.cache), Sa();
				break;
			case 27:
			case 5:
				Ie(t);
				break;
			case 4:
				Pe(t, t.stateNode.containerInfo);
				break;
			case 10:
				Oa(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, Wo(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) {
					if (r.dehydrated !== null) return Uo(t), t.flags |= 128, null;
					r = Ma(e, t, n, !1);
					var i = t.child.childLanes;
					return r || (n & i) !== 0 ? ll(e, t, n) : (Uo(t), e = bl(e, t, n), e === null ? null : e.sibling);
				}
				Uo(t);
				break;
			case 19:
				if (t.flags & 128) return vl(e, t, n);
				if (i = !!(e.flags & 128), r = (n & t.childLanes) !== 0, r ||= (Ma(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return vl(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Yo(t, Jo.current), r) break;
				return null;
			case 22: return t.lanes = 0, Yc(e, t, n, t.pendingProps);
			case 24: Oa(t, Va, e.memoizedState.cache);
		}
		return bl(e, t, n);
	}
	function Cl(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) Wc = !0;
			else {
				if (!xl(e, n) && !(t.flags & 128)) return Wc = !1, Sl(e, t, n);
				Wc = !!(e.flags & 131072);
			}
		} else Wc = !1, A && t.flags & 1048576 && la(t, na, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = fo(t.elementType), t.type = e, typeof e == "function") Ui(e) ? (r = Pc(e, r), t.tag = 1, t = il(null, t, e, r, n)) : (t.tag = 0, t = nl(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === le) {
								t.tag = 11, t = Kc(null, t, e, r, n);
								break a;
							}
							if (a === fe) {
								t.tag = 14, t = qc(null, t, e, r, n);
								break a;
							}
							if (a === ce) {
								t.tag = 10, t.type = e, t = yl(null, t, n);
								break a;
							}
						}
						throw t = Se(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return nl(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Pc(r, t.pendingProps), il(e, t, r, a, n);
			case 3:
				a: {
					if (Pe(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, Eo(e, t), No(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, Oa(t, Va, r), r !== o.cache && ja(t, [Va], n, !0), Mo(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = al(e, t, r, n);
							break a;
						}
						if (r !== a) {
							a = Qi(Error(i(424)), t), wa(a), t = al(e, t, r, n);
							break a;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (ma = mm(e.firstChild), pa = t, A = !0, ha = null, ga = !0, n = Co(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 134221824, n = n.sibling;
					} else {
						if (Sa(), r === a) {
							t = bl(e, t, n);
							break a;
						}
						Gc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return tl(e, t), e === null ? (n = Lm(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : A || (t.stateNode = Dp(t.type, t.pendingProps, Me.current, t)) : t.memoizedState = Lm(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return Ie(t), e === null && A && (r = t.stateNode = bm(t.type, t.pendingProps, Me.current), pa = t, ga = !0, a = ma, Lp(t.type) ? (hm = a, ma = mm(r.firstChild)) : ma = a), Gc(e, t, t.pendingProps.children, n), tl(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && A && ((a = r = ma) && (r = cm(r, t.type, t.pendingProps, ga), r === null ? a = !1 : (t.stateNode = r, pa = t, ma = mm(r.firstChild), ga = !1, a = !0)), a || va(t)), Ie(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Op(a, o) ? r = null : s !== null && Op(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = us(e, t, ps, null, null, n), uh._currentValue = a), tl(e, t), Gc(e, t, r, n), t.child;
			case 6: return e === null && A && ((e = n = ma) && (n = lm(n, t.pendingProps, ga), n === null ? e = !1 : (t.stateNode = n, pa = t, ma = null, e = !0)), e || va(t)), null;
			case 13: return ll(e, t, n);
			case 4: return Pe(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = So(t, null, r, n) : Gc(e, t, r, n), t.child;
			case 11: return Kc(e, t, t.type, t.pendingProps, n);
			case 7: return r = t.pendingProps, tl(e, t), Gc(e, t, r, n), t.child;
			case 8: return Gc(e, t, t.pendingProps.children, n), t.child;
			case 12: return Gc(e, t, t.pendingProps.children, n), t.child;
			case 10: return yl(e, t, n);
			case 9: return a = t.type._context, r = t.pendingProps.children, Pa(t), a = Fa(a), r = r(a), t.flags |= 1, Gc(e, t, r, n), t.child;
			case 14: return qc(e, t, t.type, t.pendingProps, n);
			case 15: return Jc(e, t, t.type, t.pendingProps, n);
			case 19: return vl(e, t, n);
			case 31: return el(e, t, n);
			case 22: return Yc(e, t, n, t.pendingProps);
			case 24: return Pa(t), r = Fa(Va), e === null ? (a = no(), a === null && (a = pd, o = Ha(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, To(t), Oa(t, Va, a)) : ((e.lanes & n) !== 0 && (Eo(e, t), No(t, null, null, n), Mo()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, Oa(t, Va, r), r !== a.cache && ja(t, [Va], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Oa(t, Va, r))), Gc(e, t, t.pendingProps.children, n), t.child;
			case 30: return t.stateNode === null && (t.stateNode = {
				autoName: null,
				paired: null,
				clones: null,
				ref: null
			}), r = t.pendingProps, r.name != null && r.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : A && ua(t), e !== null && e.memoizedProps.name !== r.name ? t.flags |= 4194816 : tl(e, t), Gc(e, t, r.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function wl(e) {
		e.flags |= 4;
	}
	function Tl(e, t, n, r, i) {
		var a;
		if ((a = !!(e.mode & 32)) && (a = n === null ? Qm(t, r) : Qm(t, r) && (r.src !== n.src || r.srcSet !== n.srcSet)), a) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (of()) e.flags |= 8192;
				else throw po = co, oo;
			}
		} else e.flags &= -16777217;
	}
	function El(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !$m(t)) {
			if (of()) e.flags |= 8192;
			else throw po = co, oo;
		}
	}
	function Dl(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : yt(), e.lanes |= t, Ed |= t);
	}
	function Ol(e, t) {
		if (!A) switch (e.tailMode) {
			case "visible": break;
			case "collapsed":
				for (var n = e.tail, r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
				break;
			default:
				for (t = e.tail, n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
		}
	}
	function kl(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 1206910976, r |= i.flags & 1206910976, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Al(e, t, n) {
		var r = t.pendingProps;
		switch (da(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return kl(t), null;
			case 1: return kl(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), ka(Va), Fe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (xa(t) ? wl(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ca())), kl(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (wl(t), o === null ? (kl(t), Tl(t, a, null, r, n)) : (kl(t), El(t, o))) : o ? o === e.memoizedState ? (kl(t), t.flags &= -16777217) : (wl(t), kl(t), El(t, o)) : (e = e.memoizedProps, e !== r && wl(t), kl(t), Tl(t, a, e, r, n)), null;
			case 27:
				if (Le(t), n = Me.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && wl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return kl(t), t.subtreeFlags &= -33554433, null;
					}
					e = Ae.current, xa(t) ? ya(t, e) : (e = bm(a, r, n), t.stateNode = e, wl(t));
				}
				return kl(t), t.subtreeFlags &= -33554433, null;
			case 5:
				if (Le(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && wl(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return kl(t), t.subtreeFlags &= -33554433, null;
					}
					if (o = Ae.current, xa(t)) ya(t, o);
					else {
						var s = wp(Me.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[jt] = t, o[Mt] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (_p(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && wl(t);
					}
				}
				return kl(t), t.subtreeFlags &= -33554433, Tl(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && wl(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = Me.current, xa(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = pa, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[jt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || gp(e.nodeValue, n)), e || va(t, !0);
					} else e = wp(e).createTextNode(r), e[jt] = t, t.stateNode = e;
				}
				return kl(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = xa(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[jt] = t;
						} else Sa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						kl(t), e = !1;
					} else n = Ca(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (qo(t), t) : (qo(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return kl(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = xa(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[jt] = t;
						} else Sa(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						kl(t), a = !1;
					} else a = Ca(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (qo(t), t) : (qo(t), null);
				}
				return qo(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Dl(t, t.updateQueue), kl(t), null);
			case 4: return Fe(), e === null && op(t.stateNode.containerInfo), t.flags |= 67108864, kl(t), null;
			case 10: return ka(t.type), kl(t), null;
			case 19:
				if (Xo(t), r = t.memoizedState, r === null) return kl(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) Ol(r, !1);
					else {
						if (xd !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = Zo(e), o !== null) {
								for (t.flags |= 128, Ol(r, !1), e = o.updateQueue, t.updateQueue = e, Dl(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) Gi(n, e), n = n.sibling;
								return Yo(t, Jo.current & 1 | 2), A && ca(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && Xe() > Md && (t.flags |= 128, a = !0, Ol(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = Zo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Dl(t, e), Ol(r, !0), r.tail === null && r.tailMode !== "collapsed" && r.tailMode !== "visible" && !o.alternate && !A) return kl(t), null;
						} else 2 * Xe() - r.renderingStartTime > Md && n !== 536870912 && (t.flags |= 128, a = !0, Ol(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				if (r.tail !== null) {
					e = r.tail;
					a: {
						for (n = e; n !== null;) {
							if (n.alternate !== null) {
								n = !1;
								break a;
							}
							n = n.sibling;
						}
						n = !0;
					}
					return r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Xe(), e.sibling = null, o = Jo.current, o = a ? o & 1 | 2 : o & 1, r.tailMode === "visible" || r.tailMode === "collapsed" || !n || A ? Yo(t, o) : (n = o, ke(Vo, t), ke(Jo, n), Ho === null && (Ho = t)), A && ca(t, r.treeForkCount), e;
				}
				return kl(t), null;
			case 22:
			case 23: return qo(t), Bo(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (kl(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : kl(t), n = t.updateQueue, n !== null && Dl(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && Oe(to), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), ka(Va), kl(t), null;
			case 25: return null;
			case 30: return t.flags |= 33554432, kl(t), null;
		}
		throw Error(i(156, t.tag));
	}
	function jl(e, t) {
		switch (da(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return ka(Va), Fe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return Le(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (qo(t), t.alternate === null) throw Error(i(340));
					Sa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (qo(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Sa();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return Xo(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
			case 4: return Fe(), null;
			case 10: return ka(t.type), null;
			case 22:
			case 23: return qo(t), Bo(), e !== null && Oe(to), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return ka(Va), null;
			case 25: return null;
			default: return null;
		}
	}
	function Ml(e, t) {
		switch (da(t), t.tag) {
			case 3:
				ka(Va), Fe();
				break;
			case 26:
			case 27:
			case 5:
				Le(t);
				break;
			case 4:
				Fe();
				break;
			case 31:
				t.memoizedState !== null && qo(t);
				break;
			case 13:
				qo(t);
				break;
			case 19:
				Xo(t);
				break;
			case 10:
				ka(t.type);
				break;
			case 22:
			case 23:
				qo(t), Bo(), e !== null && Oe(to);
				break;
			case 24: ka(Va);
		}
	}
	function Nl(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			kf(t, t.return, e);
		}
	}
	function Pl(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								kf(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			kf(t, t.return, e);
		}
	}
	function Fl(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Fo(t, n);
			} catch (t) {
				kf(e, e.return, t);
			}
		}
	}
	function Il(e, t, n) {
		n.props = Pc(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			kf(e, t, n);
		}
	}
	function Ll(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						var i = e.stateNode, a = Di(e.memoizedProps, i);
						(i.ref === null || i.ref.name !== a) && (i.ref = Up(a)), r = i.ref;
						break;
					case 7:
						if (e.stateNode === null) {
							var o = new Wp(e);
							h(e.child, !1, im, o, void 0, void 0), e.stateNode = o;
						}
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			kf(e, t, n);
		}
	}
	function Rl(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				kf(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				kf(e, t, n);
			}
			else n.current = null;
		}
	}
	function zl(e, t) {
		if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null) for (var n = 0; n < t.length; n++) am(e.stateNode, t[n]);
	}
	function Bl(e) {
		for (var t = e.return; t !== null && (Ul(t) && am(e.stateNode, t.stateNode), !Hl(t));) t = t.return;
	}
	function Vl(e) {
		for (var t = e.return; t !== null && (Ul(t) && om(e.stateNode, t.stateNode), !Hl(t));) t = t.return;
	}
	function Hl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 27;
	}
	function Ul(e) {
		return e && e.tag === 7 && e.stateNode !== null;
	}
	function Wl(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			kf(e, e.return, t);
		}
	}
	function Gl(e, t, n) {
		try {
			var r = e.stateNode;
			yp(r, e.type, n, t), r[Mt] = t;
		} catch (t) {
			kf(e, e.return, t);
		}
	}
	function Kl(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Lp(e.type) || e.tag === 4;
	}
	function ql(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Kl(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Lp(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Jl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(i), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = On)), zl(e, r), tn = !0;
		else if (i !== 4 && (i === 27 && (zl(e, r), r = null, Lp(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null)) for (Jl(e, t, n, r), e = e.sibling; e !== null;) Jl(e, t, n, r), e = e.sibling;
	}
	function Yl(e, t, n, r) {
		var i = e.tag;
		if (i === 5 || i === 6) i = e.stateNode, t ? n.insertBefore(i, t) : n.appendChild(i), zl(e, r), tn = !0;
		else if (i !== 4 && (i === 27 && (zl(e, r), r = null, Lp(e.type) && (n = e.stateNode)), e = e.child, e !== null)) for (Yl(e, t, n, r), e = e.sibling; e !== null;) Yl(e, t, n, r), e = e.sibling;
	}
	function Xl(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			_p(t, r, n), t[jt] = e, t[Mt] = n;
		} catch (t) {
			kf(e, e.return, t);
		}
	}
	var Zl = !1, Ql = null;
	function $l(e) {
		(e.tag === 30 || e.subtreeFlags & 33554432) && (Zl = !0);
	}
	var eu = null;
	function tu() {
		var e = eu;
		return eu = null, e;
	}
	var nu = 0;
	function ru(e, t, n, r, i) {
		return nu = 0, iu(e.child, t, n, r, i);
	}
	function iu(e, t, n, r, i) {
		for (var a = !1; e !== null;) {
			if (e.tag === 5) {
				var o = e.stateNode;
				if (r !== null) {
					var s = B(o);
					r.push(s), s.view && (a = !0);
				} else a || B(o).view && (a = !0);
				Zl = !0, Bp(o, nu === 0 ? t : t + "_" + nu, n), nu++;
			} else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && i || iu(e.child, t, n, r, i) && (a = !0));
			e = e.sibling;
		}
		return a;
	}
	function au(e, t) {
		for (; e !== null;) e.tag === 5 ? Vp(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || au(e.child, t)), e = e.sibling;
	}
	function ou(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if ((e.tag !== 22 || e.memoizedState === null) && (ou(e), e.tag === 30 && e.flags & 18874368 && e.stateNode.paired)) {
				var t = e.memoizedProps;
				if (t.name == null || t.name === "auto") throw Error(i(544));
				var n = t.name;
				t = ki(t.default, t.share), t !== "none" && (ru(e, n, t, null, !1) || au(e.child, !1));
			}
			e = e.sibling;
		}
	}
	function su(e, t) {
		if (e.tag === 30) {
			var n = e.stateNode, r = e.memoizedProps, i = Di(r, n), a = ki(r.default, n.paired ? r.share : r.enter);
			a === "none" ? ou(e) : ru(e, i, a, null, !1) ? (ou(e), n.paired || t || Yd(e, r.onEnter)) : au(e.child, !1);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) su(e, t), e = e.sibling;
		else ou(e);
	}
	function cu(e) {
		if (Ql !== null && Ql.size !== 0) {
			var t = Ql;
			if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
				if (e.tag !== 22 || e.memoizedState === null) {
					if (e.tag === 30 && e.flags & 18874368) {
						var n = e.memoizedProps, r = n.name;
						if (r != null && r !== "auto") {
							var i = t.get(r);
							if (i !== void 0) {
								var a = ki(n.default, n.share);
								if (a !== "none" && (ru(e, r, a, null, !1) ? (a = e.stateNode, i.paired = a, a.paired = i, Yd(e, n.onShare)) : au(e.child, !1)), t.delete(r), t.size === 0) break;
							}
						}
					}
					cu(e);
				}
				e = e.sibling;
			}
		}
	}
	function lu(e) {
		if (e.tag === 30) {
			var t = e.memoizedProps, n = Di(t, e.stateNode), r = Ql === null ? void 0 : Ql.get(n), i = ki(t.default, r === void 0 ? t.exit : t.share);
			i !== "none" && (ru(e, n, i, null, !1) ? r === void 0 ? Yd(e, t.onExit) : (i = e.stateNode, r.paired = i, i.paired = r, Ql.delete(n), Yd(e, t.onShare)) : au(e.child, !1)), Ql !== null && cu(e);
		} else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) lu(e), e = e.sibling;
		else Ql !== null && cu(e);
	}
	function uu(e) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var t = e.memoizedProps, n = Di(t, e.stateNode);
				t = ki(t.default, t.update), e.flags &= -5, t !== "none" && ru(e, n, t, e.memoizedState = [], !1);
			} else e.subtreeFlags & 33554432 && uu(e);
			e = e.sibling;
		}
	}
	function du(e) {
		if (e.subtreeFlags & 18874368) for (e = e.child; e !== null;) {
			if (e.tag !== 22 || e.memoizedState === null) {
				if (e.tag === 30 && e.flags & 18874368) {
					var t = e.stateNode;
					t.paired !== null && (t.paired = null, au(e.child, !1));
				}
				du(e);
			}
			e = e.sibling;
		}
	}
	function fu(e) {
		if (e.tag === 30) e.stateNode.paired = null, au(e.child, !1), du(e);
		else if (e.subtreeFlags & 33554432) for (e = e.child; e !== null;) fu(e), e = e.sibling;
		else du(e);
	}
	function pu(e) {
		for (e = e.child; e !== null;) e.tag === 30 ? au(e.child, !1) : e.subtreeFlags & 33554432 && pu(e), e = e.sibling;
	}
	function mu(e, t, n, r, i, a, o) {
		for (var s = !1; t !== null;) {
			if (t.tag === 5) {
				var c = t.stateNode;
				if (a !== null && nu < a.length) {
					var l = a[nu], u = B(c);
					(l.view || u.view) && (s = !0);
					var d;
					if (d = !(e.flags & 4)) {
						if (u.clip) d = !0;
						else {
							d = l.rect;
							var f = u.rect;
							d = d.y !== f.y || d.x !== f.x || d.height !== f.height || d.width !== f.width;
						}
					}
					d && (e.flags |= 4), u.abs ? u = !l.abs : (l = l.rect, u = u.rect, u = l.height !== u.height || l.width !== u.width), u && (e.flags |= 32);
				} else e.flags |= 32;
				e.flags & 4 && Bp(c, nu === 0 ? n : n + "_" + nu, i), s && e.flags & 4 || (eu === null && (eu = []), eu.push(c, nu === 0 ? r : r + "_" + nu, t.memoizedProps)), nu++;
			} else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o ? e.flags |= t.flags & 32 : mu(e, t.child, n, r, i, a, o) && (s = !0));
			t = t.sibling;
		}
		return s;
	}
	function hu(e, t) {
		for (e = e.child; e !== null;) {
			if (e.tag === 30) {
				var n = e.memoizedProps, r = e.stateNode, i = Di(n, r), a = ki(n.default, n.update);
				if (t) {
					r = r.clones;
					var o = r === null ? null : r.map(V);
				} else o = e.memoizedState, e.memoizedState = null;
				r = e;
				var s = e.child;
				nu = 0, i = mu(r, s, i, i, a, o, !1), e.flags & 4 && i && (t || Yd(e, n.onUpdate));
			} else e.subtreeFlags & 33554432 && hu(e, t);
			e = e.sibling;
		}
	}
	var gu = !1, _u = !1, vu = !1, yu = !1, bu = typeof WeakSet == "function" ? WeakSet : Set, xu = null, Su = !1, Cu = !1, wu = !1, Tu = !1;
	function Eu(e, t, n) {
		if (e = e.containerInfo, Sp = Z, e = ri(e), ii(e)) {
			if ("selectionStart" in e) var r = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				r = (r = e.ownerDocument) && r.defaultView || window;
				var i = r.getSelection && r.getSelection();
				if (i && i.rangeCount !== 0) {
					r = i.anchorNode;
					var a = i.anchorOffset, o = i.focusNode;
					i = i.focusOffset;
					try {
						r.nodeType, o.nodeType;
					} catch {
						r = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== r || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === r && ++u === a && (c = s), p === o && ++d === i && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					r = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else r = null;
			}
			r ||= {
				start: 0,
				end: 0
			};
		} else r = null;
		for (Cp = {
			focusedElem: e,
			selectionRange: r
		}, Z = !1, n = (n & 335544064) === n, xu = t, t = n ? 9270 : 1024; xu !== null;) {
			if (e = xu, n && (r = e.deletions, r !== null)) for (a = 0; a < r.length; a++) n && lu(r[a]);
			if (e.alternate === null && e.flags & 2) n && $l(e), Du(n);
			else {
				if (e.tag === 22) {
					if (r = e.alternate, e.memoizedState !== null) {
						r !== null && r.memoizedState === null && n && lu(r), Du(n);
						continue;
					}
					if (r !== null && r.memoizedState !== null) {
						n && $l(e), Du(n);
						continue;
					}
				}
				r = e.child, (e.subtreeFlags & t) !== 0 && r !== null ? (r.return = e, xu = r) : (n && uu(e), Du(n));
			}
		}
		Ql = null;
	}
	function Du(e) {
		for (; xu !== null;) {
			var t = xu, n = e, r = t.alternate, a = t.flags;
			switch (t.tag) {
				case 0:
				case 11:
				case 15: break;
				case 1:
					if (a & 1024 && r !== null) {
						n = void 0, a = r.memoizedProps, r = r.memoizedState;
						var o = t.stateNode;
						try {
							var s = Pc(t.type, a);
							n = o.getSnapshotBeforeUpdate(s, r), o.__reactInternalSnapshotBeforeUpdate = n;
						} catch (e) {
							kf(t, t.return, e);
						}
					}
					break;
				case 3:
					if (a & 1024) {
						if (r = t.stateNode.containerInfo, n = r.nodeType, n === 9) sm(r);
						else if (n === 1) switch (r.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								sm(r);
								break;
							default: r.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				case 30:
					n && r !== null && (n = Di(r.memoizedProps, r.stateNode), a = t.memoizedProps, a = ki(a.default, a.update), a !== "none" && ru(r, n, a, r.memoizedState = [], !0));
					break;
				default: if (a & 1024) throw Error(i(163));
			}
			if (r = t.sibling, r !== null) {
				r.return = t.return, xu = r;
				break;
			}
			xu = t.return;
		}
	}
	function Ou(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				Ju(e, n), r & 4 && Nl(5, n);
				break;
			case 1:
				if (Ju(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						kf(n, n.return, e);
					}
					else {
						var i = Pc(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							kf(n, n.return, e);
						}
					}
				}
				r & 64 && Fl(n), r & 512 && Ll(n, n.return);
				break;
			case 3:
				if (Ju(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						Fo(e, t);
					} catch (e) {
						kf(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Xl(n);
			case 26:
			case 5:
				Ju(e, n), t === null && r & 4 && Wl(n), r & 512 && Ll(n, n.return);
				break;
			case 12:
				Ju(e, n);
				break;
			case 31:
				Ju(e, n), r & 4 && Lu(e, n);
				break;
			case 13:
				Ju(e, n), r & 4 && Ru(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Nf.bind(null, n), pm(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || gu, !r) {
					var a = t !== null && t.memoizedState !== null || _u;
					t = gu, i = _u, gu = r, (_u = a) && !i ? (r = 2, n.subtreeFlags & 8772 && (r |= 1), Xu(e, n, r)) : Ju(e, n), gu = t, _u = i;
				}
				break;
			case 30:
				Ju(e, n), r & 512 && Ll(n, n.return);
				break;
			case 7: r & 512 && Ll(n, n.return);
			default: Ju(e, n);
		}
	}
	function ku(e, t) {
		for (e = e.child; e !== null;) Au(e, t), e = e.sibling;
	}
	function Au(e, t) {
		switch (e.tag) {
			case 5:
			case 26:
				try {
					var n = e.stateNode;
					if (t) {
						var r = n.style;
						typeof r.setProperty == "function" ? r.setProperty("display", "none", "important") : r.display = "none";
					} else {
						var i = e.stateNode, a = e.memoizedProps.style, o = a != null && a.hasOwnProperty("display") ? a.display : null;
						i.style.display = o == null || typeof o == "boolean" ? "" : ("" + o).trim();
					}
				} catch (t) {
					kf(e, e.return, t);
				}
				ju(e, t);
				break;
			case 6:
				try {
					e.stateNode.nodeValue = t ? "" : e.memoizedProps, tn = !0;
				} catch (t) {
					kf(e, e.return, t);
				}
				break;
			case 18:
				try {
					var s = e.stateNode;
					t ? zp(s, !0) : zp(e.stateNode, !1);
				} catch (t) {
					kf(e, e.return, t);
				}
				break;
			case 22:
			case 23:
				e.memoizedState === null && ku(e, t);
				break;
			default: ku(e, t);
		}
	}
	function ju(e, t) {
		if (e.subtreeFlags & 67108864) for (e = e.child; e !== null;) {
			a: {
				var n = e, r = t;
				switch (n.tag) {
					case 4:
						Au(n, r);
						break a;
					case 22:
						n.memoizedState === null && ju(n, r);
						break a;
					default: ju(n, r);
				}
			}
			e = e.sibling;
		}
	}
	function Mu(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, Mu(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Bt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var Nu = null, Pu = !1;
	function Fu(e, t, n) {
		for (n = n.child; n !== null;) Iu(e, t, n), n = n.sibling;
	}
	function Iu(e, t, n) {
		if (ot && typeof ot.onCommitFiberUnmount == "function") try {
			ot.onCommitFiberUnmount(at, n);
		} catch {}
		switch (n.tag) {
			case 26:
				_u || Rl(n, t), Fu(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !_u && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				_u || Rl(n, t), Vl(n);
				var r = Nu, i = Pu;
				Lp(n.type) && (Nu = n.stateNode, Pu = !1), Fu(e, t, n), xm(n.stateNode, n.type, n.memoizedProps), Nu = r, Pu = i;
				break;
			case 5: _u || Rl(n, t), Vl(n);
			case 6:
				if (n.tag === 6 && Vl(n), r = Nu, i = Pu, Nu = null, Fu(e, t, n), Nu = r, Pu = i, Nu !== null) {
					if (Pu) try {
						(Nu.nodeType === 9 ? Nu.body : Nu.nodeName === "HTML" ? Nu.ownerDocument.body : Nu).removeChild(n.stateNode), tn = !0;
					} catch (e) {
						kf(n, t, e);
					}
					else try {
						Nu.removeChild(n.stateNode), tn = !0;
					} catch (e) {
						kf(n, t, e);
					}
				}
				break;
			case 18:
				Nu !== null && (Pu ? (e = Nu, Rp(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Wh(e)) : Rp(Nu, n.stateNode));
				break;
			case 4:
				r = Nu, i = Pu, Nu = n.stateNode.containerInfo, Pu = !0, Fu(e, t, n), Nu = r, Pu = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Pl(2, n, t), _u || Pl(4, n, t), Fu(e, t, n);
				break;
			case 1:
				_u || (Rl(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Il(n, t, r)), Fu(e, t, n);
				break;
			case 21:
				Fu(e, t, n);
				break;
			case 22:
				_u = (r = _u) || n.memoizedState !== null, Fu(e, t, n), _u = r;
				break;
			case 30:
				Rl(n, t), Fu(e, t, n);
				break;
			case 7:
				_u || Rl(n, t), Fu(e, t, n);
				break;
			default: Fu(e, t, n);
		}
	}
	function Lu(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Wh(e);
			} catch (e) {
				kf(t, t.return, e);
			}
		}
	}
	function Ru(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Wh(e);
		} catch (e) {
			kf(t, t.return, e);
		}
	}
	function zu(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new bu()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new bu()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function Bu(e, t) {
		var n = zu(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = Pf.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function Vu(e, t, n) {
		var r = t.deletions;
		if (r !== null) for (var a = 0; a < r.length; a++) {
			var o = r[a], s = e, c = t, l = c;
			a: for (; l !== null;) {
				switch (l.tag) {
					case 27:
						if (Lp(l.type)) {
							Nu = l.stateNode, Pu = !1;
							break a;
						}
						break;
					case 5:
						Nu = l.stateNode, Pu = !1;
						break a;
					case 3:
					case 4:
						Nu = l.stateNode.containerInfo, Pu = !0;
						break a;
				}
				l = l.return;
			}
			if (Nu === null) throw Error(i(160));
			Iu(s, c, o), Nu = null, Pu = !1, s = o.alternate, s !== null && (s.return = null), o.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) Uu(t, e, n), t = t.sibling;
	}
	var Hu = null;
	function Uu(e, t, n) {
		var r = e.alternate, a = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				if (a & 4 && (r = e.updateQueue, r = r === null ? null : r.events, r !== null)) for (var o = 0; o < r.length; o++) {
					var s = r[o];
					s.ref.impl = s.nextImpl;
				}
				Vu(t, e, n), Wu(e), a & 4 && (Pl(3, e, e.return), Nl(3, e), Pl(5, e, e.return));
				break;
			case 1:
				Vu(t, e, n), Wu(e), a & 512 && (_u || r === null || Rl(r, r.return)), a & 64 && gu && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
				break;
			case 26:
				if (o = Hu, Vu(t, e, n), Wu(e), a & 512 && (_u || r === null || Rl(r, r.return)), a & 4) {
					if (a = r === null ? null : r.memoizedState, n = e.memoizedState, r === null) {
						if (n === null) {
							if (e.stateNode === null) {
								if (gu) e.stateNode = Dp(e.type, e.memoizedProps, t.containerInfo, e);
								else {
									a: {
										t = e.type, n = e.memoizedProps, a = o.ownerDocument || o;
										b: switch (t) {
											case "title":
												r = a.getElementsByTagName("title")[0], (!r || r[Rt] || r[jt] || r.namespaceURI === "http://www.w3.org/2000/svg" || r.hasAttribute("itemprop")) && (r = a.createElement(t), a.head.insertBefore(r, a.querySelector("head > title"))), _p(r, t, n), r[jt] = e, Gt(r), t = r;
												break a;
											case "link":
												if (o = Ym("link", "href", a).get(t + (n.href || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && r.getAttribute("rel") === (n.rel == null ? null : n.rel) && r.getAttribute("title") === (n.title == null ? null : n.title) && r.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
														o.splice(s, 1);
														break b;
													}
												}
												r = a.createElement(t), _p(r, t, n), a.head.appendChild(r);
												break;
											case "meta":
												if (o = Ym("meta", "content", a).get(t + (n.content || ""))) {
													for (s = 0; s < o.length; s++) if (r = o[s], r.getAttribute("content") === (n.content == null ? null : "" + n.content) && r.getAttribute("name") === (n.name == null ? null : n.name) && r.getAttribute("property") === (n.property == null ? null : n.property) && r.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && r.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
														o.splice(s, 1);
														break b;
													}
												}
												r = a.createElement(t), _p(r, t, n), a.head.appendChild(r);
												break;
											default: throw Error(i(468, t));
										}
										r[jt] = e, Gt(r), t = r;
									}
									e.stateNode = t;
								}
							} else gu || Xm(o, e.type, e.stateNode);
						} else e.stateNode = Wm(o, n, e.memoizedProps);
					} else a === n ? n === null && e.stateNode !== null && Gl(e, e.memoizedProps, r.memoizedProps) : (a === null ? (t = r.stateNode, t === null || _u || t.parentNode.removeChild(t)) : a.count--, n === null ? gu || Xm(o, e.type, e.stateNode) : Wm(o, n, e.memoizedProps));
				}
				break;
			case 27:
				Vu(t, e, n), Wu(e), a & 512 && (_u || r === null || Rl(r, r.return)), r !== null && a & 4 && Gl(e, e.memoizedProps, r.memoizedProps);
				break;
			case 5:
				if (o = vu, vu = !1, Vu(t, e, n), vu = o, Wu(e), a & 512 && (_u || r === null || Rl(r, r.return)), e.flags & 32) {
					t = e.stateNode;
					try {
						bn(t, ""), tn = !0;
					} catch (t) {
						kf(e, e.return, t);
					}
				}
				a & 4 && e.stateNode != null && (t = e.memoizedProps, Gl(e, t, r === null ? t : r.memoizedProps)), a & 1024 && (yu = !0);
				break;
			case 6:
				if (Vu(t, e, n), Wu(e), a & 4) {
					if (e.stateNode === null) throw Error(i(162));
					t = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = t, tn = !0;
					} catch (t) {
						kf(e, e.return, t);
					}
				}
				break;
			case 3:
				if (tn = !1, Jm = null, o = Hu, Hu = Tm(t.containerInfo), Vu(t, e, n), Hu = o, Wu(e), a & 4 && r !== null && r.memoizedState.isDehydrated) try {
					Wh(t.containerInfo);
				} catch (t) {
					kf(e, e.return, t);
				}
				yu && (yu = !1, Gu(e)), tn = !1;
				break;
			case 4:
				a = vu, vu = gu, r = nn(), o = Hu, Hu = Tm(e.stateNode.containerInfo), Vu(t, e, n), Wu(e), Hu = o, tn && Cu && (wu = !0), tn = r, vu = a;
				break;
			case 12:
				Vu(t, e, n), Wu(e);
				break;
			case 31:
				Vu(t, e, n), Wu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Bu(e, t)));
				break;
			case 13:
				Vu(t, e, n), Wu(e), e.child.flags & 8192 && e.memoizedState !== null != (r !== null && r.memoizedState !== null) && (Ad = Xe()), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Bu(e, t)));
				break;
			case 22:
				o = e.memoizedState !== null, s = r !== null && r.memoizedState !== null;
				var c = gu, l = _u, u = vu;
				gu = c || o, vu = u || o, _u = l || s, Vu(t, e, n), _u = l, vu = u, gu = c, Wu(e), a & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || r === null || s || gu || _u || (t = s || _u, n = gu, r = _u, gu = o || gu, _u = t, Yu(e, 2), gu = n, _u = r), !o && vu || ku(e, o)), a & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Bu(e, n))));
				break;
			case 19:
				Vu(t, e, n), Wu(e), a & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Bu(e, t)));
				break;
			case 30:
				a & 512 && (_u || r === null || Rl(r, r.return)), a = nn(), o = Cu, s = (n & 335544064) === n, c = e.memoizedProps, Cu = s && ki(c.default, c.update) !== "none", Vu(t, e, n), Wu(e), s && r !== null && tn && (e.flags |= 4), Cu = o, tn = a;
				break;
			case 21: break;
			case 7: a & 512 && (_u || r === null || Rl(r, r.return)), r && r.stateNode !== null && (r.stateNode._fragmentFiber = e);
			default: Vu(t, e, n), Wu(e);
		}
	}
	function Wu(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Kl(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				r = null;
				for (var a = e.return; a !== null;) {
					if (Ul(a)) {
						var o = a.stateNode;
						r === null ? r = [o] : r.push(o);
					}
					if (Hl(a)) break;
					a = a.return;
				}
				var s = r;
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var c = n.stateNode;
						Yl(e, ql(e), c, s);
						break;
					case 5:
						var l = n.stateNode;
						n.flags & 32 && (bn(l, ""), n.flags &= -33), Yl(e, ql(e), l, s);
						break;
					case 3:
					case 4:
						var u = n.stateNode.containerInfo;
						Jl(e, ql(e), u, s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				kf(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function Gu(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			Gu(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Z = !0, t.reset(), Z = !1), e = e.sibling;
		}
	}
	function Ku(e, t) {
		if (t.subtreeFlags & 9270) for (t = t.child; t !== null;) qu(t, e), t = t.sibling;
		else hu(t, !1);
	}
	function qu(e, t) {
		var n = e.alternate;
		if (n === null) su(e, !1);
		else switch (e.tag) {
			case 3:
				if (Tu = Su = !1, tu(), Ku(t, e), !Su && !wu) {
					if (e = eu, e !== null) for (var r = 0; r < e.length; r += 3) {
						n = e[r];
						var i = e[r + 1];
						Vp(n, e[r + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate({
							opacity: [0, 0],
							pointerEvents: ["none", "none"]
						}, {
							duration: 0,
							fill: "forwards",
							pseudoElement: "::view-transition-group(" + i + ")"
						});
					}
					e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate({
						opacity: [0, 0],
						pointerEvents: ["none", "none"]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition-group(root)"
					}), e.animate({
						width: [0, 0],
						height: [0, 0]
					}, {
						duration: 0,
						fill: "forwards",
						pseudoElement: "::view-transition"
					})), Tu = !0;
				}
				eu = null;
				break;
			case 5:
				Ku(t, e);
				break;
			case 4:
				r = Su, Su = !1, Ku(t, e), Su && (wu = !0), Su = r;
				break;
			case 22:
				e.memoizedState === null && (n.memoizedState === null ? Ku(t, e) : su(e, !1));
				break;
			case 30:
				r = Su, i = tu(), Su = !1, Ku(t, e), Su && (e.flags |= 4);
				var a = e.memoizedProps, o = e.stateNode;
				t = Di(a, o), o = Di(n.memoizedProps, o);
				var s = ki(a.default, a.update);
				s === "none" ? t = !1 : (a = n.memoizedState, n.memoizedState = null, n = e.child, nu = 0, t = mu(e, n, t, o, s, a, !0), nu !== (a === null ? 0 : a.length) && (e.flags |= 32)), e.flags & 4 && t ? (Yd(e, e.memoizedProps.onUpdate), eu = i) : i !== null && (i.push.apply(i, eu), eu = i), Su = e.flags & 32 ? !0 : r;
				break;
			default: Ku(t, e);
		}
	}
	function Ju(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) Ou(e, t.alternate, t), t = t.sibling;
	}
	function Yu(e, t) {
		for (e = e.child; e !== null;) {
			var n = e, r = t;
			switch (n.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Pl(4, n, n.return), Yu(n, r);
					break;
				case 1:
					Rl(n, n.return);
					var i = n.stateNode;
					typeof i.componentWillUnmount == "function" && Il(n, n.return, i), Yu(n, r);
					break;
				case 27: r & 2 && xm(n.stateNode, n.type, n.memoizedProps);
				case 5:
					Rl(n, n.return), n.tag !== 5 && n.tag !== 27 || Vl(n), Yu(n, r);
					break;
				case 6:
					Vl(n);
					break;
				case 26:
					Rl(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || _u || i.parentNode.removeChild(i), Yu(n, r);
					break;
				case 22:
					n.memoizedState === null && Yu(n, r);
					break;
				case 30:
					Rl(n, n.return), Yu(n, r);
					break;
				case 7: Rl(n, n.return);
				default: Yu(n, r);
			}
			e = e.sibling;
		}
	}
	function Xu(e, t, n) {
		for (n = t.subtreeFlags & 8772 ? n : n & -2, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags, s = !!(n & 1);
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Xu(i, a, n), Nl(4, a);
					break;
				case 1:
					if (Xu(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						kf(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var c = r.stateNode;
						try {
							var l = i.shared.hiddenCallbacks;
							if (l !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < l.length; i++) Po(l[i], c);
						} catch (e) {
							kf(r, r.return, e);
						}
					}
					s && o & 64 && Fl(a), Ll(a, a.return);
					break;
				case 27: n & 2 && Xl(a);
				case 5:
					a.tag !== 5 && a.tag !== 27 || Bl(a), Xu(i, a, n), s && r === null && o & 4 && Wl(a), Ll(a, a.return);
					break;
				case 6:
					Bl(a);
					break;
				case 26:
					c = a.stateNode, a.memoizedState !== null || c === null || gu || Xm(Tm(c.ownerDocument), a.type, c), Xu(i, a, n), s && r === null && o & 4 && Wl(a), Ll(a, a.return);
					break;
				case 12:
					Xu(i, a, n);
					break;
				case 31:
					Xu(i, a, n), s && o & 4 && Lu(i, a);
					break;
				case 13:
					Xu(i, a, n), s && o & 4 && Ru(i, a);
					break;
				case 22:
					a.memoizedState === null && Xu(i, a, n), Ll(a, a.return);
					break;
				case 30:
					Xu(i, a, n), Ll(a, a.return);
					break;
				case 7: Ll(a, a.return);
				default: Xu(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Zu(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ua(n));
	}
	function Qu(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ua(e));
	}
	function $u(e, t, n, r) {
		var i = (n & 335544064) === n;
		if (t.subtreeFlags & (i ? 10262 : 10256)) for (t = t.child; t !== null;) ed(e, t, n, r), t = t.sibling;
		else i && pu(t);
	}
	function ed(e, t, n, r) {
		var i = (n & 335544064) === n;
		i && t.alternate === null && t.return !== null && t.return.alternate !== null && fu(t);
		var a = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				$u(e, t, n, r), a & 2048 && Nl(9, t);
				break;
			case 1:
				$u(e, t, n, r);
				break;
			case 3:
				$u(e, t, n, r), i && Tu && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), a & 2048 && (a = null, t.alternate !== null && (a = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== a && (t.refCount++, a != null && Ua(a)));
				break;
			case 12:
				if (a & 2048) {
					$u(e, t, n, r), a = t.stateNode;
					try {
						var o = t.memoizedProps, s = o.id, c = o.onPostCommit;
						typeof c == "function" && c(s, t.alternate === null ? "mount" : "update", a.passiveEffectDuration, -0);
					} catch (e) {
						kf(t, t.return, e);
					}
				} else $u(e, t, n, r);
				break;
			case 31:
				$u(e, t, n, r);
				break;
			case 13:
				$u(e, t, n, r);
				break;
			case 23: break;
			case 22:
				o = t.stateNode, s = t.alternate, t.memoizedState === null ? (i && s !== null && s.memoizedState !== null && fu(t), o._visibility & 2 ? $u(e, t, n, r) : (o._visibility |= 2, td(e, t, n, r, !!(t.subtreeFlags & 10256) || !1))) : (i && s !== null && s.memoizedState === null && fu(s), o._visibility & 2 ? $u(e, t, n, r) : N(e, t)), a & 2048 && Zu(s, t);
				break;
			case 24:
				$u(e, t, n, r), a & 2048 && Qu(t.alternate, t);
				break;
			case 30:
				i && (a = t.alternate, a !== null && (au(a.child, !0), au(t.child, !0))), $u(e, t, n, r);
				break;
			default: $u(e, t, n, r);
		}
	}
	function td(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					td(a, o, s, c, i), Nl(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, td(a, o, s, c, i)) : u._visibility & 2 ? td(a, o, s, c, i) : N(a, o), i && l & 2048 && Zu(o.alternate, o);
					break;
				case 24:
					td(a, o, s, c, i), i && l & 2048 && Qu(o.alternate, o);
					break;
				default: td(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function N(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					N(n, r), i & 2048 && Zu(r.alternate, r);
					break;
				case 24:
					N(n, r), i & 2048 && Qu(r.alternate, r);
					break;
				default: N(n, r);
			}
			t = t.sibling;
		}
	}
	var nd = 8192;
	function rd(e, t, n) {
		if (e.subtreeFlags & nd) for (e = e.child; e !== null;) id(e, t, n), e = e.sibling;
	}
	function id(e, t, n) {
		switch (e.tag) {
			case 26:
				rd(e, t, n), e.flags & nd && (e.memoizedState === null ? (e = e.stateNode, (t & 335544128) === t && th(n, e)) : X(n, Hu, e.memoizedState, e.memoizedProps));
				break;
			case 5:
				rd(e, t, n), e.flags & nd && (e = e.stateNode, (t & 335544128) === t && th(n, e));
				break;
			case 3:
			case 4:
				var r = Hu;
				Hu = Tm(e.stateNode.containerInfo), rd(e, t, n), Hu = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = nd, nd = 16777216, rd(e, t, n), nd = r) : rd(e, t, n));
				break;
			case 30:
				if ((e.flags & nd) !== 0 && (r = e.memoizedProps.name, r != null && r !== "auto")) {
					var i = e.stateNode;
					i.paired = null, Ql === null && (Ql = /* @__PURE__ */ new Map()), Ql.set(r, i);
				}
				rd(e, t, n);
				break;
			default: rd(e, t, n);
		}
	}
	function ad(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function od(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				xu = r, ld(r, e);
			}
			ad(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) sd(e), e = e.sibling;
	}
	function sd(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				od(e), e.flags & 2048 && Pl(9, e, e.return);
				break;
			case 3:
				od(e);
				break;
			case 12:
				od(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, cd(e)) : od(e);
				break;
			default: od(e);
		}
	}
	function cd(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				xu = r, ld(r, e);
			}
			ad(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Pl(8, t, t.return), cd(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, cd(t));
					break;
				default: cd(t);
			}
			e = e.sibling;
		}
	}
	function ld(e, t) {
		for (; xu !== null;) {
			var n = xu;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Pl(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: Ua(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, xu = r;
			else a: for (n = e; xu !== null;) {
				r = xu;
				var i = r.sibling, a = r.return;
				if (Mu(r), r === n) {
					xu = null;
					break a;
				}
				if (i !== null) {
					i.return = a, xu = i;
					break a;
				}
				xu = a;
			}
		}
	}
	var ud = {
		getCacheForType: function(e) {
			var t = Fa(Va), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Fa(Va).controller.signal;
		}
	}, dd = typeof WeakMap == "function" ? WeakMap : Map, fd = 0, pd = null, P = null, md = 0, hd = 0, gd = null, _d = !1, vd = !1, yd = !1, bd = 0, xd = 0, Sd = 0, Cd = 0, wd = 0, Td = 0, Ed = 0, Dd = null, Od = null, kd = !1, Ad = 0, jd = 0, Md = Infinity, Nd = null, Pd = null, Fd = 0, Id = null, Ld = null, Rd = 0, zd = 0, Bd = null, Vd = null, Hd = null, Ud = null, Wd = null, Gd = 0, Kd = null;
	function qd() {
		return fd & 2 && md !== 0 ? md & -md : D.T === null ? Ot() : Yf();
	}
	function Jd() {
		if (Td === 0) {
			if (!(md & 536870912) || A) {
				var e = ft;
				ft <<= 1, !(ft & 3932160) && (ft = 262144), Td = e;
			} else Td = 536870912;
		}
		return e = Vo.current, e !== null && (e.flags |= 32), Td;
	}
	function Yd(e, t) {
		if (t != null) {
			var n = e.stateNode, r = n.ref;
			r === null && (r = n.ref = Up(Di(e.memoizedProps, n))), Ud === null && (Ud = []), Ud.push(t.bind(null, r));
		}
	}
	function Xd(e, t, n) {
		(e === pd && (hd === 2 || hd === 9) || e.cancelPendingCommit !== null) && (rf(e, 0), ef(e, md, Td, !1)), xt(e, n), (!(fd & 2) || e !== pd) && (e === pd && (!(fd & 2) && (Cd |= n), xd === 4 && ef(e, md, Td, !1)), Hf(e));
	}
	function Zd(e, t, n) {
		if (fd & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || gt(e, t), a = r ? ff(e, t) : uf(e, t, !0), o = r;
		do {
			if (a === 0) {
				vd && !r && ef(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !$d(n)) {
				a = uf(e, t, !1), o = !1;
				continue;
			}
			if (a === 2) {
				if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
				else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
				if (s !== 0) {
					t = s;
					a: {
						var c = e;
						a = Dd;
						var l = c.current.memoizedState.isDehydrated;
						if (l && (rf(c, s).flags |= 256), s = uf(c, s, !1), s !== 2 && s !== 6) {
							if (yd && !l) {
								c.errorRecoveryDisabledLanes |= o, Cd |= o, a = 4;
								break a;
							}
							o = Od, Od = a, o !== null && (Od === null ? Od = o : Od.push.apply(Od, o));
						}
						a = s;
					}
					if (o = !1, a !== 2) continue;
				}
			}
			if (a === 1) {
				rf(e, 0), ef(e, t, 0, !0);
				break;
			}
			a: {
				switch (r = e, o = a, o) {
					case 0:
					case 1: throw Error(i(345));
					case 4: if ((t & 4194048) !== t && (t & 62914560) !== t) break;
					case 6:
						ef(r, t, Td, !_d);
						break a;
					case 2:
						Od = null;
						break;
					case 3:
					case 5: break;
					default: throw Error(i(329));
				}
				if ((t & 62914560) === t && (a = Ad + 300 - Xe(), 10 < a)) {
					if (ef(r, t, Td, !_d), ht(r, 0, !0) !== 0) break a;
					Rd = t, r.timeoutHandle = jp(Qd.bind(null, r, n, Od, Nd, kd, t, Td, Cd, Ed, _d, o, "Throttled", -0, 0), a);
					break a;
				}
				Qd(r, n, Od, Nd, kd, t, Td, Cd, Ed, _d, o, null, -0, 0);
			}
			break;
		} while (1);
		Hf(e);
	}
	function Qd(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		e.timeoutHandle = -1;
		var m = t.subtreeFlags, h = (a & 335544064) === a;
		if (d = null, (h || m & 8192 || (m & 16785408) == 16785408) && (d = {
			stylesheets: null,
			count: 0,
			imgCount: 0,
			imgBytes: 0,
			suspenseyImages: [],
			waitingForImages: !0,
			waitingForViewTransition: !1,
			unsuspend: On
		}, Ql = null, id(t, a, d), h && (m = d, h = e.containerInfo, h = (h.nodeType === 9 ? h : h.ownerDocument).__reactViewTransition, h != null && (m.count++, m.waitingForViewTransition = !0, m = ah.bind(m), h.finished.then(m, m))), m = (a & 62914560) === a ? Ad - Xe() : (a & 4194048) === a ? jd - Xe() : 0, m = rh(d, m), m !== null)) {
			Rd = a, e.cancelPendingCommit = m(F.bind(null, e, t, a, n, r, i, o, s, c, l, u, d, null, f, p)), ef(e, a, o, !l);
			return;
		}
		F(e, t, a, n, r, i, o, s, c, l, u, d);
	}
	function $d(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!Zr(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function ef(e, t, n, r) {
		t = _t(e, t), t &= ~wd, t &= ~Cd, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - ct(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && Ct(e, n, t);
	}
	function tf() {
		return fd & 6 ? !0 : (Uf(0, !1), !1);
	}
	function nf() {
		if (P !== null) {
			if (hd === 0) var e = P.return;
			else e = P, Da = Ea = null, gs(e), go = null, _o = 0, e = P;
			for (; e !== null;) Ml(e.alternate, e), e = e.return;
			P = null;
		}
	}
	function rf(e, t) {
		var n = e.timeoutHandle;
		return n !== -1 && (e.timeoutHandle = -1, Mp(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), Rd = 0, nf(), pd = e, P = n = Wi(e.current, null), md = t, hd = 0, gd = null, _d = !1, vd = gt(e, t), yd = !1, Ed = Td = wd = Cd = Sd = xd = 0, Od = Dd = null, kd = !1, bd = _t(e, t), Pi(), n;
	}
	function af(e, t) {
		j = null, D.H = Ec, t === ao || t === so ? (t = mo(), hd = 3) : t === oo ? (t = mo(), hd = 4) : hd = t === Uc ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, gd = t, P === null && (xd = 1, Rc(e, Qi(t, e.current)));
	}
	function of() {
		var e = Vo.current;
		return e === null ? !0 : (md & 4194048) === md ? Ho === null : (md & 62914560) === md || md & 536870912 ? e === Ho : !1;
	}
	function sf() {
		var e = D.H;
		return D.H = Ec, e === null ? Ec : e;
	}
	function cf() {
		var e = D.A;
		return D.A = ud, e;
	}
	function lf() {
		xd = 4, _d || (md & 4194048) !== md && Vo.current !== null || (vd = !0), !(Sd & 134217727) && !(Cd & 134217727) || pd === null || ef(pd, md, Td, !1);
	}
	function uf(e, t, n) {
		var r = fd;
		fd |= 2;
		var i = sf(), a = cf();
		(pd !== e || md !== t) && (Nd = null, rf(e, t)), t = !1;
		var o = xd;
		a: do
			try {
				if (hd !== 0 && P !== null) {
					var s = P, c = gd;
					switch (hd) {
						case 8:
							nf(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							Vo.current === null && (t = !0);
							var l = hd;
							if (hd = 0, gd = null, gf(e, s, c, l), n && vd) {
								o = 0;
								break a;
							}
							break;
						default: l = hd, hd = 0, gd = null, gf(e, s, c, l);
					}
				}
				df(), o = xd;
				break;
			} catch (t) {
				af(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Da = Ea = null, fd = r, D.H = i, D.A = a, P === null && (pd = null, md = 0, Pi()), o;
	}
	function df() {
		for (; P !== null;) mf(P);
	}
	function ff(e, t) {
		var n = fd;
		fd |= 2;
		var r = sf(), a = cf();
		pd !== e || md !== t ? (Nd = null, Md = Xe() + 500, rf(e, t)) : vd = gt(e, t);
		a: do
			try {
				if (hd !== 0 && P !== null) {
					t = P;
					var o = gd;
					b: switch (hd) {
						case 1:
							hd = 0, gd = null, gf(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (lo(o)) {
								hd = 0, gd = null, hf(t);
								break;
							}
							t = function() {
								hd !== 2 && hd !== 9 || pd !== e || (hd = 7), Hf(e);
							}, o.then(t, t);
							break a;
						case 3:
							hd = 7;
							break a;
						case 4:
							hd = 5;
							break a;
						case 7:
							lo(o) ? (hd = 0, gd = null, hf(t)) : (hd = 0, gd = null, gf(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (P.tag) {
								case 26: s = P.memoizedState;
								case 5:
								case 27:
									var c = P;
									if (s ? $m(s) : c.stateNode.complete) {
										hd = 0, gd = null;
										var l = c.sibling;
										if (l !== null) P = l;
										else {
											var u = c.return;
											u === null ? P = null : (P = u, _f(u));
										}
										break b;
									}
							}
							hd = 0, gd = null, gf(e, t, o, 5);
							break;
						case 6:
							hd = 0, gd = null, gf(e, t, o, 6);
							break;
						case 8:
							nf(), xd = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				pf();
				break;
			} catch (t) {
				af(e, t);
			}
		while (1);
		return Da = Ea = null, D.H = r, D.A = a, fd = n, P === null ? (pd = null, md = 0, Pi(), xd) : 0;
	}
	function pf() {
		for (; P !== null && !Je();) mf(P);
	}
	function mf(e) {
		var t = Cl(e.alternate, e, bd);
		e.memoizedProps = e.pendingProps, t === null ? _f(e) : P = t;
	}
	function hf(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = rl(n, t, t.pendingProps, t.type, void 0, md);
				break;
			case 11:
				t = rl(n, t, t.pendingProps, t.type.render, t.ref, md);
				break;
			case 5:
				gs(t);
				var r = t;
				r === pa && (A ? (ba(r), r.tag === 5 && r.stateNode != null && (ma = r.stateNode)) : (ba(r), A = !0));
			default: Ml(n, t), t = P = Gi(t, bd), t = Cl(n, t, bd);
		}
		e.memoizedProps = e.pendingProps, t === null ? _f(e) : P = t;
	}
	function gf(e, t, n, r) {
		Da = Ea = null, gs(t), go = null, _o = 0;
		var i = t.return;
		try {
			if (Hc(e, i, t, n, md)) {
				xd = 1, Rc(e, Qi(n, e.current)), P = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw P = i, t;
			xd = 1, Rc(e, Qi(n, e.current)), P = null;
			return;
		}
		t.flags & 32768 ? (A || r === 1 ? e = !0 : vd || md & 536870912 ? e = !1 : (_d = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Vo.current, r !== null && r.tag === 13 && (r.flags |= 16384))), vf(t, e)) : _f(t);
	}
	function _f(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				vf(t, _d);
				return;
			}
			e = t.return;
			var n = Al(t.alternate, t, bd);
			if (n !== null) {
				P = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				P = t;
				return;
			}
			P = t = e;
		} while (t !== null);
		xd === 0 && (xd = 5);
	}
	function vf(e, t) {
		do {
			var n = jl(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, P = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				P = e;
				return;
			}
			P = e = n;
		} while (e !== null);
		xd = 6, P = null;
	}
	function F(e, t, n, r, a, o, s, c, l, u, d, f) {
		e.cancelPendingCommit = null;
		do
			Ef();
		while (Fd !== 0);
		if (fd & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			e === pd && (P = pd = null, md = 0), Ld = t, Id = e, Rd = n, Bd = a, Vd = r, yf(e, t, n, s, c, l, f);
		}
	}
	function yf(e, t, n, r, i, a, o) {
		var s = t.lanes | t.childLanes;
		if (zd = s, s |= Ni, St(e, n, s, r, i, a), Ud = null, (n & 335544064) === n ? (Wd = Ka(e), r = 10262) : (Wd = null, r = 10256), (t.subtreeFlags & r) !== 0 || (t.flags & r) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Ff(et, function() {
			return Df(), null;
		})) : (e.callbackNode = null, e.callbackPriority = 0), Zl = !1, r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
			r = D.T, D.T = null, i = O.p, O.p = 2, a = fd, fd |= 4;
			try {
				Eu(e, t, n);
			} finally {
				fd = a, O.p = i, D.T = r;
			}
		}
		Fd = 1, Zl ? Hd = Hp(o, e.containerInfo, Wd, Sf, Cf, xf, wf, Df, bf, null, null) : (Sf(), Cf(), wf());
	}
	function bf(e) {
		if (Fd !== 0) {
			var t = Id.onRecoverableError;
			t(e, { componentStack: null });
		}
	}
	function xf() {
		Fd === 3 && (Fd = 0, qu(Ld, Id), Fd = 4);
	}
	function Sf() {
		if (Fd === 1) {
			Fd = 0;
			var e = Id, t = Ld, n = Rd, r = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || r) {
				r = D.T, D.T = null;
				var i = O.p;
				O.p = 2;
				var a = fd;
				fd |= 4;
				try {
					Cu = wu = !1, Uu(t, e, n), n = Cp;
					var o = ri(e.containerInfo), s = n.focusedElem, c = n.selectionRange;
					if (o !== s && s && s.ownerDocument && ni(s.ownerDocument.documentElement, s)) {
						if (c !== null && ii(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = ti(s, h), v = ti(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					Z = !!Sp, Cp = Sp = null;
				} finally {
					fd = a, O.p = i, D.T = r;
				}
			}
			e.current = t, Fd = 2;
		}
	}
	function Cf() {
		if (Fd === 2) {
			Fd = 0;
			var e = Id, t = Ld, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = D.T, D.T = null;
				var r = O.p;
				O.p = 2;
				var i = fd;
				fd |= 4;
				try {
					Ou(e, t.alternate, t);
				} finally {
					fd = i, O.p = r, D.T = n;
				}
			}
			Fd = 3;
		}
	}
	function wf() {
		if (Fd === 4 || Fd === 3) {
			Fd = 0;
			var e = Hd;
			Hd = null, Ye();
			var t = Id, n = Ld, r = Rd, i = Vd, a = (r & 335544064) === r ? 10262 : 10256;
			if ((n.subtreeFlags & a) !== 0 || (n.flags & a) !== 0 ? Fd = 5 : (Fd = 0, Ld = Id = null, Tf(t, t.pendingLanes)), a = t.pendingLanes, a === 0 && (Pd = null), Dt(r), n = n.stateNode, ot && typeof ot.onCommitFiberRoot == "function") try {
				ot.onCommitFiberRoot(at, n, void 0, (n.current.flags & 128) == 128);
			} catch {}
			if (i !== null) {
				n = D.T, a = O.p, O.p = 2, D.T = null;
				try {
					for (var o = t.onRecoverableError, s = 0; s < i.length; s++) {
						var c = i[s];
						o(c.value, { componentStack: c.stack });
					}
				} finally {
					D.T = n, O.p = a;
				}
			}
			if (i = Ud, o = Wd, Wd = null, i !== null && (Ud = null, o === null && (o = []), e !== null)) for (c = 0; c < i.length; c++) n = (0, i[c])(o), n !== void 0 && e.finished.finally(n);
			Rd & 3 && Ef(), Hf(t), a = t.pendingLanes, r & 261930 && a & 42 ? t === Kd ? Gd++ : (Gd = 0, Kd = t) : (Gd = 0, Kd = null), Uf(0, !1);
		}
	}
	function Tf(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ua(t)));
	}
	function Ef() {
		return Hd !== null && (Hd.skipTransition(), Hd = null), Sf(), Cf(), wf(), Df();
	}
	function Df() {
		if (Fd !== 5) return !1;
		var e = Id, t = zd;
		zd = 0;
		var n = Dt(Rd), r = D.T, a = O.p;
		try {
			O.p = 32 > n ? 32 : n, D.T = null, n = Bd, Bd = null;
			var o = Id, s = Rd;
			if (Fd = 0, Ld = Id = null, Rd = 0, fd & 6) throw Error(i(331));
			var c = fd;
			if (fd |= 4, sd(o.current), ed(o, o.current, s, n), fd = c, Uf(0, !1), ot && typeof ot.onPostCommitFiberRoot == "function") try {
				ot.onPostCommitFiberRoot(at, o);
			} catch {}
			return !0;
		} finally {
			O.p = a, D.T = r, Tf(e, t);
		}
	}
	function Of(e, t, n) {
		t = Qi(n, t), t = Bc(e.stateNode, t, 2), e = Oo(e, t, 2), e !== null && (xt(e, 2), Hf(e));
	}
	function kf(e, t, n) {
		if (e.tag === 3) Of(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Of(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Pd === null || !Pd.has(r))) {
					e = Qi(n, e), n = M(2), r = Oo(t, n, 2), r !== null && (Vc(n, r, t, e), xt(r, 2), Hf(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Af(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new dd();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (yd = !0, i.add(n), e = jf.bind(null, e, t, n), t.then(e, e));
	}
	function jf(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, pd === e && (md & n) === n && (xd === 4 || xd === 3 && (md & 62914560) === md && 300 > Xe() - Ad ? fd & 2 ? wd |= n : rf(e, 0) : wd |= n, Ed === md && (Ed = 0)), Hf(e);
	}
	function Mf(e, t) {
		t === 0 && (t = yt()), e = Li(e, t), e !== null && (xt(e, t), Hf(e));
	}
	function Nf(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), Mf(e, n);
	}
	function Pf(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), Mf(e, n);
	}
	function Ff(e, t) {
		return Ke(e, t);
	}
	var If = null, Lf = null, Rf = !1, zf = !1, Bf = !1, Vf = 0;
	function Hf(e) {
		e !== Lf && e.next === null && (Lf === null ? If = Lf = e : Lf = Lf.next = e), zf = !0, Rf || (Rf = !0, I());
	}
	function Uf(e, t) {
		if (!Bf && zf) {
			Bf = !0;
			do
				for (var n = !1, r = If; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - ct(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, Jf(r, a));
						} else a = md, a = ht(r, r === pd ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || gt(r, a) || (n = !0, Jf(r, a));
					}
					r = r.next;
				}
			while (n);
			Bf = !1;
		}
	}
	function Wf() {
		Gf();
	}
	function Gf() {
		zf = Rf = !1;
		var e = 0;
		Vf !== 0 && Ap() && (e = Vf);
		for (var t = Xe(), n = null, r = If; r !== null;) {
			var i = r.next, a = Kf(r, t);
			a === 0 ? (r.next = null, n === null ? If = i : n.next = i, i === null && (Lf = n)) : (n = r, (e !== 0 || a & 3) && (zf = !0)), r = i;
		}
		Fd !== 0 && Fd !== 5 || Uf(e, !1), Vf !== 0 && (Vf = 0);
	}
	function Kf(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - ct(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = vt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = pd, n = md, n = ht(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (hd === 2 || hd === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && qe(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || gt(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && qe(r), Dt(n)) {
				case 2:
				case 8:
					n = $e;
					break;
				case 32:
					n = et;
					break;
				case 268435456:
					n = nt;
					break;
				default: n = et;
			}
			return r = qf.bind(null, e), n = Ke(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && qe(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function qf(e, t) {
		if (Fd !== 0 && Fd !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Ef() && e.callbackNode !== n) return null;
		var r = md;
		return r = ht(e, e === pd ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (Zd(e, r, t), Kf(e, Xe()), e.callbackNode != null && e.callbackNode === n ? qf.bind(null, e) : null);
	}
	function Jf(e, t) {
		if (Ef()) return null;
		Zd(e, t, !0);
	}
	function I() {
		Fp(function() {
			fd & 6 ? Ke(Qe, Wf) : Gf();
		});
	}
	function Yf() {
		if (Vf === 0) {
			var e = Ya;
			e === 0 && (e = k, k <<= 1, !(k & 261888) && (k = 256)), Vf = e;
		}
		return Vf;
	}
	function Xf(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Dn(e);
	}
	function Zf(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = Xf((i[Mt] || null).action), o = r.submitter;
			o && (t = (t = o[Mt] || null) ? Xf(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new Yn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (Vf !== 0) {
								var e = new FormData(i, o);
								fc(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = new FormData(i, o), fc(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var Qf = 0; Qf < wi.length; Qf++) {
		var $f = wi[Qf];
		Ti($f.toLowerCase(), "on" + ($f[0].toUpperCase() + $f.slice(1)));
	}
	Ti(gi, "onAnimationEnd"), Ti(_i, "onAnimationIteration"), Ti(vi, "onAnimationStart"), Ti("dblclick", "onDoubleClick"), Ti("focusin", "onFocus"), Ti("focusout", "onBlur"), Ti(yi, "onTransitionRun"), Ti(bi, "onTransitionStart"), Ti(xi, "onTransitionCancel"), Ti(Si, "onTransitionEnd"), Xt("onMouseEnter", ["mouseout", "mouseover"]), Xt("onMouseLeave", ["mouseout", "mouseover"]), Xt("onPointerEnter", ["pointerout", "pointerover"]), Xt("onPointerLeave", ["pointerout", "pointerover"]), Yt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Yt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Yt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), Yt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Yt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Yt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var ep = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), tp = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ep));
	function np(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Ai(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Ai(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function rp(e, t) {
		var n = t[Pt];
		n === void 0 && (n = t[Pt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (sp(t, e, 2, !1), n.add(r));
	}
	function ip(e, t, n) {
		var r = 0;
		t && (r |= 4), sp(n, e, r, t);
	}
	var ap = "_reactListening" + Math.random().toString(36).slice(2);
	function op(e) {
		if (!e[ap]) {
			e[ap] = !0, qt.forEach(function(t) {
				t !== "selectionchange" && (tp.has(t) || ip(t, !1, e), ip(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[ap] || (t[ap] = !0, ip("selectionchange", !1, t));
		}
	}
	function sp(e, t, n, r) {
		switch (Th(t)) {
			case 2:
				var i = yh;
				break;
			case 8:
				i = bh;
				break;
			default: i = xh;
		}
		n = i.bind(null, t, n, e), i = void 0, !Rn || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function cp(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = Vt(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		Fn(function() {
			var r = a, i = An(n), s = [];
			a: {
				var c = Ci.get(e);
				if (c !== void 0) {
					var l = Yn, u = e;
					switch (e) {
						case "keypress": if (Wn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = pr;
							break;
						case "focusin":
							u = "focus", l = ir;
							break;
						case "focusout":
							u = "blur", l = ir;
							break;
						case "beforeblur":
						case "afterblur":
							l = ir;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = nr;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = rr;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = gr;
							break;
						case gi:
						case _i:
						case vi:
							l = ar;
							break;
						case Si:
							l = _r;
							break;
						case "scroll":
						case "scrollend":
							l = Zn;
							break;
						case "wheel":
							l = vr;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = or;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = mr;
							break;
						case "submit":
							l = hr;
							break;
						case "toggle":
						case "beforetoggle": l = yr;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = In(m, p), g != null && d.push(lp(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (l = e === "mouseover" || e === "pointerover", c = e === "mouseout" || e === "pointerout", l && n !== kn && (u = n.relatedTarget || n.fromElement) && (Vt(u) || u[Nt])) break a;
					(c || l) && (u = i.window === i ? i : (l = i.ownerDocument) ? l.defaultView || l.parentWindow : window, c ? (l = n.relatedTarget || n.toElement, c = r, l = l ? Vt(l) : null, l !== null && (f = o(l), d = l.tag, l !== f || d !== 5 && d !== 27 && d !== 6) && (l = null)) : (c = null, l = r), c !== l && (d = nr, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = mr, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = c == null ? u : Ut(c), h = l == null ? u : Ut(l), u = new d(g, m + "leave", c, n, i), u.target = f, u.relatedTarget = h, g = null, Vt(i) === r && (d = new d(p, m + "enter", l, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, d = c && l ? T(c, l, dp) : null, c !== null && fp(s, u, c, d, !1), l !== null && f !== null && fp(s, f, l, d, !0)));
				}
				a: {
					if (c = r ? Ut(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var _ = zr;
					else if (Nr(c)) {
						if (Br) _ = Yr;
						else {
							_ = qr;
							var v = Kr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && wn(r.elementType) && (_ = zr) : _ = Jr;
					if (_ &&= _(e, r)) {
						Pr(s, _, n, i);
						break a;
					}
					v && v(e, c, r);
				}
				switch (v = r ? Ut(r) : window, e) {
					case "focusin":
						(Nr(v) || v.contentEditable === "true") && (oi = v, si = r, ci = null);
						break;
					case "focusout":
						ci = si = oi = null;
						break;
					case "mousedown":
						li = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						li = !1, ui(s, n, i);
						break;
					case "selectionchange": if (ai) break;
					case "keydown":
					case "keyup": ui(s, n, i);
				}
				var y;
				if (xr) b: {
					switch (e) {
						case "compositionstart":
							var b = "onCompositionStart";
							break b;
						case "compositionend":
							b = "onCompositionEnd";
							break b;
						case "compositionupdate":
							b = "onCompositionUpdate";
							break b;
					}
					b = void 0;
				}
				else kr ? Dr(e, n) && (b = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (b = "onCompositionStart");
				b && (wr && n.locale !== "ko" && (kr || b !== "onCompositionStart" ? b === "onCompositionEnd" && kr && (y = Un()) : (Bn = i, Vn = "value" in Bn ? Bn.value : Bn.textContent, kr = !0)), v = up(r, b), 0 < v.length && (b = new sr(b, e, null, n, i), s.push({
					event: b,
					listeners: v
				}), y ? b.data = y : (y = Or(n), y !== null && (b.data = y)))), (y = Cr ? Ar(e, n) : jr(e, n)) && (b = up(r, "onBeforeInput"), 0 < b.length && (v = new sr("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: v,
					listeners: b
				}), v.data = y)), Zf(s, e, r, n, i);
			}
			np(s, t);
		});
	}
	function lp(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function up(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = In(e, n), i != null && r.unshift(lp(e, i, a)), i = In(e, t), i != null && r.push(lp(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function dp(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function fp(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = In(n, a), l != null && o.unshift(lp(n, l, c))) : i || (l = In(n, a), l != null && o.push(lp(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var pp = /\r\n?/g, mp = /\u0000|\uFFFD/g;
	function hp(e) {
		return (typeof e == "string" ? e : "" + e).replace(pp, "\n").replace(mp, "");
	}
	function gp(e, t) {
		return t = hp(t), hp(e) === t;
	}
	function L(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				if (typeof r == "string") t === "body" || t === "textarea" && r === "" || bn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") t !== "body" && bn(e, "" + r);
				else return;
				break;
			case "className":
				an(e, "class", r);
				break;
			case "tabIndex":
				an(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				an(e, n, r);
				break;
			case "style":
				Cn(e, r, o);
				return;
			case "data": if (t !== "object") {
				an(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href")) {
					e.removeAttribute(n);
					break;
				}
				if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Dn(r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && L(e, t, "name", a.name, a, null), L(e, t, "formEncType", a.formEncType, a, null), L(e, t, "formMethod", a.formMethod, a, null), L(e, t, "formTarget", a.formTarget, a, null)) : (L(e, t, "encType", a.encType, a, null), L(e, t, "method", a.method, a, null), L(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = Dn(r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = On);
				return;
			case "onScroll":
				r != null && rp("scroll", e);
				return;
			case "onScrollEnd":
				r != null && rp("scrollend", e);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = Dn(r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "credentialless":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				rp("beforetoggle", e), rp("toggle", e), rn(e, "popover", r);
				break;
			case "xlinkActuate":
				on(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				on(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				on(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				on(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				on(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				on(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				on(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				on(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				on(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				rn(e, "is", r);
				break;
			case "innerText":
			case "textContent": return;
			default: if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") n = Tn.get(n) || n, rn(e, n, r);
			else return;
		}
		tn = !0;
	}
	function R(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				Cn(e, r, o);
				return;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						o?.__html !== n && (e.innerHTML = n);
					}
				}
				break;
			case "children":
				if (typeof r == "string") bn(e, r);
				else if (typeof r == "number" || typeof r == "bigint") bn(e, "" + r);
				else return;
				break;
			case "onScroll":
				r != null && rp("scroll", e);
				return;
			case "onScrollEnd":
				r != null && rp("scrollend", e);
				return;
			case "onClick":
				r != null && (e.onclick = On);
				return;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": return;
			case "innerText":
			case "textContent": return;
			default:
				if (!Jt.hasOwnProperty(n)) a: {
					if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), o = n.slice(2, a ? n.length - 7 : void 0), t = e[Mt] || null, t = t == null ? null : t[n], typeof t == "function" && e.removeEventListener(o, t, a), typeof r == "function")) {
						typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, r, a);
						break a;
					}
					tn = !0, n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : rn(e, n, r);
				}
				return;
		}
		tn = !0;
	}
	function _p(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				rp("error", e), rp("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: L(e, t, o, s, n, null);
					}
				}
				a && L(e, t, "srcSet", n.srcSet, n, null), r && L(e, t, "src", n.src, n, null);
				return;
			case "input":
				rp("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: L(e, t, r, d, n, null);
					}
				}
				hn(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in rp("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: L(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && _n(e, !!r, n, !0) : _n(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in rp("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: L(e, t, s, c, n, null);
				}
				yn(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: L(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				rp("beforetoggle", e), rp("toggle", e), rp("cancel", e), rp("close", e);
				break;
			case "iframe":
			case "object":
				rp("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < ep.length; r++) rp(ep[r], e);
				break;
			case "image":
				rp("error", e), rp("load", e);
				break;
			case "details":
				rp("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": rp("error", e), rp("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: L(e, t, u, r, n, null);
				}
				return;
			default: if (wn(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && R(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && L(e, t, c, r, n, null));
	}
	var vp = {};
	function yp(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || L(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							m !== f && (tn = !0), o = m;
							break;
						case "name":
							m !== f && (tn = !0), a = m;
							break;
						case "checked":
							m !== f && (tn = !0), u = m;
							break;
						case "defaultChecked":
							m !== f && (tn = !0), d = m;
							break;
						case "value":
							m !== f && (tn = !0), s = m;
							break;
						case "defaultValue":
							m !== f && (tn = !0), c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && L(e, t, p, m, r, f);
					}
				}
				mn(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || L(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						o !== l && (tn = !0), p = o;
						break;
					case "defaultValue":
						o !== l && (tn = !0), c = o;
						break;
					case "multiple": o !== l && (tn = !0), s = o;
					default: o !== l && L(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? _n(e, !!n, n ? [] : "", !1) : _n(e, !!n, t, !0)) : _n(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: L(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						a !== o && (tn = !0), p = a;
						break;
					case "defaultValue":
						a !== o && (tn = !0), m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && L(e, t, s, a, r, o);
				}
				vn(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: L(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						p !== m && (tn = !0), e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: L(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && L(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: L(e, t, u, p, r, m);
				}
				return;
			default: if (wn(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && R(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || R(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && L(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || L(e, t, f, p, r, m);
	}
	function bp(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function xp() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && bp(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && bp(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var Sp = null, Cp = null;
	function wp(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Tp(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Ep(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function Dp(e, t, n, r) {
		return n = wp(n).createElement(e), n[jt] = r, n[Mt] = t, _p(n, e, t), Gt(n), n;
	}
	function Op(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var kp = null;
	function Ap() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== kp && (kp = e, !0) : (kp = null, !1);
	}
	var jp = typeof setTimeout == "function" ? setTimeout : void 0, Mp = typeof clearTimeout == "function" ? clearTimeout : void 0, Np = typeof Promise == "function" ? Promise : void 0, Pp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : jp, Fp = typeof queueMicrotask == "function" ? queueMicrotask : Np === void 0 ? jp : function(e) {
		return Np.resolve(null).then(e).catch(Ip);
	};
	function Ip(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Lp(e) {
		return e === "head";
	}
	function Rp(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Wh(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") Sm(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, Sm(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[Rt] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && Sm(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Wh(t);
	}
	function zp(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function Bp(e, t, n) {
		if (t = CSS.escape(t) === t ? t : "r-" + btoa(t).replace(/=/g, ""), e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
			if (t = e.getClientRects(), t.length === 1) var r = 1;
			else for (var i = r = 0; i < t.length; i++) {
				var a = t[i];
				0 < a.width && 0 < a.height && r++;
			}
			r === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
		}
	}
	function Vp(e, t) {
		e = e.style, t = t.style;
		var n = t == null ? null : t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null;
		e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t == null ? null : t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n == null ? (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t) : e.margin = n));
	}
	function z(e, t, n) {
		return n = n.ownerDocument.defaultView, {
			rect: e,
			abs: t.position === "absolute" || t.position === "fixed",
			clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
			view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
		};
	}
	function B(e) {
		return z(e.getBoundingClientRect(), getComputedStyle(e), e);
	}
	function V(e) {
		var t = e.getBoundingClientRect();
		t = new DOMRect(t.x + 2e4, t.y + 2e4, t.width, t.height);
		var n = getComputedStyle(e);
		return z(t, n, e);
	}
	function H(e) {
		return e.documentElement.clientHeight;
	}
	function U(e) {
		this.addEventListener("load", e), this.addEventListener("error", e);
	}
	function Hp(e, t, n, r, i, a, o, s, c) {
		var l = t.nodeType === 9 ? t : t.ownerDocument;
		try {
			var u = l.startViewTransition({
				update: function() {
					var t = l.defaultView, n = t.navigation && t.navigation.transition, o = l.fonts.status;
					r();
					var s = [];
					if (o === "loaded" && (H(l), l.fonts.status === "loading" && s.push(l.fonts.ready)), o = s.length, e !== null) for (var c = e.suspenseyImages, u = 0, d = 0; d < c.length; d++) {
						var f = c[d];
						if (!f.complete) {
							var p = f.getBoundingClientRect();
							if (0 < p.bottom && 0 < p.right && p.top < t.innerHeight && p.left < t.innerWidth) {
								if (u += eh(f), u > nh) {
									s.length = o;
									break;
								}
								f = new Promise(U.bind(f)), s.push(f);
							}
						}
					}
					if (0 < s.length) return t = Promise.race([Promise.all(s), new Promise(function(e) {
						return setTimeout(e, 500);
					})]).then(i, i), (n ? Promise.allSettled([n.finished, t]) : t).then(a, a);
					if (i(), n) return n.finished.then(a, a);
					a();
				},
				types: n
			});
			l.__reactViewTransition = u;
			var d = [];
			return u.ready.then(function() {
				for (var e = l.documentElement.getAnimations({ subtree: !0 }), t = 0; t < e.length; t++) {
					var n = e[t], r = n.effect, i = r.pseudoElement;
					if (i != null && i.startsWith("::view-transition")) {
						d.push(n), n = r.getKeyframes();
						for (var a = i = void 0, s = !0, c = 0; c < n.length; c++) {
							var u = n[c], f = u.width;
							if (i === void 0) i = f;
							else if (i !== f) {
								s = !1;
								break;
							}
							if (f = u.height, a === void 0) a = f;
							else if (a !== f) {
								s = !1;
								break;
							}
							delete u.width, delete u.height, u.transform === "none" && delete u.transform;
						}
						s && i !== void 0 && a !== void 0 && (r.setKeyframes(n), s = getComputedStyle(r.target, r.pseudoElement), s.width !== i || s.height !== a) && (s = n[0], s.width = i, s.height = a, s = n[n.length - 1], s.width = i, s.height = a, r.setKeyframes(n));
					}
				}
				o();
			}, function(e) {
				l.__reactViewTransition === u && (l.__reactViewTransition = null);
				try {
					if (typeof e == "object" && e) switch (e.name) {
						case "InvalidStateError": (e.message === "View transition was skipped because document visibility state is hidden." || e.message === "Skipping view transition because document visibility state has become hidden." || e.message === "Skipping view transition because viewport size changed." || e.message === "Transition was aborted because of invalid state") && (e = null);
					}
					e !== null && c(e);
				} finally {
					r(), i(), o();
				}
			}), u.finished.finally(function() {
				for (var e = 0; e < d.length; e++) d[e].cancel();
				l.__reactViewTransition === u && (l.__reactViewTransition = null), s();
			}), u;
		} catch {
			return r(), i(), o(), null;
		}
	}
	function W(e, t) {
		this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
	}
	W.prototype.animate = function(e, t) {
		return t = typeof t == "number" ? { duration: t } : E({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
	}, W.prototype.getAnimations = function() {
		for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), r = [], i = 0; i < n.length; i++) {
			var a = n[i].effect;
			a !== null && a.target === e && a.pseudoElement === t && r.push(n[i]);
		}
		return r;
	}, W.prototype.getComputedStyle = function() {
		return getComputedStyle(this._scope, this._selector);
	};
	function Up(e) {
		return {
			name: e,
			group: new W("group", e),
			imagePair: new W("image-pair", e),
			old: new W("old", e),
			new: new W("new", e)
		};
	}
	function Wp(e) {
		this._fragmentFiber = e, this._observers = this._eventListeners = null;
	}
	Wp.prototype.addEventListener = function(e, t, n) {
		var r = null, i = null;
		if (!(n != null && typeof n != "boolean" && (r = n.signal || null, r !== null && r.aborted))) {
			this._eventListeners === null && (this._eventListeners = []);
			var a = this._eventListeners;
			if (K(a, e, t, n) === -1) {
				var o = this, s = t;
				n != null && typeof n != "boolean" && !0 === n.once && (s = function(r) {
					o.removeEventListener(e, t, n), typeof t == "function" ? t.call(this, r) : t.handleEvent(r);
				}), r !== null && (i = o.removeEventListener.bind(o, e, t, n), r.addEventListener("abort", i, { once: !0 }), i = r.removeEventListener.bind(r, "abort", i)), r = Kp(n), a.push({
					type: e,
					listener: t,
					optionsOrUseCapture: n,
					attachedListener: s,
					cleanup: i
				}), h(this._fragmentFiber.child, !1, G, e, s, r);
			}
			this._eventListeners = a;
		}
	};
	function G(e, t, n, r) {
		return b(e).addEventListener(t, n, r), !1;
	}
	Wp.prototype.removeEventListener = function(e, t, n) {
		var r = this._eventListeners;
		if (r !== null && (t = K(r, e, t, n), t !== -1)) {
			var i = r[t];
			n = i.attachedListener;
			var a = i.cleanup;
			i = Kp(i.optionsOrUseCapture), h(this._fragmentFiber.child, !1, Gp, e, n, i), r.splice(t, 1), a !== null && a();
		}
	};
	function Gp(e, t, n, r) {
		return b(e).removeEventListener(t, n, r), !1;
	}
	function Kp(e) {
		return e != null && typeof e != "boolean" && (!0 === e.once || e.signal instanceof AbortSignal) ? {
			capture: e.capture,
			passive: e.passive
		} : e;
	}
	function qp(e) {
		return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
	}
	function K(e, t, n, r) {
		if (e.length === 0) return -1;
		r = qp(r);
		for (var i = 0; i < e.length; i++) {
			var a = e[i];
			if (a.type === t && a.listener === n && qp(a.optionsOrUseCapture) === r) return i;
		}
		return -1;
	}
	Wp.prototype.dispatchEvent = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return !0;
		t = b(t);
		var n = this._eventListeners;
		if (n !== null && 0 < n.length || !e.bubbles) {
			var r = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
			if (n) for (var i = 0; i < n.length; i++) {
				var a = n[i];
				r.addEventListener(a.type, a.attachedListener, Kp(a.optionsOrUseCapture));
			}
			if (t.appendChild(r), e = r.dispatchEvent(e), n) for (i = 0; i < n.length; i++) a = n[i], r.removeEventListener(a.type, a.attachedListener, Kp(a.optionsOrUseCapture));
			return t.removeChild(r), e;
		}
		return t.dispatchEvent(e);
	}, Wp.prototype.focus = function(e) {
		h(this._fragmentFiber.child, !0, Jp, e, void 0, void 0);
	};
	function Jp(e, t) {
		return e.tag !== 6 && (e = b(e), vm(e, t));
	}
	Wp.prototype.focusLast = function(e) {
		var t = [];
		h(this._fragmentFiber.child, !0, q, t, void 0, void 0);
		for (var n = t.length - 1; 0 <= n && !Jp(t[n], e); n--);
	};
	function q(e, t) {
		return t.push(e), !1;
	}
	Wp.prototype.blur = function() {
		var e = g(this._fragmentFiber);
		e !== null && (e = b(e), e = wp(e).activeElement, e !== null && h(this._fragmentFiber.child, !1, Yp, e, void 0, void 0));
	};
	function Yp(e, t) {
		return e.tag !== 6 && (e = b(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
	}
	Wp.prototype.observeUsing = function(e) {
		this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(this._fragmentFiber.child, !1, Xp, e, void 0, void 0);
	};
	function Xp(e, t) {
		return e.tag !== 6 && (e = b(e), t.observe(e), !1);
	}
	Wp.prototype.unobserveUsing = function(e) {
		var t = this._observers;
		if (t !== null && t.has(e)) {
			t.delete(e), h(this._fragmentFiber.child, !1, Zp, e, void 0, void 0);
			for (var n = t = 0; n < Qp.length; n++) {
				var r = Qp[n];
				r.fragmentInstance === this && r.observer === e ? e.unobserve(r.instance) : Qp[t++] = r;
			}
			Qp.length = t;
		}
	};
	function Zp(e, t) {
		return e.tag !== 6 && (e = b(e), t.unobserve(e), !1);
	}
	var Qp = [], $p = !1;
	function em(e, t, n) {
		Qp.push({
			fragmentInstance: e,
			observer: t,
			instance: n
		}), $p || ($p = !0, ym(function() {
			$p = !1;
			var e = Qp;
			Qp = [];
			for (var t = 0; t < e.length; t++) {
				var n = e[t];
				n.observer.unobserve(n.instance);
			}
		}));
	}
	Wp.prototype.getClientRects = function() {
		var e = [];
		return h(this._fragmentFiber.child, !1, tm, e, void 0, void 0), e;
	};
	function tm(e, t) {
		if (e.tag === 6) {
			e = e.stateNode;
			var n = e.ownerDocument.createRange();
			n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
		} else e = b(e), t.push.apply(t, e.getClientRects());
		return !1;
	}
	Wp.prototype.getRootNode = function(e) {
		var t = g(this._fragmentFiber);
		return t === null ? this : b(t).getRootNode(e);
	}, Wp.prototype.compareDocumentPosition = function(e) {
		var t = g(this._fragmentFiber);
		if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		var n = [];
		h(this._fragmentFiber.child, !1, q, n, void 0, void 0);
		var r = b(t);
		if (n.length === 0) {
			if (n = r, _(this._fragmentFiber)) {
				a: {
					for (t = this._fragmentFiber.return; t !== null;) {
						if (t.tag === 4) {
							t = t.stateNode.containerInfo;
							break a;
						}
						if (t.tag === 3 || t.tag === 5 || t.tag === 27) break;
						t = t.return;
					}
					t = null;
				}
				t != null && (n = t);
			}
			t = this._fragmentFiber;
			var i = r = n.compareDocumentPosition(e);
			return n === e ? i = Node.DOCUMENT_POSITION_CONTAINS : r & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = v(t)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (e = b(n).compareDocumentPosition(e), i = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
		}
		t = b(n[0]), i = b(n[n.length - 1]);
		var a = _(this._fragmentFiber) ? t.parentElement : r;
		if (a == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
		r = a.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, a = a.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
		var o = t.compareDocumentPosition(e), s = i.compareDocumentPosition(e), c = o & Node.DOCUMENT_POSITION_CONTAINED_BY || s & Node.DOCUMENT_POSITION_CONTAINED_BY;
		return s = r && a && o & Node.DOCUMENT_POSITION_FOLLOWING && s & Node.DOCUMENT_POSITION_PRECEDING, t = r && t === e || a && i === e || c || s ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r && t === e || !a && i === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || nm(t, this._fragmentFiber, n[0], n[n.length - 1], e) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
	};
	function nm(e, t, n, r, i) {
		var a = Vt(i);
		if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
			if (n = !!a) a: {
				for (; a !== null;) {
					if (a.tag === 7 && (a === t || a.alternate === t)) {
						n = !0;
						break a;
					}
					a = a.return;
				}
				n = !1;
			}
			return n;
		}
		if (e & Node.DOCUMENT_POSITION_CONTAINS) {
			if (a === null) return a = i.ownerDocument, i === a || i === a.documentElement || i === a.body;
			a: {
				for (a = t, t = g(t); a !== null;) {
					if (!(a.tag !== 5 && a.tag !== 3 && a.tag !== 27 || a !== t && a.alternate !== t)) {
						a = !0;
						break a;
					}
					a = a.return;
				}
				a = !1;
			}
			return a;
		}
		return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!a) && !(t = a === n) && (t = T(n, a, w), t === null ? t = !1 : (h(t, !0, C, a, n), a = x, x = null, t = a !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!a) && !(t = a === r) && (t = T(r, a, w), t === null ? t = !1 : (h(t, !0, ee, a, r), a = x, S = x = null, t = a !== null)), t) : !1;
	}
	function rm(e, t) {
		var n = e.ownerDocument.createRange();
		n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(window.scrollX + e.left, t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight);
	}
	Wp.prototype.scrollIntoView = function(e) {
		if (typeof e == "object") throw Error(i(566));
		var t = [];
		h(this._fragmentFiber.child, !1, q, t, void 0, void 0);
		var n = !1 !== e;
		if (t.length === 0) {
			var r = v(this._fragmentFiber);
			if (r = n ? r[1] || r[0] || g(this._fragmentFiber) : r[0] || r[1], r === null) return;
			if (r.tag === 6) {
				e = b(r), rm(e, n);
				return;
			}
			if (r = b(r), r.nodeType !== 9) {
				if (r.nodeType === 11) {
					n = "host" in r ? r.host : null, n !== null && n.scrollIntoView(e);
					return;
				}
				r.scrollIntoView(e);
			}
		}
		for (r = n ? t.length - 1 : 0; r !== (n ? -1 : t.length);) {
			var a = t[r];
			a.tag === 6 ? (a = b(a), rm(a, n)) : b(a).scrollIntoView(e), r += n ? -1 : 1;
		}
	};
	function im(e, t) {
		return e = b(e), J(e, t), !1;
	}
	function J(e, t) {
		e.reactFragments ??= /* @__PURE__ */ new Set(), e.reactFragments.add(t);
	}
	function am(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.addEventListener(i.type, i.attachedListener, Kp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			for (var r = 0, i = 0; i < Qp.length; i++) {
				var a = Qp[i];
				(a.fragmentInstance !== t || a.observer !== n || a.instance !== e) && (Qp[r++] = a);
			}
			Qp.length = r, n.observe(e);
		}), J(e, t));
	}
	function om(e, t) {
		var n = t._eventListeners;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r];
			e.removeEventListener(i.type, i.attachedListener, Kp(i.optionsOrUseCapture));
		}
		e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(n) {
			typeof n.rootMargin == "string" ? em(t, n, e) : n.unobserve(e);
		}), e.reactFragments != null && e.reactFragments.delete(t));
	}
	function sm(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					sm(n), Bt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function cm(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[Rt]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = mm(e.nextSibling), e === null) break;
		}
		return null;
	}
	function lm(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = mm(e.nextSibling), e === null)) return null;
		return e;
	}
	function um(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = mm(e.nextSibling), e === null)) return null;
		return e;
	}
	function dm(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function fm(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function pm(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function mm(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var hm = null;
	function gm(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return mm(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function _m(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function vm(e, t) {
		function n() {
			r = !0;
		}
		if (e.ownerDocument.activeElement === e) return !0;
		var r = !1;
		try {
			e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
		} finally {
			e.ownerDocument.removeEventListener("focus", n, !0);
		}
		return r;
	}
	function ym(e) {
		Pp(function() {
			Pp(function(t) {
				return e(t);
			});
		});
	}
	function bm(e, t, n) {
		switch (t = wp(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function xm(e, t, n) {
		for (var r in n) {
			var i = n[r];
			n.hasOwnProperty(r) && i != null && L(e, t, r, null, vp, i);
		}
		n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === On && (e.onclick = null), Bt(e);
	}
	function Sm(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		Bt(e);
	}
	var Cm = /* @__PURE__ */ new Map(), wm = /* @__PURE__ */ new Set();
	function Tm(e) {
		if (typeof e.getRootNode == "function") {
			var t = e.getRootNode();
			if (t.nodeType === 9 || t.nodeType === 11) return t;
		}
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	var Em = O.d;
	O.d = {
		f: Dm,
		r: Om,
		D: jm,
		C: Mm,
		L: Nm,
		m: Pm,
		X: Y,
		S: Fm,
		M: Im
	};
	function Dm() {
		var e = Em.f(), t = tf();
		return e || t;
	}
	function Om(e) {
		var t = Ht(e);
		t !== null && t.tag === 5 && t.type === "form" ? mc(t) : Em.r(e);
	}
	var km = typeof document > "u" ? null : document;
	function Am(e, t, n) {
		var r = km;
		if (r && typeof t == "string" && t) {
			var i = pn(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), wm.has(i) || (wm.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), _p(t, "link", e), Gt(t), r.head.appendChild(t)));
		}
	}
	function jm(e) {
		Em.D(e), Am("dns-prefetch", e, null);
	}
	function Mm(e, t) {
		Em.C(e, t), Am("preconnect", e, t);
	}
	function Nm(e, t, n) {
		Em.L(e, t, n);
		var r = km;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + pn(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + pn(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + pn(n.imageSizes) + "\"]")) : i += "[href=\"" + pn(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Rm(e);
					break;
				case "script": a = Hm(e);
			}
			if (!(Cm.has(a) || (e = E({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), Cm.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(zm(a)) || t === "script" && r.querySelector(Um(a))))) {
				var o = r.createElement("link");
				_p(o, "link", e), t === "style" && (o[zt] = !0, o.onload = o.onerror = function() {
					Kt(o);
				}), Gt(o), r.head.appendChild(o);
			}
		}
	}
	function Pm(e, t) {
		Em.m(e, t);
		var n = km;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + pn(r) + "\"][href=\"" + pn(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Hm(e);
			}
			if (!Cm.has(a) && (e = E({
				rel: "modulepreload",
				href: e
			}, t), Cm.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Um(a))) return;
				}
				r = n.createElement("link"), _p(r, "link", e), Gt(r), n.head.appendChild(r);
			}
		}
	}
	function Fm(e, t, n) {
		Em.S(e, t, n);
		var r = km;
		if (r && e) {
			var i = Wt(r).hoistableStyles, a = Rm(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(zm(a))) s.loading = 5;
				else {
					e = E({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = Cm.get(a)) && Km(e, n);
					var c = o = r.createElement("link");
					Gt(c), _p(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Gm(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Y(e, t) {
		Em.X(e, t);
		var n = km;
		if (n && e) {
			var r = Wt(n).hoistableScripts, i = Hm(e), a = r.get(i);
			a || (a = n.querySelector(Um(i)), a || (e = E({
				src: e,
				async: !0
			}, t), (t = Cm.get(i)) && qm(e, t), a = n.createElement("script"), Gt(a), _p(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Im(e, t) {
		Em.M(e, t);
		var n = km;
		if (n && e) {
			var r = Wt(n).hoistableScripts, i = Hm(e), a = r.get(i);
			a || (a = n.querySelector(Um(i)), a || (e = E({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = Cm.get(i)) && qm(e, t), a = n.createElement("script"), Gt(a), _p(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Lm(e, t, n, r) {
		var a = (a = Me.current) ? Tm(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Rm(n.href), t = Wt(a).hoistableStyles, r = t.get(n), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Rm(n.href);
					var o = Wt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(zm(e))) ? o._p || (s.instance = o, s.state.loading = 5) : (o = Cm.get(e), o || (o = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, Cm.set(e, o)), Vm(a, e, o, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Hm(n), t = Wt(a).hoistableScripts, r = t.get(n), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, t.set(n, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Rm(e) {
		return "href=\"" + pn(e) + "\"";
	}
	function zm(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Bm(e) {
		return E({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Vm(e, t, n, r) {
		if (t = e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]")) {
			if (!0 !== t[zt]) {
				r.loading = 1;
				return;
			}
		} else t = e.createElement("link"), t[zt] = !0, t.onload = t.onerror = Kt.bind(null, t), _p(t, "link", n), Gt(t), e.head.appendChild(t);
		r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		});
	}
	function Hm(e) {
		return "[src=\"" + pn(e) + "\"]";
	}
	function Um(e) {
		return "script[async]" + e;
	}
	function Wm(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + pn(n.href) + "\"]");
				if (r) return t.instance = r, Gt(r), r;
				var a = E({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), Gt(r), _p(r, "style", a), Gm(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Rm(n.href);
				var o = e.querySelector(zm(a));
				if (o) return t.state.loading |= 4, t.instance = o, Gt(o), o;
				r = Bm(n), (a = Cm.get(a)) && Km(r, a), o = (e.ownerDocument || e).createElement("link"), Gt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), _p(o, "link", r), t.state.loading |= 4, Gm(o, n.precedence, e), t.instance = o;
			case "script": return o = Hm(n.src), (a = e.querySelector(Um(o))) ? (t.instance = a, Gt(a), a) : (r = n, (a = Cm.get(o)) && (r = E({}, n), qm(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), Gt(a), _p(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Gm(r, n.precedence, e));
		return t.instance;
	}
	function Gm(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Km(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function qm(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Jm = null;
	function Ym(e, t, n) {
		if (Jm === null) {
			var r = /* @__PURE__ */ new Map(), i = Jm = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Jm, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[Rt] || a[jt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Xm(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Zm(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Qm(e, t) {
		return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
	}
	function $m(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function eh(e) {
		return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * .25;
	}
	function th(e, t) {
		typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += eh(t), e.suspenseyImages.push(t)), e = oh.bind(e), t.decode().then(e, e));
	}
	function X(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Rm(r.href), a = t.querySelector(zm(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = ah.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, Gt(a);
					return;
				}
				a = t.ownerDocument || t, r = Bm(r), (i = Cm.get(i)) && Km(r, i), a = a.createElement("link"), Gt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), _p(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = ah.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var nh = 0;
	function rh(e, t) {
		return e.stylesheets && e.count === 0 && ch(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && ch(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && nh === 0 && (nh = 62500 * xp());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ch(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > nh ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function ih(e) {
		if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
			if (e.stylesheets) ch(e, e.stylesheets);
			else if (e.unsuspend) {
				var t = e.unsuspend;
				e.unsuspend = null, t();
			}
		}
	}
	function ah() {
		this.count--, ih(this);
	}
	function oh() {
		this.imgCount--, ih(this);
	}
	var sh = null;
	function ch(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, sh = /* @__PURE__ */ new Map(), t.forEach(lh, e), sh = null, ah.call(e));
	}
	function lh(e, t) {
		if (!(t.state.loading & 4)) {
			var n = sh.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), sh.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = ah.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var uh = {
		$$typeof: ce,
		Provider: null,
		Consumer: null,
		_currentValue: we,
		_currentValue2: we,
		_threadCount: 0
	};
	function dh(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = bt(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = bt(0), this.hiddenUpdates = bt(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function fh(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new dh(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = Hi(3, null, null, t), e.current = a, a.stateNode = e, t = Ha(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, To(a), e;
	}
	function ph(e) {
		return e ? (e = Bi, e) : Bi;
	}
	function mh(e, t, n, r, i, a) {
		i = ph(i), r.context === null ? r.context = i : r.pendingContext = i, r = Do(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Oo(e, r, t), n !== null && (Xd(n, e, t), ko(n, e, t));
	}
	function hh(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function gh(e, t) {
		hh(e, t), (e = e.alternate) && hh(e, t);
	}
	function _h(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Li(e, 67108864);
			t !== null && Xd(t, e, 67108864), gh(e, 67108864);
		}
	}
	function vh(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = qd();
			t = Et(t);
			var n = Li(e, t);
			n !== null && Xd(n, e, t), gh(e, t);
		}
	}
	var Z = !0;
	function yh(e, t, n, r) {
		var i = D.T;
		D.T = null;
		var a = O.p;
		try {
			O.p = 2, xh(e, t, n, r);
		} finally {
			O.p = a, D.T = i;
		}
	}
	function bh(e, t, n, r) {
		var i = D.T;
		D.T = null;
		var a = O.p;
		try {
			O.p = 8, xh(e, t, n, r);
		} finally {
			O.p = a, D.T = i;
		}
	}
	function xh(e, t, n, r) {
		if (Z) {
			var i = Sh(r);
			if (i === null) cp(e, t, r, Ch, n), Ph(e, r);
			else if (Ih(i, e, t, n, r)) r.stopPropagation();
			else if (Ph(e, r), t & 4 && -1 < Nh.indexOf(e)) {
				for (; i !== null;) {
					var a = Ht(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = mt(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - ct(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									Hf(a), !(fd & 6) && (Md = Xe() + 500, Uf(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Li(a, 2), s !== null && Xd(s, a, 2), tf(), gh(a, 2);
					}
					if (a = Sh(r), a === null && cp(e, t, r, Ch, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else cp(e, t, r, null, n);
		}
	}
	function Sh(e) {
		return e = An(e), wh(e);
	}
	var Ch = null;
	function wh(e) {
		if (Ch = null, e = Vt(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return Ch = e, null;
	}
	function Th(e) {
		switch (e) {
			case "beforetoggle":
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
			case "seeked":
			case "submit":
			case "toggle":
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
			case "fullscreenerror":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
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
			case "resize":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Ze()) {
				case Qe: return 2;
				case $e: return 8;
				case et:
				case tt: return 32;
				case nt: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var Eh = !1, Dh = null, Oh = null, kh = null, Ah = /* @__PURE__ */ new Map(), jh = /* @__PURE__ */ new Map(), Mh = [], Nh = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Ph(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				Dh = null;
				break;
			case "dragenter":
			case "dragleave":
				Oh = null;
				break;
			case "mouseover":
			case "mouseout":
				kh = null;
				break;
			case "pointerover":
			case "pointerout":
				Ah.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": jh.delete(t.pointerId);
		}
	}
	function Fh(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = Ht(t), t !== null && _h(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Ih(e, t, n, r, i) {
		switch (t) {
			case "focusin": return Dh = Fh(Dh, e, t, n, r, i), !0;
			case "dragenter": return Oh = Fh(Oh, e, t, n, r, i), !0;
			case "mouseover": return kh = Fh(kh, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return Ah.set(a, Fh(Ah.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, jh.set(a, Fh(jh.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Lh(e) {
		var t = Vt(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, kt(e.priority, function() {
							vh(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, kt(e.priority, function() {
							vh(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Rh(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = Sh(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				kn = r, n.target.dispatchEvent(r), kn = null;
			} else return t = Ht(n), t !== null && _h(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function zh(e, t, n) {
		Rh(e) && n.delete(t);
	}
	function Bh() {
		Eh = !1, Dh !== null && Rh(Dh) && (Dh = null), Oh !== null && Rh(Oh) && (Oh = null), kh !== null && Rh(kh) && (kh = null), Ah.forEach(zh), jh.forEach(zh);
	}
	function Vh(e, n) {
		e.blockedOn === n && (e.blockedOn = null, Eh || (Eh = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, Bh)));
	}
	var Hh = null;
	function Uh(e) {
		Hh !== e && (Hh = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			Hh === e && (Hh = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (wh(r || n) === null) continue;
					break;
				}
				var a = Ht(n);
				a !== null && (e.splice(t, 3), t -= 3, fc(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Wh(e) {
		function t(t) {
			return Vh(t, e);
		}
		Dh !== null && Vh(Dh, e), Oh !== null && Vh(Oh, e), kh !== null && Vh(kh, e), Ah.forEach(t), jh.forEach(t);
		for (var n = 0; n < Mh.length; n++) {
			var r = Mh[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < Mh.length && (n = Mh[0], n.blockedOn === null);) Lh(n), n.blockedOn === null && Mh.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[Mt] || null;
			if (typeof a == "function") o || Uh(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[Mt] || null) s = o.formAction;
					else if (wh(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Uh(n);
			}
		}
	}
	function Gh() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Kh(e) {
		this._internalRoot = e;
	}
	qh.prototype.render = Kh.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		mh(n, qd(), e, t, null, null);
	}, qh.prototype.unmount = Kh.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			mh(e.current, 2, null, e, null, null), tf(), t[Nt] = null;
		}
	};
	function qh(e) {
		this._internalRoot = e;
	}
	qh.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = Ot();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < Mh.length && t !== 0 && t < Mh[n].priority; n++);
			Mh.splice(n, 0, e), n === 0 && Lh(e);
		}
	};
	var Jh = n.version;
	if (Jh !== "19.3.0") throw Error(i(527, Jh, "19.3.0"));
	O.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = d(t), e = e === null ? null : p(e), e = e === null ? null : e.stateNode, e;
	};
	var Yh = {
		bundleType: 0,
		version: "19.3.0",
		rendererPackageName: "react-dom",
		currentDispatcherRef: D,
		reconcilerVersion: "19.3.0"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var Xh = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!Xh.isDisabled && Xh.supportsFiber) try {
			at = Xh.inject(Yh), ot = Xh;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Fc, s = Ic, c = Lc;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = fh(e, 1, !1, null, null, n, r, null, o, s, c, Gh), e[Nt] = t.current, op(e), new Kh(t);
	};
})), g = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = h();
})), _ = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), v = /* @__PURE__ */ o(((e, t) => {
	t.exports = _();
})), y = /* @__PURE__ */ c(u(), 1), b = (0, y.createContext)({});
//#endregion
//#region node_modules/framer-motion/dist/es/utils/use-constant.mjs
function x(e) {
	let t = (0, y.useRef)(null);
	return t.current === null && (t.current = e()), t.current;
}
//#endregion
//#region node_modules/framer-motion/dist/es/utils/use-isomorphic-effect.mjs
var S = typeof window < "u" ? y.useLayoutEffect : y.useEffect, C = /* @__PURE__ */ (0, y.createContext)(null);
//#endregion
//#region node_modules/motion-utils/dist/es/array.mjs
function ee(e, t) {
	e.indexOf(t) === -1 && e.push(t);
}
function w(e, t) {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}
//#endregion
//#region node_modules/motion-utils/dist/es/clamp.mjs
var T = (e, t, n) => n > t ? t : n < e ? e : n, E = {}, te = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e), ne = (e) => typeof e == "object" && !!e, re = (e) => /^0[^.\s]+$/u.test(e);
//#endregion
//#region node_modules/motion-utils/dist/es/memo.mjs
/*#__NO_SIDE_EFFECTS__*/
function ie(e) {
	let t;
	return () => (t === void 0 && (t = e()), t);
}
//#endregion
//#region node_modules/motion-utils/dist/es/noop.mjs
var ae = /* @__NO_SIDE_EFFECTS__ */ (e) => e, oe = (...e) => e.reduce((e, t) => (n) => t(e(n))), se = /* @__NO_SIDE_EFFECTS__ */ (e, t, n) => {
	let r = t - e;
	return r ? (n - e) / r : 1;
}, ce = class {
	constructor() {
		this.subscriptions = [];
	}
	add(e) {
		return ee(this.subscriptions, e), () => this.remove(e);
	}
	remove(e) {
		w(this.subscriptions, e);
	}
	notify(e, t, n) {
		let r = this.subscriptions.length;
		if (r) {
			if (r === 1) this.subscriptions[0](e, t, n);
			else for (let i = 0; i < r; i++) {
				let r = this.subscriptions[i];
				r && r(e, t, n);
			}
		}
	}
	getSize() {
		return this.subscriptions.length;
	}
	clear() {
		this.subscriptions.length = 0;
	}
}, le = /* @__NO_SIDE_EFFECTS__ */ (e) => e * 1e3, ue = /* @__NO_SIDE_EFFECTS__ */ (e) => e / 1e3, de = /* @__NO_SIDE_EFFECTS__ */ (e, t) => t ? 1e3 / t * e : 0, fe = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e, pe = 1e-7, me = 12;
function he(e, t, n, r, i) {
	let a, o, s = 0;
	do
		o = t + (n - t) / 2, a = fe(o, r, i) - e, a > 0 ? n = o : t = o;
	while (Math.abs(a) > pe && ++s < me);
	return o;
}
/*#__NO_SIDE_EFFECTS__*/
function ge(e, t, n, r) {
	if (e === t && n === r) return ae;
	let i = (t) => he(t, 0, 1, e, n);
	return (e) => e === 0 || e === 1 ? e : fe(i(e), t, r);
}
//#endregion
//#region node_modules/motion-utils/dist/es/easing/modifiers/mirror.mjs
var _e = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2, ve = /* @__NO_SIDE_EFFECTS__ */ (e) => (t) => 1 - e(1 - t), ye = /*@__PURE__*/ ge(.33, 1.53, .69, .99), be = /*@__PURE__*/ ve(ye), xe = /*@__PURE__*/ _e(be), Se = (e) => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * be(e) : .5 * (2 - 2 ** (-10 * (e - 1))), Ce = (e) => 1 - Math.sin(Math.acos(e)), D = /* @__PURE__ */ ve(Ce), O = /* @__PURE__ */ _e(Ce), we = /*@__PURE__*/ ge(.42, 0, 1, 1), Te = /*@__PURE__*/ ge(0, 0, .58, 1), Ee = /*@__PURE__*/ ge(.42, 0, .58, 1), De = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] != "number", Oe = /* @__NO_SIDE_EFFECTS__ */ (e) => Array.isArray(e) && typeof e[0] == "number", ke = {
	linear: ae,
	easeIn: we,
	easeInOut: Ee,
	easeOut: Te,
	circIn: Ce,
	circInOut: O,
	circOut: D,
	backIn: be,
	backInOut: xe,
	backOut: ye,
	anticipate: Se
}, Ae = (e) => typeof e == "string", je = (e) => {
	if (/* @__PURE__ */ Oe(e)) {
		e.length;
		let [t, n, r, i] = e;
		return /* @__PURE__ */ ge(t, n, r, i);
	}
	return Ae(e) ? (ke[e], `${e}`, ke[e]) : e;
}, Me = [
	"setup",
	"read",
	"resolveKeyframes",
	"preUpdate",
	"update",
	"preRender",
	"render",
	"postRender"
];
//#endregion
//#region node_modules/motion-dom/dist/es/frameloop/render-step.mjs
function Ne(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set(), r = !1, i = !1, a = /* @__PURE__ */ new Set(), o = {
		delta: 0,
		timestamp: 0,
		isProcessing: !1
	};
	function s(t) {
		a.has(t) && (n.add(t), e()), t(o);
	}
	let c = {
		schedule: (e, i = !1, o = !1) => {
			let s = o && r ? t : n;
			return i && a.add(e), s.add(e), e;
		},
		cancel: (e) => {
			n.delete(e), a.delete(e);
		},
		process: (e) => {
			if (o = e, r) {
				i = !0;
				return;
			}
			r = !0;
			let a = t;
			t = n, n = a, t.forEach(s), t.clear(), r = !1, i && (i = !1, c.process(e));
		}
	};
	return c;
}
//#endregion
//#region node_modules/motion-dom/dist/es/frameloop/batcher.mjs
var Pe = 40;
function Fe(e, t) {
	let n = !1, r = !0, i = {
		delta: 0,
		timestamp: 0,
		isProcessing: !1
	}, a = () => n = !0, o = Me.reduce((e, t) => (e[t] = Ne(a), e), {}), { setup: s, read: c, resolveKeyframes: l, preUpdate: u, update: d, preRender: f, render: p, postRender: m } = o, h = () => {
		let a = E.useManualTiming, o = a ? i.timestamp : performance.now();
		n = !1, a || (i.delta = r ? 1e3 / 60 : Math.max(Math.min(o - i.timestamp, Pe), 1)), i.timestamp = o, i.isProcessing = !0, s.process(i), c.process(i), l.process(i), u.process(i), d.process(i), f.process(i), p.process(i), m.process(i), i.isProcessing = !1, n && t && (r = !1, e(h));
	}, g = () => {
		n = !0, r = !0, i.isProcessing || e(h);
	};
	return {
		schedule: Me.reduce((e, t) => {
			let r = o[t];
			return e[t] = (e, t = !1, i = !1) => (n || g(), r.schedule(e, t, i)), e;
		}, {}),
		cancel: (e) => {
			for (let t = 0; t < Me.length; t++) o[Me[t]].cancel(e);
		},
		state: i,
		steps: o
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/frameloop/frame.mjs
var { schedule: Ie, cancel: Le, state: Re, steps: ze } = /* @__PURE__ */ Fe(typeof requestAnimationFrame < "u" ? requestAnimationFrame : ae, !0), Be;
function Ve() {
	Be = void 0;
}
var He = {
	now: () => (Be === void 0 && He.set(Re.isProcessing || E.useManualTiming ? Re.timestamp : performance.now()), Be),
	set: (e) => {
		Be = e, queueMicrotask(Ve);
	}
}, Ue = (e) => Math.round(e * 1e5) / 1e5, We = (e) => (t) => typeof t == "string" && t.startsWith(e), Ge = /*@__PURE__*/ We("--"), Ke = /*@__PURE__*/ We("var(--"), qe = (e) => Ke(e) ? Je.test(e.split("/*")[0].trim()) : !1, Je = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function Ye(e) {
	return typeof e == "string" && e.split("/*")[0].includes("var(--");
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/numbers/index.mjs
var Xe = {
	test: (e) => typeof e == "number",
	parse: parseFloat,
	transform: (e) => e
}, Ze = {
	...Xe,
	transform: (e) => T(0, 1, e)
}, Qe = {
	...Xe,
	default: 1
}, $e = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/utils/is-nullish.mjs
function et(e) {
	return e == null;
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/utils/single-color-regex.mjs
var tt = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu, nt = (e, t) => (n) => !!(typeof n == "string" && tt.test(n) && n.startsWith(e) || t && !et(n) && Object.prototype.hasOwnProperty.call(n, t)), rt = (e, t, n) => (r) => {
	if (typeof r != "string") return r;
	let [i, a, o, s] = r.match($e);
	return {
		[e]: parseFloat(i),
		[t]: parseFloat(a),
		[n]: parseFloat(o),
		alpha: s === void 0 ? 1 : parseFloat(s)
	};
}, it = (e) => T(0, 255, e), at = {
	...Xe,
	transform: (e) => Math.round(it(e))
}, ot = {
	test: /*@__PURE__*/ nt("rgb", "red"),
	parse: /*@__PURE__*/ rt("red", "green", "blue"),
	transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) => "rgba(" + at.transform(e) + ", " + at.transform(t) + ", " + at.transform(n) + ", " + Ue(Ze.transform(r)) + ")"
};
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/color/hex.mjs
function st(e) {
	let t = "", n = "", r = "", i = "";
	return e.length > 5 ? (t = e.substring(1, 3), n = e.substring(3, 5), r = e.substring(5, 7), i = e.substring(7, 9)) : (t = e.substring(1, 2), n = e.substring(2, 3), r = e.substring(3, 4), i = e.substring(4, 5), t += t, n += n, r += r, i += i), {
		red: parseInt(t, 16),
		green: parseInt(n, 16),
		blue: parseInt(r, 16),
		alpha: i ? parseInt(i, 16) / 255 : 1
	};
}
var ct = {
	test: /*@__PURE__*/ nt("#"),
	parse: st,
	transform: ot.transform
}, lt = /* @__NO_SIDE_EFFECTS__ */ (e) => ({
	test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
	parse: parseFloat,
	transform: (t) => `${t}${e}`
}), ut = /*@__PURE__*/ lt("deg"), dt = /*@__PURE__*/ lt("%"), k = /*@__PURE__*/ lt("px"), ft = /*@__PURE__*/ lt("vh"), pt = /*@__PURE__*/ lt("vw"), mt = {
	...dt,
	parse: (e) => dt.parse(e) / 100,
	transform: (e) => dt.transform(e * 100)
}, ht = {
	test: /*@__PURE__*/ nt("hsl", "hue"),
	parse: /*@__PURE__*/ rt("hue", "saturation", "lightness"),
	transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) => "hsla(" + Math.round(e) + ", " + dt.transform(Ue(t)) + ", " + dt.transform(Ue(n)) + ", " + Ue(Ze.transform(r)) + ")"
}, gt = {
	test: (e) => ot.test(e) || ct.test(e) || ht.test(e),
	parse: (e) => ot.test(e) ? ot.parse(e) : ht.test(e) ? ht.parse(e) : ct.parse(e),
	transform: (e) => typeof e == "string" ? e : e.hasOwnProperty("red") ? ot.transform(e) : ht.transform(e),
	getAnimatableNone: (e) => {
		let t = gt.parse(e);
		return t.alpha = 0, gt.transform(t);
	}
}, _t = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu, vt = /*@__PURE__*/ new RegExp($e.source), yt = /*@__PURE__*/ new RegExp(_t.source, "i");
function bt(e) {
	return isNaN(e) && typeof e == "string" && (vt.test(e) || yt.test(e));
}
var xt = "number", St = "color", Ct = "var", wt = "var(", Tt = "${}", Et = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function Dt(e) {
	let t = e.toString();
	return vt.test(t) || yt.test(t);
}
function Ot(e) {
	let t = e.toString(), n = [], r = {
		color: [],
		number: [],
		var: []
	}, i = [], a = 0;
	return {
		values: n,
		split: t.replace(Et, (e) => (gt.test(e) ? (r.color.push(a), i.push(St), n.push(gt.parse(e))) : e.startsWith(wt) ? (r.var.push(a), i.push(Ct), n.push(e)) : (r.number.push(a), i.push(xt), n.push(parseFloat(e))), ++a, Tt)).split(Tt),
		indexes: r,
		types: i
	};
}
function kt(e) {
	return Ot(e).values;
}
function At({ split: e, types: t }) {
	let n = e.length;
	return (r) => {
		let i = "";
		for (let a = 0; a < n; a++) if (i += e[a], r[a] !== void 0) {
			let e = t[a];
			i += e === xt ? Ue(r[a]) : e === St ? gt.transform(r[a]) : r[a];
		}
		return i;
	};
}
function jt(e) {
	return At(Ot(e));
}
var Mt = (e) => typeof e == "number" ? 0 : gt.test(e) ? gt.getAnimatableNone(e) : e, Nt = (e, t) => typeof e == "number" ? t?.trim().endsWith("/") ? e : 0 : Mt(e);
function Pt(e) {
	let t = Ot(e);
	return At(t)(t.values.map((e, n) => Nt(e, t.split[n])));
}
var Ft = {
	test: bt,
	parse: kt,
	createTransformer: jt,
	getAnimatableNone: Pt
};
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/color/hsla-to-rgba.mjs
function It(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function Lt({ hue: e, saturation: t, lightness: n, alpha: r }) {
	e /= 360, t /= 100, n /= 100;
	let i = 0, a = 0, o = 0;
	if (!t) i = a = o = n;
	else {
		let r = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - r;
		i = It(s, r, e + 1 / 3), a = It(s, r, e), o = It(s, r, e - 1 / 3);
	}
	return {
		red: Math.round(i * 255),
		green: Math.round(a * 255),
		blue: Math.round(o * 255),
		alpha: r
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/mix/immediate.mjs
function Rt(e, t) {
	return (n) => n > 0 ? t : e;
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/mix/number.mjs
var zt = (e, t, n) => e + (t - e) * n, Bt = (e, t, n) => {
	let r = e * e, i = n * (t * t - r) + r;
	return i < 0 ? 0 : Math.sqrt(i);
}, Vt = [
	ct,
	ot,
	ht
], Ht = (e) => Vt.find((t) => t.test(e));
function Ut(e) {
	let t = Ht(e);
	if (!t) return `${e}`, !1;
	let n = t.parse(e);
	return t === ht && (n = Lt(n)), n;
}
var Wt = (e, t) => {
	let n = Ut(e), r = Ut(t);
	if (!n || !r) return Rt(e, t);
	let i = { ...n };
	return (e) => (i.red = Bt(n.red, r.red, e), i.green = Bt(n.green, r.green, e), i.blue = Bt(n.blue, r.blue, e), i.alpha = zt(n.alpha, r.alpha, e), ot.transform(i));
}, Gt = /* @__PURE__ */ new Set(["none", "hidden"]);
function Kt(e, t) {
	return Gt.has(e) ? (n) => n <= 0 ? e : t : (n) => n >= 1 ? t : e;
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/mix/complex.mjs
function qt(e, t) {
	return (n) => zt(e, t, n);
}
function Jt(e) {
	return typeof e == "number" ? qt : typeof e == "string" ? qe(e) ? Rt : gt.test(e) ? Wt : Qt : Array.isArray(e) ? Yt : typeof e == "object" ? gt.test(e) ? Wt : Xt : Rt;
}
function Yt(e, t) {
	let n = [...e], r = n.length, i = e.map((e, n) => Jt(e)(e, t[n]));
	return (e) => {
		for (let t = 0; t < r; t++) n[t] = i[t](e);
		return n;
	};
}
function Xt(e, t) {
	let n = {
		...e,
		...t
	}, r = {};
	for (let i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = Jt(e[i])(e[i], t[i]));
	return (e) => {
		for (let t in r) n[t] = r[t](e);
		return n;
	};
}
function Zt(e, t) {
	let n = [], r = {
		color: 0,
		var: 0,
		number: 0
	};
	for (let i = 0; i < t.values.length; i++) {
		let a = t.types[i], o = e.indexes[a][r[a]], s = e.values[o] ?? 0;
		n[i] = s, r[a]++;
	}
	return n;
}
var Qt = (e, t) => {
	let n = Ft.createTransformer(t), r = Ot(e), i = Ot(t);
	return r.indexes.var.length === i.indexes.var.length && r.indexes.color.length === i.indexes.color.length && r.indexes.number.length >= i.indexes.number.length ? Gt.has(e) && !i.values.length || Gt.has(t) && !r.values.length ? Kt(e, t) : oe(Yt(Zt(r, i), i.values), n) : (`${e}${t}`, Rt(e, t));
}, $t = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function en(e, t) {
	let n = $t.exec(e);
	if (!n) return;
	let r = $t.exec(t);
	if (!r || n[2] !== r[2]) return;
	let i = n[2], a = parseFloat(n[1]), o = parseFloat(r[1]);
	return (e) => Ue(zt(a, o, e)) + i;
}
function tn(e, t, n) {
	if (typeof e == "number" && typeof t == "number" && typeof n == "number") return zt(e, t, n);
	if (typeof e == "string" && typeof t == "string") {
		let n = en(e, t);
		if (n) return n;
	}
	return Jt(e)(e, t);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/drivers/frame.mjs
var nn = (e) => {
	let t = ({ timestamp: t }) => e(t);
	return {
		start: (e = !0) => Ie.update(t, e),
		stop: () => Le(t),
		now: () => Re.isProcessing ? Re.timestamp : He.now()
	};
}, rn = (e, t, n = 10) => {
	let r = "", i = Math.max(Math.round(t / n), 2);
	for (let t = 0; t < i; t++) r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + ", ";
	return `linear(${r.substring(0, r.length - 2)})`;
}, an = 2e4;
function on(e, t = 50, n = an, r) {
	let i = 0, a = e.next(i);
	for (r?.push(a.value); !a.done && i < n;) i += t, a = e.next(i), r?.push(a.value);
	return i >= n ? Infinity : i;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/generators/utils/create-generator-easing.mjs
function sn(e, t = 100, n) {
	let r = n({
		...e,
		keyframes: [0, t]
	}), i = Math.min(on(r), an);
	return {
		type: "keyframes",
		ease: (e) => r.next(i * e).value / t,
		duration: /* @__PURE__ */ ue(i)
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/generators/spring.mjs
var cn = {
	stiffness: 100,
	damping: 10,
	mass: 1,
	velocity: 0,
	duration: 800,
	bounce: .3,
	visualDuration: .3,
	restSpeed: {
		granular: .01,
		default: 2
	},
	restDelta: {
		granular: .005,
		default: .5
	},
	minDuration: .01,
	maxDuration: 10,
	minDamping: .05,
	maxDamping: 1
};
function ln(e, t) {
	return e * Math.sqrt(1 - t * t);
}
var un = 12;
function dn(e, t, n) {
	let r = n;
	for (let n = 1; n < un; n++) r -= e(r) / t(r);
	return r;
}
var fn = .001;
function pn({ duration: e = cn.duration, bounce: t = cn.bounce, velocity: n = cn.velocity, mass: r = cn.mass }) {
	let i, a;
	cn.maxDuration;
	let o = 1 - t;
	o = T(cn.minDamping, cn.maxDamping, o), e = T(cn.minDuration, cn.maxDuration, /* @__PURE__ */ ue(e)), o < 1 ? (i = (t) => {
		let r = t * o, i = r * e, a = r - n, s = ln(t, o), c = Math.exp(-i);
		return fn - a / s * c;
	}, a = (t) => {
		let r = t * o * e, a = r * n + n, s = o * o * t * t * e, c = Math.exp(-r), l = ln(t * t, o);
		return (-i(t) + fn > 0 ? -1 : 1) * ((a - s) * c) / l;
	}) : (i = (t) => -.001 + Math.exp(-t * e) * ((t - n) * e + 1), a = (t) => Math.exp(-t * e) * ((n - t) * (e * e)));
	let s = 5 / e, c = dn(i, a, s);
	if (e = /* @__PURE__ */ le(e), isNaN(c)) return {
		stiffness: cn.stiffness,
		damping: cn.damping,
		duration: e
	};
	{
		let t = c * c * r;
		return {
			stiffness: t,
			damping: o * 2 * Math.sqrt(r * t),
			duration: e
		};
	}
}
var mn = ["duration", "bounce"];
function hn(e, t) {
	return t.some((t) => e[t] !== void 0);
}
var gn = (e, t) => (t ? e >= 0 : e > 0) && e < Infinity;
function _n(e, t) {
	if (gn(e, t)) return e;
}
function vn(e) {
	let t = _n(e.stiffness), n = _n(e.damping, !0), r = _n(e.mass), i = {
		...e,
		stiffness: t ?? cn.stiffness,
		damping: n ?? cn.damping,
		mass: r ?? cn.mass,
		isResolvedFromDuration: !1,
		isTimeDefined: (t ?? n ?? r) === void 0 && hn(e, mn)
	};
	if (i.isTimeDefined) {
		if (i.velocity = 0, e.visualDuration) {
			let t = e.visualDuration, n = 2 * Math.PI / (t * 1.2), r = n * n, a = 2 * T(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(r);
			i = {
				...i,
				mass: cn.mass,
				stiffness: r,
				damping: a
			};
		} else {
			let e = pn(i);
			i = {
				...i,
				...e,
				mass: cn.mass
			}, i.isResolvedFromDuration = !0;
		}
		(!gn(i.stiffness) || !gn(i.damping, !0)) && (i.stiffness = cn.stiffness, i.damping = cn.damping);
	}
	return i;
}
function yn(e = cn.visualDuration, t = cn.bounce) {
	let n = typeof e == "object" ? e : {
		visualDuration: e,
		keyframes: [0, 1],
		bounce: t
	}, r = n.keyframes[0], i = n.keyframes[n.keyframes.length - 1], a = {
		done: !1,
		value: r
	}, { stiffness: o, damping: s, mass: c, duration: l, velocity: u, isResolvedFromDuration: d, isTimeDefined: f } = vn({
		...n,
		velocity: -/* @__PURE__ */ ue(n.velocity || 0)
	}), p = s / (2 * Math.sqrt(o * c)), m = /* @__PURE__ */ ue(Math.sqrt(o / c)), h = p * m, g = {
		target: i,
		delta: i - r,
		velocity: u || 0,
		restSpeed: 0,
		restDelta: 0
	}, _ = () => {
		let e = Math.abs(g.delta) < 5;
		g.restSpeed = n.restSpeed || (e ? cn.restSpeed.granular : cn.restSpeed.default), g.restDelta = n.restDelta || (e ? cn.restDelta.granular : cn.restDelta.default);
	};
	_();
	let v, y, b;
	if (p < 1) {
		let e = ln(m, p), t = {
			A: 0,
			sinC: 0,
			cosC: 0,
			t: -1,
			env: 0,
			sin: 0,
			cos: 0
		};
		b = () => {
			t.A = (g.velocity + h * g.delta) / e, t.sinC = h * t.A + g.delta * e, t.cosC = h * g.delta - t.A * e;
		};
		let n = (n) => {
			n !== t.t && (t.t = n, t.env = Math.exp(-h * n), t.sin = Math.sin(e * n), t.cos = Math.cos(e * n));
		};
		v = (e) => (n(e), g.target - t.env * (t.A * t.sin + g.delta * t.cos)), y = (e) => (n(e), t.env * (t.sinC * t.sin + t.cosC * t.cos));
	} else if (p === 1) {
		v = (e) => g.target - Math.exp(-m * e) * (g.delta + (g.velocity + m * g.delta) * e);
		let e = { C: 0 };
		b = () => {
			e.C = g.velocity + m * g.delta;
		}, y = (t) => Math.exp(-m * t) * (m * e.C * t - g.velocity);
	} else {
		let e = m * Math.sqrt(p * p - 1);
		v = (t) => {
			let n = Math.exp(-h * t), r = Math.min(e * t, 300);
			return g.target - n * ((g.velocity + h * g.delta) * Math.sinh(r) + e * g.delta * Math.cosh(r)) / e;
		};
		let t = {
			P: 0,
			sinh: 0,
			cosh: 0
		};
		b = () => {
			t.P = (g.velocity + h * g.delta) / e, t.sinh = h * t.P - g.delta * e, t.cosh = h * g.delta - t.P * e;
		}, y = (n) => {
			let r = Math.exp(-h * n), i = Math.min(e * n, 300);
			return r * (t.sinh * Math.sinh(i) + t.cosh * Math.cosh(i));
		};
	}
	b();
	let x = d && l || null, S = {
		calculatedDuration: x,
		retarget: (e, t) => {
			g.target = e[e.length - 1], g.delta = g.target - e[0], g.velocity = f ? 0 : -/* @__PURE__ */ ue(t), n.restSpeed && n.restDelta || _(), S.calculatedDuration = x, a.done = !1, b();
		},
		velocity: (e) => /* @__PURE__ */ le(y(e)),
		next: (e) => {
			let t = v(e);
			if (d) a.done = e >= l;
			else {
				let n = /* @__PURE__ */ le(y(e));
				a.done = Math.abs(n) <= g.restSpeed && Math.abs(g.target - t) <= g.restDelta;
			}
			return a.value = a.done ? g.target : t, a;
		},
		toString: () => {
			let e = Math.min(on(S), an), t = rn((t) => S.next(e * t).value, e, 30);
			return e + "ms " + t;
		},
		toTransition: () => {}
	};
	return S;
}
yn.applyToOptions = (e) => {
	let t = sn(e, 100, yn);
	return e.ease = t.ease, e.duration = /* @__PURE__ */ le(t.duration), e.type = "keyframes", e;
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/generators/inertia.mjs
function bn({ keyframes: e, velocity: t = 0, power: n = .8, timeConstant: r = 325, bounceDamping: i = 10, bounceStiffness: a = 500, modifyTarget: o, min: s, max: c, restDelta: l = .5, restSpeed: u }) {
	let d = e[0], f = {
		done: !1,
		value: d
	}, p = (e) => e < s || e > c, m = (e) => s === void 0 ? c : c === void 0 || Math.abs(s - e) < Math.abs(c - e) ? s : c, h = n * t, g = d + h, _ = o === void 0 ? g : o(g);
	_ !== g && (h = _ - d);
	let v = (e) => -h * Math.exp(-e / r), y = (e) => {
		let t = v(e);
		f.done = Math.abs(t) <= l, f.value = f.done ? _ : _ + t;
	}, b, x, S = (e) => {
		p(f.value) && (b = e, x = yn({
			keyframes: [f.value, m(f.value)],
			velocity: -v(e) / r * 1e3,
			damping: i,
			stiffness: a,
			restDelta: l,
			restSpeed: u
		}));
	};
	return S(0), {
		calculatedDuration: null,
		next: (e) => {
			let t = !1;
			return !x && b === void 0 && (t = !0, y(e), S(e)), b !== void 0 && e >= b ? x.next(e - b) : (!t && y(e), f);
		}
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/interpolate.mjs
function xn(e, t, n) {
	let r = [], i = n || E.mix || tn, a = e.length - 1;
	for (let n = 0; n < a; n++) {
		let a = i(e[n], e[n + 1]);
		t && (a = oe(Array.isArray(t) ? t[n] || ae : t, a)), r.push(a);
	}
	return r;
}
function Sn(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
	let a = e.length;
	if (t.length, a === 1) return () => t[0];
	if (a === 2 && t[0] === t[1]) return () => t[1];
	let o = e[0] === e[1];
	e[0] > e[a - 1] && (e = [...e].reverse(), t = [...t].reverse());
	let s = xn(t, r, i), c = s.length, l = (n) => {
		if (o && n < e[0]) return t[0];
		let r = 0;
		if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
		let i = /* @__PURE__ */ se(e[r], e[r + 1], n);
		return s[r](i);
	};
	return n ? (t) => l(T(e[0], e[a - 1], t)) : l;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/offsets/fill.mjs
function Cn(e, t) {
	let n = e[e.length - 1];
	for (let r = 1; r <= t; r++) {
		let i = /* @__PURE__ */ se(0, t, r);
		e.push(zt(n, 1, i));
	}
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/offsets/default.mjs
function wn(e) {
	let t = [0];
	return Cn(t, e.length - 1), t;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/offsets/time.mjs
function Tn(e, t) {
	return e.map((e) => e * t);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/generators/keyframes.mjs
function En(e, t) {
	return e.map(() => t || Ee).splice(0, e.length - 1);
}
function Dn({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut" }) {
	let i = /* @__PURE__ */ De(r) ? r.map(je) : je(r) || Ee, a = {
		done: !1,
		value: t[0]
	};
	if (t.length === 2 && !Array.isArray(i) && (!n || n.length !== 2 || n[0] === 0 && n[1] === 1)) {
		let [n, r] = t, o = n === r ? void 0 : (E.mix || tn)(n, r);
		return {
			calculatedDuration: e,
			next: (t) => (a.value = o ? o(i(e > 0 ? T(0, 1, t / e) : 1)) : r, a.done = t >= e, a)
		};
	}
	let o = Sn(Tn(n && n.length === t.length ? n : wn(t), e), t, { ease: Array.isArray(i) ? i : En(t, i) });
	return {
		calculatedDuration: e,
		next: (t) => (a.value = o(t), a.done = t >= e, a)
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/generators/utils/velocity.mjs
var On = 5;
function kn(e, t, n) {
	let r = Math.max(t - On, 0);
	return /* @__PURE__ */ de(n - e(r), t - r);
}
function An(e, t, n = 0) {
	return t <= 0 ? n : e.velocity ? e.velocity(t) : kn((t) => e.next(t).value, t, e.next(t).value);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/get-final.mjs
var jn = (e) => e !== null;
function Mn(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
	let a = e.filter(jn), o = i < 0 || t && n !== "loop" && t % 2 == 1 ? 0 : a.length - 1;
	return !o || r === void 0 ? a[o] : r;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/replace-transition-type.mjs
var Nn = {
	decay: bn,
	inertia: bn,
	tween: Dn,
	keyframes: Dn,
	spring: yn
};
function Pn(e) {
	typeof e.type == "string" && (e.type = Nn[e.type]);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/notify-inspector.mjs
function Fn(e, t) {
	return {
		kind: e,
		animation: t,
		timestamp: He.now(),
		frameTimestamp: Re.timestamp,
		frameIsProcessing: Re.isProcessing
	};
}
function In(e, t, n) {
	let r = globalThis.__MOTION_INSPECT__;
	if (r) try {
		r({
			...Fn("animation-start", e),
			options: n ? {
				...t,
				...n
			} : t
		});
	} catch {}
}
function Ln(e, t) {
	let n = globalThis.__MOTION_INSPECT__;
	if (n) try {
		n({
			...Fn("layout-animation-start", e),
			node: t
		});
	} catch {}
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/WithPromise.mjs
var Rn = class {
	constructor() {
		this.isResolved = !1;
	}
	get finished() {
		return this._finished ||= this.isResolved ? Promise.resolve() : new Promise((e) => {
			this._resolve = e;
		}), this._finished;
	}
	updateFinished() {
		this._finished = this._resolve = void 0, this.isResolved = !1;
	}
	notifyFinished() {
		this.isResolved = !0, this._resolve?.();
	}
	then(e, t) {
		return this.finished.then(e, t);
	}
}, zn = (e) => e / 100, Bn = class extends Rn {
	constructor(e) {
		super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
			done: !1,
			value: void 0
		}, this.stop = () => {
			let { motionValue: e } = this.options;
			e && e.updatedAt !== He.now() && this.tick(He.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.());
		}, this.options = e, this.initAnimation(), this.play(), e.autoplay === !1 && this.pause(), In(this, this.options);
	}
	initAnimation() {
		let { options: e } = this;
		Pn(e);
		let { type: t = Dn, repeat: n = 0, repeatDelay: r = 0, repeatType: i, velocity: a = 0 } = e, { keyframes: o } = e, s = t || Dn;
		s !== Dn && typeof o[0] != "number" && (this.mixKeyframes = oe(zn, tn(o[0], o[1])), o = [0, 100]);
		let c = s(o === e.keyframes ? e : {
			...e,
			keyframes: o
		});
		i === "mirror" && (this.mirroredGenerator = s({
			...e,
			keyframes: [...o].reverse(),
			velocity: -a
		})), c.calculatedDuration === null && (c.calculatedDuration = on(c));
		let { calculatedDuration: l } = c;
		this.calculatedDuration = l, this.resolvedDuration = l + r, this.totalDuration = this.resolvedDuration * (n + 1) - r, this.generator = c;
	}
	updateTime(e) {
		let t = Math.round(e - this.startTime) * this.playbackSpeed;
		this.currentTime = this.holdTime === null ? t : this.holdTime;
	}
	tick(e, t = !1) {
		let { generator: n, totalDuration: r, mixKeyframes: i, mirroredGenerator: a, resolvedDuration: o, calculatedDuration: s } = this;
		if (this.startTime === null) return n.next(0);
		let { delay: c = 0, keyframes: l, repeat: u, repeatType: d, repeatDelay: f, type: p, onUpdate: m, finalKeyframe: h } = this.options;
		this.speed > 0 ? this.startTime = Math.min(this.startTime, e) : this.speed < 0 && (this.startTime = Math.min(e - r / this.speed, this.startTime)), t ? this.currentTime = e : this.updateTime(e);
		let g = this.currentTime - c * (this.playbackSpeed >= 0 ? 1 : -1), _ = this.playbackSpeed >= 0 ? g < 0 : g > r;
		this.currentTime = Math.max(g, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = r);
		let v = this.currentTime, y = n;
		if (u) {
			let e = Math.min(this.currentTime, r) / o, t = Math.floor(e), n = e % 1;
			!n && e >= 1 && (n = 1), n === 1 && t--, t = Math.min(t, u + 1), t % 2 && (d === "reverse" ? (n = 1 - n, f && (n -= f / o)) : d === "mirror" && (y = a)), v = T(0, 1, n) * o;
		}
		let b;
		_ ? (this.delayState.value = l[0], b = this.delayState) : b = y.next(v), i && !_ && (b.value = i(b.value));
		let { done: x } = b;
		!_ && s !== null && (x = this.playbackSpeed >= 0 ? this.currentTime >= r : this.currentTime <= 0);
		let S = this.holdTime === null && (this.state === "finished" || this.state === "running" && x);
		return S && p !== bn && (b.value = Mn(l, this.options, h, this.speed)), m && m(b.value), S && this.finish(), b;
	}
	then(e, t) {
		return this.finished.then(e, t);
	}
	get duration() {
		return /* @__PURE__ */ ue(this.calculatedDuration);
	}
	get iterationDuration() {
		let { delay: e = 0 } = this.options || {};
		return this.duration + /* @__PURE__ */ ue(e);
	}
	get time() {
		return /* @__PURE__ */ ue(this.currentTime);
	}
	set time(e) {
		e = /* @__PURE__ */ le(e), this.currentTime = e, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = e : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = e, this.tick(e));
	}
	getGeneratorVelocity() {
		return An(this.generator, this.currentTime, this.options.velocity);
	}
	get speed() {
		return this.playbackSpeed;
	}
	set speed(e) {
		let t = this.playbackSpeed !== e;
		t && this.driver && this.updateTime(He.now()), this.playbackSpeed = e, t && this.driver && (this.time = /* @__PURE__ */ ue(this.currentTime));
	}
	play() {
		if (this.isStopped) return;
		let { driver: e = nn, startTime: t } = this.options;
		this.driver ||= e((e) => this.tick(e)), this.options.onPlay?.();
		let n = this.driver.now();
		this.state === "finished" ? (this.updateFinished(), this.startTime = n) : this.holdTime === null ? this.startTime ||= t ?? n : this.startTime = n - this.holdTime, this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start();
	}
	pause() {
		this.state = "paused", this.updateTime(He.now()), this.holdTime = this.currentTime;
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
		this.driver &&= (this.driver.stop(), void 0);
	}
	sample(e) {
		return this.startTime = 0, this.tick(e, !0);
	}
	attachTimeline(e) {
		return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), e.observe(this);
	}
}, Vn = /* @__PURE__ */ new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function Hn(e) {
	let [t, n] = e.slice(0, -1).split("(");
	if (t === "drop-shadow") return e;
	let [r] = n.match($e) || [];
	if (!r) return e;
	let i = n.replace(r, ""), a = +!!Vn.has(t);
	return r !== n && (a *= 100), t + "(" + a + i + ")";
}
var Un = /\b([a-z-]*)\(.*?\)/gu, Wn = {
	...Ft,
	getAnimatableNone: (e) => {
		let t = e.match(Un);
		return t ? t.map(Hn).join(" ") : e;
	}
}, Gn = {
	...Ft,
	getAnimatableNone: (e) => {
		let t = Ft.parse(e);
		return Ft.createTransformer(e)(t.map((e) => typeof e == "number" ? 0 : typeof e == "object" ? {
			...e,
			alpha: 1
		} : e));
	}
}, Kn = {
	...Xe,
	transform: Math.round
}, qn = {
	borderWidth: k,
	borderTopWidth: k,
	borderRightWidth: k,
	borderBottomWidth: k,
	borderLeftWidth: k,
	borderRadius: k,
	borderTopLeftRadius: k,
	borderTopRightRadius: k,
	borderBottomRightRadius: k,
	borderBottomLeftRadius: k,
	width: k,
	maxWidth: k,
	height: k,
	maxHeight: k,
	top: k,
	right: k,
	bottom: k,
	left: k,
	inset: k,
	insetBlock: k,
	insetBlockStart: k,
	insetBlockEnd: k,
	insetInline: k,
	insetInlineStart: k,
	insetInlineEnd: k,
	padding: k,
	paddingTop: k,
	paddingRight: k,
	paddingBottom: k,
	paddingLeft: k,
	paddingBlock: k,
	paddingBlockStart: k,
	paddingBlockEnd: k,
	paddingInline: k,
	paddingInlineStart: k,
	paddingInlineEnd: k,
	margin: k,
	marginTop: k,
	marginRight: k,
	marginBottom: k,
	marginLeft: k,
	marginBlock: k,
	marginBlockStart: k,
	marginBlockEnd: k,
	marginInline: k,
	marginInlineStart: k,
	marginInlineEnd: k,
	fontSize: k,
	backgroundPositionX: k,
	backgroundPositionY: k,
	rotate: ut,
	pathRotation: ut,
	rotateX: ut,
	rotateY: ut,
	rotateZ: ut,
	scale: Qe,
	scaleX: Qe,
	scaleY: Qe,
	scaleZ: Qe,
	skew: ut,
	skewX: ut,
	skewY: ut,
	distance: k,
	translateX: k,
	translateY: k,
	translateZ: k,
	x: k,
	y: k,
	z: k,
	perspective: k,
	transformPerspective: k,
	opacity: Ze,
	originX: mt,
	originY: mt,
	originZ: k,
	zIndex: Kn,
	fillOpacity: Ze,
	strokeOpacity: Ze,
	numOctaves: Kn
}, Jn = {
	...qn,
	color: gt,
	backgroundColor: gt,
	outlineColor: gt,
	fill: gt,
	stroke: gt,
	borderColor: gt,
	borderTopColor: gt,
	borderRightColor: gt,
	borderBottomColor: gt,
	borderLeftColor: gt,
	filter: Wn,
	WebkitFilter: Wn,
	mask: Gn,
	WebkitMask: Gn
}, Yn = (e) => Jn[e], Xn = /*@__PURE__*/ new Set([Wn, Gn]);
function Zn(e, t) {
	let n = Yn(e);
	return Xn.has(n) || (n = Ft), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/utils/fill-wildcards.mjs
function Qn(e) {
	for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/dom/parse-transform.mjs
var $n = (e) => e * 180 / Math.PI, er = (e) => nr($n(Math.atan2(e[1], e[0]))), tr = {
	x: 4,
	y: 5,
	translateX: 4,
	translateY: 5,
	scaleX: 0,
	scaleY: 3,
	scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
	rotate: er,
	rotateZ: er,
	skewX: (e) => $n(Math.atan(e[1])),
	skewY: (e) => $n(Math.atan(e[2])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}, nr = (e) => (e %= 360, e < 0 && (e += 360), e), rr = er, ir = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]), ar = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]), or = {
	x: 12,
	y: 13,
	z: 14,
	translateX: 12,
	translateY: 13,
	translateZ: 14,
	scaleX: ir,
	scaleY: ar,
	scale: (e) => (ir(e) + ar(e)) / 2,
	rotateX: (e) => nr($n(Math.atan2(e[6], e[5]))),
	rotateY: (e) => nr($n(Math.atan2(-e[2], e[0]))),
	rotateZ: rr,
	rotate: rr,
	skewX: (e) => $n(Math.atan(e[4])),
	skewY: (e) => $n(Math.atan(e[1])),
	skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function sr(e) {
	return +!!e.includes("scale");
}
function cr(e, t) {
	if (!e || e === "none") return sr(t);
	let n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u), r, i;
	if (n) r = or, i = n;
	else {
		let t = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
		r = tr, i = t;
	}
	if (!i) return sr(t);
	let a = r[t], o = i[1].split(",").map(ur);
	return typeof a == "function" ? a(o) : o[a];
}
var lr = (e, t) => {
	let { transform: n = "none" } = getComputedStyle(e);
	return cr(n, t);
};
function ur(e) {
	return parseFloat(e.trim());
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/keys-transform.mjs
var dr = [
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
], fr = /* @__PURE__ */ new Set([...dr, "pathRotation"]), pr = (e) => e === Xe || e === k, mr = /* @__PURE__ */ new Set([
	"x",
	"y",
	"z"
]), hr = dr.filter((e) => !mr.has(e));
function gr(e) {
	let t = [];
	return hr.forEach((n) => {
		let r = e.getValue(n);
		if (r !== void 0) {
			let e = r.get(), i = +!!n.startsWith("scale");
			if (e === i) return;
			t.push([n, e]), r.set(i);
		}
	}), t;
}
var _r = /* @__PURE__ */ new Set(["bottom", "right"]);
function vr(e, t, n, r, i, a) {
	let o = parseFloat(e);
	if (!isNaN(o)) return o;
	let { min: s, max: c } = t()[n], l = c - s;
	return a === "border-box" ? l : l - parseFloat(r) - parseFloat(i);
}
var yr = {
	width: ({ width: e, paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }, i) => vr(e, i, "x", t, n, r),
	height: ({ height: e, paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }, i) => vr(e, i, "y", t, n, r),
	top: ({ top: e }) => parseFloat(e),
	left: ({ left: e }) => parseFloat(e),
	bottom: ({ top: e }, t) => {
		let { y: n } = t();
		return parseFloat(e) + (n.max - n.min);
	},
	right: ({ left: e }, t) => {
		let { x: n } = t();
		return parseFloat(e) + (n.max - n.min);
	},
	x: ({ transform: e }) => cr(e, "x"),
	y: ({ transform: e }) => cr(e, "y")
};
yr.translateX = yr.x, yr.translateY = yr.y;
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/KeyframesResolver.mjs
var br = /* @__PURE__ */ new Set(), xr = !1, Sr = !1, Cr = !1;
function wr() {
	if (Sr) {
		let e = [], t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
		br.forEach((r) => {
			r.needsMeasurement && (e.push(r), t.add(r.element), _r.has(r.name) && n.add(r.element));
		});
		let r = /* @__PURE__ */ new Map();
		n.forEach((e) => {
			let t = gr(e);
			t.length && (r.set(e, t), e.render());
		}), e.forEach((e) => e.measureInitialState()), t.forEach((e) => {
			e.render();
			let t = r.get(e);
			t && t.forEach(([t, n]) => {
				e.getValue(t)?.set(n);
			});
		}), e.forEach((e) => e.measureEndState()), e.forEach((e) => {
			e.suspendedScrollY !== void 0 && window.scrollTo(0, e.suspendedScrollY);
		});
	}
	Sr = !1, xr = !1, br.forEach((e) => e.complete(Cr)), br.clear();
}
function Tr() {
	br.forEach((e) => {
		e.readKeyframes(), e.needsMeasurement && (Sr = !0);
	});
}
function Er() {
	Cr = !0, Tr(), wr(), Cr = !1;
}
function Dr(e, t, n) {
	if (typeof e == "string") {
		if (te(e) || re(e)) return parseFloat(e);
		if (!Ft.test(e) && Ft.test(n)) return Zn(t, n);
	}
	return e ?? void 0;
}
var Or = class {
	constructor(e, t, n, r, i, a = !1) {
		this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...e], this.onComplete = t, this.name = n, this.motionValue = r, this.element = i, this.isAsync = a;
	}
	scheduleResolve() {
		this.state = "scheduled", this.isAsync ? (br.add(this), xr || (xr = !0, Ie.read(Tr), Ie.resolveKeyframes(wr))) : (this.readKeyframes(), this.complete());
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
		if (e[0] === null) {
			let i = r?.get(), a = e[e.length - 1];
			if (i !== void 0) e[0] = i;
			else if (n && t) {
				let r = Dr(n.readValue(t, a), t, a);
				r !== void 0 && (e[0] = r);
			}
			e[0] === void 0 && (e[0] = a), r && i === void 0 && r.set(e[0]);
		}
		Qn(e);
	}
	setFinalKeyframe() {}
	measureInitialState() {}
	renderEndStyles() {}
	measureEndState() {}
	complete(e = !1) {
		this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e), br.delete(this);
	}
	cancel() {
		this.state === "scheduled" && (br.delete(this), this.state = "pending");
	}
	resume() {
		this.state === "pending" && this.scheduleResolve();
	}
}, kr = (e) => e.startsWith("--");
//#endregion
//#region node_modules/motion-dom/dist/es/render/dom/style-set.mjs
function Ar(e, t, n) {
	kr(t) ? e.style.setProperty(t, n) : e.style[t] = n;
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/supports/flags.mjs
var jr = {};
//#endregion
//#region node_modules/motion-dom/dist/es/utils/supports/memo.mjs
function Mr(e, t) {
	let n = /* @__PURE__ */ ie(e);
	return () => jr[t] ?? n();
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/supports/scroll-timeline.mjs
var Nr = /* @__PURE__ */ Mr(() => window.ScrollTimeline !== void 0, "scrollTimeline"), Pr = /*@__PURE__*/ Mr(() => {
	try {
		document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
	} catch {
		return !1;
	}
	return !0;
}, "linearEasing"), Fr = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`, Ir = {
	linear: "linear",
	ease: "ease",
	easeIn: "ease-in",
	easeOut: "ease-out",
	easeInOut: "ease-in-out",
	circIn: /*@__PURE__*/ Fr([
		0,
		.65,
		.55,
		1
	]),
	circOut: /*@__PURE__*/ Fr([
		.55,
		0,
		1,
		.45
	]),
	backIn: /*@__PURE__*/ Fr([
		.31,
		.01,
		.66,
		-.59
	]),
	backOut: /*@__PURE__*/ Fr([
		.33,
		1.53,
		.69,
		.99
	])
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/easing/map-easing.mjs
function Lr(e, t) {
	if (e) return typeof e == "function" ? Pr() ? rn(e, t) : "ease-out" : /* @__PURE__ */ Oe(e) ? Fr(e) : Array.isArray(e) ? e.map((e) => Lr(e, t) || Ir.easeOut) : Ir[e];
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/start-waapi-animation.mjs
function Rr(e, t, n, { delay: r = 0, duration: i = 300, repeat: a = 0, repeatType: o = "loop", ease: s = "easeOut", times: c } = {}, l = void 0) {
	let u = { [t]: n };
	c && (u.offset = c);
	let d = Lr(s, i);
	Array.isArray(d) && (u.easing = d);
	let f = {
		delay: r,
		duration: i,
		easing: Array.isArray(d) ? "linear" : d,
		fill: "both",
		iterations: a + 1,
		direction: o === "reverse" ? "alternate" : "normal"
	};
	return l && (f.pseudoElement = l), e.animate(u, f);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/generators/utils/is-generator.mjs
function zr(e) {
	return typeof e == "function" && "applyToOptions" in e;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/utils/apply-generator.mjs
function Br({ type: e, ...t }) {
	return zr(e) && Pr() ? e.applyToOptions(t) : (t.duration ??= 300, t.ease ??= "easeOut", t);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/NativeAnimation.mjs
var Vr = class extends Rn {
	constructor(e) {
		if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !e) return;
		let { element: t, name: n, keyframes: r, pseudoElement: i, allowFlatten: a = !1, finalKeyframe: o, onComplete: s } = e;
		this.isPseudoElement = !!i, this.allowFlatten = a, this.options = e, e.type;
		let c = Br(e);
		this.animation = Rr(t, n, r, c, i), c.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
			if (this.finishedTime = this.time, !i) {
				let e = Mn(r, this.options, o, this.speed);
				this.updateMotionValue && this.updateMotionValue(e), Ar(t, n, e), this.animation.cancel();
			}
			s?.(), this.notifyFinished();
		}, In(this, e, c);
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
		} catch {}
	}
	stop() {
		if (this.isStopped) return;
		this.isStopped = !0;
		let { state: e } = this;
		e !== "idle" && e !== "finished" && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel());
	}
	commitStyles() {
		let e = this.options?.element;
		!this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
	}
	get duration() {
		let e = this.animation.effect?.getComputedTiming?.().duration || 0;
		return /* @__PURE__ */ ue(Number(e));
	}
	get iterationDuration() {
		let { delay: e = 0 } = this.options || {};
		return this.duration + /* @__PURE__ */ ue(e);
	}
	get time() {
		return /* @__PURE__ */ ue(Number(this.animation.currentTime) || 0);
	}
	set time(e) {
		let t = this.finishedTime !== null;
		this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = /* @__PURE__ */ le(e), t && this.animation.pause();
	}
	get speed() {
		return this.animation.playbackRate;
	}
	set speed(e) {
		e < 0 && (this.finishedTime = null), this.animation.playbackRate = e;
	}
	get state() {
		return this.finishedTime === null ? this.animation.playState : "finished";
	}
	get startTime() {
		return this.manualStartTime ?? Number(this.animation.startTime);
	}
	set startTime(e) {
		this.manualStartTime = this.animation.startTime = e;
	}
	attachTimeline({ timeline: e, rangeStart: t, rangeEnd: n, observe: r }) {
		return this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }), this.animation.onfinish = null, e && Nr() ? (this.animation.timeline = e, t && (this.animation.rangeStart = t), n && (this.animation.rangeEnd = n), ae) : r(this);
	}
}, Hr = {
	anticipate: Se,
	backInOut: xe,
	circInOut: O
};
function Ur(e) {
	return e in Hr;
}
function Wr(e) {
	typeof e.ease == "string" && Ur(e.ease) && (e.ease = Hr[e.ease]);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/NativeAnimationExtended.mjs
var Gr = 10, Kr = class extends Vr {
	constructor(e) {
		Wr(e), Pn(e), super(e), e.startTime !== void 0 && e.autoplay !== !1 && (this.startTime = e.startTime), this.options = e;
	}
	updateMotionValue(e) {
		let { motionValue: t, onUpdate: n, onComplete: r, element: i, ...a } = this.options;
		if (!t) return;
		if (e !== void 0) {
			t.set(e);
			return;
		}
		let o = new Bn({
			...a,
			autoplay: !1
		}), s = Math.max(Gr, He.now() - this.startTime), c = T(0, Gr, s - Gr), l = o.sample(s).value, { name: u } = this.options;
		i && u && Ar(i, u, l), t.setWithVelocity(o.sample(Math.max(0, s - c)).value, l, c), o.stop();
	}
}, qr = (e, t) => t !== "zIndex" && !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (Ft.test(e) || e === "0") && !e.startsWith("url("));
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/can-animate.mjs
function Jr(e) {
	let t = e[0];
	if (e.length === 1) return !0;
	for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function Yr(e, t, n, r) {
	let i = e[0];
	if (i === null) return !1;
	if (t === "display" || t === "visibility") return !0;
	let a = e[e.length - 1], o = qr(i, t), s = qr(a, t);
	return !o || !s ? (o !== s && `${t}${i}${a}${o ? a : i}`, !1) : Jr(e) || (n === "spring" || zr(n)) && r;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/make-animation-instant.mjs
function Xr(e) {
	e.duration = 0, e.type = "keyframes";
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/utils/accelerated-values.mjs
var Zr = /* @__PURE__ */ new Set([
	"opacity",
	"clipPath",
	"filter",
	"transform",
	"backgroundColor"
]), Qr = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
function $r(e) {
	for (let t = 0; t < e.length; t++) if (typeof e[t] == "string" && Qr.test(e[t])) return !0;
	return !1;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/waapi/supports/waapi.mjs
var ei = /* @__PURE__ */ new Set([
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
]), ti = /*@__PURE__*/ ie(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function ni(e) {
	let { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, type: o, keyframes: s } = e;
	if (!n || !(Zr.has(n) || ei.has(n))) return !1;
	let c = t?.owner?.current;
	if (!(c instanceof HTMLElement) && !(c instanceof SVGElement)) return !1;
	let { onUpdate: l, transformTemplate: u } = t.owner.getProps();
	return ti() && (Zr.has(n) || ei.has(n) && $r(s)) && (n !== "transform" || !u) && !l && !r && i !== "mirror" && a !== 0 && o !== "inertia";
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/AsyncMotionValueAnimation.mjs
var ri = 40, ii = class extends Rn {
	constructor(e) {
		super(), this.stop = () => {
			this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel();
		}, this.createdAt = He.now();
		let { keyframes: t, name: n, motionValue: r, element: i } = e, a = e;
		a.autoplay ??= !0, a.delay ??= 0, a.type ??= "keyframes", a.repeat ??= 0, a.repeatDelay ??= 0, a.repeatType ??= "loop";
		let o = i?.KeyframeResolver || Or;
		this.keyframeResolver = new o(t, (e, t, n) => this.onKeyframesResolved(e, t, a, !n), n, r, i), this.keyframeResolver?.scheduleResolve();
	}
	onKeyframesResolved(e, t, n, r) {
		this.keyframeResolver = void 0;
		let { name: i, type: a, velocity: o, delay: s, isHandoff: c, onUpdate: l } = n;
		this.resolvedAt = He.now();
		let u = !0;
		Yr(e, i, a, o) || (u = !1, (E.instantAnimations || !s) && l?.(Mn(e, n, t)), e[0] = e[e.length - 1], Xr(n), n.repeat = 0);
		let d = r ? this.resolvedAt && this.resolvedAt - this.createdAt > ri ? this.resolvedAt : this.createdAt : void 0, { onComplete: f } = n;
		n.startTime ??= d, n.finalKeyframe = t, n.keyframes = e, n.onComplete = () => {
			f?.(), this.notifyFinished();
		};
		let p = u && !c && ni(n), m;
		if (p) {
			n.element = n.motionValue?.owner?.current;
			try {
				m = new Kr(n);
			} catch {
				m = new Bn(n);
			}
		} else m = new Bn(n);
		this.pendingTimeline &&= (this.stopTimeline = m.attachTimeline(this.pendingTimeline), void 0), this._animation = m;
	}
	get finished() {
		return this._animation ? this._animation.finished : super.finished;
	}
	then(e, t) {
		return this.finished.finally(e).then(() => {});
	}
	get animation() {
		return this._animation || (this.keyframeResolver?.resume(), Er()), this._animation;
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
};
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/calc-child-stagger.mjs
function ai(e, t, n, r = 0, i = 1) {
	let a = Array.from(e).sort((e, t) => e.sortNodePosition(t)).indexOf(t), o = e.size, s = (o - 1) * r;
	return typeof n == "function" ? n(a, o) : i === 1 ? a * r : s - a * r;
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/index.mjs
var oi = 30, si = (e) => !isNaN(parseFloat(e)), ci = { current: void 0 }, li = class {
	constructor(e, t = {}) {
		this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (e) => {
			let t = He.now();
			if (this.updatedAt !== t && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(e), this.current !== this.prev && (this.notifyChange(), this.dependents)) for (let e of this.dependents) e.dirty();
		}, this.hasAnimated = !1, this.setCurrent(e), this.owner = t.owner;
	}
	setCurrent(e) {
		this.current = e, this.updatedAt = He.now(), this.canTrackVelocity === null && e !== void 0 && (this.canTrackVelocity = si(this.current));
	}
	setPrevFrameValue(e = this.current) {
		this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt;
	}
	onChange(e) {
		return this.on("change", e);
	}
	on(e, t) {
		var n;
		return e === "change" ? this.onChangeSubscribe(t) : ((n = this.events)[e] || (n[e] = new ce())).add(t);
	}
	onChangeSubscribe(e) {
		let { events: t } = this;
		return !t.change && !this.changeSubscriber ? this.changeSubscriber = e : (t.change || (t.change = new ce(), t.change.add(this.changeSubscriber), this.changeSubscriber = void 0), t.change.add(e)), () => {
			this.changeSubscriber === e ? this.changeSubscriber = void 0 : t.change?.remove(e), this.stopIfUnobserved();
		};
	}
	stopIfUnobserved() {
		Ie.read(() => {
			!this.changeSubscriber && !this.events.change?.getSize() && this.stop();
		});
	}
	clearListeners() {
		this.changeSubscriber = void 0;
		for (let e in this.events) this.events[e].clear();
	}
	attach(e, t) {
		this.passiveEffect = e, this.stopPassiveEffect = t;
	}
	set(e) {
		this.passiveEffect ? this.passiveEffect(e, this.updateAndNotify) : this.updateAndNotify(e);
	}
	setWithVelocity(e, t, n) {
		this.set(t), this.prev = void 0, this.prevFrameValue = e, this.prevUpdatedAt = this.updatedAt - n;
	}
	jump(e, t = !0) {
		this.updateAndNotify(e), this.prev = e, this.prevUpdatedAt = this.prevFrameValue = void 0, t && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
	}
	dirty() {
		this.notifyChange();
	}
	notifyChange() {
		let { current: e, changeSubscriber: t } = this;
		t ? t(e) : this.events.change?.notify(e);
	}
	addDependent(e) {
		this.dependents ||= /* @__PURE__ */ new Set(), this.dependents.add(e);
	}
	removeDependent(e) {
		this.dependents && this.dependents.delete(e);
	}
	get() {
		return ci.current && ci.current.push(this), this.current;
	}
	getPrevious() {
		return this.prev;
	}
	getVelocity() {
		let e = He.now();
		if (!this.canTrackVelocity || this.prevFrameValue === void 0 || e - this.updatedAt > oi) return 0;
		let t = Math.min(this.updatedAt - this.prevUpdatedAt, oi);
		return /* @__PURE__ */ de(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
	}
	start(e) {
		return this.stop(), new Promise((t) => {
			this.hasAnimated = !0;
			let n = !1, r;
			r = e(() => {
				n = !0, this.events.animationComplete?.notify(), this.animation === r && this.clearAnimation(), t();
			}), n || (this.animation = r), this.events.animationStart?.notify();
		});
	}
	stop() {
		this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation();
	}
	isAnimating() {
		return !!this.animation;
	}
	clearAnimation() {
		this.animation = void 0;
	}
	destroy() {
		this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect();
	}
};
function ui(e, t) {
	return new li(e, t);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/resolve-transition.mjs
function di(e, t) {
	if (e?.inherit && t) {
		let { inherit: n, ...r } = e;
		return {
			...t,
			...r
		};
	}
	return e;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/get-value-transition.mjs
function fi(e, t) {
	let n = e?.[t] ?? e?.default ?? e;
	return n === e ? n : di(n, e);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/utils/default-transitions.mjs
var pi = {
	type: "spring",
	stiffness: 500,
	damping: 25,
	restSpeed: 10
}, mi = (e) => ({
	type: "spring",
	stiffness: 550,
	damping: e === 0 ? 2 * Math.sqrt(550) : 30,
	restSpeed: 10
}), hi = {
	type: "keyframes",
	duration: .8
}, gi = {
	type: "keyframes",
	ease: [
		.25,
		.1,
		.35,
		1
	],
	duration: .3
}, _i = (e, { keyframes: t }) => t.length > 2 ? hi : fr.has(e) ? e.startsWith("scale") ? mi(t[1]) : pi : gi, vi = /* @__PURE__ */ new Set([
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
function yi(e) {
	for (let t in e) if (!vi.has(t)) return !0;
	return !1;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/interfaces/motion-value.mjs
var bi = (e, t, n, r = {}, i, a) => (o) => {
	let s = fi(r, e) || {}, c = s.delay || r.delay || 0, { elapsed: l = 0 } = r;
	l -= /* @__PURE__ */ le(c);
	let u = {
		keyframes: Array.isArray(n) ? n : [null, n],
		ease: "easeOut",
		velocity: t.getVelocity(),
		...s,
		delay: -l,
		onUpdate: (e) => {
			t.set(e), s.onUpdate && s.onUpdate(e);
		},
		onComplete: () => {
			o(), s.onComplete && s.onComplete();
		},
		name: e,
		motionValue: t,
		element: a ? void 0 : i
	};
	yi(s) || Object.assign(u, _i(e, u)), u.duration &&= /* @__PURE__ */ le(u.duration), u.repeatDelay &&= /* @__PURE__ */ le(u.repeatDelay), u.from !== void 0 && (u.keyframes[0] = u.from);
	let d = !1;
	if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (Xr(u), u.delay === 0 && (d = !0)), (E.instantAnimations || E.skipAnimations || i?.shouldSkipAnimations || s.skipAnimations) && (d = !0, Xr(u), u.delay = 0), u.allowFlatten = !s.type && !s.ease, d && !a && t.get() !== void 0) {
		let e = Mn(u.keyframes, s);
		if (e !== void 0) {
			Ie.update(() => {
				u.onUpdate(e), u.onComplete();
			});
			return;
		}
	}
	return s.isSync ? new Bn(u) : new ii(u);
}, xi = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function Si(e) {
	let t = xi.exec(e);
	if (!t) return [,];
	let [, n, r, i] = t;
	return [`--${n ?? r}`, i];
}
function Ci(e, t, n = 1) {
	`${e}`;
	let [r, i] = Si(e);
	if (!r) return;
	let a = window.getComputedStyle(t).getPropertyValue(r);
	if (a) {
		let e = a.trim();
		return te(e) ? parseFloat(e) : e;
	}
	return qe(i) ? Ci(i, t, n + 1) : i;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/resolve-variants.mjs
function wi(e) {
	let t = [{}, {}];
	return e?.values.forEach((e, n) => {
		t[0][n] = e.get(), t[1][n] = e.getVelocity();
	}), t;
}
function Ti(e, t, n, r) {
	if (typeof t == "function") {
		let [i, a] = wi(r);
		t = t(n === void 0 ? e.custom : n, i, a);
	}
	if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
		let [i, a] = wi(r);
		t = t(n === void 0 ? e.custom : n, i, a);
	}
	return t;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/resolve-dynamic-variants.mjs
function Ei(e, t, n) {
	let r = e.getProps();
	return Ti(r, t, n === void 0 ? r.custom : n, e);
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/keys-position.mjs
var Di = /* @__PURE__ */ new Set([
	"width",
	"height",
	"top",
	"left",
	"right",
	"bottom",
	...dr
]), Oi = (e) => Array.isArray(e);
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/setters.mjs
function ki(e, t, n) {
	e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, ui(n));
}
function Ai(e) {
	return Oi(e) ? e[e.length - 1] || 0 : e;
}
function ji(e, t) {
	let { transitionEnd: n = {}, transition: r = {}, ...i } = Ei(e, t) || {};
	i = {
		...i,
		...n
	};
	for (let t in i) ki(e, t, Ai(i[t]));
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/utils/is-motion-value.mjs
var Mi = (e) => !!(e && e.getVelocity);
//#endregion
//#region node_modules/motion-dom/dist/es/value/will-change/is.mjs
function Ni(e) {
	return !!(Mi(e) && e.add);
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/will-change/add-will-change.mjs
function Pi(e, t) {
	let n = e.getValue("willChange");
	if (Ni(n)) return n.add(t);
	if (!n && E.WillChange) {
		let n = new E.WillChange("auto");
		e.addValue("willChange", n), n.add(t);
	}
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/dom/utils/camel-to-dash.mjs
function Fi(e) {
	return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
var Ii = "data-" + Fi("framerAppearId");
//#endregion
//#region node_modules/motion-dom/dist/es/animation/optimized-appear/get-appear-id.mjs
function Li(e) {
	return e.props[Ii];
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/interfaces/visual-element-target.mjs
var Ri = typeof window < "u";
function zi({ protectedKeys: e, needsAnimating: t }, n) {
	let r = e.hasOwnProperty(n) && t[n] !== !0;
	return t[n] = !1, r;
}
function Bi(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
	let { transition: a, transitionEnd: o, ...s } = t, c = e.getDefaultTransition();
	a = a ? di(a, c) : c;
	let l = a?.reduceMotion, u = a?.skipAnimations;
	r && (a = r);
	let d = [], f = i && e.animationState && e.animationState.getState()[i], p = a?.path;
	p && p.animateVisualElement(e, s, a, n, d);
	for (let t in s) {
		let r = e.getValue(t, e.latestValues[t] ?? null), i = s[t];
		if (i === void 0 || f && zi(f, t)) continue;
		let o = {
			delay: n,
			...fi(a || {}, t)
		};
		u && (o.skipAnimations = !0);
		let c = r.get();
		if (c !== void 0 && !r.isAnimating() && !Array.isArray(i) && i === c && !o.velocity) {
			Ie.update(() => r.set(i));
			continue;
		}
		let p = !1;
		if (Ri && window.MotionHandoffAnimation) {
			let n = Li(e);
			if (n) {
				let e = window.MotionHandoffAnimation(n, t, Ie);
				e !== null && (o.startTime = e, p = !0);
			}
		}
		Pi(e, t);
		let m = l ?? e.shouldReduceMotion;
		r.start(bi(t, r, i, m && Di.has(t) ? { type: !1 } : o, e, p));
		let h = r.animation;
		h && d.push(h);
	}
	if (o) {
		let t = () => Ie.update(() => {
			o && ji(e, o);
		});
		d.length ? Promise.all(d).then(t) : t();
	}
	return d;
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/interfaces/visual-element-variant.mjs
function Vi(e, t, n = {}) {
	let r = Ei(e, t, n.type === "exit" ? e.presenceContext?.custom : void 0), { transition: i = e.getDefaultTransition() || {} } = r || {};
	n.transitionOverride && (i = n.transitionOverride);
	let a = r ? () => Promise.all(Bi(e, r, n)) : () => Promise.resolve(), o = e.variantChildren && e.variantChildren.size ? (r = 0) => {
		let { delayChildren: a = 0, staggerChildren: o, staggerDirection: s } = i;
		return Hi(e, t, r, a, o, s, n);
	} : () => Promise.resolve(), { when: s } = i;
	if (s) {
		let [e, t] = s === "beforeChildren" ? [a, o] : [o, a];
		return e().then(() => t());
	}
	return Promise.all([a(), o(n.delay)]);
}
function Hi(e, t, n = 0, r = 0, i = 0, a = 1, o) {
	let s = [];
	for (let c of e.variantChildren) c.notify("AnimationStart", t), s.push(Vi(c, t, {
		...o,
		delay: n + (typeof r == "function" ? 0 : r) + ai(e.variantChildren, c, r, i, a)
	}).then(() => c.notify("AnimationComplete", t)));
	return Promise.all(s);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/interfaces/visual-element.mjs
function Ui(e, t, n = {}) {
	e.notify("AnimationStart", t);
	let r;
	if (Array.isArray(t)) {
		let i = t.map((t) => Vi(e, t, n));
		r = Promise.all(i);
	} else if (typeof t == "string") r = Vi(e, t, n);
	else {
		let i = typeof t == "function" ? Ei(e, t, n.custom) : t;
		r = Promise.all(Bi(e, i, n));
	}
	return r.then(() => {
		e.notify("AnimationComplete", t);
	});
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/auto.mjs
var Wi = {
	test: (e) => e === "auto",
	parse: (e) => e
}, Gi = (e) => (t) => t.test(e), Ki = [
	Xe,
	k,
	dt,
	ut,
	pt,
	ft,
	Wi
], qi = (e) => Ki.find(Gi(e));
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/utils/is-none.mjs
function Ji(e) {
	return typeof e == "number" ? e === 0 : e === null || e === "none" || e === "0" || re(e);
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/utils/make-none-animatable.mjs
var Yi = /* @__PURE__ */ new Set([
	"auto",
	"none",
	"0"
]);
function Xi(e, t, n) {
	let r = 0, i;
	for (; r < e.length && !i;) {
		let t = e[r];
		typeof t == "string" && !Yi.has(t) && Dt(t) && (i = e[r]), r++;
	}
	if (i && n) for (let r of t) e[r] !== i && (e[r] = Zn(n, i));
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/keyframes/DOMKeyframesResolver.mjs
var Zi = class extends Or {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i, !0);
	}
	readKeyframes() {
		let { unresolvedKeyframes: e, element: t, name: n } = this;
		if (!t || !t.current) return;
		super.readKeyframes();
		for (let n = 0; n < e.length; n++) {
			let r = e[n];
			if (typeof r == "string" && (r = r.trim(), qe(r))) {
				let i = Ci(r, t.current);
				i !== void 0 && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r);
			}
		}
		if (this.resolveNoneKeyframes(), !Di.has(n) || e.length !== 2) return;
		let [r, i] = e;
		if (typeof r == "number" && typeof i == "number") return;
		let a = qi(r), o = qi(i);
		if (Ye(r) !== Ye(i) && yr[n]) {
			this.needsMeasurement = !0;
			return;
		}
		if (a !== o) {
			if (pr(a) && pr(o)) for (let t = 0; t < e.length; t++) {
				let n = e[t];
				typeof n == "string" && (e[t] = parseFloat(n));
			}
			else yr[n] && (this.needsMeasurement = !0);
		}
	}
	resolveNoneKeyframes() {
		let { unresolvedKeyframes: e, name: t } = this, n = [];
		for (let t = 0; t < e.length; t++) (e[t] === null || Ji(e[t])) && n.push(t);
		n.length && Xi(e, n, t);
	}
	measure() {
		let { element: e, name: t } = this;
		return yr[t](window.getComputedStyle(e.current), () => e.measureViewportBox());
	}
	measureInitialState() {
		let { element: e, unresolvedKeyframes: t, name: n } = this;
		if (!e || !e.current) return;
		n === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = this.measure(), t[0] = this.measuredOrigin;
		let r = t[t.length - 1];
		r !== void 0 && this.motionValue?.jump(r, !1);
	}
	measureEndState() {
		let { element: e, unresolvedKeyframes: t } = this;
		if (!e || !e.current) return;
		this.motionValue?.jump(this.measuredOrigin, !1);
		let n = t.length - 1, r = t[n];
		t[n] = this.measure(), r !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = r), this.removedTransforms?.length && this.removedTransforms.forEach(([t, n]) => {
			e.getValue(t).set(n);
		}), this.resolveNoneKeyframes();
	}
}, Qi = [
	"borderTopLeftRadius",
	"borderTopRightRadius",
	"borderBottomRightRadius",
	"borderBottomLeftRadius"
];
//#endregion
//#region node_modules/motion-dom/dist/es/utils/is-html-element.mjs
function $i(e) {
	return ne(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
}
//#endregion
//#region node_modules/motion-dom/dist/es/utils/is-svg-element.mjs
function ea(e) {
	return ne(e) && "ownerSVGElement" in e;
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/types/utils/get-as-type.mjs
var ta = (e, t) => t && typeof e == "number" ? t.transform(e) : e;
//#endregion
//#region node_modules/motion-dom/dist/es/utils/resolve-elements.mjs
function na(e, t, n) {
	if (e == null) return [];
	if (e instanceof EventTarget) return [e];
	if (typeof e == "string") {
		let r = document;
		t && (r = t.current);
		let i = n?.[e] ?? r.querySelectorAll(e);
		return i ? Array.from(i) : [];
	}
	return Array.from(e).filter((e) => e != null);
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/html/utils/build-transform.mjs
var ra = {
	x: "translateX",
	y: "translateY",
	z: "translateZ",
	transformPerspective: "perspective"
}, ia = dr.length;
function aa(e, t, n) {
	let r = "", i = !0;
	for (let a = 0; a < ia; a++) {
		let o = dr[a], s = e[o];
		if (s === void 0) continue;
		let c = !0;
		if (typeof s == "number") c = s === +!!o.startsWith("scale");
		else {
			let e = parseFloat(s);
			c = o.startsWith("scale") ? e === 1 : e === 0;
		}
		if (!c || n) {
			let e = ta(s, qn[o]);
			if (!c) {
				i = !1;
				let t = ra[o] || o;
				r += `${t}(${e}) `;
			}
			n && (t[o] = e);
		}
	}
	let a = e.pathRotation;
	return a && (i = !1, r += `rotate(${ta(a, qn.pathRotation)}) `), r = r.trim(), n ? r = n(t, i ? "" : r) : i && (r = "none"), r;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/html/utils/build-styles.mjs
function oa(e, t, n) {
	let { style: r, vars: i, transformOrigin: a } = e, o = !1, s = !1;
	for (let e in t) {
		let n = t[e];
		if (fr.has(e)) {
			o = !0;
			continue;
		}
		if (Ge(e)) {
			i[e] = n;
			continue;
		}
		{
			let t = ta(n, qn[e]);
			e.startsWith("origin") ? (s = !0, a[e] = t) : r[e] = t;
		}
	}
	if (t.transform || (o || n ? r.transform = aa(t, e.transform, n) : r.transform &&= "none"), s) {
		let { originX: e = "50%", originY: t = "50%", originZ: n = 0 } = a;
		r.transformOrigin = `${e} ${t} ${n}`;
	}
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/svg/utils/path.mjs
var sa = {
	offset: "stroke-dashoffset",
	array: "stroke-dasharray"
}, ca = {
	offset: "strokeDashoffset",
	array: "strokeDasharray"
};
function la(e, t, n = 1, r = 0, i = !0) {
	e.pathLength = 1;
	let a = i ? sa : ca;
	e[a.offset] = `${-r}`, e[a.array] = `${t} ${n}`;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/svg/utils/build-attrs.mjs
var ua = [
	"transform",
	"opacity",
	"offsetDistance",
	"offsetPath",
	"offsetRotate",
	"offsetAnchor"
];
function da(e, { attrX: t, attrY: n, attrScale: r, pathLength: i, pathSpacing: a = 1, pathOffset: o = 0, ...s }, c, l, u) {
	if (oa(e, s, l), c) {
		e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
		return;
	}
	e.attrs = e.style, e.style = {};
	let { attrs: d, style: f } = e;
	for (let e of ua) d[e] !== void 0 && (f[e] = d[e], delete d[e]);
	(f.transform || d.transformOrigin) && (f.transformOrigin = d.transformOrigin ?? "50% 50%", delete d.transformOrigin), f.transform && (f.transformBox = u?.transformBox ?? "fill-box", delete d.transformBox), t !== void 0 && (d.x = t), n !== void 0 && (d.y = n), r !== void 0 && (d.scale = r), i !== void 0 && la(d, i, a, o, !1);
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/geometry/conversion.mjs
function fa({ top: e, left: t, right: n, bottom: r }) {
	return {
		x: {
			min: t,
			max: n
		},
		y: {
			min: e,
			max: r
		}
	};
}
function pa({ x: e, y: t }) {
	return {
		top: t.min,
		right: e.max,
		bottom: t.max,
		left: e.min
	};
}
function ma(e, t) {
	if (!t) return e;
	let n = t({
		x: e.left,
		y: e.top
	}), r = t({
		x: e.right,
		y: e.bottom
	});
	return {
		top: n.y,
		left: n.x,
		bottom: r.y,
		right: r.x
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/utils/has-transform.mjs
function A(e) {
	return e === void 0 || e === 1;
}
function ha({ scale: e, scaleX: t, scaleY: n }) {
	return !A(e) || !A(t) || !A(n);
}
function ga(e) {
	return ha(e) || _a(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function _a(e) {
	return va(e.x) || va(e.y);
}
function va(e) {
	return e && e !== "0%";
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/geometry/delta-apply.mjs
function ya(e, t, n) {
	return n + t * (e - n);
}
function ba(e, t, n, r, i) {
	return i !== void 0 && (e = ya(e, i, r)), ya(e, n, r) + t;
}
function xa(e, t = 0, n = 1, r, i) {
	e.min = ba(e.min, t, n, r, i), e.max = ba(e.max, t, n, r, i);
}
function Sa(e, { x: t, y: n }) {
	xa(e.x, t.translate, t.scale, t.originPoint), xa(e.y, n.translate, n.scale, n.originPoint);
}
var Ca = .999999999999, wa = 1.0000000000001;
function Ta(e, t, n, r = !1) {
	let i = n.length;
	if (!i) return;
	t.x = t.y = 1;
	let a, o;
	for (let s = 0; s < i; s++) {
		a = n[s], o = a.projectionDelta;
		let { visualElement: i } = a.options;
		i && i.props.style && i.props.style.display === "contents" || (r && a.options.layoutScroll && a.scroll && a !== a.root && (Ea(e.x, -a.scroll.offset.x), Ea(e.y, -a.scroll.offset.y)), o && (t.x *= o.x.scale, t.y *= o.y.scale, Sa(e, o)), r && ga(a.latestValues) && ka(e, a.latestValues, a.layout?.layoutBox));
	}
	t.x < wa && t.x > Ca && (t.x = 1), t.y < wa && t.y > Ca && (t.y = 1);
}
function Ea(e, t) {
	e.min += t, e.max += t;
}
function Da(e, t, n, r, i = .5) {
	xa(e, t, n, zt(e.min, e.max, i), r);
}
function Oa(e, t) {
	return typeof e == "string" ? parseFloat(e) / 100 * (t.max - t.min) : e;
}
function ka(e, t, n) {
	let r = n ?? e;
	Da(e.x, Oa(t.x, r.x), t.scaleX, t.scale, t.originX), Da(e.y, Oa(t.y, r.y), t.scaleY, t.scale, t.originY);
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/utils/measure.mjs
function Aa(e, t) {
	return fa(ma(e.getBoundingClientRect(), t));
}
function ja(e, t, n) {
	let r = Aa(e, n), { scroll: i } = t;
	return i && (Ea(r.x, i.offset.x), Ea(r.y, i.offset.y)), r;
}
//#endregion
//#region node_modules/motion-dom/dist/es/frameloop/microtask.mjs
var { schedule: Ma, cancel: Na } = /* @__PURE__ */ Fe(queueMicrotask, !1), Pa = {
	x: !1,
	y: !1
};
function Fa() {
	return Pa.x || Pa.y;
}
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/drag/state/set-active.mjs
function Ia(e) {
	return e === "x" || e === "y" ? Pa[e] ? null : (Pa[e] = !0, () => {
		Pa[e] = !1;
	}) : Pa.x || Pa.y ? null : (Pa.x = Pa.y = !0, () => {
		Pa.x = Pa.y = !1;
	});
}
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/utils/setup.mjs
function La(e, t) {
	let n = na(e), r = new AbortController();
	return [
		n,
		{
			passive: !0,
			...t,
			signal: r.signal
		},
		() => r.abort()
	];
}
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/hover.mjs
function Ra(e) {
	return !(e.pointerType === "touch" || Fa());
}
function za(e, t, n = {}) {
	let [r, i, a] = La(e, n);
	return r.forEach((e) => {
		let n = !1, r = !1, a, o = () => {
			e.removeEventListener("pointerleave", u);
		}, s = (e) => {
			a &&= (a(e), void 0), o();
		}, c = (e) => {
			n = !1, window.removeEventListener("pointerup", c), window.removeEventListener("pointercancel", c), r && (r = !1, s(e));
		}, l = () => {
			n = !0, window.addEventListener("pointerup", c, i), window.addEventListener("pointercancel", c, i);
		}, u = (e) => {
			if (e.pointerType !== "touch") {
				if (n) {
					r = !0;
					return;
				}
				s(e);
			}
		};
		e.addEventListener("pointerenter", (n) => {
			if (!Ra(n)) return;
			r = !1;
			let o = t(e, n);
			typeof o == "function" && (a = o, e.addEventListener("pointerleave", u, i));
		}, i), e.addEventListener("pointerdown", l, i);
	}), a;
}
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/utils/is-node-or-child.mjs
var Ba = (e, t) => t ? e === t || Ba(e, t.parentElement) : !1, Va = (e) => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1, Ha = /* @__PURE__ */ new Set([
	"BUTTON",
	"INPUT",
	"SELECT",
	"TEXTAREA",
	"A"
]);
function Ua(e) {
	return Ha.has(e.tagName) || e.isContentEditable === !0;
}
var Wa = /* @__PURE__ */ new Set([
	"INPUT",
	"SELECT",
	"TEXTAREA"
]);
function Ga(e) {
	return Wa.has(e.tagName) || e.isContentEditable === !0;
}
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/press/utils/state.mjs
var Ka = /* @__PURE__ */ new WeakSet();
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/press/utils/keyboard.mjs
function qa(e) {
	return (t) => {
		t.key === "Enter" && e(t);
	};
}
function Ja(e, t) {
	e.dispatchEvent(new PointerEvent("pointer" + t, {
		isPrimary: !0,
		bubbles: !0
	}));
}
var Ya = (e, t) => {
	let n = e.currentTarget;
	if (!n) return;
	let r = qa(() => {
		if (Ka.has(n)) return;
		Ja(n, "down");
		let e = qa(() => {
			Ja(n, "up");
		});
		n.addEventListener("keyup", e, t), n.addEventListener("blur", () => Ja(n, "cancel"), t);
	});
	n.addEventListener("keydown", r, t), n.addEventListener("blur", () => n.removeEventListener("keydown", r), t);
};
//#endregion
//#region node_modules/motion-dom/dist/es/gestures/press/index.mjs
function Xa(e) {
	return Va(e) && !Fa();
}
var Za = /* @__PURE__ */ new WeakSet();
function Qa(e, t, n = {}) {
	let [r, i, a] = La(e, n), o = (e) => {
		let r = e.currentTarget;
		if (!Xa(e) || Za.has(e)) return;
		Ka.add(r), n.stopPropagation && Za.add(e);
		let a = t(r, e), o = {
			...i,
			capture: !0
		}, s = (e, t) => {
			window.removeEventListener("pointerup", c, o), window.removeEventListener("pointercancel", l, o), Ka.has(r) && Ka.delete(r), Xa(e) && typeof a == "function" && a(e, { success: t });
		}, c = (e) => {
			s(e, r === window || r === document || n.useGlobalTarget || Ba(r, e.target));
		}, l = (e) => {
			s(e, !1);
		};
		window.addEventListener("pointerup", c, o), window.addEventListener("pointercancel", l, o);
	};
	return r.forEach((e) => {
		(n.useGlobalTarget ? window : e).addEventListener("pointerdown", o, i), $i(e) && (e.addEventListener("focus", (e) => Ya(e, i)), !Ua(e) && !e.hasAttribute("tabindex") && (e.tabIndex = 0));
	}), a;
}
//#endregion
//#region node_modules/motion-dom/dist/es/resize/handle-element.mjs
var $a = /* @__PURE__ */ new WeakMap(), eo, to = (e, t, n) => (r, i) => i && i[0] ? i[0][e + "Size"] : ea(r) && "getBBox" in r ? r.getBBox()[t] : r[n], no = /*@__PURE__*/ to("inline", "width", "offsetWidth"), ro = /*@__PURE__*/ to("block", "height", "offsetHeight");
function io({ target: e, borderBoxSize: t }) {
	$a.get(e)?.forEach((n) => {
		n(e, {
			get width() {
				return no(e, t);
			},
			get height() {
				return ro(e, t);
			}
		});
	});
}
function ao(e) {
	e.forEach(io);
}
function oo() {
	typeof ResizeObserver < "u" && (eo = new ResizeObserver(ao));
}
function so(e, t) {
	eo || oo();
	let n = na(e);
	return n.forEach((e) => {
		let n = $a.get(e);
		n || (n = /* @__PURE__ */ new Set(), $a.set(e, n)), n.add(t), eo?.observe(e);
	}), () => {
		n.forEach((e) => {
			let n = $a.get(e);
			n?.delete(t), n?.size || eo?.unobserve(e);
		});
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/resize/handle-window.mjs
var co = /* @__PURE__ */ new Set(), lo;
function uo() {
	lo = () => {
		let e = {
			get width() {
				return window.innerWidth;
			},
			get height() {
				return window.innerHeight;
			}
		};
		co.forEach((t) => t(e));
	}, window.addEventListener("resize", lo);
}
function fo(e) {
	return co.add(e), lo || uo(), () => {
		co.delete(e), !co.size && typeof lo == "function" && (window.removeEventListener("resize", lo), lo = void 0);
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/resize/index.mjs
function po(e, t) {
	return typeof e == "function" ? fo(e) : so(e, t);
}
//#endregion
//#region node_modules/motion-dom/dist/es/stats/buffer.mjs
var mo = {
	value: null,
	addProjectionMetrics: null
};
//#endregion
//#region node_modules/motion-dom/dist/es/utils/is-svg-svg-element.mjs
function ho(e) {
	return ea(e) && e.tagName === "svg";
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/geometry/models.mjs
var go = () => ({
	translate: 0,
	scale: 1,
	origin: 0,
	originPoint: 0
}), _o = () => ({
	x: go(),
	y: go()
}), vo = () => ({
	min: 0,
	max: 0
}), yo = () => ({
	x: vo(),
	y: vo()
}), bo = /* @__PURE__ */ new WeakMap();
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/is-animation-controls.mjs
function xo(e) {
	return typeof e == "object" && !!e && typeof e.start == "function";
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/is-variant-label.mjs
function So(e) {
	return typeof e == "string" || Array.isArray(e);
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/variant-props.mjs
var Co = [
	"animate",
	"whileInView",
	"whileFocus",
	"whileHover",
	"whileTap",
	"whileDrag",
	"exit"
], wo = ["initial", ...Co];
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/is-controlling-variants.mjs
function To(e) {
	if (xo(e.animate)) return !0;
	for (let t = 0; t < wo.length; t++) if (So(e[wo[t]])) return !0;
	return !1;
}
function Eo(e) {
	return !!(To(e) || e.variants);
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/motion-values.mjs
function Do(e, t, n) {
	for (let r in t) {
		let i = t[r], a = n[r];
		if (Mi(i)) e.addValue(r, i);
		else if (Mi(a)) e.addValue(r, ui(i, { owner: e }));
		else if (a !== i) {
			if (e.hasValue(r)) {
				let t = e.getValue(r);
				t.liveStyle === !0 ? t.jump(i) : t.hasAnimated || t.set(i);
			} else {
				let t = e.getStaticValue(r);
				e.addValue(r, ui(t === void 0 ? i : t, { owner: e }));
			}
		}
	}
	for (let r in n) t[r] === void 0 && e.removeValue(r);
	return t;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/reduced-motion/state.mjs
var Oo = { current: null }, ko = { current: !1 }, Ao = typeof window < "u";
function jo() {
	if (ko.current = !0, Ao) {
		if (window.matchMedia) {
			let e = window.matchMedia("(prefers-reduced-motion)"), t = () => Oo.current = e.matches;
			e.addEventListener("change", t), t();
		} else Oo.current = !1;
	}
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/VisualElement.mjs
var Mo = [
	"AnimationStart",
	"AnimationComplete",
	"Update",
	"BeforeLayoutMeasure",
	"LayoutMeasure",
	"LayoutAnimationStart",
	"LayoutAnimationComplete"
], No = {};
function Po(e) {
	No = e;
}
function Fo() {
	return No;
}
var Io = class {
	scrapeMotionValuesFromProps(e, t, n) {
		return {};
	}
	constructor({ parent: e, props: t, presenceContext: n, reducedMotionConfig: r, skipAnimations: i, blockInitialAnimation: a, visualState: o }, s = {}) {
		this.current = null, this.children = /* @__PURE__ */ new Set(), this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = /* @__PURE__ */ new Map(), this.KeyframeResolver = Or, this.features = {}, this.valueSubscriptions = /* @__PURE__ */ new Map(), this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
			this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
		}, this.renderScheduledAt = 0, this.scheduleRender = () => {
			let e = He.now();
			this.renderScheduledAt < e && (this.renderScheduledAt = e, Ie.render(this.render, !1, !0));
		};
		let { latestValues: c, renderState: l } = o;
		this.latestValues = c, this.baseTarget = { ...c }, this.initialValues = t.initial ? { ...c } : {}, this.renderState = l, this.parent = e, this.props = t, this.presenceContext = n, this.depth = e ? e.depth + 1 : 0, this.reducedMotionConfig = r, this.skipAnimationsConfig = i, this.options = s, this.blockInitialAnimation = !!a, this.isControllingVariants = To(t), this.isVariantNode = Eo(t), this.isVariantNode && (this.variantChildren = /* @__PURE__ */ new Set()), this.manuallyAnimateOnMount = !!(e && e.current);
		let { willChange: u, ...d } = this.scrapeMotionValuesFromProps(t, {}, this);
		for (let e in d) {
			let t = d[e];
			c[e] !== void 0 && Mi(t) && t.set(c[e]);
		}
	}
	mount(e) {
		if (this.hasBeenMounted) for (let e in this.initialValues) this.values.get(e)?.jump(this.initialValues[e]), this.latestValues[e] = this.initialValues[e];
		this.current = e, bo.set(e, this), this.projection && !this.projection.instance && this.projection.mount(e), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((e, t) => this.bindToMotionValue(t, e)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (ko.current || jo(), this.shouldReduceMotion = Oo.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0;
	}
	unmount() {
		this.projection && this.projection.unmount(), Le(this.notifyUpdate), Le(this.render), this.valueSubscriptions.forEach((e) => e()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
		for (let e in this.events) this.events[e].clear();
		for (let e in this.features) {
			let t = this.features[e];
			t && (t.unmount(), t.isMounted = !1);
		}
		this.current = null;
	}
	addChild(e) {
		this.children.add(e), this.enteringChildren ??= /* @__PURE__ */ new Set(), this.enteringChildren.add(e);
	}
	removeChild(e) {
		this.children.delete(e), this.enteringChildren && this.enteringChildren.delete(e);
	}
	bindToMotionValue(e, t) {
		if (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(), t.accelerate && Zr.has(e) && this.current instanceof HTMLElement) {
			let { factory: n, keyframes: r, times: i, ease: a, duration: o } = t.accelerate, s = new Vr({
				element: this.current,
				name: e,
				keyframes: r,
				times: i,
				ease: a,
				duration: /* @__PURE__ */ le(o)
			}), c = n(s);
			this.valueSubscriptions.set(e, () => {
				c(), s.cancel();
			});
			return;
		}
		let n = fr.has(e);
		n && this.onBindTransform && this.onBindTransform();
		let r = t.on("change", (t) => {
			this.latestValues[e] = t, this.props.onUpdate && Ie.preRender(this.notifyUpdate), n && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender();
		}), i;
		typeof window < "u" && window.MotionCheckAppearSync && (i = window.MotionCheckAppearSync(this, e, t)), this.valueSubscriptions.set(e, () => {
			r(), i && i();
		});
	}
	sortNodePosition(e) {
		return !this.current || !this.sortInstanceNodePosition || this.type !== e.type ? 0 : this.sortInstanceNodePosition(this.current, e.current);
	}
	updateFeatures() {
		let e = "animation";
		for (e in No) {
			let t = No[e];
			if (!t) continue;
			let { isEnabled: n, Feature: r } = t;
			if (!this.features[e] && r && n(this.props) && (this.features[e] = new r(this)), this.features[e]) {
				let t = this.features[e];
				t.isMounted ? t.update() : (t.mount(), t.isMounted = !0);
			}
		}
	}
	triggerBuild() {
		this.build(this.renderState, this.latestValues, this.props);
	}
	measureViewportBox() {
		return this.current ? this.measureInstanceViewportBox(this.current, this.props) : yo();
	}
	getStaticValue(e) {
		return this.latestValues[e];
	}
	setStaticValue(e, t) {
		this.latestValues[e] = t;
	}
	update(e, t) {
		(e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = e, this.prevPresenceContext = this.presenceContext, this.presenceContext = t;
		for (let t = 0; t < Mo.length; t++) {
			let n = Mo[t];
			this.propEventSubscriptions[n] && (this.propEventSubscriptions[n](), delete this.propEventSubscriptions[n]);
			let r = e["on" + n];
			r && (this.propEventSubscriptions[n] = this.on(n, r));
		}
		this.prevMotionValues = Do(this, this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue();
	}
	getProps() {
		return this.props;
	}
	getVariant(e) {
		return this.props.variants ? this.props.variants[e] : void 0;
	}
	getDefaultTransition() {
		return this.props.transition;
	}
	getTransformPagePoint() {
		return this.props.transformPagePoint;
	}
	getClosestVariantNode() {
		return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
	}
	addVariantChild(e) {
		let t = this.getClosestVariantNode();
		if (t) return t.variantChildren && t.variantChildren.add(e), () => t.variantChildren.delete(e);
	}
	addValue(e, t) {
		let n = this.values.get(e);
		t !== n && (n && this.removeValue(e), this.bindToMotionValue(e, t), this.values.set(e, t), this.latestValues[e] = t.get());
	}
	removeValue(e) {
		this.values.delete(e);
		let t = this.valueSubscriptions.get(e);
		t && (t(), this.valueSubscriptions.delete(e)), delete this.latestValues[e], this.removeValueFromRenderState(e, this.renderState);
	}
	hasValue(e) {
		return this.values.has(e);
	}
	getValue(e, t) {
		if (this.props.values && this.props.values[e]) return this.props.values[e];
		let n = this.values.get(e);
		return n === void 0 && t !== void 0 && (n = ui(t === null ? void 0 : t, { owner: this }), this.addValue(e, n)), n;
	}
	readValue(e, t) {
		let n = this.latestValues[e] !== void 0 || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
		return n != null && (typeof n == "string" && (te(n) || re(n)) ? n = parseFloat(n) : typeof n != "number" && !Ft.test(n) && Ft.test(t) && (n = Zn(e, t)), this.setBaseTarget(e, Mi(n) ? n.get() : n)), Mi(n) ? n.get() : n;
	}
	setBaseTarget(e, t) {
		this.baseTarget[e] = t;
	}
	getBaseTarget(e) {
		let { initial: t } = this.props, n;
		if (typeof t == "string" || typeof t == "object") {
			let r = Ti(this.props, t, this.presenceContext?.custom);
			r && (n = r[e]);
		}
		if (t && n !== void 0) return n;
		let r = this.getBaseTargetFromProps(this.props, e);
		return r !== void 0 && !Mi(r) ? r : this.initialValues[e] !== void 0 && n === void 0 ? void 0 : this.baseTarget[e];
	}
	on(e, t) {
		return this.events[e] || (this.events[e] = new ce()), this.events[e].add(t);
	}
	notify(e, ...t) {
		this.events[e] && this.events[e].notify(...t);
	}
	scheduleRenderMicrotask() {
		Ma.render(this.render);
	}
}, Lo = class extends Io {
	constructor() {
		super(...arguments), this.KeyframeResolver = Zi;
	}
	sortInstanceNodePosition(e, t) {
		return e.compareDocumentPosition(t) & 2 ? 1 : -1;
	}
	getBaseTargetFromProps(e, t) {
		let n = e.style;
		return n ? n[t] : void 0;
	}
	removeValueFromRenderState(e, { vars: t, style: n }) {
		delete t[e], delete n[e];
	}
	handleChildMotionValue() {
		this.childSubscription && (this.childSubscription(), delete this.childSubscription);
		let { children: e } = this.props;
		Mi(e) && (this.childSubscription = e.on("change", (e) => {
			this.current && (this.current.textContent = `${e}`);
		}));
	}
}, Ro = class {
	constructor(e) {
		this.isMounted = !1, this.node = e;
	}
	update() {}
};
//#endregion
//#region node_modules/motion-dom/dist/es/render/html/utils/render.mjs
function zo(e, { style: t, vars: n }, r, i) {
	let a = e.style, o;
	for (o in t) a[o] = t[o];
	for (o in i?.applyProjectionStyles(a, r), n) a.setProperty(o, n[o]);
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/styles/scale-border-radius.mjs
function Bo(e, t) {
	return t.max === t.min ? 0 : e / (t.max - t.min) * 100;
}
var Vo = { correct: (e, t) => {
	if (!t.target) return e;
	if (typeof e == "string") {
		if (k.test(e)) e = parseFloat(e);
		else return e;
	}
	return `${Bo(e, t.target.x)}% ${Bo(e, t.target.y)}%`;
} }, Ho = { correct: (e, { treeScale: t, projectionDelta: n }) => {
	let r = e, i = Ft.parse(e);
	if (i.length > 5) return r;
	let a = Ft.createTransformer(e), o = typeof i[0] == "number" ? 0 : 1, s = n.x.scale * t.x, c = n.y.scale * t.y;
	i[0 + o] /= s, i[1 + o] /= c;
	let l = zt(s, c, .5);
	return typeof i[2 + o] == "number" && (i[2 + o] /= l), typeof i[3 + o] == "number" && (i[3 + o] /= l), a(i);
} }, Uo = {
	borderRadius: {
		...Vo,
		applyTo: [...Qi]
	},
	borderTopLeftRadius: Vo,
	borderTopRightRadius: Vo,
	borderBottomLeftRadius: Vo,
	borderBottomRightRadius: Vo,
	boxShadow: Ho
};
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/is-forced-motion-value.mjs
function Wo(e, { layout: t, layoutId: n }) {
	return fr.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!Uo[e] || e === "opacity");
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/html/utils/scrape-motion-values.mjs
function Go(e, t, n) {
	let r = e.style, i = t?.style, a = {};
	if (!r) return a;
	for (let t in r) (Mi(r[t]) || i && Mi(i[t]) || Wo(t, e) || n?.getValue(t)?.liveStyle !== void 0) && (a[t] = r[t]);
	return a;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/html/HTMLVisualElement.mjs
function Ko(e) {
	return window.getComputedStyle(e);
}
var qo = class extends Lo {
	constructor() {
		super(...arguments), this.type = "html", this.renderInstance = zo;
	}
	mount(e) {
		e.style, super.mount(e);
	}
	readValueFromInstance(e, t) {
		if (fr.has(t)) return this.projection?.isProjecting ? sr(t) : lr(e, t);
		{
			let n = Ko(e), r = (Ge(t) ? n.getPropertyValue(t) : n[t]) || 0;
			return typeof r == "string" ? r.trim() : r;
		}
	}
	measureInstanceViewportBox(e, { transformPagePoint: t }) {
		return Aa(e, t);
	}
	build(e, t, n) {
		oa(e, t, n.transformTemplate);
	}
	scrapeMotionValuesFromProps(e, t, n) {
		return Go(e, t, n);
	}
}, Jo = /* @__PURE__ */ new Set([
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
]), Yo = (e) => typeof e == "string" && e.toLowerCase() === "svg";
//#endregion
//#region node_modules/motion-dom/dist/es/render/svg/utils/render.mjs
function Xo(e, t, n, r) {
	zo(e, t, void 0, r);
	for (let n in t.attrs) e.setAttribute(Jo.has(n) ? n : Fi(n), t.attrs[n]);
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/svg/utils/scrape-motion-values.mjs
function Zo(e, t, n) {
	let r = Go(e, t, n);
	for (let n in e) if (Mi(e[n]) || Mi(t[n])) {
		let t = dr.indexOf(n) === -1 ? n : "attr" + n.charAt(0).toUpperCase() + n.substring(1);
		r[t] = e[n];
	}
	return r;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/svg/SVGVisualElement.mjs
var Qo = class extends Lo {
	constructor() {
		super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = yo;
	}
	getBaseTargetFromProps(e, t) {
		return e[t];
	}
	readValueFromInstance(e, t) {
		if (fr.has(t)) {
			let e = Yn(t);
			return e && e.default || 0;
		}
		if (ua.includes(t)) {
			let n = getComputedStyle(e)[t];
			if (typeof n == "string" && n) return n.trim();
		}
		return t = Jo.has(t) ? t : Fi(t), e.getAttribute(t);
	}
	scrapeMotionValuesFromProps(e, t, n) {
		return Zo(e, t, n);
	}
	build(e, t, n) {
		da(e, t, this.isSVGTag, n.transformTemplate, n.style);
	}
	renderInstance(e, t, n, r) {
		Xo(e, t, n, r);
	}
	mount(e) {
		this.isSVGTag = Yo(e.tagName), super.mount(e);
	}
}, j = wo.length;
function $o(e) {
	if (!e) return;
	if (!e.isControllingVariants) {
		let t = e.parent && $o(e.parent) || {};
		return e.props.initial !== void 0 && (t.initial = e.props.initial), t;
	}
	let t = {};
	for (let n = 0; n < j; n++) {
		let r = wo[n], i = e.props[r];
		(So(i) || i === !1) && (t[r] = i);
	}
	return t;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/shallow-compare.mjs
function es(e, t) {
	if (!Array.isArray(t)) return !1;
	let n = t.length;
	if (n !== e.length) return !1;
	for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
	return !0;
}
//#endregion
//#region node_modules/motion-dom/dist/es/render/utils/animation-state.mjs
var ts = [...Co].reverse(), ns = Co.length;
function rs(e) {
	return (t) => Promise.all(t.map(({ animation: t, options: n }) => Ui(e, t, n)));
}
function is(e) {
	let t = rs(e), n = ss(), r = !0, i = !1, a = (t) => (n, r) => {
		let i = Ei(e, r, t === "exit" ? e.presenceContext?.custom : void 0);
		if (i) {
			let { transition: e, transitionEnd: t, ...r } = i;
			n = {
				...n,
				...r,
				...t
			};
		}
		return n;
	};
	function o(n) {
		t = n(e);
	}
	function s(o) {
		let { props: s } = e, c = $o(e.parent) || {}, l = [], u = /* @__PURE__ */ new Set(), d = {}, f = Infinity;
		for (let t = 0; t < ns; t++) {
			let p = ts[t], m = n[p], h = s[p] === void 0 ? c[p] : s[p], g = So(h), _ = p === o ? m.isActive : null;
			_ === !1 && (f = t);
			let v = h === c[p] && h !== s[p] && g;
			if (v && (r || i) && e.manuallyAnimateOnMount && (v = !1), m.protectedKeys = { ...d }, !m.isActive && _ === null || !h && !m.prevProp || xo(h) || typeof h == "boolean") continue;
			if (p === "exit" && m.isActive && _ !== !0) {
				m.prevResolvedValues && (d = {
					...d,
					...m.prevResolvedValues
				});
				continue;
			}
			let y = as(m.prevProp, h), b = y || p === o && m.isActive && !v && g || t > f && g, x = !1, S = Array.isArray(h) ? h : [h], C = S.reduce(a(p), {});
			_ === !1 && (C = {});
			let { prevResolvedValues: ee = {} } = m, w = {
				...ee,
				...C
			}, T = (t) => {
				b = !0, u.has(t) && (x = !0, u.delete(t)), m.needsAnimating[t] = !0;
				let n = e.getValue(t);
				n && (n.liveStyle = !1);
			};
			for (let e in w) {
				let t = C[e], n = ee[e];
				if (d.hasOwnProperty(e)) continue;
				let r = !1;
				r = Oi(t) && Oi(n) ? !es(t, n) || y : t !== n, r ? t == null ? u.add(e) : T(e) : t !== void 0 && u.has(e) ? T(e) : m.protectedKeys[e] = !0;
			}
			m.prevProp = h, m.prevResolvedValues = C, m.isActive && (d = {
				...d,
				...C
			}), (r || i) && e.blockInitialAnimation && (b = !1);
			let E = v && y;
			b && (!E || x) && l.push(...S.map((t) => {
				let n = { type: p };
				if (typeof t == "string" && (r || i) && !E && e.manuallyAnimateOnMount && e.parent) {
					let { parent: r } = e, i = Ei(r, t);
					if (r.enteringChildren && i) {
						let { delayChildren: t } = i.transition || {};
						n.delay = ai(r.enteringChildren, e, t);
					}
				}
				return {
					animation: t,
					options: n
				};
			}));
		}
		if (u.size) {
			let t = {};
			if (typeof s.initial != "boolean") {
				let n = Ei(e, Array.isArray(s.initial) ? s.initial[0] : s.initial);
				n && n.transition && (t.transition = n.transition);
			}
			u.forEach((n) => {
				let r = e.getBaseTarget(n), i = e.getValue(n);
				i && (i.liveStyle = !0), t[n] = r ?? null;
			}), l.push({ animation: t });
		}
		let p = !!l.length;
		return r && (s.initial === !1 || s.initial === s.animate) && !e.manuallyAnimateOnMount && (p = !1), r = !1, i = !1, p ? t(l) : Promise.resolve();
	}
	function c(t, r) {
		if (n[t].isActive === r) return Promise.resolve();
		e.variantChildren?.forEach((e) => e.animationState?.setActive(t, r)), n[t].isActive = r;
		let i = s(t);
		for (let e in n) n[e].protectedKeys = {};
		return i;
	}
	return {
		animateChanges: s,
		setActive: c,
		setAnimateFunction: o,
		getState: () => n,
		reset: () => {
			n = ss(), i = !0;
		}
	};
}
function as(e, t) {
	return typeof t == "string" ? t !== e : Array.isArray(t) ? !es(t, e) : !1;
}
function os(e = !1) {
	return {
		isActive: e,
		protectedKeys: {},
		needsAnimating: {},
		prevResolvedValues: {}
	};
}
function ss() {
	return {
		animate: os(!0),
		whileInView: os(),
		whileHover: os(),
		whileTap: os(),
		whileDrag: os(),
		whileFocus: os(),
		exit: os()
	};
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/geometry/copy.mjs
function cs(e, t) {
	e.min = t.min, e.max = t.max;
}
function ls(e, t) {
	cs(e.x, t.x), cs(e.y, t.y);
}
function us(e, t) {
	e.translate = t.translate, e.scale = t.scale, e.originPoint = t.originPoint, e.origin = t.origin;
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/geometry/delta-calc.mjs
var ds = .9999, fs = 1.0001, ps = -.01, ms = .01;
function hs(e) {
	return e.max - e.min;
}
function gs(e, t, n) {
	return Math.abs(e - t) <= n;
}
function _s(e, t, n, r = .5) {
	e.origin = r, e.originPoint = zt(t.min, t.max, e.origin), e.scale = hs(n) / hs(t), e.translate = zt(n.min, n.max, e.origin) - e.originPoint, (e.scale >= ds && e.scale <= fs || isNaN(e.scale)) && (e.scale = 1), (e.translate >= ps && e.translate <= ms || isNaN(e.translate)) && (e.translate = 0);
}
function vs(e, t, n, r) {
	_s(e.x, t.x, n.x, r ? r.originX : void 0), _s(e.y, t.y, n.y, r ? r.originY : void 0);
}
function ys(e, t, n, r = 0) {
	e.min = (r ? zt(n.min, n.max, r) : n.min) + t.min, e.max = e.min + hs(t);
}
function bs(e, t, n, r) {
	ys(e.x, t.x, n.x, r?.x), ys(e.y, t.y, n.y, r?.y);
}
function xs(e, t, n, r = 0) {
	let i = r ? zt(n.min, n.max, r) : n.min;
	e.min = t.min - i, e.max = e.min + hs(t);
}
function Ss(e, t, n, r) {
	xs(e.x, t.x, n.x, r?.x), xs(e.y, t.y, n.y, r?.y);
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/geometry/delta-remove.mjs
function Cs(e, t, n, r, i) {
	return e -= t, e = ya(e, 1 / n, r), i !== void 0 && (e = ya(e, 1 / i, r)), e;
}
function ws(e, t = 0, n = 1, r = .5, i, a = e, o = e) {
	if (dt.test(t) && (t = parseFloat(t), t = zt(o.min, o.max, t / 100) - o.min), typeof t != "number") return;
	let s = zt(a.min, a.max, r);
	e === a && (s -= t), e.min = Cs(e.min, t, n, s, i), e.max = Cs(e.max, t, n, s, i);
}
function Ts(e, t, [n, r, i], a, o) {
	ws(e, t[n], t[r], t[i], t.scale, a, o);
}
var Es = [
	"x",
	"scaleX",
	"originX"
], Ds = [
	"y",
	"scaleY",
	"originY"
];
function Os(e, t, n, r) {
	Ts(e.x, t, Es, n ? n.x : void 0, r ? r.x : void 0), Ts(e.y, t, Ds, n ? n.y : void 0, r ? r.y : void 0);
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/geometry/utils.mjs
function ks(e) {
	return e.translate === 0 && e.scale === 1;
}
function As(e) {
	return ks(e.x) && ks(e.y);
}
function js(e, t) {
	return e.min === t.min && e.max === t.max;
}
function Ms(e, t) {
	return js(e.x, t.x) && js(e.y, t.y);
}
function Ns(e, t) {
	return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function Ps(e, t) {
	return Ns(e.x, t.x) && Ns(e.y, t.y);
}
function Fs(e) {
	return hs(e.x) / hs(e.y);
}
function Is(e, t) {
	return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/utils/each-axis.mjs
function Ls(e) {
	return [e("x"), e("y")];
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/styles/transform.mjs
function Rs(e, t, n) {
	let r = "", i = e.x.translate / t.x, a = e.y.translate / t.y, o = n?.z || 0;
	if ((i || a || o) && (r = `translate3d(${i}px, ${a}px, ${o}px) `), (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `), n) {
		let { transformPerspective: e, rotate: t, pathRotation: i, rotateX: a, rotateY: o, skewX: s, skewY: c } = n;
		e && (r = `perspective(${e}px) ${r}`), t && (r += `rotate(${t}deg) `), i && (r += `rotate(${i}deg) `), a && (r += `rotateX(${a}deg) `), o && (r += `rotateY(${o}deg) `), s && (r += `skewX(${s}deg) `), c && (r += `skewY(${c}deg) `);
	}
	let s = e.x.scale * t.x, c = e.y.scale * t.y;
	return (s !== 1 || c !== 1) && (r += `scale(${s}, ${c})`), r || "none";
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/animation/mix-values.mjs
var zs = Qi.length, Bs = (e) => typeof e == "string" ? parseFloat(e) : e, Vs = (e) => typeof e == "number" || k.test(e);
function Hs(e, t, n, r, i, a) {
	i ? (e.opacity = zt(0, n.opacity ?? 1, Ws(r)), e.opacityExit = zt(t.opacity ?? 1, 0, Gs(r))) : a && (e.opacity = zt(t.opacity ?? 1, n.opacity ?? 1, r));
	for (let i = 0; i < zs; i++) {
		let a = Qi[i], o = Us(t, a), s = Us(n, a);
		(o !== void 0 || s !== void 0) && (o ||= 0, s ||= 0, o === 0 || s === 0 || Vs(o) === Vs(s) ? (e[a] = Math.max(zt(Bs(o), Bs(s), r), 0), (dt.test(s) || dt.test(o)) && (e[a] += "%")) : e[a] = s);
	}
	(t.rotate || n.rotate) && (e.rotate = zt(t.rotate || 0, n.rotate || 0, r));
}
function Us(e, t) {
	return e[t] === void 0 ? e.borderRadius : e[t];
}
var Ws = /*@__PURE__*/ Ks(0, .5, D), Gs = /*@__PURE__*/ Ks(.5, .95, ae);
function Ks(e, t, n) {
	return (r) => r < e ? 0 : r > t ? 1 : n(/* @__PURE__ */ se(e, t, r));
}
//#endregion
//#region node_modules/motion-dom/dist/es/animation/animate/single-value.mjs
function qs(e, t, n) {
	let r = Mi(e) ? e : ui(e);
	return r.start(bi("", r, t, n)), r.animation;
}
//#endregion
//#region node_modules/motion-dom/dist/es/events/add-dom-event.mjs
function Js(e, t, n, r = { passive: !0 }) {
	return e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r);
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/utils/compare-by-depth.mjs
var Ys = (e, t) => e.depth - t.depth, Xs = class {
	constructor() {
		this.children = [], this.isDirty = !1;
	}
	add(e) {
		ee(this.children, e), this.isDirty = !0;
	}
	remove(e) {
		w(this.children, e), this.isDirty = !0;
	}
	forEach(e) {
		this.isDirty && this.children.sort(Ys), this.isDirty = !1, this.children.forEach(e);
	}
};
//#endregion
//#region node_modules/motion-dom/dist/es/utils/delay.mjs
function Zs(e, t) {
	let n = He.now(), r = ({ timestamp: i }) => {
		let a = i - n;
		a >= t && (Le(r), e(a - t));
	};
	return Ie.setup(r, !0), () => Le(r);
}
//#endregion
//#region node_modules/motion-dom/dist/es/value/utils/resolve-motion-value.mjs
function Qs(e) {
	return Mi(e) ? e.get() : e;
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/shared/stack.mjs
var $s = class {
	constructor() {
		this.members = [];
	}
	add(e) {
		ee(this.members, e);
		for (let t = this.members.length - 1; t >= 0; t--) {
			let n = this.members[t];
			if (n === e || n === this.lead || n === this.prevLead) continue;
			let r = n.instance;
			(!r || r.isConnected === !1) && !n.snapshot && (w(this.members, n), n.unmount());
		}
		e.scheduleRender();
	}
	remove(e) {
		if (w(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead) {
			let e = this.members[this.members.length - 1];
			e && this.promote(e);
		}
	}
	relegate(e) {
		for (let t = this.members.indexOf(e) - 1; t >= 0; t--) {
			let e = this.members[t];
			if (e.isPresent !== !1 && e.instance?.isConnected !== !1) return this.promote(e), !0;
		}
		return !1;
	}
	promote(e, t) {
		let n = this.lead;
		if (e !== n && (this.prevLead = n, this.lead = e, e.show(), n)) {
			n.updateSnapshot(), e.scheduleRender();
			let { layoutDependency: r } = n.options, { layoutDependency: i } = e.options;
			(r === void 0 || r !== i) && (e.resumeFrom = n, t && (n.preserveOpacity = !0), n.snapshot && (e.snapshot = n.snapshot, e.snapshot.latestValues = n.animationValues || n.latestValues), e.root?.isUpdating && (e.isLayoutDirty = !0)), e.options.crossfade === !1 && n.hide();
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
}, ec = {
	hasAnimatedSinceResize: !0,
	hasEverUpdated: !1
}, tc = {
	nodes: 0,
	calculatedTargetDeltas: 0,
	calculatedProjections: 0
}, nc = [
	"",
	"X",
	"Y",
	"Z"
], rc = 1e3, ic = 0;
function ac(e, t, n, r) {
	let { latestValues: i } = t;
	i[e] && (n[e] = i[e], t.setStaticValue(e, 0), r && (r[e] = 0));
}
function oc(e) {
	if (e.hasCheckedOptimisedAppear = !0, e.root === e) return;
	let { visualElement: t } = e.options;
	if (!t) return;
	let n = Li(t);
	if (window.MotionHasOptimisedAnimation(n, "transform")) {
		let { layout: t, layoutId: r } = e.options;
		window.MotionCancelOptimisedAnimation(n, "transform", Ie, !(t || r));
	}
	let { parent: r } = e;
	r && !r.hasCheckedOptimisedAppear && oc(r);
}
function sc({ attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: i }) {
	return class {
		constructor(e = {}, n = t?.()) {
			this.id = ic++, this.animationId = 0, this.animationCommitId = 0, this.children = /* @__PURE__ */ new Set(), this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
				x: 1,
				y: 1
			}, this.eventHandlers = /* @__PURE__ */ new Map(), this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
				this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots());
			}, this.updateProjection = () => {
				this.projectionUpdateScheduled = !1, mo.value && (tc.nodes = tc.calculatedTargetDeltas = tc.calculatedProjections = 0), this.nodes.forEach(uc), this.nodes.forEach(yc), this.nodes.forEach(bc), this.nodes.forEach(dc), mo.addProjectionMetrics && mo.addProjectionMetrics(tc);
			}, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = /* @__PURE__ */ new Map(), this.latestValues = e, this.root = n ? n.root || n : this, this.path = n ? [...n.path, n] : [], this.parent = n, this.depth = n ? n.depth + 1 : 0;
			for (let e = 0; e < this.path.length; e++) this.path[e].shouldResetTransform = !0;
			this.root === this && (this.nodes = new Xs());
		}
		addEventListener(e, t) {
			return this.eventHandlers.has(e) || this.eventHandlers.set(e, new ce()), this.eventHandlers.get(e).add(t);
		}
		notifyListeners(e, ...t) {
			let n = this.eventHandlers.get(e);
			n && n.notify(...t);
		}
		hasListeners(e) {
			return this.eventHandlers.has(e);
		}
		mount(t) {
			if (this.instance) return;
			this.isSVG = ea(t) && !ho(t), this.instance = t;
			let { layoutId: n, layout: r, visualElement: i } = this.options;
			if (i && !i.current && i.mount(t), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (r || n) && (this.isLayoutDirty = !0), e) {
				let n, r = 0, i = () => this.root.updateBlockedByResize = !1;
				Ie.read(() => {
					r = window.innerWidth;
				}), e(t, () => {
					let e = window.innerWidth;
					e !== r && (r = e, this.root.updateBlockedByResize = !0, n && n(), n = Zs(i, 250), ec.hasAnimatedSinceResize && (ec.hasAnimatedSinceResize = !1, this.nodes.forEach(vc)));
				});
			}
			n && this.root.registerSharedNode(n, this), this.options.animate !== !1 && i && (n || r) && this.addEventListener("didUpdate", ({ delta: e, hasLayoutChanged: t, hasRelativeLayoutChanged: n, layout: r }) => {
				if (this.isTreeAnimationBlocked()) {
					this.target = void 0, this.relativeTarget = void 0;
					return;
				}
				let a = this.options.transition || i.getDefaultTransition() || Dc, { onLayoutAnimationStart: o, onLayoutAnimationComplete: s } = i.getProps(), c = !this.targetLayout || !Ps(this.targetLayout, r), l = !t && n;
				if (this.options.layoutRoot || this.resumeFrom || l || t && (c || !this.currentAnimation)) {
					this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
					let t = {
						...fi(a, "layout"),
						onPlay: o,
						onComplete: s
					};
					(i.shouldReduceMotion || this.options.layoutRoot) && (t.delay = 0, t.type = !1), this.startAnimation(t), this.setAnimationOrigin(e, l, t.path);
				} else t || vc(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
				this.targetLayout = r;
			});
		}
		unmount() {
			this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
			let e = this.getStack();
			e && e.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Le(this.updateProjection);
		}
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
		startUpdate() {
			this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(xc), this.animationId++);
		}
		getTransformTemplate() {
			let { visualElement: e } = this.options;
			return e && e.getProps().transformTemplate;
		}
		willUpdate(e = !0) {
			if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
				this.options.onExitComplete && this.options.onExitComplete();
				return;
			}
			if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && oc(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
			this.isLayoutDirty = !0;
			for (let e = 0; e < this.path.length; e++) {
				let t = this.path[e];
				t.shouldResetTransform = !0, (typeof t.latestValues.x == "string" || typeof t.latestValues.y == "string") && (t.isLayoutDirty = !0), t.updateScroll("snapshot"), t.options.layoutRoot && t.willUpdate(!1);
			}
			let { layoutId: t, layout: n } = this.options;
			if (t === void 0 && !n) return;
			let r = this.getTransformTemplate();
			this.prevTransformTemplateValue = r ? r(this.latestValues, "") : void 0, this.updateSnapshot(), e && this.notifyListeners("willUpdate");
		}
		update() {
			if (this.updateScheduled = !1, this.isUpdateBlocked()) {
				let e = this.updateBlockedByResize;
				this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), e && this.nodes.forEach(mc), this.nodes.forEach(pc);
				return;
			}
			if (this.animationId <= this.animationCommitId) {
				this.nodes.forEach(hc);
				return;
			}
			this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(gc), this.nodes.forEach(_c), this.nodes.forEach(cc), this.nodes.forEach(lc)) : this.nodes.forEach(hc), this.clearAllSnapshots();
			let e = He.now();
			Re.delta = T(0, 1e3 / 60, e - Re.timestamp), Re.timestamp = e, Re.isProcessing = !0, ze.update.process(Re), ze.preRender.process(Re), ze.render.process(Re), Re.isProcessing = !1;
		}
		didUpdate() {
			this.updateScheduled || (this.updateScheduled = !0, Ma.read(this.scheduleUpdate));
		}
		clearAllSnapshots() {
			this.nodes.forEach(fc), this.sharedNodes.forEach(Sc);
		}
		scheduleUpdateProjection() {
			this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Ie.preRender(this.updateProjection, !1, !0));
		}
		scheduleCheckAfterUnmount() {
			Ie.postRender(() => {
				this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
			});
		}
		updateSnapshot() {
			!this.snapshot && this.instance && (this.snapshot = this.measure(), this.snapshot && !hs(this.snapshot.measuredBox.x) && !hs(this.snapshot.measuredBox.y) && (this.snapshot = void 0));
		}
		updateLayout() {
			if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
			if (this.resumeFrom && !this.resumeFrom.instance) for (let e = 0; e < this.path.length; e++) this.path[e].updateScroll();
			let e = this.layout;
			this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected ||= yo(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
			let { visualElement: t } = this.options;
			t && t.notify("LayoutMeasure", this.layout.layoutBox, e ? e.layoutBox : void 0);
		}
		updateScroll(e = "measure") {
			let t = !!(this.options.layoutScroll && this.instance);
			if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === e && (t = !1), t && this.instance) {
				let t = r(this.instance);
				this.scroll = {
					animationId: this.root.animationId,
					phase: e,
					isRoot: t,
					offset: n(this.instance),
					wasRoot: this.scroll ? this.scroll.isRoot : t
				};
			}
		}
		resetTransform() {
			if (!i) return;
			let e = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout, t = this.projectionDelta && !As(this.projectionDelta), n = this.getTransformTemplate(), r = n ? n(this.latestValues, "") : void 0, a = r !== this.prevTransformTemplateValue;
			e && this.instance && (t || ga(this.latestValues) || a) && (i(this.instance, r), this.shouldResetTransform = !1, this.scheduleRender());
		}
		measure(e = !0) {
			let t = this.measurePageBox(), n = this.removeElementScroll(t);
			return e && (n = this.removeTransform(n)), jc(n), {
				animationId: this.root.animationId,
				measuredBox: t,
				layoutBox: n,
				latestValues: {},
				source: this.id
			};
		}
		measurePageBox() {
			let { visualElement: e } = this.options;
			if (!e) return yo();
			let t = e.measureViewportBox();
			if (!(this.scroll?.wasRoot || this.path.some(Nc))) {
				let { scroll: e } = this.root;
				e && (Ea(t.x, e.offset.x), Ea(t.y, e.offset.y));
			}
			return t;
		}
		removeElementScroll(e) {
			let t = yo();
			if (ls(t, e), this.scroll?.wasRoot) return t;
			for (let n = 0; n < this.path.length; n++) {
				let r = this.path[n], { scroll: i, options: a } = r;
				r !== this.root && i && a.layoutScroll && (i.wasRoot && ls(t, e), Ea(t.x, i.offset.x), Ea(t.y, i.offset.y));
			}
			return t;
		}
		applyTransform(e, t = !1, n) {
			let r = n || yo();
			ls(r, e);
			for (let e = 0; e < this.path.length; e++) {
				let n = this.path[e];
				!t && n.options.layoutScroll && n.scroll && n !== n.root && (Ea(r.x, -n.scroll.offset.x), Ea(r.y, -n.scroll.offset.y)), ga(n.latestValues) && ka(r, n.latestValues, n.layout?.layoutBox);
			}
			return ga(this.latestValues) && ka(r, this.latestValues, this.layout?.layoutBox), r;
		}
		removeTransform(e) {
			let t = yo();
			ls(t, e);
			for (let e = 0; e < this.path.length; e++) {
				let n = this.path[e];
				if (!ga(n.latestValues)) continue;
				let r;
				n.instance && (ha(n.latestValues) && n.updateSnapshot(), r = yo(), ls(r, n.measurePageBox())), Os(t, n.latestValues, n.snapshot?.layoutBox, r);
			}
			return ga(this.latestValues) && Os(t, this.latestValues), t;
		}
		setTargetDelta(e) {
			this.targetDelta = e, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0;
		}
		setOptions(e) {
			this.options = {
				...this.options,
				...e,
				crossfade: e.crossfade === void 0 || e.crossfade
			};
		}
		clearMeasurements() {
			this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1;
		}
		forceRelativeParentToResolveTarget() {
			this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Re.timestamp && this.relativeParent.resolveTargetDelta(!0);
		}
		resolveTargetDelta(e = !1) {
			let t = this.getLead();
			this.isProjectionDirty ||= t.isProjectionDirty, this.isTransformDirty ||= t.isTransformDirty, this.isSharedProjectionDirty ||= t.isSharedProjectionDirty;
			let n = !!this.resumingFrom || this !== t;
			if (!(e || n && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
			let { layout: r, layoutId: i } = this.options;
			if (!this.layout || !(r || i)) return;
			this.resolvedRelativeTargetAt = Re.timestamp;
			let a = this.getClosestProjectingParent();
			a && this.linkedParentVersion !== a.layoutVersion && !a.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && a && a.layout ? this.createRelativeTarget(a, this.layout.layoutBox, a.layout.layoutBox) : this.removeRelativeTarget()), (this.relativeTarget || this.targetDelta) && (this.target || (this.target = yo(), this.targetWithTransforms = yo()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), bs(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : ls(this.target, this.layout.layoutBox), Sa(this.target, this.targetDelta)) : ls(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && a && !!a.resumingFrom == !!this.resumingFrom && !a.options.layoutScroll && a.target && this.animationProgress !== 1 ? this.createRelativeTarget(a, this.target, a.target) : this.relativeParent = this.relativeTarget = void 0), mo.value && tc.calculatedTargetDeltas++);
		}
		getClosestProjectingParent() {
			if (!(!this.parent || ha(this.parent.latestValues) || _a(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
		}
		isProjecting() {
			return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout);
		}
		createRelativeTarget(e, t, n) {
			this.relativeParent = e, this.linkedParentVersion = e.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = yo(), this.relativeTargetOrigin = yo(), Ss(this.relativeTargetOrigin, t, n, this.options.layoutAnchor || void 0), ls(this.relativeTarget, this.relativeTargetOrigin);
		}
		removeRelativeTarget() {
			this.relativeParent = this.relativeTarget = void 0;
		}
		calcProjection() {
			let e = this.getLead(), t = !!this.resumingFrom || this !== e, n = !0;
			if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (n = !1), t && (this.isSharedProjectionDirty || this.isTransformDirty) && (n = !1), this.resolvedRelativeTargetAt === Re.timestamp && (n = !1), n) return;
			let { layout: r, layoutId: i } = this.options;
			if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(r || i)) return;
			ls(this.layoutCorrected, this.layout.layoutBox);
			let a = this.treeScale.x, o = this.treeScale.y;
			Ta(this.layoutCorrected, this.treeScale, this.path, t), e.layout && !e.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (e.target = e.layout.layoutBox, e.targetWithTransforms = yo());
			let { target: s } = e;
			if (!s) {
				this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
				return;
			}
			!this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (us(this.prevProjectionDelta.x, this.projectionDelta.x), us(this.prevProjectionDelta.y, this.projectionDelta.y)), vs(this.projectionDelta, this.layoutCorrected, s, this.latestValues), (this.treeScale.x !== a || this.treeScale.y !== o || !Is(this.projectionDelta.x, this.prevProjectionDelta.x) || !Is(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", s)), mo.value && tc.calculatedProjections++;
		}
		hide() {
			this.isVisible = !1;
		}
		show() {
			this.isVisible = !0;
		}
		scheduleRender(e = !0) {
			if (this.options.visualElement?.scheduleRender(), e) {
				let e = this.getStack();
				e && e.scheduleRender();
			}
			this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
		}
		createProjectionDeltas() {
			this.prevProjectionDelta = _o(), this.projectionDelta = _o(), this.projectionDeltaWithTransform = _o();
		}
		setAnimationOrigin(e, t = !1, n) {
			let r = this.snapshot, i = r ? r.latestValues : {}, a = { ...this.latestValues }, o = _o();
			(!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !t;
			let s = yo(), c = (r ? r.source : void 0) !== (this.layout ? this.layout.source : void 0), l = this.getStack(), u = !l || l.members.length <= 1, d = !(!c || u || this.options.crossfade !== !0 || this.path.some(Ec));
			this.animationProgress = 0;
			let f, p = n?.interpolateProjection(e);
			this.mixTargetDelta = (t) => {
				let n = t / 1e3, r = p?.(n);
				r ? (o.x.translate = r.x, o.x.scale = zt(e.x.scale, 1, n), o.x.origin = e.x.origin, o.x.originPoint = e.x.originPoint, o.y.translate = r.y, o.y.scale = zt(e.y.scale, 1, n), o.y.origin = e.y.origin, o.y.originPoint = e.y.originPoint) : (Cc(o.x, e.x, n), Cc(o.y, e.y, n)), this.setTargetDelta(o), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Ss(s, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), Tc(this.relativeTarget, this.relativeTargetOrigin, s, n), f && Ms(this.relativeTarget, f) && (this.isProjectionDirty = !1), f ||= yo(), ls(f, this.relativeTarget)), c && (this.animationValues = a, Hs(a, i, this.latestValues, n, d, u)), r && r.rotate !== void 0 && (this.animationValues ||= a, this.animationValues.pathRotation = r.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = n;
			}, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
		}
		startAnimation(e) {
			this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation &&= (Le(this.pendingAnimation), void 0), this.pendingAnimation = Ie.update(() => {
				ec.hasAnimatedSinceResize = !0, this.motionValue ||= ui(0), this.motionValue.jump(0, !1), this.currentAnimation = qs(this.motionValue, [0, 1e3], {
					...e,
					velocity: 0,
					isSync: !0,
					onUpdate: (t) => {
						this.mixTargetDelta(t), e.onUpdate && e.onUpdate(t);
					},
					onComplete: () => {
						e.onComplete && e.onComplete(), this.completeAnimation();
					}
				}), Ln(this.currentAnimation, this), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0;
			});
		}
		completeAnimation() {
			this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
			let e = this.getStack();
			e && e.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete");
		}
		finishAnimation() {
			this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(rc), this.currentAnimation.stop()), this.completeAnimation();
		}
		applyTransformsToTarget() {
			let e = this.getLead(), { targetWithTransforms: t, layout: n, latestValues: r } = e, { target: i } = e;
			if (t && i && n) {
				if (this !== e && this.layout && n && Mc(this.options.animationType, this.layout.layoutBox, n.layoutBox)) {
					i = this.target || yo();
					let t = hs(this.layout.layoutBox.x);
					i.x.min = e.target.x.min, i.x.max = i.x.min + t;
					let n = hs(this.layout.layoutBox.y);
					i.y.min = e.target.y.min, i.y.max = i.y.min + n;
				}
				ls(t, i), ka(t, r), vs(this.projectionDeltaWithTransform, this.layoutCorrected, t, r);
			}
		}
		registerSharedNode(e, t) {
			this.sharedNodes.has(e) || this.sharedNodes.set(e, new $s()), this.sharedNodes.get(e).add(t);
			let n = t.options.initialPromotionConfig;
			t.promote({
				transition: n ? n.transition : void 0,
				preserveFollowOpacity: n && n.shouldPreserveFollowOpacity ? n.shouldPreserveFollowOpacity(t) : void 0
			});
		}
		isLead() {
			let e = this.getStack();
			return !e || e.lead === this;
		}
		getLead() {
			let { layoutId: e } = this.options;
			return e && this.getStack()?.lead || this;
		}
		getPrevLead() {
			let { layoutId: e } = this.options;
			return e ? this.getStack()?.prevLead : void 0;
		}
		getStack() {
			let { layoutId: e } = this.options;
			if (e) return this.root.sharedNodes.get(e);
		}
		promote({ needsReset: e, transition: t, preserveFollowOpacity: n } = {}) {
			let r = this.getStack();
			r && r.promote(this, n), e && (this.projectionDelta = void 0, this.needsReset = !0), t && this.setOptions({ transition: t });
		}
		relegate() {
			let e = this.getStack();
			return e ? e.relegate(this) : !1;
		}
		resetSkewAndRotation() {
			let { visualElement: e } = this.options;
			if (!e) return;
			let t = !1, { latestValues: n } = e;
			if ((n.z || n.rotate || n.rotateX || n.rotateY || n.rotateZ || n.skewX || n.skewY) && (t = !0), !t) return;
			let r = {};
			n.z && ac("z", e, r, this.animationValues);
			for (let t = 0; t < nc.length; t++) ac(`rotate${nc[t]}`, e, r, this.animationValues), ac(`skew${nc[t]}`, e, r, this.animationValues);
			e.render();
			for (let t in r) e.setStaticValue(t, r[t]), this.animationValues && (this.animationValues[t] = r[t]);
			e.scheduleRender();
		}
		applyProjectionStyles(e, t) {
			if (!this.instance || this.isSVG) return;
			if (!this.isVisible) {
				e.visibility = "hidden";
				return;
			}
			let n = this.getTransformTemplate();
			if (this.needsReset) {
				this.needsReset = !1, e.visibility = "", e.opacity = "", e.pointerEvents = Qs(t?.pointerEvents) || "", e.transform = n ? n(this.latestValues, "") : "none";
				return;
			}
			let r = this.getLead();
			if (!this.projectionDelta || !this.layout || !r.target) {
				this.options.layoutId && (e.opacity = this.latestValues.opacity === void 0 ? 1 : this.latestValues.opacity, e.pointerEvents = Qs(t?.pointerEvents) || ""), this.hasProjected && !ga(this.latestValues) && (e.transform = n ? n({}, "") : "none", this.hasProjected = !1);
				return;
			}
			e.visibility = "";
			let i = r.animationValues || r.latestValues;
			this.applyTransformsToTarget();
			let a = Rs(this.projectionDeltaWithTransform, this.treeScale, i);
			n && (a = n(i, a)), e.transform = a;
			let { x: o, y: s } = this.projectionDelta;
			e.transformOrigin = `${o.origin * 100}% ${s.origin * 100}% 0`, e.opacity = r.animationValues ? r === this ? i.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : i.opacityExit : r === this ? i.opacity === void 0 ? "" : i.opacity : i.opacityExit === void 0 ? 0 : i.opacityExit;
			for (let t in Uo) {
				if (i[t] === void 0) continue;
				let { correct: n, applyTo: o, isCSSVariable: s } = Uo[t], c = a === "none" ? i[t] : n(i[t], r);
				if (o) {
					let t = o.length;
					for (let n = 0; n < t; n++) e[o[n]] = c;
				} else s ? this.options.visualElement.renderState.vars[t] = c : e[t] = c;
			}
			this.options.layoutId && (e.pointerEvents = r === this ? Qs(t?.pointerEvents) || "" : "none");
		}
		clearSnapshot() {
			this.resumeFrom = this.snapshot = void 0;
		}
		resetTree() {
			this.root.nodes.forEach((e) => e.currentAnimation?.stop()), this.root.nodes.forEach(pc), this.root.sharedNodes.clear();
		}
	};
}
function cc(e) {
	e.updateLayout();
}
function lc(e) {
	let t = e.resumeFrom?.snapshot || e.snapshot;
	if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
		let { layoutBox: n, measuredBox: r } = e.layout, { animationType: i } = e.options, a = t.source !== e.layout.source;
		if (i === "size") Ls((e) => {
			let r = a ? t.measuredBox[e] : t.layoutBox[e], i = hs(r);
			r.min = n[e].min, r.max = r.min + i;
		});
		else if (i === "x" || i === "y") {
			let e = i === "x" ? "y" : "x";
			cs(a ? t.measuredBox[e] : t.layoutBox[e], n[e]);
		} else Mc(i, t.layoutBox, n) && Ls((r) => {
			let i = a ? t.measuredBox[r] : t.layoutBox[r], o = hs(n[r]);
			i.max = i.min + o, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[r].max = e.relativeTarget[r].min + o);
		});
		let o = _o();
		vs(o, n, t.layoutBox);
		let s = _o();
		a ? vs(s, e.applyTransform(r, !0), t.measuredBox) : vs(s, n, t.layoutBox);
		let c = !As(o), l = !1;
		if (!e.resumeFrom) {
			let r = e.getClosestProjectingParent();
			if (r && !r.resumeFrom) {
				let { snapshot: i, layout: a } = r;
				if (i && a) {
					let o = e.options.layoutAnchor || void 0, s = yo();
					Ss(s, t.layoutBox, i.layoutBox, o);
					let c = yo();
					Ss(c, n, a.layoutBox, o), Ps(s, c) || (l = !0), r.options.layoutRoot && (e.relativeTarget = c, e.relativeTargetOrigin = s, e.relativeParent = r);
				}
			}
		}
		e.notifyListeners("didUpdate", {
			layout: n,
			snapshot: t,
			delta: s,
			layoutDelta: o,
			hasLayoutChanged: c,
			hasRelativeLayoutChanged: l
		});
	} else if (e.isLead()) {
		let { onExitComplete: t } = e.options;
		t && t();
	}
	e.options.transition = void 0;
}
function uc(e) {
	mo.value && tc.nodes++, e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty ||= !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty), e.isTransformDirty ||= e.parent.isTransformDirty);
}
function dc(e) {
	e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function fc(e) {
	e.clearSnapshot();
}
function pc(e) {
	e.clearMeasurements();
}
function mc(e) {
	e.isLayoutDirty = !0, e.updateLayout();
}
function hc(e) {
	e.isLayoutDirty = !1;
}
function gc(e) {
	e.isAnimationBlocked && e.layout && !e.isLayoutDirty && (e.snapshot = e.layout, e.isLayoutDirty = !0);
}
function _c(e) {
	let { visualElement: t } = e.options;
	t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform();
}
function vc(e) {
	e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0;
}
function yc(e) {
	e.resolveTargetDelta();
}
function bc(e) {
	e.calcProjection();
}
function xc(e) {
	e.resetSkewAndRotation();
}
function Sc(e) {
	e.removeLeadSnapshot();
}
function Cc(e, t, n) {
	e.translate = zt(t.translate, 0, n), e.scale = zt(t.scale, 1, n), e.origin = t.origin, e.originPoint = t.originPoint;
}
function wc(e, t, n, r) {
	e.min = zt(t.min, n.min, r), e.max = zt(t.max, n.max, r);
}
function Tc(e, t, n, r) {
	wc(e.x, t.x, n.x, r), wc(e.y, t.y, n.y, r);
}
function Ec(e) {
	return e.animationValues && e.animationValues.opacityExit !== void 0;
}
var Dc = {
	duration: .45,
	ease: [
		.4,
		0,
		.1,
		1
	]
}, Oc = (e) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e), kc = Oc("applewebkit/") && !Oc("chrome/") ? Math.round : ae;
function Ac(e) {
	e.min = kc(e.min), e.max = kc(e.max);
}
function jc(e) {
	Ac(e.x), Ac(e.y);
}
function Mc(e, t, n) {
	return e === "position" || e === "preserve-aspect" && !gs(Fs(t), Fs(n), .2);
}
function Nc(e) {
	return e !== e.root && e.scroll?.wasRoot;
}
//#endregion
//#region node_modules/motion-dom/dist/es/projection/node/DocumentProjectionNode.mjs
var Pc = sc({
	attachResizeListener: (e, t) => Js(e, "resize", t),
	measureScroll: () => ({
		x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
		y: document.documentElement.scrollTop || document.body?.scrollTop || 0
	}),
	checkIsScrollRoot: () => !0
}), Fc = { current: void 0 }, Ic = sc({
	measureScroll: (e) => ({
		x: e.scrollLeft,
		y: e.scrollTop
	}),
	defaultParent: () => {
		if (!Fc.current) {
			let e = new Pc({});
			e.mount(window), e.setOptions({ layoutScroll: !0 }), Fc.current = e;
		}
		return Fc.current;
	},
	resetTransform: (e, t) => {
		e.style.transform = t === void 0 ? "none" : t;
	},
	checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed"
}), Lc = (0, y.createContext)({
	transformPagePoint: (e) => e,
	isStatic: !1,
	reducedMotion: "never"
});
//#endregion
//#region node_modules/framer-motion/dist/es/utils/use-composed-ref.mjs
function Rc(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
function zc(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = Rc(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : Rc(e[t], null);
			}
		};
	};
}
function Bc(...e) {
	return y.useCallback(zc(...e), e);
}
//#endregion
//#region node_modules/framer-motion/dist/es/components/AnimatePresence/PopChild.mjs
var M = v(), Vc = class extends y.Component {
	getSnapshotBeforeUpdate(e) {
		let t = this.props.childRef.current;
		if ($i(t) && e.isPresent && !this.props.isPresent && this.props.pop !== !1) {
			let e = t.offsetParent, n = $i(e) && e.offsetWidth || 0, r = $i(e) && e.offsetHeight || 0, i = getComputedStyle(t), a = this.props.sizeRef.current;
			a.height = parseFloat(i.height), a.width = parseFloat(i.width), a.top = t.offsetTop, a.left = t.offsetLeft, a.right = n - a.width - a.left, a.bottom = r - a.height - a.top, a.direction = i.direction;
		}
		return null;
	}
	componentDidUpdate() {}
	render() {
		return this.props.children;
	}
};
function Hc({ children: e, isPresent: t, anchorX: n, anchorY: r, root: i, pop: a }) {
	let o = (0, y.useId)(), s = (0, y.useRef)(null), c = (0, y.useRef)({
		width: 0,
		height: 0,
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		direction: "ltr"
	}), { nonce: l } = (0, y.useContext)(Lc), u = Bc(s, a === !1 ? void 0 : e.props?.ref ?? e?.ref);
	return (0, y.useInsertionEffect)(() => {
		let { width: e, height: u, top: d, left: f, right: p, bottom: m, direction: h } = c.current;
		if (t || a === !1 || !s.current || !e || !u) return;
		let g = h === "rtl", _ = n === "left" ? g ? `right: ${p}` : `left: ${f}` : g ? `left: ${f}` : `right: ${p}`, v = r === "bottom" ? `bottom: ${m}` : `top: ${d}`;
		s.current.dataset.motionPopId = o;
		let y = document.createElement("style");
		l && (y.nonce = l);
		let b = i ?? document.head;
		return b.appendChild(y), y.sheet && y.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${u}px !important;
            ${_}px !important;
            ${v}px !important;
          }
        `), () => {
			s.current?.removeAttribute("data-motion-pop-id"), b.contains(y) && b.removeChild(y);
		};
	}, [t]), (0, M.jsx)(Vc, {
		isPresent: t,
		childRef: s,
		sizeRef: c,
		pop: a,
		children: a === !1 ? e : y.cloneElement(e, { ref: u })
	});
}
//#endregion
//#region node_modules/framer-motion/dist/es/components/AnimatePresence/PresenceChild.mjs
var Uc = ({ children: e, initial: t, isPresent: n, onExitComplete: r, custom: i, presenceAffectsLayout: a, mode: o, anchorX: s, anchorY: c, root: l }) => {
	let u = x(Wc), d = (0, y.useId)(), f = (0, y.useRef)(n), p = (0, y.useRef)(r);
	S(() => {
		f.current = n, p.current = r;
	});
	let m = !0, h = (0, y.useMemo)(() => (m = !1, {
		id: d,
		initial: t,
		isPresent: n,
		custom: i,
		onExitComplete: (e) => {
			u.set(e, !0);
			for (let e of u.values()) if (!e) return;
			r && r();
		},
		register: (e) => (u.set(e, !1), () => {
			u.delete(e), !f.current && !u.size && p.current?.();
		})
	}), [
		n,
		u,
		r
	]);
	return a && m && (h = { ...h }), (0, y.useMemo)(() => {
		u.forEach((e, t) => u.set(t, !1));
	}, [n]), y.useEffect(() => {
		!n && !u.size && r && r();
	}, [n]), e = (0, M.jsx)(Hc, {
		pop: o === "popLayout",
		isPresent: n,
		anchorX: s,
		anchorY: c,
		root: l,
		children: e
	}), (0, M.jsx)(C.Provider, {
		value: h,
		children: e
	});
};
function Wc() {
	return /* @__PURE__ */ new Map();
}
//#endregion
//#region node_modules/framer-motion/dist/es/components/AnimatePresence/use-presence.mjs
function Gc(e = !0) {
	let t = (0, y.useContext)(C);
	if (t === null) return [!0, null];
	let { isPresent: n, onExitComplete: r, register: i } = t, a = (0, y.useId)();
	(0, y.useEffect)(() => {
		if (e) return i(a);
	}, [e]);
	let o = (0, y.useCallback)(() => e && r && r(a), [
		a,
		r,
		e
	]);
	return !n && r ? [!1, o] : [!0];
}
//#endregion
//#region node_modules/framer-motion/dist/es/components/AnimatePresence/utils.mjs
var Kc = (e) => e.key || "";
function qc(e) {
	let t = [];
	return y.Children.forEach(e, (e) => {
		(0, y.isValidElement)(e) && t.push(e);
	}), t;
}
//#endregion
//#region node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs
var Jc = ({ children: e, custom: t, initial: n = !0, onExitComplete: r, presenceAffectsLayout: i = !0, mode: a = "sync", propagate: o = !1, anchorX: s = "left", anchorY: c = "top", root: l }) => {
	let [u, d] = Gc(o), f = (0, y.useMemo)(() => qc(e), [e]), p = o && !u ? [] : f.map(Kc), m = (0, y.useRef)(!0), h = (0, y.useRef)(f), g = x(() => /* @__PURE__ */ new Map()), _ = (0, y.useRef)(/* @__PURE__ */ new Set()), [v, C] = (0, y.useState)(f), [ee, w] = (0, y.useState)(f);
	S(() => {
		o && !u && !ee.length && d?.();
	}, [
		u,
		o,
		ee.length,
		d
	]), S(() => {
		m.current = !1, h.current = f;
		for (let e = 0; e < ee.length; e++) {
			let t = Kc(ee[e]);
			p.includes(t) ? (g.delete(t), _.current.delete(t)) : g.get(t) !== !0 && g.set(t, !1);
		}
	}, [
		ee,
		p.length,
		p.join("-")
	]);
	let T = [];
	if (f !== v) {
		let e = [...f], t = 0;
		for (let n of ee) {
			let r = p.indexOf(Kc(n));
			r === -1 ? (e.splice(t++, 0, n), T.push(n)) : t = r + T.length + 1;
		}
		return a === "wait" && T.length && (e = T), w(qc(e)), C(f), null;
	}
	let { forceRender: E } = (0, y.useContext)(b);
	return (0, M.jsx)(M.Fragment, { children: ee.map((e) => {
		let v = Kc(e), y = o && !u ? !1 : f === ee || p.includes(v);
		return (0, M.jsx)(Uc, {
			isPresent: y,
			initial: !m.current || n ? void 0 : !1,
			custom: t,
			presenceAffectsLayout: i,
			mode: a,
			root: l,
			onExitComplete: y ? void 0 : () => {
				if (_.current.has(v)) return;
				if (g.has(v)) _.current.add(v), g.set(v, !0);
				else return;
				let e = !0;
				g.forEach((t) => {
					t || (e = !1);
				}), e && (E?.(), w(h.current), o && d?.(), r && r());
			},
			anchorX: s,
			anchorY: c,
			children: e
		}, v);
	}) });
}, Yc = (0, y.createContext)({ strict: !1 }), Xc = {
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
	hover: [
		"whileHover",
		"onHoverStart",
		"onHoverEnd"
	],
	tap: [
		"whileTap",
		"onTap",
		"onTapStart",
		"onTapCancel"
	],
	pan: [
		"onPan",
		"onPanStart",
		"onPanSessionStart",
		"onPanEnd"
	],
	inView: [
		"whileInView",
		"onViewportEnter",
		"onViewportLeave"
	],
	layout: ["layout", "layoutId"]
}, Zc = !1;
function Qc() {
	if (Zc) return;
	let e = {};
	for (let t in Xc) e[t] = { isEnabled: (e) => Xc[t].some((t) => !!e[t]) };
	Po(e), Zc = !0;
}
function $c() {
	return Qc(), Fo();
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/load-features.mjs
function el(e) {
	let t = $c();
	for (let n in e) t[n] = {
		...t[n],
		...e[n]
	};
	Po(t);
}
//#endregion
//#region node_modules/framer-motion/dist/es/context/MotionContext/index.mjs
var tl = /* @__PURE__ */ (0, y.createContext)({});
//#endregion
//#region node_modules/framer-motion/dist/es/context/MotionContext/utils.mjs
function nl(e, t) {
	if (To(e)) {
		let { initial: t, animate: n } = e;
		return {
			initial: t === !1 || So(t) ? t : void 0,
			animate: So(n) ? n : void 0
		};
	}
	return e.inherit === !1 ? {} : t;
}
//#endregion
//#region node_modules/framer-motion/dist/es/context/MotionContext/create.mjs
function rl(e) {
	let { initial: t, animate: n } = nl(e, (0, y.useContext)(tl));
	return (0, y.useMemo)(() => ({
		initial: t,
		animate: n
	}), [il(t), il(n)]);
}
function il(e) {
	return Array.isArray(e) ? e.join(" ") : e;
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/html/utils/create-render-state.mjs
var al = () => ({
	style: {},
	transform: {},
	transformOrigin: {},
	vars: {}
});
//#endregion
//#region node_modules/framer-motion/dist/es/render/html/use-props.mjs
function ol(e, t, n) {
	for (let r in t) !Mi(t[r]) && !Wo(r, n) && (e[r] = t[r]);
}
function sl({ transformTemplate: e }, t) {
	return (0, y.useMemo)(() => {
		let n = al();
		return oa(n, t, e), Object.assign({}, n.vars, n.style);
	}, [t]);
}
function cl(e, t) {
	let n = e.style || {}, r = {};
	return ol(r, n, e), Object.assign(r, sl(e, t)), r;
}
function ll(e, t) {
	let n = {}, r = cl(e, t);
	return e.drag && e.dragListener !== !1 && (n.draggable = !1, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0), n.style = r, n;
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/svg/utils/create-render-state.mjs
var ul = () => ({
	...al(),
	attrs: {}
});
//#endregion
//#region node_modules/framer-motion/dist/es/render/svg/use-props.mjs
function dl(e, t, n, r) {
	let i = (0, y.useMemo)(() => {
		let n = ul();
		return da(n, t, Yo(r), e.transformTemplate, e.style), {
			...n.attrs,
			style: { ...n.style }
		};
	}, [t]);
	if (e.style) {
		let t = {};
		ol(t, e.style, e), i.style = {
			...t,
			...i.style
		};
	}
	return i;
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/utils/valid-prop.mjs
var fl = /* @__PURE__ */ new Set(/* @__PURE__ */ "animate.exit.variants.initial.style.values.variants.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.propagate.ignoreStrict.viewport".split("."));
function pl(e) {
	return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || fl.has(e);
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/utils/filter-props.mjs
function ml(e, t) {
	return e.startsWith("on") ? !pl(e) : t?.(e) ?? !pl(e);
}
function hl(e, t, n, r) {
	let i = {};
	for (let a in e) (a !== "values" || typeof e.values != "object") && (Mi(e[a]) || (ml(a, r) || n === !0 && pl(a) || !t && !pl(a) || e.draggable && a.startsWith("onDrag")) && (i[a] = e[a]));
	return i;
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/svg/lowercase-elements.mjs
var gl = [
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
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/utils/is-svg-component.mjs
function _l(e) {
	return typeof e != "string" || e.includes("-") ? !1 : !!(gl.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/use-render.mjs
function vl(e, t, n, { latestValues: r }, i, a = !1, o, s) {
	let c = (o ?? _l(e) ? dl : ll)(t, r, i, e), l = hl(t, typeof e == "string", a, s), u = e === y.Fragment ? {} : {
		...l,
		...c,
		ref: n
	}, { children: d } = t, f = (0, y.useMemo)(() => Mi(d) ? d.get() : d, [d]);
	return (0, y.createElement)(e, {
		...u,
		children: f
	});
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/utils/use-visual-state.mjs
function yl({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, r, i) {
	return {
		latestValues: bl(n, r, i, e),
		renderState: t()
	};
}
function bl(e, t, n, r) {
	let i = {}, a = r(e, {});
	for (let e in a) i[e] = Qs(a[e]);
	let { initial: o, animate: s } = e, c = To(e), l = Eo(e);
	t && l && !c && e.inherit !== !1 && (o === void 0 && (o = t.initial), s === void 0 && (s = t.animate));
	let u = n ? n.initial === !1 : !1;
	u ||= o === !1;
	let d = u ? s : o;
	if (d && typeof d != "boolean" && !xo(d)) {
		let t = Array.isArray(d) ? d : [d];
		for (let n = 0; n < t.length; n++) {
			let r = Ti(e, t[n]);
			if (r) {
				let { transitionEnd: e, transition: t, ...n } = r;
				for (let e in n) {
					let t = n[e];
					if (Array.isArray(t)) {
						let e = u ? t.length - 1 : 0;
						t = t[e];
					}
					t !== null && (i[e] = t);
				}
				for (let t in e) i[t] = e[t];
			}
		}
	}
	return i;
}
var xl = (e) => (t, n) => {
	let r = (0, y.useContext)(tl), i = (0, y.useContext)(C), a = () => yl(e, t, r, i);
	return n ? a() : x(a);
}, Sl = /*@__PURE__*/ xl({
	scrapeMotionValuesFromProps: Go,
	createRenderState: al
}), Cl = /*@__PURE__*/ xl({
	scrapeMotionValuesFromProps: Zo,
	createRenderState: ul
}), wl = Symbol.for("motionComponentSymbol");
//#endregion
//#region node_modules/framer-motion/dist/es/motion/utils/use-motion-ref.mjs
function Tl(e, t, n) {
	let r = (0, y.useRef)(n);
	(0, y.useInsertionEffect)(() => {
		r.current = n;
	});
	let i = (0, y.useRef)(null);
	return (0, y.useCallback)((n) => {
		n && e.onMount?.(n), t && (n ? t.mount(n) : t.unmount());
		let a = r.current;
		if (typeof a == "function") {
			if (n) {
				let e = a(n);
				typeof e == "function" && (i.current = e);
			} else i.current ? (i.current(), i.current = null) : a(n);
		} else a && (a.current = n);
	}, [t]);
}
//#endregion
//#region node_modules/framer-motion/dist/es/context/SwitchLayoutGroupContext.mjs
var El = (0, y.createContext)({});
//#endregion
//#region node_modules/framer-motion/dist/es/utils/is-ref-object.mjs
function Dl(e) {
	return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/utils/use-visual-element.mjs
function Ol(e, t, n, r, i, a) {
	let { visualElement: o } = (0, y.useContext)(tl), s = (0, y.useContext)(Yc), c = (0, y.useContext)(C), l = (0, y.useContext)(Lc), u = l.reducedMotion, d = l.skipAnimations, f = (0, y.useRef)(null), p = (0, y.useRef)(!1);
	r ||= s.renderer, !f.current && r && (f.current = r(e, {
		visualState: t,
		parent: o,
		props: n,
		presenceContext: c,
		blockInitialAnimation: c ? c.initial === !1 : !1,
		reducedMotionConfig: u,
		skipAnimations: d,
		isSVG: a
	}), p.current && f.current && (f.current.manuallyAnimateOnMount = !0));
	let m = f.current, h = (0, y.useContext)(El);
	m && !m.projection && i && (m.type === "html" || m.type === "svg") && kl(f.current, n, i, h);
	let g = (0, y.useRef)(!1);
	(0, y.useInsertionEffect)(() => {
		m && g.current && m.update(n, c);
	});
	let _ = n[Ii], v = (0, y.useRef)(!!_ && typeof window < "u" && !window.MotionHandoffIsComplete?.(_) && window.MotionHasOptimisedAnimation?.(_));
	return S(() => {
		p.current && m && (m.animationState?.animateChanges(), m.enteringChildren = void 0);
	}, []), S(() => {
		p.current = !0, m && (g.current = !0, window.MotionIsMounted = !0, m.updateFeatures(), m.scheduleRenderMicrotask(), v.current && m.animationState && m.animationState.animateChanges());
	}), (0, y.useEffect)(() => {
		m && (!v.current && m.animationState && m.animationState.animateChanges(), v.current &&= (queueMicrotask(() => {
			window.MotionHandoffMarkAsComplete?.(_);
		}), !1), m.enteringChildren = void 0);
	}), m;
}
function kl(e, t, n, r) {
	let { layoutId: i, layout: a, drag: o, dragConstraints: s, layoutScroll: c, layoutRoot: l, layoutAnchor: u, layoutCrossfade: d } = t;
	e.projection = new n(e.latestValues, t["data-framer-portal-id"] ? void 0 : Al(e.parent)), e.projection.setOptions({
		layoutId: i,
		layout: a,
		alwaysMeasureLayout: !!o || s && Dl(s),
		visualElement: e,
		animationType: typeof a == "string" ? a : "both",
		initialPromotionConfig: r,
		crossfade: d,
		layoutScroll: c,
		layoutRoot: l,
		layoutAnchor: u
	});
}
function Al(e) {
	if (e) return e.options.allowProjection === !1 ? Al(e.parent) : e.projection;
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/index.mjs
function jl(e, { forwardMotionProps: t = !1, type: n } = {}, r, i) {
	r && el(r);
	let a = n ? n === "svg" : _l(e), o = a ? Cl : Sl;
	function s(n, s) {
		let c, l = {
			...(0, y.useContext)(Lc),
			...n,
			layoutId: Ml(n)
		}, { isStatic: u, isValidProp: d } = l, f = rl(n), p = o(n, u);
		if (!u && typeof window < "u") {
			Nl(l, r);
			let t = Pl(l);
			c = t.MeasureLayout, f.visualElement = Ol(e, p, l, i, t.ProjectionNode, a);
		}
		return (0, M.jsxs)(tl.Provider, {
			value: f,
			children: [c && f.visualElement ? (0, M.jsx)(c, {
				visualElement: f.visualElement,
				...l
			}) : null, vl(e, n, Tl(p, f.visualElement, s), p, u, t, a, d)]
		});
	}
	s.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
	let c = (0, y.forwardRef)(s);
	return c[wl] = e, c;
}
function Ml({ layoutId: e }) {
	let t = (0, y.useContext)(b).id;
	return t && e !== void 0 ? t + "-" + e : e;
}
function Nl(e, t) {
	(0, y.useContext)(Yc).strict;
}
function Pl(e) {
	let { drag: t, layout: n } = $c();
	if (!t && !n) return {};
	let r = {
		...t,
		...n
	};
	return {
		MeasureLayout: t?.isEnabled(e) || n?.isEnabled(e) ? r.MeasureLayout : void 0,
		ProjectionNode: r.ProjectionNode
	};
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/components/create-proxy.mjs
function Fl(e, t) {
	if (typeof Proxy > "u") return jl;
	let n = /* @__PURE__ */ new Map(), r = (n, r) => jl(n, r, e, t);
	return new Proxy((e, t) => r(e, t), { get: (i, a) => a === "create" ? r : (n.has(a) || n.set(a, jl(a, void 0, e, t)), n.get(a)) });
}
//#endregion
//#region node_modules/framer-motion/dist/es/render/dom/create-visual-element.mjs
var Il = (e, t) => t.isSVG ?? _l(e) ? new Qo(t) : new qo(t, { allowProjection: e !== y.Fragment }), Ll = class extends Ro {
	constructor(e) {
		super(e), e.animationState ||= is(e);
	}
	updateAnimationControlsSubscription() {
		let { animate: e } = this.node.getProps();
		xo(e) && (this.unmountControls = e.subscribe(this.node));
	}
	mount() {
		this.updateAnimationControlsSubscription();
	}
	update() {
		let { animate: e } = this.node.getProps(), { animate: t } = this.node.prevProps || {};
		e !== t && this.updateAnimationControlsSubscription();
	}
	unmount() {
		this.node.animationState.reset(), this.unmountControls?.();
	}
}, Rl = 0, zl = {
	animation: { Feature: Ll },
	exit: { Feature: class extends Ro {
		constructor() {
			super(...arguments), this.id = Rl++, this.isExitComplete = !1;
		}
		update() {
			if (!this.node.presenceContext) return;
			let { isPresent: e, onExitComplete: t } = this.node.presenceContext, { isPresent: n } = this.node.prevPresenceContext || {};
			if (!this.node.animationState || e === n) return;
			if (e && n === !1) {
				if (this.isExitComplete) {
					let { initial: e, custom: t } = this.node.getProps();
					if (typeof e == "string" || typeof e == "object" && e && !Array.isArray(e)) {
						let n = Ei(this.node, e, t);
						if (n) {
							let { transition: e, transitionEnd: t, ...r } = n;
							for (let e in r) this.node.getValue(e)?.jump(r[e]);
						}
					}
					this.node.blockInitialAnimation = !1, this.node.animationState.reset(), this.node.animationState.animateChanges();
				} else this.node.animationState.setActive("exit", !1);
				this.isExitComplete = !1, this.exitAnimation = void 0;
				return;
			}
			let r = this.exitAnimation = this.node.animationState.setActive("exit", !e);
			t && !e && r.then(() => {
				this.exitAnimation === r && (this.isExitComplete = !0, t(this.id));
			});
		}
		mount() {
			let { register: e, onExitComplete: t } = this.node.presenceContext || {};
			t && t(this.id), e && (this.unmount = e(this.id));
		}
		unmount() {}
	} }
};
//#endregion
//#region node_modules/framer-motion/dist/es/events/event-info.mjs
function Bl(e) {
	return { point: {
		x: e.pageX,
		y: e.pageY
	} };
}
var Vl = (e) => (t) => Va(t) && e(t, Bl(t));
//#endregion
//#region node_modules/framer-motion/dist/es/events/add-pointer-event.mjs
function Hl(e, t, n, r) {
	return Js(e, t, Vl(n), r);
}
//#endregion
//#region node_modules/framer-motion/dist/es/utils/get-context-window.mjs
var Ul = ({ current: e }) => e ? e.ownerDocument.defaultView : null, Wl = (e, t) => Math.abs(e - t);
function Gl(e, t) {
	let n = Wl(e.x, t.x), r = Wl(e.y, t.y);
	return Math.sqrt(n ** 2 + r ** 2);
}
//#endregion
//#region node_modules/framer-motion/dist/es/gestures/pan/PanSession.mjs
var Kl = /*#__PURE__*/ new Set(["auto", "scroll"]), ql = class {
	constructor(e, t, { transformPagePoint: n, contextWindow: r = window, dragSnapToOrigin: i = !1, distanceThreshold: a = 3, element: o } = {}) {
		if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = /* @__PURE__ */ new Map(), this.removeScrollListeners = null, this.onElementScroll = (e) => {
			this.handleScroll(e.target);
		}, this.onWindowScroll = () => {
			this.handleScroll(window);
		}, this.updatePoint = () => {
			if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
			this.hasPendingMove = !1, this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Jl(this.lastRawMoveEventInfo, this.transformPagePoint));
			let e = Xl(this.lastMoveEventInfo, this.history), t = this.startEvent !== null, n = Gl(e.offset, {
				x: 0,
				y: 0
			}) >= this.distanceThreshold;
			if (!t && !n) return;
			let { point: r } = e;
			this.history.push({
				...r,
				timestamp: He.now()
			});
			let { onStart: i, onMove: a } = this.handlers;
			t || (i && i(this.lastMoveEvent, e), this.startEvent = this.lastMoveEvent), a && a(this.lastMoveEvent, e);
		}, this.handlePointerMove = (e, t) => {
			this.lastMoveEvent = e, this.lastRawMoveEventInfo = t, this.lastMoveEventInfo = Jl(t, this.transformPagePoint), this.hasPendingMove = !0, Ie.update(this.updatePoint, !0);
		}, this.handlePointerUp = (e, t) => {
			this.hasPendingMove && this.updatePoint(), this.end();
			let { onEnd: n, onSessionEnd: r, resumeAnimation: i } = this.handlers;
			if ((this.dragSnapToOrigin || !this.startEvent) && i && i(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
			let a = Xl(e.type === "pointercancel" ? this.lastMoveEventInfo : Jl(t, this.transformPagePoint), this.history);
			this.startEvent && n && n(e, a), r && r(e, a);
		}, !Va(e)) return;
		this.dragSnapToOrigin = i, this.handlers = t, this.transformPagePoint = n, this.distanceThreshold = a, this.contextWindow = r || window;
		let s = Jl(Bl(e), this.transformPagePoint), { point: c } = s, { timestamp: l } = Re;
		this.history = [{
			...c,
			timestamp: l
		}];
		let { onSessionStart: u } = t;
		u && u(e, Xl(s, this.history));
		let d = {
			passive: !0,
			capture: !0
		};
		this.removeListeners = oe(Hl(this.contextWindow, "pointermove", this.handlePointerMove, d), Hl(this.contextWindow, "pointerup", this.handlePointerUp, d), Hl(this.contextWindow, "pointercancel", this.handlePointerUp, d)), o && this.startScrollTracking(o);
	}
	startScrollTracking(e) {
		let t = e.parentElement;
		for (; t;) {
			let e = getComputedStyle(t);
			(Kl.has(e.overflowX) || Kl.has(e.overflowY)) && this.scrollPositions.set(t, {
				x: t.scrollLeft,
				y: t.scrollTop
			}), t = t.parentElement;
		}
		this.scrollPositions.set(window, {
			x: window.scrollX,
			y: window.scrollY
		}), window.addEventListener("scroll", this.onElementScroll, { capture: !0 }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
			window.removeEventListener("scroll", this.onElementScroll, { capture: !0 }), window.removeEventListener("scroll", this.onWindowScroll);
		};
	}
	handleScroll(e) {
		let t = this.scrollPositions.get(e);
		if (!t) return;
		let n = e === window, r = n ? {
			x: window.scrollX,
			y: window.scrollY
		} : {
			x: e.scrollLeft,
			y: e.scrollTop
		}, i = {
			x: r.x - t.x,
			y: r.y - t.y
		};
		(i.x !== 0 || i.y !== 0) && (n ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += i.x, this.lastMoveEventInfo.point.y += i.y) : this.history.length > 0 && (this.history[0].x -= i.x, this.history[0].y -= i.y), this.scrollPositions.set(e, r), Ie.update(this.updatePoint, !0));
	}
	updateHandlers(e) {
		this.handlers = e;
	}
	end() {
		this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), Le(this.updatePoint);
	}
};
function Jl(e, t) {
	return t ? { point: t(e.point) } : e;
}
function Yl(e, t) {
	return {
		x: e.x - t.x,
		y: e.y - t.y
	};
}
function Xl({ point: e }, t) {
	return {
		point: e,
		delta: Yl(e, Ql(t)),
		offset: Yl(e, Zl(t)),
		velocity: $l(t, .1)
	};
}
function Zl(e) {
	return e[0];
}
function Ql(e) {
	return e[e.length - 1];
}
function $l(e, t) {
	if (e.length < 2) return {
		x: 0,
		y: 0
	};
	let n = e.length - 1, r = null, i = Ql(e);
	for (; n >= 0 && (r = e[n], !(i.timestamp - r.timestamp > /* @__PURE__ */ le(t)));) n--;
	if (!r) return {
		x: 0,
		y: 0
	};
	r === e[0] && e.length > 2 && i.timestamp - r.timestamp > /* @__PURE__ */ le(t) * 2 && (r = e[1]);
	let a = /* @__PURE__ */ ue(i.timestamp - r.timestamp);
	if (a === 0) return {
		x: 0,
		y: 0
	};
	let o = {
		x: (i.x - r.x) / a,
		y: (i.y - r.y) / a
	};
	return o.x === Infinity && (o.x = 0), o.y === Infinity && (o.y = 0), o;
}
//#endregion
//#region node_modules/framer-motion/dist/es/gestures/drag/utils/constraints.mjs
function eu(e, { min: t, max: n }, r) {
	return t !== void 0 && e < t ? e = r ? zt(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? zt(n, e, r.max) : Math.min(e, n)), e;
}
function tu(e, t, n) {
	return {
		min: t === void 0 ? void 0 : e.min + t,
		max: n === void 0 ? void 0 : e.max + n - (e.max - e.min)
	};
}
function nu(e, { top: t, left: n, bottom: r, right: i }) {
	return {
		x: tu(e.x, n, i),
		y: tu(e.y, t, r)
	};
}
function ru(e, t) {
	let n = t.min - e.min, r = t.max - e.max;
	return t.max - t.min < e.max - e.min && ([n, r] = [r, n]), {
		min: n,
		max: r
	};
}
function iu(e, t) {
	return {
		x: ru(e.x, t.x),
		y: ru(e.y, t.y)
	};
}
function au(e, t) {
	let n = .5, r = hs(e), i = hs(t);
	return i > r ? n = /* @__PURE__ */ se(t.min, t.max - r, e.min) : r > i && (n = /* @__PURE__ */ se(e.min, e.max - i, t.min)), T(0, 1, n);
}
function ou(e, t) {
	let n = {};
	return t.min !== void 0 && (n.min = t.min - e.min), t.max !== void 0 && (n.max = t.max - e.min), n;
}
var su = .35;
function cu(e = su) {
	return e === !1 ? e = 0 : e === !0 && (e = su), {
		x: lu(e, "left", "right"),
		y: lu(e, "top", "bottom")
	};
}
function lu(e, t, n) {
	return {
		min: uu(e, t),
		max: uu(e, n)
	};
}
function uu(e, t) {
	return typeof e == "number" ? e : e[t] || 0;
}
//#endregion
//#region node_modules/framer-motion/dist/es/gestures/drag/VisualElementDragControls.mjs
var du = /* @__PURE__ */ new WeakMap(), fu = class {
	constructor(e) {
		this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
			x: 0,
			y: 0
		}, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = yo(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = e;
	}
	start(e, { snapToCursor: t = !1, distanceThreshold: n } = {}) {
		let { presenceContext: r } = this.visualElement;
		if (r && r.isPresent === !1) return;
		let i = (e) => {
			t && this.snapToCursor(e), this.stopAnimation();
		}, a = (e, t) => {
			let { drag: n, dragPropagation: r, onDragStart: i } = this.getProps();
			if (n && !r && (this.openDragLock && this.openDragLock(), this.openDragLock = Ia(n), !this.openDragLock)) return;
			this.latestPointerEvent = e, this.latestPanInfo = t, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Ls((e) => {
				let t = this.getAxisMotionValue(e).get() || 0;
				if (dt.test(t)) {
					let { projection: n } = this.visualElement;
					if (n && n.layout) {
						let r = n.layout.layoutBox[e];
						r && (t = hs(r) * (parseFloat(t) / 100));
					}
				}
				this.originPoint[e] = t;
			}), i && Ie.update(() => i(e, t), !1, !0), Pi(this.visualElement, "transform");
			let { animationState: a } = this.visualElement;
			a && a.setActive("whileDrag", !0);
		}, o = (e, t) => {
			this.latestPointerEvent = e, this.latestPanInfo = t;
			let { dragPropagation: n, dragDirectionLock: r, onDirectionLock: i, onDrag: a } = this.getProps();
			if (!n && !this.openDragLock) return;
			let { offset: o } = t;
			if (r && this.currentDirection === null) {
				this.currentDirection = gu(o), this.currentDirection !== null && i && i(this.currentDirection);
				return;
			}
			this.updateAxis("x", t.point, o), this.updateAxis("y", t.point, o), this.visualElement.render(), a && Ie.update(() => a(e, t), !1, !0);
		}, s = (e, t) => {
			this.latestPointerEvent = e, this.latestPanInfo = t, this.stop(e, t), this.latestPointerEvent = null, this.latestPanInfo = null;
		}, c = () => {
			let { dragSnapToOrigin: e } = this.getProps();
			(e || this.constraints) && this.startAnimation({
				x: 0,
				y: 0
			});
		}, { dragSnapToOrigin: l } = this.getProps();
		this.panSession = new ql(e, {
			onSessionStart: i,
			onStart: a,
			onMove: o,
			onSessionEnd: s,
			resumeAnimation: c
		}, {
			transformPagePoint: this.visualElement.getTransformPagePoint(),
			dragSnapToOrigin: l,
			distanceThreshold: n,
			contextWindow: Ul(this.visualElement),
			element: this.visualElement.current
		});
	}
	stop(e, t) {
		let n = e || this.latestPointerEvent, r = t || this.latestPanInfo, i = this.isDragging;
		if (this.cancel(), !i || !r || !n) return;
		let { velocity: a } = r;
		this.startAnimation(a);
		let { onDragEnd: o } = this.getProps();
		o && Ie.postRender(() => o(n, r));
	}
	cancel() {
		this.isDragging = !1;
		let { projection: e, animationState: t } = this.visualElement;
		e && (e.isAnimationBlocked = !1), this.endPanSession();
		let { dragPropagation: n } = this.getProps();
		!n && this.openDragLock && (this.openDragLock(), this.openDragLock = null), t && t.setActive("whileDrag", !1);
	}
	endPanSession() {
		this.panSession && this.panSession.end(), this.panSession = void 0;
	}
	updateAxis(e, t, n) {
		let { drag: r } = this.getProps();
		if (!n || !hu(e, r, this.currentDirection)) return;
		let i = this.getAxisMotionValue(e), a = this.originPoint[e] + n[e];
		this.constraints && this.constraints[e] && (a = eu(a, this.constraints[e], this.elastic[e])), i.set(a);
	}
	resolveConstraints() {
		let { dragConstraints: e, dragElastic: t } = this.getProps(), n = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, r = this.constraints;
		e && Dl(e) ? this.constraints ||= this.resolveRefConstraints() : this.constraints = e && n ? nu(n.layoutBox, e) : !1, this.elastic = cu(t), r !== this.constraints && !Dl(e) && n && this.constraints && !this.hasMutatedConstraints && Ls((e) => {
			this.constraints !== !1 && this.getAxisMotionValue(e) && (this.constraints[e] = ou(n.layoutBox[e], this.constraints[e]));
		});
	}
	resolveRefConstraints() {
		let { dragConstraints: e, onMeasureDragConstraints: t } = this.getProps();
		if (!e || !Dl(e)) return !1;
		let n = e.current, { projection: r } = this.visualElement;
		if (!r || !r.layout) return !1;
		r.root && (r.root.scroll = void 0, r.root.updateScroll());
		let i = ja(n, r.root, this.visualElement.getTransformPagePoint()), a = iu(r.layout.layoutBox, i);
		if (t) {
			let e = t(pa(a));
			this.hasMutatedConstraints = !!e, e && (a = fa(e));
		}
		return a;
	}
	startAnimation(e) {
		let { drag: t, dragMomentum: n, dragElastic: r, dragTransition: i, dragSnapToOrigin: a, onDragTransitionEnd: o } = this.getProps(), s = this.constraints || {}, c = Ls((o) => {
			if (!hu(o, t, this.currentDirection)) return;
			let c = s && s[o] || {};
			(a === !0 || a === o) && (c = {
				min: 0,
				max: 0
			});
			let l = r ? 200 : 1e6, u = r ? 40 : 1e7, d = {
				type: "inertia",
				velocity: n ? e[o] : 0,
				bounceStiffness: l,
				bounceDamping: u,
				timeConstant: 750,
				restDelta: 1,
				restSpeed: 10,
				...i,
				...c
			};
			return this.startAxisValueAnimation(o, d);
		});
		return Promise.all(c).then(o);
	}
	startAxisValueAnimation(e, t) {
		let n = this.getAxisMotionValue(e);
		return Pi(this.visualElement, e), n.start(bi(e, n, 0, t, this.visualElement, !1));
	}
	stopAnimation() {
		Ls((e) => this.getAxisMotionValue(e).stop());
	}
	getAxisMotionValue(e) {
		let t = `_drag${e.toUpperCase()}`;
		return this.visualElement.getProps()[t] || this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0);
	}
	snapToCursor({ clientX: e, clientY: t }) {
		let { drag: n } = this.getProps(), r = {
			x: e,
			y: t
		}, i = this.visualElement.getTransformPagePoint()?.(r) || r, a = this.visualElement.measureViewportBox();
		Ls((e) => {
			if (!hu(e, n, this.currentDirection)) return;
			let t = this.getAxisMotionValue(e), { min: r, max: o } = a[e];
			t.set((t.get() || 0) + i[e] - zt(r, o, .5));
		});
	}
	scalePositionWithinConstraints() {
		if (!this.visualElement.current) return;
		let { drag: e, dragConstraints: t } = this.getProps(), { projection: n } = this.visualElement;
		if (!Dl(t) || !n || !this.constraints) return;
		this.stopAnimation();
		let r = this.constraints, i = {
			x: 0,
			y: 0
		};
		Ls((e) => {
			let t = this.getAxisMotionValue(e).get();
			i[e] = au({
				min: t,
				max: t
			}, r[e]);
		});
		let { transformTemplate: a } = this.visualElement.getProps();
		this.visualElement.current.style.transform = a ? a({}, "") : "none", n.root && n.root.updateScroll(), n.updateLayout(), this.constraints = !1, this.resolveConstraints(), Ls((t) => {
			let n = this.getAxisMotionValue(t);
			if (!hu(t, e, null) || !n.get()) return;
			let { min: r, max: a } = this.constraints[t];
			n.set(zt(r, a, i[t]));
		}), this.visualElement.render();
	}
	addListeners() {
		if (!this.visualElement.current) return;
		du.set(this.visualElement, this);
		let e = this.visualElement.current, t = Hl(e, "pointerdown", (t) => {
			let { drag: n, dragListener: r = !0 } = this.getProps(), i = t.target, a = i !== e && Ga(i);
			n && r && !a && this.start(t);
		}), n, r = () => {
			let { dragConstraints: t } = this.getProps();
			Dl(t) && t.current && (this.constraints = this.resolveRefConstraints(), n ||= mu(e, t.current, () => this.scalePositionWithinConstraints()));
		}, { projection: i } = this.visualElement, a = i.addEventListener("measure", r);
		i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), Ie.read(r);
		let o = Js(window, "resize", () => this.scalePositionWithinConstraints()), s = i.addEventListener("didUpdate", (({ delta: e, hasLayoutChanged: t }) => {
			this.isDragging && t && (Ls((t) => {
				let n = this.getAxisMotionValue(t);
				n && (this.originPoint[t] += e[t].translate, n.set(n.get() + e[t].translate));
			}), this.visualElement.render());
		}));
		return () => {
			o(), t(), a(), s && s(), n && n();
		};
	}
	getProps() {
		let e = this.visualElement.getProps(), { drag: t = !1, dragDirectionLock: n = !1, dragPropagation: r = !1, dragConstraints: i = !1, dragElastic: a = su, dragMomentum: o = !0 } = e;
		return {
			...e,
			drag: t,
			dragDirectionLock: n,
			dragPropagation: r,
			dragConstraints: i,
			dragElastic: a,
			dragMomentum: o
		};
	}
};
function pu(e) {
	let t = !0;
	return () => {
		if (t) {
			t = !1;
			return;
		}
		e();
	};
}
function mu(e, t, n) {
	let r = po(e, pu(n)), i = po(t, pu(n));
	return () => {
		r(), i();
	};
}
function hu(e, t, n) {
	return (t === !0 || t === e) && (n === null || n === e);
}
function gu(e, t = 10) {
	let n = null;
	return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"), n;
}
//#endregion
//#region node_modules/framer-motion/dist/es/gestures/drag/index.mjs
var _u = class extends Ro {
	constructor(e) {
		super(e), this.removeGroupControls = ae, this.removeListeners = ae, this.controls = new fu(e);
	}
	mount() {
		let { dragControls: e } = this.node.getProps();
		e && (this.removeGroupControls = e.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || ae;
	}
	update() {
		let { dragControls: e } = this.node.getProps(), { dragControls: t } = this.node.prevProps || {};
		e !== t && (this.removeGroupControls(), e && (this.removeGroupControls = e.subscribe(this.controls)));
	}
	unmount() {
		this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession();
	}
}, vu = (e) => (t, n) => {
	e && Ie.update(() => e(t, n), !1, !0);
}, yu = class extends Ro {
	constructor() {
		super(...arguments), this.removePointerDownListener = ae;
	}
	onPointerDown(e) {
		this.session = new ql(e, this.createPanHandlers(), {
			transformPagePoint: this.node.getTransformPagePoint(),
			contextWindow: Ul(this.node)
		});
	}
	createPanHandlers() {
		let { onPanSessionStart: e, onPanStart: t, onPan: n, onPanEnd: r } = this.node.getProps();
		return {
			onSessionStart: vu(e),
			onStart: vu(t),
			onMove: vu(n),
			onEnd: (e, t) => {
				delete this.session, r && Ie.postRender(() => r(e, t));
			}
		};
	}
	mount() {
		this.removePointerDownListener = Hl(this.node.current, "pointerdown", (e) => this.onPointerDown(e));
	}
	update() {
		this.session && this.session.updateHandlers(this.createPanHandlers());
	}
	unmount() {
		this.removePointerDownListener(), this.session && this.session.end();
	}
}, bu = !1, xu = class extends y.Component {
	componentDidMount() {
		let { visualElement: e, layoutGroup: t, switchLayoutGroup: n, layoutId: r } = this.props, { projection: i } = e;
		i && (t.group && t.group.add(i), n && n.register && r && n.register(i), bu && i.root.didUpdate(), i.addEventListener("animationComplete", () => {
			this.safeToRemove();
		}), i.setOptions({
			...i.options,
			layoutDependency: this.props.layoutDependency,
			onExitComplete: () => this.safeToRemove()
		})), ec.hasEverUpdated = !0;
	}
	getSnapshotBeforeUpdate(e) {
		let { layoutDependency: t, visualElement: n, drag: r, isPresent: i } = this.props, { projection: a } = n;
		return a ? (a.isPresent = i, e.layoutDependency !== t && a.setOptions({
			...a.options,
			layoutDependency: t
		}), bu = !0, r || e.layoutDependency !== t || t === void 0 || e.isPresent !== i ? a.willUpdate() : this.safeToRemove(), e.isPresent !== i && (i ? a.promote() : a.relegate() || Ie.postRender(() => {
			let e = a.getStack();
			(!e || !e.members.length) && this.safeToRemove();
		})), null) : null;
	}
	componentDidUpdate() {
		let { visualElement: e, layoutAnchor: t } = this.props, { projection: n } = e;
		n && (n.options.layoutAnchor = t, n.root.didUpdate(), Ma.postRender(() => {
			!n.currentAnimation && n.isLead() && this.safeToRemove();
		}));
	}
	componentWillUnmount() {
		let { visualElement: e, layoutGroup: t, switchLayoutGroup: n } = this.props, { projection: r } = e;
		bu = !0, r && (r.scheduleCheckAfterUnmount(), t && t.group && t.group.remove(r), n && n.deregister && n.deregister(r));
	}
	safeToRemove() {
		let { safeToRemove: e } = this.props;
		e && e();
	}
	render() {
		return null;
	}
};
function Su(e) {
	let [t, n] = Gc(), r = (0, y.useContext)(b);
	return (0, M.jsx)(xu, {
		...e,
		layoutGroup: r,
		switchLayoutGroup: (0, y.useContext)(El),
		isPresent: t,
		safeToRemove: n
	});
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/drag.mjs
var Cu = {
	pan: { Feature: yu },
	drag: {
		Feature: _u,
		ProjectionNode: Ic,
		MeasureLayout: Su
	}
};
//#endregion
//#region node_modules/framer-motion/dist/es/gestures/hover.mjs
function wu(e, t, n) {
	let { props: r } = e;
	e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
	let i = r["onHover" + n];
	i && Ie.postRender(() => i(t, Bl(t)));
}
var Tu = class extends Ro {
	mount() {
		let { current: e } = this.node;
		e && (this.unmount = za(e, (e, t) => (wu(this.node, t, "Start"), (e) => wu(this.node, e, "End"))));
	}
	unmount() {}
}, Eu = class extends Ro {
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
		e && this.node.animationState && (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0);
	}
	onBlur() {
		this.isActive && this.node.animationState && (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1);
	}
	mount() {
		this.unmount = oe(Js(this.node.current, "focus", () => this.onFocus()), Js(this.node.current, "blur", () => this.onBlur()));
	}
	unmount() {}
};
//#endregion
//#region node_modules/framer-motion/dist/es/gestures/press.mjs
function Du(e, t, n) {
	let { props: r } = e;
	if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
	e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
	let i = r["onTap" + (n === "End" ? "" : n)];
	i && Ie.postRender(() => i(t, Bl(t)));
}
var Ou = class extends Ro {
	mount() {
		let { current: e } = this.node;
		if (!e) return;
		let { globalTapTarget: t, propagate: n } = this.node.props;
		this.unmount = Qa(e, (e, t) => (Du(this.node, t, "Start"), (e, { success: t }) => Du(this.node, e, t ? "End" : "Cancel")), {
			useGlobalTarget: t,
			stopPropagation: n?.tap === !1
		});
	}
	unmount() {}
}, ku = /* @__PURE__ */ new WeakMap(), Au = /* @__PURE__ */ new WeakMap(), ju = (e) => {
	let t = ku.get(e.target);
	t && t(e);
}, Mu = (e) => {
	e.forEach(ju);
};
function Nu({ root: e, ...t }) {
	let n = e || document;
	Au.has(n) || Au.set(n, {});
	let r = Au.get(n), i = JSON.stringify(t);
	return r[i] || (r[i] = new IntersectionObserver(Mu, {
		root: e,
		...t
	})), r[i];
}
function Pu(e, t, n) {
	let r = Nu(t);
	return ku.set(e, n), r.observe(e), () => {
		ku.delete(e), r.unobserve(e);
	};
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/viewport/index.mjs
var Fu = {
	some: 0,
	all: 1
}, Iu = class extends Ro {
	constructor() {
		super(...arguments), this.hasEnteredView = !1, this.isInView = !1;
	}
	startObserver() {
		this.stopObserver?.();
		let { viewport: e = {} } = this.node.getProps(), { root: t, margin: n, amount: r = "some", once: i } = e, a = {
			root: t ? t.current : void 0,
			rootMargin: n,
			threshold: typeof r == "number" ? r : Fu[r]
		}, o = (e) => {
			let { isIntersecting: t } = e;
			if (this.isInView === t || (this.isInView = t, i && !t && this.hasEnteredView)) return;
			t && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", t);
			let { onViewportEnter: n, onViewportLeave: r } = this.node.getProps(), a = t ? n : r;
			a && a(e);
		};
		this.stopObserver = Pu(this.node.current, a, o);
	}
	mount() {
		this.startObserver();
	}
	update() {
		if (typeof IntersectionObserver > "u") return;
		let { props: e, prevProps: t } = this.node;
		[
			"amount",
			"margin",
			"root"
		].some(Lu(e, t)) && this.startObserver();
	}
	unmount() {
		this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1;
	}
};
function Lu({ viewport: e = {} }, { viewport: t = {} } = {}) {
	return (n) => e[n] !== t[n];
}
//#endregion
//#region node_modules/framer-motion/dist/es/motion/features/gestures.mjs
var Ru = {
	inView: { Feature: Iu },
	tap: { Feature: Ou },
	focus: { Feature: Eu },
	hover: { Feature: Tu }
}, zu = { layout: {
	ProjectionNode: Ic,
	MeasureLayout: Su
} }, Bu = /*@__PURE__*/ Fl({
	...zl,
	...Ru,
	...Cu,
	...zu
}, Il), Vu = g(), Hu = Bu, Uu = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function Wu(e, t, n = []) {
	if (t == null) throw Error("[lucide]: iconNode is required when icon name is used");
	return {
		name: Uu(e),
		size: 24,
		node: t,
		...n.length > 0 ? { aliases: n } : {}
	};
}
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var Gu = (e) => {
	let t = "", n = !1;
	for (let r of e) {
		if (r === "-" || r === "_" || r <= " ") {
			n = t.length > 0;
			continue;
		}
		t.length === 0 ? t += r.toLowerCase() : t += n ? r.toUpperCase() : r, n = !1;
	}
	return t;
}, Ku = (e) => {
	let t = Gu(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, qu = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), Ju = {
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
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function Yu(e) {
	return e != null;
}
function Xu(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? Ju.width, a = e.size ?? e.height ?? Ju.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? qu(...c) : qu("lucide", ...s, ...c), u = t.absoluteStrokeWidth ? Number(t.strokeWidth ?? Ju["stroke-width"]) * Number(e.size ?? e.width ?? Ju.width) / Number(t.size ?? t.width ?? Ju.width) : t.strokeWidth ?? Ju["stroke-width"];
	return [
		"svg",
		{
			...Object.entries(Ju).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && Yu(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && Yu(t.width) && { [r("width")]: t.width },
			..."height" in t && Yu(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: u,
			...l && { [r("class")]: l },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function Zu(e, t = {}) {
	return Xu(e, {
		...t,
		attributeNames: {
			...t.attributeNames,
			class: "className",
			"stroke-width": "strokeWidth",
			"stroke-linecap": "strokeLinecap",
			"stroke-linejoin": "strokeLinejoin",
			"vector-effect": "vectorEffect"
		}
	});
}
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var Qu = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, $u = (0, y.createContext)({}), ed = () => (0, y.useContext)($u), td = (0, y.forwardRef)(({ color: e, size: t, width: n, height: r, strokeWidth: i, absoluteStrokeWidth: a, nonScalingStroke: o, className: s = "", children: c, iconNode: l = [], icon: u = {
	node: l,
	aliases: [],
	size: 24
}, ...d }, f) => {
	let { size: p = 24, strokeWidth: m = 2, absoluteStrokeWidth: h = !1, nonScalingStroke: g = !1, color: _ = "currentColor", className: v = "" } = ed() ?? {}, b = !!c || Qu(d), [x, S, C = []] = Zu(u, {
		color: e ?? _,
		width: n ?? t ?? p,
		height: r ?? t ?? p,
		strokeWidth: i ?? m,
		absoluteStrokeWidth: a ?? h,
		nonScalingStroke: o ?? g,
		className: qu(v, s),
		hasA11yProp: b,
		attributes: d
	});
	return (0, y.createElement)(x, {
		ref: f,
		...S
	}, [...C.map(([e, t]) => (0, y.createElement)(e, t)), ...Array.isArray(c) ? c : [c]]);
});
//#endregion
//#region node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function N(e, t = [], n = []) {
	let r = typeof e == "string" ? Wu(e, t, n) : e, i = (0, y.forwardRef)(({ className: e, ...t }, n) => (0, y.createElement)(td, {
		ref: n,
		icon: r,
		className: e,
		...t
	}));
	return r.name && (i.displayName = Ku(r.name)), i;
}
//#endregion
//#region node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
var nd = {
	name: "arrow-left",
	size: 24,
	node: [["path", {
		d: "m12 19-7-7 7-7",
		key: "1l729n"
	}], ["path", {
		d: "M19 12H5",
		key: "x3x0zl"
	}]]
};
nd.node;
var rd = N(nd), id = {
	name: "arrow-right",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "m12 5 7 7-7 7",
		key: "xquz4c"
	}]]
};
id.node;
var ad = N(id), od = {
	name: "book-open",
	size: 24,
	node: [["path", {
		d: "M12 5v16",
		key: "1f6ucr"
	}], ["path", {
		d: "M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",
		key: "1fyvmf"
	}]]
};
od.node;
var sd = N(od), cd = {
	name: "bot",
	size: 24,
	node: [
		["path", {
			d: "M12 8V4H8",
			key: "hb8ula"
		}],
		["rect", {
			width: "16",
			height: "12",
			x: "4",
			y: "8",
			rx: "2",
			key: "enze0r"
		}],
		["path", {
			d: "M2 14h2",
			key: "vft8re"
		}],
		["path", {
			d: "M20 14h2",
			key: "4cs60a"
		}],
		["path", {
			d: "M15 13v2",
			key: "1xurst"
		}],
		["path", {
			d: "M9 13v2",
			key: "rq6x2g"
		}]
	]
};
cd.node;
var ld = N(cd), ud = {
	name: "camera",
	size: 24,
	node: [["path", {
		d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
		key: "18u6gg"
	}], ["circle", {
		cx: "12",
		cy: "13",
		r: "3",
		key: "1vg3eu"
	}]]
};
ud.node;
var dd = N(ud), fd = {
	name: "check",
	size: 24,
	node: [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]]
};
fd.node;
var pd = N(fd), P = {
	name: "chevron-left",
	size: 24,
	node: [["path", {
		d: "m15 18-6-6 6-6",
		key: "1wnfg3"
	}]]
};
P.node;
var md = N(P), hd = {
	name: "chevron-right",
	size: 24,
	node: [["path", {
		d: "m9 18 6-6-6-6",
		key: "mthhwq"
	}]]
};
hd.node;
var gd = N(hd), _d = {
	name: "circle-check",
	size: 24,
	node: [["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}], ["path", {
		d: "m16 9-5.5 5.5L8 12",
		key: "xofnsj"
	}]],
	aliases: ["check-circle-2"]
};
_d.node;
var vd = N(_d), yd = {
	name: "circle-user-round",
	size: 24,
	node: [
		["path", {
			d: "M17.925 20.056a6 6 0 0 0-11.851.001",
			key: "z69sun"
		}],
		["circle", {
			cx: "12",
			cy: "11",
			r: "4",
			key: "1gt34v"
		}],
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}]
	],
	aliases: ["user-circle-2"]
};
yd.node;
var bd = N(yd), xd = {
	name: "circle-x",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["path", {
			d: "m15 9-6 6",
			key: "1uzhvr"
		}],
		["path", {
			d: "m9 9 6 6",
			key: "z0biqf"
		}]
	],
	aliases: ["x-circle"]
};
xd.node;
var Sd = N(xd), Cd = {
	name: "clipboard",
	size: 24,
	node: [["rect", {
		width: "8",
		height: "4",
		x: "8",
		y: "2",
		rx: "1",
		ry: "1",
		key: "tgr4d6"
	}], ["path", {
		d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
		key: "116196"
	}]]
};
Cd.node;
var wd = N(Cd), Td = {
	name: "copy",
	size: 24,
	node: [["rect", {
		width: "14",
		height: "14",
		x: "8",
		y: "8",
		rx: "2",
		ry: "2",
		key: "17jyea"
	}], ["path", {
		d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
		key: "zix9uf"
	}]]
};
Td.node;
var Ed = N(Td), Dd = {
	name: "graduation-cap",
	size: 24,
	node: [
		["path", {
			d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
			key: "j76jl0"
		}],
		["path", {
			d: "M22 10v6",
			key: "1lu8f3"
		}],
		["path", {
			d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5",
			key: "1r8lef"
		}]
	]
};
Dd.node;
var Od = N(Dd), kd = {
	name: "image",
	size: 24,
	node: [
		["rect", {
			width: "18",
			height: "18",
			x: "3",
			y: "3",
			rx: "2",
			ry: "2",
			key: "1m3agn"
		}],
		["circle", {
			cx: "9",
			cy: "9",
			r: "2",
			key: "af1f0g"
		}],
		["path", {
			d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",
			key: "1xmnt7"
		}]
	]
};
kd.node;
var Ad = N(kd), jd = {
	name: "list-checks",
	size: 24,
	node: [
		["path", {
			d: "M13 5h8",
			key: "a7qcls"
		}],
		["path", {
			d: "M13 12h8",
			key: "h98zly"
		}],
		["path", {
			d: "M13 19h8",
			key: "c3s6r1"
		}],
		["path", {
			d: "m3 17 2 2 4-4",
			key: "1jhpwq"
		}],
		["path", {
			d: "m3 7 2 2 4-4",
			key: "1obspn"
		}]
	]
};
jd.node;
var Md = N(jd), Nd = {
	name: "menu",
	size: 24,
	node: [
		["path", {
			d: "M4 5h16",
			key: "1tepv9"
		}],
		["path", {
			d: "M4 12h16",
			key: "1lakjw"
		}],
		["path", {
			d: "M4 19h16",
			key: "1djgab"
		}]
	]
};
Nd.node;
var Pd = N(Nd), Fd = {
	name: "message-square",
	size: 24,
	node: [["path", {
		d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
		key: "18887p"
	}]]
};
Fd.node;
var Id = N(Fd), Ld = {
	name: "moon",
	size: 24,
	node: [["path", {
		d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
		key: "kfwtm"
	}]]
};
Ld.node;
var Rd = N(Ld), zd = {
	name: "panel-left",
	size: 24,
	node: [["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}], ["path", {
		d: "M9 3v18",
		key: "fh3hqa"
	}]],
	aliases: ["sidebar"]
};
zd.node;
var Bd = N(zd), Vd = {
	name: "paperclip",
	size: 24,
	node: [["path", {
		d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",
		key: "1miecu"
	}]]
};
Vd.node;
var Hd = N(Vd), Ud = {
	name: "pen-line",
	size: 24,
	node: [["path", {
		d: "M13 21h8",
		key: "1jsn5i"
	}], ["path", {
		d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
		key: "1a8usu"
	}]],
	aliases: ["edit-3"]
};
Ud.node;
var Wd = N(Ud), Gd = {
	name: "plus",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "M12 5v14",
		key: "s699le"
	}]]
};
Gd.node;
var Kd = N(Gd), qd = {
	name: "refresh-cw",
	size: 24,
	node: [
		["path", {
			d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
			key: "v9h5vc"
		}],
		["path", {
			d: "M21 3v5h-5",
			key: "1q7to0"
		}],
		["path", {
			d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
			key: "3uifl3"
		}],
		["path", {
			d: "M8 16H3v5",
			key: "1cv678"
		}]
	]
};
qd.node;
var Jd = N(qd), Yd = {
	name: "search",
	size: 24,
	node: [["path", {
		d: "m21 21-4.34-4.34",
		key: "14j7rj"
	}], ["circle", {
		cx: "11",
		cy: "11",
		r: "8",
		key: "4ej97u"
	}]]
};
Yd.node;
var Xd = N(Yd), Zd = {
	name: "send",
	size: 24,
	node: [["path", {
		d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
		key: "1ffxy3"
	}], ["path", {
		d: "m21.854 2.147-10.94 10.939",
		key: "12cjpa"
	}]]
};
Zd.node;
var Qd = N(Zd), $d = {
	name: "settings-2",
	size: 24,
	node: [
		["path", {
			d: "M14 17H5",
			key: "gfn3mx"
		}],
		["path", {
			d: "M19 7h-9",
			key: "6i9tg"
		}],
		["circle", {
			cx: "17",
			cy: "17",
			r: "3",
			key: "18b49y"
		}],
		["circle", {
			cx: "7",
			cy: "7",
			r: "3",
			key: "dfmy0x"
		}]
	]
};
$d.node;
var ef = N($d), tf = {
	name: "sparkles",
	size: 24,
	node: [
		["path", {
			d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
			key: "1s2grr"
		}],
		["path", {
			d: "M20 2v4",
			key: "1rf3ol"
		}],
		["path", {
			d: "M22 4h-4",
			key: "gwowj6"
		}],
		["circle", {
			cx: "4",
			cy: "20",
			r: "2",
			key: "6kqj1y"
		}]
	],
	aliases: ["stars"]
};
tf.node;
var nf = N(tf), rf = {
	name: "sun",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "4",
			key: "4exip2"
		}],
		["path", {
			d: "M12 2v2",
			key: "tus03m"
		}],
		["path", {
			d: "M12 20v2",
			key: "1lh1kg"
		}],
		["path", {
			d: "m4.93 4.93 1.41 1.41",
			key: "149t6j"
		}],
		["path", {
			d: "m17.66 17.66 1.41 1.41",
			key: "ptbguv"
		}],
		["path", {
			d: "M2 12h2",
			key: "1t8f8n"
		}],
		["path", {
			d: "M20 12h2",
			key: "1q8mjw"
		}],
		["path", {
			d: "m6.34 17.66-1.41 1.41",
			key: "1m8zz5"
		}],
		["path", {
			d: "m19.07 4.93-1.41 1.41",
			key: "1shlcs"
		}]
	]
};
rf.node;
var af = N(rf), of = {
	name: "target",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["circle", {
			cx: "12",
			cy: "12",
			r: "6",
			key: "1vlfrh"
		}],
		["circle", {
			cx: "12",
			cy: "12",
			r: "2",
			key: "1c9p78"
		}]
	]
};
of.node;
var sf = N(of), cf = {
	name: "trash",
	size: 24,
	node: [
		["path", {
			d: "M10 11v6",
			key: "nco0om"
		}],
		["path", {
			d: "M14 11v6",
			key: "outv1u"
		}],
		["path", {
			d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
			key: "miytrc"
		}],
		["path", {
			d: "M3 6h18",
			key: "d0wm0j"
		}],
		["path", {
			d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
			key: "e791ji"
		}]
	],
	aliases: ["trash-2"]
};
cf.node;
var lf = N(cf), uf = {
	name: "triangle-alert",
	size: 24,
	node: [
		["path", {
			d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
			key: "wmoenq"
		}],
		["path", {
			d: "M12 9v4",
			key: "juzpu7"
		}],
		["path", {
			d: "M12 17h.01",
			key: "p32p05"
		}]
	],
	aliases: ["alert-triangle"]
};
uf.node;
var df = N(uf), ff = {
	name: "trophy",
	size: 24,
	node: [
		["path", {
			d: "M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2",
			key: "pwuv1l"
		}],
		["path", {
			d: "M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2",
			key: "1y54w1"
		}],
		["path", {
			d: "M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3",
			key: "e30mpu"
		}],
		["path", {
			d: "M4 22h16",
			key: "57wxv0"
		}],
		["path", {
			d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",
			key: "1mhfuq"
		}],
		["path", {
			d: "M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3",
			key: "i0yafy"
		}]
	]
};
ff.node;
var pf = N(ff), mf = {
	name: "x",
	size: 24,
	node: [["path", {
		d: "M18 6 6 18",
		key: "1bl5f8"
	}], ["path", {
		d: "m6 6 12 12",
		key: "d8bk6v"
	}]]
};
mf.node;
var hf = N(mf), gf = {
	name: "zap",
	size: 24,
	node: [["path", {
		d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",
		key: "1v7up4"
	}]]
};
gf.node;
var _f = N(gf);
//#endregion
//#region src/lib/utils.ts
function vf(...e) {
	return e.filter(Boolean).join(" ");
}
//#endregion
//#region node_modules/katex/dist/katex.mjs
var F = class e extends Error {
	constructor(t, n) {
		var r = "KaTeX parse error: " + t, i, a, o = n && n.loc;
		if (o && o.start <= o.end) {
			var s = o.lexer.input;
			i = o.start, a = o.end, i === s.length ? r += " at end of input: " : r += " at position " + (i + 1) + ": ";
			var c = s.slice(i, a).replace(/[^]/g, "$&̲"), l = i > 15 ? "…" + s.slice(i - 15, i) : s.slice(0, i), u = a + 15 < s.length ? s.slice(a, a + 15) + "…" : s.slice(a);
			r += l + c + u;
		}
		super(r), this.name = "ParseError", this.position = void 0, this.length = void 0, this.rawMessage = void 0, Object.setPrototypeOf(this, e.prototype), this.position = i, i != null && a != null && (this.length = a - i), this.rawMessage = t;
	}
}, yf = /([A-Z])/g, bf = (e) => e.replace(yf, "-$1").toLowerCase(), xf = {
	"&": "&amp;",
	">": "&gt;",
	"<": "&lt;",
	"\"": "&quot;",
	"'": "&#x27;"
}, Sf = /[&><"']/g, Cf = (e) => String(e).replace(Sf, (e) => xf[e]), wf = (e) => e.type === "ordgroup" || e.type === "color" ? e.body.length === 1 ? wf(e.body[0]) : e : e.type === "font" ? wf(e.body) : e, Tf = /* @__PURE__ */ new Set([
	"mathord",
	"textord",
	"atom"
]), Ef = (e) => Tf.has(wf(e).type), Df = (e) => {
	var t = /^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(e);
	return t ? t[2] !== ":" || !/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(t[1]) ? null : t[1].toLowerCase() : "_relative";
}, Of = {
	displayMode: {
		type: "boolean",
		description: "Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",
		cli: "-d, --display-mode"
	},
	output: {
		type: { enum: [
			"htmlAndMathml",
			"html",
			"mathml"
		] },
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
		cliProcessor: (e) => "#" + e
	},
	macros: {
		type: "object",
		cli: "-m, --macro <def>",
		cliDescription: "Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",
		cliDefault: [],
		cliProcessor: (e, t) => (t.push(e), t)
	},
	minRuleThickness: {
		type: "number",
		description: "Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",
		processor: (e) => Math.max(0, e),
		cli: "--min-rule-thickness <size>",
		cliProcessor: parseFloat
	},
	colorIsTextColor: {
		type: "boolean",
		description: "Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",
		cli: "-b, --color-is-text-color"
	},
	strict: {
		type: [
			{ enum: [
				"warn",
				"ignore",
				"error"
			] },
			"boolean",
			"function"
		],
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
		default: Infinity,
		description: "If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",
		processor: (e) => Math.max(0, e),
		cli: "-s, --max-size <n>",
		cliProcessor: parseInt
	},
	maxExpand: {
		type: "number",
		default: 1e3,
		description: "Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",
		processor: (e) => Math.max(0, e),
		cli: "-e, --max-expand <n>",
		cliProcessor: (e) => e === "Infinity" ? Infinity : parseInt(e)
	},
	globalGroup: {
		type: "boolean",
		cli: !1
	}
};
function kf(e) {
	if (typeof e != "string") return e.enum[0];
	switch (e) {
		case "boolean": return !1;
		case "string": return "";
		case "number": return 0;
		case "object": return {};
		default: throw Error("Unexpected schema type; settings must declare an explicit default.");
	}
}
function Af(e) {
	return Object.prototype.hasOwnProperty.call(e, "default") && e.default !== void 0 ? e.default : kf(Array.isArray(e.type) ? e.type[0] : e.type);
}
function jf(e, t, n, r) {
	var i = Object.prototype.hasOwnProperty.call(n, t) ? n[t] : void 0, a = Object.prototype.hasOwnProperty.call(r, "processor") ? r.processor : void 0;
	e[t] = i === void 0 ? Af(r) : a ? a(i) : i;
}
var Mf = class {
	constructor(e) {
		e === void 0 && (e = {}), this.displayMode = void 0, this.output = void 0, this.leqno = void 0, this.fleqn = void 0, this.throwOnError = void 0, this.errorColor = void 0, this.macros = void 0, this.minRuleThickness = void 0, this.colorIsTextColor = void 0, this.strict = void 0, this.trust = void 0, this.maxSize = void 0, this.maxExpand = void 0, this.globalGroup = void 0, e ||= {};
		for (var t of Object.keys(Of)) {
			var n = Of[t];
			n && jf(this, t, e, n);
		}
	}
	isTrusted(e) {
		if ("url" in e && e.url && !e.protocol) {
			var t = Df(e.url);
			if (t == null) return !1;
			e.protocol = t;
		}
		return !!(typeof this.trust == "function" ? this.trust(e) : this.trust);
	}
}, Nf = class {
	constructor(e, t, n) {
		this.id = void 0, this.size = void 0, this.cramped = void 0, this.id = e, this.size = t, this.cramped = n;
	}
	sup() {
		return Hf[Uf[this.id]];
	}
	sub() {
		return Hf[Wf[this.id]];
	}
	fracNum() {
		return Hf[Gf[this.id]];
	}
	fracDen() {
		return Hf[Kf[this.id]];
	}
	cramp() {
		return Hf[qf[this.id]];
	}
	text() {
		return Hf[Jf[this.id]];
	}
	isTight() {
		return this.size >= 2;
	}
}, Pf = 0, Ff = 1, If = 2, Lf = 3, Rf = 4, zf = 5, Bf = 6, Vf = 7, Hf = [
	new Nf(Pf, 0, !1),
	new Nf(Ff, 0, !0),
	new Nf(If, 1, !1),
	new Nf(Lf, 1, !0),
	new Nf(Rf, 2, !1),
	new Nf(zf, 2, !0),
	new Nf(Bf, 3, !1),
	new Nf(Vf, 3, !0)
], Uf = [
	Rf,
	zf,
	Rf,
	zf,
	Bf,
	Vf,
	Bf,
	Vf
], Wf = [
	zf,
	zf,
	zf,
	zf,
	Vf,
	Vf,
	Vf,
	Vf
], Gf = [
	If,
	Lf,
	Rf,
	zf,
	Bf,
	Vf,
	Bf,
	Vf
], Kf = [
	Lf,
	Lf,
	zf,
	zf,
	Vf,
	Vf,
	Vf,
	Vf
], qf = [
	Ff,
	Ff,
	Lf,
	Lf,
	zf,
	zf,
	Vf,
	Vf
], Jf = [
	Pf,
	Ff,
	If,
	Lf,
	If,
	Lf,
	If,
	Lf
], I = {
	DISPLAY: Hf[Pf],
	TEXT: Hf[If],
	SCRIPT: Hf[Rf],
	SCRIPTSCRIPT: Hf[Bf]
}, Yf = [
	{
		name: "latin",
		blocks: [[256, 591], [768, 879]]
	},
	{
		name: "cyrillic",
		blocks: [[1024, 1279]]
	},
	{
		name: "armenian",
		blocks: [[1328, 1423]]
	},
	{
		name: "brahmic",
		blocks: [[2304, 4255]]
	},
	{
		name: "georgian",
		blocks: [[4256, 4351]]
	},
	{
		name: "cjk",
		blocks: [
			[12288, 12543],
			[19968, 40879],
			[65280, 65376]
		]
	},
	{
		name: "hangul",
		blocks: [[44032, 55215]]
	}
];
function Xf(e) {
	for (var t = 0; t < Yf.length; t++) for (var n = Yf[t], r = 0; r < n.blocks.length; r++) {
		var i = n.blocks[r];
		if (e >= i[0] && e <= i[1]) return n.name;
	}
	return null;
}
var Zf = [];
Yf.forEach((e) => e.blocks.forEach((e) => Zf.push(...e)));
function Qf(e) {
	for (var t = 0; t < Zf.length; t += 2) if (e >= Zf[t] && e <= Zf[t + 1]) return !0;
	return !1;
}
var $f = (e) => e + " " + e, ep = 80, tp = function(e, t) {
	return "M95," + (622 + e + t) + "\nc-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14\nc0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54\nc44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10\ns173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429\nc69,-144,104.5,-217.7,106.5,-221\nl" + e / 2.075 + " -" + e + "\nc5.3,-9.3,12,-14,20,-14\nH400000v" + (40 + e) + "H845.2724\ns-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7\nc-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z\nM" + (834 + e) + " " + t + "h400000v" + (40 + e) + "h-400000z";
}, np = function(e, t) {
	return "M263," + (601 + e + t) + "c0.7,0,18,39.7,52,119\nc34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120\nc340,-704.7,510.7,-1060.3,512,-1067\nl" + e / 2.084 + " -" + e + "\nc4.7,-7.3,11,-11,19,-11\nH40000v" + (40 + e) + "H1012.3\ns-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232\nc-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1\ns-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26\nc-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z\nM" + (1001 + e) + " " + t + "h400000v" + (40 + e) + "h-400000z";
}, rp = function(e, t) {
	return "M983 " + (10 + e + t) + "\nl" + e / 3.13 + " -" + e + "\nc4,-6.7,10,-10,18,-10 H400000v" + (40 + e) + "\nH1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7\ns-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744\nc-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30\nc26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722\nc56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5\nc53.7,-170.3,84.5,-266.8,92.5,-289.5z\nM" + (1001 + e) + " " + t + "h400000v" + (40 + e) + "h-400000z";
}, ip = function(e, t) {
	return "M424," + (2398 + e + t) + "\nc-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514\nc0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20\ns-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121\ns209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081\nl" + e / 4.223 + " -" + e + "c4,-6.7,10,-10,18,-10 H400000\nv" + (40 + e) + "H1014.6\ns-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185\nc-2,6,-10,9,-24,9\nc-8,0,-12,-0.7,-12,-2z M" + (1001 + e) + " " + t + "\nh400000v" + (40 + e) + "h-400000z";
}, ap = function(e, t) {
	return "M473," + (2713 + e + t) + "\nc339.3,-1799.3,509.3,-2700,510,-2702 l" + e / 5.298 + " -" + e + "\nc3.3,-7.3,9.3,-11,18,-11 H400000v" + (40 + e) + "H1017.7\ns-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9\nc-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200\nc0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26\ns76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,\n606zM" + (1001 + e) + " " + t + "h400000v" + (40 + e) + "H1017.7z";
}, op = function(e) {
	var t = e / 2;
	return "M400000 " + e + " H0 L" + t + " 0 l65 45 L145 " + (e - 80) + " H400000z";
}, sp = function(e, t, n) {
	var r = n - 54 - t - e;
	return "M702 " + (e + t) + "H400000" + (40 + e) + "\nH742v" + r + "l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1\nh-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170\nc-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667\n219 661 l218 661zM702 " + t + "H400000v" + (40 + e) + "H742z";
}, cp = function(e, t, n) {
	t = 1e3 * t;
	var r = "";
	switch (e) {
		case "sqrtMain":
			r = tp(t, ep);
			break;
		case "sqrtSize1":
			r = np(t, ep);
			break;
		case "sqrtSize2":
			r = rp(t, ep);
			break;
		case "sqrtSize3":
			r = ip(t, ep);
			break;
		case "sqrtSize4":
			r = ap(t, ep);
			break;
		case "sqrtTall": r = sp(t, ep, n);
	}
	return r;
}, lp = function(e, t) {
	switch (e) {
		case "⎜": return $f("M291 0 H417 V" + t + " H291z");
		case "∣": return $f("M145 0 H188 V" + t + " H145z");
		case "∥": return $f("M145 0 H188 V" + t + " H145z") + $f("M367 0 H410 V" + t + " H367z");
		case "⎟": return $f("M457 0 H583 V" + t + " H457z");
		case "⎢": return $f("M319 0 H403 V" + t + " H319z");
		case "⎥": return $f("M263 0 H347 V" + t + " H263z");
		case "⎪": return $f("M384 0 H504 V" + t + " H384z");
		case "⏐": return $f("M312 0 H355 V" + t + " H312z");
		case "‖": return $f("M257 0 H300 V" + t + " H257z") + $f("M478 0 H521 V" + t + " H478z");
		default: return "";
	}
}, up = {
	doubleleftarrow: "M262 157\nl10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3\n 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28\n 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5\nc2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5\n 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87\n-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7\n-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z\nm8 0v40h399730v-40zm0 194v40h399730v-40z",
	doublerightarrow: "M399738 392l\n-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5\n 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88\n-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68\n-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18\n-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782\nc-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3\n-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z",
	leftarrow: "M400000 241H110l3-3c68.7-52.7 113.7-120\n 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8\n-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247\nc-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208\n 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3\n 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202\n l-3-3h399890zM100 241v40h399900v-40z",
	leftbrace: "M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117\n-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7\n 5-6 9-10 13-.7 1-7.3 1-20 1H6z",
	leftbraceunder: "M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13\n 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688\n 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7\n-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z",
	leftgroup: "M400000 80\nH435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0\n 435 0h399565z",
	leftgroupunder: "M400000 262\nH435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219\n 435 219h399565z",
	leftharpoon: "M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3\n-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5\n-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7\n-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z",
	leftharpoonplus: "M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5\n 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3\n-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7\n-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z\nm0 0v40h400000v-40z",
	leftharpoondown: "M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333\n 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5\n 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667\n-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z",
	leftharpoondownplus: "M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12\n 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7\n-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0\nv40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z",
	lefthook: "M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5\n-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3\n-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21\n 71.5 23h399859zM103 281v-40h399897v40z",
	leftlinesegment: $f("M40 281 V428 H0 V94 H40 V241 H400000 v40z"),
	leftbracketunder: $f("M0 0 h120 V290 H399995 v120 H0z"),
	leftbracketover: $f("M0 440 h120 V150 H399995 v-120 H0z"),
	leftmapsto: $f("M40 281 V448H0V74H40V241H400000v40z"),
	leftToFrom: "M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23\n-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8\nc28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3\n 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z",
	longequal: $f("M0 50 h400000 v40H0z m0 194h40000v40H0z"),
	midbrace: "M200428 334\nc-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14\n-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7\n 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11\n 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z",
	midbraceunder: "M199572 214\nc100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14\n 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3\n 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0\n-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z",
	oiintSize1: "M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6\n-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z\nm368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8\n60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z",
	oiintSize2: "M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8\n-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z\nm502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2\nc0 110 84 276 504 276s502.4-166 502.4-276z",
	oiiintSize1: "M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6\n-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z\nm525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0\n85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z",
	oiiintSize2: "M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8\n-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z\nm770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1\nc0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z",
	rightarrow: "M0 241v40h399891c-47.3 35.3-84 78-110 128\n-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20\n 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7\n 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85\n-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5\n-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67\n 151.7 139 205zm0 0v40h399900v-40z",
	rightbrace: "M400000 542l\n-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5\ns-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1\nc124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z",
	rightbraceunder: "M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3\n 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237\n-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z",
	rightgroup: "M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0\n 3-1 3-3v-38c-76-158-257-219-435-219H0z",
	rightgroupunder: "M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18\n 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z",
	rightharpoon: "M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3\n-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2\n-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58\n 69.2 92 94.5zm0 0v40h399900v-40z",
	rightharpoonplus: "M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11\n-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7\n 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z\nm0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z",
	rightharpoondown: "M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8\n 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5\n-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95\n-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z",
	rightharpoondownplus: "M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8\n 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3\n 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3\n-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z\nm0-194v40h400000v-40zm0 0v40h400000v-40z",
	righthook: "M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3\n 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0\n-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21\n 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z",
	rightlinesegment: $f("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"),
	rightbracketunder: $f("M399995 0 h-120 V290 H0 v120 H400000z"),
	rightbracketover: $f("M399995 440 h-120 V150 H0 v-120 H399995z"),
	rightToFrom: "M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23\n 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32\n-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142\n-167z M100 147v40h399900v-40zM0 341v40h399900v-40z",
	twoheadleftarrow: "M0 167c68 40\n 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69\n-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3\n-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19\n-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101\n 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z",
	twoheadrightarrow: "M400000 167\nc-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3\n 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42\n 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333\n-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70\n 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z",
	tilde1: "M200 55.538c-77 0-168 73.953-177 73.953-3 0-7\n-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0\n 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0\n 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128\n-68.267.847-113-73.952-191-73.952z",
	tilde2: "M344 55.266c-142 0-300.638 81.316-311.5 86.418\n-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9\n 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114\nc1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751\n 181.476 676 181.476c-149 0-189-126.21-332-126.21z",
	tilde3: "M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457\n-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0\n 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697\n 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696\n -338 0-409-156.573-744-156.573z",
	tilde4: "M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345\n-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409\n 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9\n 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409\n -175.236-744-175.236z",
	vec: "M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5\n3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11\n10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63\n-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1\n-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59\nH213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359\nc-16-25.333-24-45-24-59z",
	widehat1: "M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22\nc-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z",
	widehat2: "M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z",
	widehat3: "M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z",
	widehat4: "M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10\n-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z",
	widecheck1: "M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,\n-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z",
	widecheck2: "M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z",
	widecheck3: "M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z",
	widecheck4: "M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,\n-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z",
	baraboveleftarrow: "M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202\nc4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5\nc-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130\ns-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47\n121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6\ns2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11\nc0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z\nM100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z",
	rightarrowabovebar: "M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32\n-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0\n13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39\n-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5\n-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5\n-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67\n151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z",
	baraboveshortleftharpoon: "M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11\nc1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17\nc2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21\nc-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40\nc-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z\nM0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z",
	rightharpoonaboveshortbar: "M0,241 l0,40c399126,0,399993,0,399993,0\nc4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,\n-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6\nc-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z\nM0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z",
	shortbaraboveleftharpoon: "M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11\nc1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,\n1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,\n-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z\nM93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z",
	shortrightharpoonabovebar: "M53,241l0,40c398570,0,399437,0,399437,0\nc4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,\n-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6\nc-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z\nM500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z"
}, dp = function(e, t) {
	switch (e) {
		case "lbrack": return "M403 1759 V84 H666 V0 H319 V1759 v" + t + " v1759 v84 h347 v-84\nH403z M403 1759 V0 H319 V1759 v" + t + " v1759 v84 h84z";
		case "rbrack": return "M347 1759 V0 H0 V84 H263 V1759 v" + t + " v1759 H0 v84 H347z\nM347 1759 V0 H263 V1759 v" + t + " v1759 h84z";
		case "vert": return "M145 15 v585 v" + t + " v585 c2.667,10,9.667,15,21,15\nc10,0,16.667,-5,20,-15 v-585 v" + -t + " v-585 c-2.667,-10,-9.667,-15,-21,-15\nc-10,0,-16.667,5,-20,15z M188 15 H145 v585 v" + t + " v585 h43z";
		case "doublevert": return "M145 15 v585 v" + t + " v585 c2.667,10,9.667,15,21,15\nc10,0,16.667,-5,20,-15 v-585 v" + -t + " v-585 c-2.667,-10,-9.667,-15,-21,-15\nc-10,0,-16.667,5,-20,15z M188 15 H145 v585 v" + t + " v585 h43z\nM367 15 v585 v" + t + " v585 c2.667,10,9.667,15,21,15\nc10,0,16.667,-5,20,-15 v-585 v" + -t + " v-585 c-2.667,-10,-9.667,-15,-21,-15\nc-10,0,-16.667,5,-20,15z M410 15 H367 v585 v" + t + " v585 h43z";
		case "lfloor": return "M319 602 V0 H403 V602 v" + t + " v1715 h263 v84 H319z\nMM319 602 V0 H403 V602 v" + t + " v1715 H319z";
		case "rfloor": return "M319 602 V0 H403 V602 v" + t + " v1799 H0 v-84 H319z\nMM319 602 V0 H403 V602 v" + t + " v1715 H319z";
		case "lceil": return "M403 1759 V84 H666 V0 H319 V1759 v" + t + " v602 h84z\nM403 1759 V0 H319 V1759 v" + t + " v602 h84z";
		case "rceil": return "M347 1759 V0 H0 V84 H263 V1759 v" + t + " v602 h84z\nM347 1759 V0 h-84 V1759 v" + t + " v602 h84z";
		case "lparen": return "M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1\nc-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,\n-36,557 l0," + (t + 84) + "c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,\n949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9\nc0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,\n-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189\nl0,-" + (t + 92) + "c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,\n-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z";
		case "rparen": return "M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,\n63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5\nc11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0," + (t + 9) + "\nc-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664\nc-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11\nc0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17\nc242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558\nl0,-" + (t + 144) + "c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,\n-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z";
		default: throw Error("Unknown stretchy delimiter.");
	}
};
function fp(e) {
	return "toText" in e;
}
var pp = class {
	constructor(e) {
		this.children = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.children = e, this.classes = [], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = {};
	}
	hasClass(e) {
		return this.classes.includes(e);
	}
	toNode() {
		for (var e = document.createDocumentFragment(), t = 0; t < this.children.length; t++) e.appendChild(this.children[t].toNode());
		return e;
	}
	toMarkup() {
		for (var e = "", t = 0; t < this.children.length; t++) e += this.children[t].toMarkup();
		return e;
	}
	toText() {
		return this.children.map((e) => {
			if (fp(e)) return e.toText();
			throw Error("Expected MathDomNode with toText, got " + e.constructor.name);
		}).join("");
	}
}, mp = {
	pt: 1,
	mm: 7227 / 2540,
	cm: 7227 / 254,
	in: 72.27,
	bp: 803 / 800,
	pc: 12,
	dd: 1238 / 1157,
	cc: 14856 / 1157,
	nd: 685 / 642,
	nc: 1370 / 107,
	sp: 1 / 65536,
	px: 803 / 800
}, hp = {
	ex: !0,
	em: !0,
	mu: !0
}, gp = function(e) {
	return typeof e != "string" && (e = e.unit), e in mp || e in hp || e === "ex";
}, L = function(e, t) {
	var n;
	if (e.unit in mp) n = mp[e.unit] / t.fontMetrics().ptPerEm / t.sizeMultiplier;
	else if (e.unit === "mu") n = t.fontMetrics().cssEmPerMu;
	else {
		var r = t.style.isTight() ? t.havingStyle(t.style.text()) : t;
		if (e.unit === "ex") n = r.fontMetrics().xHeight;
		else if (e.unit === "em") n = r.fontMetrics().quad;
		else throw new F("Invalid unit: '" + e.unit + "'");
		r !== t && (n *= r.sizeMultiplier / t.sizeMultiplier);
	}
	return Math.min(e.number * n, t.maxSize);
}, R = function(e) {
	return +e.toFixed(4) + "em";
}, _p = function(e) {
	return e.filter((e) => e).join(" ");
}, vp = function(e) {
	var t = "";
	for (var n of Object.keys(e)) {
		var r = e[n];
		r !== void 0 && (t += bf(n) + ":" + r + ";");
	}
	return t;
}, yp = function(e, t, n) {
	if (this.classes = e || [], this.attributes = {}, this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = n || {}, t) {
		t.style.isTight() && this.classes.push("mtight");
		var r = t.getColor();
		r && (this.style.color = r);
	}
}, bp = function(e) {
	var t = document.createElement(e);
	t.className = _p(this.classes), Object.assign(t.style, this.style);
	for (var n of Object.keys(this.attributes)) t.setAttribute(n, this.attributes[n]);
	for (var r = 0; r < this.children.length; r++) t.appendChild(this.children[r].toNode());
	return t;
}, xp = /[\s"'>/=\x00-\x1f]/, Sp = function(e) {
	var t = "<" + e;
	this.classes.length && (t += " class=\"" + Cf(_p(this.classes)) + "\"");
	var n = vp(this.style);
	n && (t += " style=\"" + Cf(n) + "\"");
	for (var r of Object.keys(this.attributes)) {
		if (xp.test(r)) throw new F("Invalid attribute name '" + r + "'");
		t += " " + r + "=\"" + Cf(this.attributes[r]) + "\"";
	}
	t += ">";
	for (var i = 0; i < this.children.length; i++) t += this.children[i].toMarkup();
	return t += "</" + e + ">", t;
}, Cp = class {
	constructor(e, t, n, r) {
		this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.width = void 0, this.maxFontSize = void 0, this.style = void 0, this.italic = void 0, yp.call(this, e, n, r), this.children = t || [];
	}
	setAttribute(e, t) {
		this.attributes[e] = t;
	}
	hasClass(e) {
		return this.classes.includes(e);
	}
	toNode() {
		return bp.call(this, "span");
	}
	toMarkup() {
		return Sp.call(this, "span");
	}
}, wp = class {
	constructor(e, t, n, r) {
		this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, yp.call(this, t, r), this.children = n || [], this.setAttribute("href", e);
	}
	setAttribute(e, t) {
		this.attributes[e] = t;
	}
	hasClass(e) {
		return this.classes.includes(e);
	}
	toNode() {
		return bp.call(this, "a");
	}
	toMarkup() {
		return Sp.call(this, "a");
	}
}, Tp = class {
	constructor(e, t, n) {
		this.src = void 0, this.alt = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.alt = t, this.src = e, this.classes = ["mord"], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = n;
	}
	hasClass(e) {
		return this.classes.includes(e);
	}
	toNode() {
		var e = document.createElement("img");
		return e.src = this.src, e.alt = this.alt, e.className = "mord", Object.assign(e.style, this.style), e;
	}
	toMarkup() {
		var e = "<img src=\"" + Cf(this.src) + "\"" + (" alt=\"" + Cf(this.alt) + "\""), t = vp(this.style);
		return t && (e += " style=\"" + Cf(t) + "\""), e += "'/>", e;
	}
}, Ep = {
	î: "ı̂",
	ï: "ı̈",
	í: "ı́",
	ì: "ı̀"
}, Dp = class {
	constructor(e, t, n, r, i, a, o, s) {
		this.text = void 0, this.height = void 0, this.depth = void 0, this.italic = void 0, this.skew = void 0, this.width = void 0, this.maxFontSize = void 0, this.classes = void 0, this.style = void 0, this.text = e, this.height = t || 0, this.depth = n || 0, this.italic = r || 0, this.skew = i || 0, this.width = a || 0, this.classes = o || [], this.style = s || {}, this.maxFontSize = 0;
		var c = Xf(this.text.charCodeAt(0));
		c && this.classes.push(c + "_fallback"), /[îïíì]/.test(this.text) && (this.text = Ep[this.text]);
	}
	hasClass(e) {
		return this.classes.includes(e);
	}
	toNode() {
		var e = document.createTextNode(this.text), t = null;
		return this.italic > 0 && (t = document.createElement("span"), t.style.marginRight = R(this.italic)), this.classes.length > 0 && (t ||= document.createElement("span"), t.className = _p(this.classes)), Object.keys(this.style).length > 0 && (t ||= document.createElement("span"), Object.assign(t.style, this.style)), t ? (t.appendChild(e), t) : e;
	}
	toMarkup() {
		var e = !1, t = "<span";
		this.classes.length && (e = !0, t += " class=\"", t += Cf(_p(this.classes)), t += "\"");
		var n = "";
		this.italic > 0 && (n += "margin-right:" + R(this.italic) + ";"), n += vp(this.style), n && (e = !0, t += " style=\"" + Cf(n) + "\"");
		var r = Cf(this.text);
		return e ? (t += ">", t += r, t += "</span>", t) : r;
	}
}, Op = class {
	constructor(e, t) {
		this.children = void 0, this.attributes = void 0, this.children = e || [], this.attributes = t || {};
	}
	toNode() {
		var e = document.createElementNS("http://www.w3.org/2000/svg", "svg");
		for (var t of Object.keys(this.attributes)) e.setAttribute(t, this.attributes[t]);
		for (var n = 0; n < this.children.length; n++) e.appendChild(this.children[n].toNode());
		return e;
	}
	toMarkup() {
		var e = "<svg xmlns=\"http://www.w3.org/2000/svg\"";
		for (var t of Object.keys(this.attributes)) e += " " + t + "=\"" + Cf(this.attributes[t]) + "\"";
		e += ">";
		for (var n = 0; n < this.children.length; n++) e += this.children[n].toMarkup();
		return e += "</svg>", e;
	}
}, kp = class {
	constructor(e, t) {
		this.pathName = void 0, this.alternate = void 0, this.pathName = e, this.alternate = t;
	}
	toNode() {
		var e = document.createElementNS("http://www.w3.org/2000/svg", "path");
		return this.alternate ? e.setAttribute("d", this.alternate) : e.setAttribute("d", up[this.pathName]), e;
	}
	toMarkup() {
		return this.alternate ? "<path d=\"" + Cf(this.alternate) + "\"/>" : "<path d=\"" + Cf(up[this.pathName]) + "\"/>";
	}
}, Ap = class {
	constructor(e) {
		this.attributes = void 0, this.attributes = e || {};
	}
	toNode() {
		var e = document.createElementNS("http://www.w3.org/2000/svg", "line");
		for (var t of Object.keys(this.attributes)) e.setAttribute(t, this.attributes[t]);
		return e;
	}
	toMarkup() {
		var e = "<line";
		for (var t of Object.keys(this.attributes)) e += " " + t + "=\"" + Cf(this.attributes[t]) + "\"";
		return e += "/>", e;
	}
};
function jp(e) {
	if (e instanceof Dp) return e;
	throw Error("Expected symbolNode but got " + String(e) + ".");
}
function Mp(e) {
	if (e instanceof Cp) return e;
	throw Error("Expected span<HtmlDomNode> but got " + String(e) + ".");
}
var Np = (e) => e instanceof Cp || e instanceof wp || e instanceof pp, Pp = {
	"AMS-Regular": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		65: [
			0,
			.68889,
			0,
			0,
			.72222
		],
		66: [
			0,
			.68889,
			0,
			0,
			.66667
		],
		67: [
			0,
			.68889,
			0,
			0,
			.72222
		],
		68: [
			0,
			.68889,
			0,
			0,
			.72222
		],
		69: [
			0,
			.68889,
			0,
			0,
			.66667
		],
		70: [
			0,
			.68889,
			0,
			0,
			.61111
		],
		71: [
			0,
			.68889,
			0,
			0,
			.77778
		],
		72: [
			0,
			.68889,
			0,
			0,
			.77778
		],
		73: [
			0,
			.68889,
			0,
			0,
			.38889
		],
		74: [
			.16667,
			.68889,
			0,
			0,
			.5
		],
		75: [
			0,
			.68889,
			0,
			0,
			.77778
		],
		76: [
			0,
			.68889,
			0,
			0,
			.66667
		],
		77: [
			0,
			.68889,
			0,
			0,
			.94445
		],
		78: [
			0,
			.68889,
			0,
			0,
			.72222
		],
		79: [
			.16667,
			.68889,
			0,
			0,
			.77778
		],
		80: [
			0,
			.68889,
			0,
			0,
			.61111
		],
		81: [
			.16667,
			.68889,
			0,
			0,
			.77778
		],
		82: [
			0,
			.68889,
			0,
			0,
			.72222
		],
		83: [
			0,
			.68889,
			0,
			0,
			.55556
		],
		84: [
			0,
			.68889,
			0,
			0,
			.66667
		],
		85: [
			0,
			.68889,
			0,
			0,
			.72222
		],
		86: [
			0,
			.68889,
			0,
			0,
			.72222
		],
		87: [
			0,
			.68889,
			0,
			0,
			1
		],
		88: [
			0,
			.68889,
			0,
			0,
			.72222
		],
		89: [
			0,
			.68889,
			0,
			0,
			.72222
		],
		90: [
			0,
			.68889,
			0,
			0,
			.66667
		],
		107: [
			0,
			.68889,
			0,
			0,
			.55556
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		165: [
			0,
			.675,
			.025,
			0,
			.75
		],
		174: [
			.15559,
			.69224,
			0,
			0,
			.94666
		],
		240: [
			0,
			.68889,
			0,
			0,
			.55556
		],
		295: [
			0,
			.68889,
			0,
			0,
			.54028
		],
		710: [
			0,
			.825,
			0,
			0,
			2.33334
		],
		732: [
			0,
			.9,
			0,
			0,
			2.33334
		],
		770: [
			0,
			.825,
			0,
			0,
			2.33334
		],
		771: [
			0,
			.9,
			0,
			0,
			2.33334
		],
		989: [
			.08167,
			.58167,
			0,
			0,
			.77778
		],
		1008: [
			0,
			.43056,
			.04028,
			0,
			.66667
		],
		8245: [
			0,
			.54986,
			0,
			0,
			.275
		],
		8463: [
			0,
			.68889,
			0,
			0,
			.54028
		],
		8487: [
			0,
			.68889,
			0,
			0,
			.72222
		],
		8498: [
			0,
			.68889,
			0,
			0,
			.55556
		],
		8502: [
			0,
			.68889,
			0,
			0,
			.66667
		],
		8503: [
			0,
			.68889,
			0,
			0,
			.44445
		],
		8504: [
			0,
			.68889,
			0,
			0,
			.66667
		],
		8513: [
			0,
			.68889,
			0,
			0,
			.63889
		],
		8592: [
			-.03598,
			.46402,
			0,
			0,
			.5
		],
		8594: [
			-.03598,
			.46402,
			0,
			0,
			.5
		],
		8602: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8603: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8606: [
			.01354,
			.52239,
			0,
			0,
			1
		],
		8608: [
			.01354,
			.52239,
			0,
			0,
			1
		],
		8610: [
			.01354,
			.52239,
			0,
			0,
			1.11111
		],
		8611: [
			.01354,
			.52239,
			0,
			0,
			1.11111
		],
		8619: [
			0,
			.54986,
			0,
			0,
			1
		],
		8620: [
			0,
			.54986,
			0,
			0,
			1
		],
		8621: [
			-.13313,
			.37788,
			0,
			0,
			1.38889
		],
		8622: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8624: [
			0,
			.69224,
			0,
			0,
			.5
		],
		8625: [
			0,
			.69224,
			0,
			0,
			.5
		],
		8630: [
			0,
			.43056,
			0,
			0,
			1
		],
		8631: [
			0,
			.43056,
			0,
			0,
			1
		],
		8634: [
			.08198,
			.58198,
			0,
			0,
			.77778
		],
		8635: [
			.08198,
			.58198,
			0,
			0,
			.77778
		],
		8638: [
			.19444,
			.69224,
			0,
			0,
			.41667
		],
		8639: [
			.19444,
			.69224,
			0,
			0,
			.41667
		],
		8642: [
			.19444,
			.69224,
			0,
			0,
			.41667
		],
		8643: [
			.19444,
			.69224,
			0,
			0,
			.41667
		],
		8644: [
			.1808,
			.675,
			0,
			0,
			1
		],
		8646: [
			.1808,
			.675,
			0,
			0,
			1
		],
		8647: [
			.1808,
			.675,
			0,
			0,
			1
		],
		8648: [
			.19444,
			.69224,
			0,
			0,
			.83334
		],
		8649: [
			.1808,
			.675,
			0,
			0,
			1
		],
		8650: [
			.19444,
			.69224,
			0,
			0,
			.83334
		],
		8651: [
			.01354,
			.52239,
			0,
			0,
			1
		],
		8652: [
			.01354,
			.52239,
			0,
			0,
			1
		],
		8653: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8654: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8655: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8666: [
			.13667,
			.63667,
			0,
			0,
			1
		],
		8667: [
			.13667,
			.63667,
			0,
			0,
			1
		],
		8669: [
			-.13313,
			.37788,
			0,
			0,
			1
		],
		8672: [
			-.064,
			.437,
			0,
			0,
			1.334
		],
		8674: [
			-.064,
			.437,
			0,
			0,
			1.334
		],
		8705: [
			0,
			.825,
			0,
			0,
			.5
		],
		8708: [
			0,
			.68889,
			0,
			0,
			.55556
		],
		8709: [
			.08167,
			.58167,
			0,
			0,
			.77778
		],
		8717: [
			0,
			.43056,
			0,
			0,
			.42917
		],
		8722: [
			-.03598,
			.46402,
			0,
			0,
			.5
		],
		8724: [
			.08198,
			.69224,
			0,
			0,
			.77778
		],
		8726: [
			.08167,
			.58167,
			0,
			0,
			.77778
		],
		8733: [
			0,
			.69224,
			0,
			0,
			.77778
		],
		8736: [
			0,
			.69224,
			0,
			0,
			.72222
		],
		8737: [
			0,
			.69224,
			0,
			0,
			.72222
		],
		8738: [
			.03517,
			.52239,
			0,
			0,
			.72222
		],
		8739: [
			.08167,
			.58167,
			0,
			0,
			.22222
		],
		8740: [
			.25142,
			.74111,
			0,
			0,
			.27778
		],
		8741: [
			.08167,
			.58167,
			0,
			0,
			.38889
		],
		8742: [
			.25142,
			.74111,
			0,
			0,
			.5
		],
		8756: [
			0,
			.69224,
			0,
			0,
			.66667
		],
		8757: [
			0,
			.69224,
			0,
			0,
			.66667
		],
		8764: [
			-.13313,
			.36687,
			0,
			0,
			.77778
		],
		8765: [
			-.13313,
			.37788,
			0,
			0,
			.77778
		],
		8769: [
			-.13313,
			.36687,
			0,
			0,
			.77778
		],
		8770: [
			-.03625,
			.46375,
			0,
			0,
			.77778
		],
		8774: [
			.30274,
			.79383,
			0,
			0,
			.77778
		],
		8776: [
			-.01688,
			.48312,
			0,
			0,
			.77778
		],
		8778: [
			.08167,
			.58167,
			0,
			0,
			.77778
		],
		8782: [
			.06062,
			.54986,
			0,
			0,
			.77778
		],
		8783: [
			.06062,
			.54986,
			0,
			0,
			.77778
		],
		8785: [
			.08198,
			.58198,
			0,
			0,
			.77778
		],
		8786: [
			.08198,
			.58198,
			0,
			0,
			.77778
		],
		8787: [
			.08198,
			.58198,
			0,
			0,
			.77778
		],
		8790: [
			0,
			.69224,
			0,
			0,
			.77778
		],
		8791: [
			.22958,
			.72958,
			0,
			0,
			.77778
		],
		8796: [
			.08198,
			.91667,
			0,
			0,
			.77778
		],
		8806: [
			.25583,
			.75583,
			0,
			0,
			.77778
		],
		8807: [
			.25583,
			.75583,
			0,
			0,
			.77778
		],
		8808: [
			.25142,
			.75726,
			0,
			0,
			.77778
		],
		8809: [
			.25142,
			.75726,
			0,
			0,
			.77778
		],
		8812: [
			.25583,
			.75583,
			0,
			0,
			.5
		],
		8814: [
			.20576,
			.70576,
			0,
			0,
			.77778
		],
		8815: [
			.20576,
			.70576,
			0,
			0,
			.77778
		],
		8816: [
			.30274,
			.79383,
			0,
			0,
			.77778
		],
		8817: [
			.30274,
			.79383,
			0,
			0,
			.77778
		],
		8818: [
			.22958,
			.72958,
			0,
			0,
			.77778
		],
		8819: [
			.22958,
			.72958,
			0,
			0,
			.77778
		],
		8822: [
			.1808,
			.675,
			0,
			0,
			.77778
		],
		8823: [
			.1808,
			.675,
			0,
			0,
			.77778
		],
		8828: [
			.13667,
			.63667,
			0,
			0,
			.77778
		],
		8829: [
			.13667,
			.63667,
			0,
			0,
			.77778
		],
		8830: [
			.22958,
			.72958,
			0,
			0,
			.77778
		],
		8831: [
			.22958,
			.72958,
			0,
			0,
			.77778
		],
		8832: [
			.20576,
			.70576,
			0,
			0,
			.77778
		],
		8833: [
			.20576,
			.70576,
			0,
			0,
			.77778
		],
		8840: [
			.30274,
			.79383,
			0,
			0,
			.77778
		],
		8841: [
			.30274,
			.79383,
			0,
			0,
			.77778
		],
		8842: [
			.13597,
			.63597,
			0,
			0,
			.77778
		],
		8843: [
			.13597,
			.63597,
			0,
			0,
			.77778
		],
		8847: [
			.03517,
			.54986,
			0,
			0,
			.77778
		],
		8848: [
			.03517,
			.54986,
			0,
			0,
			.77778
		],
		8858: [
			.08198,
			.58198,
			0,
			0,
			.77778
		],
		8859: [
			.08198,
			.58198,
			0,
			0,
			.77778
		],
		8861: [
			.08198,
			.58198,
			0,
			0,
			.77778
		],
		8862: [
			0,
			.675,
			0,
			0,
			.77778
		],
		8863: [
			0,
			.675,
			0,
			0,
			.77778
		],
		8864: [
			0,
			.675,
			0,
			0,
			.77778
		],
		8865: [
			0,
			.675,
			0,
			0,
			.77778
		],
		8872: [
			0,
			.69224,
			0,
			0,
			.61111
		],
		8873: [
			0,
			.69224,
			0,
			0,
			.72222
		],
		8874: [
			0,
			.69224,
			0,
			0,
			.88889
		],
		8876: [
			0,
			.68889,
			0,
			0,
			.61111
		],
		8877: [
			0,
			.68889,
			0,
			0,
			.61111
		],
		8878: [
			0,
			.68889,
			0,
			0,
			.72222
		],
		8879: [
			0,
			.68889,
			0,
			0,
			.72222
		],
		8882: [
			.03517,
			.54986,
			0,
			0,
			.77778
		],
		8883: [
			.03517,
			.54986,
			0,
			0,
			.77778
		],
		8884: [
			.13667,
			.63667,
			0,
			0,
			.77778
		],
		8885: [
			.13667,
			.63667,
			0,
			0,
			.77778
		],
		8888: [
			0,
			.54986,
			0,
			0,
			1.11111
		],
		8890: [
			.19444,
			.43056,
			0,
			0,
			.55556
		],
		8891: [
			.19444,
			.69224,
			0,
			0,
			.61111
		],
		8892: [
			.19444,
			.69224,
			0,
			0,
			.61111
		],
		8901: [
			0,
			.54986,
			0,
			0,
			.27778
		],
		8903: [
			.08167,
			.58167,
			0,
			0,
			.77778
		],
		8905: [
			.08167,
			.58167,
			0,
			0,
			.77778
		],
		8906: [
			.08167,
			.58167,
			0,
			0,
			.77778
		],
		8907: [
			0,
			.69224,
			0,
			0,
			.77778
		],
		8908: [
			0,
			.69224,
			0,
			0,
			.77778
		],
		8909: [
			-.03598,
			.46402,
			0,
			0,
			.77778
		],
		8910: [
			0,
			.54986,
			0,
			0,
			.76042
		],
		8911: [
			0,
			.54986,
			0,
			0,
			.76042
		],
		8912: [
			.03517,
			.54986,
			0,
			0,
			.77778
		],
		8913: [
			.03517,
			.54986,
			0,
			0,
			.77778
		],
		8914: [
			0,
			.54986,
			0,
			0,
			.66667
		],
		8915: [
			0,
			.54986,
			0,
			0,
			.66667
		],
		8916: [
			0,
			.69224,
			0,
			0,
			.66667
		],
		8918: [
			.0391,
			.5391,
			0,
			0,
			.77778
		],
		8919: [
			.0391,
			.5391,
			0,
			0,
			.77778
		],
		8920: [
			.03517,
			.54986,
			0,
			0,
			1.33334
		],
		8921: [
			.03517,
			.54986,
			0,
			0,
			1.33334
		],
		8922: [
			.38569,
			.88569,
			0,
			0,
			.77778
		],
		8923: [
			.38569,
			.88569,
			0,
			0,
			.77778
		],
		8926: [
			.13667,
			.63667,
			0,
			0,
			.77778
		],
		8927: [
			.13667,
			.63667,
			0,
			0,
			.77778
		],
		8928: [
			.30274,
			.79383,
			0,
			0,
			.77778
		],
		8929: [
			.30274,
			.79383,
			0,
			0,
			.77778
		],
		8934: [
			.23222,
			.74111,
			0,
			0,
			.77778
		],
		8935: [
			.23222,
			.74111,
			0,
			0,
			.77778
		],
		8936: [
			.23222,
			.74111,
			0,
			0,
			.77778
		],
		8937: [
			.23222,
			.74111,
			0,
			0,
			.77778
		],
		8938: [
			.20576,
			.70576,
			0,
			0,
			.77778
		],
		8939: [
			.20576,
			.70576,
			0,
			0,
			.77778
		],
		8940: [
			.30274,
			.79383,
			0,
			0,
			.77778
		],
		8941: [
			.30274,
			.79383,
			0,
			0,
			.77778
		],
		8994: [
			.19444,
			.69224,
			0,
			0,
			.77778
		],
		8995: [
			.19444,
			.69224,
			0,
			0,
			.77778
		],
		9416: [
			.15559,
			.69224,
			0,
			0,
			.90222
		],
		9484: [
			0,
			.69224,
			0,
			0,
			.5
		],
		9488: [
			0,
			.69224,
			0,
			0,
			.5
		],
		9492: [
			0,
			.37788,
			0,
			0,
			.5
		],
		9496: [
			0,
			.37788,
			0,
			0,
			.5
		],
		9585: [
			.19444,
			.68889,
			0,
			0,
			.88889
		],
		9586: [
			.19444,
			.74111,
			0,
			0,
			.88889
		],
		9632: [
			0,
			.675,
			0,
			0,
			.77778
		],
		9633: [
			0,
			.675,
			0,
			0,
			.77778
		],
		9650: [
			0,
			.54986,
			0,
			0,
			.72222
		],
		9651: [
			0,
			.54986,
			0,
			0,
			.72222
		],
		9654: [
			.03517,
			.54986,
			0,
			0,
			.77778
		],
		9660: [
			0,
			.54986,
			0,
			0,
			.72222
		],
		9661: [
			0,
			.54986,
			0,
			0,
			.72222
		],
		9664: [
			.03517,
			.54986,
			0,
			0,
			.77778
		],
		9674: [
			.11111,
			.69224,
			0,
			0,
			.66667
		],
		9733: [
			.19444,
			.69224,
			0,
			0,
			.94445
		],
		10003: [
			0,
			.69224,
			0,
			0,
			.83334
		],
		10016: [
			0,
			.69224,
			0,
			0,
			.83334
		],
		10731: [
			.11111,
			.69224,
			0,
			0,
			.66667
		],
		10846: [
			.19444,
			.75583,
			0,
			0,
			.61111
		],
		10877: [
			.13667,
			.63667,
			0,
			0,
			.77778
		],
		10878: [
			.13667,
			.63667,
			0,
			0,
			.77778
		],
		10885: [
			.25583,
			.75583,
			0,
			0,
			.77778
		],
		10886: [
			.25583,
			.75583,
			0,
			0,
			.77778
		],
		10887: [
			.13597,
			.63597,
			0,
			0,
			.77778
		],
		10888: [
			.13597,
			.63597,
			0,
			0,
			.77778
		],
		10889: [
			.26167,
			.75726,
			0,
			0,
			.77778
		],
		10890: [
			.26167,
			.75726,
			0,
			0,
			.77778
		],
		10891: [
			.48256,
			.98256,
			0,
			0,
			.77778
		],
		10892: [
			.48256,
			.98256,
			0,
			0,
			.77778
		],
		10901: [
			.13667,
			.63667,
			0,
			0,
			.77778
		],
		10902: [
			.13667,
			.63667,
			0,
			0,
			.77778
		],
		10933: [
			.25142,
			.75726,
			0,
			0,
			.77778
		],
		10934: [
			.25142,
			.75726,
			0,
			0,
			.77778
		],
		10935: [
			.26167,
			.75726,
			0,
			0,
			.77778
		],
		10936: [
			.26167,
			.75726,
			0,
			0,
			.77778
		],
		10937: [
			.26167,
			.75726,
			0,
			0,
			.77778
		],
		10938: [
			.26167,
			.75726,
			0,
			0,
			.77778
		],
		10949: [
			.25583,
			.75583,
			0,
			0,
			.77778
		],
		10950: [
			.25583,
			.75583,
			0,
			0,
			.77778
		],
		10955: [
			.28481,
			.79383,
			0,
			0,
			.77778
		],
		10956: [
			.28481,
			.79383,
			0,
			0,
			.77778
		],
		57350: [
			.08167,
			.58167,
			0,
			0,
			.22222
		],
		57351: [
			.08167,
			.58167,
			0,
			0,
			.38889
		],
		57352: [
			.08167,
			.58167,
			0,
			0,
			.77778
		],
		57353: [
			0,
			.43056,
			.04028,
			0,
			.66667
		],
		57356: [
			.25142,
			.75726,
			0,
			0,
			.77778
		],
		57357: [
			.25142,
			.75726,
			0,
			0,
			.77778
		],
		57358: [
			.41951,
			.91951,
			0,
			0,
			.77778
		],
		57359: [
			.30274,
			.79383,
			0,
			0,
			.77778
		],
		57360: [
			.30274,
			.79383,
			0,
			0,
			.77778
		],
		57361: [
			.41951,
			.91951,
			0,
			0,
			.77778
		],
		57366: [
			.25142,
			.75726,
			0,
			0,
			.77778
		],
		57367: [
			.25142,
			.75726,
			0,
			0,
			.77778
		],
		57368: [
			.25142,
			.75726,
			0,
			0,
			.77778
		],
		57369: [
			.25142,
			.75726,
			0,
			0,
			.77778
		],
		57370: [
			.13597,
			.63597,
			0,
			0,
			.77778
		],
		57371: [
			.13597,
			.63597,
			0,
			0,
			.77778
		]
	},
	"Caligraphic-Regular": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		65: [
			0,
			.68333,
			0,
			.19445,
			.79847
		],
		66: [
			0,
			.68333,
			.03041,
			.13889,
			.65681
		],
		67: [
			0,
			.68333,
			.05834,
			.13889,
			.52653
		],
		68: [
			0,
			.68333,
			.02778,
			.08334,
			.77139
		],
		69: [
			0,
			.68333,
			.08944,
			.11111,
			.52778
		],
		70: [
			0,
			.68333,
			.09931,
			.11111,
			.71875
		],
		71: [
			.09722,
			.68333,
			.0593,
			.11111,
			.59487
		],
		72: [
			0,
			.68333,
			.00965,
			.11111,
			.84452
		],
		73: [
			0,
			.68333,
			.07382,
			0,
			.54452
		],
		74: [
			.09722,
			.68333,
			.18472,
			.16667,
			.67778
		],
		75: [
			0,
			.68333,
			.01445,
			.05556,
			.76195
		],
		76: [
			0,
			.68333,
			0,
			.13889,
			.68972
		],
		77: [
			0,
			.68333,
			0,
			.13889,
			1.2009
		],
		78: [
			0,
			.68333,
			.14736,
			.08334,
			.82049
		],
		79: [
			0,
			.68333,
			.02778,
			.11111,
			.79611
		],
		80: [
			0,
			.68333,
			.08222,
			.08334,
			.69556
		],
		81: [
			.09722,
			.68333,
			0,
			.11111,
			.81667
		],
		82: [
			0,
			.68333,
			0,
			.08334,
			.8475
		],
		83: [
			0,
			.68333,
			.075,
			.13889,
			.60556
		],
		84: [
			0,
			.68333,
			.25417,
			0,
			.54464
		],
		85: [
			0,
			.68333,
			.09931,
			.08334,
			.62583
		],
		86: [
			0,
			.68333,
			.08222,
			0,
			.61278
		],
		87: [
			0,
			.68333,
			.08222,
			.08334,
			.98778
		],
		88: [
			0,
			.68333,
			.14643,
			.13889,
			.7133
		],
		89: [
			.09722,
			.68333,
			.08222,
			.08334,
			.66834
		],
		90: [
			0,
			.68333,
			.07944,
			.13889,
			.72473
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		]
	},
	"Fraktur-Regular": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		33: [
			0,
			.69141,
			0,
			0,
			.29574
		],
		34: [
			0,
			.69141,
			0,
			0,
			.21471
		],
		38: [
			0,
			.69141,
			0,
			0,
			.73786
		],
		39: [
			0,
			.69141,
			0,
			0,
			.21201
		],
		40: [
			.24982,
			.74947,
			0,
			0,
			.38865
		],
		41: [
			.24982,
			.74947,
			0,
			0,
			.38865
		],
		42: [
			0,
			.62119,
			0,
			0,
			.27764
		],
		43: [
			.08319,
			.58283,
			0,
			0,
			.75623
		],
		44: [
			0,
			.10803,
			0,
			0,
			.27764
		],
		45: [
			.08319,
			.58283,
			0,
			0,
			.75623
		],
		46: [
			0,
			.10803,
			0,
			0,
			.27764
		],
		47: [
			.24982,
			.74947,
			0,
			0,
			.50181
		],
		48: [
			0,
			.47534,
			0,
			0,
			.50181
		],
		49: [
			0,
			.47534,
			0,
			0,
			.50181
		],
		50: [
			0,
			.47534,
			0,
			0,
			.50181
		],
		51: [
			.18906,
			.47534,
			0,
			0,
			.50181
		],
		52: [
			.18906,
			.47534,
			0,
			0,
			.50181
		],
		53: [
			.18906,
			.47534,
			0,
			0,
			.50181
		],
		54: [
			0,
			.69141,
			0,
			0,
			.50181
		],
		55: [
			.18906,
			.47534,
			0,
			0,
			.50181
		],
		56: [
			0,
			.69141,
			0,
			0,
			.50181
		],
		57: [
			.18906,
			.47534,
			0,
			0,
			.50181
		],
		58: [
			0,
			.47534,
			0,
			0,
			.21606
		],
		59: [
			.12604,
			.47534,
			0,
			0,
			.21606
		],
		61: [
			-.13099,
			.36866,
			0,
			0,
			.75623
		],
		63: [
			0,
			.69141,
			0,
			0,
			.36245
		],
		65: [
			0,
			.69141,
			0,
			0,
			.7176
		],
		66: [
			0,
			.69141,
			0,
			0,
			.88397
		],
		67: [
			0,
			.69141,
			0,
			0,
			.61254
		],
		68: [
			0,
			.69141,
			0,
			0,
			.83158
		],
		69: [
			0,
			.69141,
			0,
			0,
			.66278
		],
		70: [
			.12604,
			.69141,
			0,
			0,
			.61119
		],
		71: [
			0,
			.69141,
			0,
			0,
			.78539
		],
		72: [
			.06302,
			.69141,
			0,
			0,
			.7203
		],
		73: [
			0,
			.69141,
			0,
			0,
			.55448
		],
		74: [
			.12604,
			.69141,
			0,
			0,
			.55231
		],
		75: [
			0,
			.69141,
			0,
			0,
			.66845
		],
		76: [
			0,
			.69141,
			0,
			0,
			.66602
		],
		77: [
			0,
			.69141,
			0,
			0,
			1.04953
		],
		78: [
			0,
			.69141,
			0,
			0,
			.83212
		],
		79: [
			0,
			.69141,
			0,
			0,
			.82699
		],
		80: [
			.18906,
			.69141,
			0,
			0,
			.82753
		],
		81: [
			.03781,
			.69141,
			0,
			0,
			.82699
		],
		82: [
			0,
			.69141,
			0,
			0,
			.82807
		],
		83: [
			0,
			.69141,
			0,
			0,
			.82861
		],
		84: [
			0,
			.69141,
			0,
			0,
			.66899
		],
		85: [
			0,
			.69141,
			0,
			0,
			.64576
		],
		86: [
			0,
			.69141,
			0,
			0,
			.83131
		],
		87: [
			0,
			.69141,
			0,
			0,
			1.04602
		],
		88: [
			0,
			.69141,
			0,
			0,
			.71922
		],
		89: [
			.18906,
			.69141,
			0,
			0,
			.83293
		],
		90: [
			.12604,
			.69141,
			0,
			0,
			.60201
		],
		91: [
			.24982,
			.74947,
			0,
			0,
			.27764
		],
		93: [
			.24982,
			.74947,
			0,
			0,
			.27764
		],
		94: [
			0,
			.69141,
			0,
			0,
			.49965
		],
		97: [
			0,
			.47534,
			0,
			0,
			.50046
		],
		98: [
			0,
			.69141,
			0,
			0,
			.51315
		],
		99: [
			0,
			.47534,
			0,
			0,
			.38946
		],
		100: [
			0,
			.62119,
			0,
			0,
			.49857
		],
		101: [
			0,
			.47534,
			0,
			0,
			.40053
		],
		102: [
			.18906,
			.69141,
			0,
			0,
			.32626
		],
		103: [
			.18906,
			.47534,
			0,
			0,
			.5037
		],
		104: [
			.18906,
			.69141,
			0,
			0,
			.52126
		],
		105: [
			0,
			.69141,
			0,
			0,
			.27899
		],
		106: [
			0,
			.69141,
			0,
			0,
			.28088
		],
		107: [
			0,
			.69141,
			0,
			0,
			.38946
		],
		108: [
			0,
			.69141,
			0,
			0,
			.27953
		],
		109: [
			0,
			.47534,
			0,
			0,
			.76676
		],
		110: [
			0,
			.47534,
			0,
			0,
			.52666
		],
		111: [
			0,
			.47534,
			0,
			0,
			.48885
		],
		112: [
			.18906,
			.52396,
			0,
			0,
			.50046
		],
		113: [
			.18906,
			.47534,
			0,
			0,
			.48912
		],
		114: [
			0,
			.47534,
			0,
			0,
			.38919
		],
		115: [
			0,
			.47534,
			0,
			0,
			.44266
		],
		116: [
			0,
			.62119,
			0,
			0,
			.33301
		],
		117: [
			0,
			.47534,
			0,
			0,
			.5172
		],
		118: [
			0,
			.52396,
			0,
			0,
			.5118
		],
		119: [
			0,
			.52396,
			0,
			0,
			.77351
		],
		120: [
			.18906,
			.47534,
			0,
			0,
			.38865
		],
		121: [
			.18906,
			.47534,
			0,
			0,
			.49884
		],
		122: [
			.18906,
			.47534,
			0,
			0,
			.39054
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		8216: [
			0,
			.69141,
			0,
			0,
			.21471
		],
		8217: [
			0,
			.69141,
			0,
			0,
			.21471
		],
		58112: [
			0,
			.62119,
			0,
			0,
			.49749
		],
		58113: [
			0,
			.62119,
			0,
			0,
			.4983
		],
		58114: [
			.18906,
			.69141,
			0,
			0,
			.33328
		],
		58115: [
			.18906,
			.69141,
			0,
			0,
			.32923
		],
		58116: [
			.18906,
			.47534,
			0,
			0,
			.50343
		],
		58117: [
			0,
			.69141,
			0,
			0,
			.33301
		],
		58118: [
			0,
			.62119,
			0,
			0,
			.33409
		],
		58119: [
			0,
			.47534,
			0,
			0,
			.50073
		]
	},
	"Main-Bold": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		33: [
			0,
			.69444,
			0,
			0,
			.35
		],
		34: [
			0,
			.69444,
			0,
			0,
			.60278
		],
		35: [
			.19444,
			.69444,
			0,
			0,
			.95833
		],
		36: [
			.05556,
			.75,
			0,
			0,
			.575
		],
		37: [
			.05556,
			.75,
			0,
			0,
			.95833
		],
		38: [
			0,
			.69444,
			0,
			0,
			.89444
		],
		39: [
			0,
			.69444,
			0,
			0,
			.31944
		],
		40: [
			.25,
			.75,
			0,
			0,
			.44722
		],
		41: [
			.25,
			.75,
			0,
			0,
			.44722
		],
		42: [
			0,
			.75,
			0,
			0,
			.575
		],
		43: [
			.13333,
			.63333,
			0,
			0,
			.89444
		],
		44: [
			.19444,
			.15556,
			0,
			0,
			.31944
		],
		45: [
			0,
			.44444,
			0,
			0,
			.38333
		],
		46: [
			0,
			.15556,
			0,
			0,
			.31944
		],
		47: [
			.25,
			.75,
			0,
			0,
			.575
		],
		48: [
			0,
			.64444,
			0,
			0,
			.575
		],
		49: [
			0,
			.64444,
			0,
			0,
			.575
		],
		50: [
			0,
			.64444,
			0,
			0,
			.575
		],
		51: [
			0,
			.64444,
			0,
			0,
			.575
		],
		52: [
			0,
			.64444,
			0,
			0,
			.575
		],
		53: [
			0,
			.64444,
			0,
			0,
			.575
		],
		54: [
			0,
			.64444,
			0,
			0,
			.575
		],
		55: [
			0,
			.64444,
			0,
			0,
			.575
		],
		56: [
			0,
			.64444,
			0,
			0,
			.575
		],
		57: [
			0,
			.64444,
			0,
			0,
			.575
		],
		58: [
			0,
			.44444,
			0,
			0,
			.31944
		],
		59: [
			.19444,
			.44444,
			0,
			0,
			.31944
		],
		60: [
			.08556,
			.58556,
			0,
			0,
			.89444
		],
		61: [
			-.10889,
			.39111,
			0,
			0,
			.89444
		],
		62: [
			.08556,
			.58556,
			0,
			0,
			.89444
		],
		63: [
			0,
			.69444,
			0,
			0,
			.54305
		],
		64: [
			0,
			.69444,
			0,
			0,
			.89444
		],
		65: [
			0,
			.68611,
			0,
			0,
			.86944
		],
		66: [
			0,
			.68611,
			0,
			0,
			.81805
		],
		67: [
			0,
			.68611,
			0,
			0,
			.83055
		],
		68: [
			0,
			.68611,
			0,
			0,
			.88194
		],
		69: [
			0,
			.68611,
			0,
			0,
			.75555
		],
		70: [
			0,
			.68611,
			0,
			0,
			.72361
		],
		71: [
			0,
			.68611,
			0,
			0,
			.90416
		],
		72: [
			0,
			.68611,
			0,
			0,
			.9
		],
		73: [
			0,
			.68611,
			0,
			0,
			.43611
		],
		74: [
			0,
			.68611,
			0,
			0,
			.59444
		],
		75: [
			0,
			.68611,
			0,
			0,
			.90138
		],
		76: [
			0,
			.68611,
			0,
			0,
			.69166
		],
		77: [
			0,
			.68611,
			0,
			0,
			1.09166
		],
		78: [
			0,
			.68611,
			0,
			0,
			.9
		],
		79: [
			0,
			.68611,
			0,
			0,
			.86388
		],
		80: [
			0,
			.68611,
			0,
			0,
			.78611
		],
		81: [
			.19444,
			.68611,
			0,
			0,
			.86388
		],
		82: [
			0,
			.68611,
			0,
			0,
			.8625
		],
		83: [
			0,
			.68611,
			0,
			0,
			.63889
		],
		84: [
			0,
			.68611,
			0,
			0,
			.8
		],
		85: [
			0,
			.68611,
			0,
			0,
			.88472
		],
		86: [
			0,
			.68611,
			.01597,
			0,
			.86944
		],
		87: [
			0,
			.68611,
			.01597,
			0,
			1.18888
		],
		88: [
			0,
			.68611,
			0,
			0,
			.86944
		],
		89: [
			0,
			.68611,
			.02875,
			0,
			.86944
		],
		90: [
			0,
			.68611,
			0,
			0,
			.70277
		],
		91: [
			.25,
			.75,
			0,
			0,
			.31944
		],
		92: [
			.25,
			.75,
			0,
			0,
			.575
		],
		93: [
			.25,
			.75,
			0,
			0,
			.31944
		],
		94: [
			0,
			.69444,
			0,
			0,
			.575
		],
		95: [
			.31,
			.13444,
			.03194,
			0,
			.575
		],
		97: [
			0,
			.44444,
			0,
			0,
			.55902
		],
		98: [
			0,
			.69444,
			0,
			0,
			.63889
		],
		99: [
			0,
			.44444,
			0,
			0,
			.51111
		],
		100: [
			0,
			.69444,
			0,
			0,
			.63889
		],
		101: [
			0,
			.44444,
			0,
			0,
			.52708
		],
		102: [
			0,
			.69444,
			.10903,
			0,
			.35139
		],
		103: [
			.19444,
			.44444,
			.01597,
			0,
			.575
		],
		104: [
			0,
			.69444,
			0,
			0,
			.63889
		],
		105: [
			0,
			.69444,
			0,
			0,
			.31944
		],
		106: [
			.19444,
			.69444,
			0,
			0,
			.35139
		],
		107: [
			0,
			.69444,
			0,
			0,
			.60694
		],
		108: [
			0,
			.69444,
			0,
			0,
			.31944
		],
		109: [
			0,
			.44444,
			0,
			0,
			.95833
		],
		110: [
			0,
			.44444,
			0,
			0,
			.63889
		],
		111: [
			0,
			.44444,
			0,
			0,
			.575
		],
		112: [
			.19444,
			.44444,
			0,
			0,
			.63889
		],
		113: [
			.19444,
			.44444,
			0,
			0,
			.60694
		],
		114: [
			0,
			.44444,
			0,
			0,
			.47361
		],
		115: [
			0,
			.44444,
			0,
			0,
			.45361
		],
		116: [
			0,
			.63492,
			0,
			0,
			.44722
		],
		117: [
			0,
			.44444,
			0,
			0,
			.63889
		],
		118: [
			0,
			.44444,
			.01597,
			0,
			.60694
		],
		119: [
			0,
			.44444,
			.01597,
			0,
			.83055
		],
		120: [
			0,
			.44444,
			0,
			0,
			.60694
		],
		121: [
			.19444,
			.44444,
			.01597,
			0,
			.60694
		],
		122: [
			0,
			.44444,
			0,
			0,
			.51111
		],
		123: [
			.25,
			.75,
			0,
			0,
			.575
		],
		124: [
			.25,
			.75,
			0,
			0,
			.31944
		],
		125: [
			.25,
			.75,
			0,
			0,
			.575
		],
		126: [
			.35,
			.34444,
			0,
			0,
			.575
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		163: [
			0,
			.69444,
			0,
			0,
			.86853
		],
		168: [
			0,
			.69444,
			0,
			0,
			.575
		],
		172: [
			0,
			.44444,
			0,
			0,
			.76666
		],
		176: [
			0,
			.69444,
			0,
			0,
			.86944
		],
		177: [
			.13333,
			.63333,
			0,
			0,
			.89444
		],
		184: [
			.17014,
			0,
			0,
			0,
			.51111
		],
		198: [
			0,
			.68611,
			0,
			0,
			1.04166
		],
		215: [
			.13333,
			.63333,
			0,
			0,
			.89444
		],
		216: [
			.04861,
			.73472,
			0,
			0,
			.89444
		],
		223: [
			0,
			.69444,
			0,
			0,
			.59722
		],
		230: [
			0,
			.44444,
			0,
			0,
			.83055
		],
		247: [
			.13333,
			.63333,
			0,
			0,
			.89444
		],
		248: [
			.09722,
			.54167,
			0,
			0,
			.575
		],
		305: [
			0,
			.44444,
			0,
			0,
			.31944
		],
		338: [
			0,
			.68611,
			0,
			0,
			1.16944
		],
		339: [
			0,
			.44444,
			0,
			0,
			.89444
		],
		567: [
			.19444,
			.44444,
			0,
			0,
			.35139
		],
		710: [
			0,
			.69444,
			0,
			0,
			.575
		],
		711: [
			0,
			.63194,
			0,
			0,
			.575
		],
		713: [
			0,
			.59611,
			0,
			0,
			.575
		],
		714: [
			0,
			.69444,
			0,
			0,
			.575
		],
		715: [
			0,
			.69444,
			0,
			0,
			.575
		],
		728: [
			0,
			.69444,
			0,
			0,
			.575
		],
		729: [
			0,
			.69444,
			0,
			0,
			.31944
		],
		730: [
			0,
			.69444,
			0,
			0,
			.86944
		],
		732: [
			0,
			.69444,
			0,
			0,
			.575
		],
		733: [
			0,
			.69444,
			0,
			0,
			.575
		],
		915: [
			0,
			.68611,
			0,
			0,
			.69166
		],
		916: [
			0,
			.68611,
			0,
			0,
			.95833
		],
		920: [
			0,
			.68611,
			0,
			0,
			.89444
		],
		923: [
			0,
			.68611,
			0,
			0,
			.80555
		],
		926: [
			0,
			.68611,
			0,
			0,
			.76666
		],
		928: [
			0,
			.68611,
			0,
			0,
			.9
		],
		931: [
			0,
			.68611,
			0,
			0,
			.83055
		],
		933: [
			0,
			.68611,
			0,
			0,
			.89444
		],
		934: [
			0,
			.68611,
			0,
			0,
			.83055
		],
		936: [
			0,
			.68611,
			0,
			0,
			.89444
		],
		937: [
			0,
			.68611,
			0,
			0,
			.83055
		],
		8211: [
			0,
			.44444,
			.03194,
			0,
			.575
		],
		8212: [
			0,
			.44444,
			.03194,
			0,
			1.14999
		],
		8216: [
			0,
			.69444,
			0,
			0,
			.31944
		],
		8217: [
			0,
			.69444,
			0,
			0,
			.31944
		],
		8220: [
			0,
			.69444,
			0,
			0,
			.60278
		],
		8221: [
			0,
			.69444,
			0,
			0,
			.60278
		],
		8224: [
			.19444,
			.69444,
			0,
			0,
			.51111
		],
		8225: [
			.19444,
			.69444,
			0,
			0,
			.51111
		],
		8242: [
			0,
			.55556,
			0,
			0,
			.34444
		],
		8407: [
			0,
			.72444,
			.15486,
			0,
			.575
		],
		8463: [
			0,
			.69444,
			0,
			0,
			.66759
		],
		8465: [
			0,
			.69444,
			0,
			0,
			.83055
		],
		8467: [
			0,
			.69444,
			0,
			0,
			.47361
		],
		8472: [
			.19444,
			.44444,
			0,
			0,
			.74027
		],
		8476: [
			0,
			.69444,
			0,
			0,
			.83055
		],
		8501: [
			0,
			.69444,
			0,
			0,
			.70277
		],
		8592: [
			-.10889,
			.39111,
			0,
			0,
			1.14999
		],
		8593: [
			.19444,
			.69444,
			0,
			0,
			.575
		],
		8594: [
			-.10889,
			.39111,
			0,
			0,
			1.14999
		],
		8595: [
			.19444,
			.69444,
			0,
			0,
			.575
		],
		8596: [
			-.10889,
			.39111,
			0,
			0,
			1.14999
		],
		8597: [
			.25,
			.75,
			0,
			0,
			.575
		],
		8598: [
			.19444,
			.69444,
			0,
			0,
			1.14999
		],
		8599: [
			.19444,
			.69444,
			0,
			0,
			1.14999
		],
		8600: [
			.19444,
			.69444,
			0,
			0,
			1.14999
		],
		8601: [
			.19444,
			.69444,
			0,
			0,
			1.14999
		],
		8636: [
			-.10889,
			.39111,
			0,
			0,
			1.14999
		],
		8637: [
			-.10889,
			.39111,
			0,
			0,
			1.14999
		],
		8640: [
			-.10889,
			.39111,
			0,
			0,
			1.14999
		],
		8641: [
			-.10889,
			.39111,
			0,
			0,
			1.14999
		],
		8656: [
			-.10889,
			.39111,
			0,
			0,
			1.14999
		],
		8657: [
			.19444,
			.69444,
			0,
			0,
			.70277
		],
		8658: [
			-.10889,
			.39111,
			0,
			0,
			1.14999
		],
		8659: [
			.19444,
			.69444,
			0,
			0,
			.70277
		],
		8660: [
			-.10889,
			.39111,
			0,
			0,
			1.14999
		],
		8661: [
			.25,
			.75,
			0,
			0,
			.70277
		],
		8704: [
			0,
			.69444,
			0,
			0,
			.63889
		],
		8706: [
			0,
			.69444,
			.06389,
			0,
			.62847
		],
		8707: [
			0,
			.69444,
			0,
			0,
			.63889
		],
		8709: [
			.05556,
			.75,
			0,
			0,
			.575
		],
		8711: [
			0,
			.68611,
			0,
			0,
			.95833
		],
		8712: [
			.08556,
			.58556,
			0,
			0,
			.76666
		],
		8715: [
			.08556,
			.58556,
			0,
			0,
			.76666
		],
		8722: [
			.13333,
			.63333,
			0,
			0,
			.89444
		],
		8723: [
			.13333,
			.63333,
			0,
			0,
			.89444
		],
		8725: [
			.25,
			.75,
			0,
			0,
			.575
		],
		8726: [
			.25,
			.75,
			0,
			0,
			.575
		],
		8727: [
			-.02778,
			.47222,
			0,
			0,
			.575
		],
		8728: [
			-.02639,
			.47361,
			0,
			0,
			.575
		],
		8729: [
			-.02639,
			.47361,
			0,
			0,
			.575
		],
		8730: [
			.18,
			.82,
			0,
			0,
			.95833
		],
		8733: [
			0,
			.44444,
			0,
			0,
			.89444
		],
		8734: [
			0,
			.44444,
			0,
			0,
			1.14999
		],
		8736: [
			0,
			.69224,
			0,
			0,
			.72222
		],
		8739: [
			.25,
			.75,
			0,
			0,
			.31944
		],
		8741: [
			.25,
			.75,
			0,
			0,
			.575
		],
		8743: [
			0,
			.55556,
			0,
			0,
			.76666
		],
		8744: [
			0,
			.55556,
			0,
			0,
			.76666
		],
		8745: [
			0,
			.55556,
			0,
			0,
			.76666
		],
		8746: [
			0,
			.55556,
			0,
			0,
			.76666
		],
		8747: [
			.19444,
			.69444,
			.12778,
			0,
			.56875
		],
		8764: [
			-.10889,
			.39111,
			0,
			0,
			.89444
		],
		8768: [
			.19444,
			.69444,
			0,
			0,
			.31944
		],
		8771: [
			.00222,
			.50222,
			0,
			0,
			.89444
		],
		8773: [
			.027,
			.638,
			0,
			0,
			.894
		],
		8776: [
			.02444,
			.52444,
			0,
			0,
			.89444
		],
		8781: [
			.00222,
			.50222,
			0,
			0,
			.89444
		],
		8801: [
			.00222,
			.50222,
			0,
			0,
			.89444
		],
		8804: [
			.19667,
			.69667,
			0,
			0,
			.89444
		],
		8805: [
			.19667,
			.69667,
			0,
			0,
			.89444
		],
		8810: [
			.08556,
			.58556,
			0,
			0,
			1.14999
		],
		8811: [
			.08556,
			.58556,
			0,
			0,
			1.14999
		],
		8826: [
			.08556,
			.58556,
			0,
			0,
			.89444
		],
		8827: [
			.08556,
			.58556,
			0,
			0,
			.89444
		],
		8834: [
			.08556,
			.58556,
			0,
			0,
			.89444
		],
		8835: [
			.08556,
			.58556,
			0,
			0,
			.89444
		],
		8838: [
			.19667,
			.69667,
			0,
			0,
			.89444
		],
		8839: [
			.19667,
			.69667,
			0,
			0,
			.89444
		],
		8846: [
			0,
			.55556,
			0,
			0,
			.76666
		],
		8849: [
			.19667,
			.69667,
			0,
			0,
			.89444
		],
		8850: [
			.19667,
			.69667,
			0,
			0,
			.89444
		],
		8851: [
			0,
			.55556,
			0,
			0,
			.76666
		],
		8852: [
			0,
			.55556,
			0,
			0,
			.76666
		],
		8853: [
			.13333,
			.63333,
			0,
			0,
			.89444
		],
		8854: [
			.13333,
			.63333,
			0,
			0,
			.89444
		],
		8855: [
			.13333,
			.63333,
			0,
			0,
			.89444
		],
		8856: [
			.13333,
			.63333,
			0,
			0,
			.89444
		],
		8857: [
			.13333,
			.63333,
			0,
			0,
			.89444
		],
		8866: [
			0,
			.69444,
			0,
			0,
			.70277
		],
		8867: [
			0,
			.69444,
			0,
			0,
			.70277
		],
		8868: [
			0,
			.69444,
			0,
			0,
			.89444
		],
		8869: [
			0,
			.69444,
			0,
			0,
			.89444
		],
		8900: [
			-.02639,
			.47361,
			0,
			0,
			.575
		],
		8901: [
			-.02639,
			.47361,
			0,
			0,
			.31944
		],
		8902: [
			-.02778,
			.47222,
			0,
			0,
			.575
		],
		8968: [
			.25,
			.75,
			0,
			0,
			.51111
		],
		8969: [
			.25,
			.75,
			0,
			0,
			.51111
		],
		8970: [
			.25,
			.75,
			0,
			0,
			.51111
		],
		8971: [
			.25,
			.75,
			0,
			0,
			.51111
		],
		8994: [
			-.13889,
			.36111,
			0,
			0,
			1.14999
		],
		8995: [
			-.13889,
			.36111,
			0,
			0,
			1.14999
		],
		9651: [
			.19444,
			.69444,
			0,
			0,
			1.02222
		],
		9657: [
			-.02778,
			.47222,
			0,
			0,
			.575
		],
		9661: [
			.19444,
			.69444,
			0,
			0,
			1.02222
		],
		9667: [
			-.02778,
			.47222,
			0,
			0,
			.575
		],
		9711: [
			.19444,
			.69444,
			0,
			0,
			1.14999
		],
		9824: [
			.12963,
			.69444,
			0,
			0,
			.89444
		],
		9825: [
			.12963,
			.69444,
			0,
			0,
			.89444
		],
		9826: [
			.12963,
			.69444,
			0,
			0,
			.89444
		],
		9827: [
			.12963,
			.69444,
			0,
			0,
			.89444
		],
		9837: [
			0,
			.75,
			0,
			0,
			.44722
		],
		9838: [
			.19444,
			.69444,
			0,
			0,
			.44722
		],
		9839: [
			.19444,
			.69444,
			0,
			0,
			.44722
		],
		10216: [
			.25,
			.75,
			0,
			0,
			.44722
		],
		10217: [
			.25,
			.75,
			0,
			0,
			.44722
		],
		10815: [
			0,
			.68611,
			0,
			0,
			.9
		],
		10927: [
			.19667,
			.69667,
			0,
			0,
			.89444
		],
		10928: [
			.19667,
			.69667,
			0,
			0,
			.89444
		],
		57376: [
			.19444,
			.69444,
			0,
			0,
			0
		]
	},
	"Main-BoldItalic": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		33: [
			0,
			.69444,
			.11417,
			0,
			.38611
		],
		34: [
			0,
			.69444,
			.07939,
			0,
			.62055
		],
		35: [
			.19444,
			.69444,
			.06833,
			0,
			.94444
		],
		37: [
			.05556,
			.75,
			.12861,
			0,
			.94444
		],
		38: [
			0,
			.69444,
			.08528,
			0,
			.88555
		],
		39: [
			0,
			.69444,
			.12945,
			0,
			.35555
		],
		40: [
			.25,
			.75,
			.15806,
			0,
			.47333
		],
		41: [
			.25,
			.75,
			.03306,
			0,
			.47333
		],
		42: [
			0,
			.75,
			.14333,
			0,
			.59111
		],
		43: [
			.10333,
			.60333,
			.03306,
			0,
			.88555
		],
		44: [
			.19444,
			.14722,
			0,
			0,
			.35555
		],
		45: [
			0,
			.44444,
			.02611,
			0,
			.41444
		],
		46: [
			0,
			.14722,
			0,
			0,
			.35555
		],
		47: [
			.25,
			.75,
			.15806,
			0,
			.59111
		],
		48: [
			0,
			.64444,
			.13167,
			0,
			.59111
		],
		49: [
			0,
			.64444,
			.13167,
			0,
			.59111
		],
		50: [
			0,
			.64444,
			.13167,
			0,
			.59111
		],
		51: [
			0,
			.64444,
			.13167,
			0,
			.59111
		],
		52: [
			.19444,
			.64444,
			.13167,
			0,
			.59111
		],
		53: [
			0,
			.64444,
			.13167,
			0,
			.59111
		],
		54: [
			0,
			.64444,
			.13167,
			0,
			.59111
		],
		55: [
			.19444,
			.64444,
			.13167,
			0,
			.59111
		],
		56: [
			0,
			.64444,
			.13167,
			0,
			.59111
		],
		57: [
			0,
			.64444,
			.13167,
			0,
			.59111
		],
		58: [
			0,
			.44444,
			.06695,
			0,
			.35555
		],
		59: [
			.19444,
			.44444,
			.06695,
			0,
			.35555
		],
		61: [
			-.10889,
			.39111,
			.06833,
			0,
			.88555
		],
		63: [
			0,
			.69444,
			.11472,
			0,
			.59111
		],
		64: [
			0,
			.69444,
			.09208,
			0,
			.88555
		],
		65: [
			0,
			.68611,
			0,
			0,
			.86555
		],
		66: [
			0,
			.68611,
			.0992,
			0,
			.81666
		],
		67: [
			0,
			.68611,
			.14208,
			0,
			.82666
		],
		68: [
			0,
			.68611,
			.09062,
			0,
			.87555
		],
		69: [
			0,
			.68611,
			.11431,
			0,
			.75666
		],
		70: [
			0,
			.68611,
			.12903,
			0,
			.72722
		],
		71: [
			0,
			.68611,
			.07347,
			0,
			.89527
		],
		72: [
			0,
			.68611,
			.17208,
			0,
			.8961
		],
		73: [
			0,
			.68611,
			.15681,
			0,
			.47166
		],
		74: [
			0,
			.68611,
			.145,
			0,
			.61055
		],
		75: [
			0,
			.68611,
			.14208,
			0,
			.89499
		],
		76: [
			0,
			.68611,
			0,
			0,
			.69777
		],
		77: [
			0,
			.68611,
			.17208,
			0,
			1.07277
		],
		78: [
			0,
			.68611,
			.17208,
			0,
			.8961
		],
		79: [
			0,
			.68611,
			.09062,
			0,
			.85499
		],
		80: [
			0,
			.68611,
			.0992,
			0,
			.78721
		],
		81: [
			.19444,
			.68611,
			.09062,
			0,
			.85499
		],
		82: [
			0,
			.68611,
			.02559,
			0,
			.85944
		],
		83: [
			0,
			.68611,
			.11264,
			0,
			.64999
		],
		84: [
			0,
			.68611,
			.12903,
			0,
			.7961
		],
		85: [
			0,
			.68611,
			.17208,
			0,
			.88083
		],
		86: [
			0,
			.68611,
			.18625,
			0,
			.86555
		],
		87: [
			0,
			.68611,
			.18625,
			0,
			1.15999
		],
		88: [
			0,
			.68611,
			.15681,
			0,
			.86555
		],
		89: [
			0,
			.68611,
			.19803,
			0,
			.86555
		],
		90: [
			0,
			.68611,
			.14208,
			0,
			.70888
		],
		91: [
			.25,
			.75,
			.1875,
			0,
			.35611
		],
		93: [
			.25,
			.75,
			.09972,
			0,
			.35611
		],
		94: [
			0,
			.69444,
			.06709,
			0,
			.59111
		],
		95: [
			.31,
			.13444,
			.09811,
			0,
			.59111
		],
		97: [
			0,
			.44444,
			.09426,
			0,
			.59111
		],
		98: [
			0,
			.69444,
			.07861,
			0,
			.53222
		],
		99: [
			0,
			.44444,
			.05222,
			0,
			.53222
		],
		100: [
			0,
			.69444,
			.10861,
			0,
			.59111
		],
		101: [
			0,
			.44444,
			.085,
			0,
			.53222
		],
		102: [
			.19444,
			.69444,
			.21778,
			0,
			.4
		],
		103: [
			.19444,
			.44444,
			.105,
			0,
			.53222
		],
		104: [
			0,
			.69444,
			.09426,
			0,
			.59111
		],
		105: [
			0,
			.69326,
			.11387,
			0,
			.35555
		],
		106: [
			.19444,
			.69326,
			.1672,
			0,
			.35555
		],
		107: [
			0,
			.69444,
			.11111,
			0,
			.53222
		],
		108: [
			0,
			.69444,
			.10861,
			0,
			.29666
		],
		109: [
			0,
			.44444,
			.09426,
			0,
			.94444
		],
		110: [
			0,
			.44444,
			.09426,
			0,
			.64999
		],
		111: [
			0,
			.44444,
			.07861,
			0,
			.59111
		],
		112: [
			.19444,
			.44444,
			.07861,
			0,
			.59111
		],
		113: [
			.19444,
			.44444,
			.105,
			0,
			.53222
		],
		114: [
			0,
			.44444,
			.11111,
			0,
			.50167
		],
		115: [
			0,
			.44444,
			.08167,
			0,
			.48694
		],
		116: [
			0,
			.63492,
			.09639,
			0,
			.385
		],
		117: [
			0,
			.44444,
			.09426,
			0,
			.62055
		],
		118: [
			0,
			.44444,
			.11111,
			0,
			.53222
		],
		119: [
			0,
			.44444,
			.11111,
			0,
			.76777
		],
		120: [
			0,
			.44444,
			.12583,
			0,
			.56055
		],
		121: [
			.19444,
			.44444,
			.105,
			0,
			.56166
		],
		122: [
			0,
			.44444,
			.13889,
			0,
			.49055
		],
		126: [
			.35,
			.34444,
			.11472,
			0,
			.59111
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		168: [
			0,
			.69444,
			.11473,
			0,
			.59111
		],
		176: [
			0,
			.69444,
			0,
			0,
			.94888
		],
		184: [
			.17014,
			0,
			0,
			0,
			.53222
		],
		198: [
			0,
			.68611,
			.11431,
			0,
			1.02277
		],
		216: [
			.04861,
			.73472,
			.09062,
			0,
			.88555
		],
		223: [
			.19444,
			.69444,
			.09736,
			0,
			.665
		],
		230: [
			0,
			.44444,
			.085,
			0,
			.82666
		],
		248: [
			.09722,
			.54167,
			.09458,
			0,
			.59111
		],
		305: [
			0,
			.44444,
			.09426,
			0,
			.35555
		],
		338: [
			0,
			.68611,
			.11431,
			0,
			1.14054
		],
		339: [
			0,
			.44444,
			.085,
			0,
			.82666
		],
		567: [
			.19444,
			.44444,
			.04611,
			0,
			.385
		],
		710: [
			0,
			.69444,
			.06709,
			0,
			.59111
		],
		711: [
			0,
			.63194,
			.08271,
			0,
			.59111
		],
		713: [
			0,
			.59444,
			.10444,
			0,
			.59111
		],
		714: [
			0,
			.69444,
			.08528,
			0,
			.59111
		],
		715: [
			0,
			.69444,
			0,
			0,
			.59111
		],
		728: [
			0,
			.69444,
			.10333,
			0,
			.59111
		],
		729: [
			0,
			.69444,
			.12945,
			0,
			.35555
		],
		730: [
			0,
			.69444,
			0,
			0,
			.94888
		],
		732: [
			0,
			.69444,
			.11472,
			0,
			.59111
		],
		733: [
			0,
			.69444,
			.11472,
			0,
			.59111
		],
		915: [
			0,
			.68611,
			.12903,
			0,
			.69777
		],
		916: [
			0,
			.68611,
			0,
			0,
			.94444
		],
		920: [
			0,
			.68611,
			.09062,
			0,
			.88555
		],
		923: [
			0,
			.68611,
			0,
			0,
			.80666
		],
		926: [
			0,
			.68611,
			.15092,
			0,
			.76777
		],
		928: [
			0,
			.68611,
			.17208,
			0,
			.8961
		],
		931: [
			0,
			.68611,
			.11431,
			0,
			.82666
		],
		933: [
			0,
			.68611,
			.10778,
			0,
			.88555
		],
		934: [
			0,
			.68611,
			.05632,
			0,
			.82666
		],
		936: [
			0,
			.68611,
			.10778,
			0,
			.88555
		],
		937: [
			0,
			.68611,
			.0992,
			0,
			.82666
		],
		8211: [
			0,
			.44444,
			.09811,
			0,
			.59111
		],
		8212: [
			0,
			.44444,
			.09811,
			0,
			1.18221
		],
		8216: [
			0,
			.69444,
			.12945,
			0,
			.35555
		],
		8217: [
			0,
			.69444,
			.12945,
			0,
			.35555
		],
		8220: [
			0,
			.69444,
			.16772,
			0,
			.62055
		],
		8221: [
			0,
			.69444,
			.07939,
			0,
			.62055
		]
	},
	"Main-Italic": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		33: [
			0,
			.69444,
			.12417,
			0,
			.30667
		],
		34: [
			0,
			.69444,
			.06961,
			0,
			.51444
		],
		35: [
			.19444,
			.69444,
			.06616,
			0,
			.81777
		],
		37: [
			.05556,
			.75,
			.13639,
			0,
			.81777
		],
		38: [
			0,
			.69444,
			.09694,
			0,
			.76666
		],
		39: [
			0,
			.69444,
			.12417,
			0,
			.30667
		],
		40: [
			.25,
			.75,
			.16194,
			0,
			.40889
		],
		41: [
			.25,
			.75,
			.03694,
			0,
			.40889
		],
		42: [
			0,
			.75,
			.14917,
			0,
			.51111
		],
		43: [
			.05667,
			.56167,
			.03694,
			0,
			.76666
		],
		44: [
			.19444,
			.10556,
			0,
			0,
			.30667
		],
		45: [
			0,
			.43056,
			.02826,
			0,
			.35778
		],
		46: [
			0,
			.10556,
			0,
			0,
			.30667
		],
		47: [
			.25,
			.75,
			.16194,
			0,
			.51111
		],
		48: [
			0,
			.64444,
			.13556,
			0,
			.51111
		],
		49: [
			0,
			.64444,
			.13556,
			0,
			.51111
		],
		50: [
			0,
			.64444,
			.13556,
			0,
			.51111
		],
		51: [
			0,
			.64444,
			.13556,
			0,
			.51111
		],
		52: [
			.19444,
			.64444,
			.13556,
			0,
			.51111
		],
		53: [
			0,
			.64444,
			.13556,
			0,
			.51111
		],
		54: [
			0,
			.64444,
			.13556,
			0,
			.51111
		],
		55: [
			.19444,
			.64444,
			.13556,
			0,
			.51111
		],
		56: [
			0,
			.64444,
			.13556,
			0,
			.51111
		],
		57: [
			0,
			.64444,
			.13556,
			0,
			.51111
		],
		58: [
			0,
			.43056,
			.0582,
			0,
			.30667
		],
		59: [
			.19444,
			.43056,
			.0582,
			0,
			.30667
		],
		61: [
			-.13313,
			.36687,
			.06616,
			0,
			.76666
		],
		63: [
			0,
			.69444,
			.1225,
			0,
			.51111
		],
		64: [
			0,
			.69444,
			.09597,
			0,
			.76666
		],
		65: [
			0,
			.68333,
			0,
			0,
			.74333
		],
		66: [
			0,
			.68333,
			.10257,
			0,
			.70389
		],
		67: [
			0,
			.68333,
			.14528,
			0,
			.71555
		],
		68: [
			0,
			.68333,
			.09403,
			0,
			.755
		],
		69: [
			0,
			.68333,
			.12028,
			0,
			.67833
		],
		70: [
			0,
			.68333,
			.13305,
			0,
			.65277
		],
		71: [
			0,
			.68333,
			.08722,
			0,
			.77361
		],
		72: [
			0,
			.68333,
			.16389,
			0,
			.74333
		],
		73: [
			0,
			.68333,
			.15806,
			0,
			.38555
		],
		74: [
			0,
			.68333,
			.14028,
			0,
			.525
		],
		75: [
			0,
			.68333,
			.14528,
			0,
			.76888
		],
		76: [
			0,
			.68333,
			0,
			0,
			.62722
		],
		77: [
			0,
			.68333,
			.16389,
			0,
			.89666
		],
		78: [
			0,
			.68333,
			.16389,
			0,
			.74333
		],
		79: [
			0,
			.68333,
			.09403,
			0,
			.76666
		],
		80: [
			0,
			.68333,
			.10257,
			0,
			.67833
		],
		81: [
			.19444,
			.68333,
			.09403,
			0,
			.76666
		],
		82: [
			0,
			.68333,
			.03868,
			0,
			.72944
		],
		83: [
			0,
			.68333,
			.11972,
			0,
			.56222
		],
		84: [
			0,
			.68333,
			.13305,
			0,
			.71555
		],
		85: [
			0,
			.68333,
			.16389,
			0,
			.74333
		],
		86: [
			0,
			.68333,
			.18361,
			0,
			.74333
		],
		87: [
			0,
			.68333,
			.18361,
			0,
			.99888
		],
		88: [
			0,
			.68333,
			.15806,
			0,
			.74333
		],
		89: [
			0,
			.68333,
			.19383,
			0,
			.74333
		],
		90: [
			0,
			.68333,
			.14528,
			0,
			.61333
		],
		91: [
			.25,
			.75,
			.1875,
			0,
			.30667
		],
		93: [
			.25,
			.75,
			.10528,
			0,
			.30667
		],
		94: [
			0,
			.69444,
			.06646,
			0,
			.51111
		],
		95: [
			.31,
			.12056,
			.09208,
			0,
			.51111
		],
		97: [
			0,
			.43056,
			.07671,
			0,
			.51111
		],
		98: [
			0,
			.69444,
			.06312,
			0,
			.46
		],
		99: [
			0,
			.43056,
			.05653,
			0,
			.46
		],
		100: [
			0,
			.69444,
			.10333,
			0,
			.51111
		],
		101: [
			0,
			.43056,
			.07514,
			0,
			.46
		],
		102: [
			.19444,
			.69444,
			.21194,
			0,
			.30667
		],
		103: [
			.19444,
			.43056,
			.08847,
			0,
			.46
		],
		104: [
			0,
			.69444,
			.07671,
			0,
			.51111
		],
		105: [
			0,
			.65536,
			.1019,
			0,
			.30667
		],
		106: [
			.19444,
			.65536,
			.14467,
			0,
			.30667
		],
		107: [
			0,
			.69444,
			.10764,
			0,
			.46
		],
		108: [
			0,
			.69444,
			.10333,
			0,
			.25555
		],
		109: [
			0,
			.43056,
			.07671,
			0,
			.81777
		],
		110: [
			0,
			.43056,
			.07671,
			0,
			.56222
		],
		111: [
			0,
			.43056,
			.06312,
			0,
			.51111
		],
		112: [
			.19444,
			.43056,
			.06312,
			0,
			.51111
		],
		113: [
			.19444,
			.43056,
			.08847,
			0,
			.46
		],
		114: [
			0,
			.43056,
			.10764,
			0,
			.42166
		],
		115: [
			0,
			.43056,
			.08208,
			0,
			.40889
		],
		116: [
			0,
			.61508,
			.09486,
			0,
			.33222
		],
		117: [
			0,
			.43056,
			.07671,
			0,
			.53666
		],
		118: [
			0,
			.43056,
			.10764,
			0,
			.46
		],
		119: [
			0,
			.43056,
			.10764,
			0,
			.66444
		],
		120: [
			0,
			.43056,
			.12042,
			0,
			.46389
		],
		121: [
			.19444,
			.43056,
			.08847,
			0,
			.48555
		],
		122: [
			0,
			.43056,
			.12292,
			0,
			.40889
		],
		126: [
			.35,
			.31786,
			.11585,
			0,
			.51111
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		168: [
			0,
			.66786,
			.10474,
			0,
			.51111
		],
		176: [
			0,
			.69444,
			0,
			0,
			.83129
		],
		184: [
			.17014,
			0,
			0,
			0,
			.46
		],
		198: [
			0,
			.68333,
			.12028,
			0,
			.88277
		],
		216: [
			.04861,
			.73194,
			.09403,
			0,
			.76666
		],
		223: [
			.19444,
			.69444,
			.10514,
			0,
			.53666
		],
		230: [
			0,
			.43056,
			.07514,
			0,
			.71555
		],
		248: [
			.09722,
			.52778,
			.09194,
			0,
			.51111
		],
		338: [
			0,
			.68333,
			.12028,
			0,
			.98499
		],
		339: [
			0,
			.43056,
			.07514,
			0,
			.71555
		],
		710: [
			0,
			.69444,
			.06646,
			0,
			.51111
		],
		711: [
			0,
			.62847,
			.08295,
			0,
			.51111
		],
		713: [
			0,
			.56167,
			.10333,
			0,
			.51111
		],
		714: [
			0,
			.69444,
			.09694,
			0,
			.51111
		],
		715: [
			0,
			.69444,
			0,
			0,
			.51111
		],
		728: [
			0,
			.69444,
			.10806,
			0,
			.51111
		],
		729: [
			0,
			.66786,
			.11752,
			0,
			.30667
		],
		730: [
			0,
			.69444,
			0,
			0,
			.83129
		],
		732: [
			0,
			.66786,
			.11585,
			0,
			.51111
		],
		733: [
			0,
			.69444,
			.1225,
			0,
			.51111
		],
		915: [
			0,
			.68333,
			.13305,
			0,
			.62722
		],
		916: [
			0,
			.68333,
			0,
			0,
			.81777
		],
		920: [
			0,
			.68333,
			.09403,
			0,
			.76666
		],
		923: [
			0,
			.68333,
			0,
			0,
			.69222
		],
		926: [
			0,
			.68333,
			.15294,
			0,
			.66444
		],
		928: [
			0,
			.68333,
			.16389,
			0,
			.74333
		],
		931: [
			0,
			.68333,
			.12028,
			0,
			.71555
		],
		933: [
			0,
			.68333,
			.11111,
			0,
			.76666
		],
		934: [
			0,
			.68333,
			.05986,
			0,
			.71555
		],
		936: [
			0,
			.68333,
			.11111,
			0,
			.76666
		],
		937: [
			0,
			.68333,
			.10257,
			0,
			.71555
		],
		8211: [
			0,
			.43056,
			.09208,
			0,
			.51111
		],
		8212: [
			0,
			.43056,
			.09208,
			0,
			1.02222
		],
		8216: [
			0,
			.69444,
			.12417,
			0,
			.30667
		],
		8217: [
			0,
			.69444,
			.12417,
			0,
			.30667
		],
		8220: [
			0,
			.69444,
			.1685,
			0,
			.51444
		],
		8221: [
			0,
			.69444,
			.06961,
			0,
			.51444
		],
		8463: [
			0,
			.68889,
			0,
			0,
			.54028
		]
	},
	"Main-Regular": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		33: [
			0,
			.69444,
			0,
			0,
			.27778
		],
		34: [
			0,
			.69444,
			0,
			0,
			.5
		],
		35: [
			.19444,
			.69444,
			0,
			0,
			.83334
		],
		36: [
			.05556,
			.75,
			0,
			0,
			.5
		],
		37: [
			.05556,
			.75,
			0,
			0,
			.83334
		],
		38: [
			0,
			.69444,
			0,
			0,
			.77778
		],
		39: [
			0,
			.69444,
			0,
			0,
			.27778
		],
		40: [
			.25,
			.75,
			0,
			0,
			.38889
		],
		41: [
			.25,
			.75,
			0,
			0,
			.38889
		],
		42: [
			0,
			.75,
			0,
			0,
			.5
		],
		43: [
			.08333,
			.58333,
			0,
			0,
			.77778
		],
		44: [
			.19444,
			.10556,
			0,
			0,
			.27778
		],
		45: [
			0,
			.43056,
			0,
			0,
			.33333
		],
		46: [
			0,
			.10556,
			0,
			0,
			.27778
		],
		47: [
			.25,
			.75,
			0,
			0,
			.5
		],
		48: [
			0,
			.64444,
			0,
			0,
			.5
		],
		49: [
			0,
			.64444,
			0,
			0,
			.5
		],
		50: [
			0,
			.64444,
			0,
			0,
			.5
		],
		51: [
			0,
			.64444,
			0,
			0,
			.5
		],
		52: [
			0,
			.64444,
			0,
			0,
			.5
		],
		53: [
			0,
			.64444,
			0,
			0,
			.5
		],
		54: [
			0,
			.64444,
			0,
			0,
			.5
		],
		55: [
			0,
			.64444,
			0,
			0,
			.5
		],
		56: [
			0,
			.64444,
			0,
			0,
			.5
		],
		57: [
			0,
			.64444,
			0,
			0,
			.5
		],
		58: [
			0,
			.43056,
			0,
			0,
			.27778
		],
		59: [
			.19444,
			.43056,
			0,
			0,
			.27778
		],
		60: [
			.0391,
			.5391,
			0,
			0,
			.77778
		],
		61: [
			-.13313,
			.36687,
			0,
			0,
			.77778
		],
		62: [
			.0391,
			.5391,
			0,
			0,
			.77778
		],
		63: [
			0,
			.69444,
			0,
			0,
			.47222
		],
		64: [
			0,
			.69444,
			0,
			0,
			.77778
		],
		65: [
			0,
			.68333,
			0,
			0,
			.75
		],
		66: [
			0,
			.68333,
			0,
			0,
			.70834
		],
		67: [
			0,
			.68333,
			0,
			0,
			.72222
		],
		68: [
			0,
			.68333,
			0,
			0,
			.76389
		],
		69: [
			0,
			.68333,
			0,
			0,
			.68056
		],
		70: [
			0,
			.68333,
			0,
			0,
			.65278
		],
		71: [
			0,
			.68333,
			0,
			0,
			.78472
		],
		72: [
			0,
			.68333,
			0,
			0,
			.75
		],
		73: [
			0,
			.68333,
			0,
			0,
			.36111
		],
		74: [
			0,
			.68333,
			0,
			0,
			.51389
		],
		75: [
			0,
			.68333,
			0,
			0,
			.77778
		],
		76: [
			0,
			.68333,
			0,
			0,
			.625
		],
		77: [
			0,
			.68333,
			0,
			0,
			.91667
		],
		78: [
			0,
			.68333,
			0,
			0,
			.75
		],
		79: [
			0,
			.68333,
			0,
			0,
			.77778
		],
		80: [
			0,
			.68333,
			0,
			0,
			.68056
		],
		81: [
			.19444,
			.68333,
			0,
			0,
			.77778
		],
		82: [
			0,
			.68333,
			0,
			0,
			.73611
		],
		83: [
			0,
			.68333,
			0,
			0,
			.55556
		],
		84: [
			0,
			.68333,
			0,
			0,
			.72222
		],
		85: [
			0,
			.68333,
			0,
			0,
			.75
		],
		86: [
			0,
			.68333,
			.01389,
			0,
			.75
		],
		87: [
			0,
			.68333,
			.01389,
			0,
			1.02778
		],
		88: [
			0,
			.68333,
			0,
			0,
			.75
		],
		89: [
			0,
			.68333,
			.025,
			0,
			.75
		],
		90: [
			0,
			.68333,
			0,
			0,
			.61111
		],
		91: [
			.25,
			.75,
			0,
			0,
			.27778
		],
		92: [
			.25,
			.75,
			0,
			0,
			.5
		],
		93: [
			.25,
			.75,
			0,
			0,
			.27778
		],
		94: [
			0,
			.69444,
			0,
			0,
			.5
		],
		95: [
			.31,
			.12056,
			.02778,
			0,
			.5
		],
		97: [
			0,
			.43056,
			0,
			0,
			.5
		],
		98: [
			0,
			.69444,
			0,
			0,
			.55556
		],
		99: [
			0,
			.43056,
			0,
			0,
			.44445
		],
		100: [
			0,
			.69444,
			0,
			0,
			.55556
		],
		101: [
			0,
			.43056,
			0,
			0,
			.44445
		],
		102: [
			0,
			.69444,
			.07778,
			0,
			.30556
		],
		103: [
			.19444,
			.43056,
			.01389,
			0,
			.5
		],
		104: [
			0,
			.69444,
			0,
			0,
			.55556
		],
		105: [
			0,
			.66786,
			0,
			0,
			.27778
		],
		106: [
			.19444,
			.66786,
			0,
			0,
			.30556
		],
		107: [
			0,
			.69444,
			0,
			0,
			.52778
		],
		108: [
			0,
			.69444,
			0,
			0,
			.27778
		],
		109: [
			0,
			.43056,
			0,
			0,
			.83334
		],
		110: [
			0,
			.43056,
			0,
			0,
			.55556
		],
		111: [
			0,
			.43056,
			0,
			0,
			.5
		],
		112: [
			.19444,
			.43056,
			0,
			0,
			.55556
		],
		113: [
			.19444,
			.43056,
			0,
			0,
			.52778
		],
		114: [
			0,
			.43056,
			0,
			0,
			.39167
		],
		115: [
			0,
			.43056,
			0,
			0,
			.39445
		],
		116: [
			0,
			.61508,
			0,
			0,
			.38889
		],
		117: [
			0,
			.43056,
			0,
			0,
			.55556
		],
		118: [
			0,
			.43056,
			.01389,
			0,
			.52778
		],
		119: [
			0,
			.43056,
			.01389,
			0,
			.72222
		],
		120: [
			0,
			.43056,
			0,
			0,
			.52778
		],
		121: [
			.19444,
			.43056,
			.01389,
			0,
			.52778
		],
		122: [
			0,
			.43056,
			0,
			0,
			.44445
		],
		123: [
			.25,
			.75,
			0,
			0,
			.5
		],
		124: [
			.25,
			.75,
			0,
			0,
			.27778
		],
		125: [
			.25,
			.75,
			0,
			0,
			.5
		],
		126: [
			.35,
			.31786,
			0,
			0,
			.5
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		163: [
			0,
			.69444,
			0,
			0,
			.76909
		],
		167: [
			.19444,
			.69444,
			0,
			0,
			.44445
		],
		168: [
			0,
			.66786,
			0,
			0,
			.5
		],
		172: [
			0,
			.43056,
			0,
			0,
			.66667
		],
		176: [
			0,
			.69444,
			0,
			0,
			.75
		],
		177: [
			.08333,
			.58333,
			0,
			0,
			.77778
		],
		182: [
			.19444,
			.69444,
			0,
			0,
			.61111
		],
		184: [
			.17014,
			0,
			0,
			0,
			.44445
		],
		198: [
			0,
			.68333,
			0,
			0,
			.90278
		],
		215: [
			.08333,
			.58333,
			0,
			0,
			.77778
		],
		216: [
			.04861,
			.73194,
			0,
			0,
			.77778
		],
		223: [
			0,
			.69444,
			0,
			0,
			.5
		],
		230: [
			0,
			.43056,
			0,
			0,
			.72222
		],
		247: [
			.08333,
			.58333,
			0,
			0,
			.77778
		],
		248: [
			.09722,
			.52778,
			0,
			0,
			.5
		],
		305: [
			0,
			.43056,
			0,
			0,
			.27778
		],
		338: [
			0,
			.68333,
			0,
			0,
			1.01389
		],
		339: [
			0,
			.43056,
			0,
			0,
			.77778
		],
		567: [
			.19444,
			.43056,
			0,
			0,
			.30556
		],
		710: [
			0,
			.69444,
			0,
			0,
			.5
		],
		711: [
			0,
			.62847,
			0,
			0,
			.5
		],
		713: [
			0,
			.56778,
			0,
			0,
			.5
		],
		714: [
			0,
			.69444,
			0,
			0,
			.5
		],
		715: [
			0,
			.69444,
			0,
			0,
			.5
		],
		728: [
			0,
			.69444,
			0,
			0,
			.5
		],
		729: [
			0,
			.66786,
			0,
			0,
			.27778
		],
		730: [
			0,
			.69444,
			0,
			0,
			.75
		],
		732: [
			0,
			.66786,
			0,
			0,
			.5
		],
		733: [
			0,
			.69444,
			0,
			0,
			.5
		],
		915: [
			0,
			.68333,
			0,
			0,
			.625
		],
		916: [
			0,
			.68333,
			0,
			0,
			.83334
		],
		920: [
			0,
			.68333,
			0,
			0,
			.77778
		],
		923: [
			0,
			.68333,
			0,
			0,
			.69445
		],
		926: [
			0,
			.68333,
			0,
			0,
			.66667
		],
		928: [
			0,
			.68333,
			0,
			0,
			.75
		],
		931: [
			0,
			.68333,
			0,
			0,
			.72222
		],
		933: [
			0,
			.68333,
			0,
			0,
			.77778
		],
		934: [
			0,
			.68333,
			0,
			0,
			.72222
		],
		936: [
			0,
			.68333,
			0,
			0,
			.77778
		],
		937: [
			0,
			.68333,
			0,
			0,
			.72222
		],
		8211: [
			0,
			.43056,
			.02778,
			0,
			.5
		],
		8212: [
			0,
			.43056,
			.02778,
			0,
			1
		],
		8216: [
			0,
			.69444,
			0,
			0,
			.27778
		],
		8217: [
			0,
			.69444,
			0,
			0,
			.27778
		],
		8220: [
			0,
			.69444,
			0,
			0,
			.5
		],
		8221: [
			0,
			.69444,
			0,
			0,
			.5
		],
		8224: [
			.19444,
			.69444,
			0,
			0,
			.44445
		],
		8225: [
			.19444,
			.69444,
			0,
			0,
			.44445
		],
		8230: [
			0,
			.123,
			0,
			0,
			1.172
		],
		8242: [
			0,
			.55556,
			0,
			0,
			.275
		],
		8407: [
			0,
			.71444,
			.15382,
			0,
			.5
		],
		8463: [
			0,
			.68889,
			0,
			0,
			.54028
		],
		8465: [
			0,
			.69444,
			0,
			0,
			.72222
		],
		8467: [
			0,
			.69444,
			0,
			.11111,
			.41667
		],
		8472: [
			.19444,
			.43056,
			0,
			.11111,
			.63646
		],
		8476: [
			0,
			.69444,
			0,
			0,
			.72222
		],
		8501: [
			0,
			.69444,
			0,
			0,
			.61111
		],
		8592: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8593: [
			.19444,
			.69444,
			0,
			0,
			.5
		],
		8594: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8595: [
			.19444,
			.69444,
			0,
			0,
			.5
		],
		8596: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8597: [
			.25,
			.75,
			0,
			0,
			.5
		],
		8598: [
			.19444,
			.69444,
			0,
			0,
			1
		],
		8599: [
			.19444,
			.69444,
			0,
			0,
			1
		],
		8600: [
			.19444,
			.69444,
			0,
			0,
			1
		],
		8601: [
			.19444,
			.69444,
			0,
			0,
			1
		],
		8614: [
			.011,
			.511,
			0,
			0,
			1
		],
		8617: [
			.011,
			.511,
			0,
			0,
			1.126
		],
		8618: [
			.011,
			.511,
			0,
			0,
			1.126
		],
		8636: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8637: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8640: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8641: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8652: [
			.011,
			.671,
			0,
			0,
			1
		],
		8656: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8657: [
			.19444,
			.69444,
			0,
			0,
			.61111
		],
		8658: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8659: [
			.19444,
			.69444,
			0,
			0,
			.61111
		],
		8660: [
			-.13313,
			.36687,
			0,
			0,
			1
		],
		8661: [
			.25,
			.75,
			0,
			0,
			.61111
		],
		8704: [
			0,
			.69444,
			0,
			0,
			.55556
		],
		8706: [
			0,
			.69444,
			.05556,
			.08334,
			.5309
		],
		8707: [
			0,
			.69444,
			0,
			0,
			.55556
		],
		8709: [
			.05556,
			.75,
			0,
			0,
			.5
		],
		8711: [
			0,
			.68333,
			0,
			0,
			.83334
		],
		8712: [
			.0391,
			.5391,
			0,
			0,
			.66667
		],
		8715: [
			.0391,
			.5391,
			0,
			0,
			.66667
		],
		8722: [
			.08333,
			.58333,
			0,
			0,
			.77778
		],
		8723: [
			.08333,
			.58333,
			0,
			0,
			.77778
		],
		8725: [
			.25,
			.75,
			0,
			0,
			.5
		],
		8726: [
			.25,
			.75,
			0,
			0,
			.5
		],
		8727: [
			-.03472,
			.46528,
			0,
			0,
			.5
		],
		8728: [
			-.05555,
			.44445,
			0,
			0,
			.5
		],
		8729: [
			-.05555,
			.44445,
			0,
			0,
			.5
		],
		8730: [
			.2,
			.8,
			0,
			0,
			.83334
		],
		8733: [
			0,
			.43056,
			0,
			0,
			.77778
		],
		8734: [
			0,
			.43056,
			0,
			0,
			1
		],
		8736: [
			0,
			.69224,
			0,
			0,
			.72222
		],
		8739: [
			.25,
			.75,
			0,
			0,
			.27778
		],
		8741: [
			.25,
			.75,
			0,
			0,
			.5
		],
		8743: [
			0,
			.55556,
			0,
			0,
			.66667
		],
		8744: [
			0,
			.55556,
			0,
			0,
			.66667
		],
		8745: [
			0,
			.55556,
			0,
			0,
			.66667
		],
		8746: [
			0,
			.55556,
			0,
			0,
			.66667
		],
		8747: [
			.19444,
			.69444,
			.11111,
			0,
			.41667
		],
		8764: [
			-.13313,
			.36687,
			0,
			0,
			.77778
		],
		8768: [
			.19444,
			.69444,
			0,
			0,
			.27778
		],
		8771: [
			-.03625,
			.46375,
			0,
			0,
			.77778
		],
		8773: [
			-.022,
			.589,
			0,
			0,
			.778
		],
		8776: [
			-.01688,
			.48312,
			0,
			0,
			.77778
		],
		8781: [
			-.03625,
			.46375,
			0,
			0,
			.77778
		],
		8784: [
			-.133,
			.673,
			0,
			0,
			.778
		],
		8801: [
			-.03625,
			.46375,
			0,
			0,
			.77778
		],
		8804: [
			.13597,
			.63597,
			0,
			0,
			.77778
		],
		8805: [
			.13597,
			.63597,
			0,
			0,
			.77778
		],
		8810: [
			.0391,
			.5391,
			0,
			0,
			1
		],
		8811: [
			.0391,
			.5391,
			0,
			0,
			1
		],
		8826: [
			.0391,
			.5391,
			0,
			0,
			.77778
		],
		8827: [
			.0391,
			.5391,
			0,
			0,
			.77778
		],
		8834: [
			.0391,
			.5391,
			0,
			0,
			.77778
		],
		8835: [
			.0391,
			.5391,
			0,
			0,
			.77778
		],
		8838: [
			.13597,
			.63597,
			0,
			0,
			.77778
		],
		8839: [
			.13597,
			.63597,
			0,
			0,
			.77778
		],
		8846: [
			0,
			.55556,
			0,
			0,
			.66667
		],
		8849: [
			.13597,
			.63597,
			0,
			0,
			.77778
		],
		8850: [
			.13597,
			.63597,
			0,
			0,
			.77778
		],
		8851: [
			0,
			.55556,
			0,
			0,
			.66667
		],
		8852: [
			0,
			.55556,
			0,
			0,
			.66667
		],
		8853: [
			.08333,
			.58333,
			0,
			0,
			.77778
		],
		8854: [
			.08333,
			.58333,
			0,
			0,
			.77778
		],
		8855: [
			.08333,
			.58333,
			0,
			0,
			.77778
		],
		8856: [
			.08333,
			.58333,
			0,
			0,
			.77778
		],
		8857: [
			.08333,
			.58333,
			0,
			0,
			.77778
		],
		8866: [
			0,
			.69444,
			0,
			0,
			.61111
		],
		8867: [
			0,
			.69444,
			0,
			0,
			.61111
		],
		8868: [
			0,
			.69444,
			0,
			0,
			.77778
		],
		8869: [
			0,
			.69444,
			0,
			0,
			.77778
		],
		8872: [
			.249,
			.75,
			0,
			0,
			.867
		],
		8900: [
			-.05555,
			.44445,
			0,
			0,
			.5
		],
		8901: [
			-.05555,
			.44445,
			0,
			0,
			.27778
		],
		8902: [
			-.03472,
			.46528,
			0,
			0,
			.5
		],
		8904: [
			.005,
			.505,
			0,
			0,
			.9
		],
		8942: [
			.03,
			.903,
			0,
			0,
			.278
		],
		8943: [
			-.19,
			.313,
			0,
			0,
			1.172
		],
		8945: [
			-.1,
			.823,
			0,
			0,
			1.282
		],
		8968: [
			.25,
			.75,
			0,
			0,
			.44445
		],
		8969: [
			.25,
			.75,
			0,
			0,
			.44445
		],
		8970: [
			.25,
			.75,
			0,
			0,
			.44445
		],
		8971: [
			.25,
			.75,
			0,
			0,
			.44445
		],
		8994: [
			-.14236,
			.35764,
			0,
			0,
			1
		],
		8995: [
			-.14236,
			.35764,
			0,
			0,
			1
		],
		9136: [
			.244,
			.744,
			0,
			0,
			.412
		],
		9137: [
			.244,
			.745,
			0,
			0,
			.412
		],
		9651: [
			.19444,
			.69444,
			0,
			0,
			.88889
		],
		9657: [
			-.03472,
			.46528,
			0,
			0,
			.5
		],
		9661: [
			.19444,
			.69444,
			0,
			0,
			.88889
		],
		9667: [
			-.03472,
			.46528,
			0,
			0,
			.5
		],
		9711: [
			.19444,
			.69444,
			0,
			0,
			1
		],
		9824: [
			.12963,
			.69444,
			0,
			0,
			.77778
		],
		9825: [
			.12963,
			.69444,
			0,
			0,
			.77778
		],
		9826: [
			.12963,
			.69444,
			0,
			0,
			.77778
		],
		9827: [
			.12963,
			.69444,
			0,
			0,
			.77778
		],
		9837: [
			0,
			.75,
			0,
			0,
			.38889
		],
		9838: [
			.19444,
			.69444,
			0,
			0,
			.38889
		],
		9839: [
			.19444,
			.69444,
			0,
			0,
			.38889
		],
		10216: [
			.25,
			.75,
			0,
			0,
			.38889
		],
		10217: [
			.25,
			.75,
			0,
			0,
			.38889
		],
		10222: [
			.244,
			.744,
			0,
			0,
			.412
		],
		10223: [
			.244,
			.745,
			0,
			0,
			.412
		],
		10229: [
			.011,
			.511,
			0,
			0,
			1.609
		],
		10230: [
			.011,
			.511,
			0,
			0,
			1.638
		],
		10231: [
			.011,
			.511,
			0,
			0,
			1.859
		],
		10232: [
			.024,
			.525,
			0,
			0,
			1.609
		],
		10233: [
			.024,
			.525,
			0,
			0,
			1.638
		],
		10234: [
			.024,
			.525,
			0,
			0,
			1.858
		],
		10236: [
			.011,
			.511,
			0,
			0,
			1.638
		],
		10815: [
			0,
			.68333,
			0,
			0,
			.75
		],
		10927: [
			.13597,
			.63597,
			0,
			0,
			.77778
		],
		10928: [
			.13597,
			.63597,
			0,
			0,
			.77778
		],
		57376: [
			.19444,
			.69444,
			0,
			0,
			0
		]
	},
	"Math-BoldItalic": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		48: [
			0,
			.44444,
			0,
			0,
			.575
		],
		49: [
			0,
			.44444,
			0,
			0,
			.575
		],
		50: [
			0,
			.44444,
			0,
			0,
			.575
		],
		51: [
			.19444,
			.44444,
			0,
			0,
			.575
		],
		52: [
			.19444,
			.44444,
			0,
			0,
			.575
		],
		53: [
			.19444,
			.44444,
			0,
			0,
			.575
		],
		54: [
			0,
			.64444,
			0,
			0,
			.575
		],
		55: [
			.19444,
			.44444,
			0,
			0,
			.575
		],
		56: [
			0,
			.64444,
			0,
			0,
			.575
		],
		57: [
			.19444,
			.44444,
			0,
			0,
			.575
		],
		65: [
			0,
			.68611,
			0,
			0,
			.86944
		],
		66: [
			0,
			.68611,
			.04835,
			0,
			.8664
		],
		67: [
			0,
			.68611,
			.06979,
			0,
			.81694
		],
		68: [
			0,
			.68611,
			.03194,
			0,
			.93812
		],
		69: [
			0,
			.68611,
			.05451,
			0,
			.81007
		],
		70: [
			0,
			.68611,
			.15972,
			0,
			.68889
		],
		71: [
			0,
			.68611,
			0,
			0,
			.88673
		],
		72: [
			0,
			.68611,
			.08229,
			0,
			.98229
		],
		73: [
			0,
			.68611,
			.07778,
			0,
			.51111
		],
		74: [
			0,
			.68611,
			.10069,
			0,
			.63125
		],
		75: [
			0,
			.68611,
			.06979,
			0,
			.97118
		],
		76: [
			0,
			.68611,
			0,
			0,
			.75555
		],
		77: [
			0,
			.68611,
			.11424,
			0,
			1.14201
		],
		78: [
			0,
			.68611,
			.11424,
			0,
			.95034
		],
		79: [
			0,
			.68611,
			.03194,
			0,
			.83666
		],
		80: [
			0,
			.68611,
			.15972,
			0,
			.72309
		],
		81: [
			.19444,
			.68611,
			0,
			0,
			.86861
		],
		82: [
			0,
			.68611,
			.00421,
			0,
			.87235
		],
		83: [
			0,
			.68611,
			.05382,
			0,
			.69271
		],
		84: [
			0,
			.68611,
			.15972,
			0,
			.63663
		],
		85: [
			0,
			.68611,
			.11424,
			0,
			.80027
		],
		86: [
			0,
			.68611,
			.25555,
			0,
			.67778
		],
		87: [
			0,
			.68611,
			.15972,
			0,
			1.09305
		],
		88: [
			0,
			.68611,
			.07778,
			0,
			.94722
		],
		89: [
			0,
			.68611,
			.25555,
			0,
			.67458
		],
		90: [
			0,
			.68611,
			.06979,
			0,
			.77257
		],
		97: [
			0,
			.44444,
			0,
			0,
			.63287
		],
		98: [
			0,
			.69444,
			0,
			0,
			.52083
		],
		99: [
			0,
			.44444,
			0,
			0,
			.51342
		],
		100: [
			0,
			.69444,
			0,
			0,
			.60972
		],
		101: [
			0,
			.44444,
			0,
			0,
			.55361
		],
		102: [
			.19444,
			.69444,
			.11042,
			0,
			.56806
		],
		103: [
			.19444,
			.44444,
			.03704,
			0,
			.5449
		],
		104: [
			0,
			.69444,
			0,
			0,
			.66759
		],
		105: [
			0,
			.69326,
			0,
			0,
			.4048
		],
		106: [
			.19444,
			.69326,
			.0622,
			0,
			.47083
		],
		107: [
			0,
			.69444,
			.01852,
			0,
			.6037
		],
		108: [
			0,
			.69444,
			.0088,
			0,
			.34815
		],
		109: [
			0,
			.44444,
			0,
			0,
			1.0324
		],
		110: [
			0,
			.44444,
			0,
			0,
			.71296
		],
		111: [
			0,
			.44444,
			0,
			0,
			.58472
		],
		112: [
			.19444,
			.44444,
			0,
			0,
			.60092
		],
		113: [
			.19444,
			.44444,
			.03704,
			0,
			.54213
		],
		114: [
			0,
			.44444,
			.03194,
			0,
			.5287
		],
		115: [
			0,
			.44444,
			0,
			0,
			.53125
		],
		116: [
			0,
			.63492,
			0,
			0,
			.41528
		],
		117: [
			0,
			.44444,
			0,
			0,
			.68102
		],
		118: [
			0,
			.44444,
			.03704,
			0,
			.56666
		],
		119: [
			0,
			.44444,
			.02778,
			0,
			.83148
		],
		120: [
			0,
			.44444,
			0,
			0,
			.65903
		],
		121: [
			.19444,
			.44444,
			.03704,
			0,
			.59028
		],
		122: [
			0,
			.44444,
			.04213,
			0,
			.55509
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		915: [
			0,
			.68611,
			.15972,
			0,
			.65694
		],
		916: [
			0,
			.68611,
			0,
			0,
			.95833
		],
		920: [
			0,
			.68611,
			.03194,
			0,
			.86722
		],
		923: [
			0,
			.68611,
			0,
			0,
			.80555
		],
		926: [
			0,
			.68611,
			.07458,
			0,
			.84125
		],
		928: [
			0,
			.68611,
			.08229,
			0,
			.98229
		],
		931: [
			0,
			.68611,
			.05451,
			0,
			.88507
		],
		933: [
			0,
			.68611,
			.15972,
			0,
			.67083
		],
		934: [
			0,
			.68611,
			0,
			0,
			.76666
		],
		936: [
			0,
			.68611,
			.11653,
			0,
			.71402
		],
		937: [
			0,
			.68611,
			.04835,
			0,
			.8789
		],
		945: [
			0,
			.44444,
			0,
			0,
			.76064
		],
		946: [
			.19444,
			.69444,
			.03403,
			0,
			.65972
		],
		947: [
			.19444,
			.44444,
			.06389,
			0,
			.59003
		],
		948: [
			0,
			.69444,
			.03819,
			0,
			.52222
		],
		949: [
			0,
			.44444,
			0,
			0,
			.52882
		],
		950: [
			.19444,
			.69444,
			.06215,
			0,
			.50833
		],
		951: [
			.19444,
			.44444,
			.03704,
			0,
			.6
		],
		952: [
			0,
			.69444,
			.03194,
			0,
			.5618
		],
		953: [
			0,
			.44444,
			0,
			0,
			.41204
		],
		954: [
			0,
			.44444,
			0,
			0,
			.66759
		],
		955: [
			0,
			.69444,
			0,
			0,
			.67083
		],
		956: [
			.19444,
			.44444,
			0,
			0,
			.70787
		],
		957: [
			0,
			.44444,
			.06898,
			0,
			.57685
		],
		958: [
			.19444,
			.69444,
			.03021,
			0,
			.50833
		],
		959: [
			0,
			.44444,
			0,
			0,
			.58472
		],
		960: [
			0,
			.44444,
			.03704,
			0,
			.68241
		],
		961: [
			.19444,
			.44444,
			0,
			0,
			.6118
		],
		962: [
			.09722,
			.44444,
			.07917,
			0,
			.42361
		],
		963: [
			0,
			.44444,
			.03704,
			0,
			.68588
		],
		964: [
			0,
			.44444,
			.13472,
			0,
			.52083
		],
		965: [
			0,
			.44444,
			.03704,
			0,
			.63055
		],
		966: [
			.19444,
			.44444,
			0,
			0,
			.74722
		],
		967: [
			.19444,
			.44444,
			0,
			0,
			.71805
		],
		968: [
			.19444,
			.69444,
			.03704,
			0,
			.75833
		],
		969: [
			0,
			.44444,
			.03704,
			0,
			.71782
		],
		977: [
			0,
			.69444,
			0,
			0,
			.69155
		],
		981: [
			.19444,
			.69444,
			0,
			0,
			.7125
		],
		982: [
			0,
			.44444,
			.03194,
			0,
			.975
		],
		1009: [
			.19444,
			.44444,
			0,
			0,
			.6118
		],
		1013: [
			0,
			.44444,
			0,
			0,
			.48333
		],
		57649: [
			0,
			.44444,
			0,
			0,
			.39352
		],
		57911: [
			.19444,
			.44444,
			0,
			0,
			.43889
		]
	},
	"Math-Italic": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		48: [
			0,
			.43056,
			0,
			0,
			.5
		],
		49: [
			0,
			.43056,
			0,
			0,
			.5
		],
		50: [
			0,
			.43056,
			0,
			0,
			.5
		],
		51: [
			.19444,
			.43056,
			0,
			0,
			.5
		],
		52: [
			.19444,
			.43056,
			0,
			0,
			.5
		],
		53: [
			.19444,
			.43056,
			0,
			0,
			.5
		],
		54: [
			0,
			.64444,
			0,
			0,
			.5
		],
		55: [
			.19444,
			.43056,
			0,
			0,
			.5
		],
		56: [
			0,
			.64444,
			0,
			0,
			.5
		],
		57: [
			.19444,
			.43056,
			0,
			0,
			.5
		],
		65: [
			0,
			.68333,
			0,
			.13889,
			.75
		],
		66: [
			0,
			.68333,
			.05017,
			.08334,
			.75851
		],
		67: [
			0,
			.68333,
			.07153,
			.08334,
			.71472
		],
		68: [
			0,
			.68333,
			.02778,
			.05556,
			.82792
		],
		69: [
			0,
			.68333,
			.05764,
			.08334,
			.7382
		],
		70: [
			0,
			.68333,
			.13889,
			.08334,
			.64306
		],
		71: [
			0,
			.68333,
			0,
			.08334,
			.78625
		],
		72: [
			0,
			.68333,
			.08125,
			.05556,
			.83125
		],
		73: [
			0,
			.68333,
			.07847,
			.11111,
			.43958
		],
		74: [
			0,
			.68333,
			.09618,
			.16667,
			.55451
		],
		75: [
			0,
			.68333,
			.07153,
			.05556,
			.84931
		],
		76: [
			0,
			.68333,
			0,
			.02778,
			.68056
		],
		77: [
			0,
			.68333,
			.10903,
			.08334,
			.97014
		],
		78: [
			0,
			.68333,
			.10903,
			.08334,
			.80347
		],
		79: [
			0,
			.68333,
			.02778,
			.08334,
			.76278
		],
		80: [
			0,
			.68333,
			.13889,
			.08334,
			.64201
		],
		81: [
			.19444,
			.68333,
			0,
			.08334,
			.79056
		],
		82: [
			0,
			.68333,
			.00773,
			.08334,
			.75929
		],
		83: [
			0,
			.68333,
			.05764,
			.08334,
			.6132
		],
		84: [
			0,
			.68333,
			.13889,
			.08334,
			.58438
		],
		85: [
			0,
			.68333,
			.10903,
			.02778,
			.68278
		],
		86: [
			0,
			.68333,
			.22222,
			0,
			.58333
		],
		87: [
			0,
			.68333,
			.13889,
			0,
			.94445
		],
		88: [
			0,
			.68333,
			.07847,
			.08334,
			.82847
		],
		89: [
			0,
			.68333,
			.22222,
			0,
			.58056
		],
		90: [
			0,
			.68333,
			.07153,
			.08334,
			.68264
		],
		97: [
			0,
			.43056,
			0,
			0,
			.52859
		],
		98: [
			0,
			.69444,
			0,
			0,
			.42917
		],
		99: [
			0,
			.43056,
			0,
			.05556,
			.43276
		],
		100: [
			0,
			.69444,
			0,
			.16667,
			.52049
		],
		101: [
			0,
			.43056,
			0,
			.05556,
			.46563
		],
		102: [
			.19444,
			.69444,
			.10764,
			.16667,
			.48959
		],
		103: [
			.19444,
			.43056,
			.03588,
			.02778,
			.47697
		],
		104: [
			0,
			.69444,
			0,
			0,
			.57616
		],
		105: [
			0,
			.65952,
			0,
			0,
			.34451
		],
		106: [
			.19444,
			.65952,
			.05724,
			0,
			.41181
		],
		107: [
			0,
			.69444,
			.03148,
			0,
			.5206
		],
		108: [
			0,
			.69444,
			.01968,
			.08334,
			.29838
		],
		109: [
			0,
			.43056,
			0,
			0,
			.87801
		],
		110: [
			0,
			.43056,
			0,
			0,
			.60023
		],
		111: [
			0,
			.43056,
			0,
			.05556,
			.48472
		],
		112: [
			.19444,
			.43056,
			0,
			.08334,
			.50313
		],
		113: [
			.19444,
			.43056,
			.03588,
			.08334,
			.44641
		],
		114: [
			0,
			.43056,
			.02778,
			.05556,
			.45116
		],
		115: [
			0,
			.43056,
			0,
			.05556,
			.46875
		],
		116: [
			0,
			.61508,
			0,
			.08334,
			.36111
		],
		117: [
			0,
			.43056,
			0,
			.02778,
			.57246
		],
		118: [
			0,
			.43056,
			.03588,
			.02778,
			.48472
		],
		119: [
			0,
			.43056,
			.02691,
			.08334,
			.71592
		],
		120: [
			0,
			.43056,
			0,
			.02778,
			.57153
		],
		121: [
			.19444,
			.43056,
			.03588,
			.05556,
			.49028
		],
		122: [
			0,
			.43056,
			.04398,
			.05556,
			.46505
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		915: [
			0,
			.68333,
			.13889,
			.08334,
			.61528
		],
		916: [
			0,
			.68333,
			0,
			.16667,
			.83334
		],
		920: [
			0,
			.68333,
			.02778,
			.08334,
			.76278
		],
		923: [
			0,
			.68333,
			0,
			.16667,
			.69445
		],
		926: [
			0,
			.68333,
			.07569,
			.08334,
			.74236
		],
		928: [
			0,
			.68333,
			.08125,
			.05556,
			.83125
		],
		931: [
			0,
			.68333,
			.05764,
			.08334,
			.77986
		],
		933: [
			0,
			.68333,
			.13889,
			.05556,
			.58333
		],
		934: [
			0,
			.68333,
			0,
			.08334,
			.66667
		],
		936: [
			0,
			.68333,
			.11,
			.05556,
			.61222
		],
		937: [
			0,
			.68333,
			.05017,
			.08334,
			.7724
		],
		945: [
			0,
			.43056,
			.0037,
			.02778,
			.6397
		],
		946: [
			.19444,
			.69444,
			.05278,
			.08334,
			.56563
		],
		947: [
			.19444,
			.43056,
			.05556,
			0,
			.51773
		],
		948: [
			0,
			.69444,
			.03785,
			.05556,
			.44444
		],
		949: [
			0,
			.43056,
			0,
			.08334,
			.46632
		],
		950: [
			.19444,
			.69444,
			.07378,
			.08334,
			.4375
		],
		951: [
			.19444,
			.43056,
			.03588,
			.05556,
			.49653
		],
		952: [
			0,
			.69444,
			.02778,
			.08334,
			.46944
		],
		953: [
			0,
			.43056,
			0,
			.05556,
			.35394
		],
		954: [
			0,
			.43056,
			0,
			0,
			.57616
		],
		955: [
			0,
			.69444,
			0,
			0,
			.58334
		],
		956: [
			.19444,
			.43056,
			0,
			.02778,
			.60255
		],
		957: [
			0,
			.43056,
			.06366,
			.02778,
			.49398
		],
		958: [
			.19444,
			.69444,
			.04601,
			.11111,
			.4375
		],
		959: [
			0,
			.43056,
			0,
			.05556,
			.48472
		],
		960: [
			0,
			.43056,
			.03588,
			0,
			.57003
		],
		961: [
			.19444,
			.43056,
			0,
			.08334,
			.51702
		],
		962: [
			.09722,
			.43056,
			.07986,
			.08334,
			.36285
		],
		963: [
			0,
			.43056,
			.03588,
			0,
			.57141
		],
		964: [
			0,
			.43056,
			.1132,
			.02778,
			.43715
		],
		965: [
			0,
			.43056,
			.03588,
			.02778,
			.54028
		],
		966: [
			.19444,
			.43056,
			0,
			.08334,
			.65417
		],
		967: [
			.19444,
			.43056,
			0,
			.05556,
			.62569
		],
		968: [
			.19444,
			.69444,
			.03588,
			.11111,
			.65139
		],
		969: [
			0,
			.43056,
			.03588,
			0,
			.62245
		],
		977: [
			0,
			.69444,
			0,
			.08334,
			.59144
		],
		981: [
			.19444,
			.69444,
			0,
			.08334,
			.59583
		],
		982: [
			0,
			.43056,
			.02778,
			0,
			.82813
		],
		1009: [
			.19444,
			.43056,
			0,
			.08334,
			.51702
		],
		1013: [
			0,
			.43056,
			0,
			.05556,
			.4059
		],
		57649: [
			0,
			.43056,
			0,
			.02778,
			.32246
		],
		57911: [
			.19444,
			.43056,
			0,
			.08334,
			.38403
		]
	},
	"SansSerif-Bold": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		33: [
			0,
			.69444,
			0,
			0,
			.36667
		],
		34: [
			0,
			.69444,
			0,
			0,
			.55834
		],
		35: [
			.19444,
			.69444,
			0,
			0,
			.91667
		],
		36: [
			.05556,
			.75,
			0,
			0,
			.55
		],
		37: [
			.05556,
			.75,
			0,
			0,
			1.02912
		],
		38: [
			0,
			.69444,
			0,
			0,
			.83056
		],
		39: [
			0,
			.69444,
			0,
			0,
			.30556
		],
		40: [
			.25,
			.75,
			0,
			0,
			.42778
		],
		41: [
			.25,
			.75,
			0,
			0,
			.42778
		],
		42: [
			0,
			.75,
			0,
			0,
			.55
		],
		43: [
			.11667,
			.61667,
			0,
			0,
			.85556
		],
		44: [
			.10556,
			.13056,
			0,
			0,
			.30556
		],
		45: [
			0,
			.45833,
			0,
			0,
			.36667
		],
		46: [
			0,
			.13056,
			0,
			0,
			.30556
		],
		47: [
			.25,
			.75,
			0,
			0,
			.55
		],
		48: [
			0,
			.69444,
			0,
			0,
			.55
		],
		49: [
			0,
			.69444,
			0,
			0,
			.55
		],
		50: [
			0,
			.69444,
			0,
			0,
			.55
		],
		51: [
			0,
			.69444,
			0,
			0,
			.55
		],
		52: [
			0,
			.69444,
			0,
			0,
			.55
		],
		53: [
			0,
			.69444,
			0,
			0,
			.55
		],
		54: [
			0,
			.69444,
			0,
			0,
			.55
		],
		55: [
			0,
			.69444,
			0,
			0,
			.55
		],
		56: [
			0,
			.69444,
			0,
			0,
			.55
		],
		57: [
			0,
			.69444,
			0,
			0,
			.55
		],
		58: [
			0,
			.45833,
			0,
			0,
			.30556
		],
		59: [
			.10556,
			.45833,
			0,
			0,
			.30556
		],
		61: [
			-.09375,
			.40625,
			0,
			0,
			.85556
		],
		63: [
			0,
			.69444,
			0,
			0,
			.51945
		],
		64: [
			0,
			.69444,
			0,
			0,
			.73334
		],
		65: [
			0,
			.69444,
			0,
			0,
			.73334
		],
		66: [
			0,
			.69444,
			0,
			0,
			.73334
		],
		67: [
			0,
			.69444,
			0,
			0,
			.70278
		],
		68: [
			0,
			.69444,
			0,
			0,
			.79445
		],
		69: [
			0,
			.69444,
			0,
			0,
			.64167
		],
		70: [
			0,
			.69444,
			0,
			0,
			.61111
		],
		71: [
			0,
			.69444,
			0,
			0,
			.73334
		],
		72: [
			0,
			.69444,
			0,
			0,
			.79445
		],
		73: [
			0,
			.69444,
			0,
			0,
			.33056
		],
		74: [
			0,
			.69444,
			0,
			0,
			.51945
		],
		75: [
			0,
			.69444,
			0,
			0,
			.76389
		],
		76: [
			0,
			.69444,
			0,
			0,
			.58056
		],
		77: [
			0,
			.69444,
			0,
			0,
			.97778
		],
		78: [
			0,
			.69444,
			0,
			0,
			.79445
		],
		79: [
			0,
			.69444,
			0,
			0,
			.79445
		],
		80: [
			0,
			.69444,
			0,
			0,
			.70278
		],
		81: [
			.10556,
			.69444,
			0,
			0,
			.79445
		],
		82: [
			0,
			.69444,
			0,
			0,
			.70278
		],
		83: [
			0,
			.69444,
			0,
			0,
			.61111
		],
		84: [
			0,
			.69444,
			0,
			0,
			.73334
		],
		85: [
			0,
			.69444,
			0,
			0,
			.76389
		],
		86: [
			0,
			.69444,
			.01528,
			0,
			.73334
		],
		87: [
			0,
			.69444,
			.01528,
			0,
			1.03889
		],
		88: [
			0,
			.69444,
			0,
			0,
			.73334
		],
		89: [
			0,
			.69444,
			.0275,
			0,
			.73334
		],
		90: [
			0,
			.69444,
			0,
			0,
			.67223
		],
		91: [
			.25,
			.75,
			0,
			0,
			.34306
		],
		93: [
			.25,
			.75,
			0,
			0,
			.34306
		],
		94: [
			0,
			.69444,
			0,
			0,
			.55
		],
		95: [
			.35,
			.10833,
			.03056,
			0,
			.55
		],
		97: [
			0,
			.45833,
			0,
			0,
			.525
		],
		98: [
			0,
			.69444,
			0,
			0,
			.56111
		],
		99: [
			0,
			.45833,
			0,
			0,
			.48889
		],
		100: [
			0,
			.69444,
			0,
			0,
			.56111
		],
		101: [
			0,
			.45833,
			0,
			0,
			.51111
		],
		102: [
			0,
			.69444,
			.07639,
			0,
			.33611
		],
		103: [
			.19444,
			.45833,
			.01528,
			0,
			.55
		],
		104: [
			0,
			.69444,
			0,
			0,
			.56111
		],
		105: [
			0,
			.69444,
			0,
			0,
			.25556
		],
		106: [
			.19444,
			.69444,
			0,
			0,
			.28611
		],
		107: [
			0,
			.69444,
			0,
			0,
			.53056
		],
		108: [
			0,
			.69444,
			0,
			0,
			.25556
		],
		109: [
			0,
			.45833,
			0,
			0,
			.86667
		],
		110: [
			0,
			.45833,
			0,
			0,
			.56111
		],
		111: [
			0,
			.45833,
			0,
			0,
			.55
		],
		112: [
			.19444,
			.45833,
			0,
			0,
			.56111
		],
		113: [
			.19444,
			.45833,
			0,
			0,
			.56111
		],
		114: [
			0,
			.45833,
			.01528,
			0,
			.37222
		],
		115: [
			0,
			.45833,
			0,
			0,
			.42167
		],
		116: [
			0,
			.58929,
			0,
			0,
			.40417
		],
		117: [
			0,
			.45833,
			0,
			0,
			.56111
		],
		118: [
			0,
			.45833,
			.01528,
			0,
			.5
		],
		119: [
			0,
			.45833,
			.01528,
			0,
			.74445
		],
		120: [
			0,
			.45833,
			0,
			0,
			.5
		],
		121: [
			.19444,
			.45833,
			.01528,
			0,
			.5
		],
		122: [
			0,
			.45833,
			0,
			0,
			.47639
		],
		126: [
			.35,
			.34444,
			0,
			0,
			.55
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		168: [
			0,
			.69444,
			0,
			0,
			.55
		],
		176: [
			0,
			.69444,
			0,
			0,
			.73334
		],
		180: [
			0,
			.69444,
			0,
			0,
			.55
		],
		184: [
			.17014,
			0,
			0,
			0,
			.48889
		],
		305: [
			0,
			.45833,
			0,
			0,
			.25556
		],
		567: [
			.19444,
			.45833,
			0,
			0,
			.28611
		],
		710: [
			0,
			.69444,
			0,
			0,
			.55
		],
		711: [
			0,
			.63542,
			0,
			0,
			.55
		],
		713: [
			0,
			.63778,
			0,
			0,
			.55
		],
		728: [
			0,
			.69444,
			0,
			0,
			.55
		],
		729: [
			0,
			.69444,
			0,
			0,
			.30556
		],
		730: [
			0,
			.69444,
			0,
			0,
			.73334
		],
		732: [
			0,
			.69444,
			0,
			0,
			.55
		],
		733: [
			0,
			.69444,
			0,
			0,
			.55
		],
		915: [
			0,
			.69444,
			0,
			0,
			.58056
		],
		916: [
			0,
			.69444,
			0,
			0,
			.91667
		],
		920: [
			0,
			.69444,
			0,
			0,
			.85556
		],
		923: [
			0,
			.69444,
			0,
			0,
			.67223
		],
		926: [
			0,
			.69444,
			0,
			0,
			.73334
		],
		928: [
			0,
			.69444,
			0,
			0,
			.79445
		],
		931: [
			0,
			.69444,
			0,
			0,
			.79445
		],
		933: [
			0,
			.69444,
			0,
			0,
			.85556
		],
		934: [
			0,
			.69444,
			0,
			0,
			.79445
		],
		936: [
			0,
			.69444,
			0,
			0,
			.85556
		],
		937: [
			0,
			.69444,
			0,
			0,
			.79445
		],
		8211: [
			0,
			.45833,
			.03056,
			0,
			.55
		],
		8212: [
			0,
			.45833,
			.03056,
			0,
			1.10001
		],
		8216: [
			0,
			.69444,
			0,
			0,
			.30556
		],
		8217: [
			0,
			.69444,
			0,
			0,
			.30556
		],
		8220: [
			0,
			.69444,
			0,
			0,
			.55834
		],
		8221: [
			0,
			.69444,
			0,
			0,
			.55834
		]
	},
	"SansSerif-Italic": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		33: [
			0,
			.69444,
			.05733,
			0,
			.31945
		],
		34: [
			0,
			.69444,
			.00316,
			0,
			.5
		],
		35: [
			.19444,
			.69444,
			.05087,
			0,
			.83334
		],
		36: [
			.05556,
			.75,
			.11156,
			0,
			.5
		],
		37: [
			.05556,
			.75,
			.03126,
			0,
			.83334
		],
		38: [
			0,
			.69444,
			.03058,
			0,
			.75834
		],
		39: [
			0,
			.69444,
			.07816,
			0,
			.27778
		],
		40: [
			.25,
			.75,
			.13164,
			0,
			.38889
		],
		41: [
			.25,
			.75,
			.02536,
			0,
			.38889
		],
		42: [
			0,
			.75,
			.11775,
			0,
			.5
		],
		43: [
			.08333,
			.58333,
			.02536,
			0,
			.77778
		],
		44: [
			.125,
			.08333,
			0,
			0,
			.27778
		],
		45: [
			0,
			.44444,
			.01946,
			0,
			.33333
		],
		46: [
			0,
			.08333,
			0,
			0,
			.27778
		],
		47: [
			.25,
			.75,
			.13164,
			0,
			.5
		],
		48: [
			0,
			.65556,
			.11156,
			0,
			.5
		],
		49: [
			0,
			.65556,
			.11156,
			0,
			.5
		],
		50: [
			0,
			.65556,
			.11156,
			0,
			.5
		],
		51: [
			0,
			.65556,
			.11156,
			0,
			.5
		],
		52: [
			0,
			.65556,
			.11156,
			0,
			.5
		],
		53: [
			0,
			.65556,
			.11156,
			0,
			.5
		],
		54: [
			0,
			.65556,
			.11156,
			0,
			.5
		],
		55: [
			0,
			.65556,
			.11156,
			0,
			.5
		],
		56: [
			0,
			.65556,
			.11156,
			0,
			.5
		],
		57: [
			0,
			.65556,
			.11156,
			0,
			.5
		],
		58: [
			0,
			.44444,
			.02502,
			0,
			.27778
		],
		59: [
			.125,
			.44444,
			.02502,
			0,
			.27778
		],
		61: [
			-.13,
			.37,
			.05087,
			0,
			.77778
		],
		63: [
			0,
			.69444,
			.11809,
			0,
			.47222
		],
		64: [
			0,
			.69444,
			.07555,
			0,
			.66667
		],
		65: [
			0,
			.69444,
			0,
			0,
			.66667
		],
		66: [
			0,
			.69444,
			.08293,
			0,
			.66667
		],
		67: [
			0,
			.69444,
			.11983,
			0,
			.63889
		],
		68: [
			0,
			.69444,
			.07555,
			0,
			.72223
		],
		69: [
			0,
			.69444,
			.11983,
			0,
			.59722
		],
		70: [
			0,
			.69444,
			.13372,
			0,
			.56945
		],
		71: [
			0,
			.69444,
			.11983,
			0,
			.66667
		],
		72: [
			0,
			.69444,
			.08094,
			0,
			.70834
		],
		73: [
			0,
			.69444,
			.13372,
			0,
			.27778
		],
		74: [
			0,
			.69444,
			.08094,
			0,
			.47222
		],
		75: [
			0,
			.69444,
			.11983,
			0,
			.69445
		],
		76: [
			0,
			.69444,
			0,
			0,
			.54167
		],
		77: [
			0,
			.69444,
			.08094,
			0,
			.875
		],
		78: [
			0,
			.69444,
			.08094,
			0,
			.70834
		],
		79: [
			0,
			.69444,
			.07555,
			0,
			.73611
		],
		80: [
			0,
			.69444,
			.08293,
			0,
			.63889
		],
		81: [
			.125,
			.69444,
			.07555,
			0,
			.73611
		],
		82: [
			0,
			.69444,
			.08293,
			0,
			.64584
		],
		83: [
			0,
			.69444,
			.09205,
			0,
			.55556
		],
		84: [
			0,
			.69444,
			.13372,
			0,
			.68056
		],
		85: [
			0,
			.69444,
			.08094,
			0,
			.6875
		],
		86: [
			0,
			.69444,
			.1615,
			0,
			.66667
		],
		87: [
			0,
			.69444,
			.1615,
			0,
			.94445
		],
		88: [
			0,
			.69444,
			.13372,
			0,
			.66667
		],
		89: [
			0,
			.69444,
			.17261,
			0,
			.66667
		],
		90: [
			0,
			.69444,
			.11983,
			0,
			.61111
		],
		91: [
			.25,
			.75,
			.15942,
			0,
			.28889
		],
		93: [
			.25,
			.75,
			.08719,
			0,
			.28889
		],
		94: [
			0,
			.69444,
			.0799,
			0,
			.5
		],
		95: [
			.35,
			.09444,
			.08616,
			0,
			.5
		],
		97: [
			0,
			.44444,
			.00981,
			0,
			.48056
		],
		98: [
			0,
			.69444,
			.03057,
			0,
			.51667
		],
		99: [
			0,
			.44444,
			.08336,
			0,
			.44445
		],
		100: [
			0,
			.69444,
			.09483,
			0,
			.51667
		],
		101: [
			0,
			.44444,
			.06778,
			0,
			.44445
		],
		102: [
			0,
			.69444,
			.21705,
			0,
			.30556
		],
		103: [
			.19444,
			.44444,
			.10836,
			0,
			.5
		],
		104: [
			0,
			.69444,
			.01778,
			0,
			.51667
		],
		105: [
			0,
			.67937,
			.09718,
			0,
			.23889
		],
		106: [
			.19444,
			.67937,
			.09162,
			0,
			.26667
		],
		107: [
			0,
			.69444,
			.08336,
			0,
			.48889
		],
		108: [
			0,
			.69444,
			.09483,
			0,
			.23889
		],
		109: [
			0,
			.44444,
			.01778,
			0,
			.79445
		],
		110: [
			0,
			.44444,
			.01778,
			0,
			.51667
		],
		111: [
			0,
			.44444,
			.06613,
			0,
			.5
		],
		112: [
			.19444,
			.44444,
			.0389,
			0,
			.51667
		],
		113: [
			.19444,
			.44444,
			.04169,
			0,
			.51667
		],
		114: [
			0,
			.44444,
			.10836,
			0,
			.34167
		],
		115: [
			0,
			.44444,
			.0778,
			0,
			.38333
		],
		116: [
			0,
			.57143,
			.07225,
			0,
			.36111
		],
		117: [
			0,
			.44444,
			.04169,
			0,
			.51667
		],
		118: [
			0,
			.44444,
			.10836,
			0,
			.46111
		],
		119: [
			0,
			.44444,
			.10836,
			0,
			.68334
		],
		120: [
			0,
			.44444,
			.09169,
			0,
			.46111
		],
		121: [
			.19444,
			.44444,
			.10836,
			0,
			.46111
		],
		122: [
			0,
			.44444,
			.08752,
			0,
			.43472
		],
		126: [
			.35,
			.32659,
			.08826,
			0,
			.5
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		168: [
			0,
			.67937,
			.06385,
			0,
			.5
		],
		176: [
			0,
			.69444,
			0,
			0,
			.73752
		],
		184: [
			.17014,
			0,
			0,
			0,
			.44445
		],
		305: [
			0,
			.44444,
			.04169,
			0,
			.23889
		],
		567: [
			.19444,
			.44444,
			.04169,
			0,
			.26667
		],
		710: [
			0,
			.69444,
			.0799,
			0,
			.5
		],
		711: [
			0,
			.63194,
			.08432,
			0,
			.5
		],
		713: [
			0,
			.60889,
			.08776,
			0,
			.5
		],
		714: [
			0,
			.69444,
			.09205,
			0,
			.5
		],
		715: [
			0,
			.69444,
			0,
			0,
			.5
		],
		728: [
			0,
			.69444,
			.09483,
			0,
			.5
		],
		729: [
			0,
			.67937,
			.07774,
			0,
			.27778
		],
		730: [
			0,
			.69444,
			0,
			0,
			.73752
		],
		732: [
			0,
			.67659,
			.08826,
			0,
			.5
		],
		733: [
			0,
			.69444,
			.09205,
			0,
			.5
		],
		915: [
			0,
			.69444,
			.13372,
			0,
			.54167
		],
		916: [
			0,
			.69444,
			0,
			0,
			.83334
		],
		920: [
			0,
			.69444,
			.07555,
			0,
			.77778
		],
		923: [
			0,
			.69444,
			0,
			0,
			.61111
		],
		926: [
			0,
			.69444,
			.12816,
			0,
			.66667
		],
		928: [
			0,
			.69444,
			.08094,
			0,
			.70834
		],
		931: [
			0,
			.69444,
			.11983,
			0,
			.72222
		],
		933: [
			0,
			.69444,
			.09031,
			0,
			.77778
		],
		934: [
			0,
			.69444,
			.04603,
			0,
			.72222
		],
		936: [
			0,
			.69444,
			.09031,
			0,
			.77778
		],
		937: [
			0,
			.69444,
			.08293,
			0,
			.72222
		],
		8211: [
			0,
			.44444,
			.08616,
			0,
			.5
		],
		8212: [
			0,
			.44444,
			.08616,
			0,
			1
		],
		8216: [
			0,
			.69444,
			.07816,
			0,
			.27778
		],
		8217: [
			0,
			.69444,
			.07816,
			0,
			.27778
		],
		8220: [
			0,
			.69444,
			.14205,
			0,
			.5
		],
		8221: [
			0,
			.69444,
			.00316,
			0,
			.5
		]
	},
	"SansSerif-Regular": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		33: [
			0,
			.69444,
			0,
			0,
			.31945
		],
		34: [
			0,
			.69444,
			0,
			0,
			.5
		],
		35: [
			.19444,
			.69444,
			0,
			0,
			.83334
		],
		36: [
			.05556,
			.75,
			0,
			0,
			.5
		],
		37: [
			.05556,
			.75,
			0,
			0,
			.83334
		],
		38: [
			0,
			.69444,
			0,
			0,
			.75834
		],
		39: [
			0,
			.69444,
			0,
			0,
			.27778
		],
		40: [
			.25,
			.75,
			0,
			0,
			.38889
		],
		41: [
			.25,
			.75,
			0,
			0,
			.38889
		],
		42: [
			0,
			.75,
			0,
			0,
			.5
		],
		43: [
			.08333,
			.58333,
			0,
			0,
			.77778
		],
		44: [
			.125,
			.08333,
			0,
			0,
			.27778
		],
		45: [
			0,
			.44444,
			0,
			0,
			.33333
		],
		46: [
			0,
			.08333,
			0,
			0,
			.27778
		],
		47: [
			.25,
			.75,
			0,
			0,
			.5
		],
		48: [
			0,
			.65556,
			0,
			0,
			.5
		],
		49: [
			0,
			.65556,
			0,
			0,
			.5
		],
		50: [
			0,
			.65556,
			0,
			0,
			.5
		],
		51: [
			0,
			.65556,
			0,
			0,
			.5
		],
		52: [
			0,
			.65556,
			0,
			0,
			.5
		],
		53: [
			0,
			.65556,
			0,
			0,
			.5
		],
		54: [
			0,
			.65556,
			0,
			0,
			.5
		],
		55: [
			0,
			.65556,
			0,
			0,
			.5
		],
		56: [
			0,
			.65556,
			0,
			0,
			.5
		],
		57: [
			0,
			.65556,
			0,
			0,
			.5
		],
		58: [
			0,
			.44444,
			0,
			0,
			.27778
		],
		59: [
			.125,
			.44444,
			0,
			0,
			.27778
		],
		61: [
			-.13,
			.37,
			0,
			0,
			.77778
		],
		63: [
			0,
			.69444,
			0,
			0,
			.47222
		],
		64: [
			0,
			.69444,
			0,
			0,
			.66667
		],
		65: [
			0,
			.69444,
			0,
			0,
			.66667
		],
		66: [
			0,
			.69444,
			0,
			0,
			.66667
		],
		67: [
			0,
			.69444,
			0,
			0,
			.63889
		],
		68: [
			0,
			.69444,
			0,
			0,
			.72223
		],
		69: [
			0,
			.69444,
			0,
			0,
			.59722
		],
		70: [
			0,
			.69444,
			0,
			0,
			.56945
		],
		71: [
			0,
			.69444,
			0,
			0,
			.66667
		],
		72: [
			0,
			.69444,
			0,
			0,
			.70834
		],
		73: [
			0,
			.69444,
			0,
			0,
			.27778
		],
		74: [
			0,
			.69444,
			0,
			0,
			.47222
		],
		75: [
			0,
			.69444,
			0,
			0,
			.69445
		],
		76: [
			0,
			.69444,
			0,
			0,
			.54167
		],
		77: [
			0,
			.69444,
			0,
			0,
			.875
		],
		78: [
			0,
			.69444,
			0,
			0,
			.70834
		],
		79: [
			0,
			.69444,
			0,
			0,
			.73611
		],
		80: [
			0,
			.69444,
			0,
			0,
			.63889
		],
		81: [
			.125,
			.69444,
			0,
			0,
			.73611
		],
		82: [
			0,
			.69444,
			0,
			0,
			.64584
		],
		83: [
			0,
			.69444,
			0,
			0,
			.55556
		],
		84: [
			0,
			.69444,
			0,
			0,
			.68056
		],
		85: [
			0,
			.69444,
			0,
			0,
			.6875
		],
		86: [
			0,
			.69444,
			.01389,
			0,
			.66667
		],
		87: [
			0,
			.69444,
			.01389,
			0,
			.94445
		],
		88: [
			0,
			.69444,
			0,
			0,
			.66667
		],
		89: [
			0,
			.69444,
			.025,
			0,
			.66667
		],
		90: [
			0,
			.69444,
			0,
			0,
			.61111
		],
		91: [
			.25,
			.75,
			0,
			0,
			.28889
		],
		93: [
			.25,
			.75,
			0,
			0,
			.28889
		],
		94: [
			0,
			.69444,
			0,
			0,
			.5
		],
		95: [
			.35,
			.09444,
			.02778,
			0,
			.5
		],
		97: [
			0,
			.44444,
			0,
			0,
			.48056
		],
		98: [
			0,
			.69444,
			0,
			0,
			.51667
		],
		99: [
			0,
			.44444,
			0,
			0,
			.44445
		],
		100: [
			0,
			.69444,
			0,
			0,
			.51667
		],
		101: [
			0,
			.44444,
			0,
			0,
			.44445
		],
		102: [
			0,
			.69444,
			.06944,
			0,
			.30556
		],
		103: [
			.19444,
			.44444,
			.01389,
			0,
			.5
		],
		104: [
			0,
			.69444,
			0,
			0,
			.51667
		],
		105: [
			0,
			.67937,
			0,
			0,
			.23889
		],
		106: [
			.19444,
			.67937,
			0,
			0,
			.26667
		],
		107: [
			0,
			.69444,
			0,
			0,
			.48889
		],
		108: [
			0,
			.69444,
			0,
			0,
			.23889
		],
		109: [
			0,
			.44444,
			0,
			0,
			.79445
		],
		110: [
			0,
			.44444,
			0,
			0,
			.51667
		],
		111: [
			0,
			.44444,
			0,
			0,
			.5
		],
		112: [
			.19444,
			.44444,
			0,
			0,
			.51667
		],
		113: [
			.19444,
			.44444,
			0,
			0,
			.51667
		],
		114: [
			0,
			.44444,
			.01389,
			0,
			.34167
		],
		115: [
			0,
			.44444,
			0,
			0,
			.38333
		],
		116: [
			0,
			.57143,
			0,
			0,
			.36111
		],
		117: [
			0,
			.44444,
			0,
			0,
			.51667
		],
		118: [
			0,
			.44444,
			.01389,
			0,
			.46111
		],
		119: [
			0,
			.44444,
			.01389,
			0,
			.68334
		],
		120: [
			0,
			.44444,
			0,
			0,
			.46111
		],
		121: [
			.19444,
			.44444,
			.01389,
			0,
			.46111
		],
		122: [
			0,
			.44444,
			0,
			0,
			.43472
		],
		126: [
			.35,
			.32659,
			0,
			0,
			.5
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		168: [
			0,
			.67937,
			0,
			0,
			.5
		],
		176: [
			0,
			.69444,
			0,
			0,
			.66667
		],
		184: [
			.17014,
			0,
			0,
			0,
			.44445
		],
		305: [
			0,
			.44444,
			0,
			0,
			.23889
		],
		567: [
			.19444,
			.44444,
			0,
			0,
			.26667
		],
		710: [
			0,
			.69444,
			0,
			0,
			.5
		],
		711: [
			0,
			.63194,
			0,
			0,
			.5
		],
		713: [
			0,
			.60889,
			0,
			0,
			.5
		],
		714: [
			0,
			.69444,
			0,
			0,
			.5
		],
		715: [
			0,
			.69444,
			0,
			0,
			.5
		],
		728: [
			0,
			.69444,
			0,
			0,
			.5
		],
		729: [
			0,
			.67937,
			0,
			0,
			.27778
		],
		730: [
			0,
			.69444,
			0,
			0,
			.66667
		],
		732: [
			0,
			.67659,
			0,
			0,
			.5
		],
		733: [
			0,
			.69444,
			0,
			0,
			.5
		],
		915: [
			0,
			.69444,
			0,
			0,
			.54167
		],
		916: [
			0,
			.69444,
			0,
			0,
			.83334
		],
		920: [
			0,
			.69444,
			0,
			0,
			.77778
		],
		923: [
			0,
			.69444,
			0,
			0,
			.61111
		],
		926: [
			0,
			.69444,
			0,
			0,
			.66667
		],
		928: [
			0,
			.69444,
			0,
			0,
			.70834
		],
		931: [
			0,
			.69444,
			0,
			0,
			.72222
		],
		933: [
			0,
			.69444,
			0,
			0,
			.77778
		],
		934: [
			0,
			.69444,
			0,
			0,
			.72222
		],
		936: [
			0,
			.69444,
			0,
			0,
			.77778
		],
		937: [
			0,
			.69444,
			0,
			0,
			.72222
		],
		8211: [
			0,
			.44444,
			.02778,
			0,
			.5
		],
		8212: [
			0,
			.44444,
			.02778,
			0,
			1
		],
		8216: [
			0,
			.69444,
			0,
			0,
			.27778
		],
		8217: [
			0,
			.69444,
			0,
			0,
			.27778
		],
		8220: [
			0,
			.69444,
			0,
			0,
			.5
		],
		8221: [
			0,
			.69444,
			0,
			0,
			.5
		]
	},
	"Script-Regular": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		65: [
			0,
			.7,
			.22925,
			0,
			.80253
		],
		66: [
			0,
			.7,
			.04087,
			0,
			.90757
		],
		67: [
			0,
			.7,
			.1689,
			0,
			.66619
		],
		68: [
			0,
			.7,
			.09371,
			0,
			.77443
		],
		69: [
			0,
			.7,
			.18583,
			0,
			.56162
		],
		70: [
			0,
			.7,
			.13634,
			0,
			.89544
		],
		71: [
			0,
			.7,
			.17322,
			0,
			.60961
		],
		72: [
			0,
			.7,
			.29694,
			0,
			.96919
		],
		73: [
			0,
			.7,
			.19189,
			0,
			.80907
		],
		74: [
			.27778,
			.7,
			.19189,
			0,
			1.05159
		],
		75: [
			0,
			.7,
			.31259,
			0,
			.91364
		],
		76: [
			0,
			.7,
			.19189,
			0,
			.87373
		],
		77: [
			0,
			.7,
			.15981,
			0,
			1.08031
		],
		78: [
			0,
			.7,
			.3525,
			0,
			.9015
		],
		79: [
			0,
			.7,
			.08078,
			0,
			.73787
		],
		80: [
			0,
			.7,
			.08078,
			0,
			1.01262
		],
		81: [
			0,
			.7,
			.03305,
			0,
			.88282
		],
		82: [
			0,
			.7,
			.06259,
			0,
			.85
		],
		83: [
			0,
			.7,
			.19189,
			0,
			.86767
		],
		84: [
			0,
			.7,
			.29087,
			0,
			.74697
		],
		85: [
			0,
			.7,
			.25815,
			0,
			.79996
		],
		86: [
			0,
			.7,
			.27523,
			0,
			.62204
		],
		87: [
			0,
			.7,
			.27523,
			0,
			.80532
		],
		88: [
			0,
			.7,
			.26006,
			0,
			.94445
		],
		89: [
			0,
			.7,
			.2939,
			0,
			.70961
		],
		90: [
			0,
			.7,
			.24037,
			0,
			.8212
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		]
	},
	"Size1-Regular": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		40: [
			.35001,
			.85,
			0,
			0,
			.45834
		],
		41: [
			.35001,
			.85,
			0,
			0,
			.45834
		],
		47: [
			.35001,
			.85,
			0,
			0,
			.57778
		],
		91: [
			.35001,
			.85,
			0,
			0,
			.41667
		],
		92: [
			.35001,
			.85,
			0,
			0,
			.57778
		],
		93: [
			.35001,
			.85,
			0,
			0,
			.41667
		],
		123: [
			.35001,
			.85,
			0,
			0,
			.58334
		],
		125: [
			.35001,
			.85,
			0,
			0,
			.58334
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		710: [
			0,
			.72222,
			0,
			0,
			.55556
		],
		732: [
			0,
			.72222,
			0,
			0,
			.55556
		],
		770: [
			0,
			.72222,
			0,
			0,
			.55556
		],
		771: [
			0,
			.72222,
			0,
			0,
			.55556
		],
		8214: [
			-99e-5,
			.601,
			0,
			0,
			.77778
		],
		8593: [
			1e-5,
			.6,
			0,
			0,
			.66667
		],
		8595: [
			1e-5,
			.6,
			0,
			0,
			.66667
		],
		8657: [
			1e-5,
			.6,
			0,
			0,
			.77778
		],
		8659: [
			1e-5,
			.6,
			0,
			0,
			.77778
		],
		8719: [
			.25001,
			.75,
			0,
			0,
			.94445
		],
		8720: [
			.25001,
			.75,
			0,
			0,
			.94445
		],
		8721: [
			.25001,
			.75,
			0,
			0,
			1.05556
		],
		8730: [
			.35001,
			.85,
			0,
			0,
			1
		],
		8739: [
			-.00599,
			.606,
			0,
			0,
			.33333
		],
		8741: [
			-.00599,
			.606,
			0,
			0,
			.55556
		],
		8747: [
			.30612,
			.805,
			.19445,
			0,
			.47222
		],
		8748: [
			.306,
			.805,
			.19445,
			0,
			.47222
		],
		8749: [
			.306,
			.805,
			.19445,
			0,
			.47222
		],
		8750: [
			.30612,
			.805,
			.19445,
			0,
			.47222
		],
		8896: [
			.25001,
			.75,
			0,
			0,
			.83334
		],
		8897: [
			.25001,
			.75,
			0,
			0,
			.83334
		],
		8898: [
			.25001,
			.75,
			0,
			0,
			.83334
		],
		8899: [
			.25001,
			.75,
			0,
			0,
			.83334
		],
		8968: [
			.35001,
			.85,
			0,
			0,
			.47222
		],
		8969: [
			.35001,
			.85,
			0,
			0,
			.47222
		],
		8970: [
			.35001,
			.85,
			0,
			0,
			.47222
		],
		8971: [
			.35001,
			.85,
			0,
			0,
			.47222
		],
		9168: [
			-99e-5,
			.601,
			0,
			0,
			.66667
		],
		10216: [
			.35001,
			.85,
			0,
			0,
			.47222
		],
		10217: [
			.35001,
			.85,
			0,
			0,
			.47222
		],
		10752: [
			.25001,
			.75,
			0,
			0,
			1.11111
		],
		10753: [
			.25001,
			.75,
			0,
			0,
			1.11111
		],
		10754: [
			.25001,
			.75,
			0,
			0,
			1.11111
		],
		10756: [
			.25001,
			.75,
			0,
			0,
			.83334
		],
		10758: [
			.25001,
			.75,
			0,
			0,
			.83334
		]
	},
	"Size2-Regular": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		40: [
			.65002,
			1.15,
			0,
			0,
			.59722
		],
		41: [
			.65002,
			1.15,
			0,
			0,
			.59722
		],
		47: [
			.65002,
			1.15,
			0,
			0,
			.81111
		],
		91: [
			.65002,
			1.15,
			0,
			0,
			.47222
		],
		92: [
			.65002,
			1.15,
			0,
			0,
			.81111
		],
		93: [
			.65002,
			1.15,
			0,
			0,
			.47222
		],
		123: [
			.65002,
			1.15,
			0,
			0,
			.66667
		],
		125: [
			.65002,
			1.15,
			0,
			0,
			.66667
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		710: [
			0,
			.75,
			0,
			0,
			1
		],
		732: [
			0,
			.75,
			0,
			0,
			1
		],
		770: [
			0,
			.75,
			0,
			0,
			1
		],
		771: [
			0,
			.75,
			0,
			0,
			1
		],
		8719: [
			.55001,
			1.05,
			0,
			0,
			1.27778
		],
		8720: [
			.55001,
			1.05,
			0,
			0,
			1.27778
		],
		8721: [
			.55001,
			1.05,
			0,
			0,
			1.44445
		],
		8730: [
			.65002,
			1.15,
			0,
			0,
			1
		],
		8747: [
			.86225,
			1.36,
			.44445,
			0,
			.55556
		],
		8748: [
			.862,
			1.36,
			.44445,
			0,
			.55556
		],
		8749: [
			.862,
			1.36,
			.44445,
			0,
			.55556
		],
		8750: [
			.86225,
			1.36,
			.44445,
			0,
			.55556
		],
		8896: [
			.55001,
			1.05,
			0,
			0,
			1.11111
		],
		8897: [
			.55001,
			1.05,
			0,
			0,
			1.11111
		],
		8898: [
			.55001,
			1.05,
			0,
			0,
			1.11111
		],
		8899: [
			.55001,
			1.05,
			0,
			0,
			1.11111
		],
		8968: [
			.65002,
			1.15,
			0,
			0,
			.52778
		],
		8969: [
			.65002,
			1.15,
			0,
			0,
			.52778
		],
		8970: [
			.65002,
			1.15,
			0,
			0,
			.52778
		],
		8971: [
			.65002,
			1.15,
			0,
			0,
			.52778
		],
		10216: [
			.65002,
			1.15,
			0,
			0,
			.61111
		],
		10217: [
			.65002,
			1.15,
			0,
			0,
			.61111
		],
		10752: [
			.55001,
			1.05,
			0,
			0,
			1.51112
		],
		10753: [
			.55001,
			1.05,
			0,
			0,
			1.51112
		],
		10754: [
			.55001,
			1.05,
			0,
			0,
			1.51112
		],
		10756: [
			.55001,
			1.05,
			0,
			0,
			1.11111
		],
		10758: [
			.55001,
			1.05,
			0,
			0,
			1.11111
		]
	},
	"Size3-Regular": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		40: [
			.95003,
			1.45,
			0,
			0,
			.73611
		],
		41: [
			.95003,
			1.45,
			0,
			0,
			.73611
		],
		47: [
			.95003,
			1.45,
			0,
			0,
			1.04445
		],
		91: [
			.95003,
			1.45,
			0,
			0,
			.52778
		],
		92: [
			.95003,
			1.45,
			0,
			0,
			1.04445
		],
		93: [
			.95003,
			1.45,
			0,
			0,
			.52778
		],
		123: [
			.95003,
			1.45,
			0,
			0,
			.75
		],
		125: [
			.95003,
			1.45,
			0,
			0,
			.75
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		710: [
			0,
			.75,
			0,
			0,
			1.44445
		],
		732: [
			0,
			.75,
			0,
			0,
			1.44445
		],
		770: [
			0,
			.75,
			0,
			0,
			1.44445
		],
		771: [
			0,
			.75,
			0,
			0,
			1.44445
		],
		8730: [
			.95003,
			1.45,
			0,
			0,
			1
		],
		8968: [
			.95003,
			1.45,
			0,
			0,
			.58334
		],
		8969: [
			.95003,
			1.45,
			0,
			0,
			.58334
		],
		8970: [
			.95003,
			1.45,
			0,
			0,
			.58334
		],
		8971: [
			.95003,
			1.45,
			0,
			0,
			.58334
		],
		10216: [
			.95003,
			1.45,
			0,
			0,
			.75
		],
		10217: [
			.95003,
			1.45,
			0,
			0,
			.75
		]
	},
	"Size4-Regular": {
		32: [
			0,
			0,
			0,
			0,
			.25
		],
		40: [
			1.25003,
			1.75,
			0,
			0,
			.79167
		],
		41: [
			1.25003,
			1.75,
			0,
			0,
			.79167
		],
		47: [
			1.25003,
			1.75,
			0,
			0,
			1.27778
		],
		91: [
			1.25003,
			1.75,
			0,
			0,
			.58334
		],
		92: [
			1.25003,
			1.75,
			0,
			0,
			1.27778
		],
		93: [
			1.25003,
			1.75,
			0,
			0,
			.58334
		],
		123: [
			1.25003,
			1.75,
			0,
			0,
			.80556
		],
		125: [
			1.25003,
			1.75,
			0,
			0,
			.80556
		],
		160: [
			0,
			0,
			0,
			0,
			.25
		],
		710: [
			0,
			.825,
			0,
			0,
			1.8889
		],
		732: [
			0,
			.825,
			0,
			0,
			1.8889
		],
		770: [
			0,
			.825,
			0,
			0,
			1.8889
		],
		771: [
			0,
			.825,
			0,
			0,
			1.8889
		],
		8730: [
			1.25003,
			1.75,
			0,
			0,
			1
		],
		8968: [
			1.25003,
			1.75,
			0,
			0,
			.63889
		],
		8969: [
			1.25003,
			1.75,
			0,
			0,
			.63889
		],
		8970: [
			1.25003,
			1.75,
			0,
			0,
			.63889
		],
		8971: [
			1.25003,
			1.75,
			0,
			0,
			.63889
		],
		9115: [
			.64502,
			1.155,
			0,
			0,
			.875
		],
		9116: [
			1e-5,
			.6,
			0,
			0,
			.875
		],
		9117: [
			.64502,
			1.155,
			0,
			0,
			.875
		],
		9118: [
			.64502,
			1.155,
			0,
			0,
			.875
		],
		9119: [
			1e-5,
			.6,
			0,
			0,
			.875
		],
		9120: [
			.64502,
			1.155,
			0,
			0,
			.875
		],
		9121: [
			.64502,
			1.155,
			0,
			0,
			.66667
		],
		9122: [
			-99e-5,
			.601,
			0,
			0,
			.66667
		],
		9123: [
			.64502,
			1.155,
			0,
			0,
			.66667
		],
		9124: [
			.64502,
			1.155,
			0,
			0,
			.66667
		],
		9125: [
			-99e-5,
			.601,
			0,
			0,
			.66667
		],
		9126: [
			.64502,
			1.155,
			0,
			0,
			.66667
		],
		9127: [
			1e-5,
			.9,
			0,
			0,
			.88889
		],
		9128: [
			.65002,
			1.15,
			0,
			0,
			.88889
		],
		9129: [
			.90001,
			0,
			0,
			0,
			.88889
		],
		9130: [
			0,
			.3,
			0,
			0,
			.88889
		],
		9131: [
			1e-5,
			.9,
			0,
			0,
			.88889
		],
		9132: [
			.65002,
			1.15,
			0,
			0,
			.88889
		],
		9133: [
			.90001,
			0,
			0,
			0,
			.88889
		],
		9143: [
			.88502,
			.915,
			0,
			0,
			1.05556
		],
		10216: [
			1.25003,
			1.75,
			0,
			0,
			.80556
		],
		10217: [
			1.25003,
			1.75,
			0,
			0,
			.80556
		],
		57344: [
			-.00499,
			.605,
			0,
			0,
			1.05556
		],
		57345: [
			-.00499,
			.605,
			0,
			0,
			1.05556
		],
		57680: [
			0,
			.12,
			0,
			0,
			.45
		],
		57681: [
			0,
			.12,
			0,
			0,
			.45
		],
		57682: [
			0,
			.12,
			0,
			0,
			.45
		],
		57683: [
			0,
			.12,
			0,
			0,
			.45
		]
	},
	"Typewriter-Regular": {
		32: [
			0,
			0,
			0,
			0,
			.525
		],
		33: [
			0,
			.61111,
			0,
			0,
			.525
		],
		34: [
			0,
			.61111,
			0,
			0,
			.525
		],
		35: [
			0,
			.61111,
			0,
			0,
			.525
		],
		36: [
			.08333,
			.69444,
			0,
			0,
			.525
		],
		37: [
			.08333,
			.69444,
			0,
			0,
			.525
		],
		38: [
			0,
			.61111,
			0,
			0,
			.525
		],
		39: [
			0,
			.61111,
			0,
			0,
			.525
		],
		40: [
			.08333,
			.69444,
			0,
			0,
			.525
		],
		41: [
			.08333,
			.69444,
			0,
			0,
			.525
		],
		42: [
			0,
			.52083,
			0,
			0,
			.525
		],
		43: [
			-.08056,
			.53055,
			0,
			0,
			.525
		],
		44: [
			.13889,
			.125,
			0,
			0,
			.525
		],
		45: [
			-.08056,
			.53055,
			0,
			0,
			.525
		],
		46: [
			0,
			.125,
			0,
			0,
			.525
		],
		47: [
			.08333,
			.69444,
			0,
			0,
			.525
		],
		48: [
			0,
			.61111,
			0,
			0,
			.525
		],
		49: [
			0,
			.61111,
			0,
			0,
			.525
		],
		50: [
			0,
			.61111,
			0,
			0,
			.525
		],
		51: [
			0,
			.61111,
			0,
			0,
			.525
		],
		52: [
			0,
			.61111,
			0,
			0,
			.525
		],
		53: [
			0,
			.61111,
			0,
			0,
			.525
		],
		54: [
			0,
			.61111,
			0,
			0,
			.525
		],
		55: [
			0,
			.61111,
			0,
			0,
			.525
		],
		56: [
			0,
			.61111,
			0,
			0,
			.525
		],
		57: [
			0,
			.61111,
			0,
			0,
			.525
		],
		58: [
			0,
			.43056,
			0,
			0,
			.525
		],
		59: [
			.13889,
			.43056,
			0,
			0,
			.525
		],
		60: [
			-.05556,
			.55556,
			0,
			0,
			.525
		],
		61: [
			-.19549,
			.41562,
			0,
			0,
			.525
		],
		62: [
			-.05556,
			.55556,
			0,
			0,
			.525
		],
		63: [
			0,
			.61111,
			0,
			0,
			.525
		],
		64: [
			0,
			.61111,
			0,
			0,
			.525
		],
		65: [
			0,
			.61111,
			0,
			0,
			.525
		],
		66: [
			0,
			.61111,
			0,
			0,
			.525
		],
		67: [
			0,
			.61111,
			0,
			0,
			.525
		],
		68: [
			0,
			.61111,
			0,
			0,
			.525
		],
		69: [
			0,
			.61111,
			0,
			0,
			.525
		],
		70: [
			0,
			.61111,
			0,
			0,
			.525
		],
		71: [
			0,
			.61111,
			0,
			0,
			.525
		],
		72: [
			0,
			.61111,
			0,
			0,
			.525
		],
		73: [
			0,
			.61111,
			0,
			0,
			.525
		],
		74: [
			0,
			.61111,
			0,
			0,
			.525
		],
		75: [
			0,
			.61111,
			0,
			0,
			.525
		],
		76: [
			0,
			.61111,
			0,
			0,
			.525
		],
		77: [
			0,
			.61111,
			0,
			0,
			.525
		],
		78: [
			0,
			.61111,
			0,
			0,
			.525
		],
		79: [
			0,
			.61111,
			0,
			0,
			.525
		],
		80: [
			0,
			.61111,
			0,
			0,
			.525
		],
		81: [
			.13889,
			.61111,
			0,
			0,
			.525
		],
		82: [
			0,
			.61111,
			0,
			0,
			.525
		],
		83: [
			0,
			.61111,
			0,
			0,
			.525
		],
		84: [
			0,
			.61111,
			0,
			0,
			.525
		],
		85: [
			0,
			.61111,
			0,
			0,
			.525
		],
		86: [
			0,
			.61111,
			0,
			0,
			.525
		],
		87: [
			0,
			.61111,
			0,
			0,
			.525
		],
		88: [
			0,
			.61111,
			0,
			0,
			.525
		],
		89: [
			0,
			.61111,
			0,
			0,
			.525
		],
		90: [
			0,
			.61111,
			0,
			0,
			.525
		],
		91: [
			.08333,
			.69444,
			0,
			0,
			.525
		],
		92: [
			.08333,
			.69444,
			0,
			0,
			.525
		],
		93: [
			.08333,
			.69444,
			0,
			0,
			.525
		],
		94: [
			0,
			.61111,
			0,
			0,
			.525
		],
		95: [
			.09514,
			0,
			0,
			0,
			.525
		],
		96: [
			0,
			.61111,
			0,
			0,
			.525
		],
		97: [
			0,
			.43056,
			0,
			0,
			.525
		],
		98: [
			0,
			.61111,
			0,
			0,
			.525
		],
		99: [
			0,
			.43056,
			0,
			0,
			.525
		],
		100: [
			0,
			.61111,
			0,
			0,
			.525
		],
		101: [
			0,
			.43056,
			0,
			0,
			.525
		],
		102: [
			0,
			.61111,
			0,
			0,
			.525
		],
		103: [
			.22222,
			.43056,
			0,
			0,
			.525
		],
		104: [
			0,
			.61111,
			0,
			0,
			.525
		],
		105: [
			0,
			.61111,
			0,
			0,
			.525
		],
		106: [
			.22222,
			.61111,
			0,
			0,
			.525
		],
		107: [
			0,
			.61111,
			0,
			0,
			.525
		],
		108: [
			0,
			.61111,
			0,
			0,
			.525
		],
		109: [
			0,
			.43056,
			0,
			0,
			.525
		],
		110: [
			0,
			.43056,
			0,
			0,
			.525
		],
		111: [
			0,
			.43056,
			0,
			0,
			.525
		],
		112: [
			.22222,
			.43056,
			0,
			0,
			.525
		],
		113: [
			.22222,
			.43056,
			0,
			0,
			.525
		],
		114: [
			0,
			.43056,
			0,
			0,
			.525
		],
		115: [
			0,
			.43056,
			0,
			0,
			.525
		],
		116: [
			0,
			.55358,
			0,
			0,
			.525
		],
		117: [
			0,
			.43056,
			0,
			0,
			.525
		],
		118: [
			0,
			.43056,
			0,
			0,
			.525
		],
		119: [
			0,
			.43056,
			0,
			0,
			.525
		],
		120: [
			0,
			.43056,
			0,
			0,
			.525
		],
		121: [
			.22222,
			.43056,
			0,
			0,
			.525
		],
		122: [
			0,
			.43056,
			0,
			0,
			.525
		],
		123: [
			.08333,
			.69444,
			0,
			0,
			.525
		],
		124: [
			.08333,
			.69444,
			0,
			0,
			.525
		],
		125: [
			.08333,
			.69444,
			0,
			0,
			.525
		],
		126: [
			0,
			.61111,
			0,
			0,
			.525
		],
		127: [
			0,
			.61111,
			0,
			0,
			.525
		],
		160: [
			0,
			0,
			0,
			0,
			.525
		],
		176: [
			0,
			.61111,
			0,
			0,
			.525
		],
		184: [
			.19445,
			0,
			0,
			0,
			.525
		],
		305: [
			0,
			.43056,
			0,
			0,
			.525
		],
		567: [
			.22222,
			.43056,
			0,
			0,
			.525
		],
		711: [
			0,
			.56597,
			0,
			0,
			.525
		],
		713: [
			0,
			.56555,
			0,
			0,
			.525
		],
		714: [
			0,
			.61111,
			0,
			0,
			.525
		],
		715: [
			0,
			.61111,
			0,
			0,
			.525
		],
		728: [
			0,
			.61111,
			0,
			0,
			.525
		],
		730: [
			0,
			.61111,
			0,
			0,
			.525
		],
		770: [
			0,
			.61111,
			0,
			0,
			.525
		],
		771: [
			0,
			.61111,
			0,
			0,
			.525
		],
		776: [
			0,
			.61111,
			0,
			0,
			.525
		],
		915: [
			0,
			.61111,
			0,
			0,
			.525
		],
		916: [
			0,
			.61111,
			0,
			0,
			.525
		],
		920: [
			0,
			.61111,
			0,
			0,
			.525
		],
		923: [
			0,
			.61111,
			0,
			0,
			.525
		],
		926: [
			0,
			.61111,
			0,
			0,
			.525
		],
		928: [
			0,
			.61111,
			0,
			0,
			.525
		],
		931: [
			0,
			.61111,
			0,
			0,
			.525
		],
		933: [
			0,
			.61111,
			0,
			0,
			.525
		],
		934: [
			0,
			.61111,
			0,
			0,
			.525
		],
		936: [
			0,
			.61111,
			0,
			0,
			.525
		],
		937: [
			0,
			.61111,
			0,
			0,
			.525
		],
		8216: [
			0,
			.61111,
			0,
			0,
			.525
		],
		8217: [
			0,
			.61111,
			0,
			0,
			.525
		],
		8242: [
			0,
			.61111,
			0,
			0,
			.525
		],
		9251: [
			.11111,
			.21944,
			0,
			0,
			.525
		]
	}
}, Fp = {
	slant: [
		.25,
		.25,
		.25
	],
	space: [
		0,
		0,
		0
	],
	stretch: [
		0,
		0,
		0
	],
	shrink: [
		0,
		0,
		0
	],
	xHeight: [
		.431,
		.431,
		.431
	],
	quad: [
		1,
		1.171,
		1.472
	],
	extraSpace: [
		0,
		0,
		0
	],
	num1: [
		.677,
		.732,
		.925
	],
	num2: [
		.394,
		.384,
		.387
	],
	num3: [
		.444,
		.471,
		.504
	],
	denom1: [
		.686,
		.752,
		1.025
	],
	denom2: [
		.345,
		.344,
		.532
	],
	sup1: [
		.413,
		.503,
		.504
	],
	sup2: [
		.363,
		.431,
		.404
	],
	sup3: [
		.289,
		.286,
		.294
	],
	sub1: [
		.15,
		.143,
		.2
	],
	sub2: [
		.247,
		.286,
		.4
	],
	supDrop: [
		.386,
		.353,
		.494
	],
	subDrop: [
		.05,
		.071,
		.1
	],
	delim1: [
		2.39,
		1.7,
		1.98
	],
	delim2: [
		1.01,
		1.157,
		1.42
	],
	axisHeight: [
		.25,
		.25,
		.25
	],
	defaultRuleThickness: [
		.04,
		.049,
		.049
	],
	bigOpSpacing1: [
		.111,
		.111,
		.111
	],
	bigOpSpacing2: [
		.166,
		.166,
		.166
	],
	bigOpSpacing3: [
		.2,
		.2,
		.2
	],
	bigOpSpacing4: [
		.6,
		.611,
		.611
	],
	bigOpSpacing5: [
		.1,
		.143,
		.143
	],
	sqrtRuleThickness: [
		.04,
		.04,
		.04
	],
	ptPerEm: [
		10,
		10,
		10
	],
	doubleRuleSep: [
		.2,
		.2,
		.2
	],
	arrayRuleWidth: [
		.04,
		.04,
		.04
	],
	fboxsep: [
		.3,
		.3,
		.3
	],
	fboxrule: [
		.04,
		.04,
		.04
	]
}, Ip = {
	Å: "A",
	Ð: "D",
	Þ: "o",
	å: "a",
	ð: "d",
	þ: "o",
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
function Lp(e, t) {
	Pp[e] = t;
}
function Rp(e, t, n) {
	if (!Pp[t]) throw Error("Font metrics not found for font: " + t + ".");
	var r = e.charCodeAt(0), i = Pp[t][r];
	if (!i && e[0] in Ip && (r = Ip[e[0]].charCodeAt(0), i = Pp[t][r]), !i && n === "text" && Qf(r) && (i = Pp[t][77]), i) return {
		depth: i[0],
		height: i[1],
		italic: i[2],
		skew: i[3],
		width: i[4]
	};
}
var zp = {};
function Bp(e) {
	var t = e >= 5 ? 0 : e >= 3 ? 1 : 2;
	if (!zp[t]) {
		var n = zp[t] = { cssEmPerMu: Fp.quad[t] / 18 };
		for (var r of Object.keys(Fp)) n[r] = Fp[r][t];
	}
	return zp[t];
}
var Vp = {
	math: {},
	text: {}
};
function z(e, t, n, r, i, a) {
	Vp[e][i] = {
		font: t,
		group: n,
		replace: r
	}, a && r && (Vp[e][r] = Vp[e][i]);
}
var B = "math", V = "text", H = "main", U = "ams", Hp = "accent-token", W = "bin", Up = "close", Wp = "inner", G = "mathord", Gp = "op-token", Kp = "open", qp = "punct", K = "rel", Jp = "spacing", q = "textord";
z(B, H, K, "≡", "\\equiv", !0), z(B, H, K, "≺", "\\prec", !0), z(B, H, K, "≻", "\\succ", !0), z(B, H, K, "∼", "\\sim", !0), z(B, H, K, "⊥", "\\perp"), z(B, H, K, "⪯", "\\preceq", !0), z(B, H, K, "⪰", "\\succeq", !0), z(B, H, K, "≃", "\\simeq", !0), z(B, H, K, "∣", "\\mid", !0), z(B, H, K, "≪", "\\ll", !0), z(B, H, K, "≫", "\\gg", !0), z(B, H, K, "≍", "\\asymp", !0), z(B, H, K, "∥", "\\parallel"), z(B, H, K, "⋈", "\\bowtie", !0), z(B, H, K, "⌣", "\\smile", !0), z(B, H, K, "⊑", "\\sqsubseteq", !0), z(B, H, K, "⊒", "\\sqsupseteq", !0), z(B, H, K, "≐", "\\doteq", !0), z(B, H, K, "⌢", "\\frown", !0), z(B, H, K, "∋", "\\ni", !0), z(B, H, K, "∝", "\\propto", !0), z(B, H, K, "⊢", "\\vdash", !0), z(B, H, K, "⊣", "\\dashv", !0), z(B, H, K, "∋", "\\owns"), z(B, H, qp, ".", "\\ldotp"), z(B, H, qp, "⋅", "\\cdotp"), z(B, H, qp, "⋅", "·"), z(V, H, q, "⋅", "·"), z(B, H, q, "#", "\\#"), z(V, H, q, "#", "\\#"), z(B, H, q, "&", "\\&"), z(V, H, q, "&", "\\&"), z(B, H, q, "ℵ", "\\aleph", !0), z(B, H, q, "∀", "\\forall", !0), z(B, H, q, "ℏ", "\\hbar", !0), z(B, H, q, "∃", "\\exists", !0), z(B, H, q, "∇", "\\nabla", !0), z(B, H, q, "♭", "\\flat", !0), z(B, H, q, "ℓ", "\\ell", !0), z(B, H, q, "♮", "\\natural", !0), z(B, H, q, "♣", "\\clubsuit", !0), z(B, H, q, "℘", "\\wp", !0), z(B, H, q, "♯", "\\sharp", !0), z(B, H, q, "♢", "\\diamondsuit", !0), z(B, H, q, "ℜ", "\\Re", !0), z(B, H, q, "♡", "\\heartsuit", !0), z(B, H, q, "ℑ", "\\Im", !0), z(B, H, q, "♠", "\\spadesuit", !0), z(B, H, q, "§", "\\S", !0), z(V, H, q, "§", "\\S"), z(B, H, q, "¶", "\\P", !0), z(V, H, q, "¶", "\\P"), z(B, H, q, "†", "\\dag"), z(V, H, q, "†", "\\dag"), z(V, H, q, "†", "\\textdagger"), z(B, H, q, "‡", "\\ddag"), z(V, H, q, "‡", "\\ddag"), z(V, H, q, "‡", "\\textdaggerdbl"), z(B, H, Up, "⎱", "\\rmoustache", !0), z(B, H, Kp, "⎰", "\\lmoustache", !0), z(B, H, Up, "⟯", "\\rgroup", !0), z(B, H, Kp, "⟮", "\\lgroup", !0), z(B, H, W, "∓", "\\mp", !0), z(B, H, W, "⊖", "\\ominus", !0), z(B, H, W, "⊎", "\\uplus", !0), z(B, H, W, "⊓", "\\sqcap", !0), z(B, H, W, "∗", "\\ast"), z(B, H, W, "⊔", "\\sqcup", !0), z(B, H, W, "◯", "\\bigcirc", !0), z(B, H, W, "∙", "\\bullet", !0), z(B, H, W, "‡", "\\ddagger"), z(B, H, W, "≀", "\\wr", !0), z(B, H, W, "⨿", "\\amalg"), z(B, H, W, "&", "\\And"), z(B, H, K, "⟵", "\\longleftarrow", !0), z(B, H, K, "⇐", "\\Leftarrow", !0), z(B, H, K, "⟸", "\\Longleftarrow", !0), z(B, H, K, "⟶", "\\longrightarrow", !0), z(B, H, K, "⇒", "\\Rightarrow", !0), z(B, H, K, "⟹", "\\Longrightarrow", !0), z(B, H, K, "↔", "\\leftrightarrow", !0), z(B, H, K, "⟷", "\\longleftrightarrow", !0), z(B, H, K, "⇔", "\\Leftrightarrow", !0), z(B, H, K, "⟺", "\\Longleftrightarrow", !0), z(B, H, K, "↦", "\\mapsto", !0), z(B, H, K, "⟼", "\\longmapsto", !0), z(B, H, K, "↗", "\\nearrow", !0), z(B, H, K, "↩", "\\hookleftarrow", !0), z(B, H, K, "↪", "\\hookrightarrow", !0), z(B, H, K, "↘", "\\searrow", !0), z(B, H, K, "↼", "\\leftharpoonup", !0), z(B, H, K, "⇀", "\\rightharpoonup", !0), z(B, H, K, "↙", "\\swarrow", !0), z(B, H, K, "↽", "\\leftharpoondown", !0), z(B, H, K, "⇁", "\\rightharpoondown", !0), z(B, H, K, "↖", "\\nwarrow", !0), z(B, H, K, "⇌", "\\rightleftharpoons", !0), z(B, U, K, "≮", "\\nless", !0), z(B, U, K, "", "\\@nleqslant"), z(B, U, K, "", "\\@nleqq"), z(B, U, K, "⪇", "\\lneq", !0), z(B, U, K, "≨", "\\lneqq", !0), z(B, U, K, "", "\\@lvertneqq"), z(B, U, K, "⋦", "\\lnsim", !0), z(B, U, K, "⪉", "\\lnapprox", !0), z(B, U, K, "⊀", "\\nprec", !0), z(B, U, K, "⋠", "\\npreceq", !0), z(B, U, K, "⋨", "\\precnsim", !0), z(B, U, K, "⪹", "\\precnapprox", !0), z(B, U, K, "≁", "\\nsim", !0), z(B, U, K, "", "\\@nshortmid"), z(B, U, K, "∤", "\\nmid", !0), z(B, U, K, "⊬", "\\nvdash", !0), z(B, U, K, "⊭", "\\nvDash", !0), z(B, U, K, "⋪", "\\ntriangleleft"), z(B, U, K, "⋬", "\\ntrianglelefteq", !0), z(B, U, K, "⊊", "\\subsetneq", !0), z(B, U, K, "", "\\@varsubsetneq"), z(B, U, K, "⫋", "\\subsetneqq", !0), z(B, U, K, "", "\\@varsubsetneqq"), z(B, U, K, "≯", "\\ngtr", !0), z(B, U, K, "", "\\@ngeqslant"), z(B, U, K, "", "\\@ngeqq"), z(B, U, K, "⪈", "\\gneq", !0), z(B, U, K, "≩", "\\gneqq", !0), z(B, U, K, "", "\\@gvertneqq"), z(B, U, K, "⋧", "\\gnsim", !0), z(B, U, K, "⪊", "\\gnapprox", !0), z(B, U, K, "⊁", "\\nsucc", !0), z(B, U, K, "⋡", "\\nsucceq", !0), z(B, U, K, "⋩", "\\succnsim", !0), z(B, U, K, "⪺", "\\succnapprox", !0), z(B, U, K, "≆", "\\ncong", !0), z(B, U, K, "", "\\@nshortparallel"), z(B, U, K, "∦", "\\nparallel", !0), z(B, U, K, "⊯", "\\nVDash", !0), z(B, U, K, "⋫", "\\ntriangleright"), z(B, U, K, "⋭", "\\ntrianglerighteq", !0), z(B, U, K, "", "\\@nsupseteqq"), z(B, U, K, "⊋", "\\supsetneq", !0), z(B, U, K, "", "\\@varsupsetneq"), z(B, U, K, "⫌", "\\supsetneqq", !0), z(B, U, K, "", "\\@varsupsetneqq"), z(B, U, K, "⊮", "\\nVdash", !0), z(B, U, K, "⪵", "\\precneqq", !0), z(B, U, K, "⪶", "\\succneqq", !0), z(B, U, K, "", "\\@nsubseteqq"), z(B, U, W, "⊴", "\\unlhd"), z(B, U, W, "⊵", "\\unrhd"), z(B, U, K, "↚", "\\nleftarrow", !0), z(B, U, K, "↛", "\\nrightarrow", !0), z(B, U, K, "⇍", "\\nLeftarrow", !0), z(B, U, K, "⇏", "\\nRightarrow", !0), z(B, U, K, "↮", "\\nleftrightarrow", !0), z(B, U, K, "⇎", "\\nLeftrightarrow", !0), z(B, U, K, "△", "\\vartriangle"), z(B, U, q, "ℏ", "\\hslash"), z(B, U, q, "▽", "\\triangledown"), z(B, U, q, "◊", "\\lozenge"), z(B, U, q, "Ⓢ", "\\circledS"), z(B, U, q, "®", "\\circledR"), z(V, U, q, "®", "\\circledR"), z(B, U, q, "∡", "\\measuredangle", !0), z(B, U, q, "∄", "\\nexists"), z(B, U, q, "℧", "\\mho"), z(B, U, q, "Ⅎ", "\\Finv", !0), z(B, U, q, "⅁", "\\Game", !0), z(B, U, q, "‵", "\\backprime"), z(B, U, q, "▲", "\\blacktriangle"), z(B, U, q, "▼", "\\blacktriangledown"), z(B, U, q, "■", "\\blacksquare"), z(B, U, q, "⧫", "\\blacklozenge"), z(B, U, q, "★", "\\bigstar"), z(B, U, q, "∢", "\\sphericalangle", !0), z(B, U, q, "∁", "\\complement", !0), z(B, U, q, "ð", "\\eth", !0), z(V, H, q, "ð", "ð"), z(B, U, q, "╱", "\\diagup"), z(B, U, q, "╲", "\\diagdown"), z(B, U, q, "□", "\\square"), z(B, U, q, "□", "\\Box"), z(B, U, q, "◊", "\\Diamond"), z(B, U, q, "¥", "\\yen", !0), z(V, U, q, "¥", "\\yen", !0), z(B, U, q, "✓", "\\checkmark", !0), z(V, U, q, "✓", "\\checkmark"), z(B, U, q, "ℶ", "\\beth", !0), z(B, U, q, "ℸ", "\\daleth", !0), z(B, U, q, "ℷ", "\\gimel", !0), z(B, U, q, "ϝ", "\\digamma", !0), z(B, U, q, "ϰ", "\\varkappa"), z(B, U, Kp, "┌", "\\@ulcorner", !0), z(B, U, Up, "┐", "\\@urcorner", !0), z(B, U, Kp, "└", "\\@llcorner", !0), z(B, U, Up, "┘", "\\@lrcorner", !0), z(B, U, K, "≦", "\\leqq", !0), z(B, U, K, "⩽", "\\leqslant", !0), z(B, U, K, "⪕", "\\eqslantless", !0), z(B, U, K, "≲", "\\lesssim", !0), z(B, U, K, "⪅", "\\lessapprox", !0), z(B, U, K, "≊", "\\approxeq", !0), z(B, U, W, "⋖", "\\lessdot"), z(B, U, K, "⋘", "\\lll", !0), z(B, U, K, "≶", "\\lessgtr", !0), z(B, U, K, "⋚", "\\lesseqgtr", !0), z(B, U, K, "⪋", "\\lesseqqgtr", !0), z(B, U, K, "≑", "\\doteqdot"), z(B, U, K, "≓", "\\risingdotseq", !0), z(B, U, K, "≒", "\\fallingdotseq", !0), z(B, U, K, "∽", "\\backsim", !0), z(B, U, K, "⋍", "\\backsimeq", !0), z(B, U, K, "⫅", "\\subseteqq", !0), z(B, U, K, "⋐", "\\Subset", !0), z(B, U, K, "⊏", "\\sqsubset", !0), z(B, U, K, "≼", "\\preccurlyeq", !0), z(B, U, K, "⋞", "\\curlyeqprec", !0), z(B, U, K, "≾", "\\precsim", !0), z(B, U, K, "⪷", "\\precapprox", !0), z(B, U, K, "⊲", "\\vartriangleleft"), z(B, U, K, "⊴", "\\trianglelefteq"), z(B, U, K, "⊨", "\\vDash", !0), z(B, U, K, "⊪", "\\Vvdash", !0), z(B, U, K, "⌣", "\\smallsmile"), z(B, U, K, "⌢", "\\smallfrown"), z(B, U, K, "≏", "\\bumpeq", !0), z(B, U, K, "≎", "\\Bumpeq", !0), z(B, U, K, "≧", "\\geqq", !0), z(B, U, K, "⩾", "\\geqslant", !0), z(B, U, K, "⪖", "\\eqslantgtr", !0), z(B, U, K, "≳", "\\gtrsim", !0), z(B, U, K, "⪆", "\\gtrapprox", !0), z(B, U, W, "⋗", "\\gtrdot"), z(B, U, K, "⋙", "\\ggg", !0), z(B, U, K, "≷", "\\gtrless", !0), z(B, U, K, "⋛", "\\gtreqless", !0), z(B, U, K, "⪌", "\\gtreqqless", !0), z(B, U, K, "≖", "\\eqcirc", !0), z(B, U, K, "≗", "\\circeq", !0), z(B, U, K, "≜", "\\triangleq", !0), z(B, U, K, "∼", "\\thicksim"), z(B, U, K, "≈", "\\thickapprox"), z(B, U, K, "⫆", "\\supseteqq", !0), z(B, U, K, "⋑", "\\Supset", !0), z(B, U, K, "⊐", "\\sqsupset", !0), z(B, U, K, "≽", "\\succcurlyeq", !0), z(B, U, K, "⋟", "\\curlyeqsucc", !0), z(B, U, K, "≿", "\\succsim", !0), z(B, U, K, "⪸", "\\succapprox", !0), z(B, U, K, "⊳", "\\vartriangleright"), z(B, U, K, "⊵", "\\trianglerighteq"), z(B, U, K, "⊩", "\\Vdash", !0), z(B, U, K, "∣", "\\shortmid"), z(B, U, K, "∥", "\\shortparallel"), z(B, U, K, "≬", "\\between", !0), z(B, U, K, "⋔", "\\pitchfork", !0), z(B, U, K, "∝", "\\varpropto"), z(B, U, K, "◀", "\\blacktriangleleft"), z(B, U, K, "∴", "\\therefore", !0), z(B, U, K, "∍", "\\backepsilon"), z(B, U, K, "▶", "\\blacktriangleright"), z(B, U, K, "∵", "\\because", !0), z(B, U, K, "⋘", "\\llless"), z(B, U, K, "⋙", "\\gggtr"), z(B, U, W, "⊲", "\\lhd"), z(B, U, W, "⊳", "\\rhd"), z(B, U, K, "≂", "\\eqsim", !0), z(B, H, K, "⋈", "\\Join"), z(B, U, K, "≑", "\\Doteq", !0), z(B, U, W, "∔", "\\dotplus", !0), z(B, U, W, "∖", "\\smallsetminus"), z(B, U, W, "⋒", "\\Cap", !0), z(B, U, W, "⋓", "\\Cup", !0), z(B, U, W, "⩞", "\\doublebarwedge", !0), z(B, U, W, "⊟", "\\boxminus", !0), z(B, U, W, "⊞", "\\boxplus", !0), z(B, U, W, "⋇", "\\divideontimes", !0), z(B, U, W, "⋉", "\\ltimes", !0), z(B, U, W, "⋊", "\\rtimes", !0), z(B, U, W, "⋋", "\\leftthreetimes", !0), z(B, U, W, "⋌", "\\rightthreetimes", !0), z(B, U, W, "⋏", "\\curlywedge", !0), z(B, U, W, "⋎", "\\curlyvee", !0), z(B, U, W, "⊝", "\\circleddash", !0), z(B, U, W, "⊛", "\\circledast", !0), z(B, U, W, "⋅", "\\centerdot"), z(B, U, W, "⊺", "\\intercal", !0), z(B, U, W, "⋒", "\\doublecap"), z(B, U, W, "⋓", "\\doublecup"), z(B, U, W, "⊠", "\\boxtimes", !0), z(B, U, K, "⇢", "\\dashrightarrow", !0), z(B, U, K, "⇠", "\\dashleftarrow", !0), z(B, U, K, "⇇", "\\leftleftarrows", !0), z(B, U, K, "⇆", "\\leftrightarrows", !0), z(B, U, K, "⇚", "\\Lleftarrow", !0), z(B, U, K, "↞", "\\twoheadleftarrow", !0), z(B, U, K, "↢", "\\leftarrowtail", !0), z(B, U, K, "↫", "\\looparrowleft", !0), z(B, U, K, "⇋", "\\leftrightharpoons", !0), z(B, U, K, "↶", "\\curvearrowleft", !0), z(B, U, K, "↺", "\\circlearrowleft", !0), z(B, U, K, "↰", "\\Lsh", !0), z(B, U, K, "⇈", "\\upuparrows", !0), z(B, U, K, "↿", "\\upharpoonleft", !0), z(B, U, K, "⇃", "\\downharpoonleft", !0), z(B, H, K, "⊶", "\\origof", !0), z(B, H, K, "⊷", "\\imageof", !0), z(B, U, K, "⊸", "\\multimap", !0), z(B, U, K, "↭", "\\leftrightsquigarrow", !0), z(B, U, K, "⇉", "\\rightrightarrows", !0), z(B, U, K, "⇄", "\\rightleftarrows", !0), z(B, U, K, "↠", "\\twoheadrightarrow", !0), z(B, U, K, "↣", "\\rightarrowtail", !0), z(B, U, K, "↬", "\\looparrowright", !0), z(B, U, K, "↷", "\\curvearrowright", !0), z(B, U, K, "↻", "\\circlearrowright", !0), z(B, U, K, "↱", "\\Rsh", !0), z(B, U, K, "⇊", "\\downdownarrows", !0), z(B, U, K, "↾", "\\upharpoonright", !0), z(B, U, K, "⇂", "\\downharpoonright", !0), z(B, U, K, "⇝", "\\rightsquigarrow", !0), z(B, U, K, "⇝", "\\leadsto"), z(B, U, K, "⇛", "\\Rrightarrow", !0), z(B, U, K, "↾", "\\restriction"), z(B, H, q, "‘", "`"), z(B, H, q, "$", "\\$"), z(V, H, q, "$", "\\$"), z(V, H, q, "$", "\\textdollar"), z(B, H, q, "%", "\\%"), z(V, H, q, "%", "\\%"), z(B, H, q, "_", "\\_"), z(V, H, q, "_", "\\_"), z(V, H, q, "_", "\\textunderscore"), z(B, H, q, "∠", "\\angle", !0), z(B, H, q, "∞", "\\infty", !0), z(B, H, q, "′", "\\prime"), z(B, H, q, "△", "\\triangle"), z(B, H, q, "Γ", "\\Gamma", !0), z(B, H, q, "Δ", "\\Delta", !0), z(B, H, q, "Θ", "\\Theta", !0), z(B, H, q, "Λ", "\\Lambda", !0), z(B, H, q, "Ξ", "\\Xi", !0), z(B, H, q, "Π", "\\Pi", !0), z(B, H, q, "Σ", "\\Sigma", !0), z(B, H, q, "Υ", "\\Upsilon", !0), z(B, H, q, "Φ", "\\Phi", !0), z(B, H, q, "Ψ", "\\Psi", !0), z(B, H, q, "Ω", "\\Omega", !0), z(B, H, q, "A", "Α"), z(B, H, q, "B", "Β"), z(B, H, q, "E", "Ε"), z(B, H, q, "Z", "Ζ"), z(B, H, q, "H", "Η"), z(B, H, q, "I", "Ι"), z(B, H, q, "K", "Κ"), z(B, H, q, "M", "Μ"), z(B, H, q, "N", "Ν"), z(B, H, q, "O", "Ο"), z(B, H, q, "P", "Ρ"), z(B, H, q, "T", "Τ"), z(B, H, q, "X", "Χ"), z(B, H, q, "¬", "\\neg", !0), z(B, H, q, "¬", "\\lnot"), z(B, H, q, "⊤", "\\top"), z(B, H, q, "⊥", "\\bot"), z(B, H, q, "∅", "\\emptyset"), z(B, U, q, "∅", "\\varnothing"), z(B, H, G, "α", "\\alpha", !0), z(B, H, G, "β", "\\beta", !0), z(B, H, G, "γ", "\\gamma", !0), z(B, H, G, "δ", "\\delta", !0), z(B, H, G, "ϵ", "\\epsilon", !0), z(B, H, G, "ζ", "\\zeta", !0), z(B, H, G, "η", "\\eta", !0), z(B, H, G, "θ", "\\theta", !0), z(B, H, G, "ι", "\\iota", !0), z(B, H, G, "κ", "\\kappa", !0), z(B, H, G, "λ", "\\lambda", !0), z(B, H, G, "μ", "\\mu", !0), z(B, H, G, "ν", "\\nu", !0), z(B, H, G, "ξ", "\\xi", !0), z(B, H, G, "ο", "\\omicron", !0), z(B, H, G, "π", "\\pi", !0), z(B, H, G, "ρ", "\\rho", !0), z(B, H, G, "σ", "\\sigma", !0), z(B, H, G, "τ", "\\tau", !0), z(B, H, G, "υ", "\\upsilon", !0), z(B, H, G, "ϕ", "\\phi", !0), z(B, H, G, "χ", "\\chi", !0), z(B, H, G, "ψ", "\\psi", !0), z(B, H, G, "ω", "\\omega", !0), z(B, H, G, "ε", "\\varepsilon", !0), z(B, H, G, "ϑ", "\\vartheta", !0), z(B, H, G, "ϖ", "\\varpi", !0), z(B, H, G, "ϱ", "\\varrho", !0), z(B, H, G, "ς", "\\varsigma", !0), z(B, H, G, "φ", "\\varphi", !0), z(B, H, W, "∗", "*", !0), z(B, H, W, "+", "+"), z(B, H, W, "−", "-", !0), z(B, H, W, "⋅", "\\cdot", !0), z(B, H, W, "∘", "\\circ", !0), z(B, H, W, "÷", "\\div", !0), z(B, H, W, "±", "\\pm", !0), z(B, H, W, "×", "\\times", !0), z(B, H, W, "∩", "\\cap", !0), z(B, H, W, "∪", "\\cup", !0), z(B, H, W, "∖", "\\setminus", !0), z(B, H, W, "∧", "\\land"), z(B, H, W, "∨", "\\lor"), z(B, H, W, "∧", "\\wedge", !0), z(B, H, W, "∨", "\\vee", !0), z(B, H, q, "√", "\\surd"), z(B, H, Kp, "⟨", "\\langle", !0), z(B, H, Kp, "∣", "\\lvert"), z(B, H, Kp, "∥", "\\lVert"), z(B, H, Up, "?", "?"), z(B, H, Up, "!", "!"), z(B, H, Up, "⟩", "\\rangle", !0), z(B, H, Up, "∣", "\\rvert"), z(B, H, Up, "∥", "\\rVert"), z(B, H, K, "=", "="), z(B, H, K, ":", ":"), z(B, H, K, "≈", "\\approx", !0), z(B, H, K, "≅", "\\cong", !0), z(B, H, K, "≥", "\\ge"), z(B, H, K, "≥", "\\geq", !0), z(B, H, K, "←", "\\gets"), z(B, H, K, ">", "\\gt", !0), z(B, H, K, "∈", "\\in", !0), z(B, H, K, "", "\\@not"), z(B, H, K, "⊂", "\\subset", !0), z(B, H, K, "⊃", "\\supset", !0), z(B, H, K, "⊆", "\\subseteq", !0), z(B, H, K, "⊇", "\\supseteq", !0), z(B, U, K, "⊈", "\\nsubseteq", !0), z(B, U, K, "⊉", "\\nsupseteq", !0), z(B, H, K, "⊨", "\\models"), z(B, H, K, "←", "\\leftarrow", !0), z(B, H, K, "≤", "\\le"), z(B, H, K, "≤", "\\leq", !0), z(B, H, K, "<", "\\lt", !0), z(B, H, K, "→", "\\rightarrow", !0), z(B, H, K, "→", "\\to"), z(B, U, K, "≱", "\\ngeq", !0), z(B, U, K, "≰", "\\nleq", !0), z(B, H, Jp, "\xA0", "\\ "), z(B, H, Jp, "\xA0", "\\space"), z(B, H, Jp, "\xA0", "\\nobreakspace"), z(V, H, Jp, "\xA0", "\\ "), z(V, H, Jp, "\xA0", " "), z(V, H, Jp, "\xA0", "\\space"), z(V, H, Jp, "\xA0", "\\nobreakspace"), z(B, H, Jp, "", "\\nobreak"), z(B, H, Jp, "", "\\allowbreak"), z(B, H, qp, ",", ","), z(B, H, qp, ";", ";"), z(B, U, W, "⊼", "\\barwedge", !0), z(B, U, W, "⊻", "\\veebar", !0), z(B, H, W, "⊙", "\\odot", !0), z(B, H, W, "⊕", "\\oplus", !0), z(B, H, W, "⊗", "\\otimes", !0), z(B, H, q, "∂", "\\partial", !0), z(B, H, W, "⊘", "\\oslash", !0), z(B, U, W, "⊚", "\\circledcirc", !0), z(B, U, W, "⊡", "\\boxdot", !0), z(B, H, W, "△", "\\bigtriangleup"), z(B, H, W, "▽", "\\bigtriangledown"), z(B, H, W, "†", "\\dagger"), z(B, H, W, "⋄", "\\diamond"), z(B, H, W, "⋆", "\\star"), z(B, H, W, "◃", "\\triangleleft"), z(B, H, W, "▹", "\\triangleright"), z(B, H, Kp, "{", "\\{"), z(V, H, q, "{", "\\{"), z(V, H, q, "{", "\\textbraceleft"), z(B, H, Up, "}", "\\}"), z(V, H, q, "}", "\\}"), z(V, H, q, "}", "\\textbraceright"), z(B, H, Kp, "{", "\\lbrace"), z(B, H, Up, "}", "\\rbrace"), z(B, H, Kp, "[", "\\lbrack", !0), z(V, H, q, "[", "\\lbrack", !0), z(B, H, Up, "]", "\\rbrack", !0), z(V, H, q, "]", "\\rbrack", !0), z(B, H, Kp, "(", "\\lparen", !0), z(B, H, Up, ")", "\\rparen", !0), z(V, H, q, "<", "\\textless", !0), z(V, H, q, ">", "\\textgreater", !0), z(B, H, Kp, "⌊", "\\lfloor", !0), z(B, H, Up, "⌋", "\\rfloor", !0), z(B, H, Kp, "⌈", "\\lceil", !0), z(B, H, Up, "⌉", "\\rceil", !0), z(B, H, q, "\\", "\\backslash"), z(B, H, q, "∣", "|"), z(B, H, q, "∣", "\\vert"), z(V, H, q, "|", "\\textbar", !0), z(B, H, q, "∥", "\\|"), z(B, H, q, "∥", "\\Vert"), z(V, H, q, "∥", "\\textbardbl"), z(V, H, q, "~", "\\textasciitilde"), z(V, H, q, "\\", "\\textbackslash"), z(V, H, q, "^", "\\textasciicircum"), z(B, H, K, "↑", "\\uparrow", !0), z(B, H, K, "⇑", "\\Uparrow", !0), z(B, H, K, "↓", "\\downarrow", !0), z(B, H, K, "⇓", "\\Downarrow", !0), z(B, H, K, "↕", "\\updownarrow", !0), z(B, H, K, "⇕", "\\Updownarrow", !0), z(B, H, Gp, "∐", "\\coprod"), z(B, H, Gp, "⋁", "\\bigvee"), z(B, H, Gp, "⋀", "\\bigwedge"), z(B, H, Gp, "⨄", "\\biguplus"), z(B, H, Gp, "⋂", "\\bigcap"), z(B, H, Gp, "⋃", "\\bigcup"), z(B, H, Gp, "∫", "\\int"), z(B, H, Gp, "∫", "\\intop"), z(B, H, Gp, "∬", "\\iint"), z(B, H, Gp, "∭", "\\iiint"), z(B, H, Gp, "∏", "\\prod"), z(B, H, Gp, "∑", "\\sum"), z(B, H, Gp, "⨂", "\\bigotimes"), z(B, H, Gp, "⨁", "\\bigoplus"), z(B, H, Gp, "⨀", "\\bigodot"), z(B, H, Gp, "∮", "\\oint"), z(B, H, Gp, "∯", "\\oiint"), z(B, H, Gp, "∰", "\\oiiint"), z(B, H, Gp, "⨆", "\\bigsqcup"), z(B, H, Gp, "∫", "\\smallint"), z(V, H, Wp, "…", "\\textellipsis"), z(B, H, Wp, "…", "\\mathellipsis"), z(V, H, Wp, "…", "\\ldots", !0), z(B, H, Wp, "…", "\\ldots", !0), z(B, H, Wp, "⋯", "\\@cdots", !0), z(B, H, Wp, "⋱", "\\ddots", !0), z(B, H, q, "⋮", "\\varvdots"), z(V, H, q, "⋮", "\\varvdots"), z(B, H, Hp, "ˊ", "\\acute"), z(B, H, Hp, "ˋ", "\\grave"), z(B, H, Hp, "¨", "\\ddot"), z(B, H, Hp, "~", "\\tilde"), z(B, H, Hp, "ˉ", "\\bar"), z(B, H, Hp, "˘", "\\breve"), z(B, H, Hp, "ˇ", "\\check"), z(B, H, Hp, "^", "\\hat"), z(B, H, Hp, "⃗", "\\vec"), z(B, H, Hp, "˙", "\\dot"), z(B, H, Hp, "˚", "\\mathring"), z(B, H, G, "", "\\@imath"), z(B, H, G, "", "\\@jmath"), z(B, H, q, "ı", "ı"), z(B, H, q, "ȷ", "ȷ"), z(V, H, q, "ı", "\\i", !0), z(V, H, q, "ȷ", "\\j", !0), z(V, H, q, "ß", "\\ss", !0), z(V, H, q, "æ", "\\ae", !0), z(V, H, q, "œ", "\\oe", !0), z(V, H, q, "ø", "\\o", !0), z(V, H, q, "Æ", "\\AE", !0), z(V, H, q, "Œ", "\\OE", !0), z(V, H, q, "Ø", "\\O", !0), z(V, H, Hp, "ˊ", "\\'"), z(V, H, Hp, "ˋ", "\\`"), z(V, H, Hp, "ˆ", "\\^"), z(V, H, Hp, "˜", "\\~"), z(V, H, Hp, "ˉ", "\\="), z(V, H, Hp, "˘", "\\u"), z(V, H, Hp, "˙", "\\."), z(V, H, Hp, "¸", "\\c"), z(V, H, Hp, "˚", "\\r"), z(V, H, Hp, "ˇ", "\\v"), z(V, H, Hp, "¨", "\\\""), z(V, H, Hp, "˝", "\\H"), z(V, H, Hp, "◯", "\\textcircled");
var Yp = {
	"--": !0,
	"---": !0,
	"``": !0,
	"''": !0
};
z(V, H, q, "–", "--", !0), z(V, H, q, "–", "\\textendash"), z(V, H, q, "—", "---", !0), z(V, H, q, "—", "\\textemdash"), z(V, H, q, "‘", "`", !0), z(V, H, q, "‘", "\\textquoteleft"), z(V, H, q, "’", "'", !0), z(V, H, q, "’", "\\textquoteright"), z(V, H, q, "“", "``", !0), z(V, H, q, "“", "\\textquotedblleft"), z(V, H, q, "”", "''", !0), z(V, H, q, "”", "\\textquotedblright"), z(B, H, q, "°", "\\degree", !0), z(V, H, q, "°", "\\degree"), z(V, H, q, "°", "\\textdegree", !0), z(B, H, q, "£", "\\pounds"), z(B, H, q, "£", "\\mathsterling", !0), z(V, H, q, "£", "\\pounds"), z(V, H, q, "£", "\\textsterling", !0), z(B, U, q, "✠", "\\maltese"), z(V, U, q, "✠", "\\maltese");
for (var Xp = "0123456789/@.\"", Zp = 0; Zp < Xp.length; Zp++) {
	var Qp = Xp.charAt(Zp);
	z(B, H, q, Qp, Qp);
}
for (var $p = "0123456789!@*()-=+\";:?/.,", em = 0; em < $p.length; em++) {
	var tm = $p.charAt(em);
	z(V, H, q, tm, tm);
}
for (var nm = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", rm = 0; rm < nm.length; rm++) {
	var im = nm.charAt(rm);
	z(B, H, G, im, im), z(V, H, q, im, im);
}
z(B, U, q, "C", "ℂ"), z(V, U, q, "C", "ℂ"), z(B, U, q, "H", "ℍ"), z(V, U, q, "H", "ℍ"), z(B, U, q, "N", "ℕ"), z(V, U, q, "N", "ℕ"), z(B, U, q, "P", "ℙ"), z(V, U, q, "P", "ℙ"), z(B, U, q, "Q", "ℚ"), z(V, U, q, "Q", "ℚ"), z(B, U, q, "R", "ℝ"), z(V, U, q, "R", "ℝ"), z(B, U, q, "Z", "ℤ"), z(V, U, q, "Z", "ℤ"), z(B, H, G, "h", "ℎ"), z(V, H, G, "h", "ℎ");
for (var J, am = 0; am < nm.length; am++) {
	var om = nm.charAt(am);
	J = String.fromCharCode(55349, 56320 + am), z(B, H, G, om, J), z(V, H, q, om, J), J = String.fromCharCode(55349, 56372 + am), z(B, H, G, om, J), z(V, H, q, om, J), J = String.fromCharCode(55349, 56424 + am), z(B, H, G, om, J), z(V, H, q, om, J), J = String.fromCharCode(55349, 56580 + am), z(B, H, G, om, J), z(V, H, q, om, J), J = String.fromCharCode(55349, 56684 + am), z(B, H, G, om, J), z(V, H, q, om, J), J = String.fromCharCode(55349, 56736 + am), z(B, H, G, om, J), z(V, H, q, om, J), J = String.fromCharCode(55349, 56788 + am), z(B, H, G, om, J), z(V, H, q, om, J), J = String.fromCharCode(55349, 56840 + am), z(B, H, G, om, J), z(V, H, q, om, J), J = String.fromCharCode(55349, 56944 + am), z(B, H, G, om, J), z(V, H, q, om, J), am < 26 && (J = String.fromCharCode(55349, 56632 + am), z(B, H, G, om, J), z(V, H, q, om, J), J = String.fromCharCode(55349, 56476 + am), z(B, H, G, om, J), z(V, H, q, om, J));
}
J = String.fromCharCode(55349, 56668), z(B, H, G, "k", J), z(V, H, q, "k", J);
for (var sm = 0; sm < 10; sm++) {
	var cm = sm.toString();
	J = String.fromCharCode(55349, 57294 + sm), z(B, H, G, cm, J), z(V, H, q, cm, J), J = String.fromCharCode(55349, 57314 + sm), z(B, H, G, cm, J), z(V, H, q, cm, J), J = String.fromCharCode(55349, 57324 + sm), z(B, H, G, cm, J), z(V, H, q, cm, J), J = String.fromCharCode(55349, 57334 + sm), z(B, H, G, cm, J), z(V, H, q, cm, J);
}
for (var lm = "ÐÞþ", um = 0; um < lm.length; um++) {
	var dm = lm.charAt(um);
	z(B, H, G, dm, dm), z(V, H, q, dm, dm);
}
var fm = {
	mathClass: "mathbf",
	textClass: "textbf",
	font: "Main-Bold"
}, pm = {
	mathClass: "mathnormal",
	textClass: "textit",
	font: "Math-Italic"
}, mm = {
	mathClass: "boldsymbol",
	textClass: "boldsymbol",
	font: "Main-BoldItalic"
}, hm = {
	mathClass: "mathscr",
	textClass: "textscr",
	font: "Script-Regular"
}, gm = {
	mathClass: "",
	textClass: "",
	font: ""
}, _m = {
	mathClass: "mathfrak",
	textClass: "textfrak",
	font: "Fraktur-Regular"
}, vm = {
	mathClass: "mathbb",
	textClass: "textbb",
	font: "AMS-Regular"
}, ym = {
	mathClass: "mathboldfrak",
	textClass: "textboldfrak",
	font: "Fraktur-Regular"
}, bm = {
	mathClass: "mathsf",
	textClass: "textsf",
	font: "SansSerif-Regular"
}, xm = {
	mathClass: "mathboldsf",
	textClass: "textboldsf",
	font: "SansSerif-Bold"
}, Sm = {
	mathClass: "mathitsf",
	textClass: "textitsf",
	font: "SansSerif-Italic"
}, Cm = {
	mathClass: "mathtt",
	textClass: "texttt",
	font: "Typewriter-Regular"
}, wm = [
	fm,
	fm,
	pm,
	pm,
	mm,
	mm,
	hm,
	gm,
	gm,
	gm,
	_m,
	_m,
	vm,
	vm,
	ym,
	ym,
	bm,
	bm,
	xm,
	xm,
	Sm,
	Sm,
	gm,
	gm,
	Cm,
	Cm
], Tm = [
	fm,
	gm,
	bm,
	xm,
	Cm
], Em = (e) => {
	var t = e.charCodeAt(0), n = e.charCodeAt(1), r = (t - 55296) * 1024 + (n - 56320) + 65536;
	if (119808 <= r && r < 120484) return wm[Math.floor((r - 119808) / 26)];
	if (120782 <= r && r <= 120831) return Tm[Math.floor((r - 120782) / 10)];
	if (r === 120485 || r === 120486) return wm[0];
	if (120486 < r && r < 120782) return gm;
	throw new F("Unsupported character: " + e);
};
function Dm(e) {
	var t = e.strict, n = e.errorCode, r = e.errorMsg, i = e.token, a = e.report, o = t;
	if (typeof t == "function") {
		if (a) o = t(n, r, i);
		else try {
			o = t(n, r, i);
		} catch {
			o = "error";
		}
	}
	switch (o) {
		case !0:
		case "error":
			if (a) throw new F("LaTeX-incompatible input and strict mode is set to 'error': " + (r + " [" + n + "]"), i);
			return !0;
		case !1:
		case "ignore":
			if (!a) return !1;
			break;
		default: if (typeof console < "u" && console.warn("LaTeX-incompatible input and strict mode is set to 'warn': " + (r + " [" + n + "]")), !a) return !1;
	}
}
var Om = function(e, t, n) {
	if (Vp[n][e]) {
		var r = Vp[n][e].replace;
		r && (e = r);
	}
	return {
		value: e,
		metrics: Rp(e, t, n)
	};
}, km = function(e, t, n, r, i) {
	var a = Om(e, t, n), o = a.metrics;
	e = a.value;
	var s;
	if (o) {
		var c = o.italic;
		(n === "text" || r && r.font === "mathit") && (c = 0), s = new Dp(e, o.height, o.depth, c, o.skew, o.width, i);
	} else Dm({
		strict: r.strict,
		errorCode: "symbolNotInFont",
		errorMsg: "No character metrics for '" + e + "' in style '" + t + "' and mode '" + n + "'",
		report: !0
	}), s = new Dp(e, 0, 0, 0, 0, 0, i);
	s.maxFontSize = r.sizeMultiplier, r.style.isTight() && s.classes.push("mtight");
	var l = r.getColor();
	return l && (s.style.color = l), s;
}, Am = function(e, t, n, r) {
	return r === void 0 && (r = []), n.font === "boldsymbol" && Om(e, "Main-Bold", t).metrics ? km(e, "Main-Bold", t, n, r.concat(["mathbf"])) : e === "\\" || Vp[t][e].font === "main" ? km(e, "Main-Regular", t, n, r) : km(e, "AMS-Regular", t, n, r.concat(["amsrm"]));
}, jm = function(e, t, n) {
	return n !== "textord" && Om(e, "Math-BoldItalic", t).metrics ? {
		fontName: "Math-BoldItalic",
		fontClass: "boldsymbol"
	} : {
		fontName: "Main-Bold",
		fontClass: "mathbf"
	};
}, Mm = function(e, t) {
	var n = e.type === "mathord" ? "mathord" : "textord", r = e.mode, i = e.text, a = ["mord"], o = t.font, s = t.fontFamily, c = t.fontWeight, l = t.fontShape, u = r === "math" || r === "text" && !!o, d = u ? o : s, f = "", p = "";
	if (i.charCodeAt(0) === 55349) {
		var m = Em(i);
		f = m.font, p = m[r + "Class"];
	}
	if (f) return km(i, f, r, t, a.concat(p));
	if (d) {
		var h, g;
		if (d === "boldsymbol") {
			var _ = jm(i, r, n);
			h = _.fontName, g = [_.fontClass];
		} else u ? (h = Gm[o].fontName, g = [o]) : (h = Wm(s, c, l), g = [
			s,
			c,
			l
		]);
		if (Om(i, h, r).metrics) return km(i, h, r, t, a.concat(g));
		if (Object.prototype.hasOwnProperty.call(Yp, i) && h.slice(0, 10) === "Typewriter") {
			for (var v = [], y = 0; y < i.length; y++) v.push(km(i[y], h, r, t, a.concat(g)));
			return zm(v);
		}
	}
	if (n === "mathord") return km(i, "Math-Italic", r, t, a.concat(["mathnormal"]));
	if (n === "textord") {
		var b = Vp[r][i] && Vp[r][i].font;
		if (b === "ams") return km(i, Wm("amsrm", c, l), r, t, a.concat("amsrm", c, l));
		if (b === "main" || !b) return km(i, Wm("textrm", c, l), r, t, a.concat(c, l));
		var x = Wm(b, c, l);
		return km(i, x, r, t, a.concat(x, c, l));
	}
	throw Error("unexpected type: " + n + " in makeOrd");
}, Nm = (e, t) => {
	if (_p(e.classes) !== _p(t.classes) || e.skew !== t.skew || e.maxFontSize !== t.maxFontSize || e.italic !== 0 && e.hasClass("mathnormal")) return !1;
	if (e.classes.length === 1) {
		var n = e.classes[0];
		if (n === "mbin" || n === "mord") return !1;
	}
	for (var r of Object.keys(e.style)) if (e.style[r] !== t.style[r]) return !1;
	for (var i of Object.keys(t.style)) if (e.style[i] !== t.style[i]) return !1;
	return !0;
}, Pm = (e) => {
	for (var t = 0; t < e.length - 1; t++) {
		var n = e[t], r = e[t + 1];
		n instanceof Dp && r instanceof Dp && Nm(n, r) && (n.text += r.text, n.height = Math.max(n.height, r.height), n.depth = Math.max(n.depth, r.depth), n.italic = r.italic, e.splice(t + 1, 1), t--);
	}
	return e;
}, Fm = function(e) {
	for (var t = 0, n = 0, r = 0, i = 0; i < e.children.length; i++) {
		var a = e.children[i];
		a.height > t && (t = a.height), a.depth > n && (n = a.depth), a.maxFontSize > r && (r = a.maxFontSize);
	}
	e.height = t, e.depth = n, e.maxFontSize = r;
}, Y = function(e, t, n, r) {
	var i = new Cp(e, t, n, r);
	return Fm(i), i;
}, Im = (e, t, n, r) => new Cp(e, t, n, r), Lm = function(e, t, n) {
	var r = Y([e], [], t);
	return r.height = Math.max(n || t.fontMetrics().defaultRuleThickness, t.minRuleThickness), r.style.borderBottomWidth = R(r.height), r.maxFontSize = 1, r;
}, Rm = function(e, t, n, r) {
	var i = new wp(e, t, n, r);
	return Fm(i), i;
}, zm = function(e) {
	var t = new pp(e);
	return Fm(t), t;
}, Bm = function(e, t) {
	return e instanceof pp ? Y([], [e], t) : e;
}, Vm = function(e) {
	if (e.positionType === "individualShift") {
		for (var t = e.children, n = [t[0]], r = -t[0].shift - t[0].elem.depth, i = r, a = 1; a < t.length; a++) {
			var o = -t[a].shift - i - t[a].elem.depth, s = o - (t[a - 1].elem.height + t[a - 1].elem.depth);
			i += o, n.push({
				type: "kern",
				size: s
			}), n.push(t[a]);
		}
		return {
			children: n,
			depth: r
		};
	}
	var c;
	if (e.positionType === "top") {
		for (var l = e.positionData, u = 0; u < e.children.length; u++) {
			var d = e.children[u];
			l -= d.type === "kern" ? d.size : d.elem.height + d.elem.depth;
		}
		c = l;
	} else if (e.positionType === "bottom") c = -e.positionData;
	else {
		var f = e.children[0];
		if (f.type !== "elem") throw Error("First child must have type \"elem\".");
		if (e.positionType === "shift") c = -f.elem.depth - e.positionData;
		else if (e.positionType === "firstBaseline") c = -f.elem.depth;
		else throw Error("Invalid positionType " + e.positionType + ".");
	}
	return {
		children: e.children,
		depth: c
	};
}, Hm = function(e, t) {
	for (var n = Vm(e), r = n.children, i = n.depth, a = 0, o = 0; o < r.length; o++) {
		var s = r[o];
		if (s.type === "elem") {
			var c = s.elem;
			a = Math.max(a, c.maxFontSize, c.height);
		}
	}
	a += 2;
	var l = Y(["pstrut"], []);
	l.style.height = R(a);
	for (var u = [], d = i, f = i, p = i, m = 0; m < r.length; m++) {
		var h = r[m];
		if (h.type === "kern") p += h.size;
		else {
			var g = h.elem, _ = h.wrapperClasses || [], v = h.wrapperStyle || {}, y = Y(_, [l, g], void 0, v);
			y.style.top = R(-a - p - g.depth), h.marginLeft && (y.style.marginLeft = h.marginLeft), h.marginRight && (y.style.marginRight = h.marginRight), u.push(y), p += g.height + g.depth;
		}
		d = Math.min(d, p), f = Math.max(f, p);
	}
	var b = Y(["vlist"], u);
	b.style.height = R(f);
	var x;
	if (d < 0) {
		var S = Y(["vlist"], [Y([], [])]);
		S.style.height = R(-d), x = [Y(["vlist-r"], [b, Y(["vlist-s"], [new Dp("​")])]), Y(["vlist-r"], [S])];
	} else x = [Y(["vlist-r"], [b])];
	var C = Y(["vlist-t"], x);
	return x.length === 2 && C.classes.push("vlist-t2"), C.height = f, C.depth = -d, C;
}, Um = (e, t) => {
	var n = Y(["mspace"], [], t), r = L(e, t);
	return n.style.marginRight = R(r), n;
}, Wm = (e, t, n) => {
	var r, i;
	switch (e) {
		case "amsrm":
			r = "AMS";
			break;
		case "textrm":
			r = "Main";
			break;
		case "textsf":
			r = "SansSerif";
			break;
		case "texttt":
			r = "Typewriter";
			break;
		default: r = e;
	}
	return i = t === "textbf" && n === "textit" ? "BoldItalic" : t === "textbf" ? "Bold" : n === "textit" ? "Italic" : "Regular", r + "-" + i;
}, Gm = {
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
}, Km = {
	vec: [
		"vec",
		.471,
		.714
	],
	oiintSize1: [
		"oiintSize1",
		.957,
		.499
	],
	oiintSize2: [
		"oiintSize2",
		1.472,
		.659
	],
	oiiintSize1: [
		"oiiintSize1",
		1.304,
		.499
	],
	oiiintSize2: [
		"oiiintSize2",
		1.98,
		.659
	]
}, qm = function(e, t) {
	var n = Km[e], r = n[0], i = n[1], a = n[2], o = Im(["katex-overlay"], [new Op([new kp(r)], {
		width: R(i),
		height: R(a),
		style: "width:" + R(i),
		viewBox: "0 0 " + 1e3 * i + " " + 1e3 * a,
		preserveAspectRatio: "xMinYMin"
	})], t);
	return o.height = a, o.style.height = R(a), o.style.width = R(i), o;
}, Jm = {
	number: 3,
	unit: "mu"
}, Ym = {
	number: 4,
	unit: "mu"
}, Xm = {
	number: 5,
	unit: "mu"
}, Zm = {
	mord: {
		mop: Jm,
		mbin: Ym,
		mrel: Xm,
		minner: Jm
	},
	mop: {
		mord: Jm,
		mop: Jm,
		mrel: Xm,
		minner: Jm
	},
	mbin: {
		mord: Ym,
		mop: Ym,
		mopen: Ym,
		minner: Ym
	},
	mrel: {
		mord: Xm,
		mop: Xm,
		mopen: Xm,
		minner: Xm
	},
	mopen: {},
	mclose: {
		mop: Jm,
		mbin: Ym,
		mrel: Xm,
		minner: Jm
	},
	mpunct: {
		mord: Jm,
		mop: Jm,
		mrel: Xm,
		mopen: Jm,
		mclose: Jm,
		mpunct: Jm,
		minner: Jm
	},
	minner: {
		mord: Jm,
		mop: Jm,
		mbin: Ym,
		mrel: Xm,
		mopen: Jm,
		mpunct: Jm,
		minner: Jm
	}
}, Qm = {
	mord: { mop: Jm },
	mop: {
		mord: Jm,
		mop: Jm
	},
	mbin: {},
	mrel: {},
	mopen: {},
	mclose: { mop: Jm },
	mpunct: {},
	minner: { mop: Jm }
}, $m = {}, eh = {}, th = {};
function X(e) {
	for (var t = e.type, n = e.names, r = e.htmlBuilder, i = e.mathmlBuilder, a = 0; a < n.length; ++a) $m[n[a]] = e;
	t && (r && (eh[t] = r), i && (th[t] = i));
}
function nh(e) {
	var t = e.type, n = e.htmlBuilder, r = e.mathmlBuilder;
	n && (eh[t] = n), r && (th[t] = r);
}
var rh = function(e) {
	return e.type === "ordgroup" && e.body.length === 1 ? e.body[0] : e;
}, ih = function(e) {
	return e.type === "ordgroup" ? e.body : [e];
}, ah = /* @__PURE__ */ new Set([
	"leftmost",
	"mbin",
	"mopen",
	"mrel",
	"mop",
	"mpunct"
]), oh = /* @__PURE__ */ new Set([
	"rightmost",
	"mrel",
	"mclose",
	"mpunct"
]), sh = {
	display: I.DISPLAY,
	text: I.TEXT,
	script: I.SCRIPT,
	scriptscript: I.SCRIPTSCRIPT
}, ch = {
	mord: "mord",
	mop: "mop",
	mbin: "mbin",
	mrel: "mrel",
	mopen: "mopen",
	mclose: "mclose",
	mpunct: "mpunct",
	minner: "minner"
}, lh = function(e, t, n, r) {
	r === void 0 && (r = [null, null]);
	for (var i = [], a = 0; a < e.length; a++) {
		var o = hh(e[a], t);
		if (o instanceof pp) {
			var s = o.children;
			i.push(...s);
		} else i.push(o);
	}
	if (Pm(i), !n) return i;
	var c = t;
	if (e.length === 1) {
		var l = e[0];
		l.type === "sizing" ? c = t.havingSize(l.size) : l.type === "styling" && (c = t.havingStyle(sh[l.style]));
	}
	var u = Y([r[0] || "leftmost"], [], t), d = Y([r[1] || "rightmost"], [], t), f = n === "root";
	return uh(i, (e, t) => {
		var n = t.classes[0], r = e.classes[0];
		n === "mbin" && oh.has(r) ? t.classes[0] = "mord" : r === "mbin" && ah.has(n) && (e.classes[0] = "mord");
	}, { node: u }, d, f), uh(i, (e, t) => {
		var n = ph(t), r = ph(e), i = n && r ? e.hasClass("mtight") ? Qm[n]?.[r] : Zm[n]?.[r] : null;
		if (i) return Um(i, c);
	}, { node: u }, d, f), i;
}, uh = function(e, t, n, r, i) {
	r && e.push(r);
	for (var a = 0; a < e.length; a++) {
		var o = e[a], s = dh(o);
		if (s) {
			uh(s.children, t, n, null, i);
			continue;
		}
		var c = !o.hasClass("mspace");
		if (c) {
			var l = t(o, n.node);
			l && (n.insertAfter ? n.insertAfter(l) : (e.unshift(l), a++));
		}
		c ? n.node = o : i && o.hasClass("katex-newline") && (n.node = Y(["leftmost"])), n.insertAfter = ((t) => (n) => {
			e.splice(t + 1, 0, n), a++;
		})(a);
	}
	r && e.pop();
}, dh = function(e) {
	return e instanceof pp || e instanceof wp || e instanceof Cp && e.hasClass("enclosing") ? e : null;
}, fh = function(e, t) {
	var n = dh(e);
	if (n) {
		var r = n.children;
		if (r.length) {
			if (t === "right") return fh(r[r.length - 1], "right");
			if (t === "left") return fh(r[0], "left");
		}
	}
	return e;
}, ph = function(e, t) {
	return e ? (t && (e = fh(e, t)), ch[e.classes[0]] || null) : null;
}, mh = function(e, t) {
	var n = ["nulldelimiter"].concat(e.baseSizingClasses());
	return Y(t.concat(n));
}, hh = function(e, t, n) {
	if (!e) return Y();
	if (eh[e.type]) {
		var r = eh[e.type](e, t);
		if (n && t.size !== n.size) {
			r = Y(t.sizingClasses(n), [r], t);
			var i = t.sizeMultiplier / n.sizeMultiplier;
			r.height *= i, r.depth *= i;
		}
		return r;
	}
	throw new F("Got group of unknown type: '" + e.type + "'");
};
function gh(e, t) {
	var n = Y(["katex-base"], e, t), r = Y(["katex-strut"]);
	return r.style.height = R(n.height + n.depth), n.depth && (r.style.verticalAlign = R(-n.depth)), n.children.unshift(r), n;
}
function _h(e, t) {
	var n = null;
	e.length === 1 && e[0].type === "tag" && (n = e[0].tag, e = e[0].body);
	var r = lh(e, t, "root"), i;
	r.length === 2 && r[1].hasClass("katex-tag") && (i = r.pop());
	for (var a = [], o = [], s = 0; s < r.length; s++) if (o.push(r[s]), r[s].hasClass("mbin") || r[s].hasClass("mrel") || r[s].hasClass("allowbreak")) {
		for (var c = !1; s < r.length - 1 && r[s + 1].hasClass("mspace") && !r[s + 1].hasClass("katex-newline");) s++, o.push(r[s]), r[s].hasClass("nobreak") && (c = !0);
		c || (a.push(gh(o, t)), o = []);
	} else r[s].hasClass("katex-newline") && (o.pop(), o.length > 0 && (a.push(gh(o, t)), o = []), a.push(r[s]));
	o.length > 0 && a.push(gh(o, t));
	var l;
	n ? (l = gh(lh(n, t, !0), t), l.classes = ["katex-tag"], a.push(l)) : i && a.push(i);
	var u = Y(["katex-html"], a);
	if (u.setAttribute("aria-hidden", "true"), l) {
		var d = l.children[0];
		d.style.height = R(u.height + u.depth), u.depth && (d.style.verticalAlign = R(-u.depth));
	}
	return u;
}
function vh(e) {
	return new pp(e);
}
var Z = class {
	constructor(e, t, n) {
		this.type = void 0, this.attributes = void 0, this.children = void 0, this.classes = void 0, this.type = e, this.attributes = {}, this.children = t || [], this.classes = n || [];
	}
	setAttribute(e, t) {
		this.attributes[e] = t;
	}
	getAttribute(e) {
		return this.attributes[e];
	}
	toNode() {
		var e = document.createElementNS("http://www.w3.org/1998/Math/MathML", this.type);
		for (var t of Object.entries(this.attributes)) {
			var n = t[0], r = t[1];
			e.setAttribute(n, r);
		}
		this.classes.length > 0 && (e.className = _p(this.classes));
		for (var i = 0; i < this.children.length; i++) if (this.children[i] instanceof yh && this.children[i + 1] instanceof yh) {
			for (var a = this.children[i].toText() + this.children[++i].toText(); this.children[i + 1] instanceof yh;) a += this.children[++i].toText();
			e.appendChild(new yh(a).toNode());
		} else e.appendChild(this.children[i].toNode());
		return e;
	}
	toMarkup() {
		var e = "<" + this.type;
		for (var t of Object.entries(this.attributes)) {
			var n = t[0], r = t[1];
			e += " " + n + "=\"", e += Cf(r), e += "\"";
		}
		this.classes.length > 0 && (e += " class =\"" + Cf(_p(this.classes)) + "\""), e += ">";
		for (var i = 0; i < this.children.length; i++) e += this.children[i].toMarkup();
		return e += "</" + this.type + ">", e;
	}
	toText() {
		return this.children.map((e) => e.toText()).join("");
	}
}, yh = class {
	constructor(e) {
		this.text = void 0, this.text = e;
	}
	toNode() {
		return document.createTextNode(this.text);
	}
	toMarkup() {
		return Cf(this.toText());
	}
	toText() {
		return this.text;
	}
}, bh = class {
	constructor(e) {
		this.width = void 0, this.character = void 0, this.width = e, this.character = e >= .05555 && e <= .05556 ? " " : e >= .1666 && e <= .1667 ? " " : e >= .2222 && e <= .2223 ? " " : e >= .2777 && e <= .2778 ? "  " : e >= -.05556 && e <= -.05555 ? " ⁣" : e >= -.1667 && e <= -.1666 ? " ⁣" : e >= -.2223 && e <= -.2222 ? " ⁣" : e >= -.2778 && e <= -.2777 ? " ⁣" : null;
	}
	toNode() {
		if (this.character) return document.createTextNode(this.character);
		var e = document.createElementNS("http://www.w3.org/1998/Math/MathML", "mspace");
		return e.setAttribute("width", R(this.width)), e;
	}
	toMarkup() {
		return this.character ? "<mtext>" + this.character + "</mtext>" : "<mspace width=\"" + R(this.width) + "\"/>";
	}
	toText() {
		return this.character ? this.character : " ";
	}
}, xh = /* @__PURE__ */ new Set(["\\imath", "\\jmath"]), Sh = /* @__PURE__ */ new Set(["mrow", "mtable"]), Ch = function(e, t, n) {
	var r, i;
	return Vp[t][e] && Vp[t][e].replace && e.charCodeAt(0) !== 55349 && (!Object.prototype.hasOwnProperty.call(Yp, e) || (n == null || (r = n.fontFamily) == null ? void 0 : r.slice(4, 6)) !== "tt" && (n == null || (i = n.font) == null ? void 0 : i.slice(4, 6)) !== "tt") && (e = Vp[t][e].replace), new yh(e);
}, wh = function(e) {
	return e.length === 1 ? e[0] : new Z("mrow", e);
}, Th = {
	mathit: "italic",
	boldsymbol: (e) => e.type === "textord" ? "bold" : "bold-italic",
	mathbf: "bold",
	mathbb: "double-struck",
	mathsfit: "sans-serif-italic",
	mathfrak: "fraktur",
	mathscr: "script",
	mathcal: "script",
	mathsf: "sans-serif",
	mathtt: "monospace"
}, Eh = (e, t) => {
	if (e.mode === "text") {
		if (t.fontFamily === "texttt") return "monospace";
		if (t.fontFamily === "textsf") return t.fontShape === "textit" && t.fontWeight === "textbf" ? "sans-serif-bold-italic" : t.fontShape === "textit" ? "sans-serif-italic" : t.fontWeight === "textbf" ? "bold-sans-serif" : "sans-serif";
		if (t.fontShape === "textit" && t.fontWeight === "textbf") return "bold-italic";
		if (t.fontShape === "textit") return "italic";
		if (t.fontWeight === "textbf") return "bold";
	}
	var n = t.font;
	if (!n || n === "mathnormal") return null;
	var r = e.mode, i = Th[n];
	if (i) return typeof i == "function" ? i(e) : i;
	var a = e.text;
	if (xh.has(a)) return null;
	if (Vp[r][a]) {
		var o = Vp[r][a].replace;
		o && (a = o);
	}
	var s = Gm[n].fontName;
	return Rp(a, s, r) ? Gm[n].variant : null;
};
function Dh(e) {
	if (!e) return !1;
	if (e.type === "mi" && e.children.length === 1) {
		var t = e.children[0];
		return t instanceof yh && t.text === ".";
	}
	if (e.type === "mo" && e.children.length === 1 && e.getAttribute("separator") === "true" && e.getAttribute("lspace") === "0em" && e.getAttribute("rspace") === "0em") {
		var n = e.children[0];
		return n instanceof yh && n.text === ",";
	}
	return !1;
}
var Oh = function(e, t, n) {
	if (e.length === 1) {
		var r = Ah(e[0], t);
		return n && r instanceof Z && r.type === "mo" && (r.setAttribute("lspace", "0em"), r.setAttribute("rspace", "0em")), [r];
	}
	for (var i = [], a, o = 0; o < e.length; o++) {
		var s = Ah(e[o], t);
		if (s instanceof Z && a instanceof Z) {
			if (s.type === "mtext" && a.type === "mtext" && s.getAttribute("mathvariant") === a.getAttribute("mathvariant")) {
				a.children.push(...s.children);
				continue;
			}
			if (s.type === "mn" && a.type === "mn") {
				a.children.push(...s.children);
				continue;
			}
			if (Dh(s) && a.type === "mn") {
				a.children.push(...s.children);
				continue;
			}
			if (s.type === "mn" && Dh(a)) s.children = [...a.children, ...s.children], i.pop();
			else if ((s.type === "msup" || s.type === "msub") && s.children.length >= 1 && (a.type === "mn" || Dh(a))) {
				var c = s.children[0];
				c instanceof Z && c.type === "mn" && (c.children = [...a.children, ...c.children], i.pop());
			} else if (a.type === "mi" && a.children.length === 1) {
				var l = a.children[0];
				if (l instanceof yh && l.text === "̸" && (s.type === "mo" || s.type === "mi" || s.type === "mn")) {
					var u = s.children[0];
					u instanceof yh && u.text.length > 0 && (u.text = u.text.slice(0, 1) + "̸" + u.text.slice(1), i.pop());
				}
			}
		}
		i.push(s), a = s;
	}
	return i;
}, kh = function(e, t, n) {
	return wh(Oh(e, t, n));
}, Ah = function(e, t) {
	if (!e) return new Z("mrow");
	if (th[e.type]) return th[e.type](e, t);
	throw new F("Got group of unknown type: '" + e.type + "'");
};
function jh(e, t, n, r, i) {
	var a = Oh(e, n), o = a.length === 1 && a[0] instanceof Z && Sh.has(a[0].type) ? a[0] : new Z("mrow", a), s = new Z("annotation", [new yh(t)]);
	s.setAttribute("encoding", "application/x-tex");
	var c = new Z("math", [new Z("semantics", [o, s])]);
	return c.setAttribute("xmlns", "http://www.w3.org/1998/Math/MathML"), r && c.setAttribute("display", "block"), Y([i ? "katex" : "katex-mathml"], [c]);
}
var Mh = [
	[
		1,
		1,
		1
	],
	[
		2,
		1,
		1
	],
	[
		3,
		1,
		1
	],
	[
		4,
		2,
		1
	],
	[
		5,
		2,
		1
	],
	[
		6,
		3,
		1
	],
	[
		7,
		4,
		2
	],
	[
		8,
		6,
		3
	],
	[
		9,
		7,
		6
	],
	[
		10,
		8,
		7
	],
	[
		11,
		10,
		9
	]
], Nh = [
	.5,
	.6,
	.7,
	.8,
	.9,
	1,
	1.2,
	1.44,
	1.728,
	2.074,
	2.488
], Ph = function(e, t) {
	return t.size < 2 ? e : Mh[e - 1][t.size - 1];
}, Fh = class e {
	constructor(t) {
		this.style = void 0, this.color = void 0, this.size = void 0, this.textSize = void 0, this.phantom = void 0, this.font = void 0, this.fontFamily = void 0, this.fontWeight = void 0, this.fontShape = void 0, this.sizeMultiplier = void 0, this.maxSize = void 0, this.minRuleThickness = void 0, this._fontMetrics = void 0, this.strict = void 0, this.style = t.style, this.color = t.color, this.size = t.size || e.BASESIZE, this.textSize = t.textSize || this.size, this.phantom = !!t.phantom, this.font = t.font || "", this.fontFamily = t.fontFamily || "", this.fontWeight = t.fontWeight || "", this.fontShape = t.fontShape || "", this.sizeMultiplier = Nh[this.size - 1], this.maxSize = t.maxSize, this.minRuleThickness = t.minRuleThickness, this.strict = t.strict, this._fontMetrics = void 0;
	}
	extend(t) {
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
		return Object.assign(n, t), new e(n);
	}
	havingStyle(e) {
		return this.style === e ? this : this.extend({
			style: e,
			size: Ph(this.textSize, e)
		});
	}
	havingCrampedStyle() {
		return this.havingStyle(this.style.cramp());
	}
	havingSize(e) {
		return this.size === e && this.textSize === e ? this : this.extend({
			style: this.style.text(),
			size: e,
			textSize: e,
			sizeMultiplier: Nh[e - 1]
		});
	}
	havingBaseStyle(t) {
		t ||= this.style.text();
		var n = Ph(e.BASESIZE, t);
		return this.size === n && this.textSize === e.BASESIZE && this.style === t ? this : this.extend({
			style: t,
			size: n
		});
	}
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
			default: e = 6;
		}
		return this.extend({
			style: this.style.text(),
			size: e
		});
	}
	withColor(e) {
		return this.extend({ color: e });
	}
	withPhantom() {
		return this.extend({ phantom: !0 });
	}
	withFont(e) {
		return this.extend({ font: e });
	}
	withTextFontFamily(e) {
		return this.extend({
			fontFamily: e,
			font: ""
		});
	}
	withTextFontWeight(e) {
		return this.extend({
			fontWeight: e,
			font: ""
		});
	}
	withTextFontShape(e) {
		return this.extend({
			fontShape: e,
			font: ""
		});
	}
	sizingClasses(e) {
		return e.size === this.size ? [] : [
			"katex-sizing",
			"reset-size" + e.size,
			"size" + this.size
		];
	}
	baseSizingClasses() {
		return this.size === e.BASESIZE ? [] : [
			"katex-sizing",
			"reset-size" + this.size,
			"size" + e.BASESIZE
		];
	}
	fontMetrics() {
		return this._fontMetrics ||= Bp(this.size), this._fontMetrics;
	}
	getColor() {
		return this.phantom ? "transparent" : this.color;
	}
};
Fh.BASESIZE = 6;
var Ih = (e) => new Fh({
	style: e.displayMode ? I.DISPLAY : I.TEXT,
	maxSize: e.maxSize,
	minRuleThickness: e.minRuleThickness,
	strict: e.strict
}), Lh = function(e, t) {
	if (t.displayMode) {
		var n = ["katex-display"];
		t.leqno && n.push("leqno"), t.fleqn && n.push("fleqn"), e = Y(n, [e]);
	}
	return e;
}, Rh = function(e, t, n) {
	var r = Ih(n), i;
	return n.output === "mathml" ? jh(e, t, r, n.displayMode, !0) : (i = n.output === "html" ? Y(["katex"], [_h(e, r)]) : Y(["katex"], [jh(e, t, r, n.displayMode, !1), _h(e, r)]), Lh(i, n));
}, zh = function(e, t) {
	return Lh(Y(["katex"], [_h(e, Ih(t))]), t);
}, Bh = {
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
	xleftequilibrium: "⇋",
	"\\cdrightarrow": "→",
	"\\cdleftarrow": "←",
	"\\cdlongequal": "="
}, Vh = function(e) {
	var t = new Z("mo", [new yh(Bh[e.replace(/^\\/, "")])]);
	return t.setAttribute("stretchy", "true"), t;
}, Hh = {
	overrightarrow: [
		["rightarrow"],
		.888,
		522,
		"xMaxYMin"
	],
	overleftarrow: [
		["leftarrow"],
		.888,
		522,
		"xMinYMin"
	],
	underrightarrow: [
		["rightarrow"],
		.888,
		522,
		"xMaxYMin"
	],
	underleftarrow: [
		["leftarrow"],
		.888,
		522,
		"xMinYMin"
	],
	xrightarrow: [
		["rightarrow"],
		1.469,
		522,
		"xMaxYMin"
	],
	"\\cdrightarrow": [
		["rightarrow"],
		3,
		522,
		"xMaxYMin"
	],
	xleftarrow: [
		["leftarrow"],
		1.469,
		522,
		"xMinYMin"
	],
	"\\cdleftarrow": [
		["leftarrow"],
		3,
		522,
		"xMinYMin"
	],
	Overrightarrow: [
		["doublerightarrow"],
		.888,
		560,
		"xMaxYMin"
	],
	xRightarrow: [
		["doublerightarrow"],
		1.526,
		560,
		"xMaxYMin"
	],
	xLeftarrow: [
		["doubleleftarrow"],
		1.526,
		560,
		"xMinYMin"
	],
	overleftharpoon: [
		["leftharpoon"],
		.888,
		522,
		"xMinYMin"
	],
	xleftharpoonup: [
		["leftharpoon"],
		.888,
		522,
		"xMinYMin"
	],
	xleftharpoondown: [
		["leftharpoondown"],
		.888,
		522,
		"xMinYMin"
	],
	overrightharpoon: [
		["rightharpoon"],
		.888,
		522,
		"xMaxYMin"
	],
	xrightharpoonup: [
		["rightharpoon"],
		.888,
		522,
		"xMaxYMin"
	],
	xrightharpoondown: [
		["rightharpoondown"],
		.888,
		522,
		"xMaxYMin"
	],
	xlongequal: [
		["longequal"],
		.888,
		334,
		"xMinYMin"
	],
	"\\cdlongequal": [
		["longequal"],
		3,
		334,
		"xMinYMin"
	],
	xtwoheadleftarrow: [
		["twoheadleftarrow"],
		.888,
		334,
		"xMinYMin"
	],
	xtwoheadrightarrow: [
		["twoheadrightarrow"],
		.888,
		334,
		"xMaxYMin"
	],
	overleftrightarrow: [
		["leftarrow", "rightarrow"],
		.888,
		522
	],
	overbrace: [
		[
			"leftbrace",
			"midbrace",
			"rightbrace"
		],
		1.6,
		548
	],
	underbrace: [
		[
			"leftbraceunder",
			"midbraceunder",
			"rightbraceunder"
		],
		1.6,
		548
	],
	underleftrightarrow: [
		["leftarrow", "rightarrow"],
		.888,
		522
	],
	xleftrightarrow: [
		["leftarrow", "rightarrow"],
		1.75,
		522
	],
	xLeftrightarrow: [
		["doubleleftarrow", "doublerightarrow"],
		1.75,
		560
	],
	xrightleftharpoons: [
		["leftharpoondownplus", "rightharpoonplus"],
		1.75,
		716
	],
	xleftrightharpoons: [
		["leftharpoonplus", "rightharpoondownplus"],
		1.75,
		716
	],
	xhookleftarrow: [
		["leftarrow", "righthook"],
		1.08,
		522
	],
	xhookrightarrow: [
		["lefthook", "rightarrow"],
		1.08,
		522
	],
	overlinesegment: [
		["leftlinesegment", "rightlinesegment"],
		.888,
		522
	],
	underlinesegment: [
		["leftlinesegment", "rightlinesegment"],
		.888,
		522
	],
	overbracket: [
		["leftbracketover", "rightbracketover"],
		1.6,
		440
	],
	underbracket: [
		["leftbracketunder", "rightbracketunder"],
		1.6,
		410
	],
	overgroup: [
		["leftgroup", "rightgroup"],
		.888,
		342
	],
	undergroup: [
		["leftgroupunder", "rightgroupunder"],
		.888,
		342
	],
	xmapsto: [
		["leftmapsto", "rightarrow"],
		1.5,
		522
	],
	xtofrom: [
		["leftToFrom", "rightToFrom"],
		1.75,
		528
	],
	xrightleftarrows: [
		["baraboveleftarrow", "rightarrowabovebar"],
		1.75,
		901
	],
	xrightequilibrium: [
		["baraboveshortleftharpoon", "rightharpoonaboveshortbar"],
		1.75,
		716
	],
	xleftequilibrium: [
		["shortbaraboveleftharpoon", "shortrightharpoonabovebar"],
		1.75,
		716
	]
}, Uh = /* @__PURE__ */ new Set([
	"widehat",
	"widecheck",
	"widetilde",
	"utilde"
]), Wh = function(e, t) {
	function n() {
		var n = 4e5, r = e.label.slice(1);
		if (Uh.has(r) && "base" in e) {
			var i = e.base.type === "ordgroup" ? e.base.body.length : 1, a, o, s;
			if (i > 5) r === "widehat" || r === "widecheck" ? (a = 420, n = 2364, s = .42, o = r + "4") : (a = 312, n = 2340, s = .34, o = "tilde4");
			else {
				var c = [
					1,
					1,
					2,
					2,
					3,
					3
				][i];
				r === "widehat" || r === "widecheck" ? (n = [
					0,
					1062,
					2364,
					2364,
					2364
				][c], a = [
					0,
					239,
					300,
					360,
					420
				][c], s = [
					0,
					.24,
					.3,
					.3,
					.36,
					.42
				][c], o = r + c) : (n = [
					0,
					600,
					1033,
					2339,
					2340
				][c], a = [
					0,
					260,
					286,
					306,
					312
				][c], s = [
					0,
					.26,
					.286,
					.3,
					.306,
					.34
				][c], o = "tilde" + c);
			}
			return {
				span: Im([], [new Op([new kp(o)], {
					width: "100%",
					height: R(s),
					viewBox: "0 0 " + n + " " + a,
					preserveAspectRatio: "none"
				})], t),
				minWidth: 0,
				height: s
			};
		}
		var l = [], u = Hh[r];
		if (!u) throw Error("No SVG data for \"" + r + "\".");
		var d = u[0], f = u[1], p = u[2], m = p / 1e3, h = d.length, g, _;
		if (h === 1) {
			if (u.length !== 4) throw Error("Expected 4-tuple for single-path SVG data \"" + r + "\".");
			g = ["hide-tail"], _ = [u[3]];
		} else if (h === 2) g = ["halfarrow-left", "halfarrow-right"], _ = ["xMinYMin", "xMaxYMin"];
		else if (h === 3) g = [
			"brace-left",
			"brace-center",
			"brace-right"
		], _ = [
			"xMinYMin",
			"xMidYMin",
			"xMaxYMin"
		];
		else throw Error("Correct katexImagesData or update code here to support\n                    " + h + " children.");
		for (var v = 0; v < h; v++) {
			var y = new Op([new kp(d[v])], {
				width: "400em",
				height: R(m),
				viewBox: "0 0 " + n + " " + p,
				preserveAspectRatio: _[v] + " slice"
			}), b = Im([g[v]], [y], t);
			if (h === 1) return {
				span: b,
				minWidth: f,
				height: m
			};
			b.style.height = R(m), l.push(b);
		}
		return {
			span: Y(["katex-stretchy"], l, t),
			minWidth: f,
			height: m
		};
	}
	var r = n(), i = r.span, a = r.minWidth, o = r.height;
	return i.height = o, i.style.height = R(o), a > 0 && (i.style.minWidth = R(a)), i;
}, Gh = function(e, t, n, r, i) {
	var a, o = e.height + e.depth + n + r;
	if (/fbox|color|angl/.test(t)) {
		if (a = Y(["katex-stretchy", t], [], i), t === "fbox") {
			var s = i.color && i.getColor();
			s && (a.style.borderColor = s);
		}
	} else {
		var c = [];
		/^[bx]cancel$/.test(t) && c.push(new Ap({
			x1: "0",
			y1: "0",
			x2: "100%",
			y2: "100%",
			"stroke-width": "0.046em"
		})), /^x?cancel$/.test(t) && c.push(new Ap({
			x1: "0",
			y1: "100%",
			x2: "100%",
			y2: "0",
			"stroke-width": "0.046em"
		})), a = Im([], [new Op(c, {
			width: "100%",
			height: R(o)
		})], i);
	}
	return a.height = o, a.style.height = R(o), a;
}, Kh = [
	"bin",
	"close",
	"inner",
	"open",
	"punct",
	"rel"
], qh = [
	"accent-token",
	"mathord",
	"op-token",
	"spacing",
	"textord"
], Jh = new Set(Kh), Yh = new Set(qh);
function Xh(e) {
	return Jh.has(e);
}
function Q(e, t) {
	if (!e || e.type !== t) throw Error("Expected node of type " + t + ", but got " + (e ? "node of type " + e.type : String(e)));
	return e;
}
function Zh(e) {
	var t = Qh(e);
	if (!t) throw Error("Expected node of symbol group type, but got " + (e ? "node of type " + e.type : String(e)));
	return t;
}
function Qh(e) {
	return e.type === "atom" || Yh.has(e.type) ? e : null;
}
function $h(e, t, n) {
	var r = "";
	for (var i of e.body) if (i.type === "textord") r += i.text;
	else if (n && i.type === "spacing" && i.text === " ") r += " ";
	else throw new F(t, e);
	return r;
}
var eg = (e) => {
	if (e instanceof Dp) return e;
	if (Np(e) && e.children.length === 1) return eg(e.children[0]);
}, tg = (e, t) => {
	var n, r, i;
	e && e.type === "supsub" ? (r = Q(e.base, "accent"), n = r.base, e.base = n, i = Mp(hh(e, t)), e.base = r) : (r = Q(e, "accent"), n = r.base);
	var a = hh(n, t.havingCrampedStyle()), o = r.isShifty && Ef(n), s = 0;
	o && (s = eg(a)?.skew ?? 0);
	var c = r.label === "\\c", l = c ? a.height + a.depth : Math.min(a.height, t.fontMetrics().xHeight), u;
	if (r.isStretchy) u = Wh(r, t), u = Hm({
		positionType: "firstBaseline",
		children: [{
			type: "elem",
			elem: a
		}, {
			type: "elem",
			elem: u,
			wrapperClasses: ["svg-align"],
			wrapperStyle: s > 0 ? {
				width: "calc(100% - " + R(2 * s) + ")",
				marginLeft: R(2 * s)
			} : void 0
		}]
	});
	else {
		var d, f;
		r.label === "\\vec" ? (d = qm("vec", t), f = Km.vec[1]) : (d = Mm({
			type: "textord",
			mode: r.mode,
			text: r.label
		}, t), d = jp(d), d.italic = 0, f = d.width, c && (l += d.depth)), u = Y(["accent-body"], [d]);
		var p = r.label === "\\textcircled";
		p && (u.classes.push("accent-full"), l = a.height);
		var m = s;
		p || (m -= f / 2), u.style.left = R(m), r.label === "\\textcircled" && (u.style.top = ".2em"), u = Hm({
			positionType: "firstBaseline",
			children: [
				{
					type: "elem",
					elem: a
				},
				{
					type: "kern",
					size: -l
				},
				{
					type: "elem",
					elem: u
				}
			]
		});
	}
	var h = Y(["mord", "katex-accent"], [u], t);
	return i ? (i.children[0] = h, i.height = Math.max(h.height, i.height), i.classes[0] = "mord", i) : h;
}, ng = (e, t) => {
	var n = e.isStretchy ? Vh(e.label) : new Z("mo", [Ch(e.label, e.mode)]), r = new Z("mover", [Ah(e.base, t), n]);
	return r.setAttribute("accent", "true"), r;
}, rg = new RegExp([
	"\\acute",
	"\\grave",
	"\\ddot",
	"\\tilde",
	"\\bar",
	"\\breve",
	"\\check",
	"\\hat",
	"\\vec",
	"\\dot",
	"\\mathring"
].map((e) => "\\" + e).join("|"));
X({
	type: "accent",
	names: [
		"\\acute",
		"\\grave",
		"\\ddot",
		"\\tilde",
		"\\bar",
		"\\breve",
		"\\check",
		"\\hat",
		"\\vec",
		"\\dot",
		"\\mathring",
		"\\widecheck",
		"\\widehat",
		"\\widetilde",
		"\\overrightarrow",
		"\\overleftarrow",
		"\\Overrightarrow",
		"\\overleftrightarrow",
		"\\overgroup",
		"\\overlinesegment",
		"\\overleftharpoon",
		"\\overrightharpoon"
	],
	numArgs: 1,
	handler: (e, t) => {
		var n = rh(t[0]), r = !rg.test(e.funcName), i = !r || e.funcName === "\\widehat" || e.funcName === "\\widetilde" || e.funcName === "\\widecheck";
		return {
			type: "accent",
			mode: e.parser.mode,
			label: e.funcName,
			isStretchy: r,
			isShifty: i,
			base: n
		};
	},
	htmlBuilder: tg,
	mathmlBuilder: ng
}), X({
	type: "accent",
	names: [
		"\\'",
		"\\`",
		"\\^",
		"\\~",
		"\\=",
		"\\u",
		"\\.",
		"\\\"",
		"\\c",
		"\\r",
		"\\H",
		"\\v",
		"\\textcircled"
	],
	numArgs: 1,
	allowedInText: !0,
	allowedInMath: !0,
	argTypes: ["primitive"],
	handler: (e, t) => {
		var n = t[0], r = e.parser.mode;
		return r === "math" && (Dm({
			strict: e.parser.settings.strict,
			errorCode: "mathVsTextAccents",
			errorMsg: "LaTeX's accent " + e.funcName + " works only in text mode",
			report: !0
		}), r = "text"), {
			type: "accent",
			mode: r,
			label: e.funcName,
			isStretchy: !1,
			isShifty: !0,
			base: n
		};
	}
}), X({
	type: "accentUnder",
	names: [
		"\\underleftarrow",
		"\\underrightarrow",
		"\\underleftrightarrow",
		"\\undergroup",
		"\\underlinesegment",
		"\\utilde"
	],
	numArgs: 1,
	handler: (e, t) => {
		var n = e.parser, r = e.funcName, i = t[0];
		return {
			type: "accentUnder",
			mode: n.mode,
			label: r,
			base: i
		};
	},
	htmlBuilder: (e, t) => {
		var n = hh(e.base, t), r = Wh(e, t), i = e.label === "\\utilde" ? .12 : 0;
		return Y(["mord", "accentunder"], [Hm({
			positionType: "top",
			positionData: n.height,
			children: [
				{
					type: "elem",
					elem: r,
					wrapperClasses: ["svg-align"]
				},
				{
					type: "kern",
					size: i
				},
				{
					type: "elem",
					elem: n
				}
			]
		})], t);
	},
	mathmlBuilder: (e, t) => {
		var n = Vh(e.label), r = new Z("munder", [Ah(e.base, t), n]);
		return r.setAttribute("accentunder", "true"), r;
	}
});
var ig = (e) => {
	var t = new Z("mpadded", e ? [e] : []);
	return t.setAttribute("width", "+0.6em"), t.setAttribute("lspace", "0.3em"), t;
};
X({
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
		"\\xrightleftarrows",
		"\\xrightequilibrium",
		"\\xleftequilibrium",
		"\\\\cdrightarrow",
		"\\\\cdleftarrow",
		"\\\\cdlongequal"
	],
	numArgs: 1,
	numOptionalArgs: 1,
	handler(e, t, n) {
		var r = e.parser, i = e.funcName;
		return {
			type: "xArrow",
			mode: r.mode,
			label: i,
			body: t[0],
			below: n[0]
		};
	},
	htmlBuilder(e, t) {
		var n = t.style, r = t.havingStyle(n.sup()), i = Bm(hh(e.body, r, t), t), a = e.label.slice(0, 2) === "\\x" ? "x" : "cd";
		i.classes.push(a + "-arrow-pad");
		var o;
		e.below && (r = t.havingStyle(n.sub()), o = Bm(hh(e.below, r, t), t), o.classes.push(a + "-arrow-pad"));
		var s = Wh(e, t), c = -t.fontMetrics().axisHeight + .5 * s.height, l = -t.fontMetrics().axisHeight - .5 * s.height - .111;
		(i.depth > .25 || e.label === "\\xleftequilibrium") && (l -= i.depth);
		var u;
		if (o) {
			var d = -t.fontMetrics().axisHeight + o.height + .5 * s.height + .111;
			u = Hm({
				positionType: "individualShift",
				children: [
					{
						type: "elem",
						elem: i,
						shift: l
					},
					{
						type: "elem",
						elem: s,
						shift: c,
						wrapperClasses: ["svg-align"]
					},
					{
						type: "elem",
						elem: o,
						shift: d
					}
				]
			});
		} else u = Hm({
			positionType: "individualShift",
			children: [{
				type: "elem",
				elem: i,
				shift: l
			}, {
				type: "elem",
				elem: s,
				shift: c,
				wrapperClasses: ["svg-align"]
			}]
		});
		return Y(["mrel", "x-arrow"], [u], t);
	},
	mathmlBuilder(e, t) {
		var n = Vh(e.label);
		n.setAttribute("minsize", e.label.charAt(0) === "x" ? "1.75em" : "3.0em");
		var r;
		if (e.body) {
			var i = ig(Ah(e.body, t));
			r = e.below ? new Z("munderover", [
				n,
				ig(Ah(e.below, t)),
				i
			]) : new Z("mover", [n, i]);
		} else e.below ? r = new Z("munder", [n, ig(Ah(e.below, t))]) : (r = ig(), r = new Z("mover", [n, r]));
		return r;
	}
});
function ag(e, t) {
	var n = lh(e.body, t, !0);
	return Y([e.mclass], n, t);
}
function og(e, t) {
	var n, r = Oh(e.body, t);
	return e.mclass === "minner" ? n = new Z("mpadded", r) : e.mclass === "mord" ? e.isCharacterBox ? (n = r[0], n.type = "mi") : n = new Z("mi", r) : (e.isCharacterBox ? (n = r[0], n.type = "mo") : n = new Z("mo", r), e.mclass === "mbin" ? (n.attributes.lspace = "0.22em", n.attributes.rspace = "0.22em") : e.mclass === "mpunct" ? (n.attributes.lspace = "0em", n.attributes.rspace = "0.17em") : (e.mclass === "mopen" || e.mclass === "mclose") && (n.attributes.lspace = "0em", n.attributes.rspace = "0em")), n;
}
X({
	type: "mclass",
	names: [
		"\\mathord",
		"\\mathbin",
		"\\mathrel",
		"\\mathopen",
		"\\mathclose",
		"\\mathpunct",
		"\\mathinner"
	],
	numArgs: 1,
	primitive: !0,
	handler(e, t) {
		var n = e.parser, r = e.funcName, i = t[0];
		return {
			type: "mclass",
			mode: n.mode,
			mclass: "m" + r.slice(5),
			body: ih(i),
			isCharacterBox: Ef(i)
		};
	},
	htmlBuilder: ag,
	mathmlBuilder: og
});
var sg = (e) => {
	var t = e.type === "ordgroup" && e.body.length ? e.body[0] : e;
	return t.type === "atom" && (t.family === "bin" || t.family === "rel") ? "m" + t.family : "mord";
};
X({
	type: "mclass",
	names: ["\\@binrel"],
	numArgs: 2,
	handler(e, t) {
		return {
			type: "mclass",
			mode: e.parser.mode,
			mclass: sg(t[0]),
			body: ih(t[1]),
			isCharacterBox: Ef(t[1])
		};
	}
}), X({
	type: "mclass",
	names: [
		"\\stackrel",
		"\\overset",
		"\\underset"
	],
	numArgs: 2,
	handler(e, t) {
		var n = e.parser, r = e.funcName, i = t[1], a = t[0], o = r === "\\stackrel" ? "mrel" : sg(i), s = {
			type: "op",
			mode: i.mode,
			limits: !0,
			alwaysHandleSupSub: !0,
			parentIsSupSub: !1,
			symbol: !1,
			suppressBaseShift: r !== "\\stackrel",
			body: ih(i)
		}, c = r === "\\underset" ? {
			type: "supsub",
			mode: a.mode,
			base: s,
			sub: a
		} : {
			type: "supsub",
			mode: a.mode,
			base: s,
			sup: a
		};
		return {
			type: "mclass",
			mode: n.mode,
			mclass: o,
			body: [c],
			isCharacterBox: Ef(c)
		};
	}
}), X({
	type: "pmb",
	names: ["\\pmb"],
	numArgs: 1,
	allowedInText: !0,
	handler(e, t) {
		return {
			type: "pmb",
			mode: e.parser.mode,
			mclass: sg(t[0]),
			body: ih(t[0])
		};
	},
	htmlBuilder(e, t) {
		var n = lh(e.body, t, !0), r = Y([e.mclass], n, t);
		return r.style.textShadow = "0.02em 0.01em 0.04px", r;
	},
	mathmlBuilder(e, t) {
		var n = new Z("mstyle", Oh(e.body, t));
		return n.setAttribute("style", "text-shadow: 0.02em 0.01em 0.04px"), n;
	}
});
var cg = {
	">": "\\\\cdrightarrow",
	"<": "\\\\cdleftarrow",
	"=": "\\\\cdlongequal",
	A: "\\uparrow",
	V: "\\downarrow",
	"|": "\\Vert",
	".": "no arrow"
}, lg = () => ({
	type: "styling",
	body: [],
	mode: "math",
	style: "display",
	resetFont: !0
}), ug = (e) => e.type === "textord" && e.text === "@", dg = (e, t) => (e.type === "mathord" || e.type === "atom") && e.text === t;
function fg(e, t, n) {
	var r = cg[e];
	switch (r) {
		case "\\\\cdrightarrow":
		case "\\\\cdleftarrow": return n.callFunction(r, [t[0]], [t[1]]);
		case "\\uparrow":
		case "\\downarrow":
			var i = n.callFunction("\\\\cdleft", [t[0]], []), a = {
				type: "atom",
				text: r,
				mode: "math",
				family: "rel"
			}, o = {
				type: "ordgroup",
				mode: "math",
				body: [
					i,
					n.callFunction("\\Big", [a], []),
					n.callFunction("\\\\cdright", [t[1]], [])
				]
			};
			return n.callFunction("\\\\cdparent", [o], []);
		case "\\\\cdlongequal": return n.callFunction("\\\\cdlongequal", [], []);
		case "\\Vert": return n.callFunction("\\Big", [{
			type: "textord",
			text: "\\Vert",
			mode: "math"
		}], []);
		default: return {
			type: "textord",
			text: " ",
			mode: "math"
		};
	}
}
function pg(e) {
	var t = [];
	for (e.gullet.beginGroup(), e.gullet.macros.set("\\cr", "\\\\\\relax"), e.gullet.beginGroup();;) {
		t.push(e.parseExpression(!1, "\\\\")), e.gullet.endGroup(), e.gullet.beginGroup();
		var n = e.fetch().text;
		if (n === "&" || n === "\\\\") e.consume();
		else if (n === "\\end") {
			t[t.length - 1].length === 0 && t.pop();
			break;
		} else throw new F("Expected \\\\ or \\cr or \\end", e.nextToken);
	}
	for (var r = [], i = [r], a = 0; a < t.length; a++) {
		for (var o = t[a], s = lg(), c = 0; c < o.length; c++) if (!ug(o[c])) s.body.push(o[c]);
		else {
			r.push(s), c += 1;
			var l = Zh(o[c]).text, u = [, ,];
			if (u[0] = {
				type: "ordgroup",
				mode: "math",
				body: []
			}, u[1] = {
				type: "ordgroup",
				mode: "math",
				body: []
			}, !"=|.".includes(l)) {
				if ("<>AV".includes(l)) for (var d = 0; d < 2; d++) {
					for (var f = !0, p = c + 1; p < o.length; p++) {
						if (dg(o[p], l)) {
							f = !1, c = p;
							break;
						}
						if (ug(o[p])) throw new F("Missing a " + l + " character to complete a CD arrow.", o[p]);
						u[d].body.push(o[p]);
					}
					if (f) throw new F("Missing a " + l + " character to complete a CD arrow.", o[c]);
				}
				else throw new F("Expected one of \"<>AV=|.\" after @", o[c]);
			}
			var m = {
				type: "styling",
				body: [fg(l, u, e)],
				mode: "math",
				style: "display",
				resetFont: !0
			};
			r.push(m), s = lg();
		}
		a % 2 == 0 ? r.push(s) : r.shift(), r = [], i.push(r);
	}
	return e.gullet.endGroup(), e.gullet.endGroup(), {
		type: "array",
		mode: "math",
		body: i,
		arraystretch: 1,
		addJot: !0,
		rowGaps: [null],
		cols: Array(i[0].length).fill({
			type: "align",
			align: "c",
			pregap: .25,
			postgap: .25
		}),
		colSeparationType: "CD",
		hLinesBeforeRow: Array(i.length + 1).fill([])
	};
}
X({
	type: "cdlabel",
	names: ["\\\\cdleft", "\\\\cdright"],
	numArgs: 1,
	handler(e, t) {
		var n = e.parser, r = e.funcName;
		return {
			type: "cdlabel",
			mode: n.mode,
			side: r.slice(4),
			label: t[0]
		};
	},
	htmlBuilder(e, t) {
		var n = t.havingStyle(t.style.sup()), r = Bm(hh(e.label, n, t), t);
		return r.classes.push("cd-label-" + e.side), r.style.bottom = R(.8 - r.depth), r.height = 0, r.depth = 0, r;
	},
	mathmlBuilder(e, t) {
		var n = new Z("mrow", [Ah(e.label, t)]);
		return n = new Z("mpadded", [n]), n.setAttribute("width", "0"), e.side === "left" && n.setAttribute("lspace", "-1width"), n.setAttribute("voffset", "0.7em"), n = new Z("mstyle", [n]), n.setAttribute("displaystyle", "false"), n.setAttribute("scriptlevel", "1"), n;
	}
}), X({
	type: "cdlabelparent",
	names: ["\\\\cdparent"],
	numArgs: 1,
	handler(e, t) {
		return {
			type: "cdlabelparent",
			mode: e.parser.mode,
			fragment: t[0]
		};
	},
	htmlBuilder(e, t) {
		var n = Bm(hh(e.fragment, t), t);
		return n.classes.push("cd-vert-arrow"), n;
	},
	mathmlBuilder(e, t) {
		return new Z("mrow", [Ah(e.fragment, t)]);
	}
}), X({
	type: "textord",
	names: ["\\@char"],
	numArgs: 1,
	allowedInText: !0,
	handler(e, t) {
		var n = e.parser, r = $h(Q(t[0], "ordgroup"), "\\@char has non-numeric argument"), i = parseInt(r), a;
		if (isNaN(i)) throw new F("\\@char has non-numeric argument " + r);
		if (i < 0 || i > 1114111) throw new F("\\@char with invalid code point " + r);
		return i <= 65535 ? a = String.fromCharCode(i) : (i -= 65536, a = String.fromCharCode((i >> 10) + 55296, (i & 1023) + 56320)), {
			type: "textord",
			mode: n.mode,
			text: a
		};
	}
}), X({
	type: "color",
	names: ["\\textcolor"],
	numArgs: 2,
	allowedInText: !0,
	argTypes: ["color", "original"],
	handler(e, t) {
		var n = e.parser, r = Q(t[0], "color-token").color, i = t[1];
		return {
			type: "color",
			mode: n.mode,
			color: r,
			body: ih(i)
		};
	},
	htmlBuilder: (e, t) => zm(lh(e.body, t.withColor(e.color), !1)),
	mathmlBuilder: (e, t) => {
		var n = new Z("mstyle", Oh(e.body, t.withColor(e.color)));
		return n.setAttribute("mathcolor", e.color), n;
	}
}), X({
	type: "color",
	names: ["\\color"],
	numArgs: 1,
	allowedInText: !0,
	argTypes: ["color"],
	handler(e, t) {
		var n = e.parser, r = e.breakOnTokenText, i = Q(t[0], "color-token").color;
		n.gullet.macros.set("\\current@color", i);
		var a = n.parseExpression(!0, r);
		return {
			type: "color",
			mode: n.mode,
			color: i,
			body: a
		};
	}
}), X({
	type: "cr",
	names: ["\\\\"],
	numArgs: 0,
	numOptionalArgs: 0,
	allowedInText: !0,
	handler(e) {
		var t = e.parser, n = t.gullet.future().text === "[" ? t.parseSizeGroup(!0) : null, r = !t.settings.displayMode || !Dm({
			strict: t.settings.strict,
			errorCode: "newLineInDisplayMode",
			errorMsg: "In LaTeX, \\\\ or \\newline does nothing in display mode",
			report: !1
		});
		return {
			type: "cr",
			mode: t.mode,
			newLine: r,
			size: n && Q(n, "size").value
		};
	},
	htmlBuilder(e, t) {
		var n = Y(["mspace"], [], t);
		return e.newLine && (n.classes.push("katex-newline"), e.size && (n.style.marginTop = R(L(e.size, t)))), n;
	},
	mathmlBuilder(e, t) {
		var n = new Z("mspace");
		return e.newLine && (n.setAttribute("linebreak", "newline"), e.size && n.setAttribute("height", R(L(e.size, t)))), n;
	}
});
var mg = {
	"\\global": "\\global",
	"\\long": "\\\\globallong",
	"\\\\globallong": "\\\\globallong",
	"\\def": "\\gdef",
	"\\gdef": "\\gdef",
	"\\edef": "\\xdef",
	"\\xdef": "\\xdef",
	"\\let": "\\\\globallet",
	"\\futurelet": "\\\\globalfuture"
}, hg = (e) => {
	var t = e.text;
	if (/^(?:[\\{}$&#^_]|EOF)$/.test(t)) throw new F("Expected a control sequence", e);
	return t;
}, gg = (e) => {
	var t = e.gullet.popToken();
	return t.text === "=" && (t = e.gullet.popToken(), t.text === " " && (t = e.gullet.popToken())), t;
}, _g = (e, t, n, r) => {
	var i = e.gullet.macros.get(n.text);
	i ??= (n.noexpand = !0, {
		tokens: [n],
		numArgs: 0,
		unexpandable: !e.gullet.isExpandable(n.text)
	}), e.gullet.macros.set(t, i, r);
};
X({
	type: "internal",
	names: [
		"\\global",
		"\\long",
		"\\\\globallong"
	],
	numArgs: 0,
	allowedInText: !0,
	handler(e) {
		var t = e.parser, n = e.funcName;
		t.consumeSpaces();
		var r = t.fetch();
		if (mg[r.text]) return (n === "\\global" || n === "\\\\globallong") && (r.text = mg[r.text]), Q(t.parseFunction(), "internal");
		throw new F("Invalid token after macro prefix", r);
	}
}), X({
	type: "internal",
	names: [
		"\\def",
		"\\gdef",
		"\\edef",
		"\\xdef"
	],
	numArgs: 0,
	allowedInText: !0,
	primitive: !0,
	handler(e) {
		var t = e.parser, n = e.funcName, r = t.gullet.popToken(), i = r.text;
		if (/^(?:[\\{}$&#^_]|EOF)$/.test(i)) throw new F("Expected a control sequence", r);
		for (var a = 0, o, s = [[]]; t.gullet.future().text !== "{";) if (r = t.gullet.popToken(), r.text === "#") {
			if (t.gullet.future().text === "{") {
				o = t.gullet.future(), s[a].push("{");
				break;
			}
			if (r = t.gullet.popToken(), !/^[1-9]$/.test(r.text)) throw new F("Invalid argument number \"" + r.text + "\"");
			if (parseInt(r.text) !== a + 1) throw new F("Argument number \"" + r.text + "\" out of order");
			a++, s.push([]);
		} else if (r.text === "EOF") throw new F("Expected a macro definition");
		else s[a].push(r.text);
		var c = t.gullet.consumeArg().tokens;
		return o && c.unshift(o), (n === "\\edef" || n === "\\xdef") && (c = t.gullet.expandTokens(c), c.reverse()), t.gullet.macros.set(i, {
			tokens: c,
			numArgs: a,
			delimiters: s
		}, n === mg[n]), {
			type: "internal",
			mode: t.mode
		};
	}
}), X({
	type: "internal",
	names: ["\\let", "\\\\globallet"],
	numArgs: 0,
	allowedInText: !0,
	primitive: !0,
	handler(e) {
		var t = e.parser, n = e.funcName, r = hg(t.gullet.popToken());
		return t.gullet.consumeSpaces(), _g(t, r, gg(t), n === "\\\\globallet"), {
			type: "internal",
			mode: t.mode
		};
	}
}), X({
	type: "internal",
	names: ["\\futurelet", "\\\\globalfuture"],
	numArgs: 0,
	allowedInText: !0,
	primitive: !0,
	handler(e) {
		var t = e.parser, n = e.funcName, r = hg(t.gullet.popToken()), i = t.gullet.popToken(), a = t.gullet.popToken();
		return _g(t, r, a, n === "\\\\globalfuture"), t.gullet.pushToken(a), t.gullet.pushToken(i), {
			type: "internal",
			mode: t.mode
		};
	}
});
var vg = function(e, t, n) {
	var r = Rp(Vp.math[e] && Vp.math[e].replace || e, t, n);
	if (!r) throw Error("Unsupported symbol " + e + " and font size " + t + ".");
	return r;
}, yg = function(e, t, n, r) {
	var i = n.havingBaseStyle(t), a = Y(r.concat(i.sizingClasses(n)), [e], n), o = i.sizeMultiplier / n.sizeMultiplier;
	return a.height *= o, a.depth *= o, a.maxFontSize = i.sizeMultiplier, a;
}, bg = function(e, t, n) {
	var r = t.havingBaseStyle(n), i = (1 - t.sizeMultiplier / r.sizeMultiplier) * t.fontMetrics().axisHeight;
	e.classes.push("delimcenter"), e.style.top = R(i), e.height -= i, e.depth += i;
}, xg = function(e, t, n, r, i, a) {
	var o = yg(km(e, "Main-Regular", i, r), t, r, a);
	return n && bg(o, r, t), o;
}, Sg = function(e, t, n, r) {
	return km(e, "Size" + t + "-Regular", n, r);
}, Cg = function(e, t, n, r, i, a) {
	var o = Sg(e, t, i, r), s = yg(Y(["delimsizing", "size" + t], [o], r), I.TEXT, r, a);
	return n && bg(s, r, I.TEXT), s;
}, wg = function(e, t, n, r) {
	return {
		type: "elem",
		elem: Y(["delimsizinginner", t === "Size1-Regular" ? "delim-size1" : "delim-size4"], [Y([], [km(e, t, n, r)])])
	};
}, Tg = function(e, t, n) {
	var r = Pp["Size4-Regular"][e.charCodeAt(0)] ? Pp["Size4-Regular"][e.charCodeAt(0)][4] : Pp["Size1-Regular"][e.charCodeAt(0)][4], i = Im([], [new Op([new kp("inner", lp(e, Math.round(1e3 * t)))], {
		width: R(r),
		height: R(t),
		style: "width:" + R(r),
		viewBox: "0 0 " + 1e3 * r + " " + Math.round(1e3 * t),
		preserveAspectRatio: "xMinYMin"
	})], n);
	return i.height = t, i.style.height = R(t), i.style.width = R(r), {
		type: "elem",
		elem: i
	};
}, Eg = .008, Dg = {
	type: "kern",
	size: -1 * Eg
}, Og = /* @__PURE__ */ new Set([
	"|",
	"\\lvert",
	"\\rvert",
	"\\vert"
]), kg = /* @__PURE__ */ new Set([
	"\\|",
	"\\lVert",
	"\\rVert",
	"\\Vert"
]), Ag = function(e, t, n, r, i, a) {
	var o, s, c, l, u = "", d = 0;
	o = c = l = e, s = null;
	var f = "Size1-Regular";
	e === "\\uparrow" ? c = l = "⏐" : e === "\\Uparrow" ? c = l = "‖" : e === "\\downarrow" ? o = c = "⏐" : e === "\\Downarrow" ? o = c = "‖" : e === "\\updownarrow" ? (o = "\\uparrow", c = "⏐", l = "\\downarrow") : e === "\\Updownarrow" ? (o = "\\Uparrow", c = "‖", l = "\\Downarrow") : Og.has(e) ? (c = "∣", u = "vert", d = 333) : kg.has(e) ? (c = "∥", u = "doublevert", d = 556) : e === "[" || e === "\\lbrack" ? (o = "⎡", c = "⎢", l = "⎣", f = "Size4-Regular", u = "lbrack", d = 667) : e === "]" || e === "\\rbrack" ? (o = "⎤", c = "⎥", l = "⎦", f = "Size4-Regular", u = "rbrack", d = 667) : e === "\\lfloor" || e === "⌊" ? (c = o = "⎢", l = "⎣", f = "Size4-Regular", u = "lfloor", d = 667) : e === "\\lceil" || e === "⌈" ? (o = "⎡", c = l = "⎢", f = "Size4-Regular", u = "lceil", d = 667) : e === "\\rfloor" || e === "⌋" ? (c = o = "⎥", l = "⎦", f = "Size4-Regular", u = "rfloor", d = 667) : e === "\\rceil" || e === "⌉" ? (o = "⎤", c = l = "⎥", f = "Size4-Regular", u = "rceil", d = 667) : e === "(" || e === "\\lparen" ? (o = "⎛", c = "⎜", l = "⎝", f = "Size4-Regular", u = "lparen", d = 875) : e === ")" || e === "\\rparen" ? (o = "⎞", c = "⎟", l = "⎠", f = "Size4-Regular", u = "rparen", d = 875) : e === "\\{" || e === "\\lbrace" ? (o = "⎧", s = "⎨", l = "⎩", c = "⎪", f = "Size4-Regular") : e === "\\}" || e === "\\rbrace" ? (o = "⎫", s = "⎬", l = "⎭", c = "⎪", f = "Size4-Regular") : e === "\\lgroup" || e === "⟮" ? (o = "⎧", l = "⎩", c = "⎪", f = "Size4-Regular") : e === "\\rgroup" || e === "⟯" ? (o = "⎫", l = "⎭", c = "⎪", f = "Size4-Regular") : e === "\\lmoustache" || e === "⎰" ? (o = "⎧", l = "⎭", c = "⎪", f = "Size4-Regular") : (e === "\\rmoustache" || e === "⎱") && (o = "⎫", l = "⎩", c = "⎪", f = "Size4-Regular");
	var p = vg(o, f, i), m = p.height + p.depth, h = vg(c, f, i), g = h.height + h.depth, _ = vg(l, f, i), v = _.height + _.depth, y = 0, b = 1;
	if (s !== null) {
		var x = vg(s, f, i);
		y = x.height + x.depth, b = 2;
	}
	var S = m + v + y, C = S + Math.max(0, Math.ceil((t - S) / (b * g))) * b * g, ee = r.fontMetrics().axisHeight;
	n && (ee *= r.sizeMultiplier);
	var w = C / 2 - ee, T = [];
	if (u.length > 0) {
		var E = C - m - v, te = Math.round(C * 1e3), ne = dp(u, Math.round(E * 1e3)), re = new kp(u, ne), ie = R(d / 1e3), ae = R(te / 1e3), oe = Im([], [new Op([re], {
			width: ie,
			height: ae,
			viewBox: "0 0 " + d + " " + te
		})], r);
		oe.height = te / 1e3, oe.style.width = ie, oe.style.height = ae, T.push({
			type: "elem",
			elem: oe
		});
	} else {
		if (T.push(wg(l, f, i, r)), T.push(Dg), s === null) {
			var se = C - m - v + 2 * Eg;
			T.push(Tg(c, se, r));
		} else {
			var ce = (C - m - v - y) / 2 + 2 * Eg;
			T.push(Tg(c, ce, r)), T.push(Dg), T.push(wg(s, f, i, r)), T.push(Dg), T.push(Tg(c, ce, r));
		}
		T.push(Dg), T.push(wg(o, f, i, r));
	}
	var le = r.havingBaseStyle(I.TEXT);
	return yg(Y(["delimsizing", "mult"], [Hm({
		positionType: "bottom",
		positionData: w,
		children: T
	})], le), I.TEXT, r, a);
}, jg = 80, Mg = .08, Ng = function(e, t, n, r, i) {
	return Im(["hide-tail"], [new Op([new kp(e, cp(e, r, n))], {
		width: "400em",
		height: R(t),
		viewBox: "0 0 400000 " + n,
		preserveAspectRatio: "xMinYMin slice"
	})], i);
}, Pg = function(e, t) {
	var n = t.havingBaseSizing(), r = Wg("\\surd", e * n.sizeMultiplier, Hg, n), i = n.sizeMultiplier, a = Math.max(0, t.minRuleThickness - t.fontMetrics().sqrtRuleThickness), o, s, c, l, u;
	return r.type === "small" ? (l = 1e3 + 1e3 * a + jg, e < 1 ? i = 1 : e < 1.4 && (i = .7), s = (1 + a + Mg) / i, c = (1 + a) / i, o = Ng("sqrtMain", s, l, a, t), o.style.minWidth = "0.853em", u = .833 / i) : r.type === "large" ? (l = (1e3 + jg) * Rg[r.size], c = (Rg[r.size] + a) / i, s = (Rg[r.size] + a + Mg) / i, o = Ng("sqrtSize" + r.size, s, l, a, t), o.style.minWidth = "1.02em", u = 1 / i) : (s = e + a + Mg, c = e + a, l = Math.floor(1e3 * e + a) + jg, o = Ng("sqrtTall", s, l, a, t), o.style.minWidth = "0.742em", u = 1.056), o.height = c, o.style.height = R(s), {
		span: o,
		advanceWidth: u,
		ruleWidth: (t.fontMetrics().sqrtRuleThickness + a) * i
	};
}, Fg = /* @__PURE__ */ new Set([
	"(",
	"\\lparen",
	")",
	"\\rparen",
	"[",
	"\\lbrack",
	"]",
	"\\rbrack",
	"\\{",
	"\\lbrace",
	"\\}",
	"\\rbrace",
	"\\lfloor",
	"\\rfloor",
	"⌊",
	"⌋",
	"\\lceil",
	"\\rceil",
	"⌈",
	"⌉",
	"\\surd"
]), Ig = /* @__PURE__ */ new Set([
	"\\uparrow",
	"\\downarrow",
	"\\updownarrow",
	"\\Uparrow",
	"\\Downarrow",
	"\\Updownarrow",
	"|",
	"\\|",
	"\\vert",
	"\\Vert",
	"\\lvert",
	"\\rvert",
	"\\lVert",
	"\\rVert",
	"\\lgroup",
	"\\rgroup",
	"⟮",
	"⟯",
	"\\lmoustache",
	"\\rmoustache",
	"⎰",
	"⎱"
]), Lg = /* @__PURE__ */ new Set([
	"<",
	">",
	"\\langle",
	"\\rangle",
	"/",
	"\\backslash",
	"\\lt",
	"\\gt"
]), Rg = [
	0,
	1.2,
	1.8,
	2.4,
	3
], zg = function(e, t, n, r, i) {
	if (e === "<" || e === "\\lt" || e === "⟨" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "⟩") && (e = "\\rangle"), Fg.has(e) || Lg.has(e)) return Cg(e, t, !1, n, r, i);
	if (Ig.has(e)) return Ag(e, Rg[t], !1, n, r, i);
	throw new F("Illegal delimiter: '" + e + "'");
}, Bg = [
	{
		type: "small",
		style: I.SCRIPTSCRIPT
	},
	{
		type: "small",
		style: I.SCRIPT
	},
	{
		type: "small",
		style: I.TEXT
	},
	{
		type: "large",
		size: 1
	},
	{
		type: "large",
		size: 2
	},
	{
		type: "large",
		size: 3
	},
	{
		type: "large",
		size: 4
	}
], Vg = [
	{
		type: "small",
		style: I.SCRIPTSCRIPT
	},
	{
		type: "small",
		style: I.SCRIPT
	},
	{
		type: "small",
		style: I.TEXT
	},
	{ type: "stack" }
], Hg = [
	{
		type: "small",
		style: I.SCRIPTSCRIPT
	},
	{
		type: "small",
		style: I.SCRIPT
	},
	{
		type: "small",
		style: I.TEXT
	},
	{
		type: "large",
		size: 1
	},
	{
		type: "large",
		size: 2
	},
	{
		type: "large",
		size: 3
	},
	{
		type: "large",
		size: 4
	},
	{ type: "stack" }
], Ug = function(e) {
	if (e.type === "small") return "Main-Regular";
	if (e.type === "large") return "Size" + e.size + "-Regular";
	if (e.type === "stack") return "Size4-Regular";
	var t = e.type;
	throw Error("Add support for delim type '" + t + "' here.");
}, Wg = function(e, t, n, r) {
	for (var i = Math.min(2, 3 - r.style.size); i < n.length; i++) {
		var a = n[i];
		if (a.type === "stack") break;
		var o = vg(e, Ug(a), "math"), s = o.height + o.depth;
		if (a.type === "small") {
			var c = r.havingBaseStyle(a.style);
			s *= c.sizeMultiplier;
		}
		if (s > t) return a;
	}
	return n[n.length - 1];
}, Gg = function(e, t, n, r, i, a) {
	e === "<" || e === "\\lt" || e === "⟨" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "⟩") && (e = "\\rangle");
	var o = Lg.has(e) ? Bg : Fg.has(e) ? Hg : Vg, s = Wg(e, t, o, r);
	return s.type === "small" ? xg(e, s.style, n, r, i, a) : s.type === "large" ? Cg(e, s.size, n, r, i, a) : Ag(e, t, n, r, i, a);
}, Kg = function(e, t, n, r, i, a) {
	var o = r.fontMetrics().axisHeight * r.sizeMultiplier, s = 901, c = 5 / r.fontMetrics().ptPerEm, l = Math.max(t - o, n + o);
	return Gg(e, Math.max(l / 500 * s, 2 * l - c), !0, r, i, a);
}, qg = {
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
}, Jg = /* @__PURE__ */ new Set(/* @__PURE__ */ "(,\\lparen,),\\rparen,[,\\lbrack,],\\rbrack,\\{,\\lbrace,\\},\\rbrace,\\lfloor,\\rfloor,⌊,⌋,\\lceil,\\rceil,⌈,⌉,<,>,\\langle,⟨,\\rangle,⟩,\\lt,\\gt,\\lvert,\\rvert,\\lVert,\\rVert,\\lgroup,\\rgroup,⟮,⟯,\\lmoustache,\\rmoustache,⎰,⎱,/,\\backslash,|,\\vert,\\|,\\Vert,\\uparrow,\\Uparrow,\\downarrow,\\Downarrow,\\updownarrow,\\Updownarrow,.".split(","));
function Yg(e) {
	return "isMiddle" in e;
}
function Xg(e, t) {
	var n = Qh(e);
	if (n && Jg.has(n.text)) return n;
	throw n ? new F("Invalid delimiter '" + n.text + "' after '" + t.funcName + "'", e) : new F("Invalid delimiter type '" + e.type + "'", e);
}
X({
	type: "delimsizing",
	names: [
		"\\bigl",
		"\\Bigl",
		"\\biggl",
		"\\Biggl",
		"\\bigr",
		"\\Bigr",
		"\\biggr",
		"\\Biggr",
		"\\bigm",
		"\\Bigm",
		"\\biggm",
		"\\Biggm",
		"\\big",
		"\\Big",
		"\\bigg",
		"\\Bigg"
	],
	numArgs: 1,
	argTypes: ["primitive"],
	handler: (e, t) => {
		var n = Xg(rh(t[0]), e);
		return {
			type: "delimsizing",
			mode: e.parser.mode,
			size: qg[e.funcName].size,
			mclass: qg[e.funcName].mclass,
			delim: n.text
		};
	},
	htmlBuilder: (e, t) => e.delim === "." ? Y([e.mclass]) : zg(e.delim, e.size, t, e.mode, [e.mclass]),
	mathmlBuilder: (e) => {
		var t = [];
		e.delim !== "." && t.push(Ch(e.delim, e.mode));
		var n = new Z("mo", t);
		e.mclass === "mopen" || e.mclass === "mclose" ? n.setAttribute("fence", "true") : n.setAttribute("fence", "false"), n.setAttribute("stretchy", "true");
		var r = R(Rg[e.size]);
		return n.setAttribute("minsize", r), n.setAttribute("maxsize", r), n;
	}
});
function Zg(e) {
	if (!e.body) throw Error("Bug: The leftright ParseNode wasn't fully parsed.");
}
X({
	type: "leftright-right",
	names: ["\\right"],
	numArgs: 1,
	primitive: !0,
	handler: (e, t) => {
		var n = e.parser.gullet.macros.get("\\current@color");
		if (n && typeof n != "string") throw new F("\\current@color set to non-string in \\right");
		return {
			type: "leftright-right",
			mode: e.parser.mode,
			delim: Xg(t[0], e).text,
			color: n
		};
	}
}), X({
	type: "leftright",
	names: ["\\left"],
	numArgs: 1,
	primitive: !0,
	handler: (e, t) => {
		var n = Xg(t[0], e), r = e.parser;
		++r.leftrightDepth;
		var i = r.parseExpression(!1);
		--r.leftrightDepth, r.expect("\\right", !1);
		var a = Q(r.parseFunction(), "leftright-right");
		return {
			type: "leftright",
			mode: r.mode,
			body: i,
			left: n.text,
			right: a.delim,
			rightColor: a.color
		};
	},
	htmlBuilder: (e, t) => {
		Zg(e);
		for (var n = lh(e.body, t, !0, ["mopen", "mclose"]), r = 0, i = 0, a = !1, o = 0; o < n.length; o++) {
			var s = n[o];
			Yg(s) ? a = !0 : (r = Math.max(n[o].height, r), i = Math.max(n[o].depth, i));
		}
		r *= t.sizeMultiplier, i *= t.sizeMultiplier;
		var c = e.left === "." ? mh(t, ["mopen"]) : Kg(e.left, r, i, t, e.mode, ["mopen"]);
		if (n.unshift(c), a) for (var l = 1; l < n.length; l++) {
			var u = n[l];
			if (Yg(u)) {
				var d = u.isMiddle;
				n[l] = Kg(d.delim, r, i, d.options, e.mode, []);
			}
		}
		var f;
		if (e.right === ".") f = mh(t, ["mclose"]);
		else {
			var p = e.rightColor ? t.withColor(e.rightColor) : t;
			f = Kg(e.right, r, i, p, e.mode, ["mclose"]);
		}
		return n.push(f), Y(["minner"], n, t);
	},
	mathmlBuilder: (e, t) => {
		Zg(e);
		var n = Oh(e.body, t);
		if (e.left !== ".") {
			var r = new Z("mo", [Ch(e.left, e.mode)]);
			r.setAttribute("fence", "true"), n.unshift(r);
		}
		if (e.right !== ".") {
			var i = new Z("mo", [Ch(e.right, e.mode)]);
			i.setAttribute("fence", "true"), e.rightColor && i.setAttribute("mathcolor", e.rightColor), n.push(i);
		}
		return wh(n);
	}
}), X({
	type: "middle",
	names: ["\\middle"],
	numArgs: 1,
	primitive: !0,
	handler: (e, t) => {
		var n = Xg(t[0], e);
		if (!e.parser.leftrightDepth) throw new F("\\middle without preceding \\left", n);
		return {
			type: "middle",
			mode: e.parser.mode,
			delim: n.text
		};
	},
	htmlBuilder: (e, t) => {
		var n;
		return e.delim === "." ? n = mh(t, []) : (n = zg(e.delim, 1, t, e.mode, []), n.isMiddle = {
			delim: e.delim,
			options: t
		}), n;
	},
	mathmlBuilder: (e, t) => {
		var n = new Z("mo", [e.delim === "\\vert" || e.delim === "|" ? Ch("|", "text") : Ch(e.delim, e.mode)]);
		return n.setAttribute("fence", "true"), n.setAttribute("lspace", "0.05em"), n.setAttribute("rspace", "0.05em"), n;
	}
}), X({
	type: "enclose",
	names: ["\\colorbox"],
	numArgs: 2,
	allowedInText: !0,
	argTypes: ["color", "hbox"],
	handler(e, t, n) {
		var r = e.parser, i = e.funcName, a = Q(t[0], "color-token").color, o = t[1];
		return {
			type: "enclose",
			mode: r.mode,
			label: i,
			backgroundColor: a,
			body: o
		};
	},
	htmlBuilder: (e, t) => {
		var n = Bm(hh(e.body, t), t), r = e.label.slice(1), i = t.sizeMultiplier, a, o, s = Ef(e.body);
		if (r === "sout") a = Y(["katex-stretchy", "katex-sout"]), a.height = t.fontMetrics().defaultRuleThickness / i, o = -.5 * t.fontMetrics().xHeight;
		else if (r === "phase") {
			var c = L({
				number: .6,
				unit: "pt"
			}, t), l = L({
				number: .35,
				unit: "ex"
			}, t), u = t.havingBaseSizing();
			i /= u.sizeMultiplier;
			var d = n.height + n.depth + c + l;
			n.style.paddingLeft = R(d / 2 + c);
			var f = Math.floor(1e3 * d * i);
			a = Im(["hide-tail"], [new Op([new kp("phase", op(f))], {
				width: "400em",
				height: R(f / 1e3),
				viewBox: "0 0 400000 " + f,
				preserveAspectRatio: "xMinYMin slice"
			})], t), a.style.height = R(d), o = n.depth + c + l;
		} else {
			/cancel/.test(r) ? s || n.classes.push("cancel-pad") : r === "angl" ? n.classes.push("anglpad") : n.classes.push("boxpad");
			var p, m, h = 0;
			/box/.test(r) ? (h = Math.max(t.fontMetrics().fboxrule, t.minRuleThickness), p = t.fontMetrics().fboxsep + (r === "colorbox" ? 0 : h), m = p) : r === "angl" ? (h = Math.max(t.fontMetrics().defaultRuleThickness, t.minRuleThickness), p = 4 * h, m = Math.max(0, .25 - n.depth)) : (p = s ? .2 : 0, m = p), a = Gh(n, r, p, m, t), /fbox|boxed|fcolorbox/.test(r) ? (a.style.borderStyle = "solid", a.style.borderWidth = R(h)) : r === "angl" && h !== .049 && (a.style.borderTopWidth = R(h), a.style.borderRightWidth = R(h)), o = n.depth + m, e.backgroundColor && (a.style.backgroundColor = e.backgroundColor, e.borderColor && (a.style.borderColor = e.borderColor));
		}
		var g;
		if (e.backgroundColor) g = Hm({
			positionType: "individualShift",
			children: [{
				type: "elem",
				elem: a,
				shift: o
			}, {
				type: "elem",
				elem: n,
				shift: 0
			}]
		});
		else {
			var _ = /cancel|phase/.test(r) ? ["svg-align"] : [];
			g = Hm({
				positionType: "individualShift",
				children: [{
					type: "elem",
					elem: n,
					shift: 0
				}, {
					type: "elem",
					elem: a,
					shift: o,
					wrapperClasses: _
				}]
			});
		}
		return /cancel/.test(r) && (g.height = n.height, g.depth = n.depth), /cancel/.test(r) && !s ? Y(["mord", "cancel-lap"], [g], t) : Y(["mord"], [g], t);
	},
	mathmlBuilder: (e, t) => {
		var n, r = new Z(e.label.includes("colorbox") ? "mpadded" : "menclose", [Ah(e.body, t)]);
		switch (e.label) {
			case "\\cancel":
				r.setAttribute("notation", "updiagonalstrike");
				break;
			case "\\bcancel":
				r.setAttribute("notation", "downdiagonalstrike");
				break;
			case "\\phase":
				r.setAttribute("notation", "phasorangle");
				break;
			case "\\sout":
				r.setAttribute("notation", "horizontalstrike");
				break;
			case "\\fbox":
				r.setAttribute("notation", "box");
				break;
			case "\\angl":
				r.setAttribute("notation", "actuarial");
				break;
			case "\\fcolorbox":
			case "\\colorbox":
				if (n = t.fontMetrics().fboxsep * t.fontMetrics().ptPerEm, r.setAttribute("width", "+" + 2 * n + "pt"), r.setAttribute("height", "+" + 2 * n + "pt"), r.setAttribute("lspace", n + "pt"), r.setAttribute("voffset", n + "pt"), e.label === "\\fcolorbox") {
					var i = Math.max(t.fontMetrics().fboxrule, t.minRuleThickness);
					r.setAttribute("style", "border: " + R(i) + " solid " + e.borderColor);
				}
				break;
			case "\\xcancel": r.setAttribute("notation", "updiagonalstrike downdiagonalstrike");
		}
		return e.backgroundColor && r.setAttribute("mathbackground", e.backgroundColor), r;
	}
}), X({
	type: "enclose",
	names: ["\\fcolorbox"],
	numArgs: 3,
	allowedInText: !0,
	argTypes: [
		"color",
		"color",
		"hbox"
	],
	handler(e, t, n) {
		var r = e.parser, i = e.funcName, a = Q(t[0], "color-token").color, o = Q(t[1], "color-token").color, s = t[2];
		return {
			type: "enclose",
			mode: r.mode,
			label: i,
			backgroundColor: o,
			borderColor: a,
			body: s
		};
	}
}), X({
	type: "enclose",
	names: ["\\fbox"],
	numArgs: 1,
	argTypes: ["hbox"],
	allowedInText: !0,
	handler(e, t) {
		return {
			type: "enclose",
			mode: e.parser.mode,
			label: "\\fbox",
			body: t[0]
		};
	}
}), X({
	type: "enclose",
	names: [
		"\\cancel",
		"\\bcancel",
		"\\xcancel",
		"\\phase"
	],
	numArgs: 1,
	handler(e, t) {
		var n = e.parser, r = e.funcName, i = t[0];
		return {
			type: "enclose",
			mode: n.mode,
			label: r,
			body: i
		};
	}
}), X({
	type: "enclose",
	names: ["\\sout"],
	numArgs: 1,
	allowedInText: !0,
	handler(e, t) {
		var n = e.parser, r = e.funcName;
		n.mode === "math" && Dm({
			strict: n.settings.strict,
			errorCode: "mathVsSout",
			errorMsg: "LaTeX's \\sout works only in text mode",
			report: !0
		});
		var i = t[0];
		return {
			type: "enclose",
			mode: n.mode,
			label: r,
			body: i
		};
	}
}), X({
	type: "enclose",
	names: ["\\angl"],
	numArgs: 1,
	argTypes: ["hbox"],
	allowedInText: !1,
	handler(e, t) {
		return {
			type: "enclose",
			mode: e.parser.mode,
			label: "\\angl",
			body: t[0]
		};
	}
});
var Qg = {};
function $g(e) {
	for (var t = e.type, n = e.names, r = e.props, i = e.handler, a = e.htmlBuilder, o = e.mathmlBuilder, s = {
		type: t,
		numArgs: r.numArgs || 0,
		allowedInText: !1,
		numOptionalArgs: 0,
		handler: i
	}, c = 0; c < n.length; ++c) Qg[n[c]] = s;
	a && (eh[t] = a), o && (th[t] = o);
}
var e_ = {};
function $(e, t) {
	e_[e] = t;
}
var t_ = class e {
	constructor(e, t, n) {
		this.lexer = void 0, this.start = void 0, this.end = void 0, this.lexer = e, this.start = t, this.end = n;
	}
	static range(t, n) {
		return n ? !t || !t.loc || !n.loc || t.loc.lexer !== n.loc.lexer ? null : new e(t.loc.lexer, t.loc.start, n.loc.end) : t && t.loc;
	}
}, n_ = class e {
	constructor(e, t) {
		this.text = void 0, this.loc = void 0, this.noexpand = void 0, this.treatAsRelax = void 0, this.text = e, this.loc = t;
	}
	range(t, n) {
		return new e(n, t_.range(this, t));
	}
};
function r_(e) {
	var t = [];
	e.consumeSpaces();
	var n = e.fetch().text;
	for (n === "\\relax" && (e.consume(), e.consumeSpaces(), n = e.fetch().text); n === "\\hline" || n === "\\hdashline";) e.consume(), t.push(n === "\\hdashline"), e.consumeSpaces(), n = e.fetch().text;
	return t;
}
var i_ = (e) => {
	if (!e.parser.settings.displayMode) throw new F("{" + e.envName + "} can be used only in display mode.");
}, a_ = /* @__PURE__ */ new Set(["gather", "gather*"]);
function o_(e) {
	if (!e.includes("ed")) return !e.includes("*");
}
function s_(e, t, n) {
	var r = t.hskipBeforeAndAfter, i = t.addJot, a = t.cols, o = t.arraystretch, s = t.colSeparationType, c = t.autoTag, l = t.singleRow, u = t.emptySingleRow, d = t.maxNumCols, f = t.leqno;
	if (e.gullet.beginGroup(), l || e.gullet.macros.set("\\cr", "\\\\\\relax"), !o) {
		var p = e.gullet.expandMacroAsText("\\arraystretch");
		if (p == null) o = 1;
		else if (o = parseFloat(p), !o || o < 0) throw new F("Invalid \\arraystretch: " + p);
	}
	e.gullet.beginGroup();
	var m = [], h = [m], g = [], _ = [], v = c == null ? void 0 : [];
	function y() {
		c && e.gullet.macros.set("\\@eqnsw", "1", !0);
	}
	function b() {
		v && (e.gullet.macros.get("\\df@tag") ? (v.push(e.subparse([new n_("\\df@tag")])), e.gullet.macros.set("\\df@tag", void 0, !0)) : v.push(!!c && e.gullet.macros.get("\\@eqnsw") === "1"));
	}
	for (y(), _.push(r_(e));;) {
		var x = e.parseExpression(!1, l ? "\\end" : "\\\\");
		e.gullet.endGroup(), e.gullet.beginGroup();
		var S = {
			type: "ordgroup",
			mode: e.mode,
			body: x
		};
		n && (S = {
			type: "styling",
			mode: e.mode,
			style: n,
			resetFont: !0,
			body: [S]
		}), m.push(S);
		var C = e.fetch().text;
		if (C === "&") {
			if (d && m.length === d) {
				if (l || s) throw new F("Too many tab characters: &", e.nextToken);
				Dm({
					strict: e.settings.strict,
					errorCode: "textEnv",
					errorMsg: "Too few columns specified in the {array} column argument.",
					report: !0
				});
			}
			e.consume();
		} else if (C === "\\end") {
			b(), m.length === 1 && S.type === "styling" && S.body.length === 1 && S.body[0].type === "ordgroup" && S.body[0].body.length === 0 && (h.length > 1 || !u) && !Array.isArray(v?.[v.length - 1]) && !(c && v?.[v.length - 1] === !0) && h.pop(), _.length < h.length + 1 && _.push([]);
			break;
		} else if (C === "\\\\") {
			e.consume();
			var ee = void 0;
			e.gullet.future().text !== " " && (ee = e.parseSizeGroup(!0)), g.push(ee ? ee.value : null), b(), _.push(r_(e)), m = [], h.push(m), y();
		} else throw new F("Expected & or \\\\ or \\cr or \\end", e.nextToken);
	}
	return e.gullet.endGroup(), e.gullet.endGroup(), {
		type: "array",
		mode: e.mode,
		addJot: i,
		arraystretch: o,
		body: h,
		cols: a,
		rowGaps: g,
		hskipBeforeAndAfter: r,
		hLinesBeforeRow: _,
		colSeparationType: s,
		tags: v,
		leqno: f
	};
}
function c_(e) {
	return e.slice(0, 1) === "d" ? "display" : "text";
}
var l_ = function(e, t) {
	var n, r, i = e.body.length, a = e.hLinesBeforeRow, o = 0, s = Array(i), c = [], l = Math.max(t.fontMetrics().arrayRuleWidth, t.minRuleThickness), u = 1 / t.fontMetrics().ptPerEm, d = 5 * u;
	e.colSeparationType && e.colSeparationType === "small" && (d = .2778 * (t.havingStyle(I.SCRIPT).sizeMultiplier / t.sizeMultiplier));
	var f = e.colSeparationType === "CD" ? L({
		number: 3,
		unit: "ex"
	}, t) : 12 * u, p = 3 * u, m = e.arraystretch * f, h = .7 * m, g = .3 * m, _ = 0;
	function v(e) {
		for (var t = 0; t < e.length; ++t) t > 0 && (_ += .25), c.push({
			pos: _,
			isDashed: e[t]
		});
	}
	for (v(a[0]), n = 0; n < e.body.length; ++n) {
		var y = e.body[n], b = h, x = g;
		o < y.length && (o = y.length);
		var S = {
			cells: Array(y.length),
			height: 0,
			depth: 0,
			pos: 0
		};
		for (r = 0; r < y.length; ++r) {
			var C = hh(y[r], t);
			x < C.depth && (x = C.depth), b < C.height && (b = C.height), S.cells[r] = C;
		}
		var ee = e.rowGaps[n], w = 0;
		ee && (w = L(ee, t), w > 0 && (w += g, x < w && (x = w), w = 0)), e.addJot && n < e.body.length - 1 && (x += p), S.height = b, S.depth = x, _ += b, S.pos = _, _ += x + w, s[n] = S, v(a[n + 1]);
	}
	var T = _ / 2 + t.fontMetrics().axisHeight, E = e.cols || [], te = [], ne, re, ie = [];
	if (e.tags && e.tags.some((e) => e)) for (n = 0; n < i; ++n) {
		var ae = s[n], oe = ae.pos - T, se = e.tags[n], ce = void 0;
		ce = se === !0 ? Y(["eqn-num"], [], t) : se === !1 ? Y([], [], t) : Y([], lh(se, t, !0), t), ce.depth = ae.depth, ce.height = ae.height, ie.push({
			type: "elem",
			elem: ce,
			shift: oe
		});
	}
	for (r = 0, re = 0; r < o || re < E.length; ++r, ++re) {
		for (var le = E[re], ue = !0; (de = le)?.type === "separator";) {
			var de;
			if (ue || (ne = Y(["arraycolsep"], []), ne.style.width = R(t.fontMetrics().doubleRuleSep), te.push(ne)), le.separator === "|" || le.separator === ":") {
				var fe = le.separator === "|" ? "solid" : "dashed", pe = Y(["vertical-separator"], [], t);
				pe.style.height = R(_), pe.style.borderRightWidth = R(l), pe.style.borderRightStyle = fe, pe.style.margin = "0 " + R(-l / 2);
				var me = _ - T;
				me && (pe.style.verticalAlign = R(-me)), te.push(pe);
			} else throw new F("Invalid separator type: " + le.separator);
			re++, le = E[re], ue = !1;
		}
		if (!(r >= o)) {
			var he = void 0;
			(r > 0 || e.hskipBeforeAndAfter) && (he = le?.pregap ?? d, he !== 0 && (ne = Y(["arraycolsep"], []), ne.style.width = R(he), te.push(ne)));
			var ge = [];
			for (n = 0; n < i; ++n) {
				var _e = s[n], ve = _e.cells[r];
				if (ve) {
					var ye = _e.pos - T;
					ve.depth = _e.depth, ve.height = _e.height, ge.push({
						type: "elem",
						elem: ve,
						shift: ye
					});
				}
			}
			var be = Hm({
				positionType: "individualShift",
				children: ge
			}), xe = Y(["col-align-" + (le?.align || "c")], [be]);
			te.push(xe), (r < o - 1 || e.hskipBeforeAndAfter) && (he = le?.postgap ?? d, he !== 0 && (ne = Y(["arraycolsep"], []), ne.style.width = R(he), te.push(ne)));
		}
	}
	var Se = Y(["mtable"], te);
	if (c.length > 0) {
		for (var Ce = Lm("katex-hline", t, l), D = Lm("katex-hdashline", t, l), O = [{
			type: "elem",
			elem: Se,
			shift: 0
		}]; c.length > 0;) {
			var we = c.pop(), Te = we.pos - T;
			we.isDashed ? O.push({
				type: "elem",
				elem: D,
				shift: Te
			}) : O.push({
				type: "elem",
				elem: Ce,
				shift: Te
			});
		}
		Se = Hm({
			positionType: "individualShift",
			children: O
		});
	}
	if (ie.length === 0) return Y(["mord"], [Se], t);
	var Ee = Y(["katex-tag"], [Hm({
		positionType: "individualShift",
		children: ie
	})], t);
	return zm([Se, Ee]);
}, u_ = {
	c: "center ",
	l: "left ",
	r: "right "
}, d_ = function(e, t) {
	for (var n = [], r = new Z("mtd", [], ["mtr-glue"]), i = new Z("mtd", [], ["mml-eqn-num"]), a = 0; a < e.body.length; a++) {
		for (var o = e.body[a], s = [], c = 0; c < o.length; c++) s.push(new Z("mtd", [Ah(o[c], t)]));
		e.tags && e.tags[a] && (s.unshift(r), s.push(r), e.leqno ? s.unshift(i) : s.push(i)), n.push(new Z("mtr", s));
	}
	var l = new Z("mtable", n), u = e.arraystretch === .5 ? .1 : .16 + e.arraystretch - 1 + (e.addJot ? .09 : 0);
	l.setAttribute("rowspacing", R(u));
	var d = "", f = "";
	if (e.cols && e.cols.length > 0) {
		var p = e.cols, m = "", h = !1, g = 0, _ = p.length;
		p[0].type === "separator" && (d += "top ", g = 1), p[p.length - 1].type === "separator" && (d += "bottom ", --_);
		for (var v = g; v < _; v++) {
			var y = p[v];
			y.type === "align" ? (f += u_[y.align], h && (m += "none "), h = !0) : y.type === "separator" && (h &&= (m += y.separator === "|" ? "solid " : "dashed ", !1));
		}
		l.setAttribute("columnalign", f.trim()), /[sd]/.test(m) && l.setAttribute("columnlines", m.trim());
	}
	if (e.colSeparationType === "align") {
		for (var b = e.cols || [], x = "", S = 1; S < b.length; S++) x += S % 2 ? "0em " : "1em ";
		l.setAttribute("columnspacing", x.trim());
	} else e.colSeparationType === "alignat" || e.colSeparationType === "gather" ? l.setAttribute("columnspacing", "0em") : e.colSeparationType === "small" ? l.setAttribute("columnspacing", "0.2778em") : e.colSeparationType === "CD" ? l.setAttribute("columnspacing", "0.5em") : l.setAttribute("columnspacing", "1em");
	var C = "", ee = e.hLinesBeforeRow;
	d += ee[0].length > 0 ? "left " : "", d += ee[ee.length - 1].length > 0 ? "right " : "";
	for (var w = 1; w < ee.length - 1; w++) C += ee[w].length === 0 ? "none " : ee[w][0] ? "dashed " : "solid ";
	return /[sd]/.test(C) && l.setAttribute("rowlines", C.trim()), d !== "" && (l = new Z("menclose", [l]), l.setAttribute("notation", d.trim())), e.arraystretch && e.arraystretch < 1 && (l = new Z("mstyle", [l]), l.setAttribute("scriptlevel", "1")), l;
}, f_ = function(e, t) {
	e.envName.includes("ed") || i_(e);
	var n = [], r = e.envName === "split", i = s_(e.parser, {
		cols: n,
		addJot: !0,
		autoTag: r ? void 0 : o_(e.envName),
		emptySingleRow: !0,
		colSeparationType: e.envName.includes("at") ? "alignat" : "align",
		maxNumCols: r ? 2 : void 0,
		leqno: e.parser.settings.leqno
	}, "display"), a = 0, o = 0, s = {
		type: "ordgroup",
		mode: e.mode,
		body: []
	};
	if (t[0] && t[0].type === "ordgroup") {
		var c = "Number of columns should be a positive integer", l = $h(t[0], c);
		if (!/^[0-9]+$/.test(l) || Number(l) < 1) throw new F(c, t[0]);
		a = Number(l), o = a * 2;
	}
	var u = !o;
	i.body.forEach(function(e) {
		for (var t = 1; t < e.length; t += 2) Q(Q(e[t], "styling").body[0], "ordgroup").body.unshift(s);
		if (u) o < e.length && (o = e.length);
		else {
			var n = e.length / 2;
			if (a < n) throw new F("Too many math in a row: " + ("expected " + a + ", but got " + n), e[0]);
		}
	});
	for (var d = 0; d < o; ++d) {
		var f = "r", p = 0;
		d % 2 == 1 ? f = "l" : d > 0 && u && (p = 1), n[d] = {
			type: "align",
			align: f,
			pregap: p,
			postgap: 0
		};
	}
	return i.colSeparationType = u ? "align" : "alignat", i;
};
$g({
	type: "array",
	names: ["array", "darray"],
	props: { numArgs: 1 },
	handler(e, t) {
		var n = (Qh(t[0]) ? [t[0]] : Q(t[0], "ordgroup").body).map(function(e) {
			var t = Zh(e).text;
			if ("lcr".includes(t)) return {
				type: "align",
				align: t
			};
			if (t === "|") return {
				type: "separator",
				separator: "|"
			};
			if (t === ":") return {
				type: "separator",
				separator: ":"
			};
			throw new F("Unknown column alignment: " + t, e);
		}), r = {
			cols: n,
			hskipBeforeAndAfter: !0,
			maxNumCols: n.length
		};
		return s_(e.parser, r, c_(e.envName));
	},
	htmlBuilder: l_,
	mathmlBuilder: d_
}), $g({
	type: "array",
	names: [
		"matrix",
		"pmatrix",
		"bmatrix",
		"Bmatrix",
		"vmatrix",
		"Vmatrix",
		"matrix*",
		"pmatrix*",
		"bmatrix*",
		"Bmatrix*",
		"vmatrix*",
		"Vmatrix*"
	],
	props: { numArgs: 0 },
	handler(e) {
		var t = {
			matrix: null,
			pmatrix: ["(", ")"],
			bmatrix: ["[", "]"],
			Bmatrix: ["\\{", "\\}"],
			vmatrix: ["|", "|"],
			Vmatrix: ["\\Vert", "\\Vert"]
		}[e.envName.replace("*", "")], n = "c", r = {
			hskipBeforeAndAfter: !1,
			cols: [{
				type: "align",
				align: n
			}]
		};
		if (e.envName.charAt(e.envName.length - 1) === "*") {
			var i = e.parser;
			if (i.consumeSpaces(), i.fetch().text === "[") {
				if (i.consume(), i.consumeSpaces(), n = i.fetch().text, !"lcr".includes(n)) throw new F("Expected l or c or r", i.nextToken);
				i.consume(), i.consumeSpaces(), i.expect("]"), i.consume(), r.cols = [{
					type: "align",
					align: n
				}];
			}
		}
		var a = s_(e.parser, r, c_(e.envName)), o = Math.max(0, ...a.body.map((e) => e.length));
		return a.cols = Array(o).fill({
			type: "align",
			align: n
		}), t ? {
			type: "leftright",
			mode: e.mode,
			body: [a],
			left: t[0],
			right: t[1],
			rightColor: void 0
		} : a;
	},
	htmlBuilder: l_,
	mathmlBuilder: d_
}), $g({
	type: "array",
	names: ["smallmatrix"],
	props: { numArgs: 0 },
	handler(e) {
		var t = s_(e.parser, { arraystretch: .5 }, "script");
		return t.colSeparationType = "small", t;
	},
	htmlBuilder: l_,
	mathmlBuilder: d_
}), $g({
	type: "array",
	names: ["subarray"],
	props: { numArgs: 1 },
	handler(e, t) {
		var n = (Qh(t[0]) ? [t[0]] : Q(t[0], "ordgroup").body).map(function(e) {
			var t = Zh(e).text;
			if ("lc".includes(t)) return {
				type: "align",
				align: t
			};
			throw new F("Unknown column alignment: " + t, e);
		});
		if (n.length > 1) throw new F("{subarray} can contain only one column");
		var r = {
			cols: n,
			hskipBeforeAndAfter: !1,
			arraystretch: .5
		}, i = s_(e.parser, r, "script");
		if (i.body.length > 0 && i.body[0].length > 1) throw new F("{subarray} can contain only one column");
		return i;
	},
	htmlBuilder: l_,
	mathmlBuilder: d_
}), $g({
	type: "array",
	names: [
		"cases",
		"dcases",
		"rcases",
		"drcases"
	],
	props: { numArgs: 0 },
	handler(e) {
		var t = s_(e.parser, {
			arraystretch: 1.2,
			cols: [{
				type: "align",
				align: "l",
				pregap: 0,
				postgap: 1
			}, {
				type: "align",
				align: "l",
				pregap: 0,
				postgap: 0
			}]
		}, c_(e.envName));
		return {
			type: "leftright",
			mode: e.mode,
			body: [t],
			left: e.envName.includes("r") ? "." : "\\{",
			right: e.envName.includes("r") ? "\\}" : ".",
			rightColor: void 0
		};
	},
	htmlBuilder: l_,
	mathmlBuilder: d_
}), $g({
	type: "array",
	names: [
		"align",
		"align*",
		"aligned",
		"split"
	],
	props: { numArgs: 0 },
	handler: f_,
	htmlBuilder: l_,
	mathmlBuilder: d_
}), $g({
	type: "array",
	names: [
		"gathered",
		"gather",
		"gather*"
	],
	props: { numArgs: 0 },
	handler(e) {
		a_.has(e.envName) && i_(e);
		var t = {
			cols: [{
				type: "align",
				align: "c"
			}],
			addJot: !0,
			colSeparationType: "gather",
			autoTag: o_(e.envName),
			emptySingleRow: !0,
			leqno: e.parser.settings.leqno
		};
		return s_(e.parser, t, "display");
	},
	htmlBuilder: l_,
	mathmlBuilder: d_
}), $g({
	type: "array",
	names: [
		"alignat",
		"alignat*",
		"alignedat"
	],
	props: { numArgs: 1 },
	handler: f_,
	htmlBuilder: l_,
	mathmlBuilder: d_
}), $g({
	type: "array",
	names: ["equation", "equation*"],
	props: { numArgs: 0 },
	handler(e) {
		i_(e);
		var t = {
			autoTag: o_(e.envName),
			emptySingleRow: !0,
			singleRow: !0,
			maxNumCols: 1,
			leqno: e.parser.settings.leqno
		};
		return s_(e.parser, t, "display");
	},
	htmlBuilder: l_,
	mathmlBuilder: d_
}), $g({
	type: "array",
	names: ["CD"],
	props: { numArgs: 0 },
	handler(e) {
		return i_(e), pg(e.parser);
	},
	htmlBuilder: l_,
	mathmlBuilder: d_
}), $("\\nonumber", "\\gdef\\@eqnsw{0}"), $("\\notag", "\\nonumber"), X({
	type: "text",
	names: ["\\hline", "\\hdashline"],
	numArgs: 0,
	allowedInText: !0,
	allowedInMath: !0,
	handler(e, t) {
		throw new F(e.funcName + " valid only within array environment");
	}
});
var p_ = Qg;
X({
	type: "environment",
	names: ["\\begin", "\\end"],
	numArgs: 1,
	argTypes: ["text"],
	handler(e, t) {
		var n = e.parser, r = e.funcName, i = t[0];
		if (i.type !== "ordgroup") throw new F("Invalid environment name", i);
		var a = $h(i, "Environment name should contain only text characters and spaces", !0);
		if (r === "\\begin") {
			if (!Object.prototype.hasOwnProperty.call(p_, a)) throw new F("No such environment: " + a, i);
			var o = p_[a], s = n.parseArguments("\\begin{" + a + "}", o), c = s.args, l = s.optArgs, u = {
				mode: n.mode,
				envName: a,
				parser: n
			}, d = o.handler(u, c, l);
			n.expect("\\end", !1);
			var f = n.nextToken, p = Q(n.parseFunction(), "environment");
			if (p.name !== a) throw new F("Mismatch: \\begin{" + a + "} matched by \\end{" + p.name + "}", f);
			return d;
		}
		return {
			type: "environment",
			mode: n.mode,
			name: a,
			nameGroup: i
		};
	}
});
var m_ = (e, t) => {
	var n = e.font, r = t.withFont(n);
	return hh(e.body, r);
}, h_ = (e, t) => {
	var n = e.font, r = t.withFont(n);
	return Ah(e.body, r);
}, g_ = {
	"\\Bbb": "\\mathbb",
	"\\bold": "\\mathbf",
	"\\frak": "\\mathfrak"
};
X({
	type: "font",
	names: [
		"\\mathrm",
		"\\mathit",
		"\\mathbf",
		"\\mathnormal",
		"\\mathsfit",
		"\\mathbb",
		"\\mathcal",
		"\\mathfrak",
		"\\mathscr",
		"\\mathsf",
		"\\mathtt",
		"\\Bbb",
		"\\bold",
		"\\frak"
	],
	numArgs: 1,
	allowedInArgument: !0,
	handler: (e, t) => {
		var n = e.parser, r = e.funcName, i = rh(t[0]), a = r in g_ ? g_[r] : r;
		return {
			type: "font",
			mode: n.mode,
			font: a.slice(1),
			body: i
		};
	},
	htmlBuilder: m_,
	mathmlBuilder: h_
}), X({
	type: "mclass",
	names: ["\\boldsymbol", "\\bm"],
	numArgs: 1,
	handler: (e, t) => {
		var n = e.parser, r = t[0];
		return {
			type: "mclass",
			mode: n.mode,
			mclass: sg(r),
			body: [{
				type: "font",
				mode: n.mode,
				font: "boldsymbol",
				body: r
			}],
			isCharacterBox: Ef(r)
		};
	}
}), X({
	type: "font",
	names: [
		"\\rm",
		"\\sf",
		"\\tt",
		"\\bf",
		"\\it",
		"\\cal"
	],
	numArgs: 0,
	allowedInText: !0,
	handler: (e, t) => {
		var n = e.parser, r = e.funcName, i = e.breakOnTokenText, a = n.mode, o = n.parseExpression(!0, i);
		return {
			type: "font",
			mode: a,
			font: "math" + r.slice(1),
			body: {
				type: "ordgroup",
				mode: n.mode,
				body: o
			}
		};
	}
});
var __ = (e, t) => {
	var n = t.style, r = n.fracNum(), i = n.fracDen(), a = t.havingStyle(r), o = hh(e.numer, a, t);
	if (e.continued) {
		var s = 8.5 / t.fontMetrics().ptPerEm, c = 3.5 / t.fontMetrics().ptPerEm;
		o.height = o.height < s ? s : o.height, o.depth = o.depth < c ? c : o.depth;
	}
	a = t.havingStyle(i);
	var l = hh(e.denom, a, t), u, d, f;
	e.hasBarLine ? (e.barSize ? (d = L(e.barSize, t), u = Lm("frac-line", t, d)) : u = Lm("frac-line", t), d = u.height, f = u.height) : (u = null, d = 0, f = t.fontMetrics().defaultRuleThickness);
	var p, m, h;
	n.size === I.DISPLAY.size ? (p = t.fontMetrics().num1, m = d > 0 ? 3 * f : 7 * f, h = t.fontMetrics().denom1) : (d > 0 ? (p = t.fontMetrics().num2, m = f) : (p = t.fontMetrics().num3, m = 3 * f), h = t.fontMetrics().denom2);
	var g;
	if (u) {
		var _ = t.fontMetrics().axisHeight;
		p - o.depth - (_ + .5 * d) < m && (p += m - (p - o.depth - (_ + .5 * d))), _ - .5 * d - (l.height - h) < m && (h += m - (_ - .5 * d - (l.height - h)));
		var v = -(_ - .5 * d);
		g = Hm({
			positionType: "individualShift",
			children: [
				{
					type: "elem",
					elem: l,
					shift: h
				},
				{
					type: "elem",
					elem: u,
					shift: v
				},
				{
					type: "elem",
					elem: o,
					shift: -p
				}
			]
		});
	} else {
		var y = p - o.depth - (l.height - h);
		y < m && (p += .5 * (m - y), h += .5 * (m - y)), g = Hm({
			positionType: "individualShift",
			children: [{
				type: "elem",
				elem: l,
				shift: h
			}, {
				type: "elem",
				elem: o,
				shift: -p
			}]
		});
	}
	a = t.havingStyle(n), g.height *= a.sizeMultiplier / t.sizeMultiplier, g.depth *= a.sizeMultiplier / t.sizeMultiplier;
	var b = n.size === I.DISPLAY.size ? t.fontMetrics().delim1 : n.size === I.SCRIPTSCRIPT.size ? t.havingStyle(I.SCRIPT).fontMetrics().delim2 : t.fontMetrics().delim2, x = e.leftDelim == null ? mh(t, ["mopen"]) : Gg(e.leftDelim, b, !0, t.havingStyle(n), e.mode, ["mopen"]), S = e.continued ? Y([]) : e.rightDelim == null ? mh(t, ["mclose"]) : Gg(e.rightDelim, b, !0, t.havingStyle(n), e.mode, ["mclose"]);
	return Y(["mord"].concat(a.sizingClasses(t)), [
		x,
		Y(["mfrac"], [g]),
		S
	], t);
}, v_ = (e, t) => {
	var n = new Z("mfrac", [Ah(e.numer, t), Ah(e.denom, t)]);
	if (!e.hasBarLine) n.setAttribute("linethickness", "0px");
	else if (e.barSize) {
		var r = L(e.barSize, t);
		n.setAttribute("linethickness", R(r));
	}
	if (e.leftDelim != null || e.rightDelim != null) {
		var i = [];
		if (e.leftDelim != null) {
			var a = new Z("mo", [new yh(e.leftDelim.replace("\\", ""))]);
			a.setAttribute("fence", "true"), i.push(a);
		}
		if (i.push(n), e.rightDelim != null) {
			var o = new Z("mo", [new yh(e.rightDelim.replace("\\", ""))]);
			o.setAttribute("fence", "true"), i.push(o);
		}
		return wh(i);
	}
	return n;
}, y_ = (e, t) => t ? {
	type: "styling",
	mode: e.mode,
	style: t,
	body: [e]
} : e;
X({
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
		"\\\\bracefrac",
		"\\\\brackfrac"
	],
	numArgs: 2,
	allowedInArgument: !0,
	handler: (e, t) => {
		var n = e.parser, r = e.funcName, i = t[0], a = t[1], o, s = null, c = null;
		switch (r) {
			case "\\cfrac":
			case "\\dfrac":
			case "\\frac":
			case "\\tfrac":
				o = !0;
				break;
			case "\\\\atopfrac":
				o = !1;
				break;
			case "\\dbinom":
			case "\\binom":
			case "\\tbinom":
				o = !1, s = "(", c = ")";
				break;
			case "\\\\bracefrac":
				o = !1, s = "\\{", c = "\\}";
				break;
			case "\\\\brackfrac":
				o = !1, s = "[", c = "]";
				break;
			default: throw Error("Unrecognized genfrac command");
		}
		var l = r === "\\cfrac", u = null;
		return l || r.startsWith("\\d") ? u = "display" : r.startsWith("\\t") && (u = "text"), y_({
			type: "genfrac",
			mode: n.mode,
			numer: i,
			denom: a,
			continued: l,
			hasBarLine: o,
			leftDelim: s,
			rightDelim: c,
			barSize: null
		}, u);
	},
	htmlBuilder: __,
	mathmlBuilder: v_
}), X({
	type: "infix",
	names: [
		"\\over",
		"\\choose",
		"\\atop",
		"\\brace",
		"\\brack"
	],
	numArgs: 0,
	infix: !0,
	handler(e) {
		var t = e.parser, n = e.funcName, r = e.token, i;
		switch (n) {
			case "\\over":
				i = "\\frac";
				break;
			case "\\choose":
				i = "\\binom";
				break;
			case "\\atop":
				i = "\\\\atopfrac";
				break;
			case "\\brace":
				i = "\\\\bracefrac";
				break;
			case "\\brack":
				i = "\\\\brackfrac";
				break;
			default: throw Error("Unrecognized infix genfrac command");
		}
		return {
			type: "infix",
			mode: t.mode,
			replaceWith: i,
			token: r
		};
	}
});
var b_ = [
	"display",
	"text",
	"script",
	"scriptscript"
], x_ = function(e) {
	var t = null;
	return e.length > 0 && (t = e, t = t === "." ? null : t), t;
};
X({
	type: "genfrac",
	names: ["\\genfrac"],
	numArgs: 6,
	allowedInArgument: !0,
	argTypes: [
		"math",
		"math",
		"size",
		"text",
		"math",
		"math"
	],
	handler(e, t) {
		var n = e.parser, r = t[4], i = t[5], a = rh(t[0]), o = a.type === "atom" && a.family === "open" ? x_(a.text) : null, s = rh(t[1]), c = s.type === "atom" && s.family === "close" ? x_(s.text) : null, l = Q(t[2], "size"), u, d = null;
		l.isBlank ? u = !0 : (d = l.value, u = d.number > 0);
		var f = null, p = t[3];
		if (p.type === "ordgroup") {
			if (p.body.length > 0) {
				var m = Q(p.body[0], "textord");
				f = b_[Number(m.text)];
			}
		} else p = Q(p, "textord"), f = b_[Number(p.text)];
		return y_({
			type: "genfrac",
			mode: n.mode,
			numer: r,
			denom: i,
			continued: !1,
			hasBarLine: u,
			barSize: d,
			leftDelim: o,
			rightDelim: c
		}, f);
	}
}), X({
	type: "infix",
	names: ["\\above"],
	numArgs: 1,
	argTypes: ["size"],
	infix: !0,
	handler(e, t) {
		var n = e.parser;
		e.funcName;
		var r = e.token;
		return {
			type: "infix",
			mode: n.mode,
			replaceWith: "\\\\abovefrac",
			size: Q(t[0], "size").value,
			token: r
		};
	}
}), X({
	type: "genfrac",
	names: ["\\\\abovefrac"],
	numArgs: 3,
	argTypes: [
		"math",
		"size",
		"math"
	],
	handler: (e, t) => {
		var n = e.parser;
		e.funcName;
		var r = t[0], i = Q(t[1], "infix").size;
		if (!i) throw Error("\\\\abovefrac expected size, but got " + String(i));
		var a = t[2], o = i.number > 0;
		return {
			type: "genfrac",
			mode: n.mode,
			numer: r,
			denom: a,
			continued: !1,
			hasBarLine: o,
			barSize: i,
			leftDelim: null,
			rightDelim: null
		};
	}
});
var S_ = (e, t) => {
	var n = t.style, r, i;
	e.type === "supsub" ? (r = e.sup ? hh(e.sup, t.havingStyle(n.sup()), t) : hh(e.sub, t.havingStyle(n.sub()), t), i = Q(e.base, "horizBrace")) : i = Q(e, "horizBrace");
	var a = hh(i.base, t.havingBaseStyle(I.DISPLAY)), o = Wh(i, t), s = i.isOver ? Hm({
		positionType: "firstBaseline",
		children: [
			{
				type: "elem",
				elem: a
			},
			{
				type: "kern",
				size: .1
			},
			{
				type: "elem",
				elem: o,
				wrapperClasses: ["svg-align"]
			}
		]
	}) : Hm({
		positionType: "bottom",
		positionData: a.depth + .1 + o.height,
		children: [
			{
				type: "elem",
				elem: o,
				wrapperClasses: ["svg-align"]
			},
			{
				type: "kern",
				size: .1
			},
			{
				type: "elem",
				elem: a
			}
		]
	});
	if (r) {
		var c = Y(["minner", i.isOver ? "mover" : "munder"], [s], t);
		s = i.isOver ? Hm({
			positionType: "firstBaseline",
			children: [
				{
					type: "elem",
					elem: c
				},
				{
					type: "kern",
					size: .2
				},
				{
					type: "elem",
					elem: r
				}
			]
		}) : Hm({
			positionType: "bottom",
			positionData: c.depth + .2 + r.height + r.depth,
			children: [
				{
					type: "elem",
					elem: r
				},
				{
					type: "kern",
					size: .2
				},
				{
					type: "elem",
					elem: c
				}
			]
		});
	}
	return Y(["minner", i.isOver ? "mover" : "munder"], [s], t);
};
X({
	type: "horizBrace",
	names: [
		"\\overbrace",
		"\\underbrace",
		"\\overbracket",
		"\\underbracket"
	],
	numArgs: 1,
	handler(e, t) {
		var n = e.parser, r = e.funcName;
		return {
			type: "horizBrace",
			mode: n.mode,
			label: r,
			isOver: r.includes("\\over"),
			base: t[0]
		};
	},
	htmlBuilder: S_,
	mathmlBuilder: (e, t) => {
		var n = Vh(e.label);
		return new Z(e.isOver ? "mover" : "munder", [Ah(e.base, t), n]);
	}
}), X({
	type: "href",
	names: ["\\href"],
	numArgs: 2,
	argTypes: ["url", "original"],
	allowedInText: !0,
	handler: (e, t) => {
		var n = e.parser, r = t[1], i = Q(t[0], "url").url;
		return n.settings.isTrusted({
			command: "\\href",
			url: i
		}) ? {
			type: "href",
			mode: n.mode,
			href: i,
			body: ih(r)
		} : n.formatUnsupportedCmd("\\href");
	},
	htmlBuilder: (e, t) => {
		var n = lh(e.body, t, !1);
		return Rm(e.href, [], n, t);
	},
	mathmlBuilder: (e, t) => {
		var n = kh(e.body, t);
		return n instanceof Z || (n = new Z("mrow", [n])), n.setAttribute("href", e.href), n;
	}
}), X({
	type: "href",
	names: ["\\url"],
	numArgs: 1,
	argTypes: ["url"],
	allowedInText: !0,
	handler: (e, t) => {
		var n = e.parser, r = Q(t[0], "url").url;
		if (!n.settings.isTrusted({
			command: "\\url",
			url: r
		})) return n.formatUnsupportedCmd("\\url");
		for (var i = [], a = 0; a < r.length; a++) {
			var o = r[a];
			o === "~" && (o = "\\textasciitilde"), i.push({
				type: "textord",
				mode: "text",
				text: o
			});
		}
		var s = {
			type: "text",
			mode: n.mode,
			font: "\\texttt",
			body: i
		};
		return {
			type: "href",
			mode: n.mode,
			href: r,
			body: ih(s)
		};
	}
}), X({
	type: "hbox",
	names: ["\\hbox"],
	numArgs: 1,
	argTypes: ["text"],
	allowedInText: !0,
	primitive: !0,
	handler(e, t) {
		return {
			type: "hbox",
			mode: e.parser.mode,
			body: ih(t[0])
		};
	},
	htmlBuilder(e, t) {
		return zm(lh(e.body, t.withFont(""), !1));
	},
	mathmlBuilder(e, t) {
		return new Z("mrow", Oh(e.body, t.withFont("")));
	}
}), X({
	type: "html",
	names: [
		"\\htmlClass",
		"\\htmlId",
		"\\htmlStyle",
		"\\htmlData"
	],
	numArgs: 2,
	argTypes: ["raw", "original"],
	allowedInText: !0,
	handler: (e, t) => {
		var n = e.parser, r = e.funcName;
		e.token;
		var i = Q(t[0], "raw").string, a = t[1];
		n.settings.strict && Dm({
			strict: n.settings.strict,
			errorCode: "htmlExtension",
			errorMsg: "HTML extension is disabled on strict mode",
			report: !0
		});
		var o, s = {};
		switch (r) {
			case "\\htmlClass":
				s.class = i, o = {
					command: "\\htmlClass",
					class: i
				};
				break;
			case "\\htmlId":
				s.id = i, o = {
					command: "\\htmlId",
					id: i
				};
				break;
			case "\\htmlStyle":
				s.style = i, o = {
					command: "\\htmlStyle",
					style: i
				};
				break;
			case "\\htmlData":
				for (var c = "{,}", l = [], u = "", d = 0; d < i.length; d++) i.startsWith(c, d) ? (u += ",", d += c.length - 1) : i[d] === "," ? (l.push(u), u = "") : u += i[d];
				l.push(u);
				for (var f = 0; f < l.length; f++) {
					var p = l[f], m = p.indexOf("=");
					if (m < 0) throw new F("\\htmlData key/value '" + p + "' missing equals sign");
					var h = p.slice(0, m), g = p.slice(m + 1);
					s["data-" + h.trim()] = g;
				}
				o = {
					command: "\\htmlData",
					attributes: s
				};
				break;
			default: throw Error("Unrecognized html command");
		}
		return n.settings.isTrusted(o) ? {
			type: "html",
			mode: n.mode,
			attributes: s,
			body: ih(a)
		} : n.formatUnsupportedCmd(r);
	},
	htmlBuilder: (e, t) => {
		var n = lh(e.body, t, !1), r = ["enclosing"];
		e.attributes.class && r.push(...e.attributes.class.trim().split(/\s+/));
		var i = Y(r, n, t);
		for (var a of Object.entries(e.attributes)) {
			var o = a[0], s = a[1];
			o !== "class" && i.setAttribute(o, s);
		}
		return i;
	},
	mathmlBuilder: (e, t) => kh(e.body, t)
}), X({
	type: "htmlmathml",
	names: ["\\html@mathml"],
	numArgs: 2,
	allowedInArgument: !0,
	allowedInText: !0,
	handler: (e, t) => ({
		type: "htmlmathml",
		mode: e.parser.mode,
		html: ih(t[0]),
		mathml: ih(t[1])
	}),
	htmlBuilder: (e, t) => zm(lh(e.html, t, !1)),
	mathmlBuilder: (e, t) => kh(e.mathml, t)
});
var C_ = function(e) {
	if (/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e)) return {
		number: +e,
		unit: "bp"
	};
	var t = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);
	if (!t) throw new F("Invalid size: '" + e + "' in \\includegraphics");
	var n = {
		number: +(t[1] + t[2]),
		unit: t[3]
	};
	if (!gp(n)) throw new F("Invalid unit: '" + n.unit + "' in \\includegraphics.");
	return n;
};
X({
	type: "includegraphics",
	names: ["\\includegraphics"],
	numArgs: 1,
	numOptionalArgs: 1,
	argTypes: ["raw", "url"],
	allowedInText: !1,
	handler: (e, t, n) => {
		var r = e.parser, i = {
			number: 0,
			unit: "em"
		}, a = {
			number: .9,
			unit: "em"
		}, o = {
			number: 0,
			unit: "em"
		}, s = "";
		if (n[0]) for (var c = Q(n[0], "raw").string.split(","), l = 0; l < c.length; l++) {
			var u = c[l].split("=");
			if (u.length === 2) {
				var d = u[1].trim();
				switch (u[0].trim()) {
					case "alt":
						s = d;
						break;
					case "width":
						i = C_(d);
						break;
					case "height":
						a = C_(d);
						break;
					case "totalheight":
						o = C_(d);
						break;
					default: throw new F("Invalid key: '" + u[0] + "' in \\includegraphics.");
				}
			}
		}
		var f = Q(t[0], "url").url;
		return s === "" && (s = f, s = s.replace(/^.*[\\/]/, ""), s = s.substring(0, s.lastIndexOf("."))), r.settings.isTrusted({
			command: "\\includegraphics",
			url: f
		}) ? {
			type: "includegraphics",
			mode: r.mode,
			alt: s,
			width: i,
			height: a,
			totalheight: o,
			src: f
		} : r.formatUnsupportedCmd("\\includegraphics");
	},
	htmlBuilder: (e, t) => {
		var n = L(e.height, t), r = 0;
		e.totalheight.number > 0 && (r = L(e.totalheight, t) - n);
		var i = 0;
		e.width.number > 0 && (i = L(e.width, t));
		var a = { height: R(n + r) };
		i > 0 && (a.width = R(i)), r > 0 && (a.verticalAlign = R(-r));
		var o = new Tp(e.src, e.alt, a);
		return o.height = n, o.depth = r, o;
	},
	mathmlBuilder: (e, t) => {
		var n = new Z("mglyph", []);
		n.setAttribute("alt", e.alt);
		var r = L(e.height, t), i = 0;
		if (e.totalheight.number > 0 && (i = L(e.totalheight, t) - r, n.setAttribute("valign", R(-i))), n.setAttribute("height", R(r + i)), e.width.number > 0) {
			var a = L(e.width, t);
			n.setAttribute("width", R(a));
		}
		return n.setAttribute("src", e.src), n;
	}
}), X({
	type: "kern",
	names: [
		"\\kern",
		"\\mkern",
		"\\hskip",
		"\\mskip"
	],
	numArgs: 1,
	argTypes: ["size"],
	primitive: !0,
	allowedInText: !0,
	handler(e, t) {
		var n = e.parser, r = e.funcName, i = Q(t[0], "size");
		if (n.settings.strict) {
			var a = r[1] === "m", o = i.value.unit === "mu";
			a ? (o || Dm({
				strict: n.settings.strict,
				errorCode: "mathVsTextUnits",
				errorMsg: "LaTeX's " + r + " supports only mu units, " + ("not " + i.value.unit + " units"),
				report: !0
			}), n.mode !== "math" && Dm({
				strict: n.settings.strict,
				errorCode: "mathVsTextUnits",
				errorMsg: "LaTeX's " + r + " works only in math mode",
				report: !0
			})) : o && Dm({
				strict: n.settings.strict,
				errorCode: "mathVsTextUnits",
				errorMsg: "LaTeX's " + r + " doesn't support mu units",
				report: !0
			});
		}
		return {
			type: "kern",
			mode: n.mode,
			dimension: i.value
		};
	},
	htmlBuilder(e, t) {
		return Um(e.dimension, t);
	},
	mathmlBuilder(e, t) {
		return new bh(L(e.dimension, t));
	}
}), X({
	type: "lap",
	names: [
		"\\mathllap",
		"\\mathrlap",
		"\\mathclap"
	],
	numArgs: 1,
	allowedInText: !0,
	handler: (e, t) => {
		var n = e.parser, r = e.funcName, i = t[0];
		return {
			type: "lap",
			mode: n.mode,
			alignment: r.slice(5),
			body: i
		};
	},
	htmlBuilder: (e, t) => {
		var n;
		e.alignment === "clap" ? (n = Y([], [hh(e.body, t)]), n = Y(["katex-inner"], [n], t)) : n = Y(["katex-inner"], [hh(e.body, t)]);
		var r = Y(["katex-fix"], []), i = Y([e.alignment], [n, r], t), a = Y(["katex-strut"]);
		return a.style.height = R(i.height + i.depth), i.depth && (a.style.verticalAlign = R(-i.depth)), i.children.unshift(a), i = Y(["katex-thinbox"], [i], t), Y(["mord", "katex-vbox"], [i], t);
	},
	mathmlBuilder: (e, t) => {
		var n = new Z("mpadded", [Ah(e.body, t)]);
		if (e.alignment !== "rlap") {
			var r = e.alignment === "llap" ? "-1" : "-0.5";
			n.setAttribute("lspace", r + "width");
		}
		return n.setAttribute("width", "0px"), n;
	}
}), X({
	type: "styling",
	names: ["\\(", "$"],
	numArgs: 0,
	allowedInText: !0,
	allowedInMath: !1,
	handler(e, t) {
		var n = e.funcName, r = e.parser, i = r.mode;
		r.switchMode("math");
		var a = n === "\\(" ? "\\)" : "$", o = r.parseExpression(!1, a);
		return r.expect(a), r.switchMode(i), {
			type: "styling",
			mode: r.mode,
			style: "text",
			resetFont: !0,
			body: o
		};
	}
}), X({
	type: "text",
	names: ["\\)", "\\]"],
	numArgs: 0,
	allowedInText: !0,
	allowedInMath: !1,
	handler(e, t) {
		throw new F("Mismatched " + e.funcName);
	}
});
var w_ = (e, t) => {
	switch (t.style.size) {
		case I.DISPLAY.size: return e.display;
		case I.TEXT.size: return e.text;
		case I.SCRIPT.size: return e.script;
		case I.SCRIPTSCRIPT.size: return e.scriptscript;
		default: return e.text;
	}
};
X({
	type: "mathchoice",
	names: ["\\mathchoice"],
	numArgs: 4,
	primitive: !0,
	handler: (e, t) => ({
		type: "mathchoice",
		mode: e.parser.mode,
		display: ih(t[0]),
		text: ih(t[1]),
		script: ih(t[2]),
		scriptscript: ih(t[3])
	}),
	htmlBuilder: (e, t) => zm(lh(w_(e, t), t, !1)),
	mathmlBuilder: (e, t) => kh(w_(e, t), t)
});
var T_ = (e, t, n, r, i, a, o) => {
	e = Y([], [e]);
	var s = n && Ef(n), c, l;
	if (t) {
		var u = hh(t, r.havingStyle(i.sup()), r);
		l = {
			elem: u,
			kern: Math.max(r.fontMetrics().bigOpSpacing1, r.fontMetrics().bigOpSpacing3 - u.depth)
		};
	}
	if (n) {
		var d = hh(n, r.havingStyle(i.sub()), r);
		c = {
			elem: d,
			kern: Math.max(r.fontMetrics().bigOpSpacing2, r.fontMetrics().bigOpSpacing4 - d.height)
		};
	}
	var f;
	if (l && c) f = Hm({
		positionType: "bottom",
		positionData: r.fontMetrics().bigOpSpacing5 + c.elem.height + c.elem.depth + c.kern + e.depth + o,
		children: [
			{
				type: "kern",
				size: r.fontMetrics().bigOpSpacing5
			},
			{
				type: "elem",
				elem: c.elem,
				marginLeft: R(-a)
			},
			{
				type: "kern",
				size: c.kern
			},
			{
				type: "elem",
				elem: e
			},
			{
				type: "kern",
				size: l.kern
			},
			{
				type: "elem",
				elem: l.elem,
				marginLeft: R(a)
			},
			{
				type: "kern",
				size: r.fontMetrics().bigOpSpacing5
			}
		]
	});
	else if (c) f = Hm({
		positionType: "top",
		positionData: e.height - o,
		children: [
			{
				type: "kern",
				size: r.fontMetrics().bigOpSpacing5
			},
			{
				type: "elem",
				elem: c.elem,
				marginLeft: R(-a)
			},
			{
				type: "kern",
				size: c.kern
			},
			{
				type: "elem",
				elem: e
			}
		]
	});
	else if (l) f = Hm({
		positionType: "bottom",
		positionData: e.depth + o,
		children: [
			{
				type: "elem",
				elem: e
			},
			{
				type: "kern",
				size: l.kern
			},
			{
				type: "elem",
				elem: l.elem,
				marginLeft: R(a)
			},
			{
				type: "kern",
				size: r.fontMetrics().bigOpSpacing5
			}
		]
	});
	else return e;
	var p = [f];
	if (c && a !== 0 && !s) {
		var m = Y(["mspace"], [], r);
		m.style.marginRight = R(a), p.unshift(m);
	}
	return Y(["mop", "op-limits"], p, r);
}, E_ = /* @__PURE__ */ new Set(["\\smallint"]), D_ = (e, t) => {
	var n, r, i = !1, a;
	e.type === "supsub" ? (n = e.sup, r = e.sub, a = Q(e.base, "op"), i = !0) : a = Q(e, "op");
	var o = t.style, s = !1;
	o.size === I.DISPLAY.size && a.symbol && !E_.has(a.name) && (s = !0);
	var c, l;
	if (a.symbol) {
		var u = s ? "Size2-Regular" : "Size1-Regular", d = "";
		if ((a.name === "\\oiint" || a.name === "\\oiiint") && (d = a.name.slice(1), a.name = d === "oiint" ? "\\iint" : "\\iiint"), c = km(a.name, u, "math", t, [
			"mop",
			"op-symbol",
			s ? "large-op" : "small-op"
		]), l = c.italic, d.length > 0) {
			var f = qm(d + "Size" + (s ? "2" : "1"), t);
			c = Hm({
				positionType: "individualShift",
				children: [{
					type: "elem",
					elem: c,
					shift: 0
				}, {
					type: "elem",
					elem: f,
					shift: s ? .08 : 0
				}]
			}), a.name = "\\" + d, c.classes.unshift("mop"), c.italic = l;
		}
	} else if (a.body) {
		var p = lh(a.body, t, !0);
		p.length === 1 && p[0] instanceof Dp ? (c = p[0], c.classes[0] = "mop") : c = Y(["mop"], p, t);
	} else {
		for (var m = [], h = 1; h < a.name.length; h++) m.push(Am(a.name[h], a.mode, t));
		c = Y(["mop"], m, t);
	}
	var g = 0, _ = 0;
	return (c instanceof Dp || a.name === "\\oiint" || a.name === "\\oiiint") && !a.suppressBaseShift && (g = (c.height - c.depth) / 2 - t.fontMetrics().axisHeight, _ = c.italic ?? 0), i ? T_(c, n, r, t, o, _, g) : (g && (c.style.position = "relative", c.style.top = R(g)), c);
}, O_ = (e, t) => {
	var n;
	if (e.symbol) n = new Z("mo", [Ch(e.name, e.mode)]), E_.has(e.name) && n.setAttribute("largeop", "false");
	else if (e.body) n = new Z("mo", Oh(e.body, t));
	else {
		n = new Z("mi", [new yh(e.name.slice(1))]);
		var r = new Z("mo", [Ch("⁡", "text")]);
		n = e.parentIsSupSub ? new Z("mrow", [n, r]) : vh([n, r]);
	}
	return n;
}, k_ = {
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
X({
	type: "op",
	names: /* @__PURE__ */ "\\coprod.\\bigvee.\\bigwedge.\\biguplus.\\bigcap.\\bigcup.\\intop.\\prod.\\sum.\\bigotimes.\\bigoplus.\\bigodot.\\bigsqcup.\\smallint.∏.∐.∑.⋀.⋁.⋂.⋃.⨀.⨁.⨂.⨄.⨆".split("."),
	numArgs: 0,
	handler: (e, t) => {
		var n = e.parser, r = e.funcName;
		return r.length === 1 && (r = k_[r]), {
			type: "op",
			mode: n.mode,
			limits: !0,
			parentIsSupSub: !1,
			symbol: !0,
			name: r
		};
	},
	htmlBuilder: D_,
	mathmlBuilder: O_
}), X({
	type: "op",
	names: ["\\mathop"],
	numArgs: 1,
	primitive: !0,
	handler: (e, t) => {
		var n = e.parser, r = t[0];
		return {
			type: "op",
			mode: n.mode,
			limits: !1,
			parentIsSupSub: !1,
			symbol: !1,
			body: ih(r)
		};
	}
});
var A_ = {
	"∫": "\\int",
	"∬": "\\iint",
	"∭": "\\iiint",
	"∮": "\\oint",
	"∯": "\\oiint",
	"∰": "\\oiiint"
};
X({
	type: "op",
	names: /* @__PURE__ */ "\\arcsin.\\arccos.\\arctan.\\arctg.\\arcctg.\\arg.\\ch.\\cos.\\cosec.\\cosh.\\cot.\\cotg.\\coth.\\csc.\\ctg.\\cth.\\deg.\\dim.\\exp.\\hom.\\ker.\\lg.\\ln.\\log.\\sec.\\sin.\\sinh.\\sh.\\tan.\\tanh.\\tg.\\th".split("."),
	numArgs: 0,
	handler(e) {
		var t = e.parser, n = e.funcName;
		return {
			type: "op",
			mode: t.mode,
			limits: !1,
			parentIsSupSub: !1,
			symbol: !1,
			name: n
		};
	}
}), X({
	type: "op",
	names: [
		"\\det",
		"\\gcd",
		"\\inf",
		"\\lim",
		"\\max",
		"\\min",
		"\\Pr",
		"\\sup"
	],
	numArgs: 0,
	handler(e) {
		var t = e.parser, n = e.funcName;
		return {
			type: "op",
			mode: t.mode,
			limits: !0,
			parentIsSupSub: !1,
			symbol: !1,
			name: n
		};
	}
}), X({
	type: "op",
	names: [
		"\\int",
		"\\iint",
		"\\iiint",
		"\\oint",
		"\\oiint",
		"\\oiiint",
		"∫",
		"∬",
		"∭",
		"∮",
		"∯",
		"∰"
	],
	numArgs: 0,
	allowedInArgument: !0,
	handler(e) {
		var t = e.parser, n = e.funcName;
		return n.length === 1 && (n = A_[n]), {
			type: "op",
			mode: t.mode,
			limits: !1,
			parentIsSupSub: !1,
			symbol: !0,
			name: n
		};
	}
});
var j_ = (e, t) => {
	var n, r, i = !1, a;
	e.type === "supsub" ? (n = e.sup, r = e.sub, a = Q(e.base, "operatorname"), i = !0) : a = Q(e, "operatorname");
	var o;
	if (a.body.length > 0) {
		for (var s = lh(a.body.map((e) => {
			var t = "text" in e ? e.text : void 0;
			return typeof t == "string" ? {
				type: "textord",
				mode: e.mode,
				text: t
			} : e;
		}), t.withFont("mathrm"), !0), c = 0; c < s.length; c++) {
			var l = s[c];
			l instanceof Dp && (l.text = l.text.replace(/\u2212/, "-").replace(/\u2217/, "*"));
		}
		o = Y(["mop"], s, t);
	} else o = Y(["mop"], [], t);
	return i ? T_(o, n, r, t, t.style, 0, 0) : o;
};
X({
	type: "operatorname",
	names: ["\\operatorname@", "\\operatornamewithlimits"],
	numArgs: 1,
	handler: (e, t) => {
		var n = e.parser, r = e.funcName, i = t[0];
		return {
			type: "operatorname",
			mode: n.mode,
			body: ih(i),
			alwaysHandleSupSub: r === "\\operatornamewithlimits",
			limits: !1,
			parentIsSupSub: !1
		};
	},
	htmlBuilder: j_,
	mathmlBuilder: (e, t) => {
		for (var n = Oh(e.body, t.withFont("mathrm")), r = !0, i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a instanceof bh)) {
				if (a instanceof Z) switch (a.type) {
					case "mi":
					case "mn":
					case "mspace":
					case "mtext": break;
					case "mo":
						var o = a.children[0];
						a.children.length === 1 && o instanceof yh ? o.text = o.text.replace(/\u2212/, "-").replace(/\u2217/, "*") : r = !1;
						break;
					default: r = !1;
				}
				else r = !1;
			}
		}
		r && (n = [new yh(n.map((e) => e.toText()).join(""))]);
		var s = new Z("mi", n);
		s.setAttribute("mathvariant", "normal");
		var c = new Z("mo", [Ch("⁡", "text")]);
		return e.parentIsSupSub ? new Z("mrow", [s, c]) : vh([s, c]);
	}
}), $("\\operatorname", "\\@ifstar\\operatornamewithlimits\\operatorname@"), nh({
	type: "ordgroup",
	htmlBuilder(e, t) {
		return e.semisimple ? zm(lh(e.body, t, !1)) : Y(["mord"], lh(e.body, t, !0), t);
	},
	mathmlBuilder(e, t) {
		return kh(e.body, t, !0);
	}
}), X({
	type: "overline",
	names: ["\\overline"],
	numArgs: 1,
	handler(e, t) {
		var n = e.parser, r = t[0];
		return {
			type: "overline",
			mode: n.mode,
			body: r
		};
	},
	htmlBuilder(e, t) {
		var n = hh(e.body, t.havingCrampedStyle()), r = Lm("overline-line", t), i = t.fontMetrics().defaultRuleThickness;
		return Y(["mord", "katex-overline"], [Hm({
			positionType: "firstBaseline",
			children: [
				{
					type: "elem",
					elem: n
				},
				{
					type: "kern",
					size: 3 * i
				},
				{
					type: "elem",
					elem: r
				},
				{
					type: "kern",
					size: i
				}
			]
		})], t);
	},
	mathmlBuilder(e, t) {
		var n = new Z("mo", [new yh("‾")]);
		n.setAttribute("stretchy", "true");
		var r = new Z("mover", [Ah(e.body, t), n]);
		return r.setAttribute("accent", "true"), r;
	}
}), X({
	type: "phantom",
	names: ["\\phantom"],
	numArgs: 1,
	allowedInText: !0,
	handler: (e, t) => {
		var n = e.parser, r = t[0];
		return {
			type: "phantom",
			mode: n.mode,
			body: ih(r)
		};
	},
	htmlBuilder: (e, t) => zm(lh(e.body, t.withPhantom(), !1)),
	mathmlBuilder: (e, t) => new Z("mphantom", Oh(e.body, t))
}), $("\\hphantom", "\\smash{\\phantom{#1}}"), X({
	type: "vphantom",
	names: ["\\vphantom"],
	numArgs: 1,
	allowedInText: !0,
	handler: (e, t) => {
		var n = e.parser, r = t[0];
		return {
			type: "vphantom",
			mode: n.mode,
			body: r
		};
	},
	htmlBuilder: (e, t) => Y(["mord", "rlap"], [Y(["katex-inner"], [hh(e.body, t.withPhantom())]), Y(["katex-fix"], [])], t),
	mathmlBuilder: (e, t) => {
		var n = new Z("mpadded", [new Z("mphantom", Oh(ih(e.body), t))]);
		return n.setAttribute("width", "0px"), n;
	}
}), X({
	type: "raisebox",
	names: ["\\raisebox"],
	numArgs: 2,
	argTypes: ["size", "hbox"],
	allowedInText: !0,
	handler(e, t) {
		var n = e.parser, r = Q(t[0], "size").value, i = t[1];
		return {
			type: "raisebox",
			mode: n.mode,
			dy: r,
			body: i
		};
	},
	htmlBuilder(e, t) {
		var n = hh(e.body, t);
		return Hm({
			positionType: "shift",
			positionData: -L(e.dy, t),
			children: [{
				type: "elem",
				elem: n
			}]
		});
	},
	mathmlBuilder(e, t) {
		var n = new Z("mpadded", [Ah(e.body, t)]), r = e.dy.number + e.dy.unit;
		return n.setAttribute("voffset", r), n;
	}
});
var M_ = (e, t) => ({
	type: "reflectbox",
	mode: e.parser.mode,
	body: t[0]
});
X({
	type: "reflectbox",
	names: ["\\reflectbox"],
	numArgs: 1,
	argTypes: ["hbox"],
	allowedInText: !0,
	handler: M_,
	htmlBuilder(e, t) {
		return Y(["mord", "reflectbox"], [hh(e.body, t)], t);
	},
	mathmlBuilder(e, t) {
		return Ah(e.body, t);
	}
}), X({
	type: "reflectbox",
	names: ["\\mathreflectbox"],
	numArgs: 1,
	argTypes: ["math"],
	handler: M_
}), X({
	type: "internal",
	names: ["\\relax"],
	numArgs: 0,
	allowedInText: !0,
	allowedInArgument: !0,
	handler(e) {
		return {
			type: "internal",
			mode: e.parser.mode
		};
	}
}), X({
	type: "rule",
	names: ["\\rule"],
	numArgs: 2,
	numOptionalArgs: 1,
	allowedInText: !0,
	allowedInMath: !0,
	argTypes: [
		"size",
		"size",
		"size"
	],
	handler(e, t, n) {
		var r = e.parser, i = n[0], a = Q(t[0], "size"), o = Q(t[1], "size");
		return {
			type: "rule",
			mode: r.mode,
			shift: i && Q(i, "size").value,
			width: a.value,
			height: o.value
		};
	},
	htmlBuilder(e, t) {
		var n = Y(["mord", "katex-rule"], [], t), r = L(e.width, t), i = L(e.height, t), a = e.shift ? L(e.shift, t) : 0;
		return n.style.borderRightWidth = R(r), n.style.borderTopWidth = R(i), n.style.bottom = R(a), n.width = r, n.height = i + a, n.depth = -a, n.maxFontSize = i * 1.125 * t.sizeMultiplier, n;
	},
	mathmlBuilder(e, t) {
		var n = L(e.width, t), r = L(e.height, t), i = e.shift ? L(e.shift, t) : 0, a = t.color && t.getColor() || "black", o = new Z("mspace");
		o.setAttribute("mathbackground", a), o.setAttribute("width", R(n)), o.setAttribute("height", R(r));
		var s = new Z("mpadded", [o]);
		return i >= 0 ? s.setAttribute("height", R(i)) : (s.setAttribute("height", R(i)), s.setAttribute("depth", R(-i))), s.setAttribute("voffset", R(i)), s;
	}
});
function N_(e, t, n) {
	for (var r = lh(e, t, !1), i = t.sizeMultiplier / n.sizeMultiplier, a = 0; a < r.length; a++) {
		var o = r[a].classes.indexOf("katex-sizing");
		o < 0 ? Array.prototype.push.apply(r[a].classes, t.sizingClasses(n)) : r[a].classes[o + 1] === "reset-size" + t.size && (r[a].classes[o + 1] = "reset-size" + n.size), r[a].height *= i, r[a].depth *= i;
	}
	return zm(r);
}
var P_ = [
	"\\tiny",
	"\\sixptsize",
	"\\scriptsize",
	"\\footnotesize",
	"\\small",
	"\\normalsize",
	"\\large",
	"\\Large",
	"\\LARGE",
	"\\huge",
	"\\Huge"
];
X({
	type: "sizing",
	names: P_,
	numArgs: 0,
	allowedInText: !0,
	handler: (e, t) => {
		var n = e.breakOnTokenText, r = e.funcName, i = e.parser, a = i.parseExpression(!1, n);
		return {
			type: "sizing",
			mode: i.mode,
			size: P_.indexOf(r) + 1,
			body: a
		};
	},
	htmlBuilder: (e, t) => {
		var n = t.havingSize(e.size);
		return N_(e.body, n, t);
	},
	mathmlBuilder: (e, t) => {
		var n = t.havingSize(e.size), r = new Z("mstyle", Oh(e.body, n));
		return r.setAttribute("mathsize", R(n.sizeMultiplier)), r;
	}
}), X({
	type: "smash",
	names: ["\\smash"],
	numArgs: 1,
	numOptionalArgs: 1,
	allowedInText: !0,
	handler: (e, t, n) => {
		var r = e.parser, i = !1, a = !1, o = n[0] && Q(n[0], "ordgroup");
		if (o) for (var s, c = 0; c < o.body.length; ++c) {
			var l = o.body[c];
			if (s = Zh(l).text, s === "t") i = !0;
			else if (s === "b") a = !0;
			else {
				i = !1, a = !1;
				break;
			}
		}
		else i = !0, a = !0;
		var u = t[0];
		return {
			type: "smash",
			mode: r.mode,
			body: u,
			smashHeight: i,
			smashDepth: a
		};
	},
	htmlBuilder: (e, t) => {
		var n = Y([], [hh(e.body, t)]);
		if (!e.smashHeight && !e.smashDepth) return n;
		if (e.smashHeight && (n.height = 0), e.smashDepth && (n.depth = 0), e.smashHeight && e.smashDepth) return Y(["mord", "katex-smash"], [n], t);
		if (n.children) for (var r = 0; r < n.children.length; r++) e.smashHeight && (n.children[r].height = 0), e.smashDepth && (n.children[r].depth = 0);
		return Y(["mord"], [Hm({
			positionType: "firstBaseline",
			children: [{
				type: "elem",
				elem: n
			}]
		})], t);
	},
	mathmlBuilder: (e, t) => {
		var n = new Z("mpadded", [Ah(e.body, t)]);
		return e.smashHeight && n.setAttribute("height", "0px"), e.smashDepth && n.setAttribute("depth", "0px"), n;
	}
}), X({
	type: "sqrt",
	names: ["\\sqrt"],
	numArgs: 1,
	numOptionalArgs: 1,
	handler(e, t, n) {
		var r = e.parser, i = n[0], a = t[0];
		return {
			type: "sqrt",
			mode: r.mode,
			body: a,
			index: i
		};
	},
	htmlBuilder(e, t) {
		var n = hh(e.body, t.havingCrampedStyle());
		n.height === 0 && (n.height = t.fontMetrics().xHeight), n = Bm(n, t);
		var r = t.fontMetrics().defaultRuleThickness, i = r;
		t.style.id < I.TEXT.id && (i = t.fontMetrics().xHeight);
		var a = r + i / 4, o = Pg(n.height + n.depth + a + r, t), s = o.span, c = o.ruleWidth, l = o.advanceWidth, u = s.height - c;
		u > n.height + n.depth + a && (a = (a + u - n.height - n.depth) / 2);
		var d = s.height - n.height - a - c;
		n.style.paddingLeft = R(l);
		var f = Hm({
			positionType: "firstBaseline",
			children: [
				{
					type: "elem",
					elem: n,
					wrapperClasses: ["svg-align"]
				},
				{
					type: "kern",
					size: -(n.height + d)
				},
				{
					type: "elem",
					elem: s
				},
				{
					type: "kern",
					size: c
				}
			]
		});
		if (e.index) {
			var p = t.havingStyle(I.SCRIPTSCRIPT), m = hh(e.index, p, t);
			return Y(["mord", "sqrt"], [Y(["katex-root"], [Hm({
				positionType: "shift",
				positionData: -(.6 * (f.height - f.depth)),
				children: [{
					type: "elem",
					elem: m
				}]
			})]), f], t);
		}
		return Y(["mord", "sqrt"], [f], t);
	},
	mathmlBuilder(e, t) {
		var n = e.body, r = e.index;
		return r ? new Z("mroot", [Ah(n, t), Ah(r, t)]) : new Z("msqrt", [Ah(n, t)]);
	}
});
var F_ = {
	display: I.DISPLAY,
	text: I.TEXT,
	script: I.SCRIPT,
	scriptscript: I.SCRIPTSCRIPT
};
function I_(e) {
	return e in F_;
}
X({
	type: "styling",
	names: [
		"\\displaystyle",
		"\\textstyle",
		"\\scriptstyle",
		"\\scriptscriptstyle"
	],
	numArgs: 0,
	allowedInText: !0,
	primitive: !0,
	handler(e, t) {
		var n = e.breakOnTokenText, r = e.funcName, i = e.parser, a = i.parseExpression(!0, n), o = r.slice(1, r.length - 5);
		if (!I_(o)) throw Error("Unknown style: " + o);
		return {
			type: "styling",
			mode: i.mode,
			style: o,
			body: a
		};
	},
	htmlBuilder(e, t) {
		var n = F_[e.style], r = t.havingStyle(n);
		return e.resetFont && (r = r.withFont("")), N_(e.body, r, t);
	},
	mathmlBuilder(e, t) {
		var n = F_[e.style], r = t.havingStyle(n);
		e.resetFont && (r = r.withFont(""));
		var i = new Z("mstyle", Oh(e.body, r)), a = {
			display: ["0", "true"],
			text: ["0", "false"],
			script: ["1", "false"],
			scriptscript: ["2", "false"]
		}[e.style];
		return i.setAttribute("scriptlevel", a[0]), i.setAttribute("displaystyle", a[1]), i;
	}
});
var L_ = function(e, t) {
	var n = e.base;
	return n ? n.type === "op" ? n.limits && (t.style.size === I.DISPLAY.size || n.alwaysHandleSupSub) ? D_ : null : n.type === "operatorname" ? n.alwaysHandleSupSub && (t.style.size === I.DISPLAY.size || n.limits) ? j_ : null : n.type === "accent" ? Ef(n.base) ? tg : null : n.type === "horizBrace" && !e.sub === n.isOver ? S_ : null : null;
};
nh({
	type: "supsub",
	htmlBuilder(e, t) {
		var n = L_(e, t);
		if (n) return n(e, t);
		var r = e.base, i = e.sup, a = e.sub, o = hh(r, t), s, c, l = t.fontMetrics(), u = 0, d = 0, f = r && Ef(r);
		if (i) {
			var p = t.havingStyle(t.style.sup());
			s = hh(i, p, t), f || (u = o.height - p.fontMetrics().supDrop * p.sizeMultiplier / t.sizeMultiplier);
		}
		if (a) {
			var m = t.havingStyle(t.style.sub());
			c = hh(a, m, t), f || (d = o.depth + m.fontMetrics().subDrop * m.sizeMultiplier / t.sizeMultiplier);
		}
		var h = t.style === I.DISPLAY ? l.sup1 : t.style.cramped ? l.sup3 : l.sup2, g = t.sizeMultiplier, _ = R(.5 / l.ptPerEm / g), v = null;
		if (c) {
			var y = e.base && e.base.type === "op" && e.base.name && (e.base.name === "\\oiint" || e.base.name === "\\oiiint");
			(o instanceof Dp || y) && (v = R(-(o.italic ?? 0)));
		}
		var b;
		if (s && c) {
			u = Math.max(u, h, s.depth + .25 * l.xHeight), d = Math.max(d, l.sub2);
			var x = 4 * l.defaultRuleThickness;
			if (u - s.depth - (c.height - d) < x) {
				d = x - (u - s.depth) + c.height;
				var S = .8 * l.xHeight - (u - s.depth);
				S > 0 && (u += S, d -= S);
			}
			b = Hm({
				positionType: "individualShift",
				children: [{
					type: "elem",
					elem: c,
					shift: d,
					marginRight: _,
					marginLeft: v
				}, {
					type: "elem",
					elem: s,
					shift: -u,
					marginRight: _
				}]
			});
		} else if (c) d = Math.max(d, l.sub1, c.height - .8 * l.xHeight), b = Hm({
			positionType: "shift",
			positionData: d,
			children: [{
				type: "elem",
				elem: c,
				marginLeft: v,
				marginRight: _
			}]
		});
		else if (s) u = Math.max(u, h, s.depth + .25 * l.xHeight), b = Hm({
			positionType: "shift",
			positionData: -u,
			children: [{
				type: "elem",
				elem: s,
				marginRight: _
			}]
		});
		else throw Error("supsub must have either sup or sub.");
		return Y([ph(o, "right") || "mord"], [o, Y(["msupsub"], [b])], t);
	},
	mathmlBuilder(e, t) {
		var n = !1, r, i;
		e.base && e.base.type === "horizBrace" && (i = !!e.sup, i === e.base.isOver && (n = !0, r = e.base.isOver)), e.base && (e.base.type === "op" || e.base.type === "operatorname") && (e.base.parentIsSupSub = !0);
		var a = [Ah(e.base, t)];
		e.sub && a.push(Ah(e.sub, t)), e.sup && a.push(Ah(e.sup, t));
		var o;
		if (n) o = r ? "mover" : "munder";
		else if (!e.sub) {
			var s = e.base;
			o = s && s.type === "op" && s.limits && (t.style === I.DISPLAY || s.alwaysHandleSupSub) || s && s.type === "operatorname" && s.alwaysHandleSupSub && (s.limits || t.style === I.DISPLAY) ? "mover" : "msup";
		} else if (e.sup) {
			var c = e.base;
			o = c && c.type === "op" && c.limits && t.style === I.DISPLAY || c && c.type === "operatorname" && c.alwaysHandleSupSub && (t.style === I.DISPLAY || c.limits) ? "munderover" : "msubsup";
		} else {
			var l = e.base;
			o = l && l.type === "op" && l.limits && (t.style === I.DISPLAY || l.alwaysHandleSupSub) || l && l.type === "operatorname" && l.alwaysHandleSupSub && (l.limits || t.style === I.DISPLAY) ? "munder" : "msub";
		}
		return new Z(o, a);
	}
}), nh({
	type: "atom",
	htmlBuilder(e, t) {
		return Am(e.text, e.mode, t, ["m" + e.family]);
	},
	mathmlBuilder(e, t) {
		var n = new Z("mo", [Ch(e.text, e.mode)]);
		if (e.family === "bin") {
			var r = Eh(e, t);
			r === "bold-italic" && n.setAttribute("mathvariant", r);
		} else e.family === "punct" ? n.setAttribute("separator", "true") : (e.family === "open" || e.family === "close") && n.setAttribute("stretchy", "false");
		return n;
	}
});
var R_ = {
	mi: "italic",
	mn: "normal",
	mtext: "normal"
};
nh({
	type: "mathord",
	htmlBuilder(e, t) {
		return Mm(e, t);
	},
	mathmlBuilder(e, t) {
		var n = new Z("mi", [Ch(e.text, e.mode, t)]), r = Eh(e, t) || "italic";
		return r !== R_[n.type] && n.setAttribute("mathvariant", r), n;
	}
}), nh({
	type: "textord",
	htmlBuilder(e, t) {
		return Mm(e, t);
	},
	mathmlBuilder(e, t) {
		var n = Ch(e.text, e.mode, t), r = Eh(e, t) || "normal", i = e.mode === "text" ? new Z("mtext", [n]) : /[0-9]/.test(e.text) ? new Z("mn", [n]) : e.text === "\\prime" ? new Z("mo", [n]) : new Z("mi", [n]);
		return r !== R_[i.type] && i.setAttribute("mathvariant", r), i;
	}
});
var z_ = /* @__PURE__ */ new Map([["\\nobreak", "nobreak"], ["\\allowbreak", "allowbreak"]]), B_ = /* @__PURE__ */ new Map([
	[" ", {}],
	["\\ ", {}],
	["~", { className: "nobreak" }],
	["\\space", {}],
	["\\nobreakspace", { className: "nobreak" }]
]);
nh({
	type: "spacing",
	htmlBuilder(e, t) {
		var n = B_.get(e.text), r = z_.get(e.text);
		if (n) {
			var i = n.className || "";
			if (e.mode === "text") {
				var a = Mm(e, t);
				return a.classes.push(i), a;
			}
			return Y(["mspace", i], [Am(e.text, e.mode, t)], t);
		}
		if (r) return Y(["mspace", r], [], t);
		throw new F("Unknown type of space \"" + e.text + "\"");
	},
	mathmlBuilder(e, t) {
		var n;
		if (B_.has(e.text)) n = new Z("mtext", [new yh("\xA0")]);
		else if (z_.has(e.text)) return new Z("mspace");
		else throw new F("Unknown type of space \"" + e.text + "\"");
		return n;
	}
});
var V_ = () => {
	var e = new Z("mtd", []);
	return e.setAttribute("width", "50%"), e;
};
nh({
	type: "tag",
	mathmlBuilder(e, t) {
		var n = new Z("mtable", [new Z("mtr", [
			V_(),
			new Z("mtd", [kh(e.body, t)]),
			V_(),
			new Z("mtd", [kh(e.tag, t)])
		])]);
		return n.setAttribute("width", "100%"), n;
	}
});
var H_ = {
	"\\text": void 0,
	"\\textrm": "textrm",
	"\\textsf": "textsf",
	"\\texttt": "texttt",
	"\\textnormal": "textrm"
}, U_ = {
	"\\textbf": "textbf",
	"\\textmd": "textmd"
}, W_ = {
	"\\textit": "textit",
	"\\textup": "textup"
}, G_ = (e, t) => {
	var n = e.font;
	return n ? H_[n] ? t.withTextFontFamily(H_[n]) : U_[n] ? t.withTextFontWeight(U_[n]) : n === "\\emph" ? t.fontShape === "textit" ? t.withTextFontShape("textup") : t.withTextFontShape("textit") : t.withTextFontShape(W_[n]) : t;
};
X({
	type: "text",
	names: [
		"\\text",
		"\\textrm",
		"\\textsf",
		"\\texttt",
		"\\textnormal",
		"\\textbf",
		"\\textmd",
		"\\textit",
		"\\textup",
		"\\emph"
	],
	numArgs: 1,
	argTypes: ["text"],
	allowedInArgument: !0,
	allowedInText: !0,
	handler(e, t) {
		var n = e.parser, r = e.funcName, i = t[0];
		return {
			type: "text",
			mode: n.mode,
			body: ih(i),
			font: r
		};
	},
	htmlBuilder(e, t) {
		var n = G_(e, t);
		return Y(["mord", "text"], lh(e.body, n, !0), n);
	},
	mathmlBuilder(e, t) {
		var n = G_(e, t);
		return kh(e.body, n);
	}
}), X({
	type: "underline",
	names: ["\\underline"],
	numArgs: 1,
	allowedInText: !0,
	handler(e, t) {
		return {
			type: "underline",
			mode: e.parser.mode,
			body: t[0]
		};
	},
	htmlBuilder(e, t) {
		var n = hh(e.body, t), r = Lm("underline-line", t), i = t.fontMetrics().defaultRuleThickness;
		return Y(["mord", "katex-underline"], [Hm({
			positionType: "top",
			positionData: n.height,
			children: [
				{
					type: "kern",
					size: i
				},
				{
					type: "elem",
					elem: r
				},
				{
					type: "kern",
					size: 3 * i
				},
				{
					type: "elem",
					elem: n
				}
			]
		})], t);
	},
	mathmlBuilder(e, t) {
		var n = new Z("mo", [new yh("‾")]);
		n.setAttribute("stretchy", "true");
		var r = new Z("munder", [Ah(e.body, t), n]);
		return r.setAttribute("accentunder", "true"), r;
	}
}), X({
	type: "vcenter",
	names: ["\\vcenter"],
	numArgs: 1,
	argTypes: ["original"],
	allowedInText: !1,
	handler(e, t) {
		return {
			type: "vcenter",
			mode: e.parser.mode,
			body: t[0]
		};
	},
	htmlBuilder(e, t) {
		var n = hh(e.body, t), r = t.fontMetrics().axisHeight;
		return Hm({
			positionType: "shift",
			positionData: .5 * (n.height - r - (n.depth + r)),
			children: [{
				type: "elem",
				elem: n
			}]
		});
	},
	mathmlBuilder(e, t) {
		return new Z("mrow", [new Z("mpadded", [Ah(e.body, t)], ["vcenter"])]);
	}
}), X({
	type: "verb",
	names: ["\\verb"],
	numArgs: 0,
	allowedInText: !0,
	handler(e, t, n) {
		throw new F("\\verb ended by end of line instead of matching delimiter");
	},
	htmlBuilder(e, t) {
		for (var n = K_(e), r = [], i = t.havingStyle(t.style.text()), a = 0; a < n.length; a++) {
			var o = n[a];
			o === "~" && (o = "\\textasciitilde"), r.push(km(o, "Typewriter-Regular", e.mode, i, ["mord", "texttt"]));
		}
		return Y(["mord", "text"].concat(i.sizingClasses(t)), Pm(r), i);
	},
	mathmlBuilder(e, t) {
		var n = new Z("mtext", [new yh(K_(e))]);
		return n.setAttribute("mathvariant", "monospace"), n;
	}
});
var K_ = (e) => e.body.replace(/ /g, e.star ? "␣" : "\xA0"), q_ = $m, J_ = "[ \r\n	]", Y_ = "\\\\[a-zA-Z@]+", X_ = "\\\\[^\ud800-\udfff]", Z_ = "(" + Y_ + ")" + J_ + "*", Q_ = "\\\\(\n|[ \r	]+\n?)[ \r	]*", $_ = "[̀-ͯ]", ev = RegExp($_ + "+$"), tv = "(" + J_ + "+)|" + (Q_ + "|") + "([!-\\[\\]-‧‪-퟿豈-￿]" + ($_ + "*") + "|[\ud800-\udbff][\udc00-\udfff]" + ($_ + "*") + "|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5" + ("|" + Z_) + ("|" + X_ + ")"), nv = class {
	constructor(e, t) {
		this.input = void 0, this.settings = void 0, this.tokenRegex = void 0, this.catcodes = void 0, this.input = e, this.settings = t, this.tokenRegex = new RegExp(tv, "g"), this.catcodes = {
			"%": 14,
			"~": 13
		};
	}
	setCatcode(e, t) {
		this.catcodes[e] = t;
	}
	lex() {
		var e = this.input, t = this.tokenRegex.lastIndex;
		if (t === e.length) return new n_("EOF", new t_(this, t, t));
		var n = this.tokenRegex.exec(e);
		if (n === null || n.index !== t) throw new F("Unexpected character: '" + e[t] + "'", new n_(e[t], new t_(this, t, t + 1)));
		var r = n[6] || n[3] || (n[2] ? "\\ " : " ");
		if (this.catcodes[r] === 14) {
			var i = e.indexOf("\n", this.tokenRegex.lastIndex);
			return i === -1 ? (this.tokenRegex.lastIndex = e.length, Dm({
				strict: this.settings.strict,
				errorCode: "commentAtEnd",
				errorMsg: "% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)",
				report: !0
			})) : this.tokenRegex.lastIndex = i + 1, this.lex();
		}
		return new n_(r, new t_(this, t, this.tokenRegex.lastIndex));
	}
}, rv = class {
	constructor(e, t) {
		e === void 0 && (e = {}), t === void 0 && (t = {}), this.current = void 0, this.builtins = void 0, this.undefStack = void 0, this.current = t, this.builtins = e, this.undefStack = [];
	}
	beginGroup() {
		this.undefStack.push({});
	}
	endGroup() {
		if (this.undefStack.length === 0) throw new F("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");
		var e = this.undefStack.pop();
		for (var t of Object.keys(e)) e[t] === void 0 ? delete this.current[t] : this.current[t] = e[t];
	}
	endGroups() {
		for (; this.undefStack.length > 0;) this.endGroup();
	}
	has(e) {
		return Object.prototype.hasOwnProperty.call(this.current, e) || Object.prototype.hasOwnProperty.call(this.builtins, e);
	}
	get(e) {
		if (Object.prototype.hasOwnProperty.call(this.current, e)) return this.current[e];
		if (Object.prototype.hasOwnProperty.call(this.builtins, e)) return this.builtins[e];
	}
	set(e, t, n) {
		if (n === void 0 && (n = !1), n) {
			for (var r = 0; r < this.undefStack.length; r++) delete this.undefStack[r][e];
			this.undefStack.length > 0 && (this.undefStack[this.undefStack.length - 1][e] = t);
		} else {
			var i = this.undefStack[this.undefStack.length - 1];
			i && !Object.prototype.hasOwnProperty.call(i, e) && (i[e] = Object.prototype.hasOwnProperty.call(this.current, e) ? this.current[e] : void 0);
		}
		t == null ? delete this.current[e] : this.current[e] = t;
	}
}, iv = e_;
$("\\noexpand", function(e) {
	var t = e.popToken();
	return e.isExpandable(t.text) && (t.noexpand = !0, t.treatAsRelax = !0), {
		tokens: [t],
		numArgs: 0
	};
}), $("\\expandafter", function(e) {
	var t = e.popToken();
	return e.expandOnce(!0), {
		tokens: [t],
		numArgs: 0
	};
}), $("\\@firstoftwo", function(e) {
	return {
		tokens: e.consumeArgs(2)[0],
		numArgs: 0
	};
}), $("\\@secondoftwo", function(e) {
	return {
		tokens: e.consumeArgs(2)[1],
		numArgs: 0
	};
}), $("\\@ifnextchar", function(e) {
	var t = e.consumeArgs(3);
	e.consumeSpaces();
	var n = e.future();
	return t[0].length === 1 && t[0][0].text === n.text ? {
		tokens: t[1],
		numArgs: 0
	} : {
		tokens: t[2],
		numArgs: 0
	};
}), $("\\@ifstar", "\\@ifnextchar *{\\@firstoftwo{#1}}"), $("\\TextOrMath", function(e) {
	var t = e.consumeArgs(2);
	return e.mode === "text" ? {
		tokens: t[0],
		numArgs: 0
	} : {
		tokens: t[1],
		numArgs: 0
	};
});
var av = {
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
$("\\char", function(e) {
	var t = e.popToken(), n, r = 0;
	if (t.text === "'") n = 8, t = e.popToken();
	else if (t.text === "\"") n = 16, t = e.popToken();
	else if (t.text === "`") {
		if (t = e.popToken(), t.text[0] === "\\") r = t.text.charCodeAt(1);
		else if (t.text === "EOF") throw new F("\\char` missing argument");
		else r = t.text.charCodeAt(0);
	} else n = 10;
	if (n) {
		if (r = av[t.text], r == null || r >= n) throw new F("Invalid base-" + n + " digit " + t.text);
		for (var i; (i = av[e.future().text]) != null && i < n;) r *= n, r += i, e.popToken();
	}
	return "\\@char{" + r + "}";
});
var ov = (e, t, n, r) => {
	var i = e.consumeArg().tokens;
	if (i.length !== 1) throw new F("\\newcommand's first argument must be a macro name");
	var a = i[0].text, o = e.isDefined(a);
	if (o && !t) throw new F("\\newcommand{" + a + "} attempting to redefine " + (a + "; use \\renewcommand"));
	if (!o && !n) throw new F("\\renewcommand{" + a + "} when command " + a + " does not yet exist; use \\newcommand");
	var s = 0;
	if (i = e.consumeArg().tokens, i.length === 1 && i[0].text === "[") {
		for (var c = "", l = e.expandNextToken(); l.text !== "]" && l.text !== "EOF";) c += l.text, l = e.expandNextToken();
		if (!c.match(/^\s*[0-9]+\s*$/)) throw new F("Invalid number of arguments: " + c);
		s = parseInt(c), i = e.consumeArg().tokens;
	}
	return o && r || e.macros.set(a, {
		tokens: i,
		numArgs: s
	}), "";
};
$("\\newcommand", (e) => ov(e, !1, !0, !1)), $("\\renewcommand", (e) => ov(e, !0, !1, !1)), $("\\providecommand", (e) => ov(e, !0, !0, !0)), $("\\message", (e) => {
	var t = e.consumeArgs(1)[0];
	return console.log(t.reverse().map((e) => e.text).join("")), "";
}), $("\\errmessage", (e) => {
	var t = e.consumeArgs(1)[0];
	return console.error(t.reverse().map((e) => e.text).join("")), "";
}), $("\\show", (e) => {
	var t = e.popToken(), n = t.text;
	return console.log(t, e.macros.get(n), q_[n], Vp.math[n], Vp.text[n]), "";
}), $("\\bgroup", "{"), $("\\egroup", "}"), $("~", "\\nobreakspace"), $("\\lq", "`"), $("\\rq", "'"), $("\\aa", "\\r a"), $("\\AA", "\\r A"), $("\\textcopyright", "\\html@mathml{\\textcircled{c}}{\\char`©}"), $("\\copyright", "\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}"), $("\\textregistered", "\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}"), $("ℬ", "\\mathscr{B}"), $("ℰ", "\\mathscr{E}"), $("ℱ", "\\mathscr{F}"), $("ℋ", "\\mathscr{H}"), $("ℐ", "\\mathscr{I}"), $("ℒ", "\\mathscr{L}"), $("ℳ", "\\mathscr{M}"), $("ℛ", "\\mathscr{R}"), $("ℭ", "\\mathfrak{C}"), $("ℌ", "\\mathfrak{H}"), $("ℨ", "\\mathfrak{Z}"), $("\\Bbbk", "\\Bbb{k}"), $("\\llap", "\\mathllap{\\textrm{#1}}"), $("\\rlap", "\\mathrlap{\\textrm{#1}}"), $("\\clap", "\\mathclap{\\textrm{#1}}"), $("\\mathstrut", "\\vphantom{(}"), $("\\underbar", "\\underline{\\text{#1}}"), $("\\not", "\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char\"338}"), $("\\neq", "\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}"), $("\\ne", "\\neq"), $("≠", "\\neq"), $("\\notin", "\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}"), $("∉", "\\notin"), $("≘", "\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}"), $("≙", "\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}"), $("≚", "\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}"), $("≛", "\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}"), $("≝", "\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}"), $("≞", "\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}"), $("≟", "\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}"), $("⟂", "\\perp"), $("‼", "\\mathclose{!\\mkern-0.8mu!}"), $("∌", "\\notni"), $("⌜", "\\ulcorner"), $("⌝", "\\urcorner"), $("⌞", "\\llcorner"), $("⌟", "\\lrcorner"), $("©", "\\copyright"), $("®", "\\textregistered"), $("\\ulcorner", "\\html@mathml{\\@ulcorner}{\\mathop{\\char\"231c}}"), $("\\urcorner", "\\html@mathml{\\@urcorner}{\\mathop{\\char\"231d}}"), $("\\llcorner", "\\html@mathml{\\@llcorner}{\\mathop{\\char\"231e}}"), $("\\lrcorner", "\\html@mathml{\\@lrcorner}{\\mathop{\\char\"231f}}"), $("\\vdots", "{\\varvdots\\rule{0pt}{15pt}}"), $("⋮", "\\vdots"), $("\\varGamma", "\\mathit{\\Gamma}"), $("\\varDelta", "\\mathit{\\Delta}"), $("\\varTheta", "\\mathit{\\Theta}"), $("\\varLambda", "\\mathit{\\Lambda}"), $("\\varXi", "\\mathit{\\Xi}"), $("\\varPi", "\\mathit{\\Pi}"), $("\\varSigma", "\\mathit{\\Sigma}"), $("\\varUpsilon", "\\mathit{\\Upsilon}"), $("\\varPhi", "\\mathit{\\Phi}"), $("\\varPsi", "\\mathit{\\Psi}"), $("\\varOmega", "\\mathit{\\Omega}"), $("\\substack", "\\begin{subarray}{c}#1\\end{subarray}"), $("\\colon", "\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax"), $("\\boxed", "\\fbox{$\\displaystyle{#1}$}"), $("\\iff", "\\DOTSB\\;\\Longleftrightarrow\\;"), $("\\implies", "\\DOTSB\\;\\Longrightarrow\\;"), $("\\impliedby", "\\DOTSB\\;\\Longleftarrow\\;"), $("\\dddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}"), $("\\ddddot", "{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");
var sv = {
	",": "\\dotsc",
	"\\not": "\\dotsb",
	"+": "\\dotsb",
	"=": "\\dotsb",
	"<": "\\dotsb",
	">": "\\dotsb",
	"-": "\\dotsb",
	"*": "\\dotsb",
	":": "\\dotsb",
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
	"\\mathbin": "\\dotsb",
	"\\mathrel": "\\dotsb",
	"\\relbar": "\\dotsb",
	"\\Relbar": "\\dotsb",
	"\\xrightarrow": "\\dotsb",
	"\\xleftarrow": "\\dotsb",
	"\\DOTSI": "\\dotsi",
	"\\int": "\\dotsi",
	"\\oint": "\\dotsi",
	"\\iint": "\\dotsi",
	"\\iiint": "\\dotsi",
	"\\iiiint": "\\dotsi",
	"\\idotsint": "\\dotsi",
	"\\DOTSX": "\\dotsx"
}, cv = /* @__PURE__ */ new Set(["bin", "rel"]);
$("\\dots", function(e) {
	var t = "\\dotso", n = e.expandAfterFuture().text;
	return n in sv ? t = sv[n] : (n.slice(0, 4) === "\\not" || n in Vp.math && cv.has(Vp.math[n].group)) && (t = "\\dotsb"), t;
});
var lv = {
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
	$: !0,
	";": !0,
	".": !0,
	",": !0
};
$("\\dotso", function(e) {
	return e.future().text in lv ? "\\ldots\\," : "\\ldots";
}), $("\\dotsc", function(e) {
	var t = e.future().text;
	return t in lv && t !== "," ? "\\ldots\\," : "\\ldots";
}), $("\\cdots", function(e) {
	return e.future().text in lv ? "\\@cdots\\," : "\\@cdots";
}), $("\\dotsb", "\\cdots"), $("\\dotsm", "\\cdots"), $("\\dotsi", "\\!\\cdots"), $("\\dotsx", "\\ldots\\,"), $("\\DOTSI", "\\relax"), $("\\DOTSB", "\\relax"), $("\\DOTSX", "\\relax"), $("\\tmspace", "\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax"), $("\\,", "\\tmspace+{3mu}{.1667em}"), $("\\thinspace", "\\,"), $("\\>", "\\mskip{4mu}"), $("\\:", "\\tmspace+{4mu}{.2222em}"), $("\\medspace", "\\:"), $("\\;", "\\tmspace+{5mu}{.2777em}"), $("\\thickspace", "\\;"), $("\\!", "\\tmspace-{3mu}{.1667em}"), $("\\negthinspace", "\\!"), $("\\negmedspace", "\\tmspace-{4mu}{.2222em}"), $("\\negthickspace", "\\tmspace-{5mu}{.277em}"), $("\\enspace", "\\kern.5em "), $("\\enskip", "\\hskip.5em\\relax"), $("\\quad", "\\hskip1em\\relax"), $("\\qquad", "\\hskip2em\\relax"), $("\\tag", "\\@ifstar\\tag@literal\\tag@paren"), $("\\tag@paren", "\\tag@literal{({#1})}"), $("\\tag@literal", (e) => {
	if (e.macros.get("\\df@tag")) throw new F("Multiple \\tag");
	return "\\gdef\\df@tag{\\text{#1}}";
}), $("\\bmod", "\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}"), $("\\pod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)"), $("\\pmod", "\\pod{{\\rm mod}\\mkern6mu#1}"), $("\\mod", "\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1"), $("\\newline", "\\\\\\relax"), $("\\TeX", "\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");
var uv = R(Pp["Main-Regular"][84][1] - .7 * Pp["Main-Regular"][65][1]);
$("\\LaTeX", "\\textrm{\\html@mathml{" + ("L\\kern-.36em\\raisebox{" + uv + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{LaTeX}}"), $("\\KaTeX", "\\textrm{\\html@mathml{" + ("K\\kern-.17em\\raisebox{" + uv + "}{\\scriptstyle A}") + "\\kern-.15em\\TeX}{KaTeX}}"), $("\\hspace", "\\@ifstar\\@hspacer\\@hspace"), $("\\@hspace", "\\hskip #1\\relax"), $("\\@hspacer", "\\rule{0pt}{0pt}\\hskip #1\\relax"), $("\\ordinarycolon", ":"), $("\\vcentcolon", "\\mathrel{\\mathop\\ordinarycolon}"), $("\\dblcolon", "\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char\"2237}}"), $("\\coloneqq", "\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char\"2254}}"), $("\\Coloneqq", "\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char\"2237\\char\"3d}}"), $("\\coloneq", "\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char\"3a\\char\"2212}}"), $("\\Coloneq", "\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char\"2237\\char\"2212}}"), $("\\eqqcolon", "\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char\"2255}}"), $("\\Eqqcolon", "\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char\"3d\\char\"2237}}"), $("\\eqcolon", "\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char\"2239}}"), $("\\Eqcolon", "\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char\"2212\\char\"2237}}"), $("\\colonapprox", "\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char\"3a\\char\"2248}}"), $("\\Colonapprox", "\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char\"2237\\char\"2248}}"), $("\\colonsim", "\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char\"3a\\char\"223c}}"), $("\\Colonsim", "\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char\"2237\\char\"223c}}"), $("∷", "\\dblcolon"), $("∹", "\\eqcolon"), $("≔", "\\coloneqq"), $("≕", "\\eqqcolon"), $("⩴", "\\Coloneqq"), $("\\ratio", "\\vcentcolon"), $("\\coloncolon", "\\dblcolon"), $("\\colonequals", "\\coloneqq"), $("\\coloncolonequals", "\\Coloneqq"), $("\\equalscolon", "\\eqqcolon"), $("\\equalscoloncolon", "\\Eqqcolon"), $("\\colonminus", "\\coloneq"), $("\\coloncolonminus", "\\Coloneq"), $("\\minuscolon", "\\eqcolon"), $("\\minuscoloncolon", "\\Eqcolon"), $("\\coloncolonapprox", "\\Colonapprox"), $("\\coloncolonsim", "\\Colonsim"), $("\\simcolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}"), $("\\simcoloncolon", "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}"), $("\\approxcolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}"), $("\\approxcoloncolon", "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}"), $("\\notni", "\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}"), $("\\limsup", "\\DOTSB\\operatorname*{lim\\,sup}"), $("\\liminf", "\\DOTSB\\operatorname*{lim\\,inf}"), $("\\injlim", "\\DOTSB\\operatorname*{inj\\,lim}"), $("\\projlim", "\\DOTSB\\operatorname*{proj\\,lim}"), $("\\varlimsup", "\\DOTSB\\operatorname*{\\overline{lim}}"), $("\\varliminf", "\\DOTSB\\operatorname*{\\underline{lim}}"), $("\\varinjlim", "\\DOTSB\\operatorname*{\\underrightarrow{lim}}"), $("\\varprojlim", "\\DOTSB\\operatorname*{\\underleftarrow{lim}}"), $("\\gvertneqq", "\\html@mathml{\\@gvertneqq}{≩}"), $("\\lvertneqq", "\\html@mathml{\\@lvertneqq}{≨}"), $("\\ngeqq", "\\html@mathml{\\@ngeqq}{≱}"), $("\\ngeqslant", "\\html@mathml{\\@ngeqslant}{≱}"), $("\\nleqq", "\\html@mathml{\\@nleqq}{≰}"), $("\\nleqslant", "\\html@mathml{\\@nleqslant}{≰}"), $("\\nshortmid", "\\html@mathml{\\@nshortmid}{∤}"), $("\\nshortparallel", "\\html@mathml{\\@nshortparallel}{∦}"), $("\\nsubseteqq", "\\html@mathml{\\@nsubseteqq}{⊈}"), $("\\nsupseteqq", "\\html@mathml{\\@nsupseteqq}{⊉}"), $("\\varsubsetneq", "\\html@mathml{\\@varsubsetneq}{⊊}"), $("\\varsubsetneqq", "\\html@mathml{\\@varsubsetneqq}{⫋}"), $("\\varsupsetneq", "\\html@mathml{\\@varsupsetneq}{⊋}"), $("\\varsupsetneqq", "\\html@mathml{\\@varsupsetneqq}{⫌}"), $("\\imath", "\\html@mathml{\\@imath}{ı}"), $("\\jmath", "\\html@mathml{\\@jmath}{ȷ}"), $("\\llbracket", "\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}"), $("\\rrbracket", "\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}"), $("⟦", "\\llbracket"), $("⟧", "\\rrbracket"), $("\\lBrace", "\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}"), $("\\rBrace", "\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}"), $("↤", "\\mapsfrom"), $("\\mapsfrom", "\\html@mathml{\\mathrel{\\mathreflectbox{\\mapsto}}}{\\mathrel{\\char`↤}}"), $("⦃", "\\lBrace"), $("⦄", "\\rBrace"), $("\\minuso", "\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`⦵}}"), $("⦵", "\\minuso"), $("\\darr", "\\downarrow"), $("\\dArr", "\\Downarrow"), $("\\Darr", "\\Downarrow"), $("\\lang", "\\langle"), $("\\rang", "\\rangle"), $("\\uarr", "\\uparrow"), $("\\uArr", "\\Uparrow"), $("\\Uarr", "\\Uparrow"), $("\\N", "\\mathbb{N}"), $("\\R", "\\mathbb{R}"), $("\\Z", "\\mathbb{Z}"), $("\\alef", "\\aleph"), $("\\alefsym", "\\aleph"), $("\\Alpha", "\\mathrm{A}"), $("\\Beta", "\\mathrm{B}"), $("\\bull", "\\bullet"), $("\\Chi", "\\mathrm{X}"), $("\\clubs", "\\clubsuit"), $("\\cnums", "\\mathbb{C}"), $("\\Complex", "\\mathbb{C}"), $("\\Dagger", "\\ddagger"), $("\\diamonds", "\\diamondsuit"), $("\\empty", "\\emptyset"), $("\\Epsilon", "\\mathrm{E}"), $("\\Eta", "\\mathrm{H}"), $("\\exist", "\\exists"), $("\\harr", "\\leftrightarrow"), $("\\hArr", "\\Leftrightarrow"), $("\\Harr", "\\Leftrightarrow"), $("\\hearts", "\\heartsuit"), $("\\image", "\\Im"), $("\\infin", "\\infty"), $("\\Iota", "\\mathrm{I}"), $("\\isin", "\\in"), $("\\Kappa", "\\mathrm{K}"), $("\\larr", "\\leftarrow"), $("\\lArr", "\\Leftarrow"), $("\\Larr", "\\Leftarrow"), $("\\lrarr", "\\leftrightarrow"), $("\\lrArr", "\\Leftrightarrow"), $("\\Lrarr", "\\Leftrightarrow"), $("\\Mu", "\\mathrm{M}"), $("\\natnums", "\\mathbb{N}"), $("\\Nu", "\\mathrm{N}"), $("\\Omicron", "\\mathrm{O}"), $("\\plusmn", "\\pm"), $("\\rarr", "\\rightarrow"), $("\\rArr", "\\Rightarrow"), $("\\Rarr", "\\Rightarrow"), $("\\real", "\\Re"), $("\\reals", "\\mathbb{R}"), $("\\Reals", "\\mathbb{R}"), $("\\Rho", "\\mathrm{P}"), $("\\sdot", "\\cdot"), $("\\sect", "\\S"), $("\\spades", "\\spadesuit"), $("\\sub", "\\subset"), $("\\sube", "\\subseteq"), $("\\supe", "\\supseteq"), $("\\Tau", "\\mathrm{T}"), $("\\thetasym", "\\vartheta"), $("\\weierp", "\\wp"), $("\\Zeta", "\\mathrm{Z}"), $("\\argmin", "\\DOTSB\\operatorname*{arg\\,min}"), $("\\argmax", "\\DOTSB\\operatorname*{arg\\,max}"), $("\\plim", "\\DOTSB\\mathop{\\operatorname{plim}}\\limits"), $("\\bra", "\\mathinner{\\langle{#1}|}"), $("\\ket", "\\mathinner{|{#1}\\rangle}"), $("\\braket", "\\mathinner{\\langle{#1}\\rangle}"), $("\\Bra", "\\left\\langle#1\\right|"), $("\\Ket", "\\left|#1\\right\\rangle");
var dv = (e) => (t) => {
	var n = t.consumeArg().tokens, r = t.consumeArg().tokens, i = t.consumeArg().tokens, a = t.consumeArg().tokens, o = t.macros.get("|"), s = t.macros.get("\\|");
	t.macros.beginGroup();
	var c = (t) => (n) => {
		e && (n.macros.set("|", o), i.length && n.macros.set("\\|", s));
		var a = t;
		return !t && i.length && n.future().text === "|" && (n.popToken(), a = !0), {
			tokens: a ? i : r,
			numArgs: 0
		};
	};
	t.macros.set("|", c(!1)), i.length && t.macros.set("\\|", c(!0));
	var l = t.consumeArg().tokens, u = t.expandTokens([
		...a,
		...l,
		...n
	]);
	return t.macros.endGroup(), {
		tokens: u.reverse(),
		numArgs: 0
	};
};
$("\\bra@ket", dv(!1)), $("\\bra@set", dv(!0)), $("\\Braket", "\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}"), $("\\Set", "\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}"), $("\\set", "\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}"), $("\\angln", "{\\angl n}"), $("\\blue", "\\textcolor{##6495ed}{#1}"), $("\\orange", "\\textcolor{##ffa500}{#1}"), $("\\pink", "\\textcolor{##ff00af}{#1}"), $("\\red", "\\textcolor{##df0030}{#1}"), $("\\green", "\\textcolor{##28ae7b}{#1}"), $("\\gray", "\\textcolor{gray}{#1}"), $("\\purple", "\\textcolor{##9d38bd}{#1}"), $("\\blueA", "\\textcolor{##ccfaff}{#1}"), $("\\blueB", "\\textcolor{##80f6ff}{#1}"), $("\\blueC", "\\textcolor{##63d9ea}{#1}"), $("\\blueD", "\\textcolor{##11accd}{#1}"), $("\\blueE", "\\textcolor{##0c7f99}{#1}"), $("\\tealA", "\\textcolor{##94fff5}{#1}"), $("\\tealB", "\\textcolor{##26edd5}{#1}"), $("\\tealC", "\\textcolor{##01d1c1}{#1}"), $("\\tealD", "\\textcolor{##01a995}{#1}"), $("\\tealE", "\\textcolor{##208170}{#1}"), $("\\greenA", "\\textcolor{##b6ffb0}{#1}"), $("\\greenB", "\\textcolor{##8af281}{#1}"), $("\\greenC", "\\textcolor{##74cf70}{#1}"), $("\\greenD", "\\textcolor{##1fab54}{#1}"), $("\\greenE", "\\textcolor{##0d923f}{#1}"), $("\\goldA", "\\textcolor{##ffd0a9}{#1}"), $("\\goldB", "\\textcolor{##ffbb71}{#1}"), $("\\goldC", "\\textcolor{##ff9c39}{#1}"), $("\\goldD", "\\textcolor{##e07d10}{#1}"), $("\\goldE", "\\textcolor{##a75a05}{#1}"), $("\\redA", "\\textcolor{##fca9a9}{#1}"), $("\\redB", "\\textcolor{##ff8482}{#1}"), $("\\redC", "\\textcolor{##f9685d}{#1}"), $("\\redD", "\\textcolor{##e84d39}{#1}"), $("\\redE", "\\textcolor{##bc2612}{#1}"), $("\\maroonA", "\\textcolor{##ffbde0}{#1}"), $("\\maroonB", "\\textcolor{##ff92c6}{#1}"), $("\\maroonC", "\\textcolor{##ed5fa6}{#1}"), $("\\maroonD", "\\textcolor{##ca337c}{#1}"), $("\\maroonE", "\\textcolor{##9e034e}{#1}"), $("\\purpleA", "\\textcolor{##ddd7ff}{#1}"), $("\\purpleB", "\\textcolor{##c6b9fc}{#1}"), $("\\purpleC", "\\textcolor{##aa87ff}{#1}"), $("\\purpleD", "\\textcolor{##7854ab}{#1}"), $("\\purpleE", "\\textcolor{##543b78}{#1}"), $("\\mintA", "\\textcolor{##f5f9e8}{#1}"), $("\\mintB", "\\textcolor{##edf2df}{#1}"), $("\\mintC", "\\textcolor{##e0e5cc}{#1}"), $("\\grayA", "\\textcolor{##f6f7f7}{#1}"), $("\\grayB", "\\textcolor{##f0f1f2}{#1}"), $("\\grayC", "\\textcolor{##e3e5e6}{#1}"), $("\\grayD", "\\textcolor{##d6d8da}{#1}"), $("\\grayE", "\\textcolor{##babec2}{#1}"), $("\\grayF", "\\textcolor{##888d93}{#1}"), $("\\grayG", "\\textcolor{##626569}{#1}"), $("\\grayH", "\\textcolor{##3b3e40}{#1}"), $("\\grayI", "\\textcolor{##21242c}{#1}"), $("\\kaBlue", "\\textcolor{##314453}{#1}"), $("\\kaGreen", "\\textcolor{##71B307}{#1}");
var fv = {
	"^": !0,
	_: !0,
	"\\limits": !0,
	"\\nolimits": !0
}, pv = class {
	constructor(e, t, n) {
		this.settings = void 0, this.expansionCount = void 0, this.lexer = void 0, this.macros = void 0, this.stack = void 0, this.mode = void 0, this.settings = t, this.expansionCount = 0, this.feed(e), this.macros = new rv(iv, t.macros), this.mode = n, this.stack = [];
	}
	feed(e) {
		this.lexer = new nv(e, this.settings);
	}
	switchMode(e) {
		this.mode = e;
	}
	beginGroup() {
		this.macros.beginGroup();
	}
	endGroup() {
		this.macros.endGroup();
	}
	endGroups() {
		this.macros.endGroups();
	}
	future() {
		return this.stack.length === 0 && this.pushToken(this.lexer.lex()), this.stack[this.stack.length - 1];
	}
	popToken() {
		return this.future(), this.stack.pop();
	}
	pushToken(e) {
		this.stack.push(e);
	}
	pushTokens(e) {
		this.stack.push(...e);
	}
	scanArgument(e) {
		var t, n, r;
		if (e) {
			if (this.consumeSpaces(), this.future().text !== "[") return null;
			t = this.popToken();
			var i = this.consumeArg(["]"]);
			r = i.tokens, n = i.end;
		} else {
			var a = this.consumeArg();
			r = a.tokens, t = a.start, n = a.end;
		}
		return this.pushToken(new n_("EOF", n.loc)), this.pushTokens(r), new n_("", t_.range(t, n));
	}
	consumeSpaces() {
		for (; this.future().text === " ";) this.stack.pop();
	}
	consumeArg(e) {
		var t = [], n = e && e.length > 0;
		n || this.consumeSpaces();
		var r = this.future(), i, a = 0, o = 0;
		do {
			if (i = this.popToken(), t.push(i), i.text === "{") ++a;
			else if (i.text === "}") {
				if (--a, a === -1) throw new F("Extra }", i);
			} else if (i.text === "EOF") throw new F("Unexpected end of input in a macro argument, expected '" + (e && n ? e[o] : "}") + "'", i);
			if (e && n) {
				if ((a === 0 || a === 1 && e[o] === "{") && i.text === e[o]) {
					if (++o, o === e.length) {
						t.splice(-o, o);
						break;
					}
				} else o = 0;
			}
		} while (a !== 0 || n);
		return r.text === "{" && t[t.length - 1].text === "}" && (t.pop(), t.shift()), t.reverse(), {
			tokens: t,
			start: r,
			end: i
		};
	}
	consumeArgs(e, t) {
		if (t) {
			if (t.length !== e + 1) throw new F("The length of delimiters doesn't match the number of args!");
			for (var n = t[0], r = 0; r < n.length; r++) {
				var i = this.popToken();
				if (n[r] !== i.text) throw new F("Use of the macro doesn't match its definition", i);
			}
		}
		for (var a = [], o = 0; o < e; o++) a.push(this.consumeArg(t && t[o + 1]).tokens);
		return a;
	}
	countExpansion(e) {
		if (this.expansionCount += e, this.expansionCount > this.settings.maxExpand) throw new F("Too many expansions: infinite loop or need to increase maxExpand setting");
	}
	expandOnce(e) {
		var t = this.popToken(), n = t.text, r = t.noexpand ? null : this._getExpansion(n);
		if (r == null || e && r.unexpandable) {
			if (e && r == null && n[0] === "\\" && !this.isDefined(n)) throw new F("Undefined control sequence: " + n);
			return this.pushToken(t), !1;
		}
		this.countExpansion(1);
		var i = r.tokens, a = this.consumeArgs(r.numArgs, r.delimiters);
		if (r.numArgs) {
			i = i.slice();
			for (var o = i.length - 1; o >= 0; --o) {
				var s = i[o];
				if (s.text === "#") {
					if (o === 0) throw new F("Incomplete placeholder at end of macro body", s);
					if (s = i[--o], s.text === "#") i.splice(o + 1, 1);
					else if (/^[1-9]$/.test(s.text)) i.splice(o, 2, ...a[s.text - 1]);
					else throw new F("Not a valid argument number", s);
				}
			}
		}
		return this.pushTokens(i), i.length;
	}
	expandAfterFuture() {
		return this.expandOnce(), this.future();
	}
	expandNextToken() {
		for (;;) if (this.expandOnce() === !1) {
			var e = this.stack.pop();
			return e.treatAsRelax && (e.text = "\\relax"), e;
		}
	}
	expandMacro(e) {
		return this.macros.has(e) ? this.expandTokens([new n_(e)]) : void 0;
	}
	expandTokens(e) {
		var t = [], n = this.stack.length;
		for (this.pushTokens(e); this.stack.length > n;) if (this.expandOnce(!0) === !1) {
			var r = this.stack.pop();
			r.treatAsRelax &&= (r.noexpand = !1, !1), t.push(r);
		}
		return this.countExpansion(t.length), t;
	}
	expandMacroAsText(e) {
		var t = this.expandMacro(e);
		return t && t.map((e) => e.text).join("");
	}
	_getExpansion(e) {
		var t = this.macros.get(e);
		if (t == null) return t;
		if (e.length === 1) {
			var n = this.lexer.catcodes[e];
			if (n != null && n !== 13) return;
		}
		var r = typeof t == "function" ? t(this) : t;
		if (typeof r == "string") {
			var i = 0;
			if (r.includes("#")) for (var a = r.replace(/##/g, ""); a.includes("#" + (i + 1));) ++i;
			for (var o = new nv(r, this.settings), s = [], c = o.lex(); c.text !== "EOF";) s.push(c), c = o.lex();
			return s.reverse(), {
				tokens: s,
				numArgs: i
			};
		}
		return r;
	}
	isDefined(e) {
		return this.macros.has(e) || Object.prototype.hasOwnProperty.call(q_, e) || Object.prototype.hasOwnProperty.call(Vp.math, e) || Object.prototype.hasOwnProperty.call(Vp.text, e) || Object.prototype.hasOwnProperty.call(fv, e);
	}
	isExpandable(e) {
		var t = this.macros.get(e);
		return t == null ? Object.prototype.hasOwnProperty.call(q_, e) && !q_[e].primitive : typeof t == "string" || typeof t == "function" || !t.unexpandable;
	}
}, mv = /^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/, hv = Object.freeze({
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
	ₐ: "a",
	ₑ: "e",
	ₕ: "h",
	ᵢ: "i",
	ⱼ: "j",
	ₖ: "k",
	ₗ: "l",
	ₘ: "m",
	ₙ: "n",
	ₒ: "o",
	ₚ: "p",
	ᵣ: "r",
	ₛ: "s",
	ₜ: "t",
	ᵤ: "u",
	ᵥ: "v",
	ₓ: "x",
	ᵦ: "β",
	ᵧ: "γ",
	ᵨ: "ρ",
	ᵩ: "ϕ",
	ᵪ: "χ",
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
	ᴬ: "A",
	ᴮ: "B",
	ᴰ: "D",
	ᴱ: "E",
	ᴳ: "G",
	ᴴ: "H",
	ᴵ: "I",
	ᴶ: "J",
	ᴷ: "K",
	ᴸ: "L",
	ᴹ: "M",
	ᴺ: "N",
	ᴼ: "O",
	ᴾ: "P",
	ᴿ: "R",
	ᵀ: "T",
	ᵁ: "U",
	ⱽ: "V",
	ᵂ: "W",
	ᵃ: "a",
	ᵇ: "b",
	ᶜ: "c",
	ᵈ: "d",
	ᵉ: "e",
	ᶠ: "f",
	ᵍ: "g",
	ʰ: "h",
	ⁱ: "i",
	ʲ: "j",
	ᵏ: "k",
	ˡ: "l",
	ᵐ: "m",
	ⁿ: "n",
	ᵒ: "o",
	ᵖ: "p",
	ʳ: "r",
	ˢ: "s",
	ᵗ: "t",
	ᵘ: "u",
	ᵛ: "v",
	ʷ: "w",
	ˣ: "x",
	ʸ: "y",
	ᶻ: "z",
	ᵝ: "β",
	ᵞ: "γ",
	ᵟ: "δ",
	ᵠ: "ϕ",
	ᵡ: "χ",
	ᶿ: "θ"
}), gv = {
	"́": {
		text: "\\'",
		math: "\\acute"
	},
	"̀": {
		text: "\\`",
		math: "\\grave"
	},
	"̈": {
		text: "\\\"",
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
	"̋": { text: "\\H" },
	"̧": { text: "\\c" }
}, _v = {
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
}, vv = class e {
	constructor(e, t) {
		this.mode = void 0, this.gullet = void 0, this.settings = void 0, this.leftrightDepth = void 0, this.nextToken = void 0, this.mode = "math", this.gullet = new pv(e, t, this.mode), this.settings = t, this.leftrightDepth = 0, this.nextToken = null;
	}
	expect(e, t) {
		if (t === void 0 && (t = !0), this.fetch().text !== e) throw new F("Expected '" + e + "', got '" + this.fetch().text + "'", this.fetch());
		t && this.consume();
	}
	consume() {
		this.nextToken = null;
	}
	fetch() {
		return this.nextToken ??= this.gullet.expandNextToken(), this.nextToken;
	}
	switchMode(e) {
		this.mode = e, this.gullet.switchMode(e);
	}
	parse() {
		this.settings.globalGroup || this.gullet.beginGroup(), this.settings.colorIsTextColor && this.gullet.macros.set("\\color", "\\textcolor");
		try {
			var e = this.parseExpression(!1);
			return this.expect("EOF"), this.settings.globalGroup || this.gullet.endGroup(), e;
		} finally {
			this.gullet.endGroups();
		}
	}
	subparse(e) {
		var t = this.nextToken;
		this.consume(), this.gullet.pushToken(new n_("}")), this.gullet.pushTokens(e);
		var n = this.parseExpression(!1);
		return this.expect("}"), this.nextToken = t, n;
	}
	parseExpression(t, n) {
		for (var r = [];;) {
			this.mode === "math" && this.consumeSpaces();
			var i = this.fetch();
			if (e.endOfExpression.has(i.text) || n && i.text === n || t && q_[i.text] && q_[i.text].infix) break;
			var a = this.parseAtom(n);
			if (!a) break;
			a.type !== "internal" && r.push(a);
		}
		return this.mode === "text" && this.formLigatures(r), this.handleInfixNodes(r);
	}
	handleInfixNodes(e) {
		for (var t = -1, n, r = 0; r < e.length; r++) {
			var i = e[r];
			if (i.type === "infix") {
				if (t !== -1) throw new F("only one infix operator per group", i.token);
				t = r, n = i.replaceWith;
			}
		}
		if (t !== -1 && n) {
			var a, o, s = e.slice(0, t), c = e.slice(t + 1);
			return a = s.length === 1 && s[0].type === "ordgroup" ? s[0] : {
				type: "ordgroup",
				mode: this.mode,
				body: s
			}, o = c.length === 1 && c[0].type === "ordgroup" ? c[0] : {
				type: "ordgroup",
				mode: this.mode,
				body: c
			}, [n === "\\\\abovefrac" ? this.callFunction(n, [
				a,
				e[t],
				o
			], []) : this.callFunction(n, [a, o], [])];
		}
		return e;
	}
	handleSupSubscript(e) {
		var t = this.fetch(), n = t.text;
		this.consume(), this.consumeSpaces();
		var r;
		do
			r = this.parseGroup(e);
		while (r?.type === "internal");
		if (!r) throw new F("Expected group after '" + n + "'", t);
		return r;
	}
	formatUnsupportedCmd(e) {
		for (var t = [], n = 0; n < e.length; n++) t.push({
			type: "textord",
			mode: "text",
			text: e[n]
		});
		var r = {
			type: "text",
			mode: this.mode,
			body: t
		};
		return {
			type: "color",
			mode: this.mode,
			color: this.settings.errorColor,
			body: [r]
		};
	}
	parseAtom(e) {
		var t = this.parseGroup("atom", e);
		if (t?.type === "internal" || this.mode === "text") return t;
		for (var n, r;;) {
			this.consumeSpaces();
			var i = this.fetch();
			if (i.text === "\\limits" || i.text === "\\nolimits") {
				if (t && t.type === "op") t.limits = i.text === "\\limits", t.alwaysHandleSupSub = !0;
				else if (t && t.type === "operatorname") t.alwaysHandleSupSub && (t.limits = i.text === "\\limits");
				else throw new F("Limit controls must follow a math operator", i);
				this.consume();
			} else if (i.text === "^") {
				if (n) throw new F("Double superscript", i);
				n = this.handleSupSubscript("superscript");
			} else if (i.text === "_") {
				if (r) throw new F("Double subscript", i);
				r = this.handleSupSubscript("subscript");
			} else if (i.text === "'") {
				if (n) throw new F("Double superscript", i);
				var a = {
					type: "textord",
					mode: this.mode,
					text: "\\prime"
				}, o = [a];
				for (this.consume(); this.fetch().text === "'";) o.push(a), this.consume();
				this.fetch().text === "^" && o.push(this.handleSupSubscript("superscript")), n = {
					type: "ordgroup",
					mode: this.mode,
					body: o
				};
			} else if (hv[i.text]) {
				var s = mv.test(i.text), c = [];
				for (c.push(new n_(hv[i.text])), this.consume();;) {
					var l = this.fetch().text;
					if (!hv[l] || mv.test(l) !== s) break;
					c.unshift(new n_(hv[l])), this.consume();
				}
				var u = this.subparse(c);
				s ? r = {
					type: "ordgroup",
					mode: "math",
					body: u
				} : n = {
					type: "ordgroup",
					mode: "math",
					body: u
				};
			} else break;
		}
		return n && r ? {
			type: "supsub",
			mode: this.mode,
			base: t,
			sup: n,
			sub: r
		} : n ? {
			type: "supsub",
			mode: this.mode,
			base: t,
			sup: n
		} : r ? {
			type: "supsub",
			mode: this.mode,
			base: t,
			sub: r
		} : t;
	}
	parseFunction(e, t) {
		var n = this.fetch(), r = n.text, i = q_[r];
		if (!i) return null;
		if (this.consume(), t && t !== "atom" && !i.allowedInArgument) throw new F("Got function '" + r + "' with no arguments" + (t ? " as " + t : ""), n);
		if (this.mode === "text" && !i.allowedInText) throw new F("Can't use function '" + r + "' in text mode", n);
		if (this.mode === "math" && i.allowedInMath === !1) throw new F("Can't use function '" + r + "' in math mode", n);
		var a = this.parseArguments(r, i), o = a.args, s = a.optArgs;
		return this.callFunction(r, o, s, n, e);
	}
	callFunction(e, t, n, r, i) {
		var a = {
			funcName: e,
			parser: this,
			token: r,
			breakOnTokenText: i
		}, o = q_[e];
		if (o && o.handler) return o.handler(a, t, n);
		throw new F("No function handler for " + e);
	}
	parseArguments(e, t) {
		var n = t.numOptionalArgs ?? 0, r = t.numArgs + n;
		if (r === 0) return {
			args: [],
			optArgs: []
		};
		for (var i = [], a = [], o = 0; o < r; o++) {
			var s = t.argTypes?.[o], c = o < n;
			("primitive" in t && t.primitive && s == null || t.type === "sqrt" && o === 1 && a[0] == null) && (s = "primitive");
			var l = this.parseGroupOfType("argument to '" + e + "'", s, c);
			if (c) a.push(l);
			else if (l != null) i.push(l);
			else throw new F("Null argument, please report this as a bug");
		}
		return {
			args: i,
			optArgs: a
		};
	}
	parseGroupOfType(e, t, n) {
		switch (t) {
			case "color": return this.parseColorGroup(n);
			case "size": return this.parseSizeGroup(n);
			case "url": return this.parseUrlGroup(n);
			case "math":
			case "text": return this.parseArgumentGroup(n, t);
			case "hbox":
				var r = this.parseArgumentGroup(n, "text");
				return r == null ? null : {
					type: "styling",
					mode: r.mode,
					body: [r],
					style: "text",
					resetFont: !0
				};
			case "raw":
				var i = this.parseStringGroup(n);
				return i == null ? null : {
					type: "raw",
					mode: "text",
					string: i.text
				};
			case "primitive":
				if (n) throw new F("A primitive argument cannot be optional");
				var a = this.parseGroup(e);
				if (a == null) throw new F("Expected group as " + e, this.fetch());
				return a;
			case "original":
			case void 0: return this.parseArgumentGroup(n);
			default: throw new F("Unknown group type as " + e, this.fetch());
		}
	}
	consumeSpaces() {
		for (; this.fetch().text === " ";) this.consume();
	}
	parseStringGroup(e) {
		var t = this.gullet.scanArgument(e);
		if (t == null) return null;
		for (var n = "", r; (r = this.fetch()).text !== "EOF";) n += r.text, this.consume();
		return this.consume(), t.text = n, t;
	}
	parseRegexGroup(e, t) {
		for (var n = this.fetch(), r = n, i = "", a; (a = this.fetch()).text !== "EOF" && e.test(i + a.text);) r = a, i += r.text, this.consume();
		if (i === "") throw new F("Invalid " + t + ": '" + n.text + "'", n);
		return n.range(r, i);
	}
	parseColorGroup(e) {
		var t = this.parseStringGroup(e);
		if (t == null) return null;
		var n = /^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(t.text);
		if (!n) throw new F("Invalid color: '" + t.text + "'", t);
		var r = n[0];
		return /^[0-9a-f]{6}$/i.test(r) && (r = "#" + r), {
			type: "color-token",
			mode: this.mode,
			color: r
		};
	}
	parseSizeGroup(e) {
		var t, n = !1;
		if (this.gullet.consumeSpaces(), t = !e && this.gullet.future().text !== "{" ? this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/, "size") : this.parseStringGroup(e), !t) return null;
		!e && t.text.length === 0 && (t.text = "0pt", n = !0);
		var r = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(t.text);
		if (!r) throw new F("Invalid size: '" + t.text + "'", t);
		var i = {
			number: +(r[1] + r[2]),
			unit: r[3]
		};
		if (!gp(i)) throw new F("Invalid unit: '" + i.unit + "'", t);
		return {
			type: "size",
			mode: this.mode,
			value: i,
			isBlank: n
		};
	}
	parseUrlGroup(e) {
		this.gullet.lexer.setCatcode("%", 13), this.gullet.lexer.setCatcode("~", 12);
		var t = this.parseStringGroup(e);
		if (this.gullet.lexer.setCatcode("%", 14), this.gullet.lexer.setCatcode("~", 13), t == null) return null;
		var n = t.text.replace(/\\([#$%&~_^{}])/g, "$1");
		return {
			type: "url",
			mode: this.mode,
			url: n
		};
	}
	parseArgumentGroup(e, t) {
		var n = this.gullet.scanArgument(e);
		if (n == null) return null;
		var r = this.mode;
		t && this.switchMode(t), this.gullet.beginGroup();
		var i = this.parseExpression(!1, "EOF");
		this.expect("EOF"), this.gullet.endGroup();
		var a = {
			type: "ordgroup",
			mode: this.mode,
			loc: n.loc,
			body: i
		};
		return t && this.switchMode(r), a;
	}
	parseGroup(e, t) {
		var n = this.fetch(), r = n.text, i;
		if (r === "{" || r === "\\begingroup") {
			this.consume();
			var a = r === "{" ? "}" : "\\endgroup";
			this.gullet.beginGroup();
			var o = this.parseExpression(!1, a), s = this.fetch();
			this.expect(a), this.gullet.endGroup(), i = {
				type: "ordgroup",
				mode: this.mode,
				loc: t_.range(n, s),
				body: o,
				semisimple: r === "\\begingroup" || void 0
			};
		} else if (i = this.parseFunction(t, e) || this.parseSymbol(), i == null && r[0] === "\\" && !Object.prototype.hasOwnProperty.call(fv, r)) {
			if (this.settings.throwOnError) throw new F("Undefined control sequence: " + r, n);
			i = this.formatUnsupportedCmd(r), this.consume();
		}
		return i;
	}
	formLigatures(e) {
		for (var t = e.length - 1, n = 0; n < t; ++n) {
			var r = e[n];
			if (r.type === "textord") {
				var i = r.text, a = e[n + 1];
				if (a && a.type === "textord") {
					if (i === "-" && a.text === "-") {
						var o = e[n + 2];
						n + 1 < t && o && o.type === "textord" && o.text === "-" ? (e.splice(n, 3, {
							type: "textord",
							mode: "text",
							loc: t_.range(r, o),
							text: "---"
						}), t -= 2) : (e.splice(n, 2, {
							type: "textord",
							mode: "text",
							loc: t_.range(r, a),
							text: "--"
						}), --t);
					}
					(i === "'" || i === "`") && a.text === i && (e.splice(n, 2, {
						type: "textord",
						mode: "text",
						loc: t_.range(r, a),
						text: i + i
					}), --t);
				}
			}
		}
	}
	parseSymbol() {
		var e = this.fetch(), t = e.text;
		if (/^\\verb[^a-zA-Z]/.test(t)) {
			this.consume();
			var n = t.slice(5), r = n.charAt(0) === "*";
			if (r && (n = n.slice(1)), n.length < 2 || n.charAt(0) !== n.slice(-1)) throw new F("\\verb assertion failed --\n                    please report what input caused this bug");
			return n = n.slice(1, -1), {
				type: "verb",
				mode: "text",
				body: n,
				star: r
			};
		}
		Object.prototype.hasOwnProperty.call(_v, t[0]) && !Vp[this.mode][t[0]] && (this.settings.strict && this.mode === "math" && Dm({
			strict: this.settings.strict,
			errorCode: "unicodeTextInMathMode",
			errorMsg: "Accented Unicode text character \"" + t[0] + "\" used in math mode",
			report: !0,
			token: e
		}), t = _v[t[0]] + t.slice(1));
		var i = ev.exec(t);
		i && (t = t.substring(0, i.index), t === "i" ? t = "ı" : t === "j" && (t = "ȷ"));
		var a;
		if (Vp[this.mode][t]) {
			this.settings.strict && this.mode === "math" && lm.includes(t) && Dm({
				strict: this.settings.strict,
				errorCode: "unicodeTextInMathMode",
				errorMsg: "Latin-1/Unicode text character \"" + t[0] + "\" used in math mode",
				report: !0,
				token: e
			});
			var o = Vp[this.mode][t].group, s = t_.range(e);
			a = Xh(o) ? {
				type: "atom",
				mode: this.mode,
				family: o,
				loc: s,
				text: t
			} : {
				type: o,
				mode: this.mode,
				loc: s,
				text: t
			};
		} else if (t.charCodeAt(0) >= 128) this.settings.strict && (Qf(t.charCodeAt(0)) ? this.mode === "math" && Dm({
			strict: this.settings.strict,
			errorCode: "unicodeTextInMathMode",
			errorMsg: "Unicode text character \"" + t[0] + "\" used in math mode",
			report: !0,
			token: e
		}) : Dm({
			strict: this.settings.strict,
			errorCode: "unknownSymbol",
			errorMsg: "Unrecognized Unicode character \"" + t[0] + "\"" + (" (" + t.charCodeAt(0) + ")"),
			report: !0,
			token: e
		})), a = {
			type: "textord",
			mode: "text",
			loc: t_.range(e),
			text: t
		};
		else return null;
		if (this.consume(), i) for (var c = 0; c < i[0].length; c++) {
			var l = i[0][c];
			if (!gv[l]) throw new F("Unknown accent ' " + l + "'", e);
			var u = gv[l][this.mode] || gv[l].text;
			if (!u) throw new F("Accent " + l + " unsupported in " + this.mode + " mode", e);
			a = {
				type: "accent",
				mode: this.mode,
				loc: t_.range(e),
				label: u,
				isStretchy: !1,
				isShifty: !0,
				base: a
			};
		}
		return a;
	}
};
vv.endOfExpression = /* @__PURE__ */ new Set([
	"}",
	"\\endgroup",
	"\\end",
	"\\right",
	"&"
]);
var yv = function(e, t) {
	if (!(typeof e == "string" || e instanceof String)) throw TypeError("KaTeX can only parse string typed expression");
	var n = new vv(e, t);
	delete n.gullet.macros.current["\\df@tag"];
	var r = n.parse();
	if (delete n.gullet.macros.current["\\current@color"], delete n.gullet.macros.current["\\color"], n.gullet.macros.get("\\df@tag")) {
		if (!t.displayMode) throw new F("\\tag works only in display equations");
		r = [{
			type: "tag",
			mode: "text",
			body: r,
			tag: n.subparse([new n_("\\df@tag")])
		}];
	}
	return r;
}, bv = function(e, t, n) {
	t.textContent = "";
	var r = wv(e, n).toNode();
	t.appendChild(r);
};
typeof document < "u" && document.compatMode !== "CSS1Compat" && (typeof console < "u" && console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."), bv = function() {
	throw new F("KaTeX doesn't work in quirks mode.");
});
var xv = function(e, t) {
	return wv(e, t).toMarkup();
}, Sv = function(e, t) {
	return yv(e, new Mf(t));
}, Cv = function(e, t, n) {
	if (n.throwOnError || !(e instanceof F)) throw e;
	var r = Y(["katex-error"], [new Dp(t)]);
	return r.setAttribute("title", e.toString()), r.setAttribute("style", "color:" + n.errorColor), r;
}, wv = function(e, t) {
	var n = new Mf(t);
	try {
		return Rh(yv(e, n), e, n);
	} catch (t) {
		return Cv(t, e, n);
	}
}, Tv = {
	version: "0.19.0",
	render: bv,
	renderToString: xv,
	ParseError: F,
	SETTINGS_SCHEMA: Of,
	__parse: Sv,
	__renderToDomTree: wv,
	__renderToHTMLTree: function(e, t) {
		var n = new Mf(t);
		try {
			return zh(yv(e, n), n);
		} catch (t) {
			return Cv(t, e, n);
		}
	},
	__setFontMetrics: Lp,
	__defineSymbol: z,
	__defineFunction: X,
	__defineMacro: $,
	__domTree: {
		Span: Cp,
		Anchor: wp,
		SymbolNode: Dp,
		SvgNode: Op,
		PathNode: kp,
		LineNode: Ap
	}
};
//#endregion
//#region src/quiz/QuizResults.tsx
function Ev(e) {
	return e === 100 ? "Perfect score. You have this topic completely mastered." : e >= 80 ? "Great work. Review the concepts you missed and you are set." : e >= 60 ? "Good effort. A quick revision will push you higher." : e >= 40 ? "Getting there. Revise the topic once more, then retry." : "Keep going. Study this topic again, then try the quiz.";
}
function Dv({ topic: e, questions: t, answers: n, onRetry: r, onBack: i }) {
	let a = n.filter((e) => e.correct).length, o = n.filter((e) => e.submitted && !e.correct).length, s = t.length, c = a + o, l = c > 0 ? Math.round(a / c * 100) : 0;
	return /* @__PURE__ */ (0, M.jsxs)("div", {
		className: "quiz-results",
		children: [
			/* @__PURE__ */ (0, M.jsxs)("div", {
				className: "quiz-results-hero",
				children: [
					/* @__PURE__ */ (0, M.jsx)("div", {
						className: "quiz-results-icon",
						children: /* @__PURE__ */ (0, M.jsx)(pf, { size: 26 })
					}),
					/* @__PURE__ */ (0, M.jsx)("h3", {
						className: "quiz-results-title",
						children: "Quiz Complete"
					}),
					/* @__PURE__ */ (0, M.jsx)("p", {
						className: "quiz-results-topic",
						children: e
					})
				]
			}),
			/* @__PURE__ */ (0, M.jsxs)("div", {
				className: "quiz-score-card",
				children: [
					/* @__PURE__ */ (0, M.jsx)("span", {
						className: "quiz-score-label",
						children: "Score"
					}),
					/* @__PURE__ */ (0, M.jsxs)("span", {
						className: "quiz-score-value",
						children: [a, /* @__PURE__ */ (0, M.jsxs)("span", {
							className: "quiz-score-total",
							children: [" / ", s]
						})]
					}),
					/* @__PURE__ */ (0, M.jsx)("div", {
						className: "quiz-progress",
						role: "progressbar",
						"aria-valuenow": l,
						"aria-valuemin": 0,
						"aria-valuemax": 100,
						children: /* @__PURE__ */ (0, M.jsx)("div", {
							className: vf("quiz-progress-fill", l >= 60 ? "good" : l >= 40 ? "average" : "low"),
							style: { width: `${l}%` }
						})
					}),
					/* @__PURE__ */ (0, M.jsxs)("span", {
						className: "quiz-score-accuracy",
						children: [
							"Accuracy: ",
							l,
							"%"
						]
					})
				]
			}),
			/* @__PURE__ */ (0, M.jsxs)("div", {
				className: "quiz-stat-grid",
				children: [/* @__PURE__ */ (0, M.jsxs)("div", {
					className: "quiz-stat",
					children: [
						/* @__PURE__ */ (0, M.jsx)("div", {
							className: "quiz-stat-icon quiz-stat-icon-correct",
							children: /* @__PURE__ */ (0, M.jsx)(sf, { size: 16 })
						}),
						/* @__PURE__ */ (0, M.jsx)("span", {
							className: "quiz-stat-value",
							children: a
						}),
						/* @__PURE__ */ (0, M.jsx)("span", {
							className: "quiz-stat-label",
							children: "Correct"
						})
					]
				}), /* @__PURE__ */ (0, M.jsxs)("div", {
					className: "quiz-stat",
					children: [
						/* @__PURE__ */ (0, M.jsx)("div", {
							className: "quiz-stat-icon quiz-stat-icon-incorrect",
							children: /* @__PURE__ */ (0, M.jsx)(Sd, { size: 16 })
						}),
						/* @__PURE__ */ (0, M.jsx)("span", {
							className: "quiz-stat-value",
							children: o
						}),
						/* @__PURE__ */ (0, M.jsx)("span", {
							className: "quiz-stat-label",
							children: "Incorrect"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, M.jsxs)("div", {
				className: "quiz-performance",
				children: [/* @__PURE__ */ (0, M.jsx)(Od, { size: 16 }), /* @__PURE__ */ (0, M.jsx)("span", { children: Ev(l) })]
			}),
			/* @__PURE__ */ (0, M.jsxs)("div", {
				className: "quiz-actions",
				children: [/* @__PURE__ */ (0, M.jsxs)("button", {
					type: "button",
					className: "quiz-primary-button",
					onClick: r,
					children: [/* @__PURE__ */ (0, M.jsx)(Jd, { size: 16 }), "Retry Quiz"]
				}), /* @__PURE__ */ (0, M.jsxs)("button", {
					type: "button",
					className: "quiz-ghost-button",
					onClick: i,
					children: [/* @__PURE__ */ (0, M.jsx)(rd, { size: 15 }), "Back to Study Mode"]
				})]
			})
		]
	});
}
//#endregion
//#region src/quiz/parseQuiz.ts
var Ov = "<<<CAMPUSMATE_QUIZ_END>>>", kv = 420, Av = [
	"A",
	"B",
	"C",
	"D",
	"E",
	"F"
];
function jv(e) {
	return Av[e] ?? String(e + 1);
}
function Mv(e) {
	return [
		`Create a 5-question multiple-choice quiz about "${e}".`,
		"",
		"Reply with ONLY one JSON object inside a single ```json code block.",
		"Do not write anything before or after the code block.",
		"",
		"Use exactly this shape:",
		"{",
		"  \"questions\": [",
		"    {",
		"      \"question\": \"the question text\",",
		"      \"options\": [\"option A\", \"option B\", \"option C\", \"option D\"],",
		"      \"answer\": 0,",
		"      \"explanation\": \"one or two sentences explaining why the answer is correct\"",
		"    }",
		"  ]",
		"}",
		"",
		"Rules:",
		"- Exactly 5 questions.",
		"- Exactly 4 options per question.",
		"- \"answer\" is the 0-based index of the single correct option.",
		"- Exactly one option is correct.",
		"- Keep questions and options short.",
		"- Cover different parts of the topic.",
		"",
		`After the code block, output this marker on its own line: ${Ov}`
	].join("\n");
}
function Nv(e) {
	return e.split(Ov).join("");
}
function Pv(e) {
	let t = [], n = 0, r = -1, i = !1, a = !1;
	for (let o = 0; o < e.length; o += 1) {
		let s = e[o];
		if (i) {
			a ? a = !1 : s === "\\" ? a = !0 : s === "\"" && (i = !1);
			continue;
		}
		s === "\"" ? i = !0 : s === "{" ? (n === 0 && (r = o), n += 1) : s === "}" && (--n, n === 0 && r !== -1 && (t.push(e.slice(r, o + 1)), r = -1));
	}
	return t;
}
function Fv(e) {
	let t = /"questions"\s*:\s*\[/.exec(e);
	if (!t) return null;
	let n = t.index + t[0].length, r = 1, i = !1, a = !1;
	for (let t = n; t < e.length; t += 1) {
		let o = e[t];
		if (i) {
			a ? a = !1 : o === "\\" ? a = !0 : o === "\"" && (i = !1);
			continue;
		}
		if (o === "\"") i = !0;
		else if (o === "[") r += 1;
		else if (o === "]" && (--r, r === 0)) return e.slice(n, t);
	}
	return e.slice(n);
}
function Iv(e) {
	if (typeof e == "string") return e.trim();
	if (e && typeof e == "object") {
		let t = e.text;
		if (typeof t == "string") return t.trim();
	}
	return "";
}
function Lv(e, t) {
	if (typeof e == "number" && Number.isInteger(e)) return e >= 0 && e < t.length ? e : null;
	if (typeof e == "string") {
		let n = e.trim();
		if (/^\d+$/.test(n)) {
			let e = Number.parseInt(n, 10);
			if (e >= 0 && e < t.length) return e;
		}
		let r = t.findIndex((e) => e.toLowerCase() === n.toLowerCase());
		if (r !== -1) return r;
		let i = Av.indexOf(n.replace(/[).:\s]/g, "").toUpperCase());
		if (i !== -1 && i < t.length) return i;
	}
	return null;
}
function Rv(e, t) {
	if (!e || typeof e != "object") return null;
	let n = e, r = typeof n.question == "string" ? n.question.trim() : "", i = (Array.isArray(n.options) ? n.options : []).map(Iv).filter((e) => e.length > 0).slice(0, 4);
	if (r.length === 0 || i.length < 2) return null;
	let a = Lv(n.answer ?? n.correct ?? n.correctIndex, i);
	if (a === null) return null;
	let o = typeof n.explanation == "string" ? n.explanation.trim().slice(0, kv) : "";
	return {
		id: `q${t + 1}`,
		text: r,
		options: i.map((e, t) => ({
			text: e,
			isCorrect: t === a
		})),
		explanation: o
	};
}
function zv(e) {
	if (!Array.isArray(e)) return [];
	let t = [];
	return e.slice(0, 5).forEach((e, n) => {
		let r = Rv(e, n);
		r && t.push(r);
	}), t;
}
function Bv(e) {
	let t = e.indexOf("{"), n = e.lastIndexOf("}");
	if (t === -1 || n <= t) return [];
	try {
		return zv(JSON.parse(e.slice(t, n + 1))?.questions);
	} catch {
		return [];
	}
}
function Vv(e) {
	let t = Fv(e);
	if (t === null) return [];
	let n = [];
	return Pv(t).forEach((e, t) => {
		if (!(n.length >= 5)) try {
			let r = Rv(JSON.parse(e), t);
			r && n.push(r);
		} catch {}
	}), n;
}
function Hv(e) {
	if (!e) return null;
	let t = Nv(e), n = [], r = /```(?:json)?\s*([\s\S]*?)```/i.exec(t);
	r?.[1] && n.push(r[1]), n.push(t);
	for (let e of n) {
		let t = Bv(e);
		if (t.length > 0) return t;
		let n = Vv(e);
		if (n.length > 0) return n;
	}
	return null;
}
//#endregion
//#region src/quiz/QuizView.tsx
function Uv({ question: e, questionNumber: t, questionTotal: n, selectedIndex: r, submitted: i, isLast: a, onSelect: o, onSubmit: s, onNext: c, onBack: l }) {
	let u = n > 0 ? t / n * 100 : 0, d = i && e.options[r ?? -1]?.isCorrect;
	return /* @__PURE__ */ (0, M.jsxs)("div", {
		className: "quiz-view",
		children: [
			/* @__PURE__ */ (0, M.jsxs)("div", {
				className: "quiz-progress-row",
				children: [/* @__PURE__ */ (0, M.jsxs)("span", {
					className: "quiz-counter",
					children: [
						"Question ",
						t,
						" of ",
						n
					]
				}), /* @__PURE__ */ (0, M.jsxs)("span", {
					className: "quiz-counter-muted",
					children: [Math.round(u), "%"]
				})]
			}),
			/* @__PURE__ */ (0, M.jsx)("div", {
				className: "quiz-progress",
				role: "progressbar",
				"aria-valuenow": t,
				"aria-valuemin": 1,
				"aria-valuemax": n,
				children: /* @__PURE__ */ (0, M.jsx)("div", {
					className: "quiz-progress-fill",
					style: { width: `${u}%` }
				})
			}),
			/* @__PURE__ */ (0, M.jsx)("h3", {
				className: "quiz-question",
				children: e.text
			}),
			/* @__PURE__ */ (0, M.jsx)("div", {
				className: "quiz-options",
				children: e.options.map((e, t) => {
					let n = r === t, a = i && e.isCorrect, s = i && n && !e.isCorrect;
					return /* @__PURE__ */ (0, M.jsxs)("button", {
						type: "button",
						className: vf("quiz-option", n && "selected", a && "correct", s && "incorrect", i && "locked"),
						onClick: () => o(t),
						disabled: i,
						children: [/* @__PURE__ */ (0, M.jsx)("span", {
							className: "quiz-option-letter",
							children: a ? /* @__PURE__ */ (0, M.jsx)(pd, { size: 14 }) : s ? /* @__PURE__ */ (0, M.jsx)(hf, { size: 14 }) : jv(t)
						}), /* @__PURE__ */ (0, M.jsx)("span", {
							className: "quiz-option-text",
							children: e.text
						})]
					}, e.text);
				})
			}),
			i && /* @__PURE__ */ (0, M.jsxs)("div", {
				className: vf("quiz-feedback", d ? "correct" : "incorrect"),
				children: [
					/* @__PURE__ */ (0, M.jsxs)("div", {
						className: "quiz-feedback-title",
						children: [d ? /* @__PURE__ */ (0, M.jsx)(vd, { size: 16 }) : /* @__PURE__ */ (0, M.jsx)(df, { size: 16 }), d ? "Correct" : "Not quite"]
					}),
					!d && /* @__PURE__ */ (0, M.jsxs)("div", {
						className: "quiz-correct-answer",
						children: [
							"Correct answer:",
							" ",
							/* @__PURE__ */ (0, M.jsx)("strong", { children: e.options.find((e) => e.isCorrect)?.text })
						]
					}),
					e.explanation && /* @__PURE__ */ (0, M.jsx)("p", {
						className: "quiz-explanation",
						children: e.explanation
					})
				]
			}),
			/* @__PURE__ */ (0, M.jsxs)("div", {
				className: "quiz-actions",
				children: [i ? /* @__PURE__ */ (0, M.jsxs)("button", {
					type: "button",
					className: "quiz-primary-button",
					onClick: c,
					children: [a ? "See Results" : "Next Question", /* @__PURE__ */ (0, M.jsx)(ad, { size: 16 })]
				}) : /* @__PURE__ */ (0, M.jsxs)("button", {
					type: "button",
					className: "quiz-primary-button",
					onClick: s,
					disabled: r === null,
					children: [/* @__PURE__ */ (0, M.jsx)(pd, { size: 16 }), "Submit Answer"]
				}), /* @__PURE__ */ (0, M.jsxs)("button", {
					type: "button",
					className: "quiz-ghost-button",
					onClick: l,
					children: [/* @__PURE__ */ (0, M.jsx)(rd, { size: 15 }), "Change activity"]
				})]
			})
		]
	});
}
function Wv({ topic: e, onBack: t }) {
	return /* @__PURE__ */ (0, M.jsxs)("div", {
		className: "quiz-status",
		children: [
			/* @__PURE__ */ (0, M.jsx)("div", {
				className: "quiz-status-icon",
				children: /* @__PURE__ */ (0, M.jsx)(Md, { size: 22 })
			}),
			/* @__PURE__ */ (0, M.jsx)("h3", {
				className: "quiz-status-title",
				children: "Building your quiz"
			}),
			/* @__PURE__ */ (0, M.jsxs)("p", {
				className: "quiz-status-text",
				children: [
					"CampusMate is preparing 5 questions on ",
					e,
					". This takes a few seconds."
				]
			}),
			/* @__PURE__ */ (0, M.jsxs)("div", {
				className: "quiz-status-pulse",
				children: [
					/* @__PURE__ */ (0, M.jsx)("span", {}),
					/* @__PURE__ */ (0, M.jsx)("span", {}),
					/* @__PURE__ */ (0, M.jsx)("span", {})
				]
			}),
			/* @__PURE__ */ (0, M.jsx)("div", {
				className: "quiz-actions quiz-actions-center",
				children: /* @__PURE__ */ (0, M.jsxs)("button", {
					type: "button",
					className: "quiz-ghost-button",
					onClick: t,
					children: [/* @__PURE__ */ (0, M.jsx)(rd, { size: 15 }), "Cancel"]
				})
			})
		]
	});
}
function Gv({ topic: e, message: t, onRetry: n, onFallback: r, onBack: i }) {
	return /* @__PURE__ */ (0, M.jsxs)("div", {
		className: "quiz-status",
		children: [
			/* @__PURE__ */ (0, M.jsx)("div", {
				className: "quiz-status-icon quiz-status-icon-error",
				children: /* @__PURE__ */ (0, M.jsx)(df, { size: 22 })
			}),
			/* @__PURE__ */ (0, M.jsx)("h3", {
				className: "quiz-status-title",
				children: "Quiz unavailable"
			}),
			/* @__PURE__ */ (0, M.jsx)("p", {
				className: "quiz-status-text",
				children: t
			}),
			/* @__PURE__ */ (0, M.jsxs)("div", {
				className: "quiz-actions quiz-actions-center",
				children: [
					/* @__PURE__ */ (0, M.jsxs)("button", {
						type: "button",
						className: "quiz-primary-button",
						onClick: n,
						children: [/* @__PURE__ */ (0, M.jsx)(Jd, { size: 16 }), "Try Again"]
					}),
					/* @__PURE__ */ (0, M.jsxs)("button", {
						type: "button",
						className: "quiz-ghost-button",
						onClick: r,
						children: [
							/* @__PURE__ */ (0, M.jsx)(Md, { size: 15 }),
							"Chat-based quiz on ",
							e
						]
					}),
					/* @__PURE__ */ (0, M.jsxs)("button", {
						type: "button",
						className: "quiz-ghost-button",
						onClick: i,
						children: [/* @__PURE__ */ (0, M.jsx)(rd, { size: 15 }), "Change activity"]
					})
				]
			})
		]
	});
}
//#endregion
//#region src/quiz/QuizFullscreen.tsx
var Kv = {
	generating: "Preparing questions",
	active: "Answering",
	results: "Results",
	error: "Unavailable"
};
function qv({ quiz: e, onRetry: t, onFallback: n, onBack: r, onExit: i }) {
	let a = e.phase === "active", o = e.phase === "results", s = a || o, c = a ? `question-${e.index}` : e.phase;
	return /* @__PURE__ */ (0, M.jsxs)(Hu.div, {
		className: "quiz-fullscreen",
		initial: {
			opacity: 0,
			scale: .985
		},
		animate: {
			opacity: 1,
			scale: 1
		},
		exit: {
			opacity: 0,
			scale: .99
		},
		transition: {
			duration: .22,
			ease: [
				.22,
				1,
				.36,
				1
			]
		},
		role: "dialog",
		"aria-label": "CampusMate quiz",
		children: [/* @__PURE__ */ (0, M.jsxs)("header", {
			className: "quiz-fullscreen-header",
			children: [/* @__PURE__ */ (0, M.jsxs)("div", {
				className: "quiz-fullscreen-brand",
				children: [/* @__PURE__ */ (0, M.jsx)("span", {
					className: "quiz-fullscreen-mark",
					children: /* @__PURE__ */ (0, M.jsx)(Md, { size: 18 })
				}), /* @__PURE__ */ (0, M.jsxs)("div", {
					className: "quiz-fullscreen-title",
					children: [/* @__PURE__ */ (0, M.jsx)("span", {
						className: "quiz-fullscreen-eyebrow",
						children: Kv[e.phase] ?? "Quiz"
					}), /* @__PURE__ */ (0, M.jsx)("h2", {
						className: "quiz-fullscreen-topic",
						children: e.topic
					})]
				})]
			}), /* @__PURE__ */ (0, M.jsxs)("div", {
				className: "quiz-fullscreen-header-right",
				children: [
					s && e.total > 0 && /* @__PURE__ */ (0, M.jsx)("div", {
						className: "quiz-steps",
						"aria-label": `${e.submittedCount} of ${e.total} answered`,
						children: Array.from({ length: e.total }, (t, n) => {
							let r = e.answers[n]?.submitted === !0, i = a && n === e.index;
							return /* @__PURE__ */ (0, M.jsx)("span", { className: vf("quiz-step", r && "done", i && "current") }, n);
						})
					}),
					/* @__PURE__ */ (0, M.jsx)("span", {
						className: "quiz-fullscreen-counter",
						children: o ? `${e.correctCount} / ${e.total}` : a ? `${e.index + 1} / ${e.total}` : e.phase === "generating" ? "…" : ""
					}),
					/* @__PURE__ */ (0, M.jsx)("button", {
						className: "icon-button quiz-fullscreen-close",
						onClick: i,
						"aria-label": "Exit quiz",
						title: "Exit quiz",
						children: /* @__PURE__ */ (0, M.jsx)(hf, { size: 18 })
					})
				]
			})]
		}), /* @__PURE__ */ (0, M.jsx)("div", {
			className: "quiz-fullscreen-body",
			children: /* @__PURE__ */ (0, M.jsx)("div", {
				className: "quiz-fullscreen-inner",
				children: /* @__PURE__ */ (0, M.jsx)(Jc, {
					initial: !1,
					children: /* @__PURE__ */ (0, M.jsx)(Hu.div, {
						initial: {
							opacity: 0,
							x: 20
						},
						animate: {
							opacity: 1,
							x: 0
						},
						exit: {
							opacity: 0,
							x: -20,
							pointerEvents: "none"
						},
						transition: {
							duration: .18,
							ease: [
								.22,
								1,
								.36,
								1
							]
						},
						children: e.phase === "generating" ? /* @__PURE__ */ (0, M.jsx)(Wv, {
							topic: e.topic,
							onBack: r
						}) : e.phase === "error" ? /* @__PURE__ */ (0, M.jsx)(Gv, {
							topic: e.topic,
							message: e.error ?? "CampusMate could not build a quiz for this topic.",
							onRetry: t,
							onFallback: n,
							onBack: r
						}) : e.phase === "results" ? /* @__PURE__ */ (0, M.jsx)(Dv, {
							topic: e.topic,
							questions: e.questions,
							answers: e.answers,
							onRetry: t,
							onBack: r
						}) : e.question ? /* @__PURE__ */ (0, M.jsx)(Uv, {
							question: e.question,
							questionNumber: e.index + 1,
							questionTotal: e.total,
							selectedIndex: e.selectedIndex,
							submitted: e.submitted,
							isLast: e.isLastQuestion,
							onSelect: e.select,
							onSubmit: e.submit,
							onNext: e.next,
							onBack: r
						}) : null
					}, c)
				})
			})
		})]
	});
}
//#endregion
//#region src/quiz/useQuizSession.ts
var Jv = 6e4, Yv = "CampusMate could not build a quiz for this topic. Please try again.", Xv = {
	phase: "idle",
	topic: "",
	questions: [],
	index: 0,
	answers: [],
	error: null,
	baseline: 0
};
function Zv(e) {
	return Array.from({ length: e }, () => ({
		selectedIndex: null,
		submitted: !1,
		correct: !1
	}));
}
function Qv(e, t) {
	for (let n = e.length - 1; n > t; --n) if (e[n]?.role === "assistant") return e[n].content;
	return null;
}
function $v(e) {
	let [t, n] = (0, y.useState)(Xv), [r, i] = (0, y.useState)([]), a = (0, y.useRef)(t);
	a.current = t;
	let o = (0, y.useRef)(e);
	o.current = e;
	let s = (0, y.useRef)(null), c = (0, y.useCallback)((e) => {
		let t = Hv(e ?? "");
		return !t || t.length === 0 ? (n((e) => ({
			...e,
			phase: "error",
			error: Yv
		})), !1) : (n((e) => ({
			...e,
			phase: "active",
			questions: t,
			answers: Zv(t.length),
			index: 0,
			error: null
		})), !0);
	}, []), l = (0, y.useCallback)((e, t) => {
		s.current = null;
		let r = Mv(e);
		i((e) => e.some((e) => e.baseline === t) ? e : [...e, {
			baseline: t,
			prompt: r
		}]), n({
			phase: "generating",
			topic: e,
			questions: [],
			index: 0,
			answers: [],
			error: null,
			baseline: t
		}), o.current(r);
	}, []), u = (0, y.useCallback)((e) => {
		let t = a.current;
		if (t.phase !== "generating") return;
		let n = Qv(e, t.baseline);
		n !== null && (s.current = n, n.includes("<<<CAMPUSMATE_QUIZ_END>>>") && c(n));
	}, [c]);
	(0, y.useEffect)(() => {
		if (t.phase !== "generating") return;
		let e = window.setTimeout(() => {
			if (a.current.phase === "generating") {
				if (s.current) {
					c(s.current);
					return;
				}
				n((e) => ({
					...e,
					phase: "error",
					error: Yv
				}));
			}
		}, Jv);
		return () => window.clearTimeout(e);
	}, [t.phase, c]);
	let d = (0, y.useCallback)((e) => {
		n((t) => {
			if (t.phase !== "active") return t;
			let n = t.answers[t.index];
			if (!n || n.submitted) return t;
			let r = [...t.answers];
			return r[t.index] = {
				...n,
				selectedIndex: e
			}, {
				...t,
				answers: r
			};
		});
	}, []), f = (0, y.useCallback)(() => {
		n((e) => {
			if (e.phase !== "active") return e;
			let t = e.answers[e.index];
			if (!t || t.submitted || t.selectedIndex === null) return e;
			let n = e.questions[e.index], r = [...e.answers];
			return r[e.index] = {
				...t,
				submitted: !0,
				correct: !!n?.options[t.selectedIndex]?.isCorrect
			}, {
				...e,
				answers: r
			};
		});
	}, []), p = (0, y.useCallback)(() => {
		n((e) => e.phase === "active" ? e.index >= e.questions.length - 1 ? {
			...e,
			phase: "results"
		} : {
			...e,
			index: e.index + 1
		} : e);
	}, []), m = (0, y.useCallback)((e) => {
		let { topic: t } = a.current;
		t && l(t, e);
	}, [l]), h = (0, y.useCallback)(() => {
		n((e) => ({
			...e,
			phase: "idle",
			questions: [],
			answers: [],
			index: 0,
			error: null
		}));
	}, []), g = (0, y.useCallback)(() => {
		s.current = null, n(Xv);
	}, []), _ = (0, y.useCallback)(() => {
		i([]);
	}, []), v = t.questions[t.index] ?? null, b = t.answers[t.index] ?? null, x = (0, y.useMemo)(() => t.answers.filter((e) => e.correct).length, [t.answers]), S = (0, y.useMemo)(() => t.answers.filter((e) => e.submitted && !e.correct).length, [t.answers]), C = x + S;
	return {
		phase: t.phase,
		topic: t.topic,
		questions: t.questions,
		answers: t.answers,
		question: v,
		index: t.index,
		total: t.questions.length,
		selectedIndex: b?.selectedIndex ?? null,
		submitted: b?.submitted ?? !1,
		submittedCount: C,
		correctCount: x,
		incorrectCount: S,
		error: t.error,
		isLastQuestion: t.index >= t.questions.length - 1,
		requests: r,
		startQuiz: l,
		sync: u,
		select: d,
		submit: f,
		next: p,
		retry: m,
		goBack: h,
		reset: g,
		clearRequests: _
	};
}
//#endregion
//#region src/quiz/filterMessages.ts
function ey(e, t, n) {
	return t.some((t) => {
		if (n !== t.baseline && n !== t.baseline + 1) return !1;
		let r = e[t.baseline];
		return r !== void 0 && r.role === "user" && r.content === t.prompt;
	});
}
function ty(e, t) {
	return t.length === 0 ? e : e.filter((n, r) => !ey(e, t, r));
}
//#endregion
//#region src/chat/conversationTitle.ts
var ny = 6e4, ry = 60 * ny, iy = 24 * ry;
function ay(e, t = 60) {
	let n = (e ?? "").replace(/\s+/g, " ").trim();
	return n.length <= t ? n : n.slice(0, t - 1).trimEnd() + "…";
}
function oy(e, t) {
	let n = t.trim().toLowerCase();
	return !n || (e ?? "").toLowerCase().includes(n);
}
function sy(e, t) {
	return t.trim() ? e.filter((e) => oy(e.title, t)) : e;
}
function cy(e, t) {
	if (!e || e <= 0) return "";
	let n = t - e;
	if (n < ny) return "now";
	if (n < ry) return `${Math.floor(n / ny)}m`;
	if (n < iy) return `${Math.floor(n / ry)}h`;
	let r = Math.floor(n / iy);
	if (r === 1) return "Yesterday";
	if (r < 7) return `${r}d`;
	let i = new Date(e);
	return i.getFullYear() === new Date(t).getFullYear() ? i.toLocaleDateString(void 0, {
		day: "numeric",
		month: "short"
	}) : i.toLocaleDateString(void 0, {
		day: "numeric",
		month: "short",
		year: "2-digit"
	});
}
//#endregion
//#region src/chat/ConversationList.tsx
function ly({ conversations: e, activeConversationId: t, search: n, now: r, locked: i, onOpen: a }) {
	return e.length === 0 ? /* @__PURE__ */ (0, M.jsx)("div", {
		className: "empty-history",
		children: n.trim() ? `No conversations match "${n.trim()}".` : "Your conversations will appear here."
	}) : /* @__PURE__ */ (0, M.jsx)("div", {
		className: "history-list",
		children: e.map((e) => {
			let n = e.id === t;
			return /* @__PURE__ */ (0, M.jsx)("div", {
				className: vf("history-row", n && "active"),
				children: /* @__PURE__ */ (0, M.jsxs)("button", {
					type: "button",
					className: vf("history-item", n && "active"),
					onClick: () => a(e.id),
					disabled: i,
					"aria-current": n ? "true" : void 0,
					title: ay(e.title, 80),
					children: [/* @__PURE__ */ (0, M.jsx)("span", {
						className: "history-item-title",
						children: ay(e.title)
					}), /* @__PURE__ */ (0, M.jsxs)("span", {
						className: "history-item-meta",
						children: [
							/* @__PURE__ */ (0, M.jsx)(Id, { size: 11 }),
							cy(e.updatedAt, r),
							e.preview ? /* @__PURE__ */ (0, M.jsx)("span", {
								className: "history-item-preview",
								children: e.preview
							}) : null
						]
					})]
				})
			}, e.id);
		})
	});
}
//#endregion
//#region src/chat/useConversations.ts
function uy({ conversations: e, activeConversationId: t, search: n, now: r, locked: i, quizActive: a, setTriggerValue: o }) {
	return {
		visibleConversations: (0, y.useMemo)(() => sy(e, n), [e, n]),
		openConversation: (0, y.useCallback)((e) => {
			!i && e && e !== t && o("open_conversation", {
				id: e,
				quizActive: a
			});
		}, [
			i,
			a,
			t,
			o
		]),
		startNewConversation: (0, y.useCallback)(() => {
			i || o("new_conversation", {
				id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
				quizActive: a
			});
		}, [
			i,
			a,
			o
		]),
		deleteConversation: (0, y.useCallback)((e) => {
			!i && e && o("delete_conversation", {
				id: e,
				quizActive: a
			});
		}, [
			i,
			a,
			o
		])
	};
}
//#endregion
//#region src/CampusMate.tsx
var dy = [
	{
		label: "AI / ML",
		prompt: "Explain Machine Learning in simple terms"
	},
	{
		label: "Python",
		prompt: "Give me a simple Python program for binary search"
	},
	{
		label: "Exams",
		prompt: "Explain the OSI model in 5 marks exam POV"
	},
	{
		label: "Projects",
		prompt: "Help me improve my CampusMate AI project"
	}
], fy = (e) => `Quiz me on ${e}. Give me one MCQ at a time, wait for my answer, then tell me whether I am correct and continue.`;
function py(e) {
	return e.split(/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?!\$)[^\n$]+?\$)/g).map((e, t) => {
		let n = e.startsWith("$$") && e.endsWith("$$") || e.startsWith("\\[") && e.endsWith("\\]");
		if (!(n || e.startsWith("$") && e.endsWith("$") && !e.startsWith("$$") || e.startsWith("\\(") && e.endsWith("\\)"))) return /* @__PURE__ */ (0, M.jsx)("span", { children: e }, t);
		let r = n ? e.slice(2, -2) : e.startsWith("$") ? e.slice(1, -1) : e.slice(2, -2);
		try {
			let e = Tv.renderToString(r.trim(), {
				displayMode: n,
				throwOnError: !1,
				strict: "ignore"
			});
			return /* @__PURE__ */ (0, M.jsx)("span", {
				className: n ? "markdown-math-display" : "markdown-math",
				dangerouslySetInnerHTML: { __html: e }
			}, t);
		} catch {
			return /* @__PURE__ */ (0, M.jsx)("span", { children: e }, t);
		}
	});
}
function my(e) {
	return e.split(/(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?!\$)[^\n$]+?\$|\*\*[\s\S]+?\*\*|\*[\s\S]+?\*|`[^`]+`)/g).map((e, t) => e.startsWith("$$") && e.endsWith("$$") || e.startsWith("\\[") && e.endsWith("\\]") || e.startsWith("\\(") && e.endsWith("\\)") || e.startsWith("$") && e.endsWith("$") && !e.startsWith("$$") ? /* @__PURE__ */ (0, M.jsx)("span", { children: py(e) }, t) : e.startsWith("**") && e.endsWith("**") && e.length > 4 ? /* @__PURE__ */ (0, M.jsx)("strong", { children: py(e.slice(2, -2)) }, t) : e.startsWith("*") && e.endsWith("*") && !e.startsWith("**") && e.length > 2 ? /* @__PURE__ */ (0, M.jsx)("em", { children: py(e.slice(1, -1)) }, t) : e.startsWith("`") && e.endsWith("`") && e.length > 2 ? /* @__PURE__ */ (0, M.jsx)("code", {
		className: "inline-code",
		children: e.slice(1, -1)
	}, t) : /* @__PURE__ */ (0, M.jsx)("span", { children: py(e) }, t));
}
function hy(e) {
	return e.split(/(```[\s\S]*?```)/g).map((e, t) => {
		if (e.startsWith("```")) {
			let n = e.replace(/^```\w*\n?/, "").replace(/```$/, "").trimEnd();
			return /* @__PURE__ */ (0, M.jsxs)("div", {
				className: "code-block-wrap",
				children: [/* @__PURE__ */ (0, M.jsxs)("div", {
					className: "code-block-header",
					children: [/* @__PURE__ */ (0, M.jsx)("span", {
						className: "code-block-label",
						children: "Code"
					}), /* @__PURE__ */ (0, M.jsx)("button", {
						type: "button",
						className: "code-copy-button",
						onClick: async (e) => {
							let t = e.currentTarget;
							try {
								await navigator.clipboard.writeText(n), t.dataset.copied = "true", window.setTimeout(() => {
									delete t.dataset.copied;
								}, 1500);
							} catch {
								delete t.dataset.copied;
							}
						},
						"aria-label": "Copy code",
						children: "Copy"
					})]
				}), /* @__PURE__ */ (0, M.jsx)("pre", {
					className: "code-block",
					children: /* @__PURE__ */ (0, M.jsx)("code", { children: n })
				})]
			}, t);
		}
		let n = e.split("\n");
		return /* @__PURE__ */ (0, M.jsx)("span", { children: n.map((e, t) => {
			let r = e.trim();
			if (r.startsWith("- ") || r.startsWith("* ")) return /* @__PURE__ */ (0, M.jsxs)("span", {
				className: "markdown-list-item",
				children: [
					/* @__PURE__ */ (0, M.jsx)("span", {
						className: "markdown-bullet",
						children: "•"
					}),
					my(r.slice(2)),
					t < n.length - 1 && /* @__PURE__ */ (0, M.jsx)("br", {})
				]
			}, t);
			let i = r.match(/^(\d+)\.\s+(.*)$/);
			return i ? /* @__PURE__ */ (0, M.jsxs)("span", {
				className: "markdown-list-item",
				children: [
					/* @__PURE__ */ (0, M.jsxs)("span", {
						className: "markdown-number",
						children: [i[1], "."]
					}),
					my(i[2]),
					t < n.length - 1 && /* @__PURE__ */ (0, M.jsx)("br", {})
				]
			}, t) : r.startsWith("### ") ? /* @__PURE__ */ (0, M.jsxs)("span", {
				className: "markdown-heading markdown-heading-3",
				children: [/* @__PURE__ */ (0, M.jsx)("strong", { children: my(r.slice(4)) }), t < n.length - 1 && /* @__PURE__ */ (0, M.jsx)("br", {})]
			}, t) : r.startsWith("## ") ? /* @__PURE__ */ (0, M.jsxs)("span", {
				className: "markdown-heading markdown-heading-2",
				children: [/* @__PURE__ */ (0, M.jsx)("strong", { children: my(r.slice(3)) }), t < n.length - 1 && /* @__PURE__ */ (0, M.jsx)("br", {})]
			}, t) : r.startsWith("# ") ? /* @__PURE__ */ (0, M.jsxs)("span", {
				className: "markdown-heading markdown-heading-1",
				children: [/* @__PURE__ */ (0, M.jsx)("strong", { children: my(r.slice(2)) }), t < n.length - 1 && /* @__PURE__ */ (0, M.jsx)("br", {})]
			}, t) : /* @__PURE__ */ (0, M.jsxs)("span", { children: [my(e), t < n.length - 1 && /* @__PURE__ */ (0, M.jsx)("br", {})] }, t);
		}) }, t);
	});
}
var gy = 300, _y = /* @__PURE__ */ new Map();
function vy(e) {
	let t = _y.get(e);
	if (t) return t;
	let n = hy(e);
	if (_y.set(e, n), _y.size > gy) {
		let e = _y.keys().next().value;
		e !== void 0 && _y.delete(e);
	}
	return n;
}
var yy = ({ messages: e, profileName: t, college: n, modelName: r, conversations: i, activeConversationId: a, pending: o, setStateValue: s, setTriggerValue: c }) => {
	let [l, u] = (0, y.useState)(!0), [d, f] = (0, y.useState)("dark"), [p, m] = (0, y.useState)(""), [h, g] = (0, y.useState)(null), [_, v] = (0, y.useState)(!1), [b, x] = (0, y.useState)(""), [S, C] = (0, y.useState)(!1), [ee, w] = (0, y.useState)(!1), [T, E] = (0, y.useState)(null), [te, ne] = (0, y.useState)(!1), [re, ie] = (0, y.useState)(""), [ae, oe] = (0, y.useState)(null), [se, ce] = (0, y.useState)(null), [le, ue] = (0, y.useState)(!1), [de, fe] = (0, y.useState)(!1), [pe, me] = (0, y.useState)(() => Date.now()), he = (0, y.useRef)(null), ge = (0, y.useRef)(null), _e = (0, y.useRef)(null), ve = (0, y.useRef)(null), ye = (0, y.useRef)(null), be = (0, y.useRef)(a);
	be.current = a;
	let xe = o || le, Se = (0, y.useRef)(!1);
	o && (Se.current = !0), (0, y.useEffect)(() => {
		if (!le) {
			Se.current = !1;
			return;
		}
		if (o) return;
		let t = e[e.length - 1]?.role === "assistant";
		(Se.current || t) && (Se.current = !1, ue(!1));
	}, [
		le,
		o,
		e
	]);
	let Ce = (e) => {
		let t = Array.from(e.clipboardData.items).find((e) => e.kind === "file");
		if (!t) return;
		let n = t.getAsFile();
		if (!n) return;
		if (e.preventDefault(), n.size > 5242880) {
			window.alert("Please choose a file smaller than 5 MB.");
			return;
		}
		let r = n.name.toLowerCase(), i = n.type === "application/pdf" || r.endsWith(".pdf"), a = n.type === "text/plain" || r.endsWith(".txt"), o = n.type === "image/jpeg" || r.endsWith(".jpg") || r.endsWith(".jpeg"), l = n.type === "image/png" || r.endsWith(".png"), u = n.type === "image/webp" || r.endsWith(".webp");
		if (!i && !a && !(o || l || u)) {
			window.alert("Please paste a PDF, TXT, JPG, PNG, or WEBP file.");
			return;
		}
		let d = new FileReader();
		d.onload = () => {
			let e = d.result;
			if (typeof e != "string") return;
			let t = {
				id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
				name: n.name || "Pasted file",
				data: e,
				type: n.type || (i ? "application/pdf" : a ? "text/plain" : o ? "image/jpeg" : l ? "image/png" : "image/webp")
			};
			g({
				name: t.name,
				data: t.data,
				type: t.type,
				size: n.size
			}), s("uploaded_file", t), c("file_uploaded", t), v(!1), setTimeout(() => ge.current?.focus(), 0);
		}, d.readAsDataURL(n);
	}, D = (e) => {
		let t = e.trim();
		!t && !h || xe || (m(""), ue(!0), c("submitted_prompt", {
			id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
			text: t,
			file_name: h?.name ?? null,
			file_data: h?.data ?? null,
			file_type: h?.type ?? null,
			file_size: h?.size ?? null
		}), g(null), s("uploaded_file", null));
	}, O = $v(D), we = O.phase !== "idle", Te = (0, y.useMemo)(() => {
		let t = [];
		return e.forEach((n, r) => {
			(e[r]?.kind === "quiz_internal" || ey(e, O.requests, r)) && t.push(r);
		}), t;
	}, [e, O.requests]), Ee = xe || we, { visibleConversations: De, openConversation: Oe, startNewConversation: ke, deleteConversation: Ae } = uy({
		conversations: i,
		activeConversationId: a,
		search: b,
		now: pe,
		locked: Ee,
		quizActive: we,
		setTriggerValue: c
	});
	(0, y.useEffect)(() => {
		he.current?.scrollIntoView({ behavior: "smooth" });
	}, [e.length]), (0, y.useEffect)(() => {
		if (!xe) return;
		let e = window.setInterval(() => me(Date.now()), 3e4);
		return () => window.clearInterval(e);
	}, [xe]);
	let je = (0, y.useRef)(null);
	(0, y.useEffect)(() => {
		if (xe) return;
		let t = e[e.length - 1];
		t && t.role === "assistant" && t.content.trim() && je.current !== t.content && (je.current = t.content, c("persist_signal", {
			id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
			quizInternalIndices: Te
		}));
	}, [
		xe,
		e,
		Te,
		c
	]);
	let Me = (0, y.useRef)("");
	(0, y.useEffect)(() => {
		let e = O.requests.map((e) => e.baseline).join(",");
		e && e !== Me.current && (Me.current = e, c("quiz_context", {
			id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
			baselines: O.requests.map((e) => e.baseline)
		}));
	}, [O.requests, c]), (0, y.useEffect)(() => {
		T && p && !p.startsWith(`${T}: `) && m(`${T}: ${p}`);
	}, [T]);
	let Ne = (e) => {
		let t = e.target.files?.[0];
		if (!t) return;
		if (t.size > 5242880) {
			window.alert("Please choose a file smaller than 5 MB."), e.target.value = "";
			return;
		}
		let n = t.name.toLowerCase(), r = t.type === "application/pdf" || n.endsWith(".pdf"), i = t.type === "text/plain" || n.endsWith(".txt"), a = t.type === "image/jpeg" || n.endsWith(".jpg") || n.endsWith(".jpeg"), o = t.type === "image/png" || n.endsWith(".png"), l = t.type === "image/webp" || n.endsWith(".webp");
		if (!r && !i && !(a || o || l)) {
			window.alert("Please choose a PDF, TXT, JPG, PNG, or WEBP file."), e.target.value = "";
			return;
		}
		let u = new FileReader();
		u.onload = () => {
			let e = u.result;
			if (typeof e != "string") return;
			let n = {
				id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
				name: t.name,
				data: e,
				type: t.type || (r ? "application/pdf" : i ? "text/plain" : a ? "image/jpeg" : o ? "image/png" : "image/webp")
			};
			g({
				name: n.name,
				data: n.data,
				type: n.type,
				size: t.size
			}), s("uploaded_file", n), c("file_uploaded", n);
		}, u.readAsDataURL(t), e.target.value = "", window.setTimeout(() => {
			ge.current?.focus();
		}, 0);
	}, Pe = (e) => {
		e.preventDefault(), D(p);
	}, Fe = () => {
		m(""), x(""), E(null), g(null), O.clearRequests();
		let e = be.current;
		if (e) {
			Ae(e);
			return;
		}
		c("clear_requested", `${Date.now()}-${Math.random().toString(36).slice(2)}`);
	}, Ie = async (e, t) => {
		try {
			await navigator.clipboard.writeText(e), ce(t), window.setTimeout(() => ce(null), 1400);
		} catch {
			ce(null);
		}
	}, Le = (t) => {
		let n = [...e.slice(0, t)].reverse().find((e) => e.role === "user");
		n && D(n.content);
	}, Re = (0, y.useMemo)(() => ty(e.filter((e) => e.kind !== "quiz_internal"), O.requests), [e, O.requests]);
	(0, y.useEffect)(() => {
		O.sync(e);
	}, [e, O.sync]);
	let ze = () => {
		ne(!1), oe(null), O.reset();
	}, Be = () => {
		O.topic && ie(O.topic), O.goBack();
	}, Ve = () => {
		let t = re.trim();
		if (!t || !ae || xe) return;
		let n = ae, r = {
			Learn: `Teach me ${t} step-by-step in simple terms. Explain the concepts clearly and give examples.`,
			Practice: `Help me practice ${t}. Give me questions one at a time and wait for my answer before continuing.`,
			Quiz: fy(t),
			Revise: `Help me revise ${t}. Give me concise revision notes with key points, important terms, and exam-focused information.`
		};
		if (n === "Quiz") {
			O.startQuiz(t, e.length);
			return;
		}
		ne(!1), ie(""), oe(null), D(r[n]);
	}, He = () => {
		let e = O.topic || re.trim();
		O.reset(), ne(!1), oe(null), D(fy(e));
	}, Ue = (e) => {
		E(e), m(`${e}: `);
	}, We = () => {
		let e = d === "dark" ? "light" : "dark";
		f(e), s("theme", e);
	};
	return /* @__PURE__ */ (0, M.jsxs)("div", {
		className: vf("campusmate-shell", d),
		children: [
			/* @__PURE__ */ (0, M.jsxs)("aside", {
				className: vf("sidebar", !l && "sidebar-collapsed"),
				children: [
					/* @__PURE__ */ (0, M.jsxs)("div", {
						className: "sidebar-top",
						children: [
							/* @__PURE__ */ (0, M.jsx)("div", {
								className: "brand-mark",
								children: /* @__PURE__ */ (0, M.jsx)(Od, { size: 18 })
							}),
							l && /* @__PURE__ */ (0, M.jsxs)("div", {
								className: "brand-copy",
								children: [/* @__PURE__ */ (0, M.jsx)("strong", { children: "CampusMate" }), /* @__PURE__ */ (0, M.jsx)("span", { children: "AI study companion" })]
							}),
							/* @__PURE__ */ (0, M.jsx)("button", {
								className: "icon-button sidebar-toggle",
								onClick: () => u(!l),
								"aria-label": "Toggle sidebar",
								children: l ? /* @__PURE__ */ (0, M.jsx)(md, { size: 17 }) : /* @__PURE__ */ (0, M.jsx)(gd, { size: 17 })
							})
						]
					}),
					/* @__PURE__ */ (0, M.jsxs)("button", {
						className: vf("new-chat", !l && "icon-only"),
						onClick: ke,
						disabled: Ee,
						children: [/* @__PURE__ */ (0, M.jsx)(Kd, { size: 17 }), l && /* @__PURE__ */ (0, M.jsx)("span", { children: "New chat" })]
					}),
					l && /* @__PURE__ */ (0, M.jsxs)(M.Fragment, { children: [
						/* @__PURE__ */ (0, M.jsxs)("div", {
							className: "search-box",
							children: [
								/* @__PURE__ */ (0, M.jsx)(Xd, { size: 15 }),
								/* @__PURE__ */ (0, M.jsx)("input", {
									value: b,
									onChange: (e) => x(e.target.value),
									placeholder: "Search conversations",
									"aria-label": "Search conversations by title"
								}),
								/* @__PURE__ */ (0, M.jsx)("span", { children: "Ctrl+K" })
							]
						}),
						/* @__PURE__ */ (0, M.jsxs)("div", {
							className: "side-section",
							children: [
								/* @__PURE__ */ (0, M.jsx)("div", {
									className: "section-label",
									children: "Quick modes"
								}),
								/* @__PURE__ */ (0, M.jsxs)("button", {
									className: vf("side-link", "study-mode-link", te && "active"),
									onClick: () => ne(!0),
									children: [/* @__PURE__ */ (0, M.jsx)(Od, { size: 16 }), /* @__PURE__ */ (0, M.jsx)("span", { children: "Study Mode" })]
								}),
								[
									[nf, "AI / ML"],
									[sd, "Exam mode"],
									[_f, "Viva mode"],
									[wd, "Projects"]
								].map(([e, t]) => /* @__PURE__ */ (0, M.jsxs)("button", {
									className: vf("side-link", T === t && "active"),
									onClick: () => Ue(t),
									children: [/* @__PURE__ */ (0, M.jsx)(e, { size: 16 }), /* @__PURE__ */ (0, M.jsx)("span", { children: t })]
								}, t))
							]
						}),
						/* @__PURE__ */ (0, M.jsxs)("div", {
							className: "side-section history-section",
							children: [/* @__PURE__ */ (0, M.jsx)("div", {
								className: "section-label",
								children: "Conversations"
							}), /* @__PURE__ */ (0, M.jsx)(ly, {
								conversations: De,
								activeConversationId: a,
								search: b,
								now: pe,
								locked: Ee,
								onOpen: Oe
							})]
						}),
						/* @__PURE__ */ (0, M.jsxs)("div", {
							className: "sidebar-bottom",
							children: [
								/* @__PURE__ */ (0, M.jsxs)("button", {
									className: "profile-card profile-button",
									onClick: () => w(!0),
									children: [/* @__PURE__ */ (0, M.jsx)("div", {
										className: "avatar",
										children: /* @__PURE__ */ (0, M.jsx)(bd, { size: 18 })
									}), /* @__PURE__ */ (0, M.jsxs)("div", {
										className: "profile-copy",
										children: [/* @__PURE__ */ (0, M.jsx)("strong", { children: t }), /* @__PURE__ */ (0, M.jsx)("span", { children: n })]
									})]
								}),
								de ? /* @__PURE__ */ (0, M.jsxs)("div", {
									className: "clear-confirm",
									children: [/* @__PURE__ */ (0, M.jsx)("p", { children: "Delete this conversation? This cannot be undone." }), /* @__PURE__ */ (0, M.jsxs)("div", {
										className: "clear-confirm-actions",
										children: [/* @__PURE__ */ (0, M.jsx)("button", {
											className: "clear-confirm-cancel",
											onClick: () => fe(!1),
											children: "Cancel"
										}), /* @__PURE__ */ (0, M.jsx)("button", {
											className: "clear-confirm-accept",
											onClick: () => {
												fe(!1), Fe();
											},
											children: "Delete"
										})]
									})]
								}) : /* @__PURE__ */ (0, M.jsxs)("button", {
									className: "side-link",
									onClick: () => fe(!0),
									disabled: Ee,
									children: [/* @__PURE__ */ (0, M.jsx)(lf, { size: 16 }), /* @__PURE__ */ (0, M.jsx)("span", { children: "Clear chat" })]
								}),
								/* @__PURE__ */ (0, M.jsxs)("button", {
									className: "side-link",
									onClick: () => C(!0),
									children: [/* @__PURE__ */ (0, M.jsx)(ef, { size: 16 }), /* @__PURE__ */ (0, M.jsx)("span", { children: "Settings" })]
								})
							]
						})
					] })
				]
			}),
			/* @__PURE__ */ (0, M.jsx)(Jc, { children: te && O.phase === "idle" && /* @__PURE__ */ (0, M.jsx)(Hu.div, {
				className: "settings-overlay",
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				onClick: ze,
				children: /* @__PURE__ */ (0, M.jsxs)(Hu.div, {
					className: "settings-panel study-mode-panel",
					initial: {
						opacity: 0,
						x: 30,
						scale: .98
					},
					animate: {
						opacity: 1,
						x: 0,
						scale: 1
					},
					exit: {
						opacity: 0,
						x: 30,
						scale: .98
					},
					transition: { duration: .2 },
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, M.jsxs)("div", {
						className: "settings-header",
						children: [/* @__PURE__ */ (0, M.jsxs)("div", { children: [/* @__PURE__ */ (0, M.jsxs)("div", {
							className: "settings-title-row",
							children: [/* @__PURE__ */ (0, M.jsx)(Od, { size: 20 }), /* @__PURE__ */ (0, M.jsx)("h2", { children: "Study Mode" })]
						}), /* @__PURE__ */ (0, M.jsx)("p", { children: "Choose a topic and how you want to study it." })] }), /* @__PURE__ */ (0, M.jsx)("button", {
							className: "icon-button",
							onClick: ze,
							"aria-label": "Close Study Mode",
							children: /* @__PURE__ */ (0, M.jsx)(hf, { size: 18 })
						})]
					}), /* @__PURE__ */ (0, M.jsx)("div", {
						className: "study-mode-content",
						children: /* @__PURE__ */ (0, M.jsxs)(M.Fragment, { children: [
							/* @__PURE__ */ (0, M.jsxs)("div", {
								className: "study-mode-field",
								children: [/* @__PURE__ */ (0, M.jsx)("label", {
									htmlFor: "study-topic",
									children: "What do you want to study?"
								}), /* @__PURE__ */ (0, M.jsx)("input", {
									id: "study-topic",
									className: "study-topic-input",
									value: re,
									onChange: (e) => ie(e.target.value),
									placeholder: "e.g. Decision Trees, OSI Model, Python...",
									autoFocus: !0
								})]
							}),
							/* @__PURE__ */ (0, M.jsxs)("div", {
								className: "study-mode-field",
								children: [/* @__PURE__ */ (0, M.jsx)("label", { children: "Choose your activity" }), /* @__PURE__ */ (0, M.jsx)("div", {
									className: "study-activity-grid",
									children: [
										[
											sd,
											"Learn",
											"Understand the topic"
										],
										[
											Wd,
											"Practice",
											"Practice questions"
										],
										[
											Md,
											"Quiz",
											"Test your knowledge"
										],
										[
											Jd,
											"Revise",
											"Quick revision"
										]
									].map(([e, t, n]) => /* @__PURE__ */ (0, M.jsxs)("button", {
										type: "button",
										className: vf("study-activity-card", ae === t && "active"),
										onClick: () => oe(t),
										children: [
											/* @__PURE__ */ (0, M.jsx)("span", {
												className: "study-activity-icon",
												children: /* @__PURE__ */ (0, M.jsx)(e, { size: 20 })
											}),
											/* @__PURE__ */ (0, M.jsx)("strong", { children: t }),
											/* @__PURE__ */ (0, M.jsx)("span", { children: n })
										]
									}, t))
								})]
							}),
							/* @__PURE__ */ (0, M.jsxs)("button", {
								type: "button",
								className: "study-start-button",
								disabled: !re.trim() || !ae || xe,
								onClick: Ve,
								children: [/* @__PURE__ */ (0, M.jsx)(Od, { size: 17 }), "Start Study Session"]
							})
						] })
					})]
				})
			}) }),
			/* @__PURE__ */ (0, M.jsx)(Jc, { children: te && O.phase !== "idle" && /* @__PURE__ */ (0, M.jsx)(qv, {
				quiz: O,
				onRetry: () => O.retry(e.length),
				onFallback: He,
				onBack: Be,
				onExit: ze
			}) }),
			/* @__PURE__ */ (0, M.jsx)(Jc, { children: S && /* @__PURE__ */ (0, M.jsx)(Hu.div, {
				className: "settings-overlay",
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				onClick: () => C(!1),
				children: /* @__PURE__ */ (0, M.jsxs)(Hu.div, {
					className: "settings-panel",
					initial: {
						opacity: 0,
						x: 30,
						scale: .98
					},
					animate: {
						opacity: 1,
						x: 0,
						scale: 1
					},
					exit: {
						opacity: 0,
						x: 30,
						scale: .98
					},
					transition: { duration: .2 },
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ (0, M.jsxs)("div", {
							className: "settings-header",
							children: [/* @__PURE__ */ (0, M.jsxs)("div", { children: [/* @__PURE__ */ (0, M.jsxs)("div", {
								className: "settings-title-row",
								children: [/* @__PURE__ */ (0, M.jsx)(ef, { size: 20 }), /* @__PURE__ */ (0, M.jsx)("h2", { children: "Settings" })]
							}), /* @__PURE__ */ (0, M.jsx)("p", { children: "Customize your CampusMate experience." })] }), /* @__PURE__ */ (0, M.jsx)("button", {
								className: "icon-button",
								onClick: () => C(!1),
								"aria-label": "Close settings",
								children: /* @__PURE__ */ (0, M.jsx)(hf, { size: 18 })
							})]
						}),
						/* @__PURE__ */ (0, M.jsxs)("div", {
							className: "settings-section",
							children: [/* @__PURE__ */ (0, M.jsx)("div", {
								className: "settings-label",
								children: "Appearance"
							}), /* @__PURE__ */ (0, M.jsxs)("button", {
								className: "settings-option",
								onClick: We,
								children: [/* @__PURE__ */ (0, M.jsxs)("div", {
									className: "settings-option-info",
									children: [/* @__PURE__ */ (0, M.jsx)("strong", { children: "Theme" }), /* @__PURE__ */ (0, M.jsx)("span", { children: d === "dark" ? "Dark mode" : "Light mode" })]
								}), /* @__PURE__ */ (0, M.jsx)("div", {
									className: "settings-option-icon",
									children: d === "dark" ? /* @__PURE__ */ (0, M.jsx)(Rd, { size: 18 }) : /* @__PURE__ */ (0, M.jsx)(af, { size: 18 })
								})]
							})]
						}),
						/* @__PURE__ */ (0, M.jsxs)("div", {
							className: "settings-section",
							children: [/* @__PURE__ */ (0, M.jsx)("div", {
								className: "settings-label",
								children: "AI MODEL"
							}), /* @__PURE__ */ (0, M.jsxs)("div", {
								className: "settings-option",
								children: [/* @__PURE__ */ (0, M.jsxs)("div", {
									className: "settings-option-info",
									children: [/* @__PURE__ */ (0, M.jsx)("strong", { children: "Current model" }), /* @__PURE__ */ (0, M.jsx)("span", { children: r })]
								}), /* @__PURE__ */ (0, M.jsx)("div", {
									className: "settings-option-icon",
									children: /* @__PURE__ */ (0, M.jsx)(ld, { size: 18 })
								})]
							})]
						}),
						/* @__PURE__ */ (0, M.jsxs)("div", {
							className: "settings-section",
							children: [/* @__PURE__ */ (0, M.jsx)("div", {
								className: "settings-label",
								children: "PROFILE"
							}), /* @__PURE__ */ (0, M.jsxs)("div", {
								className: "settings-option",
								children: [/* @__PURE__ */ (0, M.jsxs)("div", {
									className: "settings-option-info",
									children: [/* @__PURE__ */ (0, M.jsx)("strong", { children: t }), /* @__PURE__ */ (0, M.jsx)("span", { children: n })]
								}), /* @__PURE__ */ (0, M.jsx)("div", {
									className: "settings-option-icon",
									children: /* @__PURE__ */ (0, M.jsx)(bd, { size: 18 })
								})]
							})]
						}),
						/* @__PURE__ */ (0, M.jsxs)("div", {
							className: "settings-section",
							children: [/* @__PURE__ */ (0, M.jsx)("div", {
								className: "settings-label",
								children: "ABOUT"
							}), /* @__PURE__ */ (0, M.jsxs)("div", {
								className: "settings-about",
								children: [/* @__PURE__ */ (0, M.jsx)("div", {
									className: "settings-about-icon",
									children: /* @__PURE__ */ (0, M.jsx)(Od, { size: 20 })
								}), /* @__PURE__ */ (0, M.jsxs)("div", { children: [/* @__PURE__ */ (0, M.jsx)("strong", { children: "CampusMate AI" }), /* @__PURE__ */ (0, M.jsx)("span", { children: "Your personal college AI study companion." })] })]
							})]
						})
					]
				})
			}) }),
			/* @__PURE__ */ (0, M.jsx)(Jc, { children: ee && /* @__PURE__ */ (0, M.jsx)(Hu.div, {
				className: "settings-overlay",
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				onClick: () => w(!1),
				children: /* @__PURE__ */ (0, M.jsxs)(Hu.div, {
					className: "settings-panel profile-panel",
					initial: {
						opacity: 0,
						x: 30,
						scale: .98
					},
					animate: {
						opacity: 1,
						x: 0,
						scale: 1
					},
					exit: {
						opacity: 0,
						x: 30,
						scale: .98
					},
					transition: { duration: .2 },
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ (0, M.jsxs)("div", {
						className: "settings-header",
						children: [/* @__PURE__ */ (0, M.jsxs)("div", { children: [/* @__PURE__ */ (0, M.jsxs)("div", {
							className: "settings-title-row",
							children: [/* @__PURE__ */ (0, M.jsx)(bd, { size: 20 }), /* @__PURE__ */ (0, M.jsx)("h2", { children: "Profile" })]
						}), /* @__PURE__ */ (0, M.jsx)("p", { children: "Your CampusMate student profile." })] }), /* @__PURE__ */ (0, M.jsx)("button", {
							className: "icon-button",
							onClick: () => w(!1),
							"aria-label": "Close profile",
							children: /* @__PURE__ */ (0, M.jsx)(hf, { size: 18 })
						})]
					}), /* @__PURE__ */ (0, M.jsxs)("div", {
						className: "profile-details",
						children: [
							/* @__PURE__ */ (0, M.jsxs)("div", {
								className: "profile-hero",
								children: [/* @__PURE__ */ (0, M.jsx)("div", {
									className: "profile-large-avatar",
									children: "S"
								}), /* @__PURE__ */ (0, M.jsxs)("div", { children: [/* @__PURE__ */ (0, M.jsx)("h3", { children: "Syed Sufiyaan" }), /* @__PURE__ */ (0, M.jsx)("p", { children: "Computer Science Student · AI/ML Enthusiast" })] })]
							}),
							/* @__PURE__ */ (0, M.jsxs)("div", {
								className: "profile-grid",
								children: [
									/* @__PURE__ */ (0, M.jsxs)("div", {
										className: "profile-info-card",
										children: [/* @__PURE__ */ (0, M.jsx)("span", {
											className: "profile-info-label",
											children: "College"
										}), /* @__PURE__ */ (0, M.jsx)("strong", { children: "M.S. Ramaiah" })]
									}),
									/* @__PURE__ */ (0, M.jsxs)("div", {
										className: "profile-info-card",
										children: [/* @__PURE__ */ (0, M.jsx)("span", {
											className: "profile-info-label",
											children: "Course"
										}), /* @__PURE__ */ (0, M.jsx)("strong", { children: "Diploma in Computer Science" })]
									}),
									/* @__PURE__ */ (0, M.jsxs)("div", {
										className: "profile-info-card",
										children: [/* @__PURE__ */ (0, M.jsx)("span", {
											className: "profile-info-label",
											children: "Year"
										}), /* @__PURE__ */ (0, M.jsx)("strong", { children: "3rd Year" })]
									}),
									/* @__PURE__ */ (0, M.jsxs)("div", {
										className: "profile-info-card",
										children: [/* @__PURE__ */ (0, M.jsx)("span", {
											className: "profile-info-label",
											children: "Graduation"
										}), /* @__PURE__ */ (0, M.jsx)("strong", { children: "2027" })]
									}),
									/* @__PURE__ */ (0, M.jsxs)("div", {
										className: "profile-info-card",
										children: [/* @__PURE__ */ (0, M.jsx)("span", {
											className: "profile-info-label",
											children: "CGPA"
										}), /* @__PURE__ */ (0, M.jsx)("strong", { children: "8.43" })]
									}),
									/* @__PURE__ */ (0, M.jsxs)("div", {
										className: "profile-info-card",
										children: [/* @__PURE__ */ (0, M.jsx)("span", {
											className: "profile-info-label",
											children: "Career Goal"
										}), /* @__PURE__ */ (0, M.jsx)("strong", { children: "AI/ML Engineer" })]
									})
								]
							}),
							/* @__PURE__ */ (0, M.jsxs)("div", {
								className: "profile-section",
								children: [/* @__PURE__ */ (0, M.jsx)("span", {
									className: "profile-section-title",
									children: "Skills"
								}), /* @__PURE__ */ (0, M.jsxs)("div", {
									className: "profile-tags",
									children: [
										/* @__PURE__ */ (0, M.jsx)("span", { children: "Python" }),
										/* @__PURE__ */ (0, M.jsx)("span", { children: "HTML" }),
										/* @__PURE__ */ (0, M.jsx)("span", { children: "MySQL" }),
										/* @__PURE__ */ (0, M.jsx)("span", { children: "Jupyter Notebook" }),
										/* @__PURE__ */ (0, M.jsx)("span", { children: "Google Colab" })
									]
								})]
							}),
							/* @__PURE__ */ (0, M.jsxs)("div", {
								className: "profile-section",
								children: [
									/* @__PURE__ */ (0, M.jsx)("span", {
										className: "profile-section-title",
										children: "Projects"
									}),
									/* @__PURE__ */ (0, M.jsxs)("div", {
										className: "profile-project",
										children: [/* @__PURE__ */ (0, M.jsx)("strong", { children: "CampusMate AI" }), /* @__PURE__ */ (0, M.jsx)("span", { children: "College assistant & study buddy" })]
									}),
									/* @__PURE__ */ (0, M.jsxs)("div", {
										className: "profile-project",
										children: [/* @__PURE__ */ (0, M.jsx)("strong", { children: "Lyrics Sync" }), /* @__PURE__ */ (0, M.jsx)("span", { children: "Python-based synchronized lyrics project" })]
									})
								]
							}),
							/* @__PURE__ */ (0, M.jsxs)("div", {
								className: "profile-links",
								children: [/* @__PURE__ */ (0, M.jsx)("a", {
									href: "https://github.com/syed-sufiyaan1207",
									target: "_blank",
									rel: "noreferrer",
									className: "profile-link",
									children: "GitHub ↗"
								}), /* @__PURE__ */ (0, M.jsx)("a", {
									href: "https://linkedin.com/in/syed-sufiyaan-609ab6436",
									target: "_blank",
									rel: "noreferrer",
									className: "profile-link",
									children: "LinkedIn ↗"
								})]
							})
						]
					})]
				})
			}) }),
			/* @__PURE__ */ (0, M.jsxs)("main", {
				className: "main-panel",
				children: [
					/* @__PURE__ */ (0, M.jsxs)("header", {
						className: "topbar",
						children: [/* @__PURE__ */ (0, M.jsxs)("div", {
							className: "topbar-left",
							children: [
								/* @__PURE__ */ (0, M.jsx)("button", {
									className: "icon-button mobile-menu",
									onClick: () => u(!l),
									"aria-label": "Open menu",
									children: /* @__PURE__ */ (0, M.jsx)(Pd, { size: 18 })
								}),
								/* @__PURE__ */ (0, M.jsx)("div", { className: "status-dot" }),
								/* @__PURE__ */ (0, M.jsx)("span", { children: "CampusMate AI" }),
								/* @__PURE__ */ (0, M.jsx)("span", {
									className: "model-pill",
									children: r
								})
							]
						}), /* @__PURE__ */ (0, M.jsxs)("div", {
							className: "topbar-actions",
							children: [/* @__PURE__ */ (0, M.jsx)("button", {
								className: "icon-button",
								onClick: We,
								"aria-label": "Toggle theme",
								children: d === "dark" ? /* @__PURE__ */ (0, M.jsx)(af, { size: 17 }) : /* @__PURE__ */ (0, M.jsx)(Rd, { size: 17 })
							}), /* @__PURE__ */ (0, M.jsxs)("button", {
								className: "profile-pill",
								onClick: () => w(!0),
								children: [/* @__PURE__ */ (0, M.jsx)("span", {
									className: "mini-avatar",
									children: "S"
								}), t]
							})]
						})]
					}),
					/* @__PURE__ */ (0, M.jsx)("section", {
						className: "chat-area",
						"aria-live": "polite",
						children: Re.length === 0 ? /* @__PURE__ */ (0, M.jsxs)(Hu.div, {
							className: "welcome",
							initial: {
								opacity: 0,
								y: 14
							},
							animate: {
								opacity: 1,
								y: 0
							},
							transition: { duration: .45 },
							children: [
								/* @__PURE__ */ (0, M.jsx)("div", {
									className: "hero-orb",
									children: /* @__PURE__ */ (0, M.jsx)(ld, { size: 30 })
								}),
								/* @__PURE__ */ (0, M.jsxs)("div", {
									className: "eyebrow",
									children: [/* @__PURE__ */ (0, M.jsx)(nf, { size: 13 }), "COLLEGE × AI"]
								}),
								/* @__PURE__ */ (0, M.jsxs)("h1", { children: [
									"What are we building",
									/* @__PURE__ */ (0, M.jsx)("br", {}),
									/* @__PURE__ */ (0, M.jsx)("em", { children: "today, Sufi?" })
								] }),
								/* @__PURE__ */ (0, M.jsx)("p", { children: "Your study buddy for code, exams, projects, AI/ML and everything CS." }),
								/* @__PURE__ */ (0, M.jsx)("div", {
									className: "example-grid",
									children: dy.map((e) => /* @__PURE__ */ (0, M.jsxs)("button", {
										className: "example-card",
										onClick: () => D(e.prompt),
										disabled: xe,
										children: [
											/* @__PURE__ */ (0, M.jsx)("span", {
												className: "example-label",
												children: e.label
											}),
											/* @__PURE__ */ (0, M.jsx)("span", { children: e.prompt }),
											/* @__PURE__ */ (0, M.jsx)(gd, { size: 15 })
										]
									}, e.label))
								})
							]
						}) : /* @__PURE__ */ (0, M.jsxs)("div", {
							className: "messages-wrap",
							children: [
								/* @__PURE__ */ (0, M.jsx)(Jc, {
									initial: !1,
									children: Re.map((e, n) => /* @__PURE__ */ (0, M.jsxs)(Hu.div, {
										className: vf("message-row", e.role),
										initial: {
											opacity: 0,
											y: 8
										},
										animate: {
											opacity: 1,
											y: 0
										},
										transition: { duration: .22 },
										children: [/* @__PURE__ */ (0, M.jsx)("div", {
											className: vf("message-avatar", e.role === "assistant" ? "ai" : "user"),
											children: e.role === "assistant" ? /* @__PURE__ */ (0, M.jsx)(nf, { size: 15 }) : "S"
										}), /* @__PURE__ */ (0, M.jsxs)("div", {
											className: "message-content",
											children: [
												/* @__PURE__ */ (0, M.jsx)("div", {
													className: "message-meta",
													children: e.role === "assistant" ? "CampusMate" : t
												}),
												/* @__PURE__ */ (0, M.jsx)("div", {
													className: "message-text",
													children: vy(e.content)
												}),
												e.role === "assistant" && /* @__PURE__ */ (0, M.jsxs)("div", {
													className: "message-actions",
													children: [/* @__PURE__ */ (0, M.jsxs)("button", {
														onClick: () => Ie(e.content, n),
														children: [/* @__PURE__ */ (0, M.jsx)(Ed, { size: 13 }), se === n ? "Copied" : "Copy"]
													}), /* @__PURE__ */ (0, M.jsxs)("button", {
														onClick: () => Le(n),
														disabled: xe,
														children: [/* @__PURE__ */ (0, M.jsx)(_f, { size: 13 }), "Regenerate"]
													})]
												})
											]
										})]
									}, e.id ?? `legacy-${n}-${e.role}`))
								}),
								le && /* @__PURE__ */ (0, M.jsxs)(Hu.div, {
									className: "message-row assistant processing-row",
									initial: { opacity: 0 },
									animate: { opacity: 1 },
									children: [/* @__PURE__ */ (0, M.jsx)("div", {
										className: "message-avatar ai",
										children: /* @__PURE__ */ (0, M.jsx)(nf, { size: 15 })
									}), /* @__PURE__ */ (0, M.jsxs)("div", {
										className: "message-content",
										children: [/* @__PURE__ */ (0, M.jsx)("div", {
											className: "message-meta",
											children: "CampusMate"
										}), /* @__PURE__ */ (0, M.jsx)("div", {
											className: "message-text",
											children: /* @__PURE__ */ (0, M.jsxs)("span", {
												className: "typing-indicator",
												children: [
													"Thinking",
													/* @__PURE__ */ (0, M.jsx)("span", { children: "." }),
													/* @__PURE__ */ (0, M.jsx)("span", { children: "." }),
													/* @__PURE__ */ (0, M.jsx)("span", { children: "." })
												]
											})
										})]
									})]
								}),
								/* @__PURE__ */ (0, M.jsx)("div", { ref: he })
							]
						})
					}),
					/* @__PURE__ */ (0, M.jsxs)("div", {
						className: "composer-zone",
						children: [/* @__PURE__ */ (0, M.jsxs)("form", {
							className: "composer",
							onSubmit: Pe,
							children: [
								/* @__PURE__ */ (0, M.jsx)("input", {
									id: "campusmate-file-input",
									ref: _e,
									className: "campusmate-file-input",
									type: "file",
									accept: ".pdf,.txt,.jpg,.jpeg,.png,.webp,application/pdf,text/plain,image/jpeg,image/png,image/webp",
									onChange: Ne,
									"aria-label": "Choose a file"
								}),
								/* @__PURE__ */ (0, M.jsx)("input", {
									ref: ve,
									id: "campusmate-image-input",
									className: "campusmate-file-input",
									type: "file",
									accept: "image/*",
									onChange: Ne,
									"aria-label": "Choose an image"
								}),
								/* @__PURE__ */ (0, M.jsx)("input", {
									ref: ye,
									id: "campusmate-camera-input",
									className: "campusmate-file-input",
									type: "file",
									accept: "image/*",
									capture: "environment",
									onChange: Ne,
									"aria-label": "Take a photo"
								}),
								h && /* @__PURE__ */ (0, M.jsxs)("div", {
									style: {
										display: "flex",
										alignItems: "center",
										gap: "8px",
										padding: "8px 14px 0",
										fontSize: "13px",
										opacity: .9
									},
									children: [
										/* @__PURE__ */ (0, M.jsx)(Hd, { size: 15 }),
										/* @__PURE__ */ (0, M.jsx)("span", { children: h.name }),
										/* @__PURE__ */ (0, M.jsx)("button", {
											type: "button",
											onClick: () => {
												g(null), s("uploaded_file", null);
											},
											style: {
												border: "none",
												background: "transparent",
												cursor: "pointer",
												fontSize: "16px",
												opacity: .7
											},
											"aria-label": "Remove attached file",
											children: "×"
										})
									]
								}),
								/* @__PURE__ */ (0, M.jsxs)("div", {
									className: "composer-top",
									children: [
										/* @__PURE__ */ (0, M.jsxs)("div", {
											style: { position: "relative" },
											children: [/* @__PURE__ */ (0, M.jsx)("button", {
												type: "button",
												className: "attach-button",
												"aria-label": "Attach a file or image",
												title: "Attach a file or image",
												"aria-expanded": _,
												onClick: () => {
													xe || v((e) => !e);
												},
												disabled: xe,
												children: /* @__PURE__ */ (0, M.jsx)(Hd, { size: 18 })
											}), _ && /* @__PURE__ */ (0, M.jsxs)("div", {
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
													/* @__PURE__ */ (0, M.jsxs)("button", {
														type: "button",
														role: "menuitem",
														onClick: () => {
															v(!1), ye.current?.click();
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
														children: [/* @__PURE__ */ (0, M.jsx)(dd, {
															size: 16,
															"aria-hidden": "true"
														}), /* @__PURE__ */ (0, M.jsx)("span", { children: "Camera" })]
													}),
													/* @__PURE__ */ (0, M.jsxs)("button", {
														type: "button",
														role: "menuitem",
														onClick: () => {
															v(!1), ve.current?.click();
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
														children: [/* @__PURE__ */ (0, M.jsx)(Ad, {
															size: 16,
															"aria-hidden": "true"
														}), /* @__PURE__ */ (0, M.jsx)("span", { children: "Photos" })]
													}),
													/* @__PURE__ */ (0, M.jsxs)("button", {
														type: "button",
														role: "menuitem",
														onClick: () => {
															v(!1), _e.current?.click();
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
														children: [/* @__PURE__ */ (0, M.jsx)(Hd, { size: 16 }), /* @__PURE__ */ (0, M.jsx)("span", { children: "Files" })]
													})
												]
											})]
										}),
										/* @__PURE__ */ (0, M.jsx)("textarea", {
											ref: ge,
											value: p,
											onPaste: Ce,
											onChange: (e) => m(e.target.value),
											onKeyDown: (e) => {
												e.key === "Enter" && !e.shiftKey && (e.preventDefault(), e.stopPropagation(), xe || D(p));
											},
											placeholder: xe ? "CampusMate is thinking..." : "Ask CampusMate anything...",
											rows: 1,
											disabled: xe,
											"aria-label": "Message CampusMate"
										}),
										/* @__PURE__ */ (0, M.jsx)("button", {
											className: "send-button",
											type: "button",
											onClick: () => D(p),
											disabled: !p.trim() && !h || xe,
											"aria-label": "Send",
											children: /* @__PURE__ */ (0, M.jsx)(Qd, { size: 17 })
										})
									]
								}),
								/* @__PURE__ */ (0, M.jsxs)("div", {
									className: "composer-bottom",
									children: [/* @__PURE__ */ (0, M.jsxs)("div", {
										className: "composer-hint",
										children: [/* @__PURE__ */ (0, M.jsx)(Bd, { size: 13 }), "Shift + Enter for a new line"]
									}), /* @__PURE__ */ (0, M.jsxs)("div", {
										className: "composer-hint",
										children: [Re.length, " messages · Gemini powered"]
									})]
								})
							]
						}), /* @__PURE__ */ (0, M.jsx)("p", {
							className: "disclaimer",
							children: "CampusMate can make mistakes. Verify important academic or technical information."
						})]
					})
				]
			})
		]
	});
}, by = (e) => {
	let { data: t, parentElement: n, setStateValue: r, setTriggerValue: i } = e, a = n.__campusMateRoot;
	if (!a) {
		let e = n.querySelector(".react-root");
		a = (0, Vu.createRoot)(e), n.__campusMateRoot = a;
	}
	return a.render(/* @__PURE__ */ (0, M.jsx)(y.StrictMode, { children: /* @__PURE__ */ (0, M.jsx)(yy, {
		...t,
		setStateValue: r,
		setTriggerValue: i
	}) })), () => {
		a?.unmount(), n.__campusMateRoot = void 0;
	};
};
//#endregion
export { by as default };
