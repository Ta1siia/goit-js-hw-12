import{a as w,S,i as a}from"./assets/vendor-DirGshhi.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))c(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const n of t.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&c(n)}).observe(document,{childList:!0,subtree:!0});function i(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function c(e){if(e.ep)return;e.ep=!0;const t=i(e);fetch(e.href,t)}})();const q="56005358-f66c0c399bd798f5be4683e16",E="https://pixabay.com/api/";async function d(o,r){return(await w.get(E,{params:{key:q,q:o,image_type:"photo",orientation:"horizontal",safesearch:!0,per_page:15,page:r}})).data}const u=document.querySelector(".gallery"),m=document.querySelector(".loader"),f=document.querySelector(".load-more-btn"),B=new S(".gallery a");function h(o){const r=o.map(({webformatURL:i,largeImageURL:c,tags:e,likes:t,views:n,comments:L,downloads:b})=>`<li class="gallery-item">
      <a href="${c}">
        <img src="${i}" alt="${e}">
      </a>
      <div class="image-info">
          <div class="image-info-item">
      <h3>Likes</h3>
      <p>${t}</p>
    </div>
    <div class="image-info-item">
      <h3>Views</h3>
      <p>${n}</p>
    </div>
    <div class="image-info-item">
      <h3>Comments</h3>
      <p>${L}</p>
    </div>
    <div class="image-info-item">
      <h3>Downloads</h3>
      <p>${b}</p>
    </div>
      </div>
    </li>`).join("");u.insertAdjacentHTML("beforeend",r),B.refresh()}function $(){u.innerHTML=""}function p(){m.classList.add("is-visible")}function g(){m.classList.remove("is-visible")}function y(){f.classList.remove("hidden")}function l(){f.classList.add("hidden")}let s=1,v="";const M=document.querySelector(".form"),R=document.querySelector(".load-more-btn");M.addEventListener("submit",async o=>{o.preventDefault();const r=o.target.elements["search-text"].value.trim();if(r){$(),l(),p();try{s=1,v=r;const i=await d(r,s);i.hits.length===0?a.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"}):(h(i.hits),s*15>=i.totalHits?(l(),a.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"})):y(),s+=1)}catch{a.error({message:"An error occured!",position:"topRight"})}finally{g()}}});R.addEventListener("click",async()=>{p(),l();try{const o=await d(v,s);h(o.hits);const i=document.querySelector(".gallery-item").getBoundingClientRect().height;window.scrollBy({top:i*2,behavior:"smooth"}),s*15>=o.totalHits?(l(),a.info({message:"We're sorry, but you've reached the end of search results.",position:"topRight"})):y(),s+=1}catch{a.error({message:"An error occured!",position:"topRight"})}finally{g()}});
//# sourceMappingURL=index.js.map
