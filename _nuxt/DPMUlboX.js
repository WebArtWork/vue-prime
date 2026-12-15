//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Rn as i,Un as a,Yn as o,_ as s,d as c,jr as l,lr as u,nr as d,yr as f}from"#entry";import{n as p,r as m,t as h}from"./B8afjFUy.js";import{t as g}from"./DOkw7HVA.js";import{t as _}from"./CAhXfCIh.js";import{r as v,t as ee}from"./CX0eGGVu.js";import{n as te,t as y}from"./BVho7Rb6.js";import{t as b}from"./DPxNq1LU.js";var x={data(){return{code:{basic:`
<Chart type="line" :data="data" :canvasProps="{'role': 'img', 'aria-label': 'Data'}" />
`}}}};function S(e,r,i,s,c,l){return u(),a(m,d({id:`accessibility`,label:`Accessibility`},e.$attrs),{default:f(()=>[r[0]||=t(`h3`,null,`Screen Reader`,-1),r[1]||=t(`p`,null,[n(` Chart components internally use `),t(`i`,null,`canvas`),n(` element, refer to the `),t(`a`,{href:`https://www.chartjs.org/docs/latest/general/accessibility.html`},`Chart.js accessibility`),n(` guide for more information. The canvas element can be customized with `),t(`i`,null,`canvasProps`),n(` property to define aria roles and properties, in addition any content inside the component is directly passed as a child of the canvas to be able to provide fallback content like a table. `)],-1),o(g,d({code:c.code,hideToggleCode:``,hideStackBlitz:``},e.$attrs),null,16,[`code`])]),_:1},16)}var C=s(x,[[`render`,S]]),w={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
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
`}}},beforeUnmount(){c.off(`dark-mode-toggle-complete`,this.redrawListener),c.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},c.on(`theme-palette-change`,this.redrawListener),c.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){return{labels:[`Q1`,`Q2`,`Q3`,`Q4`],datasets:[{label:`Sales`,data:[540,325,702,620],backgroundColor:[`rgba(249, 115, 22, 0.2)`,`rgba(6, 182, 212, 0.2)`,`rgb(107, 114, 128, 0.2)`,`rgba(139, 92, 246, 0.2)`],borderColor:[`rgb(249, 115, 22)`,`rgb(6, 182, 212)`,`rgb(107, 114, 128)`,`rgb(139, 92, 246)`],borderWidth:1}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n},grid:{color:r}},y:{beginAtZero:!0,ticks:{color:n},grid:{color:r}}}}}}},T={class:`card`};function E(a,s,c,d,p,h){let v=_;return u(),e(i,null,[o(m,l(r(a.$attrs)),{default:f(()=>[...s[0]||=[t(`p`,null,[n(` A chart is configured with 3 properties; `),t(`i`,null,`type`),n(`, `),t(`i`,null,`data`),n(` and `),t(`i`,null,`options`),n(`. Chart type is defined using the `),t(`i`,null,`type`),n(` property that accepts `),t(`i`,null,`pie`),n(`, `),t(`i`,null,`doughnut`),n(`, `),t(`i`,null,`line`),n(`, `),t(`i`,null,`bar`),n(`, `),t(`i`,null,`radar`),n(` and `),t(`i`,null,`polarArea`),n(` as a value. The `),t(`i`,null,`data`),n(` defines datasets represented with the chart and the `),t(`i`,null,`options`),n(` provide numerous customization options to customize the presentation. `)],-1)]]),_:1},16),t(`div`,T,[o(v,{type:`bar`,data:p.chartData,options:p.chartOptions},null,8,[`data`,`options`])]),o(g,{code:p.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var D=s(w,[[`render`,E]]),O={data(){return{code:{basic:`
npm install chart.js
`}}}};function k(a,s,c,d,p,h){return u(),e(i,null,[o(m,l(r(a.$attrs)),{default:f(()=>[...s[0]||=[t(`p`,null,[n(`Chart component uses `),t(`a`,{href:`https://chartjs.org/`},`Chart.JS`),n(` underneath so it needs to be installed as a dependency.`)],-1)]]),_:1},16),o(g,{code:p.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var A=s(O,[[`render`,k]]),j={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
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
`}}},beforeUnmount(){c.off(`dark-mode-toggle-complete`,this.redrawListener),c.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},c.on(`theme-palette-change`,this.redrawListener),c.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`January`,`February`,`March`,`April`,`May`,`June`,`July`],datasets:[{type:`line`,label:`Dataset 1`,borderColor:e.getPropertyValue(`--p-orange-500`),borderWidth:2,fill:!1,tension:.4,data:[50,25,12,48,56,76,42]},{type:`bar`,label:`Dataset 2`,backgroundColor:e.getPropertyValue(`--p-gray-500`),data:[21,84,24,75,37,65,34],borderColor:`white`,borderWidth:2},{type:`bar`,label:`Dataset 3`,backgroundColor:e.getPropertyValue(`--p-cyan-500`),data:[41,52,24,74,23,21,32]}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{maintainAspectRatio:!1,aspectRatio:.6,plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n},grid:{color:r}},y:{ticks:{color:n},grid:{color:r}}}}}}},M={class:`card`};function N(a,s,c,d,p,h){let v=_;return u(),e(i,null,[o(m,l(r(a.$attrs)),{default:f(()=>[...s[0]||=[t(`p`,null,[n(`Different chart types can be combined in the same graph usign the `),t(`i`,null,`type`),n(` option of a dataset.`)],-1)]]),_:1},16),t(`div`,M,[o(v,{type:`bar`,data:p.chartData,options:p.chartOptions,class:`h-[30rem]`},null,8,[`data`,`options`])]),o(g,{code:p.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var P=s(j,[[`render`,N]]),F={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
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
`}}},beforeUnmount(){c.off(`dark-mode-toggle-complete`,this.redrawListener),c.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},c.on(`theme-palette-change`,this.redrawListener),c.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`A`,`B`,`C`],datasets:[{data:[300,50,100],backgroundColor:[e.getPropertyValue(`--p-cyan-500`),e.getPropertyValue(`--p-orange-500`),e.getPropertyValue(`--p-gray-500`)],hoverBackgroundColor:[e.getPropertyValue(`--p-cyan-400`),e.getPropertyValue(`--p-orange-400`),e.getPropertyValue(`--p-gray-400`)]}]}},setChartOptions(){return{plugins:{legend:{labels:{cutout:`60%`,color:getComputedStyle(document.documentElement).getPropertyValue(`--p-text-color`)}}}}}}},I={class:`card flex justify-center`};function L(n,a,s,c,d,p){let h=_;return u(),e(i,null,[o(m,l(r(n.$attrs)),{default:f(()=>[...a[0]||=[t(`p`,null,`A doughnut chart is a variant of the pie chart, with a blank center allowing for additional information about the data as a whole to be included.`,-1)]]),_:1},16),t(`div`,I,[o(h,{type:`doughnut`,data:d.chartData,options:d.chartOptions,class:`w-full md:w-[30rem]`},null,8,[`data`,`options`])]),o(g,{code:d.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var R=s(F,[[`render`,L]]),z={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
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
`}}},beforeUnmount(){c.off(`dark-mode-toggle-complete`,this.redrawListener),c.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},c.on(`theme-palette-change`,this.redrawListener),c.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`January`,`February`,`March`,`April`,`May`,`June`,`July`],datasets:[{label:`My First dataset`,backgroundColor:e.getPropertyValue(`--p-cyan-500`),borderColor:e.getPropertyValue(`--p-cyan-500`),data:[65,59,80,81,56,55,40]},{label:`My Second dataset`,backgroundColor:e.getPropertyValue(`--p-gray-500`),borderColor:e.getPropertyValue(`--p-gray-500`),data:[28,48,40,19,86,27,90]}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{indexAxis:`y`,maintainAspectRatio:!1,aspectRatio:.8,plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n,font:{weight:500}},grid:{display:!1,drawBorder:!1}},y:{ticks:{color:n},grid:{color:r,drawBorder:!1}}}}}}},B={class:`card`};function V(a,s,c,d,p,h){let v=_;return u(),e(i,null,[o(m,l(r(a.$attrs)),{default:f(()=>[...s[0]||=[t(`p`,null,[n(`A bar chart is rendered horizontally when `),t(`i`,null,`indexAxis`),n(` option is set as `),t(`i`,null,`y`),n(`.`)],-1)]]),_:1},16),t(`div`,B,[o(v,{type:`bar`,data:p.chartData,options:p.chartOptions,class:`h-[30rem]`},null,8,[`data`,`options`])]),o(g,{code:p.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var H=s(z,[[`render`,V]]),U={data(){return{code:{basic:`
import Chart from '@wawjs/vue-prime/chart';
`}}}};function W(t,n,a,s,c,d){return u(),e(i,null,[o(m,l(r(t.$attrs)),null,16),o(g,{code:c.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])],64)}var G=s(U,[[`render`,W]]),K={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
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
`}}},beforeUnmount(){c.off(`dark-mode-toggle-complete`,this.redrawListener),c.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},c.on(`theme-palette-change`,this.redrawListener),c.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`January`,`February`,`March`,`April`,`May`,`June`,`July`],datasets:[{label:`First Dataset`,data:[65,59,80,81,56,55,40],fill:!1,borderColor:e.getPropertyValue(`--p-cyan-500`),tension:.4},{label:`Second Dataset`,data:[28,48,40,19,86,27,90],fill:!1,borderColor:e.getPropertyValue(`--p-gray-500`),tension:.4}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{maintainAspectRatio:!1,aspectRatio:.6,plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n},grid:{color:r}},y:{ticks:{color:n},grid:{color:r}}}}}}},q={class:`card`};function J(n,a,s,c,d,p){let h=_;return u(),e(i,null,[o(m,l(r(n.$attrs)),{default:f(()=>[...a[0]||=[t(`p`,null,`A line chart or line graph is a type of chart which displays information as a series of data points called 'markers' connected by straight line segments.`,-1)]]),_:1},16),t(`div`,q,[o(h,{type:`line`,data:d.chartData,options:d.chartOptions,class:`h-[30rem]`},null,8,[`data`,`options`])]),o(g,{code:d.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var Y=s(K,[[`render`,J]]),X={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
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
`}}},beforeUnmount(){c.off(`dark-mode-toggle-complete`,this.redrawListener),c.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},c.on(`theme-palette-change`,this.redrawListener),c.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`January`,`February`,`March`,`April`,`May`,`June`,`July`],datasets:[{label:`First Dataset`,data:[65,59,80,81,56,55,40],fill:!1,tension:.4,borderColor:e.getPropertyValue(`--p-cyan-500`)},{label:`Second Dataset`,data:[28,48,40,19,86,27,90],fill:!1,borderDash:[5,5],tension:.4,borderColor:e.getPropertyValue(`--p-orange-500`)},{label:`Third Dataset`,data:[12,51,62,33,21,62,45],fill:!0,borderColor:e.getPropertyValue(`--p-gray-500`),tension:.4,backgroundColor:`rgba(107, 114, 128, 0.2)`}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{maintainAspectRatio:!1,aspectRatio:.6,plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n},grid:{color:r}},y:{ticks:{color:n},grid:{color:r}}}}}}},Z={class:`card`};function Q(n,a,s,c,d,p){let h=_;return u(),e(i,null,[o(m,l(r(n.$attrs)),{default:f(()=>[...a[0]||=[t(`p`,null,`Various styles of a line series can be customized to display customizations like an area chart.`,-1)]]),_:1},16),t(`div`,Z,[o(h,{type:`line`,data:d.chartData,options:d.chartOptions,class:`h-[30rem]`},null,8,[`data`,`options`])]),o(g,{code:d.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var ne=s(X,[[`render`,Q]]),re={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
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
`}}},beforeUnmount(){c.off(`dark-mode-toggle-complete`,this.redrawListener),c.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},c.on(`theme-palette-change`,this.redrawListener),c.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`January`,`February`,`March`,`April`,`May`,`June`,`July`],datasets:[{label:`Dataset 1`,fill:!1,borderColor:e.getPropertyValue(`--p-cyan-500`),yAxisID:`y`,tension:.4,data:[65,59,80,81,56,55,10]},{label:`Dataset 2`,fill:!1,borderColor:e.getPropertyValue(`--p-gray-500`),yAxisID:`y1`,tension:.4,data:[28,48,40,19,86,27,90]}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{stacked:!1,maintainAspectRatio:!1,aspectRatio:.6,plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n},grid:{color:r}},y:{type:`linear`,display:!0,position:`left`,ticks:{color:n},grid:{color:r}},y1:{type:`linear`,display:!0,position:`right`,ticks:{color:n},grid:{drawOnChartArea:!1,color:r}}}}}}},ie={class:`card`};function ae(a,s,c,d,p,h){let v=_;return u(),e(i,null,[o(m,l(r(a.$attrs)),{default:f(()=>[...s[0]||=[t(`p`,null,[n(`Multiple axes can be added using the `),t(`i`,null,`scales`),n(` option.`)],-1)]]),_:1},16),t(`div`,ie,[o(v,{type:`line`,data:p.chartData,options:p.chartOptions,class:`h-[30rem]`},null,8,[`data`,`options`])]),o(g,{code:p.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var oe=s(re,[[`render`,ae]]),se={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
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
`}}},beforeUnmount(){c.off(`dark-mode-toggle-complete`,this.redrawListener),c.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},c.on(`theme-palette-change`,this.redrawListener),c.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`A`,`B`,`C`],datasets:[{data:[540,325,702],backgroundColor:[e.getPropertyValue(`--p-cyan-500`),e.getPropertyValue(`--p-orange-500`),e.getPropertyValue(`--p-gray-500`)],hoverBackgroundColor:[e.getPropertyValue(`--p-cyan-400`),e.getPropertyValue(`--p-orange-400`),e.getPropertyValue(`--p-gray-400`)]}]}},setChartOptions(){return{plugins:{legend:{labels:{usePointStyle:!0,color:getComputedStyle(document.documentElement).getPropertyValue(`--p-text-color`)}}}}}}},ce={class:`card flex justify-center`};function le(n,a,s,c,d,p){let h=_;return u(),e(i,null,[o(m,l(r(n.$attrs)),{default:f(()=>[...a[0]||=[t(`p`,null,`A pie chart is a circular statistical graphic which is divided into slices to illustrate numerical proportion.`,-1)]]),_:1},16),t(`div`,ce,[o(h,{type:`pie`,data:d.chartData,options:d.chartOptions,class:`w-full md:w-[30rem]`},null,8,[`data`,`options`])]),o(g,{code:d.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var ue=s(se,[[`render`,le]]),de={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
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
`}}},beforeUnmount(){c.off(`dark-mode-toggle-complete`,this.redrawListener),c.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},c.on(`theme-palette-change`,this.redrawListener),c.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{datasets:[{data:[11,16,7,3,14],backgroundColor:[e.getPropertyValue(`--p-pink-500`),e.getPropertyValue(`--p-gray-500`),e.getPropertyValue(`--p-orange-500`),e.getPropertyValue(`--p-purple-500`),e.getPropertyValue(`--p-cyan-500`)],label:`My dataset`}],labels:[`Pink`,`Gray`,`Orange`,`Purple`,`Cyan`]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-content-border-color`);return{plugins:{legend:{labels:{color:t}}},scales:{r:{grid:{color:n}}}}}}},fe={class:`card flex justify-center`};function pe(n,a,s,c,d,p){let h=_;return u(),e(i,null,[o(m,l(r(n.$attrs)),{default:f(()=>[...a[0]||=[t(`p`,null,`Polar area charts are similar to pie charts, but each segment has the same angle - the radius of the segment differs depending on the value.`,-1)]]),_:1},16),t(`div`,fe,[o(h,{type:`polarArea`,data:d.chartData,options:d.chartOptions,class:`w-full md:w-[30rem]`},null,8,[`data`,`options`])]),o(g,{code:d.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var me=s(de,[[`render`,pe]]),he={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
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
`}}},beforeUnmount(){c.off(`dark-mode-toggle-complete`,this.redrawListener),c.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},c.on(`theme-palette-change`,this.redrawListener),c.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`);return{labels:[`Eating`,`Drinking`,`Sleeping`,`Designing`,`Coding`,`Cycling`,`Running`],datasets:[{label:`My First dataset`,borderColor:e.getPropertyValue(`--p-gray-400`),pointBackgroundColor:e.getPropertyValue(`--p-gray-400`),pointBorderColor:e.getPropertyValue(`--p-gray-400`),pointHoverBackgroundColor:t,pointHoverBorderColor:e.getPropertyValue(`--p-gray-400`),data:[65,59,90,81,56,55,40]},{label:`My Second dataset`,borderColor:e.getPropertyValue(`--p-cyan-400`),pointBackgroundColor:e.getPropertyValue(`--p-cyan-400`),pointBorderColor:e.getPropertyValue(`--p-cyan-400`),pointHoverBackgroundColor:t,pointHoverBorderColor:e.getPropertyValue(`--p-cyan-400`),data:[28,48,40,19,96,27,100]}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`);return{plugins:{legend:{labels:{color:t}}},scales:{r:{grid:{color:n}}}}}}},ge={class:`card flex justify-center`};function _e(n,a,s,c,d,p){let h=_;return u(),e(i,null,[o(m,l(r(n.$attrs)),{default:f(()=>[...a[0]||=[t(`p`,null,`A radar chart is a graphical method of displaying multivariate data in the form of a two-dimensional chart of three or more quantitative variables represented on axes starting from the same point.`,-1)]]),_:1},16),t(`div`,ge,[o(h,{type:`radar`,data:d.chartData,options:d.chartOptions,class:`w-full md:w-[30rem]`},null,8,[`data`,`options`])]),o(g,{code:d.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var ve=s(he,[[`render`,_e]]),ye={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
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
`}}},beforeUnmount(){c.off(`dark-mode-toggle-complete`,this.redrawListener),c.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},c.on(`theme-palette-change`,this.redrawListener),c.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`January`,`February`,`March`,`April`,`May`,`June`,`July`],datasets:[{type:`bar`,label:`Dataset 1`,backgroundColor:e.getPropertyValue(`--p-cyan-500`),data:[50,25,12,48,90,76,42]},{type:`bar`,label:`Dataset 2`,backgroundColor:e.getPropertyValue(`--p-gray-500`),data:[21,84,24,75,37,65,34]},{type:`bar`,label:`Dataset 3`,backgroundColor:e.getPropertyValue(`--p-orange-500`),data:[41,52,24,74,23,21,32]}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{maintainAspectRatio:!1,aspectRatio:.8,plugins:{tooltips:{mode:`index`,intersect:!1},legend:{labels:{color:t}}},scales:{x:{stacked:!0,ticks:{color:n},grid:{color:r}},y:{stacked:!0,ticks:{color:n},grid:{color:r}}}}}}},be={class:`card`};function xe(a,s,c,d,p,h){let v=_;return u(),e(i,null,[o(m,l(r(a.$attrs)),{default:f(()=>[...s[0]||=[t(`p`,null,[n(`Bars can be stacked on top of each other when `),t(`i`,null,`stacked`),n(` option of a scale is enabled.`)],-1)]]),_:1},16),t(`div`,be,[o(v,{type:`bar`,data:p.chartData,options:p.chartOptions,class:`h-[30rem]`},null,8,[`data`,`options`])]),o(g,{code:p.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var Se=s(ye,[[`render`,xe]]),Ce={redrawListener:null,data(){return{chartData:null,chartOptions:null,code:{basic:`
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
`}}},beforeUnmount(){c.off(`dark-mode-toggle-complete`,this.redrawListener),c.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},c.on(`theme-palette-change`,this.redrawListener),c.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){let e=getComputedStyle(document.documentElement);return{labels:[`January`,`February`,`March`,`April`,`May`,`June`,`July`],datasets:[{label:`My First dataset`,backgroundColor:e.getPropertyValue(`--p-cyan-500`),borderColor:e.getPropertyValue(`--p-cyan-500`),data:[65,59,80,81,56,55,40]},{label:`My Second dataset`,backgroundColor:e.getPropertyValue(`--p-gray-500`),borderColor:e.getPropertyValue(`--p-gray-500`),data:[28,48,40,19,86,27,90]}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{maintainAspectRatio:!1,aspectRatio:.8,plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n,font:{weight:500}},grid:{display:!1,drawBorder:!1}},y:{ticks:{color:n},grid:{color:r,drawBorder:!1}}}}}}},we={class:`card`};function Te(n,a,s,c,d,p){let h=_;return u(),e(i,null,[o(m,l(r(n.$attrs)),{default:f(()=>[...a[0]||=[t(`p`,null,`A bar chart or bar graph is a chart that presents grouped data with rectangular bars with lengths proportional to the values that they represent.`,-1)]]),_:1},16),t(`div`,we,[o(h,{type:`bar`,data:d.chartData,options:d.chartOptions,class:`h-[30rem]`},null,8,[`data`,`options`])]),o(g,{code:d.code,dependencies:{"chart.js":`3.3.2`},component:`Chart`},null,8,[`code`])],64)}var Ee=s(Ce,[[`render`,Te]]),De={data(){return{chartData:null,chartOptions:null,docs:[{data:y(`Chart`),key:`Chart`}]}},beforeUnmount(){c.off(`dark-mode-toggle-complete`,this.redrawListener),c.off(`theme-palette-change`,this.redrawListener)},mounted(){this.chartData=this.setChartData(),this.chartOptions=this.setChartOptions(),this.redrawListener=()=>{this.chartOptions=this.setChartOptions()},c.on(`theme-palette-change`,this.redrawListener),c.on(`dark-mode-toggle-complete`,this.redrawListener)},methods:{setChartData(){return{labels:[`Q1`,`Q2`,`Q3`,`Q4`],datasets:[{label:`Sales`,data:[540,325,702,620],backgroundColor:[`rgba(249, 115, 22, 0.2)`,`rgba(6, 182, 212, 0.2)`,`rgb(107, 114, 128, 0.2)`,`rgba(139, 92, 246, 0.2)`],borderColor:[`rgb(249, 115, 22)`,`rgb(6, 182, 212)`,`rgb(107, 114, 128)`,`rgb(139, 92, 246)`],borderWidth:1}]}},setChartOptions(){let e=getComputedStyle(document.documentElement),t=e.getPropertyValue(`--p-text-color`),n=e.getPropertyValue(`--p-text-muted-color`),r=e.getPropertyValue(`--p-content-border-color`);return{plugins:{legend:{labels:{color:t}}},scales:{x:{ticks:{color:n},grid:{color:r}},y:{beginAtZero:!0,ticks:{color:n},grid:{color:r}}}}}}};function Oe(e,t,n,r,i,s){let c=_;return u(),a(b,{docs:i.docs},{default:f(()=>[o(c,{type:`bar`,data:i.chartData,options:i.chartOptions},null,8,[`data`,`options`])]),_:1},8,[`docs`])}var ke=s(De,[[`render`,Oe]]),Ae={data(){return{docs:[{id:`pt.viewer`,label:`Viewer`,component:ke},{id:`pt.doc.chart`,label:`Chart PT Options`,component:v,data:y(`Chart`)}]}}},je={class:`doc-main`};function Me(n,r,a,s,c,l){return u(),e(i,null,[t(`div`,je,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Chart Pass Through`)],-1),o(p,{docs:c.docs},null,8,[`docs`])]),o(h,{docs:c.docs},null,8,[`docs`])],64)}var Ne=s(Ae,[[`render`,Me]]),Pe={};function $(e,i){return u(),a(m,l(r(e.$attrs)),{default:f(()=>[...i[0]||=[t(`p`,null,[n(` Visit `),t(`a`,{href:`https://github.com/WebArtWork/vue-prime-tailwind`,target:`_blank`,rel:`noopener noreferrer`,class:`doc-link`},`Tailwind Presets`),n(` project for detailed documentation, examples and ready-to-use presets about how to style PrimeVue components with Tailwind CSS. `)],-1)]]),_:1},16)}var Fe=s(Pe,[[`render`,$]]),Ie={data(){return{docs:[{id:`theming.styled`,label:`Styled`,children:[{id:`theming.classes`,label:`CSS Classes`,description:`List of class names used in the styled mode.`,component:v,data:te(`Chart`)}]},{id:`theming.unstyled`,label:`Unstyled`,description:`Theming is implemented with the pass through properties in unstyled mode.`,children:[{id:`theming.tailwind`,label:`Tailwind`,component:Fe}]}]}}},Le={class:`doc-main`};function Re(n,r,a,s,c,l){return u(),e(i,null,[t(`div`,Le,[r[0]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Chart Theming`)],-1),o(p,{docs:c.docs},null,8,[`docs`])]),o(h,{docs:c.docs},null,8,[`docs`])],64)}var ze=s(Ie,[[`render`,Re]]),Be={data(){return{docs:[{id:`import`,label:`Import`,component:G},{id:`chartjs`,label:`Chart.js`,component:A},{id:`basic`,label:`Basic`,component:D},{id:`pie`,label:`Pie`,component:ue},{id:`doughnut`,label:`Doughnut`,component:R},{id:`vertical`,label:`Vertical Bar`,component:Ee},{id:`horizontal`,label:`Horizontal Bar`,component:H},{id:`stacked`,label:`Stacked Bar`,component:Se},{id:`line`,label:`Line`,component:Y},{id:`multiaxis`,label:`Multi Axis`,component:oe},{id:`linestyles`,label:`Line Styles`,component:ne},{id:`polararea`,label:`Polar Area`,component:me},{id:`radar`,label:`Radar`,component:ve},{id:`combo`,label:`Combo`,component:P},{id:`accessibility`,label:`Accessibility`,component:C}],ptComponent:Ne,themingDoc:ze}}};function Ve(e,t,n,r,i,o){return u(),a(ee,{title:`Vue Chart Component`,header:`Chart`,description:`Chart components are based on Chart.js, an open source HTML5 based charting library.`,componentDocs:i.docs,apiDocs:[`Chart`],ptTabComponent:i.ptComponent,themingDocs:i.themingDoc},null,8,[`componentDocs`,`ptTabComponent`,`themingDocs`])}var He=s(Be,[[`render`,Ve]]);export{He as default};