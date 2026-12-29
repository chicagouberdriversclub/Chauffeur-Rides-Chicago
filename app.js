document.getElementById('rideForm').addEventListener('submit', function(e){
  e.preventDefault();
  var f = new FormData(e.target);
  function v(k){ return (f.get(k)||'').toString().trim(); }
  var passengers = parseInt(v('passengers'), 10);
  if (!passengers || passengers < 1 || passengers > 4) {
    alert('Maximum 4 passengers.');
    return;
  }
  if (!f.get('deposit')) {
    alert('Please acknowledge the $25 deposit required before booking.');
    return;
  }
  var lines = [
    'CHAUFFEUR RIDE ORDER',
    'Name: ' + v('name'),
    'Phone: ' + v('phone'),
    'Ride type: ' + v('type'),
    'Pickup: ' + v('pickup'),
    'Drop-off: ' + (v('dropoff') || '—'),
    'Date: ' + v('date') + '  Time: ' + v('time'),
    'Passengers: ' + passengers
  ];
  if (v('hours')) lines.push('Hours: ' + v('hours'));
  if (v('flight')) lines.push('Flight: ' + v('flight'));
  if (v('notes')) lines.push('Notes: ' + v('notes'));
  lines.push('Deposit: $25 acknowledged');
  lines.push('Please send the $25 deposit payment instructions and quote. I understand my ride is not booked or confirmed until the deposit is received.');
  window.location.href = 'sms:+17793643544?&body=' + encodeURIComponent(lines.join('\n'));
});
