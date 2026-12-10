import "./call-insights.css";
import { jsxs as a, jsx as t, Fragment as st } from "react/jsx-runtime";
import { createElement as Z, useState as U, useEffect as I, useRef as k, useCallback as ct, useLayoutEffect as at, useMemo as H } from "react";
const rt = "_root_19zew_1", it = "_srOnly_19zew_54", pt = "_num_19zew_66", nt = "_section_19zew_71", lt = "_sectionHead_19zew_76", ft = "_sectionTitle_19zew_85", dt = "_sectionMeta_19zew_99", ht = "_titleMark_19zew_108", yt = "_model_19zew_114", ut = "_header_19zew_123", mt = "_logo_19zew_131", gt = "_headText_19zew_142", _t = "_title_19zew_108", wt = "_meta_19zew_158", bt = "_company_19zew_170", xt = "_platform_19zew_176", vt = "_headAside_19zew_183", kt = "_risk_19zew_189", Nt = "_riskFace_19zew_215", St = "_attendees_19zew_244", Gt = "_mini_19zew_249", Ut = "_bar_19zew_277", Mt = "_segment_19zew_290", Ot = "_legend_19zew_300", Tt = "_legendItem_19zew_309", zt = "_swatch_19zew_322", Ct = "_legendName_19zew_329", It = "_legendShare_19zew_336", Lt = "_track_19zew_342", At = "_rail_19zew_347", $t = "_railFill_19zew_348", Et = "_markers_19zew_367", Rt = "_marker_19zew_367", qt = "_ticks_19zew_416", Pt = "_types_19zew_427", Dt = "_type_19zew_427", Ft = "_panel_19zew_438", Bt = "_quotes_19zew_447", Ht = "_quote_19zew_447", jt = "_quoteHead_19zew_474", Kt = "_quoteName_19zew_480", Wt = "_quoteRole_19zew_486", Vt = "_quoteType_19zew_495", Yt = "_dot_19zew_511", Zt = "_quoteText_19zew_515", Qt = "_player_19zew_521", Xt = "_play_19zew_521", Jt = "_playFace_19zew_553", to = "_playGlyph_19zew_572", oo = "_spinner_19zew_576", eo = "_waveSlot_19zew_586", so = "_wave_19zew_586", co = "_bars_19zew_607", ao = "_played_19zew_625", ro = "_clipError_19zew_633", io = "_clipTime_19zew_657", po = "_clipTotal_19zew_665", no = "_summary_19zew_670", lo = "_summaryGhost_19zew_674", fo = "_summaryText_19zew_675", ho = "_thinking_19zew_676", yo = "_chunk_19zew_690", uo = "_summaryEmpty_19zew_711", mo = "_steps_19zew_717", go = "_step_19zew_717", _o = "_stepLabel_19zew_731", wo = "_owner_19zew_746", bo = "_due_19zew_755", xo = "_platformName_19zew_794", vo = "_ownerName_19zew_797", e = {
  root: rt,
  srOnly: it,
  num: pt,
  section: nt,
  sectionHead: lt,
  sectionTitle: ft,
  sectionMeta: dt,
  titleMark: ht,
  model: yt,
  header: ut,
  logo: mt,
  headText: gt,
  title: _t,
  meta: wt,
  company: bt,
  platform: xt,
  headAside: vt,
  risk: kt,
  riskFace: Nt,
  attendees: St,
  mini: Gt,
  bar: Ut,
  segment: Mt,
  legend: Ot,
  legendItem: Tt,
  swatch: zt,
  legendName: Ct,
  legendShare: It,
  track: Lt,
  rail: At,
  railFill: $t,
  markers: Et,
  marker: Rt,
  ticks: qt,
  types: Pt,
  type: Dt,
  panel: Ft,
  quotes: Bt,
  quote: Ht,
  quoteHead: jt,
  quoteName: Kt,
  quoteRole: Wt,
  quoteType: Vt,
  dot: Yt,
  quoteText: Zt,
  player: Qt,
  play: Xt,
  playFace: Jt,
  playGlyph: to,
  spinner: oo,
  waveSlot: eo,
  wave: so,
  bars: co,
  played: ao,
  clipError: ro,
  clipTime: io,
  clipTotal: po,
  summary: no,
  summaryGhost: lo,
  summaryText: fo,
  thinking: ho,
  chunk: yo,
  summaryEmpty: uo,
  steps: mo,
  step: go,
  stepLabel: _o,
  owner: wo,
  due: bo,
  platformName: xo,
  ownerName: vo
}, ko = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='55.8'%20cy='37'%20r='96.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2356dcef'/%3e%3cstop%20offset='0.15'%20stop-color='%2356dcef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2356dcef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2356dcef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2356dcef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2356dcef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2356dcef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2356dcef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='1'%20cy='24.1'%20r='93.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%234a9fe8'/%3e%3cstop%20offset='0.15'%20stop-color='%234a9fe8'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%234a9fe8'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%234a9fe8'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%234a9fe8'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%234a9fe8'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%234a9fe8'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%234a9fe8'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='73'%20cy='87.3'%20r='86.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e9934a'/%3e%3cstop%20offset='0.15'%20stop-color='%23e9934a'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e9934a'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e9934a'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e9934a'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e9934a'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e9934a'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e9934a'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='-1.6'%20cy='32'%20r='76.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f1391e'/%3e%3cstop%20offset='0.15'%20stop-color='%23f1391e'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f1391e'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f1391e'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f1391e'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f1391e'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f1391e'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f1391e'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='86.3'%20cy='75.4'%20r='71.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f1391e'/%3e%3cstop%20offset='0.15'%20stop-color='%23f1391e'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f1391e'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f1391e'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f1391e'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f1391e'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f1391e'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f1391e'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='28.8'%20cy='9.6'%20r='67.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%234a9fe8'/%3e%3cstop%20offset='0.15'%20stop-color='%234a9fe8'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%234a9fe8'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%234a9fe8'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%234a9fe8'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%234a9fe8'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%234a9fe8'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%234a9fe8'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='83.5'%20cy='91.9'%20r='65.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2356dcef'/%3e%3cstop%20offset='0.15'%20stop-color='%2356dcef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2356dcef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2356dcef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2356dcef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2356dcef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2356dcef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2356dcef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='13.2'%20cy='30.6'%20r='62.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23f1391e'/%3e%3cstop%20offset='0.15'%20stop-color='%23f1391e'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23f1391e'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23f1391e'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23f1391e'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23f1391e'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23f1391e'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23f1391e'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='62.4'%20cy='51'%20r='62.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e9934a'/%3e%3cstop%20offset='0.15'%20stop-color='%23e9934a'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e9934a'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e9934a'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e9934a'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e9934a'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e9934a'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e9934a'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s9'%20cx='45.1'%20cy='24.2'%20r='61.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2356dcef'/%3e%3cstop%20offset='0.15'%20stop-color='%2356dcef'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2356dcef'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2356dcef'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2356dcef'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2356dcef'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2356dcef'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2356dcef'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s10'%20cx='76.2'%20cy='10.9'%20r='54.6'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23e9934a'/%3e%3cstop%20offset='0.15'%20stop-color='%23e9934a'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23e9934a'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23e9934a'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23e9934a'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23e9934a'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23e9934a'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23e9934a'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='37.7'%20cy='33.4'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%23f1391e'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s9)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s10)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", No = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='43'%20cy='64'%20r='99.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23cdef4d'/%3e%3cstop%20offset='0.15'%20stop-color='%23cdef4d'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23cdef4d'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23cdef4d'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23cdef4d'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23cdef4d'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23cdef4d'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23cdef4d'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='9.7'%20cy='48.5'%20r='93.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2361ec7e'/%3e%3cstop%20offset='0.15'%20stop-color='%2361ec7e'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2361ec7e'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2361ec7e'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2361ec7e'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2361ec7e'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2361ec7e'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2361ec7e'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='52.2'%20cy='38.8'%20r='93.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23bc2ff5'/%3e%3cstop%20offset='0.15'%20stop-color='%23bc2ff5'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23bc2ff5'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23bc2ff5'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23bc2ff5'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23bc2ff5'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23bc2ff5'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23bc2ff5'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='56.8'%20cy='99.7'%20r='88.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23cdef4d'/%3e%3cstop%20offset='0.15'%20stop-color='%23cdef4d'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23cdef4d'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23cdef4d'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23cdef4d'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23cdef4d'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23cdef4d'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23cdef4d'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='78'%20cy='87.9'%20r='84.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2361ec7e'/%3e%3cstop%20offset='0.15'%20stop-color='%2361ec7e'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2361ec7e'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2361ec7e'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2361ec7e'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2361ec7e'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2361ec7e'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2361ec7e'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='73.8'%20cy='19.7'%20r='76.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%2361ec7e'/%3e%3cstop%20offset='0.15'%20stop-color='%2361ec7e'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%2361ec7e'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%2361ec7e'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%2361ec7e'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%2361ec7e'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%2361ec7e'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%2361ec7e'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='32.1'%20cy='39.7'%20r='74'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23bc2ff5'/%3e%3cstop%20offset='0.15'%20stop-color='%23bc2ff5'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23bc2ff5'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23bc2ff5'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23bc2ff5'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23bc2ff5'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23bc2ff5'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23bc2ff5'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='-24.4'%20cy='66.7'%20r='67.3'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23cdef4d'/%3e%3cstop%20offset='0.15'%20stop-color='%23cdef4d'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23cdef4d'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23cdef4d'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23cdef4d'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23cdef4d'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23cdef4d'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23cdef4d'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='51'%20cy='60.9'%20r='66.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23bc2ff5'/%3e%3cstop%20offset='0.15'%20stop-color='%23bc2ff5'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23bc2ff5'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23bc2ff5'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23bc2ff5'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23bc2ff5'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23bc2ff5'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23bc2ff5'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s9'%20cx='51.2'%20cy='17.8'%20r='48'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23bc2ff5'/%3e%3cstop%20offset='0.15'%20stop-color='%23bc2ff5'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23bc2ff5'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23bc2ff5'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23bc2ff5'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23bc2ff5'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23bc2ff5'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23bc2ff5'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='32.1'%20cy='25.3'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%23bc2ff5'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s9)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", So = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='49.5'%20cy='54.6'%20r='98'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%236a5cfb'/%3e%3cstop%20offset='0.15'%20stop-color='%236a5cfb'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%236a5cfb'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%236a5cfb'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%236a5cfb'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%236a5cfb'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%236a5cfb'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%236a5cfb'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='31.9'%20cy='33.1'%20r='90.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%236a5cfb'/%3e%3cstop%20offset='0.15'%20stop-color='%236a5cfb'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%236a5cfb'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%236a5cfb'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%236a5cfb'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%236a5cfb'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%236a5cfb'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%236a5cfb'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='81.6'%20cy='83.2'%20r='80.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fa4837'/%3e%3cstop%20offset='0.15'%20stop-color='%23fa4837'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23fa4837'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23fa4837'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23fa4837'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23fa4837'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23fa4837'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23fa4837'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='30.5'%20cy='65.8'%20r='76.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%236bee76'/%3e%3cstop%20offset='0.15'%20stop-color='%236bee76'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%236bee76'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%236bee76'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%236bee76'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%236bee76'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%236bee76'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%236bee76'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='24.1'%20cy='55.8'%20r='76.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%236a5cfb'/%3e%3cstop%20offset='0.15'%20stop-color='%236a5cfb'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%236a5cfb'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%236a5cfb'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%236a5cfb'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%236a5cfb'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%236a5cfb'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%236a5cfb'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='36.7'%20cy='90.5'%20r='67.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%236bee76'/%3e%3cstop%20offset='0.15'%20stop-color='%236bee76'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%236bee76'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%236bee76'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%236bee76'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%236bee76'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%236bee76'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%236bee76'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='39.1'%20cy='18.9'%20r='57.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fa4837'/%3e%3cstop%20offset='0.15'%20stop-color='%23fa4837'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23fa4837'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23fa4837'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23fa4837'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23fa4837'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23fa4837'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23fa4837'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='29.2'%20cy='64.2'%20r='52.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%236bee76'/%3e%3cstop%20offset='0.15'%20stop-color='%236bee76'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%236bee76'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%236bee76'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%236bee76'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%236bee76'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%236bee76'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%236bee76'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='92.2'%20cy='107.1'%20r='44.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fa4837'/%3e%3cstop%20offset='0.15'%20stop-color='%23fa4837'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23fa4837'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23fa4837'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23fa4837'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23fa4837'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23fa4837'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23fa4837'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='34'%20cy='44.8'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%236bee76'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e", Go = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='400'%20height='400'%20viewBox='0%200%20100%20100'%3e%3cdefs%3e%3cradialGradient%20id='s0'%20cx='-5.7'%20cy='76.7'%20r='99.7'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%236630e6'/%3e%3cstop%20offset='0.15'%20stop-color='%236630e6'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%236630e6'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%236630e6'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%236630e6'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%236630e6'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%236630e6'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%236630e6'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s1'%20cx='70.1'%20cy='66.8'%20r='87.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23cff969'/%3e%3cstop%20offset='0.15'%20stop-color='%23cff969'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23cff969'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23cff969'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23cff969'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23cff969'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23cff969'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23cff969'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s2'%20cx='11.7'%20cy='44.4'%20r='84.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fb5d7e'/%3e%3cstop%20offset='0.15'%20stop-color='%23fb5d7e'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23fb5d7e'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23fb5d7e'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23fb5d7e'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23fb5d7e'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23fb5d7e'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23fb5d7e'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s3'%20cx='46.9'%20cy='76.2'%20r='78'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%232cfacf'/%3e%3cstop%20offset='0.15'%20stop-color='%232cfacf'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%232cfacf'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%232cfacf'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%232cfacf'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%232cfacf'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%232cfacf'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%232cfacf'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s4'%20cx='70.4'%20cy='27.6'%20r='76.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23cff969'/%3e%3cstop%20offset='0.15'%20stop-color='%23cff969'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23cff969'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23cff969'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23cff969'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23cff969'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23cff969'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23cff969'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s5'%20cx='52.1'%20cy='20.3'%20r='74.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23cff969'/%3e%3cstop%20offset='0.15'%20stop-color='%23cff969'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23cff969'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23cff969'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23cff969'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23cff969'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23cff969'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23cff969'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s6'%20cx='65.6'%20cy='57.9'%20r='72.5'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%236630e6'/%3e%3cstop%20offset='0.15'%20stop-color='%236630e6'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%236630e6'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%236630e6'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%236630e6'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%236630e6'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%236630e6'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%236630e6'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s7'%20cx='63.2'%20cy='53.2'%20r='66.1'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fb5d7e'/%3e%3cstop%20offset='0.15'%20stop-color='%23fb5d7e'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23fb5d7e'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23fb5d7e'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23fb5d7e'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23fb5d7e'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23fb5d7e'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23fb5d7e'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s8'%20cx='-1.1'%20cy='23.4'%20r='62.8'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%232cfacf'/%3e%3cstop%20offset='0.15'%20stop-color='%232cfacf'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%232cfacf'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%232cfacf'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%232cfacf'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%232cfacf'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%232cfacf'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%232cfacf'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s9'%20cx='4.1'%20cy='36.4'%20r='45.4'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%232cfacf'/%3e%3cstop%20offset='0.15'%20stop-color='%232cfacf'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%232cfacf'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%232cfacf'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%232cfacf'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%232cfacf'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%232cfacf'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%232cfacf'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='s10'%20cx='89.6'%20cy='24.3'%20r='43.9'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fb5d7e'/%3e%3cstop%20offset='0.15'%20stop-color='%23fb5d7e'%20stop-opacity='0.966'/%3e%3cstop%20offset='0.3'%20stop-color='%23fb5d7e'%20stop-opacity='0.868'/%3e%3cstop%20offset='0.45'%20stop-color='%23fb5d7e'%20stop-opacity='0.712'/%3e%3cstop%20offset='0.6'%20stop-color='%23fb5d7e'%20stop-opacity='0.512'/%3e%3cstop%20offset='0.72'%20stop-color='%23fb5d7e'%20stop-opacity='0.334'/%3e%3cstop%20offset='0.84'%20stop-color='%23fb5d7e'%20stop-opacity='0.16'/%3e%3cstop%20offset='1'%20stop-color='%23fb5d7e'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='h'%20cx='42'%20cy='48.5'%20r='43.2'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23fff'%20stop-opacity='0.15'/%3e%3cstop%20offset='1'%20stop-color='%23fff'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cfilter%20id='b'%20x='0'%20y='0'%20width='100'%20height='100'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeGaussianBlur%20stdDeviation='11'/%3e%3cfeComponentTransfer%3e%3cfeFuncA%20type='table'%20tableValues='1%201'/%3e%3c/feComponentTransfer%3e%3c/filter%3e%3c/defs%3e%3cg%20filter='url(%23b)'%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='%23fb5d7e'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s0)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s1)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s2)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s3)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s4)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s5)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s6)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s7)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s8)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s9)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23s10)'/%3e%3crect%20x='-55'%20y='-55'%20width='210'%20height='210'%20fill='url(%23h)'/%3e%3c/g%3e%3c/svg%3e";
function T({ children: o, fill: i = "none", ...s }) {
  return /* @__PURE__ */ t(
    "svg",
    {
      width: "14",
      height: "14",
      viewBox: "0 0 24 24",
      fill: i,
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      ...s,
      children: o
    }
  );
}
const Uo = (o) => /* @__PURE__ */ a(T, { ...o, children: [
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "2", y2: "22" }),
  /* @__PURE__ */ t("path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" })
] }), Mo = (o) => /* @__PURE__ */ a(T, { ...o, children: [
  /* @__PURE__ */ t("path", { d: "m13 19 6-6" }),
  /* @__PURE__ */ t("path", { d: "M14.5 17.5 3.586 6.586A2 2 0 013 5.172V3h2.172a2 2 0 011.414.586L17.5 14.5" }),
  /* @__PURE__ */ t("path", { d: "m14.828 6.172 2.586-2.586A2 2 0 0118.828 3H21v2.172a2 2 0 01-.586 1.414l-2.586 2.586" }),
  /* @__PURE__ */ t("path", { d: "m16 16 4 4" }),
  /* @__PURE__ */ t("path", { d: "m19 21 2-2" }),
  /* @__PURE__ */ t("path", { d: "m5 14 4 4" }),
  /* @__PURE__ */ t("path", { d: "m5 21-2-2" }),
  /* @__PURE__ */ t("path", { d: "M7.5 16.5 4 20" })
] }), Oo = (o) => /* @__PURE__ */ a(T, { ...o, children: [
  /* @__PURE__ */ t("path", { d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" }),
  /* @__PURE__ */ t("path", { d: "M12 15h.01" }),
  /* @__PURE__ */ t("path", { d: "M12 7v4" })
] }), To = (o) => /* @__PURE__ */ a(T, { ...o, children: [
  /* @__PURE__ */ t("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }),
  /* @__PURE__ */ t("path", { d: "M12 9v4" }),
  /* @__PURE__ */ t("path", { d: "M12 17h.01" })
] }), tt = (o) => /* @__PURE__ */ a(T, { ...o, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
  /* @__PURE__ */ t("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
] }), zo = (o) => /* @__PURE__ */ a(T, { ...o, children: [
  /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ t("path", { d: "m16 9-5.5 5.5L8 12" })
] }), Co = (o) => /* @__PURE__ */ t(T, { fill: "currentColor", ...o, children: /* @__PURE__ */ t("path", { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }) }), Io = (o) => /* @__PURE__ */ a(T, { fill: "currentColor", ...o, children: [
  /* @__PURE__ */ t("rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }),
  /* @__PURE__ */ t("rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" })
] }), Lo = (o) => /* @__PURE__ */ a(T, { ...o, children: [
  /* @__PURE__ */ t("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }),
  /* @__PURE__ */ t("path", { d: "M3 3v5h5" })
] }), Ao = (o) => /* @__PURE__ */ a("svg", { width: "14", height: "14", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", ...o, children: [
  /* @__PURE__ */ t("circle", { cx: "8", cy: "8", r: "6", stroke: "currentColor", strokeOpacity: ".3", strokeWidth: "2" }),
  /* @__PURE__ */ t("path", { d: "M8 2a6 6 0 0 1 6 6", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" })
] }), $o = (o) => /* @__PURE__ */ t("svg", { viewBox: "0 0 24 24", fill: "#D97757", "aria-hidden": "true", focusable: "false", width: "14", height: "14", ...o, children: /* @__PURE__ */ t("path", { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" }) }), Eo = () => /* @__PURE__ */ t("svg", { viewBox: "51.4 -1.6 19 19", fill: "currentColor", "aria-hidden": "true", focusable: "false", width: "20", height: "20", children: /* @__PURE__ */ t("path", { d: "M70.028 15.612v.07h-9.983v-.07c1.439-.82 2.432-1.654 3.327-2.526h4.1zm-2.473-13.11L65.027 0h-.074s.042 4.664-4.205 8.906c-4.156 4.15-9.046 4.16-9.046 4.16v.074l2.578 2.546s4.819.05 9.074-4.16c4.24-4.195 4.205-9.022 4.205-9.022z" }) }), Ro = () => /* @__PURE__ */ a("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", width: "14", height: "14", children: [
  /* @__PURE__ */ t("rect", { width: "24", height: "24", rx: "6.5", fill: "#0B5CFF" }),
  /* @__PURE__ */ t("rect", { x: "4.6", y: "7.6", width: "10.4", height: "8.8", rx: "2.2", fill: "#fff" }),
  /* @__PURE__ */ t("path", { fill: "#fff", d: "m16.1 10.7 2.55-1.86c.42-.3.85-.08.85.44v5.44c0 .52-.43.74-.85.44l-2.55-1.86z" })
] }), j = {
  pricing: Uo,
  competitor: Mo,
  objection: Oo
}, qo = {
  high: To,
  medium: tt,
  low: zo
}, Po = {
  title: "Data platform evaluation",
  company: "Ramp",
  logo: Z(Eo),
  platform: "Zoom",
  platformMark: Z(Ro),
  date: "Oct 22, 2026",
  duration: 2052
}, Do = [
  { id: "ryan", name: "Ryan Sullivan", avatar: Go, side: "internal", talk: 38 },
  { id: "hannah", name: "Hannah Walsh", avatar: So, side: "internal", talk: 14 },
  { id: "diane", name: "Diane Foster", title: "VP Finance", avatar: No, side: "external", talk: 31 },
  { id: "andre", name: "Andre Williams", title: "Data engineering lead", avatar: ko, side: "external", talk: 17 }
], R = [
  { id: "m1", type: "pricing", at: 401, speakerId: "diane", clip: 6, quote: "If we roll this out to all 400 seats in Q1, what does the per-seat price look like?" },
  { id: "m2", type: "competitor", at: 725, speakerId: "andre", clip: 7, quote: "We already run Fivetran for the warehouse sync, so you have to beat it on cost per connector." },
  { id: "m3", type: "objection", at: 1050, speakerId: "andre", clip: 5, quote: "Security won't sign off without a SOC 2 Type II report and SSO through Okta." },
  { id: "m4", type: "pricing", at: 1432, speakerId: "diane", clip: 5, quote: "If we commit to two years, can you hold the per-seat price flat?" },
  { id: "m5", type: "objection", at: 1754, speakerId: "diane", clip: 6, quote: "Migration is the real cost for us. We can't have broken dashboards during the close." }
], Fo = "Diane wants one pipeline in place before the Q1 close and asked for 400 seats on a two-year term at a flat per-seat price. Fivetran is the incumbent, so the deal turns on cost per connector and a migration that keeps dashboards live. Security needs SOC 2 Type II and Okta SSO before procurement starts.", Bo = [
  { id: "s1", label: "Send SOC 2 Type II report and Okta SSO guide", ownerId: "hannah", due: "Oct 23" },
  { id: "s2", label: "Draft a two-year, 400-seat proposal", ownerId: "ryan", due: "Oct 26" },
  { id: "s3", label: "Book a migration scoping session", ownerId: "andre", due: "Oct 28" }
], Ho = new WeakMap([
  [R[0], [22, 27.4, 41.5, 33.1, 45.5, 67.4, 53.7, 32.3, 40.4, 38.3, 41.3, 58.3, 90.9, 78, 45.4, 76.9, 63.2, 40.3, 51.7, 82.8, 80.1, 51.1, 97.7, 91.6, 50.5, 48.3, 48.3, 59.3, 46.3, 88.3, 90.9, 48.8, 57.1, 54, 32.5, 32.8, 55.1, 62.3, 35.3, 46.5, 51.5, 31.9, 22, 22, 27.5, 22, 31.2, 42, 30.6, 22, 25.1, 22]],
  [R[1], [24.8, 35.1, 55.1, 46.4, 27.4, 39.9, 28.4, 34, 48.4, 78.2, 70.8, 41.7, 76.4, 67.2, 41.1, 43.9, 71.5, 74.4, 49.5, 98.2, 96.9, 53.7, 55.1, 41.5, 55.4, 47, 89.9, 97.3, 54.1, 66, 68.2, 42.4, 35.5, 57.1, 68.6, 41.7, 56.4, 66.7, 43.4, 26.4, 22.1, 30.7, 23.1, 31.6, 41.9, 31.7, 22, 28.4, 22, 22, 24.3, 36.6]],
  [R[2], [31.9, 28.9, 22, 29.3, 52, 55.9, 28.6, 65.4, 67.9, 42, 36.5, 47.2, 60.6, 38.6, 86.3, 98.6, 60.5, 59.5, 60.3, 42.8, 42.1, 79.9, 99.8, 65.2, 71.4, 89.6, 62, 39.2, 50.2, 70.5, 53.6, 63.9, 88.8, 66.3, 34.2, 42.4, 30.9, 33, 40.9, 59.2, 47.4, 23.6, 38, 28.9, 22, 22, 30.9, 31, 22, 38, 37, 22]],
  [R[3], [22, 38.3, 33.8, 23, 31.4, 53.3, 54.5, 36.1, 73, 72, 41.8, 41.5, 43.8, 56.3, 45.4, 91, 98.3, 55.4, 67.2, 66.6, 42, 44.6, 79.1, 94.3, 56.7, 78.2, 92.5, 61.3, 40.5, 45.2, 63, 45.5, 66.6, 86.5, 60.7, 37.2, 44.7, 27.9, 28.2, 39.4, 53.7, 40.4, 25.3, 36.9, 28.6, 22, 22, 29, 28.1, 22, 39.7, 36.8]],
  [R[4], [22, 32.2, 28.5, 41.9, 64.3, 53.1, 32.4, 47.6, 34.7, 35.8, 51.9, 82.6, 74.1, 46.3, 83.5, 73.3, 43.5, 43, 69.5, 72.7, 51.9, 100, 98, 52.9, 57.7, 45.4, 50.8, 46.3, 85.6, 91.9, 49.9, 65, 67.2, 41.5, 32.3, 49.9, 59.9, 35.9, 51.3, 59.7, 38.1, 23.4, 22, 23.6, 22, 30.1, 41.6, 31.3, 22, 29.9, 22, 22]]
]), jo = "_field_18v0o_2", Ko = "_box_18v0o_7", Wo = "_visual_18v0o_33", Vo = "_fill_18v0o_51", Yo = "_mark_18v0o_58", P = {
  field: jo,
  box: Ko,
  visual: Wo,
  fill: Vo,
  mark: Yo
}, Q = "(prefers-reduced-motion: reduce)";
function Zo() {
  const [o, i] = U(() => typeof matchMedia < "u" && matchMedia(Q).matches);
  return I(() => {
    const s = matchMedia(Q), p = () => i(s.matches);
    return p(), s.addEventListener("change", p), () => s.removeEventListener("change", p);
  }, []), o;
}
function Qo(o) {
  const [i, s] = U({ inView: !1, seen: !1 });
  return I(() => {
    const p = o.current;
    if (!p || typeof IntersectionObserver > "u") {
      s({ inView: !0, seen: !0 });
      return;
    }
    const f = new IntersectionObserver(
      ([r]) => s((u) => ({ inView: r.isIntersecting, seen: u.seen || r.isIntersecting })),
      { threshold: 0.15 }
    );
    return f.observe(p), () => f.disconnect();
  }, [o]), i;
}
function Xo(o, i, s, p = 24) {
  let f = o, r = 0, u = performance.now(), y = requestAnimationFrame(function _(l) {
    const n = Math.min(0.05, (l - u) / 1e3);
    u = l;
    for (let g = 0; g < n; g += 1 / 480) {
      const w = Math.min(0.0020833333333333333, n - g);
      r += (-p * p * (f - i) - 2 * p * r) * w, f += r * w;
    }
    if (Math.abs(f - i) < 5e-4 && Math.abs(r) < 5e-3) {
      s(i);
      return;
    }
    s(f), y = requestAnimationFrame(_);
  });
  return () => cancelAnimationFrame(y);
}
function Jo({ checked: o, onCheckedChange: i, label: s, reduced: p }) {
  const f = k(null), r = k(null), u = k(o ? 1 : 0);
  return I(() => {
    const y = (l) => {
      u.current = l;
      const n = o ? l > 0.8 : l > 0.12;
      f.current.style.opacity = n ? "1" : "0", f.current.style.transform = l >= 1 ? "none" : `scale(${0.6 + 0.4 * l})`, r.current.setAttribute("stroke-dasharray", `${l} 1`), r.current.style.opacity = o || n ? "1" : "0";
    }, _ = o ? 1 : 0;
    if (p || u.current === _) {
      y(_);
      return;
    }
    return Xo(u.current, _, y);
  }, [o, p]), /* @__PURE__ */ t("div", { className: P.field, children: /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      role: "checkbox",
      "aria-checked": o,
      "aria-label": s,
      className: P.box,
      onClick: () => i(!o),
      onKeyDown: (y) => {
        y.key === "Enter" && y.preventDefault();
      },
      children: /* @__PURE__ */ a("span", { className: P.visual, "aria-hidden": "true", children: [
        /* @__PURE__ */ t("span", { ref: f, className: P.fill, style: { opacity: 0, transform: "scale(0.6)" } }),
        /* @__PURE__ */ t("svg", { className: P.mark, viewBox: "0 0 18 18", fill: "none", focusable: "false", children: /* @__PURE__ */ t(
          "path",
          {
            ref: r,
            stroke: "currentColor",
            strokeWidth: "1.75",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            d: "M4.25 9.25 L7.25 12.25 L13.75 5.75",
            pathLength: "1",
            strokeDashoffset: "0",
            strokeDasharray: "0 1",
            style: { opacity: 0 }
          }
        ) })
      ] })
    }
  ) });
}
const X = 52, te = 500, oe = 280, ee = 0.01, B = (o) => `${Math.floor(o / 60)}:${String(Math.floor(o % 60)).padStart(2, "0")}`;
function A(o) {
  const i = Math.floor(o / 3600), s = Math.floor(o % 3600 / 60), p = String(Math.floor(o % 60)).padStart(2, "0");
  return i ? `${i}:${String(s).padStart(2, "0")}:${p}` : `${String(s).padStart(2, "0")}:${p}`;
}
function se(o) {
  const i = Ho.get(o);
  if (i) return i;
  let s = 2166136261;
  for (const r of `${o.id}:${o.quote}`) s = Math.imul(s ^ r.charCodeAt(0), 16777619);
  const p = () => {
    s = s + 1831565813 | 0;
    let r = Math.imul(s ^ s >>> 15, 1 | s);
    return r = r + Math.imul(r ^ r >>> 7, 61 | r) ^ r, ((r ^ r >>> 14) >>> 0) / 4294967296;
  }, f = p() * 6;
  return Array.from({ length: X }, (r, u) => {
    const y = u / (X - 1), _ = Math.sin(Math.PI * Math.min(1, y * 1.15)) ** 0.6 * (0.7 + 0.3 * Math.sin(y * 9 + f));
    return Math.round(Math.max(22, Math.min(100, 100 * _ * (0.4 + 0.6 * p()))) * 10) / 10;
  });
}
function ce(o) {
  return new Promise((i, s) => {
    const p = setTimeout(i, oe);
    o.addEventListener("abort", () => {
      clearTimeout(p), s(o.reason);
    });
  });
}
function ae(o) {
  const { moment: i } = o, s = k(o);
  s.current = o;
  const [p, f] = U("idle"), [r, u] = U(0), y = k(null), _ = k("idle"), l = k(0), n = k(!1), g = k(null), w = k(0), b = k(void 0), d = (c) => {
    _.current = c, f(c);
  }, x = ct(() => {
    const c = s.current.moment.clip;
    y.current?.style.setProperty("--p", String(c ? l.current / c : 0)), u(Math.floor(l.current + 1e-6));
  }, []), S = () => {
    cancelAnimationFrame(w.current), g.current?.abort(), g.current = null;
  };
  at(() => (l.current = 0, n.current = !1, d("idle"), x(), () => {
    S(), clearTimeout(b.current);
  }), [i.id, x]);
  const z = () => {
    let c = performance.now();
    const h = (v) => {
      const N = Math.min(0.25, (v - c) / 1e3);
      c = v, s.current.running && (l.current += N);
      const M = s.current.moment.clip;
      if (l.current >= M) {
        l.current = M, x(), n.current = !1, d("idle"), b.current = setTimeout(() => {
          l.current = 0, x(), s.current.onEnded();
        }, te);
        return;
      }
      x(), w.current = requestAnimationFrame(h);
    };
    w.current = requestAnimationFrame(h);
  }, C = () => {
    const { moment: c, speakerName: h, loadClip: v, announce: N } = s.current;
    clearTimeout(b.current), d("playing"), N(`Playing the ${A(c.at)} clip from ${h}.${v ? "" : " Simulated, no audio."}`), z();
  }, L = () => {
    const { moment: c, loadClip: h, announce: v } = s.current;
    S(), clearTimeout(b.current), l.current >= c.clip && (l.current = 0, x());
    const N = new AbortController();
    g.current = N, d("loading"), (h ? h(c, N.signal) : ce(N.signal)).then(
      () => {
        N.signal.aborted || (g.current = null, n.current = !0, C());
      },
      () => {
        N.signal.aborted || (g.current = null, d("error"), v(`The ${A(c.at)} clip is unavailable.`));
      }
    );
  }, $ = () => {
    const c = _.current;
    c === "loading" ? (S(), d("idle")) : c === "playing" ? (cancelAnimationFrame(w.current), d("paused"), s.current.announce("Paused.")) : c === "paused" && n.current && l.current > 0 && l.current < s.current.moment.clip ? (d("playing"), z()) : L();
  };
  return { status: p, second: r, waveRef: y, toggle: $, play: () => {
    _.current !== "loading" && _.current !== "playing" && $();
  }, seek: (c) => {
    l.current = Math.max(0, Math.min(s.current.moment.clip, c)), _.current === "idle" && d("paused"), x();
  }, position: () => l.current };
}
const re = {
  idle: (o) => `Play clip at ${o}`,
  paused: (o) => `Play clip at ${o}`,
  playing: () => "Pause clip",
  loading: () => "Cancel loading",
  error: (o) => `Retry clip at ${o}`
};
function ie({ player: o, moment: i }) {
  const { status: s, second: p, waveRef: f, toggle: r, seek: u, position: y } = o, _ = H(() => se(i), [i]), l = k(!1), n = (d) => {
    const x = d.currentTarget.getBoundingClientRect();
    u((d.clientX - x.left) / x.width * i.clip);
  }, g = (d) => {
    const x = i.clip - ee, S = {
      ArrowRight: y() + 1,
      ArrowUp: y() + 1,
      ArrowLeft: y() - 1,
      ArrowDown: y() - 1,
      Home: 0,
      End: x
    };
    d.key in S && (d.preventDefault(), u(Math.min(x, S[d.key])));
  }, w = _.map((d, x) => /* @__PURE__ */ t("span", { style: { height: `${d}%` } }, x)), b = (d) => d.includes(s) ? !0 : void 0;
  return /* @__PURE__ */ a("div", { className: e.player, "data-state": s, children: [
    /* @__PURE__ */ a("button", { type: "button", className: e.play, "aria-label": re[s](A(i.at)), onClick: r, children: [
      /* @__PURE__ */ t("span", { className: e.playFace, "data-active": b(["idle", "paused"]), children: /* @__PURE__ */ t(Co, { className: e.playGlyph }) }),
      /* @__PURE__ */ t("span", { className: e.playFace, "data-active": b(["playing"]), children: /* @__PURE__ */ t(Io, {}) }),
      /* @__PURE__ */ t("span", { className: e.playFace, "data-active": b(["loading"]), children: /* @__PURE__ */ t(Ao, { className: e.spinner }) }),
      /* @__PURE__ */ t("span", { className: e.playFace, "data-active": b(["error"]), children: /* @__PURE__ */ t(Lo, {}) })
    ] }),
    /* @__PURE__ */ a("div", { className: e.waveSlot, children: [
      /* @__PURE__ */ a(
        "div",
        {
          ref: f,
          className: e.wave,
          role: "slider",
          tabIndex: 0,
          "aria-label": "Clip position",
          "aria-valuemin": 0,
          "aria-valuemax": i.clip,
          "aria-valuenow": p,
          "aria-valuetext": `${B(p)} of ${B(i.clip)}`,
          onKeyDown: g,
          onPointerDown: (d) => {
            d.button === 0 && (l.current = !0, d.currentTarget.setPointerCapture(d.pointerId), n(d));
          },
          onPointerMove: (d) => l.current && n(d),
          onPointerUp: () => l.current = !1,
          onPointerCancel: () => l.current = !1,
          children: [
            /* @__PURE__ */ t("span", { className: e.bars, "aria-hidden": "true", children: w }),
            /* @__PURE__ */ t("span", { className: `${e.bars} ${e.played}`, "aria-hidden": "true", children: w })
          ]
        }
      ),
      /* @__PURE__ */ a("span", { className: e.clipError, "aria-hidden": s !== "error", children: [
        /* @__PURE__ */ t(tt, {}),
        "Clip unavailable, try again"
      ] })
    ] }),
    /* @__PURE__ */ a("span", { className: e.clipTime, children: [
      B(p),
      /* @__PURE__ */ a("span", { className: e.clipTotal, children: [
        " / ",
        B(i.clip)
      ] })
    ] })
  ] });
}
const pe = "_button_2bxoi_2", ne = "_glyph_2bxoi_48", le = "_glyphLayer_2bxoi_56", fe = "_tick_2bxoi_71", de = "_srOnly_2bxoi_81", E = {
  button: pe,
  glyph: ne,
  glyphLayer: le,
  tick: fe,
  srOnly: de
}, he = 2e3;
function ye({ text: o, label: i }) {
  const [s, p] = U(!1);
  I(() => {
    if (!s) return;
    const u = setTimeout(() => p(!1), he);
    return () => clearTimeout(u);
  }, [s]);
  const f = () => {
    navigator.clipboard?.writeText(o).then(
      () => p(!0),
      () => {
      }
    );
  }, r = s ? "copied" : "idle";
  return /* @__PURE__ */ a(st, { children: [
    /* @__PURE__ */ t("button", { type: "button", className: E.button, "aria-label": i, "data-copy-state": r, onClick: f, children: /* @__PURE__ */ a("span", { className: E.glyph, "data-state": r, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { className: E.glyphLayer, "data-layer": "copy", children: /* @__PURE__ */ a("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ t("rect", { x: "9", y: "9", width: "12", height: "12", rx: "2.5" }),
        /* @__PURE__ */ t("path", { d: "M5 15c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2" })
      ] }) }),
      /* @__PURE__ */ t("span", { className: E.glyphLayer, "data-layer": "done", children: /* @__PURE__ */ t("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ t("path", { className: E.tick, d: "M5 12.5l4.5 4.5L19 7.5", pathLength: "1" }) }) })
    ] }) }),
    /* @__PURE__ */ t("span", { className: E.srOnly, role: "status", "aria-live": "polite", children: s ? `${i}: Copied` : "" })
  ] });
}
const ue = 700, me = 35, J = [4, 6, 3, 7, 5, 8, 4, 6];
function ge(o) {
  const i = o.match(/\S+\s*/g) ?? [], s = [];
  for (let p = 0, f = 0; p < i.length; f++) {
    const r = J[f % J.length];
    s.push(i.slice(p, p + r).join("")), p += r;
  }
  return s;
}
function _e({ text: o, label: i, start: s, reduced: p }) {
  const f = H(() => ge(o), [o]), [r, u] = U(p || !o ? "done" : "waiting"), [y, _] = U(p ? f.length : 0);
  if (I(() => {
    (p || !o) && (u("done"), _(f.length));
  }, [p, o, f.length]), I(() => {
    if (r === "waiting" && s && u("thinking"), r === "thinking") {
      const n = setTimeout(() => u("streaming"), ue);
      return () => clearTimeout(n);
    }
    if (r === "streaming") {
      const n = setInterval(() => _((g) => g + 1), me);
      return () => clearInterval(n);
    }
  }, [r, s]), I(() => {
    r === "streaming" && y >= f.length && u("done");
  }, [r, y, f.length]), !o)
    return /* @__PURE__ */ t("div", { className: e.summary, children: /* @__PURE__ */ t("p", { className: e.summaryEmpty, children: "No summary for this call yet." }) });
  const l = r === "done";
  return /* @__PURE__ */ a("div", { className: e.summary, "aria-busy": !l, children: [
    /* @__PURE__ */ t("p", { className: e.summaryGhost, "aria-hidden": "true", children: o }),
    /* @__PURE__ */ t("p", { className: e.summaryText, "aria-hidden": !l, children: f.slice(0, y).map((n, g) => /* @__PURE__ */ t("span", { className: e.chunk, children: n }, g)) }),
    /* @__PURE__ */ t("span", { className: e.thinking, "aria-hidden": "true", "data-on": r === "waiting" || r === "thinking" || void 0, children: i })
  ] });
}
const K = { pricing: "Pricing", competitor: "Competitor", objection: "Objection" }, we = ["pricing", "competitor", "objection"], be = { high: "High risk", medium: "Medium risk", low: "Low risk" }, xe = ["high", "medium", "low"], ve = 1600, W = 600;
function V(o, i) {
  const s = o.filter((f) => f.risk !== !1), p = s.filter((f) => !i[f.id]).length;
  return p === 0 ? "low" : p === s.length && p >= 2 ? "high" : "medium";
}
function Y({ speaker: o }) {
  const i = o?.name.split(/\s+/).map((s) => s[0]).slice(0, 2).join("") ?? "?";
  return /* @__PURE__ */ t("span", { className: e.mini, "aria-hidden": "true", children: o?.avatar ? /* @__PURE__ */ t("img", { alt: "", src: o.avatar }) : i });
}
function Ue({
  call: o = Po,
  speakers: i = Do,
  moments: s = R,
  summary: p = Fo,
  summaryModel: f = "Claude Sonnet 5.5",
  nextSteps: r = Bo,
  risk: u,
  autoPlay: y = !0,
  defaultMomentId: _,
  loadClip: l,
  onMomentChange: n,
  onNextStepChange: g,
  className: w
}) {
  const b = k(null), d = Zo(), { inView: x, seen: S } = Qo(b), [z, C] = U(""), [L, $] = U(!1), [O, q] = U(() => Object.fromEntries(r.map((m) => [m.id, !!m.done]))), c = H(() => new Map(i.map((m) => [m.id, m])), [i]), h = u ?? V(r, O), v = Math.round(o.duration / 60), N = (m, G) => {
    const D = { ...O, [m.id]: G };
    q(D);
    const F = V(r, D), et = u === void 0 && F !== V(r, O) ? ` Deal risk is now ${F}.` : "";
    C(`${G ? "Done" : "Reopened"}: ${m.label}.${et}`), g?.(m, G);
  }, M = () => $(!0), ot = r.filter((m) => O[m.id]).length;
  return /* @__PURE__ */ a(
    "section",
    {
      ref: b,
      className: `${e.root} ${w ?? ""}`,
      "aria-label": `${o.company} call insights`,
      onPointerDownCapture: M,
      onKeyDownCapture: M,
      children: [
        /* @__PURE__ */ t("span", { className: e.srOnly, role: "status", "aria-live": "polite", children: z }),
        /* @__PURE__ */ a("header", { className: `${e.section} ${e.header}`, children: [
          /* @__PURE__ */ t("span", { className: e.logo, role: "img", "aria-label": o.company, children: o.logo ?? o.company.slice(0, 1) }),
          /* @__PURE__ */ a("div", { className: e.headText, children: [
            /* @__PURE__ */ t("h2", { className: e.title, children: o.title }),
            /* @__PURE__ */ a("p", { className: e.meta, children: [
              /* @__PURE__ */ a("span", { className: e.company, children: [
                o.company,
                /* @__PURE__ */ t("span", { className: e.dot, "aria-hidden": "true", children: "·" })
              ] }),
              o.platformMark && /* @__PURE__ */ t("span", { className: e.platform, role: "img", "aria-label": o.platform, children: o.platformMark }),
              o.platform && /* @__PURE__ */ t("span", { className: e.platformName, children: o.platform }),
              (o.platform || o.platformMark) && /* @__PURE__ */ t("span", { className: e.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ t("span", { children: o.date }),
              /* @__PURE__ */ t("span", { className: e.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ a("span", { className: e.num, children: [
                v,
                " min"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ a("div", { className: e.headAside, children: [
            /* @__PURE__ */ t("span", { className: e.risk, "data-risk": h, children: xe.map((m) => {
              const G = qo[m];
              return /* @__PURE__ */ a("span", { className: e.riskFace, "data-active": m === h || void 0, "aria-hidden": m !== h, children: [
                /* @__PURE__ */ t(G, {}),
                /* @__PURE__ */ t("span", { children: be[m] })
              ] }, m);
            }) }),
            /* @__PURE__ */ t("span", { className: e.attendees, role: "img", "aria-label": `${i.length} attendees: ${i.map((m) => m.name).join(", ")}`, children: i.map((m) => /* @__PURE__ */ t(Y, { speaker: m }, m.id)) })
          ] })
        ] }),
        /* @__PURE__ */ t(ke, { speakers: i, company: o.company, revealed: S || d }),
        s.length > 0 && /* @__PURE__ */ t(
          Ne,
          {
            moments: s,
            speakers: c,
            call: o,
            defaultMomentId: _,
            loadClip: l,
            onMomentChange: n,
            touring: y && !d && !L,
            inView: x,
            announce: C
          }
        ),
        /* @__PURE__ */ a("div", { className: e.section, children: [
          /* @__PURE__ */ a("div", { className: e.sectionHead, children: [
            /* @__PURE__ */ a("h3", { className: e.sectionTitle, children: [
              /* @__PURE__ */ t($o, { className: e.titleMark }),
              /* @__PURE__ */ t("span", { children: "Summary" }),
              /* @__PURE__ */ t("span", { className: e.model, children: f })
            ] }),
            p && /* @__PURE__ */ t("div", { className: e.sectionMeta, children: /* @__PURE__ */ t(ye, { text: p, label: "Copy summary" }) })
          ] }),
          /* @__PURE__ */ t(_e, { text: p, label: `Summarizing ${v} min call`, start: S, reduced: d })
        ] }),
        /* @__PURE__ */ a("div", { className: e.section, children: [
          /* @__PURE__ */ a("div", { className: e.sectionHead, children: [
            /* @__PURE__ */ t("h3", { className: e.sectionTitle, children: "Next steps" }),
            /* @__PURE__ */ t("div", { className: e.sectionMeta, children: /* @__PURE__ */ a("span", { className: e.num, children: [
              ot,
              " of ",
              r.length,
              " done"
            ] }) })
          ] }),
          /* @__PURE__ */ t("ul", { className: e.steps, children: r.map((m) => {
            const G = c.get(m.ownerId), D = G ? `, owner ${G.name}${G.side === "external" ? `, ${o.company}` : ""}` : "";
            return /* @__PURE__ */ a("li", { className: e.step, "data-done": O[m.id] || void 0, children: [
              /* @__PURE__ */ t(Jo, { checked: O[m.id], onCheckedChange: (F) => N(m, F), label: m.label, reduced: d }),
              /* @__PURE__ */ t("span", { className: e.stepLabel, children: m.label }),
              /* @__PURE__ */ a("span", { className: e.owner, title: G?.name, children: [
                /* @__PURE__ */ t(Y, { speaker: G }),
                /* @__PURE__ */ t("span", { className: e.ownerName, children: G?.name.split(" ")[0] }),
                /* @__PURE__ */ t("span", { className: e.srOnly, children: D })
              ] }),
              /* @__PURE__ */ a("span", { className: e.due, children: [
                /* @__PURE__ */ t("span", { className: e.srOnly, children: "due " }),
                m.due
              ] })
            ] }, m.id);
          }) })
        ] })
      ]
    }
  );
}
function ke({ speakers: o, company: i, revealed: s }) {
  const [p, f] = U(null), r = o.reduce((n, g) => n + g.talk, 0) || 1, u = ["internal", "external"].map((n) => o.filter((g) => g.side === n)), y = u.flatMap(
    (n, g) => n.map((w, b) => {
      const d = `var(--ci-series-${g + 1})`, x = 100 - Math.round(50 * b / Math.max(1, n.length - 1));
      return {
        speaker: w,
        share: Math.round(w.talk / r * 100),
        color: b === 0 ? d : `color-mix(in oklab, ${d} ${x}%, var(--ci-surface))`,
        sideBreak: g === 0 && b === n.length - 1 && u[1].length > 0
      };
    })
  ), _ = Math.round(u[0].reduce((n, g) => n + g.talk, 0) / r * 100), l = (n) => p && p !== n ? !0 : void 0;
  return /* @__PURE__ */ a("div", { className: e.section, children: [
    /* @__PURE__ */ a("div", { className: e.sectionHead, children: [
      /* @__PURE__ */ t("h3", { className: e.sectionTitle, children: "Talk time" }),
      /* @__PURE__ */ a("div", { className: e.sectionMeta, children: [
        /* @__PURE__ */ a("span", { className: e.num, children: [
          "Your team ",
          _,
          "%"
        ] }),
        /* @__PURE__ */ t("span", { className: e.dot, "aria-hidden": "true", children: "·" }),
        /* @__PURE__ */ a("span", { children: [
          i,
          " ",
          /* @__PURE__ */ a("span", { className: e.num, children: [
            100 - _,
            "%"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ t(
      "div",
      {
        className: e.bar,
        role: "img",
        "aria-label": y.map((n) => `${n.speaker.name} ${n.share}%`).join(", "),
        "data-in": s || void 0,
        onPointerLeave: () => f(null),
        children: y.map((n) => /* @__PURE__ */ t(
          "span",
          {
            className: e.segment,
            "data-side-break": n.sideBreak || void 0,
            "data-dim": l(n.speaker.id),
            style: { flexGrow: n.share, background: n.color },
            onPointerEnter: () => f(n.speaker.id)
          },
          n.speaker.id
        ))
      }
    ),
    /* @__PURE__ */ t("ul", { className: e.legend, onPointerLeave: () => f(null), children: y.map((n) => /* @__PURE__ */ a("li", { className: e.legendItem, "data-dim": l(n.speaker.id), onPointerEnter: () => f(n.speaker.id), children: [
      /* @__PURE__ */ t("span", { className: e.swatch, "aria-hidden": "true", style: { background: n.color } }),
      /* @__PURE__ */ t("span", { className: e.legendName, children: n.speaker.name }),
      /* @__PURE__ */ a("span", { className: e.legendShare, children: [
        n.share,
        "%"
      ] })
    ] }, n.speaker.id)) })
  ] });
}
function Ne({ moments: o, speakers: i, call: s, defaultMomentId: p, loadClip: f, onMomentChange: r, touring: u, inView: y, announce: _ }) {
  const l = H(() => [...o].sort((c, h) => c.at - h.at), [o]), [n, g] = U(() => l.some((c) => c.id === p) ? p : l[0].id), w = Math.max(0, l.findIndex((c) => c.id === n)), b = l[w], d = k([]), x = k(void 0), S = k(!1), z = (c) => {
    const h = l[c];
    h.id !== b.id && (g(h.id), r?.(h));
  }, C = ae({
    moment: b,
    speakerName: i.get(b.speakerId)?.name ?? "",
    loadClip: f,
    announce: _,
    running: y,
    // The player calls the latest render's onEnded, so these values are current.
    onEnded: () => {
      !u || !y || (z((w + 1) % l.length), x.current = setTimeout(() => L.current.play(), W));
    }
  }), L = k(C);
  L.current = C, I(() => {
    if (!(!u || !y))
      return x.current = setTimeout(() => L.current.play(), S.current ? W : ve + W), S.current = !0, () => clearTimeout(x.current);
  }, [u, y]);
  const $ = (c) => {
    const h = l.length - 1, v = {
      ArrowRight: Math.min(h, w + 1),
      ArrowDown: Math.min(h, w + 1),
      ArrowLeft: Math.max(0, w - 1),
      ArrowUp: Math.max(0, w - 1),
      Home: 0,
      End: h
    };
    c.key in v && (c.preventDefault(), z(v[c.key]), d.current[v[c.key]]?.focus());
  }, O = we.filter((c) => l.some((h) => h.type === c)), q = (c) => Math.max(0, Math.min(1, c.at / s.duration));
  return /* @__PURE__ */ a("div", { className: e.section, children: [
    /* @__PURE__ */ a("div", { className: e.sectionHead, children: [
      /* @__PURE__ */ t("h3", { className: e.sectionTitle, children: "Key moments" }),
      /* @__PURE__ */ t("div", { className: e.sectionMeta, children: /* @__PURE__ */ a("span", { className: e.num, children: [
        l.length,
        " flagged"
      ] }) })
    ] }),
    /* @__PURE__ */ a("div", { className: e.track, children: [
      /* @__PURE__ */ t("span", { className: e.rail, "aria-hidden": "true" }),
      /* @__PURE__ */ t("span", { className: e.railFill, "aria-hidden": "true", style: { transform: `scaleX(${q(b)})` } }),
      /* @__PURE__ */ t("div", { className: e.markers, role: "radiogroup", "aria-label": "Key moments", onKeyDown: $, children: l.map((c, h) => {
        const v = j[c.type], N = h === w;
        return /* @__PURE__ */ t(
          "button",
          {
            ref: (M) => {
              d.current[h] = M;
            },
            type: "button",
            role: "radio",
            "data-marker": c.id,
            "aria-checked": N,
            tabIndex: N ? 0 : -1,
            "aria-label": `${K[c.type]} at ${A(c.at)}, ${i.get(c.speakerId)?.name ?? ""}`,
            className: e.marker,
            style: { left: `clamp(12px, ${q(c) * 100}%, 100% - 12px)` },
            onClick: () => z(h),
            children: /* @__PURE__ */ t(v, {})
          },
          c.id
        );
      }) })
    ] }),
    /* @__PURE__ */ a("div", { className: e.ticks, "aria-hidden": "true", children: [
      /* @__PURE__ */ t("span", { className: e.num, children: A(0) }),
      /* @__PURE__ */ t("span", { className: e.types, children: O.map((c) => {
        const h = j[c];
        return /* @__PURE__ */ a("span", { className: e.type, children: [
          /* @__PURE__ */ t(h, {}),
          K[c]
        ] }, c);
      }) }),
      /* @__PURE__ */ t("span", { className: e.num, children: A(s.duration) })
    ] }),
    /* @__PURE__ */ a("div", { className: e.panel, children: [
      /* @__PURE__ */ t("div", { className: e.quotes, children: l.map((c) => {
        const h = i.get(c.speakerId), v = h?.side === "external" ? [h.title, s.company].filter(Boolean).join(", ") : h?.title, N = j[c.type], M = c.id === b.id;
        return /* @__PURE__ */ a("figure", { className: e.quote, "aria-hidden": !M, "data-active": M || void 0, children: [
          /* @__PURE__ */ a("figcaption", { className: e.quoteHead, children: [
            /* @__PURE__ */ t(Y, { speaker: h }),
            /* @__PURE__ */ t("span", { className: e.quoteName, children: h?.name }),
            v && /* @__PURE__ */ t("span", { className: e.quoteRole, children: v }),
            /* @__PURE__ */ a("span", { className: e.quoteType, children: [
              /* @__PURE__ */ t(N, {}),
              /* @__PURE__ */ t("span", { children: K[c.type] }),
              /* @__PURE__ */ t("span", { className: e.dot, "aria-hidden": "true", children: "·" }),
              /* @__PURE__ */ t("span", { className: e.num, children: A(c.at) })
            ] })
          ] }),
          /* @__PURE__ */ a("blockquote", { className: e.quoteText, children: [
            "“",
            c.quote,
            "”"
          ] })
        ] }, c.id);
      }) }),
      /* @__PURE__ */ t(ie, { player: C, moment: b })
    ] })
  ] });
}
export {
  Ue as CallInsights,
  V as deriveRisk
};
