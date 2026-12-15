//# allFunctionsCalledOnLoad
import{Gn as e,Hn as t,Jn as n,Qn as r,Un as i,Yn as a,_ as o,hn as s,jr as c,lr as l,pn as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{t as h}from"./DOkw7HVA.js";import{n as g,r as _,t as v}from"./ES4xfkVw.js";var y={data(){return{code1:{basic:`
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
`}}}};function b(e,o,s,u,f,m){return l(),i(p,c(r(e.$attrs)),{default:d(()=>[o[0]||=t(`p`,null,`Theme Designer public endpoint is hosted at PrimeUI Store.`,-1),a(h,{code:f.code1,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),o[1]||=t(`h3`,null,`Get a Secret Key`,-1),o[2]||=t(`ul`,{class:`leading-relaxed list-decimal list-inside`},[t(`li`,null,[n(`Visit the `),t(`a`,{href:`https://primeui.store/designer`,target:`_blank`,rel:`noopener noreferrer`},`PrimeUI Store`),n(`.`)]),t(`li`,null,`Purchase an Extended License of Theme Designer.`),t(`li`,null,[n(`Navigate to your `),t(`a`,{href:`https://primeui.store/user/designer`,target:`_blank`,rel:`noopener noreferrer`},` account settings`),n(`.`)]),t(`li`,null,`Generate a secret key for CI/CD integration.`)],-1),o[3]||=t(`h3`,null,`Authentication`,-1),o[4]||=t(`p`,null,[n(`Define a `),t(`i`,null,`Authentication: Bearer`),n(` request header to configure your secret key.`)],-1),o[5]||=t(`h3`,null,`Parameters`,-1),o[6]||=t(`p`,null,[n(`The request type must be `),t(`i`,null,`POST`),n(`.`)],-1),o[7]||=t(`div`,{class:`doc-tablewrapper`},[t(`table`,{class:`doc-table !mb-0`},[t(`thead`,null,[t(`tr`,null,[t(`th`,null,`Name`),t(`th`,null,`Type`),t(`th`,null,`Required`),t(`th`,null,`Description`)])]),t(`tbody`,null,[t(`tr`,null,[t(`td`,null,[t(`i`,null,`name`)]),t(`td`,null,`string`),t(`td`,null,`yes`),t(`td`,null,`Name of the theme to be generated.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`tokens`)]),t(`td`,null,`json`),t(`td`,null,`yes`),t(`td`,null,`Content of the json file exported from Figma.`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`project`)]),t(`td`,null,`string`),t(`td`,null,`yes`),t(`td`,null,`Name of the project, possible values are "primeng" or "@wawjs/vue-prime".`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`config.font_size`)]),t(`td`,null,`string`),t(`td`,null,`no`),t(`td`,null,`Font size for theme preview in visual editor at website, defaults to "14px".`)]),t(`tr`,null,[t(`td`,null,[t(`i`,null,`config.font_family`)]),t(`td`,null,`string`),t(`td`,null,`no`),t(`td`,null,`Font family for theme preview in visual editor at website, defaults to "Inter Var"`)])])])],-1),o[8]||=t(`h3`,null,`Example`,-1),a(h,{code:f.code2,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),o[9]||=t(`h3`,null,`Response`,-1),o[10]||=t(`p`,null,[n(`A successful response returns a zip file containing the source code of the generated theme preset. The content-type header of this type of response is `),t(`i`,null,`application/zip`),n(`.`)],-1),o[11]||=t(`h3`,null,`Error Handling`,-1),o[12]||=t(`p`,null,[n(`When theme generation fails, a json response is returned with `),t(`i`,null,`application/json`),n(` content-type header. The response contains an error object with `),t(`i`,null,`code`),n(` and `),t(`i`,null,`message`),n(`.`)],-1),a(h,{code:f.code3,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`])]),_:1},16)}var x=o(y,[[`render`,b]]),S={};function C(e,a){return l(),i(p,c(r(e.$attrs)),{default:d(()=>[...a[0]||=[t(`p`,null,[n(` Tokens Studio in Figma is the starting point of a continuous integration pipeline. You can connect a remote repository to sync your tokens data so that changes are saved remotely instead of locally. Tokens Studio offers various remote storage options such as `),t(`a`,{href:`https://docs.tokens.studio/token-storage/remote/sync-git-github`,target:`_blank`,rel:`noopener noreferrer`},`GitHub`),n(`, `),t(`a`,{href:`https://docs.tokens.studio/token-storage/remote/sync-git-gitlab`,target:`_blank`,rel:`noopener noreferrer`},`GitLab`),n(` and `),t(`a`,{href:`https://docs.tokens.studio/token-storage/remote/sync-git-bitbucket`,target:`_blank`,rel:`noopener noreferrer`},`Bitbucket`),n(`. Refer to these documentations based on your environment before proceeding to the integrations in the next section. `)],-1)]]),_:1},16)}var w=o(S,[[`render`,C]]),T={data(){return{code:{basic:`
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
`}}}};function E(e,o,s,u,f,m){return l(),i(p,c(r(e.$attrs)),{default:d(()=>[o[0]||=t(`p`,null,`The BitBucket integration is implemented by executing a custom pipe whenever the tokens file changes.`,-1),o[1]||=t(`h4`,null,`1. Add Secret Key to Repository Secrets`,-1),o[2]||=t(`ul`,{class:`leading-relaxed list-disc list-inside`},[t(`li`,null,`Go to your BitBucket repository.`),t(`li`,null,[n(`Navigate to `),t(`b`,null,`Repository Settings > Repository Variables`),n(`.`)]),t(`li`,null,[n(`Give a name such as: `),t(`i`,null,`THEME_DESIGNER_SECRET_KEY`),n(`.`)]),t(`li`,null,`Value: Your API key from Prime Theme Designer.`),t(`li`,null,[n(`Click `),t(`b`,null,`Add`),n(`.`)])],-1),o[3]||=t(`h4`,null,[n(`2. Add the pipe configuration to your `),t(`i`,null,`bitbucket-pipelines.yml`)],-1),o[4]||=t(`p`,null,[n(` Define the configuration parameters for the Designer API and add the pipe as a runnable script to the action. Notice that, the referenced `),t(`a`,{href:`https://bitbucket.org/cagataycivici/figma-to-theme-code-generator/src/main/`},`pipe`),n(` is executed as a script rather than a pipe from the BitBucket pipe registry as PrimeTek currently has no intentions to maintain an official pipe for BitBucket. You may further improve this example by building a dockerized pipe that is accessible in the BitBucket Registry to refer it with the `),t(`i`,null,`pipe`),n(` config in yml. `)],-1),a(h,{code:f.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),o[5]||=t(`h4`,null,`3. Test Integration`,-1),o[6]||=t(`p`,null,[n(` Edit a token in Tokens Studio in Figma and click `),t(`b`,null,`Push to BitBucket`),n(` button to update the tokens file in your Git repository, triggering the configured BitBucket Pipe. The pipe then sends the updated file content to the Theme Designer API, receives the generated theme code, and commits the resulting changes back to your repository. An `),t(`a`,{href:`https://bitbucket.org/cagataycivici/theme-designer-ci-test`,target:`_blank`,rel:`noopener noreferrer`},`example repository`),n(` is available at BitBucket that you may use as a starter. `)],-1)]),_:1},16)}var D=o(T,[[`render`,E]]),O={data(){return{code:{basic:`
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
`}}}};function k(e,o,s,u,f,m){return l(),i(p,c(r(e.$attrs)),{default:d(()=>[o[0]||=t(`p`,null,[n(`The `),t(`a`,{href:`https://github.com/marketplace/actions/prime-figma-to-theme-code-generator`,target:`_blank`,rel:`noopener noreferrer`},`prime-figma-to-theme-code-generator`),n(` is a GitHub Action that is available on the marketplace.`)],-1),o[1]||=t(`h4`,null,`1. Add Secret Key to Repository Secrets`,-1),o[2]||=t(`ul`,{class:`leading-relaxed list-disc list-inside`},[t(`li`,null,`Go to your GitHub repository.`),t(`li`,null,[n(`Navigate to `),t(`b`,null,`Settings > Secrets and variables > Actions`),n(`.`)]),t(`li`,null,[n(`Click `),t(`b`,null,`New repository secret`),n(`.`)]),t(`li`,null,[n(`Give a name such as: `),t(`i`,null,`THEME_DESIGNER_SECRET_KEY`),n(`.`)]),t(`li`,null,`Value: Your API key from Prime Theme Designer.`),t(`li`,null,[n(`Click `),t(`b`,null,`Add secret`),n(`.`)])],-1),o[3]||=t(`h4`,null,[n(`2. Add the action to your `),t(`i`,null,`.github/worklows`)],-1),o[4]||=t(`p`,null,[n(` Visit the `),t(`a`,{href:`https://github.com/marketplace/actions/prime-figma-to-theme-code-generator#-inputs`,target:`_blank`,rel:`noopener noreferrer`},`inputs`),n(` documentation for more details about the parameters such as the `),t(`i`,null,`theme-name`),n(`. `)],-1),a(h,{code:f.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),o[5]||=t(`h4`,null,`3. Test Integration`,-1),o[6]||=t(`p`,null,[n(` Edit a token in Tokens Studio in Figma and click `),t(`b`,null,`Push to GitHub`),n(` button to update the tokens file in your Git repository, triggering the configured GitHub Action. The GitHub Action then sends the updated file content to the Theme Designer API, receives the generated theme code, and commits the resulting changes back to your repository. An `),t(`a`,{href:`https://github.com/primefaces/theme-designer-ci-test`,target:`_blank`,rel:`noopener noreferrer`},`example repository`),n(` is available at GitHub that you may use as a starter. `)],-1)]),_:1},16)}var A=o(O,[[`render`,k]]),j={data(){return{code:{basic:`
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

`}}}};function M(e,o,s,u,f,m){return l(),i(p,c(r(e.$attrs)),{default:d(()=>[o[0]||=t(`p`,null,`The GitLab integration is implemented by executing a script whenever the tokens file changes.`,-1),o[1]||=t(`h4`,null,`1. Add Secret Key to Repository Secrets`,-1),o[2]||=t(`ul`,{class:`leading-relaxed list-disc list-inside`},[t(`li`,null,`Go to your GitLab repository.`),t(`li`,null,[n(`Navigate to `),t(`b`,null,`Settings > CI/CD > Variables`),n(`.`)]),t(`li`,null,[n(`Click `),t(`b`,null,`Add variable`),n(`.`)]),t(`li`,null,[n(`Give a name such as: `),t(`i`,null,`THEME_DESIGNER_SECRET_KEY`),n(`.`)]),t(`li`,null,`Value: Your API key from Prime Theme Designer.`),t(`li`,null,[n(`Click `),t(`b`,null,`Add variable`),n(`.`)])],-1),o[3]||=t(`h4`,null,`2. Add the script to your project`,-1),o[4]||=t(`p`,null,[n(` A sample script named `),t(`a`,{href:`https://gitlab.com/cagataycivici/theme-designer-ci-test/-/blob/main/figma-to-theme-converter.sh?ref_type=heads`,target:`_blank`,rel:`noopener noreferrer`},`figma-to-theme-converter.sh`),n(` is available as a starter, copy and paste this script to your project. You may alter the script further per your requirements. `)],-1),o[5]||=t(`h4`,null,[n(`3. Add the script to your `),t(`i`,null,`.gitlab-ci.yml`)],-1),o[6]||=t(`p`,null,`Define the configuration parameters for the Designer API and add the script to the action.`,-1),a(h,{code:f.code,hideToggleCode:``,importCode:``,hideStackBlitz:``},null,8,[`code`]),o[7]||=t(`h4`,null,`4. Test Integration`,-1),o[8]||=t(`p`,null,[n(` Edit a token in Tokens Studio in Figma and click `),t(`b`,null,`Push to GitLab`),n(` button to update the tokens file in your Git repository, triggering the configured GitLab Action. The GitLab Action then sends the updated file content to the Theme Designer API, receives the generated theme code, and commits the resulting changes back to your repository. An `),t(`a`,{href:`https://gitlab.com/cagataycivici/theme-designer-ci-test`,target:`_blank`,rel:`noopener noreferrer`},`example repository`),n(` is available at GitLab that you may use as a starter. `)],-1)]),_:1},16)}var N=o(j,[[`render`,M]]),P={};function F(e,n){return l(),i(p,c(r(e.$attrs)),{default:d(()=>[...n[0]||=[t(`p`,null,`After your CI pipeline completes successfully, your theme also becomes available in the Prime UI Theme Designer.`,-1),t(`ul`,{class:`leading-relaxed list-disc list-inside`},[t(`li`,null,`Navigate to the Prime UI library website.`),t(`li`,null,`Click the ⚙️ icon at topbar to open up Designer Editor.`),t(`li`,null,`Sign in with your license key and pass key credentials.`),t(`li`,null,`Then select your theme from the available options to apply it across all demos and website content.`),t(`li`,null,` Note that CI-generated themes are provided in read-only mode for preview purposes only and cannot be edited within the Theme Designer. The Migration Assistant is available to identify any missing tokens in your preset; however, if tokens are missing, they must be added manually in Figma as needed. `)],-1)]]),_:1},16)}var I=o(P,[[`render`,F]]),L={};function R(e,a){return l(),i(p,c(r(e.$attrs)),{default:d(()=>[t(`p`,null,[a[1]||=n(` The Figma UI Kit and the theming api is fully synchorized, meaning the design tokens in Figma map to the corresponding properties in a theme preset. The Theme Designer offers a feature to create a theme by uploading a tokens.json file that is exported from the Tokens Studio plugin in Figma. Once the theme is converted, it can either be edited further in the visual editor or downloaded as a zip file to access the full code. Visit the `,-1),s(u,{to:`/designer/guide#figma`},{default:d(()=>[...a[0]||=[n(`Figma`,-1)]]),_:1}),a[2]||=n(` section at the designer documentation for more information. `,-1)]),a[3]||=t(`p`,null,` Manually exporting the tokens file from Figma and uploading it to the online designer tool may quickly become tedious in active development cycles. As a solution, theme designer provides a remote API that can be integrated into your CI pipeline. `,-1),a[4]||=t(`img`,{class:`rounded-lg`,src:`https://fqjltiegiezfetthbags.supabase.co/storage/v1/object/public/common.images/designer/themedesigner-ci.jpg`},null,-1)]),_:1},16)}var z=o(L,[[`render`,R]]),B={};function V(e,n){return l(),i(p,c(r(e.$attrs)),{default:d(()=>[...n[0]||=[t(`p`,null,`Before diving into the implementation details, if you would like to understand the final outcome and see how the solution operates, please refer to the video tutorial for a comprehensive walkthrough and demonstration.`,-1),t(`div`,{class:`video-container`},[t(`iframe`,{width:`560`,height:`315`,src:`https://www.youtube.com/embed/ksNPUrCYcto?si=1DkGOTp46gaziUKy`,frameborder:`0`,allowfullscreen:``})],-1)]]),_:1},16)}var H=o(B,[[`render`,V]]),U={data(){return{docs:[{id:`overview`,label:`Overview`,component:z},{id:`videotutorial`,label:`Video Tutorial`,component:H},{id:`api`,label:`1) Designer API`,component:x},{id:`figma`,label:`2) Figma`,component:w},{id:`integration`,label:`3) Integration`,description:`Once the Tokens Studio Sync Provider is running and you have obtained a Secret Key for the Designer API, you can connect your repository to the Theme Designer API to automatically generate themes whenever the tokens file changes via your CI pipeline. For GitHub, PrimeTek provides an official GitHub Action available on the GitHub Marketplace, while for GitLab and Bitbucket, sample implementations are provided as references for building your own integration.`,children:[{id:`github`,label:`GitHub`,component:A},{id:`gitlab`,label:`GitLab`,component:N},{id:`bitbucket`,label:`Bitbucket`,component:D}]},{id:`livepreview`,label:`4) Live Preview`,component:I}]}}},W={class:`doc`},G={class:`doc-main`};function K(r,i,o,s,c,u){return l(),e(`div`,null,[a(v,null,{default:d(()=>[a(_,null,{default:d(()=>[...i[0]||=[n(`Theme Designer CI - PrimeVue`,-1)]]),_:1}),a(g,{name:`description`,content:`Automate the conversion of Figma design tokens to theme code using CI pipelines and the theme designer API.`})]),_:1}),t(`div`,W,[t(`div`,G,[i[1]||=t(`div`,{class:`doc-notification`},[t(`b`,null,`UI Kit v4 Users:`),n(` You may ignore this documentation and use the `),t(`a`,{href:`https://www.figma.com/community/plugin/1592914021886732603/primeui-theme-generator`,target:`_blank`,rel:`noopener noreferrer`,class:`hover:underline font-bold`},`PrimeUI Theme Generator`),n(` Figma plugin instead, which provides built-in synchronization capabilities that automate the theme generation process. `)],-1),i[2]||=t(`div`,{class:`doc-notification`},[t(`b`,null,`UI Kit v3 Users:`),n(` Follow the CI pipeline configuration below to integrate with Figma via the Tokens Studio plugin.`)],-1),i[3]||=t(`div`,{class:`doc-intro`},[t(`h1`,null,`Figma to Theme Code CI Pipeline (UI Kit v3 Only)`),t(`p`,null,`Automate the conversion of Figma design tokens to theme code using CI pipelines and the theme designer API.`)],-1),a(f,{docs:c.docs},null,8,[`docs`])]),a(m,{docs:c.docs},null,8,[`docs`])])])}var q=o(U,[[`render`,K]]);export{q as default};