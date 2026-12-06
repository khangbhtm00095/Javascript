function makeSvgThumb(label, bgColor, accentColor) {
  let art;
  if (label.startsWith("KeyPro")) {
    const keys = Array.from(
      { length: 48 },
      (_, i) =>
        `<rect x="${91 + (i % 12) * 18}" y="${94 + Math.floor(i / 12) * 18}" width="14" height="13" rx="3" fill="${i % 5 === 0 ? accentColor : "#cbd5e1"}"/>`,
    ).join("");
    art = `<g transform="rotate(-6 200 130)"><rect x="74" y="78" width="252" height="112" rx="16" fill="#1e293b"/><rect x="82" y="86" width="236" height="96" rx="10" fill="#334155"/>${keys}<rect x="139" y="166" width="122" height="9" rx="4" fill="#94a3b8"/></g>`;
  } else if (label.startsWith("SonicWave")) {
    art = `<path d="M123 139v-28a77 77 0 0 1 154 0v28" fill="none" stroke="#1e293b" stroke-width="22"/><path d="M126 112a74 74 0 0 1 148 0" fill="none" stroke="${accentColor}" stroke-width="7"/><rect x="102" y="126" width="48" height="81" rx="20" fill="#334155"/><rect x="250" y="126" width="48" height="81" rx="20" fill="#334155"/><rect x="109" y="135" width="34" height="64" rx="15" fill="${accentColor}"/><rect x="257" y="135" width="34" height="64" rx="15" fill="${accentColor}"/>`;
  } else if (label.startsWith("ErgoGlide")) {
    art = `<path d="M200 65c-47 0-72 38-72 87 0 42 28 68 72 68s72-26 72-68c0-49-25-87-72-87z" fill="#1e293b"/><path d="M200 68v57" stroke="#cbd5e1" stroke-width="4"/><path d="M151 123c1-27 19-51 49-51v51z" fill="${accentColor}"/><rect x="194" y="80" width="12" height="28" rx="6" fill="#fed7aa"/>`;
  } else if (label.startsWith("Monitor")) {
    art = `<rect x="76" y="55" width="248" height="145" rx="12" fill="#1e293b"/><rect x="85" y="64" width="230" height="127" rx="5" fill="url(#screen)"/><path d="M200 200v28m-43 8h86" stroke="#475569" stroke-width="12" stroke-linecap="round"/>`;
  } else if (label.startsWith("Stand CNC")) {
    art = `<path d="m117 160 27-66q5-12 18-12h132q13 0 8 13l-25 65z" fill="#cbd5e1" stroke="#64748b" stroke-width="5"/><path d="m128 160 17 33q4 8 14 8h118q10 0 14-9l14-32z" fill="#94a3b8" stroke="#64748b" stroke-width="5"/><path d="M162 98h122l-19 51h-123z" fill="#e2e8f0"/>`;
  } else {
    art = `<rect x="126" y="83" width="148" height="111" rx="30" fill="#1e293b"/><rect x="136" y="93" width="128" height="91" rx="24" fill="${accentColor}"/><circle cx="200" cy="139" r="29" fill="#e0f2fe"/><circle cx="200" cy="139" r="19" fill="#0f172a"/><circle cx="200" cy="139" r="10" fill="${accentColor}"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="280" viewBox="0 0 400 280">
    <defs><linearGradient id="screen" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0f172a"/><stop offset=".55" stop-color="${accentColor}"/><stop offset="1" stop-color="#bae6fd"/></linearGradient></defs>
    <rect width="400" height="280" fill="${bgColor}"/><circle cx="200" cy="130" r="104" fill="${accentColor}" opacity=".08"/><ellipse cx="200" cy="222" rx="120" ry="12" fill="#0f172a" opacity=".1"/>
    ${art}<text x="200" y="260" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#334155" text-anchor="middle">${label}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const SLIDES_DATA = [
  {
    id: 1,
    title: "Siêu Sale Công Nghệ Tháng 11",
    subtitle:
      "Ưu đãi đến 35% cho bàn phím cơ, tai nghe wireless và phụ kiện chính hãng.",
    ctaText: "Khám phá ngay",
    ctaLink: "categories.html?group=sale",
    bg: "linear-gradient(120deg, #0f172a, #1e3a8a)",
  },
  {
    id: 2,
    title: "Bộ Sưu Tập Sản Phẩm Mới 2026",
    subtitle:
      "Thiết kế tối giản, hiệu năng mạnh mẽ, bảo hành chính hãng 24 tháng.",
    ctaText: "Xem sản phẩm mới",
    ctaLink: "categories.html?group=new",
    bg: "linear-gradient(120deg, #1e1b4b, #4338ca)",
  },
  {
    id: 3,
    title: "Top Thiết Bị Bán Chạy Nhất",
    subtitle:
      "Được hàng nghìn khách hàng đánh giá 5 sao cho làm việc và giải trí.",
    ctaText: "Xem sản phẩm hot",
    ctaLink: "categories.html?group=hot",
    bg: "linear-gradient(120deg, #111827, #9a3412)",
  },
];

const PRODUCTS_DATA = [
  {
    id: 1,
    name: "Bàn phím cơ KeyPro V2",
    price: 1450000,
    oldPrice: 1750000,
    group: "new",
    category: "keyboard",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=85",
    shortSpec: "Hot-swap • Wireless 3 mode • Pin 4000mAh",
    description:
      "Bàn phím cơ layout 75% gọn gàng, hỗ trợ kết nối Bluetooth 5.3, 2.4GHz và USB-C, gõ êm ái cho lập trình viên và dân văn phòng.",
  },
  {
    id: 2,
    name: "Tai nghe chống ồn SonicWave",
    price: 2190000,
    oldPrice: null,
    group: "new",
    category: "audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    shortSpec: "ANC chủ động • Pin 35 giờ • Sạc nhanh",
    description:
      "Tai nghe chụp tai chống ồn chủ động hiệu quả, âm bass cân bằng, đệm tai mềm mại đeo lâu không đau.",
  },
  {
    id: 3,
    name: "Chuột không dây ErgoGlide",
    price: 690000,
    oldPrice: null,
    group: "hot",
    category: "keyboard",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=85",
    shortSpec: "Cảm biến 26000 DPI • Siêu nhẹ 58g",
    description:
      "Chuột công thái học tối ưu cho thao tác nhanh và chính xác, switch bền bỉ lên đến 80 triệu lần nhấn.",
  },
  {
    id: 4,
    name: "Màn hình 27 inch IPS 144Hz",
    price: 4590000,
    oldPrice: 5200000,
    group: "hot",
    category: "monitor",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=900&q=85",
    shortSpec: '27" FHD IPS • 144Hz • 99% sRGB',
    description:
      "Màn hình viền mỏng hiển thị màu sắc trung thực, tần số quét cao mượt mà cho cả làm code, đồ họa và chơi game.",
  },
  {
    id: 5,
    name: "Giá đỡ laptop nhôm CNC",
    price: 320000,
    oldPrice: 490000,
    group: "sale",
    category: "monitor",
    image: "https://media.s-bol.com/6pR9408ng3kn/yPMExvz/550x615.jpg",
    shortSpec: "Hợp kim nhôm • Tản nhiệt tốt • Gập gọn",
    description:
      "Nâng tầm màn hình laptop ngang tầm mắt giúp giảm mỏi cổ, chất liệu nhôm nguyên khối chắc chắn.",
  },
  {
    id: 6,
    name: "Loa Bluetooth Mini Pulse",
    price: 790000,
    oldPrice: 1150000,
    group: "sale",
    category: "audio",
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=900&q=85",
    shortSpec: "Chống nước IPX6 • Âm thanh 360°",
    description:
      "Loa di động nhỏ gọn mang đi dã ngoại hoặc đặt bàn làm việc, pin nghe nhạc liên tục khoảng 14 giờ.",
  },
];

const STORES_DATA = [
  {
    name: "TechZone Cầu Giấy",
    address: "22 Tôn Thất Thuyết, Hà Nội",
    lat: 21.0285,
    lng: 105.7824,
  },
  {
    name: "TechZone Quận 1",
    address: "135 Nguyễn Huệ, TP. Hồ Chí Minh",
    lat: 10.7743,
    lng: 106.7038,
  },
  {
    name: "TechZone Hải Châu",
    address: "45 Nguyễn Văn Linh, Đà Nẵng",
    lat: 16.0544,
    lng: 108.2022,
  },
];

const COUPONS_DATA = {
  TECH10: 0.1,
  SALE20: 0.2,
};