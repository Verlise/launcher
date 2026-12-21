use serde::Serialize;
use std::fs;
use std::path::Path;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AccountSummary {
    pub id: String,
    pub username: String,
    pub uuid: String,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AuthState {
    pub accounts: Vec<AccountSummary>,
    pub selected_account_id: Option<String>,
    pub signed_in: bool,
    pub owns_game: bool,
    pub sign_in_blocked_reason: String,
}

pub fn load_state(data_root: &Path) -> AuthState {
    let accounts = read_accounts(data_root);
    AuthState {
        signed_in: false,
        owns_game: false,
        selected_account_id: None,
        sign_in_blocked_reason:
            "Microsoft sign-in is not connected in this build. Sign in will be available after the authentication flow is implemented."
                .to_string(),
        accounts,
    }
}

fn read_accounts(data_root: &Path) -> Vec<AccountSummary> {
    let path = data_root.join("accounts.json");
    let Ok(raw) = fs::read_to_string(path) else {
        return Vec::new();
    };
    let Ok(value) = serde_json::from_str::<serde_json::Value>(&raw) else {
        return Vec::new();
    };
    let Some(entries) = value.get("accounts").and_then(|item| item.as_array()) else {
        return Vec::new();
    };
    entries
        .iter()
        .filter_map(|entry| {
            Some(AccountSummary {
                id: entry.get("id")?.as_str()?.to_string(),
                username: entry.get("username")?.as_str()?.to_string(),
                uuid: entry.get("uuid")?.as_str()?.to_string(),
            })
        })
        .collect()
}
