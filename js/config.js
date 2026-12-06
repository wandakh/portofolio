/* Konfigurasi publik situs.
   Semua nilai di bawah AMAN terlihat di browser:
   - Web3Forms access key: alias email, publik by design (bukan secret).
   - Supabase publishable key: aksesnya dibatasi Row Level Security di database.
   JANGAN taruh service_role key atau secret apa pun di file ini. */
window.SITE_CONFIG = {
  web3formsKey: '18c83c02-faa1-4ef0-a01e-88392dd56779',
  supabase: {
    url: 'https://bogfscavpvzsylremmyf.supabase.co',
    key: 'sb_publishable_DsTN5sKYlTE6TURSc3ZkxQ_jjCuqbQ9',
    table: 'comments'
  }
};
