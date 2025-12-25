export const setItem = (key: string, value: any): void =>
    localStorage.setItem(key, JSON.stringify(value))

export const getItem = (key: string): any => {
  const item = localStorage.getItem(key)
  if (!item || item === "undefined") return null
  try {
    return JSON.parse(item)
  } catch {
    return null
  }
}
export const isAuthenticated = (): boolean => {
  const token = getItem("token")
  return !!token
}


