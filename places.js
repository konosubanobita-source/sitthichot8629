// ===== Places Data (Japan Version - 14 Places) =====
const PLACES = [
  {
    id: "sensoji",
    name: "วัดเซนโซจิ",
    area: "อาซากุสะ, โตเกียว",
    category: "วัด & วัฒนธรรม",
    tags: ["วัด", "ศาลเจ้า", "ถ่ายรูป"],
    desc: "วัดเก่าแก่ที่สุดในโตเกียว บรรยากาศญี่ปุ่นดั้งเดิม",
    img: "https://www.japankakkoii.com/wp-content/uploads/2016/07/guide-Asakusa-Sensoji-Temple.jpg",
    gallery: [
      "https://www.japankakkoii.com/wp-content/uploads/2016/07/guide-Asakusa-Sensoji-Temple.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVYLoWzJkTqeoan7c6Wt906QMyIMi35cgFFg&s",
      "https://digjapan.travel/files/topics/7096_ext_02_th_0.jpg",
      "https://chillchilljapan.com/wp-content/uploads/2020/11/pixta_64757231_M.jpg"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Sensoji+Temple"
  },
  {
    id: "tokyo-skytree",
    name: "โตเกียวสกายทรี",
    area: "โตเกียว",
    category: "เมือง",
    tags: ["จุดชมวิว", "เมือง", "ถ่ายรูป"],
    desc: "หอคอยที่สูงที่สุดในญี่ปุ่น มองเห็นวิวโตเกียวแบบพาโนรามา",
    img: "https://www.govivigo.com/content/ideas/5633/56339a3bec60adb92a8b45c2-2-full-ideas.jpg",
    gallery: [
      "https://www.govivigo.com/content/ideas/5633/56339a3bec60adb92a8b45c2-2-full-ideas.jpg",
      "https://img.activityjapan.com/wi/tokyo-skytree-attractions2.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN1EUUXAywyIJv4gsedolOONOQyUgJs_sPnw&s",
      "https://www.taladtour.co.th/img/article_8915219458.jpg"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Tokyo+Skytree"
  },
  {
    id: "fushimi-inari",
    name: "ศาลเจ้าฟุชิมิอินาริ",
    area: "เกียวโต",
    category: "ศาลเจ้า",
    tags: ["เสาโทริอิ", "เดินเขา", "ถ่ายรูป"],
    desc: "ศาลเจ้าชื่อดังกับเสาโทริอิสีแดงนับพัน",
    img: "https://resources.matcha-jp.com/resize/480x2000/2022/02/14-122638.webp",
    gallery: [
      "https://resources.matcha-jp.com/resize/480x2000/2022/02/14-122638.webp",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB_EU6rrlvKnb4VSA6c0Sj5uJrU5Fhl4P-Bg&s",
      "https://file-service.lnwtiao.com/f/s3/27194c16-8666-4091-bffb-9694a6260d23.jpg",
      "https://d28dpoj42hxr8c.cloudfront.net/files/topics/12114_ext_02_th_0.jpg?v=1532170332"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Fushimi+Inari+Taisha"
  },
  {
    id: "kiyomizu",
    name: "วัดคิโยมิสุเดระ",
    area: "เกียวโต",
    category: "วัด & ประวัติศาสตร์",
    tags: ["วัด", "มรดกโลก", "วิว"],
    desc: "วัดไม้ชื่อดัง มองเห็นวิวเมืองเกียวโตสวยมาก",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIZ8D3JAsX4TNKsfe4A6DK1UES6Kj8bPhVOw&s",
    gallery: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIZ8D3JAsX4TNKsfe4A6DK1UES6Kj8bPhVOw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc6iy-hekehzF3pR2cus6rSCSOJnzIMKqNDA&s",
      "https://content.fun-japan.jp/renewal-prod/cms/articles/content/1c0b4aed780aa16d3c2a143a739933b2e5ae8a7d.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7R7HQVjgU6B5gzrSjmhvEiksXCltmEs-bzw&s"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Kiyomizu-dera"
  },
  {
    id: "arashiyama",
    name: "ป่าไผ่อาราชิยามะ",
    area: "เกียวโต",
    category: "ธรรมชาติ/ชิลล์",
    tags: ["ป่าไผ่", "เดินเล่น", "ธรรมชาติ"],
    desc: "ทางเดินท่ามกลางป่าไผ่ บรรยากาศสงบ",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEco8Qlhwd3F4CTlGtW3yMoOhu0eUiRp3fjQ&s",
    gallery: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEco8Qlhwd3F4CTlGtW3yMoOhu0eUiRp3fjQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPR8aEDUhsYVvhHvJh6KkP7kw_pZSc9GMPEg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpQMYvSZDog4DfIitWD7SgRgo8x6NpPxWmFA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmQbgrwMcAVJ-zl3ECm9m_SPSaDsI_-y9xoQ&s"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Arashiyama+Bamboo+Grove"
  },
  {
    id: "osaka-castle",
    name: "ปราสาทโอซาก้า",
    area: "โอซาก้า",
    category: "ปราสาทญี่ปุ่น",
    tags: ["ปราสาท", "ประวัติศาสตร์", "ถ่ายรูป"],
    desc: "ปราสาทญี่ปุ่นชื่อดัง รายล้อมด้วยสวนสวย",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROuNYPHdpnrILxZt2lO9Jpb4UmeRy65VOixQ&s",
    gallery: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROuNYPHdpnrILxZt2lO9Jpb4UmeRy65VOixQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFP7xHo21wBu7eWdzw4y1-NJTRir9YgFzN5w&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTR6GSSIdb9rdqVUc3dGHvNRt-jMddK8XueQ&s",
      "https://file-service.lnwtiao.com/f/s3/ffec753a-e924-4411-9ac2-c18965cbf95f.jpg"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Osaka+Castle"
  },
  {
    id: "dotonbori",
    name: "โดทงโบริ",
    area: "โอซาก้า",
    category: "ตลาด/อาหาร",
    tags: ["สตรีทฟู้ด", "กลางคืน", "ช้อป"],
    desc: "แหล่งกินเที่ยวชื่อดังของโอซาก้า คึกคักตลอดคืน",
    img: "https://chillchilljapan.com/wp-content/uploads/2017/01/pixta_54646904_M.jpg",
    gallery: [
      "https://chillchilljapan.com/wp-content/uploads/2017/01/pixta_54646904_M.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1ZyTCSfJ4Ef5tR7SSjgaB_WYPQli-2emxbQ&s",
      "https://www.pelago.com/img/collections/dotonbori/0710-0837_dotonbori-osaka.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyT9tTAO4U6PthEeVxYWp9kHqpK6_us_dOiQ&s"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Dotonbori+Osaka"
  },
  {
    id: "mount-fuji",
    name: "ภูเขาไฟฟูจิ",
    area: "ชิซุโอกะ / ยามานาชิ",
    category: "แลนด์มาร์ก",
    tags: ["ภูเขาไฟ", "วิว", "สัญลักษณ์ญี่ปุ่น"],
    desc: "ภูเขาที่สูงที่สุดในญี่ปุ่น แลนด์มาร์กระดับโลก",
    img: "https://resources.matcha-jp.com/resize/720x2000/2024/12/24-216764.webp",
    gallery: [
      "https://resources.matcha-jp.com/resize/720x2000/2024/12/24-216764.webp",
      "https://vstatic.vietnam.vn/vietnam/resource/IMAGE/2025/1/20/e3f6b53a34b94144999eb05adc7ca3be",
      "https://travel.fav-agoodtime.com/wp-content/uploads/6-356-680x415.png",
      "https://www.bangkokbanksme.com/uploads/topics/15671361544539.jpg"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Mount+Fuji"
  },
  {
    id: "hakone-lake-ashi",
    name: "ทะเลสาบอาชิ",
    area: "ฮาโกเนะ",
    category: "ธรรมชาติ/ชิลล์",
    tags: ["ทะเลสาบ", "วิวฟูจิ", "พักผ่อน"],
    desc: "ทะเลสาบวิวฟูจิ เหมาะล่องเรือและพักผ่อน",
    img: "https://upload.wikimedia.org/wikipedia/commons/c/c5/LakeAshi_and_MtFuji_Hakone.JPG",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/c/c5/LakeAshi_and_MtFuji_Hakone.JPG",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbY98bKFPIbRRG55RCxnqNB1XWj1DuSm9wLA&s",
      "https://chillchilljapan.com/wp-content/uploads/2024/10/LINE_ALBUM_Lake-ashinoko_241001_8-760x506.jpg",
      "https://www.snowmonkeyresorts.com/wp-content/uploads/2020/07/3538478_m-1024x680-2.jpg"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Lake+Ashi"
  },
  {
    id: "nara-park",
    name: "สวนกวางนารา",
    area: "นารา",
    category: "แลนด์มาร์ก",
    tags: ["กวาง", "สวน", "ถ่ายรูป"],
    desc: "สวนสาธารณะชื่อดัง มีกวางเดินอิสระ",
    img: "https://d1grca2t3zpuug.cloudfront.net/2024/11/6731bc7dd9a92-870x500.webp",
    gallery: [
      "https://d1grca2t3zpuug.cloudfront.net/2024/11/6731bc7dd9a92-870x500.webp",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReoP5Ci4zznZar0-r8p0fV7BPIbPS3W7Ph_Q&s",
      "https://file-service.lnwtiao.com/f/s3/c370abb5-f280-4b59-a92c-c16dc331dd26.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoHgRshAVQPkv-_MQL3imk385rVzVdqy9HHQ&s"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Nara+Park"
  },
  {
    id: "shibuya-crossing",
    name: "สี่แยกชิบูยะ",
    area: "โตเกียว",
    category: "เมือง",
    tags: ["เมือง", "วัยรุ่น", "กลางคืน"],
    desc: "สี่แยกที่พลุกพล่านที่สุดในโลก",
    img: "https://d1grca2t3zpuug.cloudfront.net/2024/09/66f14edc3800c-870x500.webp",
    gallery: [
      "https://d1grca2t3zpuug.cloudfront.net/2024/09/66f14edc3800c-870x500.webp",
      "https://www.hashcorner.com/wp-content/uploads/2024/02/Tokyo-Shibuya-Crossing-04.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD2Vu4vFr9-X5Wq8X2WIUYnCPJTO8-P6LfoQ&s",
      "https://mpics.mgronline.com/pics/Images/561000005553201.JPEG"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Shibuya+Crossing"
  },
  {
    id: "hokkaido-farm",
    name: "ฟาร์มโทมิตะ",
    area: "ฮอกไกโด",
    category: "ธรรมชาติ/ชิลล์",
    tags: ["ดอกไม้", "ทุ่งลาเวนเดอร์", "ถ่ายรูป"],
    desc: "ทุ่งดอกไม้ชื่อดังของฮอกไกโด สวยมากช่วงหน้าร้อน",
    img: "https://lovelysmiletour.com/wp-content/uploads/2023/07/tomita-farm.jpg",
    gallery: [
      "https://lovelysmiletour.com/wp-content/uploads/2023/07/tomita-farm.jpg",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2ROXqTayUMUQwvSomGCPI5Nk1EyYCAsbOtQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSc6cClt91nnR6MKWEfHkPlTspFQ5GMygrNjA&s",
      "https://mushroomtravelpage.b-cdn.net/wp-content/uploads/2021/10/main-1024x335.jpg"
    ],
    map: "https://www.google.com/maps/search/?api=1&query=Farm+Tomita+Hokkaido"
  }
];
