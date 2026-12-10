
<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
<meta charset="utf-8">
<link rel="manifest" href="manifest.json"><meta name="theme-color" content="#0f6b5c"><script src="shim.js"></script>
<style>
  body{font-family:Tahoma,Arial,sans-serif;margin:0 auto;max-width:640px;padding:12px;background:#f4f5f7;color:#1d2430}
  input,button{font:inherit;font-size:16px;padding:10px;border-radius:8px;border:1px solid #c5cad3;box-sizing:border-box}
  input{width:100%;margin:4px 0;background:#fff}
  button{background:#146c5f;color:#fff;border:0;cursor:pointer;margin:4px 0}
  button:disabled{opacity:.5}
  .card{background:#fff;border-radius:12px;padding:12px;margin:10px 0}
  .row{display:flex;justify-content:space-between;align-items:center;gap:8px;border-bottom:1px solid #eee;padding:6px 0}
  .row input{width:70px}
  .low{color:#b3261e;font-weight:bold}
  nav button{margin-left:4px}
  [hidden]{display:none!important}
  #msg{position:sticky;top:0;background:#fff3c4;border-radius:8px;padding:10px}
  #logo svg{width:230px;max-width:80%;display:block;margin:auto;filter:drop-shadow(0 8px 14px #0005)}
  #head{display:flex;align-items:center;gap:10px}
  #head svg{width:72px;height:72px}
  .scanBtn{display:block;background:#d99a26;color:#062c30;font-weight:bold;font-size:20px;text-align:center;padding:16px;border-radius:12px;cursor:pointer}
  #photo{position:absolute;opacity:0;width:1px;height:1px}
  select{font:inherit;padding:10px;width:100%;border-radius:8px}
  nav button{padding:8px 10px}
  #receipt{display:none}
  #labels{display:none}
  .lbl{width:var(--lw,40mm);height:var(--lh,25mm);box-sizing:border-box;padding:1mm 1.5mm;text-align:center;overflow:hidden;color:#000;background:#fff;page-break-inside:avoid;break-inside:avoid;display:flex;flex-direction:column;justify-content:space-between;font-family:Tahoma,Arial,sans-serif}
  .lbl .ln{font-size:9px;font-weight:bold;line-height:1.1;max-height:2.2em;overflow:hidden}
  .lbl svg{display:block;width:100%;height:calc(var(--lh,25mm) * .42)}
  .lbl .lc{font-size:10px;letter-spacing:1px;direction:ltr;line-height:1}
  .lbl .lp{font-size:11px;font-weight:bold;line-height:1}
  @media print{
    body{background:#fff;margin:0;padding:0;max-width:none}
    body>*:not(#receipt):not(#labels){display:none!important}
    body.plabels #receipt{display:none!important}
    body.plabels #labels{display:flex;flex-wrap:wrap;gap:1mm}
    #receipt{display:block;width:48mm;font-size:12px;color:#000}
    #receipt .row{border-bottom:1px dashed #000;padding:2px 0}
    @page{margin:2mm}
  }
  a.wa{display:inline-block;background:#1f9d55;color:#fff;padding:10px;border-radius:8px;text-decoration:none;margin:4px 0}
  .check{display:block;padding:6px 0}.check input{width:auto}
  #quick button{margin-left:4px;background:#0f4c5c}
.debt span{font-size:18px;font-weight:bold}
.hist{font-size:13px;background:#eef1f4;border-radius:8px;padding:8px;margin:4px 0}
  .gone{opacity:.45}
  .danger{background:#b3261e}
.grid,.chips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
  .grid button.sel,.chips button.sel{background:#f2b705;color:#1d2430}
  .chips button{padding:8px 14px}
  #sTotal{font-size:18px;font-weight:bold;margin:6px 0}
.f label{display:block;font-weight:bold;margin:12px 0 4px}
  .f select,.f input{width:100%;box-sizing:border-box}
.pos{display:block}
  @media (min-width:900px){body{max-width:1150px}}
  @media (min-width:900px){.pos{display:flex;gap:16px;align-items:flex-start}.posMain{flex:2}.posSide{flex:1;position:sticky;top:8px}}
  .bigTotal{background:#0f6b5c;color:#fff;border-radius:12px;padding:14px;text-align:center;margin-bottom:10px}
  .bigTotal div:first-child{font-size:14px;opacity:.85}.bigTotal div:last-child{font-size:42px;font-weight:bold}
  #change{font-size:20px;font-weight:bold;margin:6px 0}
  .qtyb{padding:4px 12px;font-size:18px}
  .held{background:#fff3cd;border-radius:8px;padding:8px;margin:6px 0;display:flex;justify-content:space-between;gap:8px;align-items:center}
  #head{position:sticky;top:0;z-index:20;background:#0f6b5c;color:#fff;border-radius:12px;padding:6px 10px;margin-bottom:8px}
  #head h3{flex:1;margin:0;font-size:16px}
  #head svg{width:44px;height:44px}
  #head button{background:#ffffff26;font-size:20px;padding:6px 12px;margin:0}
  #menuOv{position:fixed;inset:0;background:#0007;z-index:40}
  nav{position:fixed;top:0;right:0;bottom:0;width:250px;max-width:80%;background:#fff;z-index:50;padding:12px;overflow:auto;display:flex;flex-direction:column;gap:4px;box-shadow:-6px 0 20px #0004;transform:translateX(105%);transition:transform .2s}
  nav.open{transform:none}
  nav button{width:100%;text-align:right;margin:0;padding:12px;background:#eef3f2;color:#14332e}
  nav button#outBtn{background:#b3261e;color:#fff;margin-top:12px}
  #homeTab{background:transparent;padding:0}
  .tiles{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
  @media (min-width:600px){.tiles{grid-template-columns:repeat(3,1fr)}}
  @media (min-width:900px){.tiles{grid-template-columns:repeat(4,1fr)}}
  .tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:110px;border-radius:16px;font-size:18px;font-weight:bold;margin:0;padding:12px;box-shadow:0 3px 8px #0002;color:#fff}
  .tile i{font-style:normal;font-size:38px;line-height:1}
  .tile.big{grid-column:span 2;min-height:130px;font-size:24px}
  .tg{background:#146c5f}.tb{background:#1565d8}.to{background:#e08a00}.tr{background:#c62828}.tp{background:#7b2fbe}.tt{background:#0aa6c9}.tk{background:#455a64}
  #svBack,#svBack0{background:#eef3f2;color:#14332e;margin:0 0 6px}
  #homeHint{text-align:center;color:#667;font-size:13px;margin:10px 0}
</style>
</head>
<body>
<div id="msg" hidden></div>

<section id="loginBox" class="card">
  <div id="logo"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" direction="rtl">
<rect width="400" height="400" rx="56" fill="#bfe6ff"/>
<path d="M200 130L0 0H90ZM200 130L160 0H240ZM200 130L310 0H400ZM200 130L400 150V230ZM200 130L0 230V150Z" fill="#fff" opacity=".6"/>
<g transform="rotate(-14 85 120)"><rect x="55" y="55" width="13" height="70" rx="3" fill="#d7141f"/><path d="M55 55l6.5-16 6.5 16z" fill="#f3c99f"/></g><g transform="rotate(-4 85 120)"><rect x="72" y="42" width="13" height="83" rx="3" fill="#ffcc00"/><path d="M72 42l6.5-16 6.5 16z" fill="#f3c99f"/></g><g transform="rotate(6 85 120)"><rect x="90" y="50" width="13" height="75" rx="3" fill="#1146c4"/><path d="M90 50l6.5-16 6.5 16z" fill="#f3c99f"/></g><g transform="rotate(16 85 120)"><rect x="105" y="60" width="13" height="65" rx="3" fill="#1f9d55"/><path d="M105 60l6.5-16 6.5 16z" fill="#f3c99f"/></g><path d="M46 98H124L116 160H54Z" fill="#1565d8" stroke="#0b1f66" stroke-width="4"/><path d="M52 112L116 156M70 100L118 134M118 112L54 156M100 100L52 134" stroke="#9fd0ff" stroke-width="3"/>
<rect x="268" y="128" width="92" height="19" rx="3" fill="#1f9d55" stroke="#0b1f66" stroke-width="2"/><rect x="278" y="133" width="78" height="9" fill="#fff8e8"/><rect x="262" y="108" width="92" height="19" rx="3" fill="#7b2fbe" stroke="#0b1f66" stroke-width="2"/><rect x="272" y="113" width="78" height="9" fill="#fff8e8"/><rect x="272" y="88" width="92" height="19" rx="3" fill="#0aa6c9" stroke="#0b1f66" stroke-width="2"/><rect x="282" y="93" width="78" height="9" fill="#fff8e8"/><rect x="264" y="68" width="92" height="19" rx="3" fill="#f08c00" stroke="#0b1f66" stroke-width="2"/><rect x="274" y="73" width="78" height="9" fill="#fff8e8"/><rect x="270" y="48" width="92" height="19" rx="3" fill="#d7141f" stroke="#0b1f66" stroke-width="2"/><rect x="280" y="53" width="78" height="9" fill="#fff8e8"/>
<rect x="22" y="150" width="356" height="178" rx="62" fill="#0b2a8a" stroke="#ffcc00" stroke-width="8"/>
<g font-family="Cairo,Tahoma,Arial,sans-serif" text-anchor="middle" font-weight="900" paint-order="stroke" stroke-linejoin="round">
<text x="200" y="208" font-size="40" fill="#fff" stroke="#06164d" stroke-width="8">&#1605;&#1603;&#1578;&#1576;&#1577; &#1608;&#1582;&#1585;&#1583;&#1608;&#1575;&#1578;</text>
<text x="200" y="298" font-size="82" fill="#ffd60a" stroke="#06164d" stroke-width="12">&#1575;&#1604;&#1583;&#1593;&#1575;&#1569;</text>
<path d="M22 330H378L360 352L378 374H22L40 352Z" fill="#d7141f" stroke="#ffcc00" stroke-width="4"/>
<text x="200" y="359" font-size="21" fill="#fff">&#1606;&#1587;&#1593;&#1583; &#1576;&#1582;&#1583;&#1605;&#1578;&#1603;&#1605; &#1583;&#1575;&#1574;&#1605;&#1575;&#1611;</text></g></svg></div>
  <input id="pass" type="password" placeholder="&#1575;&#1604;&#1576;&#1575;&#1587;&#1608;&#1585;&#1583;">
  <button id="loginBtn">&#1583;&#1582;&#1608;&#1604;</button>
</section>

<div id="app" hidden>
  <div id="head"><button id="menuBtn" aria-label="menu">&#9776;</button><span id="mark"></span><h3 id="who"></h3><button id="homeBtn" data-tab="homeTab" aria-label="home">&#127968;</button></div>
  <div id="menuOv" hidden></div>
  <nav id="mainNav">
    <button data-tab="sellTab">&#1576;&#1610;&#1593;</button>
    <button data-tab="stockTab">&#1575;&#1604;&#1605;&#1582;&#1586;&#1608;&#1606;</button>
    <button data-tab="retTab">&#1605;&#1585;&#1578;&#1580;&#1593;</button>
    <button data-tab="recTab">&#1570;&#1582;&#1585; &#1575;&#1604;&#1593;&#1605;&#1604;&#1610;&#1575;&#1578;</button>
    <button data-tab="servTab">&#1582;&#1583;&#1605;&#1575;&#1578;</button>
    <button data-tab="walTab">&#1575;&#1604;&#1605;&#1581;&#1575;&#1601;&#1592;</button>
    <button data-tab="delTab">&#1575;&#1604;&#1605;&#1606;&#1575;&#1583;&#1610;&#1576;</button>
    <button data-tab="lowTab">&#1575;&#1604;&#1606;&#1608;&#1575;&#1602;&#1589;</button>
    <button data-tab="closeTab">&#1578;&#1602;&#1601;&#1610;&#1604; &#1575;&#1604;&#1610;&#1608;&#1605;</button>
    <button data-tab="supTab" class="own">&#1575;&#1604;&#1605;&#1608;&#1585;&#1583;&#1610;&#1606;</button>
    <button data-tab="statTab" class="own">&#1575;&#1604;&#1578;&#1581;&#1604;&#1610;&#1604;</button>
    <button data-tab="debtTab">&#1575;&#1604;&#1583;&#1610;&#1608;&#1606;</button>
    <button data-tab="expTab">&#1605;&#1589;&#1575;&#1585;&#1610;&#1601;</button>
    <button data-tab="workTab" class="own">&#1575;&#1604;&#1593;&#1605;&#1575;&#1604;</button>
    <button data-tab="cntTab" class="own">&#1580;&#1585;&#1583;</button>
    <button data-tab="addTab" class="own">&#1573;&#1583;&#1582;&#1575;&#1604; &#1576;&#1590;&#1575;&#1593;&#1577;</button>
    <button data-tab="repTab" class="own">&#1575;&#1604;&#1605;&#1578;&#1575;&#1576;&#1593;&#1577;</button>
    <button id="outBtn">&#1582;&#1585;&#1608;&#1580;</button>
  </nav>

  <div id="scan" class="card">
    <label class="scanBtn">&#128247; &#1589;&#1608;&#1617;&#1585; &#1575;&#1604;&#1576;&#1575;&#1585;&#1603;&#1608;&#1583;
      <input id="photo" type="file" accept="image/*" capture="environment">
    </label>
    <input id="code" placeholder="&#1571;&#1608; &#1575;&#1603;&#1578;&#1576; &#1575;&#1604;&#1576;&#1575;&#1585;&#1603;&#1608;&#1583; / &#1575;&#1587;&#1605; &#1575;&#1604;&#1605;&#1606;&#1578;&#1580; &#1608;&#1575;&#1590;&#1594;&#1591; Enter" list="names">
    <datalist id="names"></datalist>
    <div id="reader" hidden></div>
    <a id="scanTest" style="font-size:12px;color:#667;cursor:pointer">&#1575;&#1582;&#1578;&#1576;&#1575;&#1585; &#1575;&#1604;&#1602;&#1575;&#1585;&#1574;</a>
    <div id="scanDbg" hidden style="font-size:13px;direction:ltr;word-break:break-all;background:#eef1f4;padding:6px;border-radius:6px"></div>
  </div>

  <section id="homeTab" class="tab">
    <div class="tiles">
      <button class="tile big tg" data-tab="sellTab"><i>&#128722;</i>&#1576;&#1610;&#1593;</button>
      <button class="tile big to" data-tab="servTab"><i>&#128241;</i>&#1582;&#1583;&#1605;&#1575;&#1578;</button>
      <button class="tile tb" data-tab="stockTab"><i>&#128230;</i>&#1575;&#1604;&#1605;&#1582;&#1586;&#1608;&#1606;</button>
      <button class="tile tr" data-tab="retTab"><i>&#8617;</i>&#1605;&#1585;&#1578;&#1580;&#1593;</button>
      <button class="tile tk" data-tab="recTab"><i>&#128203;</i>&#1570;&#1582;&#1585; &#1575;&#1604;&#1593;&#1605;&#1604;&#1610;&#1575;&#1578;</button>
      <button class="tile tp" data-tab="debtTab"><i>&#128210;</i>&#1575;&#1604;&#1583;&#1610;&#1608;&#1606;</button>
      <button class="tile tr" data-tab="expTab"><i>&#128184;</i>&#1605;&#1589;&#1575;&#1585;&#1610;&#1601;</button>
      <button class="tile tg" data-tab="walTab"><i>&#128179;</i>&#1575;&#1604;&#1605;&#1581;&#1575;&#1601;&#1592;</button>
      <button class="tile tt" data-tab="delTab"><i>&#128757;</i>&#1575;&#1604;&#1605;&#1606;&#1575;&#1583;&#1610;&#1576;</button>
      <button class="tile to" data-tab="lowTab"><i>&#9888;</i>&#1575;&#1604;&#1606;&#1608;&#1575;&#1602;&#1589;</button>
      <button class="tile tb" data-tab="closeTab"><i>&#9989;</i>&#1578;&#1602;&#1601;&#1610;&#1604; &#1575;&#1604;&#1610;&#1608;&#1605;</button>
      <button class="tile tg own" data-tab="repTab"><i>&#128200;</i>&#1575;&#1604;&#1605;&#1578;&#1575;&#1576;&#1593;&#1577;</button>
      <button class="tile tb own" data-tab="addTab"><i>&#10133;</i>&#1573;&#1583;&#1582;&#1575;&#1604; &#1576;&#1590;&#1575;&#1593;&#1577;</button>
      <button class="tile tt own" data-tab="cntTab"><i>&#128290;</i>&#1580;&#1585;&#1583;</button>
      <button class="tile tp own" data-tab="supTab"><i>&#128666;</i>&#1575;&#1604;&#1605;&#1608;&#1585;&#1583;&#1610;&#1606;</button>
      <button class="tile to own" data-tab="statTab"><i>&#128202;</i>&#1575;&#1604;&#1578;&#1581;&#1604;&#1610;&#1604;</button>
      <button class="tile tk own" data-tab="workTab"><i>&#128101;</i>&#1575;&#1604;&#1593;&#1605;&#1575;&#1604;</button>
    </div>
    <div id="homeHint">&#1575;&#1605;&#1587;&#1581; &#1571;&#1610; &#1576;&#1575;&#1585;&#1603;&#1608;&#1583; &#1605;&#1606; &#1607;&#1606;&#1575; &#1608;&#1607;&#1610;&#1601;&#1578;&#1581; &#1575;&#1604;&#1576;&#1610;&#1593; &#1604;&#1608;&#1581;&#1583;&#1607;</div>
  </section>

  <section id="sellTab" class="tab card" hidden>
    <div class="pos">
      <div class="posMain">
        <label class="check"><input id="instant" type="checkbox"> &#9889; &#1576;&#1610;&#1593; &#1601;&#1608;&#1585;&#1610;: &#1603;&#1604; &#1605;&#1587;&#1581;&#1577; &#1576;&#1578;&#1578;&#1576;&#1575;&#1593; &#1604;&#1608;&#1581;&#1583;&#1607;&#1575; &#1603;&#1575;&#1588;</label>
        <div id="undo"></div>
        <div id="quick"></div>
        <h3>&#1575;&#1604;&#1601;&#1575;&#1578;&#1608;&#1585;&#1577;</h3>
        <div id="cart"></div>
        <div id="held"></div>
        <div style="font-size:12px;color:#667;margin-top:8px">&#1575;&#1582;&#1578;&#1589;&#1575;&#1585;&#1575;&#1578;: Enter &#1578;&#1571;&#1603;&#1610;&#1583; &#1575;&#1604;&#1576;&#1610;&#1593; - F2 &#1575;&#1604;&#1576;&#1581;&#1579; - F4 &#1578;&#1593;&#1604;&#1610;&#1602; &#1575;&#1604;&#1601;&#1575;&#1578;&#1608;&#1585;&#1577; - Delete &#1581;&#1584;&#1601; &#1570;&#1582;&#1585; &#1589;&#1606;&#1601; - Esc &#1605;&#1587;&#1581; &#1575;&#1604;&#1601;&#1575;&#1578;&#1608;&#1585;&#1577; - &#1575;&#1603;&#1578;&#1576; 5*&#1575;&#1604;&#1576;&#1575;&#1585;&#1603;&#1608;&#1583; &#1604;&#1576;&#1610;&#1593; 5 &#1602;&#1591;&#1593;</div>
      </div>
      <div class="posSide">
        <div class="bigTotal"><div>&#1575;&#1604;&#1573;&#1580;&#1605;&#1575;&#1604;&#1610;</div><div><span id="total">0</span> &#1580;</div></div>
        <div class="f"><label>&#1575;&#1604;&#1605;&#1583;&#1601;&#1608;&#1593; &#1605;&#1606; &#1575;&#1604;&#1593;&#1605;&#1610;&#1604;</label><input id="paid" type="number" min="0" step="any" inputmode="decimal"></div>
        <div id="change"></div>
        <input id="customer" placeholder="&#1575;&#1587;&#1605; &#1575;&#1604;&#1593;&#1605;&#1610;&#1604; (&#1604;&#1575;&#1586;&#1605; &#1601;&#1610; &#1575;&#1604;&#1570;&#1580;&#1604;)" list="clients">
        <datalist id="clients"></datalist>
        <label><input id="credit" type="checkbox" style="width:auto"> &#1576;&#1610;&#1593; &#1570;&#1580;&#1604; (&#1583;&#1610;&#1606;)</label><br>
        <label><input id="autoPrint" type="checkbox" style="width:auto"> &#1591;&#1576;&#1575;&#1593;&#1577; &#1575;&#1604;&#1601;&#1575;&#1578;&#1608;&#1585;&#1577; &#1578;&#1604;&#1602;&#1575;&#1574;&#1610;</label><br>
        <input id="disc" type="hidden">
        <button id="sellBtn">&#1578;&#1571;&#1603;&#1610;&#1583; &#1575;&#1604;&#1576;&#1610;&#1593; (Enter)</button>
        <button id="holdBtn">&#1578;&#1593;&#1604;&#1610;&#1602; (F4)</button>
        <button id="clearBtn" class="danger">&#1605;&#1587;&#1581; (Esc)</button>
        <button id="printBtn" hidden>&#1591;&#1576;&#1575;&#1593;&#1577; &#1570;&#1582;&#1585; &#1601;&#1575;&#1578;&#1608;&#1585;&#1577;</button>
        <div id="waBox" hidden><input id="waPhone" type="tel" placeholder="&#1605;&#1608;&#1576;&#1575;&#1610;&#1604; &#1575;&#1604;&#1593;&#1605;&#1610;&#1604; &#1604;&#1573;&#1585;&#1587;&#1575;&#1604; &#1575;&#1604;&#1601;&#1575;&#1578;&#1608;&#1585;&#1577;"><a id="waBill" class="wa" target="_blank">&#1573;&#1585;&#1587;&#1575;&#1604; &#1575;&#1604;&#1601;&#1575;&#1578;&#1608;&#1585;&#1577; &#1608;&#1575;&#1578;&#1587;&#1575;&#1576;</a></div>
      </div>
    </div>
  </section>

  <section id="retTab" class="tab card" hidden>
    <input id="rNo" type="number" placeholder="&#1585;&#1602;&#1605; &#1575;&#1604;&#1601;&#1575;&#1578;&#1608;&#1585;&#1577;">
    <select id="rCode"></select>
    <input id="rQty" type="number" min="1" placeholder="&#1575;&#1604;&#1603;&#1605;&#1610;&#1577;">
    <button id="retBtn">&#1578;&#1587;&#1580;&#1610;&#1604; &#1575;&#1604;&#1605;&#1585;&#1578;&#1580;&#1593;</button>
  </section>
  <section id="debtTab" class="tab card" hidden>
    <h3>&#1573;&#1590;&#1575;&#1601;&#1577; &#1583;&#1610;&#1606;</h3>
    <input id="dbName" placeholder="&#1575;&#1587;&#1605; &#1575;&#1604;&#1593;&#1605;&#1610;&#1604;" list="clients">
    <input id="dbAmt" type="number" min="0" step="any" placeholder="&#1575;&#1604;&#1605;&#1576;&#1604;&#1594; &#1575;&#1604;&#1604;&#1610; &#1593;&#1604;&#1610;&#1607;">
    <button id="dbBtn">&#1573;&#1590;&#1575;&#1601;&#1577; &#1575;&#1604;&#1583;&#1610;&#1606;</button>
    <h3>&#1575;&#1604;&#1583;&#1610;&#1608;&#1606;</h3>
    <div id="debts"></div></section>
  <section id="expTab" class="tab card" hidden>
    <input id="eNote" placeholder="&#1575;&#1604;&#1605;&#1589;&#1585;&#1608;&#1601; (&#1603;&#1607;&#1585;&#1576;&#1575;&#1548; &#1605;&#1608;&#1575;&#1589;&#1604;&#1575;&#1578;...)">
    <input id="eAmt" type="number" min="0" step="any" placeholder="&#1575;&#1604;&#1605;&#1576;&#1604;&#1594;">
    <button id="expBtn">&#1578;&#1587;&#1580;&#1610;&#1604;</button>
  </section>
  <section id="workTab" class="tab card" hidden>
    <input id="wName" placeholder="&#1575;&#1587;&#1605; &#1575;&#1604;&#1593;&#1575;&#1605;&#1604;">
    <input id="wPass" placeholder="&#1576;&#1575;&#1587;&#1608;&#1585;&#1583; &#1575;&#1604;&#1593;&#1575;&#1605;&#1604; (6 &#1571;&#1608; &#1571;&#1603;&#1578;&#1585;)">
    <button id="workBtn">&#1573;&#1590;&#1575;&#1601;&#1577; / &#1578;&#1594;&#1610;&#1610;&#1585; &#1575;&#1604;&#1576;&#1575;&#1587;&#1608;&#1585;&#1583;</button>
    <div id="workers"></div>
  </section>
  <section id="stockTab" class="tab card" hidden><input id="search" placeholder="&#128269; &#1576;&#1581;&#1579; &#1576;&#1575;&#1604;&#1575;&#1587;&#1605; &#1571;&#1608; &#1575;&#1604;&#1576;&#1575;&#1585;&#1603;&#1608;&#1583;"><div id="stock"></div></section>
  <section id="servTab" class="tab card" hidden>
    <div id="svHome"><div id="svGrid" class="tiles"></div>
    <div class="own"><button id="svRepBtn">&#1571;&#1585;&#1576;&#1575;&#1581; &#1575;&#1604;&#1582;&#1583;&#1605;&#1575;&#1578; (&#1575;&#1604;&#1610;&#1608;&#1605; &#1608;&#1575;&#1604;&#1588;&#1607;&#1585;)</button><div id="svRepOut"></div></div></div>
    <div id="svSubBox" hidden><button id="svBack0" type="button">&#8594; &#1585;&#1580;&#1608;&#1593;</button><h3 id="svSubTitle"></h3><div id="svSub" class="tiles"></div></div>
    <div id="svForm" hidden>
      <button id="svBack" type="button">&#8594; &#1585;&#1580;&#1608;&#1593;</button>
      <h3 id="svTitle"></h3>
      <div class="f" id="fOps"><label>&#1575;&#1604;&#1588;&#1585;&#1603;&#1577;</label><div id="svOps" class="chips"></div></div>
      <div class="f" id="fType"><label>&#1606;&#1608;&#1593; &#1575;&#1604;&#1588;&#1581;&#1606;</label><select id="sType"></select></div>
      <div class="f" id="fPhone"><label>&#1585;&#1602;&#1605; &#1575;&#1604;&#1605;&#1608;&#1576;&#1575;&#1610;&#1604;</label><input id="sPhone" type="tel" inputmode="numeric" placeholder="01xxxxxxxxx"></div>
      <div class="f" id="fAmt"><label id="lbAmt">&#1575;&#1604;&#1605;&#1576;&#1604;&#1594; (&#1586;&#1610; &#1575;&#1604;&#1605;&#1575;&#1603;&#1610;&#1606;&#1577;)</label><select id="sAmt"></select></div>
      <div class="f" id="fQty"><label>&#1575;&#1604;&#1593;&#1583;&#1583;</label><input id="sQty" type="number" min="1" step="1"></div>
      <div class="f" id="fPrice"><label id="lbPrice">&#1575;&#1604;&#1587;&#1593;&#1585;</label><input id="sPrice" type="number" min="0" step="any"></div>
      <div class="f" id="fCost"><label id="lbCost">&#1575;&#1604;&#1578;&#1603;&#1604;&#1601;&#1577;</label><input id="sCost" type="number" min="0" step="any"></div>
      <div id="sTotal"></div>
      <div class="f" id="fNote"><label id="lbNote">&#1578;&#1601;&#1575;&#1589;&#1610;&#1604; (&#1575;&#1582;&#1578;&#1610;&#1575;&#1585;&#1610;)</label><input id="sNote"></div>
      <details id="payMore"><summary style="font-weight:bold;margin:10px 0;cursor:pointer">&#1591;&#1585;&#1610;&#1602;&#1577; &#1575;&#1604;&#1583;&#1601;&#1593; / &#1583;&#1610;&#1606; &#1593;&#1604;&#1609; &#1575;&#1604;&#1593;&#1605;&#1610;&#1604;</summary>
      <div class="f" id="fTime"><label>&#1575;&#1587;&#1578;&#1604;&#1575;&#1605; &#1575;&#1604;&#1587;&#1593;&#1585;</label><select id="sTime"><option value="before">&#1575;&#1587;&#1578;&#1604;&#1605;&#1578; &#1575;&#1604;&#1587;&#1593;&#1585; (&#1602;&#1576;&#1604;)</option><option value="after">&#1607;&#1587;&#1578;&#1604;&#1605; &#1575;&#1604;&#1587;&#1593;&#1585; &#1576;&#1593;&#1583;&#1610;&#1606; (&#1583;&#1610;&#1606; &#1593;&#1604;&#1609; &#1575;&#1604;&#1593;&#1605;&#1610;&#1604;)</option></select></div>
      <div class="f" id="fPay"><label>&#1591;&#1585;&#1610;&#1602;&#1577; &#1575;&#1604;&#1583;&#1601;&#1593;</label><select id="sPay"><option value="cash">&#1603;&#1575;&#1588;</option><option value="vf">&#1601;&#1608;&#1583;&#1575;&#1601;&#1608;&#1606; &#1603;&#1575;&#1588;</option><option value="transfer">&#1578;&#1581;&#1608;&#1610;&#1604;</option></select></div>
      <div class="f" id="fCust"><label>&#1575;&#1587;&#1605; &#1575;&#1604;&#1593;&#1605;&#1610;&#1604; (&#1604;&#1575;&#1586;&#1605; &#1604;&#1608; &#1607;&#1610;&#1583;&#1601;&#1593; &#1576;&#1593;&#1583;&#1610;&#1606;)</label><input id="sCust" list="clients"></div>
      </details>
      <button id="servBtn">&#1578;&#1587;&#1580;&#1610;&#1604;</button>
    </div>
  </section>
  <section id="walTab" class="tab card" hidden>
    <div id="balances"></div>
    <select id="wWallet"><option>&#1601;&#1608;&#1583;&#1575;&#1601;&#1608;&#1606; &#1603;&#1575;&#1588;</option><option>&#1573;&#1606;&#1587;&#1578;&#1575;&#1576;&#1575;&#1610;</option><option>&#1605;&#1575;&#1603;&#1610;&#1606;&#1577; &#1575;&#1604;&#1588;&#1581;&#1606; &#1608;&#1575;&#1604;&#1601;&#1608;&#1575;&#1578;&#1610;&#1585;</option></select>
    <select id="wOp"><option value="send">&#1578;&#1581;&#1608;&#1610;&#1604; / &#1588;&#1581;&#1606; / &#1583;&#1601;&#1593; &#1601;&#1575;&#1578;&#1608;&#1585;&#1577; &#1604;&#1604;&#1593;&#1605;&#1610;&#1604;</option><option value="receive">&#1587;&#1581;&#1576; (&#1575;&#1604;&#1593;&#1605;&#1610;&#1604; &#1581;&#1608;&#1617;&#1604; &#1604;&#1606;&#1575; &#1608;&#1610;&#1575;&#1582;&#1583; &#1603;&#1575;&#1588;)</option>
      <option value="topupCash" class="own">&#1578;&#1594;&#1584;&#1610;&#1577; &#1575;&#1604;&#1585;&#1589;&#1610;&#1583; &#1605;&#1606; &#1575;&#1604;&#1583;&#1585;&#1580;</option><option value="topupOut" class="own">&#1585;&#1589;&#1610;&#1583; &#1571;&#1608;&#1604; &#1575;&#1604;&#1605;&#1583;&#1577; &#1571;&#1608; &#1578;&#1594;&#1584;&#1610;&#1577; &#1605;&#1606; &#1576;&#1585;&#1607;</option></select>
    <input id="wAmt" type="number" min="0" step="any" placeholder="&#1575;&#1604;&#1605;&#1576;&#1604;&#1594; (&#1605;&#1606; &#1594;&#1610;&#1585; &#1575;&#1604;&#1593;&#1605;&#1608;&#1604;&#1577;)">
    <input id="wCom" type="number" min="0" step="any" placeholder="&#1575;&#1604;&#1593;&#1605;&#1608;&#1604;&#1577;">
    <label class="check"><input id="wIn" type="checkbox"> &#1575;&#1604;&#1593;&#1605;&#1608;&#1604;&#1577; &#1583;&#1582;&#1604;&#1578; &#1575;&#1604;&#1605;&#1581;&#1601;&#1592;&#1577; (&#1605;&#1588; &#1603;&#1575;&#1588;)</label>
    <button id="walBtn">&#1578;&#1587;&#1580;&#1610;&#1604; &#1575;&#1604;&#1593;&#1605;&#1604;&#1610;&#1577;</button>
  </section>
  <section id="delTab" class="tab card" hidden>
    <input id="dName" placeholder="&#1575;&#1587;&#1605; &#1575;&#1604;&#1605;&#1606;&#1583;&#1608;&#1576; &#1571;&#1608; &#1575;&#1604;&#1588;&#1585;&#1603;&#1577;" list="dels"><datalist id="dels"></datalist>
    <input id="dAmt" type="number" min="0" step="any" placeholder="&#1575;&#1604;&#1605;&#1576;&#1604;&#1594;">
    <input id="dCom" type="number" min="0" step="any" placeholder="&#1575;&#1604;&#1593;&#1605;&#1608;&#1604;&#1577; &#1603;&#1575;&#1588; (&#1604;&#1608; &#1601;&#1610;&#1607;)">
    <button id="dIn">&#1575;&#1587;&#1578;&#1604;&#1605;&#1578; &#1605;&#1606;&#1607;</button> <button id="dOut">&#1587;&#1604;&#1617;&#1605;&#1578; &#1575;&#1604;&#1601;&#1604;&#1608;&#1587;</button>
    <div id="delList"></div>
  </section>
  <section id="recTab" class="tab card" hidden>
    <h3>&#1575;&#1604;&#1601;&#1608;&#1575;&#1578;&#1610;&#1585; &#1608;&#1575;&#1604;&#1582;&#1583;&#1605;&#1575;&#1578;</h3><div id="recInv"></div>
    <h3>&#1575;&#1604;&#1605;&#1589;&#1575;&#1585;&#1610;&#1601;</h3><div id="recExp"></div>
  </section>
<section id="cntTab" class="tab card" hidden>
    <h3>&#1580;&#1585;&#1583; &#1575;&#1604;&#1605;&#1582;&#1586;&#1608;&#1606;</h3>
    <div>&#1575;&#1605;&#1587;&#1581; &#1603;&#1604; &#1589;&#1606;&#1601; &#1576;&#1575;&#1604;&#1576;&#1575;&#1585;&#1603;&#1608;&#1583; (&#1603;&#1604; &#1605;&#1587;&#1581;&#1577; = 1) &#1571;&#1608; &#1575;&#1590;&#1594;&#1591; + &#1608; &#8722;&#1548; &#1608;&#1576;&#1593;&#1583;&#1610;&#1606; "&#1575;&#1593;&#1585;&#1590; &#1575;&#1604;&#1601;&#1585;&#1608;&#1602;".</div>
    <div id="cntList"></div>
    <button id="cntShow">&#1575;&#1593;&#1585;&#1590; &#1575;&#1604;&#1601;&#1585;&#1608;&#1602;</button> <button id="cntApply" hidden>&#1575;&#1593;&#1578;&#1605;&#1583; &#1575;&#1604;&#1580;&#1585;&#1583; &#1608;&#1593;&#1583;&#1617;&#1604; &#1575;&#1604;&#1605;&#1582;&#1586;&#1608;&#1606;</button> <button id="cntClear">&#1605;&#1587;&#1581;</button>
    <div id="cntRes"></div>
    <h3>&#1587;&#1580;&#1604; &#1578;&#1594;&#1610;&#1610;&#1585; &#1575;&#1604;&#1571;&#1587;&#1593;&#1575;&#1585;</h3><button id="plBtn">&#1575;&#1593;&#1585;&#1590;</button><div id="plList"></div>
  </section>
  <div id="netBar" class="hist" hidden></div>
  <section id="lowTab" class="tab card" hidden><div id="low"></div></section>
  <section id="closeTab" class="tab card" hidden>
    <input id="cOpen" type="number" min="0" step="any" placeholder="&#1575;&#1604;&#1601;&#1603;&#1577; &#1575;&#1604;&#1604;&#1610; &#1576;&#1583;&#1571;&#1578; &#1576;&#1610;&#1607;&#1575; &#1575;&#1604;&#1610;&#1608;&#1605;">
    <input id="cCount" type="number" min="0" step="any" placeholder="&#1603;&#1604; &#1575;&#1604;&#1601;&#1604;&#1608;&#1587; &#1575;&#1604;&#1605;&#1608;&#1580;&#1608;&#1583;&#1577; &#1601;&#1610; &#1575;&#1604;&#1583;&#1585;&#1580; &#1583;&#1604;&#1608;&#1602;&#1578;&#1610;">
    <button id="closeBtn">&#1578;&#1602;&#1601;&#1610;&#1604;</button><h3 id="closeRes"></h3>
  </section>
  <section id="supTab" class="tab card" hidden>
    <input id="supName" placeholder="&#1575;&#1587;&#1605; &#1575;&#1604;&#1605;&#1608;&#1585;&#1583;" list="sups"><datalist id="sups"></datalist>
    <input id="supAmt" type="number" min="0" step="any" placeholder="&#1575;&#1604;&#1605;&#1576;&#1604;&#1594;">
    <label class="check"><input id="supDrawer" type="checkbox"> &#1575;&#1604;&#1583;&#1601;&#1593;&#1577; &#1591;&#1575;&#1604;&#1593;&#1577; &#1605;&#1606; &#1575;&#1604;&#1583;&#1585;&#1580;</label>
    <button id="supBuy">&#1576;&#1590;&#1575;&#1593;&#1577; &#1570;&#1580;&#1604;</button> <button id="supPay">&#1583;&#1601;&#1593;&#1577; &#1604;&#1604;&#1605;&#1608;&#1585;&#1583;</button>
    <div id="supList"></div>
  </section>
  <section id="statTab" class="tab card" hidden>
    <div id="stats"></div>
  </section>

  <section id="addTab" class="tab card" hidden>
    <p>&#1603;&#1604; &#1605;&#1585;&#1577; &#1578;&#1589;&#1608;&#1617;&#1585; &#1575;&#1604;&#1576;&#1575;&#1585;&#1603;&#1608;&#1583; &#1575;&#1604;&#1589;&#1606;&#1601; &#1610;&#1578;&#1590;&#1575;&#1601; &#1604;&#1604;&#1605;&#1582;&#1586;&#1606; &#1604;&#1608;&#1581;&#1583;&#1607; &#1608;&#1578;&#1586;&#1610;&#1583; &#1602;&#1591;&#1593;&#1577;. &#1576;&#1593;&#1583;&#1607;&#1575; &#1575;&#1603;&#1578;&#1576; &#1575;&#1604;&#1571;&#1587;&#1593;&#1575;&#1585; (&#1608;&#1575;&#1604;&#1575;&#1587;&#1605; &#1604;&#1608; &#1581;&#1575;&#1576;&#1576;) &#1608;&#1583;&#1608;&#1587; &#1581;&#1601;&#1592;.</p>
    <input id="pCode" placeholder="&#1575;&#1604;&#1576;&#1575;&#1585;&#1603;&#1608;&#1583;">
    <input id="pName" placeholder="&#1575;&#1587;&#1605; &#1575;&#1604;&#1605;&#1606;&#1578;&#1580;">
    <input id="pBuy" type="number" min="0" step="any" placeholder="&#1587;&#1593;&#1585; &#1575;&#1604;&#1588;&#1585;&#1575;&#1569;">
    <input id="pSell" type="number" min="0" step="any" placeholder="&#1587;&#1593;&#1585; &#1575;&#1604;&#1576;&#1610;&#1593;">
    <input id="pQty" type="number" min="0" step="1" placeholder="&#1575;&#1604;&#1603;&#1605;&#1610;&#1577; &#1575;&#1604;&#1605;&#1608;&#1580;&#1608;&#1583;&#1577; &#1583;&#1604;&#1608;&#1602;&#1578;&#1610;">
    <input id="pMin" type="number" min="0" step="1" placeholder="&#1606;&#1576;&#1617;&#1607;&#1606;&#1610; &#1604;&#1605;&#1575; &#1575;&#1604;&#1603;&#1605;&#1610;&#1577; &#1578;&#1608;&#1589;&#1604; (&#1575;&#1604;&#1593;&#1575;&#1583;&#1610; 3)">
    <label class="check"><input id="pQuick" type="checkbox"> &#1586;&#1585;&#1575;&#1585; &#1587;&#1585;&#1610;&#1593; &#1601;&#1610; &#1588;&#1575;&#1588;&#1577; &#1575;&#1604;&#1576;&#1610;&#1593; (&#1604;&#1604;&#1610; &#1605;&#1604;&#1608;&#1588; &#1576;&#1575;&#1585;&#1603;&#1608;&#1583;)</label>
    <button id="autoCode" type="button">&#128290; &#1576;&#1575;&#1585;&#1603;&#1608;&#1583; &#1578;&#1604;&#1602;&#1575;&#1574;&#1610; (&#1604;&#1604;&#1589;&#1606;&#1601; &#1575;&#1604;&#1604;&#1610; &#1605;&#1604;&#1608;&#1588; &#1576;&#1575;&#1585;&#1603;&#1608;&#1583;)</button>
    <button id="saveBtn">&#1581;&#1601;&#1592;</button>
    <div class="card" style="background:#f4f8f7">
      <b>&#128424; &#1605;&#1604;&#1589;&#1602;&#1575;&#1578; &#1575;&#1604;&#1576;&#1575;&#1585;&#1603;&#1608;&#1583;</b>
      <div class="row"><span>&#1593;&#1583;&#1583; &#1575;&#1604;&#1605;&#1604;&#1589;&#1602;&#1575;&#1578;</span><input id="lbCopies" type="number" min="1" value="1"></div>
      <div class="row"><span>&#1575;&#1604;&#1581;&#1580;&#1605;</span><select id="lbSize" style="width:auto"><option value="40x25">&#1589;&#1594;&#1610;&#1585; 40 x 25 &#1605;&#1605;</option><option value="50x30">&#1608;&#1587;&#1591; 50 x 30 &#1605;&#1605;</option><option value="60x40">&#1603;&#1576;&#1610;&#1585; 60 x 40 &#1605;&#1605;</option></select></div>
      <button id="lblOne" type="button">&#1575;&#1591;&#1576;&#1593; &#1605;&#1604;&#1589;&#1602; &#1575;&#1604;&#1589;&#1606;&#1601; &#1575;&#1604;&#1604;&#1610; &#1602;&#1583;&#1575;&#1605;&#1603;</button>
      <button id="lblAll" type="button">&#1575;&#1591;&#1576;&#1593; &#1605;&#1604;&#1589;&#1602; &#1604;&#1603;&#1604; &#1575;&#1604;&#1571;&#1589;&#1606;&#1575;&#1601; &#1575;&#1604;&#1604;&#1610; &#1604;&#1610;&#1607;&#1575; &#1576;&#1575;&#1585;&#1603;&#1608;&#1583; &#1583;&#1575;&#1582;&#1604;&#1610;</button>
    </div>
  </section>

  <section id="repTab" class="tab card" hidden><div id="report"></div></section>
</div>

<div id="receipt"></div>
<div id="labels"></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/html5-qrcode/2.3.8/html5-qrcode.min.js"></script>
<script>
let ex = { items: {}, phones: {} }, bill = '', busy = false, lastReq = {}, shop = '', pass = '', role = '', products = [], cart = {}, tab = 'homeTab';
const $ = id => document.getElementById(id);

const mark = $('logo').innerHTML.replace(/id="(bg|au)"/g, 'id="$12"').replace(/#(bg|au)\)/g, '#$12)');
$('mark').innerHTML = mark;
function say(t) {
  $('msg').textContent = t; $('msg').hidden = false;
  clearTimeout(say.t); say.t = setTimeout(() => $('msg').hidden = true, 5000);
}
function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text !== undefined) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
function call(name, args, done, btn) {
  if (btn) btn.disabled = true;
  google.script.run
    .withSuccessHandler(r => { if (btn) btn.disabled = false; done(r); })
    .withFailureHandler(e => { if (btn) btn.disabled = false; say(e.message); })
    [name](...args);
}

$('loginBtn').onclick = () => {
  const p = $('pass').value;
  call('login', [p], r => {
    pass = p; role = r.role; shop = r.shop; $('who').textContent = shop + ' - ' + r.name; products = r.products; $('pass').value = ''; queue.filter(q => q.name === 'sale2').forEach(q => q.args[0].forEach(i => { const x = products.find(y => y.code === i.code); if (x) x.qty -= i.qty; }));
    $('loginBox').hidden = true; $('app').hidden = false;
    document.querySelectorAll('.own').forEach(b => { b.hidden = role !== 'owner'; b.disabled = role !== 'owner'; }); $('wOp').value = 'send';
    draw(); show('homeTab'); call('extras', [pass], setEx); call('chargeMenu', [pass], m => { chargeMenu = Array.isArray(m) ? m : []; }); call('serviceConfig', [pass], c => { svCfg = Array.isArray(c) ? c : []; });
  }, $('loginBtn'));
};
// \u0627\u0644\u062e\u0631\u0648\u062c \u0628\u064a\u0645\u0633\u062d \u0643\u0644 \u062d\u0627\u062c\u0629 \u0645\u0646 \u0627\u0644\u0634\u0627\u0634\u0629
$('outBtn').onclick = resetAll;
function resetAll() {
  pass = ''; role = ''; products = []; cart = {};
  ['report', 'debts', 'workers', 'receipt', 'who', 'undo', 'low', 'stats', 'supList', 'closeRes', 'balances', 'delList', 'recInv', 'recExp', 'cntList', 'cntRes', 'plList'].forEach(i => $(i).textContent = '');
  $('printBtn').hidden = true; $('customer').value = ''; $('credit').checked = false; ex = { items: {}, phones: {} }; bill = ''; $('waBox').hidden = true; ['disc', 'waPhone', 'search', 'cOpen', 'cCount', 'sNote', 'sPrice', 'sCost', 'sCust', 'dbName', 'dbAmt'].forEach(i => $(i).value = ''); clearForm(); svReset(); show('homeTab'); draw();
  $('app').hidden = true; $('loginBox').hidden = false;
}

function show(id) {
  tab = id;
  document.querySelectorAll('.tab').forEach(s => s.hidden = s.id !== id);
  $('scan').hidden = !['sellTab', 'addTab', 'cntTab'].includes(id);
  $('homeBtn').hidden = id === 'homeTab';
  closeMenu();
  window.scrollTo(0, 0);
}
function closeMenu() { $('mainNav').classList.remove('open'); $('menuOv').hidden = true; }
$('menuBtn').onclick = () => { const o = $('mainNav').classList.toggle('open'); $('menuOv').hidden = !o; };
$('menuOv').onclick = closeMenu;
document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => {
  show(b.dataset.tab);
  $('scan').hidden = !['sellTab', 'addTab', 'cntTab'].includes(tab);
  if (tab === 'repTab') loadReport();
  if (tab === 'sellTab') setTimeout(focusScan, 50);
  if (tab === 'servTab') svReset();
  if (tab === 'recTab') call('recent', [pass], drawRecent);
  if (tab === 'lowTab') drawLow();
  if (tab === 'cntTab') drawCnt();
  if (tab === 'walTab' || tab === 'delTab') call('services', [pass], drawServices);
  if (tab === 'supTab' || tab === 'statTab') call('insights', [pass], drawInsights);
  if (tab === 'debtTab' || tab === 'sellTab' || tab === 'servTab') call('debts', [pass], drawDebts);
  if (tab === 'workTab') call('listWorkers', [pass], drawWorkers);
});

function draw() {
  $('rCode').replaceChildren(...products.map(p => { const o = el('option', p.name); o.value = p.code; return o; }));
  $('names').replaceChildren(...products.map(p => { const o = el('option'); o.value = p.name; return o; }));
  const q = $('search').value.trim();
  $('quick').replaceChildren(...products.filter(p => (ex.items[p.code] || {}).quick).map(p => {
    const b = el('button', p.name); b.onclick = () => pick(p); return b;
  }));
  $('stock').replaceChildren(...products.filter(p => p.name.includes(q) || p.code.includes(q)).map(p => {
    const d = el('div', undefined, 'row');
    d.append(el('span', p.name), el('span', p.sell > 0 && p.buy !== 0 ? p.sell + ' \u062c' : '\u0646\u0627\u0642\u0635 \u0627\u0644\u0633\u0639\u0631', p.sell > 0 && p.buy !== 0 ? '' : 'low'), el('span', '\u0645\u062a\u0628\u0642\u064a ' + p.qty, p.qty <= minOf(p) ? 'low' : ''));
    if (role === 'owner') d.onclick = () => { fill(p); show('addTab'); };
    return d;
  }));
  let total = 0;
  $('cart').replaceChildren(...(Object.keys(cart).length ? Object.keys(cart).map(code => {
    const p = products.find(x => x.code === code);
    if (!p) { delete cart[code]; return el('div'); }
    total += p.sell * cart[code];
    const d = el('div', undefined, 'row'), q = el('input'), x = el('button', '\u062d\u0630\u0641'), m = el('button', '\u2212', 'qtyb'), a = el('button', '+', 'qtyb');
    q.type = 'number'; q.min = 1; q.value = cart[code]; q.style.width = '70px';
    q.onchange = () => { cart[code] = Math.max(1, Math.floor(Number(q.value)) || 1); draw(); };
    m.onclick = () => { if (cart[code] > 1) cart[code]--; else delete cart[code]; draw(); };
    a.onclick = () => { cart[code]++; draw(); };
    x.onclick = () => { delete cart[code]; draw(); };
    d.append(el('span', p.name + (cart[code] > p.qty ? ' (\u0627\u0644\u0645\u062a\u0627\u062d ' + p.qty + ')' : ''), cart[code] > p.qty ? 'low' : ''), el('span', p.sell + ' \u062c'), m, q, a, el('span', (Math.round(p.sell * cart[code] * 100) / 100) + ' \u062c'), x);
    return d;
  }) : [el('div', '\u0627\u0645\u0633\u062d \u0623\u0648\u0644 \u0635\u0646\u0641')]));
  $('total').textContent = Math.round(total * 100) / 100;
  cartTotal = Math.round(total * 100) / 100; drawChange();
}

function fill(p) {
  $('pCode').value = p.code; $('pName').value = p.name; $('pBuy').value = p.buy || '';
  $('pSell').value = p.sell || ''; $('pQty').value = p.qty;
  const x = ex.items[p.code]; $('pMin').value = x ? x.min : ''; $('pQuick').checked = !!(x && x.quick);
}
function clearForm() { $('pMin').value = ''; $('pQuick').checked = false; ['pCode', 'pName', 'pBuy', 'pSell', 'pQty'].forEach(i => $(i).value = ''); }

// \u0627\u0644\u0645\u0633\u062d\u0627\u062a \u0628\u062a\u062a\u0646\u0641\u0630 \u0648\u0627\u062d\u062f\u0629 \u0648\u0631\u0627 \u0627\u0644\u062a\u0627\u0646\u064a\u0629
function scanIn(code) {
  say('\u0628\u064a\u0636\u064a\u0641...');
  call('scanIn', [pass, code, Date.now() + '-' + Math.random()], r => {
    products = r.products; draw();
    const p = products.find(x => x.code === r.code);
    fill(p);
    say((r.isNew ? '\u0627\u062a\u0636\u0627\u0641 \u0635\u0646\u0641 \u062c\u062f\u064a\u062f \u0644\u0644\u0645\u062e\u0632\u0646' : '\u0632\u0627\u062f\u062a \u0642\u0637\u0639\u0629: ' + p.name) + ' - \u0627\u0644\u0643\u0645\u064a\u0629 ' + p.qty);
  });
}
// \u0628\u0639\u0636 \u0627\u0644\u0643\u0645\u0628\u064a\u0648\u062a\u0631\u0627\u062a (\u0643\u064a\u0628\u0648\u0631\u062f \u0639\u0631\u0628\u064a) \u0628\u062a\u0643\u062a\u0628 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0660\u0661\u0662\u0663 \u0628\u062f\u0644 0123\u060c \u0641\u0628\u0646\u0648\u062d\u062f\u0647\u0645 \u0642\u0628\u0644 \u0627\u0644\u0645\u0642\u0627\u0631\u0646\u0629
const norm = s => String(s).trim().replace(/[\u0660-\u0669]/g, d => '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.indexOf(d));
function found(text) {
  text = norm(text);
  let n = 1; const mq = /^(\d{1,3})\s*[*xX\u00d7]\s*(.+)$/.exec(text);
  if (mq) { n = Number(mq[1]); text = mq[2].trim(); }
  if (!text) return;
  const key = s => norm(s).replace(/^0+(?=\d)/, '');
  const p = products.find(x => key(x.code) === key(text)) || products.find(x => x.name === text);
  beep(tab === 'addTab' || !!p);
  if (tab === 'cntTab') {
    if (!p) { say('\u0627\u0644\u0635\u0646\u0641 \u0645\u0634 \u0645\u0633\u062c\u0644: ' + text); return; }
    cnt[p.code] = (cnt[p.code] || 0) + 1; drawCnt(); return;
  }
  if (tab === 'addTab') {
    scanIn(p ? p.code : text);
  } else if (!p) {
    say('\u0627\u0644\u0645\u0646\u062a\u062c \u0645\u0634 \u0645\u0633\u062c\u0644: ' + text + ' - \u0627\u0644\u0645\u0627\u0644\u0643 \u064a\u0636\u064a\u0641\u0647 \u0645\u0646 \u0625\u062f\u062e\u0627\u0644 \u0628\u0636\u0627\u0639\u0629');
  } else {
    pick(p, n);
  }
}
$('code').onkeydown = e => {
  if (e.key === 'Enter') {
    if (!$('code').value.trim() && tab === 'sellTab' && Object.keys(cart).length) { $('sellBtn').click(); return; }
    found($('code').value); $('code').value = '';
  }
};
$('photo').onchange = async e => {
  const f = e.target.files[0];
  if (!f) return;
  try { found(await new Html5Qrcode('reader').scanFile(f, false)); }
  catch (err) { say('\u0627\u0644\u0628\u0627\u0631\u0643\u0648\u062f \u0645\u0634 \u0648\u0627\u0636\u062d\u060c \u0635\u0648\u0651\u0631\u0647 \u062a\u0627\u0646\u064a \u0645\u0646 \u0642\u0631\u064a\u0628 \u0648\u0641\u064a \u0646\u0648\u0631 \u0643\u0648\u064a\u0633'); }
  e.target.value = '';
};

// \u0646\u0641\u0633 \u0627\u0644\u0639\u0645\u0644\u064a\u0629 \u0644\u0648 \u0627\u062a\u0639\u0627\u062f\u062a \u0628\u0639\u062f \u062e\u0637\u0623 \u0641\u064a \u0627\u0644\u0646\u062a \u0628\u062a\u0627\u062e\u062f \u0646\u0641\u0633 \u0627\u0644\u0631\u0642\u0645 \u0641\u0645\u062a\u062a\u0633\u062c\u0644\u0634 \u0645\u0631\u062a\u064a\u0646
// ===== \u0634\u063a\u0644 \u0645\u0646 \u063a\u064a\u0631 \u0646\u062a =====
// \u0627\u0644\u0628\u064a\u0639 \u0648\u0627\u0644\u0645\u0635\u0627\u0631\u064a\u0641 \u0628\u062a\u062a\u062d\u0641\u0638 \u0639\u0644\u0649 \u0627\u0644\u062a\u0644\u064a\u0641\u0648\u0646 \u0648\u0644\u0645\u0627 \u0627\u0644\u0646\u062a \u064a\u0631\u062c\u0639 \u0628\u062a\u062a\u0628\u0639\u062a \u0628\u0646\u0641\u0633 \u0631\u0642\u0645 \u0627\u0644\u0639\u0645\u0644\u064a\u0629 (\u0645\u0641\u064a\u0634 \u062a\u0643\u0631\u0627\u0631).
// \u0644\u0627\u0632\u0645 \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062c \u064a\u0643\u0648\u0646 \u0645\u0641\u062a\u0648\u062d \u0642\u0628\u0644 \u0645\u0627 \u0627\u0644\u0646\u062a \u064a\u0642\u0637\u0639.
const OFFLINE_OK = ['sale2', 'addExpense'];
let queue = [];
try { queue = JSON.parse(localStorage.getItem('shopQueue') || '[]'); } catch (e) {}
function saveQueue() { try { localStorage.setItem('shopQueue', JSON.stringify(queue)); } catch (e) {} netBar(); }
function netBar() {
  const b = $('netBar'); b.hidden = !(queue.length || !navigator.onLine);
  b.textContent = (navigator.onLine ? '' : '\ud83d\udcf4 \u0645\u0641\u064a\u0634 \u0646\u062a - ') + (queue.length ? queue.length + ' \u0639\u0645\u0644\u064a\u0629 \u0645\u0633\u062a\u0646\u064a\u0629 \u062a\u062a\u0628\u0639\u062a' : '\u0627\u0644\u0634\u063a\u0644 \u0628\u064a\u062a\u0633\u062c\u0644 \u0639\u0644\u0649 \u0627\u0644\u062a\u0644\u064a\u0641\u0648\u0646');
}
function isNetErr(e) { return !navigator.onLine || /network|fetch|connection|timeout|\u062a\u0639\u0630\u0631|offline/i.test(String((e && e.message) || e)); }
let syncing = false;
function sync() {
  if (syncing || !pass || !queue.length || !navigator.onLine) return;
  syncing = true;
  const q = queue[0];
  google.script.run.withSuccessHandler(r => {
    queue.shift(); syncing = false; saveQueue();
    if (r && r.products) { products = r.products; draw(); }
    say('\u0627\u062a\u0628\u0639\u062a\u062a \u0639\u0645\u0644\u064a\u0629 \u0645\u062a\u0633\u062c\u0644\u0629 \u0645\u0646 \u063a\u064a\u0631 \u0646\u062a'); sync();
  }).withFailureHandler(e => {
    syncing = false;
    if (isNetErr(e)) return;
    queue.shift(); saveQueue(); say('\u0639\u0645\u0644\u064a\u0629 \u0645\u0646 \u063a\u064a\u0631 \u0646\u062a \u0627\u062a\u0631\u0641\u0636\u062a: ' + e.message);
  })[q.name](pass, ...q.args, q.id);
}
window.addEventListener('online', () => { netBar(); sync(); });
window.addEventListener('offline', netBar);
setInterval(sync, 15000);
function localSale(items, customer, credit, disc) {
  if (!items.length) throw new Error('\u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629 \u0641\u0627\u0636\u064a\u0629');
  let total = 0; const lines = [];
  items.forEach(i => {
    const p = products.find(x => x.code === i.code);
    if (!p || p.qty < i.qty) throw new Error('\u0627\u0644\u0643\u0645\u064a\u0629 \u0645\u0634 \u0643\u0641\u0627\u064a\u0629: ' + (p ? p.name : i.code));
    if (!p.sell) throw new Error('\u0633\u0639\u0631 \u0627\u0644\u0635\u0646\u0641 \u0645\u0634 \u0645\u062a\u0633\u062c\u0644: ' + p.name);
  });
  items.forEach(i => { const p = products.find(x => x.code === i.code); p.qty -= i.qty; const line = p.sell * i.qty; total += line; lines.push({ name: p.name, qty: i.qty, price: p.sell, line }); });
  const d = Number(disc || 0); total -= d;
  return { products, invoice: { no: '\u0645\u0624\u0642\u062a\u0629', date: new Date().toLocaleString('ar-EG'), seller: '', customer, lines, discount: d, total, credit } };
}
function send(name, args, done, btn) {
  if (OFFLINE_OK.includes(name) && !navigator.onLine) {
    let r = true;
    try { if (name === 'sale2') r = localSale(...args); } catch (e) { say(e.message); return; }
    queue.push({ name, args, id: Date.now() + '-' + Math.random() }); saveQueue();
    say('\ud83d\udcf4 \u0627\u062a\u0633\u062c\u0644 \u0639\u0644\u0649 \u0627\u0644\u062a\u0644\u064a\u0641\u0648\u0646 \u0648\u0647\u064a\u062a\u0628\u0639\u062a \u0644\u0645\u0627 \u0627\u0644\u0646\u062a \u064a\u0631\u062c\u0639'); done(r); return;
  }
  return send0(name, args, done, btn);
}
function send0(name, args, done, btn) {
  const key = JSON.stringify(args);
  if (!lastReq[name] || lastReq[name].key !== key) lastReq[name] = { key, id: Date.now() + '-' + Math.random() };
  call(name, [pass, ...args, lastReq[name].id], r => { delete lastReq[name]; done(r); }, btn);
}
$('sellBtn').onclick = () => {
  const items = Object.keys(cart).map(code => ({ code, qty: cart[code] }));
  send('sale2', [items, $('customer').value, $('credit').checked, $('disc').value], r => {
    cart = {}; $('customer').value = ''; $('disc').value = ''; $('credit').checked = false; $('paid').value = '';
    sold(r);
    if ($('autoPrint').checked) setTimeout(() => window.print(), 300);
    focusScan();
  }, $('sellBtn'));
};
function sold(r) {
  products = r.products; receipt(r.invoice); draw();
  say('\u062a\u0645 \u0627\u0644\u0628\u064a\u0639: ' + r.invoice.total + ' \u062c - \u0641\u0627\u062a\u0648\u0631\u0629 \u0631\u0642\u0645 ' + r.invoice.no);
}
// \u0627\u0644\u0645\u0633\u062d \u0623\u0648 \u0627\u0644\u0632\u0631\u0627\u0631 \u0627\u0644\u0633\u0631\u064a\u0639: \u064a\u0627 \u0625\u0645\u0627 \u0628\u064a\u0639 \u0641\u0648\u0631\u064a \u064a\u0627 \u0625\u0645\u0627 \u064a\u0636\u0627\u0641 \u0644\u0644\u0641\u0627\u062a\u0648\u0631\u0629
// \u0627\u0644\u0628\u064a\u0639 \u0627\u0644\u0641\u0648\u0631\u064a \u0634\u063a\u0627\u0644 \u062a\u0644\u0642\u0627\u0626\u064a\u060c \u0648\u0644\u0648 \u0627\u0644\u0639\u0627\u0645\u0644 \u0634\u0627\u0644\u0647 \u0628\u064a\u0641\u062a\u0643\u0631 \u0627\u062e\u062a\u064a\u0627\u0631\u0647 \u0639\u0644\u0649 \u0646\u0641\u0633 \u0627\u0644\u062c\u0647\u0627\u0632
try { if (localStorage.getItem('instantOn') === '1') $('instant').checked = true; if (localStorage.getItem('autoPrint') === '1') $('autoPrint').checked = true; } catch (e) {}
$('instant').onchange = () => { try { localStorage.setItem('instantOn', $('instant').checked ? '1' : '0'); } catch (e) {} };
$('autoPrint').onchange = () => { try { localStorage.setItem('autoPrint', $('autoPrint').checked ? '1' : '0'); } catch (e) {} };
let cartTotal = 0;
function drawChange() {
  const paid = Number($('paid').value || 0), c = $('change');
  if (!paid) { c.textContent = ''; return; }
  const d = Math.round((paid - cartTotal) * 100) / 100;
  c.textContent = d >= 0 ? '\u0627\u0644\u0628\u0627\u0642\u064a \u0644\u0644\u0639\u0645\u064a\u0644: ' + d + ' \u062c' : '\u0646\u0627\u0642\u0635: ' + (-d) + ' \u062c';
  c.className = d >= 0 ? '' : 'low';
}
$('paid').oninput = drawChange;
$('paid').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('sellBtn').click(); } };
function focusScan() { if (innerWidth >= 900 && tab === 'sellTab') $('code').focus(); }
// \u0641\u0648\u0627\u062a\u064a\u0631 \u0645\u0639\u0644\u0642\u0629
let held = [];
try { held = JSON.parse(localStorage.getItem('held') || '[]'); } catch (e) {}
function saveHeld() { try { localStorage.setItem('held', JSON.stringify(held)); } catch (e) {} drawHeld(); }
function drawHeld() {
  $('held').replaceChildren(...held.map((v, i) => {
    const d = el('div', undefined, 'held'), r = el('button', '\u0627\u0633\u062a\u0631\u062c\u0627\u0639'), x = el('button', '\u062d\u0630\u0641', 'danger');
    r.onclick = () => {
      if (Object.keys(cart).length) { say('\u062e\u0644\u0651\u0635 \u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629 \u0627\u0644\u062d\u0627\u0644\u064a\u0629 \u0623\u0648 \u0639\u0644\u0651\u0642\u0647\u0627 \u0627\u0644\u0623\u0648\u0644'); return; }
      cart = v.cart; $('customer').value = v.customer || ''; $('credit').checked = !!v.credit; held.splice(i, 1); saveHeld(); draw(); focusScan();
    };
    x.onclick = () => { if (confirm('\u062d\u0630\u0641 \u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629 \u0627\u0644\u0645\u0639\u0644\u0642\u0629\u061f')) { held.splice(i, 1); saveHeld(); } };
    d.append(el('span', '\u23f8 \u0641\u0627\u062a\u0648\u0631\u0629 \u0645\u0639\u0644\u0642\u0629 - ' + Object.keys(v.cart).length + ' \u0635\u0646\u0641' + (v.customer ? ' - ' + v.customer : '')), r, x);
    return d;
  }));
}
$('holdBtn').onclick = () => {
  if (!Object.keys(cart).length) { say('\u0645\u0641\u064a\u0634 \u0641\u0627\u062a\u0648\u0631\u0629 \u062a\u062a\u0639\u0644\u0642'); return; }
  held.push({ cart, customer: $('customer').value, credit: $('credit').checked });
  cart = {}; $('customer').value = ''; $('credit').checked = false; $('paid').value = ''; saveHeld(); draw(); say('\u0627\u062a\u0639\u0644\u0642\u062a \u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629'); focusScan();
};
$('clearBtn').onclick = () => {
  if (Object.keys(cart).length && !confirm('\u0645\u0633\u062d \u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629\u061f')) return;
  cart = {}; $('paid').value = ''; draw(); focusScan();
};
drawHeld();
// \u0627\u062e\u062a\u0635\u0627\u0631\u0627\u062a \u0627\u0644\u0643\u064a\u0628\u0648\u0631\u062f
document.addEventListener('keydown', e => {
  if (tab !== 'sellTab' || $('app').hidden) return;
  const t = e.target, inField = t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT';
  if (e.key === 'F2') { e.preventDefault(); $('code').focus(); }
  else if (e.key === 'F4') { e.preventDefault(); $('holdBtn').click(); }
  else if (e.key === 'Escape') { $('clearBtn').click(); }
  else if (e.key === 'Delete' && !inField) { const k = Object.keys(cart); if (k.length) { delete cart[k[k.length - 1]]; draw(); } }
  else if (e.key === 'Enter' && !inField && !scanBuf && Date.now() - scanEnd > 400 && Object.keys(cart).length) { $('sellBtn').click(); }
});
function pick(p, n) {
  n = n || 1;
  show('sellTab');
  if (!$('instant').checked) {
    cart[p.code] = (cart[p.code] || 0) + n; draw(); say('\u0627\u062a\u0636\u0627\u0641: ' + p.name + (n > 1 ? ' \u00d7 ' + n : '')); focusScan(); return;
  }
  if (busy) { say('\u0627\u0633\u062a\u0646\u0649 \u0627\u0644\u0628\u064a\u0639\u0629 \u0627\u0644\u0644\u064a \u0642\u0628\u0644\u0647\u0627 \u062a\u062e\u0644\u0635'); return; }
  if (!navigator.onLine) {
    try { const r = localSale([{ code: p.code, qty: n }], '', false, 0); queue.push({ name: 'sale2', args: [[{ code: p.code, qty: n }], '', false, 0], id: Date.now() + '-' + Math.random() }); saveQueue(); sold(r); say('\ud83d\udcf4 \u0627\u062a\u0633\u062c\u0644 \u0639\u0644\u0649 \u0627\u0644\u062a\u0644\u064a\u0641\u0648\u0646: ' + p.name); } catch (e) { say(e.message); }
    return;
  }
  busy = true; say('\u0628\u064a\u0628\u064a\u0639...');
  const key = ['sale2', p.code, n];
  if (!lastReq[key]) lastReq[key] = Date.now() + '-' + Math.random();
  google.script.run.withSuccessHandler(r => {
    busy = false; delete lastReq[key]; sold(r);
    const b = el('button', '\u21a9 \u0625\u0644\u063a\u0627\u0621 \u0628\u064a\u0639 ' + p.name + ' (\u0641\u0627\u062a\u0648\u0631\u0629 ' + r.invoice.no + ')');
    b.onclick = () => send('returnItem2', [r.invoice.no, p.code, n], x => {
      products = x.products; draw(); $('undo').textContent = ''; $('receipt').textContent = '';
      $('printBtn').hidden = true; $('waBox').hidden = true; say('\u0627\u062a\u0644\u063a\u062a \u0627\u0644\u0628\u064a\u0639\u0629');
    }, b);
    $('undo').replaceChildren(b);
  }).withFailureHandler(e => { busy = false; say(e.message); })
    .sale2(pass, [{ code: p.code, qty: n }], '', false, 0, lastReq[key]);
}
function waNum(n) { n = String(n || '').replace(/\D/g, ''); return /^01\d{9}$/.test(n) ? '2' + n : ''; }
function waLink(a, phone, text) { a.href = 'https://wa.me/' + waNum(phone) + '?text=' + encodeURIComponent(text); }
$('waPhone').oninput = () => waLink($('waBill'), $('waPhone').value, bill);
function receipt(v) {
  const line = (a, b) => { const d = el('div', undefined, 'row'); d.append(el('span', a), el('span', b)); return d; };
  $('receipt').replaceChildren(el('h3', shop), el('div', '\u0641\u0627\u062a\u0648\u0631\u0629 \u0631\u0642\u0645 ' + v.no), el('div', v.date), el('div', '\u0627\u0644\u0628\u0627\u0626\u0639: ' + v.seller),
    el('div', v.customer ? '\u0627\u0644\u0639\u0645\u064a\u0644: ' + v.customer : ''),
    ...v.lines.map(l => line(l.name + ' (' + l.qty + ' \u00d7 ' + l.price + ')', l.line + ' \u062c')),
    el('div', v.discount ? '\u0627\u0644\u062e\u0635\u0645: ' + v.discount + ' \u062c' : ''), el('h3', '\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a: ' + v.total + ' \u062c' + (v.credit ? ' (\u0622\u062c\u0644)' : '')), el('div', '\u0641\u0648\u062f\u0627\u0641\u0648\u0646 \u0643\u0627\u0634: 01097394309'), el('div', '\u0625\u0646\u0633\u062a\u0627\u0628\u0627\u064a: 01220831412'), el('div', '\u0646\u0633\u0639\u062f \u0628\u062e\u062f\u0645\u062a\u0643\u0645 \u062f\u0627\u0626\u0645\u0627\u064b'));
  $('printBtn').hidden = false;
  bill = [shop, '\u0641\u0627\u062a\u0648\u0631\u0629 \u0631\u0642\u0645 ' + v.no, v.date, ...v.lines.map(l => l.name + ' \u00d7 ' + l.qty + ' = ' + l.line + ' \u062c'),
    v.discount ? '\u0627\u0644\u062e\u0635\u0645: ' + v.discount + ' \u062c' : '', '\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a: ' + v.total + ' \u062c' + (v.credit ? ' (\u0622\u062c\u0644)' : ''), '\u0641\u0648\u062f\u0627\u0641\u0648\u0646 \u0643\u0627\u0634: 01097394309', '\u0625\u0646\u0633\u062a\u0627\u0628\u0627\u064a: 01220831412', '\u0646\u0633\u0639\u062f \u0628\u062e\u062f\u0645\u062a\u0643\u0645 \u062f\u0627\u0626\u0645\u0627\u064b'].filter(Boolean).join('\n');
  $('waPhone').value = ex.phones[v.customer] || ''; waLink($('waBill'), $('waPhone').value, bill); $('waBox').hidden = false;
}
$('printBtn').onclick = () => window.print();
$('retBtn').onclick = () => send('returnItem2', [$('rNo').value, $('rCode').value, $('rQty').value], r => {
  products = r.products; draw(); $('rNo').value = $('rQty').value = '';
  say(r.credit ? '\u0627\u062a\u062e\u0635\u0645 \u0645\u0646 \u062f\u064a\u0646 \u0627\u0644\u0639\u0645\u064a\u0644 ' + r.amount + ' \u062c' : '\u0631\u062c\u0651\u0639 \u0644\u0644\u0639\u0645\u064a\u0644 ' + r.amount + ' \u062c');
}, $('retBtn'));
$('expBtn').onclick = () => send('addExpense', [$('eNote').value, $('eAmt').value], () => {
  $('eNote').value = $('eAmt').value = ''; say('\u0627\u062a\u0633\u062c\u0644 \u0627\u0644\u0645\u0635\u0631\u0648\u0641');
}, $('expBtn'));
function drawDebts(list) {
  const sorted = [...list].sort((a, b) => b.amount - a.amount);
  drawDebtsList(sorted);
  const total = Math.round(list.reduce((s, d) => s + (d.amount > 0 ? d.amount : 0), 0) * 100) / 100;
  if (list.length) $('debts').prepend(el('h3', '\u0625\u062c\u0645\u0627\u0644\u064a \u0627\u0644\u062f\u064a\u0648\u0646: ' + total + ' \u062c'));
}
function drawDebtsList(list) {
  $('clients').replaceChildren(...list.map(d => { const o = el('option'); o.value = d.name; return o; }));
  $('debts').replaceChildren(...list.map(d => {
    const row = el('div', undefined, 'row debt'), a = el('input'), b = el('button', '\u0633\u062f\u0627\u062f');
    a.type = 'number'; a.placeholder = '\u0627\u0644\u0645\u0628\u0644\u063a';
    b.onclick = () => send('payDebt', [d.name, a.value], r => { drawDebts(r); say('\u0627\u062a\u0633\u062c\u0644 \u0627\u0644\u0633\u062f\u0627\u062f'); }, b);
    row.append(el('span', d.name), el('span', d.amount > 0 ? '\u0639\u0644\u064a\u0647 ' + d.amount + ' \u062c' : '\u0644\u064a\u0647 ' + (-d.amount) + ' \u062c'));
    if (d.amount > 0) {
      row.append(a, b);
    }
    row.style.flexWrap = 'wrap';
    return row;
  }));
  if (!list.length) $('debts').textContent = '\u0645\u0641\u064a\u0634 \u062f\u064a\u0648\u0646';
}
function drawWorkers(list) {
  $('workers').replaceChildren(...list.map(n => {
    const row = el('div', undefined, 'row'), x = el('button', '\u0625\u064a\u0642\u0627\u0641');
    x.onclick = () => { if (confirm('\u062a\u0648\u0642\u0641 ' + n + '\u061f')) call('removeWorker', [pass, n], drawWorkers, x); };
    row.append(el('span', n), x);
    return row;
  }));
}
$('workBtn').onclick = () => call('saveWorker', [pass, $('wName').value, $('wPass').value], r => {
  drawWorkers(r); $('wName').value = $('wPass').value = ''; say('\u0627\u062a\u062d\u0641\u0638');
}, $('workBtn'));



// ===== \u0628\u0627\u0631\u0643\u0648\u062f \u062f\u0627\u062e\u0644\u064a + \u0645\u0644\u0635\u0642\u0627\u062a (Code 128) =====
const C128 = '212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112'.split(' ');
function c128svg(text) {
  const codes = [104]; let sum = 104;
  for (const ch of String(text)) { const v = ch.charCodeAt(0) - 32; if (v < 0 || v > 94) continue; codes.push(v); sum += v * (codes.length - 1); }
  codes.push(sum % 103); codes.push(106);
  let x = 10, bars = '';
  codes.forEach(c => { const p = C128[c]; for (let i = 0; i < p.length; i++) { const w = Number(p[i]); if (i % 2 === 0) bars += '<rect x="' + x + '" y="0" width="' + w + '" height="40"/>'; x += w; } });
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (x + 10) + ' 40" preserveAspectRatio="none" shape-rendering="crispEdges"><g fill="#000">' + bars + '</g></svg>';
}
const isAuto = c => /^9\d{6}$/.test(String(c));
function nextCode() { let m = 9000000; products.forEach(p => { if (isAuto(p.code)) m = Math.max(m, Number(p.code)); }); return String(m + 1); }
function printLabels(list, copies) {
  const [w, hh] = $('lbSize').value.split('x');
  const box = $('labels'); box.style.setProperty('--lw', w + 'mm'); box.style.setProperty('--lh', hh + 'mm');
  box.replaceChildren();
  list.forEach(p => {
    for (let i = 0; i < copies; i++) {
      const d = el('div', undefined, 'lbl');
      d.append(el('div', p.name, 'ln'));
      const s = el('div'); s.innerHTML = c128svg(p.code); d.append(s.firstChild);
      d.append(el('div', p.code, 'lc'));
      if (Number(p.sell) > 0) d.append(el('div', p.sell + ' \u062c', 'lp'));
      box.append(d);
    }
  });
  if (!box.children.length) { say('\u0645\u0641\u064a\u0634 \u0645\u0644\u0635\u0642\u0627\u062a'); return; }
  document.body.classList.add('plabels');
  const done = () => { document.body.classList.remove('plabels'); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  setTimeout(() => window.print(), 100);
}
$('autoCode').onclick = () => { $('pCode').value = nextCode(); if (!$('pName').value) $('pName').focus(); say('\u0627\u0644\u0628\u0627\u0631\u0643\u0648\u062f \u0627\u0644\u062a\u0644\u0642\u0627\u0626\u064a: ' + $('pCode').value + ' - \u0627\u0643\u062a\u0628 \u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0648\u062f\u0648\u0633 \u062d\u0641\u0638'); };
$('lblOne').onclick = () => {
  const code = $('pCode').value.trim(), name = $('pName').value.trim();
  if (!code) { say('\u0627\u062f\u0648\u0633 \u0628\u0627\u0631\u0643\u0648\u062f \u062a\u0644\u0642\u0627\u0626\u064a \u0623\u0648 \u0627\u0641\u062a\u062d \u0635\u0646\u0641 \u0627\u0644\u0623\u0648\u0644'); return; }
  printLabels([{ code, name: name || code, sell: $('pSell').value }], Math.max(1, Math.floor(Number($('lbCopies').value)) || 1));
};
$('lblAll').onclick = () => printLabels(products.filter(p => isAuto(p.code)), Math.max(1, Math.floor(Number($('lbCopies').value)) || 1));
$('saveBtn').onclick = () => {
  const p = { code: $('pCode').value, name: $('pName').value, buy: $('pBuy').value, sell: $('pSell').value, qty: $('pQty').value };
  const min = $('pMin').value === '' ? 3 : $('pMin').value, quick = $('pQuick').checked;
  if (!p.code.trim()) { p.code = nextCode(); $('pCode').value = p.code; }
  const gen = isAuto(p.code.trim()) && !products.some(x => x.code === p.code.trim());
  call('saveProduct2', [pass, p], r => {
    products = r;
    call('saveItemExtra', [pass, p.code.trim(), min, quick], x => { setEx(x); const copies = Math.max(1, Math.floor(Number(p.qty)) || 1); say(gen ? '\u0627\u062a\u062d\u0641\u0638 - \u0627\u0644\u0628\u0627\u0631\u0643\u0648\u062f ' + p.code : '\u0627\u062a\u062d\u0641\u0638'); if (gen && confirm('\u0627\u0644\u0635\u0646\u0641 \u062e\u062f \u0628\u0627\u0631\u0643\u0648\u062f ' + p.code + '. \u062a\u0637\u0628\u0639 \u0645\u0644\u0635\u0642 \u0627\u0644\u0628\u0627\u0631\u0643\u0648\u062f \u062f\u0644\u0648\u0642\u062a\u064a (' + copies + ' \u0645\u0644\u0635\u0642)\u061f')) printLabels([{ code: p.code, name: p.name || p.code, sell: p.sell }], copies); clearForm(); }, $('saveBtn'));
  }, $('saveBtn'));
};

function setEx(x) { ex = x; draw(); }
function minOf(p) { const x = ex.items[p.code]; return x ? x.min : 3; }
$('search').oninput = draw;
function drawLow() {
  const list = products.filter(p => p.qty <= minOf(p));
  const w = el('a', '\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0642\u0627\u064a\u0645\u0629 \u0644\u0644\u0645\u0648\u0631\u062f \u0648\u0627\u062a\u0633\u0627\u0628', 'wa'); w.target = '_blank';
  waLink(w, '', ['\u0637\u0644\u0628\u064a\u0629 ' + shop + ':', ...list.map(p => '- ' + p.name)].join('\n'));
  $('low').replaceChildren(...(list.length ? [w, ...list.map(p => {
    const d = el('div', undefined, 'row'); d.append(el('span', p.name), el('span', '\u0645\u062a\u0628\u0642\u064a ' + p.qty, 'low')); return d;
  })] : [el('div', '\u0645\u0641\u064a\u0634 \u0646\u0648\u0627\u0642\u0635')]));
}
// ===== \u0634\u0627\u0634\u0629 \u0627\u0644\u062e\u062f\u0645\u0627\u062a =====
const OPERATORS = ['\u0641\u0648\u062f\u0627\u0641\u0648\u0646', '\u0627\u062a\u0635\u0627\u0644\u0627\u062a', '\u0623\u0648\u0631\u0646\u062c', '\u0648\u064a'];
const SVD = {};
[{ t: '\u0627\u0644\u0634\u062d\u0646', kind: 'topup', ops: OPERATORS }, { t: '\u0643\u0631\u0648\u062a', kind: 'card', ops: OPERATORS }, { t: '\u062a\u0635\u0648\u064a\u0631', kind: 'qty' }, { t: '\u0637\u0628\u0627\u0639\u0629', kind: 'qty' }, { t: '\u0623\u062e\u0631\u0649', kind: 'plain' },
 { t: '\u0633\u062d\u0628 / \u0627\u0633\u062a\u0644\u0627\u0645', kind: 'wallet', op: 'receive' }, { t: '\u062a\u062d\u0648\u064a\u0644 / \u0625\u064a\u062f\u0627\u0639', kind: 'wallet', op: 'send' },
 { t: '\u0643\u0647\u0631\u0628\u0627\u0621', kind: 'plain' }, { t: '\u0642\u0631\u0648\u0636', kind: 'plain' },
 { t: '\u0628\u0627\u0642\u0627\u062a \u0623\u0633\u0628\u0648\u0639\u064a\u0629', kind: 'plain', ops: OPERATORS }, { t: '\u0628\u0627\u0642\u0627\u062a \u0634\u0647\u0631\u064a\u0629', kind: 'plain', ops: OPERATORS },
 { t: '\u0646\u062a \u0623\u0631\u0636\u064a', kind: 'plain' }, { t: '\u062e\u0637 \u0623\u0631\u0636\u064a', kind: 'plain' }, { t: '\u0641\u0643\u0629', kind: 'plain' }].forEach(c => SVD[c.t] = c);
const SVT = [
  { t: '\u0627\u0644\u0634\u062d\u0646', ic: '\u{1F4F1}', cls: 'to', pick: '\u0627\u0644\u0634\u062d\u0646' }, { t: '\u0643\u0631\u0648\u062a', ic: '\u{1F0CF}', cls: 'tt', pick: '\u0643\u0631\u0648\u062a' },
  { t: '\u062e\u062f\u0645\u0627\u062a \u0645\u0627\u0644\u064a\u0629', ic: '\u{1F3E6}', cls: 'tg', sub: ['\u0633\u062d\u0628 / \u0627\u0633\u062a\u0644\u0627\u0645', '\u062a\u062d\u0648\u064a\u0644 / \u0625\u064a\u062f\u0627\u0639', '\u0643\u0647\u0631\u0628\u0627\u0621', '\u0642\u0631\u0648\u0636'] }, { t: '\u0623\u062e\u0631\u0649', ic: '\u2795', cls: 'tp', pick: '\u0623\u062e\u0631\u0649' },
  { t: '\u062a\u0635\u0648\u064a\u0631', ic: '\u{1F5A8}', cls: 'tb', pick: '\u062a\u0635\u0648\u064a\u0631' }, { t: '\u0637\u0628\u0627\u0639\u0629', ic: '\u{1F4C4}', cls: 'tk', pick: '\u0637\u0628\u0627\u0639\u0629' },
  { t: '\u062e\u062f\u0645\u0627\u062a \u062a\u0627\u0646\u064a\u0629', ic: '\u{1F4CB}', cls: 'tk', sub: ['\u0628\u0627\u0642\u0627\u062a \u0623\u0633\u0628\u0648\u0639\u064a\u0629', '\u0628\u0627\u0642\u0627\u062a \u0634\u0647\u0631\u064a\u0629', '\u0646\u062a \u0623\u0631\u0636\u064a', '\u062e\u0637 \u0623\u0631\u0636\u064a', '\u0641\u0643\u0629'] }];
const CARD_DEFAULT = [7, 17, 22, 33, 35, 47, 50, 55, 68, 70, 80, 110], GEN_DEFAULT = [7, 17, 22, 25, 30, 33, 47, 50, 55, 68, 70, 80];
let svGroup = null;
let sv = null, svOp = '', chargeMenu = [], svCfg = [];
const cfgOf = t => svCfg.find(c => c.type === t) || {};
function svStore(k, v) { try { if (v === undefined) return localStorage.getItem('sv_' + k); localStorage.setItem('sv_' + k, v); } catch (e) {} return null; }
const num = x => Number(x || 0), r2 = x => Math.round(x * 100) / 100;
function fillAmt(list) { $('sAmt').replaceChildren(...[''].concat(list).map(x => { const o = el('option', x === '' ? '\u0627\u062e\u062a\u0627\u0631 \u0627\u0644\u0645\u0628\u0644\u063a' : String(x)); o.value = String(x); return o; })); }
function fillSel(s, list) { s.replaceChildren(...list.map(x => { const o = el('option', String(x)); o.value = String(x); return o; })); }
function menuFor(co) { return chargeMenu.filter(m => m.co === co); }
function svTypes() { const t = menuFor(svOp).map(m => m.type); return t.length ? t : ['\u0634\u062d\u0646']; }
function svAmounts() { const m = menuFor(svOp).find(x => x.type === $('sType').value); fillAmt(m ? m.amounts : GEN_DEFAULT); }
function cardAmounts() { const m = chargeMenu.find(x => x.co === '\u0643\u0631\u0648\u062a'); return m && m.amounts.length ? m.amounts : CARD_DEFAULT; }
$('sType').onchange = svAmounts;
function svOpChips() {
  $('svOps').replaceChildren(...sv.ops.map(x => {
    const b = el('button', x, x === svOp ? 'sel' : ''); b.type = 'button';
    b.onclick = () => {
      svOp = svOp === x ? '' : x;
      if (sv.kind === 'topup') {
        fillSel($('sType'), svTypes()); svAmounts();
      }
      svOpChips(); svView();
    };
    return b;
  }));
}
function svTotal() {
  if (!sv || sv.kind === 'wallet') { $('sTotal').textContent = ''; return; }
  const t = sv.kind === 'qty' ? num($('sQty').value) * num($('sPrice').value) : num($('sPrice').value);
  $('sTotal').textContent = t ? '\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a: ' + r2(t) + ' \u062c' : '';
}
['sQty', 'sPrice'].forEach(i => $(i).oninput = svTotal);
function svShow(s) { $('svHome').hidden = s !== 'home'; $('svSubBox').hidden = s !== 'sub'; $('svForm').hidden = s !== 'form'; window.scrollTo(0, 0); }
function tileBtn(label, ic, cls, fn) { const b = el('button', undefined, 'tile ' + cls); b.type = 'button'; b.append(el('i', ic), document.createTextNode(label)); b.onclick = fn; return b; }
function svGrid() {
  $('svGrid').replaceChildren(...SVT.map(g => tileBtn(g.t, g.ic, g.cls, () => { if (g.sub) svOpenGroup(g); else { svGroup = null; svSelect(SVD[g.pick]); } })));
}
function svOpenGroup(g) {
  svGroup = g; sv = null; svOp = '';
  $('svSubTitle').textContent = g.t;
  $('svSub').replaceChildren(...g.sub.map(n => tileBtn(n, '', g.cls, () => svSelect(SVD[n]))));
  svShow('sub');
}
function svReset() { sv = null; svOp = ''; svGroup = null; svShow('home'); svGrid(); }
$('svBack').onclick = () => { if (svGroup) svOpenGroup(svGroup); else svReset(); };
$('svBack0').onclick = svReset;
function svView() {
  const k = sv.kind, top = k === 'topup', card = k === 'card', w = k === 'wallet', picked = !(top || card) || !!svOp;
  const vis = { fOps: !!sv.ops, fType: top && !!svOp && $('sType').options.length > 1, fPhone: top && !!svOp, fAmt: (top || card) && !!svOp, fQty: k === 'qty',
    fPrice: picked, fCost: !top && !card && picked && (role === 'owner' || w), fNote: !w && !top && !card, fTime: true, fPay: $('sTime').value !== 'after', fCust: true };
  Object.keys(vis).forEach(i => $(i).hidden = !vis[i]);
  $('payMore').hidden = w || !picked;
  $('lbPrice').textContent = w ? '\u0627\u0644\u0645\u0628\u0644\u063a' : k === 'qty' ? '\u0633\u0639\u0631 \u0627\u0644\u0648\u0627\u062d\u062f\u0629' : top ? '\u0628\u0639\u062a \u0628\u0643\u0627\u0645\u061f' : card ? '\u0628\u0639\u062a\u0647\u0627 \u0628\u0643\u0627\u0645\u061f' : sv.t === '\u0623\u062e\u0631\u0649' ? '\u0627\u0644\u0645\u0628\u0644\u063a' : '\u0627\u0644\u0645\u0628\u0644\u063a / \u0627\u0644\u0633\u0639\u0631';
  $('lbCost').textContent = w ? '\u0627\u0644\u0639\u0645\u0648\u0644\u0629' : k === 'qty' ? '\u062a\u0643\u0644\u0641\u0629 \u0627\u0644\u0648\u0627\u062d\u062f\u0629 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)' : '\u0627\u0644\u062a\u0643\u0644\u0641\u0629 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a - \u0644\u0648 \u0641\u0627\u0636\u064a \u0628\u064a\u0627\u062e\u062f \u0645\u0646 \u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0627\u0644\u062e\u062f\u0645\u0627\u062a)';
  $('lbAmt').textContent = card ? '\u0627\u0644\u0643\u0627\u0631\u062a' : '\u0627\u0644\u0645\u0628\u0644\u063a (\u0632\u064a \u0627\u0644\u0645\u0627\u0643\u064a\u0646\u0629)';
  $('lbNote').textContent = sv.t === '\u0623\u062e\u0631\u0649' ? '\u0627\u0633\u0645 \u0627\u0644\u062e\u062f\u0645\u0629' : '\u062a\u0641\u0627\u0635\u064a\u0644 (\u0627\u062e\u062a\u064a\u0627\u0631\u064a)';
}
function svSelect(c, keepOp) {
  const op = keepOp ? svOp : '';
  sv = c; svOp = op;
  ['sNote', 'sPrice', 'sCost', 'sQty', 'sPhone', 'sCust'].forEach(i => $(i).value = '');
  $('sTime').value = 'before'; $('sPay').value = 'cash'; $('payMore').open = false;
  svShow('form'); $('svTitle').textContent = c.t;
  if (c.ops) svOpChips();
  if (c.kind === 'topup' && svOp) { fillSel($('sType'), svTypes()); svAmounts(); }
  if (c.kind === 'card') fillAmt(cardAmounts());
  if (c.kind === 'qty') { $('sQty').value = 1; $('sPrice').value = cfgOf(c.t).price || svStore(c.t) || ''; }
  else if (c.kind === 'plain' && cfgOf(c.t).price) $('sPrice').value = cfgOf(c.t).price;
  svView(); svTotal();
}
$('sAmt').onchange = () => { if (sv && sv.kind === 'card') { $('sPrice').value = $('sAmt').value || ''; svTotal(); } };
$('sTime').onchange = () => { if (sv) svView(); };
$('servBtn').onclick = () => {
  if (!sv) { say('\u0627\u062e\u062a\u0627\u0631 \u0627\u0644\u062e\u062f\u0645\u0629 \u0627\u0644\u0623\u0648\u0644'); return; }
  if (sv.kind === 'wallet') {
    if (!(num($('sPrice').value) > 0)) { say('\u0627\u0643\u062a\u0628 \u0627\u0644\u0645\u0628\u0644\u063a'); return; }
    if (!confirm(sv.t + ' - ' + $('sPrice').value + ' \u062c - \u0639\u0645\u0648\u0644\u0629 ' + num($('sCost').value) + '\u061f')) return;
    send('walletOp', ['\u0641\u0648\u062f\u0627\u0641\u0648\u0646 \u0643\u0627\u0634', sv.op, $('sPrice').value, $('sCost').value, false], r => { drawServices(r); svSelect(sv); say('\u0627\u062a\u0633\u062c\u0644\u062a \u0627\u0644\u0639\u0645\u0644\u064a\u0629'); }, $('servBtn'));
    return;
  }
  let price = $('sPrice').value, cost = $('sCost').value;
  const note = [];
  if (sv.kind === 'topup') {
    if (!svOp) { say('\u0627\u062e\u062a\u0627\u0631 \u0627\u0644\u0634\u0631\u0643\u0629'); return; }
    const a = num($('sAmt').value);
    if (!(a > 0)) { say('\u0627\u062e\u062a\u0627\u0631 \u0627\u0644\u0645\u0628\u0644\u063a'); return; }
    if (!(num(price) > 0)) { say('\u0627\u0643\u062a\u0628 \u0628\u0639\u062a \u0628\u0643\u0627\u0645'); return; }
    cost = a; note.push(svOp, $('sType').value, '\u0645\u0628\u0644\u063a ' + a);
    if ($('sPhone').value.trim()) note.push($('sPhone').value.trim());
  } else if (sv.kind === 'card') {
    if (!svOp) { say('\u0627\u062e\u062a\u0627\u0631 \u0627\u0644\u0634\u0631\u0643\u0629'); return; }
    const a = num($('sAmt').value);
    if (!(a > 0)) { say('\u0627\u062e\u062a\u0627\u0631 \u0627\u0644\u0643\u0627\u0631\u062a'); return; }
    if (!(num(price) > 0)) { say('\u0627\u0643\u062a\u0628 \u0628\u0639\u062a\u0647\u0627 \u0628\u0643\u0627\u0645'); return; }
    note.push(svOp, '\u0643\u0627\u0631\u062a ' + a);
  } else if (svOp) note.push(svOp);
  if (sv.t === '\u0623\u062e\u0631\u0649' && !$('sNote').value.trim()) { say('\u0627\u0643\u062a\u0628 \u0627\u0633\u0645 \u0627\u0644\u062e\u062f\u0645\u0629'); return; }
  if (sv.kind === 'qty') {
    const q = num($('sQty').value);
    if (!(q > 0)) { say('\u0627\u0643\u062a\u0628 \u0627\u0644\u0639\u062f\u062f'); return; }
    note.push('\u0639\u062f\u062f ' + q + ' \u00d7 ' + num(price)); svStore(sv.t, price);
    price = r2(q * num(price)); cost = r2(q * num(cost));
  }
  if ($('sNote').value.trim()) note.push($('sNote').value.trim());
  send('service2', [sv.t, price, cost, $('sCust').value, $('sPay').value, $('sTime').value, note.join(' - ')], r => {
    svSelect(sv, sv.kind === 'topup' || sv.kind === 'card');
    say('\u0627\u062a\u0633\u062c\u0644\u062a \u0627\u0644\u062e\u062f\u0645\u0629: ' + r.total + ' \u062c (' + r.pay + ')');
    if (r.pay === '\u0622\u062c\u0644') call('debts', [pass], drawDebts);
  }, $('servBtn'));
};
svGrid();
$('svRepBtn').onclick = () => call('serviceReport', [pass], l => {
  $('svRepOut').replaceChildren(...(l.length ? l.map(x => el('div', x.type + ': \u0627\u0644\u064a\u0648\u0645 ' + x.dayProfit + ' \u062c \u0645\u0646 ' + x.dayTotal + ' - \u0627\u0644\u0634\u0647\u0631 ' + x.monthProfit + ' \u062c \u0645\u0646 ' + x.monthTotal + ' (' + x.count + ' \u0639\u0645\u0644\u064a\u0629)', 'row')) : [el('div', '\u0645\u0641\u064a\u0634 \u062e\u062f\u0645\u0627\u062a')]));
}, $('svRepBtn'));
$('dbBtn').onclick = () => send('addDebt', [$('dbName').value, $('dbAmt').value, ''], r => {
  $('dbName').value = $('dbAmt').value = ''; drawDebts(r); say('\u0627\u062a\u0636\u0627\u0641 \u0627\u0644\u062f\u064a\u0646');
}, $('dbBtn'));
$('closeBtn').onclick = () => send('closeDay', [$('cOpen').value, $('cCount').value], r => {
  $('closeRes').textContent = r.saved ? '\u0627\u062a\u0633\u062c\u0644 \u0627\u0644\u062a\u0642\u0641\u064a\u0644' :
    '\u0627\u0644\u0645\u062a\u0648\u0642\u0639 ' + r.expected + ' \u062c - ' + (r.diff < 0 ? '\u0639\u062c\u0632 ' + (-r.diff) : r.diff > 0 ? '\u0632\u064a\u0627\u062f\u0629 ' + r.diff : '\u0645\u0638\u0628\u0648\u0637');
}, $('closeBtn'));
function supSend(pay, btn) {
  send('supplier', [$('supName').value, $('supAmt').value, pay, $('supDrawer').checked], r => {
    $('supAmt').value = ''; $('supDrawer').checked = false; drawInsights(r); say('\u0627\u062a\u0633\u062c\u0644');
  }, btn);
}
$('supBuy').onclick = () => supSend(false, $('supBuy'));
$('supPay').onclick = () => supSend(true, $('supPay'));
function drawInsights(r) {
  if (role !== 'owner') return;
  $('sups').replaceChildren(...r.suppliers.map(s => { const o = el('option'); o.value = s.name; return o; }));
  $('supList').replaceChildren(...r.suppliers.map(s => el('div', s.name + ': ' + (s.amount >= 0 ? '\u0644\u064a\u0647 \u0639\u0646\u062f\u0643 ' + s.amount : '\u0644\u064a\u0643 \u0639\u0646\u062f\u0647 ' + (-s.amount)) + ' \u062c', 'row')));
  $('stats').replaceChildren(el('h3', '\u0627\u0644\u0645\u062a\u0648\u0642\u0639 \u0641\u064a \u0627\u0644\u062f\u0631\u062c \u0645\u0646 \u062d\u0631\u0643\u0629 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0647: ' + r.drawer + ' \u062c'),
    el('h3', '\u0622\u062e\u0631 \u0627\u0644\u062a\u0642\u0641\u064a\u0644\u0627\u062a'), ...r.closings.map(t => el('div', t, 'row')),
    el('h3', '\u0627\u0644\u0623\u0643\u062b\u0631 \u0645\u0628\u064a\u0639\u0627\u064b (30 \u064a\u0648\u0645)'), ...r.best.map(x => el('div', x.name + ': ' + x.qty, 'row')),
    el('h3', '\u0623\u0635\u0646\u0627\u0641 \u0631\u0627\u0643\u062f\u0629 (\u0645\u062a\u0628\u0627\u0639\u062a\u0634 \u0645\u0646 30 \u064a\u0648\u0645)'), ...r.idle.map(x => el('div', x.name + ' - \u0645\u062a\u0628\u0642\u064a ' + x.left, 'row')));
}
function drawServices(r) {
  $('balances').replaceChildren(...r.wallets.map(w => {
    const d = el('div', undefined, 'row'); d.append(el('span', w.name), el('span', w.balance + ' \u062c', w.balance < 500 ? 'low' : '')); return d;
  }));
  $('dels').replaceChildren(...r.delegates.map(x => { const o = el('option'); o.value = x.name; return o; }));
  $('delList').replaceChildren(...r.delegates.map(x => el('div', x.name + ': \u0644\u0633\u0647 \u0645\u0627 \u0627\u062a\u0633\u0644\u0645\u0634 ' + x.amount + ' \u062c', 'row')));
}
$('walBtn').onclick = () => {
  if (!confirm($('wOp').selectedOptions[0].text + ' - ' + $('wWallet').value + ' - ' + $('wAmt').value + ' \u062c\u061f')) return;
  send('walletOp', [$('wWallet').value, $('wOp').value, $('wAmt').value, $('wCom').value, $('wIn').checked], r => {
    $('wAmt').value = $('wCom').value = ''; $('wIn').checked = false; drawServices(r); say('\u0627\u062a\u0633\u062c\u0644\u062a \u0627\u0644\u0639\u0645\u0644\u064a\u0629');
  }, $('walBtn'));
};
function delSend(deliver, btn) {
  send('delegateOp', [$('dName').value, deliver, $('dAmt').value, $('dCom').value], r => {
    $('dAmt').value = $('dCom').value = ''; drawServices(r); say('\u0627\u062a\u0633\u062c\u0644');
  }, btn);
}
$('dIn').onclick = () => delSend(false, $('dIn'));
$('dOut').onclick = () => delSend(true, $('dOut'));
// \u0635\u0648\u062a: \u0646\u063a\u0645\u0629 \u0639\u0627\u0644\u064a\u0629 = \u0627\u062a\u0642\u0631\u0627\u060c \u0648\u0627\u0637\u064a\u0629 = \u0645\u0634 \u0645\u0648\u062c\u0648\u062f
function beep(ok) {
  try {
    const c = beep.c || (beep.c = new (window.AudioContext || window.webkitAudioContext)());
    const o = c.createOscillator(), g = c.createGain();
    o.frequency.value = ok ? 1200 : 300; g.gain.value = 0.1; o.connect(g); g.connect(c.destination);
    o.start(); o.stop(c.currentTime + (ok ? 0.08 : 0.3));
  } catch (e) {}
}
// \u0642\u0627\u0631\u0626 \u0627\u0644\u0628\u0627\u0631\u0643\u0648\u062f \u0627\u0644\u0633\u0644\u0643\u064a \u0623\u0648 \u0627\u0644\u0628\u0644\u0648\u062a\u0648\u062b \u0628\u064a\u0643\u062a\u0628 \u0628\u0633\u0631\u0639\u0629 \u0648\u0628\u0639\u062f\u064a\u0646 Enter: \u0628\u0646\u0644\u0642\u0637\u0647 \u062d\u062a\u0649 \u0644\u0648 \u0627\u0644\u062e\u0627\u0646\u0629 \u0645\u0634 \u0645\u062e\u062a\u0627\u0631\u0629
let scanBuf = '', scanLast = 0, scanTimer = null, dbgOn = false, scanEnd = 0;
function endScan() { scanEnd = Date.now(); clearTimeout(scanTimer); if (scanBuf.length >= 4) found(scanBuf); scanBuf = ''; }
document.addEventListener('keydown', e => {
  if (dbgOn) { const d = $('scanDbg'); d.textContent = (d.textContent + ' [' + e.key + ']').slice(-300); }
  const t = e.target, typing = t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' ||
    (t.tagName === 'INPUT' && !['checkbox', 'radio', 'button', 'file'].includes(t.type));
  if (!typing && !$('app').hidden && tab === 'homeTab' && e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) { show('sellTab'); setTimeout(focusScan, 50); }
  if (typing || $('app').hidden || !['sellTab', 'addTab', 'cntTab'].includes(tab)) return;
  const now = Date.now();
  if (now - scanLast > 150) scanBuf = '';
  scanLast = now;
  clearTimeout(scanTimer);
  if (e.key === 'Enter' || e.key === 'Tab') {
    if (scanBuf.length >= 4) e.preventDefault();
    endScan(); return;
  }
  if (e.key.length === 1) {
    scanBuf += e.key;
    // \u0644\u0648 \u0627\u0644\u0642\u0627\u0631\u0626 \u0645\u0628\u064a\u0628\u0639\u062a\u0634 Enter \u0641\u064a \u0627\u0644\u0622\u062e\u0631: \u0628\u0646\u0639\u062a\u0628\u0631 \u0627\u0644\u0645\u0633\u062d \u062e\u0644\u0635 \u0628\u0639\u062f \u0648\u0642\u0641\u0629 \u0642\u0635\u064a\u0631\u0629
    scanTimer = setTimeout(() => { if (scanBuf.length >= 6) endScan(); else scanBuf = ''; }, 300);
  }
}, true);
$('scanTest').onclick = () => { dbgOn = !dbgOn; $('scanDbg').hidden = !dbgOn; $('scanDbg').textContent = dbgOn ? '\u0627\u0645\u0633\u062d \u0623\u064a \u0628\u0627\u0631\u0643\u0648\u062f \u062f\u0644\u0648\u0642\u062a\u064a \u0648\u0647\u062a\u0638\u0647\u0631 \u0647\u0646\u0627 \u0627\u0644\u062d\u0631\u0648\u0641 \u0627\u0644\u0644\u064a \u0648\u0635\u0644\u062a: ' : ''; };
let cnt = {};
function drawCnt() {
  const codes = Object.keys(cnt);
  $('cntList').replaceChildren(...(codes.length ? codes.map(c => {
    const p = products.find(x => x.code === c), row = el('div', undefined, 'row');
    const q = el('span', String(cnt[c])), m = el('button', '\u2212'), a = el('button', '+');
    m.onclick = () => { cnt[c] = Math.max(0, cnt[c] - 1); drawCnt(); }; a.onclick = () => { cnt[c]++; drawCnt(); };
    row.append(el('span', p ? p.name : c), m, q, a); return row;
  }) : [el('div', '\u0644\u0633\u0647 \u0645\u0627 \u0645\u0633\u062d\u062a\u0634 \u062d\u0627\u062c\u0629')]));
}
$('cntClear').onclick = () => { cnt = {}; $('cntRes').textContent = ''; $('cntApply').hidden = true; drawCnt(); };
$('cntShow').onclick = () => {
  const counts = Object.keys(cnt).map(code => ({ code, qty: cnt[code] }));
  if (!counts.length) { say('\u0627\u0645\u0633\u062d \u0623\u0635\u0646\u0627\u0641 \u0627\u0644\u0623\u0648\u0644'); return; }
  call('stockCount', [pass, counts, false, ''], r => {
    $('cntRes').replaceChildren(...r.diffs.map(d => el('div', d.name + ': \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062c ' + d.system + ' - \u0627\u0644\u0641\u0639\u0644\u064a ' + d.counted + ' (' + (d.diff > 0 ? '+' : '') + d.diff + ')', d.diff ? 'low' : '')));
    $('cntApply').hidden = false;
  }, $('cntShow'));
};
$('cntApply').onclick = () => {
  const counts = Object.keys(cnt).map(code => ({ code, qty: cnt[code] }));
  if (!confirm('\u0647\u064a\u062a\u0639\u062f\u0644 \u0627\u0644\u0645\u062e\u0632\u0648\u0646 \u0644\u0644\u0623\u0635\u0646\u0627\u0641 \u062f\u064a \u0639\u0644\u0649 \u0627\u0644\u0643\u0645\u064a\u0627\u062a \u0627\u0644\u0644\u064a \u0639\u062f\u064a\u062a\u0647\u0627. \u0645\u062a\u0623\u0643\u062f\u061f')) return;
  send('stockCount', [counts, true], r => { products = r.products; draw(); cnt = {}; drawCnt(); $('cntRes').textContent = ''; $('cntApply').hidden = true; say('\u0627\u062a\u0639\u062f\u0644 \u0627\u0644\u0645\u062e\u0632\u0648\u0646 \u0645\u0646 \u0627\u0644\u062c\u0631\u062f'); }, $('cntApply'));
};
$('plBtn').onclick = () => call('priceLog', [pass], l => {
  $('plList').replaceChildren(...(l.length ? l.map(x => el('div', x.d + ' - ' + x.name + ': \u0634\u0631\u0627\u0621 ' + x.b0 + '\u2190' + x.b1 + '\u060c \u0628\u064a\u0639 ' + x.s0 + '\u2190' + x.s1 + ' (' + x.by + ')', 'hist')) : [el('div', '\u0645\u0641\u064a\u0634 \u062a\u063a\u064a\u064a\u0631\u0627\u062a')]));
}, $('plBtn'));
netBar();
function showHistory(name, row) {
  const old = row.nextSibling;
  if (old && old.className === 'hist') { old.remove(); return; }
  call('debtHistory', [pass, name], list => {
    const box = el('div', undefined, 'hist');
    box.append(...(list.length ? list.map(x => el('div', x.d + ' - ' + x.note + ': ' + (x.amount > 0 ? '+' : '') + x.amount + ' (' + x.by + ')')) : [el('div', '\u0645\u0641\u064a\u0634 \u062d\u0631\u0643\u0627\u062a')]));
    row.after(box);
  });
}
function drawRecent(r) {
  const line = (text, cancelled, can, label, action) => {
    const row = el('div', undefined, cancelled ? 'row gone' : 'row');
    row.style.flexWrap = 'wrap';
    row.append(el('span', text + (cancelled ? ' (\u0645\u0644\u063a\u064a\u0629)' : '')));
    if (can) { const b = el('button', '\u0625\u0644\u063a\u0627\u0621', 'danger'); b.onclick = () => { if (confirm('\u0625\u0644\u063a\u0627\u0621 ' + label + '\u061f')) action(b); }; row.append(b); }
    return row;
  };
  $('recInv').replaceChildren(...(r.invoices.length ? r.invoices.map(v => line(
    '#' + v.no + ' ' + v.time + ' - ' + v.seller + (v.customer ? ' - ' + v.customer : '') + ' - ' + v.items + ' - ' + v.pay + ' - ' + v.total + ' \u062c',
    v.cancelled, v.can, '\u0641\u0627\u062a\u0648\u0631\u0629 ' + v.no + ' (' + v.total + ' \u062c)',
    b => send('cancelInvoice', [v.no], x => { products = x.products; draw(); say('\u0627\u062a\u0644\u063a\u062a \u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629'); call('recent', [pass], drawRecent); }, b)
  )) : [el('div', '\u0645\u0641\u064a\u0634 \u0639\u0645\u0644\u064a\u0627\u062a')]));
  $('recExp').replaceChildren(...(r.expenses.length ? r.expenses.map(x => line(
    x.time + ' - ' + x.user + ' - ' + x.text + ' - ' + x.amount + ' \u062c',
    x.cancelled, x.can, '\u0645\u0635\u0631\u0648\u0641 ' + x.text + ' (' + x.amount + ' \u062c)',
    b => send('cancelExpense', [x.id], () => { say('\u0627\u062a\u0644\u063a\u0649 \u0627\u0644\u0645\u0635\u0631\u0648\u0641'); call('recent', [pass], drawRecent); }, b)
  )) : [el('div', '\u0645\u0641\u064a\u0634 \u0645\u0635\u0627\u0631\u064a\u0641')]));
}
function loadReport(quiet) {
  if (!quiet) $('report').textContent = '\u0628\u064a\u062d\u0645\u0651\u0644...';
  call('report', [pass], r => {
    if (role !== 'owner') return;
    const m = n => n + ' \u062c';
    const box = $('report'); box.textContent = '';
    const refresh = el('button', '\u062a\u062d\u062f\u064a\u062b'); refresh.onclick = () => loadReport();
    const share = el('a', '\u0625\u0631\u0633\u0627\u0644 \u062a\u0642\u0631\u064a\u0631 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0647 \u0648\u0627\u062a\u0633\u0627\u0628', 'wa'); share.target = '_blank';
    waLink(share, '', [shop + ' - \u062a\u0642\u0631\u064a\u0631 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0647', '\u0627\u0644\u0645\u0628\u064a\u0639\u0627\u062a \u0648\u0627\u0644\u0639\u0645\u0648\u0644\u0627\u062a: ' + m(r.today.sales), '\u0627\u0644\u0645\u0635\u0627\u0631\u064a\u0641: ' + m(r.today.expenses),
      '\u0635\u0627\u0641\u064a \u0627\u0644\u0631\u0628\u062d: ' + m(r.today.net), '\u062f\u064a\u0648\u0646 \u0639\u0646\u062f \u0627\u0644\u0639\u0645\u0644\u0627\u0621: ' + m(r.debt)].join('\n'));
    box.append(share, refresh, el('div', '\u062f\u064a\u0648\u0646 \u0639\u0646\u062f \u0627\u0644\u0639\u0645\u0644\u0627\u0621: ' + m(r.debt)));
    [['\u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0647', r.today], ['\u0627\u0644\u0634\u0647\u0631 \u062f\u0647', r.month], ['\u0627\u0644\u0625\u062c\u0645\u0627\u0644\u064a', r.all]].forEach(k =>
      box.append(el('h3', k[0]), el('div', '\u0627\u0644\u0645\u0628\u064a\u0639\u0627\u062a: ' + m(k[1].sales)), el('div', '\u0631\u0628\u062d \u0627\u0644\u0628\u0636\u0627\u0639\u0629: ' + m(k[1].profit)),
        el('div', '\u0627\u0644\u0645\u0635\u0627\u0631\u064a\u0641: ' + m(k[1].expenses)), el('div', '\u0635\u0627\u0641\u064a \u0627\u0644\u0631\u0628\u062d: ' + m(k[1].net))));
    box.append(el('h3', '\u0645\u0628\u064a\u0639\u0627\u062a \u0643\u0644 \u0628\u0627\u0626\u0639 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0647'), ...Object.keys(r.sellers).map(n => el('div', n + ': ' + m(r.sellers[n]))));
    box.append(el('h3', '\u062d\u0631\u0643\u0629 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0647'), ...r.log.map(x => el('div', x.text, 'row')));
    box.append(el('h3', '\u0642\u064a\u0645\u0629 \u0627\u0644\u0628\u0636\u0627\u0639\u0629 \u0627\u0644\u0645\u062a\u0628\u0642\u064a\u0629 \u0628\u0633\u0639\u0631 \u0627\u0644\u0634\u0631\u0627\u0621: ' + m(r.stockCost)));
    r.stock.forEach(s => {
      const d = el('div', undefined, 'row');
      d.append(el('span', s.name), el('span', '\u0627\u062a\u0628\u0627\u0639 ' + s.sold), el('span', '\u0645\u062a\u0628\u0642\u064a ' + s.left));
      box.append(d);
    });
  });
}
// \u0635\u0641\u062d\u0629 \u0627\u0644\u0645\u062a\u0627\u0628\u0639\u0629 \u0628\u062a\u062a\u062d\u062f\u062b \u0644\u0648\u062d\u062f\u0647\u0627 \u0643\u0644 \u062f\u0642\u064a\u0642\u0629
setInterval(() => { if (role === 'owner' && tab === 'repTab' && !document.hidden) loadReport(true); }, 60000);
</script>
</body>
</html>
