const form=document.querySelector('#search-form');
const input=document.querySelector('#search-input');
const favoriteList=document.querySelector('#favorites-list');
const count=document.querySelector('#favorite-count');
const STORAGE_KEY='videplay-favorites-v1';
let favorites=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');
function searchYouTube(query){const clean=(query||'').trim();if(!clean)return;window.open('https://www.youtube.com/results?search_query='+encodeURIComponent(clean),'_blank','noopener,noreferrer');}
form.addEventListener('submit',event=>{event.preventDefault();searchYouTube(input.value);});
document.querySelectorAll('[data-query]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.genre-card').forEach(item=>item.classList.remove('active'));button.classList.add('active');searchYouTube(button.dataset.query);}));
document.querySelectorAll('[data-search]').forEach(button=>button.addEventListener('click',()=>searchYouTube(button.dataset.search)));
function saveFavorites(){localStorage.setItem(STORAGE_KEY,JSON.stringify(favorites));renderFavorites();}
function renderFavorites(){count.textContent=favorites.length;if(!favorites.length){favoriteList.innerHTML='<p class="empty-state">Todavía no tienes favoritos. Guarda búsquedas que quieras encontrar fácilmente.</p>';return;}favoriteList.replaceChildren();favorites.forEach((item,index)=>{const row=document.createElement('div');row.className='favorite-item';const open=document.createElement('a');open.className='favorite-open';open.href='https://www.youtube.com/results?search_query='+encodeURIComponent(item);open.target='_blank';open.rel='noopener noreferrer';open.textContent='▶  '+item;const remove=document.createElement('button');remove.type='button';remove.setAttribute('aria-label','Eliminar '+item+' de favoritos');remove.textContent='✕';remove.addEventListener('click',()=>{favorites.splice(index,1);saveFavorites();});row.append(open,remove);favoriteList.append(row);});}
function addFavorite(query){if(!query.trim())return;if(!favorites.includes(query.trim())){favorites.unshift(query.trim());saveFavorites();}}
input.addEventListener('keydown',event=>{if(event.key==='Enter'&&event.ctrlKey){event.preventDefault();addFavorite(input.value);}});
const favoriteButton=document.createElement('button');favoriteButton.type='button';favoriteButton.className='save-search';favoriteButton.textContent='☆ Guardar búsqueda';favoriteButton.addEventListener('click',()=>{addFavorite(input.value);});form.insertAdjacentElement('afterend',favoriteButton);
renderFavorites();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));}
