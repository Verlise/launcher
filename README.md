<div align="center">

<a href="https://github.com/verlise"><img src="https://capsule-render.vercel.app/api?type=waving&height=200&color=0:0A0C0B,55:122E20,100:1C4A32&text=Verlise&fontColor=F3F5F4&fontSize=64&fontAlignY=45&animation=twinkling" alt="Verlise" width="100%" /></a>

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=500&size=16&color=6EE7A8&center=true&vCenter=true&width=560&height=34&duration=2800&pause=1200&lines=Tauri+desktop+launcher;Microsoft+account+sign-in;Java+provision+and+instances;Local+session+console" alt="Tauri desktop launcher" />

<p>
  <a href="https://github.com/verlise/launcher"><img src="https://skillicons.dev/icons?i=tauri&theme=dark" width="44" height="44" alt="launcher" /></a>
</p>

</div>

<br/>

This repository is the Verlise desktop launcher for Windows, macOS, and Linux. It is a Tauri application with a frameless window, local instance storage, and a session console. Microsoft account sign-in, Java provisioning, and game file install land in later work. Play stays disabled until a signed-in account that owns the game, a Java runtime, and an installed client are all present.

NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0A0C0B,35:6EE7A8,70:B794F6,100:0A0C0B" width="100%" alt="" />

<br/>

<p align="center"><img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=18&color=6EE7A8&center=true&vCenter=true&width=420&height=40&duration=1&pause=1000000&letterSpacing=6px&lines=DEVELOP" alt="Develop" /></p>

Requirements: Node.js, a stable Rust toolchain, and the platform WebView (WebView2 on Windows).

```bash
npm ci
npm run typecheck
npm run lint
npm test
cargo fmt --manifest-path src-tauri/Cargo.toml --check
cargo clippy --manifest-path src-tauri/Cargo.toml --all-targets -- -D warnings
cargo test --manifest-path src-tauri/Cargo.toml
npm run tauri dev
```

The launcher stores user data under the platform Verlise data folder. It does not bundle Minecraft JARs, game assets, or OptiFine.

<img src="https://capsule-render.vercel.app/api?type=rect&height=3&color=0:0A0C0B,35:6EE7A8,70:B794F6,100:0A0C0B" width="100%" alt="" />

<br/>

<p align="center">
  <a href="https://github.com/verlise/.github/blob/main/CONTRIBUTING.md"><img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=14&color=F3F5F4&center=true&vCenter=true&width=220&height=40&duration=1&pause=1000000&background=1C4A32&lines=Contributing" alt="Contributing" /></a>&nbsp;
  <a href="https://github.com/verlise/.github/blob/main/SECURITY.md"><img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=14&color=F3F5F4&center=true&vCenter=true&width=220&height=40&duration=1&pause=1000000&background=2A1F3D&lines=Security" alt="Security" /></a>
</p>

<p align="center"><sub><i>Open source launcher and fair-play client. The game stays on the player's machine.</i></sub></p>

## License

Launcher code is licensed under MIT. See [LICENSE](LICENSE). Bundled fonts remain under the SIL Open Font License 1.1.

<img src="https://capsule-render.vercel.app/api?type=waving&section=footer&height=110&color=0:0A0C0B,55:122E20,100:1C4A32" alt="" width="100%" />
