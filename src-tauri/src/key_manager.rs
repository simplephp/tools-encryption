use rand::rngs::OsRng;
use rsa::{RsaPrivateKey, RsaPublicKey};
use rsa::pkcs8::{EncodePrivateKey, EncodePublicKey, DecodePrivateKey, DecodePublicKey, LineEnding};
use std::fs;
use std::path::Path;

pub type Result<T> = std::result::Result<T, String>;

#[derive(Debug, Clone, serde::Serialize)]
pub struct KeyFile {
    pub name: String,
    pub path: String,
    pub key_type: String, // "public" or "private"
}

/// Generate a new RSA key pair (2048-bit)
pub fn generate_key_pair() -> Result<(String, String)> {
    let mut rng = OsRng;
    let bits = 2048;
    let private_key = RsaPrivateKey::new(&mut rng, bits)
        .map_err(|e| format!("Failed to generate private key: {}", e))?;
    let public_key = RsaPublicKey::from(&private_key);

    let private_pem = private_key
        .to_pkcs8_pem(LineEnding::LF)
        .map_err(|e| format!("Failed to encode private key: {}", e))?;

    let public_pem = public_key
        .to_public_key_pem(LineEnding::LF)
        .map_err(|e| format!("Failed to encode public key: {}", e))?;

    Ok((private_pem.to_string(), public_pem.to_string()))
}

/// Save key pair to local files
pub fn save_key_pair(
    private_path: &str,
    public_path: &str,
    private_key: &str,
    public_key: &str,
) -> Result<()> {
    // Create parent directories if they don't exist
    if let Some(parent) = Path::new(private_path).parent() {
        fs::create_dir_all(parent)
            .map_err(|e| format!("Failed to create directory: {}", e))?;
    }
    if let Some(parent) = Path::new(public_path).parent() {
        fs::create_dir_all(parent)
            .map_err(|e| format!("Failed to create directory: {}", e))?;
    }

    // Save private key with restricted permissions (0o600)
    fs::write(private_path, private_key)
        .map_err(|e| format!("Failed to write private key: {}", e))?;

    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        let mut perms = fs::metadata(private_path)
            .map_err(|e| format!("Failed to get private key permissions: {}", e))?
            .permissions();
        perms.set_mode(0o600);
        fs::set_permissions(private_path, perms)
            .map_err(|e| format!("Failed to set private key permissions: {}", e))?;
    }

    // Save public key
    fs::write(public_path, public_key)
        .map_err(|e| format!("Failed to write public key: {}", e))?;

    Ok(())
}

/// Load private key from PEM file
pub fn load_private_key(path: &str) -> Result<RsaPrivateKey> {
    let pem_content = fs::read_to_string(path)
        .map_err(|e| format!("Failed to read private key file: {}", e))?;

    RsaPrivateKey::from_pkcs8_pem(&pem_content)
        .map_err(|e| format!("Failed to parse private key: {}", e))
}

/// Load public key from PEM file
pub fn load_public_key(path: &str) -> Result<RsaPublicKey> {
    let pem_content = fs::read_to_string(path)
        .map_err(|e| format!("Failed to read public key file: {}", e))?;

    RsaPublicKey::from_public_key_pem(&pem_content)
        .map_err(|e| format!("Failed to parse public key: {}", e))
}

/// List available key files in a directory
pub fn list_key_files(dir: &str) -> Result<Vec<KeyFile>> {
    let dir_path = Path::new(dir);

    if !dir_path.exists() {
        // Try to create the directory
        fs::create_dir_all(dir_path)
            .map_err(|e| format!("Failed to create key directory: {}", e))?;
        return Ok(Vec::new());
    }

    let entries = fs::read_dir(dir_path)
        .map_err(|e| format!("Failed to read key directory: {}", e))?;

    let mut key_files = Vec::new();

    for entry in entries {
        let entry = entry.map_err(|e| format!("Failed to read directory entry: {}", e))?;
        let path = entry.path();

        if path.is_file() {
            let extension = path.extension()
                .and_then(|e| e.to_str())
                .unwrap_or("");

            let file_name = path.file_name()
                .and_then(|n| n.to_str())
                .unwrap_or("")
                .to_string();

            if extension == "pem" || extension == "key" {
                let key_type = if file_name.contains("public") || file_name.contains(".pub") {
                    "public".to_string()
                } else {
                    "private".to_string()
                };

                key_files.push(KeyFile {
                    name: file_name,
                    path: path.to_string_lossy().to_string(),
                    key_type,
                });
            }
        }
    }

    key_files.sort_by(|a, b| a.name.cmp(&b.name));

    Ok(key_files)
}

/// Get the default keys directory for the application
pub fn get_default_keys_dir() -> Result<String> {
    let home_dir = dirs::home_dir()
        .ok_or_else(|| "Failed to get home directory".to_string())?;

    let keys_dir = home_dir.join(".tools-encryption").join("keys");

    Ok(keys_dir.to_string_lossy().to_string())
}
