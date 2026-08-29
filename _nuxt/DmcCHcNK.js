import{B as e,Ft as t,Mt as n,Nt as r,Q as i,R as a,d as o,f as s,k as c,p as l,r as u,u as d,v as f,w as p,y as m}from"./C0jfPRRZ.js";import{t as h}from"./BJe5RCUZ.js";import{t as g}from"./BhBxdMxe.js";import{t as _}from"./Pp6mkxUz.js";import{t as v}from"./DZuPBnNS.js";import{t as y}from"./DwiQ6qc-.js";import{t as b}from"./BDNMzG2s.js";import{t as x}from"#entry";import{n as S,r as C,t as w}from"./YJ0vMrr-.js";import{n as T,t as E}from"./UnDkH7mC.js";import{t as D}from"./DL-XYGXz.js";import{n as O,r as k,t as A}from"./Dnb0vtka.js";import{t as j}from"./CIbnC4CV.js";import{t as M}from"./CiMBWsLk.js";var N={};function ee(e,t){let n=h,r=C;return a(),o(r,c({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:i(()=>[t[3]||=d(`h3`,null,`Screen Reader`,-1),t[4]||=d(`p`,null,[f(`FileUpload uses a hidden native `),d(`i`,null,`input`),f(` element with `),d(`i`,null,`type="file"`),f(` for screen readers.`)],-1),t[5]||=d(`h3`,null,`Keyboard Support`,-1),d(`p`,null,[t[1]||=f(`Interactive elements of the uploader are buttons, visit the `,-1),m(n,{to:`/button/#accessibility`},{default:i(()=>[...t[0]||=[f(`Button`,-1)]]),_:1}),t[2]||=f(` accessibility section for more information.`,-1)])]),_:1},16)}var te=b(N,[[`render`,ee]]),P={data(){return{code:{basic:`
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
`}}},methods:{onAdvancedUpload(){this.$toast.add({severity:`info`,summary:`Success`,detail:`File Uploaded`,life:3e3})}}},F={class:`card`};function I(e,t,n,o,s,c){let f=C,h=_,g=D;return a(),l(u,null,[m(f,r(p(e.$attrs)),{default:i(()=>[...t[1]||=[d(`p`,null,`Advanced uploader provides dragdrop support, multi file uploads, auto uploading, progress tracking and validations.`,-1)]]),_:1},16),d(`div`,F,[m(h,{name:`demo[]`,url:`/api/upload`,onUpload:t[0]||=e=>c.onAdvancedUpload(e),multiple:!0,accept:`image/*`,maxFileSize:1e6},{empty:i(()=>[...t[2]||=[d(`span`,null,`Drag and drop files to here to upload.`,-1)]]),_:1})]),m(g,{code:s.code},null,8,[`code`])],64)}var L=b(P,[[`render`,I]]),R={data(){return{code:{basic:`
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
`}}},methods:{onUpload(){this.$toast.add({severity:`info`,summary:`Success`,detail:`File Uploaded`,life:3e3})}}},z={class:`card flex justify-center`};function B(e,t,n,o,s,c){let h=C,g=_,v=D;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`When `),d(`i`,null,`auto`),f(` property is enabled, a file gets uploaded instantly after selection.`)],-1)]]),_:1},16),d(`div`,z,[m(g,{mode:`basic`,name:`demo[]`,url:`/api/upload`,accept:`image/*`,maxFileSize:1e6,onUpload:c.onUpload,auto:!0,chooseLabel:`Browse`},null,8,[`onUpload`])]),m(v,{code:s.code},null,8,[`code`])],64)}var V=b(R,[[`render`,B]]),H={data(){return{code:{basic:`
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
`}}},methods:{upload(){this.$refs.fileupload.upload()},onUpload(){this.$toast.add({severity:`info`,summary:`Success`,detail:`File Uploaded`,life:3e3})}}},U={class:`card flex flex-wrap gap-6 items-center justify-between`};function W(e,t,n,o,s,c){let h=C,g=_,v=x,y=D;return a(),l(u,null,[m(h,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`FileUpload basic `),d(`i`,null,`mode`),f(` provides a simpler UI as an alternative to default advanced mode.`)],-1)]]),_:1},16),d(`div`,U,[m(g,{ref:`fileupload`,mode:`basic`,name:`demo[]`,url:`/api/upload`,accept:`image/*`,maxFileSize:1e6,onUpload:c.onUpload},null,8,[`onUpload`]),m(v,{label:`Upload`,onClick:c.upload,severity:`secondary`},null,8,[`onClick`])]),m(y,{code:s.code},null,8,[`code`])],64)}var G=b(H,[[`render`,W]]),K={data(){return{src:null,code:{basic:`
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
`}}},methods:{onFileSelect(e){let t=e.files[0],n=new FileReader;n.onload=async e=>{this.src=e.target.result},n.readAsDataURL(t)}}},q={class:`card flex flex-col items-center gap-6`},J=[`src`];function Y(e,t,n,o,c,h){let g=C,v=_,y=D;return a(),l(u,null,[m(g,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(`Uploading implementation can be overridden by enabling `),d(`i`,null,`customUpload`),f(` property. This sample, displays the image on the client side with a grayscale filter.`)],-1)]]),_:1},16),d(`div`,q,[m(v,{mode:`basic`,onSelect:h.onFileSelect,customUpload:``,auto:``,severity:`secondary`,class:`p-button-outlined`},null,8,[`onSelect`]),c.src?(a(),l(`img`,{key:0,src:c.src,alt:`Image`,class:`shadow-md rounded-xl w-full sm:w-64`,style:{filter:`grayscale(100%)`}},null,8,J)):s(``,!0)]),m(y,{code:c.code},null,8,[`code`])],64)}var X=b(K,[[`render`,Y]]),Z={data(){return{code:{basic:`
import FileUpload from '@wawjs/vue-prime/fileupload';
`}}}};function Q(e,t,n,i,o,s){let c=C,d=D;return a(),l(u,null,[m(c,r(p(e.$attrs)),null,16),m(d,{code:o.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var ne=b(Z,[[`render`,Q]]),re={data(){return{files:[],totalSize:0,totalSizePercent:0,code:{basic:`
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
`}}},methods:{onRemoveTemplatingFile(e,t,n){t(n),this.totalSize-=parseInt(this.formatSize(e.size)),this.totalSizePercent=this.totalSize/10},onClearTemplatingUpload(e){e(),this.totalSize=0,this.totalSizePercent=0},onSelectedFiles(e){this.files=e.files,this.files.forEach(e=>{this.totalSize+=parseInt(this.formatSize(e.size))}),this.totalSizePercent=this.totalSize/10},uploadEvent(e){e()},onTemplatedUpload(){this.$toast.add({severity:`info`,summary:`Success`,detail:`File Uploaded`,life:3e3})},formatSize(e){let t=1024,n=this.$primevue.config.locale.fileSizeTypes;if(e===0)return`0 ${n[0]}`;let r=Math.floor(Math.log(e)/Math.log(t));return`${parseFloat((e/t**r).toFixed(3))} ${n[r]}`}}},ie={class:`card`},ae={class:`flex flex-wrap justify-between items-center flex-1 gap-4`},oe={class:`flex gap-2`},se={class:`whitespace-nowrap`},ce={class:`flex flex-col gap-8 pt-4`},le={key:0},ue={class:`flex flex-wrap gap-4`},de=[`alt`,`src`],fe={class:`font-semibold text-ellipsis max-w-60 whitespace-nowrap overflow-hidden`},pe={key:1},me={class:`flex flex-wrap gap-4`},he=[`alt`,`src`],ge={class:`font-semibold text-ellipsis max-w-60 whitespace-nowrap overflow-hidden`};function _e(c,h,b,S,w,T){let E=C,O=x,k=y,A=v,j=g,M=_,N=D;return a(),l(u,null,[m(E,r(p(c.$attrs)),{default:i(()=>[...h[1]||=[d(`p`,null,`Uploader UI can be customized with templating.`,-1)]]),_:1},16),d(`div`,ie,[m(M,{name:`demo[]`,url:`/api/upload`,onUpload:h[0]||=e=>T.onTemplatedUpload(e),multiple:!0,accept:`image/*`,maxFileSize:1e6,onSelect:T.onSelectedFiles},{header:i(({chooseCallback:e,uploadCallback:n,clearCallback:r,files:a})=>[d(`div`,ae,[d(`div`,oe,[m(O,{onClick:t=>e(),icon:`pi pi-images`,rounded:``,variant:`outlined`,severity:`secondary`},null,8,[`onClick`]),m(O,{onClick:e=>T.uploadEvent(n),icon:`pi pi-cloud-upload`,rounded:``,variant:`outlined`,severity:`success`,disabled:!a||a.length===0},null,8,[`onClick`,`disabled`]),m(O,{onClick:e=>r(),icon:`pi pi-times`,rounded:``,variant:`outlined`,severity:`danger`,disabled:!a||a.length===0},null,8,[`onClick`,`disabled`])]),m(k,{value:w.totalSizePercent,showValue:!1,class:`md:w-20rem h-1 w-full md:ml-auto`},{default:i(()=>[d(`span`,se,t(w.totalSize)+`B / 1Mb`,1)]),_:1},8,[`value`])])]),content:i(({files:r,uploadedFiles:c,removeUploadedFileCallback:p,removeFileCallback:g,messages:_})=>[d(`div`,ce,[(a(!0),l(u,null,e(_,e=>(a(),o(A,{key:e,class:n({"mb-8":!r.length&&!c.length}),severity:`error`},{default:i(()=>[f(t(e),1)]),_:2},1032,[`class`]))),128)),r.length>0?(a(),l(`div`,le,[h[2]||=d(`h5`,null,`Pending`,-1),d(`div`,ue,[(a(!0),l(u,null,e(r,(e,n)=>(a(),l(`div`,{key:e.name+e.type+e.size,class:`p-8 rounded-border flex flex-col border border-surface items-center gap-4`},[d(`div`,null,[d(`img`,{role:`presentation`,alt:e.name,src:e.objectURL,width:`100`,height:`50`},null,8,de)]),d(`span`,fe,t(e.name),1),d(`div`,null,t(T.formatSize(e.size)),1),m(j,{value:`Pending`,severity:`warn`}),m(O,{icon:`pi pi-times`,onClick:t=>T.onRemoveTemplatingFile(e,g,n),variant:`outlined`,rounded:``,severity:`danger`},null,8,[`onClick`])]))),128))])])):s(``,!0),c.length>0?(a(),l(`div`,pe,[h[3]||=d(`h5`,null,`Completed`,-1),d(`div`,me,[(a(!0),l(u,null,e(c,(e,n)=>(a(),l(`div`,{key:e.name+e.type+e.size,class:`p-8 rounded-border flex flex-col border border-surface items-center gap-4`},[d(`div`,null,[d(`img`,{role:`presentation`,alt:e.name,src:e.objectURL,width:`100`,height:`50`},null,8,he)]),d(`span`,ge,t(e.name),1),d(`div`,null,t(T.formatSize(e.size)),1),m(j,{value:`Completed`,class:`mt-4`,severity:`success`}),m(O,{icon:`pi pi-times`,onClick:e=>p(n),variant:`outlined`,rounded:``,severity:`danger`},null,8,[`onClick`])]))),128))])])):s(``,!0)])]),empty:i(()=>[...h[4]||=[d(`div`,{class:`flex items-center justify-center flex-col`},[d(`i`,{class:`pi pi-cloud-upload !border-2 !rounded-full !p-8 !text-4xl !text-muted-color`}),d(`p`,{class:`mt-6 mb-0`},`Drag and drop files to here to upload.`)],-1)]]),_:1},8,[`onSelect`])]),m(N,{code:w.code},null,8,[`code`])],64)}var ve=b(re,[[`render`,_e]]),ye={data(){return{docs:[{data:A(`FileUpload`),key:`FileUpload`}]}}},be={class:`w-full`};function xe(e,t,n,r,s,c){let l=_,u=j;return a(),o(u,{docs:s.docs},{default:i(()=>[d(`div`,be,[m(l,{name:`demo[]`,url:`/api/upload`,multiple:!0,accept:`image/*`,maxFileSize:1e6},{empty:i(()=>[...t[0]||=[d(`span`,null,`Drag and drop files to here to upload.`,-1)]]),_:1})])]),_:1},8,[`docs`])}var Se=b(ye,[[`render`,xe]]),Ce={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:Se},{id:`pt.doc.fileupload`,label:`FileUpload PT Options`,component:T,data:A(`FileUpload`)}]}}},we={class:`doc-main`};function Te(e,t,n,r,i,o){let s=S,c=w;return a(),l(u,null,[d(`div`,we,[t[0]||=d(`div`,{class:`doc-intro`},[d(`h1`,null,`FileUpload Pass Through`)],-1),m(s,{docs:i.docs},null,8,[`docs`])]),m(c,{docs:i.docs},null,8,[`docs`])],64)}var Ee=b(Ce,[[`render`,Te]]),De={};function $(e,t){let n=C;return a(),o(n,r(p(e.$attrs)),{default:i(()=>[...t[0]||=[d(`p`,null,[f(` Visit `),d(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),f(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Oe=b(De,[[`render`,$]]),ke={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:T,data:O(`FileUpload`)},{id:`theming.tokens`,label:`Design Tokens`,description:`List of design tokens.`,component:T,data:k(`FileUpload`)},{id:`theming.preset`,label:`Built-in Presets`,component:M,data:`fileupload`}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Oe}]}]}}},Ae={class:`doc-main`};function je(e,t,n,r,i,o){let s=S,c=w;return a(),l(u,null,[d(`div`,Ae,[t[0]||=d(`div`,{class:`doc-intro`},[d(`h1`,null,`File Upload Theming`)],-1),m(s,{docs:i.docs},null,8,[`docs`])]),m(c,{docs:i.docs},null,8,[`docs`])],64)}var Me=b(ke,[[`render`,je]]),Ne={data(){return{docs:[{id:`import`,label:`Import`,component:ne},{id:`basic`,label:`Basic`,component:G},{id:`auto`,label:`Auto`,component:V},{id:`advanced`,label:`Advanced`,component:L},{id:`template`,label:`Template`,component:ve},{id:`custom-upload`,label:`Custom Upload`,component:X},{id:`accessibility`,label:`Accessibility`,component:te}],ptComponent:Ee,themingDoc:Me}}};function Pe(e,t,n,r,i,s){let c=E;return a(),o(c,{title:`Vue File Upload Component`,header:`File Upload`,description:`FileUpload is an advanced uploader with dragdrop support, multi file uploads, auto uploading, progress tracking and validations.`,componentDocs:i.docs,apiDocs:[`FileUpload`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var Fe=b(Ne,[[`render`,Pe]]);export{Fe as default};