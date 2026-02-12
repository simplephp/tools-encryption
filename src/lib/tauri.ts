import { invoke } from '@tauri-apps/api/core';

// Key types
export interface KeyFileInfo {
  name: string;
  path: string;
  key_type: 'public' | 'private';
}

export interface KeyPairResponse {
  private_key_path: string;
  public_key_path: string;
  name: string;
}

export interface BatchResult {
  index: number;
  input: string;
  output: string;
}

// ==================== Key Management ====================

// Generate a new RSA key pair
export async function generateKeyPair(
  name: string,
  saveDir?: string
): Promise<KeyPairResponse> {
  return invoke<KeyPairResponse>('generate_key_pair', {
    name,
    saveDir,
  });
}

// List all available key files
export async function listKeys(saveDir?: string): Promise<KeyFileInfo[]> {
  return invoke<KeyFileInfo[]>('list_keys', { saveDir });
}

// Get the default keys directory
export async function getKeysDirectory(): Promise<string> {
  return invoke<string>('get_keys_directory');
}

// Save user preference for keys directory
export async function saveKeysDirPreference(dir: string): Promise<void> {
  return invoke<void>('save_keys_dir_preference', { dir });
}

// Load user preference for keys directory
export async function loadKeysDirPreference(): Promise<string | null> {
  return invoke<string | null>('load_keys_dir_preference');
}

// Validate a key file

// Validate a key file
export async function validateKey(
  keyPath: string,
  keyType: 'public' | 'private'
): Promise<boolean> {
  return invoke<boolean>('validate_key', {
    keyPath,
    keyType,
  });
}

// ==================== RSA Encryption ====================

// Encrypt text using RSA public key
export async function rsaEncrypt(
  text: string,
  publicKeyPath: string
): Promise<string> {
  return invoke<string>('rsa_encrypt', {
    text,
    publicKeyPath,
  });
}

// Decrypt text using RSA private key
export async function rsaDecrypt(
  encryptedText: string,
  privateKeyPath: string
): Promise<string> {
  return invoke<string>('rsa_decrypt', {
    encryptedText,
    privateKeyPath,
  });
}

// Save encrypted/decrypted text result to file
export async function saveTextResult(
  text: string,
  filename: string,
  saveDir?: string
): Promise<string> {
  return invoke<string>('save_text_result', {
    text,
    filename,
    saveDir,
  });
}

// ==================== AES Password Encryption ====================

// Encrypt text using AES-256-GCM with password
export async function aesEncrypt(
  text: string,
  password: string
): Promise<string> {
  return invoke<string>('aes_encrypt', { text, password });
}

// Decrypt text using AES-256-GCM with password
export async function aesDecrypt(
  encryptedText: string,
  password: string
): Promise<string> {
  return invoke<string>('aes_decrypt', {
    encryptedText,
    password,
  });
}

// ==================== Simple XOR Cipher ====================

// Encrypt using simple XOR cipher
export async function simpleEncrypt(
  text: string,
  password: string
): Promise<string> {
  return invoke<string>('simple_encrypt', { text, password });
}

// Decrypt using simple XOR cipher
export async function simpleDecrypt(
  encryptedText: string,
  password: string
): Promise<string> {
  return invoke<string>('simple_decrypt', {
    encryptedText,
    password,
  });
}

// ==================== Save Encryption Key ====================

// Save an encryption key/password to a file in the key directory
export async function saveEncryptionKey(
  keyName: string,
  keyValue: string,
  saveDir?: string
): Promise<string> {
  return invoke<string>('save_encryption_key', {
    keyName,
    keyValue,
    saveDir,
  });
}

// ==================== Password Generator ====================

// Generate random passwords with configurable character sets
export async function generatePasswords(
  length: number,
  count: number,
  useDigits: boolean,
  useLowercase: boolean,
  useUppercase: boolean,
  useSpecial: boolean
): Promise<string[]> {
  return invoke<string[]>('generate_passwords_command', {
    length,
    count,
    useDigits,
    useLowercase,
    useUppercase,
    useSpecial,
  });
}

export interface SavedPassword {
  note: string;
  password: string;
  created_at: string;
}

// Save a password with a note to local file
export async function savePasswordWithNote(
  note: string,
  password: string,
  saveDir?: string
): Promise<string> {
  return invoke<string>('save_password_with_note', {
    note,
    password,
    saveDir,
  });
}

// List all saved passwords
export async function listSavedPasswords(saveDir?: string): Promise<SavedPassword[]> {
  return invoke<SavedPassword[]>('list_saved_passwords', { saveDir });
}

// Get the default passwords directory
export async function getPasswordsDirectory(): Promise<string> {
  return invoke<string>('get_passwords_directory');
}

// Save user preference for passwords directory
export async function savePasswordsDirPreference(dir: string): Promise<void> {
  return invoke<void>('save_passwords_dir_preference', { dir });
}

// Load user preference for passwords directory
export async function loadPasswordsDirPreference(): Promise<string | null> {
  return invoke<string | null>('load_passwords_dir_preference');
}

// ==================== Hybrid Encryption ====================

// Encrypt using hybrid approach (AES + RSA)
export async function hybridEncrypt(
  text: string,
  publicKeyPath: string
): Promise<string> {
  return invoke<string>('hybrid_encrypt', {
    text,
    publicKeyPath,
  });
}

// Decrypt using hybrid approach
export async function hybridDecrypt(
  encryptedText: string,
  privateKeyPath: string
): Promise<string> {
  return invoke<string>('hybrid_decrypt', {
    encryptedText,
    privateKeyPath,
  });
}

// ==================== Batch Processing ====================

// Batch encrypt multiple strings using RSA
export async function batchEncrypt(
  texts: string[],
  publicKeyPath: string
): Promise<BatchResult[]> {
  return invoke<BatchResult[]>('batch_encrypt', {
    texts,
    publicKeyPath,
  });
}

// Batch decrypt multiple strings using RSA
export async function batchDecrypt(
  texts: string[],
  privateKeyPath: string
): Promise<BatchResult[]> {
  return invoke<BatchResult[]>('batch_decrypt', {
    texts,
    privateKeyPath,
  });
}

// Batch encrypt multiple strings using AES
export async function batchAesEncrypt(
  texts: string[],
  password: string
): Promise<BatchResult[]> {
  return invoke<BatchResult[]>('batch_aes_encrypt', {
    texts,
    password,
  });
}

// Batch decrypt multiple strings using AES
export async function batchAesDecrypt(
  texts: string[],
  password: string
): Promise<BatchResult[]> {
  return invoke<BatchResult[]>('batch_aes_decrypt', {
    texts,
    password,
  });
}

// Batch encrypt multiple strings using Simple cipher
export async function batchSimpleEncrypt(
  texts: string[],
  password: string
): Promise<BatchResult[]> {
  return invoke<BatchResult[]>('batch_simple_encrypt', {
    texts,
    password,
  });
}

// Batch decrypt multiple strings using Simple cipher
export async function batchSimpleDecrypt(
  texts: string[],
  password: string
): Promise<BatchResult[]> {
  return invoke<BatchResult[]>('batch_simple_decrypt', {
    texts,
    password,
  });
}

// Batch encrypt multiple strings using Hybrid
export async function batchHybridEncrypt(
  texts: string[],
  publicKeyPath: string
): Promise<BatchResult[]> {
  return invoke<BatchResult[]>('batch_hybrid_encrypt', {
    texts,
    publicKeyPath,
  });
}

// Batch decrypt multiple strings using Hybrid
export async function batchHybridDecrypt(
  texts: string[],
  privateKeyPath: string
): Promise<BatchResult[]> {
  return invoke<BatchResult[]>('batch_hybrid_decrypt', {
    texts,
    privateKeyPath,
  });
}
