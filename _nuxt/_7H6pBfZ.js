import{Nt as e,Q as t,R as n,d as r,p as i,r as a,u as o,v as s,w as c,y as l}from"./C0jfPRRZ.js";import{t as u}from"./BJe5RCUZ.js";import{t as d}from"./BDNMzG2s.js";import{n as f,r as p,t as m}from"./BGi-knRH.js";import{t as h}from"./BJ_cuMFF.js";import{n as g,r as _,t as v}from"./YJ0vMrr-.js";import{t as y}from"./DL-XYGXz.js";var b={data(){return{code:{basic:`
import PrimeVue from '@wawjs/vue-prime/config';
const app = createApp(App);

app.use(PrimeVue, { /* options */ });
`}}}};function x(r,u,d,f,p,m){let h=_,g=y;return n(),i(a,null,[l(h,e(c(r.$attrs)),{default:t(()=>[...u[0]||=[o(`p`,null,[s(`Configuration is managed by the `),o(`i`,null,`PrimeVue`),s(` instance imported from `),o(`i`,null,`primevue/config`),s(`.`)],-1)]]),_:1},16),l(g,{code:p.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var S=d(b,[[`render`,x]]),C={data(){return{code:{basic:`
import {createApp} from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, { inputVariant: "filled" });
`}}}};function w(r,u,d,f,p,m){let h=_,g=y;return n(),i(a,null,[l(h,e(c(r.$attrs)),{default:t(()=>[...u[0]||=[o(`p`,null,[s(` Input fields come in two styles, default is `),o(`i`,null,`outlined`),s(` with borders around the field whereas `),o(`i`,null,`filled`),s(` alternative adds a background color to the field. Applying `),o(`i`,null,`p-variant-filled`),s(` to an ancestor of an input enables the filled style. If you prefer to use filled inputs in the entire application, use a global container such as the document body or the application element to apply the style class. Note that in case you add it to the application element, components that are teleported to the document body such as Dialog will not be able to display filled inputs as they are not a descendant of the application root element in the DOM tree, to resolve this case set inputVariant to `),o(`i`,null,`filled`),s(` at PrimeVue configuration as well. `)],-1)]]),_:1},16),l(g,{code:p.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var T=d(C,[[`render`,w]]),E={data(){return{code:{basic:`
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
`}}}};function D(r,d,f,p,m,h){let g=u,v=_,b=y;return n(),i(a,null,[l(v,e(c(r.$attrs)),{default:t(()=>[o(`p`,null,[d[1]||=s(`Defines the shared pass through properties per component type. Visit the `,-1),l(g,{to:`/passthrough`},{default:t(()=>[...d[0]||=[s(`Pass Through Props`,-1)]]),_:1}),d[2]||=s(` documentation for more information.`,-1)])]),_:1},16),l(b,{code:m.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var O=d(E,[[`render`,D]]),k={data(){return{code:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, {
    ptOptions: {
        mergeSections: true,
        mergeProps: false
    }
});
`}}}};function A(r,u,d,f,p,m){let h=_,g=y;return n(),i(a,null,[l(h,e(c(r.$attrs)),{default:t(()=>[...u[0]||=[o(`p`,null,[s(` Used to configure the `),o(`i`,null,`ptOptions`),s(` properties of components and the `),o(`i`,null,`usePassThrough`),s(` method. The `),o(`i`,null,`mergeSections`),s(` defines whether the sections from the main configuration gets added and the `),o(`i`,null,`mergeProps`),s(` controls whether to override or merge the defined props. Defaults are `),o(`i`,null,`true`),s(` for `),o(`i`,null,`mergeSections`),s(` and `),o(`i`,null,`false`),s(` for `),o(`i`,null,`mergeProps`),s(`. `)],-1)]]),_:1},16),l(g,{code:p.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var j=d(k,[[`render`,A]]),M={data(){return{code:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, { ripple: true });
`}}}};function N(i,a,s,u,d,f){let p=y,m=_;return n(),r(m,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,`Ripple is an optional animation for the supported components such as buttons. It is disabled by default and needs to be enabled at your app's entry file (e.g. main.js) during the PrimeVue setup.`,-1),l(p,{code:d.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var P=d(M,[[`render`,N]]),F={data(){return{code:{basic:`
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
`}}}};function I(i,a,d,f,p,m){let h=u,g=y,v=_;return n(),r(v,e(c(i.$attrs)),{default:t(()=>[o(`p`,null,[a[1]||=s(`Style mode offers theming based on a design token based architecture. See the `,-1),l(h,{to:`/theming/styled`},{default:t(()=>[...a[0]||=[s(`styled mode`,-1)]]),_:1}),a[2]||=s(` documentation for details such as building your own theme.`,-1)]),l(g,{code:p.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var L=d(F,[[`render`,I]]),R={data(){return{code:{basic:`
import { createApp } from "vue";
import PrimeVue from "@wawjs/vue-prime/config";
const app = createApp(App);

app.use(PrimeVue, { unstyled: true });
`}}}};function z(i,a,d,f,p,m){let h=u,g=y,v=_;return n(),r(v,e(c(i.$attrs)),{default:t(()=>[o(`p`,null,[a[1]||=s(` Unstyled mode instructs the components not to add any built-in style classes so that they can be styled using custom css or libraries like Tailwind and Bootstrap. Visit `,-1),l(h,{to:`/theming/unstyled`},{default:t(()=>[...a[0]||=[s(`Unstyled mode`,-1)]]),_:1}),a[2]||=s(` documentation for more information. `,-1)]),l(g,{code:p.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var B=d(R,[[`render`,z]]),V={data(){return{code:{basic:`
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
`}}}};function ee(r,u,d,f,p,m){let h=_,g=y;return n(),i(a,null,[l(h,e(c(r.$attrs)),{default:t(()=>[...u[0]||=[o(`p`,null,[s(` ZIndexes are managed automatically to make sure layering of overlay components work seamlessly when combining multiple components. Still there may be cases where you'd like to configure the configure default values such as a custom layout where header section is fixed. In a case like this, dropdown needs to be displayed below the application header but a modal dialog should be displayed above. PrimeVue configuration offers the `),o(`i`,null,`zIndex`),s(` property to customize the default values for components categories. Default values are described below and can be customized when setting up PrimeVue. `)],-1)]]),_:1},16),l(g,{code:p.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var H=d(V,[[`render`,ee]]),U={data(){return{code1:{basic:`
app.use(PrimeVue, {
    csp: {
        nonce: '...'
    }
});
`}}}};function W(i,a,u,d,f,p){let m=y,h=_;return n(),r(h,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,[s(`The `),o(`a`,{href:`https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP`},`nonce`),s(` value to use on dynamically generated style elements in core.`)],-1),l(m,{code:f.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var G=d(U,[[`render`,W]]),K={};function q(i,a){let l=_;return n(),r(l,e(c(i.$attrs)),{default:t(()=>[...a[0]||=[o(`p`,null,[s(`Configuration is managed by the Locale API imported from `),o(`i`,null,`primevue/config`),s(`.`)],-1),o(`h3`,null,`Locale Options`,-1),o(`div`,{class:`doc-tablewrapper`},[o(`table`,{class:`doc-table`},[o(`thead`,null,[o(`tr`,null,[o(`th`,null,`Key`),o(`th`,null,`Value`)])]),o(`tbody`,null,[o(`tr`,null,[o(`td`,null,`startsWith`),o(`td`,null,`Starts with`)]),o(`tr`,null,[o(`td`,null,`contains`),o(`td`,null,`Contains`)]),o(`tr`,null,[o(`td`,null,`notContains`),o(`td`,null,`Not contains`)]),o(`tr`,null,[o(`td`,null,`endsWith`),o(`td`,null,`Ends with`)]),o(`tr`,null,[o(`td`,null,`equals`),o(`td`,null,`Equals`)]),o(`tr`,null,[o(`td`,null,`notEquals`),o(`td`,null,`Not equals`)]),o(`tr`,null,[o(`td`,null,`noFilter`),o(`td`,null,`No Filter`)]),o(`tr`,null,[o(`td`,null,`lt`),o(`td`,null,`Less than`)]),o(`tr`,null,[o(`td`,null,`lte`),o(`td`,null,`Less than or equal to`)]),o(`tr`,null,[o(`td`,null,`gt`),o(`td`,null,`Greater than`)]),o(`tr`,null,[o(`td`,null,`gte`),o(`td`,null,`Greater than or equal to`)]),o(`tr`,null,[o(`td`,null,`dateIs`),o(`td`,null,`Date is`)]),o(`tr`,null,[o(`td`,null,`dateIsNot`),o(`td`,null,`Date is not`)]),o(`tr`,null,[o(`td`,null,`dateBefore`),o(`td`,null,`Date is before`)]),o(`tr`,null,[o(`td`,null,`dateAfter`),o(`td`,null,`Date is after`)]),o(`tr`,null,[o(`td`,null,`clear`),o(`td`,null,`Clear`)]),o(`tr`,null,[o(`td`,null,`apply`),o(`td`,null,`Apply`)]),o(`tr`,null,[o(`td`,null,`matchAll`),o(`td`,null,`Match All`)]),o(`tr`,null,[o(`td`,null,`matchAny`),o(`td`,null,`Match Any`)]),o(`tr`,null,[o(`td`,null,`addRule`),o(`td`,null,`Add Rule`)]),o(`tr`,null,[o(`td`,null,`removeRule`),o(`td`,null,`Remove Rule`)]),o(`tr`,null,[o(`td`,null,`accept`),o(`td`,null,`Yes`)]),o(`tr`,null,[o(`td`,null,`reject`),o(`td`,null,`No`)]),o(`tr`,null,[o(`td`,null,`choose`),o(`td`,null,`Choose`)]),o(`tr`,null,[o(`td`,null,`upload`),o(`td`,null,`Upload`)]),o(`tr`,null,[o(`td`,null,`cancel`),o(`td`,null,`Cancel`)]),o(`tr`,null,[o(`td`,null,`completed`),o(`td`,null,`Completed`)]),o(`tr`,null,[o(`td`,null,`pending`),o(`td`,null,`Pending`)]),o(`tr`,null,[o(`td`,null,`fileSizeTypes`),o(`td`,null,`['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']`)]),o(`tr`,null,[o(`td`,null,`dayNames`),o(`td`,null,`['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'`)]),o(`tr`,null,[o(`td`,null,`dayNamesShort`),o(`td`,null,`['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'`)]),o(`tr`,null,[o(`td`,null,`dayNamesMin`),o(`td`,null,`['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'`)]),o(`tr`,null,[o(`td`,null,`monthNames`),o(`td`,null,`['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'`)]),o(`tr`,null,[o(`td`,null,`monthNamesShort`),o(`td`,null,`['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'`)]),o(`tr`,null,[o(`td`,null,`chooseYear`),o(`td`,null,`Choose Year`)]),o(`tr`,null,[o(`td`,null,`chooseMonth`),o(`td`,null,`Choose Month`)]),o(`tr`,null,[o(`td`,null,`chooseDate`),o(`td`,null,`Choose Date`)]),o(`tr`,null,[o(`td`,null,`prevDecade`),o(`td`,null,`Previous Decade`)]),o(`tr`,null,[o(`td`,null,`nextDecade`),o(`td`,null,`Next Decade`)]),o(`tr`,null,[o(`td`,null,`prevYear`),o(`td`,null,`Previous Year`)]),o(`tr`,null,[o(`td`,null,`nextYear`),o(`td`,null,`Next Year`)]),o(`tr`,null,[o(`td`,null,`prevMonth`),o(`td`,null,`Previous Month`)]),o(`tr`,null,[o(`td`,null,`nextMonth`),o(`td`,null,`Next Month`)]),o(`tr`,null,[o(`td`,null,`prevHour`),o(`td`,null,`Previous Hour`)]),o(`tr`,null,[o(`td`,null,`nextHour`),o(`td`,null,`Next Hour`)]),o(`tr`,null,[o(`td`,null,`prevMinute`),o(`td`,null,`Previous Minute`)]),o(`tr`,null,[o(`td`,null,`nextMinute`),o(`td`,null,`Next Minute`)]),o(`tr`,null,[o(`td`,null,`prevSecond`),o(`td`,null,`Previous Second`)]),o(`tr`,null,[o(`td`,null,`nextSecond`),o(`td`,null,`Next Second`)]),o(`tr`,null,[o(`td`,null,`am`),o(`td`,null,`am`)]),o(`tr`,null,[o(`td`,null,`pm`),o(`td`,null,`pm`)]),o(`tr`,null,[o(`td`,null,`today`),o(`td`,null,`Today`)]),o(`tr`,null,[o(`td`,null,`weekHeader`),o(`td`,null,`Wk`)]),o(`tr`,null,[o(`td`,null,`firstDayOfWeek`),o(`td`,null,`0`)]),o(`tr`,null,[o(`td`,null,`showMonthAfterYear`),o(`td`,null,`false`)]),o(`tr`,null,[o(`td`,null,`dateFormat`),o(`td`,null,`mm/dd/yy`)]),o(`tr`,null,[o(`td`,null,`weak`),o(`td`,null,`Weak`)]),o(`tr`,null,[o(`td`,null,`medium`),o(`td`,null,`Medium`)]),o(`tr`,null,[o(`td`,null,`strong`),o(`td`,null,`Strong`)]),o(`tr`,null,[o(`td`,null,`passwordPrompt`),o(`td`,null,`Enter a password`)]),o(`tr`,null,[o(`td`,null,`searchMessage`),o(`td`,null,`{0} results are available`)]),o(`tr`,null,[o(`td`,null,`selectionMessage`),o(`td`,null,`{0} items selected`)]),o(`tr`,null,[o(`td`,null,`emptySelectionMessage`),o(`td`,null,`No selected item`)]),o(`tr`,null,[o(`td`,null,`emptySearchMessage`),o(`td`,null,`No results found`)]),o(`tr`,null,[o(`td`,null,`fileChosenMessage`),o(`td`,null,`{0} files`)]),o(`tr`,null,[o(`td`,null,`noFileChosenMessage`),o(`td`,null,`No file chosen`)]),o(`tr`,null,[o(`td`,null,`emptyMessage`),o(`td`,null,`No available options`)]),o(`tr`,null,[o(`td`,null,`aria.trueLabel`),o(`td`,null,`True`)]),o(`tr`,null,[o(`td`,null,`aria.falseLabel`),o(`td`,null,`False`)]),o(`tr`,null,[o(`td`,null,`aria.nullLabel`),o(`td`,null,`Not Selected`)]),o(`tr`,null,[o(`td`,null,`aria.star`),o(`td`,null,`1 star`)]),o(`tr`,null,[o(`td`,null,`aria.stars`),o(`td`,null,`{star} stars`)]),o(`tr`,null,[o(`td`,null,`aria.selectAll`),o(`td`,null,`All items selected`)]),o(`tr`,null,[o(`td`,null,`aria.unselectAll`),o(`td`,null,`All items unselected`)]),o(`tr`,null,[o(`td`,null,`aria.close`),o(`td`,null,`Close`)]),o(`tr`,null,[o(`td`,null,`aria.previous`),o(`td`,null,`Previous`)]),o(`tr`,null,[o(`td`,null,`aria.next`),o(`td`,null,`Next`)]),o(`tr`,null,[o(`td`,null,`aria.navigation`),o(`td`,null,`Navigation`)]),o(`tr`,null,[o(`td`,null,`aria.scrollTop`),o(`td`,null,`Scroll Top`)]),o(`tr`,null,[o(`td`,null,`aria.moveTop`),o(`td`,null,`Move Top`)]),o(`tr`,null,[o(`td`,null,`aria.moveUp`),o(`td`,null,`Move Up`)]),o(`tr`,null,[o(`td`,null,`aria.moveDown`),o(`td`,null,`Move Down`)]),o(`tr`,null,[o(`td`,null,`aria.moveBottom`),o(`td`,null,`Move Bottom`)]),o(`tr`,null,[o(`td`,null,`aria.moveToTarget`),o(`td`,null,`Move to Target`)]),o(`tr`,null,[o(`td`,null,`aria.moveToSource`),o(`td`,null,`Move to Source`)]),o(`tr`,null,[o(`td`,null,`aria.moveAllToTarget`),o(`td`,null,`Move All to Target`)]),o(`tr`,null,[o(`td`,null,`aria.moveAllToSource`),o(`td`,null,`Move All to Source`)]),o(`tr`,null,[o(`td`,null,`aria.pageLabel`),o(`td`,null,`Page {page}`)]),o(`tr`,null,[o(`td`,null,`aria.firstPageLabel`),o(`td`,null,`First Page`)]),o(`tr`,null,[o(`td`,null,`aria.lastPageLabel`),o(`td`,null,`Last Page`)]),o(`tr`,null,[o(`td`,null,`aria.nextPageLabel`),o(`td`,null,`Next Page`)]),o(`tr`,null,[o(`td`,null,`aria.prevPageLabel`),o(`td`,null,`Previous Page`)]),o(`tr`,null,[o(`td`,null,`aria.rowsPerPageLabel`),o(`td`,null,`Rows per page`)]),o(`tr`,null,[o(`td`,null,`aria.jumpToPageDropdownLabel`),o(`td`,null,`Jump to Page Dropdown`)]),o(`tr`,null,[o(`td`,null,`aria.jumpToPageInputLabel`),o(`td`,null,`Jump to Page Input`)]),o(`tr`,null,[o(`td`,null,`aria.selectRow`),o(`td`,null,`Row Selected`)]),o(`tr`,null,[o(`td`,null,`aria.unselectRow`),o(`td`,null,`Row Unselected`)]),o(`tr`,null,[o(`td`,null,`aria.expandRow`),o(`td`,null,`Row Expanded`)]),o(`tr`,null,[o(`td`,null,`aria.collapseRow`),o(`td`,null,`Row Collapsed`)]),o(`tr`,null,[o(`td`,null,`aria.showFilterMenu`),o(`td`,null,`Show Filter Menu`)]),o(`tr`,null,[o(`td`,null,`aria.hideFilterMenu`),o(`td`,null,`Hide Filter Menu`)]),o(`tr`,null,[o(`td`,null,`aria.filterOperator`),o(`td`,null,`Filter Operator`)]),o(`tr`,null,[o(`td`,null,`aria.filterConstraint`),o(`td`,null,`Filter Constraint`)]),o(`tr`,null,[o(`td`,null,`aria.editRow`),o(`td`,null,`Row Edit`)]),o(`tr`,null,[o(`td`,null,`aria.saveEdit`),o(`td`,null,`Save Edit`)]),o(`tr`,null,[o(`td`,null,`aria.cancelEdit`),o(`td`,null,`Cancel Edit`)]),o(`tr`,null,[o(`td`,null,`aria.listView`),o(`td`,null,`List View`)]),o(`tr`,null,[o(`td`,null,`aria.gridView`),o(`td`,null,`Grid View`)]),o(`tr`,null,[o(`td`,null,`aria.slide`),o(`td`,null,`Slide`)]),o(`tr`,null,[o(`td`,null,`aria.slideNumber`),o(`td`,null,`{slideNumber}`)]),o(`tr`,null,[o(`td`,null,`aria.zoomImage`),o(`td`,null,`Zoom Image`)]),o(`tr`,null,[o(`td`,null,`aria.zoomIn`),o(`td`,null,`Zoom In`)]),o(`tr`,null,[o(`td`,null,`aria.zoomOut`),o(`td`,null,`Zoom Out`)]),o(`tr`,null,[o(`td`,null,`aria.rotateRight`),o(`td`,null,`Rotate Right`)]),o(`tr`,null,[o(`td`,null,`aria.rotateLeft`),o(`td`,null,`Rotate Left`)])])])],-1)]]),_:1},16)}var J=d(K,[[`render`,q]]),Y={};function X(i,a){let l=_;return n(),r(l,e(c(i.$attrs)),{default:t(()=>[...a[0]||=[o(`p`,null,[s(` Ready to use settings for locales are available at the community supported `),o(`a`,{href:`https://github.com/primefaces/primelocale`},`PrimeLocale`),s(` repository. We'd appreciate if you could contribute to this repository with pull requests and share it with the rest of the community. `)],-1)]]),_:1},16)}var Z=d(Y,[[`render`,X]]),Q={data(){return{code1:{basic:`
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
`}}}};function $(i,a,s,u,d,f){let p=y,m=_;return n(),r(m,e(c(i.$attrs)),{default:t(()=>[a[0]||=o(`p`,null,`Second parameter of the use function can be used to initiate the locale during PrimeVue installation.`,-1),l(p,{code:d.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),a[1]||=o(`p`,null,`The locale configuration is reactive so that any changes are instantly reflected in the UI. Suppose you are doing a multi language application and need to change the language dynamically.`,-1),l(p,{code:d.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var te=d(Q,[[`render`,$]]),ne={components:{DocCopyMarkdown:h},data(){return{docs:[{id:`import`,label:`Import`,component:S},{id:`theme`,label:`Theme`,component:L},{id:`unstyled`,label:`Unstyled`,component:B},{id:`pt`,label:`Pass Through`,component:O},{id:`ptoptions`,label:`Pass Through Options`,component:j},{id:`ripple`,label:`Ripple`,component:P},{id:`inputvariant`,label:`InputVariant`,component:T},{id:`zindex`,label:`ZIndex`,component:H},{id:`csp`,label:`CSP`,children:[{id:`nonce`,label:`Nonce`,component:G}]},{id:`locale`,label:`Locale`,children:[{id:`setlocale`,label:`Set Locale`,component:te},{id:`repository`,label:`Repository`,component:Z},{id:`localeapi`,label:`API`,component:J}]}]}}},re={class:`doc`},ie={class:`doc-main`},ae={class:`doc-intro`},oe={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function se(e,r,c,u,d,_){let y=p,b=f,x=m,S=h,C=g,w=v;return n(),i(a,null,[l(x,null,{default:t(()=>[l(y,null,{default:t(()=>[...r[0]||=[s(`Configuration - PrimeVue`,-1)]]),_:1}),l(b,{name:`description`,content:`Application wide configuration for PrimeVue.`})]),_:1}),o(`div`,re,[o(`div`,ie,[o(`div`,ae,[o(`div`,oe,[r[1]||=o(`div`,{class:`flex-1`},[o(`h1`,null,`Configuration`),o(`p`,null,`Application wide configuration for PrimeVue.`)],-1),l(S,{docType:`page`,class:`flex-shrink-0`})])]),l(C,{docs:d.docs},null,8,[`docs`])]),l(w,{docs:d.docs},null,8,[`docs`])])],64)}var ce=d(ne,[[`render`,se]]);export{ce as default};