use serde::Serialize;
use std::process::Command;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct JavaStatus {
    pub available: bool,
    pub major: Option<u32>,
    pub path: Option<String>,
    pub label: String,
    pub detail: String,
}

pub fn detect() -> JavaStatus {
    match probe_java() {
        Some((path, major, version_line)) => JavaStatus {
            available: true,
            major: Some(major),
            path: Some(path),
            label: format!("Java {major}"),
            detail: version_line,
        },
        None => JavaStatus {
            available: false,
            major: None,
            path: None,
            label: "Java missing".to_string(),
            detail:
                "No Java runtime was found on PATH. Provisioning is not connected in this build."
                    .to_string(),
        },
    }
}

fn probe_java() -> Option<(String, u32, String)> {
    let output = Command::new("java").arg("-version").output().ok()?;
    let text = String::from_utf8_lossy(&output.stderr);
    let fallback = String::from_utf8_lossy(&output.stdout);
    let combined = if text.trim().is_empty() {
        fallback.to_string()
    } else {
        text.to_string()
    };
    let major = parse_major(&combined)?;
    Some((
        "java".to_string(),
        major,
        combined.lines().next().unwrap_or("java").to_string(),
    ))
}

pub fn parse_major(version_output: &str) -> Option<u32> {
    let quoted = version_output.split('"').nth(1)?;
    if let Some(rest) = quoted.strip_prefix("1.") {
        return rest.split('.').next()?.parse().ok();
    }
    quoted.split(['.', '-', '+']).next()?.parse().ok()
}

#[cfg(test)]
mod tests {
    use super::parse_major;

    #[test]
    fn parses_legacy_and_modern_version_strings() {
        assert_eq!(parse_major("java version \"1.8.0_402\""), Some(8));
        assert_eq!(
            parse_major("openjdk version \"21.0.5\" 2024-10-15"),
            Some(21)
        );
        assert_eq!(parse_major("openjdk version \"25\" 2025-09-16"), Some(25));
    }
}
