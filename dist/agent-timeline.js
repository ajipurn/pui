import "./agent-timeline.css";
import { jsx as t, jsxs as h, Fragment as at } from "react/jsx-runtime";
import { useId as Ae, useState as A, useEffect as G, useRef as I, useLayoutEffect as Q, memo as Et, useMemo as $e, Fragment as Wt } from "react";
const Ht = "_button_1te3l_2", Ut = "_secondary_1te3l_35", Gt = "_ghost_1te3l_41", Qe = {
  button: Ht,
  secondary: Ut,
  ghost: Gt
};
function Ye({ variant: s, className: e, children: a, ref: c, ...d }) {
  return /* @__PURE__ */ t("button", { ref: c, type: "button", className: [Qe.button, Qe[s], e].filter(Boolean).join(" "), ...d, children: a });
}
const Y = ({ children: s, ...e }) => /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", ...e, children: s }), Vt = () => /* @__PURE__ */ t(Y, { style: { color: "#D97757" }, children: /* @__PURE__ */ t("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) }), qt = () => /* @__PURE__ */ t(Y, { children: /* @__PURE__ */ t("path", { d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" }) }), he = "M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z";
function Kt() {
  const s = Ae();
  return /* @__PURE__ */ h("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ t("path", { d: he, fill: "#3186FF" }),
    /* @__PURE__ */ t("path", { d: he, fill: `url(#${s}-0)` }),
    /* @__PURE__ */ t("path", { d: he, fill: `url(#${s}-1)` }),
    /* @__PURE__ */ t("path", { d: he, fill: `url(#${s}-2)` }),
    /* @__PURE__ */ h("defs", { children: [
      /* @__PURE__ */ h("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-0`, x1: "7", x2: "11", y1: "15.5", y2: "12", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#08B962" }),
        /* @__PURE__ */ t("stop", { offset: "1", stopColor: "#08B962", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ h("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-1`, x1: "8", x2: "11.5", y1: "5.5", y2: "11", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#F94543" }),
        /* @__PURE__ */ t("stop", { offset: "1", stopColor: "#F94543", stopOpacity: "0" })
      ] }),
      /* @__PURE__ */ h("linearGradient", { gradientUnits: "userSpaceOnUse", id: `${s}-2`, x1: "3.5", x2: "17.5", y1: "13.5", y2: "12", children: [
        /* @__PURE__ */ t("stop", { stopColor: "#FABC12" }),
        /* @__PURE__ */ t("stop", { offset: ".46", stopColor: "#FABC12", stopOpacity: "0" })
      ] })
    ] })
  ] });
}
const jt = () => /* @__PURE__ */ t(Y, { children: /* @__PURE__ */ t("path", { d: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" }) }), Xt = () => /* @__PURE__ */ t(Y, { style: { color: "rgb(66, 133, 244)" }, children: /* @__PURE__ */ t("path", { d: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" }) }), Qt = () => /* @__PURE__ */ t(Y, { style: { color: "rgb(65, 105, 225)" }, children: /* @__PURE__ */ t("path", { d: "M23.5594 14.7228a.5269.5269 0 0 0-.0563-.1191c-.139-.2632-.4768-.3418-1.0074-.2321-1.6533.3411-2.2935.1312-2.5256-.0191 1.342-2.0482 2.445-4.522 3.0411-6.8297.2714-1.0507.7982-3.5237.1222-4.7316a1.5641 1.5641 0 0 0-.1509-.235C21.6931.9086 19.8007.0248 17.5099.0005c-1.4947-.0158-2.7705.3461-3.1161.4794a9.449 9.449 0 0 0-.5159-.0816 8.044 8.044 0 0 0-1.3114-.1278c-1.1822-.0184-2.2038.2642-3.0498.8406-.8573-.3211-4.7888-1.645-7.2219.0788C.9359 2.1526.3086 3.8733.4302 6.3043c.0409.818.5069 3.334 1.2423 5.7436.4598 1.5065.9387 2.7019 1.4334 3.582.553.9942 1.1259 1.5933 1.7143 1.7895.4474.1491 1.1327.1441 1.8581-.7279.8012-.9635 1.5903-1.8258 1.9446-2.2069.4351.2355.9064.3625 1.39.3772a.0569.0569 0 0 0 .0004.0041 11.0312 11.0312 0 0 0-.2472.3054c-.3389.4302-.4094.5197-1.5002.7443-.3102.064-1.1344.2339-1.1464.8115-.0025.1224.0329.2309.0919.3268.2269.4231.9216.6097 1.015.6331 1.3345.3335 2.5044.092 3.3714-.6787-.017 2.231.0775 4.4174.3454 5.0874.2212.5529.7618 1.9045 2.4692 1.9043.2505 0 .5263-.0291.8296-.0941 1.7819-.3821 2.5557-1.1696 2.855-2.9059.1503-.8707.4016-2.8753.5388-4.1012.0169-.0703.0357-.1207.057-.1362.0007-.0005.0697-.0471.4272.0307a.3673.3673 0 0 0 .0443.0068l.2539.0223.0149.001c.8468.0384 1.9114-.1426 2.5312-.4308.6438-.2988 1.8057-1.0323 1.5951-1.6698zM2.371 11.8765c-.7435-2.4358-1.1779-4.8851-1.2123-5.5719-.1086-2.1714.4171-3.6829 1.5623-4.4927 1.8367-1.2986 4.8398-.5408 6.108-.13-.0032.0032-.0066.0061-.0098.0094-2.0238 2.044-1.9758 5.536-1.9708 5.7495-.0002.0823.0066.1989.0162.3593.0348.5873.0996 1.6804-.0735 2.9184-.1609 1.1504.1937 2.2764.9728 3.0892.0806.0841.1648.1631.2518.2374-.3468.3714-1.1004 1.1926-1.9025 2.1576-.5677.6825-.9597.5517-1.0886.5087-.3919-.1307-.813-.5871-1.2381-1.3223-.4796-.839-.9635-2.0317-1.4155-3.5126zm6.0072 5.0871c-.1711-.0428-.3271-.1132-.4322-.1772.0889-.0394.2374-.0902.4833-.1409 1.2833-.2641 1.4815-.4506 1.9143-1.0002.0992-.126.2116-.2687.3673-.4426a.3549.3549 0 0 0 .0737-.1298c.1708-.1513.2724-.1099.4369-.0417.156.0646.3078.26.3695.4752.0291.1016.0619.2945-.0452.4444-.9043 1.2658-2.2216 1.2494-3.1676 1.0128zm2.094-3.988-.0525.141c-.133.3566-.2567.6881-.3334 1.003-.6674-.0021-1.3168-.2872-1.8105-.8024-.6279-.6551-.9131-1.5664-.7825-2.5004.1828-1.3079.1153-2.4468.079-3.0586-.005-.0857-.0095-.1607-.0122-.2199.2957-.2621 1.6659-.9962 2.6429-.7724.4459.1022.7176.4057.8305.928.5846 2.7038.0774 3.8307-.3302 4.7363-.084.1866-.1633.3629-.2311.5454zm7.3637 4.5725c-.0169.1768-.0358.376-.0618.5959l-.146.4383a.3547.3547 0 0 0-.0182.1077c-.0059.4747-.054.6489-.115.8693-.0634.2292-.1353.4891-.1794 1.0575-.11 1.4143-.8782 2.2267-2.4172 2.5565-1.5155.3251-1.7843-.4968-2.0212-1.2217a6.5824 6.5824 0 0 0-.0769-.2266c-.2154-.5858-.1911-1.4119-.1574-2.5551.0165-.5612-.0249-1.9013-.3302-2.6462.0044-.2932.0106-.5909.019-.8918a.3529.3529 0 0 0-.0153-.1126 1.4927 1.4927 0 0 0-.0439-.208c-.1226-.4283-.4213-.7866-.7797-.9351-.1424-.059-.4038-.1672-.7178-.0869.067-.276.1831-.5875.309-.9249l.0529-.142c.0595-.16.134-.3257.213-.5012.4265-.9476 1.0106-2.2453.3766-5.1772-.2374-1.0981-1.0304-1.6343-2.2324-1.5098-.7207.0746-1.3799.3654-1.7088.5321a5.6716 5.6716 0 0 0-.1958.1041c.0918-1.1064.4386-3.1741 1.7357-4.4823a4.0306 4.0306 0 0 1 .3033-.276.3532.3532 0 0 0 .1447-.0644c.7524-.5706 1.6945-.8506 2.802-.8325.4091.0067.8017.0339 1.1742.081 1.939.3544 3.2439 1.4468 4.0359 2.3827.8143.9623 1.2552 1.9315 1.4312 2.4543-1.3232-.1346-2.2234.1268-2.6797.779-.9926 1.4189.543 4.1729 1.2811 5.4964.1353.2426.2522.4522.2889.5413.2403.5825.5515.9713.7787 1.2552.0696.087.1372.1714.1885.245-.4008.1155-1.1208.3825-1.0552 1.717-.0123.1563-.0423.4469-.0834.8148-.0461.2077-.0702.4603-.0994.7662zm.8905-1.6211c-.0405-.8316.2691-.9185.5967-1.0105a2.8566 2.8566 0 0 0 .135-.0406 1.202 1.202 0 0 0 .1342.103c.5703.3765 1.5823.4213 3.0068.1344-.2016.1769-.5189.3994-.9533.6011-.4098.1903-1.0957.333-1.7473.3636-.7197.0336-1.0859-.0807-1.1721-.151zm.5695-9.2712c-.0059.3508-.0542.6692-.1054 1.0017-.055.3576-.112.7274-.1264 1.1762-.0142.4368.0404.8909.0932 1.3301.1066.887.216 1.8003-.2075 2.7014a3.5272 3.5272 0 0 1-.1876-.3856c-.0527-.1276-.1669-.3326-.3251-.6162-.6156-1.1041-2.0574-3.6896-1.3193-4.7446.3795-.5427 1.3408-.5661 2.1781-.463zm.2284 7.0137a12.3762 12.3762 0 0 0-.0853-.1074l-.0355-.0444c.7262-1.1995.5842-2.3862.4578-3.4385-.0519-.4318-.1009-.8396-.0885-1.2226.0129-.4061.0666-.7543.1185-1.0911.0639-.415.1288-.8443.1109-1.3505.0134-.0531.0188-.1158.0118-.1902-.0457-.4855-.5999-1.938-1.7294-3.253-.6076-.7073-1.4896-1.4972-2.6889-2.0395.5251-.1066 1.2328-.2035 2.0244-.1859 2.0515.0456 3.6746.8135 4.8242 2.2824a.908.908 0 0 1 .0667.1002c.7231 1.3556-.2762 6.2751-2.9867 10.5405zm-8.8166-6.1162c-.025.1794-.3089.4225-.6211.4225a.5821.5821 0 0 1-.0809-.0056c-.1873-.026-.3765-.144-.5059-.3156-.0458-.0605-.1203-.178-.1055-.2844.0055-.0401.0261-.0985.0925-.1488.1182-.0894.3518-.1226.6096-.0867.3163.0441.6426.1938.6113.4186zm7.9305-.4114c.0111.0792-.049.201-.1531.3102-.0683.0717-.212.1961-.4079.2232a.5456.5456 0 0 1-.075.0052c-.2935 0-.5414-.2344-.5607-.3717-.024-.1765.2641-.3106.5611-.352.297-.0414.6111.0088.6356.1851z" }) }), Yt = () => /* @__PURE__ */ t(Y, { children: /* @__PURE__ */ t("path", { d: "M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z" }) });
function Zt(s) {
  return s ? /claude/i.test(s) ? /* @__PURE__ */ t(Vt, {}) : /\bgpt|openai|\bo\d/i.test(s) ? /* @__PURE__ */ t(qt, {}) : /gemini/i.test(s) ? /* @__PURE__ */ t(Kt, {}) : null : null;
}
function Jt(s) {
  const e = s.toLowerCase();
  return e.includes("github") ? /* @__PURE__ */ t(jt, {}) : e.includes("web search") || e.includes("google") ? /* @__PURE__ */ t(Xt, {}) : e.includes("postgres") ? /* @__PURE__ */ t(Qt, {}) : e.includes("notion") ? /* @__PURE__ */ t(Yt, {}) : null;
}
const D = ({ children: s, strokeWidth: e = 1.75, fill: a = "none", ...c }) => /* @__PURE__ */ t("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: a, stroke: "currentColor", strokeWidth: e, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", ...c, children: s }), en = (s) => /* @__PURE__ */ h(D, { ...s, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "m16 9-5.5 5.5L8 12" })
] }), Fe = (s) => /* @__PURE__ */ h(D, { ...s, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "m15 9-6 6" }),
  /* @__PURE__ */ t("path", { d: "m9 9 6 6" })
] }), rt = (s) => /* @__PURE__ */ h(D, { ...s, children: [
  /* @__PURE__ */ t("path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" }),
  /* @__PURE__ */ t("path", { d: "M21 3v5h-5" })
] }), tn = (s) => /* @__PURE__ */ h(D, { ...s, children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), nn = (s) => /* @__PURE__ */ t(D, { fill: "currentColor", ...s, children: /* @__PURE__ */ t("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), sn = (s) => /* @__PURE__ */ h(D, { fill: "currentColor", ...s, children: [
  /* @__PURE__ */ t("rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }),
  /* @__PURE__ */ t("rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" })
] }), ot = (s) => /* @__PURE__ */ h(D, { ...s, children: [
  /* @__PURE__ */ t("path", { d: "m15 10 5 5-5 5" }),
  /* @__PURE__ */ t("path", { d: "M4 4v7a4 4 0 0 0 4 4h12" })
] }), an = (s) => /* @__PURE__ */ h(D, { ...s, children: [
  /* @__PURE__ */ t("path", { d: "M20 20v-7a4 4 0 0 0-4-4H4" }),
  /* @__PURE__ */ t("path", { d: "M9 14 4 9l5-5" })
] }), rn = 4;
function on(s, e) {
  return s.color ? s.color : e === 0 ? "var(--at-secondary)" : `var(--at-series-${(e - 1) % rn + 1})`;
}
function ln(s, e, a) {
  const c = s.map((l, f) => ({
    id: l.id,
    index: f,
    name: l.name,
    model: l.model,
    role: l.role,
    color: on(l, f),
    mark: l.mark,
    price: l.price ?? 0,
    spans: []
  })), d = new Map(c.map((l) => [l.id, l]));
  for (const l of e) {
    const f = d.get(l.agentId);
    if (!f) continue;
    const v = typeof l.tool == "string" ? { name: l.tool, mark: void 0 } : l.tool;
    f.spans.push({
      id: l.id ?? "",
      row: f.index,
      kind: l.kind,
      start: l.start,
      end: l.end ?? null,
      label: l.label,
      detail: l.detail,
      toolName: v?.name,
      toolMark: v?.mark,
      tokens: l.tokens ?? 0,
      cost: l.cost,
      failed: l.status === "failed",
      retry: !!l.retry,
      links: [],
      source: l
    });
  }
  const k = [];
  for (const l of c) {
    l.spans.sort((f, v) => f.start - v.start);
    for (const f of l.spans)
      f.id || (f.id = `${l.id}-${k.length}`), k.push(f);
  }
  const $ = (l, f) => l.start <= f && (l.end === null || f < l.end), y = [], b = [...a].sort((l, f) => l.at - f.at);
  for (const l of b) {
    const f = d.get(l.from), v = d.get(l.to);
    if (!f || !v || f === v) continue;
    const x = f.spans.find((r) => $(r, l.at)) ?? null, S = v.spans.find((r) => r.start >= l.at) ?? null;
    let m;
    if (x && S)
      m = { index: y.length, from: f.index, to: v.index, at: l.at, label: l.label, shape: "out", x0: l.at, x1: S.start, source: x, target: S };
    else {
      const r = [...f.spans].reverse().find((g) => g.end !== null && g.end <= l.at) ?? null, u = v.spans.find((g) => $(g, l.at)) ?? S;
      m = { index: y.length, from: f.index, to: v.index, at: l.at, label: l.label, shape: "in", x0: r?.end ?? l.at, x1: l.at, source: r, target: u };
    }
    y.push(m), m.source?.links.push(m), m.target?.links.push(m);
  }
  const p = Math.max(0, ...k.map((l) => l.end ?? l.start), ...y.map((l) => l.at)), _ = k.reduce((l, f) => l + (f.kind === "waiting" || f.end === null ? 0 : f.end - f.start), 0);
  return { rows: c, bars: k, byId: new Map(k.map((l) => [l.id, l])), links: y, end: p, work: _ };
}
const re = (s, e) => s.end ?? Math.max(s.start, e), cn = (s, e) => {
  const a = re(s, e);
  return e <= s.start ? 0 : a <= s.start || e >= a ? 1 : (e - s.start) / (a - s.start);
};
function Pe(s, e) {
  let a = 0, c = 0;
  for (const d of s.bars) {
    if (d.start > e) continue;
    const k = cn(d, e);
    a += d.tokens * k, c += (d.cost ?? d.tokens * s.rows[d.row].price / 1e6) * k;
  }
  return { tokens: a, cost: c };
}
function dn(s, e) {
  let a = 0;
  for (const c of s.rows) c.spans.some((d) => d.kind !== "waiting" && d.start <= e && e < re(d, e)) && a++;
  return a;
}
function hn(s, e) {
  const a = /* @__PURE__ */ new Set([e.id]), c = /* @__PURE__ */ new Set(), d = (p) => {
    p && (c.add(p.index), p.source && a.add(p.source.id), p.target && a.add(p.target.id));
  };
  if (e.row === 0) {
    for (const p of e.links) d(p);
    return { bars: a, links: c };
  }
  const k = [...s.links].reverse().find((p) => p.to === e.row && p.target && p.target.start <= e.start), $ = s.links.find((p) => p.from === e.row && p.source && (p.source.end ?? 1 / 0) >= (e.end ?? 1 / 0)), y = k?.target?.start ?? -1 / 0, b = $?.source?.start ?? 1 / 0;
  for (const p of s.rows[e.row].spans) p.start >= y && p.start <= b && a.add(p.id);
  return d(k), d($), { bars: a, links: c };
}
const lt = { thinking: "Thinking", tool: "Tool call", waiting: "Waiting" }, O = (s) => `${s.toFixed(1)}s`, fe = (s) => Math.round(s).toLocaleString("en-US"), it = (s) => `$${s.toFixed(2)}`;
function un(s, e) {
  const a = [s.name, lt[e.kind], e.toolName, e.failed ? "failed" : void 0].filter(Boolean).join(", "), c = e.end === null ? `from ${O(e.start)}` : `${O(e.start)} to ${O(e.end)}`;
  return `${a}: ${e.label}, ${c}${e.tokens ? `, ${fe(e.tokens)} tokens` : ""}`;
}
function pn(s) {
  for (const e of [0.5, 1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 1800, 3600]) if (s / e <= 6) return e;
  return 3600;
}
function fn(s) {
  if (s < 60) return `${Number(s.toFixed(1))}s`;
  const e = Math.floor(s / 60), a = Math.round(s % 60);
  return a ? `${e}m ${a}s` : `${e}m`;
}
const Ze = 1 / 240, ne = 26.5;
class se {
  constructor(e, a, c = 0.3) {
    this.x = e, this.omega = a, this.eps = c, this.target = e;
  }
  x;
  omega;
  eps;
  v = 0;
  target;
  snap(e = this.target) {
    this.x = this.target = e, this.v = 0;
  }
  /** Fixed 240 Hz substeps keep the motion identical at any frame rate. */
  step(e) {
    const a = this.omega * this.omega, c = 2 * this.omega;
    for (let d = Math.min(e, 0.064); d > 1e-9; d -= Ze) {
      const k = Math.min(Ze, d);
      this.v += (-a * (this.x - this.target) - c * this.v) * k, this.x += this.v * k;
    }
    this.resting && this.snap();
  }
  get resting() {
    return Math.abs(this.x - this.target) < this.eps && Math.abs(this.v) < this.eps * 10;
  }
}
class ze {
  constructor(e) {
    this.frame = e;
  }
  frame;
  raf = 0;
  last = 0;
  get running() {
    return this.raf !== 0;
  }
  kick() {
    this.raf || (this.last = performance.now(), this.raf = requestAnimationFrame(this.run));
  }
  stop() {
    cancelAnimationFrame(this.raf), this.raf = 0;
  }
  run = () => {
    const e = performance.now(), a = Math.max(0, (e - this.last) / 1e3);
    this.last = e, this.raf = 0, this.frame(a) && (this.raf = requestAnimationFrame(this.run));
  };
}
const ct = "(prefers-reduced-motion: reduce)", dt = () => typeof matchMedia == "function" && matchMedia(ct).matches;
function ht() {
  const [s, e] = A(dt);
  return G(() => {
    const a = matchMedia(ct), c = () => e(a.matches);
    return c(), a.addEventListener("change", c), () => a.removeEventListener("change", c);
  }, []), s;
}
const mn = 50;
class kn {
  constructor(e, a, c) {
    this.hooks = e, this.t = a.t, this.phase = a.phase, this.duration = c;
  }
  hooks;
  t;
  phase;
  speed = 1;
  duration;
  startedAt = 0;
  visible = !1;
  lastSync = -1 / 0;
  ticker = new ze((e) => this.step(e));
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
    const a = performance.now();
    !e && a - this.lastSync < mn || (this.lastSync = a, this.hooks.sync(this.state));
  }
  run() {
    (this.phase === "playing" || this.phase === "live") && this.visible ? this.ticker.kick() : this.ticker.stop();
  }
  set(e, a) {
    this.t = e, this.phase = a, this.hooks.frame(e), this.publish(!0), this.run();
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
    const a = Math.min(this.duration, Math.max(0, e));
    if (a >= this.duration) {
      const c = this.phase;
      this.set(a, "finished"), c !== "finished" && this.hooks.ended();
      return;
    }
    this.set(a, this.phase === "finished" ? "paused" : this.phase);
  }
  dispose() {
    this.ticker.stop();
  }
}
const gn = {
  title: "Checkout conversion drop on Oct 14",
  agents: [
    { id: "lead", name: "Orchestrator", model: "Claude Opus 5.5", price: 8 },
    { id: "checker", name: "Checker", model: "GPT-6 Luna", price: 0.8 },
    { id: "researcher", name: "Researcher", model: "Claude Sonnet 5.5", price: 4 },
    { id: "analyst", name: "Analyst", model: "Claude Haiku 5.5", price: 0.2 },
    { id: "writer", name: "Writer", model: "Gemini 3.8 Flash", price: 0.85 }
  ],
  spans: [
    { agentId: "lead", kind: "thinking", start: 0, end: 2, label: "Split the investigation into three tracks", tokens: 1920 },
    { agentId: "lead", kind: "waiting", start: 2, end: 14.6, label: "Waiting on the analyst, researcher and checker" },
    { agentId: "lead", kind: "thinking", start: 14.6, end: 16.8, label: "Merged findings: PR #4812 broke address autofill in Safari", tokens: 4380 },
    { agentId: "lead", kind: "waiting", start: 16.8, end: 23, label: "Waiting on the writer" },
    { agentId: "lead", kind: "thinking", start: 23, end: 25.2, label: "Reviewed the draft and tightened the timeline", tokens: 3140 },
    { agentId: "lead", kind: "tool", tool: "Notion", start: 25.2, end: 26.4, label: "Published the summary to the incidents page", tokens: 260 },
    { agentId: "checker", kind: "thinking", start: 3.5, end: 4.1, label: "Listed outside causes to rule out", tokens: 480 },
    { agentId: "checker", kind: "tool", tool: "Web search", start: 4.1, end: 5.6, label: "Searched for payment provider incidents on Oct 14", detail: "No matching incidents", tokens: 3920 },
    { agentId: "checker", kind: "thinking", start: 5.6, end: 6.3, label: "Checked browser releases next", tokens: 610 },
    { agentId: "checker", kind: "tool", tool: "Web search", start: 6.3, end: 7.7, label: "Searched browser release notes for autofill changes", tokens: 4460 },
    { agentId: "checker", kind: "thinking", start: 7.7, end: 9.1, label: "Ruled out causes outside the codebase", tokens: 1180 },
    { agentId: "researcher", kind: "thinking", start: 2.9, end: 3.5, label: "Planned the code search", tokens: 620 },
    { agentId: "researcher", kind: "tool", tool: "GitHub", start: 3.5, end: 4.8, label: "Listed 14 merged PRs touching checkout since Oct 10", tokens: 2140 },
    { agentId: "researcher", kind: "thinking", start: 4.8, end: 5.5, label: "Narrowed to 3 PRs shipped Oct 13 and 14", tokens: 980 },
    { agentId: "researcher", kind: "tool", tool: "GitHub", start: 5.5, end: 7.5, label: "Read the diff of PR #4812, an address autofill refactor", tokens: 6850 },
    { agentId: "researcher", kind: "thinking", start: 7.5, end: 8.5, label: "Traced the change to the Safari autofill path", tokens: 1410 },
    { agentId: "researcher", kind: "tool", tool: "GitHub", start: 8.5, end: 9.7, label: "Checked deploys: #4812 shipped Oct 13 at 21:40", tokens: 1760 },
    { agentId: "researcher", kind: "thinking", start: 9.7, end: 11.9, label: "Wrote up the suspect change with evidence", tokens: 2230 },
    { agentId: "analyst", kind: "thinking", start: 2.3, end: 3, label: "Wrote a conversion query for Oct 7 to 15", tokens: 540 },
    { agentId: "analyst", kind: "tool", tool: "PostgreSQL", start: 3, end: 5.1, label: "Conversion query timed out", status: "failed", detail: "Hit the 2s statement timeout on a full scan of orders", tokens: 410 },
    { agentId: "analyst", kind: "thinking", start: 5.1, end: 5.7, label: "Rewrote the query to use the date index", tokens: 380 },
    { agentId: "analyst", kind: "tool", tool: "PostgreSQL", start: 5.7, end: 7.3, label: "Retried: conversion by day and platform", retry: !0, detail: "Succeeded on the second attempt", tokens: 1960 },
    { agentId: "analyst", kind: "thinking", start: 7.3, end: 8.3, label: "Found the drop is Safari only, down 9.2%", tokens: 720 },
    { agentId: "analyst", kind: "tool", tool: "PostgreSQL", start: 8.3, end: 9.9, label: "Pulled checkout errors by step for Safari", tokens: 2310 },
    { agentId: "analyst", kind: "thinking", start: 9.9, end: 11.8, label: "Traced the failures to the address step", tokens: 860 },
    { agentId: "analyst", kind: "tool", tool: "PostgreSQL", start: 11.8, end: 13, label: "Counted affected orders: 1,284", tokens: 1140 },
    { agentId: "analyst", kind: "thinking", start: 13, end: 14.3, label: "Summarized the numbers", tokens: 640 },
    { agentId: "writer", kind: "thinking", start: 17.1, end: 17.9, label: "Read the merged findings", tokens: 1850 },
    { agentId: "writer", kind: "tool", tool: "GitHub", start: 17.9, end: 18.8, label: "Pulled the PR #4812 description for context", tokens: 1120 },
    { agentId: "writer", kind: "thinking", start: 18.8, end: 22.7, label: "Drafted the incident summary, 412 words", tokens: 2940 }
  ],
  handoffs: [
    { from: "lead", to: "analyst", at: 2, label: "Measure the drop by day and platform" },
    { from: "lead", to: "researcher", at: 2.6, label: "Find recent changes to checkout" },
    { from: "lead", to: "checker", at: 3.2, label: "Rule out outside causes" },
    { from: "checker", to: "lead", at: 9.4, label: "No outside incident on Oct 14" },
    { from: "researcher", to: "lead", at: 12.2, label: "PR #4812 is the likely cause" },
    { from: "analyst", to: "lead", at: 14.6, label: "Safari only, 1,284 orders affected" },
    { from: "lead", to: "writer", at: 16.8, label: "Draft the incident summary" },
    { from: "writer", to: "lead", at: 23, label: "Draft ready for review" }
  ]
}, yn = "_root_1a27e_1", _n = "_track_1a27e_18", bn = "_thumb_1a27e_38", vn = "_button_1a27e_51", wn = "_label_1a27e_90", X = {
  root: yn,
  track: _n,
  thumb: bn,
  button: vn,
  label: wn
}, Je = 20;
function xn({ label: s, options: e, value: a, onValueChange: c, reduced: d, className: k }) {
  const $ = Ae(), y = I(null), b = I(null), p = Math.max(0, e.findIndex((r) => r.value === a)), _ = I(null), l = I({ selected: p, reduced: d });
  if (l.current = { selected: p, reduced: d }, !_.current) {
    const r = new se(0, ne), u = new se(0, ne), g = new ze((F) => (r.step(F), u.step(F), f(), !(r.resting && u.resting)));
    _.current = { x: r, w: u, ticker: g, placed: !1 };
  }
  const f = () => {
    const r = b.current, u = _.current;
    r && (r.style.width = `${u.w.x}px`, r.style.transform = `translateX(${u.x.x}px)`);
  }, v = (r) => {
    const u = y.current?.querySelectorAll("button")[l.current.selected], g = _.current;
    if (u) {
      if (!r || l.current.reduced || !g.placed) {
        g.x.snap(u.offsetLeft), g.w.snap(u.offsetWidth), g.placed = !0, g.ticker.stop(), f();
        return;
      }
      g.x.target = u.offsetLeft, g.w.target = u.offsetWidth, g.ticker.kick();
    }
  }, x = () => {
    const r = y.current;
    if (!r) return;
    const u = r.scrollWidth - r.clientWidth;
    r.style.setProperty("--fade-start", `${r.scrollLeft > 1 ? Je : 0}px`), r.style.setProperty("--fade-end", `${r.scrollLeft < u - 1 ? Je : 0}px`);
  };
  Q(() => {
    v(!0);
  }), Q(() => {
    const r = y.current;
    if (!r) return;
    const u = new ResizeObserver(() => {
      v(!1), x();
    });
    u.observe(r);
    for (const g of r.querySelectorAll("button")) u.observe(g);
    return x(), () => {
      u.disconnect(), _.current?.ticker.stop();
    };
  }, []);
  const S = (r, u) => {
    c(e[r].value);
    const g = y.current?.querySelectorAll("button")[r];
    g && (u && g.focus(), g.scrollIntoView({ block: "nearest", inline: "nearest", behavior: d ? "auto" : "smooth" }));
  }, m = (r) => {
    const u = e.length, g = r.key === "ArrowRight" ? (p + 1) % u : r.key === "ArrowLeft" ? (p - 1 + u) % u : r.key === "Home" ? 0 : r.key === "End" ? u - 1 : -1;
    g < 0 || (r.preventDefault(), S(g, !0));
  };
  return /* @__PURE__ */ t("div", { className: k ? `${X.root} ${k}` : X.root, role: "group", "aria-label": s, children: /* @__PURE__ */ h("div", { ref: y, className: X.track, onScroll: x, children: [
    /* @__PURE__ */ t("span", { ref: b, className: X.thumb, "aria-hidden": "true" }),
    e.map((r, u) => /* @__PURE__ */ t(
      "button",
      {
        id: `${$}-${r.value}`,
        type: "button",
        className: X.button,
        "data-value": r.value,
        "aria-pressed": u === p,
        tabIndex: u === p ? 0 : -1,
        onClick: () => S(u, !1),
        onKeyDown: m,
        children: /* @__PURE__ */ t("span", { className: X.label, children: r.label })
      },
      r.value
    ))
  ] }) });
}
const Nn = "_root_1k8lb_1", In = "_inner_1k8lb_48", $n = "_header_1k8lb_57", Mn = "_title_1k8lb_64", Sn = "_status_1k8lb_73", Ln = "_layer_1k8lb_79", Cn = "_word_1k8lb_98", Rn = "_wordItem_1k8lb_105", Pn = "_sep_1k8lb_117", An = "_part_1k8lb_121", Fn = "_count_1k8lb_126", zn = "_countSizer_1k8lb_135", Bn = "_countValue_1k8lb_136", On = "_unit_1k8lb_148", Tn = "_doneIcon_1k8lb_152", Dn = "_srOnly_1k8lb_160", En = "_scroller_1k8lb_170", Wn = "_body_1k8lb_177", Hn = "_labels_1k8lb_184", Un = "_label_1k8lb_184", Gn = "_dot_1k8lb_210", Vn = "_labelText_1k8lb_223", qn = "_name_1k8lb_227", Kn = "_model_1k8lb_235", jn = "_mark_1k8lb_245", Xn = "_modelName_1k8lb_259", Qn = "_track_1k8lb_265", Yn = "_plot_1k8lb_270", Zn = "_grid_1k8lb_276", Jn = "_gridline_1k8lb_282", es = "_links_1k8lb_291", ts = "_ports_1k8lb_292", ns = "_link_1k8lb_291", ss = "_port_1k8lb_292", as = "_row_1k8lb_378", rs = "_span_1k8lb_388", os = "_spanIcon_1k8lb_488", ls = "_playhead_1k8lb_502", is = "_axis_1k8lb_520", cs = "_tick_1k8lb_533", ds = "_knob_1k8lb_545", hs = "_footer_1k8lb_573", us = "_controls_1k8lb_583", ps = "_glyph_1k8lb_589", fs = "_glyphPlay_1k8lb_602", ms = "_glyphPause_1k8lb_606", ks = "_legend_1k8lb_616", gs = "_swatch_1k8lb_635", ys = "_legendIcon_1k8lb_655", _s = "_legendFailed_1k8lb_656", bs = "_cardLayer_1k8lb_671", vs = "_card_1k8lb_671", ws = "_cardBody_1k8lb_703", xs = "_cardHead_1k8lb_720", Ns = "_cardAgent_1k8lb_727", Is = "_cardLabel_1k8lb_732", $s = "_cardModel_1k8lb_736", Ms = "_cardMeta_1k8lb_743", Ss = "_cardTool_1k8lb_753", Ls = "_tabular_1k8lb_763", Cs = "_cardNote_1k8lb_767", Rs = "_cardFailed_1k8lb_768", o = {
  root: Nn,
  inner: In,
  header: $n,
  title: Mn,
  status: Sn,
  layer: Ln,
  word: Cn,
  wordItem: Rn,
  sep: Pn,
  part: An,
  count: Fn,
  countSizer: zn,
  countValue: Bn,
  unit: On,
  doneIcon: Tn,
  srOnly: Dn,
  scroller: En,
  body: Wn,
  labels: Hn,
  label: Un,
  dot: Gn,
  labelText: Vn,
  name: qn,
  model: Kn,
  mark: jn,
  modelName: Xn,
  track: Qn,
  plot: Yn,
  grid: Zn,
  gridline: Jn,
  links: es,
  ports: ts,
  link: ns,
  port: ss,
  row: as,
  span: rs,
  spanIcon: os,
  playhead: ls,
  axis: is,
  tick: cs,
  knob: ds,
  footer: hs,
  controls: us,
  glyph: ps,
  glyphPlay: fs,
  glyphPause: ms,
  legend: ks,
  swatch: gs,
  legendIcon: ys,
  legendFailed: _s,
  cardLayer: bs,
  card: vs,
  cardBody: ws,
  cardHead: xs,
  cardAgent: Ns,
  cardLabel: Is,
  cardModel: $s,
  cardMeta: Ms,
  cardTool: Ss,
  tabular: Ls,
  cardNote: Cs,
  cardFailed: Rs
}, Me = 8, et = 8, Ps = 12;
function As(s, e) {
  if (!e.links.length) return null;
  if (e.links.length > 1) return { to: !1, text: `${e.links.length} handoffs during this span` };
  const a = e.links[0], c = a.source === e, d = s.rows[c ? a.to : a.from].name.toLowerCase();
  return { to: c, text: `${c ? "To" : "From"} ${d}${a.label ? `: ${a.label}` : ""}` };
}
function Fs({ model: s, bar: e }) {
  const a = s.rows[e.row], c = (e.end ?? e.start) - e.start, d = As(s, e), k = e.toolName ? e.toolMark ?? Jt(e.toolName) : null;
  return /* @__PURE__ */ h("div", { className: o.cardBody, children: [
    /* @__PURE__ */ h("p", { className: o.cardHead, style: { "--c": a.color }, children: [
      /* @__PURE__ */ t("span", { className: o.dot }),
      /* @__PURE__ */ t("span", { className: o.cardAgent, children: a.name }),
      a.model || a.role ? /* @__PURE__ */ t("span", { className: o.cardModel, children: a.model ?? a.role }) : null
    ] }),
    /* @__PURE__ */ t("p", { className: o.cardLabel, children: e.label }),
    /* @__PURE__ */ h("p", { className: o.cardMeta, children: [
      e.toolName ? /* @__PURE__ */ h("span", { className: o.cardTool, children: [
        k ? /* @__PURE__ */ t("span", { className: o.mark, children: k }) : null,
        e.toolName
      ] }) : /* @__PURE__ */ t("span", { children: lt[e.kind] }),
      /* @__PURE__ */ t("span", { className: o.sep, children: "·" }),
      /* @__PURE__ */ t("span", { className: o.tabular, children: O(c) }),
      e.tokens ? /* @__PURE__ */ h(at, { children: [
        /* @__PURE__ */ t("span", { className: o.sep, children: "·" }),
        /* @__PURE__ */ h("span", { className: o.tabular, children: [
          fe(e.tokens),
          " tokens"
        ] })
      ] }) : null
    ] }),
    e.failed ? /* @__PURE__ */ h("p", { className: o.cardFailed, children: [
      /* @__PURE__ */ t(Fe, {}),
      /* @__PURE__ */ h("span", { children: [
        "Failed",
        e.detail ? `: ${e.detail}` : ""
      ] })
    ] }) : e.detail ? /* @__PURE__ */ h("p", { className: o.cardNote, children: [
      e.retry ? /* @__PURE__ */ t(rt, {}) : null,
      /* @__PURE__ */ t("span", { children: e.detail })
    ] }) : null,
    d ? /* @__PURE__ */ h("p", { className: o.cardNote, children: [
      d.to ? /* @__PURE__ */ t(an, {}) : /* @__PURE__ */ t(ot, {}),
      /* @__PURE__ */ t("span", { children: d.text })
    ] }) : null
  ] });
}
function zs({ model: s, bar: e, axis: a, layoutKey: c, reduced: d, rootRef: k, plotRef: $ }) {
  const [y, b] = A(e);
  e && e !== y && b(e);
  const p = !!e, _ = I(null), l = I(null), f = I(null), v = I(null), x = I(!1), S = I(null);
  if (!S.current) {
    const r = new se(0, ne, 0.1), u = new se(0, ne, 0.1), g = new se(0, ne, 0.1), F = new ze((L) => (r.step(L), u.step(L), g.step(L), m(), !(r.resting && u.resting && g.resting)));
    S.current = { x: r, y: u, h: g, ticker: F };
  }
  const m = () => {
    const r = S.current;
    _.current && (_.current.style.transform = `translateX(${r.x.x}px) translateY(${r.y.x}px)`), f.current && (f.current.style.height = `${r.h.x}px`);
  };
  return Q(() => {
    const r = S.current, u = k.current, g = $.current, F = y && u?.querySelector(`[data-span-id="${CSS.escape(y.id)}"]`);
    if (!p || !y || !u || !g || !F || !v.current || !_.current) {
      x.current = !1;
      return;
    }
    const L = u.getBoundingClientRect(), Z = g.getBoundingClientRect(), B = F.getBoundingClientRect(), oe = _.current.offsetWidth, q = v.current.getBoundingClientRect().height, M = B.top - L.top - Me - q >= 0, ke = Math.max(et, Math.min(Z.left - L.left + y.start / a * Z.width - Ps, L.width - oe - et)), J = M ? B.top - L.top - Me : B.bottom - L.top + Me;
    l.current && (l.current.style.transform = M ? "translateY(-100%)" : "none"), r.x.target = ke, r.y.target = J, r.h.target = q, !x.current || d ? (r.x.snap(), r.y.snap(), r.h.snap(), r.ticker.stop(), m()) : r.ticker.kick(), x.current = !0;
  }, [p, y, a, c, d, k, $]), Q(() => {
    const r = v.current;
    if (!r) return;
    const u = new ResizeObserver(() => {
      const g = S.current;
      x.current && (g.h.target = r.getBoundingClientRect().height, d ? (g.h.snap(), m()) : g.ticker.kick());
    });
    return u.observe(r), () => u.disconnect();
  }, [d]), Q(() => () => S.current?.ticker.stop(), []), G(() => {
    if (p) return;
    const r = setTimeout(() => b(null), d ? 0 : 120);
    return () => clearTimeout(r);
  }, [p, d]), y ? /* @__PURE__ */ t("div", { ref: _, className: o.cardLayer, "data-open": p || void 0, "aria-hidden": "true", children: /* @__PURE__ */ t("div", { ref: l, children: /* @__PURE__ */ t("div", { ref: f, className: o.card, children: /* @__PURE__ */ t("div", { ref: v, children: /* @__PURE__ */ t(Fs, { model: s, bar: y }, y.id) }) }) }) }) : null;
}
const Bs = "_shimmer_ngkdz_1", Os = "_stage_ngkdz_8", Ts = "_label_ngkdz_15", Se = {
  shimmer: Bs,
  stage: Os,
  label: Ts
}, te = 1800, Le = 600, Ds = [
  [-4.4, 0],
  [-3.3, 50],
  [-2.64, 90],
  [-2.2, 100],
  [-1.76, 90],
  [-1.1, 50],
  [0, 0]
];
function tt(s) {
  const e = (s * 100).toFixed(2), a = s * 4.4, c = (k) => `color-mix(in oklab, var(--ts-highlight) ${k.toFixed(1)}%, var(--ts-base))`;
  return `linear-gradient(90deg, var(--ts-base), ${Ds.map(([k, $]) => `${c($)} calc(${e}% + ${(a + k).toFixed(3)}em)`).join(", ")}, var(--ts-base))`;
}
function Es({ children: s, active: e = !0 }) {
  const a = I(null), c = !ht() && e;
  return G(() => {
    const d = a.current;
    if (!d || !c) return;
    let k = 0, $ = -160, y = 0, b = !0;
    const p = (x) => {
      k = 0, y && ($ += Math.min(x - y, 64)), y = x;
      const S = ($ % (te + Le) + te + Le) % (te + Le);
      d.style.backgroundImage = tt($ < 0 || S > te ? 0 : S / te), _();
    }, _ = () => {
      !k && b && document.visibilityState === "visible" && (k = requestAnimationFrame(p));
    }, l = () => {
      cancelAnimationFrame(k), k = 0, y = 0;
    }, f = new IntersectionObserver(
      ([x]) => {
        b = x.isIntersecting, b ? _() : l();
      },
      { rootMargin: "64px" }
    );
    f.observe(d);
    const v = () => document.visibilityState === "visible" ? _() : l();
    return document.addEventListener("visibilitychange", v), d.style.backgroundImage = tt(0), _(), () => {
      l(), f.disconnect(), document.removeEventListener("visibilitychange", v), d.style.backgroundImage = "";
    };
  }, [c]), /* @__PURE__ */ t("span", { className: Se.shimmer, "data-state": c ? "active" : "idle", "aria-busy": c || void 0, children: /* @__PURE__ */ t("span", { className: Se.stage, children: /* @__PURE__ */ t("span", { ref: a, className: Se.label, children: s }) }) });
}
const V = 44, me = 16, ae = 6, Ws = 30, Hs = 0.5, Ce = 5, Us = 1500, ue = 1e-6, ut = (s) => ae + s * V + (V - me) / 2, Gs = (s) => ae + s * V + V / 2, Vs = (s, e) => Math.max(10, Math.ceil((Math.max(s, e) + 2) / 10) * 10);
function qs(s, e) {
  const a = Math.min(e.from, e.to), c = Math.max(e.from, e.to), d = ut(a) + me;
  return {
    "--c": s.rows[c].color,
    top: `${d}px`,
    height: `${Gs(c) - d + 0.75}px`,
    left: `calc(${e.x0} / var(--axis) * 100% - ${e.shape === "out" ? 0.75 : 0}px)`,
    width: `calc(${e.x1 - e.x0} / var(--axis) * 100% + 0.75px)`
  };
}
function Ks(s, e) {
  const a = Math.min(e.from, e.to);
  return {
    "--c": s.rows[Math.max(e.from, e.to)].color,
    top: `${ut(a) + me}px`,
    left: `calc(${e.at} / var(--axis) * 100%)`,
    "--delay": e.shape === "in" ? "260ms" : "0ms"
  };
}
function nt(s, e) {
  const a = e > 0 ? s.work / e : 0;
  return [
    `${s.rows.length} agents`,
    O(e),
    a >= 1.05 ? `${a.toFixed(1)}x faster than sequential` : null,
    it(Pe(s, e).cost)
  ].filter((c) => c !== null);
}
const st = (s, e, a) => e < s.start ? s.start - e : e > re(s, a) ? e - re(s, a) : 0, js = Et(function({ bar: e, name: a, state: c, failed: d, pressed: k, dim: $, tabStop: y, api: b }) {
  const p = e.end === null ? 99999 : e.end - e.start;
  return /* @__PURE__ */ t(
    "button",
    {
      ref: (_) => b.current.register(e.id, _),
      type: "button",
      className: o.span,
      "data-kind": e.kind,
      "data-state": c,
      "data-span-id": e.id,
      "data-failed": d || void 0,
      "data-dim": $ || void 0,
      "aria-pressed": k,
      "aria-label": a,
      tabIndex: y ? 0 : -1,
      style: { "--s": e.start, "--d": p },
      onClick: () => b.current.pin(e),
      onKeyDown: (_) => b.current.key(e, _),
      onPointerEnter: (_) => _.pointerType === "mouse" && b.current.hover(e.id, !0),
      onPointerLeave: (_) => _.pointerType === "mouse" && b.current.hover(e.id, !1),
      onFocus: (_) => b.current.focus(e, _.currentTarget),
      onBlur: () => b.current.blur(e.id),
      children: d ? /* @__PURE__ */ t(Fe, { className: o.spanIcon, strokeWidth: 2 }) : e.retry && c === "done" ? /* @__PURE__ */ t(rt, { className: o.spanIcon, strokeWidth: 2 }) : null
    }
  );
}), pe = () => /* @__PURE__ */ t("span", { className: o.sep, "aria-hidden": "true", children: " ·" });
function Re({ value: s, final: e }) {
  return /* @__PURE__ */ h("span", { className: o.count, children: [
    e !== void 0 && e.length !== s.length ? /* @__PURE__ */ t("span", { className: o.countSizer, "aria-hidden": "true", children: e }) : null,
    /* @__PURE__ */ t("span", { className: o.countValue, children: s })
  ] });
}
function Ys({
  run: s,
  agents: e,
  spans: a,
  handoffs: c,
  title: d,
  autoPlay: k,
  speed: $ = 1,
  speeds: y = [1, 2],
  live: b = !1,
  onSpanSelect: p,
  onComplete: _,
  className: l,
  style: f
}) {
  const v = Ae(), x = s ?? gn, S = !s && !e && !a, m = $e(
    () => ln(e ?? x.agents, a ?? x.spans, c ?? x.handoffs ?? []),
    [e, a, c, x]
  ), r = x.duration ?? m.end, u = ht(), g = d ?? x.title ?? "Agent run", F = I(null), L = I(null), Z = I(null), B = I(null), oe = I(null), q = I(/* @__PURE__ */ new Map()), [M, ke] = A(() => b ? { t: 0, phase: "live" } : (k ?? S) && !dt() ? { t: 0, phase: "playing" } : { t: r, phase: "finished" }), [J, pt] = A($), [ft, le] = A(() => M.phase === "finished" ? `Run finished: ${nt(m, r).join(", ")}` : ""), [mt, Be] = A(M.phase !== "finished"), [E, kt] = A(null), [gt, yt] = A(null), [_t, Oe] = A(null), [bt, Te] = A(null), [vt, De] = A(0), [wt, xt] = A(!1), z = M.phase === "live" ? Vs(m.end, M.t) : r, R = M.phase === "finished" ? r : M.t, T = M.phase === "finished", ge = M.phase === "playing" || M.phase === "live", Nt = $e(() => Pe(m, r), [m, r]), ye = nt(m, r), W = I({ axis: z, summary: ye, onComplete: _, phase: M.phase });
  W.current = { axis: z, summary: ye, onComplete: _, phase: M.phase };
  const Ee = I(-1 / 0), ie = I(null), It = (n) => {
    const i = L.current, N = B.current, P = Z.current;
    if (!i || !N || !P || i.scrollWidth <= i.clientWidth + 1 || performance.now() - Ee.current < Us) return;
    const C = N.getBoundingClientRect(), H = C.left - i.getBoundingClientRect().left + i.scrollLeft + n / W.current.axis * C.width, de = i.scrollLeft + P.offsetWidth + 12, j = i.scrollLeft + i.clientWidth - 24;
    let U = null;
    H > j ? U = H - i.clientWidth + 24 : H < de && (U = H - P.offsetWidth - 12), U !== null && (i.scrollLeft = Math.max(0, Math.min(U, i.scrollWidth - i.clientWidth)), ie.current = i.scrollLeft);
  }, _e = I(null);
  _e.current || (_e.current = new kn(
    {
      frame: (n) => {
        B.current?.style.setProperty("--now", n.toFixed(3)), W.current.phase !== "paused" && It(n);
      },
      sync: ke,
      ended: () => {
        le(`Run finished: ${W.current.summary.join(", ")}`), W.current.onComplete?.();
      }
    },
    M,
    r
  ));
  const w = _e.current;
  w.speed = J, Q(() => {
    B.current?.style.setProperty("--now", w.t.toFixed(3));
  }, [w]), G(() => {
    w.duration !== r && (w.duration = r, w.phase === "finished" && w.finish());
  }, [w, r]), G(() => {
    const n = F.current;
    if (!n) return;
    const i = new IntersectionObserver(([N]) => w.setVisible(N.isIntersecting));
    return i.observe(n), () => {
      i.disconnect(), w.dispose();
    };
  }, [w]);
  const We = I(b);
  G(() => {
    b ? w.follow(x.startedAt ?? Date.now() - w.t * 1e3) : We.current && (w.duration = r, w.finish(), le(`Run finished: ${W.current.summary.join(", ")}`), W.current.onComplete?.()), We.current = b;
  }, [b, w, x.startedAt, r]), G(() => {
    const n = L.current;
    if (!n) return;
    const i = new ResizeObserver(() => De((N) => N + 1));
    return i.observe(n), () => i.disconnect();
  }, []);
  const K = (n) => n.start <= R + ue, be = E ? m.byId.get(E) : void 0, ee = $e(() => be ? hn(m, be) : null, [m, be]), $t = m.bars.find(K), Mt = [E, bt].map((n) => n ? m.byId.get(n) : void 0).find((n) => n && K(n)) ?? $t, He = gt ?? _t ?? E, ce = He ? m.byId.get(He) : void 0, Ue = () => le(`Paused at ${O(w.t)}`), ve = (n = J) => le(`Replaying at ${n}x`), St = () => {
    Be(!0), w.phase === "playing" ? (w.pause(), Ue()) : (w.play(), ve());
  }, Lt = () => {
    Be(!0), w.restart(), ve();
  }, Ct = (n) => {
    pt(n), w.speed = n, w.phase === "playing" && ve(n);
  }, we = (n) => {
    w.seek(n), w.phase === "paused" && Ue();
  }, Ge = (n) => {
    const i = B.current.getBoundingClientRect();
    return (n - i.left) / i.width * z;
  }, xe = I(!1), Rt = (n) => {
    M.phase === "live" || n.pointerType === "mouse" && n.button !== 0 || (n.preventDefault(), n.currentTarget.setPointerCapture(n.pointerId), xe.current = !0, oe.current?.focus({ preventScroll: !0 }), we(Ge(n.clientX)));
  }, Pt = (n) => {
    xe.current && we(Ge(n.clientX));
  }, Ve = () => {
    xe.current = !1;
  }, At = (n) => {
    const i = n.shiftKey ? Ce : Hs, N = { ArrowLeft: -i, ArrowDown: -i, ArrowRight: i, ArrowUp: i, PageUp: Ce, PageDown: -Ce };
    let P = null;
    n.key in N ? P = w.t + N[n.key] : n.key === "Home" ? P = 0 : n.key === "End" && (P = z), P !== null && (n.preventDefault(), we(P));
  }, qe = (n) => {
    kt(n?.id ?? null), p?.(n?.source ?? null);
  }, Ke = I(null);
  Ke.current = {
    register: (n, i) => {
      i ? q.current.set(n, i) : q.current.delete(n);
    },
    pin: (n) => qe(E === n.id ? null : n),
    hover: (n, i) => yt((N) => i ? n : N === n ? null : N),
    focus: (n, i) => {
      Te(n.id), Oe(i.matches(":focus-visible") ? n.id : null);
    },
    blur: (n) => Oe((i) => i === n ? null : i),
    key: (n, i) => {
      const N = m.rows[n.row].spans.filter(K), P = N.indexOf(n);
      let C;
      if (i.key === "ArrowLeft") C = N[P - 1];
      else if (i.key === "ArrowRight") C = N[P + 1];
      else if (i.key === "Home") C = N[0];
      else if (i.key === "End") C = N[N.length - 1];
      else if (i.key === "ArrowUp" || i.key === "ArrowDown") {
        const H = i.key === "ArrowUp" ? -1 : 1, de = (n.start + re(n, R)) / 2;
        for (let j = n.row + H; j >= 0 && j < m.rows.length && !C; j += H)
          for (const U of m.rows[j].spans.filter(K)) (!C || st(U, de, R) < st(C, de, R)) && (C = U);
      } else return;
      i.preventDefault(), C && (Te(C.id), q.current.get(C.id)?.focus());
    }
  };
  const Ft = (n) => {
    n.key === "Escape" && E && (n.preventDefault(), qe(null));
  }, zt = () => {
    const n = L.current;
    (ie.current === null || Math.abs(n.scrollLeft - ie.current) > 1) && (Ee.current = performance.now()), ie.current = null, xt(n.scrollLeft > 0), ce && De((i) => i + 1);
  }, { tokens: Bt, cost: Ot } = Pe(m, R), Ne = ge ? "Running" : R <= 0 ? "Ready" : "Paused", Tt = pn(z), Ie = [];
  for (let n = 0; n <= z + ue; n += Tt) Ie.push(Number(n.toFixed(3)));
  const je = m.links.filter((n) => R >= n.at - ue), Dt = m.bars.some((n) => n.failed), Xe = mt && !u;
  return /* @__PURE__ */ h(
    "section",
    {
      ref: F,
      className: l ? `${o.root} ${l}` : o.root,
      style: f,
      "aria-labelledby": `${v}-title`,
      onKeyDown: Ft,
      children: [
        /* @__PURE__ */ h("div", { className: o.inner, children: [
          /* @__PURE__ */ h("header", { className: o.header, children: [
            /* @__PURE__ */ t("h3", { id: `${v}-title`, className: o.title, children: g }),
            /* @__PURE__ */ h("div", { className: o.status, children: [
              /* @__PURE__ */ h("p", { className: o.layer, "data-on": !T || void 0, "aria-hidden": T || void 0, children: [
                /* @__PURE__ */ h("span", { className: o.word, children: [
                  /* @__PURE__ */ t("span", { className: o.wordItem, "data-on": Ne === "Running" || void 0, children: /* @__PURE__ */ t(Es, { active: ge, children: "Running" }) }),
                  /* @__PURE__ */ t("span", { className: o.wordItem, "data-on": Ne === "Paused" || void 0, children: "Paused" }),
                  /* @__PURE__ */ t("span", { className: o.wordItem, "data-on": Ne === "Ready" || void 0, children: "Ready" })
                ] }),
                /* @__PURE__ */ t(pe, {}),
                " ",
                /* @__PURE__ */ t("span", { className: o.part, children: /* @__PURE__ */ t(Re, { value: O(R), final: T ? void 0 : O(z) }) }),
                /* @__PURE__ */ t(pe, {}),
                " ",
                /* @__PURE__ */ h("span", { className: o.part, children: [
                  /* @__PURE__ */ t(Re, { value: fe(Bt), final: T ? void 0 : fe(Nt.tokens) }),
                  " ",
                  /* @__PURE__ */ t("span", { className: o.unit, children: "tokens" })
                ] }),
                /* @__PURE__ */ t(pe, {}),
                " ",
                /* @__PURE__ */ t("span", { className: o.part, children: /* @__PURE__ */ t(Re, { value: it(Ot) }) }),
                ge ? /* @__PURE__ */ h("span", { className: o.srOnly, children: [
                  ", ",
                  dn(m, R),
                  " agents working"
                ] }) : null
              ] }),
              /* @__PURE__ */ h("p", { className: o.layer, "data-on": T || void 0, "aria-hidden": !T || void 0, children: [
                /* @__PURE__ */ t(en, { className: o.doneIcon }),
                /* @__PURE__ */ t("span", { className: o.srOnly, children: "Finished: " }),
                ye.map((n, i) => /* @__PURE__ */ h(Wt, { children: [
                  i ? /* @__PURE__ */ h(at, { children: [
                    /* @__PURE__ */ t(pe, {}),
                    " "
                  ] }) : null,
                  /* @__PURE__ */ t("span", { className: o.part, children: n })
                ] }, n))
              ] })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { ref: L, className: o.scroller, "data-scrolled": wt || void 0, onScroll: zt, children: /* @__PURE__ */ h(
            "div",
            {
              className: o.body,
              style: {
                "--axis": z,
                "--rows-h": `${ae + m.rows.length * V}px`,
                "--row": `${V}px`,
                "--bar": `${me}px`,
                "--pad": `${ae}px`,
                "--axis-h": `${Ws}px`
              },
              children: [
                /* @__PURE__ */ t("div", { ref: Z, className: o.labels, children: m.rows.map((n) => {
                  const i = n.mark ?? Zt(n.model), N = n.model ?? n.role;
                  return /* @__PURE__ */ h("div", { id: `${v}-row-${n.index}`, className: o.label, style: { "--c": n.color }, children: [
                    /* @__PURE__ */ t("span", { className: o.dot, "aria-hidden": "true" }),
                    /* @__PURE__ */ h("span", { className: o.labelText, children: [
                      /* @__PURE__ */ t("span", { className: o.name, children: n.name }),
                      N ? /* @__PURE__ */ h("span", { className: o.model, children: [
                        i ? /* @__PURE__ */ t("span", { className: o.mark, "aria-hidden": "true", children: i }) : null,
                        /* @__PURE__ */ t("span", { className: o.modelName, children: N })
                      ] }) : null
                    ] })
                  ] }, n.id);
                }) }),
                /* @__PURE__ */ t("div", { className: o.track, children: /* @__PURE__ */ h("div", { ref: B, className: o.plot, "data-path": ee ? "" : void 0, children: [
                  /* @__PURE__ */ t("div", { className: o.grid, "aria-hidden": "true", children: Ie.map((n) => /* @__PURE__ */ t("span", { className: o.gridline, style: { left: `calc(${n} / var(--axis) * 100%)` } }, n)) }),
                  /* @__PURE__ */ t("div", { className: o.links, "aria-hidden": "true", children: je.map((n) => /* @__PURE__ */ t(
                    "span",
                    {
                      className: o.link,
                      "data-shape": n.shape,
                      "data-dir": n.to > n.from ? "down" : "up",
                      "data-draw": Xe || void 0,
                      "data-hot": ee?.links.has(n.index) || void 0,
                      style: qs(m, n)
                    },
                    n.index
                  )) }),
                  m.rows.map((n) => /* @__PURE__ */ t(
                    "div",
                    {
                      role: "group",
                      "aria-labelledby": `${v}-row-${n.index}`,
                      className: o.row,
                      style: { "--c": n.color, top: `${ae + n.index * V}px` },
                      children: n.spans.filter(K).map((i) => {
                        const N = i.end !== null && R >= i.end - ue;
                        return /* @__PURE__ */ t(
                          js,
                          {
                            bar: i,
                            name: un(n, i),
                            state: N ? "done" : "active",
                            failed: i.failed && N,
                            pressed: E === i.id,
                            dim: !!ee && !ee.bars.has(i.id),
                            tabStop: Mt === i,
                            api: Ke
                          },
                          i.id
                        );
                      })
                    },
                    n.id
                  )),
                  /* @__PURE__ */ t("div", { className: o.ports, "aria-hidden": "true", children: je.map((n) => /* @__PURE__ */ t(
                    "span",
                    {
                      className: o.port,
                      "data-draw": Xe || void 0,
                      "data-hot": ee?.links.has(n.index) || void 0,
                      style: Ks(m, n)
                    },
                    n.index
                  )) }),
                  /* @__PURE__ */ t("div", { className: o.playhead, "aria-hidden": "true", "data-settled": T || void 0 }),
                  /* @__PURE__ */ h("div", { className: o.axis, onPointerDown: Rt, onPointerMove: Pt, onPointerUp: Ve, onPointerCancel: Ve, children: [
                    Ie.map((n) => /* @__PURE__ */ t("span", { className: o.tick, style: { left: `calc(${n} / var(--axis) * 100%)` }, "aria-hidden": "true", children: fn(n) }, n)),
                    M.phase === "live" ? null : /* @__PURE__ */ t(
                      "span",
                      {
                        ref: oe,
                        className: o.knob,
                        role: "slider",
                        tabIndex: 0,
                        "aria-label": "Run time",
                        "aria-valuemin": 0,
                        "aria-valuemax": Number(z.toFixed(1)),
                        "aria-valuenow": Number(R.toFixed(1)),
                        "aria-valuetext": `${O(R)} of ${O(z)}`,
                        onKeyDown: At
                      }
                    )
                  ] })
                ] }) })
              ]
            }
          ) }),
          /* @__PURE__ */ h("footer", { className: o.footer, children: [
            M.phase === "live" ? null : /* @__PURE__ */ h("div", { className: o.controls, children: [
              /* @__PURE__ */ t(Ye, { variant: "secondary", "aria-label": M.phase === "playing" ? "Pause" : T ? "Replay" : "Play", onClick: St, children: /* @__PURE__ */ h("span", { className: o.glyph, "data-playing": M.phase === "playing" || void 0, "aria-hidden": "true", children: [
                /* @__PURE__ */ t(nn, { className: o.glyphPlay }),
                /* @__PURE__ */ t(sn, { className: o.glyphPause })
              ] }) }),
              /* @__PURE__ */ t(Ye, { variant: "ghost", "aria-label": "Restart", onClick: Lt, children: /* @__PURE__ */ t(tn, {}) }),
              y.length > 1 ? /* @__PURE__ */ t(
                xn,
                {
                  label: "Playback speed",
                  options: y.map((n) => ({ value: String(n), label: `${n}x` })),
                  value: String(J),
                  onValueChange: (n) => Ct(Number(n)),
                  reduced: u
                }
              ) : null
            ] }),
            /* @__PURE__ */ h("ul", { className: o.legend, "aria-label": "Legend", children: [
              /* @__PURE__ */ h("li", { children: [
                /* @__PURE__ */ t("span", { className: o.swatch, "data-kind": "thinking", "aria-hidden": "true" }),
                "Thinking"
              ] }),
              /* @__PURE__ */ h("li", { children: [
                /* @__PURE__ */ t("span", { className: o.swatch, "data-kind": "tool", "aria-hidden": "true" }),
                "Tool call"
              ] }),
              /* @__PURE__ */ h("li", { children: [
                /* @__PURE__ */ t("span", { className: o.swatch, "data-kind": "waiting", "aria-hidden": "true" }),
                "Waiting"
              ] }),
              m.links.length ? /* @__PURE__ */ h("li", { children: [
                /* @__PURE__ */ t(ot, { className: o.legendIcon }),
                "Handoff"
              ] }) : null,
              Dt ? /* @__PURE__ */ h("li", { children: [
                /* @__PURE__ */ t(Fe, { className: o.legendFailed }),
                "Failed"
              ] }) : null
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t(
          zs,
          {
            model: m,
            bar: ce && K(ce) ? ce : null,
            axis: z,
            layoutKey: vt,
            reduced: u,
            rootRef: F,
            plotRef: B
          }
        ),
        /* @__PURE__ */ t("p", { className: o.srOnly, "aria-live": "polite", children: ft })
      ]
    }
  );
}
export {
  Ys as AgentTimeline,
  gn as sampleRun
};
