use serde::Serialize;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SkinsState {
    pub blocked_reason: String,
}

pub fn state() -> SkinsState {
    SkinsState {
        blocked_reason:
            "Skin apply needs a signed-in Microsoft account. The skin manager is not connected in this build."
                .to_string(),
    }
}
