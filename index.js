import{a as L,S as b,i as l}from"./assets/vendor-DirGshhi.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&n(c)}).observe(document,{childList:!0,subtree:!0});function i(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(e){if(e.ep)return;e.ep=!0;const r=i(e);fetch(e.href,r)}})();const E="56005358-f66c0c399bd798f5be4683e16",S="https://pixabay.com/api/";async function u(o,t){return(await L.get(S,{params:{key:E,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0,per_page:15,page:t}})).data}const m=document.querySelector(".gallery"),f=document.querySelector(".loader"),q=new b(".gallery a");function h(o){const t=o.map(({webformatURL:i,largeImageURL:n,tags:e,likes:r,views:c,comments:y,downloads:v})=>`<li class="gallery-item">
      <a href="${n}">
        <img src="${i}" alt="${e}">
      </a>
      <div class="image-info">
          <div class="image-info-item">
      <h3>Likes</h3>
      <p>${r}</p>
    </div>
    <div class="image-info-item">
      <h3>Views</h3>
      <p>${c}</p>
    </div>
    <div class="image-info-item">
      <h3>Comments</h3>
      <p>${y}</p>
    </div>
    <div class="image-info-item">
      <h3>Downloads</h3>
      <p>${v}</p>
    </div>
      </div>
    </li>`).join("");m.insertAdjacentHTML("beforeend",t),q.refresh()}function w(){m.innerHTML=""}function p(){f.classList.add("is-visible")}function g(){f.classList.remove("is-visible")}let s=1,d="";const a=document.querySelector(".load-more-btn"),R=document.querySelector(".form");R.addEventListener("submit",async o=>{o.preventDefault();const t=o.target.elements["search-text"].value.trim();if(t){w(),a.classList.add("hidden"),p();try{d!==t&&(s=1,d=t);const i=await u(t,s);if(i.hits.length===0)l.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});else{h(i.hits);const n=document.querySelector(".gallery-item");s*15>=i.totalHits?(a.classList.add("hidden"),l.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"})):a.classList.remove("hidden"),s+=1}}catch{l.error({message:"An error occured!",position:"topRight"})}finally{g()}}});a.addEventListener("click",async()=>{p();try{const o=await u(d,s);h(o.hits);const i=document.querySelector(".gallery-item").getBoundingClientRect().height;window.scrollBy({top:i*2,behavior:"smooth"}),s*15>=o.totalHits?(a.classList.add("hidden"),l.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"})):a.classList.remove("hidden"),s+=1}catch{l.error({message:"An error occured!",position:"topRight"})}finally{g()}});
//# sourceMappingURL=index.js.map
