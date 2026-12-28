document.getElementById('rideForm').addEventListener('submit', function(e){
  e.preventDefault();
  var f = new FormData(e.target);
  function v(k){ return (f.get(k)||'').toString().trim(); }
  var lines = [
    'CHAUFFEUR RIDE ORDER',
    'Name: ' + v('name'),
    'Phone: ' + v('phone'),
    'Ride type: ' + v('type'),
    'Pickup: ' + v('pickup'),
    'Drop-off: ' + (v('dropoff') || '—'),
    'Date: ' + v('date') + '  Time: ' + v('time'),
    'Passengers: ' + v('passengers')
  ];
  if (v('hours')) lines.push('Hours: ' + v('hours'));
  if (v('flight')) lines.push('Flight: ' + v('flight'));
  if (v('notes')) lines.push('Notes: ' + v('notes'));
  lines.push('Please send quote/confirmation.');
  window.location.href = 'sms:+17793643544?&body=' + encodeURIComponent(lines.join('\n'));
});
