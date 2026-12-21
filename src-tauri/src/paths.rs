use std::fs;
use std::path::PathBuf;

pub fn data_root() -> Result<PathBuf, String> {
    #[cfg(target_os = "windows")]
    {
        let appdata = std::env::var_os("APPDATA").ok_or_else(|| {
            "APPDATA is not set, so the Verlise data folder cannot be resolved.".to_string()
        })?;
        Ok(PathBuf::from(appdata).join("Verlise"))
    }

    #[cfg(target_os = "macos")]
    {
        let home = std::env::var_os("HOME").ok_or_else(|| {
            "HOME is not set, so the Verlise data folder cannot be resolved.".to_string()
        })?;
        Ok(PathBuf::from(home)
            .join("Library")
            .join("Application Support")
            .join("Verlise"))
    }

    #[cfg(not(any(target_os = "windows", target_os = "macos")))]
    {
        if let Some(xdg) = std::env::var_os("XDG_DATA_HOME") {
            return Ok(PathBuf::from(xdg).join("verlise"));
        }
        let home = std::env::var_os("HOME").ok_or_else(|| {
            "HOME is not set, so the Verlise data folder cannot be resolved.".to_string()
        })?;
        Ok(PathBuf::from(home)
            .join(".local")
            .join("share")
            .join("verlise"))
    }
}

pub fn ensure_data_root() -> Result<PathBuf, String> {
    let root = data_root()?;
    for relative in [
        "",
        "instances",
        "versions",
        "libraries",
        "assets/indexes",
        "assets/objects",
        "runtimes",
        "cache/profiles",
        "cache/modrinth",
        "logs",
    ] {
        let path = if relative.is_empty() {
            root.clone()
        } else {
            root.join(relative)
        };
        fs::create_dir_all(&path).map_err(|error| {
            format!(
                "Could not create {}: {error}. Check that the data folder is writable.",
                path.display()
            )
        })?;
    }
    Ok(root)
}

#[cfg(test)]
mod tests {
    use super::data_root;

    #[test]
    fn data_root_ends_with_verlise_folder() {
        let root = data_root().expect("data root");
        let name = root
            .file_name()
            .and_then(|value| value.to_str())
            .unwrap_or_default();
        assert!(
            name.eq_ignore_ascii_case("verlise"),
            "unexpected data root name: {name}"
        );
    }
}
