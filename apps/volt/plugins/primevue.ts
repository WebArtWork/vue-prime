import AnimateOnScroll from '@wawjs/vue-prime/animateonscroll';
import PrimeVue from '@wawjs/vue-prime/config';
import ConfirmationService from '@wawjs/vue-prime/confirmationservice';
import StyleClass from '@wawjs/vue-prime/styleclass';
import ToastService from '@wawjs/vue-prime/toastservice';

export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.vueApp.use(PrimeVue, {
        unstyled: true
    });
    nuxtApp.vueApp.directive('styleclass', StyleClass);
    nuxtApp.vueApp.directive('animateonscroll', AnimateOnScroll);
    nuxtApp.vueApp.use(ToastService);
    nuxtApp.vueApp.use(ConfirmationService);
});
