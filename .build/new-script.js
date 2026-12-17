(function(){
  'use strict';

  /* ───────────────────────── 데이터 ───────────────────────── */
  var CATS = ['한식','중식','일식','양식','아시안','분식','치킨·패스트푸드'];
  var CAT_EMOJI = {'한식':'🍚','중식':'🥢','일식':'🍣','양식':'🍝','아시안':'🍜','분식':'🍢','치킨·패스트푸드':'🍗'};
  var CAT_HUE = {'한식':8,'중식':26,'일식':198,'양식':278,'아시안':152,'분식':46,'치킨·패스트푸드':338};
  var CAT_SAT = {'한식':66,'중식':82,'일식':58,'양식':52,'아시안':52,'분식':85,'치킨·패스트푸드':64};

  // [이름, 이모지, 카테고리, 가격(원), 시간대(l 점심 / d 저녁 / n 야식), 대상(s 혼밥 / g 다인)]
  var RAW = [
    /* ── 한식 ── */
    ['김치찌개','🍲','한식',9000,'ldn','sg'],
    ['된장찌개','🍲','한식',9000,'ldn','sg'],
    ['순두부찌개','🍲','한식',9500,'ldn','sg'],
    ['청국장','🍲','한식',9000,'ld','sg'],
    ['동태찌개','🍲','한식',12000,'ld','sg'],
    ['김치찜','🍖','한식',16000,'ld','g'],
    ['제육볶음','🥩','한식',11000,'ldn','sg'],
    ['두루치기','🥘','한식',12000,'ld','sg'],
    ['비빔밥','🥗','한식',10000,'l','sg'],
    ['돌솥비빔밥','🍚','한식',12000,'l','sg'],
    ['보리밥','🥗','한식',10000,'l','s'],
    ['백반·한정식','🍱','한식',12000,'ld','sg'],
    ['불고기','🥩','한식',16000,'ld','sg'],
    ['갈비찜','🍖','한식',26000,'dn','g'],
    ['LA갈비','🥩','한식',32000,'dn','g'],
    ['삼겹살','🥓','한식',18000,'dn','g'],
    ['차돌박이','🥩','한식',25000,'dn','g'],
    ['수육','🍖','한식',22000,'dn','g'],
    ['보쌈','🥬','한식',22000,'dn','g'],
    ['족발','🍖','한식',24000,'dn','g'],
    ['찜닭','🍗','한식',22000,'dn','g'],
    ['닭도리탕','🍲','한식',23000,'dn','g'],
    ['닭갈비','🍳','한식',14000,'ld','sg'],
    ['닭한마리','🍲','한식',25000,'dn','g'],
    ['닭발','🌶️','한식',16000,'dn','g'],
    ['곱창','🍢','한식',20000,'dn','g'],
    ['막창','🍢','한식',19000,'dn','g'],
    ['육회','🥩','한식',20000,'dn','g'],
    ['감자탕','🍲','한식',21000,'dn','g'],
    ['뼈해장국','🍲','한식',10000,'ldn','sg'],
    ['돼지국밥','🍜','한식',10000,'ldn','sg'],
    ['순대국밥','🍲','한식',10000,'ldn','sg'],
    ['설렁탕','🍜','한식',12000,'ld','sg'],
    ['곰탕','🍜','한식',13000,'ld','sg'],
    ['내장탕','🍲','한식',12000,'dn','sg'],
    ['추어탕','🍲','한식',12000,'ld','sg'],
    ['황태해장국','🍲','한식',11000,'dn','sg'],
    ['콩나물국밥','🍜','한식',9000,'ldn','sg'],
    ['국밥','🍜','한식',9000,'ldn','sg'],
    ['해장국','🍲','한식',10000,'dn','sg'],
    ['시래기국','🍲','한식',9000,'ld','sg'],
    ['아구찜','🐟','한식',28000,'dn','g'],
    ['해물찜','🦐','한식',30000,'dn','g'],
    ['조개구이','🐚','한식',25000,'dn','g'],
    ['해물탕','🦐','한식',35000,'dn','g'],
    ['매운탕','🐟','한식',25000,'dn','g'],
    ['오리백숙','🦆','한식',32000,'dn','g'],
    ['닭백숙','🍲','한식',30000,'dn','g'],
    ['홍어삼합','🐟','한식',35000,'dn','g'],
    ['삼계탕','🍲','한식',16000,'ld','sg'],
    ['오징어볶음','🦑','한식',14000,'ld','sg'],
    ['낙지볶음','🐙','한식',16000,'ldn','sg'],
    ['갈치조림','🐟','한식',18000,'ld','sg'],
    ['고등어구이','🐟','한식',13000,'ld','sg'],
    ['잡채','🍜','한식',12000,'ld','sg'],
    ['냉면','🍜','한식',11000,'ld','sg'],
    ['막국수','🍜','한식',11000,'l','s'],
    ['잔치국수','🍜','한식',8000,'ld','s'],
    ['칼국수','🍜','한식',9000,'ld','sg'],
    ['수제비','🍲','한식',9000,'ld','sg'],
    ['비빔국수','🍜','한식',9000,'ld','s'],
    ['떡국','🍲','한식',9000,'ld','sg'],
    ['만두국','🥟','한식',9000,'ld','s'],
    ['파전','🥘','한식',15000,'dn','g'],
    ['김치전','🥞','한식',13000,'dn','g'],
    ['감자전','🥞','한식',15000,'dn','g'],
    ['부대찌개','🍲','한식',13000,'ldn','g'],
    ['갈비탕','🍲','한식',14000,'ld','sg'],

    /* ── 중식 ── */
    ['짜장면','🍜','중식',8000,'ldn','s'],
    ['간짜장','🍜','중식',9000,'ldn','s'],
    ['쟁반짜장','🍜','중식',10000,'ld','g'],
    ['짬뽕','🍜','중식',9500,'ldn','s'],
    ['볶음밥','🍚','중식',8500,'ldn','s'],
    ['탕수육','🍖','중식',15000,'ldn','g'],
    ['꿔바로우','🍖','중식',18000,'dn','g'],
    ['깐풍기','🍗','중식',18000,'dn','g'],
    ['유린기','🐔','중식',19000,'dn','g'],
    ['고추잡채','🌶️','중식',17000,'dn','g'],
    ['팔보채','🥘','중식',22000,'d','g'],
    ['깐쇼새우','🦐','중식',23000,'d','g'],
    ['동파육','🥘','중식',24000,'dn','g'],
    ['양장피','🥗','중식',25000,'dn','g'],
    ['마파두부','🌶️','중식',14000,'ld','sg'],
    ['딤섬','🥟','중식',12000,'ld','sg'],
    ['군만두','🥟','중식',7000,'dn','s'],
    ['양꼬치','🍢','중식',19000,'dn','g'],
    ['훠궈','🍲','중식',24000,'dn','g'],
    ['마라탕','🌶️','중식',11000,'ldn','s'],
    ['마라샹궈','🌶️','중식',21000,'dn','g'],
    ['오향장육','🥩','중식',20000,'dn','g'],
    ['울면','🍜','중식',9000,'ld','s'],

    /* ── 일식 ── */
    ['초밥','🍣','일식',18000,'ld','sg'],
    ['회전초밥','🍣','일식',15000,'ld','sg'],
    ['사시미','🍣','일식',25000,'dn','g'],
    ['라멘','🍜','일식',10500,'ldn','s'],
    ['우동','🍜','일식',9000,'ld','s'],
    ['소바','🍜','일식',11000,'ld','s'],
    ['냉모밀','🍜','일식',11000,'l','sg'],
    ['규동','🍚','일식',9500,'ld','s'],
    ['카츠동','🍚','일식',11000,'ld','s'],
    ['사케동','🍣','일식',14000,'ld','s'],
    ['텐동','🍤','일식',13000,'ld','s'],
    ['오야코동','🍚','일식',10000,'ld','s'],
    ['장어덮밥','🍱','일식',24000,'ld','s'],
    ['돈까스','🍱','일식',11000,'ld','sg'],
    ['규카츠','🥩','일식',22000,'dn','sg'],
    ['야키토리','🍢','일식',20000,'dn','g'],
    ['이자카야 안주','🍶','일식',22000,'dn','g'],
    ['오마카세','🍣','일식',45000,'d','sg'],
    ['마제소바','🍜','일식',12000,'ld','s'],
    ['오코노미야키','🍳','일식',15000,'dn','g'],
    ['타코야키','🐙','일식',12000,'dn','sg'],
    ['스키야키','🍲','일식',26000,'dn','g'],
    ['샤브샤브','🍲','일식',23000,'ldn','g'],
    ['치킨난반','🍗','일식',15000,'ld','sg'],
    ['카레라이스','🍛','일식',10000,'ld','sg'],

    /* ── 양식 ── */
    ['파스타','🍝','양식',15000,'ld','sg'],
    ['뇨끼','🥟','양식',16000,'ld','sg'],
    ['라자냐','🍝','양식',17000,'ld','sg'],
    ['스테이크','🥩','양식',33000,'dn','g'],
    ['함박스테이크','🍖','양식',15000,'ld','sg'],
    ['피자','🍕','양식',19000,'ldn','g'],
    ['수제버거','🍔','양식',11000,'ldn','sg'],
    ['리조또','🍚','양식',14000,'ld','sg'],
    ['샐러드','🥗','양식',10000,'l','s'],
    ['브런치','🍳','양식',16000,'l','sg'],
    ['감바스','🍤','양식',21000,'dn','g'],
    ['바베큐','🍖','양식',32000,'dn','g'],
    ['폭립','🍖','양식',28000,'dn','g'],
    ['파에야','🥘','양식',25000,'dn','g'],
    ['타코','🌮','양식',12000,'ldn','sg'],
    ['부리또','🌯','양식',11000,'ld','s'],
    ['퀘사디아','🫓','양식',13000,'dn','sg'],
    ['샌드위치','🥪','양식',9000,'l','s'],
    ['오믈렛','🍳','양식',12000,'ld','sg'],
    ['와인바','🍷','양식',32000,'dn','g'],

    /* ── 아시안 ── */
    ['쌀국수','🍜','아시안',11000,'ldn','s'],
    ['분짜','🥢','아시안',16000,'ld','sg'],
    ['반미','🥖','아시안',9000,'l','s'],
    ['팟타이','🍜','아시안',14000,'ld','sg'],
    ['똠양꿍','🍲','아시안',15000,'ldn','g'],
    ['나시고랭','🍚','아시안',13000,'ld','sg'],
    ['카오팟','🍚','아시안',12000,'ldn','s'],
    ['월남쌈','🥬','아시안',18000,'dn','g'],
    ['반세오','🥢','아시안',15000,'dn','g'],
    ['인도커리','🍛','아시안',14000,'ldn','sg'],
    ['탄두리치킨','🍗','아시안',20000,'dn','g'],
    ['푸팟퐁커리','🍤','아시안',28000,'dn','g'],
    ['커리&난','🍛','아시안',15000,'ld','sg'],

    /* ── 분식 ── */
    ['떡볶이','🌶️','분식',6000,'ldn','sg'],
    ['로제떡볶이','🍝','분식',8000,'ldn','sg'],
    ['순대','🍢','분식',6000,'dn','sg'],
    ['모둠튀김','🍤','분식',6000,'dn','g'],
    ['김밥','🍙','분식',5000,'l','s'],
    ['라볶이','🍜','분식',7000,'ldn','sg'],
    ['어묵','🍢','분식',5000,'dn','s'],
    ['쫄면','🍜','분식',8000,'ld','s'],
    ['핫도그','🌭','분식',5000,'dn','s'],
    ['컵밥','🍚','분식',6000,'l','s'],
    ['길거리토스트','🍞','분식',5000,'l','s'],
    ['닭강정','🍗','분식',9000,'dn','sg'],
    ['김치만두','🥟','분식',8000,'ldn','sg'],

    /* ── 치킨·패스트푸드 ── */
    ['후라이드 치킨','🍗','치킨·패스트푸드',18000,'dn','g'],
    ['양념 치킨','🍗','치킨·패스트푸드',20000,'dn','g'],
    ['간장 치킨','🍗','치킨·패스트푸드',20000,'dn','g'],
    ['순살 치킨','🍗','치킨·패스트푸드',21000,'dn','g'],
    ['반반 치킨','🍗','치킨·패스트푸드',20000,'dn','g'],
    ['치킨 세트(2인)','🍗','치킨·패스트푸드',26000,'dn','g'],
    ['치킨버거','🍔','치킨·패스트푸드',7000,'ldn','s'],
    ['맥도날드 세트','🍟','치킨·패스트푸드',9500,'ldn','s'],
    ['롯데리아 세트','🍔','치킨·패스트푸드',8500,'ld','s'],
    ['버거킹 세트','🍔','치킨·패스트푸드',11000,'ldn','s'],
    ['서브웨이','🥪','치킨·패스트푸드',9500,'ld','s'],
    ['감자튀김','🍟','치킨·패스트푸드',4500,'dn','s'],
    ['치즈볼','🧀','치킨·패스트푸드',5000,'dn','s']
  ];

  var BUILTIN_VER = '2026-12-18.menu3';

  function mk(raw){
    var f = raw[4] || 'ld';
    var t = [];
    if(f.indexOf('l') !== -1) t.push('lunch');
    if(f.indexOf('d') !== -1) t.push('dinner');
    if(f.indexOf('n') !== -1) t.push('night');
    var who = raw[5] || 'sg';
    return {
      id:'b:'+raw[0], n:raw[0], e:raw[1], c:raw[2], p:raw[3], t:t,
      solo: who.indexOf('s') !== -1, group: who.indexOf('g') !== -1, custom:false
    };
  }
  var BUILTIN = RAW.map(mk);

  var LS = {
    custom:'menuRoulette.custom.v1',
    hidden:'menuRoulette.hidden.v1',
    ver:'menuRoulette.builtinVer.v1'
  };
  function readJSON(key, fallback){
    try{ var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch(e){ return fallback; }
  }
  function writeJSON(key, val){
    try{ localStorage.setItem(key, JSON.stringify(val)); }catch(e){}
  }

  /* ── 저장값 정리: 기본 메뉴가 새 버전으로 바뀌어도 바로 반영되게 ── */
  var custom = readJSON(LS.custom, []);
  var hidden = readJSON(LS.hidden, []);
  if(!Array.isArray(custom)) custom = [];
  if(!Array.isArray(hidden)) hidden = [];

  custom = custom.map(function(m){
    var t = (m.t || []).filter(function(x){ return x === 'lunch' || x === 'dinner' || x === 'night'; });
    if(!t.length) t = ['lunch','dinner'];
    return {
      id: m.id || ('c:' + Date.now().toString(36) + Math.random().toString(36).slice(2,5)),
      n: m.n || '내 메뉴',
      e: m.e || '🍽️',
      c: CATS.indexOf(m.c) === -1 ? '한식' : m.c,
      p: (typeof m.p === 'number' && m.p >= 0) ? m.p : 8000,
      t: t,
      solo: m.solo !== false,
      group: m.group !== false,
      custom: true
    };
  });

  var builtinIds = {};
  BUILTIN.forEach(function(m){ builtinIds[m.id] = true; });
  hidden = hidden.filter(function(id){ return builtinIds[id]; });
  writeJSON(LS.custom, custom);
  writeJSON(LS.hidden, hidden);
  try{ localStorage.setItem(LS.ver, BUILTIN_VER); }catch(e){}

  /* ───────────────────────── 상태 ───────────────────────── */
  var state = { time:'all', price:'all', solo:false, cats:{} };
  CATS.forEach(function(c){ state.cats[c] = true; });

  var rotation = 0;
  var spinning = false;
  var display = [];
  var current = null;
  var highlightId = null;
  var lastDense = false;
  var soundOn = true;
  var lastSpinCount = 0;

  /* ───────────────────────── 유틸 ───────────────────────── */
  function $(sel, root){ return (root||document).querySelector(sel); }
  function won(n){ return new Intl.NumberFormat('ko-KR').format(n) + '원'; }
  function bandLabel(p){ return p <= 10000 ? '1만원 이하' : (p < 20000 ? '1~2만원' : '2만원 이상'); }
  function pad(n){ return n < 10 ? '0' + n : String(n); }
  function fit(ctx, text, maxW){
    if(ctx.measureText(text).width <= maxW) return text;
    var t = text;
    while(t.length > 1 && ctx.measureText(t + '…').width > maxW) t = t.slice(0,-1);
    return t + '…';
  }

  function sliceFill(m, i){
    var hue = (CAT_HUH(m) + ((i % 4) - 1.5) * 4);
    var sat = CAT_SAT[m.c] || 62;
    var light = 44 + (i % 4) * 7;
    return { css:'hsl(' + hue.toFixed(0) + ',' + sat + '%,' + light + '%)', light: light };
  }
  function CAT_HUH(m){ return CAT_HUE[m.c] !== undefined ? CAT_HUE[m.c] : (m.c ? 300 : 200); }
  function textColorFor(light){ return light >= 62 ? '#20141d' : '#ffffff'; }

  /* ───────────────────────── 메뉴 풀 ───────────────────────── */
  function allMenus(){
    var list = BUILTIN.filter(function(m){ return hidden.indexOf(m.id) === -1; });
    return list.concat(custom);
  }
  function priceOK(m){
    if(state.price === 'low')  return m.p <= 10000;
    if(state.price === 'mid')  return m.p > 10000 && m.p < 20000;
    if(state.price === 'high') return m.p >= 20000;
    return true;
  }
  function pool(){
    return allMenus().filter(function(m){
      if(state.time !== 'all' && m.t.indexOf(state.time) === -1) return false;
      if(!state.cats[m.c]) return false;
      if(!priceOK(m)) return false;
      if(state.solo && !m.solo) return false;   // 혼밥 체크일 때만 혼밥 메뉴로 좁힘
      return true;
    });
  }
  function countWith(over){
    var sTime = state.time, sPrice = state.price, sSolo = state.solo, sCats = state.cats;
    if(over.time) state.time = over.time;
    if(over.price) state.price = over.price;
    if(over.solo !== undefined) state.solo = over.solo;
    if(over.cat){
      var map = {};
      CATS.forEach(function(c){ map[c] = false; });
      map[over.cat] = true;
      state.cats = map;
    }
    var n = pool().length;
    state.time = sTime; state.price = sPrice; state.solo = sSolo; state.cats = sCats;
    return n;
  }

  /* ───────────────────────── 돌림판 ───────────────────────── */
  var canvas = $('#wheel');
  var ctx = canvas.getContext('2d');
  var bmp = document.createElement('canvas');
  var bmpCtx = bmp.getContext('2d');
  var bmpKey = '';
  var cssSize = 0;

  function poolSig(){
    var on = [];
    CATS.forEach(function(c){ if(state.cats[c]) on.push(c); });
    return state.time + '|' + state.price + '|' + (state.solo ? 'solo' : 'group') + '|' + on.join(',')
      + '|' + (BUILTIN.length - hidden.length) + '|' + custom.length;
  }

  function drawEmpty(msg){
    var size = cssSize || 320, dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,size,size);
    var cx=size/2, cy=size/2, R=size/2-8;
    ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2);
    ctx.fillStyle = 'rgba(255,255,255,.04)'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.12)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.45)';
    ctx.font = '600 ' + Math.round(size*0.045) + 'px ' + getComputedStyle(document.body).fontFamily;
    ctx.textAlign='center'; ctx.textBaseline='middle';
    var lines = msg.split('\n');
    lines.forEach(function(line, i){
      ctx.fillText(line, cx, cy - (lines.length-1)*size*0.03 + i*size*0.062);
    });
  }

  // 조각별 이름표를 그릴 수 있는지 (많으면 겹치므로 카테고리 표시로 전환)
  function labelPlan(items, size, R){
    var n = items.length;
    var rOut = R * 0.95;
    var seg = Math.PI * 2 / n;
    var arc = seg * rOut;
    if(n > 60) return null;
    var fs = Math.min(18, Math.max(7, arc * 0.55));
    var depth = rOut - (fs / seg) * 1.05;
    var maxW = Math.max(R * 0.42, depth);
    if(depth < fs * 1.1) return null;
    return { fs: fs, rOut: rOut, maxW: maxW, seg: seg };
  }

  function buildBitmap(items, size, dpr){
    var px = Math.round(size * dpr);
    if(bmp.width !== px){ bmp.width = px; bmp.height = px; }
    var c = bmpCtx;
    c.setTransform(dpr,0,0,dpr,0,0);
    c.clearRect(0,0,size,size);

    var cx = size/2, cy = size/2, R = size/2 - Math.max(7, size*0.022);
    var n = items.length;
    var seg = Math.PI*2/n, segDeg = 360/n;
    var fontBase = getComputedStyle(document.body).fontFamily;
    var plan = labelPlan(items, size, R);
    lastDense = !plan;

    // 조각
    for(var i=0;i<n;i++){
      var a0 = i*seg, a1 = a0 + seg;
      c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,a0,a1); c.closePath();
      var st = sliceFill(items[i], i);
      c.fillStyle = st.css; c.fill();
      if(n <= 150){
        c.lineWidth = Math.max(0.5, size*0.0028);
        c.strokeStyle = 'rgba(16,10,20,.32)';
        c.stroke();
      }
    }

    // 가장자리 입체감
    var sh = c.createRadialGradient(cx,cy,R*0.55,cx,cy,R);
    sh.addColorStop(0,'rgba(0,0,0,0)');
    sh.addColorStop(1,'rgba(0,0,0,.30)');
    c.beginPath(); c.arc(cx,cy,R,0,Math.PI*2); c.fillStyle = sh; c.fill();

    if(plan){
      // 조각마다 메뉴 이름
      for(var k=0;k<n;k++){
        var midDeg = (k+0.5)*segDeg;
        var mid = midDeg * Math.PI/180;
        var a = ((midDeg % 360) + 360) % 360;
        c.save();
        c.translate(cx,cy);
        c.rotate(mid);
        c.textBaseline = 'middle';
        var x = plan.rOut, align = 'right';
        if(a > 90 && a < 270){ c.rotate(Math.PI); x = -plan.rOut; align = 'left'; }
        c.textAlign = align;
        var st2 = sliceFill(items[k], k);
        c.fillStyle = textColorFor(st2.light);
        var label = (plan.fs >= 10.5 ? items[k].e + ' ' : '') + items[k].n;
        var useFs = plan.fs;
        c.font = '800 ' + useFs.toFixed(1) + 'px ' + fontBase;
        var w = c.measureText(label).width;
        if(w > plan.maxW){
          useFs = Math.max(6, useFs * (plan.maxW / w));
          c.font = '800 ' + useFs.toFixed(1) + 'px ' + fontBase;
        }
        c.fillText(fit(c, label, plan.maxW), x, 0);
        c.restore();
      }
    }else{
      // 조각이 많을 때: 카테고리 띠 이름
      var runs = [];
      for(var j=0;j<n;j++){
        var last = runs[runs.length-1];
        if(last && last.c === items[j].c) last.n++;
        else runs.push({ c: items[j].c, s: j, n: 1 });
      }
      runs.forEach(function(run){
        var midDeg = (run.s + run.n/2) * segDeg;
        var avail = (run.n * seg) * (R*0.62);
        var fs = Math.min(size*0.045, Math.max(9, avail*0.14));
        var label = run.c;
        c.font = '800 ' + fs.toFixed(1) + 'px ' + fontBase;
        var w = c.measureText(label).width;
        var withCount = run.c + ' ' + run.n;
        if(c.measureText(withCount).width <= avail*0.92){
          label = withCount;
          w = c.measureText(withCount).width;
        }
        if(w > avail*0.92){
          fs = fs * (avail*0.92) / w;
          if(fs < 8) return;
          c.font = '800 ' + fs.toFixed(1) + 'px ' + fontBase;
        }
        var rad = midDeg * Math.PI/180;
        var rr = R*0.62;
        c.save();
        c.translate(cx + Math.cos(rad)*rr, cy + Math.sin(rad)*rr);
        c.rotate(rad + Math.PI/2);
        var d = ((midDeg % 360) + 360) % 360;
        if(d > 90 && d < 270) c.rotate(Math.PI);
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.shadowColor = 'rgba(0,0,0,.5)';
        c.shadowBlur = Math.max(2, fs*0.5);
        c.fillStyle = 'rgba(255,255,255,.94)';
        c.fillText(label, 0, 0);
        c.restore();
      });
    }

    // 테두리
    c.beginPath(); c.arc(cx,cy,R-1,0,Math.PI*2);
    c.strokeStyle = 'rgba(255,255,255,.35)';
    c.lineWidth = Math.max(2, size*0.008);
    c.stroke();
  }

  function drawWheel(items, rotDeg){
    var size = canvas.clientWidth || 320;
    var dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    var px = Math.round(size*dpr);
    if(canvas.width !== px){ canvas.width = px; canvas.height = px; }
    cssSize = size;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,size,size);

    if(!items.length){
      drawEmpty('조건에 맞는 메뉴가 없어요\n필터를 풀어 보세요');
      return;
    }

    var key = poolSig() + '|' + size + '|' + items.length;
    if(key !== bmpKey){ buildBitmap(items, size, dpr); bmpKey = key; }

    var cx = size/2, cy = size/2, R = size/2 - Math.max(7, size*0.022);
    var n = items.length, segDeg = 360/n;

    ctx.save();
    ctx.translate(cx,cy);
    ctx.rotate(rotDeg * Math.PI/180);
    ctx.drawImage(bmp, -size/2, -size/2, size, size);
    ctx.restore();

    // 당첨 조각 강조
    if(highlightId){
      var hi = -1;
      for(var q=0;q<n;q++){ if(items[q].id === highlightId){ hi = q; break; } }
      if(hi >= 0){
        var b0 = (rotDeg + hi*segDeg) * Math.PI/180;
        var b1 = b0 + (Math.PI*2/n);
        ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,R-1,b0,b1); ctx.closePath();
        ctx.save();
        ctx.globalAlpha = .22; ctx.fillStyle = '#ffffff'; ctx.fill();
        ctx.restore();
        ctx.lineWidth = Math.max(2, size*0.011);
        ctx.strokeStyle = 'rgba(255,255,255,.95)';
        ctx.stroke();
      }
    }

    // 중앙 허브
    var hr = R*0.185;
    var g = ctx.createRadialGradient(cx-hr*0.35,cy-hr*0.4,hr*0.08,cx,cy,hr);
    g.addColorStop(0,'#ffffff'); g.addColorStop(1,'#ffe0c4');
    ctx.beginPath(); ctx.arc(cx,cy,hr,0,Math.PI*2);
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = 'rgba(30,18,26,.22)';
    ctx.lineWidth = Math.max(1.5,size*0.006); ctx.stroke();
    ctx.textAlign='center'; ctx.textBaseline='middle';
    if(n > 60){
      ctx.fillStyle = '#8a5a2b';
      ctx.font = '900 ' + (hr*0.8).toFixed(0) + 'px ' + getComputedStyle(document.body).fontFamily;
      ctx.fillText(String(n), cx, cy + hr*0.02);
      ctx.font = '800 ' + (hr*0.34).toFixed(0) + 'px ' + getComputedStyle(document.body).fontFamily;
      ctx.fillStyle = 'rgba(120,80,40,.75)';
      ctx.fillText('MENU', cx, cy + hr*0.58);
    }else{
      ctx.font = (hr*0.95).toFixed(0) + 'px system-ui,"Apple Color Emoji","Segoe UI Emoji",sans-serif';
      ctx.fillText('🍔', cx, cy + hr*0.05);
    }
  }

  /* ───────────────────────── 효과음 ───────────────────────── */
  var audioCtx = null;
  var lastTick = 0;
  function tick(){
    if(!soundOn) return;
    var now = Date.now();
    if(now - lastTick < 45) return;
    lastTick = now;
    try{
      if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      var t = audioCtx.currentTime;
      var o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'square'; o.frequency.setValueAtTime(1150, t);
      g.gain.setValueAtTime(0.03, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(t); o.stop(t + 0.05);
    }catch(e){}
  }
  function fanfare(){
    if(!soundOn) return;
    try{
      if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      var t = audioCtx.currentTime;
      [660, 880, 1320].forEach(function(f, i){
        var o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'triangle'; o.frequency.value = f;
        var st = t + i*0.09;
        g.gain.setValueAtTime(0.0001, st);
        g.gain.exponentialRampToValueAtTime(0.09, st + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.3);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(st); o.stop(st + 0.32);
      });
    }catch(e){}
  }

  /* ───────────────────────── 돌리기 ───────────────────────── */
  var spinBtn = $('#spinBtn');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function spin(){
    if(spinning) return;
    var list = pool();
    if(!list.length){ toast('조건에 맞는 메뉴가 없어요'); return; }

    hideResult();
    spinning = true;
    spinBtn.disabled = true;
    spinBtn.textContent = '돌아가는 중…';
    highlightId = null;
    display = list.slice();
    lastSpinCount = list.length;

    var n = display.length;
    var segDeg = 360/n;
    var winner = display[Math.floor(Math.random()*n)];
    var idx = display.indexOf(winner);
    drawWheel(display, rotation);

    var jitter = (Math.random()-0.5) * segDeg * 0.62;
    var targetWorld = -90 + jitter;
    var cur = ((rotation % 360) + 360) % 360;
    var desired = (((targetWorld - (idx + 0.5)*segDeg) % 360) + 360) % 360;
    var need = desired - cur;
    if(need < 0) need += 360;

    var spins = reduceMotion ? 3 : (6 + Math.floor(Math.random()*3));
    var total = spins*360 + need;
    var dur = reduceMotion ? 1400 : (4100 + Math.random()*900);
    var start = rotation;
    var t0 = performance.now();
    var lastSeg = Math.floor(start/segDeg);
    var animItems = display;

    function frame(now){
      var t = Math.min(1, (now - t0)/dur);
      var e = 1 - Math.pow(1 - t, 3.4);
      rotation = start + total*e;
      drawWheel(animItems, rotation);

      var s = Math.floor(rotation/segDeg);
      if(s !== lastSeg){ lastSeg = s; if(t < 0.985) tick(); }

      if(t < 1){
        requestAnimationFrame(frame);
      }else{
        rotation = (((start + total) % 360) + 360) % 360;
        highlightId = winner.id;
        drawWheel(animItems, rotation);
        spinning = false;
        spinBtn.textContent = '돌리기';
        showResult(winner, n);
        updatePoolInfo(pool().length);
      }
    }
    requestAnimationFrame(frame);
  }

  /* ───────────────────────── 결과 ───────────────────────── */
  var resultCard = $('#resultCard');

  function showResult(m, n){
    current = m;
    $('#resTop').textContent = '오늘의 메뉴 · 후보 ' + (n || pool().length) + '개 중';
    $('#resEmoji').textContent = m.e;
    $('#resName').textContent = m.n;
    $('#resCat').textContent = (CAT_EMOJI[m.c] || '🍽️') + ' ' + m.c;
    $('#resPrice').textContent = '💸 약 ' + won(m.p) + ' · ' + bandLabel(m.p);
    $('#resWho').textContent = (m.solo && m.group) ? '🙋 혼밥 · 👥 다인 모두 OK'
      : (m.solo ? '🙋 혼밥 추천' : '👥 다인 추천');
    $('#mapLink').href = 'https://map.naver.com/p/search/' + encodeURIComponent(m.n + ' 맛집');
    resultCard.hidden = false;
    fanfare();
    confetti();
    if(window.innerWidth < 920){
      setTimeout(function(){ resultCard.scrollIntoView({behavior:'smooth', block:'nearest'}); }, 120);
    }
  }
  function hideResult(){ resultCard.hidden = true; }

  function shareText(m){
    var url = location.href.split('#')[0];
    return '🍔 오늘뭐먹지? — 오늘의 메뉴는 「' + m.n + '」!\n'
         + (CAT_EMOJI[m.c] || '🍽️') + ' ' + m.c + ' · 💸 약 ' + won(m.p) + '\n\n'
         + '🎲 돌림판으로 골랐어요 → ' + url;
  }
  function copyText(text){
    if(navigator.clipboard && navigator.clipboard.writeText && location.protocol === 'https:'){
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function(resolve, reject){
      try{
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly','');
        ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error('copy failed'));
      }catch(err){ reject(err); }
    });
  }

  /* ───────────────────────── 토스트 / 컨페티 ───────────────────────── */
  var toastEl = $('#toast'), toastTimer = null;
  function toast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toastEl.classList.remove('show'); }, 2600);
  }
  function confetti(){
    var box = $('#confetti');
    box.innerHTML = '';
    var colors = ['#FF6B6B','#FFD93D','#4ECDC4','#4DABF7','#8B7CF6','#FF9F43','#6BCB77'];
    for(var i=0;i<30;i++){
      var s = document.createElement('i');
      var w = 5 + Math.random()*7;
      s.style.left = (Math.random()*100).toFixed(1) + '%';
      s.style.width = w.toFixed(1) + 'px';
      s.style.height = (w*0.62).toFixed(1) + 'px';
      s.style.background = colors[i % colors.length];
      s.style.animationDelay = (Math.random()*0.3).toFixed(2) + 's';
      s.style.animationDuration = (1.15 + Math.random()*0.9).toFixed(2) + 's';
      box.appendChild(s);
    }
    setTimeout(function(){ box.innerHTML = ''; }, 2800);
  }

  /* ───────────────────────── 필터 UI ───────────────────────── */
  var TIME_OPTS = [['all','전체'],['lunch','점심'],['dinner','저녁'],['night','야식']];
  var PRICE_OPTS = [['all','전체'],['low','~1만원'],['mid','1~2만원'],['high','2만원~']];

  function makeChip(label, count, pressed, onclick){
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.innerHTML = label + ' <span class="cn">' + count + '</span>';
    b.setAttribute('aria-pressed', String(pressed));
    b.addEventListener('click', onclick);
    return b;
  }

  function renderFilters(){
    var tb = $('.fgroup[data-key="time"] .chips');
    tb.innerHTML = '';
    TIME_OPTS.forEach(function(opt){
      tb.appendChild(makeChip(opt[1], countWith({time:opt[0]}), state.time === opt[0], function(){
        state.time = opt[0];
        renderFilters();
        refreshWheel();
      }));
    });

    var cb = $('.fgroup[data-key="cat"] .chips');
    cb.innerHTML = '';
    CATS.forEach(function(c){
      cb.appendChild(makeChip((CAT_EMOJI[c]||'') + ' ' + c, countWith({cat:c}), !!state.cats[c], function(){
        var on = CATS.filter(function(k){ return state.cats[k]; });
        if(state.cats[c] && on.length === 1){
          toast('카테고리는 최소 1개는 켜 둬야 해요');
          return;
        }
        state.cats[c] = !state.cats[c];
        renderFilters();
        refreshWheel();
      }));
    });

    var pb = $('.fgroup[data-key="price"] .chips');
    pb.innerHTML = '';
    PRICE_OPTS.forEach(function(opt){
      pb.appendChild(makeChip(opt[1], countWith({price:opt[0]}), state.price === opt[0], function(){
        state.price = opt[0];
        renderFilters();
        refreshWheel();
      }));
    });

    var solo = $('#soloToggle');
    solo.setAttribute('aria-checked', String(state.solo));
    $('#soloCount').textContent = countWith({solo:true}) + '개';
    $('#modeNote').textContent = state.solo
      ? '지금은 혼자 가기 편한 메뉴만 돌아가요.'
      : '체크하지 않으면 혼밥·다인 메뉴가 모두 들어가요.';
  }

  $('#soloToggle').addEventListener('click', function(){
    state.solo = !state.solo;
    renderFilters();
    refreshWheel();
    toast(state.solo ? '🙋 혼밥 모드 — 혼자 가기 편한 메뉴만' : '전체 메뉴 — 혼밥·다인 모두 포함');
  });

  /* ───────────────────────── 메뉴 관리 UI ───────────────────────── */
  var catSelect = $('#addCat');
  CATS.forEach(function(c){
    var o = document.createElement('option');
    o.value = c; o.textContent = (CAT_EMOJI[c]||'') + ' ' + c;
    catSelect.appendChild(o);
  });

  function renderManage(){
    var list = allMenus();
    $('#mcount').textContent = '기본 ' + (BUILTIN.length - hidden.length) + ' · 내 메뉴 ' + custom.length;
    var box = $('#mlist');
    box.innerHTML = '';
    if(!list.length){
      box.innerHTML = '<div class="empty">메뉴가 하나도 없어요. 기본 메뉴를 복원하거나 새 메뉴를 추가해 주세요.</div>';
      return;
    }
    list.forEach(function(m){
      var row = document.createElement('div');
      row.className = 'mrow';
      var e = document.createElement('span'); e.className='me'; e.textContent = m.e;
      var n = document.createElement('span'); n.className='mn'; n.textContent = m.n;
      var c = document.createElement('span'); c.className='mc'; c.textContent = m.c + ' · ' + won(m.p).replace('원','');
      var d = document.createElement('button');
      d.type='button'; d.className='del'; d.textContent='✕';
      d.title = m.custom ? '내 메뉴 삭제' : '목록에서 빼기';
      d.setAttribute('aria-label', m.n + ' 삭제');
      d.addEventListener('click', function(){
        if(m.custom){
          custom = custom.filter(function(x){ return x.id !== m.id; });
          writeJSON(LS.custom, custom);
          toast('「' + m.n + '」을(를) 삭제했어요');
        }else{
          if(hidden.indexOf(m.id) === -1) hidden.push(m.id);
          writeJSON(LS.hidden, hidden);
          toast('「' + m.n + '」을(를) 목록에서 뺐어요');
        }
        renderManage();
        renderFilters();
        refreshWheel(true);
      });
      row.appendChild(e); row.appendChild(n); row.appendChild(c); row.appendChild(d);
      box.appendChild(row);
    });
  }

  $('#addForm').addEventListener('submit', function(ev){
    ev.preventDefault();
    var name = $('#addName').value.trim();
    if(!name){ return; }
    var price = parseInt($('#addPrice').value, 10);
    if(isNaN(price) || price < 0) price = 8000;
    var item = {
      id: 'c:' + Date.now().toString(36) + Math.random().toString(36).slice(2,5),
      n: name,
      e: ($('#addEmoji').value.trim() || '🍽️'),
      c: catSelect.value,
      p: price,
      t: ['lunch','dinner','night'],
      solo: true,
      group: true,
      custom: true
    };
    custom.push(item);
    writeJSON(LS.custom, custom);
    this.reset();
    catSelect.value = item.c;
    renderManage();
    renderFilters();
    refreshWheel(true);
    toast('「' + name + '」을(를) 추가했어요');
  });

  $('#restoreBtn').addEventListener('click', function(){
    hidden = [];
    writeJSON(LS.hidden, hidden);
    renderManage();
    renderFilters();
    refreshWheel(true);
    toast('기본 메뉴를 모두 되돌렸어요');
  });
  $('#clearCustomBtn').addEventListener('click', function(){
    if(!custom.length){ toast('삭제할 내 메뉴가 없어요'); return; }
    custom = [];
    writeJSON(LS.custom, custom);
    renderManage();
    renderFilters();
    refreshWheel(true);
    toast('내 메뉴를 모두 삭제했어요');
  });

  /* ───────────────────────── 공유 버튼 ───────────────────────── */
  $('#shareBtn').addEventListener('click', function(){
    if(!current) return;
    var text = shareText(current);
    if(navigator.share){
      navigator.share({ title:'오늘의 메뉴: ' + current.n, text: text }).catch(function(err){
        if(err && err.name === 'AbortError') return;
        copyText(text).then(function(){ toast('복사했어요. 카카오톡에 붙여넣기 하세요!'); })
                       .catch(function(){ toast('복사가 안 되면 결과를 길게 눌러 복사해 주세요'); });
      });
    }else{
      copyText(text).then(function(){ toast('복사했어요. 카카오톡에 붙여넣기 하세요!'); })
                    .catch(function(){ toast('복사가 안 되면 결과를 길게 눌러 복사해 주세요'); });
    }
  });
  $('#copyBtn').addEventListener('click', function(){
    if(!current) return;
    copyText(shareText(current))
      .then(function(){ toast('결과를 복사했어요 📋'); })
      .catch(function(){ toast('복사에 실패했어요'); });
  });
  $('#againBtn').addEventListener('click', function(){ spin(); });
  $('#soundBtn').addEventListener('click', function(){
    soundOn = !soundOn;
    this.textContent = soundOn ? '🔔' : '🔇';
    this.setAttribute('aria-pressed', String(soundOn));
    if(soundOn) tick();
  });

  /* ───────────────────────── 상태 갱신 ───────────────────────── */
  function updatePoolInfo(n){
    var el = $('#poolInfo');
    var mode = state.solo ? '🙋 혼밥만' : '혼밥·다인 전체';
    if(!n){
      el.innerHTML = '후보 <b>0</b>개 · ' + mode;
    }else{
      el.innerHTML = '후보 <b>' + n + '</b>개 전부가 돌림판에 · ' + mode;
    }
    spinBtn.disabled = spinning || !n;
    var h = $('#hint');
    if(!n){
      h.textContent = '조건에 맞는 메뉴가 없어요. 필터를 하나 풀어 보세요.';
    }else if(lastDense){
      h.textContent = '후보 ' + n + '개 전체가 이 돌림판에 다 들어 있어요. 조각이 많아 이름 대신 카테고리로 표시했고, 조각을 누르면 메뉴 이름이 보여요.';
    }else{
      h.textContent = '후보 ' + n + '개 전체가 돌림판에 있어요. 어느 조각에 멈춰도 똑같이 공정해요.';
    }
  }

  function refreshWheel(force){
    var list = pool();
    display = list.slice();
    drawWheel(display, rotation);
    updatePoolInfo(list.length);
    if(force){ highlightId = null; drawWheel(display, rotation); }
  }

  /* ───────────────────────── 시작 ───────────────────────── */
  spinBtn.addEventListener('click', spin);
  document.addEventListener('keydown', function(e){
    if(e.code === 'Space' && !spinning && document.activeElement === document.body){
      e.preventDefault(); spin();
    }
  });

  // 돌림판 조각을 누르면 그 메뉴 이름을 알려 줌 (조각이 많아 이름표가 없을 때)
  canvas.addEventListener('click', function(ev){
    if(spinning || !display.length) return;
    var rect = canvas.getBoundingClientRect();
    var x = ev.clientX - rect.left - rect.width/2;
    var y = ev.clientY - rect.top - rect.height/2;
    if(Math.sqrt(x*x + y*y) > rect.width/2) return;
    var ang = Math.atan2(y, x) * 180/Math.PI;
    var rel = ((ang - rotation) % 360 + 360) % 360;
    var idx = Math.floor(rel / (360/display.length)) % display.length;
    var m = display[idx];
    toast(m.e + ' ' + m.n + ' · 약 ' + won(m.p));
  });

  var resizeTimer = null;
  window.addEventListener('resize', function(){
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function(){ bmpKey = ''; drawWheel(display, rotation); }, 120);
  });

  // 저장소 링크: 실제 배포 경로(저장소 이름)에 맞춰 자동으로 (이름이 바뀌어도 안 깨지게)
  try{
    var seg = decodeURIComponent((location.pathname.split('/').filter(Boolean)[0] || ''));
    if(seg && /\.github\.io$/.test(location.hostname)){
      $('#repoLink').href = 'https://github.com/kmu0201/' + encodeURIComponent(seg);
    }
  }catch(e){}

  renderFilters();
  renderManage();
  display = pool();
  drawWheel(display, rotation);
  updatePoolInfo(display.length);

  if(document.fonts && document.fonts.ready){
    document.fonts.ready.then(function(){ bmpKey = ''; drawWheel(display, rotation); updatePoolInfo(display.length); }).catch(function(){});
  }
})();
