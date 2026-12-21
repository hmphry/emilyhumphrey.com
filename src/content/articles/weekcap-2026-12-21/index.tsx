import type { ReactNode } from "react"
import { Header } from "@hmphry/brand"

function LinkItem({
    href,
    title,
    children,
    label,
}: {
    href: string
    title: ReactNode
    children: ReactNode
    label?: string
}) {
    const heading = (
        <Header variant="h4" component="p" className="weekcap-title">
            <a href={href}>{title}</a>
        </Header>
    )

    if (label) {
        return (
            <>
                <div className="weekcap-feature">
                    <p className="eyebrow">{label}</p>
                    {heading}
                </div>
                <p>{children}</p>
            </>
        )
    }

    return (
        <>
            {heading}
            <p>{children}</p>
        </>
    )
}

function Article() {
    return (
        <article className="article">
            <Header variant="h2">The Weekcap: Dec 21, 2026</Header>
            <p>
                Welcome back to the Weekcap. Every Monday I round up the links
                from the past week that I think are worth a frontend
                engineer&apos;s time, sorted into React and TypeScript,
                accessibility, AI for developers, security, and the web
                platform. If you only read one link this week, start with the{" "}
                <code>JSON.parse</code> bug in Security. TypeScript 7.1 is
                stable, Next.js is winding webpack down, and Safari 27.3 shipped
                Temporal.
            </p>

            <Header variant="h3">Featured</Header>
            <LinkItem
                label="Security"
                href="https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability"
                title="Node.js 26.15.1 fixes a critical vulnerability in JSON.parse"
            >
                Node.js 26.15.1 patches a critical memory corruption bug in{" "}
                <code>JSON.parse()</code> that affects every earlier 26.x
                release. A remote, unauthenticated attacker who can send JSON to
                a Node.js 26 app can crash the process, and the project
                reproduced remote code execution against an official 26.15.0
                binary. Catching the <code>SyntaxError</code> does not help.
                Node 24 and 22 are not affected. If you run 26.x, upgrade to
                26.15.1 or later and restart every process, including containers
                built from older base images.
            </LinkItem>
            <LinkItem
                label="React and Typescript"
                href="https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/"
                title="Announcing TypeScript 7.1"
            >
                TypeScript 7.1 is stable, with more speed and memory work on top
                of 7.0. Content mappers get richer defaults for files that embed
                TypeScript, like Vue and Astro, and you can type imports by
                their import attributes. The new{" "}
                <code>--disableDynamicImportExtensionRewriting</code> option
                skips the runtime helper that rewrites extensions in dynamic{" "}
                <code>import()</code> and <code>require()</code> calls.
                Microsoft also published an experimental WebAssembly package so
                TypeScript can run in the browser and in WASI runtimes.
            </LinkItem>
            <LinkItem
                label="Accessibility"
                href="https://www.24a11y.com/2026/the-accessibility-of-four-new-elements-and-attributes-in-html/"
                title="The Accessibility of Four New Elements and Attributes in HTML"
            >
                Manuel Matuzovic looks at <code>popover</code>,{" "}
                <code>focusgroup</code>, <code>headingoffset</code>, and the{" "}
                <code>geolocation</code> element from an accessibility angle.{" "}
                <code>popover</code> handles expanded state and keyboard focus
                without JavaScript. <code>focusgroup</code> adds arrow-key
                navigation and implicit roles for tabs, menus, and similar
                groups. He still prefers real heading tags when you control the
                outline, and he&apos;s uneasy about how the geolocation button
                silently deactivates itself.
            </LinkItem>

            <Header variant="h3">React and Typescript</Header>
            <LinkItem
                href="https://nextjs.org/blog/deprecating-webpack-support-as-nextjs-moves-to-turbopack"
                title="Deprecating webpack support as Next.js moves to Turbopack"
            >
                More than 90% of Next.js 16 production builds and development
                sessions now run on Turbopack. Next.js 17, due in early 2027,
                will drop webpack. If your project has no custom webpack config,
                upgrading to 16.5 and removing <code>--webpack</code> from your
                scripts is usually enough. Next.js 16 LTS will get critical
                fixes and security updates for at least 18 months after 17
                ships, through late 2028.
            </LinkItem>
            <LinkItem
                href="https://github.com/vitejs/vite/releases/tag/v8.4.4"
                title="Vite v8.4.4"
            >
                Vite 8.4.4 points worker option errors and <code>/public</code>{" "}
                import errors at the source position, updates Rolldown-related
                dependencies, and watches imported assets in bundled mode.
            </LinkItem>

            <Header variant="h3">Agentic Development</Header>
            <LinkItem
                href="https://code.visualstudio.com/updates/v1_151"
                title="Visual Studio Code 1.151"
            >
                GitHub environments are generally available for agent sessions,
                so you can share your development machine and pick up a session
                from another device. Automations on those environments are in
                preview, and scheduled automations can keep running after every
                client disconnects. Custom agent handoffs in Agent Host sessions
                are experimental.
            </LinkItem>
            <LinkItem
                href="https://www.figma.com/blog/how-we-brought-code-to-the-figma-platform/"
                title="How we brought code to the Figma platform"
            >
                Figma writes up how code moved from a static site builder to a
                full-stack platform on the canvas. Figma Sites retires on
                February 1, 2027, and website creation moves to Figma Make.
                Sites users can use a free migration tool.
            </LinkItem>
            <LinkItem
                href="https://github.com/anomalyco/opencode/releases/tag/v2.6.0"
                title="OpenCode v2.6.0"
            >
                OpenCode 2.6.0 drops Electron for a native desktop and web app
                built with Rust on Rune. The project reports lower memory use
                and smaller installers, and existing 2.5.1 installs migrate
                automatically.
            </LinkItem>

            <Header variant="h3">Accessibility</Header>
            <LinkItem
                href="https://www.smashingmagazine.com/2026/12/accessibility-debt-vibe-coding/"
                title="The Accessibility Debt Of Vibe Coding"
            >
                Eleanor Hecks writes about the accessibility debt that piles up
                when AI generates most of the UI. Automated checks miss a lot of
                real issues, including keyboard traps, missing labels, and
                misused ARIA. She covers what to put in prompts, what scanners
                can and cannot catch, and a review pass that includes keyboard
                and screen reader checks.
            </LinkItem>
            <LinkItem
                href="https://www.htmhell.dev/adventcalendar/2026/13/"
                title="Accessible interactive SVG maps"
            >
                Pascal Cauhepe tries to make SVG maps accessible without giving
                up the map&apos;s point of view. A map of links can work as a
                list of links. For a choropleth, grouping countries made zoom
                and voice control worse, so he moved the data into an
                interactive legend and left the map to show where things are.
            </LinkItem>

            <Header variant="h3">Security</Header>
            <LinkItem
                href="https://nextjs.org/blog/december-2026-security-release"
                title="December 2026 Security Release"
            >
                Next.js patched v16.5.2 and v15.5.31. The high-severity issues
                include Server Action redirect chains that can leak platform
                credentials, an unsafe <code>distDir</code> that can expose
                build artifacts, and denial-of-service bugs in Image
                Optimization and streaming HEAD handling. Starting with this
                release, Next.js treats Proxy bypasses as bugs, because Proxy is
                not an authorization boundary.
            </LinkItem>
            <LinkItem
                href="https://www.cloudsek.com/blog/namesake-npm-3852-unclaimed-package-names-supply-chain-risk"
                title="NAMESAKE: 3,852 claimable npm names, and the one class no scanner can see"
            >
                CloudSEK found 3,852 unclaimed npm package names that published
                packages already request. Anyone can claim a name, and npm will
                run its install scripts. Of those names, 977 would execute on an
                ordinary install. One class never shows up in a manifest,
                lockfile, or scanner, because the name is assembled during
                installation. CloudSEK did not observe active exploitation.
            </LinkItem>
            <LinkItem
                href="https://github.com/advisories/GHSA-rfgr-cjwv-66j6"
                title="node-semver has Regular Expression Denial of Service (ReDoS) in range parsing"
            >
                A crafted version range can make <code>semver</code> burn CPU in
                range parsing and block the Node.js event loop. Applications
                that pass untrusted range strings to APIs like{" "}
                <code>validRange()</code> or <code>satisfies()</code> are
                exposed. Upgrade to 5.7.3, 6.3.2, or 7.8.6.
            </LinkItem>

            <Header variant="h3">Web Platform</Header>
            <LinkItem
                href="https://webkit.org/blog/18661/webkit-features-for-safari-27-3/"
                title="WebKit Features for Safari 27.3"
            >
                Safari 27.3 ships Temporal, CSS <code>@function</code>,{" "}
                <code>if()</code>, the full <code>attr()</code>,{" "}
                <code>random-item()</code>, and <code>corner-shape</code>, plus{" "}
                <code>popover=&quot;hint&quot;</code>, <code>closedby</code> on
                dialogs, and <code>interactive-widget</code> in the viewport
                meta tag. There are 90 new features and 435 bug fixes in all.
            </LinkItem>
            <LinkItem
                href="https://webkit.org/blog/18684/threaded-animations-in-safari-27-3/"
                title="Threaded Animations in Safari 27.3"
            >
                Safari 27.3 now runs more CSS animations, transitions, and Web
                Animations off the main thread, including animations on elements
                that use <code>offset</code>, playback rates other than 1,{" "}
                <code>add</code> or <code>accumulate</code> compositing, and{" "}
                <code>cubic-bezier()</code> values outside 0 to 1. Scroll-driven
                and time-based animations on the same element can both stay
                accelerated.
            </LinkItem>
        </article>
    )
}

export default Article
