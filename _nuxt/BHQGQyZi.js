//# allFunctionsCalledOnLoad
import{t as e}from"./UvFFdxGd.js";import{Gn as t,Hn as n,Jn as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,hn as l,jr as u,lr as d,pn as f,yr as p}from"#entry";import{n as m,r as h,t as g}from"./B8afjFUy.js";import{t as _}from"./DOkw7HVA.js";import{n as ee,r as v,t as y}from"./ES4xfkVw.js";var b={data(){return{code:{basic:`
import PrimeVue from '@wawjs/vue-prime/config';
const app = createApp(App);

app.use(PrimeVue, { /* options */ });
`}}}};function x(e,o,c,l,f,m){return d(),t(a,null,[s(h,u(i(e.$attrs)),{default:p(()=>[...o[0]||=[n(`p`,null,[r(`Configuration is managed by the `),n(`i`,null,`PrimeVue`),r(` instance imported from `),n(`i`,null,`primevue/config`),r(`.`)],-1)]]),_:1},16),s(_,{code:f.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var S=c(b,[[`render`,x]]),C={data(){return{code:{basic:`
import {createApp} from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, { inputVariant: "filled" });
`}}}};function w(e,o,c,l,f,m){return d(),t(a,null,[s(h,u(i(e.$attrs)),{default:p(()=>[...o[0]||=[n(`p`,null,[r(` Input fields come in two styles, default is `),n(`i`,null,`outlined`),r(` with borders around the field whereas `),n(`i`,null,`filled`),r(` alternative adds a background color to the field. Applying `),n(`i`,null,`p-variant-filled`),r(` to an ancestor of an input enables the filled style. If you prefer to use filled inputs in the entire application, use a global container such as the document body or the application element to apply the style class. Note that in case you add it to the application element, components that are teleported to the document body such as Dialog will not be able to display filled inputs as they are not a descendant of the application root element in the DOM tree, to resolve this case set inputVariant to `),n(`i`,null,`filled`),r(` at PrimeVue configuration as well. `)],-1)]]),_:1},16),s(_,{code:f.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var T=c(C,[[`render`,w]]),E={data(){return{code:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, {
    pt: {
        slider: {
            handle: { class: 'bg-primary text-primary-contrast' }
        }
    }
});
`}}}};function D(e,o,c,m,g,ee){return d(),t(a,null,[s(h,u(i(e.$attrs)),{default:p(()=>[n(`p`,null,[o[1]||=r(`Defines the shared pass through properties per component type. Visit the `,-1),l(f,{to:`/passthrough`},{default:p(()=>[...o[0]||=[r(`Pass Through Props`,-1)]]),_:1}),o[2]||=r(` documentation for more information.`,-1)])]),_:1},16),s(_,{code:g.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var O=c(E,[[`render`,D]]),k={data(){return{code:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, {
    ptOptions: {
        mergeSections: true,
        mergeProps: false
    }
});
`}}}};function A(e,o,c,l,f,m){return d(),t(a,null,[s(h,u(i(e.$attrs)),{default:p(()=>[...o[0]||=[n(`p`,null,[r(` Used to configure the `),n(`i`,null,`ptOptions`),r(` properties of components and the `),n(`i`,null,`usePassThrough`),r(` method. The `),n(`i`,null,`mergeSections`),r(` defines whether the sections from the main configuration gets added and the `),n(`i`,null,`mergeProps`),r(` controls whether to override or merge the defined props. Defaults are `),n(`i`,null,`true`),r(` for `),n(`i`,null,`mergeSections`),r(` and `),n(`i`,null,`false`),r(` for `),n(`i`,null,`mergeProps`),r(`. `)],-1)]]),_:1},16),s(_,{code:f.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var j=c(k,[[`render`,A]]),M={data(){return{code:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, { ripple: true });
`}}}};function N(e,t,r,a,c,l){return d(),o(h,u(i(e.$attrs)),{default:p(()=>[t[0]||=n(`p`,null,`Ripple is an optional animation for the supported components such as buttons. It is disabled by default and needs to be enabled at your app's entry file (e.g. main.js) during the PrimeVue setup.`,-1),s(_,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var P=c(M,[[`render`,N]]),F={data(){return{code:{basic:`
import PrimeVue from '@wawjs/vue-prime/config';
import Aura from '@wawjs/css-prime-themes/aura';

const app = createApp(App);

app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            prefix: 'p',
            darkModeSelector: 'system',
            cssLayer: false
        }
    }
 });
`}}}};function I(e,t,a,c,m,g){return d(),o(h,u(i(e.$attrs)),{default:p(()=>[n(`p`,null,[t[1]||=r(`Style mode offers theming based on a design token based architecture. See the `,-1),l(f,{to:`/theming/styled`},{default:p(()=>[...t[0]||=[r(`styled mode`,-1)]]),_:1}),t[2]||=r(` documentation for details such as building your own theme.`,-1)]),s(_,{code:m.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var L=c(F,[[`render`,I]]),te={data(){return{code:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, { unstyled: true });
`}}}};function R(e,t,a,c,m,g){return d(),o(h,u(i(e.$attrs)),{default:p(()=>[n(`p`,null,[t[1]||=r(` Unstyled mode instructs the components not to add any built-in style classes so that they can be styled using custom css or libraries like Tailwind and Bootstrap. Visit `,-1),l(f,{to:`/theming/unstyled`},{default:p(()=>[...t[0]||=[r(`Unstyled mode`,-1)]]),_:1}),t[2]||=r(` documentation for more information. `,-1)]),s(_,{code:m.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var z=c(te,[[`render`,R]]),B={data(){return{code:{basic:`
import {createApp} from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, {
    zIndex: {
        modal: 1100,        //dialog, drawer
        overlay: 1000,      //select, popover
        menu: 1000,         //overlay menus
        tooltip: 1100       //tooltip
    }
});
`}}}};function V(e,o,c,l,f,m){return d(),t(a,null,[s(h,u(i(e.$attrs)),{default:p(()=>[...o[0]||=[n(`p`,null,[r(` ZIndexes are managed automatically to make sure layering of overlay components work seamlessly when combining multiple components. Still there may be cases where you'd like to configure the configure default values such as a custom layout where header section is fixed. In a case like this, dropdown needs to be displayed below the application header but a modal dialog should be displayed above. PrimeVue configuration offers the `),n(`i`,null,`zIndex`),r(` property to customize the default values for components categories. Default values are described below and can be customized when setting up PrimeVue. `)],-1)]]),_:1},16),s(_,{code:f.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var H=c(B,[[`render`,V]]),U={data(){return{code1:{basic:`
app.use(PrimeVue, {
    csp: {
        nonce: '...'
    }
});
`}}}};function W(e,t,a,c,l,f){return d(),o(h,u(i(e.$attrs)),{default:p(()=>[t[0]||=n(`p`,null,[r(`The `),n(`a`,{href:`https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP`},`nonce`),r(` value to use on dynamically generated style elements in core.`)],-1),s(_,{code:l.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var G=c(U,[[`render`,W]]),K={};function q(e,t){return d(),o(h,u(i(e.$attrs)),{default:p(()=>[...t[0]||=[n(`p`,null,[r(`Configuration is managed by the Locale API imported from `),n(`i`,null,`primevue/config`),r(`.`)],-1),n(`h3`,null,`Locale Options`,-1),n(`div`,{class:`doc-tablewrapper`},[n(`table`,{class:`doc-table`},[n(`thead`,null,[n(`tr`,null,[n(`th`,null,`Key`),n(`th`,null,`Value`)])]),n(`tbody`,null,[n(`tr`,null,[n(`td`,null,`startsWith`),n(`td`,null,`Starts with`)]),n(`tr`,null,[n(`td`,null,`contains`),n(`td`,null,`Contains`)]),n(`tr`,null,[n(`td`,null,`notContains`),n(`td`,null,`Not contains`)]),n(`tr`,null,[n(`td`,null,`endsWith`),n(`td`,null,`Ends with`)]),n(`tr`,null,[n(`td`,null,`equals`),n(`td`,null,`Equals`)]),n(`tr`,null,[n(`td`,null,`notEquals`),n(`td`,null,`Not equals`)]),n(`tr`,null,[n(`td`,null,`noFilter`),n(`td`,null,`No Filter`)]),n(`tr`,null,[n(`td`,null,`lt`),n(`td`,null,`Less than`)]),n(`tr`,null,[n(`td`,null,`lte`),n(`td`,null,`Less than or equal to`)]),n(`tr`,null,[n(`td`,null,`gt`),n(`td`,null,`Greater than`)]),n(`tr`,null,[n(`td`,null,`gte`),n(`td`,null,`Greater than or equal to`)]),n(`tr`,null,[n(`td`,null,`dateIs`),n(`td`,null,`Date is`)]),n(`tr`,null,[n(`td`,null,`dateIsNot`),n(`td`,null,`Date is not`)]),n(`tr`,null,[n(`td`,null,`dateBefore`),n(`td`,null,`Date is before`)]),n(`tr`,null,[n(`td`,null,`dateAfter`),n(`td`,null,`Date is after`)]),n(`tr`,null,[n(`td`,null,`clear`),n(`td`,null,`Clear`)]),n(`tr`,null,[n(`td`,null,`apply`),n(`td`,null,`Apply`)]),n(`tr`,null,[n(`td`,null,`matchAll`),n(`td`,null,`Match All`)]),n(`tr`,null,[n(`td`,null,`matchAny`),n(`td`,null,`Match Any`)]),n(`tr`,null,[n(`td`,null,`addRule`),n(`td`,null,`Add Rule`)]),n(`tr`,null,[n(`td`,null,`removeRule`),n(`td`,null,`Remove Rule`)]),n(`tr`,null,[n(`td`,null,`accept`),n(`td`,null,`Yes`)]),n(`tr`,null,[n(`td`,null,`reject`),n(`td`,null,`No`)]),n(`tr`,null,[n(`td`,null,`choose`),n(`td`,null,`Choose`)]),n(`tr`,null,[n(`td`,null,`upload`),n(`td`,null,`Upload`)]),n(`tr`,null,[n(`td`,null,`cancel`),n(`td`,null,`Cancel`)]),n(`tr`,null,[n(`td`,null,`completed`),n(`td`,null,`Completed`)]),n(`tr`,null,[n(`td`,null,`pending`),n(`td`,null,`Pending`)]),n(`tr`,null,[n(`td`,null,`fileSizeTypes`),n(`td`,null,`['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']`)]),n(`tr`,null,[n(`td`,null,`dayNames`),n(`td`,null,`['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'`)]),n(`tr`,null,[n(`td`,null,`dayNamesShort`),n(`td`,null,`['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'`)]),n(`tr`,null,[n(`td`,null,`dayNamesMin`),n(`td`,null,`['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'`)]),n(`tr`,null,[n(`td`,null,`monthNames`),n(`td`,null,`['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'`)]),n(`tr`,null,[n(`td`,null,`monthNamesShort`),n(`td`,null,`['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'`)]),n(`tr`,null,[n(`td`,null,`chooseYear`),n(`td`,null,`Choose Year`)]),n(`tr`,null,[n(`td`,null,`chooseMonth`),n(`td`,null,`Choose Month`)]),n(`tr`,null,[n(`td`,null,`chooseDate`),n(`td`,null,`Choose Date`)]),n(`tr`,null,[n(`td`,null,`prevDecade`),n(`td`,null,`Previous Decade`)]),n(`tr`,null,[n(`td`,null,`nextDecade`),n(`td`,null,`Next Decade`)]),n(`tr`,null,[n(`td`,null,`prevYear`),n(`td`,null,`Previous Year`)]),n(`tr`,null,[n(`td`,null,`nextYear`),n(`td`,null,`Next Year`)]),n(`tr`,null,[n(`td`,null,`prevMonth`),n(`td`,null,`Previous Month`)]),n(`tr`,null,[n(`td`,null,`nextMonth`),n(`td`,null,`Next Month`)]),n(`tr`,null,[n(`td`,null,`prevHour`),n(`td`,null,`Previous Hour`)]),n(`tr`,null,[n(`td`,null,`nextHour`),n(`td`,null,`Next Hour`)]),n(`tr`,null,[n(`td`,null,`prevMinute`),n(`td`,null,`Previous Minute`)]),n(`tr`,null,[n(`td`,null,`nextMinute`),n(`td`,null,`Next Minute`)]),n(`tr`,null,[n(`td`,null,`prevSecond`),n(`td`,null,`Previous Second`)]),n(`tr`,null,[n(`td`,null,`nextSecond`),n(`td`,null,`Next Second`)]),n(`tr`,null,[n(`td`,null,`am`),n(`td`,null,`am`)]),n(`tr`,null,[n(`td`,null,`pm`),n(`td`,null,`pm`)]),n(`tr`,null,[n(`td`,null,`today`),n(`td`,null,`Today`)]),n(`tr`,null,[n(`td`,null,`weekHeader`),n(`td`,null,`Wk`)]),n(`tr`,null,[n(`td`,null,`firstDayOfWeek`),n(`td`,null,`0`)]),n(`tr`,null,[n(`td`,null,`showMonthAfterYear`),n(`td`,null,`false`)]),n(`tr`,null,[n(`td`,null,`dateFormat`),n(`td`,null,`mm/dd/yy`)]),n(`tr`,null,[n(`td`,null,`weak`),n(`td`,null,`Weak`)]),n(`tr`,null,[n(`td`,null,`medium`),n(`td`,null,`Medium`)]),n(`tr`,null,[n(`td`,null,`strong`),n(`td`,null,`Strong`)]),n(`tr`,null,[n(`td`,null,`passwordPrompt`),n(`td`,null,`Enter a password`)]),n(`tr`,null,[n(`td`,null,`searchMessage`),n(`td`,null,`{0} results are available`)]),n(`tr`,null,[n(`td`,null,`selectionMessage`),n(`td`,null,`{0} items selected`)]),n(`tr`,null,[n(`td`,null,`emptySelectionMessage`),n(`td`,null,`No selected item`)]),n(`tr`,null,[n(`td`,null,`emptySearchMessage`),n(`td`,null,`No results found`)]),n(`tr`,null,[n(`td`,null,`fileChosenMessage`),n(`td`,null,`{0} files`)]),n(`tr`,null,[n(`td`,null,`noFileChosenMessage`),n(`td`,null,`No file chosen`)]),n(`tr`,null,[n(`td`,null,`emptyMessage`),n(`td`,null,`No available options`)]),n(`tr`,null,[n(`td`,null,`aria.trueLabel`),n(`td`,null,`True`)]),n(`tr`,null,[n(`td`,null,`aria.falseLabel`),n(`td`,null,`False`)]),n(`tr`,null,[n(`td`,null,`aria.nullLabel`),n(`td`,null,`Not Selected`)]),n(`tr`,null,[n(`td`,null,`aria.star`),n(`td`,null,`1 star`)]),n(`tr`,null,[n(`td`,null,`aria.stars`),n(`td`,null,`{star} stars`)]),n(`tr`,null,[n(`td`,null,`aria.selectAll`),n(`td`,null,`All items selected`)]),n(`tr`,null,[n(`td`,null,`aria.unselectAll`),n(`td`,null,`All items unselected`)]),n(`tr`,null,[n(`td`,null,`aria.close`),n(`td`,null,`Close`)]),n(`tr`,null,[n(`td`,null,`aria.previous`),n(`td`,null,`Previous`)]),n(`tr`,null,[n(`td`,null,`aria.next`),n(`td`,null,`Next`)]),n(`tr`,null,[n(`td`,null,`aria.navigation`),n(`td`,null,`Navigation`)]),n(`tr`,null,[n(`td`,null,`aria.scrollTop`),n(`td`,null,`Scroll Top`)]),n(`tr`,null,[n(`td`,null,`aria.moveTop`),n(`td`,null,`Move Top`)]),n(`tr`,null,[n(`td`,null,`aria.moveUp`),n(`td`,null,`Move Up`)]),n(`tr`,null,[n(`td`,null,`aria.moveDown`),n(`td`,null,`Move Down`)]),n(`tr`,null,[n(`td`,null,`aria.moveBottom`),n(`td`,null,`Move Bottom`)]),n(`tr`,null,[n(`td`,null,`aria.moveToTarget`),n(`td`,null,`Move to Target`)]),n(`tr`,null,[n(`td`,null,`aria.moveToSource`),n(`td`,null,`Move to Source`)]),n(`tr`,null,[n(`td`,null,`aria.moveAllToTarget`),n(`td`,null,`Move All to Target`)]),n(`tr`,null,[n(`td`,null,`aria.moveAllToSource`),n(`td`,null,`Move All to Source`)]),n(`tr`,null,[n(`td`,null,`aria.pageLabel`),n(`td`,null,`Page {page}`)]),n(`tr`,null,[n(`td`,null,`aria.firstPageLabel`),n(`td`,null,`First Page`)]),n(`tr`,null,[n(`td`,null,`aria.lastPageLabel`),n(`td`,null,`Last Page`)]),n(`tr`,null,[n(`td`,null,`aria.nextPageLabel`),n(`td`,null,`Next Page`)]),n(`tr`,null,[n(`td`,null,`aria.prevPageLabel`),n(`td`,null,`Previous Page`)]),n(`tr`,null,[n(`td`,null,`aria.rowsPerPageLabel`),n(`td`,null,`Rows per page`)]),n(`tr`,null,[n(`td`,null,`aria.jumpToPageDropdownLabel`),n(`td`,null,`Jump to Page Dropdown`)]),n(`tr`,null,[n(`td`,null,`aria.jumpToPageInputLabel`),n(`td`,null,`Jump to Page Input`)]),n(`tr`,null,[n(`td`,null,`aria.selectRow`),n(`td`,null,`Row Selected`)]),n(`tr`,null,[n(`td`,null,`aria.unselectRow`),n(`td`,null,`Row Unselected`)]),n(`tr`,null,[n(`td`,null,`aria.expandRow`),n(`td`,null,`Row Expanded`)]),n(`tr`,null,[n(`td`,null,`aria.collapseRow`),n(`td`,null,`Row Collapsed`)]),n(`tr`,null,[n(`td`,null,`aria.showFilterMenu`),n(`td`,null,`Show Filter Menu`)]),n(`tr`,null,[n(`td`,null,`aria.hideFilterMenu`),n(`td`,null,`Hide Filter Menu`)]),n(`tr`,null,[n(`td`,null,`aria.filterOperator`),n(`td`,null,`Filter Operator`)]),n(`tr`,null,[n(`td`,null,`aria.filterConstraint`),n(`td`,null,`Filter Constraint`)]),n(`tr`,null,[n(`td`,null,`aria.editRow`),n(`td`,null,`Row Edit`)]),n(`tr`,null,[n(`td`,null,`aria.saveEdit`),n(`td`,null,`Save Edit`)]),n(`tr`,null,[n(`td`,null,`aria.cancelEdit`),n(`td`,null,`Cancel Edit`)]),n(`tr`,null,[n(`td`,null,`aria.listView`),n(`td`,null,`List View`)]),n(`tr`,null,[n(`td`,null,`aria.gridView`),n(`td`,null,`Grid View`)]),n(`tr`,null,[n(`td`,null,`aria.slide`),n(`td`,null,`Slide`)]),n(`tr`,null,[n(`td`,null,`aria.slideNumber`),n(`td`,null,`{slideNumber}`)]),n(`tr`,null,[n(`td`,null,`aria.zoomImage`),n(`td`,null,`Zoom Image`)]),n(`tr`,null,[n(`td`,null,`aria.zoomIn`),n(`td`,null,`Zoom In`)]),n(`tr`,null,[n(`td`,null,`aria.zoomOut`),n(`td`,null,`Zoom Out`)]),n(`tr`,null,[n(`td`,null,`aria.rotateRight`),n(`td`,null,`Rotate Right`)]),n(`tr`,null,[n(`td`,null,`aria.rotateLeft`),n(`td`,null,`Rotate Left`)])])])],-1)]]),_:1},16)}var J=c(K,[[`render`,q]]),Y={};function X(e,t){return d(),o(h,u(i(e.$attrs)),{default:p(()=>[...t[0]||=[n(`p`,null,[r(` Ready to use settings for locales are available at the community supported `),n(`a`,{href:`https://github.com/primefaces/primelocale`},`PrimeLocale`),r(` repository. We'd appreciate if you could contribute to this repository with pull requests and share it with the rest of the community. `)],-1)]]),_:1},16)}var Z=c(Y,[[`render`,X]]),Q={data(){return{code1:{basic:`
app.use(PrimeVue, {
    locale: {
        accept: 'Aceptar',
        reject: 'Rechazar',
        //...
    }
});
`},code2:{basic:`
import { defineComponent, onMounted } from "vue";
import { usePrimeVue } from "@wawjs/vue-prime/config";

export default defineComponent({
    setup() {
        const changeToSpanish = () => {
            const primevue = usePrimeVue();
            primevue.config.locale.accept = "Aceptar";
            primevue.config.locale.reject = "Rechazar";
        }

        onMounted(() => {
            changeToSpanish();
        })
    }
});
`}}}};function ne(e,t,r,a,c,l){return d(),o(h,u(i(e.$attrs)),{default:p(()=>[t[0]||=n(`p`,null,`Second parameter of the use function can be used to initiate the locale during PrimeVue installation.`,-1),s(_,{code:c.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),t[1]||=n(`p`,null,`The locale configuration is reactive so that any changes are instantly reflected in the UI. Suppose you are doing a multi language application and need to change the language dynamically.`,-1),s(_,{code:c.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var re=c(Q,[[`render`,ne]]),ie={components:{DocCopyMarkdown:e},data(){return{docs:[{id:`import`,label:`Import`,component:S},{id:`theme`,label:`Theme`,component:L},{id:`unstyled`,label:`Unstyled`,component:z},{id:`pt`,label:`Pass Through`,component:O},{id:`ptoptions`,label:`Pass Through Options`,component:j},{id:`ripple`,label:`Ripple`,component:P},{id:`inputvariant`,label:`InputVariant`,component:T},{id:`zindex`,label:`ZIndex`,component:H},{id:`csp`,label:`CSP`,children:[{id:`nonce`,label:`Nonce`,component:G}]},{id:`locale`,label:`Locale`,children:[{id:`setlocale`,label:`Set Locale`,component:re},{id:`repository`,label:`Repository`,component:Z},{id:`localeapi`,label:`API`,component:J}]}]}}},ae={class:`doc`},oe={class:`doc-main`},$={class:`doc-intro`},se={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function ce(i,o,c,l,u,f){return d(),t(a,null,[s(y,null,{default:p(()=>[s(v,null,{default:p(()=>[...o[0]||=[r(`Configuration - PrimeVue`,-1)]]),_:1}),s(ee,{name:`description`,content:`Application wide configuration for PrimeVue.`})]),_:1}),n(`div`,ae,[n(`div`,oe,[n(`div`,$,[n(`div`,se,[o[1]||=n(`div`,{class:`flex-1`},[n(`h1`,null,`Configuration`),n(`p`,null,`Application wide configuration for PrimeVue.`)],-1),s(e,{docType:`page`,class:`flex-shrink-0`})])]),s(m,{docs:u.docs},null,8,[`docs`])]),s(g,{docs:u.docs},null,8,[`docs`])])],64)}var le=c(ie,[[`render`,ce]]);export{le as default};