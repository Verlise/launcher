use serde::Serialize;
use std::fs;
use std::path::Path;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct InstanceSummary {
    pub id: String,
    pub name: String,
    pub minecraft_version: String,
    pub loader: String,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct InstanceState {
    pub instances: Vec<InstanceSummary>,
    pub selected_instance_id: Option<String>,
    pub install_blocked_reason: String,
    pub support_versions: Vec<SupportVersion>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SupportVersion {
    pub minecraft_version: String,
    pub default_loader: String,
    pub java_major: u32,
}

pub fn load_state(data_root: &Path) -> InstanceState {
    InstanceState {
        instances: read_instances(data_root),
        selected_instance_id: None,
        install_blocked_reason:
            "Game files are not downloaded in this build. Install stays blocked until the Mojang downloader is connected."
                .to_string(),
        support_versions: support_matrix(),
    }
}

fn read_instances(data_root: &Path) -> Vec<InstanceSummary> {
    let instances_dir = data_root.join("instances");
    let Ok(entries) = fs::read_dir(instances_dir) else {
        return Vec::new();
    };
    let mut instances = Vec::new();
    for entry in entries.flatten() {
        let manifest = entry.path().join("instance.json");
        let Ok(raw) = fs::read_to_string(manifest) else {
            continue;
        };
        let Ok(value) = serde_json::from_str::<serde_json::Value>(&raw) else {
            continue;
        };
        let Some(id) = value.get("id").and_then(|item| item.as_str()) else {
            continue;
        };
        instances.push(InstanceSummary {
            id: id.to_string(),
            name: value
                .get("name")
                .and_then(|item| item.as_str())
                .unwrap_or(id)
                .to_string(),
            minecraft_version: value
                .get("minecraftVersion")
                .and_then(|item| item.as_str())
                .unwrap_or("unknown")
                .to_string(),
            loader: value
                .get("loader")
                .and_then(|item| item.as_str())
                .unwrap_or("vanilla")
                .to_string(),
        });
    }
    instances.sort_by(|left, right| left.name.cmp(&right.name));
    instances
}

fn support_matrix() -> Vec<SupportVersion> {
    vec![
        SupportVersion {
            minecraft_version: "1.8.9".into(),
            default_loader: "forge".into(),
            java_major: 8,
        },
        SupportVersion {
            minecraft_version: "1.12.2".into(),
            default_loader: "forge".into(),
            java_major: 8,
        },
        SupportVersion {
            minecraft_version: "1.16.5".into(),
            default_loader: "fabric".into(),
            java_major: 8,
        },
        SupportVersion {
            minecraft_version: "1.18.2".into(),
            default_loader: "fabric".into(),
            java_major: 17,
        },
        SupportVersion {
            minecraft_version: "1.19.4".into(),
            default_loader: "fabric".into(),
            java_major: 17,
        },
        SupportVersion {
            minecraft_version: "1.20.1".into(),
            default_loader: "fabric".into(),
            java_major: 17,
        },
        SupportVersion {
            minecraft_version: "1.20.4".into(),
            default_loader: "fabric".into(),
            java_major: 17,
        },
        SupportVersion {
            minecraft_version: "1.20.6".into(),
            default_loader: "fabric".into(),
            java_major: 21,
        },
        SupportVersion {
            minecraft_version: "1.21.1".into(),
            default_loader: "fabric".into(),
            java_major: 21,
        },
        SupportVersion {
            minecraft_version: "1.21.11".into(),
            default_loader: "fabric".into(),
            java_major: 21,
        },
        SupportVersion {
            minecraft_version: "26.x".into(),
            default_loader: "fabric".into(),
            java_major: 25,
        },
    ]
}
