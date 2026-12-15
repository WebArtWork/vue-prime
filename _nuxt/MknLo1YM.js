//# allFunctionsCalledOnLoad
import{t as e}from"./UvFFdxGd.js";import{Gn as t,Hn as n,Jn as r,Qn as i,Rn as a,Yn as o,_ as s,jr as c,lr as l,yr as u}from"#entry";import{n as d,r as f,t as p}from"./B8afjFUy.js";import{t as m}from"./DOkw7HVA.js";import{n as h,r as g,t as _}from"./ES4xfkVw.js";var v={data(){return{code:{basic:`
<Select>
    <template #dropdownicon>
        <i class="fa-light fa-chevron-down"></i>
    </template>
</Select>
`}}}};function y(e,s,d,p,h,g){return l(),t(a,null,[o(f,c(i(e.$attrs)),{default:u(()=>[...s[0]||=[n(`p`,null,[n(`a`,{href:`https://fontawesome.com/`},`Font Awesome`),r(` is a popular icon library with a wide range of icons.`)],-1)]]),_:1},16),o(m,{code:h.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var b=s(v,[[`render`,y]]),x={data(){return{code:{basic:`
<Select>
    <template #dropdownicon>
        <img alt="dropdown icon" src="/assets/icons/arrow_down.png">
    </template>
</Select>
`}}}};function S(e,r,s,d,p,h){return l(),t(a,null,[o(f,c(i(e.$attrs)),{default:u(()=>[...r[0]||=[n(`p`,null,`Any type of image can be used as an icon.`,-1)]]),_:1},16),o(m,{code:p.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var C=s(x,[[`render`,S]]),w={data(){return{code:{basic:`
<Select>
    <template #dropdownicon>
        <span class="material-icons">arrow_drop_down</span>
    </template>
</Select>
`}}}};function T(e,s,d,p,h,g){return l(),t(a,null,[o(f,c(i(e.$attrs)),{default:u(()=>[...s[0]||=[n(`p`,null,[n(`a`,{href:`https://fonts.google.com/icons`},`Material icons`),r(` is the official icon library based on Google Material Design.`)],-1)]]),_:1},16),o(m,{code:h.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var E=s(w,[[`render`,T]]),D={data(){return{code:{basic:`
<Select>
    <template #dropdownicon>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g id="chevron-down">
                <path d="M12,15.25a.74.74,0,0,1-.53-.22l-5-5A.75.75,0,0,1,7.53,9L12,13.44,16.47,9A.75.75,0,0,1,17.53,10l-5,5A.74.74,0,0,1,12,15.25Z"/>
            </g>
        </svg>
    </template>
</Select>
`}}}};function O(e,r,s,d,p,h){return l(),t(a,null,[o(f,c(i(e.$attrs)),{default:u(()=>[...r[0]||=[n(`p`,null,`Inline SVGs are embedded inside the dom.`,-1)]]),_:1},16),o(m,{code:p.code,hideToggleCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var k=s(D,[[`render`,O]]),A={};function j(e,r){return l(),t(a,null,[o(f,c(i(e.$attrs)),{default:u(()=>[...r[0]||=[n(`p`,null,`A video tutorial to demonstrate how to customize icons.`,-1)]]),_:1},16),r[1]||=n(`div`,{class:`video-container`},[n(`iframe`,{width:`560`,height:`315`,src:`https://www.youtube.com/embed/C_eZelJPs6o?si=GFNZIUVHzM-P9vNe`,frameborder:`0`,allowfullscreen:``})],-1)],64)}var M=s(A,[[`render`,j]]),N={components:{DocCopyMarkdown:e},data(){return{docs:[{id:`material`,label:`Material`,component:E},{id:`fontawesome`,label:`FontAwesome`,component:b},{id:`svg`,label:`SVG`,component:k},{id:`image`,label:`Image`,component:C},{id:`video`,label:`Video Tutorial`,component:M}]}}},P={class:`doc`},F={class:`doc-main`},I={class:`doc-intro`},L={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function R(i,a,s,c,f,m){return l(),t(`div`,null,[o(_,null,{default:u(()=>[o(g,null,{default:u(()=>[...a[0]||=[r(`Vue Icon Library - PrimeVue`,-1)]]),_:1}),o(h,{name:`description`,content:`PrimeVue components can be used with any icon library using the templating features.`})]),_:1}),n(`div`,P,[n(`div`,F,[n(`div`,I,[n(`div`,L,[a[1]||=n(`div`,{class:`flex-1`},[n(`h1`,null,`Custom Icons`),n(`p`,null,`PrimeVue components can be used with any icon library using the templating features.`)],-1),o(e,{docType:`page`,class:`flex-shrink-0`})])]),o(d,{docs:f.docs},null,8,[`docs`])]),o(p,{docs:f.docs},null,8,[`docs`])])])}var z=s(N,[[`render`,R]]);export{z as default};