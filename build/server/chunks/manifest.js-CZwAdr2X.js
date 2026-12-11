const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["favicon.svg"]),
	mimeTypes: {".svg":"image/svg+xml"},
	_: {
		client: {start:"_app/immutable/entry/start.CcxjUyeF.js",app:"_app/immutable/entry/app.450JZO27.js",imports:["_app/immutable/entry/start.CcxjUyeF.js","_app/immutable/chunks/B2T65kRc.js","_app/immutable/chunks/Bd49LbA7.js","_app/immutable/chunks/CT8IvYxI.js","_app/immutable/chunks/CoVC-pHs.js","_app/immutable/entry/app.450JZO27.js","_app/immutable/chunks/Dp1pzeXC.js","_app/immutable/chunks/Bd49LbA7.js","_app/immutable/chunks/t4h4IgNl.js","_app/immutable/chunks/CoVC-pHs.js","_app/immutable/chunks/CyiV2Cy0.js","_app/immutable/chunks/K4kTQy-r.js","_app/immutable/chunks/CZ0TN7hL.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js-DCd0tVqc.js')),
			__memo(() => import('./nodes/1.js-DC1Ze_Zb.js')),
			__memo(() => import('./nodes/2.js-Bk4P92IK.js')),
			__memo(() => import('./nodes/3.js-MnaBoLeb.js')),
			__memo(() => import('./nodes/4.js-DRPuyEQF.js')),
			__memo(() => import('./nodes/5.js-VqwrOKC3.js')),
			__memo(() => import('./nodes/6.js-BPRiOKa0.js')),
			__memo(() => import('./nodes/7.js-BSHX-Jbp.js')),
			__memo(() => import('./nodes/8.js-DpwSF9pb.js')),
			__memo(() => import('./nodes/9.js-B8adJcoU.js')),
			__memo(() => import('./nodes/10.js-Bfa-tmSL.js')),
			__memo(() => import('./nodes/11.js-vQMMi4H_.js')),
			__memo(() => import('./nodes/12.js-CaeOtRgP.js')),
			__memo(() => import('./nodes/13.js-_eQ-VZ_a.js')),
			__memo(() => import('./nodes/14.js-B3xK47AD.js')),
			__memo(() => import('./nodes/15.js-D5FOx5kk.js')),
			__memo(() => import('./nodes/16.js-DvrX5dn9.js')),
			__memo(() => import('./nodes/17.js-DFdNDO11.js')),
			__memo(() => import('./nodes/18.js-CWteGOoP.js')),
			__memo(() => import('./nodes/19.js-zZZ8ef0V.js')),
			__memo(() => import('./nodes/20.js-BfoFpx7q.js')),
			__memo(() => import('./nodes/21.js-DVYxjN1U.js')),
			__memo(() => import('./nodes/22.js-DA1PbbP1.js')),
			__memo(() => import('./nodes/23.js-7HR4hhzU.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/admin",
				pattern: /^\/admin\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/admin/audit-logs",
				pattern: /^\/admin\/audit-logs\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 6 },
				endpoint: null
			},
			{
				id: "/admin/events",
				pattern: /^\/admin\/events\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 7 },
				endpoint: null
			},
			{
				id: "/admin/late-payments",
				pattern: /^\/admin\/late-payments\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 8 },
				endpoint: null
			},
			{
				id: "/admin/organizers",
				pattern: /^\/admin\/organizers\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 9 },
				endpoint: null
			},
			{
				id: "/admin/payouts",
				pattern: /^\/admin\/payouts\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 10 },
				endpoint: null
			},
			{
				id: "/admin/settings",
				pattern: /^\/admin\/settings\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 11 },
				endpoint: null
			},
			{
				id: "/api/[...path]",
				pattern: /^\/api(?:\/([^]*))?\/?$/,
				params: [{"name":"path","optional":false,"rest":true,"chained":true}],
				page: null,
				endpoint: __memo(() => import('./entries/endpoints/api/_...path_/_server.ts.js-jjbyyWiF.js'))
			},
			{
				id: "/eo",
				pattern: /^\/eo\/?$/,
				params: [],
				page: { layouts: [0,3,], errors: [1,,], leaf: 12 },
				endpoint: null
			},
			{
				id: "/eo/events/new",
				pattern: /^\/eo\/events\/new\/?$/,
				params: [],
				page: { layouts: [0,3,], errors: [1,,], leaf: 15 },
				endpoint: null
			},
			{
				id: "/eo/events/[id]",
				pattern: /^\/eo\/events\/([^/]+?)\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,3,], errors: [1,,], leaf: 13 },
				endpoint: null
			},
			{
				id: "/eo/events/[id]/scanner",
				pattern: /^\/eo\/events\/([^/]+?)\/scanner\/?$/,
				params: [{"name":"id","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,3,], errors: [1,,], leaf: 14 },
				endpoint: null
			},
			{
				id: "/eo/payouts",
				pattern: /^\/eo\/payouts\/?$/,
				params: [],
				page: { layouts: [0,3,], errors: [1,,], leaf: 16 },
				endpoint: null
			},
			{
				id: "/eo/profile",
				pattern: /^\/eo\/profile\/?$/,
				params: [],
				page: { layouts: [0,3,], errors: [1,,], leaf: 17 },
				endpoint: null
			},
			{
				id: "/events/[slug]",
				pattern: /^\/events\/([^/]+?)\/?$/,
				params: [{"name":"slug","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 18 },
				endpoint: null
			},
			{
				id: "/login",
				pattern: /^\/login\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 19 },
				endpoint: null
			},
			{
				id: "/mock-pay/[order_code]",
				pattern: /^\/mock-pay\/([^/]+?)\/?$/,
				params: [{"name":"order_code","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 20 },
				endpoint: null
			},
			{
				id: "/my-tickets",
				pattern: /^\/my-tickets\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 21 },
				endpoint: null
			},
			{
				id: "/orders/[order_code]",
				pattern: /^\/orders\/([^/]+?)\/?$/,
				params: [{"name":"order_code","optional":false,"rest":false,"chained":false}],
				page: { layouts: [0,], errors: [1,], leaf: 22 },
				endpoint: null
			},
			{
				id: "/register",
				pattern: /^\/register\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 23 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();

export { manifest as m };
//# sourceMappingURL=manifest.js-CZwAdr2X.js.map
