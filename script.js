
(function(){"use strict";
// title, artist (invented), genre, energy, mood, tempo, acoustic(0=electronic,100=acoustic), instrumental
var CAT=[
["Neon Highway","The Night Drivers","Rock",85,70,80,20,false],
["Monsoon Letters","Aanya Verma","Indie",45,55,45,80,false],
["Focus Flow","Deep Work Club","Lo-fi",25,60,35,55,true],
["Bass District","KAIRO","Electronic",95,75,92,5,false],
["Old Photographs","The Paper Boats","Folk",30,35,32,95,false],
["Golden Hour Drive","Mira Sol","Pop",70,88,65,35,false],
["Midnight Raga","Sitar Theory","Classical",35,50,30,90,true],
["Gym Anthem 2.0","Rep Counter","Hip-Hop",92,72,85,10,false],
["Rainy Window","June Park","Jazz",32,45,38,85,true],
["Festival Lights","DJ Rang","Electronic",90,92,88,8,false],
["Slow Sunday","The Hammock Club","Lo-fi",20,68,28,70,false],
["Heartbreak Avenue","Lena Brooks","Pop",55,22,50,45,false],
["Mountain Echo","Wanderfolk","Folk",58,74,55,88,false],
["Circuit Hearts","VOLTA","Electronic",78,60,82,4,false],
["Study in Blue","The Quartet Room","Jazz",28,52,40,92,true],
["Desi Swag","MC Tadipatri","Hip-Hop",88,80,78,15,false],
["Paper Planes","Aanya Verma","Indie",62,78,60,65,false],
["Iron & Oak","The Night Drivers","Rock",80,48,72,30,false],
["Sufi Nights","Qawwali Project","Classical",52,58,48,85,false],
["Bubble Tea","Mira Sol","Pop",76,94,72,25,false],
["Lo-fi Rain Tape","Deep Work Club","Lo-fi",18,55,30,60,true],
["Sax After Dark","June Park","Jazz",48,62,52,80,true],
["Run The City","Rep Counter","Hip-Hop",94,68,90,8,false],
["Village Fair","Wanderfolk","Folk",66,90,62,82,false]
].map(function(t){return{title:t[0],artist:t[1],genre:t[2],energy:t[3],mood:t[4],tempo:t[5],acoustic:t[6],instrumental:t[7]}});
var GENRES=["Pop","Rock","Indie","Electronic","Hip-Hop","Lo-fi","Jazz","Folk","Classical"];
var PRESETS={workout:{energy:92,mood:72,tempo:86,acoustic:12,genres:["Hip-Hop","Electronic","Rock"]},
 study:{energy:22,mood:58,tempo:34,acoustic:62,genres:["Lo-fi","Jazz","Classical"]},
 chill:{energy:34,mood:66,tempo:38,acoustic:78,genres:["Indie","Folk","Lo-fi"]},
 party:{energy:90,mood:92,tempo:86,acoustic:10,genres:["Pop","Electronic"]}};
var KEY="tousi035-music",liked={},disliked={},picked={};
try{var sv=JSON.parse(localStorage.getItem(KEY)||"null");
 if(sv){liked=sv.liked||{};disliked=sv.disliked||{};
  ["energy","mood","tempo","acoustic"].forEach(function(k){if(typeof sv[k]==="number")document.getElementById(k).value=sv[k]});
  (sv.genres||[]).forEach(function(g){picked[g]=true});
  document.getElementById("instrumental").checked=!!sv.instrumental}}catch(e){}
var $=function(id){return document.getElementById(id)};
function prefs(){return{energy:+$("energy").value,mood:+$("mood").value,tempo:+$("tempo").value,
 acoustic:+$("acoustic").value,genres:Object.keys(picked).filter(function(g){return picked[g]}),
 instrumental:$("instrumental").checked}}
function save(){var p=prefs();p.liked=liked;p.disliked=disliked;
 try{localStorage.setItem(KEY,JSON.stringify(p))}catch(e){}}
function scoreTrack(t,p){
 var dist=Math.sqrt(Math.pow(t.energy-p.energy,2)*1.2+Math.pow(t.mood-p.mood,2)+
   Math.pow(t.tempo-p.tempo,2)*0.9+Math.pow(t.acoustic-p.acoustic,2)*0.7);
 var score=100-dist*0.62;
 var why=[];
 if(p.genres.indexOf(t.genre)>-1){score+=9;why.push(t.genre+" is a genre you picked")}
 if(Math.abs(t.energy-p.energy)<=14)why.push("energy "+t.energy+" is close to your "+p.energy);
 if(Math.abs(t.mood-p.mood)<=14)why.push("mood matches ("+t.mood+" vs "+p.mood+")");
 if(Math.abs(t.tempo-p.tempo)<=14)why.push("tempo feels right");
 if(p.acoustic>=65&&t.acoustic>=65)why.push("acoustic sound you asked for");
 if(p.acoustic<=35&&t.acoustic<=35)why.push("electronic production you asked for");
 if(t.instrumental)why.push("instrumental");
 if(liked[t.genre]){score+=liked[t.genre]*2.5;why.push("you liked "+t.genre+" before")}
 if(disliked[t.genre])score-=disliked[t.genre]*3;
 if(!why.length)why.push("closest overall feature match in the catalogue");
 return{track:t,score:Math.max(1,Math.min(99,Math.round(score))),why:why}}
function recommend(){var p=prefs();
 var pool=CAT.filter(function(t){return!p.instrumental||t.instrumental});
 if(!pool.length){$("msg").textContent="No tracks match — turn off Instrumental only.";return[]}
 var ranked=pool.map(function(t){return scoreTrack(t,p)})
  .sort(function(a,b){return b.score-a.score}).slice(0,8);
 $("msg").textContent="Scored "+pool.length+" sample tracks against your taste.";
 var box=$("results");box.innerHTML="";
 ranked.forEach(function(r,i){var t=r.track;
  var d=document.createElement("div");d.className="track";
  var rank=document.createElement("div");rank.className="rank";rank.textContent="#"+(i+1);
  var mid=document.createElement("div");
  var b=document.createElement("b");b.textContent=t.title;
  var sm=document.createElement("small");
  sm.textContent=t.artist+" · "+t.genre+(t.instrumental?" · instrumental":"")+
   " · energy "+t.energy+" · mood "+t.mood+" · tempo "+t.tempo;
  var why=document.createElement("div");why.className="why";why.textContent="Why: "+r.why.join("; ")+".";
  var fb=document.createElement("div");fb.className="fb";
  var like=document.createElement("button");like.textContent="Like genre";
  like.onclick=function(){liked[t.genre]=(liked[t.genre]||0)+1;save();recommend()};
  var dis=document.createElement("button");dis.textContent="Not for me";
  dis.onclick=function(){disliked[t.genre]=(disliked[t.genre]||0)+1;save();recommend()};
  fb.appendChild(like);fb.appendChild(document.createTextNode(" "));fb.appendChild(dis);
  mid.appendChild(b);mid.appendChild(sm);mid.appendChild(why);mid.appendChild(fb);
  var right=document.createElement("div");
  var m=document.createElement("div");m.className="match";m.textContent=r.score+"%";
  var bar=document.createElement("div");bar.className="bar";
  var fill=document.createElement("i");fill.style.width=r.score+"%";bar.appendChild(fill);
  right.appendChild(m);right.appendChild(bar);
  d.appendChild(rank);d.appendChild(mid);d.appendChild(right);box.appendChild(d)});
 save();return ranked}
function syncLabels(){["energy","mood","tempo","acoustic"].forEach(function(k){
 $("v"+k.charAt(0).toUpperCase()+k.slice(1)).textContent=$(k).value})}
var gbox=$("genres");
GENRES.forEach(function(g){var b=document.createElement("button");b.textContent=g;
 b.className=picked[g]?"on":"";b.setAttribute("data-genre",g);
 b.onclick=function(){picked[g]=!picked[g];b.className=picked[g]?"on":"";save()};
 gbox.appendChild(b)});
document.querySelectorAll("[data-preset]").forEach(function(b){b.onclick=function(){
 var pr=PRESETS[b.getAttribute("data-preset")];
 ["energy","mood","tempo","acoustic"].forEach(function(k){$(k).value=pr[k]});
 picked={};pr.genres.forEach(function(g){picked[g]=true});
 gbox.querySelectorAll("button").forEach(function(x){
  x.className=picked[x.getAttribute("data-genre")]?"on":""});
 syncLabels();recommend()}});
["energy","mood","tempo","acoustic"].forEach(function(k){$(k).oninput=function(){syncLabels();save()}});
$("instrumental").onchange=save;
$("goBtn").onclick=recommend;
syncLabels();recommend();
window.APP={recommend:recommend,scoreTrack:scoreTrack,catalogue:CAT,prefs:prefs,
 feedback:function(){return{liked:liked,disliked:disliked}}};
})();
