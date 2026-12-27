// 외국어 안내 페이지 (영어·중국어·베트남어) — 예시 단계
// 홈페이지에 이미 적힌 사실만 옮겼다. 원내에 통역 인원은 없고 번역 앱으로 소통한다(원장님 확인, 2026-12-27).
// path 는 사이트맵·주소 생성 스크립트(scripts/spa-fallback.mjs)가 읽는다.

export type IntlLang = "en" | "zh" | "vi";

export type IntlPage = {
  lang: IntlLang;
  path: string;
  /** <html lang> 값 */
  htmlLang: string;
  /** 언어 선택 줄에 보이는 이름 */
  name: string;
  title: string;
  desc: string;
  hero: { eyebrow: string; h1: string; lead: string };
  facts: { label: string; value: string[] }[];
  /** 택시 기사에게 보여 줄 한글 주소 안내 */
  taxi: { label: string; note: string };
  language: { title: string; body: string[] };
  clinics: {
    title: string;
    note: string;
    items: { name: string; desc: string; to: string }[];
  };
  bring: { title: string; items: string[] };
  cta: { title: string; call: string; kakao: string; booking: string; map: string };
  notice: string;
};

export const ADDRESS_KO = "경상북도 구미시 산동읍 신당1로3길 3, 6층·7층 이현한방병원";

export const INTL_PAGES: IntlPage[] = [
  {
    lang: "en",
    path: "/en",
    htmlLang: "en",
    name: "English",
    title: "E-Hyun Korean Medicine Hospital in Gumi (Sandong)",
    desc: "E-Hyun Korean Medicine Hospital in Sandong, Gumi. Ultrasound-guided pain care, inpatient rehabilitation after traffic accidents or surgery, and a skin and aesthetic clinic. Open 365 days with no lunch break.",
    hero: {
      eyebrow: "GUMI · SANDONG",
      h1: "E-Hyun Korean Medicine Hospital",
      lead: "Ultrasound-guided pain care, inpatient rehabilitation after traffic accidents or surgery, and a skin and aesthetic clinic. We are open every day of the year, with no lunch break.",
    },
    facts: [
      { label: "Hours", value: ["Weekdays 09:00 to 20:00", "Weekends and public holidays 09:00 to 15:00", "No lunch break, open 365 days"] },
      { label: "Address", value: ["6F and 7F, 3 Sindang 1-ro 3-gil, Sandong-eup, Gumi-si, Gyeongsangbuk-do"] },
      { label: "Phone", value: ["054-471-2000 (Korean only)"] },
      { label: "Parking", value: ["Garam parking lot, Uhang Park parking lot, or the building's basement parking", "Free for up to 3 hours for outpatients"] },
    ],
    taxi: { label: "Show this to your taxi driver", note: "Our address in Korean" },
    language: {
      title: "Language support",
      body: [
        "We do not have interpreters at the hospital. Our staff will talk with you through a translation app such as Google Translate.",
        "Phone calls are answered in Korean only. If you do not speak Korean, booking online or sending a KakaoTalk message is easier.",
      ],
    },
    clinics: {
      title: "What we treat",
      note: "The pages below are in Korean. Prices for skin and aesthetic procedures are listed on each page (VAT not included).",
      items: [
        { name: "Ultrasound pain clinic", desc: "We check the painful area with X-ray and ultrasound and treat it accordingly.", to: "/pain" },
        { name: "C-arm nerve block", desc: "Nerve block injections guided by C-arm imaging.", to: "/pain/c-arm" },
        { name: "Inpatient rehabilitation", desc: "After a traffic accident, surgery, work injury, or fracture. Meals, rooms, and rehabilitation space.", to: "/rehab" },
        { name: "Hair removal", desc: "Laser hair removal for women and men.", to: "/skin/hair-removal" },
        { name: "Lifting", desc: "Shurink Universe, Oligio, InMode, Potenza and more.", to: "/skin/lifting" },
        { name: "Toning, melasma, redness, spots", desc: "Pico toning, laser toning, Clarity II.", to: "/skin/toning" },
        { name: "Acne, pores, scars", desc: "Potenza, Gold PTT, pico fractional laser.", to: "/skin/acne" },
        { name: "Skin booster · Botox · Tattoo removal · Skin care", desc: "See each page for procedures and prices.", to: "/skin/booster" },
      ],
    },
    bring: {
      title: "What to bring",
      items: ["Your passport or Residence Card (Alien Registration Card)", "Any test results or medication lists you already have"],
    },
    cta: { title: "Contact and booking", call: "Call", kakao: "KakaoTalk", booking: "Book on Naver", map: "Open map" },
    notice: "This page gives general information and does not replace a medical examination. Results differ from person to person, and side effects can occur. Please decide on treatment after a consultation.",
  },
  {
    lang: "zh",
    path: "/zh",
    htmlLang: "zh-Hans",
    name: "中文",
    title: "龟尾 E-Hyun 韩方医院（山东邑）",
    desc: "位于韩国庆尚北道龟尾市山东邑的 E-Hyun 韩方医院。提供超声引导下的疼痛诊疗、交通事故及手术后的住院康复，以及皮肤美容门诊。全年365天接诊，无午休。",
    hero: {
      eyebrow: "龟尾 · 山东邑",
      h1: "E-Hyun 韩方医院（이현한방병원）",
      lead: "超声引导下的疼痛诊疗、交通事故及手术后的住院康复、皮肤美容门诊。全年365天接诊，中午不休息。",
    },
    facts: [
      { label: "诊疗时间", value: ["平日 09:00 至 20:00", "周末及公休日 09:00 至 15:00", "无午休，全年365天接诊"] },
      { label: "地址", value: ["庆尚北道 龟尾市 山东邑 新塘1路3街 3号，6楼和7楼"] },
      { label: "电话", value: ["054-471-2000（仅限韩语）"] },
      { label: "停车", value: ["Garam 停车场、Uhang 公园停车场或本楼地下停车场", "门诊患者最多可免费停车3小时"] },
    ],
    taxi: { label: "请把这个给出租车司机看", note: "本院的韩文地址" },
    language: {
      title: "语言服务",
      body: [
        "本院没有翻译人员。工作人员会使用谷歌翻译等翻译软件与您沟通。",
        "电话仅能用韩语接听。如果您不会说韩语，建议通过网上预约或 KakaoTalk 留言。",
      ],
    },
    clinics: {
      title: "诊疗项目",
      note: "以下页面为韩文。皮肤美容项目的价格公开在各页面上（不含增值税）。",
      items: [
        { name: "超声疼痛门诊", desc: "通过X光和超声检查疼痛部位，再针对部位进行治疗。", to: "/pain" },
        { name: "C臂神经阻滞术", desc: "在C臂影像引导下进行的神经阻滞注射。", to: "/pain/c-arm" },
        { name: "住院康复", desc: "适用于交通事故、手术后、工伤、骨折后。提供餐食、病房和康复空间。", to: "/rehab" },
        { name: "脱毛", desc: "女性和男性激光脱毛。", to: "/skin/hair-removal" },
        { name: "提升紧致", desc: "Shurink Universe、Oligio、InMode、Potenza 等。", to: "/skin/lifting" },
        { name: "美白·黄褐斑·泛红·色斑", desc: "皮秒调Q、激光调Q、Clarity II。", to: "/skin/toning" },
        { name: "痘痘·毛孔·疤痕", desc: "Potenza、Gold PTT、皮秒点阵激光。", to: "/skin/acne" },
        { name: "水光针·肉毒素·洗纹身·皮肤管理", desc: "项目和价格请查看各页面。", to: "/skin/booster" },
      ],
    },
    bring: {
      title: "请携带",
      items: ["护照或外国人登录证", "已有的检查结果或正在服用的药物清单"],
    },
    cta: { title: "咨询与预约", call: "电话", kakao: "KakaoTalk", booking: "Naver 预约", map: "查看地图" },
    notice: "本页面仅提供一般信息，不能代替医生诊察。效果因人而异，并可能出现副作用。请在面诊后再决定是否接受治疗。",
  },
  {
    lang: "vi",
    path: "/vi",
    htmlLang: "vi",
    name: "Tiếng Việt",
    title: "Bệnh viện Đông y E-Hyun tại Gumi (Sandong)",
    desc: "Bệnh viện Đông y E-Hyun tại Sandong, Gumi. Khám và điều trị đau có siêu âm hướng dẫn, phục hồi chức năng nội trú sau tai nạn giao thông hoặc phẫu thuật, và phòng khám da liễu thẩm mỹ. Mở cửa 365 ngày, không nghỉ trưa.",
    hero: {
      eyebrow: "GUMI · SANDONG",
      h1: "Bệnh viện Đông y E-Hyun (이현한방병원)",
      lead: "Khám và điều trị đau có siêu âm hướng dẫn, phục hồi chức năng nội trú sau tai nạn giao thông hoặc phẫu thuật, và phòng khám da liễu thẩm mỹ. Chúng tôi mở cửa tất cả các ngày trong năm, không nghỉ trưa.",
    },
    facts: [
      { label: "Giờ làm việc", value: ["Ngày thường 09:00 đến 20:00", "Cuối tuần và ngày lễ 09:00 đến 15:00", "Không nghỉ trưa, mở cửa 365 ngày"] },
      { label: "Địa chỉ", value: ["Tầng 6 và 7, 3 Sindang 1-ro 3-gil, Sandong-eup, Gumi-si, Gyeongsangbuk-do"] },
      { label: "Điện thoại", value: ["054-471-2000 (chỉ tiếng Hàn)"] },
      { label: "Đỗ xe", value: ["Bãi đỗ xe Garam, bãi đỗ xe công viên Uhang hoặc bãi đỗ xe tầng hầm của tòa nhà", "Miễn phí tối đa 3 giờ cho bệnh nhân ngoại trú"] },
    ],
    taxi: { label: "Hãy đưa cho tài xế taxi xem", note: "Địa chỉ của chúng tôi bằng tiếng Hàn" },
    language: {
      title: "Hỗ trợ ngôn ngữ",
      body: [
        "Bệnh viện không có phiên dịch viên. Nhân viên sẽ trao đổi với bạn bằng ứng dụng dịch như Google Dịch.",
        "Điện thoại chỉ trả lời bằng tiếng Hàn. Nếu bạn không nói được tiếng Hàn, đặt lịch trực tuyến hoặc nhắn tin qua KakaoTalk sẽ dễ hơn.",
      ],
    },
    clinics: {
      title: "Các dịch vụ khám chữa",
      note: "Các trang dưới đây bằng tiếng Hàn. Giá các dịch vụ da liễu thẩm mỹ được công khai trên từng trang (chưa gồm VAT).",
      items: [
        { name: "Phòng khám đau có siêu âm", desc: "Kiểm tra vùng đau bằng X-quang và siêu âm rồi điều trị theo từng vùng.", to: "/pain" },
        { name: "Phong bế thần kinh dưới C-arm", desc: "Tiêm phong bế thần kinh dưới hướng dẫn của máy C-arm.", to: "/pain/c-arm" },
        { name: "Phục hồi chức năng nội trú", desc: "Sau tai nạn giao thông, phẫu thuật, tai nạn lao động hoặc gãy xương. Có bữa ăn, phòng bệnh và khu phục hồi.", to: "/rehab" },
        { name: "Triệt lông", desc: "Triệt lông bằng laser cho nữ và nam.", to: "/skin/hair-removal" },
        { name: "Nâng cơ", desc: "Shurink Universe, Oligio, InMode, Potenza và các dịch vụ khác.", to: "/skin/lifting" },
        { name: "Trắng da, nám, đỏ da, đốm nâu", desc: "Pico toning, laser toning, Clarity II.", to: "/skin/toning" },
        { name: "Mụn, lỗ chân lông, sẹo", desc: "Potenza, Gold PTT, laser pico fractional.", to: "/skin/acne" },
        { name: "Skin booster · Botox · Xóa xăm · Chăm sóc da", desc: "Xem dịch vụ và giá trên từng trang.", to: "/skin/booster" },
      ],
    },
    bring: {
      title: "Cần mang theo",
      items: ["Hộ chiếu hoặc Thẻ đăng ký người nước ngoài", "Kết quả xét nghiệm hoặc danh sách thuốc đang dùng (nếu có)"],
    },
    cta: { title: "Liên hệ và đặt lịch", call: "Gọi điện", kakao: "KakaoTalk", booking: "Đặt lịch Naver", map: "Mở bản đồ" },
    notice: "Trang này chỉ cung cấp thông tin chung và không thay thế việc thăm khám. Kết quả khác nhau tùy từng người và có thể có tác dụng phụ. Vui lòng quyết định điều trị sau khi được tư vấn.",
  },
];
