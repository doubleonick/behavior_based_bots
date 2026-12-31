/* valLink.js - the notebook's half of Val's Bluetooth: find Val, join it, and send each other
   lines of plain text. Val's half is firmware/waypoints/W8_Layers/src/ValRadio; the long
   numbers must be the same in both. Used by the W8 bench and the waypoint 8 mock-up.

   Needs Chrome or Edge on a computer, and the page open from localhost or https.

   const link = ValLink.make({ onLine(text), onLost() });
     await link.join()      the browser's list of Vals, then join. Call it from a click.
                            { ok: true, name, state: 'ready' | 'busy' | 'starting' }, or
                            { ok: false, why, words }: words say what to do, for a child
     await link.rejoin()    the same Val again, without the list (after onLost)
     await link.say('ASK')  send a line; false if it didn't go
     link.leave()           onLost isn't called for this
     link.joined, link.name
   window.ValLink */
(function (root) {
  'use strict';
  const SERVICE = '6e400001-b5a3-f393-e0a9-e50e24dcca9e';
  const TO_VAL = '6e400002-b5a3-f393-e0a9-e50e24dcca9e';
  const FROM_VAL = '6e400003-b5a3-f393-e0a9-e50e24dcca9e';
  const PIECE = 20;                      // the most every BLE link can carry at once
  const ANSWER_MS = 5000;

  const WORDS = {
    'no-bluetooth': 'This browser can’t use Bluetooth. Open the notebook in Chrome or Edge, on a computer.',
    'not-safe': 'Bluetooth only works when the notebook comes from a website, or from localhost.',
    'none-chosen': 'No Val chosen. Is Val switched on? It shows its name: two blue figures, one after the other.',
    'cannot-join': 'Val is there, but it didn’t join. Is another window already joined to it? Switch Val off and on, and try again.',
    'other-program': 'This Val has a different program in it. It needs W8_Layers: see step 1.',
    'no-answer': 'Val joined, but didn’t answer. Switch it off and on, and try again.'
  };

  function make(o) {
    const link = { joined: false, name: '' };
    let device = null, toVal = null, buffer = '', flush = null, asking = null, queue = Promise.resolve();
    const fail = (why, e) => ({ ok: false, why, words: WORDS[why], detail: e ? e.message : '' });

    function line(text) {
      text = text.trim();
      if (!text) { return; }
      if (asking && /^(Val:|Link_)/.test(text)) { const done = asking; asking = null; done(text); }
      if (o.onLine) { o.onLine(text); }
    }
    // the pieces, joined up again at each line's end
    function heard(e) {
      buffer += new TextDecoder().decode(e.target.value);
      const lines = buffer.split('\n'); buffer = lines.pop();
      lines.forEach(line);
      clearTimeout(flush);               // a program that doesn't end its lines still gets heard
      if (buffer) { flush = setTimeout(() => { const rest = buffer; buffer = ''; line(rest); }, 400); }
    }
    function gone() {
      const was = link.joined;
      link.joined = false; toVal = null; buffer = '';
      if (was && o.onLost) { o.onLost(); }
    }
    function drop() { link.joined = false; toVal = null; if (device && device.gatt.connected) { device.gatt.disconnect(); } }

    async function connect() {
      device.removeEventListener('gattserverdisconnected', gone);
      device.addEventListener('gattserverdisconnected', gone);
      buffer = '';
      let answer;
      try {
        const service = await (await device.gatt.connect()).getPrimaryService(SERVICE);
        const fromVal = await service.getCharacteristic(FROM_VAL);
        fromVal.removeEventListener('characteristicvaluechanged', heard);
        fromVal.addEventListener('characteristicvaluechanged', heard);
        await fromVal.startNotifications();
        toVal = await service.getCharacteristic(TO_VAL);
        link.joined = true;
        const reply = new Promise((done) => { asking = done; setTimeout(() => { if (asking === done) { asking = null; done(null); } }, ANSWER_MS); });
        await link.say('');              // ends any half a line left from before
        if (!await link.say('ASK')) { asking = null; drop(); return fail('cannot-join'); }
        answer = await reply;
      } catch (e) { drop(); return fail('cannot-join', e); }
      if (!answer) { drop(); return fail('no-answer'); }
      if (!answer.includes('W8_Layers') && !answer.startsWith('Val: ready')) { drop(); return fail('other-program'); }
      link.name = device.name || 'Val';
      return { ok: true, name: link.name, state: answer.includes('ready') ? 'ready' : answer.includes('starting') ? 'starting' : 'busy' };
    }

    link.join = async () => {
      if (root.isSecureContext === false) { return fail('not-safe'); }
      if (!root.navigator.bluetooth) { return fail('no-bluetooth'); }
      let chosen;
      try { chosen = await root.navigator.bluetooth.requestDevice({ filters: [{ services: [SERVICE] }] }); }
      catch (e) { return fail(e.name === 'NotFoundError' ? 'none-chosen' : 'cannot-join', e); }
      if (device && device !== chosen) { device.removeEventListener('gattserverdisconnected', gone); drop(); }
      device = chosen;
      return connect();
    };
    link.rejoin = () => device ? connect() : link.join();
    // one line at a time, each in pieces
    link.say = (text) => {
      const sent = queue.then(async () => {
        if (!toVal) { return false; }
        const bytes = new TextEncoder().encode(text + '\n');
        for (let at = 0; at < bytes.length; at += PIECE) { await toVal.writeValueWithResponse(bytes.slice(at, at + PIECE)); }
        return true;
      }).catch(() => false);
      queue = sent;
      return sent;
    };
    link.leave = () => { link.joined = false; drop(); };
    return link;
  }
  root.ValLink = { make, WORDS };
})(window);
