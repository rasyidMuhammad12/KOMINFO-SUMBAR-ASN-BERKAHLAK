const TOKEN_KEY = "token";
const NAME_KEY = "nama";
const ID_KEY = "id_user";
const ROLE_KEY = "role";

const AuthService = {
  // Login -> simpan semua data user
  login: (token, user) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(NAME_KEY, user.nama);
    localStorage.setItem(ID_KEY, user.id);
    localStorage.setItem(ROLE_KEY, user.role);
  },

  // Logout -> hapus semua
  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(NAME_KEY);
    localStorage.removeItem(ID_KEY);
    localStorage.removeItem(ROLE_KEY);
  },

  // Getter
  getToken: () => localStorage.getItem(TOKEN_KEY),
  getUserName: () => localStorage.getItem(NAME_KEY),
  getUserId: () => localStorage.getItem(ID_KEY),
  getUserRole: () => localStorage.getItem(ROLE_KEY),

  // Cek login
  isAuthenticated: () => !!localStorage.getItem(TOKEN_KEY),
};

export default AuthService;
