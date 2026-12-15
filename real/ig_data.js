// Fetched from public Instagram profile pages (logged-out view) on 2026-12-14.
// multi = carousel (multi-image) post. Reels/clips are marked false.
// NOTE: maplebell_bellnet does not exist ("Profileは利用できません"), so "maple" uses the group account bellnet_kishokai.
(function(){
  function grid(id){ var a=[]; for(var i=1;i<=12;i++){ a.push('real/'+id+'/p'+(i<10?'0':'')+i+'.jpg'); } return a; }
  function hls(id, labels){ return labels.map(function(l,i){ return [l, 'real/'+id+'/hl'+(i+1)+'.jpg']; }); }
  var T=true, F=false;
  window.IG_DATA = {
    seven:{user:'sevenbell_bellnet', followers:'997',
      bio:'セブンベルクリニック【公式】\n稲沢市にある産科・婦人科・小児科「セブンベルクリニック」🍀\nお知らせや日々の様子を\nスタッフが更新します💁🏻‍♀️✨\n妊娠中や子育てママさんのフォロー歓迎🌷\n🔔ベルネット\n愛知・岐阜・静岡・大阪・千葉に展開する産婦人科グループ🌱\nグループで85,000件以上の分娩実績👶🏻\n#ベルネット #無痛分娩\nlinktr.ee/sevenbell_bellnet',
      hls:hls('seven',['求人募集','フォトスポット','食事🥢','当院からのお知らせ','託児','赤ちゃん🍼']),
      grid:grid('seven'), multi:[T,T,F,T,T,F,F,F,T,F,F,F],
      avatar:'real/seven/avatar.jpg', fetched:'2026-12-14'},
    maple:{user:'bellnet_kishokai', followers:'513', note:'maplebell_bellnet not found; group account used',
      bio:'ベルネット（産婦人科グループ）\nベルネットでは、「121,787」人の赤ちゃんが誕生しました。 （2025年7月1日現在）\n愛知県、岐阜県、静岡県、大阪府、千葉県、神奈川県に21のクリニック（産科・婦人科・不妊治療・小児科）を展開しています。\nwww.kishokai.or.jp',
      hls:[],
      grid:grid('maple'), multi:[T,F,T,T,T,T,T,F,T,T,T,T],
      avatar:'real/maple/avatar.jpg', fetched:'2026-12-14'},
    rose:{user:'rosebell_bellnet', followers:'1178',
      bio:'ローズベルクリニック【公式】\n岐阜県可児市の産科・婦人科・小児科「ローズベルクリニック」🍀\nお知らせや日々の様子をスタッフが更新✨\n🔔ベルネット\n愛知・岐阜・静岡・大阪・千葉に展開する産婦人科グループ🌱#無痛分娩\nグループで85,000件以上の分娩実績があります👶🏻\nlinktr.ee/rosebell_bellnetと他1人',
      hls:hls('rose',['イベント2026','イベント2025','お知らせご案内','🍀お食事🍀']),
      grid:grid('rose'), multi:[F,F,F,T,F,F,F,T,F,F,F,F],
      avatar:'real/rose/avatar.jpg', fetched:'2026-12-14'},
    green:{user:'greenbell_bellnet', followers:'920',
      bio:'グリーンベルクリニック【公式】\n豊田市の産婦人科「グリーンベルクリニック」🍀\nお知らせや日々の様子をスタッフが更新✨\n🔔ベルネット\n愛知・岐阜・静岡・大阪・千葉に展開する産婦人科グループ🌱\nグループで85,000件以上の分娩実績があります👶🏻\n#無痛分娩\nlinktr.ee/greenbell_bellnet',
      hls:hls('green',['シャンプーバー','外来担当医案内','入院中のお食事','お知らせ','ゴン太先生','採尿室のご案内','時間外入口']),
      grid:grid('green'), multi:[T,T,T,T,F,F,T,T,T,T,T,F],
      avatar:'real/green/avatar.jpg', fetched:'2026-12-14'},
    angel:{user:'angelbell_bellnet', followers:'1059',
      bio:'エンジェルベルホスピタル【公式】\nエンジェルベルホスピタル\n♦︎岡崎市産婦人科・小児科\n♦︎病院の最新情報を知りたい方\n♦︎日々の様子・お知らせを更新\n妊娠中や子育てママさんフォロー歓迎🌷\n🔔ベルネット\n愛知・岐阜・静岡・大阪・千葉に\n展開する産婦人科グループ🌱\nグループで85,000件以上の分娩実績があります👶🏻\nwww.angelbells.jp',
      hls:hls('angel',['求人情報','お産セット','12月産科外来担当医師','外来ツアー','病棟ツアー','新生児撮影サービス']),
      grid:grid('angel'), multi:[F,T,T,T,F,T,T,T,T,T,T,T],
      avatar:'real/angel/avatar.jpg', fetched:'2026-12-14'},
    royal:{user:'royalbell_bellnet', followers:'1170',
      bio:'ロイヤルベルクリニック【公式】\n名古屋市緑区の産科・婦人科・不妊治療・小児科「ロイヤルベルクリニック」🍀\nお知らせや日々の様子をスタッフが更新✨\n🔔ベルネット\n愛知・岐阜・静岡・大阪・千葉に展開する産婦人科グループ🌱\nグループで12万件以上の分娩実績があります👶🏻\n#無痛分娩\nwww.royalbell.jp',
      hls:hls('royal',['診療予約','ハイハイレース','求人情報','面会制限']),
      grid:grid('royal'), multi:[F,F,T,T,F,T,T,T,T,T,F,F],
      avatar:'real/royal/avatar.jpg', fetched:'2026-12-14'},
    forest:{user:'forestbell.clinic', followers:'1420',
      bio:'フォレストベルクリニック【公式】\n名古屋市守山区にある産科・婦人科・小児科「フォレストベルクリニック」です🍀\nお知らせや日々の様子を\nスタッフが更新します💁🏻‍♀️✨\n妊娠中や子育てママさんのフォロー歓迎🌷\n🔔ベルネット\n愛知・岐阜・静岡・大阪・千葉に展開する産婦人科グループ🌱\nグループで85,000件以上の分娩実績があります👶🏻\nlit.link/forestbellclinic',
      hls:hls('forest',['15周年感謝祭','フォロワー1000人','診療日のお知らせ','お食事','My first steiff','入院セットご紹介']),
      grid:grid('forest'), multi:[T,T,T,T,T,T,T,T,T,F,F,T],
      avatar:'real/forest/avatar.jpg', fetched:'2026-12-14'},
    park:{user:'parkbell_bellnet', followers:'945',
      bio:'パークベルクリニック【公式】\n豊橋市の産科・婦人科・小児科「パークベルクリニック」です🍀\nお知らせや日々の様子をスタッフが更新しています✨\n🔔ベルネット\n愛知・岐阜・静岡・大阪・千葉に展開する産婦人科グループ🌱グループで12万件以上の分娩実績があります👶🏻\n#無痛分娩\nwww.parkbell.jp',
      hls:hls('park',['教室スケジュール🌟','ハイハイレース','ハイハイレース','エコーダイアリー🍀','マスク着用について']),
      grid:grid('park'), multi:[F,F,T,T,F,T,T,T,T,F,T,T],
      avatar:'real/park/avatar.jpg', fetched:'2026-12-14'}
  };
})();
