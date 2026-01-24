/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/_app";
exports.ids = ["pages/_app"];
exports.modules = {

/***/ "./styles/global.scss":
/*!****************************!*\
  !*** ./styles/global.scss ***!
  \****************************/
/***/ (() => {



/***/ }),

/***/ "next/dist/compiled/next-server/pages.runtime.dev.js":
/*!**********************************************************************!*\
  !*** external "next/dist/compiled/next-server/pages.runtime.dev.js" ***!
  \**********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/pages.runtime.dev.js");

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("react");

/***/ }),

/***/ "react-dom":
/*!****************************!*\
  !*** external "react-dom" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = require("react-dom");

/***/ }),

/***/ "react/jsx-dev-runtime":
/*!****************************************!*\
  !*** external "react/jsx-dev-runtime" ***!
  \****************************************/
/***/ ((module) => {

"use strict";
module.exports = require("react/jsx-dev-runtime");

/***/ }),

/***/ "fs":
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
/***/ ((module) => {

"use strict";
module.exports = require("fs");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("stream");

/***/ }),

/***/ "zlib":
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("zlib");

/***/ }),

/***/ "./components/ScrollManager.js":
/*!*************************************!*\
  !*** ./components/ScrollManager.js ***!
  \*************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ ScrollManager)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/router */ \"./node_modules/next/router.js\");\n\n\n\n/**\n * Centralizes scroll restoration and shows a lightweight loader during navigation.\n * - Resets scroll to top (or hash target) after route transitions.\n * - Respects browser scrollRestoration while preventing jumpy default behaviour.\n */ function ScrollManager() {\n    const router = (0,next_router__WEBPACK_IMPORTED_MODULE_2__.useRouter)();\n    const [isNavigating, setIsNavigating] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);\n    const lastPath = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(router.asPath);\n    // Ensure manual restoration so the app controls scroll positions.\n    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{\n        if (\"scrollRestoration\" in window.history) {\n            window.history.scrollRestoration = \"manual\";\n        }\n    }, []);\n    // Smoothly scroll to top or to a hash target.\n    const runScroll = (asPath)=>{\n        const hash = asPath.split(\"#\")[1];\n        if (hash) {\n            // Wait one frame so DOM for the target exists.\n            requestAnimationFrame(()=>{\n                const el = document.getElementById(hash);\n                if (el) {\n                    el.scrollIntoView({\n                        behavior: \"smooth\",\n                        block: \"start\"\n                    });\n                } else {\n                    window.scrollTo({\n                        top: 0,\n                        behavior: \"smooth\"\n                    });\n                }\n            });\n            return;\n        }\n        window.scrollTo({\n            top: 0,\n            behavior: \"smooth\"\n        });\n    };\n    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{\n        const handleStart = (url)=>{\n            // Only show loader if path is actually changing.\n            if (url !== lastPath.current) {\n                setIsNavigating(true);\n            }\n        };\n        const handleComplete = (url)=>{\n            runScroll(url);\n            lastPath.current = url;\n            // Small timeout keeps loader visible just long enough to mask scroll\n            setTimeout(()=>setIsNavigating(false), 180);\n        };\n        const handleError = ()=>setIsNavigating(false);\n        router.events.on(\"routeChangeStart\", handleStart);\n        router.events.on(\"routeChangeComplete\", handleComplete);\n        router.events.on(\"routeChangeError\", handleError);\n        return ()=>{\n            router.events.off(\"routeChangeStart\", handleStart);\n            router.events.off(\"routeChangeComplete\", handleComplete);\n            router.events.off(\"routeChangeError\", handleError);\n        };\n    }, [\n        router.events\n    ]);\n    return isNavigating ? /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"div\", {\n        className: \"page-loader\",\n        \"aria-hidden\": \"true\",\n        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"div\", {\n            className: \"page-loader__bar\"\n        }, void 0, false, {\n            fileName: \"C:\\\\Users\\\\Doctor Khoza\\\\Desktop\\\\doc\\\\bap\\\\components\\\\ScrollManager.js\",\n            lineNumber: 71,\n            columnNumber: 7\n        }, this)\n    }, void 0, false, {\n        fileName: \"C:\\\\Users\\\\Doctor Khoza\\\\Desktop\\\\doc\\\\bap\\\\components\\\\ScrollManager.js\",\n        lineNumber: 70,\n        columnNumber: 5\n    }, this) : null;\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9jb21wb25lbnRzL1Njcm9sbE1hbmFnZXIuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7QUFBb0Q7QUFDWjtBQUV4Qzs7OztDQUlDLEdBQ2MsU0FBU0k7SUFDdEIsTUFBTUMsU0FBU0Ysc0RBQVNBO0lBQ3hCLE1BQU0sQ0FBQ0csY0FBY0MsZ0JBQWdCLEdBQUdMLCtDQUFRQSxDQUFDO0lBQ2pELE1BQU1NLFdBQVdQLDZDQUFNQSxDQUFDSSxPQUFPSSxNQUFNO0lBRXJDLGtFQUFrRTtJQUNsRVQsZ0RBQVNBLENBQUM7UUFDUixJQUFJLHVCQUF1QlUsT0FBT0MsT0FBTyxFQUFFO1lBQ3pDRCxPQUFPQyxPQUFPLENBQUNDLGlCQUFpQixHQUFHO1FBQ3JDO0lBQ0YsR0FBRyxFQUFFO0lBRUwsOENBQThDO0lBQzlDLE1BQU1DLFlBQVksQ0FBQ0o7UUFDakIsTUFBTUssT0FBT0wsT0FBT00sS0FBSyxDQUFDLElBQUksQ0FBQyxFQUFFO1FBRWpDLElBQUlELE1BQU07WUFDUiwrQ0FBK0M7WUFDL0NFLHNCQUFzQjtnQkFDcEIsTUFBTUMsS0FBS0MsU0FBU0MsY0FBYyxDQUFDTDtnQkFDbkMsSUFBSUcsSUFBSTtvQkFDTkEsR0FBR0csY0FBYyxDQUFDO3dCQUFFQyxVQUFVO3dCQUFVQyxPQUFPO29CQUFRO2dCQUN6RCxPQUFPO29CQUNMWixPQUFPYSxRQUFRLENBQUM7d0JBQUVDLEtBQUs7d0JBQUdILFVBQVU7b0JBQVM7Z0JBQy9DO1lBQ0Y7WUFDQTtRQUNGO1FBRUFYLE9BQU9hLFFBQVEsQ0FBQztZQUFFQyxLQUFLO1lBQUdILFVBQVU7UUFBUztJQUMvQztJQUVBckIsZ0RBQVNBLENBQUM7UUFDUixNQUFNeUIsY0FBYyxDQUFDQztZQUNuQixpREFBaUQ7WUFDakQsSUFBSUEsUUFBUWxCLFNBQVNtQixPQUFPLEVBQUU7Z0JBQzVCcEIsZ0JBQWdCO1lBQ2xCO1FBQ0Y7UUFFQSxNQUFNcUIsaUJBQWlCLENBQUNGO1lBQ3RCYixVQUFVYTtZQUNWbEIsU0FBU21CLE9BQU8sR0FBR0Q7WUFDbkIscUVBQXFFO1lBQ3JFRyxXQUFXLElBQU10QixnQkFBZ0IsUUFBUTtRQUMzQztRQUVBLE1BQU11QixjQUFjLElBQU12QixnQkFBZ0I7UUFFMUNGLE9BQU8wQixNQUFNLENBQUNDLEVBQUUsQ0FBQyxvQkFBb0JQO1FBQ3JDcEIsT0FBTzBCLE1BQU0sQ0FBQ0MsRUFBRSxDQUFDLHVCQUF1Qko7UUFDeEN2QixPQUFPMEIsTUFBTSxDQUFDQyxFQUFFLENBQUMsb0JBQW9CRjtRQUVyQyxPQUFPO1lBQ0x6QixPQUFPMEIsTUFBTSxDQUFDRSxHQUFHLENBQUMsb0JBQW9CUjtZQUN0Q3BCLE9BQU8wQixNQUFNLENBQUNFLEdBQUcsQ0FBQyx1QkFBdUJMO1lBQ3pDdkIsT0FBTzBCLE1BQU0sQ0FBQ0UsR0FBRyxDQUFDLG9CQUFvQkg7UUFDeEM7SUFDRixHQUFHO1FBQUN6QixPQUFPMEIsTUFBTTtLQUFDO0lBRWxCLE9BQU96Qiw2QkFDTCw4REFBQzRCO1FBQUlDLFdBQVU7UUFBY0MsZUFBWTtrQkFDdkMsNEVBQUNGO1lBQUlDLFdBQVU7Ozs7Ozs7Ozs7ZUFFZjtBQUNOIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vYmFwLy4vY29tcG9uZW50cy9TY3JvbGxNYW5hZ2VyLmpzPzdiYjYiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VSZWYsIHVzZVN0YXRlIH0gZnJvbSAncmVhY3QnO1xuaW1wb3J0IHsgdXNlUm91dGVyIH0gZnJvbSAnbmV4dC9yb3V0ZXInO1xuXG4vKipcbiAqIENlbnRyYWxpemVzIHNjcm9sbCByZXN0b3JhdGlvbiBhbmQgc2hvd3MgYSBsaWdodHdlaWdodCBsb2FkZXIgZHVyaW5nIG5hdmlnYXRpb24uXG4gKiAtIFJlc2V0cyBzY3JvbGwgdG8gdG9wIChvciBoYXNoIHRhcmdldCkgYWZ0ZXIgcm91dGUgdHJhbnNpdGlvbnMuXG4gKiAtIFJlc3BlY3RzIGJyb3dzZXIgc2Nyb2xsUmVzdG9yYXRpb24gd2hpbGUgcHJldmVudGluZyBqdW1weSBkZWZhdWx0IGJlaGF2aW91ci5cbiAqL1xuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gU2Nyb2xsTWFuYWdlcigpIHtcbiAgY29uc3Qgcm91dGVyID0gdXNlUm91dGVyKCk7XG4gIGNvbnN0IFtpc05hdmlnYXRpbmcsIHNldElzTmF2aWdhdGluZ10gPSB1c2VTdGF0ZShmYWxzZSk7XG4gIGNvbnN0IGxhc3RQYXRoID0gdXNlUmVmKHJvdXRlci5hc1BhdGgpO1xuXG4gIC8vIEVuc3VyZSBtYW51YWwgcmVzdG9yYXRpb24gc28gdGhlIGFwcCBjb250cm9scyBzY3JvbGwgcG9zaXRpb25zLlxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGlmICgnc2Nyb2xsUmVzdG9yYXRpb24nIGluIHdpbmRvdy5oaXN0b3J5KSB7XG4gICAgICB3aW5kb3cuaGlzdG9yeS5zY3JvbGxSZXN0b3JhdGlvbiA9ICdtYW51YWwnO1xuICAgIH1cbiAgfSwgW10pO1xuXG4gIC8vIFNtb290aGx5IHNjcm9sbCB0byB0b3Agb3IgdG8gYSBoYXNoIHRhcmdldC5cbiAgY29uc3QgcnVuU2Nyb2xsID0gKGFzUGF0aCkgPT4ge1xuICAgIGNvbnN0IGhhc2ggPSBhc1BhdGguc3BsaXQoJyMnKVsxXTtcblxuICAgIGlmIChoYXNoKSB7XG4gICAgICAvLyBXYWl0IG9uZSBmcmFtZSBzbyBET00gZm9yIHRoZSB0YXJnZXQgZXhpc3RzLlxuICAgICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHtcbiAgICAgICAgY29uc3QgZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChoYXNoKTtcbiAgICAgICAgaWYgKGVsKSB7XG4gICAgICAgICAgZWwuc2Nyb2xsSW50b1ZpZXcoeyBiZWhhdmlvcjogJ3Ntb290aCcsIGJsb2NrOiAnc3RhcnQnIH0pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHdpbmRvdy5zY3JvbGxUbyh7IHRvcDogMCwgYmVoYXZpb3I6ICdzbW9vdGgnIH0pO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB3aW5kb3cuc2Nyb2xsVG8oeyB0b3A6IDAsIGJlaGF2aW9yOiAnc21vb3RoJyB9KTtcbiAgfTtcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IGhhbmRsZVN0YXJ0ID0gKHVybCkgPT4ge1xuICAgICAgLy8gT25seSBzaG93IGxvYWRlciBpZiBwYXRoIGlzIGFjdHVhbGx5IGNoYW5naW5nLlxuICAgICAgaWYgKHVybCAhPT0gbGFzdFBhdGguY3VycmVudCkge1xuICAgICAgICBzZXRJc05hdmlnYXRpbmcodHJ1ZSk7XG4gICAgICB9XG4gICAgfTtcblxuICAgIGNvbnN0IGhhbmRsZUNvbXBsZXRlID0gKHVybCkgPT4ge1xuICAgICAgcnVuU2Nyb2xsKHVybCk7XG4gICAgICBsYXN0UGF0aC5jdXJyZW50ID0gdXJsO1xuICAgICAgLy8gU21hbGwgdGltZW91dCBrZWVwcyBsb2FkZXIgdmlzaWJsZSBqdXN0IGxvbmcgZW5vdWdoIHRvIG1hc2sgc2Nyb2xsXG4gICAgICBzZXRUaW1lb3V0KCgpID0+IHNldElzTmF2aWdhdGluZyhmYWxzZSksIDE4MCk7XG4gICAgfTtcblxuICAgIGNvbnN0IGhhbmRsZUVycm9yID0gKCkgPT4gc2V0SXNOYXZpZ2F0aW5nKGZhbHNlKTtcblxuICAgIHJvdXRlci5ldmVudHMub24oJ3JvdXRlQ2hhbmdlU3RhcnQnLCBoYW5kbGVTdGFydCk7XG4gICAgcm91dGVyLmV2ZW50cy5vbigncm91dGVDaGFuZ2VDb21wbGV0ZScsIGhhbmRsZUNvbXBsZXRlKTtcbiAgICByb3V0ZXIuZXZlbnRzLm9uKCdyb3V0ZUNoYW5nZUVycm9yJywgaGFuZGxlRXJyb3IpO1xuXG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIHJvdXRlci5ldmVudHMub2ZmKCdyb3V0ZUNoYW5nZVN0YXJ0JywgaGFuZGxlU3RhcnQpO1xuICAgICAgcm91dGVyLmV2ZW50cy5vZmYoJ3JvdXRlQ2hhbmdlQ29tcGxldGUnLCBoYW5kbGVDb21wbGV0ZSk7XG4gICAgICByb3V0ZXIuZXZlbnRzLm9mZigncm91dGVDaGFuZ2VFcnJvcicsIGhhbmRsZUVycm9yKTtcbiAgICB9O1xuICB9LCBbcm91dGVyLmV2ZW50c10pO1xuXG4gIHJldHVybiBpc05hdmlnYXRpbmcgPyAoXG4gICAgPGRpdiBjbGFzc05hbWU9XCJwYWdlLWxvYWRlclwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxuICAgICAgPGRpdiBjbGFzc05hbWU9XCJwYWdlLWxvYWRlcl9fYmFyXCIgLz5cbiAgICA8L2Rpdj5cbiAgKSA6IG51bGw7XG59XG4iXSwibmFtZXMiOlsidXNlRWZmZWN0IiwidXNlUmVmIiwidXNlU3RhdGUiLCJ1c2VSb3V0ZXIiLCJTY3JvbGxNYW5hZ2VyIiwicm91dGVyIiwiaXNOYXZpZ2F0aW5nIiwic2V0SXNOYXZpZ2F0aW5nIiwibGFzdFBhdGgiLCJhc1BhdGgiLCJ3aW5kb3ciLCJoaXN0b3J5Iiwic2Nyb2xsUmVzdG9yYXRpb24iLCJydW5TY3JvbGwiLCJoYXNoIiwic3BsaXQiLCJyZXF1ZXN0QW5pbWF0aW9uRnJhbWUiLCJlbCIsImRvY3VtZW50IiwiZ2V0RWxlbWVudEJ5SWQiLCJzY3JvbGxJbnRvVmlldyIsImJlaGF2aW9yIiwiYmxvY2siLCJzY3JvbGxUbyIsInRvcCIsImhhbmRsZVN0YXJ0IiwidXJsIiwiY3VycmVudCIsImhhbmRsZUNvbXBsZXRlIiwic2V0VGltZW91dCIsImhhbmRsZUVycm9yIiwiZXZlbnRzIiwib24iLCJvZmYiLCJkaXYiLCJjbGFzc05hbWUiLCJhcmlhLWhpZGRlbiJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./components/ScrollManager.js\n");

/***/ }),

/***/ "./pages/_app.js":
/*!***********************!*\
  !*** ./pages/_app.js ***!
  \***********************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ MyApp)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var normalize_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! normalize.css */ \"./node_modules/normalize.css/normalize.css\");\n/* harmony import */ var _styles_global_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../styles/global.scss */ \"./styles/global.scss\");\n/* harmony import */ var _components_ScrollManager__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/ScrollManager */ \"./components/ScrollManager.js\");\n\n\n\n\n\nfunction MyApp({ Component, pageProps }) {\n    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{\n        const handler = ()=>{\n            const scrollable = document.documentElement.scrollHeight - window.innerHeight || 1;\n            const progress = Math.min(1, Math.max(0, window.scrollY / scrollable));\n            const isDark = document.documentElement.getAttribute(\"data-theme\") === \"dark\";\n            const start = isDark ? {\n                r: 18,\n                g: 18,\n                b: 18\n            } : {\n                r: 246,\n                g: 248,\n                b: 248\n            };\n            const end = isDark ? {\n                r: 32,\n                g: 140,\n                b: 143\n            } : {\n                r: 214,\n                g: 241,\n                b: 241\n            };\n            const mix = (s, e)=>Math.round(s + (e - s) * progress);\n            const color = `rgb(${mix(start.r, end.r)}, ${mix(start.g, end.g)}, ${mix(start.b, end.b)})`;\n            document.documentElement.style.setProperty(\"--bg-dynamic\", color);\n        };\n        handler();\n        const observer = new MutationObserver(()=>{\n            handler();\n        });\n        observer.observe(document.documentElement, {\n            attributes: true,\n            attributeFilter: [\n                \"data-theme\"\n            ]\n        });\n        window.addEventListener(\"scroll\", handler, {\n            passive: true\n        });\n        return ()=>{\n            observer.disconnect();\n            window.removeEventListener(\"scroll\", handler);\n        };\n    }, []);\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {\n        children: [\n            /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(_components_ScrollManager__WEBPACK_IMPORTED_MODULE_4__[\"default\"], {}, void 0, false, {\n                fileName: \"C:\\\\Users\\\\Doctor Khoza\\\\Desktop\\\\doc\\\\bap\\\\pages\\\\_app.js\",\n                lineNumber: 38,\n                columnNumber: 7\n            }, this),\n            /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(Component, {\n                ...pageProps\n            }, void 0, false, {\n                fileName: \"C:\\\\Users\\\\Doctor Khoza\\\\Desktop\\\\doc\\\\bap\\\\pages\\\\_app.js\",\n                lineNumber: 39,\n                columnNumber: 7\n            }, this)\n        ]\n    }, void 0, true);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlcy9fYXBwLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7QUFBa0M7QUFDWDtBQUNRO0FBQ3lCO0FBRXpDLFNBQVNFLE1BQU0sRUFBRUMsU0FBUyxFQUFFQyxTQUFTLEVBQUU7SUFDcERKLGdEQUFTQSxDQUFDO1FBQ1IsTUFBTUssVUFBVTtZQUNkLE1BQU1DLGFBQWFDLFNBQVNDLGVBQWUsQ0FBQ0MsWUFBWSxHQUFHQyxPQUFPQyxXQUFXLElBQUk7WUFDakYsTUFBTUMsV0FBV0MsS0FBS0MsR0FBRyxDQUFDLEdBQUdELEtBQUtFLEdBQUcsQ0FBQyxHQUFHTCxPQUFPTSxPQUFPLEdBQUdWO1lBQzFELE1BQU1XLFNBQVNWLFNBQVNDLGVBQWUsQ0FBQ1UsWUFBWSxDQUFDLGtCQUFrQjtZQUN2RSxNQUFNQyxRQUFRRixTQUFTO2dCQUFFRyxHQUFHO2dCQUFJQyxHQUFHO2dCQUFJQyxHQUFHO1lBQUcsSUFBSTtnQkFBRUYsR0FBRztnQkFBS0MsR0FBRztnQkFBS0MsR0FBRztZQUFJO1lBQzFFLE1BQU1DLE1BQU1OLFNBQVM7Z0JBQUVHLEdBQUc7Z0JBQUlDLEdBQUc7Z0JBQUtDLEdBQUc7WUFBSSxJQUFJO2dCQUFFRixHQUFHO2dCQUFLQyxHQUFHO2dCQUFLQyxHQUFHO1lBQUk7WUFDMUUsTUFBTUUsTUFBTSxDQUFDQyxHQUFHQyxJQUFNYixLQUFLYyxLQUFLLENBQUNGLElBQUksQ0FBQ0MsSUFBSUQsQ0FBQUEsSUFBS2I7WUFDL0MsTUFBTWdCLFFBQVEsQ0FBQyxJQUFJLEVBQUVKLElBQUlMLE1BQU1DLENBQUMsRUFBRUcsSUFBSUgsQ0FBQyxFQUFFLEVBQUUsRUFBRUksSUFBSUwsTUFBTUUsQ0FBQyxFQUFFRSxJQUFJRixDQUFDLEVBQUUsRUFBRSxFQUFFRyxJQUFJTCxNQUFNRyxDQUFDLEVBQUVDLElBQUlELENBQUMsRUFBRSxDQUFDLENBQUM7WUFDM0ZmLFNBQVNDLGVBQWUsQ0FBQ3FCLEtBQUssQ0FBQ0MsV0FBVyxDQUFDLGdCQUFnQkY7UUFDN0Q7UUFDQXZCO1FBRUEsTUFBTTBCLFdBQVcsSUFBSUMsaUJBQWlCO1lBQ3BDM0I7UUFDRjtRQUVBMEIsU0FBU0UsT0FBTyxDQUFDMUIsU0FBU0MsZUFBZSxFQUFFO1lBQ3pDMEIsWUFBWTtZQUNaQyxpQkFBaUI7Z0JBQUM7YUFBYTtRQUNqQztRQUVBekIsT0FBTzBCLGdCQUFnQixDQUFDLFVBQVUvQixTQUFTO1lBQUVnQyxTQUFTO1FBQUs7UUFDM0QsT0FBTztZQUNMTixTQUFTTyxVQUFVO1lBQ25CNUIsT0FBTzZCLG1CQUFtQixDQUFDLFVBQVVsQztRQUN2QztJQUNGLEdBQUcsRUFBRTtJQUVMLHFCQUNFOzswQkFDRSw4REFBQ0osaUVBQWFBOzs7OzswQkFDZCw4REFBQ0U7Z0JBQVcsR0FBR0MsU0FBUzs7Ozs7Ozs7QUFHOUIiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9iYXAvLi9wYWdlcy9fYXBwLmpzP2UwYWQiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgdXNlRWZmZWN0IH0gZnJvbSAncmVhY3QnO1xuaW1wb3J0ICdub3JtYWxpemUuY3NzJztcbmltcG9ydCAnLi4vc3R5bGVzL2dsb2JhbC5zY3NzJztcbmltcG9ydCBTY3JvbGxNYW5hZ2VyIGZyb20gJy4uL2NvbXBvbmVudHMvU2Nyb2xsTWFuYWdlcic7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIE15QXBwKHsgQ29tcG9uZW50LCBwYWdlUHJvcHMgfSkge1xuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGNvbnN0IGhhbmRsZXIgPSAoKSA9PiB7XG4gICAgICBjb25zdCBzY3JvbGxhYmxlID0gZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnNjcm9sbEhlaWdodCAtIHdpbmRvdy5pbm5lckhlaWdodCB8fCAxO1xuICAgICAgY29uc3QgcHJvZ3Jlc3MgPSBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB3aW5kb3cuc2Nyb2xsWSAvIHNjcm9sbGFibGUpKTtcbiAgICAgIGNvbnN0IGlzRGFyayA9IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudC5nZXRBdHRyaWJ1dGUoJ2RhdGEtdGhlbWUnKSA9PT0gJ2RhcmsnO1xuICAgICAgY29uc3Qgc3RhcnQgPSBpc0RhcmsgPyB7IHI6IDE4LCBnOiAxOCwgYjogMTggfSA6IHsgcjogMjQ2LCBnOiAyNDgsIGI6IDI0OCB9O1xuICAgICAgY29uc3QgZW5kID0gaXNEYXJrID8geyByOiAzMiwgZzogMTQwLCBiOiAxNDMgfSA6IHsgcjogMjE0LCBnOiAyNDEsIGI6IDI0MSB9O1xuICAgICAgY29uc3QgbWl4ID0gKHMsIGUpID0+IE1hdGgucm91bmQocyArIChlIC0gcykgKiBwcm9ncmVzcyk7XG4gICAgICBjb25zdCBjb2xvciA9IGByZ2IoJHttaXgoc3RhcnQuciwgZW5kLnIpfSwgJHttaXgoc3RhcnQuZywgZW5kLmcpfSwgJHttaXgoc3RhcnQuYiwgZW5kLmIpfSlgO1xuICAgICAgZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LnN0eWxlLnNldFByb3BlcnR5KCctLWJnLWR5bmFtaWMnLCBjb2xvcik7XG4gICAgfTtcbiAgICBoYW5kbGVyKCk7XG5cbiAgICBjb25zdCBvYnNlcnZlciA9IG5ldyBNdXRhdGlvbk9ic2VydmVyKCgpID0+IHtcbiAgICAgIGhhbmRsZXIoKTtcbiAgICB9KTtcblxuICAgIG9ic2VydmVyLm9ic2VydmUoZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LCB7XG4gICAgICBhdHRyaWJ1dGVzOiB0cnVlLFxuICAgICAgYXR0cmlidXRlRmlsdGVyOiBbJ2RhdGEtdGhlbWUnXSxcbiAgICB9KTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdzY3JvbGwnLCBoYW5kbGVyLCB7IHBhc3NpdmU6IHRydWUgfSk7XG4gICAgcmV0dXJuICgpID0+IHtcbiAgICAgIG9ic2VydmVyLmRpc2Nvbm5lY3QoKTtcbiAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdzY3JvbGwnLCBoYW5kbGVyKTtcbiAgICB9O1xuICB9LCBbXSk7XG5cbiAgcmV0dXJuIChcbiAgICA8PlxuICAgICAgPFNjcm9sbE1hbmFnZXIgLz5cbiAgICAgIDxDb21wb25lbnQgey4uLnBhZ2VQcm9wc30gLz5cbiAgICA8Lz5cbiAgKTtcbn1cbiJdLCJuYW1lcyI6WyJ1c2VFZmZlY3QiLCJTY3JvbGxNYW5hZ2VyIiwiTXlBcHAiLCJDb21wb25lbnQiLCJwYWdlUHJvcHMiLCJoYW5kbGVyIiwic2Nyb2xsYWJsZSIsImRvY3VtZW50IiwiZG9jdW1lbnRFbGVtZW50Iiwic2Nyb2xsSGVpZ2h0Iiwid2luZG93IiwiaW5uZXJIZWlnaHQiLCJwcm9ncmVzcyIsIk1hdGgiLCJtaW4iLCJtYXgiLCJzY3JvbGxZIiwiaXNEYXJrIiwiZ2V0QXR0cmlidXRlIiwic3RhcnQiLCJyIiwiZyIsImIiLCJlbmQiLCJtaXgiLCJzIiwiZSIsInJvdW5kIiwiY29sb3IiLCJzdHlsZSIsInNldFByb3BlcnR5Iiwib2JzZXJ2ZXIiLCJNdXRhdGlvbk9ic2VydmVyIiwib2JzZXJ2ZSIsImF0dHJpYnV0ZXMiLCJhdHRyaWJ1dGVGaWx0ZXIiLCJhZGRFdmVudExpc3RlbmVyIiwicGFzc2l2ZSIsImRpc2Nvbm5lY3QiLCJyZW1vdmVFdmVudExpc3RlbmVyIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./pages/_app.js\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/@swc","vendor-chunks/normalize.css"], () => (__webpack_exec__("./pages/_app.js")));
module.exports = __webpack_exports__;

})();