mod auth;
mod console;
mod hardware;
mod java;
mod mojang;
mod paths;
mod profiles;
mod runner;
mod skins;
mod snapshot;
mod updater;

use console::{ConsoleLog, filter_lines};
use snapshot::{LauncherSnapshot, collect};
use tauri::State;
use tauri_plugin_opener::OpenerExt;

const ALLOWED_URLS: &[&str] = &[
    "https://github.com/verlise",
    "https://github.com/verlise/launcher",
    "https://github.com/verlise/client",
    "https://github.com/verlise/profiles",
    "https://github.com/verlise/website",
    "https://github.com/verlise/brand",
    "https://github.com/verlise/.github",
    "https://verlise.github.io/profiles/",
    "https://www.minecraft.net/en-us/eula",
    "https://www.minecraft.net/en-us/usage-guidelines",
];

#[tauri::command]
fn get_launcher_snapshot(console: State<ConsoleLog>) -> Result<LauncherSnapshot, String> {
    collect(&console)
}

#[tauri::command]
fn filter_console_lines(console: State<ConsoleLog>, query: String) -> Vec<String> {
    filter_lines(&console.snapshot(), &query)
}

#[tauri::command]
fn clear_console_lines(console: State<ConsoleLog>) {
    console.clear();
}

#[tauri::command]
fn open_allowed_url(app: tauri::AppHandle, url: String) -> Result<(), String> {
    if !ALLOWED_URLS.iter().any(|allowed| url == *allowed) {
        return Err("That address is not on the launcher allowlist.".to_string());
    }
    app.opener()
        .open_url(url, None::<&str>)
        .map_err(|error| format!("Could not open the link: {error}"))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .manage(ConsoleLog::new())
        .invoke_handler(tauri::generate_handler![
            get_launcher_snapshot,
            filter_console_lines,
            clear_console_lines,
            open_allowed_url
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

#[cfg(test)]
mod tests {
    use std::fs;

    #[test]
    fn capabilities_do_not_grant_shell_execution() {
        let path = concat!(env!("CARGO_MANIFEST_DIR"), "/capabilities/default.json");
        let raw = fs::read_to_string(path).expect("capabilities file");
        let lower = raw.to_ascii_lowercase();
        assert!(
            !lower.contains("shell:"),
            "webview capabilities must not include shell execution"
        );
        assert!(
            !lower.contains("allow-execute"),
            "webview capabilities must not include process execution"
        );
    }
}
