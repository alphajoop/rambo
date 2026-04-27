use serde::Serialize;
use sysinfo::{Disks, System};

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct SystemStats {
    cpu_usage: f32,
    ram_used: u64,
    ram_total: u64,
    disk_used: u64,
    disk_total: u64,
}

#[tauri::command]
fn get_system_stats() -> Result<SystemStats, String> {
    let mut system = System::new_all();
    system.refresh_all();

    let cpu_usage = system.global_cpu_usage();
    let ram_used = system.used_memory();
    let ram_total = system.total_memory();

    let mut disk_total = 0_u64;
    let mut disk_used = 0_u64;

    let disks = Disks::new_with_refreshed_list();
    for disk in disks.list() {
        let total = disk.total_space();
        let available = disk.available_space();
        disk_total += total;
        disk_used += total.saturating_sub(available);
    }

    Ok(SystemStats {
        cpu_usage,
        ram_used,
        ram_total,
        disk_used,
        disk_total,
    })
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![get_system_stats])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
