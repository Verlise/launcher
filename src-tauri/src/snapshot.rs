use crate::auth::{self, AuthState};
use crate::console::ConsoleLog;
use crate::hardware::{self, HardwareSummary};
use crate::java::{self, JavaStatus};
use crate::mojang::{self, InstanceState};
use crate::paths;
use crate::profiles::{self, ProfilesState};
use crate::runner::{self, PlayGate};
use crate::skins::{self, SkinsState};
use crate::updater::{self, UpdaterState};
use serde::Serialize;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct LauncherSnapshot {
    pub version: String,
    pub data_root: String,
    pub auth: AuthState,
    pub instances: InstanceState,
    pub java: JavaStatus,
    pub hardware: HardwareSummary,
    pub profiles: ProfilesState,
    pub skins: SkinsState,
    pub updater: UpdaterState,
    pub play: PlayGate,
    pub account_status: String,
    pub console_lines: Vec<String>,
}

pub fn collect(console: &ConsoleLog) -> Result<LauncherSnapshot, String> {
    let root = paths::ensure_data_root()?;
    let auth = auth::load_state(&root);
    let instances = mojang::load_state(&root);
    let java = java::detect();
    let hardware = hardware::snapshot();
    let instance_ready = !instances.instances.is_empty();
    let play = runner::play_gate(
        auth.signed_in,
        auth.owns_game,
        java.available,
        instance_ready,
    );
    let account_status = if !auth.signed_in {
        "Sign in required".to_string()
    } else if !java.available {
        "Java missing".to_string()
    } else if !instance_ready {
        "Repair needed".to_string()
    } else {
        "Ready".to_string()
    };

    if console.snapshot().is_empty() {
        console.push("Verlise launcher started.");
        console.push(format!("Data root: {}", root.display()));
        console.push(format!("Accounts on disk: {}", auth.accounts.len()));
        console.push(format!("Instances on disk: {}", instances.instances.len()));
        console.push(java.detail.clone());
        if let Some(reason) = &play.reason {
            console.push(format!("Play blocked: {reason}"));
        }
    }

    Ok(LauncherSnapshot {
        version: env!("CARGO_PKG_VERSION").to_string(),
        data_root: root.display().to_string(),
        auth,
        instances,
        java,
        hardware,
        profiles: profiles::state(),
        skins: skins::state(),
        updater: updater::state(),
        play,
        account_status,
        console_lines: console.snapshot(),
    })
}
