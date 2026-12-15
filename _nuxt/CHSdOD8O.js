//# allFunctionsCalledOnLoad
import{Ar as e,Gn as t,Hn as n,Jn as r,Nr as i,Qn as a,Rn as o,Un as s,Wn as c,Yn as l,_ as u,dr as d,hn as f,jr as p,lr as m,nr as h,pn as g,r as _,t as v,yr as y}from"#entry";import{n as b,r as x,t as S}from"./B8afjFUy.js";import{t as C}from"./BM1v0mis.js";import{t as w}from"./DOkw7HVA.js";import{t as ee}from"./BC4bStK4.js";import{t as T}from"./m0HD7MtZ.js";import{r as E,t as te}from"./CX0eGGVu.js";import{n as D,r as O,t as k}from"./BVho7Rb6.js";import{t as A}from"./DPxNq1LU.js";import{t as j}from"./D16u7m1l.js";var M={};function N(e,t){return m(),s(x,h({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:y(()=>[t[3]||=n(`h3`,null,`Screen Reader`,-1),t[4]||=n(`p`,null,[r(`FileUpload uses a hidden native `),n(`i`,null,`input`),r(` element with `),n(`i`,null,`type="file"`),r(` for screen readers.`)],-1),t[5]||=n(`h3`,null,`Keyboard Support`,-1),n(`p`,null,[t[1]||=r(`Interactive elements of the uploader are buttons, visit the `,-1),f(g,{to:`/button/#accessibility`},{default:y(()=>[...t[0]||=[r(`Button`,-1)]]),_:1}),t[2]||=r(` accessibility section for more information.`,-1)])]),_:1},16)}var P=u(M,[[`render`,N]]),F={data(){return{code:{basic:`
<FileUpload name="demo[]" url="/api/upload" @upload="onAdvancedUpload($event)" :multiple="true" accept="image/*" :maxFileSize="1000000">
    <template #empty>
        <span>Drag and drop files to here to upload.</span>
    </template>
</FileUpload>
`,options:`
<template>
    <div class="card">
        <Toast />
        <FileUpload name="demo[]" url="/api/upload" @upload="onAdvancedUpload($event)" :multiple="true" accept="image/*" :maxFileSize="1000000">
            <template #empty>
                <span>Drag and drop files to here to upload.</span>
            </template>
        </FileUpload>
    </div>
</template>

<script>
export default {
    methods: {
        onAdvancedUpload() {
            this.$toast.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Toast />
        <FileUpload name="demo[]" url="/api/upload" @upload="onAdvancedUpload($event)" :multiple="true" accept="image/*" :maxFileSize="1000000">
            <template #empty>
                <span>Drag and drop files to here to upload.</span>
            </template>
        </FileUpload>
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const onAdvancedUpload = () => {
    toast.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
};
<\/script>
`}}},methods:{onAdvancedUpload(){this.$toast.add({severity:`info`,summary:`Success`,detail:`File Uploaded`,life:3e3})}}},I={class:`card`};function L(e,r,i,s,c,u){return m(),t(o,null,[l(x,p(a(e.$attrs)),{default:y(()=>[...r[1]||=[n(`p`,null,`Advanced uploader provides dragdrop support, multi file uploads, auto uploading, progress tracking and validations.`,-1)]]),_:1},16),n(`div`,I,[l(C,{name:`demo[]`,url:`/api/upload`,onUpload:r[0]||=e=>u.onAdvancedUpload(e),multiple:!0,accept:`image/*`,maxFileSize:1e6},{empty:y(()=>[...r[2]||=[n(`span`,null,`Drag and drop files to here to upload.`,-1)]]),_:1})]),l(w,{code:c.code},null,8,[`code`])],64)}var R=u(F,[[`render`,L]]),z={data(){return{code:{basic:`
<FileUpload mode="basic" name="demo[]" url="/api/upload" accept="image/*" :maxFileSize="1000000" @upload="onUpload" :auto="true" chooseLabel="Browse" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <FileUpload mode="basic" name="demo[]" url="/api/upload" accept="image/*" :maxFileSize="1000000" @upload="onUpload" :auto="true" chooseLabel="Browse" />
    </div>
</template>

<script>
export default {
    methods: {
        onUpload() {
            this.$toast.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Toast />
        <FileUpload mode="basic" name="demo[]" url="/api/upload" accept="image/*" :maxFileSize="1000000" @upload="onUpload" :auto="true" chooseLabel="Browse" />
    </div>
</template>

<script setup>
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();

const onUpload = () => {
    toast.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
};
<\/script>
`}}},methods:{onUpload(){this.$toast.add({severity:`info`,summary:`Success`,detail:`File Uploaded`,life:3e3})}}},B={class:`card flex justify-center`};function V(e,i,s,c,u,d){return m(),t(o,null,[l(x,p(a(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,[r(`When `),n(`i`,null,`auto`),r(` property is enabled, a file gets uploaded instantly after selection.`)],-1)]]),_:1},16),n(`div`,B,[l(C,{mode:`basic`,name:`demo[]`,url:`/api/upload`,accept:`image/*`,maxFileSize:1e6,onUpload:d.onUpload,auto:!0,chooseLabel:`Browse`},null,8,[`onUpload`])]),l(w,{code:u.code},null,8,[`code`])],64)}var H=u(z,[[`render`,V]]),U={data(){return{code:{basic:`
<FileUpload ref="fileupload" mode="basic" name="demo[]" url="/api/upload" accept="image/*" :maxFileSize="1000000" @upload="onUpload" />
<Button label="Upload" @click="upload" severity="secondary" />
`,options:`
<template>
    <Toast />
    <div class="card flex flex-wrap gap-6 items-center justify-between">
        <FileUpload ref="fileupload" mode="basic" name="demo[]" url="/api/upload" accept="image/*" :maxFileSize="1000000" @upload="onUpload" />
        <Button label="Upload" @click="upload" severity="secondary" />
    </div>
</template>

<script>
export default {
    methods: {
        upload() {
            this.$refs.fileupload.upload();
        },
        onUpload() {
            this.$toast.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
        }
    }
};
<\/script>
`,composition:`
<template>
    <Toast />
    <div class="card flex flex-wrap gap-6 items-center justify-between">
        <FileUpload ref="fileupload" mode="basic" name="demo[]" url="/api/upload" accept="image/*" :maxFileSize="1000000" @upload="onUpload" />
        <Button label="Upload" @click="upload" severity="secondary" />
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { useToast } from "@wawjs/vue-prime/usetoast";
const toast = useToast();
const fileupload = ref();

const upload = () => {
    fileupload.value.upload();
};

const onUpload = () => {
    toast.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
};
<\/script>
`}}},methods:{upload(){this.$refs.fileupload.upload()},onUpload(){this.$toast.add({severity:`info`,summary:`Success`,detail:`File Uploaded`,life:3e3})}}},W={class:`card flex flex-wrap gap-6 items-center justify-between`};function G(e,i,s,c,u,d){return m(),t(o,null,[l(x,p(a(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,[r(`FileUpload basic `),n(`i`,null,`mode`),r(` provides a simpler UI as an alternative to default advanced mode.`)],-1)]]),_:1},16),n(`div`,W,[l(C,{ref:`fileupload`,mode:`basic`,name:`demo[]`,url:`/api/upload`,accept:`image/*`,maxFileSize:1e6,onUpload:d.onUpload},null,8,[`onUpload`]),l(v,{label:`Upload`,onClick:d.upload,severity:`secondary`},null,8,[`onClick`])]),l(w,{code:u.code},null,8,[`code`])],64)}var K=u(U,[[`render`,G]]),q={data(){return{src:null,code:{basic:`
<FileUpload mode="basic" @select="onFileSelect" customUpload auto severity="secondary" class="p-button-outlined" />
<img v-if="src" :src="src" alt="Image" class="shadow-md rounded-xl w-full sm:w-64" style="filter: grayscale(100%)" />
`,options:`
<template>
    <div class="card flex flex-col items-center gap-6">
        <FileUpload mode="basic" @select="onFileSelect" customUpload auto severity="secondary" class="p-button-outlined" />
        <img v-if="src" :src="src" alt="Image" class="shadow-md rounded-xl w-full sm:w-64" style="filter: grayscale(100%)" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            src: null
        }
    },
    methods: {
        onFileSelect(event) {
            const file = event.files[0];
            const reader = new FileReader();

            reader.onload = async (e) => {
                this.src = e.target.result;
            };

            reader.readAsDataURL(file);
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex flex-col items-center gap-6">
        <FileUpload mode="basic" @select="onFileSelect" customUpload auto severity="secondary" class="p-button-outlined" />
        <img v-if="src" :src="src" alt="Image" class="shadow-md rounded-xl w-full sm:w-64" style="filter: grayscale(100%)" />
    </div>
</template>

<script setup>
import { ref } from "vue";

const src = ref(null);

function onFileSelect(event) {
    const file = event.files[0];
    const reader = new FileReader();

    reader.onload = async (e) => {
        src.value = e.target.result;
    };

    reader.readAsDataURL(file);
}
<\/script>
`}}},methods:{onFileSelect(e){let t=e.files[0],n=new FileReader;n.onload=async e=>{this.src=e.target.result},n.readAsDataURL(t)}}},J={class:`card flex flex-col items-center gap-6`},Y=[`src`];function X(e,i,s,u,d,f){return m(),t(o,null,[l(x,p(a(e.$attrs)),{default:y(()=>[...i[0]||=[n(`p`,null,[r(`Uploading implementation can be overridden by enabling `),n(`i`,null,`customUpload`),r(` property. This sample, displays the image on the client side with a grayscale filter.`)],-1)]]),_:1},16),n(`div`,J,[l(C,{mode:`basic`,onSelect:f.onFileSelect,customUpload:``,auto:``,severity:`secondary`,class:`p-button-outlined`},null,8,[`onSelect`]),d.src?(m(),t(`img`,{key:0,src:d.src,alt:`Image`,class:`shadow-md rounded-xl w-full sm:w-64`,style:{filter:`grayscale(100%)`}},null,8,Y)):c(``,!0)]),l(w,{code:d.code},null,8,[`code`])],64)}var Z=u(q,[[`render`,X]]),Q={data(){return{code:{basic:`
import FileUpload from '@wawjs/vue-prime/fileupload';
`}}}};function ne(e,n,r,i,s,c){return m(),t(o,null,[l(x,p(a(e.$attrs)),null,16),l(w,{code:s.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var re=u(Q,[[`render`,ne]]),ie={data(){return{files:[],totalSize:0,totalSizePercent:0,code:{basic:`
<FileUpload name="demo[]" url="/api/upload" @upload="onTemplatedUpload($event)" :multiple="true" accept="image/*" :maxFileSize="1000000" @select="onSelectedFiles">
    <template #header="{ chooseCallback, uploadCallback, clearCallback, files }">
        <div class="flex flex-wrap justify-between items-center flex-1 gap-4">
            <div class="flex gap-2">
                <Button @click="chooseCallback()" icon="pi pi-images" rounded variant="outlined" severity="secondary"></Button>
                <Button @click="uploadEvent(uploadCallback)" icon="pi pi-cloud-upload" rounded variant="outlined" severity="success" :disabled="!files || files.length === 0"></Button>
                <Button @click="clearCallback()" icon="pi pi-times" rounded variant="outlined" severity="danger" :disabled="!files || files.length === 0"></Button>
            </div>
            <ProgressBar :value="totalSizePercent" :showValue="false" class="md:w-20rem h-1 w-full md:ml-auto">
                <span class="whitespace-nowrap">{{ totalSize }}B / 1Mb</span>
            </ProgressBar>
        </div>
    </template>
    <template #content="{ files, uploadedFiles, removeUploadedFileCallback, removeFileCallback, messages }">
        <div class="flex flex-col gap-8 pt-4">
            <Message v-for="message of messages" :key="message" :class="{ 'mb-8': !files.length && !uploadedFiles.length}" severity="error">
                {{ message }}
            </Message>

            <div v-if="files.length > 0">
                <h5>Pending</h5>
                <div class="flex flex-wrap gap-4">
                    <div v-for="(file, index) of files" :key="file.name + file.type + file.size" class="p-8 rounded-border flex flex-col border border-surface items-center gap-4">
                        <div>
                            <img role="presentation" :alt="file.name" :src="file.objectURL" width="100" height="50" />
                        </div>
                        <span class="font-semibold text-ellipsis max-w-60 whitespace-nowrap overflow-hidden">{{ file.name }}</span>
                        <div>{{ formatSize(file.size) }}</div>
                        <Badge value="Pending" severity="warn" />
                        <Button icon="pi pi-times" @click="onRemoveTemplatingFile(file, removeFileCallback, index)" variant="outlined" rounded severity="danger" />
                    </div>
                </div>
            </div>

            <div v-if="uploadedFiles.length > 0">
                <h5>Completed</h5>
                <div class="flex flex-wrap gap-4">
                    <div v-for="(file, index) of uploadedFiles" :key="file.name + file.type + file.size" class="p-8 rounded-border flex flex-col border border-surface items-center gap-4">
                        <div>
                            <img role="presentation" :alt="file.name" :src="file.objectURL" width="100" height="50" />
                        </div>
                        <span class="font-semibold text-ellipsis max-w-60 whitespace-nowrap overflow-hidden">{{ file.name }}</span>
                        <div>{{ formatSize(file.size) }}</div>
                        <Badge value="Completed" class="mt-4" severity="success" />
                        <Button icon="pi pi-times" @click="removeUploadedFileCallback(index)" variant="outlined" rounded severity="danger" />
                    </div>
                </div>
            </div>
        </div>
    </template>
    <template #empty>
        <div class="flex items-center justify-center flex-col">
            <i class="pi pi-cloud-upload !border-2 !rounded-full !p-8 !text-4xl !text-muted-color" />
            <p class="mt-6 mb-0">Drag and drop files to here to upload.</p>
        </div>
    </template>
</FileUpload>
`,options:`
<template>
    <div class="card">
        <Toast />
        <FileUpload name="demo[]" url="/api/upload" @upload="onTemplatedUpload($event)" :multiple="true" accept="image/*" :maxFileSize="1000000" @select="onSelectedFiles">
            <template #header="{ chooseCallback, uploadCallback, clearCallback, files }">
                <div class="flex flex-wrap justify-between items-center flex-1 gap-4">
                    <div class="flex gap-2">
                        <Button @click="chooseCallback()" icon="pi pi-images" rounded variant="outlined" severity="secondary"></Button>
                        <Button @click="uploadEvent(uploadCallback)" icon="pi pi-cloud-upload" rounded variant="outlined" severity="success" :disabled="!files || files.length === 0"></Button>
                        <Button @click="clearCallback()" icon="pi pi-times" rounded variant="outlined" severity="danger" :disabled="!files || files.length === 0"></Button>
                    </div>
                    <ProgressBar :value="totalSizePercent" :showValue="false" class="md:w-20rem h-1 w-full md:ml-auto">
                        <span class="whitespace-nowrap">{{ totalSize }}B / 1Mb</span>
                    </ProgressBar>
                </div>
            </template>
            <template #content="{ files, uploadedFiles, removeUploadedFileCallback, removeFileCallback, messages }">
                <div class="flex flex-col gap-8 pt-4">
                    <Message v-for="message of messages" :key="message" :class="{ 'mb-8': !files.length && !uploadedFiles.length}" severity="error">
                        {{ message }}
                    </Message>

                    <div v-if="files.length > 0">
                        <h5>Pending</h5>
                        <div class="flex flex-wrap gap-4">
                            <div v-for="(file, index) of files" :key="file.name + file.type + file.size" class="p-8 rounded-border flex flex-col border border-surface items-center gap-4">
                                <div>
                                    <img role="presentation" :alt="file.name" :src="file.objectURL" width="100" height="50" />
                                </div>
                                <span class="font-semibold text-ellipsis max-w-60 whitespace-nowrap overflow-hidden">{{ file.name }}</span>
                                <div>{{ formatSize(file.size) }}</div>
                                <Badge value="Pending" severity="warn" />
                                <Button icon="pi pi-times" @click="onRemoveTemplatingFile(file, removeFileCallback, index)" variant="outlined" rounded severity="danger" />
                            </div>
                        </div>
                    </div>

                    <div v-if="uploadedFiles.length > 0">
                        <h5>Completed</h5>
                        <div class="flex flex-wrap gap-4">
                            <div v-for="(file, index) of uploadedFiles" :key="file.name + file.type + file.size" class="p-8 rounded-border flex flex-col border border-surface items-center gap-4">
                                <div>
                                    <img role="presentation" :alt="file.name" :src="file.objectURL" width="100" height="50" />
                                </div>
                                <span class="font-semibold text-ellipsis max-w-60 whitespace-nowrap overflow-hidden">{{ file.name }}</span>
                                <div>{{ formatSize(file.size) }}</div>
                                <Badge value="Completed" class="mt-4" severity="success" />
                                <Button icon="pi pi-times" @click="removeUploadedFileCallback(index)" variant="outlined" rounded severity="danger" />
                            </div>
                        </div>
                    </div>
                </div>
            </template>
            <template #empty>
                <div class="flex items-center justify-center flex-col">
                    <i class="pi pi-cloud-upload !border-2 !rounded-full !p-8 !text-4xl !text-muted-color" />
                    <p class="mt-6 mb-0">Drag and drop files to here to upload.</p>
                </div>
            </template>
        </FileUpload>
    </div>
</template>

<script>
export default {
    data() {
        return {
            files: [],
            totalSize: 0,
            totalSizePercent: 0,
        };
    },
    methods: {
        onRemoveTemplatingFile(file, removeFileCallback, index) {
            removeFileCallback(index);
            this.totalSize -= parseInt(this.formatSize(file.size));
            this.totalSizePercent = this.totalSize / 10;
        },
        onClearTemplatingUpload(clear) {
            clear();
            this.totalSize = 0;
            this.totalSizePercent = 0;
        },
        onSelectedFiles(event) {
            this.files = event.files;
            this.files.forEach((file) => {
                this.totalSize += parseInt(this.formatSize(file.size));
            });
        },
        uploadEvent(callback) {
            this.totalSizePercent = this.totalSize / 10;
            callback();
        },
        onTemplatedUpload() {
            this.$toast.add({ severity: 'info', summary: 'Success', detail: 'File Uploaded', life: 3000 });
        },
        formatSize(bytes) {
            const k = 1024;
            const dm = 3;
            const sizes = this.$primevue.config.locale.fileSizeTypes;

            if (bytes === 0) {
                return \`0 \${sizes[0]}\`;
            }

            const i = Math.floor(Math.log(bytes) / Math.log(k));
            const formattedSize = parseFloat((bytes / Math.pow(k, i)).toFixed(dm));

            return \`\${formattedSize} \${sizes[i]}\`;
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Toast />
        <FileUpload name="demo[]" url="/api/upload" @upload="onTemplatedUpload($event)" :multiple="true" accept="image/*" :maxFileSize="1000000" @select="onSelectedFiles">
            <template #header="{ chooseCallback, uploadCallback, clearCallback, files }">
                <div class="flex flex-wrap justify-between items-center flex-1 gap-4">
                    <div class="flex gap-2">
                        <Button @click="chooseCallback()" icon="pi pi-images" rounded variant="outlined" severity="secondary"></Button>
                        <Button @click="uploadEvent(uploadCallback)" icon="pi pi-cloud-upload" rounded variant="outlined" severity="success" :disabled="!files || files.length === 0"></Button>
                        <Button @click="clearCallback()" icon="pi pi-times" rounded variant="outlined" severity="danger" :disabled="!files || files.length === 0"></Button>
                    </div>
                    <ProgressBar :value="totalSizePercent" :showValue="false" class="md:w-20rem h-1 w-full md:ml-auto">
                        <span class="whitespace-nowrap">{{ totalSize }}B / 1Mb</span>
                    </ProgressBar>
                </div>
            </template>
            <template #content="{ files, uploadedFiles, removeUploadedFileCallback, removeFileCallback }">
                <div class="flex flex-col gap-8 pt-4">
                    <div v-if="files.length > 0">
                        <h5>Pending</h5>
                        <div class="flex flex-wrap gap-4">
                            <div v-for="(file, index) of files" :key="file.name + file.type + file.size" class="p-8 rounded-border flex flex-col border border-surface items-center gap-4">
                                <div>
                                    <img role="presentation" :alt="file.name" :src="file.objectURL" width="100" height="50" />
                                </div>
                                <span class="font-semibold text-ellipsis max-w-60 whitespace-nowrap overflow-hidden">{{ file.name }}</span>
                                <div>{{ formatSize(file.size) }}</div>
                                <Badge value="Pending" severity="warn" />
                                <Button icon="pi pi-times" @click="onRemoveTemplatingFile(file, removeFileCallback, index)" variant="outlined" rounded severity="danger" />
                            </div>
                        </div>
                    </div>

                    <div v-if="uploadedFiles.length > 0">
                        <h5>Completed</h5>
                        <div class="flex flex-wrap gap-4">
                            <div v-for="(file, index) of uploadedFiles" :key="file.name + file.type + file.size" class="p-8 rounded-border flex flex-col border border-surface items-center gap-4">
                                <div>
                                    <img role="presentation" :alt="file.name" :src="file.objectURL" width="100" height="50" />
                                </div>
                                <span class="font-semibold text-ellipsis max-w-60 whitespace-nowrap overflow-hidden">{{ file.name }}</span>
                                <div>{{ formatSize(file.size) }}</div>
                                <Badge value="Completed" class="mt-4" severity="success" />
                                <Button icon="pi pi-times" @click="removeUploadedFileCallback(index)" variant="outlined" rounded severity="danger" />
                            </div>
                        </div>
                    </div>
                </div>
            </template>
            <template #empty>
                <div class="flex items-center justify-center flex-col">
                    <i class="pi pi-cloud-upload !border-2 !rounded-full !p-8 !text-4xl !text-muted-color" />
                    <p class="mt-6 mb-0">Drag and drop files to here to upload.</p>
                </div>
            </template>
        </FileUpload>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { usePrimeVue } from '@wawjs/vue-prime/config';
import { useToast } from "@wawjs/vue-prime/usetoast";

const $primevue = usePrimeVue();
const toast = useToast();

const totalSize = ref(0);
const totalSizePercent = ref(0);
const files = ref([]);

const onRemoveTemplatingFile = (file, removeFileCallback, index) => {
    removeFileCallback(index);
    totalSize.value -= parseInt(formatSize(file.size));
    totalSizePercent.value = totalSize.value / 10;
};

const onClearTemplatingUpload = (clear) => {
    clear();
    totalSize.value = 0;
    totalSizePercent.value = 0;
};

const onSelectedFiles = (event) => {
    files.value = event.files;
    files.value.forEach((file) => {
        totalSize.value += parseInt(formatSize(file.size));
    });
};

const uploadEvent = (callback) => {
    totalSizePercent.value = totalSize.value / 10;
    callback();
};

const onTemplatedUpload = () => {
    toast.add({ severity: "info", summary: "Success", detail: "File Uploaded", life: 3000 });
};

const formatSize = (bytes) => {
    const k = 1024;
    const dm = 3;
    const sizes = $primevue.config.locale.fileSizeTypes;

    if (bytes === 0) {
        return \`0 \${sizes[0]}\`;
    }

    const i = Math.floor(Math.log(bytes) / Math.log(k));
    const formattedSize = parseFloat((bytes / Math.pow(k, i)).toFixed(dm));

    return \`\${formattedSize} \${sizes[i]}\`;
};
<\/script>
`}}},methods:{onRemoveTemplatingFile(e,t,n){t(n),this.totalSize-=parseInt(this.formatSize(e.size)),this.totalSizePercent=this.totalSize/10},onClearTemplatingUpload(e){e(),this.totalSize=0,this.totalSizePercent=0},onSelectedFiles(e){this.files=e.files,this.files.forEach(e=>{this.totalSize+=parseInt(this.formatSize(e.size))}),this.totalSizePercent=this.totalSize/10},uploadEvent(e){e()},onTemplatedUpload(){this.$toast.add({severity:`info`,summary:`Success`,detail:`File Uploaded`,life:3e3})},formatSize(e){let t=1024,n=this.$primevue.config.locale.fileSizeTypes;if(e===0)return`0 ${n[0]}`;let r=Math.floor(Math.log(e)/Math.log(t));return`${parseFloat((e/t**r).toFixed(3))} ${n[r]}`}}},ae={class:`card`},oe={class:`flex flex-wrap justify-between items-center flex-1 gap-4`},se={class:`flex gap-2`},ce={class:`whitespace-nowrap`},le={class:`flex flex-col gap-8 pt-4`},ue={key:0},de={class:`flex flex-wrap gap-4`},fe=[`alt`,`src`],pe={class:`font-semibold text-ellipsis max-w-60 whitespace-nowrap overflow-hidden`},me={key:1},he={class:`flex flex-wrap gap-4`},ge=[`alt`,`src`],_e={class:`font-semibold text-ellipsis max-w-60 whitespace-nowrap overflow-hidden`};function ve(u,f,h,g,b,S){return m(),t(o,null,[l(x,p(a(u.$attrs)),{default:y(()=>[...f[1]||=[n(`p`,null,`Uploader UI can be customized with templating.`,-1)]]),_:1},16),n(`div`,ae,[l(C,{name:`demo[]`,url:`/api/upload`,onUpload:f[0]||=e=>S.onTemplatedUpload(e),multiple:!0,accept:`image/*`,maxFileSize:1e6,onSelect:S.onSelectedFiles},{header:y(({chooseCallback:e,uploadCallback:t,clearCallback:r,files:a})=>[n(`div`,oe,[n(`div`,se,[l(v,{onClick:t=>e(),icon:`pi pi-images`,rounded:``,variant:`outlined`,severity:`secondary`},null,8,[`onClick`]),l(v,{onClick:e=>S.uploadEvent(t),icon:`pi pi-cloud-upload`,rounded:``,variant:`outlined`,severity:`success`,disabled:!a||a.length===0},null,8,[`onClick`,`disabled`]),l(v,{onClick:e=>r(),icon:`pi pi-times`,rounded:``,variant:`outlined`,severity:`danger`,disabled:!a||a.length===0},null,8,[`onClick`,`disabled`])]),l(ee,{value:b.totalSizePercent,showValue:!1,class:`md:w-20rem h-1 w-full md:ml-auto`},{default:y(()=>[n(`span`,ce,i(b.totalSize)+`B / 1Mb`,1)]),_:1},8,[`value`])])]),content:y(({files:a,uploadedFiles:u,removeUploadedFileCallback:p,removeFileCallback:h,messages:g})=>[n(`div`,le,[(m(!0),t(o,null,d(g,t=>(m(),s(T,{key:t,class:e({"mb-8":!a.length&&!u.length}),severity:`error`},{default:y(()=>[r(i(t),1)]),_:2},1032,[`class`]))),128)),a.length>0?(m(),t(`div`,ue,[f[2]||=n(`h5`,null,`Pending`,-1),n(`div`,de,[(m(!0),t(o,null,d(a,(e,r)=>(m(),t(`div`,{key:e.name+e.type+e.size,class:`p-8 rounded-border flex flex-col border border-surface items-center gap-4`},[n(`div`,null,[n(`img`,{role:`presentation`,alt:e.name,src:e.objectURL,width:`100`,height:`50`},null,8,fe)]),n(`span`,pe,i(e.name),1),n(`div`,null,i(S.formatSize(e.size)),1),l(_,{value:`Pending`,severity:`warn`}),l(v,{icon:`pi pi-times`,onClick:t=>S.onRemoveTemplatingFile(e,h,r),variant:`outlined`,rounded:``,severity:`danger`},null,8,[`onClick`])]))),128))])])):c(``,!0),u.length>0?(m(),t(`div`,me,[f[3]||=n(`h5`,null,`Completed`,-1),n(`div`,he,[(m(!0),t(o,null,d(u,(e,r)=>(m(),t(`div`,{key:e.name+e.type+e.size,class:`p-8 rounded-border flex flex-col border border-surface items-center gap-4`},[n(`div`,null,[n(`img`,{role:`presentation`,alt:e.name,src:e.objectURL,width:`100`,height:`50`},null,8,ge)]),n(`span`,_e,i(e.name),1),n(`div`,null,i(S.formatSize(e.size)),1),l(_,{value:`Completed`,class:`mt-4`,severity:`success`}),l(v,{icon:`pi pi-times`,onClick:e=>p(r),variant:`outlined`,rounded:``,severity:`danger`},null,8,[`onClick`])]))),128))])])):c(``,!0)])]),empty:y(()=>[...f[4]||=[n(`div`,{class:`flex items-center justify-center flex-col`},[n(`i`,{class:`pi pi-cloud-upload !border-2 !rounded-full !p-8 !text-4xl !text-muted-color`}),n(`p`,{class:`mt-6 mb-0`},`Drag and drop files to here to upload.`)],-1)]]),_:1},8,[`onSelect`])]),l(w,{code:b.code},null,8,[`code`])],64)}var ye=u(ie,[[`render`,ve]]),be={data(){return{docs:[{data:k(`FileUpload`),key:`FileUpload`}]}}},xe={class:`w-full`};function Se(e,t,r,i,a,o){return m(),s(A,{docs:a.docs},{default:y(()=>[n(`div`,xe,[l(C,{name:`demo[]`,url:`/api/upload`,multiple:!0,accept:`image/*`,maxFileSize:1e6},{empty:y(()=>[...t[0]||=[n(`span`,null,`Drag and drop files to here to upload.`,-1)]]),_:1})])]),_:1},8,[`docs`])}var Ce=u(be,[[`render`,Se]]),we={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Ce},{id:`pt.doc.fileupload`,label:`FileUpload PT Options`,component:E,data:k(`FileUpload`)}]}}},Te={class:`doc-main`};function Ee(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,Te,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`FileUpload Pass Through`)],-1),l(b,{docs:s.docs},null,8,[`docs`])]),l(S,{docs:s.docs},null,8,[`docs`])],64)}var De=u(we,[[`render`,Ee]]),$={};function Oe(e,t){return m(),s(x,p(a(e.$attrs)),{default:y(()=>[...t[0]||=[n(`p`,null,[r(` Visit `),n(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),r(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var ke=u($,[[`render`,Oe]]),Ae={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:E,data:D(`FileUpload`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:E,data:O(`FileUpload`)},{id:`theming.preset`,label:`Built-in Presets`,component:j,data:`fileupload`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:ke}]}]}}},je={class:`doc-main`};function Me(e,r,i,a,s,c){return m(),t(o,null,[n(`div`,je,[r[0]||=n(`div`,{class:`doc-intro`},[n(`h1`,null,`File Upload Theming`)],-1),l(b,{docs:s.docs},null,8,[`docs`])]),l(S,{docs:s.docs},null,8,[`docs`])],64)}var Ne=u(Ae,[[`render`,Me]]),Pe={data(){return{docs:[{id:`import`,label:`Import`,component:re},{id:`basic`,label:`Basic`,component:K},{id:`auto`,label:`Auto`,component:H},{id:`advanced`,label:`Advanced`,component:R},{id:`template`,label:`Template`,component:ye},{id:`custom-upload`,label:`Custom Upload`,component:Z},{id:`accessibility`,label:`Accessibility`,component:P}],ptComponent:De,themingDoc:Ne}}};function Fe(e,t,n,r,i,a){return m(),s(te,{title:`Vue File Upload Component`,header:`File Upload`,description:`FileUpload is an advanced uploader with dragdrop support, multi file uploads, auto uploading, progress tracking and validations.`,componentDocs:i.docs,apiDocs:[`FileUpload`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Ie=u(Pe,[[`render`,Fe]]);export{Ie as default};