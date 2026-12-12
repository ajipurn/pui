import "./agent-timeline.css";
import "./pui-foundation.css";
import { jsxs as l, jsx as n, Fragment as je } from "react/jsx-runtime";
/* empty css                               */
import { useId as Xe, useState as z, useRef as v, useLayoutEffect as ie, useEffect as Z, memo as It, useMemo as we, Fragment as Ct } from "react";
import { IconButton as We } from "./button.js";
import { T as St } from "./chunks/text-shimmer-2YCom34d.js";
import { u as Lt, p as Rt } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as At } from "./segmented-control.js";
import { T as Ye, S as ve } from "./chunks/spring-D7E6BJgv.js";
const X = ({ children: s, ...e }) => /* @__PURE__ */ n("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", ...e, children: s }), Pt = () => /* @__PURE__ */ n(X, { style: { color: "#D97757" }, children: /* @__PURE__ */ n("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) }), zt = () => /* @__PURE__ */ n(X, { children: /* @__PURE__ */ n("path", { d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" }) }), oe = "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z";
function Bt() {
  const s = Xe();
  return /* @__PURE__ */ l("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ n("path", { d: oe, fill: "#3186FF" }),
    /* @__PURE__ */ n("path", { d: oe, fill: `url(#${s}-0)` }),
    /* @__PURE__ */ n("path", { d: oe, fill: `url(#${s}-1)` }),
    /* @__PURE__ */ n("path", { d: oe, fill: `url(#${s}-2)` }),
    /* @__PURE__ */ l("defs", { children: [
      /* @__PURE__ */ l("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-0`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ n("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ l("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-1`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ n("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ l("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-2`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ n("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ n("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
const Ft = () => /* @__PURE__ */ n(X, { children: /* @__PURE__ */ n("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) }), Tt = () => /* @__PURE__ */ n(X, { style: { color: "rgb(66, 133, 244)" }, children: /* @__PURE__ */ n("path", { d: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" }) }), bt = () => /* @__PURE__ */ n(X, { style: { color: "rgb(65, 105, 225)" }, children: /* @__PURE__ */ n("path", { d: "M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z" }) }), Ot = () => /* @__PURE__ */ n(X, { children: /* @__PURE__ */ n("path", { d: "M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" }) });
function Dt(s) {
  return s ? /claude/i.test(s) ? /* @__PURE__ */ n(Pt, {}) : /\bgpt|openai|\bo\d/i.test(s) ? /* @__PURE__ */ n(zt, {}) : /gemini/i.test(s) ? /* @__PURE__ */ n(Bt, {}) : null : null;
}
function Et(s) {
  const e = s.toLowerCase();
  return e.includes("github") ? /* @__PURE__ */ n(Ft, {}) : e.includes("web search") || e.includes("google") ? /* @__PURE__ */ n(Tt, {}) : e.includes("postgres") ? /* @__PURE__ */ n(bt, {}) : e.includes("notion") ? /* @__PURE__ */ n(Ot, {}) : null;
}
const b = ({ children: s, strokeWidth: e = 1.75, fill: r = "none", ...h }) => /* @__PURE__ */ n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: r, stroke: "currentColor", strokeWidth: e, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...h, children: s }), Ht = (s) => /* @__PURE__ */ l(b, { ...s, children: [
  /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ n("path", { d: "m16 9-5.5 5.5L8 12" })
] }), Se = (s) => /* @__PURE__ */ l(b, { ...s, children: [
  /* @__PURE__ */ n("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ n("path", { d: "m15 9-6 6" }),
  /* @__PURE__ */ n("path", { d: "m9 9 6 6" })
] }), qe = (s) => /* @__PURE__ */ l(b, { ...s, children: [
  /* @__PURE__ */ n("path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" }),
  /* @__PURE__ */ n("path", { d: "M21 3v5h-5" })
] }), Ut = (s) => /* @__PURE__ */ l(b, { ...s, children: [
  /* @__PURE__ */ n("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ n("path", { d: "M3 3v5h5" })
] }), Wt = (s) => /* @__PURE__ */ n(b, { fill: "currentColor", ...s, children: /* @__PURE__ */ n("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), Vt = (s) => /* @__PURE__ */ l(b, { fill: "currentColor", ...s, children: [
  /* @__PURE__ */ n("rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }),
  /* @__PURE__ */ n("rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" })
] }), Ze = (s) => /* @__PURE__ */ l(b, { ...s, children: [
  /* @__PURE__ */ n("path", { d: "m15 10 5 5-5 5" }),
  /* @__PURE__ */ n("path", { d: "M4 4v7a4 4 0 0 0 4 4h12" })
] }), Kt = (s) => /* @__PURE__ */ l(b, { ...s, children: [
  /* @__PURE__ */ n("path", { d: "M20 20v-7a4 4 0 0 0-4-4H4" }),
  /* @__PURE__ */ n("path", { d: "M9 14 4 9l5-5" })
] }), Gt = 4;
function jt(s, e) {
  return s.color ? s.color : e === 0 ? "var(--at-secondary)" : `var(--at-series-${(e - 1) % Gt + 1})`;
}
function Xt(s, e, r) {
  const h = s.map((a, c) => ({
    id: a.id,
    index: c,
    name: a.name,
    model: a.model,
    role: a.role,
    color: jt(a, c),
    mark: a.mark,
    price: a.price ?? 0,
    spans: []
  })), d = new Map(h.map((a) => [a.id, a]));
  for (const a of e) {
    const c = d.get(a.agentId);
    if (!c) continue;
    const f = typeof a.tool == "string" ? { name: a.tool, mark: void 0 } : a.tool;
    c.spans.push({
      id: a.id ?? "",
      row: c.index,
      kind: a.kind,
      start: a.start,
      end: a.end ?? null,
      label: a.label,
      detail: a.detail,
      toolName: f?.name,
      toolMark: f?.mark,
      tokens: a.tokens ?? 0,
      cost: a.cost,
      failed: a.status === "failed",
      retry: !!a.retry,
      links: [],
      source: a
    });
  }
  const g = [];
  for (const a of h) {
    a.spans.sort((c, f) => c.start - f.start);
    for (const c of a.spans)
      c.id || (c.id = `${a.id}-${g.length}`), g.push(c);
  }
  const M = (a, c) => a.start <= c && (a.end === null || c < a.end), y = [], N = [...r].sort((a, c) => a.at - c.at);
  for (const a of N) {
    const c = d.get(a.from), f = d.get(a.to);
    if (!c || !f || c === f) continue;
    const B = c.spans.find((u) => M(u, a.at)) ?? null, S = f.spans.find((u) => u.start >= a.at) ?? null;
    let $;
    if (B && S)
      $ = { index: y.length, from: c.index, to: f.index, at: a.at, label: a.label, shape: "out", x0: a.at, x1: S.start, source: B, target: S };
    else {
      const u = [...c.spans].reverse().find((x) => x.end !== null && x.end <= a.at) ?? null, I = f.spans.find((x) => M(x, a.at)) ?? S;
      $ = { index: y.length, from: c.index, to: f.index, at: a.at, label: a.label, shape: "in", x0: u?.end ?? a.at, x1: a.at, source: u, target: I };
    }
    y.push($), $.source?.links.push($), $.target?.links.push($);
  }
  const p = Math.max(0, ...g.map((a) => a.end ?? a.start), ...y.map((a) => a.at)), w = g.reduce((a, c) => a + (c.kind === "waiting" || c.end === null ? 0 : c.end - c.start), 0);
  return { rows: h, bars: g, byId: new Map(g.map((a) => [a.id, a])), links: y, end: p, work: w };
}
const Q = (s, e) => s.end ?? Math.max(s.start, e), Yt = (s, e) => {
  const r = Q(s, e);
  return e <= s.start ? 0 : r <= s.start || e >= r ? 1 : (e - s.start) / (r - s.start);
};
function Ce(s, e) {
  let r = 0, h = 0;
  for (const d of s.bars) {
    if (d.start > e) continue;
    const g = Yt(d, e);
    r += d.tokens * g, h += (d.cost ?? d.tokens * s.rows[d.row].price / 1e6) * g;
  }
  return { tokens: r, cost: h };
}
function qt(s, e) {
  let r = 0;
  for (const h of s.rows) h.spans.some((d) => d.kind !== "waiting" && d.start <= e && e < Q(d, e)) && r++;
  return r;
}
function Zt(s, e) {
  const r = /* @__PURE__ */ new Set([e.id]), h = /* @__PURE__ */ new Set(), d = (p) => {
    p && (h.add(p.index), p.source && r.add(p.source.id), p.target && r.add(p.target.id));
  };
  if (e.row === 0) {
    for (const p of e.links) d(p);
    return { bars: r, links: h };
  }
  const g = [...s.links].reverse().find((p) => p.to === e.row && p.target && p.target.start <= e.start), M = s.links.find((p) => p.from === e.row && p.source && (p.source.end ?? 1 / 0) >= (e.end ?? 1 / 0)), y = g?.target?.start ?? -1 / 0, N = M?.source?.start ?? 1 / 0;
  for (const p of s.rows[e.row].spans) p.start >= y && p.start <= N && r.add(p.id);
  return d(g), d(M), { bars: r, links: h };
}
const Je = { thinking: "Thinking", tool: "Tool call", waiting: "Waiting" }, F = (s) => `${s.toFixed(1)}s`, ce = (s) => Math.round(s).toLocaleString("en-US"), Qe = (s) => `$${s.toFixed(2)}`;
function Jt(s, e) {
  const r = [s.name, Je[e.kind], e.toolName, e.failed ? "failed" : void 0].filter(Boolean).join(", "), h = e.end === null ? `from ${F(e.start)}` : `${F(e.start)} to ${F(e.end)}`;
  return `${r}: ${e.label}, ${h}${e.tokens ? `, ${ce(e.tokens)} tokens` : ""}`;
}
function Qt(s) {
  for (const e of [0.5, 1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 1800, 3600]) if (s / e <= 6) return e;
  return 3600;
}
function en(s) {
  if (s < 60) return `${Number(s.toFixed(1))}s`;
  const e = Math.floor(s / 60), r = Math.round(s % 60);
  return r ? `${e}m ${r}s` : `${e}m`;
}
const tn = 50;
class nn {
  constructor(e, r, h) {
    this.hooks = e, this.t = r.t, this.phase = r.phase, this.duration = h;
  }
  hooks;
  t;
  phase;
  speed = 1;
  duration;
  startedAt = 0;
  visible = !1;
  lastSync = -1 / 0;
  ticker = new Ye((e) => this.step(e));
  get state() {
    return { t: this.t, phase: this.phase };
  }
  step(e) {
    if (this.phase === "live")
      this.t = Math.max(0, (Date.now() - this.startedAt) / 1e3);
    else if (this.phase === "playing") {
      if (this.t = Math.min(this.duration, this.t + e * this.speed), this.t >= this.duration)
        return this.phase = "finished", this.hooks.frame(this.t), this.publish(!0), this.hooks.ended(), !1;
    } else
      return !1;
    return this.hooks.frame(this.t), this.publish(!1), !0;
  }
  publish(e) {
    const r = performance.now();
    !e && r - this.lastSync < tn || (this.lastSync = r, this.hooks.sync(this.state));
  }
  run() {
    (this.phase === "playing" || this.phase === "live") && this.visible ? this.ticker.kick() : this.ticker.stop();
  }
  set(e, r) {
    this.t = e, this.phase = r, this.hooks.frame(e), this.publish(!0), this.run();
  }
  setVisible(e) {
    this.visible = e, this.run();
  }
  play() {
    this.set(this.phase === "finished" ? 0 : this.t, "playing");
  }
  pause() {
    this.set(this.t, "paused");
  }
  restart() {
    this.set(0, "playing");
  }
  finish() {
    this.set(this.duration, "finished");
  }
  follow(e) {
    this.startedAt = e, this.set(Math.max(0, (Date.now() - e) / 1e3), "live");
  }
  /** Scrubbing keeps a playing replay playing; reaching the end finishes it, leaving the end pauses it. */
  seek(e) {
    const r = Math.min(this.duration, Math.max(0, e));
    if (r >= this.duration) {
      const h = this.phase;
      this.set(r, "finished"), h !== "finished" && this.hooks.ended();
      return;
    }
    this.set(r, this.phase === "finished" ? "paused" : this.phase);
  }
  dispose() {
    this.ticker.stop();
  }
}
const Ne = 26.5, sn = "_root_1xmfs_1", on = "_inner_1xmfs_33", an = "_header_1xmfs_42", rn = "_title_1xmfs_49", cn = "_status_1xmfs_57", ln = "_layer_1xmfs_63", dn = "_word_1xmfs_82", hn = "_wordItem_1xmfs_89", un = "_sep_1xmfs_101", pn = "_part_1xmfs_105", fn = "_count_1xmfs_110", mn = "_countSizer_1xmfs_119", _n = "_countValue_1xmfs_120", gn = "_unit_1xmfs_132", xn = "_doneIcon_1xmfs_136", yn = "_srOnly_1xmfs_144", kn = "_scroller_1xmfs_154", wn = "_body_1xmfs_161", vn = "_labels_1xmfs_168", Nn = "_label_1xmfs_168", Mn = "_dot_1xmfs_194", $n = "_labelText_1xmfs_208", In = "_name_1xmfs_212", Cn = "_model_1xmfs_220", Sn = "_mark_1xmfs_230", Ln = "_modelName_1xmfs_244", Rn = "_track_1xmfs_250", An = "_plot_1xmfs_255", Pn = "_grid_1xmfs_261", zn = "_gridline_1xmfs_267", Bn = "_links_1xmfs_276", Fn = "_ports_1xmfs_277", Tn = "_link_1xmfs_276", bn = "_port_1xmfs_277", On = "_row_1xmfs_363", Dn = "_span_1xmfs_373", En = "_spanIcon_1xmfs_469", Hn = "_playhead_1xmfs_483", Un = "_axis_1xmfs_501", Wn = "_tick_1xmfs_514", Vn = "_knob_1xmfs_526", Kn = "_footer_1xmfs_552", Gn = "_controls_1xmfs_562", jn = "_glyph_1xmfs_568", Xn = "_glyphPlay_1xmfs_581", Yn = "_glyphPause_1xmfs_585", qn = "_legend_1xmfs_595", Zn = "_swatch_1xmfs_614", Jn = "_legendIcon_1xmfs_634", Qn = "_legendFailed_1xmfs_635", es = "_cardLayer_1xmfs_650", ts = "_card_1xmfs_650", ns = "_cardBody_1xmfs_682", ss = "_cardHead_1xmfs_699", os = "_cardAgent_1xmfs_706", as = "_cardLabel_1xmfs_711", rs = "_cardModel_1xmfs_715", is = "_cardMeta_1xmfs_722", cs = "_cardTool_1xmfs_732", ls = "_tabular_1xmfs_742", ds = "_cardNote_1xmfs_746", hs = "_cardFailed_1xmfs_747", o = {
  root: sn,
  inner: on,
  header: an,
  title: rn,
  status: cn,
  layer: ln,
  word: dn,
  wordItem: hn,
  sep: un,
  part: pn,
  count: fn,
  countSizer: mn,
  countValue: _n,
  unit: gn,
  doneIcon: xn,
  srOnly: yn,
  scroller: kn,
  body: wn,
  labels: vn,
  label: Nn,
  dot: Mn,
  labelText: $n,
  name: In,
  model: Cn,
  mark: Sn,
  modelName: Ln,
  track: Rn,
  plot: An,
  grid: Pn,
  gridline: zn,
  links: Bn,
  ports: Fn,
  link: Tn,
  port: bn,
  row: On,
  span: Dn,
  spanIcon: En,
  playhead: Hn,
  axis: Un,
  tick: Wn,
  knob: Vn,
  footer: Kn,
  controls: Gn,
  glyph: jn,
  glyphPlay: Xn,
  glyphPause: Yn,
  legend: qn,
  swatch: Zn,
  legendIcon: Jn,
  legendFailed: Qn,
  cardLayer: es,
  card: ts,
  cardBody: ns,
  cardHead: ss,
  cardAgent: os,
  cardLabel: as,
  cardModel: rs,
  cardMeta: is,
  cardTool: cs,
  tabular: ls,
  cardNote: ds,
  cardFailed: hs
}, Me = 8, Ve = 8, us = 12;
function ps(s, e) {
  if (!e.links.length) return null;
  if (e.links.length > 1) return { to: !1, text: `${e.links.length} handoffs during this span` };
  const r = e.links[0], h = r.source === e, d = s.rows[h ? r.to : r.from].name.toLowerCase();
  return { to: h, text: `${h ? "To" : "From"} ${d}${r.label ? `: ${r.label}` : ""}` };
}
function fs({ model: s, bar: e }) {
  const r = s.rows[e.row], h = (e.end ?? e.start) - e.start, d = ps(s, e), g = e.toolName ? e.toolMark ?? Et(e.toolName) : null;
  return /* @__PURE__ */ l("div", { className: o.cardBody, children: [
    /* @__PURE__ */ l("p", { className: o.cardHead, style: { "--c": r.color }, children: [
      /* @__PURE__ */ n("span", { className: o.dot }),
      /* @__PURE__ */ n("span", { className: o.cardAgent, children: r.name }),
      r.model || r.role ? /* @__PURE__ */ n("span", { className: o.cardModel, children: r.model ?? r.role }) : null
    ] }),
    /* @__PURE__ */ n("p", { className: o.cardLabel, children: e.label }),
    /* @__PURE__ */ l("p", { className: o.cardMeta, children: [
      e.toolName ? /* @__PURE__ */ l("span", { className: o.cardTool, children: [
        g ? /* @__PURE__ */ n("span", { className: o.mark, children: g }) : null,
        e.toolName
      ] }) : /* @__PURE__ */ n("span", { children: Je[e.kind] }),
      /* @__PURE__ */ n("span", { className: o.sep, children: "·" }),
      /* @__PURE__ */ n("span", { className: o.tabular, children: F(h) }),
      e.tokens ? /* @__PURE__ */ l(je, { children: [
        /* @__PURE__ */ n("span", { className: o.sep, children: "·" }),
        /* @__PURE__ */ l("span", { className: o.tabular, children: [
          ce(e.tokens),
          " tokens"
        ] })
      ] }) : null
    ] }),
    e.failed ? /* @__PURE__ */ l("p", { className: o.cardFailed, children: [
      /* @__PURE__ */ n(Se, {}),
      /* @__PURE__ */ l("span", { children: [
        "Failed",
        e.detail ? `: ${e.detail}` : ""
      ] })
    ] }) : e.detail ? /* @__PURE__ */ l("p", { className: o.cardNote, children: [
      e.retry ? /* @__PURE__ */ n(qe, {}) : null,
      /* @__PURE__ */ n("span", { children: e.detail })
    ] }) : null,
    d ? /* @__PURE__ */ l("p", { className: o.cardNote, children: [
      d.to ? /* @__PURE__ */ n(Kt, {}) : /* @__PURE__ */ n(Ze, {}),
      /* @__PURE__ */ n("span", { children: d.text })
    ] }) : null
  ] });
}
function ms({ model: s, bar: e, axis: r, layoutKey: h, reduced: d, rootRef: g, plotRef: M }) {
  const [y, N] = z(e);
  e && e !== y && N(e);
  const p = !!e, w = v(null), a = v(null), c = v(null), f = v(null), B = v(!1), S = v(null);
  if (!S.current) {
    const u = new ve(0, { omega: Ne, eps: 0.1 }), I = new ve(0, { omega: Ne, eps: 0.1 }), x = new ve(0, { omega: Ne, eps: 0.1 }), O = new Ye((L) => (u.step(L), I.step(L), x.step(L), $(), !(u.resting && I.resting && x.resting)));
    S.current = { x: u, y: I, h: x, ticker: O };
  }
  const $ = () => {
    const u = S.current;
    w.current && (w.current.style.transform = `translateX(${u.x.x}px) translateY(${u.y.x}px)`), c.current && (c.current.style.height = `${u.h.x}px`);
  };
  return ie(() => {
    const u = S.current, I = g.current, x = M.current, O = y && I?.querySelector(`[data-span-id="${CSS.escape(y.id)}"]`);
    if (!p || !y || !I || !x || !O || !f.current || !w.current) {
      B.current = !1;
      return;
    }
    const L = I.getBoundingClientRect(), k = x.getBoundingClientRect(), Y = O.getBoundingClientRect(), de = w.current.offsetWidth, ee = f.current.getBoundingClientRect().height, V = Y.top - L.top - Me - ee >= 0, he = Math.max(Ve, Math.min(k.left - L.left + y.start / r * k.width - us, L.width - de - Ve)), K = V ? Y.top - L.top - Me : Y.bottom - L.top + Me;
    a.current && (a.current.style.transform = V ? "translateY(-100%)" : "none"), u.x.target = he, u.y.target = K, u.h.target = ee, !B.current || d ? (u.x.snap(), u.y.snap(), u.h.snap(), u.ticker.stop(), $()) : u.ticker.kick(), B.current = !0;
  }, [p, y, r, h, d, g, M]), ie(() => {
    const u = f.current;
    if (!u) return;
    const I = new ResizeObserver(() => {
      const x = S.current;
      B.current && (x.h.target = u.getBoundingClientRect().height, d ? (x.h.snap(), $()) : x.ticker.kick());
    });
    return I.observe(u), () => I.disconnect();
  }, [d]), ie(() => () => S.current?.ticker.stop(), []), Z(() => {
    if (p) return;
    const u = setTimeout(() => N(null), d ? 0 : 120);
    return () => clearTimeout(u);
  }, [p, d]), y ? /* @__PURE__ */ n("div", { ref: w, className: o.cardLayer, "data-open": p || void 0, "aria-hidden": "true", children: /* @__PURE__ */ n("div", { ref: a, children: /* @__PURE__ */ n("div", { ref: c, className: o.card, children: /* @__PURE__ */ n("div", { ref: f, children: /* @__PURE__ */ n(fs, { model: s, bar: y }, y.id) }) }) }) }) : null;
}
const W = 44, le = 16, J = 6, _s = 30, gs = 0.5, $e = 5, xs = 1500, ae = 1e-6, et = (s) => J + s * W + (W - le) / 2, ys = (s) => J + s * W + W / 2, ks = (s, e) => Math.max(10, Math.ceil((Math.max(s, e) + 2) / 10) * 10);
function ws(s, e) {
  const r = Math.min(e.from, e.to), h = Math.max(e.from, e.to), d = et(r) + le;
  return {
    "--c": s.rows[h].color,
    top: `${d}px`,
    height: `${ys(h) - d + 0.75}px`,
    left: `calc(${e.x0} / var(--axis) * 100% - ${e.shape === "out" ? 0.75 : 0}px)`,
    width: `calc(${e.x1 - e.x0} / var(--axis) * 100% + 0.75px)`
  };
}
function vs(s, e) {
  const r = Math.min(e.from, e.to);
  return {
    "--c": s.rows[Math.max(e.from, e.to)].color,
    top: `${et(r) + le}px`,
    left: `calc(${e.at} / var(--axis) * 100%)`,
    "--delay": e.shape === "in" ? "260ms" : "0ms"
  };
}
function Ke(s, e) {
  const r = e > 0 ? s.work / e : 0;
  return [
    `${s.rows.length} agents`,
    F(e),
    r >= 1.05 ? `${r.toFixed(1)}x faster than sequential` : null,
    Qe(Ce(s, e).cost)
  ].filter((h) => h !== null);
}
const Ge = (s, e, r) => e < s.start ? s.start - e : e > Q(s, r) ? e - Q(s, r) : 0, Ns = It(function({ bar: e, name: r, state: h, failed: d, pressed: g, dim: M, tabStop: y, api: N }) {
  const p = e.end === null ? 99999 : e.end - e.start;
  return /* @__PURE__ */ n(
    "button",
    {
      ref: (w) => N.current.register(e.id, w),
      type: "button",
      className: o.span,
      "data-kind": e.kind,
      "data-state": h,
      "data-span-id": e.id,
      "data-failed": d || void 0,
      "data-dim": M || void 0,
      "aria-pressed": g,
      "aria-label": r,
      tabIndex: y ? 0 : -1,
      style: { "--s": e.start, "--d": p },
      onClick: () => N.current.pin(e),
      onKeyDown: (w) => N.current.key(e, w),
      onPointerEnter: (w) => w.pointerType === "mouse" && N.current.hover(e.id, !0),
      onPointerLeave: (w) => w.pointerType === "mouse" && N.current.hover(e.id, !1),
      onFocus: (w) => N.current.focus(e, w.currentTarget),
      onBlur: () => N.current.blur(e.id),
      children: d ? /* @__PURE__ */ n(Se, { className: o.spanIcon, strokeWidth: 2 }) : e.retry && h === "done" ? /* @__PURE__ */ n(qe, { className: o.spanIcon, strokeWidth: 2 }) : null
    }
  );
}), re = () => /* @__PURE__ */ n("span", { className: o.sep, "aria-hidden": "true", children: " ·" });
function Ie({ value: s, final: e }) {
  return /* @__PURE__ */ l("span", { className: o.count, children: [
    e !== void 0 && e.length !== s.length ? /* @__PURE__ */ n("span", { className: o.countSizer, "aria-hidden": "true", children: e }) : null,
    /* @__PURE__ */ n("span", { className: o.countValue, children: s })
  ] });
}
function Ps({
  run: s,
  autoPlay: e = !1,
  speed: r,
  defaultSpeed: h = 1,
  onSpeedChange: d,
  speeds: g = [1, 2],
  live: M = !1,
  onSpanSelect: y,
  onComplete: N,
  className: p,
  style: w
}) {
  const a = Xe(), c = we(() => Xt(s.agents, s.spans, s.handoffs ?? []), [s]), f = s.duration ?? c.end, B = Lt(), S = s.title ?? "Agent run", $ = v(null), u = v(null), I = v(null), x = v(null), O = v(null), L = v(/* @__PURE__ */ new Map()), [k, Y] = z(() => M ? { t: 0, phase: "live" } : e && !Rt() ? { t: 0, phase: "playing" } : { t: f, phase: "finished" }), [de, ee] = z(h), V = r ?? de, [he, K] = z(() => k.phase === "finished" ? `Run finished: ${Ke(c, f).join(", ")}` : ""), [tt, Le] = z(k.phase !== "finished"), [D, nt] = z(null), [st, ot] = z(null), [at, Re] = z(null), [rt, Ae] = z(null), [it, Pe] = z(0), [ct, lt] = z(!1), P = k.phase === "live" ? ks(c.end, k.t) : f, R = k.phase === "finished" ? f : k.t, T = k.phase === "finished", ue = k.phase === "playing" || k.phase === "live", dt = we(() => Ce(c, f), [c, f]), pe = Ke(c, f), E = v({ axis: P, summary: pe, onComplete: N, phase: k.phase });
  E.current = { axis: P, summary: pe, onComplete: N, phase: k.phase };
  const ze = v(-1 / 0), te = v(null), ht = (t) => {
    const i = u.current, _ = x.current, A = I.current;
    if (!i || !_ || !A || i.scrollWidth <= i.clientWidth + 1 || performance.now() - ze.current < xs) return;
    const C = _.getBoundingClientRect(), H = C.left - i.getBoundingClientRect().left + i.scrollLeft + t / E.current.axis * C.width, se = i.scrollLeft + A.offsetWidth + 12, j = i.scrollLeft + i.clientWidth - 24;
    let U = null;
    H > j ? U = H - i.clientWidth + 24 : H < se && (U = H - A.offsetWidth - 12), U !== null && (i.scrollLeft = Math.max(0, Math.min(U, i.scrollWidth - i.clientWidth)), te.current = i.scrollLeft);
  }, fe = v(null);
  fe.current || (fe.current = new nn(
    {
      frame: (t) => {
        x.current?.style.setProperty("--now", t.toFixed(3)), E.current.phase !== "paused" && ht(t);
      },
      sync: Y,
      ended: () => {
        K(`Run finished: ${E.current.summary.join(", ")}`), E.current.onComplete?.();
      }
    },
    k,
    f
  ));
  const m = fe.current;
  m.speed = V, ie(() => {
    x.current?.style.setProperty("--now", m.t.toFixed(3));
  }, [m]), Z(() => {
    m.duration !== f && (m.duration = f, m.phase === "finished" && m.finish());
  }, [m, f]), Z(() => {
    const t = $.current;
    if (!t) return;
    const i = new IntersectionObserver(([_]) => m.setVisible(_.isIntersecting));
    return i.observe(t), () => {
      i.disconnect(), m.dispose();
    };
  }, [m]);
  const Be = v(M);
  Z(() => {
    M ? m.follow(s.startedAt ?? Date.now() - m.t * 1e3) : Be.current && (m.duration = f, m.finish(), K(`Run finished: ${E.current.summary.join(", ")}`), E.current.onComplete?.()), Be.current = M;
  }, [M, m, s.startedAt, f]), Z(() => {
    const t = u.current;
    if (!t) return;
    const i = new ResizeObserver(() => Pe((_) => _ + 1));
    return i.observe(t), () => i.disconnect();
  }, []);
  const G = (t) => t.start <= R + ae, me = D ? c.byId.get(D) : void 0, q = we(() => me ? Zt(c, me) : null, [c, me]), ut = c.bars.find(G), pt = [D, rt].map((t) => t ? c.byId.get(t) : void 0).find((t) => t && G(t)) ?? ut, Fe = st ?? at ?? D, ne = Fe ? c.byId.get(Fe) : void 0, Te = () => K(`Paused at ${F(m.t)}`), _e = (t = V) => K(`Replaying at ${t}x`), ft = () => {
    Le(!0), m.phase === "playing" ? (m.pause(), Te()) : (m.play(), _e());
  }, mt = () => {
    Le(!0), m.restart(), _e();
  }, _t = (t) => {
    r === void 0 && ee(t), d?.(t), m.phase === "playing" && _e(t);
  }, ge = (t) => {
    m.seek(t), m.phase === "paused" && Te();
  }, be = (t) => {
    const i = x.current.getBoundingClientRect();
    return (t - i.left) / i.width * P;
  }, xe = v(!1), gt = (t) => {
    k.phase === "live" || t.pointerType === "mouse" && t.button !== 0 || (t.preventDefault(), t.currentTarget.setPointerCapture(t.pointerId), xe.current = !0, O.current?.focus({ preventScroll: !0 }), ge(be(t.clientX)));
  }, xt = (t) => {
    xe.current && ge(be(t.clientX));
  }, Oe = () => {
    xe.current = !1;
  }, yt = (t) => {
    const i = t.shiftKey ? $e : gs, _ = { ArrowLeft: -i, ArrowDown: -i, ArrowRight: i, ArrowUp: i, PageUp: $e, PageDown: -$e };
    let A = null;
    t.key in _ ? A = m.t + _[t.key] : t.key === "Home" ? A = 0 : t.key === "End" && (A = P), A !== null && (t.preventDefault(), ge(A));
  }, De = (t) => {
    nt(t?.id ?? null), y?.(t?.source ?? null);
  }, Ee = v(null);
  Ee.current = {
    register: (t, i) => {
      i ? L.current.set(t, i) : L.current.delete(t);
    },
    pin: (t) => De(D === t.id ? null : t),
    hover: (t, i) => ot((_) => i ? t : _ === t ? null : _),
    focus: (t, i) => {
      Ae(t.id), Re(i.matches(":focus-visible") ? t.id : null);
    },
    blur: (t) => Re((i) => i === t ? null : i),
    key: (t, i) => {
      const _ = c.rows[t.row].spans.filter(G), A = _.indexOf(t);
      let C;
      if (i.key === "ArrowLeft") C = _[A - 1];
      else if (i.key === "ArrowRight") C = _[A + 1];
      else if (i.key === "Home") C = _[0];
      else if (i.key === "End") C = _[_.length - 1];
      else if (i.key === "ArrowUp" || i.key === "ArrowDown") {
        const H = i.key === "ArrowUp" ? -1 : 1, se = (t.start + Q(t, R)) / 2;
        for (let j = t.row + H; j >= 0 && j < c.rows.length && !C; j += H)
          for (const U of c.rows[j].spans.filter(G)) (!C || Ge(U, se, R) < Ge(C, se, R)) && (C = U);
      } else return;
      i.preventDefault(), C && (Ae(C.id), L.current.get(C.id)?.focus());
    }
  };
  const kt = (t) => {
    t.key === "Escape" && D && (t.preventDefault(), De(null));
  }, wt = () => {
    const t = u.current;
    (te.current === null || Math.abs(t.scrollLeft - te.current) > 1) && (ze.current = performance.now()), te.current = null, lt(t.scrollLeft > 0), ne && Pe((i) => i + 1);
  }, { tokens: vt, cost: Nt } = Ce(c, R), ye = ue ? "Running" : R <= 0 ? "Ready" : "Paused", Mt = Qt(P), ke = [];
  for (let t = 0; t <= P + ae; t += Mt) ke.push(Number(t.toFixed(3)));
  const He = c.links.filter((t) => R >= t.at - ae), $t = c.bars.some((t) => t.failed), Ue = tt && !B;
  return /* @__PURE__ */ l(
    "section",
    {
      ref: $,
      className: p ? `${o.root} ${p}` : o.root,
      style: w,
      "aria-labelledby": `${a}-title`,
      onKeyDown: kt,
      children: [
        /* @__PURE__ */ l("div", { className: o.inner, children: [
          /* @__PURE__ */ l("header", { className: o.header, children: [
            /* @__PURE__ */ n("h3", { id: `${a}-title`, className: o.title, children: S }),
            /* @__PURE__ */ l("div", { className: o.status, children: [
              /* @__PURE__ */ l("p", { className: o.layer, "data-on": !T || void 0, "aria-hidden": T || void 0, children: [
                /* @__PURE__ */ l("span", { className: o.word, children: [
                  /* @__PURE__ */ n("span", { className: o.wordItem, "data-on": ye === "Running" || void 0, children: /* @__PURE__ */ n(St, { active: ue, display: "inline", children: "Running" }) }),
                  /* @__PURE__ */ n("span", { className: o.wordItem, "data-on": ye === "Paused" || void 0, children: "Paused" }),
                  /* @__PURE__ */ n("span", { className: o.wordItem, "data-on": ye === "Ready" || void 0, children: "Ready" })
                ] }),
                /* @__PURE__ */ n(re, {}),
                " ",
                /* @__PURE__ */ n("span", { className: o.part, children: /* @__PURE__ */ n(Ie, { value: F(R), final: T ? void 0 : F(P) }) }),
                /* @__PURE__ */ n(re, {}),
                " ",
                /* @__PURE__ */ l("span", { className: o.part, children: [
                  /* @__PURE__ */ n(Ie, { value: ce(vt), final: T ? void 0 : ce(dt.tokens) }),
                  " ",
                  /* @__PURE__ */ n("span", { className: o.unit, children: "tokens" })
                ] }),
                /* @__PURE__ */ n(re, {}),
                " ",
                /* @__PURE__ */ n("span", { className: o.part, children: /* @__PURE__ */ n(Ie, { value: Qe(Nt) }) }),
                ue ? /* @__PURE__ */ l("span", { className: o.srOnly, children: [
                  ", ",
                  qt(c, R),
                  " agents working"
                ] }) : null
              ] }),
              /* @__PURE__ */ l("p", { className: o.layer, "data-on": T || void 0, "aria-hidden": !T || void 0, children: [
                /* @__PURE__ */ n(Ht, { className: o.doneIcon }),
                /* @__PURE__ */ n("span", { className: o.srOnly, children: "Finished: " }),
                pe.map((t, i) => /* @__PURE__ */ l(Ct, { children: [
                  i ? /* @__PURE__ */ l(je, { children: [
                    /* @__PURE__ */ n(re, {}),
                    " "
                  ] }) : null,
                  /* @__PURE__ */ n("span", { className: o.part, children: t })
                ] }, t))
              ] })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { ref: u, className: o.scroller, "data-scrolled": ct || void 0, onScroll: wt, children: /* @__PURE__ */ l(
            "div",
            {
              className: o.body,
              style: {
                "--axis": P,
                "--rows-h": `${J + c.rows.length * W}px`,
                "--row": `${W}px`,
                "--bar": `${le}px`,
                "--pad": `${J}px`,
                "--axis-h": `${_s}px`
              },
              children: [
                /* @__PURE__ */ n("div", { ref: I, className: o.labels, children: c.rows.map((t) => {
                  const i = t.mark ?? Dt(t.model), _ = t.model ?? t.role;
                  return /* @__PURE__ */ l("div", { id: `${a}-row-${t.index}`, className: o.label, style: { "--c": t.color }, children: [
                    /* @__PURE__ */ n("span", { className: o.dot, "aria-hidden": "true" }),
                    /* @__PURE__ */ l("span", { className: o.labelText, children: [
                      /* @__PURE__ */ n("span", { className: o.name, children: t.name }),
                      _ ? /* @__PURE__ */ l("span", { className: o.model, children: [
                        i ? /* @__PURE__ */ n("span", { className: o.mark, "aria-hidden": "true", children: i }) : null,
                        /* @__PURE__ */ n("span", { className: o.modelName, children: _ })
                      ] }) : null
                    ] })
                  ] }, t.id);
                }) }),
                /* @__PURE__ */ n("div", { className: o.track, children: /* @__PURE__ */ l("div", { ref: x, className: o.plot, "data-path": q ? "" : void 0, children: [
                  /* @__PURE__ */ n("div", { className: o.grid, "aria-hidden": "true", children: ke.map((t) => /* @__PURE__ */ n("span", { className: o.gridline, style: { left: `calc(${t} / var(--axis) * 100%)` } }, t)) }),
                  /* @__PURE__ */ n("div", { className: o.links, "aria-hidden": "true", children: He.map((t) => /* @__PURE__ */ n(
                    "span",
                    {
                      className: o.link,
                      "data-shape": t.shape,
                      "data-dir": t.to > t.from ? "down" : "up",
                      "data-draw": Ue || void 0,
                      "data-hot": q?.links.has(t.index) || void 0,
                      style: ws(c, t)
                    },
                    t.index
                  )) }),
                  c.rows.map((t) => /* @__PURE__ */ n(
                    "div",
                    {
                      role: "group",
                      "aria-labelledby": `${a}-row-${t.index}`,
                      className: o.row,
                      style: { "--c": t.color, top: `${J + t.index * W}px` },
                      children: t.spans.filter(G).map((i) => {
                        const _ = i.end !== null && R >= i.end - ae;
                        return /* @__PURE__ */ n(
                          Ns,
                          {
                            bar: i,
                            name: Jt(t, i),
                            state: _ ? "done" : "active",
                            failed: i.failed && _,
                            pressed: D === i.id,
                            dim: !!q && !q.bars.has(i.id),
                            tabStop: pt === i,
                            api: Ee
                          },
                          i.id
                        );
                      })
                    },
                    t.id
                  )),
                  /* @__PURE__ */ n("div", { className: o.ports, "aria-hidden": "true", children: He.map((t) => /* @__PURE__ */ n(
                    "span",
                    {
                      className: o.port,
                      "data-draw": Ue || void 0,
                      "data-hot": q?.links.has(t.index) || void 0,
                      style: vs(c, t)
                    },
                    t.index
                  )) }),
                  /* @__PURE__ */ n("div", { className: o.playhead, "aria-hidden": "true", "data-settled": T || void 0 }),
                  /* @__PURE__ */ l("div", { className: o.axis, onPointerDown: gt, onPointerMove: xt, onPointerUp: Oe, onPointerCancel: Oe, children: [
                    ke.map((t) => /* @__PURE__ */ n("span", { className: o.tick, style: { left: `calc(${t} / var(--axis) * 100%)` }, "aria-hidden": "true", children: en(t) }, t)),
                    k.phase === "live" ? null : /* @__PURE__ */ n(
                      "span",
                      {
                        ref: O,
                        className: o.knob,
                        role: "slider",
                        tabIndex: 0,
                        "aria-label": "Run time",
                        "aria-valuemin": 0,
                        "aria-valuemax": Number(P.toFixed(1)),
                        "aria-valuenow": Number(R.toFixed(1)),
                        "aria-valuetext": `${F(R)} of ${F(P)}`,
                        onKeyDown: yt
                      }
                    )
                  ] })
                ] }) })
              ]
            }
          ) }),
          /* @__PURE__ */ l("footer", { className: o.footer, children: [
            k.phase === "live" ? null : /* @__PURE__ */ l("div", { className: o.controls, children: [
              /* @__PURE__ */ n(We, { size: "sm", variant: "secondary", "aria-label": k.phase === "playing" ? "Pause" : T ? "Replay" : "Play", onClick: ft, children: /* @__PURE__ */ l("span", { className: o.glyph, "data-playing": k.phase === "playing" || void 0, "aria-hidden": "true", children: [
                /* @__PURE__ */ n(Wt, { className: o.glyphPlay }),
                /* @__PURE__ */ n(Vt, { className: o.glyphPause })
              ] }) }),
              /* @__PURE__ */ n(We, { size: "sm", variant: "ghost", "aria-label": "Restart", onClick: mt, children: /* @__PURE__ */ n(Ut, { width: 16, height: 16 }) }),
              g.length > 1 ? /* @__PURE__ */ n(
                At,
                {
                  size: "sm",
                  label: "Playback speed",
                  options: g.map((t) => ({ value: String(t), label: `${t}x` })),
                  value: String(V),
                  onValueChange: (t) => _t(Number(t))
                }
              ) : null
            ] }),
            /* @__PURE__ */ l("ul", { className: o.legend, "aria-label": "Legend", children: [
              /* @__PURE__ */ l("li", { children: [
                /* @__PURE__ */ n("span", { className: o.swatch, "data-kind": "thinking", "aria-hidden": "true" }),
                "Thinking"
              ] }),
              /* @__PURE__ */ l("li", { children: [
                /* @__PURE__ */ n("span", { className: o.swatch, "data-kind": "tool", "aria-hidden": "true" }),
                "Tool call"
              ] }),
              /* @__PURE__ */ l("li", { children: [
                /* @__PURE__ */ n("span", { className: o.swatch, "data-kind": "waiting", "aria-hidden": "true" }),
                "Waiting"
              ] }),
              c.links.length ? /* @__PURE__ */ l("li", { children: [
                /* @__PURE__ */ n(Ze, { className: o.legendIcon }),
                "Handoff"
              ] }) : null,
              $t ? /* @__PURE__ */ l("li", { children: [
                /* @__PURE__ */ n(Se, { className: o.legendFailed }),
                "Failed"
              ] }) : null
            ] })
          ] })
        ] }),
        /* @__PURE__ */ n(
          ms,
          {
            model: c,
            bar: ne && G(ne) ? ne : null,
            axis: P,
            layoutKey: it,
            reduced: B,
            rootRef: $,
            plotRef: x
          }
        ),
        /* @__PURE__ */ n("p", { className: o.srOnly, "aria-live": "polite", children: he })
      ]
    }
  );
}
export {
  Ps as AgentTimeline
};
