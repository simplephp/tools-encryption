use rsa::{Oaep, RsaPrivateKey, RsaPublicKey};
use rsa::pkcs8::{DecodePrivateKey, DecodePublicKey};
use rsa::sha2::Sha256;
use base64::{Engine as _, engine::general_purpose};
use aes_gcm::{
    aead::{Aead, AeadCore, KeyInit, OsRng},
    Aes256Gcm,
};
use sha2::{Digest, Sha256 as Sha256Hash};
use rand::RngCore;

pub type Result<T> = std::result::Result<T, String>;

// ==================== RSA Encryption ====================

/// Encrypt data using RSA public key with OAEP padding and SHA-256
pub fn encrypt_with_public_key(data: &str, public_key_pem: &str) -> Result<String> {
    let public_key = RsaPublicKey::from_public_key_pem(public_key_pem)
        .map_err(|e| format!("Failed to parse public key: {}", e))?;

    let mut rng = rand::rngs::OsRng;
    let padding = Oaep::new::<Sha256>();

    let ciphertext = public_key
        .encrypt(&mut rng, padding, data.as_bytes())
        .map_err(|e| format!("Encryption failed: {}", e))?;

    Ok(general_purpose::STANDARD.encode(ciphertext))
}

/// Decrypt data using RSA private key with OAEP padding and SHA-256
pub fn decrypt_with_private_key(ciphertext_base64: &str, private_key_pem: &str) -> Result<String> {
    let private_key = RsaPrivateKey::from_pkcs8_pem(private_key_pem)
        .map_err(|e| format!("Failed to parse private key: {}", e))?;

    let ciphertext = general_purpose::STANDARD
        .decode(ciphertext_base64)
        .map_err(|e| format!("Failed to decode base64 ciphertext: {}", e))?;

    let padding = Oaep::new::<Sha256>();

    let plaintext = private_key
        .decrypt(padding, &ciphertext)
        .map_err(|e| format!("Decryption failed: {}", e))?;

    String::from_utf8(plaintext)
        .map_err(|e| format!("Failed to convert decrypted bytes to string: {}", e))
}

/// Encrypt data using a public key file path
pub fn encrypt_with_key_file(data: &str, public_key_path: &str) -> Result<String> {
    let public_key_pem = std::fs::read_to_string(public_key_path)
        .map_err(|e| format!("Failed to read public key file: {}", e))?;

    encrypt_with_public_key(data, &public_key_pem)
}

/// Decrypt data using a private key file path
pub fn decrypt_with_key_file(ciphertext_base64: &str, private_key_path: &str) -> Result<String> {
    let private_key_pem = std::fs::read_to_string(private_key_path)
        .map_err(|e| format!("Failed to read private key file: {}", e))?;

    decrypt_with_private_key(ciphertext_base64, &private_key_pem)
}

// ==================== AES-256-GCM Encryption ====================

/// Derive a 256-bit key from password using SHA-256
fn derive_key_from_password(password: &str, salt: &[u8]) -> [u8; 32] {
    let mut hasher = Sha256Hash::new();
    hasher.update(password.as_bytes());
    hasher.update(salt);
    let result = hasher.finalize();
    let mut key = [0u8; 32];
    key.copy_from_slice(&result[..32]);
    key
}

/// Encrypt data using AES-256-GCM with a password
/// Returns format: salt_base64:nonce_base64:ciphertext_base64
pub fn encrypt_with_password(data: &str, password: &str) -> Result<String> {
    // Generate random salt
    let mut salt = [0u8; 16];
    OsRng.fill_bytes(&mut salt);

    // Derive key from password
    let key = derive_key_from_password(password, &salt);

    // Create cipher
    let cipher = Aes256Gcm::new(&key.into());
    let nonce = Aes256Gcm::generate_nonce(&mut OsRng);

    // Encrypt
    let ciphertext = cipher
        .encrypt(&nonce, data.as_bytes())
        .map_err(|e| format!("Encryption failed: {}", e))?;

    // Format: salt:nonce:ciphertext
    let salt_encoded = general_purpose::STANDARD.encode(&salt);
    let nonce_encoded = general_purpose::STANDARD.encode(&nonce);
    let ciphertext_encoded = general_purpose::STANDARD.encode(&ciphertext);

    Ok(format!("{}:{}:{}", salt_encoded, nonce_encoded, ciphertext_encoded))
}

/// Decrypt data using AES-256-GCM with a password
pub fn decrypt_with_password(encrypted_data: &str, password: &str) -> Result<String> {
    // Parse format: salt:nonce:ciphertext
    let parts: Vec<&str> = encrypted_data.split(':').collect();
    if parts.len() != 3 {
        return Err("Invalid encrypted data format".to_string());
    }

    let salt_encoded = parts[0];
    let nonce_encoded = parts[1];
    let ciphertext_encoded = parts[2];

    // Decode base64
    let salt = general_purpose::STANDARD
        .decode(salt_encoded)
        .map_err(|e| format!("Failed to decode salt: {}", e))?;

    let nonce = general_purpose::STANDARD
        .decode(nonce_encoded)
        .map_err(|e| format!("Failed to decode nonce: {}", e))?;

    let ciphertext = general_purpose::STANDARD
        .decode(ciphertext_encoded)
        .map_err(|e| format!("Failed to decode ciphertext: {}", e))?;

    // Derive key from password
    let key = derive_key_from_password(password, &salt);

    // Create cipher and decrypt
    let cipher = Aes256Gcm::new(&key.into());
    let nonce_array: [u8; 12] = nonce
        .try_into()
        .map_err(|_| "Invalid nonce length".to_string())?;

    let plaintext = cipher
        .decrypt(&nonce_array.into(), ciphertext.as_ref())
        .map_err(|e| format!("Decryption failed: {}", e))?;

    String::from_utf8(plaintext)
        .map_err(|e| format!("Failed to convert plaintext to string: {}", e))
}

// ==================== Simple XOR Cipher (for shortest output) ====================

/// Simple XOR cipher with a password - produces shortest output
/// Not cryptographically secure but produces short, URL-safe output
pub fn encrypt_simple(data: &str, password: &str) -> Result<String> {
    let mut result = Vec::new();
    let password_bytes = password.as_bytes();
    let data_bytes = data.as_bytes();
    let pass_len = password_bytes.len();

    for (i, &byte) in data_bytes.iter().enumerate() {
        let key_byte = password_bytes[i % pass_len];
        result.push(byte ^ key_byte);
    }

    // Use URL-safe base64
    Ok(general_purpose::URL_SAFE_NO_PAD.encode(&result))
}

/// Decrypt data encrypted with simple XOR cipher
pub fn decrypt_simple(encrypted_data: &str, password: &str) -> Result<String> {
    let data = general_purpose::URL_SAFE_NO_PAD
        .decode(encrypted_data)
        .map_err(|e| format!("Failed to decode encrypted data: {}", e))?;

    let mut result = Vec::new();
    let password_bytes = password.as_bytes();
    let pass_len = password_bytes.len();

    for (i, &byte) in data.iter().enumerate() {
        let key_byte = password_bytes[i % pass_len];
        result.push(byte ^ key_byte);
    }

    String::from_utf8(result)
        .map_err(|e| format!("Failed to convert decrypted data to string: {}", e))
}

// ==================== Hybrid Encryption (RSA + AES) ====================

/// Hybrid encryption: encrypt data with AES, then encrypt AES key with RSA
/// Much shorter than pure RSA for larger data
pub fn encrypt_hybrid(data: &str, public_key_pem: &str) -> Result<String> {
    // Generate random AES key (32 bytes for AES-256)
    let mut aes_key = [0u8; 32];
    OsRng.fill_bytes(&mut aes_key);

    // Encrypt data with AES
    let cipher = Aes256Gcm::new(&aes_key.into());
    let nonce = Aes256Gcm::generate_nonce(&mut OsRng);
    let ciphertext = cipher
        .encrypt(&nonce, data.as_bytes())
        .map_err(|e| format!("AES encryption failed: {}", e))?;

    // Encrypt AES key with RSA
    let public_key = RsaPublicKey::from_public_key_pem(public_key_pem)
        .map_err(|e| format!("Failed to parse public key: {}", e))?;
    let mut rng = rand::rngs::OsRng;
    let padding = Oaep::new::<Sha256>();
    let encrypted_key = public_key
        .encrypt(&mut rng, padding, &aes_key)
        .map_err(|e| format!("Failed to encrypt AES key: {}", e))?;

    // Format: nonce:encrypted_key:ciphertext
    let nonce_encoded = general_purpose::STANDARD.encode(&nonce);
    let encrypted_key_encoded = general_purpose::STANDARD.encode(&encrypted_key);
    let ciphertext_encoded = general_purpose::STANDARD.encode(&ciphertext);

    Ok(format!(
        "{}:{}:{}",
        nonce_encoded,
        encrypted_key_encoded,
        ciphertext_encoded
    ))
}

/// Decrypt hybrid encrypted data
pub fn decrypt_hybrid(encrypted_data: &str, private_key_pem: &str) -> Result<String> {
    // Parse format: nonce:encrypted_key:ciphertext
    let parts: Vec<&str> = encrypted_data.split(':').collect();
    if parts.len() != 3 {
        return Err("Invalid encrypted data format".to_string());
    }

    let nonce_encoded = parts[0];
    let encrypted_key_encoded = parts[1];
    let ciphertext_encoded = parts[2];

    // Decode
    let nonce = general_purpose::STANDARD
        .decode(nonce_encoded)
        .map_err(|e| format!("Failed to decode nonce: {}", e))?;

    let encrypted_key = general_purpose::STANDARD
        .decode(encrypted_key_encoded)
        .map_err(|e| format!("Failed to decode encrypted key: {}", e))?;

    let ciphertext = general_purpose::STANDARD
        .decode(ciphertext_encoded)
        .map_err(|e| format!("Failed to decode ciphertext: {}", e))?;

    // Decrypt AES key with RSA
    let private_key = RsaPrivateKey::from_pkcs8_pem(private_key_pem)
        .map_err(|e| format!("Failed to parse private key: {}", e))?;
    let padding = Oaep::new::<Sha256>();
    let aes_key = private_key
        .decrypt(padding, &encrypted_key)
        .map_err(|e| format!("Failed to decrypt AES key: {}", e))?;

    // Decrypt data with AES
    let cipher = Aes256Gcm::new(aes_key[..].try_into().map_err(|_| "Invalid AES key".to_string())?);
    let nonce_array: [u8; 12] = nonce
        .try_into()
        .map_err(|_| "Invalid nonce length".to_string())?;

    let plaintext = cipher
        .decrypt(&nonce_array.into(), ciphertext.as_ref())
        .map_err(|e| format!("AES decryption failed: {}", e))?;

    String::from_utf8(plaintext)
        .map_err(|e| format!("Failed to convert plaintext to string: {}", e))
}

// ==================== Password Generator ====================

/// Password character sets
pub struct PasswordCharsets {
    pub digits: &'static str,
    pub lowercase: &'static str,
    pub uppercase: &'static str,
    pub special: &'static str,
}

impl Default for PasswordCharsets {
    fn default() -> Self {
        Self {
            digits: "0123456789",
            lowercase: "abcdefghijklmnopqrstuvwxyz",
            uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
            special: r#"~!@#$%^&*()[{]}\-_=+|;:'",.<>/?"#,
        }
    }
}

/// Generate a single random password
pub fn generate_password(
    length: usize,
    use_digits: bool,
    use_lowercase: bool,
    use_uppercase: bool,
    use_special: bool,
) -> Result<String> {
    let charsets = PasswordCharsets::default();

    let mut charset = String::new();
    if use_digits {
        charset.push_str(charsets.digits);
    }
    if use_lowercase {
        charset.push_str(charsets.lowercase);
    }
    if use_uppercase {
        charset.push_str(charsets.uppercase);
    }
    if use_special {
        charset.push_str(charsets.special);
    }

    if charset.is_empty() {
        return Err("At least one character type must be selected".to_string());
    }

    let charset_bytes = charset.as_bytes();
    let charset_len = charset_bytes.len();
    let mut rng = OsRng;

    let password: String = (0..length)
        .map(|_| {
            let idx = (rng.next_u32() % charset_len as u32) as usize;
            charset_bytes[idx] as char
        })
        .collect();

    Ok(password)
}

/// Generate multiple passwords
pub fn generate_passwords(
    length: usize,
    count: usize,
    use_digits: bool,
    use_lowercase: bool,
    use_uppercase: bool,
    use_special: bool,
) -> Result<Vec<String>> {
    let mut results = Vec::new();

    for _ in 0..count {
        results.push(generate_password(
            length,
            use_digits,
            use_lowercase,
            use_uppercase,
            use_special,
        )?);
    }

    Ok(results)
}
