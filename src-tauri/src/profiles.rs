use serde::Serialize;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ProfilesState {
    pub index_url: String,
    pub blocked_reason: String,
}

pub fn state() -> ProfilesState {
    ProfilesState {
        index_url: "https://verlise.github.io/profiles/v1/index.json".to_string(),
        blocked_reason:
            "Curated packs cannot be installed until a client release and pack hashes are published."
                .to_string(),
    }
}
