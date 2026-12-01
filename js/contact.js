window.initContact=function(){
 const form=document.getElementById("contactForm");if(!form)return;
 form.addEventListener("submit",e=>{
  e.preventDefault();const d=new FormData(form),c=t().contact;
  const name=(d.get("name")||"").trim(),email=(d.get("email")||"").trim(),message=(d.get("message")||"").trim();
  const feedback=document.getElementById("formFeedback");
  if(!name||!email||!message){feedback.textContent=c.required;feedback.className="form-feedback error";return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){feedback.textContent=c.invalidEmail;feedback.className="form-feedback error";return;}
  const subject=encodeURIComponent(d.get("subject")||"MADITHERM - "+(d.get("service")||"Enquiry"));
  const body=encodeURIComponent(`${c.name}: ${name}\n${c.email}: ${email}\n${c.phone}: ${d.get("phone")||"-"}\n${c.city}: ${d.get("city")||"-"}\n${c.service}: ${d.get("service")||"-"}\n\n${message}`);
  feedback.textContent=c.mailto;feedback.className="form-feedback success";
  // Replace the placeholder with the verified company email before production.
  window.location.href=`mailto:EMAIL_A_COMPLETER?subject=${subject}&body=${body}`;
 });
};
