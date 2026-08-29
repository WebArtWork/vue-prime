import{Nt as e,Q as t,R as n,d as r,k as i,p as a,r as o,u as s,v as c,w as l,y as u}from"./C0jfPRRZ.js";import{t as d}from"./BDNMzG2s.js";import{o as f}from"#entry";import{n as p,r as m,t as h}from"./YJ0vMrr-.js";import{n as g,t as _}from"./UnDkH7mC.js";import{t as v}from"./DL-XYGXz.js";import{n as y,t as b}from"./Dnb0vtka.js";import{t as ee}from"./CIbnC4CV.js";import{t as x}from"./6iKYQ0WE.js";var te={data(){return{code:{basic:`
<Chart type="line" :data="data" :canvasProps="{'role': 'img', 'aria-label': 'Data'}" />
`}}}};function S(e,a,o,l,d,f){let p=v,h=m;return n(),r(h,i({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:t(()=>[a[0]||=s(`h3`,null,`Screen Reader`,-1),a[1]||=s(`p`,null,[c(` Chart components internally use `),s(`i`,null,`canvas`),c(` element, refer to the `),s(`a`,{href:`https://www.chartjs.org/docs/latest/general/accessibility.html`},`Chart.js accessibility`),c(` guide for more information. The canvas element can be customized with `),s(`i`,null,`canvasProps`),c(` property to define aria roles and properties, in addition any content inside the component is directly passed as a child of the canvas to be able to provide fallback content like a table. `)],-1),u(p,i({code:d.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`])]),_:1},16)}var C=d(te,[[`render`,S]]),w={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
<Chart type="bar" :data="chartData" :options="chartOptions" />
`,options:`
<template>
    <div class="card">
        <Chart type="bar" :data="chartData" :options="chartOptions" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            chartData: null,
            chartOptions: null
        };
    },
    mounted() {
        this.chartData = this.setChartData();
        this.chartOptions = this.setChartOptions();
    },
    methods: {
        setChartData() {
            return {
                labels: ['Q1', 'Q2', 'Q3', 'Q4'],
                datasets: [
                    {
                        label: 'Sales',
                        data: [540, 325, 702, 620],
                        backgroundColor: ['rgba(249, 115, 22, 0.2)', 'rgba(6, 182, 212, 0.2)', 'rgb(107, 114, 128, 0.2)', 'rgba(139, 92, 246, 0.2)'],
                        borderColor: ['rgb(249, 115, 22)', 'rgb(6, 182, 212)', 'rgb(107, 114, 128)', 'rgb(139, 92, 246)'],
                        borderWidth: 1
                    }
                ]
            };
        },
        setChartOptions() {
            const documentStyle = getComputedStyle(document.documentElement);
            const textColor = documentStyle.getPropertyValue('--p-text-color');
            const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
            const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

            return {
                plugins: {
                    legend: {
                        labels: {
                            color: textColor
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder
                        }
                    },
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder
                        }
                    }
                }
            };
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Chart type="bar" :data="chartData" :options="chartOptions" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});

const chartData = ref();
const chartOptions = ref();

const setChartData = () => {
    return {
        labels: ['Q1', 'Q2', 'Q3', 'Q4'],
        datasets: [
            {
                label: 'Sales',
                data: [540, 325, 702, 620],
                backgroundColor: ['rgba(249, 115, 22, 0.2)', 'rgba(6, 182, 212, 0.2)', 'rgb(107, 114, 128, 0.2)', 'rgba(139, 92, 246 0.2)'],
                borderColor: ['rgb(249, 115, 22)', 'rgb(6, 182, 212)', 'rgb(107, 114, 128)', 'rgb(139, 92, 246)'],
                borderWidth: 1
            }
        ]
    };
};
const setChartOptions = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
    const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

    return {
        plugins: {
            legend: {
                labels: {
                    color: textColor
                }
            }
        },
        scales: {
            x: {
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            },
            y: {
                beginAtZero: true,
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            }
        }
    };
}
<\/script>
`}}},beforeUnmount(){f.off(`dark-mode-toggle-complete`,this.redrawListener),f.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},f.on(`theme-palette-change`,this.redrawListener),f.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){return{labels:[`Q1`,`Q2`,`Q3`,`Q4`],datasets:[{label:`Sales`,data:[540,325,702,620],backgroundColor:[`rgba(249, 115, 22, 0.2)`,`rgba(6, 182, 212, 0.2)`,`rgb(107, 114, 128, 0.2)`,`rgba(139, 92, 246, 0.2)`],borderColor:[`rgb(249, 115, 22)`,`rgb(6, 182, 212)`,`rgb(107, 114, 128)`,`rgb(139, 92, 246)`],borderWidth:1}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n},grid:{color:r}},y:{beginAtZero:!0,ticks:{color:n},grid:{color:r}}}}}}},T={class:`card`};function E(r,i,d,f,p,h){let g=m,_=x,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(` A chart is configured with 3 properties; `),s(`i`,null,`type`),c(`, `),s(`i`,null,`data`),c(` and `),s(`i`,null,`options`),c(`. Chart type is defined using the `),s(`i`,null,`type`),c(` property that accepts `),s(`i`,null,`pie`),c(`, `),s(`i`,null,`doughnut`),c(`, `),s(`i`,null,`line`),c(`, `),s(`i`,null,`bar`),c(`, `),s(`i`,null,`radar`),c(` and `),s(`i`,null,`polarArea`),c(` as a value. The `),s(`i`,null,`data`),c(` defines datasets represented with the chart and the `),s(`i`,null,`options`),c(` provide numerous customization options to customize the presentation. `)],-1)]]),_:1},16),s(`div`,T,[u(_,{type:`bar`,data:p.chartData,options:p.chartOptions},null,8,[`data`,`options`])]),u(y,{code:p.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var D=d(w,[[`render`,E]]),O={data(){return{code:{basic:`
npm install chart.js
`}}}};function k(r,i,d,f,p,h){let g=m,_=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Chart component uses `),s(`a`,{href:`https://chartjs.org/`},`Chart.JS`),c(` underneath so it needs to be installed as a dependency.`)],-1)]]),_:1},16),u(_,{code:p.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var A=d(O,[[`render`,k]]),j={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
<Chart type="bar" :data="chartData" :options="chartOptions" class="h-[30rem]" />
`,options:`
<template>
    <div class="card">
        <Chart type="bar" :data="chartData" :options="chartOptions" class="h-[30rem]" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            chartData: null,
            chartOptions: null
        };
    },
    mounted() {
        this.chartData = this.setChartData();
        this.chartOptions = this.setChartOptions();
    },
    methods: {
        setChartData() {
            const documentStyle = getComputedStyle(document.documentElement);

            return {
                labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
                datasets: [
                    {
                        type: 'line',
                        label: 'Dataset 1',
                        borderColor: documentStyle.getPropertyValue('--p-orange-500'),
                        borderWidth: 2,
                        fill: false,
                        tension: 0.4,
                        data: [50, 25, 12, 48, 56, 76, 42]
                    },
                    {
                        type: 'bar',
                        label: 'Dataset 2',
                        backgroundColor: documentStyle.getPropertyValue('--p-gray-500'),
                        data: [21, 84, 24, 75, 37, 65, 34],
                        borderColor: 'white',
                        borderWidth: 2
                    },
                    {
                        type: 'bar',
                        label: 'Dataset 3',
                        backgroundColor: documentStyle.getPropertyValue('--p-cyan-500'),
                        data: [41, 52, 24, 74, 23, 21, 32]
                    }
                ]
            };
        },
        setChartOptions() {
            const documentStyle = getComputedStyle(document.documentElement);
            const textColor = documentStyle.getPropertyValue('--p-text-color');
            const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
            const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

            return {
                maintainAspectRatio: false,
                aspectRatio: 0.6,
                plugins: {
                    legend: {
                        labels: {
                            color: textColor
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder
                        }
                    },
                    y: {
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder
                        }
                    }
                }
            };
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Chart type="bar" :data="chartData" :options="chartOptions" class="h-[30rem]" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});

const chartData = ref();
const chartOptions = ref();
        
const setChartData = () => {
    const documentStyle = getComputedStyle(document.documentElement);

    return {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
        datasets: [
            {
                type: 'line',
                label: 'Dataset 1',
                borderColor: documentStyle.getPropertyValue('--p-orange-500'),
                borderWidth: 2,
                fill: false,
                tension: 0.4,
                data: [50, 25, 12, 48, 56, 76, 42]
            },
            {
                type: 'bar',
                label: 'Dataset 2',
                backgroundColor: documentStyle.getPropertyValue('--p-gray-500'),
                data: [21, 84, 24, 75, 37, 65, 34],
                borderColor: 'white',
                borderWidth: 2
            },
            {
                type: 'bar',
                label: 'Dataset 3',
                backgroundColor: documentStyle.getPropertyValue('--p-cyan-500'),
                data: [41, 52, 24, 74, 23, 21, 32]
            }
        ]
    };
};
const setChartOptions = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
    const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

    return {
        maintainAspectRatio: false,
        aspectRatio: 0.6,
        plugins: {
            legend: {
                labels: {
                    color: textColor
                }
            }
        },
        scales: {
            x: {
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            },
            y: {
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            }
        }
    };
}
<\/script>
`}}},beforeUnmount(){f.off(`dark-mode-toggle-complete`,this.redrawListener),f.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},f.on(`theme-palette-change`,this.redrawListener),f.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`January`,`February`,`March`,`April`,`May`,`June`,`July`],datasets:[{type:`line`,label:`Dataset 1`,borderColor:e.getPropertyValue(`--p-orange-500`),borderWidth:2,fill:!1,tension:.4,data:[50,25,12,48,56,76,42]},{type:`bar`,label:`Dataset 2`,backgroundColor:e.getPropertyValue(`--p-gray-500`),data:[21,84,24,75,37,65,34],borderColor:`white`,borderWidth:2},{type:`bar`,label:`Dataset 3`,backgroundColor:e.getPropertyValue(`--p-cyan-500`),data:[41,52,24,74,23,21,32]}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{maintainAspectRatio:!1,aspectRatio:.6,plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n},grid:{color:r}},y:{ticks:{color:n},grid:{color:r}}}}}}},M={class:`card`};function N(r,i,d,f,p,h){let g=m,_=x,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Different chart types can be combined in the same graph usign the `),s(`i`,null,`type`),c(` option of a dataset.`)],-1)]]),_:1},16),s(`div`,M,[u(_,{type:`bar`,data:p.chartData,options:p.chartOptions,class:`h-[30rem]`},null,8,[`data`,`options`])]),u(y,{code:p.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var P=d(j,[[`render`,N]]),F={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
<Chart type="doughnut" :data="chartData" :options="chartOptions" class="w-full md:w-[30rem]" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Chart type="doughnut" :data="chartData" :options="chartOptions" class="w-full md:w-[30rem]" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            chartData: null,
            chartOptions: {
                cutout: '60%'
            }
        };
    },
    mounted() {
        this.chartData = this.setChartData();
        this.chartOptions = this.setChartOptions();
    },
    methods: {
        setChartData() {
            const documentStyle = getComputedStyle(document.body);

            return {
                labels: ['A', 'B', 'C'],
                datasets: [
                    {
                        data: [540, 325, 702],
                        backgroundColor: [documentStyle.getPropertyValue('--p-cyan-500'), documentStyle.getPropertyValue('--p-orange-500'), documentStyle.getPropertyValue('--p-gray-500')],
                        hoverBackgroundColor: [documentStyle.getPropertyValue('--p-cyan-400'), documentStyle.getPropertyValue('--p-orange-400'), documentStyle.getPropertyValue('--p-gray-400')]
                    }
                ]
            };
        },
        setChartOptions() {
            const documentStyle = getComputedStyle(document.documentElement);
            const textColor = documentStyle.getPropertyValue('--p-text-color');

            return {
                plugins: {
                    legend: {
                        labels: {
                            cutout: '60%',
                            color: textColor
                        }
                    }
                }
            };
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Chart type="doughnut" :data="chartData" :options="chartOptions" class="w-full md:w-[30rem]" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});

const chartData = ref();
const chartOptions = ref(null);

const setChartData = () => {
    const documentStyle = getComputedStyle(document.body);

    return {
        labels: ['A', 'B', 'C'],
        datasets: [
            {
                data: [540, 325, 702],
                backgroundColor: [documentStyle.getPropertyValue('--p-cyan-500'), documentStyle.getPropertyValue('--p-orange-500'), documentStyle.getPropertyValue('--p-gray-500')],
                hoverBackgroundColor: [documentStyle.getPropertyValue('--p-cyan-400'), documentStyle.getPropertyValue('--p-orange-400'), documentStyle.getPropertyValue('--p-gray-400')]
            }
        ]
    };
};

const setChartOptions = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');

    return {
        plugins: {
            legend: {
                labels: {
                    cutout: '60%',
                    color: textColor
                }
            }
        }
    };
};
<\/script>
`}}},beforeUnmount(){f.off(`dark-mode-toggle-complete`,this.redrawListener),f.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},f.on(`theme-palette-change`,this.redrawListener),f.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`A`,`B`,`C`],datasets:[{data:[300,50,100],backgroundColor:[e.getPropertyValue(`--p-cyan-500`),e.getPropertyValue(`--p-orange-500`),e.getPropertyValue(`--p-gray-500`)],hoverBackgroundColor:[e.getPropertyValue(`--p-cyan-400`),e.getPropertyValue(`--p-orange-400`),e.getPropertyValue(`--p-gray-400`)]}]}},setChartOptions(){return{plugins:{legend:{labels:{cutout:`60%`,color:getComputedStyle(document.documentElement).getPropertyValue(`--p-text-color`)}}}}}}},I={class:`card flex justify-center`};function L(r,i,c,d,f,p){let h=m,g=x,_=v;return n(),a(o,null,[u(h,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`A doughnut chart is a variant of the pie chart, with a blank center allowing for additional information about the data as a whole to be included.`,-1)]]),_:1},16),s(`div`,I,[u(g,{type:`doughnut`,data:f.chartData,options:f.chartOptions,class:`w-full md:w-[30rem]`},null,8,[`data`,`options`])]),u(_,{code:f.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var R=d(F,[[`render`,L]]),z={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
<Chart type="bar" :data="chartData" :options="chartOptions" class="h-[30rem]"  />
`,options:`
<template>
    <div class="card">
        <Chart type="bar" :data="chartData" :options="chartOptions" class="h-[30rem]"  />
    </div>
</template>

<script>
export default {
    data() {
        return {
            chartData: null,
            chartOptions: null
        };
    },
    mounted() {
        this.chartData = this.setChartData();
        this.chartOptions = this.setChartOptions();
    },
    methods: {
        setChartData() {
            const documentStyle = getComputedStyle(document.documentElement);

            return {
                labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
                datasets: [
                    {
                        label: 'My First dataset',
                        backgroundColor: documentStyle.getPropertyValue('--p-cyan-500'),
                        borderColor: documentStyle.getPropertyValue('--p-cyan-500'),
                        data: [65, 59, 80, 81, 56, 55, 40]
                    },
                    {
                        label: 'My Second dataset',
                        backgroundColor: documentStyle.getPropertyValue('--p-gray-500'),
                        borderColor: documentStyle.getPropertyValue('--p-gray-500'),
                        data: [28, 48, 40, 19, 86, 27, 90]
                    }
                ]
            };
        },
        setChartOptions() {
            const documentStyle = getComputedStyle(document.documentElement);
            const textColor = documentStyle.getPropertyValue('--p-text-color');
            const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
            const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

            return {
                indexAxis: 'y',
                maintainAspectRatio: false,
                aspectRatio: 0.8,
                plugins: {
                    legend: {
                        labels: {
                            color: textColor
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: textColorSecondary,
                            font: {
                                weight: 500
                            }
                        },
                        grid: {
                            display: false,
                            drawBorder: false
                        }
                    },
                    y: {
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder,
                            drawBorder: false
                        }
                    }
                }
            };
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Chart type="bar" :data="chartData" :options="chartOptions" class="h-[30rem]"  />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});

const chartData = ref();
const chartOptions = ref();

const setChartData = () => {
    const documentStyle = getComputedStyle(document.documentElement);

    return {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
        datasets: [
            {
                label: 'My First dataset',
                backgroundColor: documentStyle.getPropertyValue('--p-cyan-500'),
                borderColor: documentStyle.getPropertyValue('--p-cyan-500'),
                data: [65, 59, 80, 81, 56, 55, 40]
            },
            {
                label: 'My Second dataset',
                backgroundColor: documentStyle.getPropertyValue('--p-gray-500'),
                borderColor: documentStyle.getPropertyValue('--p-gray-500'),
                data: [28, 48, 40, 19, 86, 27, 90]
            }
        ]
    };
};
const setChartOptions = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
    const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

    return {
        indexAxis: 'y',
        maintainAspectRatio: false,
        aspectRatio: 0.8,
        plugins: {
            legend: {
                labels: {
                    color: textColor
                }
            }
        },
        scales: {
            x: {
                ticks: {
                    color: textColorSecondary,
                    font: {
                        weight: 500
                    }
                },
                grid: {
                    display: false,
                    drawBorder: false
                }
            },
            y: {
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder,
                    drawBorder: false
                }
            }
        }
    };
}
<\/script>
`}}},beforeUnmount(){f.off(`dark-mode-toggle-complete`,this.redrawListener),f.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},f.on(`theme-palette-change`,this.redrawListener),f.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`January`,`February`,`March`,`April`,`May`,`June`,`July`],datasets:[{label:`My First dataset`,backgroundColor:e.getPropertyValue(`--p-cyan-500`),borderColor:e.getPropertyValue(`--p-cyan-500`),data:[65,59,80,81,56,55,40]},{label:`My Second dataset`,backgroundColor:e.getPropertyValue(`--p-gray-500`),borderColor:e.getPropertyValue(`--p-gray-500`),data:[28,48,40,19,86,27,90]}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{indexAxis:`y`,maintainAspectRatio:!1,aspectRatio:.8,plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n,font:{weight:500}},grid:{display:!1,drawBorder:!1}},y:{ticks:{color:n},grid:{color:r,drawBorder:!1}}}}}}},B={class:`card`};function V(r,i,d,f,p,h){let g=m,_=x,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`A bar chart is rendered horizontally when `),s(`i`,null,`indexAxis`),c(` option is set as `),s(`i`,null,`y`),c(`.`)],-1)]]),_:1},16),s(`div`,B,[u(_,{type:`bar`,data:p.chartData,options:p.chartOptions,class:`h-[30rem]`},null,8,[`data`,`options`])]),u(y,{code:p.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var H=d(z,[[`render`,V]]),U={data(){return{code:{basic:`
import Chart from '@wawjs/vue-prime/chart';
`}}}};function W(t,r,i,s,c,d){let f=m,p=v;return n(),a(o,null,[u(f,e(l(t.$attrs)),null,16),u(p,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var G=d(U,[[`render`,W]]),K={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
<Chart type="line" :data="chartData" :options="chartOptions" class="h-[30rem]" />
`,options:`
<template>
    <div class="card">
        <Chart type="line" :data="chartData" :options="chartOptions" class="h-[30rem]" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            chartData: null,
            chartOptions: null
        };
    },
    mounted() {
        this.chartData = this.setChartData();
        this.chartOptions = this.setChartOptions();
    },
    methods: {
        setChartData() {
            const documentStyle = getComputedStyle(document.documentElement);

            return {
                labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
                datasets: [
                    {
                        label: 'First Dataset',
                        data: [65, 59, 80, 81, 56, 55, 40],
                        fill: false,
                        borderColor: documentStyle.getPropertyValue('--p-cyan-500'),
                        tension: 0.4
                    },
                    {
                        label: 'Second Dataset',
                        data: [28, 48, 40, 19, 86, 27, 90],
                        fill: false,
                        borderColor: documentStyle.getPropertyValue('--p-gray-500'),
                        tension: 0.4
                    }
                ]
            };
        },
        setChartOptions() {
            const documentStyle = getComputedStyle(document.documentElement);
            const textColor = documentStyle.getPropertyValue('--p-text-color');
            const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
            const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

            return {
                maintainAspectRatio: false,
                aspectRatio: 0.6,
                plugins: {
                    legend: {
                        labels: {
                            color: textColor
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder
                        }
                    },
                    y: {
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder
                        }
                    }
                }
            };
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Chart type="line" :data="chartData" :options="chartOptions" class="h-[30rem]" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});

const chartData = ref();
const chartOptions = ref();
        
const setChartData = () => {
    const documentStyle = getComputedStyle(document.documentElement);

    return {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
        datasets: [
            {
                label: 'First Dataset',
                data: [65, 59, 80, 81, 56, 55, 40],
                fill: false,
                borderColor: documentStyle.getPropertyValue('--p-cyan-500'),
                tension: 0.4
            },
            {
                label: 'Second Dataset',
                data: [28, 48, 40, 19, 86, 27, 90],
                fill: false,
                borderColor: documentStyle.getPropertyValue('--p-gray-500'),
                tension: 0.4
            }
        ]
    };
};
const setChartOptions = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
    const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

    return {
        maintainAspectRatio: false,
        aspectRatio: 0.6,
        plugins: {
            legend: {
                labels: {
                    color: textColor
                }
            }
        },
        scales: {
            x: {
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            },
            y: {
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            }
        }
    };
}
<\/script>
`}}},beforeUnmount(){f.off(`dark-mode-toggle-complete`,this.redrawListener),f.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},f.on(`theme-palette-change`,this.redrawListener),f.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`January`,`February`,`March`,`April`,`May`,`June`,`July`],datasets:[{label:`First Dataset`,data:[65,59,80,81,56,55,40],fill:!1,borderColor:e.getPropertyValue(`--p-cyan-500`),tension:.4},{label:`Second Dataset`,data:[28,48,40,19,86,27,90],fill:!1,borderColor:e.getPropertyValue(`--p-gray-500`),tension:.4}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{maintainAspectRatio:!1,aspectRatio:.6,plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n},grid:{color:r}},y:{ticks:{color:n},grid:{color:r}}}}}}},q={class:`card`};function J(r,i,c,d,f,p){let h=m,g=x,_=v;return n(),a(o,null,[u(h,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`A line chart or line graph is a type of chart which displays information as a series of data points called 'markers' connected by straight line segments.`,-1)]]),_:1},16),s(`div`,q,[u(g,{type:`line`,data:f.chartData,options:f.chartOptions,class:`h-[30rem]`},null,8,[`data`,`options`])]),u(_,{code:f.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var Y=d(K,[[`render`,J]]),X={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
<Chart type="line" :data="chartData" :options="chartOptions" class="h-[30rem]" />
`,options:`
<template>
    <div class="card">
        <Chart type="line" :data="chartData" :options="chartOptions" class="h-[30rem]" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            chartData: null,
            chartOptions: null
        };
    },
    mounted() {
        this.chartData = this.setChartData();
        this.chartOptions = this.setChartOptions();
    },
    methods: {
        setChartData() {
            const documentStyle = getComputedStyle(document.documentElement);

            return {
                labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
                datasets: [
                    {
                        label: 'First Dataset',
                        data: [65, 59, 80, 81, 56, 55, 40],
                        fill: false,
                        tension: 0.4,
                        borderColor: documentStyle.getPropertyValue('--p-cyan-500')
                    },
                    {
                        label: 'Second Dataset',
                        data: [28, 48, 40, 19, 86, 27, 90],
                        fill: false,
                        borderDash: [5, 5],
                        tension: 0.4,
                        borderColor: documentStyle.getPropertyValue('--p-orange-500')
                    },
                    {
                        label: 'Third Dataset',
                        data: [12, 51, 62, 33, 21, 62, 45],
                        fill: true,
                        borderColor: documentStyle.getPropertyValue('--p-gray-500'),
                        tension: 0.4,
                        backgroundColor: 'rgba(107, 114, 128, 0.2)'
                    }
                ]
            };
        },
        setChartOptions() {
            const documentStyle = getComputedStyle(document.documentElement);
            const textColor = documentStyle.getPropertyValue('--p-text-color');
            const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
            const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

            return {
                maintainAspectRatio: false,
                aspectRatio: 0.6,
                plugins: {
                    legend: {
                        labels: {
                            color: textColor
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder
                        }
                    },
                    y: {
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder
                        }
                    }
                }
            };
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Chart type="line" :data="chartData" :options="chartOptions" class="h-[30rem]" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});

const chartData = ref();
const chartOptions = ref();
        
const setChartData = () => {
    const documentStyle = getComputedStyle(document.documentElement);

    return {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
        datasets: [
            {
                label: 'First Dataset',
                data: [65, 59, 80, 81, 56, 55, 40],
                fill: false,
                tension: 0.4,
                borderColor: documentStyle.getPropertyValue('--p-cyan-500')
            },
            {
                label: 'Second Dataset',
                data: [28, 48, 40, 19, 86, 27, 90],
                fill: false,
                borderDash: [5, 5],
                tension: 0.4,
                borderColor: documentStyle.getPropertyValue('--p-orange-500')
            },
            {
                label: 'Third Dataset',
                data: [12, 51, 62, 33, 21, 62, 45],
                fill: true,
                borderColor: documentStyle.getPropertyValue('--p-gray-500'),
                tension: 0.4,
                backgroundColor: 'rgba(107, 114, 128, 0.2)'
            }
        ]
    };
};
const setChartOptions = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
    const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

    return {
        maintainAspectRatio: false,
        aspectRatio: 0.6,
        plugins: {
            legend: {
                labels: {
                    color: textColor
                }
            }
        },
        scales: {
            x: {
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            },
            y: {
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            }
        }
    };
}
<\/script>
`}}},beforeUnmount(){f.off(`dark-mode-toggle-complete`,this.redrawListener),f.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},f.on(`theme-palette-change`,this.redrawListener),f.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`January`,`February`,`March`,`April`,`May`,`June`,`July`],datasets:[{label:`First Dataset`,data:[65,59,80,81,56,55,40],fill:!1,tension:.4,borderColor:e.getPropertyValue(`--p-cyan-500`)},{label:`Second Dataset`,data:[28,48,40,19,86,27,90],fill:!1,borderDash:[5,5],tension:.4,borderColor:e.getPropertyValue(`--p-orange-500`)},{label:`Third Dataset`,data:[12,51,62,33,21,62,45],fill:!0,borderColor:e.getPropertyValue(`--p-gray-500`),tension:.4,backgroundColor:`rgba(107, 114, 128, 0.2)`}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{maintainAspectRatio:!1,aspectRatio:.6,plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n},grid:{color:r}},y:{ticks:{color:n},grid:{color:r}}}}}}},Z={class:`card`};function Q(r,i,c,d,f,p){let h=m,g=x,_=v;return n(),a(o,null,[u(h,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Various styles of a line series can be customized to display customizations like an area chart.`,-1)]]),_:1},16),s(`div`,Z,[u(g,{type:`line`,data:f.chartData,options:f.chartOptions,class:`h-[30rem]`},null,8,[`data`,`options`])]),u(_,{code:f.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var ne=d(X,[[`render`,Q]]),re={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
<Chart type="line" :data="chartData" :options="chartOptions" class="h-[30rem]" />
`,options:`
<template>
    <div class="card">
        <Chart type="line" :data="chartData" :options="chartOptions" class="h-[30rem]" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            chartData: null,
            chartOptions: null
        };
    },
    mounted() {
        this.chartData = this.setChartData();
        this.chartOptions = this.setChartOptions();
    },
    methods: {
        setChartData() {
            const documentStyle = getComputedStyle(document.documentElement);

            return {
                labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
                datasets: [
                    {
                        label: 'Dataset 1',
                        fill: false,
                        borderColor: documentStyle.getPropertyValue('--p-cyan-500'),
                        yAxisID: 'y',
                        tension: 0.4,
                        data: [65, 59, 80, 81, 56, 55, 10]
                    },
                    {
                        label: 'Dataset 2',
                        fill: false,
                        borderColor: documentStyle.getPropertyValue('--p-gray-500'),
                        yAxisID: 'y1',
                        tension: 0.4,
                        data: [28, 48, 40, 19, 86, 27, 90]
                    }
                ]
            };
        },
        setChartOptions() {
            const documentStyle = getComputedStyle(document.documentElement);
            const textColor = documentStyle.getPropertyValue('--p-text-color');
            const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
            const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

            return {
                stacked: false,
                maintainAspectRatio: false,
                aspectRatio: 0.6,
                plugins: {
                    legend: {
                        labels: {
                            color: textColor
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder
                        }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            drawOnChartArea: false,
                            color: surfaceBorder
                        }
                    }
                }
            };
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Chart type="line" :data="chartData" :options="chartOptions" class="h-[30rem]" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});

const chartData = ref();
const chartOptions = ref();
        
const setChartData = () => {
    const documentStyle = getComputedStyle(document.documentElement);

    return {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
        datasets: [
            {
                label: 'Dataset 1',
                fill: false,
                borderColor: documentStyle.getPropertyValue('--p-cyan-500'),
                yAxisID: 'y',
                tension: 0.4,
                data: [65, 59, 80, 81, 56, 55, 10]
            },
            {
                label: 'Dataset 2',
                fill: false,
                borderColor: documentStyle.getPropertyValue('--p-gray-500'),
                yAxisID: 'y1',
                tension: 0.4,
                data: [28, 48, 40, 19, 86, 27, 90]
            }
        ]
    };
};
const setChartOptions = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
    const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

    return {
        stacked: false,
        maintainAspectRatio: false,
        aspectRatio: 0.6,
        plugins: {
            legend: {
                labels: {
                    color: textColor
                }
            }
        },
        scales: {
            x: {
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            },
            y: {
                type: 'linear',
                display: true,
                position: 'left',
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            },
            y1: {
                type: 'linear',
                display: true,
                position: 'right',
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    drawOnChartArea: false,
                    color: surfaceBorder
                }
            }
        }
    };
}
<\/script>
`}}},beforeUnmount(){f.off(`dark-mode-toggle-complete`,this.redrawListener),f.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},f.on(`theme-palette-change`,this.redrawListener),f.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`January`,`February`,`March`,`April`,`May`,`June`,`July`],datasets:[{label:`Dataset 1`,fill:!1,borderColor:e.getPropertyValue(`--p-cyan-500`),yAxisID:`y`,tension:.4,data:[65,59,80,81,56,55,10]},{label:`Dataset 2`,fill:!1,borderColor:e.getPropertyValue(`--p-gray-500`),yAxisID:`y1`,tension:.4,data:[28,48,40,19,86,27,90]}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{stacked:!1,maintainAspectRatio:!1,aspectRatio:.6,plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n},grid:{color:r}},y:{type:`linear`,display:!0,position:`left`,ticks:{color:n},grid:{color:r}},y1:{type:`linear`,display:!0,position:`right`,ticks:{color:n},grid:{drawOnChartArea:!1,color:r}}}}}}},ie={class:`card`};function ae(r,i,d,f,p,h){let g=m,_=x,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Multiple axes can be added using the `),s(`i`,null,`scales`),c(` option.`)],-1)]]),_:1},16),s(`div`,ie,[u(_,{type:`line`,data:p.chartData,options:p.chartOptions,class:`h-[30rem]`},null,8,[`data`,`options`])]),u(y,{code:p.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var oe=d(re,[[`render`,ae]]),se={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
<Chart type="pie" :data="chartData" :options="chartOptions" class="w-full md:w-[30rem]" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Chart type="pie" :data="chartData" :options="chartOptions" class="w-full md:w-[30rem]" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            chartData: null,
            chartOptions: null
        };
    },
    mounted() {
        this.chartData = this.setChartData();
        this.chartOptions = this.setChartOptions();
    },
    methods: {
        setChartData() {
            const documentStyle = getComputedStyle(document.body);

            return {
                labels: ['A', 'B', 'C'],
                datasets: [
                    {
                        data: [540, 325, 702],
                        backgroundColor: [documentStyle.getPropertyValue('--p-cyan-500'), documentStyle.getPropertyValue('--p-orange-500'), documentStyle.getPropertyValue('--p-gray-500')],
                        hoverBackgroundColor: [documentStyle.getPropertyValue('--p-cyan-400'), documentStyle.getPropertyValue('--p-orange-400'), documentStyle.getPropertyValue('--p-gray-400')]
                    }
                ]
            };
        },
        setChartOptions() {
            const documentStyle = getComputedStyle(document.documentElement);
            const textColor = documentStyle.getPropertyValue('--p-text-color');

            return {
                plugins: {
                    legend: {
                        labels: {
                            usePointStyle: true,
                            color: textColor
                        }
                    }
                }
            };
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Chart type="pie" :data="chartData" :options="chartOptions" class="w-full md:w-[30rem]" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});

const chartData = ref();
const chartOptions = ref();

const setChartData = () => {
    const documentStyle = getComputedStyle(document.body);

    return {
        labels: ['A', 'B', 'C'],
        datasets: [
            {
                data: [540, 325, 702],
                backgroundColor: [documentStyle.getPropertyValue('--p-cyan-500'), documentStyle.getPropertyValue('--p-orange-500'), documentStyle.getPropertyValue('--p-gray-500')],
                hoverBackgroundColor: [documentStyle.getPropertyValue('--p-cyan-400'), documentStyle.getPropertyValue('--p-orange-400'), documentStyle.getPropertyValue('--p-gray-400')]
            }
        ]
    };
};

const setChartOptions = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');

    return {
        plugins: {
            legend: {
                labels: {
                    usePointStyle: true,
                    color: textColor
                }
            }
        }
    };
};
<\/script>
`}}},beforeUnmount(){f.off(`dark-mode-toggle-complete`,this.redrawListener),f.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},f.on(`theme-palette-change`,this.redrawListener),f.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`A`,`B`,`C`],datasets:[{data:[540,325,702],backgroundColor:[e.getPropertyValue(`--p-cyan-500`),e.getPropertyValue(`--p-orange-500`),e.getPropertyValue(`--p-gray-500`)],hoverBackgroundColor:[e.getPropertyValue(`--p-cyan-400`),e.getPropertyValue(`--p-orange-400`),e.getPropertyValue(`--p-gray-400`)]}]}},setChartOptions(){return{plugins:{legend:{labels:{usePointStyle:!0,color:getComputedStyle(document.documentElement).getPropertyValue(`--p-text-color`)}}}}}}},ce={class:`card flex justify-center`};function le(r,i,c,d,f,p){let h=m,g=x,_=v;return n(),a(o,null,[u(h,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`A pie chart is a circular statistical graphic which is divided into slices to illustrate numerical proportion.`,-1)]]),_:1},16),s(`div`,ce,[u(g,{type:`pie`,data:f.chartData,options:f.chartOptions,class:`w-full md:w-[30rem]`},null,8,[`data`,`options`])]),u(_,{code:f.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var ue=d(se,[[`render`,le]]),de={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
<Chart type="polarArea" :data="chartData" :options="chartOptions" class="w-full md:w-[30rem]" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Chart type="polarArea" :data="chartData" :options="chartOptions" class="w-full md:w-[30rem]" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            chartData: null,
            chartOptions: null
        };
    },
    mounted() {
        this.chartData = this.setChartData();
        this.chartOptions = this.setChartOptions();
    },
    methods: {
        setChartData() {
            const documentStyle = getComputedStyle(document.documentElement);

            return {
                datasets: [
                    {
                        data: [11, 16, 7, 3, 14],
                        backgroundColor: [
                            documentStyle.getPropertyValue('--p-pink-500'),
                            documentStyle.getPropertyValue('--p-gray-500'),
                            documentStyle.getPropertyValue('--p-orange-500'),
                            documentStyle.getPropertyValue('--p-purple-500'),
                            documentStyle.getPropertyValue('--p-cyan-500')
                        ],
                        label: 'My dataset'
                    }
                ],
                labels: ['Pink', 'Gray', 'Orange', 'Purple', 'Cyan']
            };
        },
        setChartOptions() {
            const documentStyle = getComputedStyle(document.documentElement);
            const textColor = documentStyle.getPropertyValue('--p-text-color');
            const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

            return {
                plugins: {
                    legend: {
                        labels: {
                            color: textColor
                        }
                    }
                },
                scales: {
                    r: {
                        grid: {
                            color: surfaceBorder
                        }
                    }
                }
            };
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Chart type="polarArea" :data="chartData" :options="chartOptions" class="w-full md:w-[30rem]" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});

const chartData = ref();
const chartOptions = ref();
        
const setChartData = () => {
    const documentStyle = getComputedStyle(document.documentElement);

    return {
        datasets: [
            {
                data: [11, 16, 7, 3, 14],
                backgroundColor: [
                    documentStyle.getPropertyValue('--p-pink-500'),
                    documentStyle.getPropertyValue('--p-gray-500'),
                    documentStyle.getPropertyValue('--p-orange-500'),
                    documentStyle.getPropertyValue('--p-purple-500'),
                    documentStyle.getPropertyValue('--p-cyan-500')
                ],
                label: 'My dataset'
            }
        ],
        labels: ['Pink', 'Gray', 'Orange', 'Purple', 'Cyan']
    };
};
const setChartOptions = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');
    const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

    return {
        plugins: {
            legend: {
                labels: {
                    color: textColor
                }
            }
        },
        scales: {
            r: {
                grid: {
                    color: surfaceBorder
                }
            }
        }
    };
}
<\/script>
`}}},beforeUnmount(){f.off(`dark-mode-toggle-complete`,this.redrawListener),f.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},f.on(`theme-palette-change`,this.redrawListener),f.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{datasets:[{data:[11,16,7,3,14],backgroundColor:[e.getPropertyValue(`--p-pink-500`),e.getPropertyValue(`--p-gray-500`),e.getPropertyValue(`--p-orange-500`),e.getPropertyValue(`--p-purple-500`),e.getPropertyValue(`--p-cyan-500`)],label:`My dataset`}],labels:[`Pink`,`Gray`,`Orange`,`Purple`,`Cyan`]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-content-border-color`);return{plugins:{legend:{labels:{color:t}}},scales:{r:{grid:{color:n}}}}}}},fe={class:`card flex justify-center`};function pe(r,i,c,d,f,p){let h=m,g=x,_=v;return n(),a(o,null,[u(h,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`Polar area charts are similar to pie charts, but each segment has the same angle - the radius of the segment differs depending on the value.`,-1)]]),_:1},16),s(`div`,fe,[u(g,{type:`polarArea`,data:f.chartData,options:f.chartOptions,class:`w-full md:w-[30rem]`},null,8,[`data`,`options`])]),u(_,{code:f.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var me=d(de,[[`render`,pe]]),he={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
<Chart type="radar" :data="chartData" :options="chartOptions" class="w-full md:w-[30rem]" />
`,options:`
<template>
    <div class="card flex justify-center">
        <Chart type="radar" :data="chartData" :options="chartOptions" class="w-full md:w-[30rem]" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            chartData: null,
            chartOptions: null
        };
    },
    mounted() {
        this.chartData = this.setChartData();
        this.chartOptions = this.setChartOptions();
    },
    methods: {
        setChartData() {
            const documentStyle = getComputedStyle(document.documentElement);
            const textColor = documentStyle.getPropertyValue('--p-text-color');

            return {
                labels: ['Eating', 'Drinking', 'Sleeping', 'Designing', 'Coding', 'Cycling', 'Running'],
                datasets: [
                    {
                        label: 'My First dataset',
                        borderColor: documentStyle.getPropertyValue('--p-gray-400'),
                        pointBackgroundColor: documentStyle.getPropertyValue('--p-gray-400'),
                        pointBorderColor: documentStyle.getPropertyValue('--p-gray-400'),
                        pointHoverBackgroundColor: textColor,
                        pointHoverBorderColor: documentStyle.getPropertyValue('--p-gray-400'),
                        data: [65, 59, 90, 81, 56, 55, 40]
                    },
                    {
                        label: 'My Second dataset',
                        borderColor: documentStyle.getPropertyValue('--p-cyan-400'),
                        pointBackgroundColor: documentStyle.getPropertyValue('--p-cyan-400'),
                        pointBorderColor: documentStyle.getPropertyValue('--p-cyan-400'),
                        pointHoverBackgroundColor: textColor,
                        pointHoverBorderColor: documentStyle.getPropertyValue('--p-cyan-400'),
                        data: [28, 48, 40, 19, 96, 27, 100]
                    }
                ]
            };
        },
        setChartOptions() {
            const documentStyle = getComputedStyle(document.documentElement);
            const textColor = documentStyle.getPropertyValue('--p-text-color');
            const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
            
            return {
                plugins: {
                    legend: {
                        labels: {
                            color: textColor
                        }
                    }
                },
                scales: {
                    r: {
                        grid: {
                            color: textColorSecondary
                        }
                    }
                }
            };
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card flex justify-center">
        <Chart type="radar" :data="chartData" :options="chartOptions" class="w-full md:w-[30rem]" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});

const chartData = ref();
const chartOptions = ref();
        
const setChartData = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');

    return {
        labels: ['Eating', 'Drinking', 'Sleeping', 'Designing', 'Coding', 'Cycling', 'Running'],
        datasets: [
            {
                label: 'My First dataset',
                borderColor: documentStyle.getPropertyValue('--p-gray-400'),
                pointBackgroundColor: documentStyle.getPropertyValue('--p-gray-400'),
                pointBorderColor: documentStyle.getPropertyValue('--p-gray-400'),
                pointHoverBackgroundColor: textColor,
                pointHoverBorderColor: documentStyle.getPropertyValue('--p-gray-400'),
                data: [65, 59, 90, 81, 56, 55, 40]
            },
            {
                label: 'My Second dataset',
                borderColor: documentStyle.getPropertyValue('--p-pink-400'),
                pointBackgroundColor: documentStyle.getPropertyValue('--p-pink-400'),
                pointBorderColor: documentStyle.getPropertyValue('--p-pink-400'),
                pointHoverBackgroundColor: textColor,
                pointHoverBorderColor: documentStyle.getPropertyValue('--p-pink-400'),
                data: [28, 48, 40, 19, 96, 27, 100]
            }
        ]
    };
};
const setChartOptions = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');

    return {
        plugins: {
            legend: {
                labels: {
                    color: textColor
                }
            }
        },
        scales: {
            r: {
                grid: {
                    color: textColorSecondary
                }
            }
        }
    };
}
<\/script>
`}}},beforeUnmount(){f.off(`dark-mode-toggle-complete`,this.redrawListener),f.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},f.on(`theme-palette-change`,this.redrawListener),f.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`);return{labels:[`Eating`,`Drinking`,`Sleeping`,`Designing`,`Coding`,`Cycling`,`Running`],datasets:[{label:`My First dataset`,borderColor:e.getPropertyValue(`--p-gray-400`),pointBackgroundColor:e.getPropertyValue(`--p-gray-400`),pointBorderColor:e.getPropertyValue(`--p-gray-400`),pointHoverBackgroundColor:t,pointHoverBorderColor:e.getPropertyValue(`--p-gray-400`),data:[65,59,90,81,56,55,40]},{label:`My Second dataset`,borderColor:e.getPropertyValue(`--p-cyan-400`),pointBackgroundColor:e.getPropertyValue(`--p-cyan-400`),pointBorderColor:e.getPropertyValue(`--p-cyan-400`),pointHoverBackgroundColor:t,pointHoverBorderColor:e.getPropertyValue(`--p-cyan-400`),data:[28,48,40,19,96,27,100]}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`);return{plugins:{legend:{labels:{color:t}}},scales:{r:{grid:{color:n}}}}}}},ge={class:`card flex justify-center`};function _e(r,i,c,d,f,p){let h=m,g=x,_=v;return n(),a(o,null,[u(h,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`A radar chart is a graphical method of displaying multivariate data in the form of a two-dimensional chart of three or more quantitative variables represented on axes starting from the same point.`,-1)]]),_:1},16),s(`div`,ge,[u(g,{type:`radar`,data:f.chartData,options:f.chartOptions,class:`w-full md:w-[30rem]`},null,8,[`data`,`options`])]),u(_,{code:f.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var ve=d(he,[[`render`,_e]]),ye={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
<Chart type="bar" :data="chartData" :options="chartOptions" class="h-[30rem]" />
`,options:`
<template>
    <div class="card">
        <Chart type="bar" :data="chartData" :options="chartOptions" class="h-[30rem]" />
    </div>
</template>

<script>
export default {
    data() {
        return {
            chartData: null,
            chartOptions: null
        };
    },
    mounted() {
        this.chartData = this.setChartData();
        this.chartOptions = this.setChartOptions();
    },
    methods: {
        setChartData() {
            const documentStyle = getComputedStyle(document.documentElement);

            return {
                labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
                datasets: [
                    {
                        type: 'bar',
                        label: 'Dataset 1',
                        backgroundColor: documentStyle.getPropertyValue('--p-cyan-500'),
                        data: [50, 25, 12, 48, 90, 76, 42]
                    },
                    {
                        type: 'bar',
                        label: 'Dataset 2',
                        backgroundColor: documentStyle.getPropertyValue('--p-gray-500'),
                        data: [21, 84, 24, 75, 37, 65, 34]
                    },
                    {
                        type: 'bar',
                        label: 'Dataset 3',
                        backgroundColor: documentStyle.getPropertyValue('--p-orange-500'),
                        data: [41, 52, 24, 74, 23, 21, 32]
                    }
                ]
            };
        },
        setChartOptions() {
            const documentStyle = getComputedStyle(document.documentElement);
            const textColor = documentStyle.getPropertyValue('--p-text-color');
            const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
            const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

            return {
                maintainAspectRatio: false,
                aspectRatio: 0.8,
                plugins: {
                    tooltips: {
                        mode: 'index',
                        intersect: false
                    },
                    legend: {
                        labels: {
                            color: textColor
                        }
                    }
                },
                scales: {
                    x: {
                        stacked: true,
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder
                        }
                    },
                    y: {
                        stacked: true,
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder
                        }
                    }
                }
            };
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Chart type="bar" :data="chartData" :options="chartOptions" class="h-[30rem]" />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});

const chartData = ref();
const chartOptions = ref();

const setChartData = () =>  {
    const documentStyle = getComputedStyle(document.documentElement);

    return {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
        datasets: [
            {
                type: 'bar',
                label: 'Dataset 1',
                backgroundColor: documentStyle.getPropertyValue('--p-cyan-500'),
                data: [50, 25, 12, 48, 90, 76, 42]
            },
            {
                type: 'bar',
                label: 'Dataset 2',
                backgroundColor: documentStyle.getPropertyValue('--p-gray-500'),
                data: [21, 84, 24, 75, 37, 65, 34]
            },
            {
                type: 'bar',
                label: 'Dataset 3',
                backgroundColor: documentStyle.getPropertyValue('--p-orange-500'),
                data: [41, 52, 24, 74, 23, 21, 32]
            }
        ]
    };
};
const setChartOptions = () =>  {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
    const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

    return {
        maintainAspectRatio: false,
        aspectRatio: 0.8,
        plugins: {
            tooltips: {
                mode: 'index',
                intersect: false
            },
            legend: {
                labels: {
                    color: textColor
                }
            }
        },
        scales: {
            x: {
                stacked: true,
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            },
            y: {
                stacked: true,
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            }
        }
    };
}
<\/script>
`}}},beforeUnmount(){f.off(`dark-mode-toggle-complete`,this.redrawListener),f.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},f.on(`theme-palette-change`,this.redrawListener),f.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`January`,`February`,`March`,`April`,`May`,`June`,`July`],datasets:[{type:`bar`,label:`Dataset 1`,backgroundColor:e.getPropertyValue(`--p-cyan-500`),data:[50,25,12,48,90,76,42]},{type:`bar`,label:`Dataset 2`,backgroundColor:e.getPropertyValue(`--p-gray-500`),data:[21,84,24,75,37,65,34]},{type:`bar`,label:`Dataset 3`,backgroundColor:e.getPropertyValue(`--p-orange-500`),data:[41,52,24,74,23,21,32]}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{maintainAspectRatio:!1,aspectRatio:.8,plugins:{tooltips:{mode:`index`,intersect:!1},legend:{labels:{color:t}}},scales:{x:{stacked:!0,ticks:{color:n},grid:{color:r}},y:{stacked:!0,ticks:{color:n},grid:{color:r}}}}}}},be={class:`card`};function xe(r,i,d,f,p,h){let g=m,_=x,y=v;return n(),a(o,null,[u(g,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,[c(`Bars can be stacked on top of each other when `),s(`i`,null,`stacked`),c(` option of a scale is enabled.`)],-1)]]),_:1},16),s(`div`,be,[u(_,{type:`bar`,data:p.chartData,options:p.chartOptions,class:`h-[30rem]`},null,8,[`data`,`options`])]),u(y,{code:p.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var Se=d(ye,[[`render`,xe]]),Ce={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
<Chart type="bar" :data="chartData" :options="chartOptions" class="h-[30rem]"  />
`,options:`
<template>
    <div class="card">
        <Chart type="bar" :data="chartData" :options="chartOptions" class="h-[30rem]"  />
    </div>
</template>

<script>
export default {
    data() {
        return {
            chartData: null,
            chartOptions: null
        };
    },
    mounted() {
        this.chartData = this.setChartData();
        this.chartOptions = this.setChartOptions();
    },
    methods: {
        setChartData() {
            const documentStyle = getComputedStyle(document.documentElement);

            return {
                labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
                datasets: [
                    {
                        label: 'My First dataset',
                        backgroundColor: documentStyle.getPropertyValue('--p-cyan-500'),
                        borderColor: documentStyle.getPropertyValue('--p-cyan-500'),
                        data: [65, 59, 80, 81, 56, 55, 40]
                    },
                    {
                        label: 'My Second dataset',
                        backgroundColor: documentStyle.getPropertyValue('--p-gray-500'),
                        borderColor: documentStyle.getPropertyValue('--p-gray-500'),
                        data: [28, 48, 40, 19, 86, 27, 90]
                    }
                ]
            };
        },
        setChartOptions() {
            const documentStyle = getComputedStyle(document.documentElement);
            const textColor = documentStyle.getPropertyValue('--p-text-color');
            const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
            const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

            return {
                maintainAspectRatio: false,
                aspectRatio: 0.8,
                plugins: {
                    legend: {
                        labels: {
                            color: textColor
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: textColorSecondary,
                            font: {
                                weight: 500
                            }
                        },
                        grid: {
                            display: false,
                            drawBorder: false
                        }
                    },
                    y: {
                        ticks: {
                            color: textColorSecondary
                        },
                        grid: {
                            color: surfaceBorder,
                            drawBorder: false
                        }
                    }
                }
            };
        }
    }
};
<\/script>
`,composition:`
<template>
    <div class="card">
        <Chart type="bar" :data="chartData" :options="chartOptions" class="h-[30rem]"  />
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});

const chartData = ref();
const chartOptions = ref();

const setChartData = () => {
    const documentStyle = getComputedStyle(document.documentElement);

    return {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
        datasets: [
            {
                label: 'My First dataset',
                backgroundColor: documentStyle.getPropertyValue('--p-cyan-500'),
                borderColor: documentStyle.getPropertyValue('--p-cyan-500'),
                data: [65, 59, 80, 81, 56, 55, 40]
            },
            {
                label: 'My Second dataset',
                backgroundColor: documentStyle.getPropertyValue('--p-gray-500'),
                borderColor: documentStyle.getPropertyValue('--p-gray-500'),
                data: [28, 48, 40, 19, 86, 27, 90]
            }
        ]
    };
};
const setChartOptions = () => {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
    const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

    return {
        maintainAspectRatio: false,
        aspectRatio: 0.8,
        plugins: {
            legend: {
                labels: {
                    color: textColor
                }
            }
        },
        scales: {
            x: {
                ticks: {
                    color: textColorSecondary,
                    font: {
                        weight: 500
                    }
                },
                grid: {
                    display: false,
                    drawBorder: false
                }
            },
            y: {
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder,
                    drawBorder: false
                }
            }
        }
    };
}
<\/script>
`}}},beforeUnmount(){f.off(`dark-mode-toggle-complete`,this.redrawListener),f.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},f.on(`theme-palette-change`,this.redrawListener),f.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`January`,`February`,`March`,`April`,`May`,`June`,`July`],datasets:[{label:`My First dataset`,backgroundColor:e.getPropertyValue(`--p-cyan-500`),borderColor:e.getPropertyValue(`--p-cyan-500`),data:[65,59,80,81,56,55,40]},{label:`My Second dataset`,backgroundColor:e.getPropertyValue(`--p-gray-500`),borderColor:e.getPropertyValue(`--p-gray-500`),data:[28,48,40,19,86,27,90]}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{maintainAspectRatio:!1,aspectRatio:.8,plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n,font:{weight:500}},grid:{display:!1,drawBorder:!1}},y:{ticks:{color:n},grid:{color:r,drawBorder:!1}}}}}}},we={class:`card`};function Te(r,i,c,d,f,p){let h=m,g=x,_=v;return n(),a(o,null,[u(h,e(l(r.$attrs)),{default:t(()=>[...i[0]||=[s(`p`,null,`A bar chart or bar graph is a chart that presents grouped data with rectangular bars with lengths proportional to the values that they represent.`,-1)]]),_:1},16),s(`div`,we,[u(g,{type:`bar`,data:f.chartData,options:f.chartOptions,class:`h-[30rem]`},null,8,[`data`,`options`])]),u(_,{code:f.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var Ee=d(Ce,[[`render`,Te]]),De={data(){return{chartData:null,chartOptions:null,docs:[{data:b(`Chart`),key:`Chart`}]}},beforeUnmount(){f.off(`dark-mode-toggle-complete`,this.redrawListener),f.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},f.on(`theme-palette-change`,this.redrawListener),f.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){return{labels:[`Q1`,`Q2`,`Q3`,`Q4`],datasets:[{label:`Sales`,data:[540,325,702,620],backgroundColor:[`rgba(249, 115, 22, 0.2)`,`rgba(6, 182, 212, 0.2)`,`rgb(107, 114, 128, 0.2)`,`rgba(139, 92, 246, 0.2)`],borderColor:[`rgb(249, 115, 22)`,`rgb(6, 182, 212)`,`rgb(107, 114, 128)`,`rgb(139, 92, 246)`],borderWidth:1}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n},grid:{color:r}},y:{beginAtZero:!0,ticks:{color:n},grid:{color:r}}}}}}};function Oe(e,i,a,o,s,c){let l=x,d=ee;return n(),r(d,{docs:s.docs},{default:t(()=>[u(l,{type:`bar`,data:s.chartData,options:s.chartOptions},null,8,[`data`,`options`])]),_:1},8,[`docs`])}var ke=d(De,[[`render`,Oe]]),Ae={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ke},{id:`pt.doc.chart`,label:`Chart PT Options`,component:g,data:b(`Chart`)}]}}},je={class:`doc-main`};function Me(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,je,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Chart Pass Through`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var Ne=d(Ae,[[`render`,Me]]),Pe={};function $(i,a){let o=m;return n(),r(o,e(l(i.$attrs)),{default:t(()=>[...a[0]||=[s(`p`,null,[c(` Visit `),s(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),c(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Fe=d(Pe,[[`render`,$]]),Ie={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:g,data:y(`Chart`)}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Fe}]}]}}},Le={class:`doc-main`};function Re(e,t,r,i,c,l){let d=p,f=h;return n(),a(o,null,[s(`div`,Le,[t[0]||=s(`div`,{class:`doc-intro`},[s(`h1`,null,`Chart Theming`)],-1),u(d,{docs:c.docs},null,8,[`docs`])]),u(f,{docs:c.docs},null,8,[`docs`])],64)}var ze=d(Ie,[[`render`,Re]]),Be={data(){return{docs:[{id:`import`,label:`Import`,component:G},{id:`chartjs`,label:`Chart.js`,component:A},{id:`basic`,label:`Basic`,component:D},{id:`pie`,label:`Pie`,component:ue},{id:`doughnut`,label:`Doughnut`,component:R},{id:`vertical`,label:`Vertical Bar`,component:Ee},{id:`horizontal`,label:`Horizontal Bar`,component:H},{id:`stacked`,label:`Stacked Bar`,component:Se},{id:`line`,label:`Line`,component:Y},{id:`multiaxis`,label:`Multi Axis`,component:oe},{id:`linestyles`,label:`Line Styles`,component:ne},{id:`polararea`,label:`Polar Area`,component:me},{id:`radar`,label:`Radar`,component:ve},{id:`combo`,label:`Combo`,component:P},{id:`accessibility`,label:`Accessibility`,component:C}],ptComponent:Ne,themingDoc:ze}}};function Ve(e,t,i,a,o,s){let c=_;return n(),r(c,{title:`Vue Chart Component`,header:`Chart`,description:`Chart components are based on Chart.js, an open source HTML5 based charting library.`,componentDocs:o.docs,apiDocs:[`Chart`],ptTabComponent:o.ptComponent,themingDocs:o.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var He=d(Be,[[`render`,Ve]]);export{He as default};