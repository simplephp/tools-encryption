mod key_manager;
mod crypto;
mod commands;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            // Key management
            commands::generate_key_pair,
            commands::list_keys,
            commands::get_keys_directory,
            commands::validate_key,
            commands::save_keys_dir_preference,
            commands::load_keys_dir_preference,
            // RSA encryption
            commands::rsa_encrypt,
            commands::rsa_decrypt,
            commands::save_text_result,
            // AES password encryption
            commands::aes_encrypt,
            commands::aes_decrypt,
            // Simple XOR cipher
            commands::simple_encrypt,
            commands::simple_decrypt,
            // Save encryption key
            commands::save_encryption_key,
            // Hybrid encryption (RSA + AES)
            commands::hybrid_encrypt,
            commands::hybrid_decrypt,
            // Password generator
            commands::generate_passwords_command,
            commands::save_password_with_note,
            commands::list_saved_passwords,
            commands::get_passwords_directory,
            commands::save_passwords_dir_preference,
            commands::load_passwords_dir_preference,
            // Batch processing
            commands::batch_encrypt,
            commands::batch_decrypt,
            commands::batch_aes_encrypt,
            commands::batch_aes_decrypt,
            commands::batch_simple_encrypt,
            commands::batch_simple_decrypt,
            commands::batch_hybrid_encrypt,
            commands::batch_hybrid_decrypt,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
