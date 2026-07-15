gsap.registerPlugin(ScrollTrigger);

/* Header background on scroll */
const header=document.getElementById('siteHeader');
window.addEventListener('scroll',()=>{
  header.classList.toggle('scrolled',window.scrollY>4);
});

/* Mobile menu */
const menuBtn=document.getElementById('menuBtn');
const mobileMenu=document.getElementById('mobileMenu');
menuBtn.addEventListener('click',()=>{
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a=>{
  a.addEventListener('click',()=>mobileMenu.classList.remove('open'));
});

/* Hero intro */
gsap.timeline({defaults:{ease:'power3.out'}})
  .to('.eyebrow',{opacity:1,y:0,duration:.6})
  .to('.hero h1',{opacity:1,y:0,duration:.8},'-=.3')
  .to('.hero-sub',{opacity:1,y:0,duration:.7},'-=.4')
  .to('.hero-ctas',{opacity:1,y:0,duration:.6},'-=.4')
  .to('.hero-visual',{opacity:1,y:0,duration:.8},'-=.3');
gsap.set('.eyebrow,.hero h1,.hero-sub,.hero-ctas,.hero-visual',{y:16});

/* Scroll reveals */
document.querySelectorAll('.reveal').forEach(el=>{
  gsap.to(el,{opacity:1,y:0,duration:.8,ease:'power3.out',
    scrollTrigger:{trigger:el,start:'top 88%'}});
});

/* Counters */
document.querySelectorAll('.counter').forEach(el=>{
  ScrollTrigger.create({
    trigger:el,start:'top 88%',once:true,
    onEnter:()=>{
      const target=+el.dataset.target;
      gsap.fromTo(el,{innerText:0},{innerText:target,duration:2,ease:'power1.out',snap:{innerText:1},
        onUpdate(){el.innerText=Math.floor(el.innerText).toLocaleString();}});
    }
  });
});

/* Chip toggles */
document.querySelectorAll('.chip-group').forEach(group=>{
  group.querySelectorAll('.chip').forEach(chip=>{
    chip.addEventListener('click',()=>{
      group.querySelectorAll('.chip').forEach(c=>c.classList.remove('active'));
      chip.classList.add('active');
    });
  });
});

/* Toast confirmation */
const toastEl=document.getElementById('toast');
let toastTimer;
function showToast(message){
  clearTimeout(toastTimer);
  toastEl.textContent=message;
  toastEl.classList.add('show');
  toastTimer=setTimeout(()=>toastEl.classList.remove('show'),3500);
}

/* Form -> mailto submission */
const RECEIVING_EMAIL='razex.in@gmail.com';
function sendMailto(subject, lines, formName){
  const filled=lines.filter(l=>l.value && l.value.trim());
  if(filled.length===0){
    showToast('Please fill in at least one field before sending.');
    return;
  }
  const body=filled.map(l=>l.label+': '+l.value).join('%0D%0A');
  const mailtoUrl=`mailto:${RECEIVING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`;

  // Fallback copy in case the device has no email app configured
  const plainSummary=filled.map(l=>l.label+': '+l.value).join('\n');
  if(navigator.clipboard){
    navigator.clipboard.writeText(`${subject}\n\n${plainSummary}`).catch(()=>{});
  }

  showToast(`${formName} ready — opening your email app now (details also copied, just in case).`);
  window.location.href=mailtoUrl;
}
document.getElementById('form-custom').addEventListener('submit',e=>{
  const f=e.target;
  sendMailto('Custom Build Enquiry',[
    {label:'Product',value:f.product.value},
    {label:'Name',value:f.name.value},
    {label:'Contact',value:f.contact.value},
    {label:'Use case',value:f.usecase.value},
    {label:'Budget',value:f.budget.value}
  ],'Custom build enquiry');
});
document.getElementById('form-business').addEventListener('submit',e=>{
  const f=e.target;
  const need=f.querySelector('.chip.active')?.textContent||'';
  sendMailto('Business & Corporate Enquiry',[
    {label:'Company',value:f.company.value},
    {label:'Contact',value:f.contact.value},
    {label:'Need',value:need},
    {label:'Quantity',value:f.quantity.value}
  ],'Business enquiry');
});
document.getElementById('form-service').addEventListener('submit',e=>{
  const f=e.target;
  sendMailto('Service & Repair Enquiry',[
    {label:'Name',value:f.name.value},
    {label:'Contact',value:f.contact.value},
    {label:'Device',value:f.device.value},
    {label:'Issue',value:f.issue.value}
  ],'Service enquiry');
});
document.getElementById('form-contact').addEventListener('submit',e=>{
  const f=e.target;
  sendMailto('General Enquiry',[
    {label:'Name',value:f.name.value},
    {label:'Email',value:f.email.value},
    {label:'Message',value:f.message.value}
  ],'Enquiry');
});

/* Product-specific "Enquire to buy" buttons — jump to Custom Build form and pre-fill the product */
document.querySelectorAll('.shop-cta-btn').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const product=btn.dataset.product;
    const productField=document.getElementById('productField');
    productField.style.display='block';
    productField.querySelector('input').value=product;
    document.getElementById('enquire').scrollIntoView({behavior:'smooth',block:'start'});
    document.querySelector('#form-custom input[name="name"]').focus({preventScroll:true});
    showToast(`Enquiring about ${product} — fill in your details below.`);
  });
});

/* WhatsApp float button — opens a chat with a pre-filled message. */
const WHATSAPP_NUMBER='919207259497';
document.getElementById('waFloat').addEventListener('click',e=>{
  e.preventDefault();
  const message=encodeURIComponent("Hi Razex Technologies, I'd like to know more about your laptops/PCs.");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,'_blank');
});