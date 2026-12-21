use std::sync::Mutex;

const REDACTED: &str = "[redacted]";

pub struct ConsoleLog {
    lines: Mutex<Vec<String>>,
}

impl ConsoleLog {
    pub fn new() -> Self {
        Self {
            lines: Mutex::new(Vec::new()),
        }
    }

    pub fn push(&self, line: impl AsRef<str>) {
        let redacted = redact(line.as_ref());
        if let Ok(mut lines) = self.lines.lock() {
            lines.push(redacted);
        }
    }

    pub fn snapshot(&self) -> Vec<String> {
        self.lines
            .lock()
            .map(|lines| lines.clone())
            .unwrap_or_default()
    }

    pub fn clear(&self) {
        if let Ok(mut lines) = self.lines.lock() {
            lines.clear();
        }
    }
}

pub fn redact(input: &str) -> String {
    let mut output = input.to_string();
    for key in [
        "access_token",
        "refresh_token",
        "device_code",
        "code_verifier",
        "authorization_code",
        "RpsTicket",
        "identityToken",
    ] {
        output = redact_assignment(&output, key);
    }
    output = redact_bearer(&output);
    output
}

fn redact_assignment(input: &str, key: &str) -> String {
    let lower = input.to_ascii_lowercase();
    let key_lower = key.to_ascii_lowercase();
    let mut result = String::new();
    let mut cursor = 0;
    while let Some(found) = lower[cursor..].find(&key_lower) {
        let start = cursor + found;
        result.push_str(&input[cursor..start]);
        result.push_str(&input[start..start + key.len()]);
        let after_key = start + key.len();
        let rest = &input[after_key..];
        let trimmed = rest.trim_start();
        let skipped = rest.len() - trimmed.len();
        if let Some(separator) = trimmed.chars().next()
            && (separator == '=' || separator == ':')
        {
            result.push_str(&rest[..skipped]);
            result.push(separator);
            let value = trimmed[1..].trim_start();
            let value_skip = trimmed[1..].len() - value.len();
            result.push_str(&trimmed[1..1 + value_skip]);
            let value_len = value
                .find(|ch: char| ch.is_whitespace() || ch == '&' || ch == '"' || ch == '\'')
                .unwrap_or(value.len());
            result.push_str(REDACTED);
            cursor = after_key + skipped + 1 + value_skip + value_len;
            continue;
        }
        cursor = after_key;
    }
    result.push_str(&input[cursor..]);
    result
}

fn redact_bearer(input: &str) -> String {
    let lower = input.to_ascii_lowercase();
    let Some(found) = lower.find("bearer ") else {
        return input.to_string();
    };
    let start = found + "bearer ".len();
    let rest = &input[start..];
    let value_len = rest
        .find(|ch: char| ch.is_whitespace() || ch == '"' || ch == '\'')
        .unwrap_or(rest.len());
    format!("{}{}{}", &input[..start], REDACTED, &rest[value_len..])
}

pub fn filter_lines(lines: &[String], query: &str) -> Vec<String> {
    let needle = query.trim().to_ascii_lowercase();
    if needle.is_empty() {
        return lines.to_vec();
    }
    lines
        .iter()
        .filter(|line| line.to_ascii_lowercase().contains(&needle))
        .cloned()
        .collect()
}

#[cfg(test)]
mod tests {
    use super::{filter_lines, redact};

    #[test]
    fn redacts_token_assignments_and_bearer_headers() {
        let line = "refresh_token=super-secret Authorization: Bearer abc.def";
        let redacted = redact(line);
        assert!(!redacted.contains("super-secret"));
        assert!(!redacted.contains("abc.def"));
        assert!(redacted.contains("[redacted]"));
    }

    #[test]
    fn filter_matches_case_insensitively() {
        let lines = vec![
            "Data root ready".to_string(),
            "Java runtime missing".to_string(),
        ];
        let filtered = filter_lines(&lines, "java");
        assert_eq!(filtered, vec!["Java runtime missing".to_string()]);
    }
}
