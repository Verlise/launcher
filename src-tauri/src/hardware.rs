use serde::Serialize;
use sysinfo::System;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct HardwareSummary {
    pub cpu_brand: String,
    pub logical_cores: usize,
    pub total_memory_mb: u64,
    pub tuner_blocked_reason: String,
}

pub fn snapshot() -> HardwareSummary {
    let mut system = System::new();
    system.refresh_memory();
    system.refresh_cpu_all();
    let cpu_brand = system
        .cpus()
        .first()
        .map(|cpu| cpu.brand().trim().to_string())
        .filter(|brand| !brand.is_empty())
        .unwrap_or_else(|| "Unknown CPU".to_string());
    HardwareSummary {
        cpu_brand,
        logical_cores: system.cpus().len(),
        total_memory_mb: system.total_memory() / (1024 * 1024),
        tuner_blocked_reason:
            "Heap recommendation and JVM preset selection are not connected in this build."
                .to_string(),
    }
}
