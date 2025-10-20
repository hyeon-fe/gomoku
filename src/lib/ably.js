// lib/ably.js
import * as Ably from "ably";

// Ably API 키는 환경 변수에 저장하는 것이 좋습니다.
// 실제 키를 여기에 노출하지 마세요!
const ABLY_API_KEY =
  "BgYZqg.xeGRYA:Yv3KPXl2b7hk4LUxPiMUwsTg79BA9GTEiKlmhVGkVIY";

export const ably = new Ably.Realtime({ key: ABLY_API_KEY });
