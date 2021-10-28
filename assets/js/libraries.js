'use strict'
function _typeof(e) {
  return (_typeof =
    typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol'
      ? function (e) {
          return typeof e
        }
      : function (e) {
          return e &&
            typeof Symbol === 'function' &&
            e.constructor === Symbol &&
            e !== Symbol.prototype
            ? 'symbol'
            : typeof e
        })(e)
}
function _typeof(e) {
  return (_typeof =
    typeof Symbol === 'function' && typeof Symbol.iterator === 'symbol'
      ? function (e) {
          return typeof e
        }
      : function (e) {
          return e &&
            typeof Symbol === 'function' &&
            e.constructor === Symbol &&
            e !== Symbol.prototype
            ? 'symbol'
            : typeof e
        })(e)
}
!(function (e, t) {
  ;(typeof module === 'undefined' ? 'undefined' : _typeof(module)) ==
    'object' && _typeof(module.exports) == 'object'
    ? (module.exports = e.document
        ? t(e, !0)
        : function (e) {
            if (!e.document)
              throw new Error('jQuery requires a window with a document')
            return t(e)
          })
    : t(e)
})(typeof window !== 'undefined' ? window : void 0, function (k, e) {
  let t = []
  const T = k.document
  const n = Object.getPrototypeOf
  const a = t.slice
  const g = t.concat
  const l = t.push
  const o = t.indexOf
  const i = {}
  const r = i.toString
  const h = i.hasOwnProperty
  const s = h.toString
  const c = s.call(Object)
  const v = {}
  function y(e, t) {
    const n = (t = t || T).createElement('script')
    ;(n.text = e), t.head.appendChild(n).parentNode.removeChild(n)
  }
  function d(e, t) {
    return t.toUpperCase()
  }
  var u = '3.1.1'
  const S = function e(t, n) {
    return new e.fn.init(t, n)
  }
  const p = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g
  const f = /^-ms-/
  const m = /-([a-z])/g
  function w(e) {
    const t = !!e && 'length' in e && e.length
    const n = S.type(e)
    return (
      n !== 'function' &&
      !S.isWindow(e) &&
      (n === 'array' ||
        t === 0 ||
        (typeof t === 'number' && t > 0 && t - 1 in e))
    )
  }
  ;(S.fn = S.prototype = {
    jquery: u,
    constructor: S,
    length: 0,
    toArray() {
      return a.call(this)
    },
    get(e) {
      return e == null ? a.call(this) : e < 0 ? this[e + this.length] : this[e]
    },
    pushStack(e) {
      e = S.merge(this.constructor(), e)
      return (e.prevObject = this), e
    },
    each(e) {
      return S.each(this, e)
    },
    map(n) {
      return this.pushStack(
        S.map(this, function (e, t) {
          return n.call(e, t, e)
        })
      )
    },
    slice() {
      return this.pushStack(a.apply(this, arguments))
    },
    first() {
      return this.eq(0)
    },
    last() {
      return this.eq(-1)
    },
    eq(e) {
      const t = this.length
      var e = +e + (e < 0 ? t : 0)
      return this.pushStack(e >= 0 && e < t ? [this[e]] : [])
    },
    end() {
      return this.prevObject || this.constructor()
    },
    push: l,
    sort: t.sort,
    splice: t.splice,
  }),
    (S.extend = S.fn.extend = function () {
      let e
      let t
      let n
      let i
      let o
      let r = arguments[0] || {}
      let s = 1
      const a = arguments.length
      let l = !1
      for (
        typeof r === 'boolean' && ((l = r), (r = arguments[s] || {}), s++),
          _typeof(r) == 'object' || S.isFunction(r) || (r = {}),
          s === a && ((r = this), s--);
        s < a;
        s++
      )
        if ((e = arguments[s]) != null)
          for (t in e)
            (o = r[t]),
              r !== (n = e[t]) &&
                (l && n && (S.isPlainObject(n) || (i = S.isArray(n)))
                  ? ((o = i
                      ? ((i = !1), o && S.isArray(o) ? o : [])
                      : o && S.isPlainObject(o)
                      ? o
                      : {}),
                    (r[t] = S.extend(l, o, n)))
                  : void 0 !== n && (r[t] = n))
      return r
    }),
    S.extend({
      expando: 'jQuery' + (u + Math.random()).replace(/\D/g, ''),
      isReady: !0,
      error(e) {
        throw new Error(e)
      },
      noop() {},
      isFunction(e) {
        return S.type(e) === 'function'
      },
      isArray: Array.isArray,
      isWindow(e) {
        return e != null && e === e.window
      },
      isNumeric(e) {
        const t = S.type(e)
        return (t === 'number' || t === 'string') && !isNaN(e - parseFloat(e))
      },
      isPlainObject(e) {
        return !(
          !e ||
          r.call(e) !== '[object Object]' ||
          ((e = n(e)) &&
            (typeof (e = h.call(e, 'constructor') && e.constructor) !==
              'function' ||
              s.call(e) !== c))
        )
      },
      isEmptyObject(e) {
        for (const t in e) return !1
        return !0
      },
      type(e) {
        return e == null
          ? e + ''
          : _typeof(e) == 'object' || typeof e === 'function'
          ? i[r.call(e)] || 'object'
          : _typeof(e)
      },
      globalEval(e) {
        y(e)
      },
      camelCase(e) {
        return e.replace(f, 'ms-').replace(m, d)
      },
      nodeName(e, t) {
        return e.nodeName && e.nodeName.toLowerCase() === t.toLowerCase()
      },
      each(e, t) {
        let n
        let i = 0
        if (w(e))
          for (n = e.length; i < n && !1 !== t.call(e[i], i, e[i]); i++);
        else for (i in e) if (!1 === t.call(e[i], i, e[i])) break
        return e
      },
      trim(e) {
        return e == null ? '' : (e + '').replace(p, '')
      },
      makeArray(e, t) {
        t = t || []
        return (
          e != null &&
            (w(Object(e))
              ? S.merge(t, typeof e === 'string' ? [e] : e)
              : l.call(t, e)),
          t
        )
      },
      inArray(e, t, n) {
        return t == null ? -1 : o.call(t, e, n)
      },
      merge(e, t) {
        for (var n = +t.length, i = 0, o = e.length; i < n; i++) e[o++] = t[i]
        return (e.length = o), e
      },
      grep(e, t, n) {
        for (var i = [], o = 0, r = e.length, s = !n; o < r; o++)
          !t(e[o], o) != s && i.push(e[o])
        return i
      },
      map(e, t, n) {
        let i
        let o
        let r = 0
        const s = []
        if (w(e))
          for (i = e.length; r < i; r++)
            (o = t(e[r], r, n)) != null && s.push(o)
        else for (r in e) (o = t(e[r], r, n)) != null && s.push(o)
        return g.apply([], s)
      },
      guid: 1,
      proxy(e, t) {
        let n, i
        if (
          (typeof t === 'string' && ((i = e[t]), (t = e), (e = i)),
          S.isFunction(e))
        )
          return (
            (n = a.call(arguments, 2)),
            ((i = function () {
              return e.apply(t || this, n.concat(a.call(arguments)))
            }).guid = e.guid = e.guid || S.guid++),
            i
          )
      },
      now: Date.now,
      support: v,
    }),
    typeof Symbol === 'function' &&
      (S.fn[Symbol.iterator] = t[Symbol.iterator]),
    S.each(
      'Boolean Number String Function Array Date RegExp Object Error Symbol'.split(
        ' '
      ),
      function (e, t) {
        i['[object ' + t + ']'] = t.toLowerCase()
      }
    )
  let b = (function (n) {
    function u(e, t, n) {
      const i = '0x' + t - 65536
      return i != i || n
        ? t
        : i < 0
        ? String.fromCharCode(65536 + i)
        : String.fromCharCode((i >> 10) | 55296, (1023 & i) | 56320)
    }
    function i() {
      k()
    }
    let e
    let f
    let b
    let r
    let o
    let h
    let p
    let g
    let x
    let l
    let c
    let k
    let T
    let s
    let S
    let v
    let a
    let d
    let y
    const C = 'sizzle' + +new Date()
    const m = n.document
    let $ = 0
    let w = 0
    const A = se()
    const j = se()
    const E = se()
    let D = function (e, t) {
      return e === t && (c = !0), 0
    }
    const N = {}.hasOwnProperty
    let t = []
    const H = t.pop
    const L = t.push
    let O = t.push
    const P = t.slice
    const q = function (e, t) {
      for (let n = 0, i = e.length; n < i; n++) if (e[n] === t) return n
      return -1
    }
    const M =
      'checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped'
    const _ = '[\\x20\\t\\r\\n\\f]'
    const I = '(?:\\\\.|[\\w-]|[^\0-\\xa0])+'
    const F =
      '\\[' +
      _ +
      '*(' +
      I +
      ')(?:' +
      _ +
      '*([*^$|!~]?=)' +
      _ +
      '*(?:\'((?:\\\\.|[^\\\\\'])*)\'|"((?:\\\\.|[^\\\\"])*)"|(' +
      I +
      '))|)' +
      _ +
      '*\\]'
    const z =
      ':(' +
      I +
      ')(?:\\(((\'((?:\\\\.|[^\\\\\'])*)\'|"((?:\\\\.|[^\\\\"])*)")|((?:\\\\.|[^\\\\()[\\]]|' +
      F +
      ')*)|.*)\\)|)'
    const W = new RegExp(_ + '+', 'g')
    const R = new RegExp(
      '^' + _ + '+|((?:^|[^\\\\])(?:\\\\.)*)' + _ + '+$',
      'g'
    )
    const B = new RegExp('^' + _ + '*,' + _ + '*')
    const U = new RegExp('^' + _ + '*([>+~]|' + _ + ')' + _ + '*')
    const X = new RegExp('=' + _ + '*([^\\]\'"]*?)' + _ + '*\\]', 'g')
    const Y = new RegExp(z)
    const V = new RegExp('^' + I + '$')
    const G = {
      ID: new RegExp('^#(' + I + ')'),
      CLASS: new RegExp('^\\.(' + I + ')'),
      TAG: new RegExp('^(' + I + '|[*])'),
      ATTR: new RegExp('^' + F),
      PSEUDO: new RegExp('^' + z),
      CHILD: new RegExp(
        '^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(' +
          _ +
          '*(even|odd|(([+-]|)(\\d*)n|)' +
          _ +
          '*(?:([+-]|)' +
          _ +
          '*(\\d+)|))' +
          _ +
          '*\\)|)',
        'i'
      ),
      bool: new RegExp('^(?:' + M + ')$', 'i'),
      needsContext: new RegExp(
        '^' +
          _ +
          '*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(' +
          _ +
          '*((?:-\\d)?\\d*)' +
          _ +
          '*\\)|)(?=[^-]|$)',
        'i'
      ),
    }
    const Q = /^(?:input|select|textarea|button)$/i
    const J = /^h\d$/i
    const K = /^[^{]+\{\s*\[native \w/
    const Z = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/
    const ee = /[+~]/
    const te = new RegExp('\\\\([\\da-f]{1,6}' + _ + '?|(' + _ + ')|.)', 'ig')
    const ne = /([\0-\x1F\x7F]|^-?\d)|^-$|[^\0-\x1F\x7F-\uFFFF\w-]/g
    const ie = function (e, t) {
      return t
        ? e === '\0'
          ? '�'
          : e.slice(0, -1) +
            '\\' +
            e.charCodeAt(e.length - 1).toString(16) +
            ' '
        : '\\' + e
    }
    const oe = ve(
      function (e) {
        return !0 === e.disabled && ('form' in e || 'label' in e)
      },
      { dir: 'parentNode', next: 'legend' }
    )
    try {
      O.apply((t = P.call(m.childNodes)), m.childNodes),
        t[m.childNodes.length].nodeType
    } catch (e) {
      O = {
        apply: t.length
          ? function (e, t) {
              L.apply(e, P.call(t))
            }
          : function (e, t) {
              for (var n = e.length, i = 0; (e[n++] = t[i++]); );
              e.length = n - 1
            },
      }
    }
    function re(e, t, n, i) {
      let o
      let r
      let s
      let a
      let l
      let c
      let d
      let u = t && t.ownerDocument
      const p = t ? t.nodeType : 9
      if (
        ((n = n || []),
        typeof e !== 'string' || !e || (p !== 1 && p !== 9 && p !== 11))
      )
        return n
      if (
        !i &&
        ((t ? t.ownerDocument || t : m) !== T && k(t), (t = t || T), S)
      ) {
        if (p !== 11 && (l = Z.exec(e)))
          if ((o = l[1])) {
            if (p === 9) {
              if (!(s = t.getElementById(o))) return n
              if (s.id === o) return n.push(s), n
            } else if (u && (s = u.getElementById(o)) && y(t, s) && s.id === o)
              return n.push(s), n
          } else {
            if (l[2]) return O.apply(n, t.getElementsByTagName(e)), n
            if (
              (o = l[3]) &&
              f.getElementsByClassName &&
              t.getElementsByClassName
            )
              return O.apply(n, t.getElementsByClassName(o)), n
          }
        if (f.qsa && !E[e + ' '] && (!v || !v.test(e))) {
          if (p !== 1) (u = t), (d = e)
          else if (t.nodeName.toLowerCase() !== 'object') {
            for (
              (a = t.getAttribute('id'))
                ? (a = a.replace(ne, ie))
                : t.setAttribute('id', (a = C)),
                r = (c = h(e)).length;
              r--;

            )
              c[r] = '#' + a + ' ' + ge(c[r])
            ;(d = c.join(',')), (u = (ee.test(e) && fe(t.parentNode)) || t)
          }
          if (d)
            try {
              return O.apply(n, u.querySelectorAll(d)), n
            } catch (e) {
            } finally {
              a === C && t.removeAttribute('id')
            }
        }
      }
      return g(e.replace(R, '$1'), t, n, i)
    }
    function se() {
      const n = []
      function i(e, t) {
        return (
          n.push(e + ' ') > b.cacheLength && delete i[n.shift()],
          (i[e + ' '] = t)
        )
      }
      return i
    }
    function ae(e) {
      return (e[C] = !0), e
    }
    function le(e) {
      let t = T.createElement('fieldset')
      try {
        return !!e(t)
      } catch (e) {
        return !1
      } finally {
        t.parentNode && t.parentNode.removeChild(t), (t = null)
      }
    }
    function ce(e, t) {
      for (let n = e.split('|'), i = n.length; i--; ) b.attrHandle[n[i]] = t
    }
    function de(e, t) {
      let n = t && e
      const i =
        n &&
        e.nodeType === 1 &&
        t.nodeType === 1 &&
        e.sourceIndex - t.sourceIndex
      if (i) return i
      if (n) for (; (n = n.nextSibling); ) if (n === t) return -1
      return e ? 1 : -1
    }
    function ue(t) {
      return function (e) {
        return 'form' in e
          ? e.parentNode && !1 === e.disabled
            ? 'label' in e
              ? 'label' in e.parentNode
                ? e.parentNode.disabled === t
                : e.disabled === t
              : e.isDisabled === t || (e.isDisabled !== !t && oe(e) === t)
            : e.disabled === t
          : 'label' in e && e.disabled === t
      }
    }
    function pe(s) {
      return ae(function (r) {
        return (
          (r = +r),
          ae(function (e, t) {
            for (var n, i = s([], e.length, r), o = i.length; o--; )
              e[(n = i[o])] && (e[n] = !(t[n] = e[n]))
          })
        )
      })
    }
    function fe(e) {
      return e && void 0 !== e.getElementsByTagName && e
    }
    for (e in ((f = re.support = {}),
    (o = re.isXML = function (e) {
      e = e && (e.ownerDocument || e).documentElement
      return !!e && e.nodeName !== 'HTML'
    }),
    (k = re.setDocument = function (e) {
      let t
      var e = e ? e.ownerDocument || e : m
      return (
        e !== T &&
          e.nodeType === 9 &&
          e.documentElement &&
          ((s = (T = e).documentElement),
          (S = !o(T)),
          m !== T &&
            (t = T.defaultView) &&
            t.top !== t &&
            (t.addEventListener
              ? t.addEventListener('unload', i, !1)
              : t.attachEvent && t.attachEvent('onunload', i)),
          (f.attributes = le(function (e) {
            return (e.className = 'i'), !e.getAttribute('className')
          })),
          (f.getElementsByTagName = le(function (e) {
            return (
              e.appendChild(T.createComment('')),
              !e.getElementsByTagName('*').length
            )
          })),
          (f.getElementsByClassName = K.test(T.getElementsByClassName)),
          (f.getById = le(function (e) {
            return (
              (s.appendChild(e).id = C),
              !T.getElementsByName || !T.getElementsByName(C).length
            )
          })),
          f.getById
            ? ((b.filter.ID = function (e) {
                const t = e.replace(te, u)
                return function (e) {
                  return e.getAttribute('id') === t
                }
              }),
              (b.find.ID = function (e, t) {
                if (void 0 !== t.getElementById && S) {
                  e = t.getElementById(e)
                  return e ? [e] : []
                }
              }))
            : ((b.filter.ID = function (e) {
                const t = e.replace(te, u)
                return function (e) {
                  e = void 0 !== e.getAttributeNode && e.getAttributeNode('id')
                  return e && e.value === t
                }
              }),
              (b.find.ID = function (e, t) {
                if (void 0 !== t.getElementById && S) {
                  let n
                  let i
                  let o
                  let r = t.getElementById(e)
                  if (r) {
                    if ((n = r.getAttributeNode('id')) && n.value === e)
                      return [r]
                    for (o = t.getElementsByName(e), i = 0; (r = o[i++]); )
                      if ((n = r.getAttributeNode('id')) && n.value === e)
                        return [r]
                  }
                  return []
                }
              })),
          (b.find.TAG = f.getElementsByTagName
            ? function (e, t) {
                return void 0 !== t.getElementsByTagName
                  ? t.getElementsByTagName(e)
                  : f.qsa
                  ? t.querySelectorAll(e)
                  : void 0
              }
            : function (e, t) {
                let n
                const i = []
                let o = 0
                const r = t.getElementsByTagName(e)
                if (e !== '*') return r
                for (; (n = r[o++]); ) n.nodeType === 1 && i.push(n)
                return i
              }),
          (b.find.CLASS =
            f.getElementsByClassName &&
            function (e, t) {
              if (void 0 !== t.getElementsByClassName && S)
                return t.getElementsByClassName(e)
            }),
          (a = []),
          (v = []),
          (f.qsa = K.test(T.querySelectorAll)) &&
            (le(function (e) {
              ;(s.appendChild(e).innerHTML =
                "<a id='" +
                C +
                "'></a><select id='" +
                C +
                "-\r\\' msallowcapture=''><option selected=''></option></select>"),
                e.querySelectorAll("[msallowcapture^='']").length &&
                  v.push('[*^$]=' + _ + '*(?:\'\'|"")'),
                e.querySelectorAll('[selected]').length ||
                  v.push('\\[' + _ + '*(?:value|' + M + ')'),
                e.querySelectorAll('[id~=' + C + '-]').length || v.push('~='),
                e.querySelectorAll(':checked').length || v.push(':checked'),
                e.querySelectorAll('a#' + C + '+*').length || v.push('.#.+[+~]')
            }),
            le(function (e) {
              e.innerHTML =
                "<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>"
              const t = T.createElement('input')
              t.setAttribute('type', 'hidden'),
                e.appendChild(t).setAttribute('name', 'D'),
                e.querySelectorAll('[name=d]').length &&
                  v.push('name' + _ + '*[*^$|!~]?='),
                e.querySelectorAll(':enabled').length !== 2 &&
                  v.push(':enabled', ':disabled'),
                (s.appendChild(e).disabled = !0),
                e.querySelectorAll(':disabled').length !== 2 &&
                  v.push(':enabled', ':disabled'),
                e.querySelectorAll('*,:x'),
                v.push(',.*:')
            })),
          (f.matchesSelector = K.test(
            (d =
              s.matches ||
              s.webkitMatchesSelector ||
              s.mozMatchesSelector ||
              s.oMatchesSelector ||
              s.msMatchesSelector)
          )) &&
            le(function (e) {
              ;(f.disconnectedMatch = d.call(e, '*')),
                d.call(e, "[s!='']:x"),
                a.push('!=', z)
            }),
          (v = v.length && new RegExp(v.join('|'))),
          (a = a.length && new RegExp(a.join('|'))),
          (t = K.test(s.compareDocumentPosition)),
          (y =
            t || K.test(s.contains)
              ? function (e, t) {
                  const n = e.nodeType === 9 ? e.documentElement : e
                  var t = t && t.parentNode
                  return (
                    e === t ||
                    !(
                      !t ||
                      t.nodeType !== 1 ||
                      !(n.contains
                        ? n.contains(t)
                        : e.compareDocumentPosition &&
                          16 & e.compareDocumentPosition(t))
                    )
                  )
                }
              : function (e, t) {
                  if (t) for (; (t = t.parentNode); ) if (t === e) return !0
                  return !1
                }),
          (D = t
            ? function (e, t) {
                if (e === t) return (c = !0), 0
                let n = !e.compareDocumentPosition - !t.compareDocumentPosition
                return (
                  n ||
                  (1 &
                    (n =
                      (e.ownerDocument || e) === (t.ownerDocument || t)
                        ? e.compareDocumentPosition(t)
                        : 1) ||
                  (!f.sortDetached && t.compareDocumentPosition(e) === n)
                    ? e === T || (e.ownerDocument === m && y(m, e))
                      ? -1
                      : t === T || (t.ownerDocument === m && y(m, t))
                      ? 1
                      : l
                      ? q(l, e) - q(l, t)
                      : 0
                    : 4 & n
                    ? -1
                    : 1)
                )
              }
            : function (e, t) {
                if (e === t) return (c = !0), 0
                let n
                let i = 0
                const o = e.parentNode
                const r = t.parentNode
                const s = [e]
                const a = [t]
                if (!o || !r)
                  return e === T
                    ? -1
                    : t === T
                    ? 1
                    : o
                    ? -1
                    : r
                    ? 1
                    : l
                    ? q(l, e) - q(l, t)
                    : 0
                if (o === r) return de(e, t)
                for (n = e; (n = n.parentNode); ) s.unshift(n)
                for (n = t; (n = n.parentNode); ) a.unshift(n)
                for (; s[i] === a[i]; ) i++
                return i ? de(s[i], a[i]) : s[i] === m ? -1 : a[i] === m ? 1 : 0
              })),
        T
      )
    }),
    (re.matches = function (e, t) {
      return re(e, null, null, t)
    }),
    (re.matchesSelector = function (e, t) {
      if (
        ((e.ownerDocument || e) !== T && k(e),
        (t = t.replace(X, "='$1']")),
        f.matchesSelector &&
          S &&
          !E[t + ' '] &&
          (!a || !a.test(t)) &&
          (!v || !v.test(t)))
      )
        try {
          const n = d.call(e, t)
          if (
            n ||
            f.disconnectedMatch ||
            (e.document && e.document.nodeType !== 11)
          )
            return n
        } catch (e) {}
      return re(t, T, null, [e]).length > 0
    }),
    (re.contains = function (e, t) {
      return (e.ownerDocument || e) !== T && k(e), y(e, t)
    }),
    (re.attr = function (e, t) {
      ;(e.ownerDocument || e) !== T && k(e)
      var n = b.attrHandle[t.toLowerCase()]
      var n = n && N.call(b.attrHandle, t.toLowerCase()) ? n(e, t, !S) : void 0
      return void 0 !== n
        ? n
        : f.attributes || !S
        ? e.getAttribute(t)
        : (n = e.getAttributeNode(t)) && n.specified
        ? n.value
        : null
    }),
    (re.escape = function (e) {
      return (e + '').replace(ne, ie)
    }),
    (re.error = function (e) {
      throw new Error('Syntax error, unrecognized expression: ' + e)
    }),
    (re.uniqueSort = function (e) {
      let t
      const n = []
      let i = 0
      let o = 0
      if (
        ((c = !f.detectDuplicates),
        (l = !f.sortStable && e.slice(0)),
        e.sort(D),
        c)
      ) {
        for (; (t = e[o++]); ) t === e[o] && (i = n.push(o))
        for (; i--; ) e.splice(n[i], 1)
      }
      return (l = null), e
    }),
    (r = re.getText = function (e) {
      let t
      let n = ''
      let i = 0
      const o = e.nodeType
      if (o) {
        if (o === 1 || o === 9 || o === 11) {
          if (typeof e.textContent === 'string') return e.textContent
          for (e = e.firstChild; e; e = e.nextSibling) n += r(e)
        } else if (o === 3 || o === 4) return e.nodeValue
      } else for (; (t = e[i++]); ) n += r(t)
      return n
    }),
    ((b = re.selectors = {
      cacheLength: 50,
      createPseudo: ae,
      match: G,
      attrHandle: {},
      find: {},
      relative: {
        '>': { dir: 'parentNode', first: !0 },
        ' ': { dir: 'parentNode' },
        '+': { dir: 'previousSibling', first: !0 },
        '~': { dir: 'previousSibling' },
      },
      preFilter: {
        ATTR(e) {
          return (
            (e[1] = e[1].replace(te, u)),
            (e[3] = (e[3] || e[4] || e[5] || '').replace(te, u)),
            e[2] === '~=' && (e[3] = ' ' + e[3] + ' '),
            e.slice(0, 4)
          )
        },
        CHILD(e) {
          return (
            (e[1] = e[1].toLowerCase()),
            e[1].slice(0, 3) === 'nth'
              ? (e[3] || re.error(e[0]),
                (e[4] = +(e[4]
                  ? e[5] + (e[6] || 1)
                  : 2 * (e[3] === 'even' || e[3] === 'odd'))),
                (e[5] = +(e[7] + e[8] || e[3] === 'odd')))
              : e[3] && re.error(e[0]),
            e
          )
        },
        PSEUDO(e) {
          let t
          const n = !e[6] && e[2]
          return G.CHILD.test(e[0])
            ? null
            : (e[3]
                ? (e[2] = e[4] || e[5] || '')
                : n &&
                  Y.test(n) &&
                  (t = h(n, !0)) &&
                  (t = n.indexOf(')', n.length - t) - n.length) &&
                  ((e[0] = e[0].slice(0, t)), (e[2] = n.slice(0, t))),
              e.slice(0, 3))
        },
      },
      filter: {
        TAG(e) {
          const t = e.replace(te, u).toLowerCase()
          return e === '*'
            ? function () {
                return !0
              }
            : function (e) {
                return e.nodeName && e.nodeName.toLowerCase() === t
              }
        },
        CLASS(e) {
          let t = A[e + ' ']
          return (
            t ||
            ((t = new RegExp('(^|' + _ + ')' + e + '(' + _ + '|$)')) &&
              A(e, function (e) {
                return t.test(
                  (typeof e.className === 'string' && e.className) ||
                    (void 0 !== e.getAttribute && e.getAttribute('class')) ||
                    ''
                )
              }))
          )
        },
        ATTR(t, n, i) {
          return function (e) {
            e = re.attr(e, t)
            return e == null
              ? n === '!='
              : !n ||
                  ((e += ''),
                  n === '='
                    ? e === i
                    : n === '!='
                    ? e !== i
                    : n === '^='
                    ? i && e.indexOf(i) === 0
                    : n === '*='
                    ? i && e.includes(i)
                    : n === '$='
                    ? i && e.slice(-i.length) === i
                    : n === '~='
                    ? (' ' + e.replace(W, ' ') + ' ').includes(i)
                    : n === '|=' &&
                      (e === i || e.slice(0, i.length + 1) === i + '-'))
          }
        },
        CHILD(h, e, t, g, v) {
          const y = h.slice(0, 3) !== 'nth'
          const m = h.slice(-4) !== 'last'
          const w = e === 'of-type'
          return g === 1 && v === 0
            ? function (e) {
                return !!e.parentNode
              }
            : function (e, t, n) {
                let i
                let o
                let r
                let s
                let a
                let l
                let c = y != m ? 'nextSibling' : 'previousSibling'
                const d = e.parentNode
                const u = w && e.nodeName.toLowerCase()
                const p = !n && !w
                let f = !1
                if (d) {
                  if (y) {
                    for (; c; ) {
                      for (s = e; (s = s[c]); )
                        if (
                          w ? s.nodeName.toLowerCase() === u : s.nodeType === 1
                        )
                          return !1
                      l = c = h === 'only' && !l && 'nextSibling'
                    }
                    return !0
                  }
                  if (((l = [m ? d.firstChild : d.lastChild]), m && p)) {
                    for (
                      f =
                        (a =
                          (i =
                            (o =
                              (r = (s = d)[C] || (s[C] = {}))[s.uniqueID] ||
                              (r[s.uniqueID] = {}))[h] || [])[0] === $ &&
                          i[1]) && i[2],
                        s = a && d.childNodes[a];
                      (s = (++a && s && s[c]) || (f = a = 0) || l.pop());

                    )
                      if (s.nodeType === 1 && ++f && s === e) {
                        o[h] = [$, a, f]
                        break
                      }
                  } else if (
                    (p &&
                      (f = a =
                        (i =
                          (o =
                            (r = (s = e)[C] || (s[C] = {}))[s.uniqueID] ||
                            (r[s.uniqueID] = {}))[h] || [])[0] === $ && i[1]),
                    !1 === f)
                  )
                    for (
                      ;
                      (s = (++a && s && s[c]) || (f = a = 0) || l.pop()) &&
                      ((w
                        ? s.nodeName.toLowerCase() !== u
                        : s.nodeType !== 1) ||
                        !++f ||
                        (p &&
                          ((o =
                            (r = s[C] || (s[C] = {}))[s.uniqueID] ||
                            (r[s.uniqueID] = {}))[h] = [$, f]),
                        s !== e));

                    );
                  return (f -= v) === g || (f % g == 0 && f / g >= 0)
                }
              }
        },
        PSEUDO(e, r) {
          let t
          const s =
            b.pseudos[e] ||
            b.setFilters[e.toLowerCase()] ||
            re.error('unsupported pseudo: ' + e)
          return s[C]
            ? s(r)
            : s.length > 1
            ? ((t = [e, e, '', r]),
              b.setFilters.hasOwnProperty(e.toLowerCase())
                ? ae(function (e, t) {
                    for (var n, i = s(e, r), o = i.length; o--; )
                      e[(n = q(e, i[o]))] = !(t[n] = i[o])
                  })
                : function (e) {
                    return s(e, 0, t)
                  })
            : s
        },
      },
      pseudos: {
        not: ae(function (e) {
          const i = []
          const o = []
          const a = p(e.replace(R, '$1'))
          return a[C]
            ? ae(function (e, t, n, i) {
                for (var o, r = a(e, null, i, []), s = e.length; s--; )
                  (o = r[s]) && (e[s] = !(t[s] = o))
              })
            : function (e, t, n) {
                return (i[0] = e), a(i, null, n, o), (i[0] = null), !o.pop()
              }
        }),
        has: ae(function (t) {
          return function (e) {
            return re(t, e).length > 0
          }
        }),
        contains: ae(function (t) {
          return (
            (t = t.replace(te, u)),
            function (e) {
              return (e.textContent || e.textContent || r(e)).includes(t)
            }
          )
        }),
        lang: ae(function (n) {
          return (
            V.test(n || '') || re.error('unsupported lang: ' + n),
            (n = n.replace(te, u).toLowerCase()),
            function (e) {
              let t
              do {
                if (
                  (t = S
                    ? e.lang
                    : e.getAttribute('xml:lang') || e.getAttribute('lang'))
                )
                  return (t = t.toLowerCase()) === n || t.indexOf(n + '-') === 0
              } while ((e = e.parentNode) && e.nodeType === 1)
              return !1
            }
          )
        }),
        target(e) {
          const t = n.location && n.location.hash
          return t && t.slice(1) === e.id
        },
        root(e) {
          return e === s
        },
        focus(e) {
          return (
            e === T.activeElement &&
            (!T.hasFocus || T.hasFocus()) &&
            !!(e.type || e.href || ~e.tabIndex)
          )
        },
        enabled: ue(!1),
        disabled: ue(!0),
        checked(e) {
          const t = e.nodeName.toLowerCase()
          return (
            (t === 'input' && !!e.checked) || (t === 'option' && !!e.selected)
          )
        },
        selected(e) {
          return e.parentNode && e.parentNode.selectedIndex, !0 === e.selected
        },
        empty(e) {
          for (e = e.firstChild; e; e = e.nextSibling)
            if (e.nodeType < 6) return !1
          return !0
        },
        parent(e) {
          return !b.pseudos.empty(e)
        },
        header(e) {
          return J.test(e.nodeName)
        },
        input(e) {
          return Q.test(e.nodeName)
        },
        button(e) {
          const t = e.nodeName.toLowerCase()
          return (t === 'input' && e.type === 'button') || t === 'button'
        },
        text(e) {
          return (
            e.nodeName.toLowerCase() === 'input' &&
            e.type === 'text' &&
            ((e = e.getAttribute('type')) == null || e.toLowerCase() === 'text')
          )
        },
        first: pe(function () {
          return [0]
        }),
        last: pe(function (e, t) {
          return [t - 1]
        }),
        eq: pe(function (e, t, n) {
          return [n < 0 ? n + t : n]
        }),
        even: pe(function (e, t) {
          for (let n = 0; n < t; n += 2) e.push(n)
          return e
        }),
        odd: pe(function (e, t) {
          for (let n = 1; n < t; n += 2) e.push(n)
          return e
        }),
        lt: pe(function (e, t, n) {
          for (let i = n < 0 ? n + t : n; --i >= 0; ) e.push(i)
          return e
        }),
        gt: pe(function (e, t, n) {
          for (let i = n < 0 ? n + t : n; ++i < t; ) e.push(i)
          return e
        }),
      },
    }).pseudos.nth = b.pseudos.eq),
    { radio: !0, checkbox: !0, file: !0, password: !0, image: !0 }))
      b.pseudos[e] = (function (t) {
        return function (e) {
          return e.nodeName.toLowerCase() === 'input' && e.type === t
        }
      })(e)
    for (e in { submit: !0, reset: !0 })
      b.pseudos[e] = (function (n) {
        return function (e) {
          const t = e.nodeName.toLowerCase()
          return (t === 'input' || t === 'button') && e.type === n
        }
      })(e)
    function he() {}
    function ge(e) {
      for (var t = 0, n = e.length, i = ''; t < n; t++) i += e[t].value
      return i
    }
    function ve(s, e, t) {
      const a = e.dir
      const l = e.next
      const c = l || a
      const d = t && c === 'parentNode'
      const u = w++
      return e.first
        ? function (e, t, n) {
            for (; (e = e[a]); ) if (e.nodeType === 1 || d) return s(e, t, n)
            return !1
          }
        : function (e, t, n) {
            let i
            let o
            const r = [$, u]
            if (n) {
              for (; (e = e[a]); )
                if ((e.nodeType === 1 || d) && s(e, t, n)) return !0
            } else
              for (; (e = e[a]); )
                if (e.nodeType === 1 || d)
                  if (
                    ((i =
                      (o = e[C] || (e[C] = {}))[e.uniqueID] ||
                      (o[e.uniqueID] = {})),
                    l && l === e.nodeName.toLowerCase())
                  )
                    e = e[a] || e
                  else {
                    if ((o = i[c]) && o[0] === $ && o[1] === u)
                      return (r[2] = o[2])
                    if (((i[c] = r)[2] = s(e, t, n))) return !0
                  }
            return !1
          }
    }
    function ye(o) {
      return o.length > 1
        ? function (e, t, n) {
            for (let i = o.length; i--; ) if (!o[i](e, t, n)) return !1
            return !0
          }
        : o[0]
    }
    function me(e, t, n, i, o) {
      for (var r, s = [], a = 0, l = e.length, c = t != null; a < l; a++)
        (r = e[a]) && ((n && !n(r, i, o)) || (s.push(r), c && t.push(a)))
      return s
    }
    function we(f, h, g, v, y, e) {
      return (
        v && !v[C] && (v = we(v)),
        y && !y[C] && (y = we(y, e)),
        ae(function (e, t, n, i) {
          let o
          let r
          let s
          const a = []
          const l = []
          const c = t.length
          const d =
            e ||
            (function (e, t, n) {
              for (let i = 0, o = t.length; i < o; i++) re(e, t[i], n)
              return n
            })(h || '*', n.nodeType ? [n] : n, [])
          const u = !f || (!e && h) ? d : me(d, a, f, n, i)
          let p = g ? (y || (e ? f : c || v) ? [] : t) : u
          if ((g && g(u, p, n, i), v))
            for (o = me(p, l), v(o, [], n, i), r = o.length; r--; )
              (s = o[r]) && (p[l[r]] = !(u[l[r]] = s))
          if (e) {
            if (y || f) {
              if (y) {
                for (o = [], r = p.length; r--; )
                  (s = p[r]) && o.push((u[r] = s))
                y(null, (p = []), o, i)
              }
              for (r = p.length; r--; )
                (s = p[r]) &&
                  (o = y ? q(e, s) : a[r]) > -1 &&
                  (e[o] = !(t[o] = s))
            }
          } else (p = me(p === t ? p.splice(c, p.length) : p)), y ? y(null, t, p, i) : O.apply(t, p)
        })
      )
    }
    function be(v, y) {
      function e(e, t, n, i, o) {
        let r
        let s
        let a
        let l = 0
        let c = '0'
        const d = e && []
        let u = []
        const p = x
        const f = e || (w && b.find.TAG('*', o))
        const h = ($ += p == null ? 1 : Math.random() || 0.1)
        const g = f.length
        for (o && (x = t === T || t || o); c !== g && (r = f[c]) != null; c++) {
          if (w && r) {
            for (
              s = 0, t || r.ownerDocument === T || (k(r), (n = !S));
              (a = v[s++]);

            )
              if (a(r, t || T, n)) {
                i.push(r)
                break
              }
            o && ($ = h)
          }
          m && ((r = !a && r) && l--, e && d.push(r))
        }
        if (((l += c), m && c !== l)) {
          for (s = 0; (a = y[s++]); ) a(d, u, t, n)
          if (e) {
            if (l > 0) for (; c--; ) d[c] || u[c] || (u[c] = H.call(i))
            u = me(u)
          }
          O.apply(i, u),
            o && !e && u.length > 0 && l + y.length > 1 && re.uniqueSort(i)
        }
        return o && (($ = h), (x = p)), d
      }
      var m = y.length > 0
      var w = v.length > 0
      return m ? ae(e) : e
    }
    return (
      (he.prototype = b.filters = b.pseudos),
      (b.setFilters = new he()),
      (h = re.tokenize = function (e, t) {
        let n
        let i
        let o
        let r
        let s
        let a
        let l
        const c = j[e + ' ']
        if (c) return t ? 0 : c.slice(0)
        for (s = e, a = [], l = b.preFilter; s; ) {
          for (r in ((n && !(i = B.exec(s))) ||
            (i && (s = s.slice(i[0].length) || s), a.push((o = []))),
          (n = !1),
          (i = U.exec(s)) &&
            ((n = i.shift()),
            o.push({ value: n, type: i[0].replace(R, ' ') }),
            (s = s.slice(n.length))),
          b.filter))
            !(i = G[r].exec(s)) ||
              (l[r] && !(i = l[r](i))) ||
              ((n = i.shift()),
              o.push({ value: n, type: r, matches: i }),
              (s = s.slice(n.length)))
          if (!n) break
        }
        return t ? s.length : s ? re.error(e) : j(e, a).slice(0)
      }),
      (p = re.compile = function (e, t) {
        let n
        const i = []
        const o = []
        let r = E[e + ' ']
        if (!r) {
          for (n = (t = t || h(e)).length; n--; )
            ((r = (function e(t) {
              for (
                var i,
                  n,
                  o,
                  r = t.length,
                  s = b.relative[t[0].type],
                  a = s || b.relative[' '],
                  l = s ? 1 : 0,
                  c = ve(
                    function (e) {
                      return e === i
                    },
                    a,
                    !0
                  ),
                  d = ve(
                    function (e) {
                      return q(i, e) > -1
                    },
                    a,
                    !0
                  ),
                  u = [
                    function (e, t, n) {
                      return (
                        (n =
                          (!s && (n || t !== x)) ||
                          ((i = t).nodeType ? c : d)(e, t, n)),
                        (i = null),
                        n
                      )
                    },
                  ];
                l < r;
                l++
              )
                if ((n = b.relative[t[l].type])) u = [ve(ye(u), n)]
                else {
                  if ((n = b.filter[t[l].type].apply(null, t[l].matches))[C]) {
                    for (o = ++l; o < r && !b.relative[t[o].type]; o++);
                    return we(
                      l > 1 && ye(u),
                      l > 1 &&
                        ge(
                          t
                            .slice(0, l - 1)
                            .concat({ value: t[l - 2].type === ' ' ? '*' : '' })
                        ).replace(R, '$1'),
                      n,
                      l < o && e(t.slice(l, o)),
                      o < r && e((t = t.slice(o))),
                      o < r && ge(t)
                    )
                  }
                  u.push(n)
                }
              return ye(u)
            })(t[n]))[C]
              ? i
              : o
            ).push(r)
          ;(r = E(e, be(o, i))).selector = e
        }
        return r
      }),
      (g = re.select = function (e, t, n, i) {
        let o
        let r
        let s
        let a
        let l
        const c = typeof e === 'function' && e
        const d = !i && h((e = c.selector || e))
        if (((n = n || []), d.length === 1)) {
          if (
            (r = d[0] = d[0].slice(0)).length > 2 &&
            (s = r[0]).type === 'ID' &&
            t.nodeType === 9 &&
            S &&
            b.relative[r[1].type]
          ) {
            if (!(t = (b.find.ID(s.matches[0].replace(te, u), t) || [])[0]))
              return n
            c && (t = t.parentNode), (e = e.slice(r.shift().value.length))
          }
          for (
            o = G.needsContext.test(e) ? 0 : r.length;
            o-- && ((s = r[o]), !b.relative[(a = s.type)]);

          )
            if (
              (l = b.find[a]) &&
              (i = l(
                s.matches[0].replace(te, u),
                (ee.test(r[0].type) && fe(t.parentNode)) || t
              ))
            ) {
              if ((r.splice(o, 1), !(e = i.length && ge(r))))
                return O.apply(n, i), n
              break
            }
        }
        return (
          (c || p(e, d))(
            i,
            t,
            !S,
            n,
            !t || (ee.test(e) && fe(t.parentNode)) || t
          ),
          n
        )
      }),
      (f.sortStable = C.split('').sort(D).join('') === C),
      (f.detectDuplicates = !!c),
      k(),
      (f.sortDetached = le(function (e) {
        return 1 & e.compareDocumentPosition(T.createElement('fieldset'))
      })),
      le(function (e) {
        return (
          (e.innerHTML = "<a href='#'></a>"),
          e.firstChild.getAttribute('href') === '#'
        )
      }) ||
        ce('type|href|height|width', function (e, t, n) {
          if (!n) return e.getAttribute(t, t.toLowerCase() === 'type' ? 1 : 2)
        }),
      (f.attributes &&
        le(function (e) {
          return (
            (e.innerHTML = '<input/>'),
            e.firstChild.setAttribute('value', ''),
            e.firstChild.getAttribute('value') === ''
          )
        })) ||
        ce('value', function (e, t, n) {
          if (!n && e.nodeName.toLowerCase() === 'input') return e.defaultValue
        }),
      le(function (e) {
        return e.getAttribute('disabled') == null
      }) ||
        ce(M, function (e, t, n) {
          if (!n)
            return !0 === e[t]
              ? t.toLowerCase()
              : (t = e.getAttributeNode(t)) && t.specified
              ? t.value
              : null
        }),
      re
    )
  })(k)
  ;(S.find = b),
    (S.expr = b.selectors),
    (S.expr[':'] = S.expr.pseudos),
    (S.uniqueSort = S.unique = b.uniqueSort),
    (S.text = b.getText),
    (S.isXMLDoc = b.isXML),
    (S.contains = b.contains),
    (S.escapeSelector = b.escape)
  function x(e, t, n) {
    for (var i = [], o = void 0 !== n; (e = e[t]) && e.nodeType !== 9; )
      if (e.nodeType === 1) {
        if (o && S(e).is(n)) break
        i.push(e)
      }
    return i
  }
  function C(e, t) {
    for (var n = []; e; e = e.nextSibling)
      e.nodeType === 1 && e !== t && n.push(e)
    return n
  }
  const $ = S.expr.match.needsContext
  const A = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i
  const j = /^.[^:#\[\.,]*$/
  function E(e, n, i) {
    return S.isFunction(n)
      ? S.grep(e, function (e, t) {
          return !!n.call(e, t, e) !== i
        })
      : n.nodeType
      ? S.grep(e, function (e) {
          return (e === n) !== i
        })
      : typeof n !== 'string'
      ? S.grep(e, function (e) {
          return o.call(n, e) > -1 !== i
        })
      : j.test(n)
      ? S.filter(n, e, i)
      : ((n = S.filter(n, e)),
        S.grep(e, function (e) {
          return o.call(n, e) > -1 !== i && e.nodeType === 1
        }))
  }
  ;(S.filter = function (e, t, n) {
    const i = t[0]
    return (
      n && (e = ':not(' + e + ')'),
      t.length === 1 && i.nodeType === 1
        ? S.find.matchesSelector(i, e)
          ? [i]
          : []
        : S.find.matches(
            e,
            S.grep(t, function (e) {
              return e.nodeType === 1
            })
          )
    )
  }),
    S.fn.extend({
      find(e) {
        let t
        let n
        const i = this.length
        const o = this
        if (typeof e !== 'string')
          return this.pushStack(
            S(e).filter(function () {
              for (t = 0; t < i; t++) if (S.contains(o[t], this)) return !0
            })
          )
        for (n = this.pushStack([]), t = 0; t < i; t++) S.find(e, o[t], n)
        return i > 1 ? S.uniqueSort(n) : n
      },
      filter(e) {
        return this.pushStack(E(this, e || [], !1))
      },
      not(e) {
        return this.pushStack(E(this, e || [], !0))
      },
      is(e) {
        return !!E(
          this,
          typeof e === 'string' && $.test(e) ? S(e) : e || [],
          !1
        ).length
      },
    })
  let D
  const N = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/
  ;((S.fn.init = function (e, t, n) {
    if (!e) return this
    if (((n = n || D), typeof e !== 'string'))
      return e.nodeType
        ? ((this[0] = e), (this.length = 1), this)
        : S.isFunction(e)
        ? void 0 !== n.ready
          ? n.ready(e)
          : e(S)
        : S.makeArray(e, this)
    if (
      !(i =
        e[0] === '<' && e[e.length - 1] === '>' && e.length >= 3
          ? [null, e, null]
          : N.exec(e)) ||
      (!i[1] && t)
    )
      return (!t || t.jquery ? t || n : this.constructor(t)).find(e)
    if (i[1]) {
      if (
        ((t = t instanceof S ? t[0] : t),
        S.merge(
          this,
          S.parseHTML(i[1], t && t.nodeType ? t.ownerDocument || t : T, !0)
        ),
        A.test(i[1]) && S.isPlainObject(t))
      )
        for (var i in t)
          S.isFunction(this[i]) ? this[i](t[i]) : this.attr(i, t[i])
      return this
    }
    return (
      (e = T.getElementById(i[2])) && ((this[0] = e), (this.length = 1)), this
    )
  }).prototype = S.fn),
    (D = S(T))
  const H = /^(?:parents|prev(?:Until|All))/
  const L = { children: !0, contents: !0, next: !0, prev: !0 }
  function O(e, t) {
    for (; (e = e[t]) && e.nodeType !== 1; );
    return e
  }
  S.fn.extend({
    has(e) {
      const t = S(e, this)
      const n = t.length
      return this.filter(function () {
        for (let e = 0; e < n; e++) if (S.contains(this, t[e])) return !0
      })
    },
    closest(e, t) {
      let n
      let i = 0
      const o = this.length
      const r = []
      const s = typeof e !== 'string' && S(e)
      if (!$.test(e))
        for (; i < o; i++)
          for (n = this[i]; n && n !== t; n = n.parentNode)
            if (
              n.nodeType < 11 &&
              (s
                ? s.index(n) > -1
                : n.nodeType === 1 && S.find.matchesSelector(n, e))
            ) {
              r.push(n)
              break
            }
      return this.pushStack(r.length > 1 ? S.uniqueSort(r) : r)
    },
    index(e) {
      return e
        ? typeof e === 'string'
          ? o.call(S(e), this[0])
          : o.call(this, e.jquery ? e[0] : e)
        : this[0] && this[0].parentNode
        ? this.first().prevAll().length
        : -1
    },
    add(e, t) {
      return this.pushStack(S.uniqueSort(S.merge(this.get(), S(e, t))))
    },
    addBack(e) {
      return this.add(e == null ? this.prevObject : this.prevObject.filter(e))
    },
  }),
    S.each(
      {
        parent(e) {
          e = e.parentNode
          return e && e.nodeType !== 11 ? e : null
        },
        parents(e) {
          return x(e, 'parentNode')
        },
        parentsUntil(e, t, n) {
          return x(e, 'parentNode', n)
        },
        next(e) {
          return O(e, 'nextSibling')
        },
        prev(e) {
          return O(e, 'previousSibling')
        },
        nextAll(e) {
          return x(e, 'nextSibling')
        },
        prevAll(e) {
          return x(e, 'previousSibling')
        },
        nextUntil(e, t, n) {
          return x(e, 'nextSibling', n)
        },
        prevUntil(e, t, n) {
          return x(e, 'previousSibling', n)
        },
        siblings(e) {
          return C((e.parentNode || {}).firstChild, e)
        },
        children(e) {
          return C(e.firstChild)
        },
        contents(e) {
          return e.contentDocument || S.merge([], e.childNodes)
        },
      },
      function (i, o) {
        S.fn[i] = function (e, t) {
          let n = S.map(this, o, e)
          return (
            i.slice(-5) !== 'Until' && (t = e),
            t && typeof t === 'string' && (n = S.filter(t, n)),
            this.length > 1 &&
              (L[i] || S.uniqueSort(n), H.test(i) && n.reverse()),
            this.pushStack(n)
          )
        }
      }
    )
  const P = /[^\x20\t\r\n\f]+/g
  function q(e) {
    return e
  }
  function M(e) {
    throw e
  }
  function _(e, t, n) {
    let i
    try {
      e && S.isFunction((i = e.promise))
        ? i.call(e).done(t).fail(n)
        : e && S.isFunction((i = e.then))
        ? i.call(e, t, n)
        : t.call(void 0, e)
    } catch (e) {
      n.call(void 0, e)
    }
  }
  ;(S.Callbacks = function (i) {
    let e, n
    i =
      typeof i === 'string'
        ? ((e = i),
          (n = {}),
          S.each(e.match(P) || [], function (e, t) {
            n[t] = !0
          }),
          n)
        : S.extend({}, i)
    function o() {
      for (a = i.once, s = r = !0; c.length; d = -1)
        for (t = c.shift(); ++d < l.length; )
          !1 === l[d].apply(t[0], t[1]) &&
            i.stopOnFalse &&
            ((d = l.length), (t = !1))
      i.memory || (t = !1), (r = !1), a && (l = t ? [] : '')
    }
    let r
    let t
    let s
    let a
    var l = []
    var c = []
    var d = -1
    var u = {
      add() {
        return (
          l &&
            (t && !r && ((d = l.length - 1), c.push(t)),
            (function n(e) {
              S.each(e, function (e, t) {
                S.isFunction(t)
                  ? (i.unique && u.has(t)) || l.push(t)
                  : t && t.length && S.type(t) !== 'string' && n(t)
              })
            })(arguments),
            t && !r && o()),
          this
        )
      },
      remove() {
        return (
          S.each(arguments, function (e, t) {
            for (var n; (n = S.inArray(t, l, n)) > -1; )
              l.splice(n, 1), n <= d && d--
          }),
          this
        )
      },
      has(e) {
        return e ? S.inArray(e, l) > -1 : l.length > 0
      },
      empty() {
        return (l = l && []), this
      },
      disable() {
        return (a = c = []), (l = t = ''), this
      },
      disabled() {
        return !l
      },
      lock() {
        return (a = c = []), t || r || (l = t = ''), this
      },
      locked() {
        return !!a
      },
      fireWith(e, t) {
        return (
          a ||
            ((t = [e, (t = t || []).slice ? t.slice() : t]),
            c.push(t),
            r || o()),
          this
        )
      },
      fire() {
        return u.fireWith(this, arguments), this
      },
      fired() {
        return !!s
      },
    }
    return u
  }),
    S.extend({
      Deferred(e) {
        const r = [
          [
            'notify',
            'progress',
            S.Callbacks('memory'),
            S.Callbacks('memory'),
            2,
          ],
          [
            'resolve',
            'done',
            S.Callbacks('once memory'),
            S.Callbacks('once memory'),
            0,
            'resolved',
          ],
          [
            'reject',
            'fail',
            S.Callbacks('once memory'),
            S.Callbacks('once memory'),
            1,
            'rejected',
          ],
        ]
        let o = 'pending'
        var s = {
          state() {
            return o
          },
          always() {
            return a.done(arguments).fail(arguments), this
          },
          catch(e) {
            return s.then(null, e)
          },
          pipe() {
            let o = arguments
            return S.Deferred(function (i) {
              S.each(r, function (e, t) {
                const n = S.isFunction(o[t[4]]) && o[t[4]]
                a[t[1]](function () {
                  const e = n && n.apply(this, arguments)
                  e && S.isFunction(e.promise)
                    ? e
                        .promise()
                        .progress(i.notify)
                        .done(i.resolve)
                        .fail(i.reject)
                    : i[t[0] + 'With'](this, n ? [e] : arguments)
                })
              }),
                (o = null)
            }).promise()
          },
          then(t, n, i) {
            let l = 0
            function c(o, r, s, a) {
              return function () {
                function e() {
                  let e, t
                  if (!(o < l)) {
                    if ((e = s.apply(n, i)) === r.promise())
                      throw new TypeError('Thenable self-resolution')
                    ;(t =
                      e &&
                      (_typeof(e) == 'object' || typeof e === 'function') &&
                      e.then),
                      S.isFunction(t)
                        ? a
                          ? t.call(e, c(l, r, q, a), c(l, r, M, a))
                          : (l++,
                            t.call(
                              e,
                              c(l, r, q, a),
                              c(l, r, M, a),
                              c(l, r, q, r.notifyWith)
                            ))
                        : (s !== q && ((n = void 0), (i = [e])),
                          (a || r.resolveWith)(n, i))
                  }
                }
                var n = this
                var i = arguments
                var t = a
                  ? e
                  : function () {
                      try {
                        e()
                      } catch (e) {
                        S.Deferred.exceptionHook &&
                          S.Deferred.exceptionHook(e, t.stackTrace),
                          l <= o + 1 &&
                            (s !== M && ((n = void 0), (i = [e])),
                            r.rejectWith(n, i))
                      }
                    }
                o
                  ? t()
                  : (S.Deferred.getStackHook &&
                      (t.stackTrace = S.Deferred.getStackHook()),
                    k.setTimeout(t))
              }
            }
            return S.Deferred(function (e) {
              r[0][3].add(c(0, e, S.isFunction(i) ? i : q, e.notifyWith)),
                r[1][3].add(c(0, e, S.isFunction(t) ? t : q)),
                r[2][3].add(c(0, e, S.isFunction(n) ? n : M))
            }).promise()
          },
          promise(e) {
            return e != null ? S.extend(e, s) : s
          },
        }
        var a = {}
        return (
          S.each(r, function (e, t) {
            const n = t[2]
            const i = t[5]
            ;(s[t[1]] = n.add),
              i &&
                n.add(
                  function () {
                    o = i
                  },
                  r[3 - e][2].disable,
                  r[0][2].lock
                ),
              n.add(t[3].fire),
              (a[t[0]] = function () {
                return (
                  a[t[0] + 'With'](this === a ? void 0 : this, arguments), this
                )
              }),
              (a[t[0] + 'With'] = n.fireWith)
          }),
          s.promise(a),
          e && e.call(a, a),
          a
        )
      },
      when(e) {
        function t(t) {
          return function (e) {
            ;(o[t] = this),
              (r[t] = arguments.length > 1 ? a.call(arguments) : e),
              --n || s.resolveWith(o, r)
          }
        }
        var n = arguments.length
        let i = n
        var o = Array(i)
        var r = a.call(arguments)
        var s = S.Deferred()
        if (
          n <= 1 &&
          (_(e, s.done(t(i)).resolve, s.reject),
          s.state() === 'pending' || S.isFunction(r[i] && r[i].then))
        )
          return s.then()
        for (; i--; ) _(r[i], t(i), s.reject)
        return s.promise()
      },
    })
  const I = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/
  ;(S.Deferred.exceptionHook = function (e, t) {
    k.console &&
      k.console.warn &&
      e &&
      I.test(e.name) &&
      k.console.warn('jQuery.Deferred exception: ' + e.message, e.stack, t)
  }),
    (S.readyException = function (e) {
      k.setTimeout(function () {
        throw e
      })
    })
  const F = S.Deferred()
  function z() {
    T.removeEventListener('DOMContentLoaded', z),
      k.removeEventListener('load', z),
      S.ready()
  }
  ;(S.fn.ready = function (e) {
    return (
      F.then(e).catch(function (e) {
        S.readyException(e)
      }),
      this
    )
  }),
    S.extend({
      isReady: !1,
      readyWait: 1,
      holdReady(e) {
        e ? S.readyWait++ : S.ready(!0)
      },
      ready(e) {
        ;(!0 === e ? --S.readyWait : S.isReady) ||
          ((S.isReady = !0) !== e && --S.readyWait > 0) ||
          F.resolveWith(T, [S])
      },
    }),
    (S.ready.then = F.then),
    T.readyState === 'complete' ||
    (T.readyState !== 'loading' && !T.documentElement.doScroll)
      ? k.setTimeout(S.ready)
      : (T.addEventListener('DOMContentLoaded', z),
        k.addEventListener('load', z))
  function W(e, t, n, i, o, r, s) {
    let a = 0
    const l = e.length
    let c = n == null
    if (S.type(n) === 'object')
      for (a in ((o = !0), n)) W(e, t, a, n[a], !0, r, s)
    else if (
      void 0 !== i &&
      ((o = !0),
      S.isFunction(i) || (s = !0),
      c &&
        (t = s
          ? (t.call(e, i), null)
          : ((c = t),
            function (e, t, n) {
              return c.call(S(e), n)
            })),
      t)
    )
      for (; a < l; a++) t(e[a], n, s ? i : i.call(e[a], a, t(e[a], n)))
    return o ? e : c ? t.call(e) : l ? t(e[0], n) : r
  }
  function R(e) {
    return e.nodeType === 1 || e.nodeType === 9 || !+e.nodeType
  }
  function B() {
    this.expando = S.expando + B.uid++
  }
  ;(B.uid = 1),
    (B.prototype = {
      cache(e) {
        let t = e[this.expando]
        return (
          t ||
            ((t = {}),
            R(e) &&
              (e.nodeType
                ? (e[this.expando] = t)
                : Object.defineProperty(e, this.expando, {
                    value: t,
                    configurable: !0,
                  }))),
          t
        )
      },
      set(e, t, n) {
        let i
        const o = this.cache(e)
        if (typeof t === 'string') o[S.camelCase(t)] = n
        else for (i in t) o[S.camelCase(i)] = t[i]
        return o
      },
      get(e, t) {
        return void 0 === t
          ? this.cache(e)
          : e[this.expando] && e[this.expando][S.camelCase(t)]
      },
      access(e, t, n) {
        return void 0 === t || (t && typeof t === 'string' && void 0 === n)
          ? this.get(e, t)
          : (this.set(e, t, n), void 0 !== n ? n : t)
      },
      remove(e, t) {
        let n
        const i = e[this.expando]
        if (void 0 !== i) {
          if (void 0 !== t) {
            n = (t = S.isArray(t)
              ? t.map(S.camelCase)
              : (t = S.camelCase(t)) in i
              ? [t]
              : t.match(P) || []).length
            for (; n--; ) delete i[t[n]]
          }
          ;(void 0 !== t && !S.isEmptyObject(i)) ||
            (e.nodeType ? (e[this.expando] = void 0) : delete e[this.expando])
        }
      },
      hasData(e) {
        e = e[this.expando]
        return void 0 !== e && !S.isEmptyObject(e)
      },
    })
  const U = new B()
  const X = new B()
  const Y = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/
  const V = /[A-Z]/g
  function G(e, t, n) {
    let i, o
    if (void 0 === n && e.nodeType === 1)
      if (
        ((i = 'data-' + t.replace(V, '-$&').toLowerCase()),
        typeof (n = e.getAttribute(i)) === 'string')
      ) {
        try {
          n =
            (o = n) === 'true' ||
            (o !== 'false' &&
              (o === 'null'
                ? null
                : o === +o + ''
                ? +o
                : Y.test(o)
                ? JSON.parse(o)
                : o))
        } catch (e) {}
        X.set(e, t, n)
      } else n = void 0
    return n
  }
  S.extend({
    hasData(e) {
      return X.hasData(e) || U.hasData(e)
    },
    data(e, t, n) {
      return X.access(e, t, n)
    },
    removeData(e, t) {
      X.remove(e, t)
    },
    _data(e, t, n) {
      return U.access(e, t, n)
    },
    _removeData(e, t) {
      U.remove(e, t)
    },
  }),
    S.fn.extend({
      data(n, e) {
        let t
        let i
        let o
        const r = this[0]
        const s = r && r.attributes
        if (void 0 !== n)
          return _typeof(n) == 'object'
            ? this.each(function () {
                X.set(this, n)
              })
            : W(
                this,
                function (e) {
                  let t
                  if (r && void 0 === e) {
                    if (void 0 !== (t = X.get(r, n))) return t
                    if (void 0 !== (t = G(r, n))) return t
                  } else
                    this.each(function () {
                      X.set(this, n, e)
                    })
                },
                null,
                e,
                arguments.length > 1,
                null,
                !0
              )
        if (
          this.length &&
          ((o = X.get(r)), r.nodeType === 1 && !U.get(r, 'hasDataAttrs'))
        ) {
          for (t = s.length; t--; )
            s[t] &&
              (i = s[t].name).indexOf('data-') === 0 &&
              ((i = S.camelCase(i.slice(5))), G(r, i, o[i]))
          U.set(r, 'hasDataAttrs', !0)
        }
        return o
      },
      removeData(e) {
        return this.each(function () {
          X.remove(this, e)
        })
      },
    }),
    S.extend({
      queue(e, t, n) {
        let i
        if (e)
          return (
            (t = (t || 'fx') + 'queue'),
            (i = U.get(e, t)),
            n &&
              (!i || S.isArray(n)
                ? (i = U.access(e, t, S.makeArray(n)))
                : i.push(n)),
            i || []
          )
      },
      dequeue(e, t) {
        t = t || 'fx'
        const n = S.queue(e, t)
        let i = n.length
        let o = n.shift()
        const r = S._queueHooks(e, t)
        o === 'inprogress' && ((o = n.shift()), i--),
          o &&
            (t === 'fx' && n.unshift('inprogress'),
            delete r.stop,
            o.call(
              e,
              function () {
                S.dequeue(e, t)
              },
              r
            )),
          !i && r && r.empty.fire()
      },
      _queueHooks(e, t) {
        const n = t + 'queueHooks'
        return (
          U.get(e, n) ||
          U.access(e, n, {
            empty: S.Callbacks('once memory').add(function () {
              U.remove(e, [t + 'queue', n])
            }),
          })
        )
      },
    }),
    S.fn.extend({
      queue(t, n) {
        let e = 2
        return (
          typeof t !== 'string' && ((n = t), (t = 'fx'), e--),
          arguments.length < e
            ? S.queue(this[0], t)
            : void 0 === n
            ? this
            : this.each(function () {
                const e = S.queue(this, t, n)
                S._queueHooks(this, t),
                  t === 'fx' && e[0] !== 'inprogress' && S.dequeue(this, t)
              })
        )
      },
      dequeue(e) {
        return this.each(function () {
          S.dequeue(this, e)
        })
      },
      clearQueue(e) {
        return this.queue(e || 'fx', [])
      },
      promise(e, t) {
        function n() {
          --o || r.resolveWith(s, [s])
        }
        let i
        var o = 1
        var r = S.Deferred()
        var s = this
        let a = this.length
        for (
          typeof e !== 'string' && ((t = e), (e = void 0)), e = e || 'fx';
          a--;

        )
          (i = U.get(s[a], e + 'queueHooks')) &&
            i.empty &&
            (o++, i.empty.add(n))
        return n(), r.promise(t)
      },
    })
  function Q(e, t, n, i) {
    let o
    const r = {}
    for (o in t) (r[o] = e.style[o]), (e.style[o] = t[o])
    for (o in ((i = n.apply(e, i || [])), t)) e.style[o] = r[o]
    return i
  }
  var u = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source
  const J = new RegExp('^(?:([+-])=|)(' + u + ')([a-z%]*)$', 'i')
  const K = ['Top', 'Right', 'Bottom', 'Left']
  const Z = function (e, t) {
    return (
      (e = t || e).style.display === 'none' ||
      (e.style.display === '' &&
        S.contains(e.ownerDocument, e) &&
        S.css(e, 'display') === 'none')
    )
  }
  function ee(e, t, n, i) {
    let o
    let r = 1
    let s = 20
    const a = i
      ? function () {
          return i.cur()
        }
      : function () {
          return S.css(e, t, '')
        }
    const l = a()
    let c = (n && n[3]) || (S.cssNumber[t] ? '' : 'px')
    let d = (S.cssNumber[t] || (c !== 'px' && +l)) && J.exec(S.css(e, t))
    if (d && d[3] !== c)
      for (
        c = c || d[3], n = n || [], d = +l || 1;
        (d /= r = r || '.5'),
          S.style(e, t, d + c),
          r !== (r = a() / l) && r !== 1 && --s;

      );
    return (
      n &&
        ((d = +d || +l || 0),
        (o = n[1] ? d + (n[1] + 1) * n[2] : +n[2]),
        i && ((i.unit = c), (i.start = d), (i.end = o))),
      o
    )
  }
  const te = {}
  function ne(e, t) {
    for (var n, i, o, r, s, a = [], l = 0, c = e.length; l < c; l++)
      (i = e[l]).style &&
        ((n = i.style.display),
        t
          ? (n === 'none' &&
              ((a[l] = U.get(i, 'display') || null),
              a[l] || (i.style.display = '')),
            i.style.display === '' &&
              Z(i) &&
              (a[l] =
                ((s = r = void 0),
                (r = (o = i).ownerDocument),
                (s = o.nodeName),
                (o = te[s]) ||
                  ((r = r.body.appendChild(r.createElement(s))),
                  (o = S.css(r, 'display')),
                  r.parentNode.removeChild(r),
                  o === 'none' && (o = 'block'),
                  (te[s] = o)))))
          : n !== 'none' && ((a[l] = 'none'), U.set(i, 'display', n)))
    for (l = 0; l < c; l++) a[l] != null && (e[l].style.display = a[l])
    return e
  }
  S.fn.extend({
    show() {
      return ne(this, !0)
    },
    hide() {
      return ne(this)
    },
    toggle(e) {
      return typeof e === 'boolean'
        ? e
          ? this.show()
          : this.hide()
        : this.each(function () {
            Z(this) ? S(this).show() : S(this).hide()
          })
    },
  })
  const ie = /^(?:checkbox|radio)$/i
  const oe = /<([a-z][^\/\0>\x20\t\r\n\f]+)/i
  const re = /^$|\/(?:java|ecma)script/i
  const se = {
    option: [1, "<select multiple='multiple'>", '</select>'],
    thead: [1, '<table>', '</table>'],
    col: [2, '<table><colgroup>', '</colgroup></table>'],
    tr: [2, '<table><tbody>', '</tbody></table>'],
    td: [3, '<table><tbody><tr>', '</tr></tbody></table>'],
    _default: [0, '', ''],
  }
  function ae(e, t) {
    const n =
      void 0 !== e.getElementsByTagName
        ? e.getElementsByTagName(t || '*')
        : void 0 !== e.querySelectorAll
        ? e.querySelectorAll(t || '*')
        : []
    return void 0 === t || (t && S.nodeName(e, t)) ? S.merge([e], n) : n
  }
  function le(e, t) {
    for (let n = 0, i = e.length; n < i; n++)
      U.set(e[n], 'globalEval', !t || U.get(t[n], 'globalEval'))
  }
  ;(se.optgroup = se.option),
    (se.tbody = se.tfoot = se.colgroup = se.caption = se.thead),
    (se.th = se.td)
  const ce = /<|&#?\w+;/
  function de(e, t, n, i, o) {
    for (
      var r,
        s,
        a,
        l,
        c,
        d = t.createDocumentFragment(),
        u = [],
        p = 0,
        f = e.length;
      p < f;
      p++
    )
      if ((r = e[p]) || r === 0)
        if (S.type(r) === 'object') S.merge(u, r.nodeType ? [r] : r)
        else if (ce.test(r)) {
          for (
            s = s || d.appendChild(t.createElement('div')),
              a = (oe.exec(r) || ['', ''])[1].toLowerCase(),
              a = se[a] || se._default,
              s.innerHTML = a[1] + S.htmlPrefilter(r) + a[2],
              c = a[0];
            c--;

          )
            s = s.lastChild
          S.merge(u, s.childNodes), ((s = d.firstChild).textContent = '')
        } else u.push(t.createTextNode(r))
    for (d.textContent = '', p = 0; (r = u[p++]); )
      if (i && S.inArray(r, i) > -1) o && o.push(r)
      else if (
        ((l = S.contains(r.ownerDocument, r)),
        (s = ae(d.appendChild(r), 'script')),
        l && le(s),
        n)
      )
        for (c = 0; (r = s[c++]); ) re.test(r.type || '') && n.push(r)
    return d
  }
  ;(t = T.createDocumentFragment().appendChild(T.createElement('div'))),
    (b = T.createElement('input')).setAttribute('type', 'radio'),
    b.setAttribute('checked', 'checked'),
    b.setAttribute('name', 't'),
    t.appendChild(b),
    (v.checkClone = t.cloneNode(!0).cloneNode(!0).lastChild.checked),
    (t.innerHTML = '<textarea>x</textarea>'),
    (v.noCloneChecked = !!t.cloneNode(!0).lastChild.defaultValue)
  const ue = T.documentElement
  const pe = /^key/
  const fe = /^(?:mouse|pointer|contextmenu|drag|drop)|click/
  const he = /^([^.]*)(?:\.(.+)|)/
  function ge() {
    return !0
  }
  function ve() {
    return !1
  }
  function ye() {
    try {
      return T.activeElement
    } catch (e) {}
  }
  function me(e, t, n, i, o, r) {
    let s, a
    if (_typeof(t) == 'object') {
      for (a in (typeof n !== 'string' && ((i = i || n), (n = void 0)), t))
        me(e, a, n, i, t[a], r)
      return e
    }
    if (
      (i == null && o == null
        ? ((o = n), (i = n = void 0))
        : o == null &&
          (typeof n === 'string'
            ? ((o = i), (i = void 0))
            : ((o = i), (i = n), (n = void 0))),
      !1 === o)
    )
      o = ve
    else if (!o) return e
    return (
      r === 1 &&
        ((s = o),
        ((o = function (e) {
          return S().off(e), s.apply(this, arguments)
        }).guid = s.guid || (s.guid = S.guid++))),
      e.each(function () {
        S.event.add(this, t, o, i, n)
      })
    )
  }
  ;(S.event = {
    global: {},
    add(t, e, n, i, o) {
      let r
      let s
      let a
      let l
      let c
      let d
      let u
      let p
      let f
      const h = U.get(t)
      if (h)
        for (
          n.handler && ((n = (r = n).handler), (o = r.selector)),
            o && S.find.matchesSelector(ue, o),
            n.guid || (n.guid = S.guid++),
            (a = h.events) || (a = h.events = {}),
            (s = h.handle) ||
              (s = h.handle = function (e) {
                return void 0 !== S && S.event.triggered !== e.type
                  ? S.event.dispatch.apply(t, arguments)
                  : void 0
              }),
            l = (e = (e || '').match(P) || ['']).length;
          l--;

        )
          (u = f = (c = he.exec(e[l]) || [])[1]),
            (p = (c[2] || '').split('.').sort()),
            u &&
              ((d = S.event.special[u] || {}),
              (u = (o ? d.delegateType : d.bindType) || u),
              (d = S.event.special[u] || {}),
              (c = S.extend(
                {
                  type: u,
                  origType: f,
                  data: i,
                  handler: n,
                  guid: n.guid,
                  selector: o,
                  needsContext: o && S.expr.match.needsContext.test(o),
                  namespace: p.join('.'),
                },
                r
              )),
              (f = a[u]) ||
                (((f = a[u] = []).delegateCount = 0),
                (d.setup && !1 !== d.setup.call(t, i, p, s)) ||
                  (t.addEventListener && t.addEventListener(u, s))),
              d.add &&
                (d.add.call(t, c), c.handler.guid || (c.handler.guid = n.guid)),
              o ? f.splice(f.delegateCount++, 0, c) : f.push(c),
              (S.event.global[u] = !0))
    },
    remove(e, t, n, i, o) {
      let r
      let s
      let a
      let l
      let c
      let d
      let u
      let p
      let f
      let h
      let g
      const v = U.hasData(e) && U.get(e)
      if (v && (l = v.events)) {
        for (c = (t = (t || '').match(P) || ['']).length; c--; )
          if (
            ((f = g = (a = he.exec(t[c]) || [])[1]),
            (h = (a[2] || '').split('.').sort()),
            f)
          ) {
            for (
              u = S.event.special[f] || {},
                p = l[(f = (i ? u.delegateType : u.bindType) || f)] || [],
                a =
                  a[2] &&
                  new RegExp('(^|\\.)' + h.join('\\.(?:.*\\.|)') + '(\\.|$)'),
                s = r = p.length;
              r--;

            )
              (d = p[r]),
                (!o && g !== d.origType) ||
                  (n && n.guid !== d.guid) ||
                  (a && !a.test(d.namespace)) ||
                  (i && i !== d.selector && (i !== '**' || !d.selector)) ||
                  (p.splice(r, 1),
                  d.selector && p.delegateCount--,
                  u.remove && u.remove.call(e, d))
            s &&
              !p.length &&
              ((u.teardown && !1 !== u.teardown.call(e, h, v.handle)) ||
                S.removeEvent(e, f, v.handle),
              delete l[f])
          } else for (f in l) S.event.remove(e, f + t[c], n, i, !0)
        S.isEmptyObject(l) && U.remove(e, 'handle events')
      }
    },
    dispatch(e) {
      let t
      let n
      let i
      let o
      let r
      const s = S.event.fix(e)
      const a = new Array(arguments.length)
      const l = (U.get(this, 'events') || {})[s.type] || []
      var e = S.event.special[s.type] || {}
      for (a[0] = s, t = 1; t < arguments.length; t++) a[t] = arguments[t]
      if (
        ((s.delegateTarget = this),
        !e.preDispatch || !1 !== e.preDispatch.call(this, s))
      ) {
        for (
          r = S.event.handlers.call(this, s, l), t = 0;
          (i = r[t++]) && !s.isPropagationStopped();

        )
          for (
            s.currentTarget = i.elem, n = 0;
            (o = i.handlers[n++]) && !s.isImmediatePropagationStopped();

          )
            (s.rnamespace && !s.rnamespace.test(o.namespace)) ||
              ((s.handleObj = o),
              (s.data = o.data),
              void 0 !==
                (o = (
                  (S.event.special[o.origType] || {}).handle || o.handler
                ).apply(i.elem, a)) &&
                !1 === (s.result = o) &&
                (s.preventDefault(), s.stopPropagation()))
        return e.postDispatch && e.postDispatch.call(this, s), s.result
      }
    },
    handlers(e, t) {
      let n
      let i
      let o
      let r
      let s
      const a = []
      const l = t.delegateCount
      let c = e.target
      if (l && c.nodeType && !(e.type === 'click' && e.button >= 1))
        for (; c !== this; c = c.parentNode || this)
          if (c.nodeType === 1 && (e.type !== 'click' || !0 !== c.disabled)) {
            for (r = [], s = {}, n = 0; n < l; n++)
              void 0 === s[(o = (i = t[n]).selector + ' ')] &&
                (s[o] = i.needsContext
                  ? S(o, this).index(c) > -1
                  : S.find(o, this, null, [c]).length),
                s[o] && r.push(i)
            r.length && a.push({ elem: c, handlers: r })
          }
      return (
        (c = this), l < t.length && a.push({ elem: c, handlers: t.slice(l) }), a
      )
    },
    addProp(t, e) {
      Object.defineProperty(S.Event.prototype, t, {
        enumerable: !0,
        configurable: !0,
        get: S.isFunction(e)
          ? function () {
              if (this.originalEvent) return e(this.originalEvent)
            }
          : function () {
              if (this.originalEvent) return this.originalEvent[t]
            },
        set(e) {
          Object.defineProperty(this, t, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: e,
          })
        },
      })
    },
    fix(e) {
      return e[S.expando] ? e : new S.Event(e)
    },
    special: {
      load: { noBubble: !0 },
      focus: {
        trigger() {
          if (this !== ye() && this.focus) return this.focus(), !1
        },
        delegateType: 'focusin',
      },
      blur: {
        trigger() {
          if (this === ye() && this.blur) return this.blur(), !1
        },
        delegateType: 'focusout',
      },
      click: {
        trigger() {
          if (
            this.type === 'checkbox' &&
            this.click &&
            S.nodeName(this, 'input')
          )
            return this.click(), !1
        },
        _default(e) {
          return S.nodeName(e.target, 'a')
        },
      },
      beforeunload: {
        postDispatch(e) {
          void 0 !== e.result &&
            e.originalEvent &&
            (e.originalEvent.returnValue = e.result)
        },
      },
    },
  }),
    (S.removeEvent = function (e, t, n) {
      e.removeEventListener && e.removeEventListener(t, n)
    }),
    (S.Event = function (e, t) {
      return this instanceof S.Event
        ? (e && e.type
            ? ((this.originalEvent = e),
              (this.type = e.type),
              (this.isDefaultPrevented =
                e.defaultPrevented ||
                (void 0 === e.defaultPrevented && !1 === e.returnValue)
                  ? ge
                  : ve),
              (this.target =
                e.target && e.target.nodeType === 3
                  ? e.target.parentNode
                  : e.target),
              (this.currentTarget = e.currentTarget),
              (this.relatedTarget = e.relatedTarget))
            : (this.type = e),
          t && S.extend(this, t),
          (this.timeStamp = (e && e.timeStamp) || S.now()),
          void (this[S.expando] = !0))
        : new S.Event(e, t)
    }),
    (S.Event.prototype = {
      constructor: S.Event,
      isDefaultPrevented: ve,
      isPropagationStopped: ve,
      isImmediatePropagationStopped: ve,
      isSimulated: !1,
      preventDefault() {
        const e = this.originalEvent
        ;(this.isDefaultPrevented = ge),
          e && !this.isSimulated && e.preventDefault()
      },
      stopPropagation() {
        const e = this.originalEvent
        ;(this.isPropagationStopped = ge),
          e && !this.isSimulated && e.stopPropagation()
      },
      stopImmediatePropagation() {
        const e = this.originalEvent
        ;(this.isImmediatePropagationStopped = ge),
          e && !this.isSimulated && e.stopImmediatePropagation(),
          this.stopPropagation()
      },
    }),
    S.each(
      {
        altKey: !0,
        bubbles: !0,
        cancelable: !0,
        changedTouches: !0,
        ctrlKey: !0,
        detail: !0,
        eventPhase: !0,
        metaKey: !0,
        pageX: !0,
        pageY: !0,
        shiftKey: !0,
        view: !0,
        char: !0,
        charCode: !0,
        key: !0,
        keyCode: !0,
        button: !0,
        buttons: !0,
        clientX: !0,
        clientY: !0,
        offsetX: !0,
        offsetY: !0,
        pointerId: !0,
        pointerType: !0,
        screenX: !0,
        screenY: !0,
        targetTouches: !0,
        toElement: !0,
        touches: !0,
        which(e) {
          const t = e.button
          return e.which == null && pe.test(e.type)
            ? e.charCode != null
              ? e.charCode
              : e.keyCode
            : !e.which && void 0 !== t && fe.test(e.type)
            ? 1 & t
              ? 1
              : 2 & t
              ? 3
              : 4 & t
              ? 2
              : 0
            : e.which
        },
      },
      S.event.addProp
    ),
    S.each(
      {
        mouseenter: 'mouseover',
        mouseleave: 'mouseout',
        pointerenter: 'pointerover',
        pointerleave: 'pointerout',
      },
      function (e, o) {
        S.event.special[e] = {
          delegateType: o,
          bindType: o,
          handle(e) {
            let t
            const n = e.relatedTarget
            const i = e.handleObj
            return (
              (n && (n === this || S.contains(this, n))) ||
                ((e.type = i.origType),
                (t = i.handler.apply(this, arguments)),
                (e.type = o)),
              t
            )
          },
        }
      }
    ),
    S.fn.extend({
      on(e, t, n, i) {
        return me(this, e, t, n, i)
      },
      one(e, t, n, i) {
        return me(this, e, t, n, i, 1)
      },
      off(e, t, n) {
        let i, o
        if (e && e.preventDefault && e.handleObj)
          return (
            (i = e.handleObj),
            S(e.delegateTarget).off(
              i.namespace ? i.origType + '.' + i.namespace : i.origType,
              i.selector,
              i.handler
            ),
            this
          )
        if (_typeof(e) != 'object')
          return (
            (!1 !== t && typeof t !== 'function') || ((n = t), (t = void 0)),
            !1 === n && (n = ve),
            this.each(function () {
              S.event.remove(this, e, n, t)
            })
          )
        for (o in e) this.off(o, t, e[o])
        return this
      },
    })
  const we = /<(?!area|br|col|embed|hr|img|input|link|meta|param)(([a-z][^\/\0>\x20\t\r\n\f]*)[^>]*)\/>/gi
  const be = /<script|<style|<link/i
  const xe = /checked\s*(?:[^=]|=\s*.checked.)/i
  const ke = /^true\/(.*)/
  const Te = /^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g
  function Se(e, t) {
    return (
      (S.nodeName(e, 'table') &&
        S.nodeName(t.nodeType !== 11 ? t : t.firstChild, 'tr') &&
        e.getElementsByTagName('tbody')[0]) ||
      e
    )
  }
  function Ce(e) {
    return (e.type = (e.getAttribute('type') !== null) + '/' + e.type), e
  }
  function $e(e) {
    const t = ke.exec(e.type)
    return t ? (e.type = t[1]) : e.removeAttribute('type'), e
  }
  function Ae(e, t) {
    let n, i, o, r, s, a
    if (t.nodeType === 1) {
      if (
        U.hasData(e) &&
        ((r = U.access(e)), (s = U.set(t, r)), (a = r.events))
      )
        for (o in (delete s.handle, (s.events = {}), a))
          for (n = 0, i = a[o].length; n < i; n++) S.event.add(t, o, a[o][n])
      X.hasData(e) && ((e = X.access(e)), (e = S.extend({}, e)), X.set(t, e))
    }
  }
  function je(n, i, o, r) {
    i = g.apply([], i)
    let e
    let t
    let s
    let a
    let l
    let c
    let d = 0
    const u = n.length
    const p = u - 1
    const f = i[0]
    const h = S.isFunction(f)
    if (h || (u > 1 && typeof f === 'string' && !v.checkClone && xe.test(f)))
      return n.each(function (e) {
        const t = n.eq(e)
        h && (i[0] = f.call(this, e, t.html())), je(t, i, o, r)
      })
    if (
      u &&
      ((t = (e = de(i, n[0].ownerDocument, !1, n, r)).firstChild),
      e.childNodes.length === 1 && (e = t),
      t || r)
    ) {
      for (a = (s = S.map(ae(e, 'script'), Ce)).length; d < u; d++)
        (l = e),
          d !== p &&
            ((l = S.clone(l, !0, !0)), a && S.merge(s, ae(l, 'script'))),
          o.call(n[d], l, d)
      if (a)
        for (c = s[s.length - 1].ownerDocument, S.map(s, $e), d = 0; d < a; d++)
          (l = s[d]),
            re.test(l.type || '') &&
              !U.access(l, 'globalEval') &&
              S.contains(c, l) &&
              (l.src
                ? S._evalUrl && S._evalUrl(l.src)
                : y(l.textContent.replace(Te, ''), c))
    }
    return n
  }
  function Ee(e, t, n) {
    for (var i, o = t ? S.filter(t, e) : e, r = 0; (i = o[r]) != null; r++)
      n || i.nodeType !== 1 || S.cleanData(ae(i)),
        i.parentNode &&
          (n && S.contains(i.ownerDocument, i) && le(ae(i, 'script')),
          i.parentNode.removeChild(i))
    return e
  }
  S.extend({
    htmlPrefilter(e) {
      return e.replace(we, '<$1></$2>')
    },
    clone(e, t, n) {
      let i
      let o
      let r
      let s
      let a
      let l
      let c
      const d = e.cloneNode(!0)
      const u = S.contains(e.ownerDocument, e)
      if (
        !(
          v.noCloneChecked ||
          (e.nodeType !== 1 && e.nodeType !== 11) ||
          S.isXMLDoc(e)
        )
      )
        for (s = ae(d), i = 0, o = (r = ae(e)).length; i < o; i++)
          (a = r[i]),
            (l = s[i]),
            (c = void 0),
            (c = l.nodeName.toLowerCase()) === 'input' && ie.test(a.type)
              ? (l.checked = a.checked)
              : (c !== 'input' && c !== 'textarea') ||
                (l.defaultValue = a.defaultValue)
      if (t)
        if (n)
          for (r = r || ae(e), s = s || ae(d), i = 0, o = r.length; i < o; i++)
            Ae(r[i], s[i])
        else Ae(e, d)
      return (s = ae(d, 'script')).length > 0 && le(s, !u && ae(e, 'script')), d
    },
    cleanData(e) {
      for (var t, n, i, o = S.event.special, r = 0; void 0 !== (n = e[r]); r++)
        if (R(n)) {
          if ((t = n[U.expando])) {
            if (t.events)
              for (i in t.events)
                o[i] ? S.event.remove(n, i) : S.removeEvent(n, i, t.handle)
            n[U.expando] = void 0
          }
          n[X.expando] && (n[X.expando] = void 0)
        }
    },
  }),
    S.fn.extend({
      detach(e) {
        return Ee(this, e, !0)
      },
      remove(e) {
        return Ee(this, e)
      },
      text(e) {
        return W(
          this,
          function (e) {
            return void 0 === e
              ? S.text(this)
              : this.empty().each(function () {
                  ;(this.nodeType !== 1 &&
                    this.nodeType !== 11 &&
                    this.nodeType !== 9) ||
                    (this.textContent = e)
                })
          },
          null,
          e,
          arguments.length
        )
      },
      append() {
        return je(this, arguments, function (e) {
          ;(this.nodeType !== 1 &&
            this.nodeType !== 11 &&
            this.nodeType !== 9) ||
            Se(this, e).appendChild(e)
        })
      },
      prepend() {
        return je(this, arguments, function (e) {
          let t
          ;(this.nodeType !== 1 &&
            this.nodeType !== 11 &&
            this.nodeType !== 9) ||
            (t = Se(this, e)).insertBefore(e, t.firstChild)
        })
      },
      before() {
        return je(this, arguments, function (e) {
          this.parentNode && this.parentNode.insertBefore(e, this)
        })
      },
      after() {
        return je(this, arguments, function (e) {
          this.parentNode && this.parentNode.insertBefore(e, this.nextSibling)
        })
      },
      empty() {
        for (var e, t = 0; (e = this[t]) != null; t++)
          e.nodeType === 1 && (S.cleanData(ae(e, !1)), (e.textContent = ''))
        return this
      },
      clone(e, t) {
        return (
          (e = e != null && e),
          (t = t == null ? e : t),
          this.map(function () {
            return S.clone(this, e, t)
          })
        )
      },
      html(e) {
        return W(
          this,
          function (e) {
            let t = this[0] || {}
            let n = 0
            const i = this.length
            if (void 0 === e && t.nodeType === 1) return t.innerHTML
            if (
              typeof e === 'string' &&
              !be.test(e) &&
              !se[(oe.exec(e) || ['', ''])[1].toLowerCase()]
            ) {
              e = S.htmlPrefilter(e)
              try {
                for (; n < i; n++)
                  (t = this[n] || {}).nodeType === 1 &&
                    (S.cleanData(ae(t, !1)), (t.innerHTML = e))
                t = 0
              } catch (e) {}
            }
            t && this.empty().append(e)
          },
          null,
          e,
          arguments.length
        )
      },
      replaceWith() {
        const n = []
        return je(
          this,
          arguments,
          function (e) {
            const t = this.parentNode
            S.inArray(this, n) < 0 &&
              (S.cleanData(ae(this)), t && t.replaceChild(e, this))
          },
          n
        )
      },
    }),
    S.each(
      {
        appendTo: 'append',
        prependTo: 'prepend',
        insertBefore: 'before',
        insertAfter: 'after',
        replaceAll: 'replaceWith',
      },
      function (e, s) {
        S.fn[e] = function (e) {
          for (var t, n = [], i = S(e), o = i.length - 1, r = 0; r <= o; r++)
            (t = r === o ? this : this.clone(!0)),
              S(i[r])[s](t),
              l.apply(n, t.get())
          return this.pushStack(n)
        }
      }
    )
  let De
  let Ne
  let He
  let Le
  let Oe
  let Pe
  const qe = /^margin/
  const Me = new RegExp('^(' + u + ')(?!px)[a-z%]+$', 'i')
  const _e = function (e) {
    let t = e.ownerDocument.defaultView
    return (t && t.opener) || (t = k), t.getComputedStyle(e)
  }
  function Ie() {
    let e
    Pe &&
      ((Pe.style.cssText =
        'box-sizing:border-box;position:relative;display:block;margin:auto;border:1px;padding:1px;top:1%;width:50%'),
      (Pe.innerHTML = ''),
      ue.appendChild(Oe),
      (e = k.getComputedStyle(Pe)),
      (De = e.top !== '1%'),
      (Le = e.marginLeft === '2px'),
      (Ne = e.width === '4px'),
      (Pe.style.marginRight = '50%'),
      (He = e.marginRight === '4px'),
      ue.removeChild(Oe),
      (Pe = null))
  }
  function Fe(e, t, n) {
    let i
    let o
    const r = e.style
    return (
      (n = n || _e(e)) &&
        ((o = n.getPropertyValue(t) || n[t]) !== '' ||
          S.contains(e.ownerDocument, e) ||
          (o = S.style(e, t)),
        !v.pixelMarginRight() &&
          Me.test(o) &&
          qe.test(t) &&
          ((i = r.width),
          (e = r.minWidth),
          (t = r.maxWidth),
          (r.minWidth = r.maxWidth = r.width = o),
          (o = n.width),
          (r.width = i),
          (r.minWidth = e),
          (r.maxWidth = t))),
      void 0 !== o ? o + '' : o
    )
  }
  function ze(e, t) {
    return {
      get() {
        return e()
          ? void delete this.get
          : (this.get = t).apply(this, arguments)
      },
    }
  }
  ;(Oe = T.createElement('div')),
    (Pe = T.createElement('div')).style &&
      ((Pe.style.backgroundClip = 'content-box'),
      (Pe.cloneNode(!0).style.backgroundClip = ''),
      (v.clearCloneStyle = Pe.style.backgroundClip === 'content-box'),
      (Oe.style.cssText =
        'border:0;width:8px;height:0;top:0;left:-9999px;padding:0;margin-top:1px;position:absolute'),
      Oe.appendChild(Pe),
      S.extend(v, {
        pixelPosition() {
          return Ie(), De
        },
        boxSizingReliable() {
          return Ie(), Ne
        },
        pixelMarginRight() {
          return Ie(), He
        },
        reliableMarginLeft() {
          return Ie(), Le
        },
      }))
  const We = /^(none|table(?!-c[ea]).+)/
  const Re = { position: 'absolute', visibility: 'hidden', display: 'block' }
  const Be = { letterSpacing: '0', fontWeight: '400' }
  const Ue = ['Webkit', 'Moz', 'ms']
  const Xe = T.createElement('div').style
  function Ye(e) {
    if (e in Xe) return e
    for (let t = e[0].toUpperCase() + e.slice(1), n = Ue.length; n--; )
      if ((e = Ue[n] + t) in Xe) return e
  }
  function Ve(e, t, n) {
    const i = J.exec(t)
    return i ? Math.max(0, i[2] - (n || 0)) + (i[3] || 'px') : t
  }
  function Ge(e, t, n, i, o) {
    for (
      var r = 0,
        s = n === (i ? 'border' : 'content') ? 4 : t === 'width' ? 1 : 0;
      s < 4;
      s += 2
    )
      n === 'margin' && (r += S.css(e, n + K[s], !0, o)),
        i
          ? (n === 'content' && (r -= S.css(e, 'padding' + K[s], !0, o)),
            n !== 'margin' && (r -= S.css(e, 'border' + K[s] + 'Width', !0, o)))
          : ((r += S.css(e, 'padding' + K[s], !0, o)),
            n !== 'padding' &&
              (r += S.css(e, 'border' + K[s] + 'Width', !0, o)))
    return r
  }
  function Qe(e, t, n) {
    let i
    let o = !0
    const r = _e(e)
    const s = S.css(e, 'boxSizing', !1, r) === 'border-box'
    if (
      (e.getClientRects().length && (i = e.getBoundingClientRect()[t]),
      i <= 0 || i == null)
    ) {
      if (
        (((i = Fe(e, t, r)) < 0 || i == null) && (i = e.style[t]), Me.test(i))
      )
        return i
      ;(o = s && (v.boxSizingReliable() || i === e.style[t])),
        (i = parseFloat(i) || 0)
    }
    return i + Ge(e, t, n || (s ? 'border' : 'content'), o, r) + 'px'
  }
  function Je(e, t, n, i, o) {
    return new Je.prototype.init(e, t, n, i, o)
  }
  S.extend({
    cssHooks: {
      opacity: {
        get(e, t) {
          if (t) {
            e = Fe(e, 'opacity')
            return e === '' ? '1' : e
          }
        },
      },
    },
    cssNumber: {
      animationIterationCount: !0,
      columnCount: !0,
      fillOpacity: !0,
      flexGrow: !0,
      flexShrink: !0,
      fontWeight: !0,
      lineHeight: !0,
      opacity: !0,
      order: !0,
      orphans: !0,
      widows: !0,
      zIndex: !0,
      zoom: !0,
    },
    cssProps: { float: 'cssFloat' },
    style(e, t, n, i) {
      if (e && e.nodeType !== 3 && e.nodeType !== 8 && e.style) {
        let o
        let r
        let s
        const a = S.camelCase(t)
        const l = e.style
        return (
          (t = S.cssProps[a] || (S.cssProps[a] = Ye(a) || a)),
          (s = S.cssHooks[t] || S.cssHooks[a]),
          void 0 === n
            ? s && 'get' in s && void 0 !== (o = s.get(e, !1, i))
              ? o
              : l[t]
            : ((r = _typeof(n)) === 'string' &&
                (o = J.exec(n)) &&
                o[1] &&
                ((n = ee(e, t, o)), (r = 'number')),
              void (
                n != null &&
                n == n &&
                (r === 'number' &&
                  (n += (o && o[3]) || (S.cssNumber[a] ? '' : 'px')),
                v.clearCloneStyle ||
                  n !== '' ||
                  t.indexOf('background') !== 0 ||
                  (l[t] = 'inherit'),
                (s && 'set' in s && void 0 === (n = s.set(e, n, i))) ||
                  (l[t] = n))
              ))
        )
      }
    },
    css(e, t, n, i) {
      let o
      let r = S.camelCase(t)
      return (
        (t = S.cssProps[r] || (S.cssProps[r] = Ye(r) || r)),
        (r = S.cssHooks[t] || S.cssHooks[r]) &&
          'get' in r &&
          (o = r.get(e, !0, n)),
        void 0 === o && (o = Fe(e, t, i)),
        o === 'normal' && t in Be && (o = Be[t]),
        n === '' || n
          ? ((t = parseFloat(o)), !0 === n || isFinite(t) ? t || 0 : o)
          : o
      )
    },
  }),
    S.each(['height', 'width'], function (e, r) {
      S.cssHooks[r] = {
        get(e, t, n) {
          if (t)
            return !We.test(S.css(e, 'display')) ||
              (e.getClientRects().length && e.getBoundingClientRect().width)
              ? Qe(e, r, n)
              : Q(e, Re, function () {
                  return Qe(e, r, n)
                })
        },
        set(e, t, n) {
          let i
          var o = n && _e(e)
          var o =
            n && Ge(e, r, n, S.css(e, 'boxSizing', !1, o) === 'border-box', o)
          return (
            o &&
              (i = J.exec(t)) &&
              (i[3] || 'px') !== 'px' &&
              ((e.style[r] = t), (t = S.css(e, r))),
            Ve(0, t, o)
          )
        },
      }
    }),
    (S.cssHooks.marginLeft = ze(v.reliableMarginLeft, function (e, t) {
      if (t)
        return (
          (parseFloat(Fe(e, 'marginLeft')) ||
            e.getBoundingClientRect().left -
              Q(e, { marginLeft: 0 }, function () {
                return e.getBoundingClientRect().left
              })) + 'px'
        )
    })),
    S.each({ margin: '', padding: '', border: 'Width' }, function (o, r) {
      ;(S.cssHooks[o + r] = {
        expand(e) {
          for (
            var t = 0, n = {}, i = typeof e === 'string' ? e.split(' ') : [e];
            t < 4;
            t++
          )
            n[o + K[t] + r] = i[t] || i[t - 2] || i[0]
          return n
        },
      }),
        qe.test(o) || (S.cssHooks[o + r].set = Ve)
    }),
    S.fn.extend({
      css(e, t) {
        return W(
          this,
          function (e, t, n) {
            let i
            let o
            const r = {}
            let s = 0
            if (S.isArray(t)) {
              for (i = _e(e), o = t.length; s < o; s++)
                r[t[s]] = S.css(e, t[s], !1, i)
              return r
            }
            return void 0 !== n ? S.style(e, t, n) : S.css(e, t)
          },
          e,
          t,
          arguments.length > 1
        )
      },
    }),
    ((S.Tween = Je).prototype = {
      constructor: Je,
      init(e, t, n, i, o, r) {
        ;(this.elem = e),
          (this.prop = n),
          (this.easing = o || S.easing._default),
          (this.options = t),
          (this.start = this.now = this.cur()),
          (this.end = i),
          (this.unit = r || (S.cssNumber[n] ? '' : 'px'))
      },
      cur() {
        const e = Je.propHooks[this.prop]
        return (e && e.get ? e : Je.propHooks._default).get(this)
      },
      run(e) {
        let t
        const n = Je.propHooks[this.prop]
        return (
          this.options.duration
            ? (this.pos = t = S.easing[this.easing](
                e,
                this.options.duration * e,
                0,
                1,
                this.options.duration
              ))
            : (this.pos = t = e),
          (this.now = (this.end - this.start) * t + this.start),
          this.options.step &&
            this.options.step.call(this.elem, this.now, this),
          (n && n.set ? n : Je.propHooks._default).set(this),
          this
        )
      },
    }),
    (Je.prototype.init.prototype = Je.prototype),
    (Je.propHooks = {
      _default: {
        get(e) {
          return e.elem.nodeType !== 1 ||
            (e.elem[e.prop] != null && e.elem.style[e.prop] == null)
            ? e.elem[e.prop]
            : (e = S.css(e.elem, e.prop, '')) && e !== 'auto'
            ? e
            : 0
        },
        set(e) {
          S.fx.step[e.prop]
            ? S.fx.step[e.prop](e)
            : e.elem.nodeType !== 1 ||
              (e.elem.style[S.cssProps[e.prop]] == null && !S.cssHooks[e.prop])
            ? (e.elem[e.prop] = e.now)
            : S.style(e.elem, e.prop, e.now + e.unit)
        },
      },
    }),
    (Je.propHooks.scrollTop = Je.propHooks.scrollLeft = {
      set(e) {
        e.elem.nodeType && e.elem.parentNode && (e.elem[e.prop] = e.now)
      },
    }),
    (S.easing = {
      linear(e) {
        return e
      },
      swing(e) {
        return 0.5 - Math.cos(e * Math.PI) / 2
      },
      _default: 'swing',
    }),
    (S.fx = Je.prototype.init),
    (S.fx.step = {})
  let Ke
  let Ze
  const et = /^(?:toggle|show|hide)$/
  const tt = /queueHooks$/
  function nt() {
    Ze && (k.requestAnimationFrame(nt), S.fx.tick())
  }
  function it() {
    return (
      k.setTimeout(function () {
        Ke = void 0
      }),
      (Ke = S.now())
    )
  }
  function ot(e, t) {
    let n
    let i = 0
    const o = { height: e }
    for (t = t ? 1 : 0; i < 4; i += 2 - t)
      o['margin' + (n = K[i])] = o['padding' + n] = e
    return t && (o.opacity = o.width = e), o
  }
  function rt(e, t, n) {
    for (
      var i,
        o = (st.tweeners[t] || []).concat(st.tweeners['*']),
        r = 0,
        s = o.length;
      r < s;
      r++
    )
      if ((i = o[r].call(n, t, e))) return i
  }
  function st(o, e, t) {
    let n
    let r
    let i = 0
    const s = st.prefilters.length
    const a = S.Deferred().always(function () {
      delete l.elem
    })
    var l = function () {
      if (r) return !1
      for (
        var e = Ke || it(),
          e = Math.max(0, c.startTime + c.duration - e),
          t = 1 - (e / c.duration || 0),
          n = 0,
          i = c.tweens.length;
        n < i;
        n++
      )
        c.tweens[n].run(t)
      return (
        a.notifyWith(o, [c, t, e]), t < 1 && i ? e : (a.resolveWith(o, [c]), !1)
      )
    }
    var c = a.promise({
      elem: o,
      props: S.extend({}, e),
      opts: S.extend(!0, { specialEasing: {}, easing: S.easing._default }, t),
      originalProperties: e,
      originalOptions: t,
      startTime: Ke || it(),
      duration: t.duration,
      tweens: [],
      createTween(e, t) {
        e = S.Tween(o, c.opts, e, t, c.opts.specialEasing[e] || c.opts.easing)
        return c.tweens.push(e), e
      },
      stop(e) {
        let t = 0
        const n = e ? c.tweens.length : 0
        if (r) return this
        for (r = !0; t < n; t++) c.tweens[t].run(1)
        return (
          e
            ? (a.notifyWith(o, [c, 1, 0]), a.resolveWith(o, [c, e]))
            : a.rejectWith(o, [c, e]),
          this
        )
      },
    })
    const d = c.props
    for (
      (function (e, t) {
        let n, i, o, r, s
        for (n in e)
          if (
            ((o = t[(i = S.camelCase(n))]),
            (r = e[n]),
            S.isArray(r) && ((o = r[1]), (r = e[n] = r[0])),
            n !== i && ((e[i] = r), delete e[n]),
            (s = S.cssHooks[i]) && ('expand' in s))
          )
            for (n in ((r = s.expand(r)), delete e[i], r))
              (n in e) || ((e[n] = r[n]), (t[n] = o))
          else t[i] = o
      })(d, c.opts.specialEasing);
      i < s;
      i++
    )
      if ((n = st.prefilters[i].call(c, o, d, c.opts)))
        return (
          S.isFunction(n.stop) &&
            (S._queueHooks(c.elem, c.opts.queue).stop = S.proxy(n.stop, n)),
          n
        )
    return (
      S.map(d, rt, c),
      S.isFunction(c.opts.start) && c.opts.start.call(o, c),
      S.fx.timer(S.extend(l, { elem: o, anim: c, queue: c.opts.queue })),
      c
        .progress(c.opts.progress)
        .done(c.opts.done, c.opts.complete)
        .fail(c.opts.fail)
        .always(c.opts.always)
    )
  }
  ;(S.Animation = S.extend(st, {
    tweeners: {
      '*': [
        function (e, t) {
          const n = this.createTween(e, t)
          return ee(n.elem, e, J.exec(t), n), n
        },
      ],
    },
    tweener(e, t) {
      for (
        var n,
          i = 0,
          o = (e = S.isFunction(e) ? ((t = e), ['*']) : e.match(P)).length;
        i < o;
        i++
      )
        (n = e[i]),
          (st.tweeners[n] = st.tweeners[n] || []),
          st.tweeners[n].unshift(t)
    },
    prefilters: [
      function (e, t, n) {
        let i
        let o
        let r
        let s
        let a
        let l
        let c
        let d = 'width' in t || 'height' in t
        const u = this
        const p = {}
        const f = e.style
        let h = e.nodeType && Z(e)
        let g = U.get(e, 'fxshow')
        for (i in (n.queue ||
          ((s = S._queueHooks(e, 'fx')).unqueued == null &&
            ((s.unqueued = 0),
            (a = s.empty.fire),
            (s.empty.fire = function () {
              s.unqueued || a()
            })),
          s.unqueued++,
          u.always(function () {
            u.always(function () {
              s.unqueued--, S.queue(e, 'fx').length || s.empty.fire()
            })
          })),
        t))
          if (((o = t[i]), et.test(o))) {
            if (
              (delete t[i],
              (r = r || o === 'toggle'),
              o === (h ? 'hide' : 'show'))
            ) {
              if (o !== 'show' || !g || void 0 === g[i]) continue
              h = !0
            }
            p[i] = (g && g[i]) || S.style(e, i)
          }
        if ((l = !S.isEmptyObject(t)) || !S.isEmptyObject(p))
          for (i in (d &&
            e.nodeType === 1 &&
            ((n.overflow = [f.overflow, f.overflowX, f.overflowY]),
            (c = g && g.display) == null && (c = U.get(e, 'display')),
            (d = S.css(e, 'display')) === 'none' &&
              (c
                ? (d = c)
                : (ne([e], !0),
                  (c = e.style.display || c),
                  (d = S.css(e, 'display')),
                  ne([e]))),
            (d === 'inline' || (d === 'inline-block' && c != null)) &&
              S.css(e, 'float') === 'none' &&
              (l ||
                (u.done(function () {
                  f.display = c
                }),
                c == null && ((d = f.display), (c = d === 'none' ? '' : d))),
              (f.display = 'inline-block'))),
          n.overflow &&
            ((f.overflow = 'hidden'),
            u.always(function () {
              ;(f.overflow = n.overflow[0]),
                (f.overflowX = n.overflow[1]),
                (f.overflowY = n.overflow[2])
            })),
          (l = !1),
          p))
            l ||
              (g
                ? 'hidden' in g && (h = g.hidden)
                : (g = U.access(e, 'fxshow', { display: c })),
              r && (g.hidden = !h),
              h && ne([e], !0),
              u.done(function () {
                for (i in (h || ne([e]), U.remove(e, 'fxshow'), p))
                  S.style(e, i, p[i])
              })),
              (l = rt(h ? g[i] : 0, i, u)),
              i in g ||
                ((g[i] = l.start), h && ((l.end = l.start), (l.start = 0)))
      },
    ],
    prefilter(e, t) {
      t ? st.prefilters.unshift(e) : st.prefilters.push(e)
    },
  })),
    (S.speed = function (e, t, n) {
      const i =
        e && _typeof(e) == 'object'
          ? S.extend({}, e)
          : {
              complete: n || (!n && t) || (S.isFunction(e) && e),
              duration: e,
              easing: (n && t) || (t && !S.isFunction(t) && t),
            }
      return (
        S.fx.off || T.hidden
          ? (i.duration = 0)
          : typeof i.duration !== 'number' &&
            (i.duration in S.fx.speeds
              ? (i.duration = S.fx.speeds[i.duration])
              : (i.duration = S.fx.speeds._default)),
        (i.queue != null && !0 !== i.queue) || (i.queue = 'fx'),
        (i.old = i.complete),
        (i.complete = function () {
          S.isFunction(i.old) && i.old.call(this),
            i.queue && S.dequeue(this, i.queue)
        }),
        i
      )
    }),
    S.fn.extend({
      fadeTo(e, t, n, i) {
        return this.filter(Z)
          .css('opacity', 0)
          .show()
          .end()
          .animate({ opacity: t }, e, n, i)
      },
      animate(t, e, n, i) {
        const o = S.isEmptyObject(t)
        const r = S.speed(e, n, i)
        var i = function () {
          const e = st(this, S.extend({}, t), r)
          ;(o || U.get(this, 'finish')) && e.stop(!0)
        }
        return (
          (i.finish = i),
          o || !1 === r.queue ? this.each(i) : this.queue(r.queue, i)
        )
      },
      stop(o, e, r) {
        function s(e) {
          const t = e.stop
          delete e.stop, t(r)
        }
        return (
          typeof o !== 'string' && ((r = e), (e = o), (o = void 0)),
          e && !1 !== o && this.queue(o || 'fx', []),
          this.each(function () {
            let e = !0
            let t = o != null && o + 'queueHooks'
            const n = S.timers
            const i = U.get(this)
            if (t) i[t] && i[t].stop && s(i[t])
            else for (t in i) i[t] && i[t].stop && tt.test(t) && s(i[t])
            for (t = n.length; t--; )
              n[t].elem !== this ||
                (o != null && n[t].queue !== o) ||
                (n[t].anim.stop(r), (e = !1), n.splice(t, 1))
            ;(!e && r) || S.dequeue(this, o)
          })
        )
      },
      finish(s) {
        return (
          !1 !== s && (s = s || 'fx'),
          this.each(function () {
            let e
            const t = U.get(this)
            const n = t[s + 'queue']
            const i = t[s + 'queueHooks']
            const o = S.timers
            const r = n ? n.length : 0
            for (
              t.finish = !0,
                S.queue(this, s, []),
                i && i.stop && i.stop.call(this, !0),
                e = o.length;
              e--;

            )
              o[e].elem === this &&
                o[e].queue === s &&
                (o[e].anim.stop(!0), o.splice(e, 1))
            for (e = 0; e < r; e++)
              n[e] && n[e].finish && n[e].finish.call(this)
            delete t.finish
          })
        )
      },
    }),
    S.each(['toggle', 'show', 'hide'], function (e, i) {
      const o = S.fn[i]
      S.fn[i] = function (e, t, n) {
        return e == null || typeof e === 'boolean'
          ? o.apply(this, arguments)
          : this.animate(ot(i, !0), e, t, n)
      }
    }),
    S.each(
      {
        slideDown: ot('show'),
        slideUp: ot('hide'),
        slideToggle: ot('toggle'),
        fadeIn: { opacity: 'show' },
        fadeOut: { opacity: 'hide' },
        fadeToggle: { opacity: 'toggle' },
      },
      function (e, i) {
        S.fn[e] = function (e, t, n) {
          return this.animate(i, e, t, n)
        }
      }
    ),
    (S.timers = []),
    (S.fx.tick = function () {
      let e
      let t = 0
      const n = S.timers
      for (Ke = S.now(); t < n.length; t++)
        (e = n[t])() || n[t] !== e || n.splice(t--, 1)
      n.length || S.fx.stop(), (Ke = void 0)
    }),
    (S.fx.timer = function (e) {
      S.timers.push(e), e() ? S.fx.start() : S.timers.pop()
    }),
    (S.fx.interval = 13),
    (S.fx.start = function () {
      Ze =
        Ze ||
        (k.requestAnimationFrame
          ? k.requestAnimationFrame(nt)
          : k.setInterval(S.fx.tick, S.fx.interval))
    }),
    (S.fx.stop = function () {
      k.cancelAnimationFrame ? k.cancelAnimationFrame(Ze) : k.clearInterval(Ze),
        (Ze = null)
    }),
    (S.fx.speeds = { slow: 600, fast: 200, _default: 400 }),
    (S.fn.delay = function (i, e) {
      return (
        (i = (S.fx && S.fx.speeds[i]) || i),
        (e = e || 'fx'),
        this.queue(e, function (e, t) {
          const n = k.setTimeout(e, i)
          t.stop = function () {
            k.clearTimeout(n)
          }
        })
      )
    }),
    (t = T.createElement('input')),
    (u = T.createElement('select').appendChild(T.createElement('option'))),
    (t.type = 'checkbox'),
    (v.checkOn = t.value !== ''),
    (v.optSelected = u.selected),
    ((t = T.createElement('input')).value = 't'),
    (t.type = 'radio'),
    (v.radioValue = t.value === 't')
  let at
  const lt = S.expr.attrHandle
  S.fn.extend({
    attr(e, t) {
      return W(this, S.attr, e, t, arguments.length > 1)
    },
    removeAttr(e) {
      return this.each(function () {
        S.removeAttr(this, e)
      })
    },
  }),
    S.extend({
      attr(e, t, n) {
        let i
        let o
        const r = e.nodeType
        if (r !== 3 && r !== 8 && r !== 2)
          return void 0 === e.getAttribute
            ? S.prop(e, t, n)
            : ((r === 1 && S.isXMLDoc(e)) ||
                (o =
                  S.attrHooks[t.toLowerCase()] ||
                  (S.expr.match.bool.test(t) ? at : void 0)),
              void 0 !== n
                ? n === null
                  ? void S.removeAttr(e, t)
                  : o && 'set' in o && void 0 !== (i = o.set(e, n, t))
                  ? i
                  : (e.setAttribute(t, n + ''), n)
                : o && 'get' in o && (i = o.get(e, t)) !== null
                ? i
                : (i = S.find.attr(e, t)) == null
                ? void 0
                : i)
      },
      attrHooks: {
        type: {
          set(e, t) {
            if (!v.radioValue && t === 'radio' && S.nodeName(e, 'input')) {
              const n = e.value
              return e.setAttribute('type', t), n && (e.value = n), t
            }
          },
        },
      },
      removeAttr(e, t) {
        let n
        let i = 0
        const o = t && t.match(P)
        if (o && e.nodeType === 1) for (; (n = o[i++]); ) e.removeAttribute(n)
      },
    }),
    (at = {
      set(e, t, n) {
        return !1 === t ? S.removeAttr(e, n) : e.setAttribute(n, n), n
      },
    }),
    S.each(S.expr.match.bool.source.match(/\w+/g), function (e, t) {
      const s = lt[t] || S.find.attr
      lt[t] = function (e, t, n) {
        let i
        let o
        const r = t.toLowerCase()
        return (
          n ||
            ((o = lt[r]),
            (lt[r] = i),
            (i = s(e, t, n) != null ? r : null),
            (lt[r] = o)),
          i
        )
      }
    })
  const ct = /^(?:input|select|textarea|button)$/i
  const dt = /^(?:a|area)$/i
  function ut(e) {
    return (e.match(P) || []).join(' ')
  }
  function pt(e) {
    return (e.getAttribute && e.getAttribute('class')) || ''
  }
  S.fn.extend({
    prop(e, t) {
      return W(this, S.prop, e, t, arguments.length > 1)
    },
    removeProp(e) {
      return this.each(function () {
        delete this[S.propFix[e] || e]
      })
    },
  }),
    S.extend({
      prop(e, t, n) {
        let i
        let o
        const r = e.nodeType
        if (r !== 3 && r !== 8 && r !== 2)
          return (
            (r === 1 && S.isXMLDoc(e)) ||
              ((t = S.propFix[t] || t), (o = S.propHooks[t])),
            void 0 !== n
              ? o && 'set' in o && void 0 !== (i = o.set(e, n, t))
                ? i
                : (e[t] = n)
              : o && 'get' in o && (i = o.get(e, t)) !== null
              ? i
              : e[t]
          )
      },
      propHooks: {
        tabIndex: {
          get(e) {
            const t = S.find.attr(e, 'tabindex')
            return t
              ? parseInt(t, 10)
              : ct.test(e.nodeName) || (dt.test(e.nodeName) && e.href)
              ? 0
              : -1
          },
        },
      },
      propFix: { for: 'htmlFor', class: 'className' },
    }),
    v.optSelected ||
      (S.propHooks.selected = {
        get(e) {
          e = e.parentNode
          return e && e.parentNode && e.parentNode.selectedIndex, null
        },
        set(e) {
          e = e.parentNode
          e && (e.selectedIndex, e.parentNode && e.parentNode.selectedIndex)
        },
      }),
    S.each(
      [
        'tabIndex',
        'readOnly',
        'maxLength',
        'cellSpacing',
        'cellPadding',
        'rowSpan',
        'colSpan',
        'useMap',
        'frameBorder',
        'contentEditable',
      ],
      function () {
        S.propFix[this.toLowerCase()] = this
      }
    ),
    S.fn.extend({
      addClass(t) {
        let e
        let n
        let i
        let o
        let r
        let s
        let a = 0
        if (S.isFunction(t))
          return this.each(function (e) {
            S(this).addClass(t.call(this, e, pt(this)))
          })
        if (typeof t === 'string' && t)
          for (e = t.match(P) || []; (n = this[a++]); )
            if (((s = pt(n)), (i = n.nodeType === 1 && ' ' + ut(s) + ' '))) {
              for (r = 0; (o = e[r++]); )
                !i.includes(' ' + o + ' ') && (i += o + ' ')
              s !== (s = ut(i)) && n.setAttribute('class', s)
            }
        return this
      },
      removeClass(t) {
        let e
        let n
        let i
        let o
        let r
        let s
        let a = 0
        if (S.isFunction(t))
          return this.each(function (e) {
            S(this).removeClass(t.call(this, e, pt(this)))
          })
        if (!arguments.length) return this.attr('class', '')
        if (typeof t === 'string' && t)
          for (e = t.match(P) || []; (n = this[a++]); )
            if (((s = pt(n)), (i = n.nodeType === 1 && ' ' + ut(s) + ' '))) {
              for (r = 0; (o = e[r++]); )
                for (; i.includes(' ' + o + ' '); )
                  i = i.replace(' ' + o + ' ', ' ')
              s !== (s = ut(i)) && n.setAttribute('class', s)
            }
        return this
      },
      toggleClass(o, t) {
        const r = _typeof(o)
        return typeof t === 'boolean' && r === 'string'
          ? t
            ? this.addClass(o)
            : this.removeClass(o)
          : S.isFunction(o)
          ? this.each(function (e) {
              S(this).toggleClass(o.call(this, e, pt(this), t), t)
            })
          : this.each(function () {
              let e, t, n, i
              if (r === 'string')
                for (t = 0, n = S(this), i = o.match(P) || []; (e = i[t++]); )
                  n.hasClass(e) ? n.removeClass(e) : n.addClass(e)
              else
                (void 0 !== o && r !== 'boolean') ||
                  ((e = pt(this)) && U.set(this, '__className__', e),
                  this.setAttribute &&
                    this.setAttribute(
                      'class',
                      (!e && !1 !== o && U.get(this, '__className__')) || ''
                    ))
            })
      },
      hasClass(e) {
        for (var t, n = 0, i = ' ' + e + ' '; (t = this[n++]); )
          if (t.nodeType === 1 && (' ' + ut(pt(t)) + ' ').includes(i)) return !0
        return !1
      },
    })
  const ft = /\r/g
  S.fn.extend({
    val(t) {
      let n
      let e
      let i
      const o = this[0]
      return arguments.length
        ? ((i = S.isFunction(t)),
          this.each(function (e) {
            this.nodeType === 1 &&
              ((e = i ? t.call(this, e, S(this).val()) : t) == null
                ? (e = '')
                : typeof e === 'number'
                ? (e += '')
                : S.isArray(e) &&
                  (e = S.map(e, function (e) {
                    return e == null ? '' : e + ''
                  })),
              ((n =
                S.valHooks[this.type] ||
                S.valHooks[this.nodeName.toLowerCase()]) &&
                'set' in n &&
                void 0 !== n.set(this, e, 'value')) ||
                (this.value = e))
          }))
        : o
        ? (n = S.valHooks[o.type] || S.valHooks[o.nodeName.toLowerCase()]) &&
          'get' in n &&
          void 0 !== (e = n.get(o, 'value'))
          ? e
          : typeof (e = o.value) === 'string'
          ? e.replace(ft, '')
          : e == null
          ? ''
          : e
        : void 0
    },
  }),
    S.extend({
      valHooks: {
        option: {
          get(e) {
            const t = S.find.attr(e, 'value')
            return t != null ? t : ut(S.text(e))
          },
        },
        select: {
          get(e) {
            for (
              var t,
                n = e.options,
                i = e.selectedIndex,
                o = e.type === 'select-one',
                r = o ? null : [],
                s = o ? i + 1 : n.length,
                a = i < 0 ? s : o ? i : 0;
              a < s;
              a++
            )
              if (
                ((t = n[a]).selected || a === i) &&
                !t.disabled &&
                (!t.parentNode.disabled ||
                  !S.nodeName(t.parentNode, 'optgroup'))
              ) {
                if (((t = S(t).val()), o)) return t
                r.push(t)
              }
            return r
          },
          set(e, t) {
            for (
              var n, i, o = e.options, r = S.makeArray(t), s = o.length;
              s--;

            )
              ((i = o[s]).selected =
                S.inArray(S.valHooks.option.get(i), r) > -1) && (n = !0)
            return n || (e.selectedIndex = -1), r
          },
        },
      },
    }),
    S.each(['radio', 'checkbox'], function () {
      ;(S.valHooks[this] = {
        set(e, t) {
          if (S.isArray(t)) return (e.checked = S.inArray(S(e).val(), t) > -1)
        },
      }),
        v.checkOn ||
          (S.valHooks[this].get = function (e) {
            return e.getAttribute('value') === null ? 'on' : e.value
          })
    })
  const ht = /^(?:focusinfocus|focusoutblur)$/
  S.extend(S.event, {
    trigger(e, t, n, i) {
      let o
      let r
      let s
      let a
      let l
      let c
      const d = [n || T]
      let u = h.call(e, 'type') ? e.type : e
      let p = h.call(e, 'namespace') ? e.namespace.split('.') : []
      let f = (r = n = n || T)
      if (
        n.nodeType !== 3 &&
        n.nodeType !== 8 &&
        !ht.test(u + S.event.triggered) &&
        (u.includes('.') && ((u = (p = u.split('.')).shift()), p.sort()),
        (a = !u.includes(':') && 'on' + u),
        ((e = e[S.expando]
          ? e
          : new S.Event(u, _typeof(e) == 'object' && e)).isTrigger = i ? 2 : 3),
        (e.namespace = p.join('.')),
        (e.rnamespace = e.namespace
          ? new RegExp('(^|\\.)' + p.join('\\.(?:.*\\.|)') + '(\\.|$)')
          : null),
        (e.result = void 0),
        e.target || (e.target = n),
        (t = t == null ? [e] : S.makeArray(t, [e])),
        (c = S.event.special[u] || {}),
        i || !c.trigger || !1 !== c.trigger.apply(n, t))
      ) {
        if (!i && !c.noBubble && !S.isWindow(n)) {
          for (
            s = c.delegateType || u, ht.test(s + u) || (f = f.parentNode);
            f;
            f = f.parentNode
          )
            d.push(f), (r = f)
          r === (n.ownerDocument || T) &&
            d.push(r.defaultView || r.parentWindow || k)
        }
        for (o = 0; (f = d[o++]) && !e.isPropagationStopped(); )
          (e.type = o > 1 ? s : c.bindType || u),
            (l = (U.get(f, 'events') || {})[e.type] && U.get(f, 'handle')) &&
              l.apply(f, t),
            (l = a && f[a]) &&
              l.apply &&
              R(f) &&
              ((e.result = l.apply(f, t)),
              !1 === e.result && e.preventDefault())
        return (
          (e.type = u),
          i ||
            e.isDefaultPrevented() ||
            (c._default && !1 !== c._default.apply(d.pop(), t)) ||
            !R(n) ||
            (a &&
              S.isFunction(n[u]) &&
              !S.isWindow(n) &&
              ((r = n[a]) && (n[a] = null),
              n[(S.event.triggered = u)](),
              (S.event.triggered = void 0),
              r && (n[a] = r))),
          e.result
        )
      }
    },
    simulate(e, t, n) {
      e = S.extend(new S.Event(), n, { type: e, isSimulated: !0 })
      S.event.trigger(e, null, t)
    },
  }),
    S.fn.extend({
      trigger(e, t) {
        return this.each(function () {
          S.event.trigger(e, t, this)
        })
      },
      triggerHandler(e, t) {
        const n = this[0]
        if (n) return S.event.trigger(e, t, n, !0)
      },
    }),
    S.each(
      'blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu'.split(
        ' '
      ),
      function (e, n) {
        S.fn[n] = function (e, t) {
          return arguments.length > 0 ? this.on(n, null, e, t) : this.trigger(n)
        }
      }
    ),
    S.fn.extend({
      hover(e, t) {
        return this.mouseenter(e).mouseleave(t || e)
      },
    }),
    (v.focusin = 'onfocusin' in k),
    v.focusin ||
      S.each({ focus: 'focusin', blur: 'focusout' }, function (n, i) {
        function o(e) {
          S.event.simulate(i, e.target, S.event.fix(e))
        }
        S.event.special[i] = {
          setup() {
            const e = this.ownerDocument || this
            const t = U.access(e, i)
            t || e.addEventListener(n, o, !0), U.access(e, i, (t || 0) + 1)
          },
          teardown() {
            const e = this.ownerDocument || this
            const t = U.access(e, i) - 1
            t
              ? U.access(e, i, t)
              : (e.removeEventListener(n, o, !0), U.remove(e, i))
          },
        }
      })
  const gt = k.location
  let vt = S.now()
  const yt = /\?/
  S.parseXML = function (e) {
    let t
    if (!e || typeof e !== 'string') return null
    try {
      t = new k.DOMParser().parseFromString(e, 'text/xml')
    } catch (e) {
      t = void 0
    }
    return (
      (t && !t.getElementsByTagName('parsererror').length) ||
        S.error('Invalid XML: ' + e),
      t
    )
  }
  const mt = /\[\]$/
  const wt = /\r?\n/g
  const bt = /^(?:submit|button|image|reset|file)$/i
  const xt = /^(?:input|select|textarea|keygen)/i
  ;(S.param = function (e, t) {
    function n(e, t) {
      ;(t = S.isFunction(t) ? t() : t),
        (o[o.length] =
          encodeURIComponent(e) + '=' + encodeURIComponent(t == null ? '' : t))
    }
    let i
    var o = []
    if (S.isArray(e) || (e.jquery && !S.isPlainObject(e)))
      S.each(e, function () {
        n(this.name, this.value)
      })
    else
      for (i in e)
        !(function n(i, e, o, r) {
          if (S.isArray(e))
            S.each(e, function (e, t) {
              o || mt.test(i)
                ? r(i, t)
                : n(
                    i +
                      '[' +
                      (_typeof(t) == 'object' && t != null ? e : '') +
                      ']',
                    t,
                    o,
                    r
                  )
            })
          else if (o || S.type(e) !== 'object') r(i, e)
          else for (const t in e) n(i + '[' + t + ']', e[t], o, r)
        })(i, e[i], t, n)
    return o.join('&')
  }),
    S.fn.extend({
      serialize() {
        return S.param(this.serializeArray())
      },
      serializeArray() {
        return this.map(function () {
          const e = S.prop(this, 'elements')
          return e ? S.makeArray(e) : this
        })
          .filter(function () {
            const e = this.type
            return (
              this.name &&
              !S(this).is(':disabled') &&
              xt.test(this.nodeName) &&
              !bt.test(e) &&
              (this.checked || !ie.test(e))
            )
          })
          .map(function (e, t) {
            const n = S(this).val()
            return n == null
              ? null
              : S.isArray(n)
              ? S.map(n, function (e) {
                  return { name: t.name, value: e.replace(wt, '\r\n') }
                })
              : { name: t.name, value: n.replace(wt, '\r\n') }
          })
          .get()
      },
    })
  const kt = /%20/g
  const Tt = /#.*$/
  const St = /([?&])_=[^&]*/
  const Ct = /^(.*?):[ \t]*([^\r\n]*)$/gm
  const $t = /^(?:GET|HEAD)$/
  const At = /^\/\//
  const jt = {}
  const Et = {}
  const Dt = '*/'.concat('*')
  const Nt = T.createElement('a')
  function Ht(r) {
    return function (e, t) {
      typeof e !== 'string' && ((t = e), (e = '*'))
      let n
      let i = 0
      const o = e.toLowerCase().match(P) || []
      if (S.isFunction(t))
        for (; (n = o[i++]); )
          n[0] === '+'
            ? ((n = n.slice(1) || '*'), (r[n] = r[n] || []).unshift(t))
            : (r[n] = r[n] || []).push(t)
    }
  }
  function Lt(t, i, o, r) {
    const s = {}
    const a = t === Et
    function l(e) {
      let n
      return (
        (s[e] = !0),
        S.each(t[e] || [], function (e, t) {
          t = t(i, o, r)
          return typeof t !== 'string' || a || s[t]
            ? a
              ? !(n = t)
              : void 0
            : (i.dataTypes.unshift(t), l(t), !1)
        }),
        n
      )
    }
    return l(i.dataTypes[0]) || (!s['*'] && l('*'))
  }
  function Ot(e, t) {
    let n
    let i
    const o = S.ajaxSettings.flatOptions || {}
    for (n in t) void 0 !== t[n] && ((o[n] ? e : (i = i || {}))[n] = t[n])
    return i && S.extend(!0, e, i), e
  }
  ;(Nt.href = gt.href),
    S.extend({
      active: 0,
      lastModified: {},
      etag: {},
      ajaxSettings: {
        url: gt.href,
        type: 'GET',
        isLocal: /^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(
          gt.protocol
        ),
        global: !0,
        processData: !0,
        async: !0,
        contentType: 'application/x-www-form-urlencoded; charset=UTF-8',
        accepts: {
          '*': Dt,
          text: 'text/plain',
          html: 'text/html',
          xml: 'application/xml, text/xml',
          json: 'application/json, text/javascript',
        },
        contents: { xml: /\bxml\b/, html: /\bhtml/, json: /\bjson\b/ },
        responseFields: {
          xml: 'responseXML',
          text: 'responseText',
          json: 'responseJSON',
        },
        converters: {
          '* text': String,
          'text html': !0,
          'text json': JSON.parse,
          'text xml': S.parseXML,
        },
        flatOptions: { url: !0, context: !0 },
      },
      ajaxSetup(e, t) {
        return t ? Ot(Ot(e, S.ajaxSettings), t) : Ot(S.ajaxSettings, e)
      },
      ajaxPrefilter: Ht(jt),
      ajaxTransport: Ht(Et),
      ajax(e, t) {
        _typeof(e) == 'object' && ((t = e), (e = void 0)), (t = t || {})
        let l
        let c
        let d
        let n
        let u
        let i
        let p
        let f
        let o
        const h = S.ajaxSetup({}, t)
        const g = h.context || h
        const v = h.context && (g.nodeType || g.jquery) ? S(g) : S.event
        const y = S.Deferred()
        const m = S.Callbacks('once memory')
        let w = h.statusCode || {}
        const r = {}
        const s = {}
        let a = 'canceled'
        var b = {
          readyState: 0,
          getResponseHeader(e) {
            let t
            if (p) {
              if (!n)
                for (n = {}; (t = Ct.exec(d)); ) n[t[1].toLowerCase()] = t[2]
              t = n[e.toLowerCase()]
            }
            return t == null ? null : t
          },
          getAllResponseHeaders() {
            return p ? d : null
          },
          setRequestHeader(e, t) {
            return (
              p == null &&
                ((e = s[e.toLowerCase()] = s[e.toLowerCase()] || e),
                (r[e] = t)),
              this
            )
          },
          overrideMimeType(e) {
            return p == null && (h.mimeType = e), this
          },
          statusCode(e) {
            if (e)
              if (p) b.always(e[b.status])
              else for (const t in e) w[t] = [w[t], e[t]]
            return this
          },
          abort(e) {
            e = e || a
            return l && l.abort(e), x(0, e), this
          },
        }
        if (
          (y.promise(b),
          (h.url = ((e || h.url || gt.href) + '').replace(
            At,
            gt.protocol + '//'
          )),
          (h.type = t.method || t.type || h.method || h.type),
          (h.dataTypes = (h.dataType || '*').toLowerCase().match(P) || ['']),
          h.crossDomain == null)
        ) {
          i = T.createElement('a')
          try {
            ;(i.href = h.url),
              (i.href = i.href),
              (h.crossDomain =
                Nt.protocol + '//' + Nt.host != i.protocol + '//' + i.host)
          } catch (e) {
            h.crossDomain = !0
          }
        }
        if (
          (h.data &&
            h.processData &&
            typeof h.data !== 'string' &&
            (h.data = S.param(h.data, h.traditional)),
          Lt(jt, h, t, b),
          p)
        )
          return b
        for (o in ((f = S.event && h.global) &&
          S.active++ == 0 &&
          S.event.trigger('ajaxStart'),
        (h.type = h.type.toUpperCase()),
        (h.hasContent = !$t.test(h.type)),
        (c = h.url.replace(Tt, '')),
        h.hasContent
          ? h.data &&
            h.processData &&
            (h.contentType || '').indexOf(
              'application/x-www-form-urlencoded'
            ) === 0 &&
            (h.data = h.data.replace(kt, '+'))
          : ((e = h.url.slice(c.length)),
            h.data && ((c += (yt.test(c) ? '&' : '?') + h.data), delete h.data),
            !1 === h.cache &&
              ((c = c.replace(St, '$1')),
              (e = (yt.test(c) ? '&' : '?') + '_=' + vt++ + e)),
            (h.url = c + e)),
        h.ifModified &&
          (S.lastModified[c] &&
            b.setRequestHeader('If-Modified-Since', S.lastModified[c]),
          S.etag[c] && b.setRequestHeader('If-None-Match', S.etag[c])),
        ((h.data && h.hasContent && !1 !== h.contentType) || t.contentType) &&
          b.setRequestHeader('Content-Type', h.contentType),
        b.setRequestHeader(
          'Accept',
          h.dataTypes[0] && h.accepts[h.dataTypes[0]]
            ? h.accepts[h.dataTypes[0]] +
                (h.dataTypes[0] !== '*' ? ', ' + Dt + '; q=0.01' : '')
            : h.accepts['*']
        ),
        h.headers))
          b.setRequestHeader(o, h.headers[o])
        if (h.beforeSend && (!1 === h.beforeSend.call(g, b, h) || p))
          return b.abort()
        if (
          ((a = 'abort'),
          m.add(h.complete),
          b.done(h.success),
          b.fail(h.error),
          (l = Lt(Et, h, t, b)))
        ) {
          if (((b.readyState = 1), f && v.trigger('ajaxSend', [b, h]), p))
            return b
          h.async &&
            h.timeout > 0 &&
            (u = k.setTimeout(function () {
              b.abort('timeout')
            }, h.timeout))
          try {
            ;(p = !1), l.send(r, x)
          } catch (e) {
            if (p) throw e
            x(-1, e)
          }
        } else x(-1, 'No Transport')
        function x(e, t, n, i) {
          let o
          let r
          let s
          let a = t
          p ||
            ((p = !0),
            u && k.clearTimeout(u),
            (l = void 0),
            (d = i || ''),
            (b.readyState = e > 0 ? 4 : 0),
            (i = (e >= 200 && e < 300) || e === 304),
            n &&
              (s = (function (e, t, n) {
                for (
                  var i, o, r, s, a = e.contents, l = e.dataTypes;
                  l[0] === '*';

                )
                  l.shift(),
                    void 0 === i &&
                      (i = e.mimeType || t.getResponseHeader('Content-Type'))
                if (i)
                  for (o in a)
                    if (a[o] && a[o].test(i)) {
                      l.unshift(o)
                      break
                    }
                if (l[0] in n) r = l[0]
                else {
                  for (o in n) {
                    if (!l[0] || e.converters[o + ' ' + l[0]]) {
                      r = o
                      break
                    }
                    s = s || o
                  }
                  r = r || s
                }
                if (r) return r !== l[0] && l.unshift(r), n[r]
              })(h, b, n)),
            (s = (function (e, t, n, i) {
              let o
              let r
              let s
              let a
              let l
              const c = {}
              const d = e.dataTypes.slice()
              if (d[1])
                for (s in e.converters) c[s.toLowerCase()] = e.converters[s]
              for (r = d.shift(); r; )
                if (
                  (e.responseFields[r] && (n[e.responseFields[r]] = t),
                  !l && i && e.dataFilter && (t = e.dataFilter(t, e.dataType)),
                  (l = r),
                  (r = d.shift()))
                )
                  if (r === '*') r = l
                  else if (l !== '*' && l !== r) {
                    if (!(s = c[l + ' ' + r] || c['* ' + r]))
                      for (o in c)
                        if (
                          (a = o.split(' '))[1] === r &&
                          (s = c[l + ' ' + a[0]] || c['* ' + a[0]])
                        ) {
                          !0 === s
                            ? (s = c[o])
                            : !0 !== c[o] && ((r = a[0]), d.unshift(a[1]))
                          break
                        }
                    if (!0 !== s)
                      if (s && e.throws) t = s(t)
                      else
                        try {
                          t = s(t)
                        } catch (e) {
                          return {
                            state: 'parsererror',
                            error: s
                              ? e
                              : 'No conversion from ' + l + ' to ' + r,
                          }
                        }
                  }
              return { state: 'success', data: t }
            })(h, s, b, i)),
            i
              ? (h.ifModified &&
                  ((n = b.getResponseHeader('Last-Modified')) &&
                    (S.lastModified[c] = n),
                  (n = b.getResponseHeader('etag')) && (S.etag[c] = n)),
                e === 204 || h.type === 'HEAD'
                  ? (a = 'nocontent')
                  : e === 304
                  ? (a = 'notmodified')
                  : ((a = s.state), (o = s.data), (i = !(r = s.error))))
              : ((r = a), (!e && a) || ((a = 'error'), e < 0 && (e = 0))),
            (b.status = e),
            (b.statusText = (t || a) + ''),
            i ? y.resolveWith(g, [o, a, b]) : y.rejectWith(g, [b, a, r]),
            b.statusCode(w),
            (w = void 0),
            f && v.trigger(i ? 'ajaxSuccess' : 'ajaxError', [b, h, i ? o : r]),
            m.fireWith(g, [b, a]),
            f &&
              (v.trigger('ajaxComplete', [b, h]),
              --S.active || S.event.trigger('ajaxStop')))
        }
        return b
      },
      getJSON(e, t, n) {
        return S.get(e, t, n, 'json')
      },
      getScript(e, t) {
        return S.get(e, void 0, t, 'script')
      },
    }),
    S.each(['get', 'post'], function (e, o) {
      S[o] = function (e, t, n, i) {
        return (
          S.isFunction(t) && ((i = i || n), (n = t), (t = void 0)),
          S.ajax(
            S.extend(
              { url: e, type: o, dataType: i, data: t, success: n },
              S.isPlainObject(e) && e
            )
          )
        )
      }
    }),
    (S._evalUrl = function (e) {
      return S.ajax({
        url: e,
        type: 'GET',
        dataType: 'script',
        cache: !0,
        async: !1,
        global: !1,
        throws: !0,
      })
    }),
    S.fn.extend({
      wrapAll(e) {
        return (
          this[0] &&
            (S.isFunction(e) && (e = e.call(this[0])),
            (e = S(e, this[0].ownerDocument).eq(0).clone(!0)),
            this[0].parentNode && e.insertBefore(this[0]),
            e
              .map(function () {
                for (var e = this; e.firstElementChild; )
                  e = e.firstElementChild
                return e
              })
              .append(this)),
          this
        )
      },
      wrapInner(n) {
        return S.isFunction(n)
          ? this.each(function (e) {
              S(this).wrapInner(n.call(this, e))
            })
          : this.each(function () {
              const e = S(this)
              const t = e.contents()
              t.length ? t.wrapAll(n) : e.append(n)
            })
      },
      wrap(t) {
        const n = S.isFunction(t)
        return this.each(function (e) {
          S(this).wrapAll(n ? t.call(this, e) : t)
        })
      },
      unwrap(e) {
        return (
          this.parent(e)
            .not('body')
            .each(function () {
              S(this).replaceWith(this.childNodes)
            }),
          this
        )
      },
    }),
    (S.expr.pseudos.hidden = function (e) {
      return !S.expr.pseudos.visible(e)
    }),
    (S.expr.pseudos.visible = function (e) {
      return !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length)
    }),
    (S.ajaxSettings.xhr = function () {
      try {
        return new k.XMLHttpRequest()
      } catch (e) {}
    })
  const Pt = { 0: 200, 1223: 204 }
  let qt = S.ajaxSettings.xhr()
  ;(v.cors = !!qt && 'withCredentials' in qt),
    (v.ajax = qt = !!qt),
    S.ajaxTransport(function (o) {
      let r, s
      if (v.cors || (qt && !o.crossDomain))
        return {
          send(e, t) {
            let n
            const i = o.xhr()
            if (
              (i.open(o.type, o.url, o.async, o.username, o.password),
              o.xhrFields)
            )
              for (n in o.xhrFields) i[n] = o.xhrFields[n]
            for (n in (o.mimeType &&
              i.overrideMimeType &&
              i.overrideMimeType(o.mimeType),
            o.crossDomain ||
              e['X-Requested-With'] ||
              (e['X-Requested-With'] = 'XMLHttpRequest'),
            e))
              i.setRequestHeader(n, e[n])
            ;(r = function (e) {
              return function () {
                r &&
                  ((r = s = i.onload = i.onerror = i.onabort = i.onreadystatechange = null),
                  e === 'abort'
                    ? i.abort()
                    : e === 'error'
                    ? typeof i.status !== 'number'
                      ? t(0, 'error')
                      : t(i.status, i.statusText)
                    : t(
                        Pt[i.status] || i.status,
                        i.statusText,
                        (i.responseType || 'text') !== 'text' ||
                          typeof i.responseText !== 'string'
                          ? { binary: i.response }
                          : { text: i.responseText },
                        i.getAllResponseHeaders()
                      ))
              }
            }),
              (i.onload = r()),
              (s = i.onerror = r('error')),
              void 0 !== i.onabort
                ? (i.onabort = s)
                : (i.onreadystatechange = function () {
                    i.readyState === 4 &&
                      k.setTimeout(function () {
                        r && s()
                      })
                  }),
              (r = r('abort'))
            try {
              i.send((o.hasContent && o.data) || null)
            } catch (e) {
              if (r) throw e
            }
          },
          abort() {
            r && r()
          },
        }
    }),
    S.ajaxPrefilter(function (e) {
      e.crossDomain && (e.contents.script = !1)
    }),
    S.ajaxSetup({
      accepts: {
        script:
          'text/javascript, application/javascript, application/ecmascript, application/x-ecmascript',
      },
      contents: { script: /\b(?:java|ecma)script\b/ },
      converters: {
        'text script'(e) {
          return S.globalEval(e), e
        },
      },
    }),
    S.ajaxPrefilter('script', function (e) {
      void 0 === e.cache && (e.cache = !1), e.crossDomain && (e.type = 'GET')
    }),
    S.ajaxTransport('script', function (n) {
      let i, o
      if (n.crossDomain)
        return {
          send(e, t) {
            ;(i = S('<script>')
              .prop({ charset: n.scriptCharset, src: n.url })
              .on(
                'load error',
                (o = function (e) {
                  i.remove(),
                    (o = null),
                    e && t(e.type === 'error' ? 404 : 200, e.type)
                })
              )),
              T.head.appendChild(i[0])
          },
          abort() {
            o && o()
          },
        }
    })
  const Mt = []
  const _t = /(=)\?(?=&|$)|\?\?/
  function It(e) {
    return S.isWindow(e) ? e : e.nodeType === 9 && e.defaultView
  }
  S.ajaxSetup({
    jsonp: 'callback',
    jsonpCallback() {
      const e = Mt.pop() || S.expando + '_' + vt++
      return (this[e] = !0), e
    },
  }),
    S.ajaxPrefilter('json jsonp', function (e, t, n) {
      let i
      let o
      let r
      const s =
        !1 !== e.jsonp &&
        (_t.test(e.url)
          ? 'url'
          : typeof e.data === 'string' &&
            (e.contentType || '').indexOf(
              'application/x-www-form-urlencoded'
            ) === 0 &&
            _t.test(e.data) &&
            'data')
      if (s || e.dataTypes[0] === 'jsonp')
        return (
          (i = e.jsonpCallback = S.isFunction(e.jsonpCallback)
            ? e.jsonpCallback()
            : e.jsonpCallback),
          s
            ? (e[s] = e[s].replace(_t, '$1' + i))
            : !1 !== e.jsonp &&
              (e.url += (yt.test(e.url) ? '&' : '?') + e.jsonp + '=' + i),
          (e.converters['script json'] = function () {
            return r || S.error(i + ' was not called'), r[0]
          }),
          (e.dataTypes[0] = 'json'),
          (o = k[i]),
          (k[i] = function () {
            r = arguments
          }),
          n.always(function () {
            void 0 === o ? S(k).removeProp(i) : (k[i] = o),
              e[i] && ((e.jsonpCallback = t.jsonpCallback), Mt.push(i)),
              r && S.isFunction(o) && o(r[0]),
              (r = o = void 0)
          }),
          'script'
        )
    }),
    (v.createHTMLDocument =
      (((t = T.implementation.createHTMLDocument('').body).innerHTML =
        '<form></form><form></form>'),
      t.childNodes.length === 2)),
    (S.parseHTML = function (e, t, n) {
      return typeof e !== 'string'
        ? []
        : (typeof t === 'boolean' && ((n = t), (t = !1)),
          t ||
            (v.createHTMLDocument
              ? (((i = (t = T.implementation.createHTMLDocument(
                  ''
                )).createElement('base')).href = T.location.href),
                t.head.appendChild(i))
              : (t = T)),
          (i = !n && []),
          (n = A.exec(e))
            ? [t.createElement(n[1])]
            : ((n = de([e], t, i)),
              i && i.length && S(i).remove(),
              S.merge([], n.childNodes)))
      let i
    }),
    (S.fn.load = function (e, t, n) {
      let i
      let o
      let r
      const s = this
      const a = e.indexOf(' ')
      return (
        a > -1 && ((i = ut(e.slice(a))), (e = e.slice(0, a))),
        S.isFunction(t)
          ? ((n = t), (t = void 0))
          : t && _typeof(t) == 'object' && (o = 'POST'),
        s.length > 0 &&
          S.ajax({ url: e, type: o || 'GET', dataType: 'html', data: t })
            .done(function (e) {
              ;(r = arguments),
                s.html(i ? S('<div>').append(S.parseHTML(e)).find(i) : e)
            })
            .always(
              n &&
                function (e, t) {
                  s.each(function () {
                    n.apply(this, r || [e.responseText, t, e])
                  })
                }
            ),
        this
      )
    }),
    S.each(
      [
        'ajaxStart',
        'ajaxStop',
        'ajaxComplete',
        'ajaxError',
        'ajaxSuccess',
        'ajaxSend',
      ],
      function (e, t) {
        S.fn[t] = function (e) {
          return this.on(t, e)
        }
      }
    ),
    (S.expr.pseudos.animated = function (t) {
      return S.grep(S.timers, function (e) {
        return t === e.elem
      }).length
    }),
    (S.offset = {
      setOffset(e, t, n) {
        let i
        let o
        let r
        let s
        let a = S.css(e, 'position')
        const l = S(e)
        const c = {}
        a === 'static' && (e.style.position = 'relative'),
          (r = l.offset()),
          (i = S.css(e, 'top')),
          (s = S.css(e, 'left')),
          (s =
            (a === 'absolute' || a === 'fixed') && (i + s).includes('auto')
              ? ((o = (a = l.position()).top), a.left)
              : ((o = parseFloat(i) || 0), parseFloat(s) || 0)),
          S.isFunction(t) && (t = t.call(e, n, S.extend({}, r))),
          t.top != null && (c.top = t.top - r.top + o),
          t.left != null && (c.left = t.left - r.left + s),
          'using' in t ? t.using.call(e, c) : l.css(c)
      },
    }),
    S.fn.extend({
      offset(t) {
        if (arguments.length)
          return void 0 === t
            ? this
            : this.each(function (e) {
                S.offset.setOffset(this, t, e)
              })
        let e
        let n
        let i = this[0]
        return i
          ? i.getClientRects().length
            ? (e = i.getBoundingClientRect()).width || e.height
              ? ((i = It((n = i.ownerDocument))),
                (n = n.documentElement),
                {
                  top: e.top + i.pageYOffset - n.clientTop,
                  left: e.left + i.pageXOffset - n.clientLeft,
                })
              : e
            : { top: 0, left: 0 }
          : void 0
      },
      position() {
        if (this[0]) {
          let e
          let t
          const n = this[0]
          let i = { top: 0, left: 0 }
          return (
            S.css(n, 'position') === 'fixed'
              ? (t = n.getBoundingClientRect())
              : ((e = this.offsetParent()),
                (t = this.offset()),
                S.nodeName(e[0], 'html') || (i = e.offset()),
                (i = {
                  top: i.top + S.css(e[0], 'borderTopWidth', !0),
                  left: i.left + S.css(e[0], 'borderLeftWidth', !0),
                })),
            {
              top: t.top - i.top - S.css(n, 'marginTop', !0),
              left: t.left - i.left - S.css(n, 'marginLeft', !0),
            }
          )
        }
      },
      offsetParent() {
        return this.map(function () {
          for (
            var e = this.offsetParent;
            e && S.css(e, 'position') === 'static';

          )
            e = e.offsetParent
          return e || ue
        })
      },
    }),
    S.each(
      { scrollLeft: 'pageXOffset', scrollTop: 'pageYOffset' },
      function (t, o) {
        const r = o === 'pageYOffset'
        S.fn[t] = function (e) {
          return W(
            this,
            function (e, t, n) {
              const i = It(e)
              return void 0 === n
                ? i
                  ? i[o]
                  : e[t]
                : void (i
                    ? i.scrollTo(r ? i.pageXOffset : n, r ? n : i.pageYOffset)
                    : (e[t] = n))
            },
            t,
            e,
            arguments.length
          )
        }
      }
    ),
    S.each(['top', 'left'], function (e, n) {
      S.cssHooks[n] = ze(v.pixelPosition, function (e, t) {
        if (t) return (t = Fe(e, n)), Me.test(t) ? S(e).position()[n] + 'px' : t
      })
    }),
    S.each({ Height: 'height', Width: 'width' }, function (s, a) {
      S.each(
        { padding: 'inner' + s, content: a, '': 'outer' + s },
        function (i, r) {
          S.fn[r] = function (e, t) {
            const n = arguments.length && (i || typeof e !== 'boolean')
            const o = i || (!0 === e || !0 === t ? 'margin' : 'border')
            return W(
              this,
              function (e, t, n) {
                let i
                return S.isWindow(e)
                  ? r.indexOf('outer') === 0
                    ? e['inner' + s]
                    : e.document.documentElement['client' + s]
                  : e.nodeType === 9
                  ? ((i = e.documentElement),
                    Math.max(
                      e.body['scroll' + s],
                      i['scroll' + s],
                      e.body['offset' + s],
                      i['offset' + s],
                      i['client' + s]
                    ))
                  : void 0 === n
                  ? S.css(e, t, o)
                  : S.style(e, t, n, o)
              },
              a,
              n ? e : void 0,
              n
            )
          }
        }
      )
    }),
    S.fn.extend({
      bind(e, t, n) {
        return this.on(e, null, t, n)
      },
      unbind(e, t) {
        return this.off(e, null, t)
      },
      delegate(e, t, n, i) {
        return this.on(t, e, n, i)
      },
      undelegate(e, t, n) {
        return arguments.length === 1
          ? this.off(e, '**')
          : this.off(t, e || '**', n)
      },
    }),
    (S.parseJSON = JSON.parse),
    typeof define === 'function' &&
      define.amd &&
      define('jquery', [], function () {
        return S
      })
  const Ft = k.jQuery
  const zt = k.$
  return (
    (S.noConflict = function (e) {
      return k.$ === S && (k.$ = zt), e && k.jQuery === S && (k.jQuery = Ft), S
    }),
    e || (k.jQuery = k.$ = S),
    S
  )
}),
  (function (e) {
    typeof define === 'function' && define.amd
      ? define(['jquery'], e)
      : typeof exports !== 'undefined'
      ? (module.exports = e(require('jquery')))
      : e(jQuery)
  })(function (c) {
    let i
    let s = window.Slick || {}
    ;(i = 0),
      ((s = function (e, t) {
        const n = this
        ;(n.defaults = {
          accessibility: !0,
          adaptiveHeight: !1,
          appendArrows: c(e),
          appendDots: c(e),
          arrows: !0,
          asNavFor: null,
          prevArrow:
            '<button class="slick-prev" aria-label="Previous" type="button">Previous</button>',
          nextArrow:
            '<button class="slick-next" aria-label="Next" type="button">Next</button>',
          autoplay: !1,
          autoplaySpeed: 3e3,
          centerMode: !1,
          centerPadding: '50px',
          cssEase: 'ease',
          customPaging(e, t) {
            return c('<button type="button" />').text(t + 1)
          },
          dots: !1,
          dotsClass: 'slick-dots',
          draggable: !0,
          easing: 'linear',
          edgeFriction: 0.35,
          fade: !1,
          focusOnSelect: !1,
          focusOnChange: !1,
          infinite: !0,
          initialSlide: 0,
          lazyLoad: 'ondemand',
          mobileFirst: !1,
          pauseOnHover: !0,
          pauseOnFocus: !0,
          pauseOnDotsHover: !1,
          respondTo: 'window',
          responsive: null,
          rows: 1,
          rtl: !1,
          slide: '',
          slidesPerRow: 1,
          slidesToShow: 1,
          slidesToScroll: 1,
          speed: 500,
          swipe: !0,
          swipeToSlide: !1,
          touchMove: !0,
          touchThreshold: 5,
          useCSS: !0,
          useTransform: !0,
          variableWidth: !1,
          vertical: !1,
          verticalSwiping: !1,
          waitForAnimate: !0,
          zIndex: 1e3,
        }),
          (n.initials = {
            animating: !1,
            dragging: !1,
            autoPlayTimer: null,
            currentDirection: 0,
            currentLeft: null,
            currentSlide: 0,
            direction: 1,
            $dots: null,
            listWidth: null,
            listHeight: null,
            loadIndex: 0,
            $nextArrow: null,
            $prevArrow: null,
            scrolling: !1,
            slideCount: null,
            slideWidth: null,
            $slideTrack: null,
            $slides: null,
            sliding: !1,
            slideOffset: 0,
            swipeLeft: null,
            swiping: !1,
            $list: null,
            touchObject: {},
            transformsEnabled: !1,
            unslicked: !1,
          }),
          c.extend(n, n.initials),
          (n.activeBreakpoint = null),
          (n.animType = null),
          (n.animProp = null),
          (n.breakpoints = []),
          (n.breakpointSettings = []),
          (n.cssTransitions = !1),
          (n.focussed = !1),
          (n.interrupted = !1),
          (n.hidden = 'hidden'),
          (n.paused = !0),
          (n.positionProp = null),
          (n.respondTo = null),
          (n.rowCount = 1),
          (n.shouldClick = !0),
          (n.$slider = c(e)),
          (n.$slidesCache = null),
          (n.transformType = null),
          (n.transitionType = null),
          (n.visibilityChange = 'visibilitychange'),
          (n.windowWidth = 0),
          (n.windowTimer = null),
          (e = c(e).data('slick') || {}),
          (n.options = c.extend({}, n.defaults, t, e)),
          (n.currentSlide = n.options.initialSlide),
          (n.originalSettings = n.options),
          void 0 !== document.mozHidden
            ? ((n.hidden = 'mozHidden'),
              (n.visibilityChange = 'mozvisibilitychange'))
            : void 0 !== document.webkitHidden &&
              ((n.hidden = 'webkitHidden'),
              (n.visibilityChange = 'webkitvisibilitychange')),
          (n.autoPlay = c.proxy(n.autoPlay, n)),
          (n.autoPlayClear = c.proxy(n.autoPlayClear, n)),
          (n.autoPlayIterator = c.proxy(n.autoPlayIterator, n)),
          (n.changeSlide = c.proxy(n.changeSlide, n)),
          (n.clickHandler = c.proxy(n.clickHandler, n)),
          (n.selectHandler = c.proxy(n.selectHandler, n)),
          (n.setPosition = c.proxy(n.setPosition, n)),
          (n.swipeHandler = c.proxy(n.swipeHandler, n)),
          (n.dragHandler = c.proxy(n.dragHandler, n)),
          (n.keyHandler = c.proxy(n.keyHandler, n)),
          (n.instanceUid = i++),
          (n.htmlExpr = /^(?:\s*(<[\w\W]+>)[^>]*)$/),
          n.registerBreakpoints(),
          n.init(!0)
      }).prototype.activateADA = function () {
        this.$slideTrack
          .find('.slick-active')
          .attr({ 'aria-hidden': 'false' })
          .find('a, input, button, select')
          .attr({ tabindex: '0' })
      }),
      (s.prototype.addSlide = s.prototype.slickAdd = function (e, t, n) {
        const i = this
        if (typeof t === 'boolean') (n = t), (t = null)
        else if (t < 0 || t >= i.slideCount) return !1
        i.unload(),
          typeof t === 'number'
            ? t === 0 && i.$slides.length === 0
              ? c(e).appendTo(i.$slideTrack)
              : n
              ? c(e).insertBefore(i.$slides.eq(t))
              : c(e).insertAfter(i.$slides.eq(t))
            : !0 === n
            ? c(e).prependTo(i.$slideTrack)
            : c(e).appendTo(i.$slideTrack),
          (i.$slides = i.$slideTrack.children(this.options.slide)),
          i.$slideTrack.children(this.options.slide).detach(),
          i.$slideTrack.append(i.$slides),
          i.$slides.each(function (e, t) {
            c(t).attr('data-slick-index', e)
          }),
          (i.$slidesCache = i.$slides),
          i.reinit()
      }),
      (s.prototype.animateHeight = function () {
        let e
        const t = this
        t.options.slidesToShow === 1 &&
          !0 === t.options.adaptiveHeight &&
          !1 === t.options.vertical &&
          ((e = t.$slides.eq(t.currentSlide).outerHeight(!0)),
          t.$list.animate({ height: e }, t.options.speed))
      }),
      (s.prototype.animateSlide = function (e, t) {
        const n = {}
        const i = this
        i.animateHeight(),
          !0 === i.options.rtl && !1 === i.options.vertical && (e = -e),
          !1 === i.transformsEnabled
            ? !1 === i.options.vertical
              ? i.$slideTrack.animate(
                  { left: e },
                  i.options.speed,
                  i.options.easing,
                  t
                )
              : i.$slideTrack.animate(
                  { top: e },
                  i.options.speed,
                  i.options.easing,
                  t
                )
            : !1 === i.cssTransitions
            ? (!0 === i.options.rtl && (i.currentLeft = -i.currentLeft),
              c({ animStart: i.currentLeft }).animate(
                { animStart: e },
                {
                  duration: i.options.speed,
                  easing: i.options.easing,
                  step(e) {
                    ;(e = Math.ceil(e)),
                      !1 === i.options.vertical
                        ? (n[i.animType] = 'translate(' + e + 'px, 0px)')
                        : (n[i.animType] = 'translate(0px,' + e + 'px)'),
                      i.$slideTrack.css(n)
                  },
                  complete() {
                    t && t.call()
                  },
                }
              ))
            : (i.applyTransition(),
              (e = Math.ceil(e)),
              !1 === i.options.vertical
                ? (n[i.animType] = 'translate3d(' + e + 'px, 0px, 0px)')
                : (n[i.animType] = 'translate3d(0px,' + e + 'px, 0px)'),
              i.$slideTrack.css(n),
              t &&
                setTimeout(function () {
                  i.disableTransition(), t.call()
                }, i.options.speed))
      }),
      (s.prototype.getNavTarget = function () {
        let e = this.options.asNavFor
        return e && e !== null && (e = c(e).not(this.$slider)), e
      }),
      (s.prototype.asNavFor = function (t) {
        const e = this.getNavTarget()
        e !== null &&
          _typeof(e) == 'object' &&
          e.each(function () {
            const e = c(this).slick('getSlick')
            e.unslicked || e.slideHandler(t, !0)
          })
      }),
      (s.prototype.applyTransition = function (e) {
        const t = this
        const n = {}
        !1 === t.options.fade
          ? (n[t.transitionType] =
              t.transformType +
              ' ' +
              t.options.speed +
              'ms ' +
              t.options.cssEase)
          : (n[t.transitionType] =
              'opacity ' + t.options.speed + 'ms ' + t.options.cssEase),
          (!1 === t.options.fade ? t.$slideTrack : t.$slides.eq(e)).css(n)
      }),
      (s.prototype.autoPlay = function () {
        const e = this
        e.autoPlayClear(),
          e.slideCount > e.options.slidesToShow &&
            (e.autoPlayTimer = setInterval(
              e.autoPlayIterator,
              e.options.autoplaySpeed
            ))
      }),
      (s.prototype.autoPlayClear = function () {
        this.autoPlayTimer && clearInterval(this.autoPlayTimer)
      }),
      (s.prototype.autoPlayIterator = function () {
        const e = this
        let t = e.currentSlide + e.options.slidesToScroll
        e.paused ||
          e.interrupted ||
          e.focussed ||
          (!1 === e.options.infinite &&
            (e.direction === 1 && e.currentSlide + 1 === e.slideCount - 1
              ? (e.direction = 0)
              : e.direction === 0 &&
                ((t = e.currentSlide - e.options.slidesToScroll),
                e.currentSlide - 1 == 0 && (e.direction = 1))),
          e.slideHandler(t))
      }),
      (s.prototype.buildArrows = function () {
        const e = this
        !0 === e.options.arrows &&
          ((e.$prevArrow = c(e.options.prevArrow).addClass('slick-arrow')),
          (e.$nextArrow = c(e.options.nextArrow).addClass('slick-arrow')),
          e.slideCount > e.options.slidesToShow
            ? (e.$prevArrow
                .removeClass('slick-hidden')
                .removeAttr('aria-hidden tabindex'),
              e.$nextArrow
                .removeClass('slick-hidden')
                .removeAttr('aria-hidden tabindex'),
              e.htmlExpr.test(e.options.prevArrow) &&
                e.$prevArrow.prependTo(e.options.appendArrows),
              e.htmlExpr.test(e.options.nextArrow) &&
                e.$nextArrow.appendTo(e.options.appendArrows),
              !0 !== e.options.infinite &&
                e.$prevArrow
                  .addClass('slick-disabled')
                  .attr('aria-disabled', 'true'))
            : e.$prevArrow
                .add(e.$nextArrow)
                .addClass('slick-hidden')
                .attr({ 'aria-disabled': 'true', tabindex: '-1' }))
      }),
      (s.prototype.buildDots = function () {
        let e
        let t
        const n = this
        if (!0 === n.options.dots) {
          for (
            n.$slider.addClass('slick-dotted'),
              t = c('<ul />').addClass(n.options.dotsClass),
              e = 0;
            e <= n.getDotCount();
            e += 1
          )
            t.append(
              c('<li />').append(n.options.customPaging.call(this, n, e))
            )
          ;(n.$dots = t.appendTo(n.options.appendDots)),
            n.$dots.find('li').first().addClass('slick-active')
        }
      }),
      (s.prototype.buildOut = function () {
        const e = this
        ;(e.$slides = e.$slider
          .children(e.options.slide + ':not(.slick-cloned)')
          .addClass('slick-slide')),
          (e.slideCount = e.$slides.length),
          e.$slides.each(function (e, t) {
            c(t)
              .attr('data-slick-index', e)
              .data('originalStyling', c(t).attr('style') || '')
          }),
          e.$slider.addClass('slick-slider'),
          (e.$slideTrack =
            e.slideCount === 0
              ? c('<div class="slick-track"/>').appendTo(e.$slider)
              : e.$slides.wrapAll('<div class="slick-track"/>').parent()),
          (e.$list = e.$slideTrack.wrap('<div class="slick-list"/>').parent()),
          e.$slideTrack.css('opacity', 0),
          (!0 !== e.options.centerMode && !0 !== e.options.swipeToSlide) ||
            (e.options.slidesToScroll = 1),
          c('img[data-lazy]', e.$slider).not('[src]').addClass('slick-loading'),
          e.setupInfinite(),
          e.buildArrows(),
          e.buildDots(),
          e.updateDots(),
          e.setSlideClasses(
            typeof e.currentSlide === 'number' ? e.currentSlide : 0
          ),
          !0 === e.options.draggable && e.$list.addClass('draggable')
      }),
      (s.prototype.buildRows = function () {
        let e
        let t
        let n
        const i = this
        const o = document.createDocumentFragment()
        const r = i.$slider.children()
        if (i.options.rows > 1) {
          for (
            n = i.options.slidesPerRow * i.options.rows,
              t = Math.ceil(r.length / n),
              e = 0;
            e < t;
            e++
          ) {
            for (
              var s = document.createElement('div'), a = 0;
              a < i.options.rows;
              a++
            ) {
              for (
                var l = document.createElement('div'), c = 0;
                c < i.options.slidesPerRow;
                c++
              ) {
                const d = e * n + (a * i.options.slidesPerRow + c)
                r.get(d) && l.appendChild(r.get(d))
              }
              s.appendChild(l)
            }
            o.appendChild(s)
          }
          i.$slider.empty().append(o),
            i.$slider
              .children()
              .children()
              .children()
              .css({
                width: 100 / i.options.slidesPerRow + '%',
                display: 'inline-block',
              })
        }
      }),
      (s.prototype.checkResponsive = function (e, t) {
        let n
        let i
        let o
        const r = this
        let s = !1
        const a = r.$slider.width()
        const l = window.innerWidth || c(window).width()
        if (
          (r.respondTo === 'window'
            ? (o = l)
            : r.respondTo === 'slider'
            ? (o = a)
            : r.respondTo === 'min' && (o = Math.min(l, a)),
          r.options.responsive &&
            r.options.responsive.length &&
            r.options.responsive !== null)
        ) {
          for (n in ((i = null), r.breakpoints))
            r.breakpoints.hasOwnProperty(n) &&
              (!1 === r.originalSettings.mobileFirst
                ? o < r.breakpoints[n] && (i = r.breakpoints[n])
                : o > r.breakpoints[n] && (i = r.breakpoints[n]))
          i !== null
            ? (r.activeBreakpoint !== null && i === r.activeBreakpoint && !t) ||
              ((r.activeBreakpoint = i),
              r.breakpointSettings[i] === 'unslick'
                ? r.unslick(i)
                : ((r.options = c.extend(
                    {},
                    r.originalSettings,
                    r.breakpointSettings[i]
                  )),
                  !0 === e && (r.currentSlide = r.options.initialSlide),
                  r.refresh(e)),
              (s = i))
            : r.activeBreakpoint !== null &&
              ((r.activeBreakpoint = null),
              (r.options = r.originalSettings),
              !0 === e && (r.currentSlide = r.options.initialSlide),
              r.refresh(e),
              (s = i)),
            e || !1 === s || r.$slider.trigger('breakpoint', [r, s])
        }
      }),
      (s.prototype.changeSlide = function (e, t) {
        let n
        let i
        const o = this
        let r = c(e.currentTarget)
        switch (
          (r.is('a') && e.preventDefault(),
          r.is('li') || (r = r.closest('li')),
          (n =
            o.slideCount % o.options.slidesToScroll != 0
              ? 0
              : (o.slideCount - o.currentSlide) % o.options.slidesToScroll),
          e.data.message)
        ) {
          case 'previous':
            ;(i =
              n == 0 ? o.options.slidesToScroll : o.options.slidesToShow - n),
              o.slideCount > o.options.slidesToShow &&
                o.slideHandler(o.currentSlide - i, !1, t)
            break
          case 'next':
            ;(i = n == 0 ? o.options.slidesToScroll : n),
              o.slideCount > o.options.slidesToShow &&
                o.slideHandler(o.currentSlide + i, !1, t)
            break
          case 'index':
            e =
              e.data.index === 0
                ? 0
                : e.data.index || r.index() * o.options.slidesToScroll
            o.slideHandler(o.checkNavigable(e), !1, t),
              r.children().trigger('focus')
            break
          default:
        }
      }),
      (s.prototype.checkNavigable = function (e) {
        const t = this.getNavigableIndexes()
        let n = 0
        if (e > t[t.length - 1]) e = t[t.length - 1]
        else
          for (const i in t) {
            if (e < t[i]) {
              e = n
              break
            }
            n = t[i]
          }
        return e
      }),
      (s.prototype.cleanUpEvents = function () {
        const e = this
        e.options.dots &&
          e.$dots !== null &&
          (c('li', e.$dots)
            .off('click.slick', e.changeSlide)
            .off('mouseenter.slick', c.proxy(e.interrupt, e, !0))
            .off('mouseleave.slick', c.proxy(e.interrupt, e, !1)),
          !0 === e.options.accessibility &&
            e.$dots.off('keydown.slick', e.keyHandler)),
          e.$slider.off('focus.slick blur.slick'),
          !0 === e.options.arrows &&
            e.slideCount > e.options.slidesToShow &&
            (e.$prevArrow && e.$prevArrow.off('click.slick', e.changeSlide),
            e.$nextArrow && e.$nextArrow.off('click.slick', e.changeSlide),
            !0 === e.options.accessibility &&
              (e.$prevArrow && e.$prevArrow.off('keydown.slick', e.keyHandler),
              e.$nextArrow && e.$nextArrow.off('keydown.slick', e.keyHandler))),
          e.$list.off('touchstart.slick mousedown.slick', e.swipeHandler),
          e.$list.off('touchmove.slick mousemove.slick', e.swipeHandler),
          e.$list.off('touchend.slick mouseup.slick', e.swipeHandler),
          e.$list.off('touchcancel.slick mouseleave.slick', e.swipeHandler),
          e.$list.off('click.slick', e.clickHandler),
          c(document).off(e.visibilityChange, e.visibility),
          e.cleanUpSlideEvents(),
          !0 === e.options.accessibility &&
            e.$list.off('keydown.slick', e.keyHandler),
          !0 === e.options.focusOnSelect &&
            c(e.$slideTrack).children().off('click.slick', e.selectHandler),
          c(window).off(
            'orientationchange.slick.slick-' + e.instanceUid,
            e.orientationChange
          ),
          c(window).off('resize.slick.slick-' + e.instanceUid, e.resize),
          c('[draggable!=true]', e.$slideTrack).off(
            'dragstart',
            e.preventDefault
          ),
          c(window).off('load.slick.slick-' + e.instanceUid, e.setPosition)
      }),
      (s.prototype.cleanUpSlideEvents = function () {
        const e = this
        e.$list.off('mouseenter.slick', c.proxy(e.interrupt, e, !0)),
          e.$list.off('mouseleave.slick', c.proxy(e.interrupt, e, !1))
      }),
      (s.prototype.cleanUpRows = function () {
        let e
        this.options.rows > 1 &&
          ((e = this.$slides.children().children()).removeAttr('style'),
          this.$slider.empty().append(e))
      }),
      (s.prototype.clickHandler = function (e) {
        !1 === this.shouldClick &&
          (e.stopImmediatePropagation(),
          e.stopPropagation(),
          e.preventDefault())
      }),
      (s.prototype.destroy = function (e) {
        const t = this
        t.autoPlayClear(),
          (t.touchObject = {}),
          t.cleanUpEvents(),
          c('.slick-cloned', t.$slider).detach(),
          t.$dots && t.$dots.remove(),
          t.$prevArrow &&
            t.$prevArrow.length &&
            (t.$prevArrow
              .removeClass('slick-disabled slick-arrow slick-hidden')
              .removeAttr('aria-hidden aria-disabled tabindex')
              .css('display', ''),
            t.htmlExpr.test(t.options.prevArrow) && t.$prevArrow.remove()),
          t.$nextArrow &&
            t.$nextArrow.length &&
            (t.$nextArrow
              .removeClass('slick-disabled slick-arrow slick-hidden')
              .removeAttr('aria-hidden aria-disabled tabindex')
              .css('display', ''),
            t.htmlExpr.test(t.options.nextArrow) && t.$nextArrow.remove()),
          t.$slides &&
            (t.$slides
              .removeClass(
                'slick-slide slick-active slick-center slick-visible slick-current'
              )
              .removeAttr('aria-hidden')
              .removeAttr('data-slick-index')
              .each(function () {
                c(this).attr('style', c(this).data('originalStyling'))
              }),
            t.$slideTrack.children(this.options.slide).detach(),
            t.$slideTrack.detach(),
            t.$list.detach(),
            t.$slider.append(t.$slides)),
          t.cleanUpRows(),
          t.$slider.removeClass('slick-slider'),
          t.$slider.removeClass('slick-initialized'),
          t.$slider.removeClass('slick-dotted'),
          (t.unslicked = !0),
          e || t.$slider.trigger('destroy', [t])
      }),
      (s.prototype.disableTransition = function (e) {
        const t = {}
        ;(t[this.transitionType] = ''),
          (!1 === this.options.fade
            ? this.$slideTrack
            : this.$slides.eq(e)
          ).css(t)
      }),
      (s.prototype.fadeSlide = function (e, t) {
        const n = this
        !1 === n.cssTransitions
          ? (n.$slides.eq(e).css({ zIndex: n.options.zIndex }),
            n.$slides
              .eq(e)
              .animate({ opacity: 1 }, n.options.speed, n.options.easing, t))
          : (n.applyTransition(e),
            n.$slides.eq(e).css({ opacity: 1, zIndex: n.options.zIndex }),
            t &&
              setTimeout(function () {
                n.disableTransition(e), t.call()
              }, n.options.speed))
      }),
      (s.prototype.fadeSlideOut = function (e) {
        const t = this
        !1 === t.cssTransitions
          ? t.$slides
              .eq(e)
              .animate(
                { opacity: 0, zIndex: t.options.zIndex - 2 },
                t.options.speed,
                t.options.easing
              )
          : (t.applyTransition(e),
            t.$slides.eq(e).css({ opacity: 0, zIndex: t.options.zIndex - 2 }))
      }),
      (s.prototype.filterSlides = s.prototype.slickFilter = function (e) {
        const t = this
        e !== null &&
          ((t.$slidesCache = t.$slides),
          t.unload(),
          t.$slideTrack.children(this.options.slide).detach(),
          t.$slidesCache.filter(e).appendTo(t.$slideTrack),
          t.reinit())
      }),
      (s.prototype.focusHandler = function () {
        const n = this
        n.$slider
          .off('focus.slick blur.slick')
          .on('focus.slick blur.slick', '*', function (e) {
            e.stopImmediatePropagation()
            const t = c(this)
            setTimeout(function () {
              n.options.pauseOnFocus &&
                ((n.focussed = t.is(':focus')), n.autoPlay())
            }, 0)
          })
      }),
      (s.prototype.getCurrent = s.prototype.slickCurrentSlide = function () {
        return this.currentSlide
      }),
      (s.prototype.getDotCount = function () {
        const e = this
        let t = 0
        let n = 0
        let i = 0
        if (!0 === e.options.infinite)
          if (e.slideCount <= e.options.slidesToShow) ++i
          else
            for (; t < e.slideCount; )
              ++i,
                (t = n + e.options.slidesToScroll),
                (n +=
                  e.options.slidesToScroll <= e.options.slidesToShow
                    ? e.options.slidesToScroll
                    : e.options.slidesToShow)
        else if (!0 === e.options.centerMode) i = e.slideCount
        else if (e.options.asNavFor)
          for (; t < e.slideCount; )
            ++i,
              (t = n + e.options.slidesToScroll),
              (n +=
                e.options.slidesToScroll <= e.options.slidesToShow
                  ? e.options.slidesToScroll
                  : e.options.slidesToShow)
        else
          i =
            1 +
            Math.ceil(
              (e.slideCount - e.options.slidesToShow) / e.options.slidesToScroll
            )
        return i - 1
      }),
      (s.prototype.getLeft = function (e) {
        let t
        let n
        const i = this
        let o = 0
        return (
          (i.slideOffset = 0),
          (t = i.$slides.first().outerHeight(!0)),
          !0 === i.options.infinite
            ? (i.slideCount > i.options.slidesToShow &&
                ((i.slideOffset = i.slideWidth * i.options.slidesToShow * -1),
                (n = -1),
                !0 === i.options.vertical &&
                  !0 === i.options.centerMode &&
                  (i.options.slidesToShow === 2
                    ? (n = -1.5)
                    : i.options.slidesToShow === 1 && (n = -2)),
                (o = t * i.options.slidesToShow * n)),
              i.slideCount % i.options.slidesToScroll != 0 &&
                e + i.options.slidesToScroll > i.slideCount &&
                i.slideCount > i.options.slidesToShow &&
                (o =
                  e > i.slideCount
                    ? ((i.slideOffset =
                        (i.options.slidesToShow - (e - i.slideCount)) *
                        i.slideWidth *
                        -1),
                      (i.options.slidesToShow - (e - i.slideCount)) * t * -1)
                    : ((i.slideOffset =
                        (i.slideCount % i.options.slidesToScroll) *
                        i.slideWidth *
                        -1),
                      (i.slideCount % i.options.slidesToScroll) * t * -1)))
            : e + i.options.slidesToShow > i.slideCount &&
              ((i.slideOffset =
                (e + i.options.slidesToShow - i.slideCount) * i.slideWidth),
              (o = (e + i.options.slidesToShow - i.slideCount) * t)),
          i.slideCount <= i.options.slidesToShow && (o = i.slideOffset = 0),
          !0 === i.options.centerMode && i.slideCount <= i.options.slidesToShow
            ? (i.slideOffset =
                (i.slideWidth * Math.floor(i.options.slidesToShow)) / 2 -
                (i.slideWidth * i.slideCount) / 2)
            : !0 === i.options.centerMode && !0 === i.options.infinite
            ? (i.slideOffset +=
                i.slideWidth * Math.floor(i.options.slidesToShow / 2) -
                i.slideWidth)
            : !0 === i.options.centerMode &&
              ((i.slideOffset = 0),
              (i.slideOffset +=
                i.slideWidth * Math.floor(i.options.slidesToShow / 2))),
          (t =
            !1 === i.options.vertical
              ? e * i.slideWidth * -1 + i.slideOffset
              : e * t * -1 + o),
          !0 === i.options.variableWidth &&
            ((o =
              i.slideCount <= i.options.slidesToShow ||
              !1 === i.options.infinite
                ? i.$slideTrack.children('.slick-slide').eq(e)
                : i.$slideTrack
                    .children('.slick-slide')
                    .eq(e + i.options.slidesToShow)),
            (t =
              !0 === i.options.rtl
                ? o[0]
                  ? -1 * (i.$slideTrack.width() - o[0].offsetLeft - o.width())
                  : 0
                : o[0]
                ? -1 * o[0].offsetLeft
                : 0),
            !0 === i.options.centerMode &&
              ((o =
                i.slideCount <= i.options.slidesToShow ||
                !1 === i.options.infinite
                  ? i.$slideTrack.children('.slick-slide').eq(e)
                  : i.$slideTrack
                      .children('.slick-slide')
                      .eq(e + i.options.slidesToShow + 1)),
              (t =
                !0 === i.options.rtl
                  ? o[0]
                    ? -1 * (i.$slideTrack.width() - o[0].offsetLeft - o.width())
                    : 0
                  : o[0]
                  ? -1 * o[0].offsetLeft
                  : 0),
              (t += (i.$list.width() - o.outerWidth()) / 2))),
          t
        )
      }),
      (s.prototype.getOption = s.prototype.slickGetOption = function (e) {
        return this.options[e]
      }),
      (s.prototype.getNavigableIndexes = function () {
        for (
          var e = this,
            t = 0,
            n = 0,
            i = [],
            o =
              !1 === e.options.infinite
                ? e.slideCount
                : ((t = -1 * e.options.slidesToScroll),
                  (n = -1 * e.options.slidesToScroll),
                  2 * e.slideCount);
          t < o;

        )
          i.push(t),
            (t = n + e.options.slidesToScroll),
            (n +=
              e.options.slidesToScroll <= e.options.slidesToShow
                ? e.options.slidesToScroll
                : e.options.slidesToShow)
        return i
      }),
      (s.prototype.getSlick = function () {
        return this
      }),
      (s.prototype.getSlideCount = function () {
        let n
        const i = this
        const o =
          !0 === i.options.centerMode
            ? i.slideWidth * Math.floor(i.options.slidesToShow / 2)
            : 0
        return !0 === i.options.swipeToSlide
          ? (i.$slideTrack.find('.slick-slide').each(function (e, t) {
              if (t.offsetLeft - o + c(t).outerWidth() / 2 > -1 * i.swipeLeft)
                return (n = t), !1
            }),
            Math.abs(c(n).attr('data-slick-index') - i.currentSlide) || 1)
          : i.options.slidesToScroll
      }),
      (s.prototype.goTo = s.prototype.slickGoTo = function (e, t) {
        this.changeSlide({ data: { message: 'index', index: parseInt(e) } }, t)
      }),
      (s.prototype.init = function (e) {
        const t = this
        c(t.$slider).hasClass('slick-initialized') ||
          (c(t.$slider).addClass('slick-initialized'),
          t.buildRows(),
          t.buildOut(),
          t.setProps(),
          t.startLoad(),
          t.loadSlider(),
          t.initializeEvents(),
          t.updateArrows(),
          t.updateDots(),
          t.checkResponsive(!0),
          t.focusHandler()),
          e && t.$slider.trigger('init', [t]),
          !0 === t.options.accessibility && t.initADA(),
          t.options.autoplay && ((t.paused = !1), t.autoPlay())
      }),
      (s.prototype.initADA = function () {
        const n = this
        const i = Math.ceil(n.slideCount / n.options.slidesToShow)
        const o = n.getNavigableIndexes().filter(function (e) {
          return e >= 0 && e < n.slideCount
        })
        n.$slides
          .add(n.$slideTrack.find('.slick-cloned'))
          .attr({ 'aria-hidden': 'true', tabindex: '-1' })
          .find('a, input, button, select')
          .attr({ tabindex: '-1' }),
          n.$dots !== null &&
            (n.$slides
              .not(n.$slideTrack.find('.slick-cloned'))
              .each(function (e) {
                const t = o.indexOf(e)
                c(this).attr({
                  role: 'tabpanel',
                  id: 'slick-slide' + n.instanceUid + e,
                  tabindex: -1,
                }),
                  t !== -1 &&
                    c(this).attr({
                      'aria-describedby':
                        'slick-slide-control' + n.instanceUid + t,
                    })
              }),
            n.$dots
              .attr('role', 'tablist')
              .find('li')
              .each(function (e) {
                const t = o[e]
                c(this).attr({ role: 'presentation' }),
                  c(this)
                    .find('button')
                    .first()
                    .attr({
                      role: 'tab',
                      id: 'slick-slide-control' + n.instanceUid + e,
                      'aria-controls': 'slick-slide' + n.instanceUid + t,
                      'aria-label': e + 1 + ' of ' + i,
                      'aria-selected': null,
                      tabindex: '-1',
                    })
              })
              .eq(n.currentSlide)
              .find('button')
              .attr({ 'aria-selected': 'true', tabindex: '0' })
              .end())
        for (let e = n.currentSlide, t = e + n.options.slidesToShow; e < t; e++)
          n.$slides.eq(e).attr('tabindex', 0)
        n.activateADA()
      }),
      (s.prototype.initArrowEvents = function () {
        const e = this
        !0 === e.options.arrows &&
          e.slideCount > e.options.slidesToShow &&
          (e.$prevArrow
            .off('click.slick')
            .on('click.slick', { message: 'previous' }, e.changeSlide),
          e.$nextArrow
            .off('click.slick')
            .on('click.slick', { message: 'next' }, e.changeSlide),
          !0 === e.options.accessibility &&
            (e.$prevArrow.on('keydown.slick', e.keyHandler),
            e.$nextArrow.on('keydown.slick', e.keyHandler)))
      }),
      (s.prototype.initDotEvents = function () {
        const e = this
        !0 === e.options.dots &&
          (c('li', e.$dots).on(
            'click.slick',
            { message: 'index' },
            e.changeSlide
          ),
          !0 === e.options.accessibility &&
            e.$dots.on('keydown.slick', e.keyHandler)),
          !0 === e.options.dots &&
            !0 === e.options.pauseOnDotsHover &&
            c('li', e.$dots)
              .on('mouseenter.slick', c.proxy(e.interrupt, e, !0))
              .on('mouseleave.slick', c.proxy(e.interrupt, e, !1))
      }),
      (s.prototype.initSlideEvents = function () {
        const e = this
        e.options.pauseOnHover &&
          (e.$list.on('mouseenter.slick', c.proxy(e.interrupt, e, !0)),
          e.$list.on('mouseleave.slick', c.proxy(e.interrupt, e, !1)))
      }),
      (s.prototype.initializeEvents = function () {
        const e = this
        e.initArrowEvents(),
          e.initDotEvents(),
          e.initSlideEvents(),
          e.$list.on(
            'touchstart.slick mousedown.slick',
            { action: 'start' },
            e.swipeHandler
          ),
          e.$list.on(
            'touchmove.slick mousemove.slick',
            { action: 'move' },
            e.swipeHandler
          ),
          e.$list.on(
            'touchend.slick mouseup.slick',
            { action: 'end' },
            e.swipeHandler
          ),
          e.$list.on(
            'touchcancel.slick mouseleave.slick',
            { action: 'end' },
            e.swipeHandler
          ),
          e.$list.on('click.slick', e.clickHandler),
          c(document).on(e.visibilityChange, c.proxy(e.visibility, e)),
          !0 === e.options.accessibility &&
            e.$list.on('keydown.slick', e.keyHandler),
          !0 === e.options.focusOnSelect &&
            c(e.$slideTrack).children().on('click.slick', e.selectHandler),
          c(window).on(
            'orientationchange.slick.slick-' + e.instanceUid,
            c.proxy(e.orientationChange, e)
          ),
          c(window).on(
            'resize.slick.slick-' + e.instanceUid,
            c.proxy(e.resize, e)
          ),
          c('[draggable!=true]', e.$slideTrack).on(
            'dragstart',
            e.preventDefault
          ),
          c(window).on('load.slick.slick-' + e.instanceUid, e.setPosition),
          c(e.setPosition)
      }),
      (s.prototype.initUI = function () {
        const e = this
        !0 === e.options.arrows &&
          e.slideCount > e.options.slidesToShow &&
          (e.$prevArrow.show(), e.$nextArrow.show()),
          !0 === e.options.dots &&
            e.slideCount > e.options.slidesToShow &&
            e.$dots.show()
      }),
      (s.prototype.keyHandler = function (e) {
        const t = this
        e.target.tagName.match('TEXTAREA|INPUT|SELECT') ||
          (e.keyCode === 37 && !0 === t.options.accessibility
            ? t.changeSlide({
                data: { message: !0 === t.options.rtl ? 'next' : 'previous' },
              })
            : e.keyCode === 39 &&
              !0 === t.options.accessibility &&
              t.changeSlide({
                data: { message: !0 === t.options.rtl ? 'previous' : 'next' },
              }))
      }),
      (s.prototype.lazyLoad = function () {
        function e(e) {
          c('img[data-lazy]', e).each(function () {
            const e = c(this)
            const t = c(this).attr('data-lazy')
            const n = c(this).attr('data-srcset')
            const i = c(this).attr('data-sizes') || r.$slider.attr('data-sizes')
            const o = document.createElement('img')
            ;(o.onload = function () {
              e.animate({ opacity: 0 }, 100, function () {
                n && (e.attr('srcset', n), i && e.attr('sizes', i)),
                  e.attr('src', t).animate({ opacity: 1 }, 200, function () {
                    e.removeAttr(
                      'data-lazy data-srcset data-sizes'
                    ).removeClass('slick-loading')
                  }),
                  r.$slider.trigger('lazyLoaded', [r, e, t])
              })
            }),
              (o.onerror = function () {
                e
                  .removeAttr('data-lazy')
                  .removeClass('slick-loading')
                  .addClass('slick-lazyload-error'),
                  r.$slider.trigger('lazyLoadError', [r, e, t])
              }),
              (o.src = t)
          })
        }
        let t
        let n
        let i
        var r = this
        if (
          (!0 === r.options.centerMode
            ? (i =
                !0 === r.options.infinite
                  ? (n = r.currentSlide + (r.options.slidesToShow / 2 + 1)) +
                    r.options.slidesToShow +
                    2
                  : ((n = Math.max(
                      0,
                      r.currentSlide - (r.options.slidesToShow / 2 + 1)
                    )),
                    r.options.slidesToShow / 2 + 1 + 2 + r.currentSlide))
            : ((n = r.options.infinite
                ? r.options.slidesToShow + r.currentSlide
                : r.currentSlide),
              (i = Math.ceil(n + r.options.slidesToShow)),
              !0 === r.options.fade &&
                (n > 0 && n--, i <= r.slideCount && i++)),
          (t = r.$slider.find('.slick-slide').slice(n, i)),
          r.options.lazyLoad === 'anticipated')
        )
          for (
            let o = n - 1, s = i, a = r.$slider.find('.slick-slide'), l = 0;
            l < r.options.slidesToScroll;
            l++
          )
            o < 0 && (o = r.slideCount - 1),
              (t = (t = t.add(a.eq(o))).add(a.eq(s))),
              o--,
              s++
        e(t),
          r.slideCount <= r.options.slidesToShow
            ? e(r.$slider.find('.slick-slide'))
            : r.currentSlide >= r.slideCount - r.options.slidesToShow
            ? e(
                r.$slider.find('.slick-cloned').slice(0, r.options.slidesToShow)
              )
            : r.currentSlide === 0 &&
              e(
                r.$slider
                  .find('.slick-cloned')
                  .slice(-1 * r.options.slidesToShow)
              )
      }),
      (s.prototype.loadSlider = function () {
        const e = this
        e.setPosition(),
          e.$slideTrack.css({ opacity: 1 }),
          e.$slider.removeClass('slick-loading'),
          e.initUI(),
          e.options.lazyLoad === 'progressive' && e.progressiveLazyLoad()
      }),
      (s.prototype.next = s.prototype.slickNext = function () {
        this.changeSlide({ data: { message: 'next' } })
      }),
      (s.prototype.orientationChange = function () {
        this.checkResponsive(), this.setPosition()
      }),
      (s.prototype.pause = s.prototype.slickPause = function () {
        this.autoPlayClear(), (this.paused = !0)
      }),
      (s.prototype.play = s.prototype.slickPlay = function () {
        const e = this
        e.autoPlay(),
          (e.options.autoplay = !0),
          (e.paused = !1),
          (e.focussed = !1),
          (e.interrupted = !1)
      }),
      (s.prototype.postSlide = function (e) {
        const t = this
        t.unslicked ||
          (t.$slider.trigger('afterChange', [t, e]),
          (t.animating = !1),
          t.slideCount > t.options.slidesToShow && t.setPosition(),
          (t.swipeLeft = null),
          t.options.autoplay && t.autoPlay(),
          !0 === t.options.accessibility &&
            (t.initADA(),
            t.options.focusOnChange &&
              c(t.$slides.get(t.currentSlide)).attr('tabindex', 0).focus()))
      }),
      (s.prototype.prev = s.prototype.slickPrev = function () {
        this.changeSlide({ data: { message: 'previous' } })
      }),
      (s.prototype.preventDefault = function (e) {
        e.preventDefault()
      }),
      (s.prototype.progressiveLazyLoad = function (e) {
        e = e || 1
        let t
        let n
        let i
        let o
        const r = this
        let s = c('img[data-lazy]', r.$slider)
        s.length
          ? ((t = s.first()),
            (n = t.attr('data-lazy')),
            (i = t.attr('data-srcset')),
            (o = t.attr('data-sizes') || r.$slider.attr('data-sizes')),
            ((s = document.createElement('img')).onload = function () {
              i && (t.attr('srcset', i), o && t.attr('sizes', o)),
                t
                  .attr('src', n)
                  .removeAttr('data-lazy data-srcset data-sizes')
                  .removeClass('slick-loading'),
                !0 === r.options.adaptiveHeight && r.setPosition(),
                r.$slider.trigger('lazyLoaded', [r, t, n]),
                r.progressiveLazyLoad()
            }),
            (s.onerror = function () {
              e < 3
                ? setTimeout(function () {
                    r.progressiveLazyLoad(e + 1)
                  }, 500)
                : (t
                    .removeAttr('data-lazy')
                    .removeClass('slick-loading')
                    .addClass('slick-lazyload-error'),
                  r.$slider.trigger('lazyLoadError', [r, t, n]),
                  r.progressiveLazyLoad())
            }),
            (s.src = n))
          : r.$slider.trigger('allImagesLoaded', [r])
      }),
      (s.prototype.refresh = function (e) {
        const t = this
        let n = t.slideCount - t.options.slidesToShow
        !t.options.infinite && t.currentSlide > n && (t.currentSlide = n),
          t.slideCount <= t.options.slidesToShow && (t.currentSlide = 0),
          (n = t.currentSlide),
          t.destroy(!0),
          c.extend(t, t.initials, { currentSlide: n }),
          t.init(),
          e || t.changeSlide({ data: { message: 'index', index: n } }, !1)
      }),
      (s.prototype.registerBreakpoints = function () {
        let e
        let t
        let n
        const i = this
        const o = i.options.responsive || null
        if (c.type(o) === 'array' && o.length) {
          for (e in ((i.respondTo = i.options.respondTo || 'window'), o))
            if (((n = i.breakpoints.length - 1), o.hasOwnProperty(e))) {
              for (t = o[e].breakpoint; n >= 0; )
                i.breakpoints[n] &&
                  i.breakpoints[n] === t &&
                  i.breakpoints.splice(n, 1),
                  n--
              i.breakpoints.push(t), (i.breakpointSettings[t] = o[e].settings)
            }
          i.breakpoints.sort(function (e, t) {
            return i.options.mobileFirst ? e - t : t - e
          })
        }
      }),
      (s.prototype.reinit = function () {
        const e = this
        ;(e.$slides = e.$slideTrack
          .children(e.options.slide)
          .addClass('slick-slide')),
          (e.slideCount = e.$slides.length),
          e.currentSlide >= e.slideCount &&
            e.currentSlide !== 0 &&
            (e.currentSlide = e.currentSlide - e.options.slidesToScroll),
          e.slideCount <= e.options.slidesToShow && (e.currentSlide = 0),
          e.registerBreakpoints(),
          e.setProps(),
          e.setupInfinite(),
          e.buildArrows(),
          e.updateArrows(),
          e.initArrowEvents(),
          e.buildDots(),
          e.updateDots(),
          e.initDotEvents(),
          e.cleanUpSlideEvents(),
          e.initSlideEvents(),
          e.checkResponsive(!1, !0),
          !0 === e.options.focusOnSelect &&
            c(e.$slideTrack).children().on('click.slick', e.selectHandler),
          e.setSlideClasses(
            typeof e.currentSlide === 'number' ? e.currentSlide : 0
          ),
          e.setPosition(),
          e.focusHandler(),
          (e.paused = !e.options.autoplay),
          e.autoPlay(),
          e.$slider.trigger('reInit', [e])
      }),
      (s.prototype.resize = function () {
        const e = this
        c(window).width() !== e.windowWidth &&
          (clearTimeout(e.windowDelay),
          (e.windowDelay = window.setTimeout(function () {
            ;(e.windowWidth = c(window).width()),
              e.checkResponsive(),
              e.unslicked || e.setPosition()
          }, 50)))
      }),
      (s.prototype.removeSlide = s.prototype.slickRemove = function (e, t, n) {
        const i = this
        if (
          ((e =
            typeof e === 'boolean'
              ? !0 === (t = e)
                ? 0
                : i.slideCount - 1
              : !0 === t
              ? --e
              : e),
          i.slideCount < 1 || e < 0 || e > i.slideCount - 1)
        )
          return !1
        i.unload(),
          (!0 === n
            ? i.$slideTrack.children()
            : i.$slideTrack.children(this.options.slide).eq(e)
          ).remove(),
          (i.$slides = i.$slideTrack.children(this.options.slide)),
          i.$slideTrack.children(this.options.slide).detach(),
          i.$slideTrack.append(i.$slides),
          (i.$slidesCache = i.$slides),
          i.reinit()
      }),
      (s.prototype.setCSS = function (e) {
        let t
        let n
        const i = this
        let o = {}
        !0 === i.options.rtl && (e = -e),
          (t = i.positionProp == 'left' ? Math.ceil(e) + 'px' : '0px'),
          (n = i.positionProp == 'top' ? Math.ceil(e) + 'px' : '0px'),
          (o[i.positionProp] = e),
          !1 === i.transformsEnabled ||
            (!(o = {}) === i.cssTransitions
              ? (o[i.animType] = 'translate(' + t + ', ' + n + ')')
              : (o[i.animType] = 'translate3d(' + t + ', ' + n + ', 0px)')),
          i.$slideTrack.css(o)
      }),
      (s.prototype.setDimensions = function () {
        const e = this
        !1 === e.options.vertical
          ? !0 === e.options.centerMode &&
            e.$list.css({ padding: '0px ' + e.options.centerPadding })
          : (e.$list.height(
              e.$slides.first().outerHeight(!0) * e.options.slidesToShow
            ),
            !0 === e.options.centerMode &&
              e.$list.css({ padding: e.options.centerPadding + ' 0px' })),
          (e.listWidth = e.$list.width()),
          (e.listHeight = e.$list.height()),
          !1 === e.options.vertical && !1 === e.options.variableWidth
            ? ((e.slideWidth = Math.ceil(e.listWidth / e.options.slidesToShow)),
              e.$slideTrack.width(
                Math.ceil(
                  e.slideWidth * e.$slideTrack.children('.slick-slide').length
                )
              ))
            : !0 === e.options.variableWidth
            ? e.$slideTrack.width(5e3 * e.slideCount)
            : ((e.slideWidth = Math.ceil(e.listWidth)),
              e.$slideTrack.height(
                Math.ceil(
                  e.$slides.first().outerHeight(!0) *
                    e.$slideTrack.children('.slick-slide').length
                )
              ))
        const t = e.$slides.first().outerWidth(!0) - e.$slides.first().width()
        !1 === e.options.variableWidth &&
          e.$slideTrack.children('.slick-slide').width(e.slideWidth - t)
      }),
      (s.prototype.setFade = function () {
        let n
        const i = this
        i.$slides.each(function (e, t) {
          ;(n = i.slideWidth * e * -1),
            !0 === i.options.rtl
              ? c(t).css({
                  position: 'relative',
                  right: n,
                  top: 0,
                  zIndex: i.options.zIndex - 2,
                  opacity: 0,
                })
              : c(t).css({
                  position: 'relative',
                  left: n,
                  top: 0,
                  zIndex: i.options.zIndex - 2,
                  opacity: 0,
                })
        }),
          i.$slides
            .eq(i.currentSlide)
            .css({ zIndex: i.options.zIndex - 1, opacity: 1 })
      }),
      (s.prototype.setHeight = function () {
        let e
        const t = this
        t.options.slidesToShow === 1 &&
          !0 === t.options.adaptiveHeight &&
          !1 === t.options.vertical &&
          ((e = t.$slides.eq(t.currentSlide).outerHeight(!0)),
          t.$list.css('height', e))
      }),
      (s.prototype.setOption = s.prototype.slickSetOption = function () {
        let e
        let t
        let n
        let i
        let o
        const r = this
        let s = !1
        if (
          (c.type(arguments[0]) === 'object'
            ? ((n = arguments[0]), (s = arguments[1]), (o = 'multiple'))
            : c.type(arguments[0]) === 'string' &&
              ((i = arguments[1]),
              (s = arguments[2]),
              (n = arguments[0]) === 'responsive' &&
              c.type(arguments[1]) === 'array'
                ? (o = 'responsive')
                : void 0 !== arguments[1] && (o = 'single')),
          o === 'single')
        )
          r.options[n] = i
        else if (o === 'multiple')
          c.each(n, function (e, t) {
            r.options[e] = t
          })
        else if (o === 'responsive')
          for (t in i)
            if (c.type(r.options.responsive) !== 'array')
              r.options.responsive = [i[t]]
            else {
              for (e = r.options.responsive.length - 1; e >= 0; )
                r.options.responsive[e].breakpoint === i[t].breakpoint &&
                  r.options.responsive.splice(e, 1),
                  e--
              r.options.responsive.push(i[t])
            }
        s && (r.unload(), r.reinit())
      }),
      (s.prototype.setPosition = function () {
        const e = this
        e.setDimensions(),
          e.setHeight(),
          !1 === e.options.fade
            ? e.setCSS(e.getLeft(e.currentSlide))
            : e.setFade(),
          e.$slider.trigger('setPosition', [e])
      }),
      (s.prototype.setProps = function () {
        const e = this
        const t = document.body.style
        ;(e.positionProp = !0 === e.options.vertical ? 'top' : 'left'),
          e.positionProp === 'top'
            ? e.$slider.addClass('slick-vertical')
            : e.$slider.removeClass('slick-vertical'),
          (void 0 === t.WebkitTransition &&
            void 0 === t.MozTransition &&
            void 0 === t.msTransition) ||
            (!0 === e.options.useCSS && (e.cssTransitions = !0)),
          e.options.fade &&
            (typeof e.options.zIndex === 'number'
              ? e.options.zIndex < 3 && (e.options.zIndex = 3)
              : (e.options.zIndex = e.defaults.zIndex)),
          void 0 !== t.OTransform &&
            ((e.animType = 'OTransform'),
            (e.transformType = '-o-transform'),
            (e.transitionType = 'OTransition'),
            void 0 === t.perspectiveProperty &&
              void 0 === t.webkitPerspective &&
              (e.animType = !1)),
          void 0 !== t.MozTransform &&
            ((e.animType = 'MozTransform'),
            (e.transformType = '-moz-transform'),
            (e.transitionType = 'MozTransition'),
            void 0 === t.perspectiveProperty &&
              void 0 === t.MozPerspective &&
              (e.animType = !1)),
          void 0 !== t.webkitTransform &&
            ((e.animType = 'webkitTransform'),
            (e.transformType = '-webkit-transform'),
            (e.transitionType = 'webkitTransition'),
            void 0 === t.perspectiveProperty &&
              void 0 === t.webkitPerspective &&
              (e.animType = !1)),
          void 0 !== t.msTransform &&
            ((e.animType = 'msTransform'),
            (e.transformType = '-ms-transform'),
            (e.transitionType = 'msTransition'),
            void 0 === t.msTransform && (e.animType = !1)),
          void 0 !== t.transform &&
            !1 !== e.animType &&
            ((e.animType = 'transform'),
            (e.transformType = 'transform'),
            (e.transitionType = 'transition')),
          (e.transformsEnabled =
            e.options.useTransform && e.animType !== null && !1 !== e.animType)
      }),
      (s.prototype.setSlideClasses = function (e) {
        let t
        let n
        let i
        const o = this
        const r = o.$slider
          .find('.slick-slide')
          .removeClass('slick-active slick-center slick-current')
          .attr('aria-hidden', 'true')
        o.$slides.eq(e).addClass('slick-current'),
          !0 === o.options.centerMode
            ? ((n = o.options.slidesToShow % 2 == 0 ? 1 : 0),
              (i = Math.floor(o.options.slidesToShow / 2)),
              !0 === o.options.infinite &&
                (i <= e && e <= o.slideCount - 1 - i
                  ? o.$slides
                      .slice(e - i + n, e + i + 1)
                      .addClass('slick-active')
                      .attr('aria-hidden', 'false')
                  : ((t = o.options.slidesToShow + e),
                    r
                      .slice(t - i + 1 + n, t + i + 2)
                      .addClass('slick-active')
                      .attr('aria-hidden', 'false')),
                e === 0
                  ? r
                      .eq(r.length - 1 - o.options.slidesToShow)
                      .addClass('slick-center')
                  : e === o.slideCount - 1 &&
                    r.eq(o.options.slidesToShow).addClass('slick-center')),
              o.$slides.eq(e).addClass('slick-center'))
            : e >= 0 && e <= o.slideCount - o.options.slidesToShow
            ? o.$slides
                .slice(e, e + o.options.slidesToShow)
                .addClass('slick-active')
                .attr('aria-hidden', 'false')
            : r.length <= o.options.slidesToShow
            ? r.addClass('slick-active').attr('aria-hidden', 'false')
            : ((i = o.slideCount % o.options.slidesToShow),
              (t = !0 === o.options.infinite ? o.options.slidesToShow + e : e),
              (o.options.slidesToShow == o.options.slidesToScroll &&
              o.slideCount - e < o.options.slidesToShow
                ? r.slice(t - (o.options.slidesToShow - i), t + i)
                : r.slice(t, t + o.options.slidesToShow)
              )
                .addClass('slick-active')
                .attr('aria-hidden', 'false')),
          (o.options.lazyLoad !== 'ondemand' &&
            o.options.lazyLoad !== 'anticipated') ||
            o.lazyLoad()
      }),
      (s.prototype.setupInfinite = function () {
        let e
        let t
        let n
        const i = this
        if (
          (!0 === i.options.fade && (i.options.centerMode = !1),
          !0 === i.options.infinite &&
            !1 === i.options.fade &&
            ((t = null), i.slideCount > i.options.slidesToShow))
        ) {
          for (
            n =
              !0 === i.options.centerMode
                ? i.options.slidesToShow + 1
                : i.options.slidesToShow,
              e = i.slideCount;
            e > i.slideCount - n;
            --e
          )
            (t = e - 1),
              c(i.$slides[t])
                .clone(!0)
                .attr('id', '')
                .attr('data-slick-index', t - i.slideCount)
                .prependTo(i.$slideTrack)
                .addClass('slick-cloned')
          for (e = 0; e < n + i.slideCount; e += 1)
            (t = e),
              c(i.$slides[t])
                .clone(!0)
                .attr('id', '')
                .attr('data-slick-index', t + i.slideCount)
                .appendTo(i.$slideTrack)
                .addClass('slick-cloned')
          i.$slideTrack
            .find('.slick-cloned')
            .find('[id]')
            .each(function () {
              c(this).attr('id', '')
            })
        }
      }),
      (s.prototype.interrupt = function (e) {
        e || this.autoPlay(), (this.interrupted = e)
      }),
      (s.prototype.selectHandler = function (e) {
        ;(e = c(e.target).is('.slick-slide')
          ? c(e.target)
          : c(e.target).parents('.slick-slide')),
          (e = (e = parseInt(e.attr('data-slick-index'))) || 0)
        this.slideCount <= this.options.slidesToShow
          ? this.slideHandler(e, !1, !0)
          : this.slideHandler(e)
      }),
      (s.prototype.slideHandler = function (e, t, n) {
        let i
        let o
        let r
        let s
        const a = this
        if (
          ((t = t || !1),
          !(
            (!0 === a.animating && !0 === a.options.waitForAnimate) ||
            (!0 === a.options.fade && a.currentSlide === e)
          ))
        )
          if (
            (!1 === t && a.asNavFor(e),
            (i = e),
            (s = a.getLeft(i)),
            (t = a.getLeft(a.currentSlide)),
            (a.currentLeft = a.swipeLeft === null ? t : a.swipeLeft),
            !1 === a.options.infinite &&
              !1 === a.options.centerMode &&
              (e < 0 || e > a.getDotCount() * a.options.slidesToScroll))
          )
            !1 === a.options.fade &&
              ((i = a.currentSlide),
              !0 !== n
                ? a.animateSlide(t, function () {
                    a.postSlide(i)
                  })
                : a.postSlide(i))
          else if (
            !1 === a.options.infinite &&
            !0 === a.options.centerMode &&
            (e < 0 || e > a.slideCount - a.options.slidesToScroll)
          )
            !1 === a.options.fade &&
              ((i = a.currentSlide),
              !0 !== n
                ? a.animateSlide(t, function () {
                    a.postSlide(i)
                  })
                : a.postSlide(i))
          else {
            if (
              (a.options.autoplay && clearInterval(a.autoPlayTimer),
              (o =
                i < 0
                  ? a.slideCount % a.options.slidesToScroll != 0
                    ? a.slideCount - (a.slideCount % a.options.slidesToScroll)
                    : a.slideCount + i
                  : i >= a.slideCount
                  ? a.slideCount % a.options.slidesToScroll != 0
                    ? 0
                    : i - a.slideCount
                  : i),
              (a.animating = !0),
              a.$slider.trigger('beforeChange', [a, a.currentSlide, o]),
              (t = a.currentSlide),
              (a.currentSlide = o),
              a.setSlideClasses(a.currentSlide),
              a.options.asNavFor &&
                (r = (r = a.getNavTarget()).slick('getSlick')).slideCount <=
                  r.options.slidesToShow &&
                r.setSlideClasses(a.currentSlide),
              a.updateDots(),
              a.updateArrows(),
              !0 === a.options.fade)
            )
              return (
                !0 !== n
                  ? (a.fadeSlideOut(t),
                    a.fadeSlide(o, function () {
                      a.postSlide(o)
                    }))
                  : a.postSlide(o),
                void a.animateHeight()
              )
            !0 !== n
              ? a.animateSlide(s, function () {
                  a.postSlide(o)
                })
              : a.postSlide(o)
          }
      }),
      (s.prototype.startLoad = function () {
        const e = this
        !0 === e.options.arrows &&
          e.slideCount > e.options.slidesToShow &&
          (e.$prevArrow.hide(), e.$nextArrow.hide()),
          !0 === e.options.dots &&
            e.slideCount > e.options.slidesToShow &&
            e.$dots.hide(),
          e.$slider.addClass('slick-loading')
      }),
      (s.prototype.swipeDirection = function () {
        const e = this
        var t = e.touchObject.startX - e.touchObject.curX
        const n = e.touchObject.startY - e.touchObject.curY
        var t = Math.atan2(n, t)
        return (
          (t = Math.round((180 * t) / Math.PI)) < 0 && (t = 360 - Math.abs(t)),
          (t <= 45 && t >= 0) || (t <= 360 && t >= 315)
            ? !1 === e.options.rtl
              ? 'left'
              : 'right'
            : t >= 135 && t <= 225
            ? !1 === e.options.rtl
              ? 'right'
              : 'left'
            : !0 === e.options.verticalSwiping
            ? t >= 35 && t <= 135
              ? 'down'
              : 'up'
            : 'vertical'
        )
      }),
      (s.prototype.swipeEnd = function (e) {
        let t
        let n
        const i = this
        if (((i.dragging = !1), (i.swiping = !1), i.scrolling))
          return (i.scrolling = !1)
        if (
          ((i.interrupted = !1),
          (i.shouldClick = !(i.touchObject.swipeLength > 10)),
          void 0 === i.touchObject.curX)
        )
          return !1
        if (
          (!0 === i.touchObject.edgeHit &&
            i.$slider.trigger('edge', [i, i.swipeDirection()]),
          i.touchObject.swipeLength >= i.touchObject.minSwipe)
        ) {
          switch ((n = i.swipeDirection())) {
            case 'left':
            case 'down':
              ;(t = i.options.swipeToSlide
                ? i.checkNavigable(i.currentSlide + i.getSlideCount())
                : i.currentSlide + i.getSlideCount()),
                (i.currentDirection = 0)
              break
            case 'right':
            case 'up':
              ;(t = i.options.swipeToSlide
                ? i.checkNavigable(i.currentSlide - i.getSlideCount())
                : i.currentSlide - i.getSlideCount()),
                (i.currentDirection = 1)
          }
          n != 'vertical' &&
            (i.slideHandler(t),
            (i.touchObject = {}),
            i.$slider.trigger('swipe', [i, n]))
        } else
          i.touchObject.startX !== i.touchObject.curX &&
            (i.slideHandler(i.currentSlide), (i.touchObject = {}))
      }),
      (s.prototype.swipeHandler = function (e) {
        const t = this
        if (
          !(
            !1 === t.options.swipe ||
            ('ontouchend' in document && !1 === t.options.swipe) ||
            (!1 === t.options.draggable && e.type.includes('mouse'))
          )
        )
          switch (
            ((t.touchObject.fingerCount =
              e.originalEvent && void 0 !== e.originalEvent.touches
                ? e.originalEvent.touches.length
                : 1),
            (t.touchObject.minSwipe = t.listWidth / t.options.touchThreshold),
            !0 === t.options.verticalSwiping &&
              (t.touchObject.minSwipe =
                t.listHeight / t.options.touchThreshold),
            e.data.action)
          ) {
            case 'start':
              t.swipeStart(e)
              break
            case 'move':
              t.swipeMove(e)
              break
            case 'end':
              t.swipeEnd(e)
          }
      }),
      (s.prototype.swipeMove = function (e) {
        let t
        let n
        const i = this
        let o = void 0 !== e.originalEvent ? e.originalEvent.touches : null
        return (
          !(!i.dragging || i.scrolling || (o && o.length !== 1)) &&
          ((t = i.getLeft(i.currentSlide)),
          (i.touchObject.curX = void 0 !== o ? o[0].pageX : e.clientX),
          (i.touchObject.curY = void 0 !== o ? o[0].pageY : e.clientY),
          (i.touchObject.swipeLength = Math.round(
            Math.sqrt(Math.pow(i.touchObject.curX - i.touchObject.startX, 2))
          )),
          (n = Math.round(
            Math.sqrt(Math.pow(i.touchObject.curY - i.touchObject.startY, 2))
          )),
          !i.options.verticalSwiping && !i.swiping && n > 4
            ? !(i.scrolling = !0)
            : (!0 === i.options.verticalSwiping &&
                (i.touchObject.swipeLength = n),
              (o = i.swipeDirection()),
              void 0 !== e.originalEvent &&
                i.touchObject.swipeLength > 4 &&
                ((i.swiping = !0), e.preventDefault()),
              (n =
                (!1 === i.options.rtl ? 1 : -1) *
                (i.touchObject.curX > i.touchObject.startX ? 1 : -1)),
              !0 === i.options.verticalSwiping &&
                (n = i.touchObject.curY > i.touchObject.startY ? 1 : -1),
              (e = i.touchObject.swipeLength),
              (i.touchObject.edgeHit = !1) === i.options.infinite &&
                ((i.currentSlide === 0 && o === 'right') ||
                  (i.currentSlide >= i.getDotCount() && o === 'left')) &&
                ((e = i.touchObject.swipeLength * i.options.edgeFriction),
                (i.touchObject.edgeHit = !0)),
              !1 === i.options.vertical
                ? (i.swipeLeft = t + e * n)
                : (i.swipeLeft = t + e * (i.$list.height() / i.listWidth) * n),
              !0 === i.options.verticalSwiping && (i.swipeLeft = t + e * n),
              !0 !== i.options.fade &&
                !1 !== i.options.touchMove &&
                (!0 === i.animating
                  ? ((i.swipeLeft = null), !1)
                  : void i.setCSS(i.swipeLeft))))
        )
      }),
      (s.prototype.swipeStart = function (e) {
        let t
        const n = this
        if (
          ((n.interrupted = !0),
          n.touchObject.fingerCount !== 1 ||
            n.slideCount <= n.options.slidesToShow)
        )
          return !(n.touchObject = {})
        void 0 !== e.originalEvent &&
          void 0 !== e.originalEvent.touches &&
          (t = e.originalEvent.touches[0]),
          (n.touchObject.startX = n.touchObject.curX =
            void 0 !== t ? t.pageX : e.clientX),
          (n.touchObject.startY = n.touchObject.curY =
            void 0 !== t ? t.pageY : e.clientY),
          (n.dragging = !0)
      }),
      (s.prototype.unfilterSlides = s.prototype.slickUnfilter = function () {
        const e = this
        e.$slidesCache !== null &&
          (e.unload(),
          e.$slideTrack.children(this.options.slide).detach(),
          e.$slidesCache.appendTo(e.$slideTrack),
          e.reinit())
      }),
      (s.prototype.unload = function () {
        const e = this
        c('.slick-cloned', e.$slider).remove(),
          e.$dots && e.$dots.remove(),
          e.$prevArrow &&
            e.htmlExpr.test(e.options.prevArrow) &&
            e.$prevArrow.remove(),
          e.$nextArrow &&
            e.htmlExpr.test(e.options.nextArrow) &&
            e.$nextArrow.remove(),
          e.$slides
            .removeClass('slick-slide slick-active slick-visible slick-current')
            .attr('aria-hidden', 'true')
            .css('width', '')
      }),
      (s.prototype.unslick = function (e) {
        this.$slider.trigger('unslick', [this, e]), this.destroy()
      }),
      (s.prototype.updateArrows = function () {
        const e = this
        Math.floor(e.options.slidesToShow / 2),
          !0 === e.options.arrows &&
            e.slideCount > e.options.slidesToShow &&
            !e.options.infinite &&
            (e.$prevArrow
              .removeClass('slick-disabled')
              .attr('aria-disabled', 'false'),
            e.$nextArrow
              .removeClass('slick-disabled')
              .attr('aria-disabled', 'false'),
            e.currentSlide === 0
              ? (e.$prevArrow
                  .addClass('slick-disabled')
                  .attr('aria-disabled', 'true'),
                e.$nextArrow
                  .removeClass('slick-disabled')
                  .attr('aria-disabled', 'false'))
              : ((e.currentSlide >= e.slideCount - e.options.slidesToShow &&
                  !1 === e.options.centerMode) ||
                  (e.currentSlide >= e.slideCount - 1 &&
                    !0 === e.options.centerMode)) &&
                (e.$nextArrow
                  .addClass('slick-disabled')
                  .attr('aria-disabled', 'true'),
                e.$prevArrow
                  .removeClass('slick-disabled')
                  .attr('aria-disabled', 'false')))
      }),
      (s.prototype.updateDots = function () {
        const e = this
        e.$dots !== null &&
          (e.$dots.find('li').removeClass('slick-active').end(),
          e.$dots
            .find('li')
            .eq(Math.floor(e.currentSlide / e.options.slidesToScroll))
            .addClass('slick-active'))
      }),
      (s.prototype.visibility = function () {
        this.options.autoplay &&
          (document[this.hidden]
            ? (this.interrupted = !0)
            : (this.interrupted = !1))
      }),
      (c.fn.slick = function () {
        for (
          var e,
            t = this,
            n = arguments[0],
            i = Array.prototype.slice.call(arguments, 1),
            o = t.length,
            r = 0;
          r < o;
          r++
        )
          if (
            (_typeof(n) == 'object' || void 0 === n
              ? (t[r].slick = new s(t[r], n))
              : (e = t[r].slick[n].apply(t[r].slick, i)),
            void 0 !== e)
          )
            return e
        return t
      })
  }),
  (function (o) {
    o(function () {
      o('.l-header__nav__switch').prop('checked') &&
        (o('.l-header').addClass('is-open'), o('body').addClass('is-lock')),
        o('[data-js="slick"]')
          .not('.slick-initialized')
          .slick({ autoplay: !0, infinite: !0, arrows: !0, dots: !0 }),
        o(window).on('load resize', function () {
          o('[data-js="event-slider"]')
            .not('.slick-initialized')
            .slick({
              autoplay: !0,
              infinite: !0,
              arrows: !0,
              dots: !1,
              slidesToShow: 3,
              slidesToScroll: 1,
              centerMode: !0,
              centerPadding: 110,
              variableWidth: !0,
              responsive: [{ breakpoint: 768, settings: 'unslick' }],
            })
        }),
        o(window).on('load resize', function () {
          o('[data-js="event-page-slider"]')
            .not('.slick-initialized')
            .slick({
              autoplay: !1,
              infinite: !0,
              arrows: !0,
              dots: !1,
              slidesToShow: 3,
              slidesToScroll: 1,
              variableWidth: !0,
              responsive: [{ breakpoint: 768, settings: 'unslick' }],
            })
        })
      function e() {
        o('.c-modal__contents').fadeOut(function () {
          o('.c-modal__bg').fadeOut(),
            o('body').removeClass('is-overflow-y'),
            o('.is-active[data-js="modal-contents"]').removeClass('is-active')
        })
      }
      o('[data-js="pageTop"]').click(function () {
        return o('body,html').animate({ scrollTop: 0 }, 500), !1
      }),
        o(document).on('click', '[data-js="modal-open"]', function () {
          const e = o(this).attr('data-modal')
          o('[data-modal-content="' + e + '"]').addClass('is-active'),
            o('body').addClass('is-overflow-y'),
            o('.c-modal__bg').fadeIn(function () {
              o('.c-modal__contents').fadeIn()
            })
        }),
        o(document).on('click', '[data-js="modal-apply"]', function () {
          e()
        }),
        o(document).on(
          'click',
          '.c-modal__bg,[data-js="modal-close"]',
          function () {
            e()
          }
        ),
        o(document).on('click', '[data-js="loading-open"]', function () {
          o('body').addClass('is-overflow-y'),
            o('.c-modal__bg').fadeIn(function () {
              o('.c-modal__contents--loading').fadeIn()
            })
        }),
        o('[data-js="change-tab"]').on('click', function () {
          var e = o(this).attr('data-tab')
          var e = o('[data-tab-content="' + e + '"]')
          o('[data-js="change-tab"]').removeClass('is-active'),
            o(this).addClass('is-active'),
            e.css('height', e.height() + 'px'),
            o('.c-tab__content').removeClass('is-active'),
            e.addClass('is-active')
        }),
        (function () {
          var e = o('[data-js="change-tab"].is-active').attr('data-tab')
          var e = o('[data-tab-content="' + e + '"]')
          o(this).addClass('is-active'),
            e.css('height', e.height() + 'px'),
            o('.c-tab__content').removeClass('is-active'),
            e.addClass('is-active')
        })(),
        o('[data-js="accordion-toggle"]').on('click', function () {
          o(this).closest('[data-js="accordion-box"]').hasClass('is-active')
            ? o(this)
                .closest('[data-js="accordion-box"]')
                .removeClass('is-active')
            : o(this).closest('[data-js="accordion-box"]').addClass('is-active')
        }),
        o('[data-js="toggle-globalNav"]').on('click', function () {
          const e = o(this).closest('.c-globalNav')
          e.hasClass('is-active')
            ? e.removeClass('is-active')
            : e.addClass('is-active'),
            o(this).closest('.c-globalNav__body').toggle()
        })
      function t(e) {
        ;(e = o(e)).length &&
          ((e = e.offset().top + 0),
          o('html,body').animate({ scrollTop: e }, 500, 'swing'))
      }
      o('a[href*="#"]').on('click', function () {
        o(this)[0].hash && t(o(this)[0].hash)
      }),
        location.hash && t(location.hash),
        o(window).on('load', function () {
          o('[data-js="hero-highlight"]').addClass('is-highlight'),
            o('.p-top__hero').addClass('is-active'),
            o('.p-top__hero__slider__picture').addClass('is-active')
        })
      const n = o('[data-js="betA-counter"]').attr('data-cnt')
      o({ count: 0 }).animate(
        { count: 0 + n },
        {
          duration: 2600,
          easing: 'swing',
          progress() {
            o('[data-js="betA-counter"]')
              .find('.p-event__article__bet__guage__label__counter')
              .text(Math.ceil(this.count))
          },
        }
      )
      const i = o('[data-js="betB-counter"]').attr('data-cnt')
      o({ count: 0 }).animate(
        { count: 0 + i },
        {
          duration: 2600,
          easing: 'swing',
          progress() {
            o('[data-js="betB-counter"]')
              .find('.p-event__article__bet__guage__label__counter')
              .text(Math.ceil(this.count))
          },
        }
      ),
        o('[data-js="betA-counter"]').css('width', n + '%'),
        o('[data-js="betB-counter"]').css('width', i + '%'),
        o(window).on('load', function () {
          o('.p-event__article__bet__guage').addClass('is-start')
        })
    })
  })(jQuery)
