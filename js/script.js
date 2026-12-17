// मोबाइल नेविगेशन मेन्यू
function toggleMenu(){
  const nav=document.getElementById('mainNav');
  if(nav) nav.classList.toggle('open');
}

// वर्तमान पेज के अनुसार नेविगेशन लिंक हाईलाइट
const currentPage=location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('#mainNav a').forEach(link=>{
  if(link.getAttribute('href')===currentPage) link.classList.add('active');
  link.addEventListener('click',()=> {
    const nav=document.getElementById('mainNav');
    if(nav) nav.classList.remove('open');
  });
});

// فوٹر کا سال
document.querySelectorAll('.year').forEach(el=>{
  el.textContent=new Date().getFullYear();
});

// बुकिंग फॉर्म: फ्रंटएंड डेमो
const bookingForm=document.getElementById('bookingForm');
if(bookingForm){
  const dateInput=document.getElementById('date');
  if(dateInput){
    const today=new Date();
    dateInput.min=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().split('T')[0];
  }
  bookingForm.addEventListener('submit',event=>{
    event.preventDefault();
    const name=document.getElementById('name').value.trim();
    const service=document.getElementById('service').value;
    const date=document.getElementById('date').value;
    document.getElementById('bookingMessage').innerHTML=
      `<p style="margin-top:16px;color:#713b55;font-weight:700">धन्यवाद ${escapeText(name)}! ${escapeText(service)} के लिए ${escapeText(date)} की आपकी बुकिंग रिक्वेस्ट दर्ज हुई (डेमो)।</p>`;
    bookingForm.reset();
  });
}

// संपर्क फॉर्म: फ्रंटएंड डेमो
const contactForm=document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit',event=>{
    event.preventDefault();
    document.getElementById('contactMessage').innerHTML=
      '<p style="margin-top:14px;color:#713b55;font-weight:700">धन्यवाद! आपका संदेश डेमो रूप में प्राप्त हुआ।</p>';
    contactForm.reset();
  });
}

// संदेश में HTML injection से बचाव
function escapeText(value){
  return String(value).replace(/[&<>"']/g,char=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[char]));
}
