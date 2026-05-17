const SALT = 'xpns_salt_2024_'

export const hashPassword = (password: string) => btoa(SALT + password)

export const login = (password: string) => {
  const hash = hashPassword(password)
  const stored = localStorage.getItem('xpns_passwords') 
  const passwords = JSON.parse(stored || '[]')
  if (passwords.includes(hash)) {
    sessionStorage.setItem('xpns_auth', 'true')
    sessionStorage.setItem('xpns_user_key', hash)
    return true
  }
  return false
}

export const registerPassword = (password: string) => {
  const hash = hashPassword(password)
  const passwords = JSON.parse(localStorage.getItem('xpns_passwords') || '[]')
  if (passwords.includes(hash)) return { error: 'Password already in use!' }
  passwords.push(hash)
  localStorage.setItem('xpns_passwords', JSON.stringify(passwords))
  sessionStorage.setItem('xpns_auth', 'true')
  sessionStorage.setItem('xpns_user_key', hash)
  return { success: true }
}

export const logout = () => {
  sessionStorage.removeItem('xpns_auth')
  sessionStorage.removeItem('xpns_user_key')
}

export const isLoggedIn = () => sessionStorage.getItem('xpns_auth') === 'true'

export const hasAnyUsers = () => {
  const stored = localStorage.getItem('xpns_passwords') 
  const passwords = JSON.parse(stored || '[]')
  return passwords.length > 0
}

export const changePassword = (currentPassword: string, newPassword: string) => {
  const currentHash = hashPassword(currentPassword);
  const newHash = hashPassword(newPassword);
  const stored = localStorage.getItem('xpns_passwords');
  let passwords = JSON.parse(stored || '[]');
  
  if (!passwords.includes(currentHash)) {
    return { error: 'Incorrect current password' };
  }
  if (passwords.includes(newHash)) {
    return { error: 'New password already in use' };
  }
  
  passwords = passwords.map((p: string) => p === currentHash ? newHash : p);
  localStorage.setItem('xpns_passwords', JSON.stringify(passwords));
  
  // also need to migrate data
  const expenses = localStorage.getItem(`xpns_data_${currentHash}`);
  if (expenses) {
    localStorage.setItem(`xpns_data_${newHash}`, expenses);
    localStorage.removeItem(`xpns_data_${currentHash}`);
  }
  
  const cats = localStorage.getItem(`xpns_cats_${currentHash}`);
  if (cats) {
    localStorage.setItem(`xpns_cats_${newHash}`, cats);
    localStorage.removeItem(`xpns_cats_${currentHash}`);
  }

  sessionStorage.setItem('xpns_user_key', newHash);
  
  return { success: true };
}
