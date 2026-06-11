const defaultPosts=[{name:'Aarav',text:'New campus vibes today 🔥',media:'',likes:42},{name:'Meera',text:'Designing my first mobile app UI ✨',media:'',likes:88}];
const users=['Sreejith','Aarav','Meera','Kavin','Nila','Dinesh'];
let currentUser=JSON.parse(localStorage.getItem('user'))||null;
let posts=JSON.parse(localStorage.getItem('posts'))||defaultPosts;
let chats=JSON.parse(localStorage.getItem('chats'))||[{name:'Aarav',msg:'Bro, your new app idea is super!'}];
function save(){localStorage.setItem('posts',JSON.stringify(posts));localStorage.setItem('chats',JSON.stringify(chats));}
function login(){const name=document.getElementById('nameInput').value.trim()||'Creator';currentUser={name,email:document.getElementById('emailInput').value.trim()};localStorage.setItem('user',JSON.stringify(currentUser));document.getElementById('loginScreen').classList.remove('active');document.getElementById('appScreen').classList.add('active');render();}
function boot(){if(currentUser){document.getElementById('loginScreen').classList.remove('active');document.getElementById('appScreen').classList.add('active');render();}}
function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active-page'));document.getElementById(id).classList.add('active-page');render();}
function toggleDark(){document.body.classList.toggle('dark');}
function render(){document.getElementById('welcomeText').textContent='Hi, '+(currentUser?.name||'Creator');document.getElementById('profileName').textContent=currentUser?.name||'Sreejith';document.getElementById('postCount').textContent=posts.length;renderStories();renderFeed();renderReels();renderChat();}
function renderStories(){document.getElementById('stories').innerHTML=users.map(u=>`<div class="story"><div class="avatar">${u[0]}</div><small>${u}</small></div>`).join('');}
function renderFeed(){document.getElementById('feed').innerHTML=posts.map((p,i)=>`<article class="post"><div class="post-head"><div class="avatar">${p.name[0]}</div><div><b>${p.name}</b><br><small>Just now</small></div></div>${p.media?mediaTag(p.media):'<div class="reel" style="height:230px">'+p.text+'</div>'}<div class="post-body"><p>${p.text}</p><div class="actions"><button onclick="likePost('+i+')">❤️ ${p.likes}</button><button>💬 Comment</button><button>↗ Share</button></div></div></article>`).join('');}
function mediaTag(src){return src.startsWith('data:video')?`<video class="post-media" controls src="${src}"></video>`:`<img class="post-media" src="${src}" />`;}
function createPost(){const text=document.getElementById('postText').value.trim();const file=document.getElementById('postImage').files[0];if(!text&&!file){alert('Add text or media');return;}if(file){const reader=new FileReader();reader.onload=()=>addPost(text,reader.result);reader.readAsDataURL(file);}else addPost(text,'');}
function addPost(text,media){posts.unshift({name:currentUser?.name||'Me',text:text||'My new post',media,likes:0});document.getElementById('postText').value='';document.getElementById('postImage').value='';save();render();}
function likePost(i){posts[i].likes++;save();renderFeed();}
function renderReels(){document.getElementById('reelList').innerHTML=['AI photo challenge','College fest moments','Coding night setup'].map(r=>`<div class="reel"><b>${r}</b><br>❤️ 💬 ↗</div>`).join('');}
function renderChat(){document.getElementById('chatList').innerHTML=chats.map(c=>`<div class="msg"><b>${c.name}</b><p>${c.msg}</p></div>`).join('');}
function sendMessage(){const msg=document.getElementById('chatInput').value.trim();if(!msg)return;chats.push({name:currentUser?.name||'Me',msg});document.getElementById('chatInput').value='';save();renderChat();}
boot();
