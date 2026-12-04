// 汽水音乐净化 · Shadowrocket response script
// 移植自 ddgksf2013 的 QiShuiMusicAds.conf（V1.0.6）中的 jsonjq 规则：
//   /luna/me?         -> del(.reward_ad_banner)
//   /luna/card        -> del(.preview_guide)
//   /luna/search-block -> del(.search_chart_block)
//   /luna/activities  -> del(.activity_map)
//   /luna/feed/song-tab -> .items |= map(select(.type == "track"))
(function () {
  var url = $request.url || "";
  var body = $response.body;
  try {
    var obj = JSON.parse(body);
    if (/\/luna\/me\?/.test(url)) {
      delete obj.reward_ad_banner;
    } else if (/\/luna\/card/.test(url)) {
      delete obj.preview_guide;
    } else if (/\/luna\/search-block/.test(url)) {
      delete obj.search_chart_block;
    } else if (/\/luna\/activities/.test(url)) {
      delete obj.activity_map;
    } else if (/\/luna\/feed\/song-tab/.test(url)) {
      if (Array.isArray(obj.items)) {
        obj.items = obj.items.filter(function (it) { return it && it.type === "track"; });
      }
    }
    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    $done({});
  }
})();
