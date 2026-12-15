//# allFunctionsCalledOnLoad
import{t as e}from"./UvFFdxGd.js";import{Gn as t,Hn as n,Jn as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,br as l,jr as u,lr as d,mr as f,yr as p}from"#entry";import{n as m,r as h,t as g}from"./B8afjFUy.js";import{t as _}from"./C9K21Teq.js";import{n as v,r as y,t as b}from"./ES4xfkVw.js";var x={};function S(e,t){return d(),o(h,u(i(e.$attrs)),{default:p(()=>[...t[0]||=[n(`p`,null,[r(`Colors on a web page should aim a contrast ratio of at least `),n(`strong`,null,`4.5:1`),r(` and consider a selection of colors that do not cause vibration.`)],-1),n(`h3`,null,`Good Contrast`,-1),n(`p`,null,`Color contrast between the background and the foreground content should be sufficient enough to ensure readability. Example below displays two cases with good and bad samples.`,-1),n(`div`,{class:`flex`},[n(`div`,{class:`h-32 w-32 flex justify-center items-center mr-8 font-bold bg-blue-600`,style:{"border-radius":`10px`}},[n(`span`,{class:`text-white`},`GOOD`)]),n(`div`,{class:`h-32 w-32 flex justify-center items-center mr-8 font-bold bg-blue-400`,style:{"border-radius":`10px`}},[n(`span`,{class:`text-white`},`BAD`)])],-1),n(`h3`,null,`Vibration`,-1),n(`p`,null,`Color vibration is leads to an illusion of motion due to choosing colors that have low visibility against each other. Color combinations need to be picked with caution to avoid vibration.`,-1),n(`div`,{class:`flex`},[n(`div`,{class:`h-32 w-32 flex justify-center items-center mr-8 font-bold bg-pink-500`,style:{"border-radius":`10px`}},[n(`span`,{class:`text-blue-500`},`VIBRATE`)])],-1),n(`h3`,null,`Dark Mode`,-1),n(`p`,null,`Highly saturated colors should be avoided when used within a dark design scheme as they cause eye strain. Instead desaturated colors should be preferred.`,-1),n(`div`,{class:`flex`},[n(`div`,{class:`h-32 w-32 flex flex-col justify-center items-center mr-8 font-bold bg-gray-900`,style:{"border-radius":`10px`}},[n(`span`,{class:`text-indigo-500`},`Indigo 500`),n(`i`,{class:`text-indigo-500 pi pi-times-circle mt-4 text-xl`})]),n(`div`,{class:`h-32 w-32 flex flex-col justify-center items-center mr-8 font-bold bg-gray-900`,style:{"border-radius":`10px`}},[n(`span`,{class:`text-indigo-200`},`Indigo 200`),n(`i`,{class:`text-indigo-200 pi pi-check-circle mt-4 text-xl`})])],-1)]]),_:1},16)}var C=c(x,[[`render`,S]]),w={};function T(e,o){let c=f(`code`);return d(),t(a,null,[s(h,u(i(e.$attrs)),{default:p(()=>[...o[0]||=[n(`p`,null,` Native form elements should be preferred instead of elements that are meant for other purposes like presentation. As an example, button below is rendered as a form control by the browser, can receive focus via tabbing and can be used with space key as well to trigger. `,-1)]]),_:1},16),l((d(),t(`pre`,null,[...o[1]||=[n(`code`,null,`
<button @click="onButtonClick(event)">Click</button>
        
`,-1)]])),[[c]]),o[5]||=n(`div`,{class:`doc-section-description mt-4`},[n(`p`,null,`On the other hand, a fancy css based button using a div has no keyboard or screen reader support.`)],-1),l((d(),t(`pre`,null,[...o[2]||=[n(`code`,null,`
<div class="fancy-button" @click="onButtonClick(event)">Click</div>

`,-1)]])),[[c]]),o[6]||=n(`div`,{class:`doc-section-description mt-4`},[n(`p`,null,[n(`i`,null,`tabindex`),r(` is required to make a div element accessible in addition to use a keydown to bring the keyboard support back. To avoid the overload and implementing functionality that is already provided by the browser, native form controls should be preferred. `)])],-1),l((d(),t(`pre`,null,[...o[3]||=[n(`code`,null,`
<div class="fancy-button" @click="onClick(event)" @keydown="onKeyDown(event)" tabindex="0">Click</div>

`,-1)]])),[[c]]),o[7]||=n(`div`,{class:`doc-section-description mt-4`},[n(`p`,null,[r(`Form components must be related to another element that describes what the form element is used for. This is usually achieved with the `),n(`i`,null,`label`),r(` element.`)])],-1),l((d(),t(`pre`,null,[...o[4]||=[n(`code`,null,`
<label for="myinput">Username:</label>
<input id="myinput" type="text" name="username" />

`,-1)]])),[[c]])],64)}var E=c(w,[[`render`,T]]),D={};function O(e,t){return d(),o(h,u(i(e.$attrs)),{default:p(()=>[...t[0]||=[n(`p`,null,` According to the World Health Organization, 15% of the world population has a disability to some degree. As a result, accessibility features in any context such as a ramp for wheelchair users or a multimedia with captions are crucial to ensure content can be consumed by anyone. `,-1),n(`p`,null,`Types of disabilities are diverse so you need to know your audience well and how they interact with the content created. There four main categories;`,-1),n(`h3`,null,`Visual Impairments`,-1),n(`p`,null,[r(` Blindness, low-level vision or color blindness are the common types of visual impairments. Screen magnifiers and the color blind mode are usually built-in features of the browsers whereas for people who rely on screen readers, page developers are required to make sure content is readable by the readers. Popular readers are `),n(`a`,{href:`https://www.nvaccess.org`,alt:`NVDA Reader`},` NVDA `),r(` , `),n(`a`,{href:`https://www.freedomscientific.com/Products/software/JAWS/`,alt:`JAWS Reader`},` JAWS `),r(` and `),n(`a`,{href:`https://www.chromevox.com`,alt:`ChromeVox Reader`},` ChromeVox `),r(` . `)],-1),n(`h3`,null,`Hearing Impairments`,-1),n(`p`,null,` Deafness or hearing loss refers to the inability to hear sounds totally or partially. People with hearing impairments use assistive devices however it may not be enough when interacting with a web page. Common implementation is providing textual alternatives, transcripts and captions for content with audio. `,-1),n(`h3`,null,`Mobility Impairments`,-1),n(`p`,null,` People with mobility impairments have disabilities related to movement due to loss of a limb, paralysis or other varying reasons. Assistive technologies like a head pointer is a device to interact with a screen whereas keyboard or a trackpad remain as solutions for people who are not able to utilize a mouse. `,-1),n(`h3`,null,`Cognitive Impairments`,-1),n(`p`,null,` Cognitive impairments have a wider range that includes people with learning disabilities, depression and dyslexia. A well designed content also leads to better user experience for people without disabilities so designing for cognitive impairments result in better design for any user. `,-1)]]),_:1},16)}var k=c(D,[[`render`,O]]),A={};function j(e,o){let c=f(`code`);return d(),t(a,null,[s(h,u(i(e.$attrs)),{default:p(()=>[...o[0]||=[n(`p`,null,[r(` HTML offers various element to organize content on a web page that screen readers are aware of. Preferring Semantic HTML for good semantics provide out of the box support for reader which is not possible when regular `),n(`i`,null,`div`),r(` elements with classes are used. Consider the following example that do not mean too much for readers. `)],-1)]]),_:1},16),l((d(),t(`pre`,null,[...o[1]||=[n(`code`,null,`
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

`,-1)]])),[[c]]),o[3]||=n(`div`,{class:`doc-section-description mt-4`},[n(`p`,null,`Same layout can be achieved using the semantic elements with screen reader support built-in.`)],-1),l((d(),t(`pre`,null,[...o[2]||=[n(`code`,null,`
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

`,-1)]])),[[c]])],64)}var M=c(A,[[`render`,j]]),N={data(){return{checked:!1}}},P={class:`card flex items-center justify-center`};function F(e,o,c,m,g,v){let y=f(`code`);return d(),t(a,null,[s(h,u(i(e.$attrs)),{default:p(()=>[...o[1]||=[n(`p`,null,` ARIA refers to "Accessible Rich Internet Applications" is a suite to fill the gap where semantic HTML is inadequate. These cases are mainly related to rich UI components/widgets. Although browser support for rich UI components such as a datepicker or colorpicker has been improved over the past years many web developers still utilize UI components derived from standard HTML elements created by them or by other projects like PrimeVue. These types of components must provide keyboard and screen reader support, the latter case is where the WAI-ARIA is utilized. `,-1),n(`p`,null,[r(` ARIA consists of roles, properties and attributes. `),n(`b`,null,`Roles`),r(` define what the element is mainly used for e.g. `),n(`i`,null,`checkbox`),r(`, `),n(`i`,null,`dialog`),r(`, `),n(`i`,null,`tablist`),r(` whereas `),n(`b`,null,`States`),r(` and `),n(`b`,null,`Properties`),r(` define the metadata of the element like `),n(`i`,null,`aria-checked`),r(`, `),n(`i`,null,`aria-disabled`),r(`. `)],-1),n(`p`,null,`Consider the following case of a native checkbox. It has built-in keyboard and screen reader support.`,-1)]]),_:1},16),l((d(),t(`pre`,null,[...o[2]||=[n(`code`,null,`
<input type="checkbox" value="Prime" name="ui" checked>

`,-1)]])),[[y]]),o[7]||=n(`div`,{class:`doc-section-description mt-4`},[n(`p`,null,` A fancy checkbox with css animations might look more appealing but accessibility might be lacking. Checkbox below may display a checked font icon with animations however it is not tabbable, cannot be checked with space key and cannot be read by a reader. `)],-1),l((d(),t(`pre`,null,[...o[3]||=[n(`code`,null,`
<div class="fancy-checkbox">
    <i class="checked-icon" v-if="checked"></i>
</div>

`,-1)]])),[[y]]),o[8]||=n(`div`,{class:`doc-section-description mt-4`},[n(`p`,null,[r(`One alternative is using ARIA roles for readers and use javascript for keyboard support. Notice the usage of `),n(`i`,null,`aria-labelledby`),r(` as a replacement of the `),n(`i`,null,`label`),r(` tag with for.`)])],-1),l((d(),t(`pre`,null,[...o[4]||=[n(`code`,null,`
<span id="chk-label">Remember Me</span>
<div class="fancy-checkbox" role="checkbox" aria-checked="false" tabindex="0" aria-labelledby="chk-label"
    @click="toggle" @keydown="onKeyDown(event)">
    <i class="checked-icon" v-if="checked"></i>
</div>

`,-1)]])),[[y]]),o[9]||=n(`div`,{class:`doc-section-description mt-4`},[n(`p`,null,[r(` However the best practice is combining semantic HTML for accessibility while keeping the design for UX. This approach involves hiding a native checkbox for accessibility and using javascript events to update its state. Notice the usage of `),n(`i`,null,`p-hidden-accessible`),r(` that hides the elements from the user but not from the screen reader. `)])],-1),l((d(),t(`pre`,null,[...o[5]||=[n(`code`,null,`
<label for="chkbox">Remember Me</label>
<div class="fancy-checkbox" @click="toggle">
    <input class="p-hidden-accessible" type="checkbox" id="chkbox" @focus="updateParentVisuals" @blur="updateParentVisuals"
        @keydown="onKeyDown(event)">
    <i class="checked-icon" v-if="checked"></i>
</div>

`,-1)]])),[[y]]),o[10]||=n(`div`,{class:`doc-section-description mt-4`},[n(`p`,null,`A working sample is the PrimeVue checkbox that is tabbable, keyboard accessible and is compliant with a screen reader. Instead of ARIA roles it relies on a hidden native checkbox.`)],-1),n(`div`,P,[o[6]||=n(`label`,{for:`binary`,class:`mr-2`},`Remember Me`,-1),s(_,{id:`binary`,modelValue:g.checked,"onUpdate:modelValue":o[0]||=e=>g.checked=e,binary:``},null,8,[`modelValue`])])],64)}var I=c(N,[[`render`,F]]),L={};function R(e,t){return d(),o(h,u(i(e.$attrs)),{default:p(()=>[...t[0]||=[n(`p`,null,` Correct page structure with the aid of assistive technologies are the core ingridients for an accessible web content. HTML is based on an accessible foundation, form controls can be used by keyboard by default and semantic HTML is easier to be processed by a screen reader. `,-1),n(`p`,null,[n(`a`,{href:`https://www.w3.org/WAI/standards-guidelines/wcag/`,alt:`WCAG Website`},` WCAG `),r(` refers to `),n(`strong`,null,`Web Content Accessibility Guideline`),r(`, a standard managed by the WAI (Web Accessibility Initiative) of W3C (World Wide Web Consortium). WCAG consists of recommendations for making the web content more accessible. PrimeVue components aim high level of WCAG compliancy in the near future. `)],-1),n(`p`,null,[r(` Various countries around the globe have governmental policies regarding web accessibility as well. Most well known of these are `),n(`a`,{href:`https://www.section508.gov/manage/laws-and-policies/`},`Section 508`),r(` in the US and `),n(`a`,{href:`https://digital-strategy.ec.europa.eu/en/policies/web-accessibility`},`Web Accessibility Directive`),r(` of the European Union. `)],-1)]]),_:1},16)}var z=c(L,[[`render`,R]]),B={components:{DocCopyMarkdown:e},data(){return{checked:!1,docs:[{id:`introduction`,label:`Introduction`,component:k},{id:`wcag`,label:`WCAG`,component:z},{id:`formcontrols`,label:`Form Controls`,component:E},{id:`semantichtml`,label:`Semantic HTML`,component:M},{id:`waiaria`,label:`WAI ARIA`,component:I},{id:`colors`,label:`Colors`,component:C}]}}},V={class:`doc`},H={class:`doc-main`},U={class:`doc-intro`},W={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function G(i,a,o,c,l,u){return d(),t(`div`,null,[s(b,null,{default:p(()=>[s(y,null,{default:p(()=>[...a[0]||=[r(`Accessibility - PrimeVue`,-1)]]),_:1}),s(v,{name:`description`,content:`Accessible Vue UI Components.`})]),_:1}),n(`div`,V,[n(`div`,H,[n(`div`,U,[n(`div`,W,[a[1]||=n(`div`,{class:`flex-1`},[n(`h1`,null,`Accessibility`),n(`p`,null,`PrimeVue has WCAG 2.1 AA level compliance, refer to the accessibility documentation of each component for detailed information.`)],-1),s(e,{docType:`page`,class:`flex-shrink-0`})])]),s(m,{docs:l.docs},null,8,[`docs`])]),s(g,{docs:l.docs},null,8,[`docs`])])])}var K=c(B,[[`render`,G]]);export{K as default};