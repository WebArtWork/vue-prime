import{$ as e,Nt as t,Q as n,R as r,U as i,d as a,p as o,r as s,u as c,v as l,w as u,y as d}from"./C0jfPRRZ.js";import{t as f}from"./SddbLFyR.js";import{t as p}from"./BDNMzG2s.js";import{n as m,r as h,t as g}from"./BGi-knRH.js";import{t as _}from"./BJ_cuMFF.js";import{n as v,r as y,t as b}from"./YJ0vMrr-.js";var x={};function S(e,i){let o=y;return r(),a(o,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,[l(`Colors on a web page should aim a contrast ratio of at least `),c(`strong`,null,`4.5:1`),l(` and consider a selection of colors that do not cause vibration.`)],-1),c(`h3`,null,`Good Contrast`,-1),c(`p`,null,`Color contrast between the background and the foreground content should be sufficient enough to ensure readability. Example below displays two cases with good and bad samples.`,-1),c(`div`,{class:`flex`},[c(`div`,{class:`h-32 w-32 flex justify-center items-center mr-8 font-bold bg-blue-600`,style:{"border-radius":`10px`}},[c(`span`,{class:`text-white`},`GOOD`)]),c(`div`,{class:`h-32 w-32 flex justify-center items-center mr-8 font-bold bg-blue-400`,style:{"border-radius":`10px`}},[c(`span`,{class:`text-white`},`BAD`)])],-1),c(`h3`,null,`Vibration`,-1),c(`p`,null,`Color vibration is leads to an illusion of motion due to choosing colors that have low visibility against each other. Color combinations need to be picked with caution to avoid vibration.`,-1),c(`div`,{class:`flex`},[c(`div`,{class:`h-32 w-32 flex justify-center items-center mr-8 font-bold bg-pink-500`,style:{"border-radius":`10px`}},[c(`span`,{class:`text-blue-500`},`VIBRATE`)])],-1),c(`h3`,null,`Dark Mode`,-1),c(`p`,null,`Highly saturated colors should be avoided when used within a dark design scheme as they cause eye strain. Instead desaturated colors should be preferred.`,-1),c(`div`,{class:`flex`},[c(`div`,{class:`h-32 w-32 flex flex-col justify-center items-center mr-8 font-bold bg-gray-900`,style:{"border-radius":`10px`}},[c(`span`,{class:`text-indigo-500`},`Indigo 500`),c(`i`,{class:`text-indigo-500 pi pi-times-circle mt-4 text-xl`})]),c(`div`,{class:`h-32 w-32 flex flex-col justify-center items-center mr-8 font-bold bg-gray-900`,style:{"border-radius":`10px`}},[c(`span`,{class:`text-indigo-200`},`Indigo 200`),c(`i`,{class:`text-indigo-200 pi pi-check-circle mt-4 text-xl`})])],-1)]]),_:1},16)}var C=p(x,[[`render`,S]]),w={};function T(a,f){let p=y,m=i(`code`);return r(),o(s,null,[d(p,t(u(a.$attrs)),{default:n(()=>[...f[0]||=[c(`p`,null,` Native form elements should be preferred instead of elements that are meant for other purposes like presentation. As an example, button below is rendered as a form control by the browser, can receive focus via tabbing and can be used with space key as well to trigger. `,-1)]]),_:1},16),e((r(),o(`pre`,null,[...f[1]||=[c(`code`,null,`
<button @click="onButtonClick(event)">Click</button>
        
`,-1)]])),[[m]]),f[5]||=c(`div`,{class:`doc-section-description mt-4`},[c(`p`,null,`On the other hand, a fancy css based button using a div has no keyboard or screen reader support.`)],-1),e((r(),o(`pre`,null,[...f[2]||=[c(`code`,null,`
<div class="fancy-button" @click="onButtonClick(event)">Click</div>

`,-1)]])),[[m]]),f[6]||=c(`div`,{class:`doc-section-description mt-4`},[c(`p`,null,[c(`i`,null,`tabindex`),l(` is required to make a div element accessible in addition to use a keydown to bring the keyboard support back. To avoid the overload and implementing functionality that is already provided by the browser, native form controls should be preferred. `)])],-1),e((r(),o(`pre`,null,[...f[3]||=[c(`code`,null,`
<div class="fancy-button" @click="onClick(event)" @keydown="onKeyDown(event)" tabindex="0">Click</div>

`,-1)]])),[[m]]),f[7]||=c(`div`,{class:`doc-section-description mt-4`},[c(`p`,null,[l(`Form components must be related to another element that describes what the form element is used for. This is usually achieved with the `),c(`i`,null,`label`),l(` element.`)])],-1),e((r(),o(`pre`,null,[...f[4]||=[c(`code`,null,`
<label for="myinput">Username:</label>
<input id="myinput" type="text" name="username" />

`,-1)]])),[[m]])],64)}var E=p(w,[[`render`,T]]),D={};function O(e,i){let o=y;return r(),a(o,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,` According to the World Health Organization, 15% of the world population has a disability to some degree. As a result, accessibility features in any context such as a ramp for wheelchair users or a multimedia with captions are crucial to ensure content can be consumed by anyone. `,-1),c(`p`,null,`Types of disabilities are diverse so you need to know your audience well and how they interact with the content created. There four main categories;`,-1),c(`h3`,null,`Visual Impairments`,-1),c(`p`,null,[l(` Blindness, low-level vision or color blindness are the common types of visual impairments. Screen magnifiers and the color blind mode are usually built-in features of the browsers whereas for people who rely on screen readers, page developers are required to make sure content is readable by the readers. Popular readers are `),c(`a`,{href:`https://www.nvaccess.org`,alt:`NVDA Reader`},` NVDA `),l(` , `),c(`a`,{href:`https://www.freedomscientific.com/Products/software/JAWS/`,alt:`JAWS Reader`},` JAWS `),l(` and `),c(`a`,{href:`https://www.chromevox.com`,alt:`ChromeVox Reader`},` ChromeVox `),l(` . `)],-1),c(`h3`,null,`Hearing Impairments`,-1),c(`p`,null,` Deafness or hearing loss refers to the inability to hear sounds totally or partially. People with hearing impairments use assistive devices however it may not be enough when interacting with a web page. Common implementation is providing textual alternatives, transcripts and captions for content with audio. `,-1),c(`h3`,null,`Mobility Impairments`,-1),c(`p`,null,` People with mobility impairments have disabilities related to movement due to loss of a limb, paralysis or other varying reasons. Assistive technologies like a head pointer is a device to interact with a screen whereas keyboard or a trackpad remain as solutions for people who are not able to utilize a mouse. `,-1),c(`h3`,null,`Cognitive Impairments`,-1),c(`p`,null,` Cognitive impairments have a wider range that includes people with learning disabilities, depression and dyslexia. A well designed content also leads to better user experience for people without disabilities so designing for cognitive impairments result in better design for any user. `,-1)]]),_:1},16)}var k=p(D,[[`render`,O]]),A={};function j(a,f){let p=y,m=i(`code`);return r(),o(s,null,[d(p,t(u(a.$attrs)),{default:n(()=>[...f[0]||=[c(`p`,null,[l(` HTML offers various element to organize content on a web page that screen readers are aware of. Preferring Semantic HTML for good semantics provide out of the box support for reader which is not possible when regular `),c(`i`,null,`div`),l(` elements with classes are used. Consider the following example that do not mean too much for readers. `)],-1)]]),_:1},16),e((r(),o(`pre`,null,[...f[1]||=[c(`code`,null,`
<div class="header">
    <div class="header-text">Header</div>
</div>

<div class="nav"></div>

<div class="main">
    <div class="content">
    </div>

    <div class="sidebar">
    </div>
</div>

<div class="footer">
</div>

`,-1)]])),[[m]]),f[3]||=c(`div`,{class:`doc-section-description mt-4`},[c(`p`,null,`Same layout can be achieved using the semantic elements with screen reader support built-in.`)],-1),e((r(),o(`pre`,null,[...f[2]||=[c(`code`,null,`
<header>
    <h1>Header</h1>
</header>

<nav></nav>

<main>
    <article></article>

    <aside></aside>
</main>

<footer>
</footer>

`,-1)]])),[[m]])],64)}var M=p(A,[[`render`,j]]),N={data(){return{checked:!1}}},P={class:`card flex items-center justify-center`};function F(a,p,m,h,g,_){let v=y,b=f,x=i(`code`);return r(),o(s,null,[d(v,t(u(a.$attrs)),{default:n(()=>[...p[1]||=[c(`p`,null,` ARIA refers to "Accessible Rich Internet Applications" is a suite to fill the gap where semantic HTML is inadequate. These cases are mainly related to rich UI components/widgets. Although browser support for rich UI components such as a datepicker or colorpicker has been improved over the past years many web developers still utilize UI components derived from standard HTML elements created by them or by other projects like PrimeVue. These types of components must provide keyboard and screen reader support, the latter case is where the WAI-ARIA is utilized. `,-1),c(`p`,null,[l(` ARIA consists of roles, properties and attributes. `),c(`b`,null,`Roles`),l(` define what the element is mainly used for e.g. `),c(`i`,null,`checkbox`),l(`, `),c(`i`,null,`dialog`),l(`, `),c(`i`,null,`tablist`),l(` whereas `),c(`b`,null,`States`),l(` and `),c(`b`,null,`Properties`),l(` define the metadata of the element like `),c(`i`,null,`aria-checked`),l(`, `),c(`i`,null,`aria-disabled`),l(`. `)],-1),c(`p`,null,`Consider the following case of a native checkbox. It has built-in keyboard and screen reader support.`,-1)]]),_:1},16),e((r(),o(`pre`,null,[...p[2]||=[c(`code`,null,`
<input type="checkbox" value="Prime" name="ui" checked>

`,-1)]])),[[x]]),p[7]||=c(`div`,{class:`doc-section-description mt-4`},[c(`p`,null,` A fancy checkbox with css animations might look more appealing but accessibility might be lacking. Checkbox below may display a checked font icon with animations however it is not tabbable, cannot be checked with space key and cannot be read by a reader. `)],-1),e((r(),o(`pre`,null,[...p[3]||=[c(`code`,null,`
<div class="fancy-checkbox">
    <i class="checked-icon" v-if="checked"></i>
</div>

`,-1)]])),[[x]]),p[8]||=c(`div`,{class:`doc-section-description mt-4`},[c(`p`,null,[l(`One alternative is using ARIA roles for readers and use javascript for keyboard support. Notice the usage of `),c(`i`,null,`aria-labelledby`),l(` as a replacement of the `),c(`i`,null,`label`),l(` tag with for.`)])],-1),e((r(),o(`pre`,null,[...p[4]||=[c(`code`,null,`
<span id="chk-label">Remember Me</span>
<div class="fancy-checkbox" role="checkbox" aria-checked="false" tabindex="0" aria-labelledby="chk-label"
    @click="toggle" @keydown="onKeyDown(event)">
    <i class="checked-icon" v-if="checked"></i>
</div>

`,-1)]])),[[x]]),p[9]||=c(`div`,{class:`doc-section-description mt-4`},[c(`p`,null,[l(` However the best practice is combining semantic HTML for accessibility while keeping the design for UX. This approach involves hiding a native checkbox for accessibility and using javascript events to update its state. Notice the usage of `),c(`i`,null,`p-hidden-accessible`),l(` that hides the elements from the user but not from the screen reader. `)])],-1),e((r(),o(`pre`,null,[...p[5]||=[c(`code`,null,`
<label for="chkbox">Remember Me</label>
<div class="fancy-checkbox" @click="toggle">
    <input class="p-hidden-accessible" type="checkbox" id="chkbox" @focus="updateParentVisuals" @blur="updateParentVisuals"
        @keydown="onKeyDown(event)">
    <i class="checked-icon" v-if="checked"></i>
</div>

`,-1)]])),[[x]]),p[10]||=c(`div`,{class:`doc-section-description mt-4`},[c(`p`,null,`A working sample is the PrimeVue checkbox that is tabbable, keyboard accessible and is compliant with a screen reader. Instead of ARIA roles it relies on a hidden native checkbox.`)],-1),c(`div`,P,[p[6]||=c(`label`,{for:`binary`,class:`mr-2`},`Remember Me`,-1),d(b,{id:`binary`,modelValue:g.checked,"onUpdate:modelValue":p[0]||=e=>g.checked=e,binary:``},null,8,[`modelValue`])])],64)}var I=p(N,[[`render`,F]]),L={};function R(e,i){let o=y;return r(),a(o,t(u(e.$attrs)),{default:n(()=>[...i[0]||=[c(`p`,null,` Correct page structure with the aid of assistive technologies are the core ingridients for an accessible web content. HTML is based on an accessible foundation, form controls can be used by keyboard by default and semantic HTML is easier to be processed by a screen reader. `,-1),c(`p`,null,[c(`a`,{href:`https://www.w3.org/WAI/standards-guidelines/wcag/`,alt:`WCAG Website`},` WCAG `),l(` refers to `),c(`strong`,null,`Web Content Accessibility Guideline`),l(`, a standard managed by the WAI (Web Accessibility Initiative) of W3C (World Wide Web Consortium). WCAG consists of recommendations for making the web content more accessible. PrimeVue components aim high level of WCAG compliancy in the near future. `)],-1),c(`p`,null,[l(` Various countries around the globe have governmental policies regarding web accessibility as well. Most well known of these are `),c(`a`,{href:`https://www.section508.gov/manage/laws-and-policies/`},`Section 508`),l(` in the US and `),c(`a`,{href:`https://digital-strategy.ec.europa.eu/en/policies/web-accessibility`},`Web Accessibility Directive`),l(` of the European Union. `)],-1)]]),_:1},16)}var z=p(L,[[`render`,R]]),B={components:{DocCopyMarkdown:_},data(){return{checked:!1,docs:[{id:`introduction`,label:`Introduction`,component:k},{id:`wcag`,label:`WCAG`,component:z},{id:`formcontrols`,label:`Form Controls`,component:E},{id:`semantichtml`,label:`Semantic HTML`,component:M},{id:`waiaria`,label:`WAI ARIA`,component:I},{id:`colors`,label:`Colors`,component:C}]}}},V={class:`doc`},H={class:`doc-main`},U={class:`doc-intro`},W={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function G(e,t,i,a,s,u){let f=h,p=m,y=g,x=_,S=v,C=b;return r(),o(`div`,null,[d(y,null,{default:n(()=>[d(f,null,{default:n(()=>[...t[0]||=[l(`Accessibility - PrimeVue`,-1)]]),_:1}),d(p,{name:`description`,content:`Accessible Vue UI Components.`})]),_:1}),c(`div`,V,[c(`div`,H,[c(`div`,U,[c(`div`,W,[t[1]||=c(`div`,{class:`flex-1`},[c(`h1`,null,`Accessibility`),c(`p`,null,`PrimeVue has WCAG 2.1 AA level compliance, refer to the accessibility documentation of each component for detailed information.`)],-1),d(x,{docType:`page`,class:`flex-shrink-0`})])]),d(S,{docs:s.docs},null,8,[`docs`])]),d(C,{docs:s.docs},null,8,[`docs`])])])}var K=p(B,[[`render`,G]]);export{K as default};