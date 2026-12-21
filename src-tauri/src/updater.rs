use serde::Serialize;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct UpdaterState {
    pub endpoint: String,
    pub status: String,
}

pub fn state() -> UpdaterState {
    UpdaterState {
        endpoint: "https://github.com/verlise/launcher/releases/latest/download/latest.json"
            .to_string(),
        status: "No launcher update is published yet.".to_string(),
    }
}
