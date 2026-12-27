// Local interface preview. No camera or microphone is accessed.
(() => {
  const head = document.querySelector('.chat-head');
  const call = document.createElement('button');
  call.className = 'outline-btn';
  call.textContent = 'Video call';
  head.insertBefore(call, document.getElementById('chatMenu'));
  const dialog = document.createElement('dialog');
  dialog.className = 'call-preview';
  dialog.innerHTML = '<h2>Video call</h2><p id="callDescription"></p><div class="call-actions"><button class="gold-btn" id="callAccept">Accept</button><button class="outline-btn" id="callReject">Reject</button></div>';
  document.body.append(dialog);
  const description = dialog.querySelector('#callDescription');
  let timer;
  function end() { clearInterval(timer); dialog.close(); }
  call.onclick = () => {
    if (blockedMembers.has(selectedMember)) return toast('Unblock this member first.');
    if (points < rules.prices.videoCallMinute) return toast('Video calls require 60 points per minute.');
    description.textContent = 'Preview an incoming call. Both members must agree. Rate is 60 points per minute.';
    dialog.querySelector('#callAccept').textContent = 'Accept';
    dialog.querySelector('#callReject').textContent = 'Reject';
    dialog.showModal();
  };
  dialog.querySelector('#callReject').onclick = end;
  dialog.addEventListener('cancel', () => clearInterval(timer));
  dialog.addEventListener('close', () => {
    clearInterval(timer);
    dialog.querySelector('#callAccept').onclick = null;
    // Restore the preview's acceptance action on the next opening.
    installAccept();
  });
  function installAccept() {
    dialog.querySelector('#callAccept').onclick = () => {
      if (points < rules.prices.videoCallMinute) { end(); return; }
      points -= rules.prices.videoCallMinute; refreshPoints();
      ledger.unshift({label:'Video call preview · 1 minute', amount:'−'+rules.prices.videoCallMinute}); renderLedger();
      description.textContent = 'Call preview active. Recording is prohibited. The next minute costs 60 points.';
      dialog.querySelector('#callAccept').textContent = 'End call';
      dialog.querySelector('#callReject').textContent = 'Close';
      dialog.querySelector('#callAccept').onclick = end;
      timer = setInterval(() => {
        if (points < rules.prices.videoCallMinute) { end(); toast('Call ended. Insufficient points.'); return; }
        points -= rules.prices.videoCallMinute; refreshPoints();
        ledger.unshift({label:'Video call preview · 1 minute', amount:'−'+rules.prices.videoCallMinute}); renderLedger();
      }, 60000);
    };
  }
  installAccept();
})();
