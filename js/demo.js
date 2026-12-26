/*
 * Demo booking, only for the GitHub preview, which has no server. The booking page loads this file on github.io and nowhere else.
 * It answers in place of the booking server: made-up open days, the same checks, and a sample number. Nothing is saved or sent.
 */
const booked=new Set();/* home service takes one visit a day, so a day booked in the demo stays crossed out until the page reloads */
const pad=v=>String(v).padStart(2,'0');
/* Mondays to Fridays from "first" to 60 days ahead. Every "full"th date is left out, to show what a full day looks like. */
const open=(first,full)=>Array.from({length:61-first},(_,i)=>{const d=new Date();d.setDate(d.getDate()+first+i);return d})
 .filter(d=>d.getDate()%full&&d.getDay()%6).map(d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`);
const days=()=>({home:open(2,4).filter(d=>!booked.has(d)),shoe:open(1,9)});

const book=form=>{
 const get=k=>(form.get(k)||'').trim(),home=get('service')==='home',pairs=+get('pairs'),least=parseInt(document.querySelector('#cards span').textContent);
 const errors={
  pairs:!Number.isInteger(pairs)||pairs<1||pairs>99?'Enter a whole number from 1 to 99.':home&&pairs<least?`Home service needs at least ${least} pairs.`:'',
  day:get('day')?'':'Choose a day.',
  name:/\p{L}/u.test(get('name'))?'':'Enter your name.',
  phone:/^(63|0)?9\d{9}$/.test(get('phone').replace(/\D/g,''))?'':'Enter a mobile number, like 0917 123 4567.',
  email:/^\S+@\S+\.\S+$/.test(get('email'))?'':'Enter an email address, like name@example.com.',
  address:!home&&get('hand')==='dropoff'||get('address').length>4?'':'Enter the full address, so we can find you.'};
 if(Object.values(errors).some(Boolean))return{errors};
 if(home)booked.add(get('day'));
 return{ref:'SB-DEMO',photos:form.getAll('photos[]').length}};

/* Say that it is a demo above the form, on the button and on the ticket */
const $=i=>document.getElementById(i),note=text=>Object.assign(document.createElement('p'),{className:'notice',textContent:text});
const top=note('This is a demo. The open days are made up, and nothing is saved or sent. To book for real, ');
top.append(Object.assign(document.createElement('a'),{href:$('fb').href,target:'_blank',rel:'noopener',textContent:'send us a message'}),'.');
$('form').prepend(top);
$('send').textContent='Request booking (demo)';
$('ref').after(note('This is a demo, so nothing was saved or sent. On the real site, a customer would now read this:'));
/* The buttons beside the ticket would send a made-up booking to the real shop */
$('quote').addEventListener('click',e=>{if(e.target.closest('.sent .ways>*,.sent .alt>*')){e.preventDefault();e.stopPropagation();$('st').textContent='This is a demo, so there is nothing to send.'}},true);

export default async request=>new Response(JSON.stringify(request?book(request.body):days()));
