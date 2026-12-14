import "./agent-timeline.css";
import "./pui-foundation.css";
import { jsx as n, jsxs as c, Fragment as Ge } from "react/jsx-runtime";
/* empty css                               */
import { useId as je, useState as A, useRef as x, useLayoutEffect as re, useEffect as q, memo as $t, useMemo as ve, Fragment as Mt } from "react";
import { IconButton as Ue } from "./button.js";
import { T as It } from "./chunks/text-shimmer-2YCom34d.js";
import { u as Ct, p as St } from "./chunks/use-reduced-motion-D6botKIT.js";
import { SegmentedControl as Lt } from "./segmented-control.js";
import { IconCircleX as Rt, IconRotateClockwise as Pt, IconCircleCheck as At, IconPlayerPlayFilled as Ft, IconPlayerPauseFilled as Bt, IconRotate as Tt, IconCornerDownRight as bt, IconCornerUpLeft as Ot } from "@tabler/icons-react";
import { T as Xe, S as we } from "./chunks/spring-D7E6BJgv.js";
const j = ({ children: s, ...e }) => /* @__PURE__ */ n("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", ...e, children: s }), Dt = () => /* @__PURE__ */ n(j, { style: { color: "#D97757" }, children: /* @__PURE__ */ n("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) }), Wt = () => /* @__PURE__ */ n(j, { children: /* @__PURE__ */ n("path", { d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" }) }), se = "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z";
function Et() {
  const s = je();
  return /* @__PURE__ */ c("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ n("path", { d: se, fill: "#3186FF" }),
    /* @__PURE__ */ n("path", { d: se, fill: `url(#${s}-0)` }),
    /* @__PURE__ */ n("path", { d: se, fill: `url(#${s}-1)` }),
    /* @__PURE__ */ n("path", { d: se, fill: `url(#${s}-2)` }),
    /* @__PURE__ */ c("defs", { children: [
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-0`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ n("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-1`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ n("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ n("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ c("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-2`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ n("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ n("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
const Ut = () => /* @__PURE__ */ n(j, { children: /* @__PURE__ */ n("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) }), Ht = () => /* @__PURE__ */ n(j, { style: { color: "rgb(66, 133, 244)" }, children: /* @__PURE__ */ n("path", { d: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" }) }), Vt = () => /* @__PURE__ */ n(j, { style: { color: "rgb(65, 105, 225)" }, children: /* @__PURE__ */ n("path", { d: "M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z" }) }), Kt = () => /* @__PURE__ */ n(j, { children: /* @__PURE__ */ n("path", { d: "M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" }) });
function Gt(s) {
  return s ? /claude/i.test(s) ? /* @__PURE__ */ n(Dt, {}) : /\bgpt|openai|\bo\d/i.test(s) ? /* @__PURE__ */ n(Wt, {}) : /gemini/i.test(s) ? /* @__PURE__ */ n(Et, {}) : null : null;
}
function jt(s) {
  const e = s.toLowerCase();
  return e.includes("github") ? /* @__PURE__ */ n(Ut, {}) : e.includes("web search") || e.includes("google") ? /* @__PURE__ */ n(Ht, {}) : e.includes("postgres") ? /* @__PURE__ */ n(Vt, {}) : e.includes("notion") ? /* @__PURE__ */ n(Kt, {}) : null;
}
const Xt = (s) => /* @__PURE__ */ n(At, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...s }), Ie = (s) => /* @__PURE__ */ n(Rt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...s }), Ye = (s) => /* @__PURE__ */ n(Pt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...s }), Yt = (s) => /* @__PURE__ */ n(Tt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...s }), qt = (s) => /* @__PURE__ */ n(Ft, { "aria-hidden": "true", ...s }), Zt = (s) => /* @__PURE__ */ n(Bt, { "aria-hidden": "true", ...s }), qe = (s) => /* @__PURE__ */ n(bt, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...s }), Jt = (s) => /* @__PURE__ */ n(Ot, { strokeWidth: "var(--pui-icon-stroke, 2)", "aria-hidden": "true", ...s }), Qt = 4;
function en(s, e) {
  return s.color ? s.color : e === 0 ? "var(--at-secondary)" : `var(--at-series-${(e - 1) % Qt + 1})`;
}
function tn(s, e, r) {
  const u = s.map((a, i) => ({
    id: a.id,
    index: i,
    name: a.name,
    model: a.model,
    role: a.role,
    color: en(a, i),
    mark: a.mark,
    price: a.price ?? 0,
    spans: []
  })), d = new Map(u.map((a) => [a.id, a]));
  for (const a of e) {
    const i = d.get(a.agentId);
    if (!i) continue;
    const f = typeof a.tool == "string" ? { name: a.tool, mark: void 0 } : a.tool;
    i.spans.push({
      id: a.id ?? "",
      row: i.index,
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
  for (const a of u) {
    a.spans.sort((i, f) => i.start - f.start);
    for (const i of a.spans)
      i.id || (i.id = `${a.id}-${g.length}`), g.push(i);
  }
  const z = (a, i) => a.start <= i && (a.end === null || i < a.end), k = [], N = [...r].sort((a, i) => a.at - i.at);
  for (const a of N) {
    const i = d.get(a.from), f = d.get(a.to);
    if (!i || !f || i === f) continue;
    const F = i.spans.find((h) => z(h, a.at)) ?? null, C = f.spans.find((h) => h.start >= a.at) ?? null;
    let $;
    if (F && C)
      $ = { index: k.length, from: i.index, to: f.index, at: a.at, label: a.label, shape: "out", x0: a.at, x1: C.start, source: F, target: C };
    else {
      const h = [...i.spans].reverse().find((y) => y.end !== null && y.end <= a.at) ?? null, M = f.spans.find((y) => z(y, a.at)) ?? C;
      $ = { index: k.length, from: i.index, to: f.index, at: a.at, label: a.label, shape: "in", x0: h?.end ?? a.at, x1: a.at, source: h, target: M };
    }
    k.push($), $.source?.links.push($), $.target?.links.push($);
  }
  const p = Math.max(0, ...g.map((a) => a.end ?? a.start), ...k.map((a) => a.at)), w = g.reduce((a, i) => a + (i.kind === "waiting" || i.end === null ? 0 : i.end - i.start), 0);
  return { rows: u, bars: g, byId: new Map(g.map((a) => [a.id, a])), links: k, end: p, work: w };
}
const J = (s, e) => s.end ?? Math.max(s.start, e), nn = (s, e) => {
  const r = J(s, e);
  return e <= s.start ? 0 : r <= s.start || e >= r ? 1 : (e - s.start) / (r - s.start);
};
function Me(s, e) {
  let r = 0, u = 0;
  for (const d of s.bars) {
    if (d.start > e) continue;
    const g = nn(d, e);
    r += d.tokens * g, u += (d.cost ?? d.tokens * s.rows[d.row].price / 1e6) * g;
  }
  return { tokens: r, cost: u };
}
function sn(s, e) {
  let r = 0;
  for (const u of s.rows) u.spans.some((d) => d.kind !== "waiting" && d.start <= e && e < J(d, e)) && r++;
  return r;
}
function on(s, e) {
  const r = /* @__PURE__ */ new Set([e.id]), u = /* @__PURE__ */ new Set(), d = (p) => {
    p && (u.add(p.index), p.source && r.add(p.source.id), p.target && r.add(p.target.id));
  };
  if (e.row === 0) {
    for (const p of e.links) d(p);
    return { bars: r, links: u };
  }
  const g = [...s.links].reverse().find((p) => p.to === e.row && p.target && p.target.start <= e.start), z = s.links.find((p) => p.from === e.row && p.source && (p.source.end ?? 1 / 0) >= (e.end ?? 1 / 0)), k = g?.target?.start ?? -1 / 0, N = z?.source?.start ?? 1 / 0;
  for (const p of s.rows[e.row].spans) p.start >= k && p.start <= N && r.add(p.id);
  return d(g), d(z), { bars: r, links: u };
}
const Ze = { thinking: "Thinking", tool: "Tool call", waiting: "Waiting" }, B = (s) => `${s.toFixed(1)}s`, le = (s) => Math.round(s).toLocaleString("en-US"), Je = (s) => `$${s.toFixed(2)}`;
function an(s, e) {
  const r = [s.name, Ze[e.kind], e.toolName, e.failed ? "failed" : void 0].filter(Boolean).join(", "), u = e.end === null ? `from ${B(e.start)}` : `${B(e.start)} to ${B(e.end)}`;
  return `${r}: ${e.label}, ${u}${e.tokens ? `, ${le(e.tokens)} tokens` : ""}`;
}
function rn(s) {
  for (const e of [0.5, 1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 1800, 3600]) if (s / e <= 6) return e;
  return 3600;
}
function ln(s) {
  if (s < 60) return `${Number(s.toFixed(1))}s`;
  const e = Math.floor(s / 60), r = Math.round(s % 60);
  return r ? `${e}m ${r}s` : `${e}m`;
}
const cn = 50;
class dn {
  constructor(e, r, u) {
    this.hooks = e, this.t = r.t, this.phase = r.phase, this.duration = u;
  }
  hooks;
  t;
  phase;
  speed = 1;
  duration;
  startedAt = 0;
  visible = !1;
  lastSync = -1 / 0;
  ticker = new Xe((e) => this.step(e));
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
    !e && r - this.lastSync < cn || (this.lastSync = r, this.hooks.sync(this.state));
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
      const u = this.phase;
      this.set(r, "finished"), u !== "finished" && this.hooks.ended();
      return;
    }
    this.set(r, this.phase === "finished" ? "paused" : this.phase);
  }
  dispose() {
    this.ticker.stop();
  }
}
const xe = 26.5, un = "_root_1fszl_1", hn = "_inner_1fszl_26", pn = "_header_1fszl_35", fn = "_title_1fszl_42", mn = "_status_1fszl_50", _n = "_layer_1fszl_56", gn = "_word_1fszl_75", yn = "_wordItem_1fszl_82", kn = "_sep_1fszl_94", vn = "_part_1fszl_98", wn = "_count_1fszl_103", xn = "_countSizer_1fszl_112", Nn = "_countValue_1fszl_113", zn = "_unit_1fszl_125", $n = "_doneIcon_1fszl_129", Mn = "_srOnly_1fszl_137", In = "_scroller_1fszl_147", Cn = "_body_1fszl_154", Sn = "_labels_1fszl_161", Ln = "_label_1fszl_161", Rn = "_dot_1fszl_187", Pn = "_labelText_1fszl_201", An = "_name_1fszl_205", Fn = "_model_1fszl_213", Bn = "_mark_1fszl_223", Tn = "_modelName_1fszl_237", bn = "_track_1fszl_243", On = "_plot_1fszl_248", Dn = "_grid_1fszl_254", Wn = "_gridline_1fszl_260", En = "_links_1fszl_269", Un = "_ports_1fszl_270", Hn = "_link_1fszl_269", Vn = "_port_1fszl_270", Kn = "_row_1fszl_356", Gn = "_span_1fszl_366", jn = "_spanIcon_1fszl_462", Xn = "_playhead_1fszl_476", Yn = "_axis_1fszl_494", qn = "_tick_1fszl_507", Zn = "_knob_1fszl_519", Jn = "_footer_1fszl_545", Qn = "_controls_1fszl_555", es = "_glyph_1fszl_561", ts = "_glyphPlay_1fszl_574", ns = "_glyphPause_1fszl_578", ss = "_legend_1fszl_588", os = "_swatch_1fszl_607", as = "_legendIcon_1fszl_627", rs = "_legendFailed_1fszl_628", ls = "_cardLayer_1fszl_643", is = "_card_1fszl_643", cs = "_cardBody_1fszl_675", ds = "_cardHead_1fszl_692", us = "_cardAgent_1fszl_699", hs = "_cardLabel_1fszl_704", ps = "_cardModel_1fszl_708", fs = "_cardMeta_1fszl_715", ms = "_cardTool_1fszl_725", _s = "_tabular_1fszl_735", gs = "_cardNote_1fszl_739", ys = "_cardFailed_1fszl_740", o = {
  root: un,
  inner: hn,
  header: pn,
  title: fn,
  status: mn,
  layer: _n,
  word: gn,
  wordItem: yn,
  sep: kn,
  part: vn,
  count: wn,
  countSizer: xn,
  countValue: Nn,
  unit: zn,
  doneIcon: $n,
  srOnly: Mn,
  scroller: In,
  body: Cn,
  labels: Sn,
  label: Ln,
  dot: Rn,
  labelText: Pn,
  name: An,
  model: Fn,
  mark: Bn,
  modelName: Tn,
  track: bn,
  plot: On,
  grid: Dn,
  gridline: Wn,
  links: En,
  ports: Un,
  link: Hn,
  port: Vn,
  row: Kn,
  span: Gn,
  spanIcon: jn,
  playhead: Xn,
  axis: Yn,
  tick: qn,
  knob: Zn,
  footer: Jn,
  controls: Qn,
  glyph: es,
  glyphPlay: ts,
  glyphPause: ns,
  legend: ss,
  swatch: os,
  legendIcon: as,
  legendFailed: rs,
  cardLayer: ls,
  card: is,
  cardBody: cs,
  cardHead: ds,
  cardAgent: us,
  cardLabel: hs,
  cardModel: ps,
  cardMeta: fs,
  cardTool: ms,
  tabular: _s,
  cardNote: gs,
  cardFailed: ys
}, Ne = 8, He = 8, ks = 12;
function vs(s, e) {
  if (!e.links.length) return null;
  if (e.links.length > 1) return { to: !1, text: `${e.links.length} handoffs during this span` };
  const r = e.links[0], u = r.source === e, d = s.rows[u ? r.to : r.from].name.toLowerCase();
  return { to: u, text: `${u ? "To" : "From"} ${d}${r.label ? `: ${r.label}` : ""}` };
}
function ws({ model: s, bar: e }) {
  const r = s.rows[e.row], u = (e.end ?? e.start) - e.start, d = vs(s, e), g = e.toolName ? e.toolMark ?? jt(e.toolName) : null;
  return /* @__PURE__ */ c("div", { className: o.cardBody, children: [
    /* @__PURE__ */ c("p", { className: o.cardHead, style: { "--c": r.color }, children: [
      /* @__PURE__ */ n("span", { className: o.dot }),
      /* @__PURE__ */ n("span", { className: o.cardAgent, children: r.name }),
      r.model || r.role ? /* @__PURE__ */ n("span", { className: o.cardModel, children: r.model ?? r.role }) : null
    ] }),
    /* @__PURE__ */ n("p", { className: o.cardLabel, children: e.label }),
    /* @__PURE__ */ c("p", { className: o.cardMeta, children: [
      e.toolName ? /* @__PURE__ */ c("span", { className: o.cardTool, children: [
        g ? /* @__PURE__ */ n("span", { className: o.mark, children: g }) : null,
        e.toolName
      ] }) : /* @__PURE__ */ n("span", { children: Ze[e.kind] }),
      /* @__PURE__ */ n("span", { className: o.sep, children: "·" }),
      /* @__PURE__ */ n("span", { className: o.tabular, children: B(u) }),
      e.tokens ? /* @__PURE__ */ c(Ge, { children: [
        /* @__PURE__ */ n("span", { className: o.sep, children: "·" }),
        /* @__PURE__ */ c("span", { className: o.tabular, children: [
          le(e.tokens),
          " tokens"
        ] })
      ] }) : null
    ] }),
    e.failed ? /* @__PURE__ */ c("p", { className: o.cardFailed, children: [
      /* @__PURE__ */ n(Ie, {}),
      /* @__PURE__ */ c("span", { children: [
        "Failed",
        e.detail ? `: ${e.detail}` : ""
      ] })
    ] }) : e.detail ? /* @__PURE__ */ c("p", { className: o.cardNote, children: [
      e.retry ? /* @__PURE__ */ n(Ye, {}) : null,
      /* @__PURE__ */ n("span", { children: e.detail })
    ] }) : null,
    d ? /* @__PURE__ */ c("p", { className: o.cardNote, children: [
      d.to ? /* @__PURE__ */ n(Jt, {}) : /* @__PURE__ */ n(qe, {}),
      /* @__PURE__ */ n("span", { children: d.text })
    ] }) : null
  ] });
}
function xs({ model: s, bar: e, axis: r, layoutKey: u, reduced: d, rootRef: g, plotRef: z }) {
  const [k, N] = A(e);
  e && e !== k && N(e);
  const p = !!e, w = x(null), a = x(null), i = x(null), f = x(null), F = x(!1), C = x(null);
  if (!C.current) {
    const h = new we(0, { omega: xe, eps: 0.1 }), M = new we(0, { omega: xe, eps: 0.1 }), y = new we(0, { omega: xe, eps: 0.1 }), b = new Xe((S) => (h.step(S), M.step(S), y.step(S), $(), !(h.resting && M.resting && y.resting)));
    C.current = { x: h, y: M, h: y, ticker: b };
  }
  const $ = () => {
    const h = C.current;
    w.current && (w.current.style.transform = `translateX(${h.x.x}px) translateY(${h.y.x}px)`), i.current && (i.current.style.height = `${h.h.x}px`);
  };
  return re(() => {
    const h = C.current, M = g.current, y = z.current, b = k && M?.querySelector(`[data-span-id="${CSS.escape(k.id)}"]`);
    if (!p || !k || !M || !y || !b || !f.current || !w.current) {
      F.current = !1;
      return;
    }
    const S = M.getBoundingClientRect(), v = y.getBoundingClientRect(), X = b.getBoundingClientRect(), ce = w.current.offsetWidth, Q = f.current.getBoundingClientRect().height, H = X.top - S.top - Ne - Q >= 0, de = Math.max(He, Math.min(v.left - S.left + k.start / r * v.width - ks, S.width - ce - He)), V = H ? X.top - S.top - Ne : X.bottom - S.top + Ne;
    a.current && (a.current.style.transform = H ? "translateY(-100%)" : "none"), h.x.target = de, h.y.target = V, h.h.target = Q, !F.current || d ? (h.x.snap(), h.y.snap(), h.h.snap(), h.ticker.stop(), $()) : h.ticker.kick(), F.current = !0;
  }, [p, k, r, u, d, g, z]), re(() => {
    const h = f.current;
    if (!h) return;
    const M = new ResizeObserver(() => {
      const y = C.current;
      F.current && (y.h.target = h.getBoundingClientRect().height, d ? (y.h.snap(), $()) : y.ticker.kick());
    });
    return M.observe(h), () => M.disconnect();
  }, [d]), re(() => () => C.current?.ticker.stop(), []), q(() => {
    if (p) return;
    const h = setTimeout(() => N(null), d ? 0 : 120);
    return () => clearTimeout(h);
  }, [p, d]), k ? /* @__PURE__ */ n("div", { ref: w, className: o.cardLayer, "data-open": p || void 0, "aria-hidden": "true", children: /* @__PURE__ */ n("div", { ref: a, children: /* @__PURE__ */ n("div", { ref: i, className: o.card, children: /* @__PURE__ */ n("div", { ref: f, children: /* @__PURE__ */ n(ws, { model: s, bar: k }, k.id) }) }) }) }) : null;
}
const U = 44, ie = 16, Z = 6, Ns = 30, zs = 0.5, ze = 5, $s = 1500, oe = 1e-6, Qe = (s) => Z + s * U + (U - ie) / 2, Ms = (s) => Z + s * U + U / 2, Is = (s, e) => Math.max(10, Math.ceil((Math.max(s, e) + 2) / 10) * 10);
function Cs(s, e) {
  const r = Math.min(e.from, e.to), u = Math.max(e.from, e.to), d = Qe(r) + ie;
  return {
    "--c": s.rows[u].color,
    top: `${d}px`,
    height: `${Ms(u) - d + 0.75}px`,
    left: `calc(${e.x0} / var(--axis) * 100% - ${e.shape === "out" ? 0.75 : 0}px)`,
    width: `calc(${e.x1 - e.x0} / var(--axis) * 100% + 0.75px)`
  };
}
function Ss(s, e) {
  const r = Math.min(e.from, e.to);
  return {
    "--c": s.rows[Math.max(e.from, e.to)].color,
    top: `${Qe(r) + ie}px`,
    left: `calc(${e.at} / var(--axis) * 100%)`,
    "--delay": e.shape === "in" ? "260ms" : "0ms"
  };
}
function Ve(s, e) {
  const r = e > 0 ? s.work / e : 0;
  return [
    `${s.rows.length} agents`,
    B(e),
    r >= 1.05 ? `${r.toFixed(1)}x faster than sequential` : null,
    Je(Me(s, e).cost)
  ].filter((u) => u !== null);
}
const Ke = (s, e, r) => e < s.start ? s.start - e : e > J(s, r) ? e - J(s, r) : 0, Ls = $t(function({ bar: e, name: r, state: u, failed: d, pressed: g, dim: z, tabStop: k, api: N }) {
  const p = e.end === null ? 99999 : e.end - e.start;
  return /* @__PURE__ */ n(
    "button",
    {
      ref: (w) => N.current.register(e.id, w),
      type: "button",
      className: o.span,
      "data-kind": e.kind,
      "data-state": u,
      "data-span-id": e.id,
      "data-failed": d || void 0,
      "data-dim": z || void 0,
      "aria-pressed": g,
      "aria-label": r,
      tabIndex: k ? 0 : -1,
      style: { "--s": e.start, "--d": p },
      onClick: () => N.current.pin(e),
      onKeyDown: (w) => N.current.key(e, w),
      onPointerEnter: (w) => w.pointerType === "mouse" && N.current.hover(e.id, !0),
      onPointerLeave: (w) => w.pointerType === "mouse" && N.current.hover(e.id, !1),
      onFocus: (w) => N.current.focus(e, w.currentTarget),
      onBlur: () => N.current.blur(e.id),
      children: d ? /* @__PURE__ */ n(Ie, { className: o.spanIcon, strokeWidth: 2 }) : e.retry && u === "done" ? /* @__PURE__ */ n(Ye, { className: o.spanIcon, strokeWidth: 2 }) : null
    }
  );
}), ae = () => /* @__PURE__ */ n("span", { className: o.sep, "aria-hidden": "true", children: " ·" });
function $e({ value: s, final: e }) {
  return /* @__PURE__ */ c("span", { className: o.count, children: [
    e !== void 0 && e.length !== s.length ? /* @__PURE__ */ n("span", { className: o.countSizer, "aria-hidden": "true", children: e }) : null,
    /* @__PURE__ */ n("span", { className: o.countValue, children: s })
  ] });
}
function Ws({
  run: s,
  autoPlay: e = !1,
  speed: r,
  defaultSpeed: u = 1,
  onSpeedChange: d,
  speeds: g = [1, 2],
  live: z = !1,
  onSpanSelect: k,
  onComplete: N,
  className: p,
  style: w
}) {
  const a = je(), i = ve(() => tn(s.agents, s.spans, s.handoffs ?? []), [s]), f = s.duration ?? i.end, F = Ct(), C = s.title ?? "Agent run", $ = x(null), h = x(null), M = x(null), y = x(null), b = x(null), S = x(/* @__PURE__ */ new Map()), [v, X] = A(() => z ? { t: 0, phase: "live" } : e && !St() ? { t: 0, phase: "playing" } : { t: f, phase: "finished" }), [ce, Q] = A(u), H = r ?? ce, [de, V] = A(() => v.phase === "finished" ? `Run finished: ${Ve(i, f).join(", ")}` : ""), [et, Ce] = A(v.phase !== "finished"), [O, tt] = A(null), [nt, st] = A(null), [ot, Se] = A(null), [at, Le] = A(null), [rt, Re] = A(0), [lt, it] = A(!1), P = v.phase === "live" ? Is(i.end, v.t) : f, L = v.phase === "finished" ? f : v.t, T = v.phase === "finished", ue = v.phase === "playing" || v.phase === "live", ct = ve(() => Me(i, f), [i, f]), he = Ve(i, f), D = x({ axis: P, summary: he, onComplete: N, phase: v.phase });
  D.current = { axis: P, summary: he, onComplete: N, phase: v.phase };
  const Pe = x(-1 / 0), ee = x(null), dt = (t) => {
    const l = h.current, _ = y.current, R = M.current;
    if (!l || !_ || !R || l.scrollWidth <= l.clientWidth + 1 || performance.now() - Pe.current < $s) return;
    const I = _.getBoundingClientRect(), W = I.left - l.getBoundingClientRect().left + l.scrollLeft + t / D.current.axis * I.width, ne = l.scrollLeft + R.offsetWidth + 12, G = l.scrollLeft + l.clientWidth - 24;
    let E = null;
    W > G ? E = W - l.clientWidth + 24 : W < ne && (E = W - R.offsetWidth - 12), E !== null && (l.scrollLeft = Math.max(0, Math.min(E, l.scrollWidth - l.clientWidth)), ee.current = l.scrollLeft);
  }, pe = x(null);
  pe.current || (pe.current = new dn(
    {
      frame: (t) => {
        y.current?.style.setProperty("--now", t.toFixed(3)), D.current.phase !== "paused" && dt(t);
      },
      sync: X,
      ended: () => {
        V(`Run finished: ${D.current.summary.join(", ")}`), D.current.onComplete?.();
      }
    },
    v,
    f
  ));
  const m = pe.current;
  m.speed = H, re(() => {
    y.current?.style.setProperty("--now", m.t.toFixed(3));
  }, [m]), q(() => {
    m.duration !== f && (m.duration = f, m.phase === "finished" && m.finish());
  }, [m, f]), q(() => {
    const t = $.current;
    if (!t) return;
    const l = new IntersectionObserver(([_]) => m.setVisible(_.isIntersecting));
    return l.observe(t), () => {
      l.disconnect(), m.dispose();
    };
  }, [m]);
  const Ae = x(z);
  q(() => {
    z ? m.follow(s.startedAt ?? Date.now() - m.t * 1e3) : Ae.current && (m.duration = f, m.finish(), V(`Run finished: ${D.current.summary.join(", ")}`), D.current.onComplete?.()), Ae.current = z;
  }, [z, m, s.startedAt, f]), q(() => {
    const t = h.current;
    if (!t) return;
    const l = new ResizeObserver(() => Re((_) => _ + 1));
    return l.observe(t), () => l.disconnect();
  }, []);
  const K = (t) => t.start <= L + oe, fe = O ? i.byId.get(O) : void 0, Y = ve(() => fe ? on(i, fe) : null, [i, fe]), ut = i.bars.find(K), ht = [O, at].map((t) => t ? i.byId.get(t) : void 0).find((t) => t && K(t)) ?? ut, Fe = nt ?? ot ?? O, te = Fe ? i.byId.get(Fe) : void 0, Be = () => V(`Paused at ${B(m.t)}`), me = (t = H) => V(`Replaying at ${t}x`), pt = () => {
    Ce(!0), m.phase === "playing" ? (m.pause(), Be()) : (m.play(), me());
  }, ft = () => {
    Ce(!0), m.restart(), me();
  }, mt = (t) => {
    r === void 0 && Q(t), d?.(t), m.phase === "playing" && me(t);
  }, _e = (t) => {
    m.seek(t), m.phase === "paused" && Be();
  }, Te = (t) => {
    const l = y.current.getBoundingClientRect();
    return (t - l.left) / l.width * P;
  }, ge = x(!1), _t = (t) => {
    v.phase === "live" || t.pointerType === "mouse" && t.button !== 0 || (t.preventDefault(), t.currentTarget.setPointerCapture(t.pointerId), ge.current = !0, b.current?.focus({ preventScroll: !0 }), _e(Te(t.clientX)));
  }, gt = (t) => {
    ge.current && _e(Te(t.clientX));
  }, be = () => {
    ge.current = !1;
  }, yt = (t) => {
    const l = t.shiftKey ? ze : zs, _ = { ArrowLeft: -l, ArrowDown: -l, ArrowRight: l, ArrowUp: l, PageUp: ze, PageDown: -ze };
    let R = null;
    t.key in _ ? R = m.t + _[t.key] : t.key === "Home" ? R = 0 : t.key === "End" && (R = P), R !== null && (t.preventDefault(), _e(R));
  }, Oe = (t) => {
    tt(t?.id ?? null), k?.(t?.source ?? null);
  }, De = x(null);
  De.current = {
    register: (t, l) => {
      l ? S.current.set(t, l) : S.current.delete(t);
    },
    pin: (t) => Oe(O === t.id ? null : t),
    hover: (t, l) => st((_) => l ? t : _ === t ? null : _),
    focus: (t, l) => {
      Le(t.id), Se(l.matches(":focus-visible") ? t.id : null);
    },
    blur: (t) => Se((l) => l === t ? null : l),
    key: (t, l) => {
      const _ = i.rows[t.row].spans.filter(K), R = _.indexOf(t);
      let I;
      if (l.key === "ArrowLeft") I = _[R - 1];
      else if (l.key === "ArrowRight") I = _[R + 1];
      else if (l.key === "Home") I = _[0];
      else if (l.key === "End") I = _[_.length - 1];
      else if (l.key === "ArrowUp" || l.key === "ArrowDown") {
        const W = l.key === "ArrowUp" ? -1 : 1, ne = (t.start + J(t, L)) / 2;
        for (let G = t.row + W; G >= 0 && G < i.rows.length && !I; G += W)
          for (const E of i.rows[G].spans.filter(K)) (!I || Ke(E, ne, L) < Ke(I, ne, L)) && (I = E);
      } else return;
      l.preventDefault(), I && (Le(I.id), S.current.get(I.id)?.focus());
    }
  };
  const kt = (t) => {
    t.key === "Escape" && O && (t.preventDefault(), Oe(null));
  }, vt = () => {
    const t = h.current;
    (ee.current === null || Math.abs(t.scrollLeft - ee.current) > 1) && (Pe.current = performance.now()), ee.current = null, it(t.scrollLeft > 0), te && Re((l) => l + 1);
  }, { tokens: wt, cost: xt } = Me(i, L), ye = ue ? "Running" : L <= 0 ? "Ready" : "Paused", Nt = rn(P), ke = [];
  for (let t = 0; t <= P + oe; t += Nt) ke.push(Number(t.toFixed(3)));
  const We = i.links.filter((t) => L >= t.at - oe), zt = i.bars.some((t) => t.failed), Ee = et && !F;
  return /* @__PURE__ */ c(
    "section",
    {
      ref: $,
      className: p ? `${o.root} ${p}` : o.root,
      style: w,
      "aria-labelledby": `${a}-title`,
      onKeyDown: kt,
      children: [
        /* @__PURE__ */ c("div", { className: o.inner, children: [
          /* @__PURE__ */ c("header", { className: o.header, children: [
            /* @__PURE__ */ n("h3", { id: `${a}-title`, className: o.title, children: C }),
            /* @__PURE__ */ c("div", { className: o.status, children: [
              /* @__PURE__ */ c("p", { className: o.layer, "data-on": !T || void 0, "aria-hidden": T || void 0, children: [
                /* @__PURE__ */ c("span", { className: o.word, children: [
                  /* @__PURE__ */ n("span", { className: o.wordItem, "data-on": ye === "Running" || void 0, children: /* @__PURE__ */ n(It, { active: ue, display: "inline", children: "Running" }) }),
                  /* @__PURE__ */ n("span", { className: o.wordItem, "data-on": ye === "Paused" || void 0, children: "Paused" }),
                  /* @__PURE__ */ n("span", { className: o.wordItem, "data-on": ye === "Ready" || void 0, children: "Ready" })
                ] }),
                /* @__PURE__ */ n(ae, {}),
                " ",
                /* @__PURE__ */ n("span", { className: o.part, children: /* @__PURE__ */ n($e, { value: B(L), final: T ? void 0 : B(P) }) }),
                /* @__PURE__ */ n(ae, {}),
                " ",
                /* @__PURE__ */ c("span", { className: o.part, children: [
                  /* @__PURE__ */ n($e, { value: le(wt), final: T ? void 0 : le(ct.tokens) }),
                  " ",
                  /* @__PURE__ */ n("span", { className: o.unit, children: "tokens" })
                ] }),
                /* @__PURE__ */ n(ae, {}),
                " ",
                /* @__PURE__ */ n("span", { className: o.part, children: /* @__PURE__ */ n($e, { value: Je(xt) }) }),
                ue ? /* @__PURE__ */ c("span", { className: o.srOnly, children: [
                  ", ",
                  sn(i, L),
                  " agents working"
                ] }) : null
              ] }),
              /* @__PURE__ */ c("p", { className: o.layer, "data-on": T || void 0, "aria-hidden": !T || void 0, children: [
                /* @__PURE__ */ n(Xt, { className: o.doneIcon }),
                /* @__PURE__ */ n("span", { className: o.srOnly, children: "Finished: " }),
                he.map((t, l) => /* @__PURE__ */ c(Mt, { children: [
                  l ? /* @__PURE__ */ c(Ge, { children: [
                    /* @__PURE__ */ n(ae, {}),
                    " "
                  ] }) : null,
                  /* @__PURE__ */ n("span", { className: o.part, children: t })
                ] }, t))
              ] })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { ref: h, className: o.scroller, "data-scrolled": lt || void 0, onScroll: vt, children: /* @__PURE__ */ c(
            "div",
            {
              className: o.body,
              style: {
                "--axis": P,
                "--rows-h": `${Z + i.rows.length * U}px`,
                "--row": `${U}px`,
                "--bar": `${ie}px`,
                "--pad": `${Z}px`,
                "--axis-h": `${Ns}px`
              },
              children: [
                /* @__PURE__ */ n("div", { ref: M, className: o.labels, children: i.rows.map((t) => {
                  const l = t.mark ?? Gt(t.model), _ = t.model ?? t.role;
                  return /* @__PURE__ */ c("div", { id: `${a}-row-${t.index}`, className: o.label, style: { "--c": t.color }, children: [
                    /* @__PURE__ */ n("span", { className: o.dot, "aria-hidden": "true" }),
                    /* @__PURE__ */ c("span", { className: o.labelText, children: [
                      /* @__PURE__ */ n("span", { className: o.name, children: t.name }),
                      _ ? /* @__PURE__ */ c("span", { className: o.model, children: [
                        l ? /* @__PURE__ */ n("span", { className: o.mark, "aria-hidden": "true", children: l }) : null,
                        /* @__PURE__ */ n("span", { className: o.modelName, children: _ })
                      ] }) : null
                    ] })
                  ] }, t.id);
                }) }),
                /* @__PURE__ */ n("div", { className: o.track, children: /* @__PURE__ */ c("div", { ref: y, className: o.plot, "data-path": Y ? "" : void 0, children: [
                  /* @__PURE__ */ n("div", { className: o.grid, "aria-hidden": "true", children: ke.map((t) => /* @__PURE__ */ n("span", { className: o.gridline, style: { left: `calc(${t} / var(--axis) * 100%)` } }, t)) }),
                  /* @__PURE__ */ n("div", { className: o.links, "aria-hidden": "true", children: We.map((t) => /* @__PURE__ */ n(
                    "span",
                    {
                      className: o.link,
                      "data-shape": t.shape,
                      "data-dir": t.to > t.from ? "down" : "up",
                      "data-draw": Ee || void 0,
                      "data-hot": Y?.links.has(t.index) || void 0,
                      style: Cs(i, t)
                    },
                    t.index
                  )) }),
                  i.rows.map((t) => /* @__PURE__ */ n(
                    "div",
                    {
                      role: "group",
                      "aria-labelledby": `${a}-row-${t.index}`,
                      className: o.row,
                      style: { "--c": t.color, top: `${Z + t.index * U}px` },
                      children: t.spans.filter(K).map((l) => {
                        const _ = l.end !== null && L >= l.end - oe;
                        return /* @__PURE__ */ n(
                          Ls,
                          {
                            bar: l,
                            name: an(t, l),
                            state: _ ? "done" : "active",
                            failed: l.failed && _,
                            pressed: O === l.id,
                            dim: !!Y && !Y.bars.has(l.id),
                            tabStop: ht === l,
                            api: De
                          },
                          l.id
                        );
                      })
                    },
                    t.id
                  )),
                  /* @__PURE__ */ n("div", { className: o.ports, "aria-hidden": "true", children: We.map((t) => /* @__PURE__ */ n(
                    "span",
                    {
                      className: o.port,
                      "data-draw": Ee || void 0,
                      "data-hot": Y?.links.has(t.index) || void 0,
                      style: Ss(i, t)
                    },
                    t.index
                  )) }),
                  /* @__PURE__ */ n("div", { className: o.playhead, "aria-hidden": "true", "data-settled": T || void 0 }),
                  /* @__PURE__ */ c("div", { className: o.axis, onPointerDown: _t, onPointerMove: gt, onPointerUp: be, onPointerCancel: be, children: [
                    ke.map((t) => /* @__PURE__ */ n("span", { className: o.tick, style: { left: `calc(${t} / var(--axis) * 100%)` }, "aria-hidden": "true", children: ln(t) }, t)),
                    v.phase === "live" ? null : /* @__PURE__ */ n(
                      "span",
                      {
                        ref: b,
                        className: o.knob,
                        role: "slider",
                        tabIndex: 0,
                        "aria-label": "Run time",
                        "aria-valuemin": 0,
                        "aria-valuemax": Number(P.toFixed(1)),
                        "aria-valuenow": Number(L.toFixed(1)),
                        "aria-valuetext": `${B(L)} of ${B(P)}`,
                        onKeyDown: yt
                      }
                    )
                  ] })
                ] }) })
              ]
            }
          ) }),
          /* @__PURE__ */ c("footer", { className: o.footer, children: [
            v.phase === "live" ? null : /* @__PURE__ */ c("div", { className: o.controls, children: [
              /* @__PURE__ */ n(Ue, { size: "sm", variant: "secondary", "aria-label": v.phase === "playing" ? "Pause" : T ? "Replay" : "Play", onClick: pt, children: /* @__PURE__ */ c("span", { className: o.glyph, "data-playing": v.phase === "playing" || void 0, "aria-hidden": "true", children: [
                /* @__PURE__ */ n(qt, { className: o.glyphPlay }),
                /* @__PURE__ */ n(Zt, { className: o.glyphPause })
              ] }) }),
              /* @__PURE__ */ n(Ue, { size: "sm", variant: "ghost", "aria-label": "Restart", onClick: ft, children: /* @__PURE__ */ n(Yt, { width: 16, height: 16 }) }),
              g.length > 1 ? /* @__PURE__ */ n(
                Lt,
                {
                  size: "sm",
                  label: "Playback speed",
                  options: g.map((t) => ({ value: String(t), label: `${t}x` })),
                  value: String(H),
                  onValueChange: (t) => mt(Number(t))
                }
              ) : null
            ] }),
            /* @__PURE__ */ c("ul", { className: o.legend, "aria-label": "Legend", children: [
              /* @__PURE__ */ c("li", { children: [
                /* @__PURE__ */ n("span", { className: o.swatch, "data-kind": "thinking", "aria-hidden": "true" }),
                "Thinking"
              ] }),
              /* @__PURE__ */ c("li", { children: [
                /* @__PURE__ */ n("span", { className: o.swatch, "data-kind": "tool", "aria-hidden": "true" }),
                "Tool call"
              ] }),
              /* @__PURE__ */ c("li", { children: [
                /* @__PURE__ */ n("span", { className: o.swatch, "data-kind": "waiting", "aria-hidden": "true" }),
                "Waiting"
              ] }),
              i.links.length ? /* @__PURE__ */ c("li", { children: [
                /* @__PURE__ */ n(qe, { className: o.legendIcon }),
                "Handoff"
              ] }) : null,
              zt ? /* @__PURE__ */ c("li", { children: [
                /* @__PURE__ */ n(Ie, { className: o.legendFailed }),
                "Failed"
              ] }) : null
            ] })
          ] })
        ] }),
        /* @__PURE__ */ n(
          xs,
          {
            model: i,
            bar: te && K(te) ? te : null,
            axis: P,
            layoutKey: rt,
            reduced: F,
            rootRef: $,
            plotRef: y
          }
        ),
        /* @__PURE__ */ n("p", { className: o.srOnly, "aria-live": "polite", children: de })
      ]
    }
  );
}
export {
  Ws as AgentTimeline
};
