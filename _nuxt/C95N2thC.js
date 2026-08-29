import{Nt as e,Q as t,R as n,d as r,p as i,u as a,v as o,w as s,y as c}from"./C0jfPRRZ.js";import{t as l}from"./BJe5RCUZ.js";import{t as u}from"./BDNMzG2s.js";import{n as d,r as f,t as p}from"./BGi-knRH.js";import{n as m,r as h,t as g}from"./YJ0vMrr-.js";import{t as _}from"./DL-XYGXz.js";var v={data(){return{code1:{basic:`
https://primeui.store/api/designer/integration/theme/create
`},code2:{basic:`
const response = await fetch(https://primeui.store/api/designer/integration/theme/create, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, application/zip',
        'Authorization': \`Bearer \${designer_secret_key}\`
      },
      body: JSON.stringify({
        name: 'acme-theme',
        project: 'primevue,
        tokens: //JSON data
      })
});
`},code3:{basic:`
{
    error: {
        code: 'download_failed',
        message: 'Failed to create archieve.'
    }
}
`}}}};function y(i,l,u,d,f,p){let m=_,g=h;return n(),r(g,e(s(i.$attrs)),{default:t(()=>[l[0]||=a(`p`,null,`Theme Designer public endpoint is hosted at PrimeUI Store.`,-1),c(m,{code:f.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),l[1]||=a(`h3`,null,`Get a Secret Key`,-1),l[2]||=a(`ul`,{class:`leading-relaxed list-decimal list-inside`},[a(`li`,null,[o(`Visit the `),a(`a`,{href:`https://primeui.store/designer`,target:`_blank`,rel:`noopener noreferrer`},`PrimeUI Store`),o(`.`)]),a(`li`,null,`Purchase an Extended License of Theme Designer.`),a(`li`,null,[o(`Navigate to your `),a(`a`,{href:`https://primeui.store/user/designer`,target:`_blank`,rel:`noopener noreferrer`},` account settings`),o(`.`)]),a(`li`,null,`Generate a secret key for CI/CD integration.`)],-1),l[3]||=a(`h3`,null,`Authentication`,-1),l[4]||=a(`p`,null,[o(`Define a `),a(`i`,null,`Authentication: Bearer`),o(` request header to configure your secret key.`)],-1),l[5]||=a(`h3`,null,`Parameters`,-1),l[6]||=a(`p`,null,[o(`The request type must be `),a(`i`,null,`POST`),o(`.`)],-1),l[7]||=a(`div`,{class:`doc-tablewrapper`},[a(`table`,{class:`doc-table !mb-0`},[a(`thead`,null,[a(`tr`,null,[a(`th`,null,`Name`),a(`th`,null,`Type`),a(`th`,null,`Required`),a(`th`,null,`Description`)])]),a(`tbody`,null,[a(`tr`,null,[a(`td`,null,[a(`i`,null,`name`)]),a(`td`,null,`string`),a(`td`,null,`yes`),a(`td`,null,`Name of the theme to be generated.`)]),a(`tr`,null,[a(`td`,null,[a(`i`,null,`tokens`)]),a(`td`,null,`json`),a(`td`,null,`yes`),a(`td`,null,`Content of the json file exported from Figma.`)]),a(`tr`,null,[a(`td`,null,[a(`i`,null,`project`)]),a(`td`,null,`string`),a(`td`,null,`yes`),a(`td`,null,`Name of the project, possible values are "primeng" or "@wawjs/vue-prime".`)]),a(`tr`,null,[a(`td`,null,[a(`i`,null,`config.font_size`)]),a(`td`,null,`string`),a(`td`,null,`no`),a(`td`,null,`Font size for theme preview in visual editor at website, defaults to "14px".`)]),a(`tr`,null,[a(`td`,null,[a(`i`,null,`config.font_family`)]),a(`td`,null,`string`),a(`td`,null,`no`),a(`td`,null,`Font family for theme preview in visual editor at website, defaults to "Inter Var"`)])])])],-1),l[8]||=a(`h3`,null,`Example`,-1),c(m,{code:f.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),l[9]||=a(`h3`,null,`Response`,-1),l[10]||=a(`p`,null,[o(`A successful response returns a zip file containing the source code of the generated theme preset. The content-type header of this type of response is `),a(`i`,null,`application/zip`),o(`.`)],-1),l[11]||=a(`h3`,null,`Error Handling`,-1),l[12]||=a(`p`,null,[o(`When theme generation fails, a json response is returned with `),a(`i`,null,`application/json`),o(` content-type header. The response contains an error object with `),a(`i`,null,`code`),o(` and `),a(`i`,null,`message`),o(`.`)],-1),c(m,{code:f.code3,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var b=u(v,[[`render`,y]]),x={};function S(i,c){let l=h;return n(),r(l,e(s(i.$attrs)),{default:t(()=>[...c[0]||=[a(`p`,null,[o(` Tokens Studio in Figma is the starting point of a continuous integration pipeline. You can connect a remote repository to sync your tokens data so that changes are saved remotely instead of locally. Tokens Studio offers various remote storage options such as `),a(`a`,{href:`https://docs.tokens.studio/token-storage/remote/sync-git-github`,target:`_blank`,rel:`noopener noreferrer`},`GitHub`),o(`, `),a(`a`,{href:`https://docs.tokens.studio/token-storage/remote/sync-git-gitlab`,target:`_blank`,rel:`noopener noreferrer`},`GitLab`),o(` and `),a(`a`,{href:`https://docs.tokens.studio/token-storage/remote/sync-git-bitbucket`,target:`_blank`,rel:`noopener noreferrer`},`Bitbucket`),o(`. Refer to these documentations based on your environment before proceeding to the integrations in the next section. `)],-1)]]),_:1},16)}var C=u(x,[[`render`,S]]),w={data(){return{code:{basic:`
image: atlassian/default-image:4

pipelines:
    default:
        - step:
              name: Generate Theme with Theme Designer
              condition:
                  changesets:
                      includePaths:
                          - "tokens.json"
              script:
                  - apt-get update && apt-get install -y jq curl unzip
                  - git clone https://bitbucket.org/cagataycivici/figma-to-theme-code-generator.git temp-pipe
                  - cp temp-pipe/pipe.sh ./
                  - chmod +x pipe.sh
                  - export DESIGNER_SECRET="\${THEME_DESIGNER_SECRET_KEY}"
                  - export THEME_NAME="acme-theme"
                  - export PROJECT="@wawjs/vue-prime"
                  - export FONT_SIZE="14px"
                  - export FONT_FAMILY="Inter Var"
                  - export TOKENS_PATH="./tokens.json"
                  - export OUTPUT_DIR="./acme-theme"
                  - ./pipe.sh
`}}}};function T(i,l,u,d,f,p){let m=_,g=h;return n(),r(g,e(s(i.$attrs)),{default:t(()=>[l[0]||=a(`p`,null,`The BitBucket integration is implemented by executing a custom pipe whenever the tokens file changes.`,-1),l[1]||=a(`h4`,null,`1. Add Secret Key to Repository Secrets`,-1),l[2]||=a(`ul`,{class:`leading-relaxed list-disc list-inside`},[a(`li`,null,`Go to your BitBucket repository.`),a(`li`,null,[o(`Navigate to `),a(`b`,null,`Repository Settings > Repository Variables`),o(`.`)]),a(`li`,null,[o(`Give a name such as: `),a(`i`,null,`THEME_DESIGNER_SECRET_KEY`),o(`.`)]),a(`li`,null,`Value: Your API key from Prime Theme Designer.`),a(`li`,null,[o(`Click `),a(`b`,null,`Add`),o(`.`)])],-1),l[3]||=a(`h4`,null,[o(`2. Add the pipe configuration to your `),a(`i`,null,`bitbucket-pipelines.yml`)],-1),l[4]||=a(`p`,null,[o(` Define the configuration parameters for the Designer API and add the pipe as a runnable script to the action. Notice that, the referenced `),a(`a`,{href:`https://bitbucket.org/cagataycivici/figma-to-theme-code-generator/src/main/`},`pipe`),o(` is executed as a script rather than a pipe from the BitBucket pipe registry as PrimeTek currently has no intentions to maintain an official pipe for BitBucket. You may further improve this example by building a dockerized pipe that is accessible in the BitBucket Registry to refer it with the `),a(`i`,null,`pipe`),o(` config in yml. `)],-1),c(m,{code:f.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),l[5]||=a(`h4`,null,`3. Test Integration`,-1),l[6]||=a(`p`,null,[o(` Edit a token in Tokens Studio in Figma and click `),a(`b`,null,`Push to BitBucket`),o(` button to update the tokens file in your Git repository, triggering the configured BitBucket Pipe. The pipe then sends the updated file content to the Theme Designer API, receives the generated theme code, and commits the resulting changes back to your repository. An `),a(`a`,{href:`https://bitbucket.org/cagataycivici/theme-designer-ci-test`,target:`_blank`,rel:`noopener noreferrer`},`example repository`),o(` is available at BitBucket that you may use as a starter. `)],-1)]),_:1},16)}var E=u(w,[[`render`,T]]),D={data(){return{code:{basic:`
name: Automated Figma To Theme Code

on:
    push:
        paths:
            - "tokens.json"

permissions:
    contents: write

jobs:
    generate-tokens:
        name: Generate Theme Code
        runs-on: ubuntu-latest
        steps:
            - name: Checkout repository
              uses: actions/checkout@v3

            - name: Generate Prime Theme
              uses: primefaces/theme-designer-ci@1.0.0-beta.4
              with:
                  designer-secret: \${{ secrets.THEME_DESIGNER_SECRET_KEY }}
                  theme-name: "acme"
                  project: "@wawjs/vue-prime"
                  font-size: "14px"
                  font-family: "Inter Var"
                  tokens-path: "tokens.json"
                  output-dir: "./acme-theme"
`}}}};function O(i,l,u,d,f,p){let m=_,g=h;return n(),r(g,e(s(i.$attrs)),{default:t(()=>[l[0]||=a(`p`,null,[o(`The `),a(`a`,{href:`https://github.com/marketplace/actions/prime-figma-to-theme-code-generator`,target:`_blank`,rel:`noopener noreferrer`},`prime-figma-to-theme-code-generator`),o(` is a GitHub Action that is available on the marketplace.`)],-1),l[1]||=a(`h4`,null,`1. Add Secret Key to Repository Secrets`,-1),l[2]||=a(`ul`,{class:`leading-relaxed list-disc list-inside`},[a(`li`,null,`Go to your GitHub repository.`),a(`li`,null,[o(`Navigate to `),a(`b`,null,`Settings > Secrets and variables > Actions`),o(`.`)]),a(`li`,null,[o(`Click `),a(`b`,null,`New repository secret`),o(`.`)]),a(`li`,null,[o(`Give a name such as: `),a(`i`,null,`THEME_DESIGNER_SECRET_KEY`),o(`.`)]),a(`li`,null,`Value: Your API key from Prime Theme Designer.`),a(`li`,null,[o(`Click `),a(`b`,null,`Add secret`),o(`.`)])],-1),l[3]||=a(`h4`,null,[o(`2. Add the action to your `),a(`i`,null,`.github/worklows`)],-1),l[4]||=a(`p`,null,[o(` Visit the `),a(`a`,{href:`https://github.com/marketplace/actions/prime-figma-to-theme-code-generator#-inputs`,target:`_blank`,rel:`noopener noreferrer`},`inputs`),o(` documentation for more details about the parameters such as the `),a(`i`,null,`theme-name`),o(`. `)],-1),c(m,{code:f.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),l[5]||=a(`h4`,null,`3. Test Integration`,-1),l[6]||=a(`p`,null,[o(` Edit a token in Tokens Studio in Figma and click `),a(`b`,null,`Push to GitHub`),o(` button to update the tokens file in your Git repository, triggering the configured GitHub Action. The GitHub Action then sends the updated file content to the Theme Designer API, receives the generated theme code, and commits the resulting changes back to your repository. An `),a(`a`,{href:`https://github.com/primefaces/theme-designer-ci-test`,target:`_blank`,rel:`noopener noreferrer`},`example repository`),o(` is available at GitHub that you may use as a starter. `)],-1)]),_:1},16)}var k=u(D,[[`render`,O]]),A={data(){return{code:{basic:`
variables:
    # Set these as GitLab CI/CD variables for security
    DESIGNER_SECRET: \${THEME_DESIGNER_SECRET_KEY}
    THEME_NAME: "my-custom-theme"
    PROJECT: "@wawjs/vue-prime" # or your target project
    TOKENS_PATH: "./tokens.json"
    OUTPUT_DIR: "./my-custom-theme"
    # Optional configuration
    FONT_SIZE: "14px"
    FONT_FAMILY: "Inter"

stages:
    - generate-theme

generate_theme_tokens:
    stage: generate-theme
    image: ubuntu:22.04

    before_script:
        # Install required dependencies
        - apt-get update -qq
        - apt-get install -y -qq git curl python3 unzip
        - git config --global --add safe.directory $CI_PROJECT_DIR
        # Ensure we're on the correct branch and have latest changes
        - git fetch origin
        - git checkout $CI_COMMIT_REF_NAME
        - git pull origin $CI_COMMIT_REF_NAME || true

    script:
        # Run the theme generator script
        - ./figma-to-theme-converter.sh

    artifacts:
        paths:
            - $OUTPUT_DIR/
        expire_in: 1 week

    rules:
        # Run on main branch when tokens.json is modified
        - if: $CI_COMMIT_BRANCH == "main"
          changes:
              - tokens.json
        # Or run manually
        - when: manual

`}}}};function j(i,l,u,d,f,p){let m=_,g=h;return n(),r(g,e(s(i.$attrs)),{default:t(()=>[l[0]||=a(`p`,null,`The GitLab integration is implemented by executing a script whenever the tokens file changes.`,-1),l[1]||=a(`h4`,null,`1. Add Secret Key to Repository Secrets`,-1),l[2]||=a(`ul`,{class:`leading-relaxed list-disc list-inside`},[a(`li`,null,`Go to your GitLab repository.`),a(`li`,null,[o(`Navigate to `),a(`b`,null,`Settings > CI/CD > Variables`),o(`.`)]),a(`li`,null,[o(`Click `),a(`b`,null,`Add variable`),o(`.`)]),a(`li`,null,[o(`Give a name such as: `),a(`i`,null,`THEME_DESIGNER_SECRET_KEY`),o(`.`)]),a(`li`,null,`Value: Your API key from Prime Theme Designer.`),a(`li`,null,[o(`Click `),a(`b`,null,`Add variable`),o(`.`)])],-1),l[3]||=a(`h4`,null,`2. Add the script to your project`,-1),l[4]||=a(`p`,null,[o(` A sample script named `),a(`a`,{href:`https://gitlab.com/cagataycivici/theme-designer-ci-test/-/blob/main/figma-to-theme-converter.sh?ref_type=heads`,target:`_blank`,rel:`noopener noreferrer`},`figma-to-theme-converter.sh`),o(` is available as a starter, copy and paste this script to your project. You may alter the script further per your requirements. `)],-1),l[5]||=a(`h4`,null,[o(`3. Add the script to your `),a(`i`,null,`.gitlab-ci.yml`)],-1),l[6]||=a(`p`,null,`Define the configuration parameters for the Designer API and add the script to the action.`,-1),c(m,{code:f.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),l[7]||=a(`h4`,null,`4. Test Integration`,-1),l[8]||=a(`p`,null,[o(` Edit a token in Tokens Studio in Figma and click `),a(`b`,null,`Push to GitLab`),o(` button to update the tokens file in your Git repository, triggering the configured GitLab Action. The GitLab Action then sends the updated file content to the Theme Designer API, receives the generated theme code, and commits the resulting changes back to your repository. An `),a(`a`,{href:`https://gitlab.com/cagataycivici/theme-designer-ci-test`,target:`_blank`,rel:`noopener noreferrer`},`example repository`),o(` is available at GitLab that you may use as a starter. `)],-1)]),_:1},16)}var M=u(A,[[`render`,j]]),N={};function P(i,o){let c=h;return n(),r(c,e(s(i.$attrs)),{default:t(()=>[...o[0]||=[a(`p`,null,`After your CI pipeline completes successfully, your theme also becomes available in the Prime UI Theme Designer.`,-1),a(`ul`,{class:`leading-relaxed list-disc list-inside`},[a(`li`,null,`Navigate to the Prime UI library website.`),a(`li`,null,`Click the ⚙️ icon at topbar to open up Designer Editor.`),a(`li`,null,`Sign in with your license key and pass key credentials.`),a(`li`,null,`Then select your theme from the available options to apply it across all demos and website content.`),a(`li`,null,` Note that CI-generated themes are provided in read-only mode for preview purposes only and cannot be edited within the Theme Designer. The Migration Assistant is available to identify any missing tokens in your preset; however, if tokens are missing, they must be added manually in Figma as needed. `)],-1)]]),_:1},16)}var F=u(N,[[`render`,P]]),I={};function L(i,u){let d=l,f=h;return n(),r(f,e(s(i.$attrs)),{default:t(()=>[a(`p`,null,[u[1]||=o(` The Figma UI Kit and the theming api is fully synchorized, meaning the design tokens in Figma map to the corresponding properties in a theme preset. The Theme Designer offers a feature to create a theme by uploading a tokens.json file that is exported from the Tokens Studio plugin in Figma. Once the theme is converted, it can either be edited further in the visual editor or downloaded as a zip file to access the full code. Visit the `,-1),c(d,{to:`/designer/guide#figma`},{default:t(()=>[...u[0]||=[o(`Figma`,-1)]]),_:1}),u[2]||=o(` section at the designer documentation for more information. `,-1)]),u[3]||=a(`p`,null,` Manually exporting the tokens file from Figma and uploading it to the online designer tool may quickly become tedious in active development cycles. As a solution, theme designer provides a remote API that can be integrated into your CI pipeline. `,-1),u[4]||=a(`img`,{class:`rounded-lg`,src:`https://fqjltiegiezfetthbags.supabase.co/storage/v1/object/public/common.images/designer/themedesigner-ci.jpg`},null,-1)]),_:1},16)}var R=u(I,[[`render`,L]]),z={};function B(i,o){let c=h;return n(),r(c,e(s(i.$attrs)),{default:t(()=>[...o[0]||=[a(`p`,null,`Before diving into the implementation details, if you would like to understand the final outcome and see how the solution operates, please refer to the video tutorial for a comprehensive walkthrough and demonstration.`,-1),a(`div`,{class:`video-container`},[a(`iframe`,{width:`560`,height:`315`,src:`https://www.youtube.com/embed/ksNPUrCYcto?si=1DkGOTp46gaziUKy`,frameborder:`0`,allowfullscreen:``})],-1)]]),_:1},16)}var V=u(z,[[`render`,B]]),H={data(){return{docs:[{id:`overview`,label:`Overview`,component:R},{id:`videotutorial`,label:`Video Tutorial`,component:V},{id:`api`,label:`1) Designer API`,component:b},{id:`figma`,label:`2) Figma`,component:C},{id:`integration`,label:`3) Integration`,description:`Once the Tokens Studio Sync Provider is running and you have obtained a Secret Key for the Designer API, you can connect your repository to the Theme Designer API to automatically generate themes whenever the tokens file changes via your CI pipeline. For GitHub, PrimeTek provides an official GitHub Action available on the GitHub Marketplace, while for GitLab and Bitbucket, sample implementations are provided as references for building your own integration.`,children:[{id:`github`,label:`GitHub`,component:k},{id:`gitlab`,label:`GitLab`,component:M},{id:`bitbucket`,label:`Bitbucket`,component:E}]},{id:`livepreview`,label:`4) Live Preview`,component:F}]}}},U={class:`doc`},W={class:`doc-main`};function G(e,r,s,l,u,h){let _=f,v=d,y=p,b=m,x=g;return n(),i(`div`,null,[c(y,null,{default:t(()=>[c(_,null,{default:t(()=>[...r[0]||=[o(`Theme Designer CI - PrimeVue`,-1)]]),_:1}),c(v,{name:`description`,content:`Automate the conversion of Figma design tokens to theme code using CI pipelines and the theme designer API.`})]),_:1}),a(`div`,U,[a(`div`,W,[r[1]||=a(`div`,{class:`doc-notification`},[a(`b`,null,`UI Kit v4 Users:`),o(` You may ignore this documentation and use the `),a(`a`,{href:`https://www.figma.com/community/plugin/1592914021886732603/primeui-theme-generator`,target:`_blank`,rel:`noopener noreferrer`,class:`hover:underline font-bold`},`PrimeUI Theme Generator`),o(` Figma plugin instead, which provides built-in synchronization capabilities that automate the theme generation process. `)],-1),r[2]||=a(`div`,{class:`doc-notification`},[a(`b`,null,`UI Kit v3 Users:`),o(` Follow the CI pipeline configuration below to integrate with Figma via the Tokens Studio plugin.`)],-1),r[3]||=a(`div`,{class:`doc-intro`},[a(`h1`,null,`Figma to Theme Code CI Pipeline (UI Kit v3 Only)`),a(`p`,null,`Automate the conversion of Figma design tokens to theme code using CI pipelines and the theme designer API.`)],-1),c(b,{docs:u.docs},null,8,[`docs`])]),c(x,{docs:u.docs},null,8,[`docs`])])])}var K=u(H,[[`render`,G]]);export{K as default};