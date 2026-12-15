//# allFunctionsCalledOnLoad
import{t as e}from"./UvFFdxGd.js";import{Gn as t,Hn as n,Jn as r,Qn as i,Rn as a,Un as o,Yn as s,_ as c,jr as l,lr as u,yr as d}from"#entry";import{n as f,r as p,t as m}from"./B8afjFUy.js";import{t as h}from"./DOkw7HVA.js";import{n as g,r as _,t as v}from"./ES4xfkVw.js";var y={name:`IntroductionDoc`};function b(e,t,a,s,c,f){return u(),o(p,l(i(e.$attrs)),{default:d(()=>[...t[0]||=[n(`p`,null,[n(`a`,{href:`https://modelcontextprotocol.io/`,target:`_blank`,rel:`noopener noreferrer`},`Model Context Protocol (MCP)`),r(` is an open standard that enables AI models to connect with external `),n(`i`,null,`tools`),r(` and `),n(`i`,null,`data sources`),r(`. The PrimeVue MCP server provides AI assistants with comprehensive access to: `)],-1),n(`ul`,{class:`leading-loose list-disc ml-6`},[n(`li`,null,[r(`Component documentation including `),n(`i`,null,`props`),r(`, `),n(`i`,null,`events`),r(`, `),n(`i`,null,`slots`),r(`, and `),n(`i`,null,`methods`)]),n(`li`,null,[r(`Theming and styling with `),n(`i`,null,`Pass Through`),r(` and `),n(`i`,null,`design tokens`)]),n(`li`,null,`Code examples and usage patterns`),n(`li`,null,`Accessibility information`),n(`li`,null,`Installation and configuration guides`)],-1)]]),_:1},16)}var x=c(y,[[`render`,b]]),S={name:`ClaudeCodeDoc`,data(){return{cliCode:{basic:`
# Add to user config (available in all projects)
claude mcp add primevue -s user -- npx -y @wawjs/vue-prime-mcp

# Or add to current project only
claude mcp add primevue -- npx -y @wawjs/vue-prime-mcp
`}}}};function C(e,o,c,f,m,g){return u(),t(a,null,[s(p,l(i(e.$attrs)),{default:d(()=>[...o[0]||=[n(`p`,null,[r(`Add the PrimeVue MCP server using the CLI. After adding, start a new session and use `),n(`i`,null,`/mcp`),r(` to verify the connection.`)],-1)]]),_:1},16),s(h,{code:m.cliCode,hideToggle:``},null,8,[`code`]),o[1]||=n(`p`,{class:`doc-section-description`},[r(`See `),n(`a`,{href:`https://docs.anthropic.com/en/docs/claude-code/mcp`,class:`font-medium hover:underline text-primary`,target:`_blank`,rel:`noopener noreferrer`},`Claude Code MCP Documentation`),r(` for more details.`)],-1)],64)}var w=c(S,[[`render`,C]]),T={name:`VSCodeDoc`,data(){return{code:{basic:`
{
    "servers": {
        "@wawjs/vue-prime": {
            "command": "npx",
            "args": ["-y", "@wawjs/vue-prime-mcp"]
        }
    }
}
`}}}};function E(e,o,c,f,m,g){return u(),t(a,null,[s(p,l(i(e.$attrs)),{default:d(()=>[...o[0]||=[n(`p`,null,[r(`Create `),n(`i`,null,`.vscode/mcp.json`),r(` in your project or `),n(`i`,null,`~/Library/Application Support/Code/User/mcp.json`),r(` for global configuration.`)],-1)]]),_:1},16),s(h,{code:m.code,hideToggle:``},null,8,[`code`]),o[1]||=n(`p`,{class:`doc-section-description`},[r(`See `),n(`a`,{href:`https://code.visualstudio.com/docs/copilot/chat/mcp-servers`,class:`font-medium hover:underline text-primary`,target:`_blank`,rel:`noopener noreferrer`},`VS Code MCP Documentation`),r(` for more details.`)],-1)],64)}var D=c(T,[[`render`,E]]),O={name:`OpenAICodexDoc`,data(){return{code:{basic:`
# Using the CLI
codex mcp add primevue -- npx -y @wawjs/vue-prime-mcp

# Or edit ~/.codex/config.toml
[mcp_servers.primevue]
command = "npx"
args = ["-y", "@wawjs/vue-prime-mcp"]
`}}}};function k(e,o,c,f,m,g){return u(),t(a,null,[s(p,l(i(e.$attrs)),{default:d(()=>[...o[0]||=[n(`p`,null,[r(`Add the PrimeVue MCP server using the CLI or edit `),n(`i`,null,`~/.codex/config.toml`),r(` directly.`)],-1)]]),_:1},16),s(h,{code:m.code,hideToggle:``},null,8,[`code`]),o[1]||=n(`p`,{class:`doc-section-description`},[r(`See `),n(`a`,{href:`https://developers.openai.com/codex/mcp/`,class:`font-medium hover:underline text-primary`,target:`_blank`,rel:`noopener noreferrer`},`OpenAI Codex MCP Documentation`),r(` for more details.`)],-1)],64)}var A=c(O,[[`render`,k]]),j={name:`CursorDoc`,data(){return{code:{basic:`
{
    "mcpServers": {
        "@wawjs/vue-prime": {
            "command": "npx",
            "args": ["-y", "@wawjs/vue-prime-mcp"]
        }
    }
}
`}}}};function M(e,o,c,f,m,g){return u(),t(a,null,[s(p,l(i(e.$attrs)),{default:d(()=>[...o[0]||=[n(`p`,null,[r(`Create `),n(`i`,null,`.cursor/mcp.json`),r(` in your project or `),n(`i`,null,`~/.cursor/mcp.json`),r(` for global configuration.`)],-1)]]),_:1},16),s(h,{code:m.code,hideToggle:``},null,8,[`code`]),o[1]||=n(`p`,{class:`doc-section-description`},[r(`See `),n(`a`,{href:`https://docs.cursor.com/context/model-context-protocol`,class:`font-medium hover:underline text-primary`,target:`_blank`,rel:`noopener noreferrer`},`Cursor MCP Documentation`),r(` for more details.`)],-1)],64)}var N=c(j,[[`render`,M]]),P={name:`WindsurfDoc`,data(){return{code:{basic:`
{
    "mcpServers": {
        "@wawjs/vue-prime": {
            "command": "npx",
            "args": ["-y", "@wawjs/vue-prime-mcp"]
        }
    }
}
`}}}};function F(e,o,c,f,m,g){return u(),t(a,null,[s(p,l(i(e.$attrs)),{default:d(()=>[...o[0]||=[n(`p`,null,[r(`Edit `),n(`i`,null,`~/.codeium/windsurf/mcp_config.json`),r(` to add the PrimeVue MCP server.`)],-1)]]),_:1},16),s(h,{code:m.code,hideToggle:``},null,8,[`code`]),o[1]||=n(`p`,{class:`doc-section-description`},[r(`See `),n(`a`,{href:`https://docs.windsurf.com/windsurf/cascade/mcp`,class:`font-medium hover:underline text-primary`,target:`_blank`,rel:`noopener noreferrer`},`Windsurf MCP Documentation`),r(` for more details.`)],-1)],64)}var I=c(P,[[`render`,F]]),L={name:`ZedDoc`,data(){return{code:{basic:`
{
    "context_servers": {
        "@wawjs/vue-prime": {
            "command": {
                "path": "npx",
                "args": ["-y", "@wawjs/vue-prime-mcp"]
            }
        }
    }
}
`}}}};function R(e,o,c,f,m,g){return u(),t(a,null,[s(p,l(i(e.$attrs)),{default:d(()=>[...o[0]||=[n(`p`,null,[r(`Add to your Zed settings at `),n(`i`,null,`~/.config/zed/settings.json`),r(` (Linux) or `),n(`i`,null,`~/Library/Application Support/Zed/settings.json`),r(` (macOS).`)],-1)]]),_:1},16),s(h,{code:m.code,hideToggle:``},null,8,[`code`]),o[1]||=n(`p`,{class:`doc-section-description`},[r(`See `),n(`a`,{href:`https://zed.dev/docs/ai/mcp`,class:`font-medium hover:underline text-primary`,target:`_blank`,rel:`noopener noreferrer`},`Zed MCP Documentation`),r(` for more details.`)],-1)],64)}var z=c(L,[[`render`,R]]),B={name:`ToolsDoc`};function V(e,t,a,s,c,f){return u(),o(p,l(i(e.$attrs)),{default:d(()=>[...t[0]||=[n(`h3`,null,`Component Information`,-1),n(`p`,null,`Tools for exploring and understanding PrimeVue components.`,-1),n(`ul`,{class:`leading-loose list-disc ml-6`},[n(`li`,null,[n(`i`,null,`list_components`),r(` : List all PrimeVue components with categories`)]),n(`li`,null,[n(`i`,null,`get_component`),r(` : Get detailed info about a specific component`)]),n(`li`,null,[n(`i`,null,`search_components`),r(` : Search components by name or description`)]),n(`li`,null,[n(`i`,null,`get_component_props`),r(` : Get all props for a component`)]),n(`li`,null,[n(`i`,null,`get_component_events`),r(` : Get all events for a component`)]),n(`li`,null,[n(`i`,null,`get_component_methods`),r(` : Get all methods for a component`)]),n(`li`,null,[n(`i`,null,`get_component_slots`),r(` : Get all slots for a component`)]),n(`li`,null,[n(`i`,null,`compare_components`),r(` : Compare two components side by side`)])],-1),n(`h3`,null,`Code Examples`,-1),n(`p`,null,`Tools for retrieving code samples and generating templates.`,-1),n(`ul`,{class:`leading-loose list-disc ml-6`},[n(`li`,null,[n(`i`,null,`get_usage_example`),r(` : Get code examples for a component`)]),n(`li`,null,[n(`i`,null,`list_examples`),r(` : List all available code examples`)]),n(`li`,null,[n(`i`,null,`get_example`),r(` : Get a specific example by component and section`)]),n(`li`,null,[n(`i`,null,`generate_component_template`),r(` : Generate a basic component template`)])],-1),n(`h3`,null,`Theming & Styling`,-1),n(`p`,null,`Tools for customizing component appearance and styling.`,-1),n(`ul`,{class:`leading-loose list-disc ml-6`},[n(`li`,null,[n(`i`,null,`get_component_pt`),r(` : Get Pass Through options for DOM customization`)]),n(`li`,null,[n(`i`,null,`get_component_tokens`),r(` : Get design tokens (CSS variables)`)]),n(`li`,null,[n(`i`,null,`get_component_styles`),r(` : Get CSS class names`)]),n(`li`,null,[n(`i`,null,`get_theming_guide`),r(` : Get detailed theming guide`)]),n(`li`,null,[n(`i`,null,`get_passthrough_guide`),r(` : Get Pass Through customization guide`)]),n(`li`,null,[n(`i`,null,`get_tailwind_guide`),r(` : Get Tailwind CSS integration guide`)])],-1),n(`h3`,null,`Documentation & Guides`,-1),n(`p`,null,`Tools for accessing PrimeVue documentation and guides.`,-1),n(`ul`,{class:`leading-loose list-disc ml-6`},[n(`li`,null,[n(`i`,null,`list_guides`),r(` : List all guides and documentation pages`)]),n(`li`,null,[n(`i`,null,`get_guide`),r(` : Get a specific guide by name`)]),n(`li`,null,[n(`i`,null,`get_configuration`),r(` : Get PrimeVue configuration options`)]),n(`li`,null,[n(`i`,null,`get_installation`),r(` : Get installation instructions`)]),n(`li`,null,[n(`i`,null,`get_accessibility_guide`),r(` : Get accessibility guide`)]),n(`li`,null,[n(`i`,null,`get_accessibility_info`),r(` : Get accessibility info for a component`)])],-1),n(`h3`,null,`Search & Discovery`,-1),n(`p`,null,`Tools for finding components based on various criteria.`,-1),n(`ul`,{class:`leading-loose list-disc ml-6`},[n(`li`,null,[n(`i`,null,`search_all`),r(` : Search across components, guides, and props`)]),n(`li`,null,[n(`i`,null,`suggest_component`),r(` : Suggest components based on use case`)]),n(`li`,null,[n(`i`,null,`find_by_prop`),r(` : Find components with a specific prop`)]),n(`li`,null,[n(`i`,null,`find_by_event`),r(` : Find components that emit a specific event`)]),n(`li`,null,[n(`i`,null,`find_components_with_feature`),r(` : Find components supporting a feature`)]),n(`li`,null,[n(`i`,null,`get_related_components`),r(` : Find related components`)])],-1)]]),_:1},16)}var H=c(B,[[`render`,V]]),U={name:`ExamplePromptsDoc`,data(){return{code:{basic:`
"What are all the props available for the DataTable component?"
"Show me how to implement row selection in DataTable"
"How do I customize Button styles using Pass Through?"
"What design tokens are available for the Card component?"
"Find me a component for selecting multiple items from a list"
"Compare AutoComplete and Select components"
`}}}};function W(e,r,o,c,f,m){return u(),t(a,null,[s(p,l(i(e.$attrs)),{default:d(()=>[...r[0]||=[n(`p`,null,`Once installed, try asking your AI assistant:`,-1)]]),_:1},16),s(h,{code:f.code,hideToggle:``},null,8,[`code`])],64)}var G=c(U,[[`render`,W]]),K={components:{DocCopyMarkdown:e},data(){return{docs:[{id:`introduction`,label:`Introduction`,component:x},{id:`installation`,label:`Installation`,children:[{id:`claudecode`,label:`Claude Code`,component:w},{id:`vscode`,label:`VS Code`,component:D},{id:`openaicodex`,label:`OpenAI Codex`,component:A},{id:`cursor`,label:`Cursor`,component:N},{id:`windsurf`,label:`Windsurf`,component:I},{id:`zed`,label:`Zed`,component:z}]},{id:`tools`,label:`Available Tools`,component:H},{id:`examples`,label:`Example Prompts`,component:G}]}}},q={class:`doc`},J={class:`doc-main`},Y={class:`doc-intro`},X={class:`flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4`};function Z(i,o,c,l,p,h){return u(),t(a,null,[s(v,null,{default:d(()=>[s(_,null,{default:d(()=>[...o[0]||=[r(`MCP Server - PrimeVue`,-1)]]),_:1}),s(g,{name:`description`,content:`Model Context Protocol (MCP) server for PrimeVue component library.`})]),_:1}),n(`div`,q,[n(`div`,J,[n(`div`,Y,[n(`div`,X,[o[1]||=n(`div`,{class:`flex-1`},[n(`h1`,null,`MCP Server`),n(`p`,null,`Model Context Protocol (MCP) server for PrimeVue component library. Provides AI assistants with comprehensive access to PrimeVue component documentation.`)],-1),s(e,{docType:`page`,class:`flex-shrink-0`})])]),s(f,{docs:p.docs},null,8,[`docs`])]),s(m,{docs:p.docs},null,8,[`docs`])])],64)}var Q=c(K,[[`render`,Z]]);export{Q as default};