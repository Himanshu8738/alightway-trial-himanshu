
const params = new URLSearchParams(location.search);
const form = document.querySelector('#enquiry');

form.addEventListener('submit', (e) => {
  e.preventDefault(); 
  const data = Object.fromEntries(new FormData(form));

  
  if (!data.name.trim() || !data.budget) {
    return alert('Name aur budget bharo');
  }
  
  if (!/^[6-9]\d{9}$/.test(data.phone)) {
    return alert('Sahi 10-digit mobile number dalo');
  }

  
  ['utm_source', 'utm_campaign', 'utm_content', 'fbclid']
    .forEach(k => data[k] = params.get(k) || '');

  console.log(data);
  alert('Enquiry mil gayi: ' + JSON.stringify(data));
  form.reset();
});
