module.exports = [
"[project]/app/my-events/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>MyEvents
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$events$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/events.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/session.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
const BADGE_STYLES = {
    Rejected: "text-[#B42318] bg-[#FDECEC]",
    Pending: "text-[#8A4B00] bg-[#FCEFD9]",
    Live: "text-[#1F6B40] bg-[#E1F3E8]",
    Cancelled: "text-[#4A5468] bg-[#EDF0F4]"
};
function dayLabel(dateStr) {
    return new Date(`${dateStr}T12:00:00+08:00`).toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        timeZone: "Asia/Kuala_Lumpur"
    });
}
function time12(t) {
    const [h, m] = t.split(":").map(Number);
    return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "pm" : "am"}`;
}
function MyEvents() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [session, setSessionState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [ready, setReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [events, setEvents] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSession"])();
        if (!s) {
            router.replace("/societies");
            return;
        }
        setSessionState(s);
        setEvents((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAllEvents"])().filter((e)=>e.submittedBy === s.email || e.society === s.society));
        setReady(true);
    }, [
        router
    ]);
    const mine = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!session) return [];
        return events.filter((e)=>e.society === session.society).sort((a, b)=>`${a.date}T${a.startTime}`.localeCompare(`${b.date}T${b.startTime}`));
    }, [
        events,
        session
    ]);
    function cancelEvent(id) {
        const ev = mine.find((e)=>e.id === id);
        if (!ev || !confirm(`Cancel "${ev.title}"? Students will see it as Cancelled on the board.`)) return;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["upsertEvent"])({
            ...ev,
            status: "Cancelled"
        });
        setEvents((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getAllEvents"])());
    }
    if (!ready || !session) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto min-h-screen w-full max-w-[720px]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "bg-navy px-5 pt-5 pb-6 text-white",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                "aria-label": "Back",
                                className: "p-1",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    width: "20",
                                    height: "20",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.5",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M15 5l-7 7 7 7"
                                    }, void 0, false, {
                                        fileName: "[project]/app/my-events/page.tsx",
                                        lineNumber: 71,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/my-events/page.tsx",
                                    lineNumber: 70,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/my-events/page.tsx",
                                lineNumber: 69,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>{
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["setSession"])(null);
                                    router.push("/");
                                },
                                className: "rounded-full border border-white/60 px-4 py-2 text-sm font-semibold",
                                children: "Log out"
                            }, void 0, false, {
                                fileName: "[project]/app/my-events/page.tsx",
                                lineNumber: 74,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/my-events/page.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-4 flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#FCEFD9] text-sm font-extrabold text-[#8A4B00]",
                                children: session.society.split(" ").map((w)=>w[0]).slice(0, 2).join("")
                            }, void 0, false, {
                                fileName: "[project]/app/my-events/page.tsx",
                                lineNumber: 85,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-2xl font-extrabold",
                                        children: "My events"
                                    }, void 0, false, {
                                        fileName: "[project]/app/my-events/page.tsx",
                                        lineNumber: 89,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[15px] opacity-90",
                                        children: session.society
                                    }, void 0, false, {
                                        fileName: "[project]/app/my-events/page.tsx",
                                        lineNumber: 90,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/my-events/page.tsx",
                                lineNumber: 88,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/my-events/page.tsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/my-events/page.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "px-4 py-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/add-event",
                        className: "flex w-full items-center justify-center gap-2 rounded-[14px] bg-navy py-4 text-lg font-bold text-white",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-2xl leading-none",
                                children: "+"
                            }, void 0, false, {
                                fileName: "[project]/app/my-events/page.tsx",
                                lineNumber: 100,
                                columnNumber: 11
                            }, this),
                            " Add event"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/my-events/page.tsx",
                        lineNumber: 96,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "mt-6 text-sm font-bold tracking-[0.12em] text-tertiary uppercase",
                        children: "Your events"
                    }, void 0, false, {
                        fileName: "[project]/app/my-events/page.tsx",
                        lineNumber: 103,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "mt-3 space-y-4",
                        children: [
                            mine.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "rounded-[14px] border border-line bg-white px-4 py-10 text-center text-secondary",
                                children: 'No events yet. Tap "Add event" to submit your first one.'
                            }, void 0, false, {
                                fileName: "[project]/app/my-events/page.tsx",
                                lineNumber: 109,
                                columnNumber: 13
                            }, this),
                            mine.map((e)=>{
                                const badge = e.status === "Approved" ? "Live" : e.status;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: `rounded-[14px] border bg-white p-4 ${e.status === "Rejected" ? "border-[#F4C7C3]" : "border-line-light"}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex h-[72px] w-[72px] shrink-0 flex-col justify-center rounded-[10px] p-2 text-white",
                                                    style: {
                                                        backgroundColor: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$events$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["POSTER_COLOURS"][e.category]
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[8px] leading-tight font-extrabold uppercase",
                                                        children: e.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/my-events/page.tsx",
                                                        lineNumber: 127,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/my-events/page.tsx",
                                                    lineNumber: 123,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "min-w-0 flex-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: `inline-block rounded-md px-2 py-1 text-xs font-bold ${BADGE_STYLES[badge]}`,
                                                            children: badge === "Pending" ? "Pending SA approval" : badge
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/my-events/page.tsx",
                                                            lineNumber: 130,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "mt-1 text-lg leading-snug font-bold text-ink",
                                                            children: e.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/my-events/page.tsx",
                                                            lineNumber: 135,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-0.5 text-[15px] text-secondary",
                                                            children: [
                                                                dayLabel(e.date),
                                                                " · ",
                                                                time12(e.startTime),
                                                                " · ",
                                                                e.venue
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/my-events/page.tsx",
                                                            lineNumber: 136,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/my-events/page.tsx",
                                                    lineNumber: 129,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/my-events/page.tsx",
                                            lineNumber: 122,
                                            columnNumber: 17
                                        }, this),
                                        e.status === "Rejected" && e.rejectionReason && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-3 rounded-[12px] bg-[#FDECEC] px-4 py-3 text-[15px] text-[#B42318]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-bold",
                                                    children: "SA:"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/my-events/page.tsx",
                                                    lineNumber: 144,
                                                    columnNumber: 21
                                                }, this),
                                                " ",
                                                e.rejectionReason
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/my-events/page.tsx",
                                            lineNumber: 143,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-3 flex gap-3",
                                            children: e.status === "Rejected" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: `/add-event?edit=${e.id}`,
                                                className: "flex-1 rounded-[12px] bg-navy py-3 text-center font-bold text-white",
                                                children: "Edit and resubmit"
                                            }, void 0, false, {
                                                fileName: "[project]/app/my-events/page.tsx",
                                                lineNumber: 150,
                                                columnNumber: 21
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: `/add-event?edit=${e.id}`,
                                                        className: "flex-1 rounded-[12px] border border-line py-3 text-center font-bold text-ink",
                                                        children: "Edit"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/my-events/page.tsx",
                                                        lineNumber: 158,
                                                        columnNumber: 23
                                                    }, this),
                                                    e.status === "Approved" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: `/event/${e.id}`,
                                                        className: "flex-1 rounded-[12px] border border-line py-3 text-center font-bold text-ink",
                                                        children: "View on board"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/my-events/page.tsx",
                                                        lineNumber: 165,
                                                        columnNumber: 25
                                                    }, this),
                                                    e.status === "Pending" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>cancelEvent(e.id),
                                                        className: "flex-1 rounded-[12px] border border-[#F4C7C3] py-3 text-center font-bold text-[#B42318]",
                                                        children: "Cancel event"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/my-events/page.tsx",
                                                        lineNumber: 173,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/my-events/page.tsx",
                                                lineNumber: 157,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/my-events/page.tsx",
                                            lineNumber: 148,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, e.id, true, {
                                    fileName: "[project]/app/my-events/page.tsx",
                                    lineNumber: 116,
                                    columnNumber: 15
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/my-events/page.tsx",
                        lineNumber: 107,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/my-events/page.tsx",
                lineNumber: 95,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/my-events/page.tsx",
        lineNumber: 65,
        columnNumber: 5
    }, this);
}
}),
"[project]/lib/events.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Event data shape follows PRD.md → Event data. Stage 5 swaps this file for Supabase; screens must not change.
__turbopack_context__.s([
    "CATEGORY_STYLES",
    ()=>CATEGORY_STYLES,
    "EVENTS",
    ()=>EVENTS,
    "POSTER_COLOURS",
    ()=>POSTER_COLOURS
]);
const CATEGORY_STYLES = {
    Academic: {
        text: "#24508F",
        bg: "#E2EBF8"
    },
    Sports: {
        text: "#1F6B40",
        bg: "#E1F3E8"
    },
    Cultural: {
        text: "#62379A",
        bg: "#EFE6FA"
    },
    Career: {
        text: "#8A4B00",
        bg: "#FCEFD9"
    },
    Welfare: {
        text: "#0B6670",
        bg: "#DDF2F3"
    },
    Other: {
        text: "#4A5468",
        bg: "#EDF0F4"
    }
};
const POSTER_COLOURS = {
    Academic: "#24508F",
    Sports: "#1F6B40",
    Cultural: "#62379A",
    Career: "#8A4B00",
    Welfare: "#0B6670",
    Other: "#4A5468"
};
const EVENTS = [
    {
        id: "blood-donation",
        title: "Blood Donation Drive",
        society: "Student Association",
        category: "Welfare",
        date: "2026-12-03",
        startTime: "11:00",
        endTime: "15:00",
        venue: "Main Atrium",
        description: "Give blood, save lives. Walk in any time between 11am and 3pm. Eat and drink well beforehand, and bring your student ID. Nurses from Penang Hospital will be on site.",
        fee: "Free",
        status: "Approved",
        submittedBy: "sa@numed.edu.my",
        submittedAt: "2026-11-28T09:00:00+08:00"
    },
    {
        id: "biomed-career-talk",
        title: "Careers in Biomedical Research",
        society: "Biomedical Science Society",
        category: "Career",
        date: "2026-12-03",
        startTime: "14:00",
        endTime: "16:00",
        venue: "Lecture Theatre 1",
        description: "Alumni working in research labs and pharma share their paths after NUMed. Q&A and refreshments provided. Bring your questions about postgrad applications.",
        registration: "https://forms.gle/example-biomed-careers",
        fee: "Free",
        status: "Approved",
        submittedBy: "biomed@numed.edu.my",
        submittedAt: "2026-11-27T14:30:00+08:00"
    },
    {
        id: "friday-futsal",
        title: "Friday Futsal Night",
        society: "Sports Club",
        category: "Sports",
        date: "2026-12-04",
        startTime: "17:30",
        endTime: "19:30",
        venue: "Sports Hall",
        description: "Casual 5-a-side futsal, all skill levels welcome. Bring indoor shoes and a water bottle. Teams are picked on the spot.",
        fee: "RM 5",
        status: "Approved",
        submittedBy: "sports@numed.edu.my",
        submittedAt: "2026-11-26T20:00:00+08:00"
    },
    {
        id: "charity-bazaar",
        title: "Charity Christmas Bazaar",
        society: "Welfare Society",
        category: "Welfare",
        date: "2026-12-05",
        startTime: "10:00",
        endTime: "16:00",
        venue: "Main Atrium",
        description: "Stalls selling baked goods, crafts and second-hand books. All proceeds go to a local children's home. Come browse, even just for a while.",
        fee: "Free entry",
        status: "Approved",
        submittedBy: "welfare@numed.edu.my",
        submittedAt: "2026-11-25T12:00:00+08:00"
    },
    {
        id: "cultural-night",
        title: "Cultural Night: Lights of December",
        society: "Cultural Society",
        category: "Cultural",
        date: "2026-12-11",
        startTime: "19:00",
        endTime: "21:30",
        venue: "Auditorium",
        description: "An evening of performances celebrating the festive season: dances, songs and a skit from our very own students. Free seating, doors open 6:30pm.",
        registration: "https://forms.gle/example-cultural-night",
        fee: "Free",
        status: "Approved",
        submittedBy: "cultural@numed.edu.my",
        submittedAt: "2026-11-24T18:45:00+08:00"
    },
    {
        id: "study-skills",
        title: "Exam Study Skills Workshop",
        society: "Student Association",
        category: "Academic",
        date: "2026-12-09",
        startTime: "13:00",
        endTime: "14:30",
        venue: "Seminar Room 2",
        description: "Practical revision techniques for January exams: spaced repetition, past-paper strategy and managing stress. Run by senior students who've been through it.",
        registration: "https://forms.gle/example-study-skills",
        fee: "Free",
        status: "Approved",
        submittedBy: "sa@numed.edu.my",
        submittedAt: "2026-11-23T10:00:00+08:00"
    },
    {
        id: "badminton-social",
        title: "Badminton Social Session",
        society: "Sports Club",
        category: "Sports",
        date: "2026-12-12",
        startTime: "18:00",
        endTime: "20:00",
        venue: "Sports Hall",
        description: "Ladder-style doubles, rackets available to borrow. RM5 covers court fees and shuttles. Sign up with a partner or solo and we'll pair you up.",
        fee: "RM 5",
        status: "Approved",
        submittedBy: "sports@numed.edu.my",
        submittedAt: "2026-11-22T09:30:00+08:00"
    },
    {
        id: "mooting-intro",
        title: "Introduction to Mooting",
        society: "Law Society",
        category: "Academic",
        date: "2026-12-16",
        startTime: "17:00",
        endTime: "18:30",
        venue: "Lecture Theatre 2",
        description: "Ever thought about advocacy? Senior mooters demo a mock argument and explain how inter-university mooting competitions work. No experience needed.",
        fee: "Free",
        status: "Approved",
        submittedBy: "law@numed.edu.my",
        submittedAt: "2026-11-21T16:00:00+08:00"
    }
];
}),
"[project]/lib/session.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ADMINS",
    ()=>ADMINS,
    "ALLOWLIST",
    ()=>ALLOWLIST,
    "getAdminSession",
    ()=>getAdminSession,
    "getSession",
    ()=>getSession,
    "setAdminSession",
    ()=>setAdminSession,
    "setSession",
    ()=>setSession
]);
"use client";
const ALLOWLIST = {
    "biomedsoc@numed-example.edu.my": "Biomedical Science Society",
    "sa@numed-example.edu.my": "Student Association",
    "sports@numed-example.edu.my": "Sports Club",
    "welfare@numed-example.edu.my": "Welfare Society",
    "cultural@numed-example.edu.my": "Cultural Society",
    "law@numed-example.edu.my": "Law Society"
};
const SESSION_KEY = "numed_session";
const ADMINS = {
    "admin1@numed-example.edu.my": "SA Admin 1",
    "admin2@numed-example.edu.my": "SA Admin 2",
    "sa@numed-example.edu.my": "Student Association"
};
const ADMIN_KEY = "numed_admin_session";
function getAdminSession() {
    if ("TURBOPACK compile-time truthy", 1) return null;
    //TURBOPACK unreachable
    ;
    const raw = undefined;
}
function setAdminSession(session) {
    if (session) localStorage.setItem(ADMIN_KEY, JSON.stringify(session));
    else localStorage.removeItem(ADMIN_KEY);
}
function getSession() {
    if ("TURBOPACK compile-time truthy", 1) return null;
    //TURBOPACK unreachable
    ;
    const raw = undefined;
}
function setSession(session) {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY);
}
}),
"[project]/lib/store.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAllEvents",
    ()=>getAllEvents,
    "saveAllEvents",
    ()=>saveAllEvents,
    "upsertEvent",
    ()=>upsertEvent
]);
"use client";
;
const KEY = "numed_events";
function getAllEvents() {
    if ("TURBOPACK compile-time truthy", 1) return [];
    //TURBOPACK unreachable
    ;
    const raw = undefined;
}
function saveAllEvents(events) {
    localStorage.setItem(KEY, JSON.stringify(events));
}
function upsertEvent(event) {
    const events = getAllEvents();
    const i = events.findIndex((e)=>e.id === event.id);
    if (i >= 0) events[i] = event;
    else events.push(event);
    saveAllEvents(events);
}
}),
];

//# sourceMappingURL=_0men1dr3xswq_._.js.map