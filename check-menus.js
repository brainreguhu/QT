/** check.html 與 checklist.html 共用的分類、廠商、樓層、位置選單。 */
export const FLOOR_OPTIONS = ["B5F", "B4F", "B3F", "B2F", "B1F", "1F", "1MF", "2F", "3F", "4F", "5F", "6F", "7F", "8F", "9F", "10F", "11F", "12F", "13F", "14F", "15F", "16F", "17F", "R1F", "R2F", "R3F", "PRF"];
export const CATEGORY_OPTIONS = ["品管缺失", "客變缺失", "驗屋缺失", "待辦", "記錄"];
export const LOCATION_TREE = {
  "戶內A": {
    "A1": ["客廳","餐廳","主浴","客浴","廚房","主臥室","臥室1","臥室2","臥室3","和室","露台","前陽台","後陽台","全室","管道間"],
    "A2": ["客廳","餐廳","主浴","客浴","廚房","主臥室","臥室1","臥室2","臥室3","和室","露台","前陽台","後陽台","全室","管道間"],
    "A3": ["客廳","餐廳","主浴","客浴","廚房","主臥室","臥室1","臥室2","臥室3","和室","露台","前陽台","後陽台","全室","管道間"],
    "A5": ["客廳","餐廳","主浴","客浴","廚房","主臥室","臥室1","臥室2","臥室3","和室","露台","前陽台","後陽台","全室","管道間"],
    "A6": ["客廳","餐廳","主浴","客浴","廚房","主臥室","臥室1","臥室2","臥室3","和室","露台","前陽台","後陽台","全室","管道間"]
  },
    "戶內B": {
    "B1": ["客廳","餐廳","主浴","客浴","廚房","主臥室","臥室1","臥室2","臥室3","和室","露台","前陽台","後陽台","全室","管道間"],
    "B2": ["客廳","餐廳","主浴","客浴","廚房","主臥室","臥室1","臥室2","臥室3","和室","露台","前陽台","後陽台","全室","管道間"],
    "B3": ["客廳","餐廳","主浴","客浴","廚房","主臥室","臥室1","臥室2","臥室3","和室","露台","前陽台","後陽台","全室","管道間"],
    "B5": ["客廳","餐廳","主浴","客浴","廚房","主臥室","臥室1","臥室2","臥室3","和室","露台","前陽台","後陽台","全室","管道間"],
    "B6": ["客廳","餐廳","主浴","客浴","廚房","主臥室","臥室1","臥室2","臥室3","和室","露台","前陽台","後陽台","全室","管道間"],
    "B7": ["客廳","餐廳","主浴","客浴","廚房","主臥室","臥室1","臥室2","臥室3","和室","露台","前陽台","後陽台","全室","管道間"]
  },
    "店鋪": {
    "A1": ["樓梯","廁所"],
    "A2": ["樓梯","廁所"],
    "A3": ["樓梯","廁所"],
    "A5": ["樓梯","廁所"],
    "A6": ["樓梯","廁所"],
    "A7": ["樓梯","廁所"],
    "A8": ["樓梯","廁所"],
    "A9": ["樓梯","廁所"],
    "A10": ["樓梯","廁所"],
    "A11": ["樓梯","廁所"]    
  },
  "公設": {
    "管委會": ["大廳","兒遊室","防災中心","健身房A","健身房B","瑜伽教室A","瑜伽教室B"],
    "廁所": ["廁所"], "梯廳": ["梯廳"], "電梯廳": ["電梯廳"],
    "樓梯間": ["A1梯","A2梯","B1梯","B2梯"]
  },
  "外牆": { 
    "外牆A": ["全區","A1","A2","A3","A5","A6","A1梯","A2梯","電梯廳"],
    "外牆B": ["全區","B1","B2","B3","B5","B6","B7","B1梯","B2梯","電梯廳"]
    },
  "地下室": {
    "公設": ["樓梯間","電梯廳","第二門廳","車道","停車位","機機位"],
    "機房": ["台電受電室","垃圾儲藏室","電信機房","發電機房","消防機房","泵浦室","水箱"]
  },
  "景觀": { "景觀中庭/花台": ["整區"], "人行道": ["整區"], "水溝": ["整區"], "騎樓": ["整區"] }
};
export const VENDOR_TREE = {
  "結構": ["放樣","模板","鋼筋","鷹架","壓送","防水","石膏磚","打石","土木"],
  "機電": ["機電","給排水","強弱電","消防","監控","燈光"],
  "內部裝修": ["泥作","石膏磚","油漆","SPC地坪","矽酸鈣天花","木門","玻璃","矽利康","收邊條","踢腳板"],
  "外部裝修": ["泥作-丁掛磚","石材","鐵件/金屬包板","玻璃"],
  "開口設備": ["鋁門窗","金屬門","防火門","木門","鐵捲門","防水閘門","維修孔/檢修門","鐵件","玻璃"],
  "浴室設備": ["鏡櫃.浴櫃","面盆","檯面","龍頭.蓮蓬頭","馬桶","淋浴拉門","暖風機","毛巾架","矽利康"],
  "廚房陽台設備": ["廚具(及設備)","烤漆玻璃","企口天花","曬衣架"],
  "其他設備": ["防水閘門","冷氣","電梯","停車場設備","EPOXY","樓梯扶手","刮泥墊","廣告招牌","燈光","案名字","鐵件類"],
  "地工": ["尚無開項"],
  "工務所": ["兆龍","漴楠","維哲","建男","粗工","公司","冠宏"]
};


export function floorStorageKey(zone) {
  return `check-floor-cascade-config-${zone}`;
}

export function locationStorageKey(zone) {
  return `check-location-cascade-config-${zone}`;
}

export function vendorStorageKey(zone) {
  return `check-vendor-cascade-config-${zone}`;
}

function loadCascadeConfig(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.items) || parsed.items.length === 0) {
      return null;
    }
    return parsed;
  } catch (_) {
    return null;
  }
}

function flattenFloorOptions(items, layerCount) {
  const depth = Math.max(1, Number(layerCount) || 1);
  const out = [];
  const walk = (nodes, path, level) => {
    for (const node of nodes || []) {
      const label = String(node && node.label != null ? node.label : "").trim();
      if (!label) continue;
      const next = path.concat(label);
      const children = Array.isArray(node.children) ? node.children : [];
      if (level >= depth || children.length === 0) out.push(next.join("/"));
      else walk(children, next, level + 1);
    }
  };
  walk(items, [], 1);
  return out;
}

function cascadeItemsToLocationTree(items, layerCount) {
  const depth = Math.max(1, Number(layerCount) || 3);
  const tree = {};
  for (const n1 of items || []) {
    const l1 = String(n1 && n1.label != null ? n1.label : "").trim();
    if (!l1) continue;
    const level2 = {};
    if (depth >= 2) {
      for (const n2 of n1.children || []) {
        const l2 = String(n2 && n2.label != null ? n2.label : "").trim();
        if (!l2) continue;
        const level3 = [];
        if (depth >= 3) {
          for (const n3 of n2.children || []) {
            const l3 = String(n3 && n3.label != null ? n3.label : "").trim();
            if (l3) level3.push(l3);
          }
        }
        level2[l2] = level3;
      }
    }
    tree[l1] = level2;
  }
  return tree;
}

function cascadeItemsToVendorTree(items) {
  const tree = {};
  for (const n1 of items || []) {
    const group = String(n1 && n1.label != null ? n1.label : "").trim();
    if (!group) continue;
    const options = [];
    for (const n2 of n1.children || []) {
      const name = String(n2 && n2.label != null ? n2.label : "").trim();
      if (name) options.push(name);
    }
    tree[group] = options;
  }
  return tree;
}

function vendorGroupsFromTree(tree) {
  return Object.keys(tree || {}).map((group) => ({
    group,
    options: (Array.isArray(tree[group]) ? tree[group] : [])
      .map((name) => String(name ?? "").trim())
      .filter(Boolean),
  })).filter((group) => group.options.length > 0);
}

function isCascadeConfig(value) {
  return !!(value && typeof value === "object" && Array.isArray(value.items) && value.items.length);
}

/** 該工區 check.html 實際使用的選單。remote 為共用資料庫內容，否則用這台裝置存過的選單。 */
export function menusForZone(zone, remote) {
  const shared = remote || {};
  const floorSaved = isCascadeConfig(shared.floor) ? shared.floor : loadCascadeConfig(floorStorageKey(zone));
  const locationSaved = isCascadeConfig(shared.location) ? shared.location : loadCascadeConfig(locationStorageKey(zone));
  const vendorSaved = isCascadeConfig(shared.vendor) ? shared.vendor : loadCascadeConfig(vendorStorageKey(zone));
  const vendorTree = vendorSaved ? cascadeItemsToVendorTree(vendorSaved.items) : VENDOR_TREE;
  const floors = floorSaved ? flattenFloorOptions(floorSaved.items, floorSaved.layerCount) : FLOOR_OPTIONS.slice();
  const locationTree = locationSaved
    ? cascadeItemsToLocationTree(locationSaved.items, locationSaved.layerCount)
    : LOCATION_TREE;
  return {
    categories: CATEGORY_OPTIONS.slice(),
    vendorGroups: vendorGroupsFromTree(vendorTree),
    floors: floors.length ? floors : FLOOR_OPTIONS.slice(),
    locationTree: Object.keys(locationTree).length ? locationTree : LOCATION_TREE,
  };
}
