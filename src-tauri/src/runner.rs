use serde::Serialize;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PlayGate {
    pub can_play: bool,
    pub reason: Option<String>,
}

pub fn play_gate(
    signed_in: bool,
    owns_game: bool,
    java_ready: bool,
    instance_ready: bool,
) -> PlayGate {
    if let Some(reason) = play_block_reason(signed_in, owns_game, java_ready, instance_ready) {
        return PlayGate {
            can_play: false,
            reason: Some(reason.to_string()),
        };
    }
    PlayGate {
        can_play: true,
        reason: None,
    }
}

pub fn play_block_reason(
    signed_in: bool,
    owns_game: bool,
    java_ready: bool,
    instance_ready: bool,
) -> Option<&'static str> {
    if !signed_in {
        return Some("Sign in with a Microsoft account that owns the game.");
    }
    if !owns_game {
        return Some("This account does not own Minecraft: Java Edition.");
    }
    if !java_ready {
        return Some("Install or select a Java runtime before playing.");
    }
    if !instance_ready {
        return Some("Install a client before playing.");
    }
    None
}

#[cfg(test)]
mod tests {
    use super::play_block_reason;

    #[test]
    fn blocks_until_auth_java_and_install_exist() {
        assert_eq!(
            play_block_reason(false, false, false, false),
            Some("Sign in with a Microsoft account that owns the game.")
        );
        assert_eq!(
            play_block_reason(true, false, true, true),
            Some("This account does not own Minecraft: Java Edition.")
        );
        assert_eq!(
            play_block_reason(true, true, false, true),
            Some("Install or select a Java runtime before playing.")
        );
        assert_eq!(
            play_block_reason(true, true, true, false),
            Some("Install a client before playing.")
        );
        assert_eq!(play_block_reason(true, true, true, true), None);
    }
}
