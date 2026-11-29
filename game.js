(() => {
'use strict';
const data=window.CHRISTABEL_STORY;
const $=id=>document.getElementById(id);
const el={bg:$('bg'),speaker:$('speaker'),text:$('dialogueText'),dialogue:$('dialogue'),choices:$('choices'),location:$('location'),chapter:$('chapter'),step:$('stepCount'),history:$('historyOverlay'),start:$('startOverlay'),ending:$('endOverlay'),left:$('portraitLeft'),right:$('portraitRight'),prompt:$('prompt'),figures:$('sceneFigures')};
let current=data.start,trail=[],decisions=[],currentLocation='',isStarted=false,audioOn=false,audioPreferenceSet=false;
let musicVolume=0.55;
let pageIndex=0, pages=[];
function paginate(text){
 const result=[]; let part='';
 for(const line of text.split('\n')){
  for(const piece of (line.match(/.{1,95}(?:\s|$)|\S+/g)||[''])){
   const next=part?part+'\n'+piece:piece;
   if(part&&(next.length>115||next.split('\n').length>3)){result.push(part);part=piece;}else part=next;
  }
 }
 if(part)result.push(part);return result.length?result:[''];
}
function renderPage(){
 const node=data.nodes[current],last=pageIndex===pages.length-1;
 el.text.textContent=pages[pageIndex];el.text.scrollTop=0;
 el.choices.hidden=!(last&&Array.isArray(node.choices));
 el.prompt.style.display=last&&Array.isArray(node.choices)?'none':'';
 el.prompt.innerHTML=(pages.length>1?`${pageIndex+1} / ${pages.length} · `:'')+'TAP OR CLICK TO CONTINUE <span>⌄</span>';
 if(last&&node.speaker==='Ending')el.prompt.innerHTML='VIEW ENDING <span>⌄</span>';
 save();
}

const musicNames={forest:'The Haunted Woods',castle_chamber:'Candlelit Chamber Music',dream:'Bracy’s Nightmare'};
const musicTracks={};let activeTrack=null,fadeTimer=null;
for(const [id,file] of Object.entries({forest:'audio/forest.mp3',castle_chamber:'audio/castle_chamber.mp3',dream:'audio/gothic_dream.mp3'})){let a=new Audio(file);a.loop=true;a.preload='auto';a.volume=0;musicTracks[id]=a;}
function musicKey(loc){return loc==='woods'?'forest':loc==='dream'?'dream':'castle_chamber';}
function updateMusicUI(){const btn=$('sound');btn.querySelector('span').textContent=audioOn?'Music on':'Music off';btn.setAttribute('aria-pressed',String(audioOn));$('musicVolume').disabled=!audioOn;const k=musicKey(currentLocation||'woods');$('trackName').textContent=musicNames[k];}
function setMusic(loc){const id=musicKey(loc),next=musicTracks[id];updateMusicUI();if(!audioOn){if(fadeTimer){clearInterval(fadeTimer);fadeTimer=null;}Object.values(musicTracks).forEach(t=>t.pause());activeTrack=null;return;}if(activeTrack===id){if(next.paused)next.play().catch(()=>{});return;}if(fadeTimer)clearInterval(fadeTimer);const previous=activeTrack?musicTracks[activeTrack]:null;activeTrack=id;next.volume=0;next.play().catch(()=>{audioOn=false;updateMusicUI();});let tick=0;const steps=24;fadeTimer=setInterval(()=>{tick++;const frac=Math.min(1,tick/steps);next.volume=Math.min(1,musicVolume*frac);if(previous)previous.volume=Math.max(0,musicVolume*(1-frac));if(frac>=1){clearInterval(fadeTimer);fadeTimer=null;if(previous)previous.pause();}},50);}
function toggleMusic(){audioPreferenceSet=true;audioOn=!audioOn;setMusic(currentLocation||'woods');}

const locNames={woods:'The Woods',gate:'Castle Entrance',room:"Christabel’s Chamber",door:"Christabel’s Chamber Door",fire:'The Hearth',leolineDoor:"Sir Leoline’s Door",hall:"The Baron’s Presence-Room",dream:"Bracy’s Dream"};
const portraits={Christabel:'Christabel.png',Geraldine:'Geraldine.png','Sir Leoline':'Sir_Leoline.png','Bard Bracy':'Bard_Bracy.png'};
const portraitSide={'Christabel':'left','Geraldine':'right','Sir Leoline':'right','Bard Bracy':'right'};
const urlBg=loc=>'background/'+data.locations[loc];
const urlPortrait=p=>'characters/'+p;

// Scene cutaways use the supplied transparent PNG character files.
// Each figure is recreated only when the story scene changes, never per animation frame.
let lastEffect='';
const figurePresets={
 warriors:[['Warrior_1.png','w1'],['Warrior_2.png','w2'],['Warrior_3.png','w3'],['Warrior_4.png','w4'],['Warrior_5.png','w5'],['Geraldine.png','victim']],
 mother:[['Christabels_Mother_Ghost.png','spirit']],
 ghost:[['Christabels_Mother_Ghost.png','spirit']],
 mastiff:[['Old_Mastiff_Barking.gif','mastiff']],
 dreamAnimals:[['Dove_Flapping.gif','dove'],['Green_Snake_Tongue.gif','snake']],
 roland:[['Lord_Roland.png','cameo']],
 bracy:[['Bard_Bracy.png','cameo']],
 porter:[['Castle_Porter.png','cameo']],
 serpentEyes:[['Geraldine_Serpent_Eyes.png','cameo']],
 geraldine:[['Geraldine.png','cameo']],
 darkness:[]
};
function showSceneFigures(effect){
 if(effect===lastEffect)return;
 lastEffect=effect;
 el.figures.replaceChildren();el.figures.className='sceneFigures';
 if(!effect||!figurePresets[effect])return;
 el.figures.classList.add('effect-'+effect);
 for(const [file,role] of figurePresets[effect]){
   const img=document.createElement('img');img.src=urlPortrait(file);img.alt='';img.className='sceneFigure '+role;
   img.draggable=false;el.figures.appendChild(img);
 }
}
// Brief original synthesized effects: dog barks and serpentine hissing.
// No downloaded recordings, no extra external dependency.
let fxContext=null,fxLast='';
function fxReady(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{fxContext=fxContext||new C();if(fxContext.state==='suspended')fxContext.resume().catch(()=>{});return fxContext;}catch{return null;}}
function noiseBuffer(ctx,dur){const b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*dur),ctx.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;return b;}
function soundEffect(kind){
 if(!isStarted||!audioOn)return;
 const c=fxReady();if(!c)return;
 const start=c.currentTime+.045;
 if(kind==='snake'){
   const source=c.createBufferSource(),filter=c.createBiquadFilter(),vol=c.createGain();
   source.buffer=noiseBuffer(c,2.0);filter.type='bandpass';filter.frequency.value=2300;filter.Q.value=.7;
   source.connect(filter);filter.connect(vol);vol.connect(c.destination);
   vol.gain.setValueAtTime(.0001,start);vol.gain.linearRampToValueAtTime(.16*musicVolume,start+.35);
   vol.gain.linearRampToValueAtTime(.065*musicVolume,start+1.3);vol.gain.linearRampToValueAtTime(.0001,start+1.85);
   filter.frequency.setValueAtTime(2700,start);filter.frequency.exponentialRampToValueAtTime(1000,start+1.75);
   source.start(start);source.stop(start+1.95);
 }else if(kind==='dog'){
   for(let j=0;j<2;j++){
     const t=start+j*.43;const src=c.createBufferSource(),lo=c.createBiquadFilter(),g=c.createGain();
     src.buffer=noiseBuffer(c,.33);lo.type='lowpass';lo.frequency.setValueAtTime(650,t);lo.frequency.exponentialRampToValueAtTime(270,t+.24);
     src.connect(lo);lo.connect(g);g.connect(c.destination);
     g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.21*musicVolume,t+.025);g.gain.exponentialRampToValueAtTime(.001,t+.28);
     src.start(t);src.stop(t+.29);
     const osc=c.createOscillator(),og=c.createGain();osc.type='sawtooth';osc.frequency.setValueAtTime(175,t);osc.frequency.exponentialRampToValueAtTime(90,t+.24);
     osc.connect(og);og.connect(c.destination);og.gain.setValueAtTime(.001,t);og.gain.linearRampToValueAtTime(.095*musicVolume,t+.02);og.gain.exponentialRampToValueAtTime(.001,t+.26);osc.start(t);osc.stop(t+.28);
   }
 }
}

function setPortrait(node){const person=node.speaker,asset=node.portrait||portraits[person];el.left.classList.remove('visible');el.right.classList.remove('visible');if(asset){const isLeft=portraitSide[person]==='left'&&!node.portrait;const target=isLeft?el.left:el.right;const targetFile=urlPortrait(/\.(?:png|gif|webp)$/i.test(asset)?asset:asset+'.png');if(target.getAttribute('src')!==targetFile)target.src=targetFile;target.alt=person==='Narrator'?asset.replace(/_/g,' '):person;target.classList.add('visible');}}
function show(id,{push=true,resumePage=0}={}){
 const node=data.nodes[id];if(!node){console.error('Unknown node',id);return;}
 current=id;if(push)trail.push(id);if(currentLocation!==node.location){currentLocation=node.location;el.bg.style.backgroundImage=`url("${urlBg(currentLocation)}")`;setMusic(currentLocation);}
 el.chapter.textContent=locNames[node.location] || node.location || 'The Woods';el.step.textContent=String(trail.length).padStart(2,'0');el.speaker.textContent=node.speaker==='Choice'?'A MOMENT OF DECISION':node.speaker==='Ending'?'THE END':node.speaker;
 pages=paginate(node.text);pageIndex=Math.min(resumePage,pages.length-1);el.text.classList.toggle('narration',['Narrator','Ending'].includes(node.speaker));setPortrait(node);showSceneFigures(node.sceneEffect||'');if(node.sceneEffect){el.left.classList.remove('visible');el.right.classList.remove('visible');}if(node.sfx) soundEffect(node.sfx);
 el.choices.replaceChildren();const isChoice=Array.isArray(node.choices);el.choices.hidden=!isChoice;
 if(isChoice){node.choices.forEach((choice,i)=>{const b=document.createElement('button');b.className='choice';const number=document.createElement('span');number.className='index';number.textContent=String(i+1).padStart(2,'0');const text=document.createElement('span');text.textContent=choice.text;b.append(number,text);b.onclick=()=>choose(i);el.choices.append(b);});}
 renderPage();}
function choose(i){const node=data.nodes[current];if(pageIndex!==pages.length-1||!node?.choices?.[i])return;decisions=decisions.filter(d=>trail.includes(d.id));decisions.push({id:current,question:node.text,answer:node.choices[i].text,at:trail.length-1});show(node.choices[i].next);}
function advance(){if(!isStarted||el.history.classList.contains('visible')||el.ending.classList.contains('visible'))return;const n=data.nodes[current];if(el.start.classList.contains('visible'))return;if(pageIndex<pages.length-1){pageIndex++;renderPage();return;}if(n.speaker==='Ending'){showEnding(current);return;}if(n.choices)return;if(n.next)show(n.next);}
function showEnding(id){const bad=id==='ending_bad';$('endLabel').textContent=bad?'ENDING II · THE SPELL':'ENDING I · DELIVERANCE';$('endTitle').textContent=bad?'The Shadow Falls':'The Dawn Remains';$('endDescription').textContent=bad?'Sir Leoline has chosen Geraldine, leaving Christabel powerless to intervene.':'Geraldine departs, and the castle is spared her influence.';el.ending.classList.add('visible');}
function openHistory(){el.ending.classList.remove('visible');const list=$('historyItems');list.replaceChildren();if(!decisions.length){const p=document.createElement('p');p.className='muted';p.textContent='No decisions reached yet. Continue the story to unlock replay points.';list.append(p);}else{decisions.forEach((d)=>{const b=document.createElement('button');b.className='historyItem';const h=document.createElement('strong');h.textContent=d.question;const a=document.createElement('span');a.textContent='↶ '+d.answer;b.append(h,a);b.onclick=()=>{trail=trail.slice(0,d.at);decisions=decisions.filter(x=>x.at<d.at);el.history.classList.remove('visible');show(d.id);};list.append(b);});}el.history.classList.add('visible');}
function restart(){trail=[];decisions=[];el.ending.classList.remove('visible');el.history.classList.remove('visible');isStarted=true;show(data.start);}
function save(){try{localStorage.setItem('christabel-save-v2',JSON.stringify({current,trail,decisions,isStarted,pageIndex}));}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem('christabel-save-v2'));if(s&&s.isStarted&&data.nodes[s.current]){current=s.current;pageIndex=Number.isInteger(s.pageIndex)?Math.max(0,s.pageIndex):0;trail=Array.isArray(s.trail)?s.trail:[];decisions=Array.isArray(s.decisions)?s.decisions:[];isStarted=true;$('begin').innerHTML='CONTINUE YOUR TALE <span>↗</span>';return true;}}catch(e){}return false;}
$('begin').onclick=()=>{if(!audioPreferenceSet){audioOn=true;audioPreferenceSet=true;}setMusic(currentLocation||'woods');el.start.classList.remove('visible');isStarted=true;if(trail.length&&data.nodes[current])show(current,{push:false,resumePage:pageIndex});else show(data.start);};
$('historyBtn').onclick=openHistory;$('menu').onclick=openHistory;$('logo').onclick=e=>{e.preventDefault();openHistory();};
$('restart').onclick=restart;$('endRestart').onclick=restart;$('endDecisions').onclick=openHistory;
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>el.history.classList.remove('visible'));
el.dialogue.onclick=advance;
document.addEventListener('keydown',e=>{if(e.key==='Escape'){el.history.classList.remove('visible');return;}if(['Enter',' ','ArrowRight'].includes(e.key)&&!e.repeat){if(e.target.tagName==='BUTTON')return;e.preventDefault();advance();}if(['1','2'].includes(e.key)&&data.nodes[current]?.choices&&el.history.classList.contains('visible')===false){choose(Number(e.key)-1);}});
$('sound').onclick=toggleMusic;
$('musicVolume').addEventListener('input',e=>{musicVolume=Number(e.target.value)/100;if(activeTrack)musicTracks[activeTrack].volume=musicVolume;});
$('musicVolume').value=Math.round(musicVolume*100);updateMusicUI();
load();el.bg.style.backgroundImage=`url("${urlBg('woods')}")`;
})();
