use crate::crypto::{
    encrypt_with_key_file, decrypt_with_key_file,
    encrypt_with_password, decrypt_with_password,
    encrypt_simple, decrypt_simple,
    encrypt_hybrid, decrypt_hybrid,
    generate_passwords,
};
use crate::key_manager as km;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct KeyPairResponse {
    pub private_key_path: String,
    pub public_key_path: String,
    pub name: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct KeyFileInfo {
    pub name: String,
    pub path: String,
    pub key_type: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct BatchResult {
    pub index: usize,
    pub input: String,
    pub output: String,
}

// ==================== RSA Key Commands ====================

/// Generate a new RSA key pair and save to files
#[tauri::command]
pub async fn generate_key_pair(
    name: String,
    save_dir: Option<String>,
) -> Result<KeyPairResponse, String> {
    let keys_dir = save_dir.unwrap_or_else(|| km::get_default_keys_dir().unwrap());

    std::fs::create_dir_all(&keys_dir)
        .map_err(|e| format!("Failed to create keys directory: {}", e))?;

    let (private_key, public_key) = km::generate_key_pair()?;

    let private_key_path = format!("{}/{}.private.pem", keys_dir, name);
    let public_key_path = format!("{}/{}.public.pem", keys_dir, name);

    km::save_key_pair(&private_key_path, &public_key_path, &private_key, &public_key)?;

    Ok(KeyPairResponse {
        private_key_path,
        public_key_path,
        name,
    })
}

/// List all available key files in the given directory
#[tauri::command]
pub async fn list_keys(save_dir: Option<String>) -> Result<Vec<KeyFileInfo>, String> {
    let keys_dir = save_dir.unwrap_or_else(|| km::get_default_keys_dir().unwrap());

    let key_files = km::list_key_files(&keys_dir)?;

    Ok(key_files
        .into_iter()
        .map(|kf| KeyFileInfo {
            name: kf.name,
            path: kf.path,
            key_type: kf.key_type,
        })
        .collect())
}

/// Get the default keys directory
#[tauri::command]
pub async fn get_keys_directory() -> Result<String, String> {
    km::get_default_keys_dir()
}

/// Save user preference for last used keys directory
#[tauri::command]
pub async fn save_keys_dir_preference(dir: String) -> Result<(), String> {
    let config_dir = dirs::home_dir()
        .map(|h| format!("{}/.tools-encryption", h.display()))
        .unwrap_or_else(|| "./.tools-encryption".to_string());

    std::fs::create_dir_all(&config_dir)
        .map_err(|e| format!("Failed to create config directory: {}", e))?;

    let pref_path = format!("{}/keys_dir.txt", config_dir);
    std::fs::write(&pref_path, dir)
        .map_err(|e| format!("Failed to save preference: {}", e))?;

    Ok(())
}

/// Load user preference for last used keys directory
#[tauri::command]
pub async fn load_keys_dir_preference() -> Result<Option<String>, String> {
    let config_dir = dirs::home_dir()
        .map(|h| format!("{}/.tools-encryption", h.display()))
        .unwrap_or_else(|| "./.tools-encryption".to_string());

    let pref_path = format!("{}/keys_dir.txt", config_dir);

    if std::path::Path::new(&pref_path).exists() {
        let dir = std::fs::read_to_string(&pref_path)
            .map_err(|e| format!("Failed to read preference: {}", e))?;
        Ok(Some(dir.trim().to_string()))
    } else {
        Ok(None)
    }
}

/// Validate a key file (check if it can be loaded)
#[tauri::command]
pub async fn validate_key(key_path: String, key_type: String) -> Result<bool, String> {
    if key_type == "public" {
        km::load_public_key(&key_path)?;
        Ok(true)
    } else if key_type == "private" {
        km::load_private_key(&key_path)?;
        Ok(true)
    } else {
        Err("Invalid key type. Must be 'public' or 'private'".to_string())
    }
}

// ==================== RSA Encryption Commands ====================

/// Encrypt a single text string using a public key
#[tauri::command]
pub async fn rsa_encrypt(text: String, public_key_path: String) -> Result<String, String> {
    encrypt_with_key_file(&text, &public_key_path)
}

/// Save encrypted/decrypted text result to a file
#[tauri::command]
pub async fn save_text_result(
    text: String,
    filename: String,
    save_dir: Option<String>,
) -> Result<String, String> {
    let save_dir = save_dir.unwrap_or_else(|| {
        dirs::home_dir()
            .map(|h| format!("{}/.tools-encryption/results", h.display()))
            .unwrap_or_else(|| "./results".to_string())
    });

    std::fs::create_dir_all(&save_dir)
        .map_err(|e| format!("Failed to create results directory: {}", e))?;

    let file_path = if filename.ends_with(".txt") {
        format!("{}/{}", save_dir, filename)
    } else {
        format!("{}/{}.txt", save_dir, filename)
    };

    std::fs::write(&file_path, text)
        .map_err(|e| format!("Failed to write file: {}", e))?;

    Ok(file_path)
}

/// Decrypt a single encrypted string using a private key
#[tauri::command]
pub async fn rsa_decrypt(encrypted_text: String, private_key_path: String) -> Result<String, String> {
    decrypt_with_key_file(&encrypted_text, &private_key_path)
}

// ==================== AES Password Encryption Commands ====================

/// Encrypt text using AES-256-GCM with a password
/// Returns short ciphertext format: salt:nonce:ciphertext
#[tauri::command]
pub async fn aes_encrypt(text: String, password: String) -> Result<String, String> {
    encrypt_with_password(&text, &password)
}

/// Decrypt text using AES-256-GCM with a password
#[tauri::command]
pub async fn aes_decrypt(encrypted_text: String, password: String) -> Result<String, String> {
    decrypt_with_password(&encrypted_text, &password)
}

// ==================== Simple XOR Cipher Commands ====================

/// Encrypt text using simple XOR cipher with a password
/// Produces shortest output, URL-safe
/// WARNING: Not cryptographically secure!
#[tauri::command]
pub async fn simple_encrypt(text: String, password: String) -> Result<String, String> {
    encrypt_simple(&text, &password)
}

/// Decrypt text using simple XOR cipher with a password
#[tauri::command]
pub async fn simple_decrypt(encrypted_text: String, password: String) -> Result<String, String> {
    decrypt_simple(&encrypted_text, &password)
}

// ==================== Save Encryption Key Command ====================

/// Save an encryption key/password to a file in the key directory
/// This allows users to save AES/Simple encryption passwords for later use
#[tauri::command]
pub async fn save_encryption_key(
    key_name: String,
    key_value: String,
    save_dir: Option<String>,
) -> Result<String, String> {
    let keys_dir = save_dir.unwrap_or_else(|| km::get_default_keys_dir().unwrap());

    std::fs::create_dir_all(&keys_dir)
        .map_err(|e| format!("Failed to create keys directory: {}", e))?;

    let file_path = format!("{}/{}", keys_dir, key_name);

    // Write the key value to the file
    std::fs::write(&file_path, key_value)
        .map_err(|e| format!("Failed to write key file: {}", e))?;

    Ok(file_path)
}

// ==================== Hybrid Encryption (RSA + AES) Commands ====================

/// Encrypt using hybrid approach: AES for data, RSA for AES key
/// Much shorter output than pure RSA
#[tauri::command]
pub async fn hybrid_encrypt(text: String, public_key_path: String) -> Result<String, String> {
    let public_key_pem = std::fs::read_to_string(&public_key_path)
        .map_err(|e| format!("Failed to read public key file: {}", e))?;
    encrypt_hybrid(&text, &public_key_pem)
}

/// Decrypt using hybrid approach
#[tauri::command]
pub async fn hybrid_decrypt(encrypted_text: String, private_key_path: String) -> Result<String, String> {
    let private_key_pem = std::fs::read_to_string(&private_key_path)
        .map_err(|e| format!("Failed to read private key file: {}", e))?;
    decrypt_hybrid(&encrypted_text, &private_key_pem)
}

// ==================== Password Generator Commands ====================

/// Generate random passwords with configurable character sets
#[tauri::command]
pub async fn generate_passwords_command(
    length: usize,
    count: usize,
    use_digits: bool,
    use_lowercase: bool,
    use_uppercase: bool,
    use_special: bool,
) -> Result<Vec<String>, String> {
    generate_passwords(length, count, use_digits, use_lowercase, use_uppercase, use_special)
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SavedPassword {
    pub note: String,
    pub password: String,
    pub created_at: String,
}

/// Save a password with a note to a local file
#[tauri::command]
pub async fn save_password_with_note(
    note: String,
    password: String,
    save_dir: Option<String>,
) -> Result<String, String> {
    use std::fs::OpenOptions;
    use std::io::Write;

    let passwords_dir = save_dir.unwrap_or_else(|| {
        dirs::home_dir()
            .map(|h| format!("{}/.tools-encryption/passwords", h.display()))
            .unwrap_or_else(|| "./passwords".to_string())
    });

    std::fs::create_dir_all(&passwords_dir)
        .map_err(|e| format!("Failed to create passwords directory: {}", e))?;

    let file_path = format!("{}/saved_passwords.txt", passwords_dir);

    // Get current timestamp
    let _now = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map_err(|e| format!("Failed to get time: {}", e))?;

    // Append to file
    let mut file = OpenOptions::new()
        .create(true)
        .append(true)
        .open(&file_path)
        .map_err(|e| format!("Failed to open passwords file: {}", e))?;

    writeln!(file, "[{}] {}", note, password)
        .map_err(|e| format!("Failed to write password: {}", e))?;

    Ok(file_path)
}

/// List all saved passwords from the local file
#[tauri::command]
pub async fn list_saved_passwords(save_dir: Option<String>) -> Result<Vec<SavedPassword>, String> {
    use std::io::BufRead;

    let passwords_dir = save_dir.unwrap_or_else(|| {
        dirs::home_dir()
            .map(|h| format!("{}/.tools-encryption/passwords", h.display()))
            .unwrap_or_else(|| "./passwords".to_string())
    });

    let file_path = format!("{}/saved_passwords.txt", passwords_dir);

    if !std::path::Path::new(&file_path).exists() {
        return Ok(Vec::new());
    }

    let file = std::fs::File::open(&file_path)
        .map_err(|e| format!("Failed to open passwords file: {}", e))?;

    let reader = std::io::BufReader::new(file);
    let mut results = Vec::new();

    for line in reader.lines() {
        let line = line.map_err(|e| format!("Failed to read line: {}", e))?;
        if line.is_empty() || line.starts_with('#') {
            continue;
        }

        // Parse format: [note] password
        if let Some(close_bracket) = line.find(']') {
            let note = line[1..close_bracket].to_string();
            let password = line[close_bracket + 2..].to_string();
            results.push(SavedPassword {
                note,
                password,
                created_at: String::new(),
            });
        }
    }

    Ok(results)
}

/// Get the default passwords directory
#[tauri::command]
pub async fn get_passwords_directory() -> Result<String, String> {
    Ok(dirs::home_dir()
        .map(|h| format!("{}/.tools-encryption/passwords", h.display()))
        .unwrap_or_else(|| "./passwords".to_string()))
}

/// Save user preference for last used passwords directory
#[tauri::command]
pub async fn save_passwords_dir_preference(dir: String) -> Result<(), String> {
    let config_dir = dirs::home_dir()
        .map(|h| format!("{}/.tools-encryption", h.display()))
        .unwrap_or_else(|| "./.tools-encryption".to_string());

    std::fs::create_dir_all(&config_dir)
        .map_err(|e| format!("Failed to create config directory: {}", e))?;

    let pref_path = format!("{}/passwords_dir.txt", config_dir);
    std::fs::write(&pref_path, dir)
        .map_err(|e| format!("Failed to save preference: {}", e))?;

    Ok(())
}

/// Load user preference for last used passwords directory
#[tauri::command]
pub async fn load_passwords_dir_preference() -> Result<Option<String>, String> {
    let config_dir = dirs::home_dir()
        .map(|h| format!("{}/.tools-encryption", h.display()))
        .unwrap_or_else(|| "./.tools-encryption".to_string());

    let pref_path = format!("{}/passwords_dir.txt", config_dir);

    if std::path::Path::new(&pref_path).exists() {
        let dir = std::fs::read_to_string(&pref_path)
            .map_err(|e| format!("Failed to read preference: {}", e))?;
        Ok(Some(dir.trim().to_string()))
    } else {
        Ok(None)
    }
}

// ==================== Batch Commands ====================

/// Batch encrypt multiple strings using RSA
#[tauri::command]
pub async fn batch_encrypt(
    texts: Vec<String>,
    public_key_path: String,
) -> Result<Vec<BatchResult>, String> {
    let mut results = Vec::new();

    for (index, text) in texts.into_iter().enumerate() {
        match encrypt_with_key_file(&text, &public_key_path) {
            Ok(output) => {
                results.push(BatchResult {
                    index,
                    input: text,
                    output,
                });
            }
            Err(e) => {
                return Err(format!("Failed to encrypt item {}: {}", index, e));
            }
        }
    }

    Ok(results)
}

/// Batch decrypt multiple strings using RSA
#[tauri::command]
pub async fn batch_decrypt(
    texts: Vec<String>,
    private_key_path: String,
) -> Result<Vec<BatchResult>, String> {
    let mut results = Vec::new();

    for (index, text) in texts.into_iter().enumerate() {
        match decrypt_with_key_file(&text, &private_key_path) {
            Ok(output) => {
                results.push(BatchResult {
                    index,
                    input: text,
                    output,
                });
            }
            Err(e) => {
                return Err(format!("Failed to decrypt item {}: {}", index, e));
            }
        }
    }

    Ok(results)
}

/// Batch encrypt multiple strings using AES password
#[tauri::command]
pub async fn batch_aes_encrypt(
    texts: Vec<String>,
    password: String,
) -> Result<Vec<BatchResult>, String> {
    let mut results = Vec::new();

    for (index, text) in texts.into_iter().enumerate() {
        match encrypt_with_password(&text, &password) {
            Ok(output) => {
                results.push(BatchResult {
                    index,
                    input: text,
                    output,
                });
            }
            Err(e) => {
                return Err(format!("Failed to encrypt item {}: {}", index, e));
            }
        }
    }

    Ok(results)
}

/// Batch decrypt multiple strings using AES password
#[tauri::command]
pub async fn batch_aes_decrypt(
    texts: Vec<String>,
    password: String,
) -> Result<Vec<BatchResult>, String> {
    let mut results = Vec::new();

    for (index, text) in texts.into_iter().enumerate() {
        match decrypt_with_password(&text, &password) {
            Ok(output) => {
                results.push(BatchResult {
                    index,
                    input: text,
                    output,
                });
            }
            Err(e) => {
                return Err(format!("Failed to decrypt item {}: {}", index, e));
            }
        }
    }

    Ok(results)
}

/// Batch encrypt multiple strings using Simple cipher
#[tauri::command]
pub async fn batch_simple_encrypt(
    texts: Vec<String>,
    password: String,
) -> Result<Vec<BatchResult>, String> {
    let mut results = Vec::new();

    for (index, text) in texts.into_iter().enumerate() {
        match encrypt_simple(&text, &password) {
            Ok(output) => {
                results.push(BatchResult {
                    index,
                    input: text,
                    output,
                });
            }
            Err(e) => {
                return Err(format!("Failed to encrypt item {}: {}", index, e));
            }
        }
    }

    Ok(results)
}

/// Batch decrypt multiple strings using Simple cipher
#[tauri::command]
pub async fn batch_simple_decrypt(
    texts: Vec<String>,
    password: String,
) -> Result<Vec<BatchResult>, String> {
    let mut results = Vec::new();

    for (index, text) in texts.into_iter().enumerate() {
        match decrypt_simple(&text, &password) {
            Ok(output) => {
                results.push(BatchResult {
                    index,
                    input: text,
                    output,
                });
            }
            Err(e) => {
                return Err(format!("Failed to decrypt item {}: {}", index, e));
            }
        }
    }

    Ok(results)
}

/// Batch encrypt multiple strings using Hybrid (RSA + AES)
#[tauri::command]
pub async fn batch_hybrid_encrypt(
    texts: Vec<String>,
    public_key_path: String,
) -> Result<Vec<BatchResult>, String> {
    let public_key_pem = std::fs::read_to_string(&public_key_path)
        .map_err(|e| format!("Failed to read public key file: {}", e))?;
    let mut results = Vec::new();

    for (index, text) in texts.into_iter().enumerate() {
        match encrypt_hybrid(&text, &public_key_pem) {
            Ok(output) => {
                results.push(BatchResult {
                    index,
                    input: text,
                    output,
                });
            }
            Err(e) => {
                return Err(format!("Failed to encrypt item {}: {}", index, e));
            }
        }
    }

    Ok(results)
}

/// Batch decrypt multiple strings using Hybrid (RSA + AES)
#[tauri::command]
pub async fn batch_hybrid_decrypt(
    texts: Vec<String>,
    private_key_path: String,
) -> Result<Vec<BatchResult>, String> {
    let private_key_pem = std::fs::read_to_string(&private_key_path)
        .map_err(|e| format!("Failed to read private key file: {}", e))?;
    let mut results = Vec::new();

    for (index, text) in texts.into_iter().enumerate() {
        match decrypt_hybrid(&text, &private_key_pem) {
            Ok(output) => {
                results.push(BatchResult {
                    index,
                    input: text,
                    output,
                });
            }
            Err(e) => {
                return Err(format!("Failed to decrypt item {}: {}", index, e));
            }
        }
    }

    Ok(results)
}
